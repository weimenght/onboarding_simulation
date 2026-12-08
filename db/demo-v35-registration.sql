-- V3.5 increment 2: isolated, invitation-gated pseudonymous demo roster.
-- No change to global Auth settings or existing orientation tables.
begin;
alter table public.demo35_state add column registration_open boolean not null default false,
 add column registered_count integer not null default 0 check (registered_count between 0 and 400);
create schema demo35_private;
revoke all on schema demo35_private from public, anon, authenticated;
grant usage on schema demo35_private to anon, authenticated;
create table demo35_private.invitation (id text primary key check(id='stakeholder'), digest bytea not null);
create table demo35_private.members (
 session_id text not null references public.demo35_state(id) check(session_id='stakeholder'),
 id uuid not null default gen_random_uuid(),
 token_digest bytea not null,
 nickname text not null check(char_length(nickname) between 1 and 32),
 name_key text generated always as (lower(btrim(nickname))) stored,
 avatar integer not null check(avatar between 0 and 4319),
 group_no integer not null check(group_no between 1 and 48),
 created_at timestamptz not null default now(),
 primary key(session_id,id), unique(session_id,token_digest), unique(session_id,name_key), unique(session_id,avatar)
);
create index demo35_members_group_idx on demo35_private.members(session_id,group_no);
create table demo35_private.teams (
 session_id text not null references public.demo35_state(id) check(session_id='stakeholder'),
 group_no integer not null check(group_no between 1 and 48),
 name text not null check(char_length(name) between 1 and 40),
 leader uuid not null,
 primary key(session_id,group_no),
 foreign key(session_id,leader) references demo35_private.members(session_id,id)
);
alter table demo35_private.invitation enable row level security;
alter table demo35_private.members enable row level security;
alter table demo35_private.teams enable row level security;
revoke all on all tables in schema demo35_private from public,anon,authenticated;
-- Prevent reconfiguring group count once identities have been assigned.
create function demo35_private.lock_group_count() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if old.registered_count > 0 and new.group_count <> old.group_count then
  raise exception 'Group count is locked after registration.';
 end if;
 return new;
end $$;
revoke all on function demo35_private.lock_group_count() from public,anon,authenticated;
create trigger demo35_lock_group_count before update on public.demo35_state for each row execute function demo35_private.lock_group_count();

-- Super-admin is the only actor who can issue/rotate a code or close entry.
create function demo35_private.registration_admin(p_open boolean) returns jsonb
language plpgsql security definer set search_path='' as $$
declare code text;
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then raise exception 'Not authorized' using errcode='42501'; end if;
 perform 1 from public.demo35_state where id='stakeholder' for update;
 if p_open then
  code:=replace(gen_random_uuid()::text,'-','');
  insert into demo35_private.invitation(id,digest) values('stakeholder',sha256(convert_to(code,'UTF8')))
  on conflict(id) do update set digest=excluded.digest;
 else
  delete from demo35_private.invitation where id='stakeholder';
 end if;
 update public.demo35_state set registration_open=p_open where id='stakeholder';
 return jsonb_build_object('open',p_open,'code',code);
end $$;
revoke all on function demo35_private.registration_admin(boolean) from public,anon,authenticated;
grant execute on function demo35_private.registration_admin(boolean) to authenticated;
create function public.demo35_registration_admin(p_open boolean) returns jsonb
language sql security invoker set search_path='' as $$select demo35_private.registration_admin(p_open)$$;
revoke all on function public.demo35_registration_admin(boolean) from public,anon,authenticated;
grant execute on function public.demo35_registration_admin(boolean) to authenticated;

-- Guest authorization uses a high-entropy browser capability, not a Supabase Auth account.
-- Only the hash is stored. The invitation is separately checked for new registrations.
-- No anonymous caller can list all participants, see tokens, or act for another member.
create function demo35_private.guest(p_action text,p_token text,p_payload jsonb) returns jsonb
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
 digest:=sha256(convert_to(p_token,'UTF8'));
 -- Serialize registrations and group changes with admin operations, not ordinary reads.
 if p_action in ('register','team') then select * into s from public.demo35_state where id='stakeholder' for update;
 else select * into s from public.demo35_state where id='stakeholder'; end if;
 select * into m from demo35_private.members where session_id='stakeholder' and token_digest=digest;
 if p_action='availability' or (p_action='register' and m.id is null) then
  invite:=lower(btrim(coalesce(p_payload->>'invite','')));
  if not s.registration_open or invite !~ '^[0-9a-f]{32}$' or not exists(select 1 from demo35_private.invitation i where i.id='stakeholder' and i.digest=sha256(convert_to(invite,'UTF8'))) then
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
revoke all on function demo35_private.guest(text,text,jsonb) from public,anon,authenticated;
grant execute on function demo35_private.guest(text,text,jsonb) to anon;
create function public.demo35_guest(p_action text,p_token text,p_payload jsonb default '{}'::jsonb) returns jsonb
language sql security invoker set search_path='' as $$select demo35_private.guest(p_action,p_token,p_payload)$$;
revoke all on function public.demo35_guest(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.demo35_guest(text,text,jsonb) to anon;
-- SELECT was table-level in phase 1; the two new public aggregate columns are intentionally readable.
commit;
