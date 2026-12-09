/* A1 break clock: use the existing shared absolute timer end, not an independent countdown. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.DLBreakClock414=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 function isBreak(stage){return [4,8,20].includes(stage)}
 function zone(configured){try{const z=configured||Intl.DateTimeFormat().resolvedOptions().timeZone;new Intl.DateTimeFormat('en-GB',{timeZone:z}).format(0);return z}catch{return Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}}
 function clock(at,z){return new Intl.DateTimeFormat('en-GB',{timeZone:zone(z),hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(at)}
 function nextTime(value,now,z){if(!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(value||''))return null;const first=Math.ceil((now+60000)/60000)*60000;for(let t=first;t<=now+7200000;t+=60000)if(clock(t,z)===value)return t;return null}
 function scheduled(state){if(state?.stage!==8||state.rotation_status!=='armed')return null;const t=Date.parse(state.rotation_slots?.[0]?.start_at);return Number.isFinite(t)?t:null}
 function returnAt(state){const automatic=scheduled(state);if(automatic!==null)return automatic;const t=Date.parse(state?.timer_end);return Number.isFinite(t)?t:null}
 return {isBreak,zone,clock,nextTime,scheduled,returnAt};
});
