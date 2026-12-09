-- A1-only role split. Existing super = Admin, existing staff host = Host.
-- No changes to role assignments, non-demo policies, participant data, or active programme state.
begin;
alter policy demo35_super_update on public.demo35_state
 using (id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role()) in ('super','host'))
 with check (id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role()) in ('super','host'));
-- Runs before existing guard/derived-field/revision triggers. Host may change only live cue fields.
create function demo35_private.host_cue_guard405() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 if current_user='authenticated' and public.dl_my_role()='host' then
  if (to_jsonb(new)-array['stage','released_through','survey_open','announcement','display_mode','spotlight','display_lang','timer_duration','timer_left','timer_end','arrival_page','ambient_playing']::text[])
     is distinct from
     (to_jsonb(old)-array['stage','released_through','survey_open','announcement','display_mode','spotlight','display_lang','timer_duration','timer_left','timer_end','arrival_page','ambient_playing']::text[])
     or new.released_through<old.released_through or (old.survey_open and not new.survey_open) then
   raise exception 'Admin-only setting' using errcode='42501';
  end if;
  if old.rotation_status='armed' and ((new.stage is distinct from old.stage and (old.stage between 8 and 19 or new.stage>=9)) or (old.stage between 9 and 19 and (new.timer_duration,new.timer_left,new.timer_end) is distinct from (old.timer_duration,old.timer_left,old.timer_end))) then
   raise exception 'Pause automatic rotation first' using errcode='42501';
  end if;
 end if;
 return new;
end $$;
revoke all on function demo35_private.host_cue_guard405() from public,anon,authenticated;
create trigger a00_demo35_host_cue_guard405 before update on public.demo35_state for each row execute function demo35_private.host_cue_guard405();
alter policy demo35_rush_admin on public.demo35_rush_world
 using (id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role()) in ('super','host'))
 with check (id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role()) in ('super','host'));
create or replace function demo35_private.opening_admin(p_action text,p_round bigint,p_goal integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then raise exception 'Not authorized' using errcode='42501'; end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if p_round is distinct from s.opening_round then raise exception 'Opening round changed' using errcode='22023'; end if;
 if s.stage<>1 then raise exception 'Select Opening first' using errcode='22023'; end if;
 if p_action='start' then
  if p_goal is null or p_goal not between 1 and 10000 then raise exception 'Invalid opening target' using errcode='22023'; end if;
  update public.demo35_state set opening_round=opening_round+1,opening_goal=p_goal,opening_total=0,opening_contributors=0,opening_active=true,opened=false where id=s.id returning * into s;
 elsif p_action='pause' then
  update public.demo35_state set opening_active=false where id=s.id returning * into s;
 elsif p_action='resume' then
  if s.opening_round=0 or s.opened then raise exception 'Start a new opening round' using errcode='22023'; end if;
  update public.demo35_state set opening_active=true where id=s.id returning * into s;
 elsif p_action='finish' then
  update public.demo35_state set opening_active=false,opened=true,opening_total=opening_goal where id=s.id returning * into s;
 else raise exception 'Invalid opening action' using errcode='22023'; end if;
 return to_jsonb(s);
end $$;

create or replace function public.demo38_close_curtain(p_revision bigint) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then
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

create or replace function public.demo40_recover_opening(p_round bigint) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then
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
create or replace function public.demo43_rotation_control(p_action text,p_revision bigint,p_date date default null,p_zone text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype; slots jsonb; frozen jsonb:='[]'::jsonb; i integer; a timestamptz; b timestamptz; previous_end timestamptz; start_text text; end_text text; span_seconds numeric;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') or (p_action is distinct from 'pause' and p_action is distinct from 'resume' and public.dl_my_role() is distinct from 'super') then raise exception 'Not authorized' using errcode='42501';end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.revision is distinct from p_revision then raise exception 'Programme state changed' using errcode='22023';end if;
 if p_action='pause' then
  if s.rotation_status='armed' then
   update public.demo35_state set rotation_status='paused',timer_left=case when stage between 9 and 19 and timer_end is not null then greatest(0,least(timer_duration,ceil(extract(epoch from timer_end-clock_timestamp()))::integer)) else timer_left end,timer_end=case when stage between 9 and 19 then null else timer_end end where id=s.id returning * into s;
  end if;
  perform demo35_private.rotation_job403(false);return to_jsonb(s);
 end if;
 if p_action='resume' then
  if s.rotation_status<>'paused' or s.stage>19 or jsonb_array_length(s.rotation_slots)<>6 or (s.rotation_slots->5->>'end_at')::timestamptz<=clock_timestamp() then raise exception 'No resumable rotation timetable' using errcode='22023';end if;
  update public.demo35_state set rotation_status='armed' where id=s.id;
  perform demo35_private.rotation_job403(true);
  perform demo35_private.rotation_tick403();
  select * into strict s from public.demo35_state where id='stakeholder';
  return to_jsonb(s);
 end if;
 if p_action is distinct from 'arm' or p_date is null or p_zone is null or not exists(select 1 from pg_timezone_names where name=p_zone) or s.stage>19 then raise exception 'Invalid rotation setup' using errcode='22023';end if;
 select time_slots into slots from public.fastpass_config where id=1;
 if jsonb_typeof(slots) is distinct from 'array' or jsonb_array_length(slots)<>6 then raise exception 'Six valid FastPass slots required' using errcode='22023';end if;
 for i in 0..5 loop
  start_text:=slots->i->>'start';end_text:=slots->i->>'end';
  if start_text is null or end_text is null or start_text!~'^([01][0-9]|2[0-3]):[0-5][0-9]$' or end_text!~'^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'Six valid FastPass slots required' using errcode='22023';end if;
  a:=(p_date+start_text::time) at time zone p_zone;b:=(p_date+end_text::time) at time zone p_zone;
  span_seconds:=extract(epoch from b-a);
  if span_seconds not between 60 and 7200 or (i>0 and extract(epoch from a-previous_end) not between 60 and 7200) then raise exception 'Six valid FastPass slots required' using errcode='22023';end if;
  frozen:=frozen||jsonb_build_array(jsonb_build_object('start',start_text,'end',end_text,'start_at',a,'end_at',b));previous_end:=b;
 end loop;
 if b<=clock_timestamp() then raise exception 'Rotation timetable has already ended' using errcode='22023';end if;
 update public.demo35_state set rotation_status='armed',rotation_date=p_date,rotation_zone=p_zone,rotation_slots=frozen where id=s.id;
 perform demo35_private.rotation_job403(true);
 perform demo35_private.rotation_tick403();
 select * into strict s from public.demo35_state where id='stakeholder';
 return to_jsonb(s);
end $$;
-- Existing RPC grants are preserved by CREATE OR REPLACE; explicitly retain anonymous denial.
revoke all on function demo35_private.opening_admin(text,bigint,integer),public.demo38_close_curtain(bigint),public.demo40_recover_opening(bigint),public.demo43_rotation_control(text,bigint,date,text) from public,anon;
grant execute on function demo35_private.opening_admin(text,bigint,integer),public.demo38_close_curtain(bigint),public.demo40_recover_opening(bigint),public.demo43_rotation_control(text,bigint,date,text) to authenticated;
-- Registration and aggregate evaluation remain super-admin-only.
commit;
