-- V3.5 increment 5: separate private learning and optional evaluation.
begin;
create table demo35_private.learning_moments (
 session_id text not null,
 member_id uuid not null,
 chapter text not null check(chapter in ('street','evp','future','forest','piece','tree','signal','knowledge','eq','ai','sunrise')),
 reflection text check(char_length(reflection)<=2000),
 answer integer check(answer between 0 and 2),
 decoration integer check(decoration between 0 and 3),
 completed boolean not null default false,
 updated_at timestamptz not null default now(),
 primary key(session_id,member_id,chapter),
 foreign key(session_id,member_id) references demo35_private.members(session_id,id)
);
create table demo35_private.activity_evaluation (
 session_id text not null,member_id uuid not null,
 chapter text not null check(chapter in ('street','evp','future','forest','piece','tree','signal','knowledge','eq','ai','sunrise')),
 rating integer not null check(rating between 1 and 5),
 primary key(session_id,member_id,chapter),
 foreign key(session_id,member_id) references demo35_private.members(session_id,id)
);
create table demo35_private.final_evaluation (
 session_id text not null,member_id uuid not null,
 overall integer check(overall between 1 and 5),
 belonging integer check(belonging between 1 and 5),
 readiness integer check(readiness between 1 and 5),
 check(overall is not null or belonging is not null or readiness is not null),
 primary key(session_id,member_id),
 foreign key(session_id,member_id) references demo35_private.members(session_id,id)
);
create index demo35_activity_evaluation_chapter on demo35_private.activity_evaluation(session_id,chapter);
alter table demo35_private.learning_moments enable row level security;
alter table demo35_private.activity_evaluation enable row level security;
alter table demo35_private.final_evaluation enable row level security;
revoke all on demo35_private.learning_moments,demo35_private.activity_evaluation,demo35_private.final_evaluation from public,anon,authenticated;

create function demo35_private.personal(p_token text,p_action text,p_chapter text,p_payload jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare m demo35_private.members%rowtype; s public.demo35_state%rowtype; release_at int; station_index int; v_text text; v_answer int; v_decoration int; v_rating int; v_overall int; v_belonging int; v_readiness int; v_complete boolean;
begin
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
revoke all on function demo35_private.personal(text,text,text,jsonb) from public,anon,authenticated;
grant execute on function demo35_private.personal(text,text,text,jsonb) to anon;
create function public.demo35_personal(p_token text,p_action text,p_chapter text default null,p_payload jsonb default '{}'::jsonb) returns jsonb
language sql security invoker set search_path='' as $$select demo35_private.personal(p_token,p_action,p_chapter,p_payload)$$;
revoke all on function public.demo35_personal(text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.demo35_personal(text,text,text,jsonb) to anon;

-- Suppress averages until >=5 ratings per item; no names, reflections, answers or group drilldowns.
create function demo35_private.evaluation_summary() returns jsonb
language sql stable security invoker set search_path='' as $$
 select jsonb_build_object('activities',coalesce((select jsonb_object_agg(chapter,stat) from (
 select chapter,jsonb_build_object('count',case when count(*)>=5 then count(*) else null end,'mean',case when count(*)>=5 then round(avg(rating),2) else null end) stat from demo35_private.activity_evaluation where session_id='stakeholder' group by chapter) q),'{}'::jsonb),
 'final',(select jsonb_object_agg(item,stat) from (
 select item,jsonb_build_object('count',case when count(rating)>=5 then count(rating) else null end,'mean',case when count(rating)>=5 then round(avg(rating),2) else null end) stat
 from demo35_private.final_evaluation f cross join lateral(values('overall',f.overall),('belonging',f.belonging),('readiness',f.readiness)) v(item,rating) where f.session_id='stakeholder' group by item) q));
$$;
revoke all on function demo35_private.evaluation_summary() from public,anon,authenticated;
create function demo35_private.evaluation_admin() returns jsonb
language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then raise exception 'Not authorized' using errcode='42501';end if;
 return demo35_private.evaluation_summary();
end $$;
revoke all on function demo35_private.evaluation_admin() from public,anon,authenticated;
grant execute on function demo35_private.evaluation_admin() to authenticated;
create function public.demo35_evaluation_admin() returns jsonb
language sql security invoker set search_path='' as $$select demo35_private.evaluation_admin()$$;
revoke all on function public.demo35_evaluation_admin() from public,anon,authenticated;
grant execute on function public.demo35_evaluation_admin() to authenticated;
commit;
