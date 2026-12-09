'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const j=read('demo/shared/admin.js'),c=read('demo/shared/connection.js'),p=read('demo/participant/index.html'),a=read('demo/admin/index.html'),d=read('demo/display/index.html'),l=read('demo/index.html'),sql=read('db/demo-v47-fastpass.sql');
for(const html of [a,d,p,l])assert(html.includes('dl35-release" content="v1.1.0"'));
for(const html of [a,d,p])assert(html.includes('connection.js?v=1.1.0'));
new Function(j);new Function(c);for(const html of [d,p])for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))if(m[1].trim())new Function(m[1]);
const v=new Function(j.slice(j.indexOf('function fpMinutes110('),j.indexOf('function readFastPassForm110('))+';return validateFastPass110')();
const slots=['13:50','14:30','15:10','16:00','16:40','17:20'].map((start,i)=>({start,end:['14:20','15:00','15:40','16:30','17:10','17:50'][i]})),venues=Object.fromEntries(slots.map((_,i)=>[i,{en:'Venue '+i,zh:'场地 '+i}]));
assert.equal(v(slots,venues),'');assert(v([{start:'13:50',end:'15:00'},...slots.slice(1)],venues));assert(v(slots,{}));
const ids=[...a.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);for(const [,id] of j.matchAll(/\$\('([^']+)'\)/g))assert(ids.includes(id),'Missing '+id);
assert(a.indexOf('id="fastpass110"')>a.indexOf('id="view-setup382"'));assert(a.indexOf('id="hostAdvanced110"')<a.indexOf('id="view-setup382"'));assert(p.includes('venue110(x)'));assert(sql.includes("public.dl_my_role() is distinct from 'super'"));assert(sql.includes("s.rotation_status in ('armed','paused')"));assert(sql.includes('cfg.updated_at is distinct from p_updated_at'));
const {generate}=require('../tools/build-deloitte-land.cjs');for(const kind of ['wall','phone'])assert.equal(read('demo/shared/campus-radiant-'+kind+'.svg').trim(),generate(kind));
const parts=generate('wall',true);assert(parts.models.find(x=>x.id==='entry').art.includes('#435f55'));assert.equal(new Set(parts.models.map(x=>x.art)).size,16);assert(d.includes('data-movement-route'));assert(d.includes('station-slide110'));assert(d.includes('data-station='));
console.log('PASS: V1.1.0 tags, JS syntax, time/venue validation, controls, shared atlas, rotation visual contracts');

const artFn=new Function('stations','atlasModel391','CONSTRUCTION_ART387','esc',d.slice(d.indexOf('function rotationArt391('),d.indexOf('function dayProgress391('))+';return rotationArt391')(['piece','tree','signal','knowledge','eq','ai'],id=>parts.models.find(x=>x.id===id),parts,s=>s);
for(let round=0;round<6;round++){const svg=artFn(false,round);assert.equal((svg.match(/data-station=/g)||[]).length,6);assert(svg.includes('data-round="'+(round+1)+'"'));assert(!svg.includes('data-movement-route'))}
for(let round=1;round<6;round++){const svg=artFn(true,round);assert(svg.includes('data-movement-route'));assert(svg.includes('ROUND '+round+' → '+(round+1)))}
const remote=new Function('musicName384','rotationOwnsTimer403',j.slice(j.indexOf('function remoteModel396('),j.indexOf('function paintRemoteTimer396('))+';return remoteModel396')(()=>null,s=>s.rotation_status==='armed'&&s.stage>=9&&s.stage<=19);
assert.equal(remote({stage:1,opened:false,opening_active:false,opening_round:0}).action,'openingStart');assert.equal(remote({stage:1,opened:false,opening_active:true}).action,'openingPause');assert.equal(remote({stage:24}).action,'closeCurtain388');assert(remote({stage:9,rotation_status:'armed',released_through:8}).actionHidden);assert(remote({stage:4,released_through:3}).actionHidden);
console.log('PASS: six round artworks, five movement artworks, context-sensitive Host actions');
assert(!d.includes("arrival?'Arrival · '"));assert(d.includes('arrivalArt384(arrivalPage384,s.count)'));assert(d.includes('class="footer-programme394"'));
