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
