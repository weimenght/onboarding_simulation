'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const paths=['demo/participant/index.html','demo/display/index.html','demo/admin/index.html','demo/shared/connection.js','demo/shared/admin.js'];
const srcs=paths.map(read);
for(let i=0;i<paths.length;i++){const scripts=paths[i].endsWith('.html')?[...srcs[i].matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.trim()):[srcs[i]];for(const script of scripts)new Function(script)}
const [p,d,a,c,j]=srcs;
for(const s of [p,d,a]){assert.match(s,/dl35-release" content="v36-a1"/);assert.match(s,/connection\.js\?v=36a1/)}
assert(!d.includes('window.opener.postMessage'));const landing=read('demo/index.html');for(const route of ['admin/','display/','participant/'])assert(landing.includes('href="'+route+'"'));assert(d.includes('viewBox="0 0 840 473"'));assert(!d.includes('id="stageAdmin"'));assert(p.includes('discardMismatchedCache35'));assert(j.includes('if(busy)return false'));assert(j.includes('if(!dirty35.has(id))'));
function fake(){return {style:{},dataset:{},classList:{toggle(){}},innerHTML:'',textContent:'',onclick:null}}
const els=new Map();const document={documentElement:fake(),getElementById(id){if(!els.has(id))els.set(id,fake());return els.get(id)},createElement:fake,body:{append(){}},querySelectorAll(){return []}};
const script=[...d.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.trim());
const renderer=new Function('document','window','DL35','setInterval',script+'\nreturn {ST,makeSnapshot,project,wallKeys36,wallZones36,wallCrop36};')(document,{}, {watch(){},rushWatch(){}},()=>0);
assert.equal(renderer.ST.length,25);assert.equal(Object.keys(renderer.wallKeys36).length,13);for(const id of Object.keys(renderer.wallKeys36)){const [x,y,w,h]=renderer.wallCrop36(id).split(' ').map(Number);assert(x>=0&&y>=0&&x+w<=840.1&&y+h<=473.1)}
let renders=0;for(let lg=0;lg<3;lg++)for(let i=0;i<25;i++){renderer.project(renderer.makeSnapshot(i,lg));assert.match(els.get('stageScreen').innerHTML,/<h1>[^<]+<\/h1>/);assert.equal(document.documentElement.lang,['en','zh-Hans','zh-HK'][lg]);renders++}
for(let n of [0,2,5,10]){let s=renderer.makeSnapshot(1);s.taps=n;s.opened=n===10;renderer.project(s);const widths=[...els.get('stageScreen').innerHTML.matchAll(/<i style="width:([0-9.]+)%"><\/i>/g)].map(m=>+m[1]);assert.equal(widths.length,2);assert(widths.every(w=>Math.abs(w-50*(1-Math.pow(n/10,1.35)))<1e-8))}
(async()=>{const timers=[],states=[{revision:1},{revision:1},{revision:2}],seen=[],health=[];const w={};new Function('window','document','fetch','setTimeout','AbortSignal',c)(w,{hidden:false},async()=>({ok:true,json:async()=>[states.shift()]}),(fn,delay)=>{timers.push({fn,delay})},{timeout:()=>null});let first=true;w.DL35.watch(s=>{seen.push(s.revision);if(first){first=false;return false}return true},ok=>health.push(ok),()=>10);for(let i=0;i<20&&!timers.length;i++)await Promise.resolve();for(let k=0;k<2;k++){assert(timers.length);await timers.shift().fn()}assert.deepEqual(seen,[1,1,2]);assert(health.every(Boolean));console.log('PASS: syntax, release tags, projection authority, '+renders+' stage/locale renderings, curtain endpoints, deferred polling revision')})().catch(e=>{console.error(e);process.exitCode=1});
