'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'..','demo/shared/connection.js'),'utf8');
(async()=>{
 const storage=new Map();let role='super',refreshes=0,loginCalls=0;
 const make=()=>{const w={sessionStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}};
 const fetch=async(url,opt)=>{let data;const body=JSON.parse(opt.body||'{}');if(url.includes('grant_type=password')){loginCalls++;data={access_token:'access-1',refresh_token:'refresh-1',expires_in:3600}}else if(url.includes('grant_type=refresh_token')){refreshes++;assert.equal(body.refresh_token,'refresh-1');data={access_token:'access-2',refresh_token:'refresh-2',expires_in:3600}}else if(url.includes('dl_my_role'))data=role;else data={};return {ok:true,json:async()=>data}};
 new Function('window','fetch','AbortSignal',src)(w,fetch,{timeout:()=>null});return w.DL35};
 let a=make();assert(await a.login('host','not-saved'));assert(a.authActive());assert(!JSON.stringify([...storage]).includes('not-saved'));
 let b=make();assert(!b.authActive());assert(await b.restoreSession());assert.equal(loginCalls,1);
 let saved=JSON.parse(storage.get('dl35-admin-session-v1'));saved.expires=0;storage.set('dl35-admin-session-v1',JSON.stringify(saved));
 let c=make();assert(await c.restoreSession());assert.equal(refreshes,1);assert(c.authActive());role='host';let host=make();assert(await host.restoreSession());assert.equal(host.staffRole(),'host');role='participant';let d=make();await assert.rejects(()=>d.restoreSession());assert(!d.authActive());assert.equal(storage.size,0);
 role='super';await d.login('host','not-saved');d.logout();assert.equal(storage.size,0);assert(!d.authActive());assert.equal(await make().restoreSession(),false);
 console.log('PASS: tab session restoration, refresh, role rejection, logout and no password storage');
})().catch(e=>{console.error(e);process.exitCode=1});
