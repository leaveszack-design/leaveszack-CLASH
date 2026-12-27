-- Boss fights need several winners. The rest is about keeping people out.

-- A live update used to be the whole game, on a line named after the four-letter code, and anyone could speak on it.
-- Now it only says "something happened", on a private line with a name nobody can guess. What happened comes from the server, for people with a seat.
alter table public.games add column wire text not null default replace(gen_random_uuid()::text, '-', '');
create or replace function private.tell_phones() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  perform realtime.send(jsonb_build_object('v', new.version), 'moved', 'clash:' || new.wire, true);
  return null;
end $$;
-- Phones may listen on a line. Nothing lets them speak on one, so nobody can fake an update.
create policy "phones can listen, and only listen" on realtime.messages for select to anon
  using (extension = 'broadcast' and (select realtime.topic()) ~ '^clash:[0-9a-f]{32}$');

-- Only a hash of each seat's key is kept, so reading the table wouldn't get anyone into a game.
update public.games g set keys = (select coalesce(jsonb_object_agg(k.key, encode(sha256(convert_to(k.value, 'UTF8')), 'hex')), '{}') from jsonb_each_text(g.keys) k);

alter table public.results add column won int[];
update public.results set won = case when winner is null then '{}'::int[] else array[winner] end;

-- Nothing absurd gets saved, even if the server's own checks had a hole.
alter table public.games add constraint games_sane check (wire ~ '^[0-9a-f]{32}$' and octet_length(state::text) < 60000 and octet_length(keys::text) < 2000);
alter table public.results add constraint results_sane check (cardinality(names) between 1 and 6 and octet_length(names::text) < 900 and cardinality(won) <= 6 and length(format) < 20 and length(place) < 60 and length(best) < 60);

-- How often an address has tried something lately. The address is a one-way hash that changes every day, and rows go away after an hour.
create table private.knocks (asker text not null, kind text not null, since timestamptz not null, n int not null, primary key (asker, kind, since));
alter table private.knocks enable row level security;
create function public.knock(who text, what text, most int, mins int, more int default 1) returns boolean language plpgsql security definer set search_path = '' as $$
declare slot timestamptz := date_bin(make_interval(mins => mins), now(), 'epoch'::timestamptz); seen int;
begin
  if more > 0 then
    delete from private.knocks where since < now() - interval '1 hour';
    insert into private.knocks as k (asker, kind, since, n) values (who, what, slot, more) on conflict (asker, kind, since) do update set n = k.n + excluded.n returning k.n into seen;
  else
    select k.n into seen from private.knocks k where k.asker = who and k.kind = what and k.since = slot;
  end if;
  return coalesce(seen, 0) <= most;
end $$;

-- Only the game's own server gets to the tables: nothing for phones now, and nothing by default for anything added later.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.knock(text, text, int, int, int) to service_role;
revoke all on schema private from public, anon, authenticated;
alter default privileges for role postgres in schema public revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public revoke all on sequences from anon, authenticated;
alter default privileges for role postgres in schema public revoke execute on functions from anon, authenticated;
alter default privileges for role postgres revoke execute on functions from public;
create policy "phones never touch this" on public.games as restrictive for all to anon, authenticated using (false) with check (false);
create policy "phones never touch this" on public.results as restrictive for all to anon, authenticated using (false) with check (false);
create policy "phones never touch this" on private.knocks as restrictive for all to anon, authenticated using (false) with check (false);
