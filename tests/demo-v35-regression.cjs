'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const paths=['demo/participant/index.html','demo/display/index.html','demo/admin/index.html','demo/shared/connection.js','demo/shared/admin.js'];
const srcs=paths.map(read);
for(let i=0;i<paths.length;i++){const scripts=paths[i].endsWith('.html')?[...srcs[i].matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).filter(s=>s.trim()):[srcs[i]];for(const script of scripts)new Function(script)}
const [p,d,a,c,j]=srcs;assert(p.includes('peerMap37()'));assert(c.includes('demo37_encounter'));assert(a.includes('admin-tabs382'));for(const html of [p,d,a,read('demo/index.html')])assert(/radiant\.css\?v=(?:1\.1\.0-system|384visual1|384appearance1|383a3)/.test(html));
for(const s of [p,d,a]){assert.match(s,/dl35-release" content="v1\.1\.0"/);assert.match(s,/connection\.js\?v=1\.1\.0/)}
assert(!d.includes('window.opener.postMessage'));const landing=read('demo/index.html');for(const route of ['admin/?role=admin','admin/?role=host','display/','participant/'])assert(landing.includes('href="'+route+'"'));assert(d.includes('viewBox="0 0 840 473"'));assert(!d.includes('id="stageAdmin"'));assert(p.includes('discardMismatchedCache35'));assert(j.includes('if(busy)return false'));assert(j.includes('if(!dirty35.has(id))'));
function fake(){return {style:{},dataset:{},classList:{values:new Set(),calls:[],toggle(k,v){this.calls.push([k,v]);if(v)this.values.add(k);else this.values.delete(k)}},innerHTML:'',textContent:'',onclick:null}}
const els=new Map();const document={documentElement:fake(),getElementById(id){if(!els.has(id))els.set(id,fake());return els.get(id)},createElement:fake,body:{append(){}},querySelectorAll(){return []}};
const script=[...d.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.trim());
const renderer=new Function('document','window','DL35','setInterval',script+'\nreturn {ST,L,makeSnapshot,project,wallKeys36,wallZones36,wallCrop36,projectionIdentity385,transitionPlan385,wallScene36,constructionElapsed387,CONSTRUCTION_ART387,socialScene388,finaleElapsed388,projectFinale388,finaleScore389,audioCueAction389,socialVisitMask390,socialVisited390,stageMap};')(document,{}, {watch(){},rushWatch(){}},()=>0);
assert.equal(renderer.ST.length,25);assert.equal(Object.keys(renderer.wallKeys36).length,16);for(const id of Object.keys(renderer.wallKeys36)){const [x,y,w,h]=renderer.wallCrop36(id).split(' ').map(Number);assert(x>=0&&y>=0&&x+w<=840.1&&y+h<=473.1)}
let renders=0;for(let lg=0;lg<3;lg++)for(let i=0;i<25;i++){renderer.project(renderer.makeSnapshot(i,lg));assert.match(els.get('stageScreen').innerHTML,/<h1>[^<]+<\/h1>/);assert.equal(document.documentElement.lang,'en');assert.match(els.get('stageScreen').innerHTML,/lang="zh-Hans"/);renders++}
for(const id of ['piece','tree','signal','knowledge','eq','ai']){let s=renderer.makeSnapshot(9);s.activity=id;renderer.project(s);assert(els.get('stageScreen').innerHTML.includes('data-landmark="'+id+'"'))}let black=renderer.makeSnapshot(1);black.mode='blank';renderer.project(black);assert.equal(els.get('stageScreen').innerHTML,'');
for(let n of [0,2,5,10]){let s=renderer.makeSnapshot(1);s.taps=n;s.opened=n===10;renderer.project(s);const widths=[...els.get('stageScreen').innerHTML.matchAll(/<i style="width:([0-9.]+)%"><\/i>/g)].map(m=>+m[1]);assert.equal(widths.length,2);assert(widths.every(w=>Math.abs(w-50*(1-Math.pow(n/10,1.35)))<1e-8))}
(async()=>{const timers=[],states=[{revision:1},{revision:1},{revision:2}],seen=[],health=[];const w={};new Function('window','document','fetch','setTimeout','AbortSignal',c)(w,{hidden:false},async()=>({ok:true,json:async()=>[states.shift()]}),(fn,delay)=>{timers.push({fn,delay})},{timeout:()=>null});let first=true;w.DL35.watch(s=>{seen.push(s.revision);if(first){first=false;return false}return true},ok=>health.push(ok),()=>10);for(let i=0;i<20&&!timers.length;i++)await Promise.resolve();for(let k=0;k<2;k++){assert(timers.length);await timers.shift().fn()}assert.deepEqual(seen,[1,1,2]);assert(health.every(Boolean));console.log('PASS: syntax, release tags, projection authority, '+renders+' stage/locale renderings, curtain endpoints, deferred polling revision')})().catch(e=>{console.error(e);process.exitCode=1});

assert(!p.includes('id="nav"'));assert(!p.includes("$('nav')"));assert(p.includes("journey-return382"));assert(p.includes("tab:home"));assert(p.includes('priorHome38'));assert(p.includes('reveal38'));assert(j.includes('nextStage38'));assert(j.includes('Transition to '));assert(!d.includes('DeloitteLand<b>.</b>'));assert(!p.includes('DeloitteLand<b>.</b>'));assert(read('demo/shared/deloitte-land-mark.svg').includes('sunrise and landscape'));

// V3.8.1 reproducible standalone illustrations and semantic alignment.
const {generate,zones}=require('../tools/build-deloitte-land.cjs');
for(const kind of ['phone','wall']){const art=read('demo/shared/campus-radiant-'+kind+'.svg').trim();assert.equal(art,generate(kind));assert.equal(Object.keys(zones(kind)).length,13);for(const id of Object.keys(zones(kind)))assert(art.includes('data-landmark="'+id+'"'));assert(!art.includes('id="grid"'));}
assert(p.includes('campus-radiant-phone.svg?v=1.1.0'));assert(p.includes('mask="url(#'));assert(d.includes('mask="url(#'));

for(const kind of ['phone','wall']){const svg=generate(kind),ids=[...svg.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length);for(const [,id] of svg.matchAll(/url\(#([^)]+)\)/g))assert(ids.includes(id));assert(!/NaN|Infinity/.test(svg));assert(svg.includes('id="canopy"')&&svg.includes('id="water"')&&svg.includes('id="glow"'));}

// V3.8.2 — actual tab semantics, keyboard navigation, preserved controls.
const tabIds=['live','setup','insights'],tabElements=tabIds.map(id=>({id:'tab-'+id+'382',attrs:{'aria-controls':'view-'+id+'382'},tabIndex:-1,handlers:{},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},addEventListener(k,v){this.handlers[k]=v},focus(){this.focused=true}}));
const tabPanels=Object.fromEntries(tabIds.map(id=>['view-'+id+'382',{hidden:true}]));
const tabBar={hidden:false};
const tabDoc={querySelectorAll(){return tabElements},querySelector(){return tabBar},getElementById(id){return tabPanels[id]}};
const tabScript=j.slice(j.indexOf('function roleWorkspaces405('),j.indexOf('const syncWorkspace405='));
const roleTabs=new Function('document','location',tabScript+'\nreturn initWorkspaceTabs382(document);')(tabDoc,{search:''});
function checkTab382(index){assert.deepEqual(tabElements.map(t=>t.attrs['aria-selected']),tabIds.map((_,i)=>String(i===index)));assert.deepEqual(tabElements.map(t=>t.tabIndex),tabIds.map((_,i)=>i===index?0:-1));assert.deepEqual(Object.values(tabPanels).map(p=>p.hidden),tabIds.map((_,i)=>i!==index))}
roleTabs(null);checkTab382(-1);assert(tabBar.hidden);
roleTabs('super');checkTab382(1);tabElements[1].handlers.keydown({key:'ArrowRight',preventDefault(){}});checkTab382(2);assert(tabElements[2].focused);tabElements[2].handlers.keydown({key:'End',preventDefault(){}});checkTab382(0);tabElements[0].handlers.keydown({key:'ArrowRight',preventDefault(){}});checkTab382(1);tabElements[1].handlers.keydown({key:'Home',preventDefault(){}});checkTab382(1);
roleTabs('host');checkTab382(0);assert(tabElements[1].hidden&&tabElements[2].hidden);tabElements[1].handlers.click();checkTab382(0);tabElements[0].handlers.keydown({key:'ArrowRight',preventDefault(){}});checkTab382(0);
roleTabs(null);checkTab382(-1);assert(tabBar.hidden);
const adminIds=[...a.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(adminIds).size,adminIds.length);
for(const [,id] of j.matchAll(/\$\('([^']+)'\)/g))assert(adminIds.includes(id),'Missing admin control '+id);
for(const id of tabIds){assert(a.includes('aria-controls="view-'+id+'382"'));assert(a.includes('aria-labelledby="tab-'+id+'382"'))}
assert.match(a,/<section[^>]+id="view-setup382"[^>]+hidden>/);assert.match(a,/<section[^>]+id="view-insights382"[^>]+hidden>/);
assert(a.indexOf('id="view-live382"')<a.indexOf('id="programme37"'));assert(a.indexOf('id="view-setup382"')<a.indexOf('id="register37"'));assert(a.indexOf('id="newSession406"')<a.indexOf('id="view-setup382"'));assert(a.indexOf('id="view-insights382"')<a.indexOf('id="evaluation37"'));
console.log('PASS: independent admin tabs, keyboard navigation, unique control IDs and participant navigation removal');

// Projection editorial master: every conventional stage has exactly five named regions.
for(let i=0;i<25;i++){if(i===1||i===24)continue;renderer.project(renderer.makeSnapshot(i));const html=els.get('stageScreen').innerHTML;for(const c of ['slide-header382','slide-subheader382','slide-body382','slide-image382','slide-footer382'])assert.equal((html.match(new RegExp('class="'+c+'"','g'))||[]).length,1);assert(!html.includes('id="rushCount35"'));assert(!html.includes('stage-track'));}
const css382=read('demo/shared/radiant.css'), palette382={"bg":"#101c20","title":"#ffffff","zh":"#f2dfb2","body":"#e2ebe7","secondary":"#c9d9d2","control":"#20352f","status":"#122321"};
const luminance382=h=>{const v=h.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};
for(const [fg,bg] of [["#ffffff","#101c20"],["#f2dfb2","#101c20"],["#e2ebe7","#101c20"],["#c9d9d2","#101c20"],["#ffffff","#20352f"],["#c9d9d2","#122321"],["#ffffff","#101c20"]])assert((Math.max(luminance382(fg),luminance382(bg))+.05)/(Math.min(luminance382(fg),luminance382(bg))+.05)>=7);
for(const color of Object.values(palette382))assert(css382.includes(color));
const moveSource=j.slice(j.indexOf('function move('),j.indexOf("$('prev').onclick"));
let state382={stage:3,released_through:1,survey_open:false,timer_duration:600},patches382=[],prompts382=[];
const move382=new Function('state','authorized','online','busy','DL35','confirm','change',moveSource+';return move;')(state382,true,true,false,{authActive:()=>true,stages:Array.from({length:25},(_,i)=>'Stage '+i)},msg=>{prompts382.push(msg);return false},p=>patches382.push(p));
move382(4,'next');assert.equal(prompts382.length,0);assert.equal(patches382.length,1);assert.equal(patches382[0].stage,4);assert.equal(patches382[0].released_through,3);move382(2);move382(5,'next');move382(4);assert.equal(prompts382.length,3);assert.equal(patches382.length,1);move382(3,'next');assert.equal(prompts382.length,3);
assert(j.includes("move(Math.min(24,state.stage+1),'next')"));for(const phrase of ['1 · Start here','2 · Project this view','3 · Join the experience','invitation code privately'])assert(landing.includes(phrase));
console.log('PASS: five-region editorial slides, colour contrast, direct Next Section, guarded jumps and launcher instructions');

const helpers383=script.slice(script.indexOf('function subtitleWindow383('),script.indexOf('let lastProjection=null'));
const h383=new Function(helpers383+';return {subtitleWindow383,captionState383};')();
assert.equal(h383.subtitleWindow383({key:'meetGroup'},['Choose a leader','决定组长']),0);
assert.equal(h383.subtitleWindow383({r:0},['Follow itinerary','按行程参与']),0);
const duration383=h383.subtitleWindow383({l:'street'},['A moment to listen, discover and reflect.','聆听、发现与思考。']);assert(duration383>=10000&&duration383<=22000);
const doc383={};const first383=h383.captionState383(doc383,'stage3',duration383,1000);assert.equal(h383.captionState383(doc383,'stage3',duration383,9000).end,first383.end);assert.equal(h383.captionState383(doc383,'stage4',duration383,12000).end,12000+duration383);
const jt383=new Function(p.slice(p.indexOf('function journeyTransition383('),p.indexOf('function update35(s){'))+';return journeyTransition383;')();
const prev383={stage:3},next383={stage:4};
assert.equal(jt383(prev383,next383,'campus',null,false,true,true,false),'home');
assert.equal(jt383(prev383,next383,'campus','land',false,true,true,false),'home');
assert.equal(jt383(prev383,next383,'campus','learning',false,true,true,false),'home');
assert.equal(jt383(prev383,next383,'game',null,true,true,true,false),'home');
assert.equal(jt383(prev383,prev383,'campus',null,false,true,true,false),'none');
assert.equal(jt383(prev383,next383,'campus',null,false,false,true,false),'none');
for(const bg of ["#132820","#112936","#30361f","#14273d","#21392f"]){assert(css382.includes('--project-bg:'+bg));for(const fg of ['#ffffff','#f2dfb2','#e2ebe7','#c9d9d2'])assert((luminance382(fg)+.05)/(luminance382(bg)+.05)>=7);}
console.log('PASS: stable subtitle window, admin-driven participant stage transitions, five phase contrast palettes');

const policy384=new Function(p.slice(p.indexOf('function homePolicy384('),p.indexOf('function homeSupport384('))+';return homePolicy384;')();
assert.equal(policy384({key:'arrival'},null,null,[],false,false,0).encounter,false);
assert.equal(policy384({key:'gameTime'},'street',null,['street','evp'],false,false,4).reflect,'street');
assert.deepEqual(policy384({l:'future'},'evp','future',['street'],false,false,6).older,['street']);
assert.equal(policy384({l:'future'},'evp','future',['street'],false,false,6).reflect,null);
assert.equal(policy384({key:'lunch'},'forest',null,[],false,false,8).itinerary,true);
assert.equal(policy384({move:1},'piece',null,[],false,false,10).itineraryInHero,true);
assert.equal(policy384({key:'conclusion'},'sunrise',null,[],false,false,24).survey,false);
assert.equal(policy384({key:'conclusion'},'sunrise',null,[],true,false,24).survey,true);
assert.equal(policy384({key:'conclusion'},'sunrise',null,[],true,true,24).survey,false);
for(const [i,st] of renderer.ST.entries()){const x=policy384(st,null,null,[],false,false,i);assert.equal(x.social,['gameTime','lunch','dinner'].includes(st.key));assert.equal(x.itinerary,st.r!==undefined||st.key==='lunch');assert.equal(x.survey,false);}
assert(p.includes('journey-tools384')&&p.includes("status35.dataset.connection=ok?'connected':'offline'"));
assert(a.includes('id="adminConnection384"')&&j.includes('paintAdminConnection384(ok)'));
console.log('PASS: context-first participant action policy and persistent connection indicators');

// Avatar identity mapping is unchanged; detailed art is deterministic, unique and embeddable.
const artSource384=p.slice(p.indexOf('const avatarPaths='),p.indexOf('\nconst AV='));
const art384=new Function(artSource384+';return {avatarArt,count:avatarPaths.length*6*4*3};')();
assert.equal(art384.count,4320);const avatars384=new Set();for(let i=0;i<art384.count;i++){const svg=art384.avatarArt(i);assert(svg.includes('viewBox="0 0 40 40"'));assert(!/undefined|NaN/.test(svg));assert(!/\bid=|url\(#/.test(svg));avatars384.add(svg)}assert.equal(avatars384.size,art384.count);assert.equal(art384.avatarArt(17),art384.avatarArt(17));assert(read('demo/shared/avatar-gallery.svg').includes('illustrated avatar collection'));console.log('PASS: '+art384.count+' stable unique illustrated avatar variants');

const screen385=els.get('stageScreen'),anim385=()=>screen385.classList.calls.filter(([k])=>/^enter-/.test(k)),active385=()=>[...screen385.classList.values].filter(k=>/^enter-/.test(k));
let s385=renderer.makeSnapshot(3);renderer.project(s385);assert.equal(active385().length,1);
let before385=anim385().length;renderer.project({...s385,notice:'Updated announcement',timer:{duration:600,end:0,left:540},completed:['street']});assert.equal(anim385().length,before385);
renderer.project(renderer.makeSnapshot(5));assert.deepEqual(active385(),['enter-slide385']);
renderer.project(renderer.makeSnapshot(9));assert.deepEqual(active385(),['enter-phase385']);
s385=renderer.makeSnapshot(9);s385.activity='tree';renderer.project(s385);assert.deepEqual(active385(),['enter-slide385']);
before385=anim385().length;renderer.project({...s385,cohort:350});assert.equal(anim385().length,before385);
renderer.project({...s385,mode:'map'});assert.deepEqual(active385(),['enter-world385']);
before385=anim385().length;renderer.project({...s385,mode:'map',completed:['tree','eq']});assert.equal(anim385().length,before385);
renderer.project({...s385,mode:'blank'});assert.equal(active385().length,0);assert.equal(screen385.innerHTML,'');
renderer.project(renderer.makeSnapshot(1));assert.equal(active385().length,0);
renderer.project(renderer.makeSnapshot(24));assert.deepEqual(active385(),['enter-world385']);
const plan385=renderer.transitionPlan385;assert.equal(plan385({key:'same'},{key:'same'}).changed,false);assert.equal(plan385({key:'a',phase:1},{key:'b',kind:'editorial',phase:2}).duration,900);
assert(css382.includes('prefers-reduced-motion:reduce')&&css382.includes('.stage-preview.enter-phase385'));
console.log('PASS: semantic projection transitions, no replay on timer/announcement/progress, spotlight and immediate blackout/curtain');

// Owner-approved canonical station names: English, Simplified Chinese, HK Traditional Chinese.
const stationNames386={"tree":["Ethical Tree","道德之树","道德之樹"],"ai":["The AI Era","AI纪元","AI紀元"],"knowledge":["Knowledge Clash","勤业智库","勤業智庫"],"signal":["D.Signal","信号解密","信號解密"],"eq":["EQ Matrix","情商罗盘","情商羅盤"],"piece":["Piece by Piece","共拼未来","共拼未來"]};
for(const [id,names] of Object.entries(stationNames386)){
 const literal=id+":{name:tr("+names.map(n=>"'"+n+"'").join(",")+")";
 assert(p.includes(literal),'Participant station label '+id);assert(d.includes(literal),'Display station label '+id);assert.deepEqual(renderer.L[id].name,names);
 const spot=renderer.makeSnapshot(9);spot.activity=id;renderer.project(spot);const html=els.get('stageScreen').innerHTML;assert(html.includes('<h1>'+names[0]+'</h1>'));assert(html.includes('lang="zh-Hans">'+names[1]+'</div>'));
}
renderer.project(renderer.makeSnapshot(9));for(const names of Object.values(stationNames386))assert(els.get('stageScreen').innerHTML.includes(names[1]));
console.log('PASS: six canonical station names across all locales and bilingual projection spotlights/map');

// Operator timing is deliberately based on observed section changes, not updated_at.
const clock387=new Function(j.slice(j.indexOf('function observeSection387('),j.indexOf('let sectionClock387='))+';return {observeSection387,formatElapsed387};')();
const start387=clock387.observeSection387(null,3,1000);assert.equal(clock387.observeSection387(start387,3,9000),start387);assert.deepEqual(clock387.observeSection387(start387,4,9000),{stage:4,start:9000});assert.equal(clock387.formatElapsed387(3661000),'01:01:01');assert(a.includes('id="localClock387"')&&a.includes('id="sectionElapsed387"'));
assert.deepEqual(renderer.CONSTRUCTION_ART387,generate('wall',true));const buildDoc387={};assert.equal(renderer.constructionElapsed387(buildDoc387,'street',true,100),0);assert.equal(renderer.constructionElapsed387(buildDoc387,'street',false,900),800);assert.equal(renderer.constructionElapsed387(buildDoc387,'evp',true,1000),0);assert(renderer.wallScene36('street',0).includes('build-layer387'));assert(!renderer.wallScene36('street',1800).includes('build-layer387'));assert(!art384.avatarArt(2).includes('translate(4.5 26.2)'));assert(!art384.avatarArt(2).includes('cx="9.4"'));assert(art384.avatarArt(3).includes('cx="9.4"'));
console.log('PASS: observed section clocks, staged architectural reveal, object avatar expression removal');

const socialKeys388=['gameTime','lunch','dinner'];const socialArt388=socialKeys388.map(key=>renderer.socialScene388(key));assert.equal(new Set(socialArt388).size,3);
for(const key of socialKeys388){const idx=renderer.ST.findIndex(s=>s.key===key);renderer.project(renderer.makeSnapshot(idx));assert(els.get('stageScreen').innerHTML.includes('data-social-scene="'+key+'"'));}
const end388=renderer.makeSnapshot(24);renderer.project(end388);assert(els.get('stageScreen').innerHTML.includes('Our DeloitteLand'));assert(!els.get('stageScreen').innerHTML.includes('This is only the beginning'));
const stamp388=new Date(10000).toISOString(),cue388={...end388,finaleAt:stamp388};assert.equal(renderer.finaleElapsed388(stamp388,11000),1000);assert.equal(renderer.finaleElapsed388(null,11000),null);
assert(renderer.projectFinale388(cue388,document,11000));const running388=els.get('stageScreen').innerHTML;assert(running388.includes('finale-curtain388'));assert(running388.includes('--finale-delay:-1000ms'));assert(running388.includes('This is only the beginning'));
renderer.projectFinale388(cue388,document,12000);assert.equal(els.get('stageScreen').innerHTML,running388);
renderer.project({...cue388,mode:'blank'});assert.equal(els.get('stageScreen').innerHTML,'');renderer.projectFinale388(cue388,document,16000);assert(els.get('stageScreen').innerHTML.includes('finale-complete388'));assert(!els.get('stageScreen').innerHTML.includes('finale-curtain388'));
const ready388=new Function(j.slice(j.indexOf('function finaleReady388('),j.indexOf('function updateFinale388('))+';return finaleReady388;')();
assert(!ready388({stage:24}));assert(!ready388({stage:23,finale_started_at:null}));assert(ready388({stage:24,finale_started_at:null,display_mode:'auto'}));assert(!ready388({stage:24,finale_started_at:stamp388,display_mode:'auto'}));assert(!ready388({stage:24,finale_started_at:null,display_mode:'blank'}));
const sql388=read('db/demo-v38-finale.sql');assert(sql388.includes("public.dl_my_role() is distinct from 'super'"));assert(sql388.includes('for update'));assert(sql388.includes('if s.finale_started_at is not null then return to_jsonb(s)'));assert(sql388.includes('set finale_started_at=clock_timestamp()'));assert(sql388.includes('new.finale_started_at:=null'));
console.log('PASS: distinct break/lunch/dinner art, persistent closing cue, timeline catch-up, blackout, authorization migration source guards');

const socialNames389=['gameTime','lunch','dinner'];for(const kind of ['phone','wall']){const parts=generate(kind,true);for(const key of socialNames389){assert(parts.socialSites[key]);assert(parts.models.some(m=>m.id===key));assert(generate(kind).includes('data-landmark="'+key+'"'));}}
for(const key of socialNames389){const scene=renderer.socialScene388(key);assert(scene.includes('campus-radiant-wall.svg?v=1.1.0'));assert(scene.includes('data-social-scene="'+key+'"'));}
const score389=renderer.finaleScore389();assert(score389.some(e=>e.instrument==='strings'&&e.note===51&&e.start===3.9));assert(score389.some(e=>e.instrument==='horn'));assert(score389.some(e=>e.instrument==='piano'));assert(score389.every(e=>e.start>=0&&e.duration>0&&e.start+e.duration<14.5));
const cueAction389=renderer.audioCueAction389;assert.equal(cueAction389('a',100,true,null,true),'start');assert.equal(cueAction389('a',100,true,'a',true),'none');assert.equal(cueAction389('a',100,false,null,true),'none');assert.equal(cueAction389('a',6000,true,null,true),'none');assert.equal(cueAction389('a',100,true,null,false),'stop');
assert(d.includes('id="finaleSound389"')&&d.includes('syncFinaleSound389(s)'));console.log('PASS: shared social atlas models and crops, original closing score and sound cue lifecycle');

const visits390=renderer.socialVisitMask390,seen390=renderer.socialVisited390;
assert.equal(visits390({stage:0,social_visit_mask:0}),0);assert.equal(visits390({stage:4,social_visit_mask:0}),1);assert.equal(visits390({stage:8,social_visit_mask:1}),3);assert.equal(visits390({stage:20,social_visit_mask:3}),7);assert.equal(visits390({stage:3,social_visit_mask:7}),7);assert.equal(visits390({stage:20,social_visit_mask:0}),4);assert(!seen390('lunch',4));assert(seen390('dinner',4));
for(const [mask,keys] of [[0,[]],[1,['gameTime']],[3,['gameTime','lunch']],[7,['gameTime','lunch','dinner']],[4,['dinner']]]){const html=renderer.stageMap({...renderer.makeSnapshot(3),socialMask:mask});for(const key of socialNames389){assert.equal(html.includes('data-social-lit="'+key+'"'),keys.includes(key));assert.equal(new RegExp('mask="url\\(#stageMap[0-9]+'+key+'\\)"').test(html),keys.includes(key));}}
const source390=p.slice(p.indexOf('const SOCIAL_BITS390='),p.indexOf('const socialLabels390='));
const phoneVisits390=new Function('ST',source390+';return socialVisitMask390;')(renderer.ST);assert.equal(phoneVisits390({stage:20,social_visit_mask:1}),5);assert(p.includes('if(SOCIAL_BITS390[s?.key])return s.key;'));assert(p.includes('interactive&&!social?'));assert(d.includes('armed389=true,heardCue389'));assert(d.includes("document.addEventListener?.('pointerdown'"));
const migration390=read('db/demo-v38-social-visits.sql');assert(migration390.includes('social_visit_mask smallint'));assert(migration390.includes('old.social_visit_mask'));assert(migration390.includes('new.stage=0 and new.released_through=-1 and not new.opened'));
console.log('PASS: independently illuminated social destinations, retained visits, no false skipped visits, peer locations and default-on finale sound');
