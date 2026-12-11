'use strict';const $=x=>document.getElementById(x);let state=null,authorized=false,busy=false,online=false;let prep408=null,prepDirty408=false,prepLoading408=false,prepEdit408=0;const dirty35=new Set();const formKeys35={stage:'stage',group_count:'groups',spotlight:'spot',timer_duration:'minutes'};for(const id of Object.values(formKeys35)){for(const event of ['input','change'])$(id).addEventListener(event,()=>dirty35.add(id))}function field35(id,v){if(!dirty35.has(id))$(id).value=v}function controlState35(){$('controls').disabled=!authorized||!online||busy||!DL35.authActive()}function clearSaved35(patch){for(const k of Object.keys(patch))if(formKeys35[k])dirty35.delete(formKeys35[k])}
const status=s=>$('message').textContent=s==='Connected · ready'||s==='Connection unavailable.'?'':s;
function paintAdminConnection384(ok){const chip=$('adminConnection384'),label=ok?'Programme connected':'Connection lost · controls paused';chip.dataset.connection=ok?'connected':'offline';if(chip.textContent!==label)chip.textContent=label;}
// Local observation: updated_at belongs to ALL writes and is not a section-start clock.
function observeSection387(prior,stage,now){
 return prior&&prior.stage===stage?prior:{stage,start:now};
}
function formatElapsed387(ms){
 const s=Math.max(0,Math.floor(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),v=s%60;
 return [h,m,v].map(x=>String(x).padStart(2,'0')).join(':');
}
let sectionClock387=null;
try{const saved=JSON.parse(sessionStorage.getItem('dl382-section-clock')||'null');if(saved&&Number.isInteger(saved.stage)&&Number.isFinite(saved.start)&&saved.start<=Date.now())sectionClock387=saved}catch{}
function paintClocks387(now=Date.now()){
 $('localClock387').textContent=new Date(now).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
 $('sectionElapsed387').textContent=state&&sectionClock387?formatElapsed387(now-sectionClock387.start):'—';
 $('elapsedBasis387').textContent=state&&!online?'Last known section · offline':'Since observed';
}
function observeConfirmed387(stage){
 const next=observeSection387(sectionClock387,stage,Date.now());
 if(next!==sectionClock387){sectionClock387=next;try{sessionStorage.setItem('dl382-section-clock',JSON.stringify(next))}catch{}}
 paintClocks387();
}
setInterval(paintClocks387,1000);paintClocks387();
function apply(s){if(state&&s.revision<state.revision)return;const previousStage=state?.stage;if(state&&s.session_generation!==state.session_generation){$('hostInviteResult406').textContent='';$('evalResults35').textContent='New cohort · refresh evaluation.';sectionClock387=null;}state=s;document.body.dataset.parkRevealed=String(!!s.opened);observeConfirmed387(s.stage);$('stageTitle').textContent=s.stage===0&&Number.isInteger(s.arrival_page)?['Welcome to DeloitteLand','Create your identity','Find your group'][s.arrival_page]+' · '+(s.arrival_page+1)+' / 3':DL35.stages[s.stage]+' · '+(s.stage+1)+' / 25';$('nextStage38').textContent=s.stage===0&&Number.isInteger(s.arrival_page)&&s.arrival_page<2?'Up next · '+['Welcome','Create your identity','Find your group'][s.arrival_page+1]:s.stage<24?'Up next · '+DL35.stages[s.stage+1]:'Final section';$('studioStatus38').textContent='Participant programme · '+DL35.stages[s.stage]+' | Screen · '+({auto:'Programme',map:'Shared map',blank:'Blackout'}[s.display_mode]||s.display_mode)+' | '+(s.registered_count||0)+' registered · revision '+s.revision;field35('stage',s.stage);field35('groups',s.group_count);field35('spot',s.spotlight);field35('minutes',s.timer_duration/60);$('open').textContent=s.opening_recovery_at?'Recovery sent':Object.hasOwn(s,'opening_recovery_at')?'Force open curtain':'Reveal curtain';$('survey').textContent=s.survey_open?'Survey open':'Open survey';controlState35();$('prev').disabled=s.stage===0&&!(s.arrival_page>0);$('next').disabled=s.stage===24;$('registrationSummary').textContent=(s.registration_open?'Open':'Closed')+' · '+(s.registered_count||0)+' / 400 registered';$('hostRegistration406').textContent=$('registrationSummary').textContent+' · Session '+((s.session_generation??0)+1);$('groups').disabled=!!s.registered_count;$('setGroups').disabled=!!s.registered_count;updateOpeningAdmin(s);updateFinale388(s);paintAnnouncement399(s);paintRotation403(s);paintRemote384(s)}
function finaleReady388(s){return !!s&&s.stage===24&&Object.prototype.hasOwnProperty.call(s,'finale_started_at')&&!s.finale_started_at&&s.display_mode!=='blank'}
function updateFinale388(s){
 $('finaleControl388').hidden=s.stage!==24;
 const supported=Object.prototype.hasOwnProperty.call(s,'finale_started_at');
 $('closeCurtain388').disabled=!finaleReady388(s);
 $('finaleStatus388').textContent=!supported?'Finale unavailable · install the V3.8.3 database migration.':s.finale_started_at?'Closing cue published · final message remains on screen.':s.display_mode==='blank'?'Restore Programme display before closing.':'Ready · the shared DeloitteLand map is on display.';
}
async function closeFinale388(){
 if(!authorized||!online||busy||!DL35.authActive()||!finaleReady388(state))return;
 busy=true;controlState35();
 try{apply(await DL35.closeCurtain(state.revision));status('Closing ceremony cue published')}
 catch(e){status(e.message);try{apply(await DL35.read())}catch{}}
 finally{busy=false;controlState35()}
}
$('closeCurtain388').onclick=closeFinale388;
async function change(patch){if(!authorized||!online||!DL35.authActive()||busy||!state)return;busy=true;$('controls').disabled=true;try{const next=await DL35.patch(state.revision,patch);clearSaved35(patch);apply(next);status('Published · revision '+state.revision)}catch(e){status(e.message);try{apply(await DL35.read())}catch{}}finally{busy=false;controlState35()}}
$('stage').replaceChildren(...DL35.stages.map((t,i)=>new Option(t,i)));
let restoring403=false,sessionEpoch403=0;
async function activateAdmin403(){const epoch=sessionEpoch403;authorized=true;syncRole405();$('login').hidden=true;$('logout').hidden=false;try{const s=await DL35.read();if(epoch!==sessionEpoch403||!authorized)return;online=true;paintAdminConnection384(true);dirty35.clear();apply(s);status('Connected · ready');loadPrep408()}catch{if(epoch===sessionEpoch403&&authorized){online=false;paintAdminConnection384(false);status('Signed in · waiting for connection')}}finally{controlState35()}}
async function keepAdmin403(restore=false){if(restoring403||busy)return;restoring403=true;const epoch=sessionEpoch403;try{const ok=restore?await DL35.restoreSession():await DL35.ensureSession();if(epoch!==sessionEpoch403)return;if(ok&&!authorized)await activateAdmin403();else if(!ok&&authorized){authorized=false;$('login').hidden=false;$('logout').hidden=true;status('Admin session expired. Sign in again.')}}catch(e){if(epoch!==sessionEpoch403)return;if(!DL35.hasSession()){authorized=false;$('login').hidden=false;$('logout').hidden=true;status('Admin session expired. Sign in again.')}else status('Saved admin session · reconnecting')}finally{restoring403=false;syncRole405();controlState35()}}
$('login').onsubmit=async e=>{e.preventDefault();if(restoring403)return;const pw=$('password').value;$('password').value='';restoring403=true;const epoch=++sessionEpoch403;try{if(await DL35.login($('email').value,pw)&&epoch===sessionEpoch403)await activateAdmin403()}catch(e){if(epoch===sessionEpoch403){authorized=false;status(e.message)}}finally{restoring403=false;controlState35()}};

$('logout').onclick=()=>{sessionEpoch403++;$('evalResults35').textContent='Sign in and refresh to view.';$('inviteResult').textContent='';$('hostInviteResult406').textContent='';$('invitationCode406').value='';$('draft408').value='';$('notice').textContent='';prep408=null;prepDirty408=false;DL35.logout();authorized=false;syncRole405();$('login').hidden=false;$('logout').hidden=true;$('controls').disabled=true;status('Signed out')};
function move(i,source='jump'){if(!authorized||!online||busy||!DL35.authActive()||!state||!Number.isInteger(i)||i<0||i>24||i===state.stage)return;if(rotationOwnsNavigation403(state)||state.rotation_status==='armed'&&i>=9){status('Pause automatic rotation before manually changing station cues.');return}if(!(source==='next'&&i===state.stage+1)&&!confirm('Transition to '+DL35.stages[i]+'? This updates the participant programme and Big Screen.'))return;change({stage:i,released_through:Math.max(state.released_through,i-1),survey_open:state.survey_open||i===24,display_mode:'auto',spotlight:'all',timer_end:null,timer_left:state.timer_duration})}
$('prev').onclick=()=>{if(state?.stage===0&&Number.isInteger(state.arrival_page)&&state.arrival_page>0)change({arrival_page:state.arrival_page-1});else if(state)move(Math.max(0,state.stage-1))};$('next').onclick=()=>{if(!state)return;if(state.stage===0&&Number.isInteger(state.arrival_page)&&state.arrival_page<2)change({arrival_page:state.arrival_page+1});else move(Math.min(24,state.stage+1),'next')};$('jump').onclick=()=>move(+$('stage').value);$('release').onclick=()=>change({released_through:Math.max(state.released_through,state.stage)});$('open').onclick=()=>Object.hasOwn(state||{},'opening_recovery_at')?recoverOpening400():openingControl('finish');$('survey').onclick=()=>change({survey_open:true});$('setGroups').onclick=()=>{if(DL35.staffRole()==='super')change({group_count:+$('groups').value})};for(const m of ['auto','map','blank'])$(m).onclick=()=>change({display_mode:m});$('displaySettings').onclick=()=>change({display_lang:0,spotlight:$('spot').value});function duration(){return Math.max(60,Math.min(7200,Math.round(Number($('minutes').value||10)*60)))}
$('timerStart').onclick=()=>{if(rotationOwnsTimer403(state))return;const d=duration(),l=state.timer_duration===d&&!state.timer_end&&state.timer_left>0?state.timer_left:d;change({timer_duration:d,timer_left:l,timer_end:new Date(Date.now()+l*1000).toISOString()})};
$('timerPause').onclick=()=>{if(rotationOwnsTimer403(state))return;if(state.timer_end)change({timer_left:Math.max(0,Math.min(state.timer_duration,Math.ceil((Date.parse(state.timer_end)-Date.now())/1000))),timer_end:null})};$('timerClear').onclick=()=>{if(rotationOwnsTimer403(state))return;const d=duration();change({timer_duration:d,timer_left:d,timer_end:null})};function announcementModel399(s,draft){const message=String(s?.announcement||'').trim(),text=String(draft||'').trim();return {message,active:!!message,blackout:s?.display_mode==='blank',canPublish:!!text&&text!==message&&Array.from(text).length<=240}}
function paintAnnouncement399(s=state){
 const m=announcementModel399(s,prep408?.announcement_draft),badge=$('announcementBadge399');
 badge.textContent=m.active?(m.blackout?'Published · hidden by Blackout':'Published'):'None';badge.dataset.active=String(m.active);
 $('announcementState399').textContent=m.active?(m.blackout?'Published · Big Screen is blacked out\n':'Published on shared programme\n')+m.message:'No active announcement.';
 $('announce').disabled=!m.canPublish;$('removeAnnouncement399').disabled=!m.active;
 $('remoteAnnouncement399').hidden=!m.active;$('remoteAnnouncementState399').textContent=m.blackout?'Published · screen blank':'Published · remove when ready';
 const proxy=document.querySelector('#remote384 [data-proxy384="removeAnnouncement399"]');if(proxy)proxy.disabled=!m.active;
}
$('announce').onclick=()=>{const draft=prep408?.announcement_draft||'',m=announcementModel399(state,draft);if(m.canPublish)change({announcement:draft})};
$('removeAnnouncement399').onclick=()=>{if(announcementModel399(state,'').active)change({announcement:''})};
DL35.watch(s=>{if(busy)return false;if(!state||s.revision>=state.revision)apply(s);return true},ok=>{online=ok;paintAdminConnection384(ok);if((authorized||DL35.hasSession())&&!DL35.authActive()){if(ok)keepAdmin403()}else if(!ok)status('Connection unavailable.');controlState35()});

function invitationCode406(value){return String(value??'').trim().replace(/[\s-]+/g,'').toUpperCase()}
function validInvitation406(value){const code=invitationCode406(value);return /^[A-Z0-9]{8,32}$/.test(code)&&/[A-Z]/.test(code)&&/[0-9]/.test(code)}
async function sessionAction406(action){
 if(!authorized||!online||!DL35.authActive()||busy||!state)return;
 if(typeof state.session_generation!=='number'){status('Session migration required.');return}
 if(action!=='close'&&!prep408?.invitation_ready){status('Ask Admin to prepare an invitation code first.');return}
 let confirmation=null;
 if(action==='new'){
  confirmation=prompt('Start an entirely new A1 session? This permanently clears the previous cohort, identities, reflections, ratings, connections and shared progress. Group count and FastPass configuration remain. Type START NEW SESSION to confirm.');
  if(confirmation!=='START NEW SESSION')return;
 }else if(action==='open'&&state.registration_open&&!confirm('Activate the prepared invitation code? Already registered visitors can continue.'))return;
 busy=true;controlState35();
 try{
  const r=await DL35.sessionControl(action,state.revision,null,confirmation);
  dirty35.clear();apply(r.state);
  $('hostInviteResult406').textContent=r.open?'Prepared invitation active · QR ready on Create your identity.':'Registration closed.';
  if(action==='new'){$('evalResults35').textContent='New cohort · no results yet.';sectionClock387=null;observeConfirmed387(r.state.stage)}
  status(action==='new'?'New session started · registration open':r.open?'Registration opened · share code privately':'Registration closed');
 }catch(e){status(e.message);try{apply(await DL35.read())}catch{}}
 finally{busy=false;controlState35()}
}
$('openRegistration').onclick=()=>sessionAction406('open');$('closeRegistration').onclick=()=>sessionAction406('close');$('newSession406').onclick=()=>sessionAction406('new');


function updateOpeningAdmin(s){$('openingSummary').textContent='Round '+(s.opening_round||0)+' · '+(s.opening_total||0)+' / '+(s.opening_goal||100)+' · '+(s.opening_contributors||0)+' contributors · '+(s.opened?'Revealed':s.opening_active?'Running':'Paused / waiting');$('openingStart').disabled=s.stage!==1;$('openingPause').disabled=s.stage!==1||!s.opening_active;$('openingResume').disabled=s.stage!==1||s.opening_active||s.opened||!s.opening_round;$('openingFinish').disabled=s.stage!==1||s.opened;$('open').disabled=s.stage!==1||(Object.hasOwn(s,'opening_recovery_at')?(!!s.opening_recovery_at||s.display_mode!=='auto'):s.opened);$('openingRecover400').disabled=s.stage!==1||!Object.hasOwn(s,'opening_recovery_at')||!!s.opening_recovery_at||s.display_mode!=='auto'}
async function openingControl(action){if(!authorized||!online||!DL35.authActive()||busy||!state)return;busy=true;$('controls').disabled=true;try{apply(await DL35.openingAdmin(action,state.opening_round||0));status('Opening · '+action+' published')}catch(e){status(e.message);try{apply(await DL35.read())}catch{}}finally{busy=false;controlState35()}}
$('openingStart').onclick=()=>{if(!state.opening_round||confirm('Start a fresh opening round? This clears only the current curtain progress.'))openingControl('start')};$('openingPause').onclick=()=>openingControl('pause');$('openingResume').onclick=()=>openingControl('resume');$('openingFinish').onclick=()=>openingControl('finish');
async function recoverOpening400(){if(!authorized||!online||busy||!DL35.authActive()||state?.stage!==1||state.display_mode!=='auto'||state.opening_recovery_at)return;busy=true;controlState35();try{apply(await DL35.recoverOpening(state.opening_round||0));status('Emergency opening cue published')}catch(e){status(e.message);try{apply(await DL35.read())}catch{}}finally{busy=false;controlState35()}}
$('openingRecover400').onclick=recoverOpening400;

let rushAdminState=null,rushAdminOnline=false,rushAdminBusy=false;
function showRushAdmin(){if(!rushAdminState)return;const v=rushAdminState;let total=Object.values(v.discoveries||{}).reduce((a,b)=>a+b,0);$('rushSummary').textContent=(rushAdminOnline?(v.enabled?'Active':'Paused'):'Offline · last known')+' · '+total+' shared discoveries across '+Object.keys(v.discoveries||{}).length+' chapters';$('rushToggle').textContent=v.enabled?'Pause contributions':'Resume contributions';$('rushToggle').disabled=!authorized||!DL35.authActive()||!rushAdminOnline||rushAdminBusy||(!v.enabled&&!prep408?.rush_available);$('rushLiveText408').textContent=$('rushSummary').textContent;const proxy=document.querySelector('#remote384 [data-proxy384="rushToggle"]');if(proxy){proxy.textContent=$('rushToggle').textContent;proxy.disabled=$('rushToggle').disabled}}
DL35.rushWatch(w=>{if(rushAdminBusy)return false;if(!rushAdminState||w.revision>=rushAdminState.revision)rushAdminState=w;showRushAdmin();return true},ok=>{rushAdminOnline=ok;showRushAdmin()});
$('rushToggle').onclick=async()=>{if(!authorized||!rushAdminState||rushAdminBusy||!rushAdminOnline)return;rushAdminBusy=true;showRushAdmin();try{rushAdminState=await DL35.rushEnable(!rushAdminState.enabled,rushAdminState.revision);status('D-Rush updated')}catch(e){status(e.message)}finally{rushAdminBusy=false;showRushAdmin()}};

const evalNames35={street:'Deloitte Main Street',evp:'EVP Treasure Land',future:'Future Fantasy',forest:'Ethics Forest',piece:'Piece by Piece',tree:'Ethical Tree',signal:'D.Signal',knowledge:'Knowledge Clash',eq:'EQ Matrix',ai:'The AI Era',sunrise:'Project Sunrise',overall:'Overall experience',belonging:'Sense of belonging',readiness:'Readiness'};
$('evalRefresh35').onclick=async()=>{if(DL35.staffRole()!=='super'||!authorized)return;const button=$('evalRefresh35');button.disabled=true;try{const r=await DL35.evaluationAdmin();if(!authorized)return;const root=$('evalResults35');root.replaceChildren();for(const [heading,items,keys] of [['Activity feedback',r.activities||{},Object.keys(evalNames35).slice(0,11)],['Final evaluation',r.final||{},['overall','belonging','readiness']]]){let h=document.createElement('h3');h.textContent=heading;root.append(h);for(const id of keys){const v=items[id];let row=document.createElement('p');row.textContent=evalNames35[id]+' · '+(v?.count!=null?v.mean+' / 5 ('+v.count+' responses)':'Not enough responses');root.append(row)}}}catch(e){$('evalResults35').textContent='Unable to retrieve aggregate ratings.'}finally{button.disabled=false}};

// V3.8.2 — local workspace switching: never writes shared programme state.
function roleWorkspaces405(role){return role==='super'?['setup','insights','live']:role==='host'?['live']:[]}
function initWorkspaceTabs382(doc){
 const tabs=Array.from(doc.querySelectorAll('.admin-tabs382 [role="tab"]'));
 const key=tab=>tab.id.replace('tab-','').replace('382','');
 let available=[],selected=null;
 function activate(name,focus=false){
  if(!available.includes(name))return;
  selected=name;
  tabs.forEach(tab=>{const active=key(tab)===name;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;doc.getElementById(tab.getAttribute('aria-controls')).hidden=!active});
  if(focus)tabs.find(tab=>key(tab)===name)?.focus();
 }
 tabs.forEach(tab=>{
  tab.addEventListener('click',()=>activate(key(tab)));
  tab.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)||!available.length)return;e.preventDefault();const i=available.indexOf(key(tab)),n=available.length;activate(available[e.key==='Home'?0:e.key==='End'?n-1:e.key==='ArrowLeft'?(i+n-1)%n:(i+1)%n],true)});
 });
 return function(role){
  available=roleWorkspaces405(role);
  for(const tab of tabs){tab.hidden=!available.includes(key(tab));if(!available.includes(key(tab))){tab.setAttribute('aria-selected','false');tab.tabIndex=-1;doc.getElementById(tab.getAttribute('aria-controls')).hidden=true}}
  doc.querySelector('.admin-tabs382').hidden=!available.length;
  if(!available.length){selected=null;return}
  const requested=new URLSearchParams(location.search).get('role')==='host'?'live':'setup';
  if(!available.includes(selected))activate(available.includes(requested)?requested:available[0]);
 };
}
// Restrict this local navigation to the setup workspace; it never changes event state.
const setupNavigation=document.querySelector('.setup-sections');
function selectSetupSection(id){
 for(const button of setupNavigation.querySelectorAll('[data-setup-section]')){
  const selected=button.dataset.setupSection===id;
  const section=$(button.dataset.setupSection);
  button.setAttribute('aria-pressed',String(selected));
  section.hidden=!selected;
  if(selected && section.tagName==='DETAILS')section.open=true;
 }
}
setupNavigation.addEventListener('click',event=>{
 const button=event.target.closest('[data-setup-section]');
 if(button)selectSetupSection(button.dataset.setupSection);
});
selectSetupSection('preparation408');
const syncWorkspace405=initWorkspaceTabs382(document);
syncWorkspace405(null);
function syncRole405(){const role=authorized?DL35.staffRole():null;syncWorkspace405(role);$('staffRole405').textContent=role==='super'?'Admin · Host access':role==='host'||new URLSearchParams(location.search).get('role')==='host'?'Host sign-in':'Admin sign-in';document.title='DeloitteLand V1.3.0 · '+(role==='host'||new URLSearchParams(location.search).get('role')==='host'?'Host':'Admin');}
// V3.8.4: shared cues, mobile remote mirrors the same privileged actions.
function musicName384(s){return s.stage===0&&s.arrival_page===2?'Meet & Move':({2:'Meet & Move',4:'Bright Steps',8:'Sunny Terrace',20:'Golden Hour'}[s.stage]||null)}
// Remote state is confirmed by the server. No new write path.
function remoteTimer396(s,now=Date.now()){
 const running=!!s.timer_end&&Date.parse(s.timer_end)>now;
 const left=s.timer_end?Math.max(0,Math.ceil((Date.parse(s.timer_end)-now)/1000)):s.timer_left;
 const duration=s.timer_duration||600;
 return {running,left,duration,label:running?'Running':s.timer_end&&left===0?'Finished':left!==duration?'Paused':'Ready'};
}
function remoteModel396(s){
 const supported=typeof s.ambient_playing==='boolean',name=musicName384(s),ready=supported&&!!name&&s.display_mode==='auto';
 const learning=[3,5,6,7,9,11,13,15,17,19,23].includes(s.stage);
 let action='release',actionLabel='Release learning',actionHidden=!learning||s.released_through>=s.stage||rotationOwnsTimer403(s);
 if(s.stage===1){actionHidden=!!s.opened;action=s.opening_active?'openingPause':s.opening_round&&s.opening_total>0?'openingResume':'openingStart';actionLabel=s.opening_active?'Pause opening':action==='openingResume'?'Resume opening':'Start collective opening'}
 if(s.stage===24){actionHidden=!!s.finale_started_at;action='closeCurtain388';actionLabel='Close curtain'}
 return {supported,name,ready,musicVisible:!!name,mode:({auto:'Programme',map:'Shared map',blank:'Blackout'}[s.display_mode]||'Unknown'),action,actionLabel,actionHidden,actionDone:false};
}
function paintRemoteTimer396(s,now=Date.now()){
 if(!s)return;const t=remoteTimer396(s,now),fmt=v=>String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');
 $('remoteTimerValue396').textContent=rotationOwnsTimer403(s)?fmt(t.left)+' · Automatic':t.label==='Ready'?'Not started':fmt(t.left)+' · '+t.label;
 $('timerStart').disabled=rotationOwnsTimer403(s)||t.running;$('timerPause').disabled=rotationOwnsTimer403(s)||!t.running;
}
let breakKey414=null,breakEdited414=false;
function paintBreak414(s,now=Date.now()){
 if(!s)return;const clock=DLBreakClock414,visible=clock.isBreak(s.stage),z=clock.zone(s.rotation_zone),auto=s.stage===8&&s.rotation_status==='armed',at=clock.returnAt(s);
 $('breakReturn414').hidden=!visible;if(!visible){breakKey414=null;breakEdited414=false;return}
 const key=[s.session_generation,s.stage,z,auto].join('/');
 if(key!==breakKey414){breakKey414=key;breakEdited414=false}
 $('breakNow414').textContent=clock.clock(now,z);$('breakZone414').textContent=z+(s.rotation_zone?' · venue time':' · this device time zone');
 $('breakStatus414').textContent=at===null?(auto?'Waiting for the armed timetable':'Return time not set'):(auto?'Automatic timetable · ':'')+(at<=now?'Return time reached · ':'Return at · ')+clock.clock(at,z);
 if(!breakEdited414||auto)$('breakTime414').value=at===null?'':clock.clock(at,z);
 $('breakTime414').disabled=auto;$('breakSet414').disabled=auto;$('breakClear414').disabled=auto||at===null;
}
$('breakTime414').addEventListener('input',()=>{breakEdited414=true});
$('breakSet414').onclick=()=>{if(!state||!DLBreakClock414.isBreak(state.stage)||state.stage===8&&state.rotation_status==='armed')return;const now=Date.now(),at=DLBreakClock414.nextTime($('breakTime414').value,now,DLBreakClock414.zone(state.rotation_zone));if(at===null){status('Choose a return time 1–120 minutes from now.');return}const seconds=Math.ceil((at-now)/1000);breakEdited414=false;change({timer_end:new Date(at).toISOString(),timer_duration:seconds,timer_left:seconds})};
$('breakClear414').onclick=()=>{if(!state||!DLBreakClock414.isBreak(state.stage)||state.stage===8&&state.rotation_status==='armed')return;breakEdited414=false;change({timer_end:null,timer_left:state.timer_duration})};
function paintRemote384(s){
 const m=remoteModel396(s);paintContext408(s);paintBreak414(s);
 const label=!m.supported?'Room music · migration required':m.name?'Room music · '+m.name+' · '+(s.ambient_playing?'Play requested':'Paused'):'Room music · not available in this section';
 $('musicTrack384').textContent=label;
 $('remoteTrack384').textContent=!m.supported?'Migration required':m.name+(s.display_mode!=='auto'?' · Programme mode required':s.ambient_playing?' · Play requested':' · Paused');
 $('musicPlay384').disabled=!m.ready||s.ambient_playing;$('musicPause384').disabled=!m.ready||!s.ambient_playing;
 $('remoteMusic396').hidden=!m.musicVisible;
 const music=$('remoteMusicToggle396');music.dataset.proxy384=s.ambient_playing?'musicPause384':'musicPlay384';music.textContent=s.ambient_playing?'Ⅱ Pause':'▶ Play';
 $('remoteTitle384').textContent=$('stageTitle').textContent;$('remoteNext384').textContent=$('nextStage38').textContent;$('remoteMode396').textContent=m.mode;
 for(const mode of ['auto','map','blank'])document.querySelector('#remote384 [data-proxy384="'+mode+'"]').setAttribute('aria-pressed',String(s.display_mode===mode));
 const action=$('remoteAction384');action.dataset.proxy384=m.action;action.textContent=m.actionLabel;action.hidden=m.actionHidden||m.action==='release';$('release').disabled=s.released_through>=s.stage||rotationOwnsTimer403(s);$('release').textContent=s.released_through>=s.stage?'Learning released':'Release current learning';$('survey').disabled=!!s.survey_open;
 for(const button of document.querySelectorAll('#remote384 [data-proxy384]'))button.disabled=!!$(button.dataset.proxy384)?.disabled;
 action.disabled=action.disabled||m.actionDone;
 paintRemoteTimer396(s);
}
$('musicPlay384').onclick=()=>change({ambient_playing:true});$('musicPause384').onclick=()=>change({ambient_playing:false});
for(const button of document.querySelectorAll('#remote384 [data-proxy384]'))button.onclick=()=>$(button.dataset.proxy384)?.click();
// Native disclosure sections remain open on desktop; on mobile each can be expanded independently.
const mobileRemote396=window.matchMedia('(max-width:650px)');
function adaptRemote396(){/* Same compact remote on phone and desktop. */}
adaptRemote396();mobileRemote396.addEventListener?.('change',adaptRemote396);
function tickRemote396(){$('remoteLocal384').textContent=$('localClock387').textContent;$('remoteElapsed384').textContent=$('sectionElapsed387').textContent;paintRemoteTimer396(state);paintBreak414(state)}
setInterval(tickRemote396,1000);tickRemote396();

