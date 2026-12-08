-- Read-only boundary test after installing migration. Fixed timestamps; no programme writes.
do $$
declare slots jsonb:='[{"start_at":"2026-12-08T13:50:00Z","end_at":"2026-12-08T14:20:00Z"},{"start_at":"2026-12-08T14:30:00Z","end_at":"2026-12-08T15:00:00Z"},{"start_at":"2026-12-08T15:10:00Z","end_at":"2026-12-08T15:40:00Z"},{"start_at":"2026-12-08T16:00:00Z","end_at":"2026-12-08T16:30:00Z"},{"start_at":"2026-12-08T16:40:00Z","end_at":"2026-12-08T17:10:00Z"},{"start_at":"2026-12-08T17:20:00Z","end_at":"2026-12-08T17:50:00Z"}]'::jsonb; r record; x record;
begin
 if exists(select 1 from demo35_private.rotation_target403(slots,'2026-12-08T13:49:59Z')) then raise exception 'Early activation';end if;
 for x in select * from (values ('13:50:00',9,false),('14:20:00',10,false),('14:30:00',11,false),('15:00:00',12,false),('15:10:00',13,false),('15:40:00',14,false),('15:59:59',14,false),('16:00:00',15,false),('16:30:00',16,false),('16:40:00',17,false),('17:10:00',18,false),('17:20:00',19,false),('17:50:00',19,true)) v(t,stage,done) loop
  select * into strict r from demo35_private.rotation_target403(slots,('2026-12-08T'||x.t||'Z')::timestamptz);
  if r.stage<>x.stage or r.complete<>x.done then raise exception 'Unexpected cue at %',x.t;end if;
 end loop;
end $$;
