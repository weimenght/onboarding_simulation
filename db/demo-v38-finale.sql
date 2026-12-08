-- V3.8.3 additive, isolated demo closing ceremony. Review/apply separately before frontend deployment.
begin;
alter table public.demo35_state add column finale_started_at timestamptz;
-- No new column UPDATE grant: only the authorized RPC may start the cue.
create function demo35_private.finale_guard() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 if new.stage<>24 or new.stage is distinct from old.stage then
  new.finale_started_at:=null;
 elsif old.finale_started_at is not null then
  new.finale_started_at:=old.finale_started_at;
 end if;
 return new;
end $$;
revoke all on function demo35_private.finale_guard() from public,anon,authenticated;
create trigger demo38_finale_guard before update on public.demo35_state
 for each row execute function demo35_private.finale_guard();
create function public.demo38_close_curtain(p_revision bigint) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype;
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then
  raise exception 'Not authorized' using errcode='42501';
 end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.stage<>24 then raise exception 'Select Conclusion first' using errcode='22023'; end if;
 if s.finale_started_at is not null then return to_jsonb(s); end if;
 if s.revision is distinct from p_revision then raise exception 'Programme state changed' using errcode='22023'; end if;
 if s.display_mode='blank' then raise exception 'Restore Programme display first' using errcode='22023'; end if;
 update public.demo35_state set finale_started_at=clock_timestamp() where id=s.id returning * into s;
 return to_jsonb(s);
end $$;
revoke all on function public.demo38_close_curtain(bigint) from public,anon,authenticated;
grant execute on function public.demo38_close_curtain(bigint) to authenticated;
commit;