// Confirmed shared state only; the Admin phone never advances the station timetable.
function rotationOwnsNavigation403(s){return s?.rotation_status==='armed'&&s.stage>=8&&s.stage<=19}
function rotationOwnsTimer403(s){return s?.rotation_status==='armed'&&s.stage>=9&&s.stage<=19}
let previewSlots403=[];
const zone403=$('rotationZone403'),date403=$('rotationDate403');
try{zone403.value=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}
let rotationEdited403=false;for(const el of [zone403,date403])el.addEventListener('input',()=>{rotationEdited403=true});
function paintRotation403(s){
 const supported=typeof s?.rotation_status==='string',armed=s?.rotation_status==='armed',owns=rotationOwnsNavigation403(s),timer=rotationOwnsTimer403(s);
 const label=!supported?'Migration required':armed?(owns?'Automatic · following timetable':'Armed · waiting for Lunch and scheduled time'):s.rotation_status==='complete'?'Six stations complete · host continues to Dinner':s.rotation_status==='paused'?'Paused · manual control available':'Not armed';
 $('rotationState403').textContent=label;$('remoteRotationState403').textContent=label;
 $('remoteRotation403').hidden=!(s?.stage>=8&&s.stage<=19);$('hostCue110').textContent=owns?'Timetable controls this block automatically.':s.stage===19&&s.rotation_status==='complete'?'Stations complete · continue when ready.':'';$('remote384').querySelector('[data-proxy384="rotationPause403"]').hidden=!armed;
 const slots=s?.rotation_slots?.length===6?s.rotation_slots:previewSlots403;
 $('rotationSlots403').textContent=slots.length===6?slots.map((v,i)=>'R'+(i+1)+' '+v.start+'–'+v.end).join(' · '):'Configured timetable unavailable';
 if(!rotationEdited403&&s?.rotation_date){date403.value=s.rotation_date;zone403.value=s.rotation_zone||zone403.value}
 $('rotationArm403').disabled=DL35.staffRole()!=='super'||!supported||armed||s.stage>19||previewSlots403.length!==6||fpDirty110;paintFastPass110(s);
 $('rotationPause403').disabled=!armed;$('hostPause405').disabled=!armed;$('hostRotationState405').textContent=label;$('rotationResume405').hidden=s?.rotation_status!=='paused';$('rotationResume405').disabled=s?.rotation_status!=='paused'||slots.length!==6||s.stage>19;$('hostResume405').disabled=$('rotationResume405').disabled;
 $('prev').disabled=owns||s.stage===0&&!(s.arrival_page>0);$('next').disabled=owns||s.stage===24;$('jump').disabled=owns;$('stage').disabled=owns;
 for(const id of ['timerStart','timerPause','timerClear','minutes'])$(id).disabled=timer;
}
async function controlRotation403(action){
 if(!authorized||!online||busy||!DL35.authActive()||!state)return;
 const date=date403.value,zone=zone403.value.trim();
 if(action==='arm'){
  if(DL35.staffRole()!=='super'||fpDirty110)return;
  if(!date||!zone){status('Confirm the Day 1 date and venue time zone.');return}
  if(!confirm('Arm the FastPass timetable for '+date+' in '+zone+'? The clock uses these absolute venue times.'))return
 }
 busy=true;controlState35();
 try{const s=await DL35.rotationControl(action,state.revision,action==='arm'?date:null,action==='arm'?zone:null);rotationEdited403=false;apply(s);status(action==='pause'?'Automatic rotation paused':'Automatic station rotation armed')}
 catch(e){status(e.message);try{apply(await DL35.read())}catch{}}
 finally{busy=false;controlState35()}
}
$('rotationArm403').onclick=()=>controlRotation403('arm');$('rotationPause403').onclick=()=>controlRotation403('pause');$('rotationResume405').onclick=()=>controlRotation403('resume');$('hostPause405').onclick=()=>controlRotation403('pause');$('hostResume405').onclick=()=>controlRotation403('resume');
let fpVersion110=null,fpDirty110=false,fpLoaded110=false;
function fpMinutes110(v){if(!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(v||''))return NaN;const [h,m]=v.split(':').map(Number);return h*60+m}
function validateFastPass110(slots,venues){if(slots.length!==6)return 'Six rounds required.';let prior=null;for(const [i,s] of slots.entries()){const a=fpMinutes110(s.start),b=fpMinutes110(s.end),gap=a-prior;if(!Number.isFinite(b-a)||b-a<1||b-a>120||(i>0&&(!Number.isFinite(gap)||gap<1||gap>120)))return 'Round '+(i+1)+': activities and movement must be ordered and each 1–120 minutes.';prior=b;const v=venues[i];if(!v?.en?.trim()||!v?.zh?.trim()||v.en.length>100||v.zh.length>100)return 'Enter both venue labels for every station.'}return ''}
function readFastPassForm110(){return {slots:Array.from({length:6},(_,i)=>({start:$('fpStart110'+i).value,end:$('fpEnd110'+i).value})),venues:Object.fromEntries(Array.from({length:6},(_,i)=>[i,{en:$('fpEn110'+i).value.trim(),zh:$('fpZh110'+i).value.trim()}]))}}
function paintGaps110(){const {slots}=readFastPassForm110();slots.forEach((s,i)=>{const gap=i===5?null:fpMinutes110(slots[i+1].start)-fpMinutes110(s.end);$('fpGap110'+i).textContent=i===5?'Stations finish here':Number.isFinite(gap)&&gap>0?'Movement · '+gap+' min':'Check movement interval'})}
function paintFastPass110(s){const blocked=['armed','paused'].includes(s?.rotation_status);$('fpSave110').disabled=DL35.staffRole()!=='super'||!fpLoaded110||!fpDirty110||blocked;$('fpReload110').disabled=DL35.staffRole()!=='super';if(blocked)$('fpStatus110').textContent='Timetable frozen for current rotation. Edit before arming a new session.'}
async function loadFastPass110(force=false){if(fpDirty110&&!force)return;try{const v=await DL35.fastPassConfig110();previewSlots403=v.time_slots||[];fpVersion110=v.updated_at;fpLoaded110=true;for(let i=0;i<6;i++){const s=previewSlots403[i]||{},venue=v.venues?.[i]||{};$('fpStart110'+i).value=s.start||'';$('fpEnd110'+i).value=s.end||'';$('fpEn110'+i).value=venue.en||'';$('fpZh110'+i).value=venue.zh||''}fpDirty110=false;$('fpStatus110').textContent='Saved FastPass configuration';paintGaps110();if(state){paintRotation403(state);paintRemote384(state)}}catch{$('fpStatus110').textContent='Unable to load FastPass configuration.'}}
for(let i=0;i<6;i++)for(const prefix of ['fpStart110','fpEnd110','fpEn110','fpZh110'])$(prefix+i).addEventListener('input',()=>{fpDirty110=true;paintGaps110();$('fpStatus110').textContent='Unsaved changes';if(state)paintRotation403(state)});
$('fpReload110').onclick=()=>{if(!fpDirty110||confirm('Discard unsaved timetable changes?'))loadFastPass110(true)};
$('fpSave110').onclick=async()=>{if(DL35.staffRole()!=='super'||busy||!online||!fpLoaded110||!fpDirty110||['armed','paused'].includes(state?.rotation_status))return;const {slots,venues}=readFastPassForm110(),error=validateFastPass110(slots,venues);if(error){$('fpStatus110').textContent=error;return}busy=true;controlState35();try{await DL35.saveFastPass110(slots,venues,fpVersion110);fpDirty110=false;await loadFastPass110(true);status('FastPass settings saved')}catch(e){$('fpStatus110').textContent=e.message}finally{busy=false;controlState35()}};
loadFastPass110();
// Session-scoped credentials: restore on reload, renew ahead of access expiry.
keepAdmin403(true);setInterval(()=>{if(DL35.hasSession()&&online)keepAdmin403()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&DL35.hasSession())keepAdmin403()});

