-- V3.8.4: isolated demo presentation-only cues; existing super-admin RLS remains authoritative.
begin;
alter table public.demo35_state
 add column arrival_page smallint not null default 0 check (arrival_page between 0 and 2),
 add column ambient_playing boolean not null default false;
grant update (arrival_page,ambient_playing) on public.demo35_state to authenticated;
create function demo35_private.presentation_cue_guard384() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 if new.stage is distinct from old.stage then
  new.arrival_page:=0;
  new.ambient_playing:=false;
 end if;
 if new.stage<>0 then new.arrival_page:=0; end if;
 if new.arrival_page is distinct from old.arrival_page then new.ambient_playing:=false; end if;
 if new.display_mode<>'auto' or not (new.stage in (2,4,8,20) or (new.stage=0 and new.arrival_page=2)) then new.ambient_playing:=false; end if;
 if new.stage=0 and new.released_through=-1 and not new.opened and (old.stage<>0 or old.released_through<>-1 or old.opened) then new.arrival_page:=0;new.ambient_playing:=false;end if;
 return new;
end $$;
revoke all on function demo35_private.presentation_cue_guard384() from public,anon,authenticated;
create trigger demo38_presentation_cue_guard384 before update on public.demo35_state
 for each row execute function demo35_private.presentation_cue_guard384();
commit;
