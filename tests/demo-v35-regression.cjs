'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const paths=['demo/participant/index.html','demo/display/index.html','demo/admin/index.html','demo/shared/connection.js','demo/shared/admin.js'];
const srcs=paths.map(read);
for(let i=0;i<paths.length;i++){const scripts=paths[i].endsWith('.html')?[...srcs[i].matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.trim()):[srcs[i]];for(const script of scripts)new Function(script)}
const [p,d,a,c,j]=srcs;assert(p.includes('peerMap37()'));assert(c.includes('demo37_encounter'));assert(a.includes('admin-tabs382'));for(const html of [p,d,a,read('demo/index.html')])assert(html.includes('radiant.css?v=382a1'));
for(const s of [p,d,a]){assert.match(s,/dl35-release" content="v382-a1"/);assert.match(s,/connection\.js\?v=382a1/)}
assert(!d.includes('window.opener.postMessage'));const landing=read('demo/index.html');for(const route of ['admin/','display/','participant/'])assert(landing.includes('href="'+route+'"'));assert(d.includes('viewBox="0 0 840 473"'));assert(!d.includes('id="stageAdmin"'));assert(p.includes('discardMismatchedCache35'));assert(j.includes('if(busy)return false'));assert(j.includes('if(!dirty35.has(id))'));
function fake(){return {style:{},dataset:{},classList:{toggle(){}},innerHTML:'',textContent:'',onclick:null}}
const els=new Map();const document={documentElement:fake(),getElementById(id){if(!els.has(id))els.set(id,fake());return els.get(id)},createElement:fake,body:{append(){}},querySelectorAll(){return []}};
const script=[...d.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.trim());
const renderer=new Function('document','window','DL35','setInterval',script+'\nreturn {ST,makeSnapshot,project,wallKeys36,wallZones36,wallCrop36};')(document,{}, {watch(){},rushWatch(){}},()=>0);
assert.equal(renderer.ST.length,25);assert.equal(Object.keys(renderer.wallKeys36).length,13);for(const id of Object.keys(renderer.wallKeys36)){const [x,y,w,h]=renderer.wallCrop36(id).split(' ').map(Number);assert(x>=0&&y>=0&&x+w<=840.1&&y+h<=473.1)}
let renders=0;for(let lg=0;lg<3;lg++)for(let i=0;i<25;i++){renderer.project(renderer.makeSnapshot(i,lg));assert.match(els.get('stageScreen').innerHTML,/<h1>[^<]+<\/h1>/);assert.equal(document.documentElement.lang,'en');assert.match(els.get('stageScreen').innerHTML,/lang="zh-Hans"/);renders++}
for(const id of ['piece','tree','signal','knowledge','eq','ai']){let s=renderer.makeSnapshot(9);s.activity=id;renderer.project(s);assert(els.get('stageScreen').innerHTML.includes('data-landmark="'+id+'"'))}let black=renderer.makeSnapshot(1);black.mode='blank';renderer.project(black);assert.equal(els.get('stageScreen').innerHTML,'');
for(let n of [0,2,5,10]){let s=renderer.makeSnapshot(1);s.taps=n;s.opened=n===10;renderer.project(s);const widths=[...els.get('stageScreen').innerHTML.matchAll(/<i style="width:([0-9.]+)%"><\/i>/g)].map(m=>+m[1]);assert.equal(widths.length,2);assert(widths.every(w=>Math.abs(w-50*(1-Math.pow(n/10,1.35)))<1e-8))}
(async()=>{const timers=[],states=[{revision:1},{revision:1},{revision:2}],seen=[],health=[];const w={};new Function('window','document','fetch','setTimeout','AbortSignal',c)(w,{hidden:false},async()=>({ok:true,json:async()=>[states.shift()]}),(fn,delay)=>{timers.push({fn,delay})},{timeout:()=>null});let first=true;w.DL35.watch(s=>{seen.push(s.revision);if(first){first=false;return false}return true},ok=>health.push(ok),()=>10);for(let i=0;i<20&&!timers.length;i++)await Promise.resolve();for(let k=0;k<2;k++){assert(timers.length);await timers.shift().fn()}assert.deepEqual(seen,[1,1,2]);assert(health.every(Boolean));console.log('PASS: syntax, release tags, projection authority, '+renders+' stage/locale renderings, curtain endpoints, deferred polling revision')})().catch(e=>{console.error(e);process.exitCode=1});

assert(!p.includes('id="nav"'));assert(!p.includes("$('nav')"));assert(p.includes("journey-return382"));assert(p.includes("tab:home"));assert(p.includes('priorHome38'));assert(p.includes('reveal38'));assert(j.includes('nextStage38'));assert(j.includes('Transition to '));assert(!d.includes('DeloitteLand<b>.</b>'));assert(!p.includes('DeloitteLand<b>.</b>'));assert(read('demo/shared/deloitte-land-mark.svg').includes('sunrise and landscape'));

// V3.8.1 reproducible standalone illustrations and semantic alignment.
const {generate,zones}=require('../tools/build-deloitte-land.cjs');
for(const kind of ['phone','wall']){const art=read('demo/shared/campus-radiant-'+kind+'.svg').trim();assert.equal(art,generate(kind));assert.equal(Object.keys(zones(kind)).length,13);for(const id of Object.keys(zones(kind)))assert(art.includes('data-landmark="'+id+'"'));assert(!art.includes('id="grid"'));}
assert(p.includes(encodeURIComponent(generate('phone'))));assert(p.includes('mask="url(#'));assert(d.includes('mask="url(#'));

for(const kind of ['phone','wall']){const svg=generate(kind),ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);for(const [,id] of svg.matchAll(/url\(#([^)]+)\)/g))assert(ids.includes(id));assert(!/NaN|Infinity/.test(svg));assert(svg.includes('id="canopy"')&&svg.includes('id="water"')&&svg.includes('id="glow"'));}

// V3.8.2 — actual tab semantics, keyboard navigation, preserved controls.
const tabIds=['live','setup','insights'],tabElements=tabIds.map(id=>({id:'tab-'+id+'382',attrs:{'aria-controls':'view-'+id+'382'},tabIndex:-1,handlers:{},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,v){this.handlers[k]=v},focus(){this.focused=true}}));
const tabPanels=Object.fromEntries(tabIds.map(id=>['view-'+id+'382',{hidden:true}]));
const tabDoc={querySelectorAll(){return tabElements},getElementById(id){return tabPanels[id]}};
const tabScript=j.slice(j.indexOf('function initWorkspaceTabs382('),j.indexOf('initWorkspaceTabs382(document);'));
new Function('document',tabScript+'\ninitWorkspaceTabs382(document);')(tabDoc);
function checkTab382(index){assert.deepEqual(tabElements.map(t=>t.attrs['aria-selected']),tabIds.map((_,i)=>String(i===index)));assert.deepEqual(tabElements.map(t=>t.tabIndex),tabIds.map((_,i)=>i===index?0:-1));assert.deepEqual(Object.values(tabPanels).map(p=>p.hidden),tabIds.map((_,i)=>i!==index))}
checkTab382(0);tabElements[1].handlers.click();checkTab382(1);tabElements[1].handlers.keydown({key:'ArrowRight',preventDefault(){}});checkTab382(2);assert(tabElements[2].focused);tabElements[2].handlers.keydown({key:'End',preventDefault(){}});checkTab382(2);tabElements[2].handlers.keydown({key:'ArrowRight',preventDefault(){}});checkTab382(0);tabElements[0].handlers.keydown({key:'ArrowLeft',preventDefault(){}});checkTab382(2);tabElements[2].handlers.keydown({key:'Home',preventDefault(){}});checkTab382(0);
const adminIds=[...a.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(adminIds).size,adminIds.length);
for(const [,id] of j.matchAll(/\$\('([^']+)'\)/g))assert(adminIds.includes(id),'Missing admin control '+id);
for(const id of tabIds){assert(a.includes('aria-controls="view-'+id+'382"'));assert(a.includes('aria-labelledby="tab-'+id+'382"'))}
assert.match(a,/<section[^>]+id="view-setup382"[^>]+hidden>/);assert.match(a,/<section[^>]+id="view-insights382"[^>]+hidden>/);
assert(a.indexOf('id="view-live382"')<a.indexOf('id="programme37"'));assert(a.indexOf('id="view-setup382"')<a.indexOf('id="register37"'));assert(a.indexOf('id="reset"')<a.indexOf('id="view-insights382"'));assert(a.indexOf('id="view-insights382"')<a.indexOf('id="evaluation37"'));
console.log('PASS: independent admin tabs, keyboard navigation, unique control IDs and participant navigation removal');
