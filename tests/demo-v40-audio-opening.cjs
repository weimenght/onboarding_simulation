'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const d=read('demo/display/index.html'),j=read('demo/shared/admin.js'),a=read('demo/admin/index.html'),c=read('demo/shared/connection.js'),sql=read('db/demo-v40-audio-opening.sql');
for(const html of [d,a])for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))if(m[1].trim())new Function(m[1]);
new Function(j);new Function(c);
const block=d.slice(d.indexOf('const AMBIENT_FADE400='),d.indexOf('// Opening reveal: original opening.v7'));
assert(block.length>100);
const testAmbient=new Function('setInterval','clearInterval',`
let ambience384={ctx:{state:'running',currentTime:0,createGain(){return {gain:{value:0,cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}},connect(){},disconnect(){}}}},master:null,timer:null,key:null,step:0,next:0,wanted:null};
let projectionConnection391=true;
function ambientTick384(){}function ambientTrack384(s){return s.track}function paintProjectionStatus391(){}
`+block+`
return {a:ambience384,drive:driveAmbient400,sync:syncAmbient384,gain:gainAt400,envelope:()=>ambientEnvelope400};
`);
const m=testAmbient(()=>1,()=>{});
const play=(track,playing=true,mode='auto')=>m.sync({mode,track,musicPlaying:playing});
play('team');assert.equal(m.a.key,'team');assert.equal(m.envelope().from,0);assert.equal(m.envelope().to,.35);
m.a.ctx.currentTime=2.5;assert.equal(m.gain(m.envelope(),2.5),.175);
play('team',false);assert.equal(m.envelope().from,.175);assert.equal(m.envelope().to,0);
m.a.ctx.currentTime=3;play('team');assert.equal(m.a.key,'team');assert(m.envelope().from<.175);assert.equal(m.envelope().to,.35);
play('lunch');assert.equal(m.a.key,'team');assert.equal(m.envelope().to,0);
m.a.ctx.currentTime=4;play('dinner');assert.equal(m.a.key,'team');assert.equal(m.a.wanted,'dinner');
m.a.ctx.currentTime=8; m.drive();assert.equal(m.a.key,'dinner');assert.equal(m.envelope().from,0);
play('dinner',true,'blank');assert.equal(m.a.key,null);assert.equal(m.a.wanted,null);
const cue=new Function(d.match(/function openingCue400\(s,now=Date\.now\(\)\)\{[^\n]*\}/)[0]+';return openingCue400')();
const normal={index:1,mode:'auto',opened:true,openingRound:3,openingRevealAt:'2026-12-08T00:00:00Z'};
const now=Date.parse(normal.openingRevealAt);
assert.equal(cue(normal,now),'3:'+normal.openingRevealAt);
const rescue={...normal,openingRecoveryAt:'2026-12-08T00:00:09Z'};
assert.equal(cue(rescue,now+9000),cue(normal,now));
assert.equal(cue(rescue,now+20000),null);
assert.equal(cue({...rescue,mode:'blank'},now+9000),null);
assert.equal(cue({...rescue,opened:false},now+9000),null);
assert(j.includes('openingRecover400'));assert(a.includes('Emergency open curtain'));assert(c.includes('demo40_recover_opening'));
assert(sql.includes('for update'));assert(sql.includes("public.dl_my_role() is distinct from 'super'"));assert(sql.includes('if s.opening_recovery_at is not null then return to_jsonb(s)'));
assert(sql.includes('new.ambient_playing:=true'));assert(sql.includes('new.stage is distinct from old.stage or new.arrival_page is distinct from old.arrival_page'));
console.log('PASS: audio envelope, pause/resume, sequential latest-wins transition, blackout, reveal identity and expiration; static admin/SQL integration');
