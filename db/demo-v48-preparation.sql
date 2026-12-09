-- V1.1.0: Admin preparation and Host operations; no reset or active cue changes on install.
begin;
create table demo35_private.staff_preparation(
 id text primary key check(id='stakeholder'),
 opening_target integer not null check(opening_target between 1 and 10000),
 invitation_digest bytea,
 rush_available boolean not null default true,
 announcement_draft text not null default '' check(char_length(announcement_draft)<=240),
 revision bigint not null default 0
);
alter table demo35_private.staff_preparation enable row level security;
revoke all on demo35_private.staff_preparation from public,anon,authenticated;
-- Preserve the existing opening target and current invitation digest; do not publish or change anything.
insert into demo35_private.staff_preparation(id,opening_target,invitation_digest,rush_available)
 select s.id,s.opening_goal,i.digest,true from public.demo35_state s left join demo35_private.invitation i on i.id=s.id where s.id='stakeholder';
create function public.demo48_staff_preparation() returns jsonb
language plpgsql security definer set search_path='' as $$
declare p demo35_private.staff_preparation%rowtype;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then raise exception 'Not authorized' using errcode='42501';end if;
 select * into strict p from demo35_private.staff_preparation where id='stakeholder';
 return jsonb_build_object('revision',p.revision,'opening_target',p.opening_target,'invitation_ready',p.invitation_digest is not null,'rush_available',p.rush_available,'announcement_draft',p.announcement_draft);
end $$;
create function public.demo48_save_preparation(p_revision bigint,p_goal integer,p_code text,p_rush boolean,p_draft text) returns jsonb
language plpgsql security definer set search_path='' as $$
declare p demo35_private.staff_preparation%rowtype; normalized text;
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then raise exception 'Not authorized' using errcode='42501';end if;
 perform 1 from public.demo35_state where id='stakeholder' for update;
 select * into strict p from demo35_private.staff_preparation where id='stakeholder' for update;
 if p.revision is distinct from p_revision then raise exception 'Preparation changed. Reload before saving.' using errcode='22023';end if;
 if p_goal is null or p_goal not between 1 and 10000 or p_rush is null or p_draft is null or char_length(p_draft)>240 then raise exception 'Invalid preparation settings' using errcode='22023';end if;
 if p_code is not null then
  normalized:=demo35_private.invitation_normalize406(p_code);
  if char_length(p_code)>64 or normalized !~ '^[a-z0-9]{8,32}$' or normalized !~ '[a-z]' or normalized !~ '[0-9]' then raise exception 'Use 8–32 letters and numbers including at least one of each' using errcode='22023';end if;
 end if;
 update demo35_private.staff_preparation set opening_target=p_goal,invitation_digest=case when normalized is null then p.invitation_digest else sha256(convert_to(normalized,'UTF8')) end,rush_available=p_rush,announcement_draft=btrim(p_draft),revision=revision+1 where id=p.id;
 if not p_rush then update public.demo35_rush_world set enabled=false where id=p.id and enabled;end if;
 return public.demo48_staff_preparation();
