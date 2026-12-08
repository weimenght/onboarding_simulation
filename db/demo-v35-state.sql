-- V3.5 phase 1: isolated public presentation state. No participant records.
begin;
create table public.demo35_state (
  id text primary key check (id = 'stakeholder'),
  revision bigint not null default 0 check (revision >= 0),
  stage integer not null default 0 check (stage between 0 and 24),
  released_through integer not null default -1 check (released_through between -1 and 24),
  group_count integer not null default 36 check (group_count in (24,36,48)),
  opened boolean not null default false,
  survey_open boolean not null default false,
  announcement text not null default '' check (char_length(announcement) <= 240),
  display_mode text not null default 'auto' check (display_mode in ('auto','map','blank')),
  spotlight text not null default 'all' check (spotlight in ('all','piece','tree','signal','knowledge','eq','ai')),
  display_lang integer not null default 0 check (display_lang between 0 and 2),
  timer_duration integer not null default 600 check (timer_duration between 60 and 7200),
  timer_left integer not null default 600 check (timer_left between 0 and timer_duration),
  timer_end timestamptz,
  updated_at timestamptz not null default now()
);
alter table public.demo35_state enable row level security;
revoke all on public.demo35_state from public, anon, authenticated;
grant select on public.demo35_state to anon, authenticated;
grant update (stage,released_through,group_count,opened,survey_open,announcement,display_mode,spotlight,display_lang,timer_duration,timer_left,timer_end) on public.demo35_state to authenticated;
create policy demo35_public_read on public.demo35_state for select to anon,authenticated using (id='stakeholder');
create policy demo35_super_update on public.demo35_state for update to authenticated
 using (id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role())='super')
 with check (id='stakeholder' and (select auth.uid()) is not null and (select public.dl_my_role())='super');
create function public.demo35_bump_revision() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  new.revision := old.revision + 1;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function public.demo35_bump_revision() from public, anon, authenticated;
create trigger demo35_revision before update on public.demo35_state for each row execute function public.demo35_bump_revision();
insert into public.demo35_state(id) values ('stakeholder');
commit;
