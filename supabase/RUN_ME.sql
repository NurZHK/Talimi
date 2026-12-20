-- ============================================================
-- TALIMI — migration v2 (safe to run on top of schema.sql)
-- Adds: lesson progress by key, XP/streak RPC, posts, likes,
--       profile username/avatar, and protects xp/streak.
-- Run in: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================

alter table public.profiles add column if not exists username text unique;
alter table public.profiles add column if not exists avatar text default 'bot';

-- Lesson progress keyed by the lesson id used in the app (e.g. 'm1-count')
create table if not exists public.lesson_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_key text not null,
  best_score int not null default 0,
  xp_earned int not null default 0,
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_key)
);
alter table public.lesson_progress enable row level security;
drop policy if exists "own lesson progress" on public.lesson_progress;
create policy "own lesson progress" on public.lesson_progress for select using (auth.uid() = user_id);
-- writes go through complete_lesson() only

-- Complete a lesson: saves progress, adds XP once, updates the streak
create or replace function public.complete_lesson(p_lesson_key text, p_xp int, p_score int default 100)
returns table(total_xp int, current_streak int)
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  v_first boolean;
  v_last date;
  v_streak int;
  v_xp int := least(greatest(coalesce(p_xp, 0), 0), 100);
begin
  if uid is null then raise exception 'not signed in'; end if;

  insert into public.lesson_progress (user_id, lesson_key, best_score, xp_earned)
  values (uid, p_lesson_key, p_score, v_xp)
  on conflict (user_id, lesson_key)
    do update set best_score = greatest(public.lesson_progress.best_score, excluded.best_score)
  returning (xmax = 0) into v_first;

  select p.last_active_date, p.streak into v_last, v_streak from public.profiles p where p.id = uid;
  if v_last is distinct from current_date then
    v_streak := case when v_last = current_date - 1 then coalesce(v_streak, 0) + 1 else 1 end;
  end if;

  update public.profiles
     set xp = profiles.xp + case when v_first then v_xp else 0 end,
         streak = v_streak, last_active_date = current_date, updated_at = now()
   where id = uid;

  return query select p.xp, p.streak from public.profiles p where p.id = uid;
end $$;
grant execute on function public.complete_lesson(text, int, int) to authenticated;

-- Stop students from editing their own xp / streak / role directly
revoke update on public.profiles from authenticated;
grant update (full_name, username, avatar, language) on public.profiles to authenticated;

-- Community posts
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 200),
  tag text not null default 'Other' check (tag in ('Math','Science','Other')),
  created_at timestamptz not null default now()
);
create index if not exists posts_created_idx on public.posts (created_at desc);

create table if not exists public.post_likes (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  primary key (post_id, user_id)
);

alter table public.posts enable row level security;
alter table public.post_likes enable row level security;

drop policy if exists "posts readable" on public.posts;
create policy "posts readable" on public.posts for select using (true);
drop policy if exists "write own posts" on public.posts;
create policy "write own posts" on public.posts for insert with check (auth.uid() = user_id);
drop policy if exists "delete own posts" on public.posts;
create policy "delete own posts" on public.posts for delete using (
  auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

drop policy if exists "likes readable" on public.post_likes;
create policy "likes readable" on public.post_likes for select using (true);
drop policy if exists "like as self" on public.post_likes;
create policy "like as self" on public.post_likes for insert with check (auth.uid() = user_id);
drop policy if exists "unlike as self" on public.post_likes;
create policy "unlike as self" on public.post_likes for delete using (auth.uid() = user_id);

-- ============================================================
-- TALIMI — migration v3: student profile (birthday + grade),
-- grades 1-11, more post topics, and privacy for children's data.
-- Safe to re-run. Run AFTER migration_v2.sql (or use RUN_ME.sql).
-- ============================================================

-- 1) Birthday and grade on the profile
alter table public.profiles add column if not exists birth_date date;
alter table public.profiles add column if not exists grade int;
alter table public.profiles drop constraint if exists profiles_grade_range;
alter table public.profiles add constraint profiles_grade_range check (grade is null or grade between 1 and 11);
alter table public.profiles drop constraint if exists profiles_birth_range;
alter table public.profiles add constraint profiles_birth_range check (birth_date is null or birth_date between date '1990-01-01' and current_date);

