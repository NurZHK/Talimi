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
