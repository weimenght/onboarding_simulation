-- V3.8.3 isolated demo: programme visits, not participant attendance.
begin;
alter table public.demo35_state
 add column social_visit_mask smallint not null default 0 check (social_visit_mask between 0 and 7);
-- No UPDATE grant for this field; server derives it from confirmed stage changes.
create function demo35_private.social_visit_next(p_mask integer,p_stage integer,p_reset boolean) returns smallint
language sql immutable security invoker set search_path='' as $$
 select (case when p_reset then 0 else (p_mask | case p_stage when 4 then 1 when 8 then 2 when 20 then 4 else 0 end) end)::smallint
$$;
revoke all on function demo35_private.social_visit_next(integer,integer,boolean) from public,anon,authenticated;
grant execute on function demo35_private.social_visit_next(integer,integer,boolean) to authenticated;
create function demo35_private.social_visit_guard() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 new.social_visit_mask:=demo35_private.social_visit_next(old.social_visit_mask,new.stage,
  new.stage=0 and new.released_through=-1 and not new.opened);
 return new;
end $$;
revoke all on function demo35_private.social_visit_guard() from public,anon,authenticated;
create trigger demo38_social_visit_guard before update on public.demo35_state
 for each row execute function demo35_private.social_visit_guard();
-- Only the current social stage is verifiable at migration time. Do not invent skipped visits.
update public.demo35_state set social_visit_mask=demo35_private.social_visit_next(0,stage,false)
 where stage in (4,8,20);
commit;
