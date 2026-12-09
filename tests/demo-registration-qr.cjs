'use strict';const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');const d=read('demo/display/index.html'),p=read('demo/participant/index.html'),sql=read('db/demo-v50-registration-qr.sql');const encode=require('../demo/shared/join-qr.js');const token='12345678-1234-4123-8123-123456789abc';const helpers=d.slice(d.indexOf('function joinCue412('),d.indexOf('let qrEpoch412='));const h=new Function('URL',helpers+';return {cue:joinCue412,url:participantJoinURL412}')(URL);assert(h.cue({index:0,arrivalPage:1,mode:'auto',registrationOpen:true}));for(const s of [{index:1},{arrivalPage:0},{mode:'blank'},{registrationOpen:false}])assert(!h.cue({index:0,arrivalPage:1,mode:'auto',registrationOpen:true,...s}));for(const base of ['https://example.com/demo/display/','https://example.com/demo/display','https://example.com/demo/display/index.html'])assert.equal(h.url(base,token),'https://example.com/demo/participant/#join='+token);const svg=encode(h.url('https://example.com/demo/display/',token));assert(svg.includes('shape-rendering="crispEdges"'));assert(svg.includes('M4 4h1v1h-1z'));assert(svg.includes('fill="#fff"'));assert(sql.includes("p_payload->>'join_token'=i.qr_token::text"));assert(sql.includes('qr_token=gen_random_uuid()'));assert(sql.includes('and s.registration_open and s.stage=0 and s.arrival_page=1'));assert(p.includes('join_token:joinToken412||null'));assert(p.includes('consent:true'));assert(p.includes('manualInvite412'));assert(!sql.includes("'digest',"));console.log('PASS: QR encoding, current participant route, cue gating, token lifecycle and manual fallback contracts');
async function verifyQrPlacement413(){
 const code=d.slice(d.indexOf('function joinCue412('),d.indexOf('let snap=makeSnapshot();'));
 const graphic={innerHTML:'',replaceChildren(){this.innerHTML=''}};
 const popup={hidden:true,parentElement:null};
 const makeSlot=()=>({append(node){node.parentElement=this}});
 let slot=makeSlot();
 const screen={querySelector(){return slot}};
 const current={index:0,arrivalPage:1,mode:'auto',registrationOpen:true,revision:1,sessionGeneration:3};
 const state={current};
 const make=new Function('$','DL35','DLJoinQR','location','URL','state','let projectionConnection391=true;let lastProjection=state.current;\n'+code+'\nreturn {sync:s=>{lastProjection=s;return syncJoinQr412(s)},connection:v=>projectionConnection391=v};');
 const h=make(id=>({joinPopup412:popup,joinQr412:graphic,stageScreen:screen})[id],{joinLink412:async()=>({generation:3,token})},encode,{href:'https://example.com/demo/display/'},URL,state);
 await h.sync(current);assert.equal(popup.hidden,false);assert.equal(popup.parentElement,slot);assert(graphic.innerHTML.includes('<svg'));
 slot=makeSlot();await h.sync(current);assert.equal(popup.parentElement,slot);assert.equal(popup.hidden,false);
 await h.sync({...current,arrivalPage:0});assert.equal(popup.hidden,true);assert.equal(graphic.innerHTML,'');
 await h.sync(current);assert.equal(popup.hidden,false);
 h.connection(false);await h.sync(current);assert.equal(popup.hidden,true);
 const l=read('demo/index.html');assert(l.includes('How the demonstration works &amp; data privacy'));assert(p.includes('data-about-demo aria-haspopup="dialog"'));assert(p.includes('<dialog id="aboutDemo413"'));assert(p.includes('d.showModal()'));assert(!p.includes('<a href="../" target="_blank" rel="noopener">'));for(const lang of ['en','zh-Hans','zh-HK'])assert(p.includes('class="about-body413" lang="'+lang+'"'));
 console.log('PASS: in-slide QR lifecycle and localized participant information contracts');
}
verifyQrPlacement413().catch(e=>{console.error(e);process.exitCode=1});
