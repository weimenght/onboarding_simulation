/* V3.5 phase 1. Browser-safe publishable key only. */
window.DL35=(()=>{
 const base='https://pwnvkrrnxbpxignynvuh.supabase.co',key="sb_publishable_I8EVbtzZXd8Ja4wvHgu3eQ_nV7kyhsH",path='/rest/v1/demo35_state?id=eq.stakeholder';
 let access=null,expires=0,refreshToken=null,authEpoch=0,refreshing=null,verified=false;
 const sessionKey='dl35-admin-session-v1';
 function storeSession(){try{if(refreshToken)window.sessionStorage.setItem(sessionKey,JSON.stringify({access,expires,refreshToken}));else window.sessionStorage.removeItem(sessionKey)}catch{}}
 function clearSession(){authEpoch++;access=null;expires=0;refreshToken=null;verified=false;refreshing=null;storeSession()}
 function acceptToken(t){if(!t?.access_token||!t.refresh_token||!Number.isFinite(Number(t.expires_in)))throw Error('Invalid authentication response');access=t.access_token;refreshToken=t.refresh_token;expires=Date.now()+Math.max(0,Number(t.expires_in)-15)*1000;}
 function hasSession(){return !!refreshToken}
 async function checkRole(){const role=await request('/rest/v1/rpc/dl_my_role',{method:'POST',body:{},auth:true,rawAuth:true});if(role!=='super'){const e=Error('Super-admin authorization required.');e.status=403;throw e}}
 async function ensureSession(force=false){if(verified&&access&&Date.now()<expires-45000&&!force)return true;if(!refreshToken)return false;if(refreshing)return refreshing;const epoch=authEpoch;const work=(async()=>{try{if(!access||Date.now()>=expires-45000){const t=await request('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:refreshToken}});if(epoch!==authEpoch)return false;acceptToken(t);storeSession()}await checkRole();if(epoch!==authEpoch)return false;verified=true;storeSession();return true}catch(e){if(epoch===authEpoch){verified=false;if([400,401,403].includes(e.status))clearSession()}throw e}})();refreshing=work;try{return await work}finally{if(refreshing===work)refreshing=null}}
 async function restoreSession(){if(!refreshToken){try{const s=JSON.parse(window.sessionStorage.getItem(sessionKey)||'null');if(s&&typeof s.refreshToken==='string'&&s.refreshToken){access=typeof s.access==='string'?s.access:null;expires=Number(s.expires)||0;refreshToken=s.refreshToken}}catch{}}return ensureSession(true)}
 async function request(url,{method='GET',body,auth=false,rawAuth=false,headers={}}={}){
  if(auth&&!rawAuth&&!await ensureSession())throw Error('Admin session expired. Sign in again.');
  if(auth&&(!access||Date.now()>=expires))throw Error('Admin session expired. Sign in again.');
  const r=await fetch(base+url,{method,headers:{apikey:key,...(auth?{Authorization:'Bearer '+access}:{}),...(body!==undefined?{'Content-Type':'application/json'}:{}),...headers},body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(10000)});
  if(!r.ok){const e=await r.json().catch(()=>({}));const allowed=['Registration is closed or invitation is invalid','Demo is full','Consent is required','Invalid nickname or avatar','Nickname already taken','Avatar already taken','Registration required','Group introductions have not started','Only the agreed leader can publish the group identity','Leader must be a member of this group','Invalid group name','Group count is locked after registration.','Opening round changed','Select Opening first','Invalid opening target','Start a new opening round','Invalid tap batch','Chapter not released','Collective contributions paused','Invalid answer','Chapter has no quiz','Nothing to save','Invalid rating','Final evaluation not released','Reflection too long','Invalid decoration','Invalid learning answer','Invalid or expired encounter code','Encounters not open yet','Select Conclusion first','Restore Programme display first','Programme state changed','Invalid rotation setup','Six valid FastPass slots required','Rotation timetable has already ended'];const err=Error(allowed.includes(e.message)?e.message:'Request failed ('+r.status+').');err.status=r.status;throw err}
  return await r.json();
 }
 async function read(){const a=await request(path+'&select=*');if(a.length!==1)throw Error('Demo session unavailable.');return a[0]}
 async function login(email,password){clearSession();const epoch=authEpoch;try{const t=await request('/auth/v1/token?grant_type=password',{method:'POST',body:{email,password}});if(epoch!==authEpoch)return false;acceptToken(t);await checkRole();if(epoch!==authEpoch)return false;verified=true;storeSession();return true}catch(e){if(epoch===authEpoch)clearSession();throw e}}
 function logout(){const token=access;clearSession();if(token)fetch(base+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+token},signal:AbortSignal.timeout(10000)}).catch(()=>{})}
 async function patch(revision,body){const a=await request(path+'&revision=eq.'+encodeURIComponent(revision),{method:'PATCH',body,auth:true,headers:{Prefer:'return=representation'}});if(a.length!==1)throw Error('State changed or permission denied. Reload before retrying.');return a[0]}
 function poll(readState,onState,onStatus,interval,background){let rev=-1,failures=0;async function tick(){try{const s=await readState();if(s.revision>rev){const accepted=await onState(s);if(accepted!==false)rev=s.revision}failures=0;onStatus(true)}catch(e){failures=Math.min(4,failures+1);onStatus(false,e.message)}finally{setTimeout(tick,Math.min(60000,(document.hidden?background:interval())*Math.pow(2,failures)))}}tick()}
 function watch(onState,onStatus,interval=()=>3000+Math.random()*2000){return poll(read,onState,onStatus,interval,15000)}
 function authActive(){return verified&&!!access&&Date.now()<expires}
 const stages=['Arrival','Opening','Meet your team','Deloitte Main Street','Break · Game time','EVP Treasure Land','Future Fantasy','Ethics Forest','Lunch','Round 1','Rotation 1','Round 2','Rotation 2','Round 3','Rotation 3','Round 4','Rotation 4','Round 5','Rotation 5','Round 6','Dinner','End of Day 1','Day 2 welcome','Project Sunrise','Conclusion'];
 async function guest(action,token,payload={}){return request('/rest/v1/rpc/demo35_guest',{method:'POST',body:{p_action:action,p_token:token,p_payload:payload}})}
 async function registrationAdmin(open){return request('/rest/v1/rpc/demo35_registration_admin',{method:'POST',body:{p_open:open},auth:true})}
 async function openingAdmin(action,round,goal){return request('/rest/v1/rpc/demo35_opening_admin',{method:'POST',body:{p_action:action,p_round:round,p_goal:goal},auth:true})}
 async function openingTap(token,round,seq,count){return request('/rest/v1/rpc/demo35_opening_tap',{method:'POST',body:{p_token:token,p_round:round,p_seq:seq,p_count:count}})}
 const rushPath='/rest/v1/demo35_rush_world?id=eq.stakeholder';
 async function rushRead(){const a=await request(rushPath+'&select=*');if(a.length!==1)throw Error('Shared world unavailable');return a[0]}
 async function rush(token,chapter,action,answer=null){return request('/rest/v1/rpc/demo35_rush',{method:'POST',body:{p_token:token,p_chapter:chapter,p_action:action,p_answer:answer}})}
 async function rushEnable(enabled,revision){const a=await request(rushPath+'&revision=eq.'+encodeURIComponent(revision),{method:'PATCH',body:{enabled},auth:true,headers:{Prefer:'return=representation'}});if(a.length!==1)throw Error('Shared world changed. Try again.');return a[0]}
 function rushWatch(onState,onStatus=()=>{},interval=()=>5000+Math.random()*1500){return poll(rushRead,onState,onStatus,interval,20000)}
 async function personal(token,action,chapter=null,payload={}){return request('/rest/v1/rpc/demo35_personal',{method:'POST',body:{p_token:token,p_action:action,p_chapter:chapter,p_payload:payload}})}
 async function evaluationAdmin(){return request('/rest/v1/rpc/demo35_evaluation_admin',{method:'POST',body:{},auth:true})}
 async function encounter(token,action,value=null){return request('/rest/v1/rpc/demo37_encounter',{method:'POST',body:{p_token:token,p_action:action,p_value:value}})}
 async function closeCurtain(revision){return request('/rest/v1/rpc/demo38_close_curtain',{method:'POST',body:{p_revision:revision},auth:true})}
 async function recoverOpening(round){return request('/rest/v1/rpc/demo40_recover_opening',{method:'POST',body:{p_round:round},auth:true})}
 async function rotationTimetable(){const a=await request('/rest/v1/fastpass_config?id=eq.1&select=time_slots');return Array.isArray(a[0]?.time_slots)?a[0].time_slots:[]}
 async function rotationControl(action,revision,date=null,zone=null){return request('/rest/v1/rpc/demo43_rotation_control',{method:'POST',body:{p_action:action,p_revision:revision,p_date:date,p_zone:zone},auth:true})}
 return {rotationTimetable,rotationControl,restoreSession,ensureSession,hasSession,recoverOpening,closeCurtain,read,login,logout,authActive,patch,watch,stages,guest,registrationAdmin,openingAdmin,openingTap,rush,rushRead,rushEnable,rushWatch,personal,evaluationAdmin,encounter};
})();
