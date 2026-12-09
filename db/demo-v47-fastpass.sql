-- V1.1.0: A1 Admin-only FastPass save. Shared V0 table and existing legacy policies retained.
-- Apply after v46; migration does not write configuration or programme state.
begin;
create function public.demo47_fastpass_save(p_slots jsonb,p_venues jsonb,p_updated_at timestamptz) returns jsonb
language plpgsql security definer set search_path='' as $$
declare i integer; s public.demo35_state%rowtype; cfg public.fastpass_config%rowtype; a time; b time; previous_end time; item jsonb; venue jsonb; normalized_slots jsonb:='[]'::jsonb; normalized_venues jsonb:='{}'::jsonb;
begin
 if auth.uid() is null or public.dl_my_role() is distinct from 'super' then raise exception 'Not authorized' using errcode='42501';end if;
 select * into strict s from public.demo35_state where id='stakeholder' for update;
 if s.rotation_status in ('armed','paused') then raise exception 'Timetable is frozen for the current rotation' using errcode='22023';end if;
 select * into strict cfg from public.fastpass_config where id=1 for update;
 if cfg.updated_at is distinct from p_updated_at then raise exception 'FastPass configuration changed. Reload before saving.' using errcode='22023';end if;
 if jsonb_typeof(p_slots) is distinct from 'array' then raise exception 'Six valid FastPass slots required' using errcode='22023';end if;
 if jsonb_array_length(p_slots)<>6 then raise exception 'Six valid FastPass slots required' using errcode='22023';end if;
 if jsonb_typeof(p_venues) is distinct from 'object' then raise exception 'Six bilingual venue labels required' using errcode='22023';end if;
 for i in 0..5 loop
  item:=p_slots->i;venue:=p_venues->(i::text);
  if coalesce(item->>'start','') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' or coalesce(item->>'end','') !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'Six valid FastPass slots required' using errcode='22023';end if;
  a:=(item->>'start')::time;b:=(item->>'end')::time;
  if extract(epoch from b-a) not between 60 and 7200 or (i>0 and extract(epoch from a-previous_end) not between 60 and 7200) then raise exception 'Six valid FastPass slots required' using errcode='22023';end if;
  previous_end:=b;
  if char_length(btrim(coalesce(venue->>'en',''))) not between 1 and 100 or char_length(btrim(coalesce(venue->>'zh',''))) not between 1 and 100 then raise exception 'Six bilingual venue labels required' using errcode='22023';end if;
  normalized_slots:=normalized_slots||jsonb_build_array(jsonb_build_object('start',item->>'start','end',item->>'end'));
  normalized_venues:=normalized_venues||jsonb_build_object(i::text,jsonb_build_object('en',btrim(venue->>'en'),'zh',btrim(venue->>'zh')));
 end loop;
 update public.fastpass_config set time_slots=normalized_slots,venues=normalized_venues,updated_at=clock_timestamp() where id=1 returning * into cfg;
 return jsonb_build_object('updated_at',cfg.updated_at);
end $$;
revoke all on function public.demo47_fastpass_save(jsonb,jsonb,timestamptz) from public,anon,authenticated;
grant execute on function public.demo47_fastpass_save(jsonb,jsonb,timestamptz) to authenticated;
commit;
