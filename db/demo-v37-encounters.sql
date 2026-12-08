-- V3.7: mutual, revocable encounter consent, isolated demo only.
begin;
create table demo35_private.encounter_codes (
 session_id text not null, member_id uuid not null, digest bytea not null unique,
 expires_at timestamptz not null,
 primary key(session_id,member_id),
 foreign key(session_id,member_id) references demo35_private.members(session_id,id) on delete cascade
);
create table demo35_private.encounters (
 session_id text not null, member_a uuid not null, member_b uuid not null,
 stage integer not null check(stage between 0 and 24), created_at timestamptz not null default now(),
 check(member_a<member_b), primary key(session_id,member_a,member_b),
 foreign key(session_id,member_a) references demo35_private.members(session_id,id) on delete cascade,
 foreign key(session_id,member_b) references demo35_private.members(session_id,id) on delete cascade
);
create index demo35_encounters_b_idx on demo35_private.encounters(session_id,member_b);
alter table demo35_private.encounter_codes enable row level security;
alter table demo35_private.encounters enable row level security;
revoke all on demo35_private.encounter_codes,demo35_private.encounters from public,anon,authenticated;
create function demo35_private.encounter(p_token text,p_action text,p_value text default null) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m demo35_private.members%rowtype; other uuid; code text; s integer; expiry timestamptz; pairs jsonb;
begin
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
revoke all on function demo35_private.encounter(text,text,text) from public,anon,authenticated;
grant execute on function demo35_private.encounter(text,text,text) to anon;
create function public.demo37_encounter(p_token text,p_action text,p_value text default null) returns jsonb
language sql security invoker set search_path='' as $$select demo35_private.encounter(p_token,p_action,p_value)$$;
revoke all on function public.demo37_encounter(text,text,text) from public,anon,authenticated;
grant execute on function public.demo37_encounter(text,text,text) to anon;
commit;