function hostContext408(s,prep){return {opening:s.stage===1,rotation:s.stage>=8&&s.stage<=19,rush:!!prep?.rush_available&&[4,8,20].includes(s.stage)}}
function paintContext408(s){
 const model=hostContext408(s,prep408);$('openingLive408').hidden=!model.opening;$('rushLive408').hidden=!model.rush;
 const goal=s.opening_goal;
 $('openingProgress408').max=Math.max(1,goal||100);$('openingProgress408').value=Math.max(0,s.opening_total||0);
 $('openingLiveText408').textContent=(s.opening_total||0)+' / '+(goal||100)+' · '+(s.opened?'Revealed':s.opening_active?'Running':'Ready / paused')+(Number.isInteger(s.opening_online_count)?' · '+s.opening_online_count+' online at start':'');
 const registration=$('arrivalRegistration');
 registration.hidden=s.stage!==0;
 registration.textContent=s.registration_open?'Registration open · Manage':'Registration closed · Manage';
 $('hostPrepInvite408').textContent=prep408?.invitation_ready?'Invitation prepared by Admin.':'Ask Admin to prepare an invitation code.';
 $('newSession406').disabled=!prep408?.invitation_ready;$('openRegistration').disabled=!prep408?.invitation_ready||!!s.registration_open;$('closeRegistration').disabled=!s.registration_open;
}
function toggleQuick408(id,button){const panel=$(id),show=panel.hidden||!panel.open;panel.hidden=!show;panel.open=show;$(button).setAttribute('aria-expanded',String(show));if(show)panel.scrollIntoView?.({block:'nearest'})}
$('quickNotice408').onclick=()=>toggleQuick408('notice37','quickNotice408');
$('quickSession408').onclick=()=>toggleQuick408('session406','quickSession408');
$('quickRecovery408').onclick=()=>{const panel=$('hostAdvanced110');panel.open=!panel.open;$('quickRecovery408').setAttribute('aria-expanded',String(panel.open));if(panel.open)panel.scrollIntoView?.({block:'nearest'})};
for(const [panel,button] of [['notice37','quickNotice408'],['session406','quickSession408'],['hostAdvanced110','quickRecovery408']])$(panel).addEventListener('toggle',()=>{$(button).setAttribute('aria-expanded',String($(panel).open));if(panel!=='hostAdvanced110'&&!$(panel).open)$(panel).hidden=true});
function paintPrep408(){if(!prep408)return;$('notice').textContent=prep408.announcement_draft||'No announcement prepared.';$('savePrep408').disabled=DL35.staffRole()!=='super'||!prepDirty408;
 if(!prepDirty408){$('rushAvailable408').checked=prep408.rush_available;$('draft408').value=prep408.announcement_draft||''}
 if(state){updateOpeningAdmin(state);paintAnnouncement399(state);paintRemote384(state)}showRushAdmin()}
