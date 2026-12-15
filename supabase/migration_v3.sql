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
