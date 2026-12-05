-- Apply or upgrade before publishing the portal routes. One shared ceremony per site.
begin;
create schema if not exists opening_private;
revoke all on schema opening_private from public, anon, authenticated;
create table if not exists opening_private.ceremony (
  singleton boolean primary key default true check (singleton),
  round bigint not null default 0,
  goal integer not null default 100 check (goal between 1 and 1000000),
  decay numeric not null default 3 check (decay between 0.1 and 10000),
  total numeric not null default 0,
  updated bigint not null default 0,
  title text not null default 'A New Beginning',
  message text not null default 'Welcome to our grand opening.',
  photo text not null default '',
  "completedAt" bigint not null default 0,
  "lastTap" bigint not null default 0
);
alter table opening_private.ceremony add column if not exists lit text[] not null default '{}';
alter table opening_private.ceremony add column if not exists map_lang text not null default 'en';
alter table opening_private.ceremony add column if not exists map_style text not null default 'modern'
  check (map_style in ('modern','ancient','techno','future'));
insert into opening_private.ceremony default values on conflict do nothing;
create or replace function public.opening_action(
  action text default 'read', expected_round bigint default 0, settings jsonb default '{}'
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  s opening_private.ceremony;
  now_ms bigint;
begin
  if action in ('start','finish','light','language','style') and coalesce(public.dl_my_role(), '') not in ('host','super') then
    raise exception 'Staff access required' using errcode = '42501';
  end if;
  if action = 'read' then
    select * into strict s from opening_private.ceremony;
  elsif action in ('start','finish','tap','light','language','style') then
    select * into strict s from opening_private.ceremony for update;
  else
    raise exception 'Unknown ceremony action';
  end if;
  now_ms := floor(extract(epoch from clock_timestamp()) * 1000);
  if action = 'start' and expected_round = s.round then
    update opening_private.ceremony set round=s.round+1, total=0, lit='{}',
      goal=(settings->>'goal')::integer, decay=(settings->>'decay')::numeric,
      title=left(settings->>'title',200), message=left(settings->>'message',500),
      photo=left(settings->>'photo',2048), updated=now_ms, "lastTap"=0, "completedAt"=0
      where singleton = true returning * into s;
  elsif action='style' and expected_round=s.round then
    if coalesce(settings->>'style','') not in ('modern','ancient','techno','future') then
      raise exception 'Invalid map style' using errcode='22023';
    end if;
    update opening_private.ceremony set map_style=settings->>'style' where singleton = true returning * into s;
  elsif action='language' and settings->>'lang' in ('en','zh') and expected_round=s.round then
    update opening_private.ceremony set map_lang=settings->>'lang' where singleton = true returning * into s;
  elsif action='light' and expected_round=s.round and s.round>0 and s.total=s.goal then
    if settings->>'area' not in ('time','castle','future','evp','forest','street','entry','future01','future02','future03','future04','future05','evp01','evp02','evp03','evp04','forest01')
       or jsonb_typeof(settings->'on') is distinct from 'boolean' or settings->>'area' is null then
      raise exception 'Invalid map area';
    end if;
    update opening_private.ceremony set lit=array_remove(s.lit,settings->>'area') ||
      case when (settings->>'on')::boolean then array[settings->>'area'] else '{}'::text[] end where singleton = true returning * into s;
  elsif action in ('finish','tap') and s.round > 0 and expected_round=s.round and s.total<s.goal then
    s.total := case when action='finish' then s.goal else least(s.goal,
      greatest(0,s.total-greatest(0,now_ms-s.updated)*s.decay/1000)+1) end;
    update opening_private.ceremony set total=s.total, updated=now_ms, "lastTap"=now_ms,
      "completedAt"=case when s.total=s.goal then now_ms else 0 end where singleton = true returning * into s;
  end if;
  return (to_jsonb(s)-'singleton') || jsonb_build_object('running',s.round>0,'serverTime',now_ms);
end;
$$;
revoke all on function public.opening_action(text,bigint,jsonb) from public;
grant execute on function public.opening_action(text,bigint,jsonb) to anon, authenticated;
commit;
