-- A1: explicitly confirmed cohort reset and staff-chosen visitor invitation.
-- Depends on demo-v45-roles.sql. Migration itself never clears a live session.
begin;
alter table public.demo35_state add column session_generation bigint not null default 0 check(session_generation>=0);
create function demo35_private.invitation_normalize406(p_code text) returns text
language sql immutable security invoker set search_path='' as $$
 select lower(regexp_replace(btrim(coalesce(p_code,'')),'[[:space:]-]+','','g'))
$$;
revoke all on function demo35_private.invitation_normalize406(text) from public,anon,authenticated;
-- Existing guest functions retain their grants; all serialize with cohort reset.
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
  if not s.registration_open or invite !~ '^[a-z0-9]{8,32} or not exists(select 1 from demo35_private.invitation i where i.id='stakeholder' and i.digest=sha256(convert_to(invite,'UTF8'))) then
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
end $$; or not exists(select 1 from demo35_private.invitation i where i.id='stakeholder' and i.digest=sha256(convert_to(invite,'UTF8'))) then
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
create or replace function demo35_private.opening_tap(p_token text,p_round bigint,p_seq integer,p_count integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype; m uuid; t demo35_private.opening_taps%rowtype; stamp timestamptz; n integer; first_batch boolean;
begin
 perform pg_advisory_xact_lock_shared(460035::bigint);
 if auth.uid() is not null or p_token is null or p_token !~ '^[0-9a-f]{64}$' then raise exception 'Registration required' using errcode='42501'; end if;
 if p_round is null or p_seq is null or p_seq<1 or p_count is null or p_count not between 1 and 4 then raise exception 'Invalid tap batch' using errcode='22023'; end if;
 select id into m from demo35_private.members where session_id='stakeholder' and token_digest=sha256(convert_to(p_token,'UTF8'));
 if m is null then raise exception 'Registration required' using errcode='42501'; end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.stage<>1 or not s.opening_active or s.opened or p_round<>s.opening_round then
  return jsonb_build_object('state',to_jsonb(s),'accepted',0,'result','inactive');
 end if;
 select * into t from demo35_private.opening_taps where session_id=s.id and round=p_round and member_id=m;
 first_batch:=not found;
 if not first_batch and p_seq<=t.last_seq then return jsonb_build_object('state',to_jsonb(s),'accepted',0,'result','duplicate'); end if;
 stamp:=clock_timestamp();
 if not first_batch and stamp<t.last_at+interval '1 second' then return jsonb_build_object('state',to_jsonb(s),'accepted',0,'result','limited'); end if;
 n:=least(p_count,s.opening_goal-s.opening_total);
 if n<=0 then return jsonb_build_object('state',to_jsonb(s),'accepted',0,'result','inactive'); end if;
 insert into demo35_private.opening_taps(session_id,round,member_id,last_seq,accepted,last_at) values(s.id,p_round,m,p_seq,n,stamp)
 on conflict(session_id,round,member_id) do update set last_seq=excluded.last_seq,accepted=demo35_private.opening_taps.accepted+excluded.accepted,last_at=excluded.last_at;
 update public.demo35_state set opening_total=opening_total+n,opening_contributors=opening_contributors+case when first_batch then 1 else 0 end,
  opened=opening_total+n>=opening_goal,opening_active=opening_total+n<opening_goal where id=s.id returning * into s;
 return jsonb_build_object('state',to_jsonb(s),'accepted',n,'result','accepted');
end $$;

create or replace function demo35_private.rush(p_token text,p_chapter text,p_action text,p_answer integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m demo35_private.members%rowtype; s public.demo35_state%rowtype; w public.demo35_rush_world%rowtype;
 release_at int; station_index int; answer_key int; choice_count int; inserted int; result jsonb; prior int;
begin
 perform pg_advisory_xact_lock_shared(460035::bigint);
 if auth.uid() is not null or p_token is null or p_token !~ '^[0-9a-f]{64}$' then raise exception 'Registration required' using errcode='42501'; end if;
 select * into m from demo35_private.members where session_id='stakeholder' and token_digest=sha256(convert_to(p_token,'UTF8'));
 if m.id is null then raise exception 'Registration required' using errcode='42501';end if;
 if p_action is null or p_action not in ('discover','answer','stats') then raise exception 'Invalid D-Rush action' using errcode='22023';end if;
 select * into strict s from public.demo35_state where id='stakeholder' for share;
 select * into strict w from public.demo35_rush_world where id='stakeholder' for update;
 station_index:=array_position(array['piece','tree','signal','knowledge','eq','ai'],p_chapter)-1;
 release_at:=case p_chapter when 'street' then 3 when 'evp' then 5 when 'future' then 6 when 'forest' then 7 when 'sunrise' then 23 else 9+2*mod(station_index-mod(m.group_no-1,6)+6,6) end;
 if release_at is null or s.released_through<release_at then raise exception 'Chapter not released' using errcode='42501';end if;
 if p_action<>'stats' and not w.enabled then raise exception 'Collective contributions paused' using errcode='42501';end if;
 if p_action='discover' then
  insert into demo35_private.rush_contributions(session_id,member_id,chapter) values(s.id,m.id,p_chapter) on conflict do nothing;
  get diagnostics inserted=row_count;
  if inserted=1 then update public.demo35_rush_world set discoveries=jsonb_set(discoveries,array[p_chapter],to_jsonb(coalesce((discoveries->>p_chapter)::int,0)+1),true) where id=s.id returning * into w;end if;
  return jsonb_build_object('world',to_jsonb(w),'accepted',inserted=1);
 end if;
 answer_key:=case p_chapter when 'street' then 0 when 'evp' then 1 when 'future' then 2 when 'forest' then 0 when 'tree' then 1 when 'signal' then 1 when 'knowledge' then 2 when 'eq' then 0 when 'ai' then 0 when 'sunrise' then 1 end;
 choice_count:=case when p_chapter='tree' then 2 else 3 end;
 if answer_key is null then raise exception 'Chapter has no quiz' using errcode='22023';end if;
 if p_action='answer' then
  if p_answer is null or p_answer<0 or p_answer>=choice_count then raise exception 'Invalid answer' using errcode='22023';end if;
  insert into demo35_private.rush_answers(session_id,member_id,chapter,answer,correct) values(s.id,m.id,p_chapter,p_answer,p_answer=answer_key) on conflict do nothing;
 end if;
 select answer into prior from demo35_private.rush_answers where session_id=s.id and member_id=m.id and chapter=p_chapter;
 if prior is null then return jsonb_build_object('answered',false);end if;
 select jsonb_build_object('answered',true,'answer',prior,'total',count(*),'right',count(*) filter(where correct)) into result from demo35_private.rush_answers where session_id=s.id and chapter=p_chapter;
 return result;
end $$;

create or replace function demo35_private.personal(p_token text,p_action text,p_chapter text,p_payload jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m demo35_private.members%rowtype; s public.demo35_state%rowtype; release_at int; station_index int; v_text text; v_answer int; v_decoration int; v_rating int; v_overall int; v_belonging int; v_readiness int; v_complete boolean;
begin
 perform pg_advisory_xact_lock_shared(460035::bigint);
 if auth.uid() is not null or p_token is null or p_token !~ '^[0-9a-f]{64}$' then raise exception 'Registration required' using errcode='42501';end if;
 select * into m from demo35_private.members where session_id='stakeholder' and token_digest=sha256(convert_to(p_token,'UTF8'));
 if m.id is null then raise exception 'Registration required' using errcode='42501';end if;
 if p_action is null or p_action not in ('read','moment','rating','final') then raise exception 'Invalid learning action' using errcode='22023';end if;
 if p_action<>'read' then
  select * into strict s from public.demo35_state where id='stakeholder' for share;
  if p_action in ('moment','rating') then
   station_index:=array_position(array['piece','tree','signal','knowledge','eq','ai'],p_chapter)-1;
   release_at:=case p_chapter when 'street' then 3 when 'evp' then 5 when 'future' then 6 when 'forest' then 7 when 'sunrise' then 23 else 9+2*mod(station_index-mod(m.group_no-1,6)+6,6) end;
   if release_at is null or s.released_through<release_at then raise exception 'Chapter not released' using errcode='42501';end if;
  end if;
  if p_action='moment' then
   v_text:=nullif(btrim(p_payload->>'reflection'),''); v_answer:=(p_payload->>'answer')::int; v_decoration:=(p_payload->>'decoration')::int;
   if v_text is not null and char_length(v_text)>2000 then raise exception 'Reflection too long' using errcode='22023';end if;
   if v_decoration is not null and v_decoration not between 0 and 3 then raise exception 'Invalid decoration' using errcode='22023';end if;
   if p_chapter in ('forest','signal','knowledge','ai') then
    if v_text is not null or v_answer is not null and v_answer not between 0 and 2 then raise exception 'Invalid learning answer' using errcode='22023';end if;
   elsif v_answer is not null then raise exception 'Invalid learning answer' using errcode='22023';end if;
   v_complete:=v_text is not null or v_answer is not null or v_decoration is not null;
   if not v_complete then raise exception 'Nothing to save' using errcode='22023';end if;
   insert into demo35_private.learning_moments(session_id,member_id,chapter,reflection,answer,decoration,completed) values(m.session_id,m.id,p_chapter,v_text,v_answer,v_decoration,true)
   on conflict(session_id,member_id,chapter) do update set reflection=excluded.reflection,answer=excluded.answer,decoration=excluded.decoration,completed=true,updated_at=now();
  elsif p_action='rating' then
   v_rating:=(p_payload->>'rating')::int;
   if v_rating is null or v_rating not between 1 and 5 then raise exception 'Invalid rating' using errcode='22023';end if;
   insert into demo35_private.activity_evaluation values(m.session_id,m.id,p_chapter,v_rating) on conflict(session_id,member_id,chapter) do update set rating=excluded.rating;
  elsif p_action='final' then
   if not s.survey_open then raise exception 'Final evaluation not released' using errcode='42501';end if;
   v_overall:=(p_payload->>'overall')::int;v_belonging:=(p_payload->>'belonging')::int;v_readiness:=(p_payload->>'readiness')::int;
   if v_overall is null and v_belonging is null and v_readiness is null then raise exception 'Nothing to save' using errcode='22023';end if;
   if v_overall not between 1 and 5 or v_belonging not between 1 and 5 or v_readiness not between 1 and 5 then raise exception 'Invalid rating' using errcode='22023';end if;
   insert into demo35_private.final_evaluation values(m.session_id,m.id,v_overall,v_belonging,v_readiness)
   on conflict(session_id,member_id) do update set overall=excluded.overall,belonging=excluded.belonging,readiness=excluded.readiness;
  end if;
 end if;
 return jsonb_build_object(
 'moments',coalesce((select jsonb_object_agg(x.chapter,jsonb_build_object('reflection',x.reflection,'answer',x.answer,'decoration',x.decoration,'completed',x.completed)) from demo35_private.learning_moments x where x.session_id=m.session_id and x.member_id=m.id),'{}'::jsonb),
 'ratings',coalesce((select jsonb_object_agg(x.chapter,x.rating) from demo35_private.activity_evaluation x where x.session_id=m.session_id and x.member_id=m.id),'{}'::jsonb),
 'final',(select jsonb_build_object('overall',x.overall,'belonging',x.belonging,'readiness',x.readiness) from demo35_private.final_evaluation x where x.session_id=m.session_id and x.member_id=m.id),
 'discoveries',coalesce((select jsonb_agg(x.chapter order by x.chapter) from demo35_private.rush_contributions x where x.session_id=m.session_id and x.member_id=m.id),'[]'::jsonb)
 );
end $$;

create or replace function demo35_private.encounter(p_token text,p_action text,p_value text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m demo35_private.members%rowtype; other uuid; code text; s integer; expiry timestamptz; pairs jsonb;
begin
 perform pg_advisory_xact_lock_shared(460035::bigint);
 if auth.uid() is not null or p_token is null or p_token !~ '^[0-9a-f]{64}$' then raise exception 'Registration required' using errcode='42501';end if;
 select * into m from demo35_private.members where session_id='stakeholder' and token_digest=sha256(convert_to(p_token,'UTF8'));
 if m.id is null then raise exception 'Registration required' using errcode='42501';end if;
 if p_action is null or p_action not in ('read','issue','cancel','exchange','forget') then raise exception 'Invalid encounter action' using errcode='22023';end if;
 if p_action<>'read' then
  -- Serialize consent writes, including one-time redemption and removal.
  perform pg_advisory_xact_lock(370035);
  select stage into s from public.demo35_state where id=m.session_id;
  if p_action in ('issue','exchange') and s<2 then raise exception 'Encounters not open yet' using errcode='42501';end if;
  if p_action='issue' then
   code:=replace(gen_random_uuid()::text,'-','');expiry:=clock_timestamp()+interval '10 minutes';
   insert into demo35_private.encounter_codes(session_id,member_id,digest,expires_at) values(m.session_id,m.id,sha256(convert_to(code,'UTF8')),expiry)
   on conflict(session_id,member_id) do update set digest=excluded.digest,expires_at=excluded.expires_at;
  elsif p_action='cancel' then
   delete from demo35_private.encounter_codes where session_id=m.session_id and member_id=m.id;
  elsif p_action='exchange' then
   if p_value is null or p_value !~ '^[0-9a-f]{32}$' then raise exception 'Invalid or expired encounter code' using errcode='22023';end if;
   select member_id into other from demo35_private.encounter_codes where session_id=m.session_id and digest=sha256(convert_to(p_value,'UTF8')) and expires_at>clock_timestamp() for update;
   if other is null or other=m.id then raise exception 'Invalid or expired encounter code' using errcode='22023';end if;
   insert into demo35_private.encounters(session_id,member_a,member_b,stage) values(m.session_id,least(m.id,other),greatest(m.id,other),s) on conflict do nothing;
   delete from demo35_private.encounter_codes where session_id=m.session_id and member_id=other;
  elsif p_action='forget' then
   if p_value is null or p_value !~ '^[0-9a-f-]{36}$' then raise exception 'Invalid encounter identity' using errcode='22023';end if;
   other:=p_value::uuid;
   delete from demo35_private.encounters where session_id=m.session_id and member_a=least(m.id,other) and member_b=greatest(m.id,other);
  end if;
 end if;
 select coalesce(jsonb_agg(jsonb_build_object('id',x.id,'nickname',x.nickname,'avatar',x.avatar,'group_no',x.group_no,'stage',e.stage) order by e.created_at,x.id),'[]'::jsonb) into pairs
 from demo35_private.encounters e join demo35_private.members x on x.session_id=e.session_id and x.id=case when e.member_a=m.id then e.member_b else e.member_a end
 where e.session_id=m.session_id and (e.member_a=m.id or e.member_b=m.id);
 return jsonb_build_object('peers',pairs,'code',code,'expires_at',expiry);
end $$;
-- Close remains compatible with old admin pages; require the new code form to open.
create or replace function demo35_private.registration_admin(p_open boolean) returns jsonb
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then raise exception 'Not authorized' using errcode='42501';end if;
 if p_open is distinct from false then raise exception 'Enter a meaningful invitation code on the updated staff page' using errcode='22023';end if;
 perform pg_advisory_xact_lock(460035::bigint);
 perform 1 from public.demo35_state where id='stakeholder' for update;
 delete from demo35_private.invitation where id='stakeholder';
 update public.demo35_state set registration_open=false where id='stakeholder';
 return jsonb_build_object('open',false,'code',null);
end $$;
create function public.demo46_session_control(p_action text,p_revision bigint,p_code text default null,p_confirmation text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype; normalized text; new_digest bytea;
begin
 if auth.uid() is null or coalesce(public.dl_my_role(),'') not in ('super','host') then raise exception 'Not authorized' using errcode='42501';end if;
 if p_action is null or p_action not in ('new','open','close') then raise exception 'Invalid session action' using errcode='22023';end if;
 if p_action='new' and p_confirmation is distinct from 'START NEW SESSION' then raise exception 'Confirm new session explicitly' using errcode='22023';end if;
 if p_action in ('new','open') then
  normalized:=demo35_private.invitation_normalize406(p_code);
  if char_length(coalesce(p_code,''))>64 or normalized !~ '^[a-z0-9]{8,32}$' or normalized !~ '[a-z]' or normalized !~ '[0-9]' then raise exception 'Use 8–32 letters and numbers including at least one of each' using errcode='22023';end if;
  new_digest:=sha256(convert_to(normalized,'UTF8'));
 end if;
 perform pg_advisory_xact_lock(460035::bigint);
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.revision is distinct from p_revision then raise exception 'Programme state changed' using errcode='22023';end if;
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
  update public.demo35_rush_world set enabled=true,discoveries='{}'::jsonb where id=s.id;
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
 return jsonb_build_object('state',to_jsonb(s),'open',s.registration_open,'code',case when normalized is not null then upper(normalized) end);
end $$;
revoke all on function public.demo46_session_control(text,bigint,text,text) from public,anon,authenticated;
grant execute on function public.demo46_session_control(text,bigint,text,text) to authenticated;
commit;
