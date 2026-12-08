'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const d=fs.readFileSync(path.join(__dirname,'..','demo/display/index.html'),'utf8');
const raw=d.slice(d.indexOf('const CONSTRUCTION_ART387='),d.indexOf('\n',d.indexOf('const CONSTRUCTION_ART387=')));
const art=d.slice(d.indexOf('function dayBoundaryArt401('),d.indexOf('function rotationArt391('));
const render=new Function(raw+'\nfunction atlasModel391(id){return CONSTRUCTION_ART387.models.find(m=>m.id===id)}\n'+art+'\nreturn dayBoundaryArt401')();
const night=render('endday'),morning=render('day2Welcome');
assert(night.includes('data-day-boundary="night"')&&night.includes('data-night-sky')&&night.includes('data-window-lights')&&night.includes('filter="url(#boundaryNight401)"'));
assert(morning.includes('data-day-boundary="morning"')&&morning.includes('data-morning-sky')&&!morning.includes('filter="url(#boundaryNight401)"'));
for(const s of [night,morning]){assert(s.includes('data-model="entry"'));assert(s.includes('data-base393="-74 -53 148 83.25"'));assert(s.includes('data-backdrop393'));assert(!/NaN|undefined/.test(s))}
assert(d.includes("else if(st.key==='endday'||st.key==='day2Welcome')visual=dayBoundaryArt401(st.key)"));
console.log('PASS: distinct night/morning artwork, shared entrance model, responsive frame and stage routing');