-- 2) Sign-up stores birthday + grade straight from the sign-up form
--    (works even when email confirmation is turned on)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare v_birth date; v_grade int;
begin
  begin v_birth := nullif(new.raw_user_meta_data->>'birth_date', '')::date; exception when others then v_birth := null; end;
  begin v_grade := nullif(new.raw_user_meta_data->>'grade', '')::int;       exception when others then v_grade := null; end;
  if v_birth is not null and (v_birth < date '1990-01-01' or v_birth > current_date) then v_birth := null; end if;
  if v_grade is not null and (v_grade < 1 or v_grade > 11) then v_grade := null; end if;
  insert into public.profiles (id, email, full_name, birth_date, grade)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), v_birth, v_grade);
  return new;
end $$;

-- 3) Privacy: other people may only see public columns of a profile.
--    email, birthday and grade are private to the student.
revoke select on public.profiles from anon, authenticated;
grant select (id, full_name, username, avatar, xp, streak, role, language, created_at) on public.profiles to anon, authenticated;
revoke update on public.profiles from authenticated;
grant update (full_name, username, avatar, language, birth_date, grade) on public.profiles to authenticated;

-- A student reads their own private fields through this function
create or replace function public.my_profile()
returns table(grade int, birth_date date)
language sql stable security definer set search_path = public as $$
  select p.grade, p.birth_date from public.profiles p where p.id = auth.uid()
$$;
revoke all on function public.my_profile() from public, anon;
grant execute on function public.my_profile() to authenticated;

-- 4) Posts: more topics (Math, Science, Language, ICT, Chess, Other)
alter table public.posts drop constraint if exists posts_tag_check;
alter table public.posts add constraint posts_tag_check check (tag in ('Math','Science','Language','ICT','Chess','Other'));

-- ============================================================
-- TALIMI — migration v4: admin mode (lessons + abstracts)
-- Run AFTER migration_v3.sql (or use RUN_ME.sql). Safe to re-run.
-- ============================================================

-- Who is an admin? Decided here in the database, never by the browser.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Lessons written by the admin (shown on the lesson path of the chosen subject and grade)
create table if not exists public.custom_lessons (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('math','science','language','ict','chess')),
  grade int not null check (grade between 1 and 11),
  title jsonb not null,        -- {"en": "...", "kk": "...", "ru": "..."}
  learn jsonb,                 -- short explanation, same shape
  visual text,                 -- big line, may use :apple: stickers
  video text check (video is null or video ~ '^[A-Za-z0-9_-]{11}$'),
  icon text not null default 'BookOpen',
  xp int not null default 30 check (xp between 5 and 100),
  quiz jsonb not null,         -- [{"q":{en,kk,ru},"options":{en:[],kk:[],ru:[]},"answer":0}]
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Abstracts (study notes) written by the admin
create table if not exists public.abstracts (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('math','science','language','ict','chess')),
  grade int not null check (grade between 1 and 11),
  title jsonb not null,
  body jsonb not null,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.custom_lessons enable row level security;
alter table public.abstracts enable row level security;

drop policy if exists "anyone reads lessons" on public.custom_lessons;
create policy "anyone reads lessons" on public.custom_lessons for select using (true);
drop policy if exists "admin writes lessons" on public.custom_lessons;
create policy "admin writes lessons" on public.custom_lessons for all using (public.is_admin()) with check (public.is_admin());

