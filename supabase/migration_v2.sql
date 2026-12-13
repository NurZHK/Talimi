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
