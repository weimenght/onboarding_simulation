'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const j=read('demo/shared/admin.js'),c=read('demo/shared/connection.js'),p=read('demo/participant/index.html'),sql=read('db/demo-v43-rotation.sql');
new Function(j);new Function(c);
const h=new Function(j.slice(j.indexOf('function rotationOwnsNavigation403('),j.indexOf('let previewSlots403='))+';return {nav:rotationOwnsNavigation403,timer:rotationOwnsTimer403}')();
for(let i=0;i<25;i++){assert.equal(h.nav({stage:i,rotation_status:'armed'}),i>=8&&i<=19);assert.equal(h.timer({stage:i,rotation_status:'armed'}),i>=9&&i<=19);assert.equal(h.timer({stage:i,rotation_status:'paused'}),false)}
assert(c.includes('fastpass_config?id=eq.1&select=time_slots'));assert(p.includes('rotationTime403(i)'));assert(!p.includes("['13:50','14:30','15:10','15:50','16:30','17:10']"));assert(sql.includes("select time_slots into slots from public.fastpass_config"));assert(sql.includes("stage=19,released_through=greatest(released_through,19),rotation_status='complete'"));assert(sql.includes('timer_end=t.ends'));assert(sql.includes("public.dl_my_role() is distinct from 'super'"));assert(sql.includes("rotation_job403(false)"));assert(sql.includes("new.stage not between 9 and 19"));console.log('PASS: station-only automatic timer ownership, manual fallback, schedule source and SQL contract');