async function loadPrep408(force=false){if(!authorized||!DL35.authActive()||prepLoading408||busy||prepDirty408&&!force)return;prepLoading408=true;const epoch=sessionEpoch403,edit=prepEdit408;try{const p=await DL35.staffPreparation408();if(epoch!==sessionEpoch403||!authorized||edit!==prepEdit408||busy)return;prep408=p;prepDirty408=false;$('prepStatus408').textContent='Saved preparation · revision '+p.revision;paintPrep408()}catch(e){if(epoch===sessionEpoch403)$('prepStatus408').textContent='Preparation unavailable · check migration and connection.'}finally{prepLoading408=false}}
for(const id of ['invitationCode406','rushAvailable408','draft408'])$(id).addEventListener('input',()=>{prepEdit408++;prepDirty408=true;$('prepStatus408').textContent='Unsaved preparation';$('savePrep408').disabled=DL35.staffRole()!=='super'||!prep408});
$('reloadPrep408').onclick=()=>{if(!prepDirty408||confirm('Discard unsaved preparation?')){ $('invitationCode406').value='';loadPrep408(true)}};
$('savePrep408').onclick=async()=>{if(prepLoading408||DL35.staffRole()!=='super'||!prep408||busy||!online||!prepDirty408)return;const code=invitationCode406($('invitationCode406').value);if(code&&!validInvitation406(code)){$('prepStatus408').textContent='Check invitation code.';return}busy=true;controlState35();try{prep408=await DL35.savePreparation408(prep408.revision,code||null,$('rushAvailable408').checked,$('draft408').value.trim());prepDirty408=false;$('invitationCode406').value='';$('inviteResult').textContent=code?'Prepared code: '+code+' · share privately.':prep408.invitation_ready?'Existing code retained.':'No invitation prepared.';$('prepStatus408').textContent='Preparation saved';paintPrep408()}catch(e){$('prepStatus408').textContent=e.message}finally{busy=false;controlState35()}};
setInterval(()=>loadPrep408(),5000);
