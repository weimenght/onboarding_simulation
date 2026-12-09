-- V1.1.0: QR invitation alias for the active registration only.
-- Apply after v49. No reset, change to registration status or participant records.
begin;
alter table demo35_private.invitation add column qr_token uuid not null default gen_random_uuid();
create or replace function demo35_private.guest(p_action text,p_token text,p_payload jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare
 s public.demo35_state%rowtype;
 m demo35_private.members%rowtype;
 team demo35_private.teams%rowtype;
 digest bytea; invite text; nick text; av integer; g integer; leader_id uuid; group_name text;
begin
 if auth.uid() is not null then raise exception 'Use guest endpoint without staff credentials' using errcode='42501'; end if;
 if p_token is null or p_token !~ '^[0-9a-f]{64}$' then raise exception 'Invalid browser identity' using errcode='22023'; end if;
 if p_action not in ('availability','register','me','team') then raise exception 'Invalid operation' using errcode='22023'; end if;
 perform pg_advisory_xact_lock_shared(460035::bigint);
 digest:=sha256(convert_to(p_token,'UTF8'));
 -- Serialize registrations and group changes with admin operations, not ordinary reads.
 if p_action in ('register','team') then select * into s from public.demo35_state where id='stakeholder' for update;
 else select * into s from public.demo35_state where id='stakeholder'; end if;
 select * into m from demo35_private.members where session_id='stakeholder' and token_digest=digest;
 if p_action='availability' or (p_action='register' and m.id is null) then
  if s.session_generation>0 and coalesce(p_payload->>'session_generation','')<>s.session_generation::text then raise exception 'New session — refresh and join again' using errcode='42501';end if;
  invite:=demo35_private.invitation_normalize406(p_payload->>'invite');
  if not s.registration_open or not exists(select 1 from demo35_private.invitation i where i.id=s.id and ((invite ~ '^[a-z0-9]{8,32}$' and i.digest=sha256(convert_to(invite,'UTF8'))) or (p_payload->>'join_token'=i.qr_token::text))) then
   raise exception 'Registration is closed or invitation is invalid' using errcode='42501';
  end if;
  if s.registered_count>=400 then raise exception 'Demo is full' using errcode='22023'; end if;
  if p_action='availability' then
   return jsonb_build_object('avatars',coalesce((select jsonb_agg(x.avatar) from demo35_private.members x where x.session_id='stakeholder'),'[]'::jsonb),'group_count',s.group_count);
  end if;
 end if;
 if p_action='register' and m.id is null then
  if p_payload->>'consent' is distinct from 'true' then raise exception 'Consent is required' using errcode='22023'; end if;
  nick:=btrim(coalesce(p_payload->>'nickname','')); av:=(p_payload->>'avatar')::integer;
  if char_length(nick) not between 1 and 32 or nick ~ '[[:cntrl:]]' or av is null or av not between 0 and 4319 then
   raise exception 'Invalid nickname or avatar' using errcode='22023';
  end if;
  if exists(select 1 from demo35_private.members x where x.session_id='stakeholder' and x.name_key=lower(nick)) then raise exception 'Nickname already taken' using errcode='23505'; end if;
  if exists(select 1 from demo35_private.members x where x.session_id='stakeholder' and x.avatar=av) then raise exception 'Avatar already taken' using errcode='23505'; end if;
  select i into g from generate_series(1,s.group_count) i
   order by (select count(*) from demo35_private.members x where x.session_id='stakeholder' and x.group_no=i),random() limit 1;
  insert into demo35_private.members(session_id,token_digest,nickname,avatar,group_no) values('stakeholder',digest,nick,av,g) returning * into m;
  update public.demo35_state set registered_count=registered_count+1 where id='stakeholder' returning * into s;
 end if;
 if m.id is null then
  if p_action='me' then return null; end if;
  raise exception 'Registration required' using errcode='42501';
 end if;
 if (p_action='register' or (p_action='me' and p_payload->>'visible'='true')) then
  update demo35_private.members set last_seen_at=clock_timestamp() where session_id=m.session_id and id=m.id and (last_seen_at is null or last_seen_at<clock_timestamp()-interval '3 seconds');
 end if;
 select * into team from demo35_private.teams where session_id='stakeholder' and group_no=m.group_no;
 if p_action='team' then
  group_name:=btrim(coalesce(p_payload->>'name','')); leader_id:=(p_payload->>'leader')::uuid;
  if char_length(group_name) not between 1 and 40 or group_name ~ '[[:cntrl:]]' then raise exception 'Invalid group name' using errcode='22023'; end if;
  if s.stage<2 then raise exception 'Group introductions have not started' using errcode='42501'; end if;
  if team.leader is null and leader_id is distinct from m.id or team.leader is not null and team.leader<>m.id then
   raise exception 'Only the agreed leader can publish the group identity' using errcode='42501';
  end if;
  if not exists(select 1 from demo35_private.members x where x.session_id='stakeholder' and x.group_no=m.group_no and x.id=leader_id) then raise exception 'Leader must be a member of this group' using errcode='22023'; end if;
  insert into demo35_private.teams(session_id,group_no,name,leader) values('stakeholder',m.group_no,group_name,leader_id)
  on conflict(session_id,group_no) do update set name=excluded.name,leader=excluded.leader returning * into team;
 end if;
 return jsonb_build_object('id',m.id,'nickname',m.nickname,'avatar',m.avatar,'group_no',m.group_no,'group_count',s.group_count,
 'team',case when team.leader is null then null else jsonb_build_object('name',team.name,'leader',team.leader) end,
 'roster',coalesce((select jsonb_agg(jsonb_build_object('id',x.id,'nickname',x.nickname,'avatar',x.avatar) order by x.created_at,x.id) from demo35_private.members x where x.session_id='stakeholder' and x.group_no=m.group_no),'[]'::jsonb));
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
   timer_duration=600,timer_left=600,timer_end=null,registration_open=true,registered_count=0,opening_round=opening_round+1,opening_active=false,opening_total=0,opening_contributors=0,opening_online_count=null,opening_first_tap_at=null,opening_reveal_at=null,opening_recovery_at=null,finale_started_at=null,social_visit_mask=0,ambient_playing=false,rotation_status='idle',rotation_date=null,rotation_zone=null,rotation_slots='[]'::jsonb
   where id=s.id returning * into s;
 elsif p_action='open' then
  update public.demo35_state set registration_open=true where id=s.id returning * into s;
 else
  update public.demo35_state set registration_open=false where id=s.id returning * into s;
 end if;
 if p_action='close' then delete from demo35_private.invitation where id=s.id;
 else insert into demo35_private.invitation(id,digest) values(s.id,new_digest) on conflict(id) do update set digest=excluded.digest,qr_token=gen_random_uuid();end if;
 return jsonb_build_object('state',to_jsonb(s),'open',s.registration_open,'code',null);
end $$;
-- Public projection is output-only. An open invitation is intentionally shareable on this cue;
-- no code plaintext, digest, prepared next code, participant identifiers or staff credentials exposed.
create function public.demo50_join_link() returns jsonb
language sql stable security definer set search_path='' as $$
 select coalesce((select jsonb_build_object('token',i.qr_token,'generation',s.session_generation)
 from public.demo35_state s join demo35_private.invitation i on i.id=s.id
 where s.id='stakeholder' and s.registration_open and s.stage=0 and s.arrival_page=1 and s.display_mode='auto'),'null'::jsonb)
$$;
revoke all on function public.demo50_join_link() from public,anon,authenticated;
grant execute on function public.demo50_join_link() to anon,authenticated;
commit;
