'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','demo/participant/index.html'),'utf8');
for(const m of src.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g))if(m[1].trim())new Function(m[1]);
const code=src.slice(src.indexOf('function journeyTransition383('),src.indexOf('function update35(s){'));
const test=new Function(code+`
let S={best:5,drafts:{},played:['street']},sheet={k:'learning',id:'street'},draft='unfinished reflection',L={street:{quiz:false}},pausedRun={score:42},pendingSurvey=true,gameReturn='campus',saved=0,tab='game',calls=[];
function save(){saved++}function setTab(x){calls.push(x);tab=x;sheet=null}
return {transition:journeyTransition383,follow:followProgramme402,snapshot:()=>({S,sheet,pausedRun,pendingSurvey,gameReturn,saved,tab,calls})};
`)();
for(const view of ['home','game','campus','community'])for(const dialog of [null,'runQuiz','opening','learning','survey','chapter','groupIntro'])for(const busy of [true,false]){
 assert.equal(test.transition({stage:3},{stage:4},view,dialog,true,true,true,busy),'home');
 assert.equal(test.transition({stage:4},{stage:4},view,dialog,true,true,true,busy),'none');
 assert.equal(test.transition({stage:4},{stage:2},view,dialog,false,true,true,busy),'home');
 assert.equal(test.transition({stage:3},{stage:4},view,dialog,false,false,true,busy),'none');
 assert.equal(test.transition({stage:3},{stage:4},view,dialog,false,true,false,busy),'none');
}
assert.equal(test.transition(null,{stage:4},'game',null,true,true,true,false),'none');
test.follow();const s=test.snapshot();assert.equal(s.S.drafts.street,'unfinished reflection');assert.equal(s.S.best,42);assert.equal(s.S.played[0],'street');assert.equal(s.sheet,null);assert.equal(s.pausedRun,null);assert.equal(s.pendingSurvey,false);assert.equal(s.gameReturn,'home');assert.equal(s.tab,'home');assert.equal(s.calls.length,1);
assert(src.includes("if(transition==='home'){followProgramme402();return}"));
assert(src.includes("last35&&s.revision<last35.revision"));
const helpers=src.slice(src.indexOf('function illuminationPayload402('),src.indexOf('async function personalWrite35('));
const h=new Function(helpers+';return {payload:illuminationPayload402,ready:illuminationReady402}')();
assert.equal(h.ready(h.payload(false,'   ',-1,1)),false);
assert.equal(h.ready(h.payload(false,'A reflection',-1,null)),true);
assert.equal(h.ready(h.payload(true,'',0,null)),true);
assert.equal(h.ready(h.payload(true,'',-1,1)),false);
assert(src.includes("card(t('illuminate'),lt(policy.reflect,'name')"));
assert(src.includes("if(rating!==null&&v.ratings?.[id]!==rating)"));
assert(src.includes("momentSaved?tx('Landmark illuminated. Optional rating was not confirmed"));
const form=src.slice(src.indexOf('function renderPersonal35('),src.indexOf('function renderEvaluation35('));
assert(form.indexOf("rateRow(personalRating35")<form.indexOf("'personalSave35'"));
assert(!form.includes("'personalRateSave35'"));
console.log('PASS: confirmed stage transitions, same-stage stability, registration protection, draft/discovery preservation, illumination eligibility and optional-rating form order');
