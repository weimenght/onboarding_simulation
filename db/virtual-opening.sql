-- Apply once before publishing the portal routes. One shared ceremony per site.
begin;
create schema if not exists opening_private;
revoke all on schema opening_private from public, anon, authenticated;
create table opening_private.ceremony (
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
insert into opening_private.ceremony default values;
create function public.opening_action(
  action text default 'read', expected_round bigint default 0, settings jsonb default '{}'
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  s opening_private.ceremony;
  now_ms bigint;
begin
  if action in ('start','finish') and coalesce(public.dl_my_role(), '') not in ('host','super') then
    raise exception 'Staff access required' using errcode = '42501';
  end if;
  if action = 'read' then
    select * into strict s from opening_private.ceremony;
  elsif action in ('start','finish','tap') then
    select * into strict s from opening_private.ceremony for update;
  else
    raise exception 'Unknown ceremony action';
  end if;
  now_ms := floor(extract(epoch from clock_timestamp()) * 1000);
  if action = 'start' and expected_round = s.round then
    update opening_private.ceremony set round=s.round+1, total=0,
      goal=(settings->>'goal')::integer, decay=(settings->>'decay')::numeric,
      title=left(settings->>'title',200), message=left(settings->>'message',500),
      photo=left(settings->>'photo',2048), updated=now_ms, "lastTap"=0, "completedAt"=0
      returning * into s;
  elsif action in ('finish','tap') and s.round > 0 and expected_round=s.round and s.total<s.goal then
    s.total := case when action='finish' then s.goal else least(s.goal,
      greatest(0,s.total-greatest(0,now_ms-s.updated)*s.decay/1000)+1) end;
    update opening_private.ceremony set total=s.total, updated=now_ms, "lastTap"=now_ms,
      "completedAt"=case when s.total=s.goal then now_ms else 0 end returning * into s;
  end if;
  return (to_jsonb(s)-'singleton') || jsonb_build_object('running',s.round>0,'serverTime',now_ms);
end;
$$;
revoke all on function public.opening_action(text,bigint,jsonb) from public;
grant execute on function public.opening_action(text,bigint,jsonb) to anon, authenticated;
commit;
