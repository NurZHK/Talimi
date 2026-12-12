-- ============================================================
-- TALIMI — Supabase schema
-- Run this in: Supabase Dashboard → SQL Editor → New query → Run
-- ============================================================

-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'student' check (role in ('student', 'admin')),
  language text not null default 'en' check (language in ('kk','ru','en','tr')),
  streak int not null default 0,
  xp int not null default 0,
  last_active_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Lessons (admin creates these)
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('math', 'science', 'ict')),
  grade int not null check (grade between 1 and 4),
  title_en text not null,
  title_kk text,
  title_ru text,
  title_tr text,
  description_en text,
  description_kk text,
  description_ru text,
  description_tr text,
  content_en text,          -- lesson body / explanation
  content_kk text,
  content_ru text,
  content_tr text,
  xp int not null default 20,
  duration_minutes int not null default 10,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists lessons_subject_grade_idx on public.lessons (subject, grade, sort_order);

-- Progress (student completes lessons)
create table if not exists public.progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default true,
  xp_earned int not null default 0,
  completed_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create index if not exists progress_user_idx on public.progress (user_id);

-- RLS
alter table public.profiles enable row level security;
alter table public.lessons enable row level security;
alter table public.progress enable row level security;

-- Profiles policies
drop policy if exists "Public profiles are viewable by everyone" on public.profiles;
create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (true);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Lessons policies
drop policy if exists "Published lessons are public" on public.lessons;
create policy "Published lessons are public"
  on public.lessons for select using (is_published = true or exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'
  ));

drop policy if exists "Admins can insert lessons" on public.lessons;
create policy "Admins can insert lessons"
  on public.lessons for insert with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "Admins can update lessons" on public.lessons;
create policy "Admins can update lessons"
  on public.lessons for update using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

drop policy if exists "Admins can delete lessons" on public.lessons;
create policy "Admins can delete lessons"
  on public.lessons for delete using (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin')
  );

-- Progress policies
drop policy if exists "Users see own progress" on public.progress;
create policy "Users see own progress"
  on public.progress for select using (auth.uid() = user_id);

drop policy if exists "Users insert own progress" on public.progress;
create policy "Users insert own progress"
  on public.progress for insert with check (auth.uid() = user_id);

drop policy if exists "Users update own progress" on public.progress;
create policy "Users update own progress"
  on public.progress for update using (auth.uid() = user_id);

-- Helper: promote user to admin (run manually after signup)
-- update public.profiles set role = 'admin' where email = 'your@email.com';