end $$;
create or replace function demo35_private.opening_admin(p_action text,p_round bigint,p_goal integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then raise exception 'Not authorized' using errcode='42501'; end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if p_round is distinct from s.opening_round then raise exception 'Opening round changed' using errcode='22023'; end if;
 if s.stage<>1 then raise exception 'Select Opening first' using errcode='22023'; end if;
 if p_action='start' then
  select opening_target into strict p_goal from demo35_private.staff_preparation where id=s.id;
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
create or replace function public.demo46_session_control(p_action text,p_revision bigint,p_code text default null,p_confirmation text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype; prep demo35_private.staff_preparation%rowtype; new_digest bytea;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then raise exception 'Not authorized' using errcode='42501';end if;
 if p_action is null or p_action not in ('new','open','close') then raise exception 'Invalid session action' using errcode='22023';end if;
 if p_action='new' and p_confirmation is distinct from 'START NEW SESSION' then raise exception 'Confirm new session explicitly' using errcode='22023';end if;
 perform pg_advisory_xact_lock(460035::bigint);
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.revision is distinct from p_revision then raise exception 'Programme state changed' using errcode='22023';end if;
 select * into strict prep from demo35_private.staff_preparation where id=s.id;
 if p_code is not null then raise exception 'Invitation codes are prepared by Admin' using errcode='42501';end if;
 if p_action in ('new','open') then
  new_digest:=prep.invitation_digest;
  if new_digest is null then raise exception 'Ask Admin to prepare an invitation code first' using errcode='22023';end if;
 end if;
 if p_action='new' then
  -- One transaction; FK children first. Only the A1 demo singleton cohort, never other event tables.
  perform demo35_private.rotation_job403(false);
  delete from demo35_private.encounter_codes where session_id=s.id;
  delete from demo35_private.encounters where session_id=s.id;
  delete from demo35_private.final_evaluation where session_id=s.id;
  delete from demo35_private.activity_evaluation where session_id=s.id;
  delete from demo35_private.learning_moments where session_id=s.id;
  delete from demo35_private.rush_answers where session_id=s.id;
  delete from demo35_private.rush_contributions where session_id=s.id;
  delete from demo35_private.opening_taps where session_id=s.id;
  delete from demo35_private.teams where session_id=s.id;
  delete from demo35_private.members where session_id=s.id;
  update public.demo35_rush_world set enabled=prep.rush_available,discoveries='{}'::jsonb where id=s.id;
  update public.demo35_state set session_generation=session_generation+1,stage=0,arrival_page=0,released_through=-1,opened=false,survey_open=false,announcement='',display_mode='auto',spotlight='all',display_lang=0,
   timer_duration=600,timer_left=600,timer_end=null,registration_open=true,registered_count=0,opening_round=opening_round+1,opening_active=false,opening_total=0,opening_contributors=0,opening_reveal_at=null,opening_recovery_at=null,finale_started_at=null,social_visit_mask=0,ambient_playing=false,rotation_status='idle',rotation_date=null,rotation_zone=null,rotation_slots='[]'::jsonb
   where id=s.id returning * into s;
 elsif p_action='open' then
  update public.demo35_state set registration_open=true where id=s.id returning * into s;
 else
  update public.demo35_state set registration_open=false where id=s.id returning * into s;
 end if;
 if p_action='close' then delete from demo35_private.invitation where id=s.id;
 else insert into demo35_private.invitation(id,digest) values(s.id,new_digest) on conflict(id) do update set digest=excluded.digest;end if;
 return jsonb_build_object('state',to_jsonb(s),'open',s.registration_open,'code',null);
end $$;
-- D-Rush availability is configuration; operational pause/resume is staff-controlled.
revoke update(enabled) on public.demo35_rush_world from authenticated;
create function public.demo48_rush_control(p_enabled boolean,p_revision bigint) returns jsonb
language plpgsql security definer set search_path='' as $$
declare w public.demo35_rush_world%rowtype;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then raise exception 'Not authorized' using errcode='42501';end if;
 perform 1 from public.demo35_state where id='stakeholder' for update;
 if p_enabled is null or (p_enabled and not (select rush_available from demo35_private.staff_preparation where id='stakeholder')) then raise exception 'D-Rush is disabled by Admin' using errcode='42501';end if;
 select * into strict w from public.demo35_rush_world where id='stakeholder' for update;
 if w.revision is distinct from p_revision then raise exception 'Shared world changed. Try again.' using errcode='22023';end if;
 update public.demo35_rush_world set enabled=p_enabled where id=w.id returning * into w;
 return to_jsonb(w);
end $$;
-- A direct Host PATCH may only publish the saved draft or remove a message.
create function demo35_private.host_announcement_guard408() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is not null and public.dl_my_role()='host' and new.announcement is distinct from old.announcement and new.announcement<>'' and new.announcement is distinct from (select announcement_draft from demo35_private.staff_preparation where id=old.id) then
  raise exception 'Publish the announcement prepared by Admin' using errcode='42501';
 end if;
 return new;
end $$;
revoke all on function demo35_private.host_announcement_guard408() from public,anon,authenticated;
create trigger a01_demo35_host_announcement_guard408 before update on public.demo35_state for each row execute function demo35_private.host_announcement_guard408();
revoke all on function public.demo48_staff_preparation(),public.demo48_save_preparation(bigint,integer,text,boolean,text),public.demo48_rush_control(boolean,bigint) from public,anon,authenticated;
grant execute on function public.demo48_staff_preparation(),public.demo48_save_preparation(bigint,integer,text,boolean,text),public.demo48_rush_control(boolean,bigint) to authenticated;
commit;
