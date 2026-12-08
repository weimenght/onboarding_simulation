-- A1 issues #27/#28: additive demo-only audio and emergency reveal cues.
-- Apply separately after review. No event reset or participant writes.
begin;
create or replace function demo35_private.presentation_cue_guard384() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 if new.stage is distinct from old.stage then new.arrival_page:=0; end if;
 if new.stage<>0 then new.arrival_page:=0; end if;
 if new.stage=0 and new.released_through=-1 and not new.opened and (old.stage<>0 or old.released_through<>-1 or old.opened) then new.arrival_page:=0; end if;
 if not (new.stage in (2,4,8,20) or (new.stage=0 and new.arrival_page=2)) then
   new.ambient_playing:=false;
 elsif new.stage is distinct from old.stage or new.arrival_page is distinct from old.arrival_page then
   new.ambient_playing:=true;
 end if;
 -- On the same cue, preserve explicit pause across polling, unrelated writes and display mode changes.
 return new;
end $$;
alter table public.demo35_state
 add column opening_reveal_at timestamptz,
 add column opening_recovery_at timestamptz;
-- Public read via existing state policy; no direct column UPDATE grants.
create function demo35_private.opening_cue_guard400() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 if new.stage<>1 or new.stage is distinct from old.stage or new.opening_round is distinct from old.opening_round or not new.opened then
   new.opening_reveal_at:=null;
   new.opening_recovery_at:=null;
 elsif new.opened and not old.opened then
   new.opening_reveal_at:=clock_timestamp();
 elsif old.opening_reveal_at is not null then
   new.opening_reveal_at:=old.opening_reveal_at;
 end if;
 if new.stage=1 and new.opened and old.opening_recovery_at is not null and new.opening_round=old.opening_round and new.stage=old.stage then
   new.opening_recovery_at:=old.opening_recovery_at;
 end if;
 return new;
end $$;
revoke all on function demo35_private.opening_cue_guard400() from public,anon,authenticated;
create trigger demo35_opening_cue_guard400 before update on public.demo35_state
 for each row execute function demo35_private.opening_cue_guard400();
create function public.demo40_recover_opening(p_round bigint) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype;
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then
   raise exception 'Not authorized' using errcode='42501';
 end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.stage<>1 then raise exception 'Select Opening first' using errcode='22023'; end if;
 if s.opening_round is distinct from p_round then raise exception 'Opening round changed' using errcode='22023'; end if;
 if s.display_mode<>'auto' then raise exception 'Restore Programme display first' using errcode='22023'; end if;
 if s.opening_recovery_at is not null then return to_jsonb(s); end if;
 update public.demo35_state set opened=true,opening_active=false,opening_recovery_at=clock_timestamp()
 where id=s.id returning * into s;
 return to_jsonb(s);
end $$;
revoke all on function public.demo40_recover_opening(bigint) from public,anon,authenticated;
grant execute on function public.demo40_recover_opening(bigint) to authenticated;
commit;
