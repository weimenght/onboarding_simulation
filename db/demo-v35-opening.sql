-- V3.5 increment 3: isolated collective opening, no production ceremony changes.
begin;
alter table public.demo35_state
 add column opening_round bigint not null default 0 check(opening_round>=0),
 add column opening_active boolean not null default false,
 add column opening_goal integer not null default 100 check(opening_goal between 1 and 10000),
 add column opening_total integer not null default 0,
 add column opening_contributors integer not null default 0 check(opening_contributors between 0 and 400),
 add constraint demo35_opening_total_check check(opening_total between 0 and opening_goal);
create table demo35_private.opening_taps (
 session_id text not null,
 round bigint not null check(round>0),
 member_id uuid not null,
 last_seq integer not null check(last_seq>0),
 accepted integer not null check(accepted>0),
 last_at timestamptz not null,
 primary key(session_id,round,member_id),
 foreign key(session_id,member_id) references demo35_private.members(session_id,id)
);
alter table demo35_private.opening_taps enable row level security;
revoke all on demo35_private.opening_taps from public,anon,authenticated;
-- Keep existing presentation reset and stage navigation compatible.
create function demo35_private.opening_guard() returns trigger language plpgsql security invoker set search_path='' as $$
begin
 if new.stage<>1 then new.opening_active:=false; end if;
 if new.opened then new.opening_active:=false;new.opening_total:=new.opening_goal; end if;
 if new.stage=0 and not new.opened then
  new.opening_active:=false;new.opening_total:=0;new.opening_contributors:=0;
 end if;
 return new;
end $$;
revoke all on function demo35_private.opening_guard() from public,anon,authenticated;
create trigger demo35_opening_guard before update on public.demo35_state for each row execute function demo35_private.opening_guard();

create function demo35_private.opening_admin(p_action text,p_round bigint,p_goal integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype;
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then raise exception 'Not authorized' using errcode='42501'; end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if p_round is distinct from s.opening_round then raise exception 'Opening round changed' using errcode='22023'; end if;
 if s.stage<>1 then raise exception 'Select Opening first' using errcode='22023'; end if;
 if p_action='start' then
  if p_goal is null or p_goal not between 1 and 10000 then raise exception 'Invalid opening target' using errcode='22023'; end if;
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
revoke all on function demo35_private.opening_admin(text,bigint,integer) from public,anon,authenticated;
grant execute on function demo35_private.opening_admin(text,bigint,integer) to authenticated;
create function public.demo35_opening_admin(p_action text,p_round bigint,p_goal integer default 100) returns jsonb
language sql security invoker set search_path='' as $$select demo35_private.opening_admin(p_action,p_round,p_goal)$$;
revoke all on function public.demo35_opening_admin(text,bigint,integer) from public,anon,authenticated;
grant execute on function public.demo35_opening_admin(text,bigint,integer) to authenticated;

create function demo35_private.opening_tap(p_token text,p_round bigint,p_seq integer,p_count integer) returns jsonb
language plpgsql security definer set search_path='' as $$
declare s public.demo35_state%rowtype; m uuid; t demo35_private.opening_taps%rowtype; stamp timestamptz; n integer; first_batch boolean;
begin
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
revoke all on function demo35_private.opening_tap(text,bigint,integer,integer) from public,anon,authenticated;
grant execute on function demo35_private.opening_tap(text,bigint,integer,integer) to anon;
create function public.demo35_opening_tap(p_token text,p_round bigint,p_seq integer,p_count integer) returns jsonb
language sql security invoker set search_path='' as $$select demo35_private.opening_tap(p_token,p_round,p_seq,p_count)$$;
revoke all on function public.demo35_opening_tap(text,bigint,integer,integer) from public,anon,authenticated;
grant execute on function public.demo35_opening_tap(text,bigint,integer,integer) to anon;
commit;
