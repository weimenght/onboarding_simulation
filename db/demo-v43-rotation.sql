-- A1: shared Day 1 FastPass rotation clock. Apply before frontend release.
begin;
create extension if not exists pg_cron with schema pg_catalog;
alter table public.demo35_state
 add column rotation_status text not null default 'idle' check(rotation_status in ('idle','armed','paused','complete')),
 add column rotation_date date,
 add column rotation_zone text,
 add column rotation_slots jsonb not null default '[]'::jsonb;
-- No direct browser UPDATE grants on schedule fields; preserve existing RLS.
create function demo35_private.rotation_job403(p_active boolean) returns void
language plpgsql security invoker set search_path='' as $$
declare job bigint;
begin
 select jobid into strict job from cron.job where jobname='a1-demo-station-rotation403' and username=current_user;
 perform cron.alter_job(job_id:=job,active:=p_active);
end $$;
revoke all on function demo35_private.rotation_job403(boolean) from public,anon,authenticated;

create function demo35_private.rotation_target403(p_slots jsonb,p_now timestamptz)
returns table(stage integer, starts timestamptz, ends timestamptz, complete boolean)
language plpgsql stable security invoker set search_path='' as $$
declare i integer; a timestamptz; b timestamptz; n timestamptz;
begin
 if jsonb_array_length(p_slots)<>6 then return;end if;
 for i in 0..5 loop
  a:=(p_slots->i->>'start_at')::timestamptz;b:=(p_slots->i->>'end_at')::timestamptz;
  if p_now<a then return;end if;
  if p_now<b then return query select 9+2*i,a,b,false;return;end if;
  if i<5 then n:=(p_slots->(i+1)->>'start_at')::timestamptz;
   if p_now<n then return query select 10+2*i,b,n,false;return;end if;
  else return query select 19,a,b,true;return;
  end if;
 end loop;
end $$;
revoke all on function demo35_private.rotation_target403(jsonb,timestamptz) from public,anon,authenticated;

create function demo35_private.rotation_tick403() returns void
language plpgsql security invoker set search_path='' as $$
declare s public.demo35_state%rowtype; t record; now_at timestamptz; duration integer;
begin
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.rotation_status<>'armed' then perform demo35_private.rotation_job403(false);return;end if;
 now_at:=clock_timestamp();
 if s.stage>19 then
  update public.demo35_state set rotation_status='paused' where id=s.id;
  perform demo35_private.rotation_job403(false);return;
 end if;
 select * into t from demo35_private.rotation_target403(s.rotation_slots,now_at);
 if not found then return;end if;
 -- Wait until Lunch; do not interrupt earlier sessions or launch an entirely missed block.
 if s.stage<8 or (s.stage=8 and t.complete) then
  if t.complete then update public.demo35_state set rotation_status='paused' where id=s.id;perform demo35_private.rotation_job403(false);end if;
  return;
 end if;
 if t.stage<s.stage then return;end if;
 duration:=extract(epoch from t.ends-t.starts)::integer;
 if t.complete then
  update public.demo35_state set stage=19,released_through=greatest(released_through,19),rotation_status='complete',timer_duration=duration,timer_left=0,timer_end=null,spotlight='all' where id=s.id;
  perform demo35_private.rotation_job403(false);
 elsif s.stage is distinct from t.stage or s.timer_end is distinct from t.ends or s.timer_duration is distinct from duration then
  update public.demo35_state set stage=t.stage,released_through=greatest(released_through,t.stage-1),timer_duration=duration,timer_left=duration,timer_end=t.ends,spotlight='all' where id=s.id;
 end if;
end $$;
revoke all on function demo35_private.rotation_tick403() from public,anon,authenticated;

create function demo35_private.rotation_guard403() returns trigger
language plpgsql security invoker set search_path='' as $$
begin
 if new.stage=0 and new.released_through=-1 and not new.opened and (old.stage<>0 or old.released_through<>-1 or old.opened) then
  new.rotation_status:='idle';new.rotation_date:=null;new.rotation_zone:=null;new.rotation_slots:='[]'::jsonb;
 elsif old.rotation_status='armed' and (new.stage>19 or (old.stage>=8 and new.stage<8)) then
  new.rotation_status:='paused';
 end if;
 -- Automatic countdown is confined to station cues.
 if old.stage between 9 and 19 and new.stage not between 9 and 19 then
  new.timer_end:=null;new.timer_left:=new.timer_duration;
 end if;
 return new;
end $$;
revoke all on function demo35_private.rotation_guard403() from public,anon,authenticated;
create trigger demo35_rotation_guard403 before update on public.demo35_state for each row execute function demo35_private.rotation_guard403();

create function public.demo43_rotation_control(p_action text,p_revision bigint,p_date date default null,p_zone text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype; slots jsonb; frozen jsonb:='[]'::jsonb; i integer; a timestamptz; b timestamptz; previous_end timestamptz; start_text text; end_text text; span_seconds numeric;
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then raise exception 'Not authorized' using errcode='42501';end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.revision is distinct from p_revision then raise exception 'Programme state changed' using errcode='22023';end if;
 if p_action='pause' then
  if s.rotation_status='armed' then
   update public.demo35_state set rotation_status='paused',timer_left=case when stage between 9 and 19 and timer_end is not null then greatest(0,least(timer_duration,ceil(extract(epoch from timer_end-clock_timestamp()))::integer)) else timer_left end,timer_end=case when stage between 9 and 19 then null else timer_end end where id=s.id returning * into s;
  end if;
  perform demo35_private.rotation_job403(false);return to_jsonb(s);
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
revoke all on function public.demo43_rotation_control(text,bigint,date,text) from public,anon,authenticated;
grant execute on function public.demo43_rotation_control(text,bigint,date,text) to authenticated;
-- Inactive until explicitly armed. No existing programme state is updated by migration.
select cron.schedule('a1-demo-station-rotation403','10 seconds','select demo35_private.rotation_tick403()');
select demo35_private.rotation_job403(false);
commit;
