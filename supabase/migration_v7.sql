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
