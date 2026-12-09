'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const j=read('demo/shared/admin.js'),a=read('demo/admin/index.html'),c=read('demo/shared/connection.js'),sql=read('db/demo-v48-preparation.sql');
new Function(j);new Function(c);
const ids=[...a.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);for(const [,id] of j.matchAll(/\$\('([^']+)'\)/g))assert(ids.includes(id),'Missing '+id);
for(const id of ['openingGoal','invitationCode406','rushAvailable408','draft408'])assert(a.indexOf('id="'+id+'"')>a.indexOf('id="view-setup382"'));
for(const id of ['newSession406','openRegistration','closeRegistration','quickNotice408','quickRecovery408'])assert(a.indexOf('id="'+id+'"')<a.indexOf('id="view-setup382"'));
const f=new Function(j.slice(j.indexOf('function hostContext408('),j.indexOf('function paintContext408('))+';return hostContext408')();
for(let i=0;i<25;i++){const m=f({stage:i},{rush_available:true});assert.equal(m.opening,i===1);assert.equal(m.rotation,i>=8&&i<=19);assert.equal(m.rush,[4,8,20].includes(i));assert.equal(f({stage:i},{rush_available:false}).rush,false)}
assert(sql.includes("public.dl_my_role() is distinct from 'super'"));assert(sql.includes('new_digest:=prep.invitation_digest'));assert(sql.includes('select opening_target into strict p_goal'));assert(sql.includes('revoke update(enabled)'));assert(sql.includes('host_announcement_guard408'));assert(!sql.includes('insert into public.demo35_state'));assert(j.includes("DL35.sessionControl(action,state.revision,null,confirmation)"));
console.log('PASS: contextual Host stage matrix, preparation ownership, private digest and live operation contracts');

assert(j.includes('edit!==prepEdit408'));assert(j.includes("if(panel!=='hostAdvanced110'&&!$(panel).open)"));
