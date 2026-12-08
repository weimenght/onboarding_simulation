-- V3.5 increment 4: shared discoveries, first answers, no ranking.
begin;
create table public.demo35_rush_world (
 id text primary key check(id='stakeholder'),
 enabled boolean not null default true,
 discoveries jsonb not null default '{}' check(jsonb_typeof(discoveries)='object'),
 revision bigint not null default 0,
 updated_at timestamptz not null default now()
);
alter table public.demo35_rush_world enable row level security;
revoke all on public.demo35_rush_world from public,anon,authenticated;
grant select on public.demo35_rush_world to anon,authenticated;
grant update(enabled) on public.demo35_rush_world to authenticated;
create policy demo35_rush_read on public.demo35_rush_world for select to anon,authenticated using(id='stakeholder');
create policy demo35_rush_admin on public.demo35_rush_world for update to authenticated using(id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role())='super') with check(id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role())='super');
create trigger demo35_rush_revision before update on public.demo35_rush_world for each row execute function public.demo35_bump_revision();
insert into public.demo35_rush_world(id) values('stakeholder');
create table demo35_private.rush_contributions (
 session_id text not null, member_id uuid not null,
 chapter text not null check(chapter in ('street','evp','future','forest','piece','tree','signal','knowledge','eq','ai','sunrise')),
 primary key(session_id,member_id,chapter),
 foreign key(session_id,member_id) references demo35_private.members(session_id,id)
);
create table demo35_private.rush_answers (
 session_id text not null, member_id uuid not null,
 chapter text not null check(chapter in ('street','evp','future','forest','tree','signal','knowledge','eq','ai','sunrise')),
 answer integer not null check(answer between 0 and 2), correct boolean not null,
 primary key(session_id,member_id,chapter),
 foreign key(session_id,member_id) references demo35_private.members(session_id,id)
);
create index demo35_rush_answers_chapter on demo35_private.rush_answers(session_id,chapter);
alter table demo35_private.rush_contributions enable row level security;
alter table demo35_private.rush_answers enable row level security;
revoke all on demo35_private.rush_contributions,demo35_private.rush_answers from public,anon,authenticated;
create function demo35_private.rush(p_token text,p_chapter text,p_action text,p_answer integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m demo35_private.members%rowtype; s public.demo35_state%rowtype; w public.demo35_rush_world%rowtype;
 release_at int; station_index int; answer_key int; choice_count int; inserted int; result jsonb; prior int;
begin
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
revoke all on function demo35_private.rush(text,text,text,integer) from public,anon,authenticated;
grant execute on function demo35_private.rush(text,text,text,integer) to anon;
create function public.demo35_rush(p_token text,p_chapter text,p_action text,p_answer integer default null) returns jsonb language sql security invoker set search_path='' as $$select demo35_private.rush(p_token,p_chapter,p_action,p_answer)$$;
revoke all on function public.demo35_rush(text,text,text,integer) from public,anon,authenticated;
grant execute on function public.demo35_rush(text,text,text,integer) to anon;
commit;