drop policy if exists "anyone reads abstracts" on public.abstracts;
create policy "anyone reads abstracts" on public.abstracts for select using (true);
drop policy if exists "admin writes abstracts" on public.abstracts;
create policy "admin writes abstracts" on public.abstracts for all using (public.is_admin()) with check (public.is_admin());

-- Make the owner an admin. This only works if the account ALREADY EXISTS,
-- so sign up with this email first, then run this file.
update public.profiles set role = 'admin' where email = 'nur.games.dev@gmail.com';

-- ============================================================
-- TALIMI — migration v5: register-and-go (no email verification) + more subjects
-- Run AFTER migration_v4.sql (or use RUN_ME.sql). Safe to re-run.
-- ============================================================

-- 1) Confirm every account automatically, at the database level.
--    This works even if "Confirm email" is still switched on in the Supabase dashboard.
create or replace function public.auto_confirm_user()
returns trigger language plpgsql security definer set search_path = public, auth as $$
begin
  new.email_confirmed_at := coalesce(new.email_confirmed_at, now());
  return new;
end $$;
drop trigger if exists auto_confirm_user on auth.users;
create trigger auto_confirm_user before insert on auth.users
  for each row execute function public.auto_confirm_user();

-- Also confirm anyone who signed up earlier and is still waiting for an email
update auth.users set email_confirmed_at = now() where email_confirmed_at is null;

-- 2) New subjects are allowed in admin-written lessons and abstracts
alter table public.custom_lessons drop constraint if exists custom_lessons_subject_check;
alter table public.custom_lessons add constraint custom_lessons_subject_check
  check (subject in ('math','science','language','ict','chess','geography','history','kazakh','logic'));
alter table public.abstracts drop constraint if exists abstracts_subject_check;
alter table public.abstracts add constraint abstracts_subject_check
  check (subject in ('math','science','language','ict','chess','geography','history','kazakh','logic'));

-- ============================================================
-- TALIMI — migration v6: lock down functions (already applied to the live project)
-- ============================================================
-- Trigger functions run automatically; nobody should call them over the API.
revoke execute on function public.auto_confirm_user() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
-- Only signed-in students may record lesson progress.
revoke execute on function public.complete_lesson(text, int, int) from public, anon;
grant execute on function public.complete_lesson(text, int, int) to authenticated;

-- ============================================================
-- TALIMI — migration v7: chess rating (Elo) + post topics for every subject (already applied to the live project)
-- ============================================================
alter table public.profiles add column if not exists chess_elo int;
alter table public.profiles add column if not exists chess_games int not null default 0;
alter table public.profiles drop constraint if exists profiles_chess_elo_range;
alter table public.profiles add constraint profiles_chess_elo_range check (chess_elo is null or chess_elo between 100 and 3000);
grant select (chess_elo, chess_games) on public.profiles to anon, authenticated;

-- One call per finished game. The first rating must be a normal starting rating,
-- and a single game can move the rating by at most 80 points (stops anyone typing a fake rating).
create or replace function public.save_chess_elo(p_elo int)
returns int language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); old int; new_elo int := least(greatest(coalesce(p_elo, 800), 100), 3000);
begin
  if uid is null then raise exception 'not signed in'; end if;
  select chess_elo into old from public.profiles where id = uid;
  if old is null and (new_elo < 600 or new_elo > 1000) then raise exception 'invalid starting rating'; end if;
  if old is not null and abs(new_elo - old) > 80 then raise exception 'rating change too large'; end if;
  update public.profiles set chess_elo = new_elo, chess_games = chess_games + 1, updated_at = now() where id = uid;
  return new_elo;
end $$;
revoke all on function public.save_chess_elo(int) from public, anon;
grant execute on function public.save_chess_elo(int) to authenticated;

alter table public.posts drop constraint if exists posts_tag_check;
alter table public.posts add constraint posts_tag_check
  check (tag in ('Math','Science','Language','ICT','Chess','Geography','History','Kazakh','Logic','Other'));
