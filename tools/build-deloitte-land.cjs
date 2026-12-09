/* DeloitteLand V3.8.1 — original architectural atlas.
 * Deterministic vector art; no network, external imagery or fonts.
 * node tools/build-deloitte-land.cjs regenerates both illustrations.
 * Geometry is anchored to the existing runtime map zones.
 */
'use strict';
const P={"time":[48,55,87,90,48,105],"sunrise":[328,60,116,106,325,116],"future":[117,145,72,60,115,174],"evp":[347,190,104,76,339,223],"signal":[48,177,82,98,48,226],"ai":[115,208,70,60,123,249],"knowledge":[73,264,90,65,72,288],"piece":[285,218,72,49,281,263],"eq":[282,295,109,73,291,321],"forest":[48,387,96,108,46,435],"tree":[67,405,78,70,72,458],"street":[308,438,163,87,309,478],"entry":[191,530,284,110,199,581]}, W={"time":"65,91 67,23 77,21 86,0 98,9 102,49 149,59 153,89 112,102","castle":"644,94 646,41 659,23 670,58 682,45 691,60 699,18 709,5 721,45 730,24 743,0 753,29 770,12 787,52 797,48 809,33 818,58 819,96 741,109 687,103","future":"99,171 102,127 120,99 151,85 181,86 207,106 221,145 217,170 200,196 210,221 189,236 111,232 114,211 131,198","future01":"25,183 45,180 51,188 73,188 88,197 80,215 27,217","future02":"31,131 48,97 85,104 90,134 98,149 93,168 31,171","future03":"229,139 231,97 241,82 260,70 282,77 295,99 297,130 279,143","future04":"239,147 280,126 308,128 332,142 333,166 350,168 350,182 245,183","future05":"211,227 252,203 270,193 296,202 331,223 331,251 289,263 213,255","evp":"444,179 470,127 497,83 550,51 578,82 587,64 603,51 622,55 633,69 625,96 613,110 643,145 632,178 589,192 546,170 495,198 451,198","evp01":"699,176 713,150 741,142 770,139 787,145 793,154 816,161 833,177 834,202 803,215 702,203","evp02":"597,207 633,185 665,184 681,194 693,192 728,202 730,231 698,245 599,233","evp03":"594,292 607,260 638,248 662,236 671,244 675,274 685,260 695,287 700,303 687,325 635,318 603,307","evp04":"688,270 714,247 741,221 750,208 762,235 791,246 812,264 821,279 797,289 708,289","forest":"0,218 41,224 77,245 90,274 126,286 134,323 99,341 53,324 11,350 0,346","forest01":"20,350 48,330 72,329 96,347 132,344 154,331 187,341 195,356 175,373 167,387 118,394 56,381 22,369","street":"354,255 376,246 370,239 384,230 362,222 385,213 400,201 412,198 424,207 444,216 426,230 445,239 433,247 453,254 451,281 413,293 364,279","entry":"258,391 292,379 328,374 333,360 346,354 358,374 378,369 383,351 401,341 422,316 436,345 460,354 469,373 487,375 502,355 515,355 528,376 574,378 603,389 601,430 546,444 498,430 455,440 390,432 348,445 269,437"}, K={"entry":"entry","time":"time","street":"street","evp":"evp","future":"future","forest":"forest","piece":"evp01","tree":"forest01","signal":"future03","knowledge":"future04","eq":"evp02","ai":"future05","sunrise":"castle"};
const n=x=>Math.round(x*100)/100;
const el=(tag,attrs,body='')=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+(typeof v==='number'?n(v):v)+'"').join(' ')+(body?'>'+body+'</'+tag+'>':'/>');
const path=(d,fill,extra={})=>el('path',{d,fill,...extra});
const ellipse=(cx,cy,rx,ry,fill,extra={})=>el('ellipse',{cx,cy,rx,ry,fill,...extra});
const rect=(x,y,width,height,fill,extra={})=>el('rect',{x,y,width,height,fill,...extra});
const group=(s,t='',extra={})=>el('g',{...(t?{transform:t}:{}),...extra},s);
const poly=(pts,fill,extra={})=>el('polygon',{points:pts.map(p=>p.map(n).join(',')).join(' '),fill,...extra});
const line=(d,stroke,sw=1,extra={})=>path(d,'none',{stroke,'stroke-width':sw,'stroke-linecap':'round','stroke-linejoin':'round',...extra});
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
const wood='#815d43',sand='#e4d2a9',stone='#e7ddc3',shadow='#203b35',glass='#487c80',roof='#a5b4a3',copper='#ba8059',gold='#f6d38a',dark='#41615b';
const defs='<defs>'+
 '<linearGradient id="land" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#9cae81"/><stop offset=".44" stop-color="#6e946f"/><stop offset="1" stop-color="#355f51"/></linearGradient>'+
 '<linearGradient id="water" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#b6d2c4"/><stop offset=".35" stop-color="#6d9c9d"/><stop offset="1" stop-color="#406e77"/></linearGradient>'+
 '<linearGradient id="roof" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#fff2d8"/><stop offset="1" stop-color="#bdc7b2"/></linearGradient>'+
 '<linearGradient id="pane" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a6c8bf"/><stop offset=".42" stop-color="#608d8a"/><stop offset="1" stop-color="#355d65"/></linearGradient>'+
 '<radialGradient id="glow" cx=".78" cy=".08" r=".9"><stop stop-color="#ffe4a5" stop-opacity=".5"/><stop offset=".55" stop-color="#ffe4a5" stop-opacity=".06"/><stop offset="1" stop-color="#0c3931" stop-opacity=".12"/></radialGradient>'+
 '<radialGradient id="canopy" cx=".32" cy=".27" r=".8"><stop stop-color="#c8d393"/><stop offset=".6" stop-color="#6b925f"/><stop offset="1" stop-color="#355f49"/></radialGradient>'+
 '<radialGradient id="pine" cx=".28" cy=".2" r=".9"><stop stop-color="#a8c28b"/><stop offset="1" stop-color="#3c7055"/></radialGradient>'+
 '<radialGradient id="sun" cx=".32" cy=".25" r=".85"><stop stop-color="#fff4c6"/><stop offset="1" stop-color="#d59c4e"/></radialGradient>'+
 '</defs>';
function tree(x,y,s=1,kind=0){
 const top=kind===1?path('M-7 -4 -1 -24 7 -4 4 -1 8 4 -7 4 -4 -1Z','url(#pine)')+
 line('M-1 -21 -1 1','#d3dcb0',.45,{opacity:'.4'}):
 ellipse(-1,-10,8,9,'url(#canopy)')+ellipse(-5,-13,4.5,5,'#b8c88b',{opacity:'.45'})+ellipse(3,-6,5.3,5.5,'#447153',{opacity:'.55'});
 return group(ellipse(5,5,10,3.7,shadow,{opacity:'.24'})+rect(-1.1,-8,2.2,12,wood)+top,'translate('+n(x)+' '+n(y)+') scale('+n(s)+')');
}
function garden(x,y,w=25,h=12){return group(ellipse(2,3,w/2+2,h/2+1,shadow,{opacity:'.16'})+ellipse(0,0,w/2,h/2,'#e5d8ad')+ellipse(0,0,w/2-2,h/2-2,'#729b67')+Array.from({length:6},(_,i)=>ellipse(-w*.32+i*w*.128,0,1.6,1.3,i%2?'#f0ce87':'#d0a38a')).join(''),'translate('+x+' '+y+')')}
function pool(x,y,rx,ry){return group(ellipse(1,2,rx+2,ry+2,shadow,{opacity:'.17'})+ellipse(0,0,rx+1,ry+1,'#e2d9bd')+ellipse(0,0,rx-1,ry-1,'url(#water)')+line('M'+(-rx*.65)+' 0Q0 '+(-ry*.4)+' '+rx*.65+' 0','#d1e6d9',.7),'translate('+x+' '+y+')')}
function plaza(rx=39,ry=13){return ellipse(4,18,rx+4,ry+1,shadow,{opacity:'.23'})+ellipse(0,15,rx,ry,'#c2ae85')+ellipse(0,12,rx,ry,'#e5d7b8')+ellipse(0,12,rx-4,ry-3,'#d7c7a3',{stroke:'#f3e8cc','stroke-width':'.7'})}
function box(x,y,w,d,h,palette={}){
 const p={front:stone,side:'#8c9d8e',top:'url(#roof)',windows:'url(#pane)',...palette};
 const dx=d*.65,dy=d*.42,a=[x,y],b=[x+w,y],c=[x+w+dx,y-dy],e=[x+dx,y-dy];
 let out=poly([[x+4,y+2],[x+w+dx+10,y-dy+3],[x+w+dx+16,y-dy+9],[x+w+5,y+8]],shadow,{opacity:'.2'});
 out+=poly([b,c,[c[0],c[1]-h],[b[0],b[1]-h]],p.side)+poly([a,b,[b[0],b[1]-h],[a[0],a[1]-h]],p.front)+poly([[a[0],a[1]-h],[b[0],b[1]-h],[c[0],c[1]-h],[e[0],e[1]-h]],p.top,{stroke:'#f6ead2','stroke-width':'.5'});
 let cols=Math.max(1,Math.floor(w/8)),rows=Math.max(1,Math.floor((h-3)/7));
 if(p.windows!==false){
 for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
 const sx=x+2.2+col*(w-4)/cols,sy=y-h+3+row*(h-5)/rows,ww=Math.max(2,(w-4)/cols-1.7),hh=Math.max(2,(h-5)/rows-2);
 out+=rect(sx,sy,ww,hh,(col+row)%7===0?gold:p.windows,{rx:'.35'});
 }
 for(let row=0;row<rows;row++){let yy=y-h+3+row*(h-5)/rows;out+=poly([[x+w+2,yy-1],[x+w+dx-2,yy-dy+1],[x+w+dx-2,yy-dy+4],[x+w+2,yy+2]],'#51716c',{opacity:'.85'})}
 }
 out+=line('M'+x+' '+(y-h)+'H'+(x+w)+'L'+(x+w+dx)+' '+(y-dy-h),'#fff0d2',.65,{opacity:'.85'});
 return out;
}
function pavilion(x,y,rx,ry,h,top='url(#roof)'){
 let out=ellipse(x+4,y+3,rx+4,ry+2,shadow,{opacity:'.22'})+ellipse(x,y,rx,ry,'#a5ad9a')+path('M'+(x-rx)+' '+(y-h)+'V'+y+'A'+rx+' '+ry+' 0 0 0 '+(x+rx)+' '+y+'V'+(y-h)+'Z','url(#pane)');
 for(let i=0;i<=8;i++){let xx=x-rx+2+i*(2*rx-4)/8;out+=line('M'+n(xx)+' '+(y-h)+'V'+n(y+ry*Math.sqrt(Math.max(0,1-((xx-x)/rx)**2))),'#d5ddc8',.85)}
 return out+ellipse(x,y-h,rx,ry,top,{stroke:'#f4e6c6','stroke-width':'.8'});
}
function arch(x,y,s=1){return group(path('M-14 10V-10Q0-31 14-10V10H8V-7Q0-20-8-7V10Z','#d9c7a5',{stroke:'#f4e7cb','stroke-width':'.8'})+poly([[14,10],[20,6],[20,-13],[14,-10]],'#8d927d')+line('M-11 -7Q0-24 11-7','#fff0d1',1),'translate('+x+' '+y+') scale('+s+')')}
function people(x,y){return group(ellipse(1,2,2.5,1,shadow,{opacity:'.25'})+rect(-.7,-4,1.4,5,'#e8c79a',{rx:'.7'})+ellipse(0,-5,1.1,1.1,'#584d3e'),'translate('+x+' '+y+')')}
function landmark(id){
 let o='';
 switch(id){
 case 'entry':
 o=plaza(45,13)+box(-31,5,20,13,10)+box(15,5,20,13,10)+arch(0,6,1.4)+poly([[-22,-13],[0,-37],[22,-13],[20,-10],[0,-31],[-20,-10]],'#435f55',{stroke:'#e0c9a1','stroke-width':'.7'})+poly([[0,-37],[12,-44],[34,-20],[22,-13]],'#759181',{stroke:'#d4c6a5','stroke-width':'.6'})+poly([[-22,-13],[0,-37],[22,-13]],'#8ca18a',{stroke:'#e8dbbd','stroke-width':'.7'})+line('M-22 -13L0 -37L22 -13','#f2e3c5',1.1)+line('M0 -37L12 -44','#d9d2b5',.8)+line('M-13 -23L9 -30M-7 -30L3 -35','#536f60',.55,{opacity:'.65'})+pool(0,20,13,4)+garden(-31,17,20,8)+garden(31,17,20,8)+tree(-39,-2,.67)+tree(39,-2,.67)+people(-13,16)+people(18,17);break;
 case 'time':
 o=plaza(29,12)+box(-12,11,22,18,34,{front:'#e4ccab',side:'#9e9d81',top:'#bd8058'})+poly([[-15,-23],[0,-39],[19,-29],[10,-23]],'#b87d56')+ellipse(-1,-15,6,6,'#f8e8bb',{stroke:'#756b54','stroke-width':'.8'})+line('M-1 -15v-4m0 4 3 2','#72634d',1)+tree(-21,9,.8)+tree(22,11,.8)+garden(-3,19,22,7);break;
 case 'street':
 o=plaza(45,14)+box(-35,9,18,18,24)+box(-13,1,20,20,41,{front:'#c6d0bd',side:'#547875'})+box(12,10,22,17,31,{front:'#d6c6ab',side:'#899a89'})+poly([[-36,-15],[-26,-22],[-16,-15],[-5,-21],[-15,-28],[-25,-22]],'#a87d5f')+poly([[11,-21],[22,-30],[35,-21],[46,-28],[32,-37],[21,-28]],'#7e8972')+line('M-41 21Q0 10 41 17','#f4e2bf',4)+tree(-39,13,.64)+tree(-17,20,.55)+tree(20,21,.58)+tree(39,13,.58)+people(-2,19)+people(10,15);break;
 case 'evp':
 o=plaza(41,14)+box(-26,9,42,19,12,{front:'#e5cc9a',side:'#9f8d6c',windows:false})+path('M-29 -3Q-8 -42 19 -3Z','#cf9f65',{stroke:'#f4e2b7','stroke-width':'.9'})+path('M-29 -3Q-8 -42 19 -3L31 -11Q10 -48 -9 -15Z','#a87b56',{stroke:'#e9d4a7','stroke-width':'.6'})+path('M-29 -3Q-8 -42 19 -3Z','#dfb77c',{stroke:'#f4e2b7','stroke-width':'.9'})+path('M-17 -3Q-7 -25 6 -3Z','url(#pane)',{stroke:'#f4e2b7','stroke-width':'.65'})+rect(-13,-1,11,10,'#887654',{rx:1})+pool(23,14,12,5)+garden(-27,17,18,8)+tree(36,9,.8)+tree(-39,7,.7)+people(12,19);break;
 case 'future':
 o=plaza(40,13)+poly([[-33,9],[-13,9],[5,-35],[-9,-27]],'#a4c9bb',{stroke:'#e4e7cf','stroke-width':'.7'})+poly([[-13,9],[8,13],[27,-27],[5,-35]],'#527d7c',{stroke:'#d4e5d6','stroke-width':'.65'})+poly([[8,13],[29,9],[39,-22],[27,-27]],'#8eb6ae',{stroke:'#d4e5d6','stroke-width':'.65'})+line('M-25 -1L-7 -1 12 -31M-20 -12L-3 -12 17 -32M-15 -22L2 -22M-9 2L15 5M-3 -12L20 -8M3 -23L24 -18M15 3L32 0M22 -10L35 -13','#e4e9d7',.8)+ellipse(9,13,21,5,'#adc9ba',{opacity:'.7'})+pool(-19,18,12,4)+tree(-35,15,.65)+tree(37,17,.65);break;
 case 'forest':
 o=ellipse(0,12,39,17,'#517a50')+path('M-34 23Q-9 5 3 11T34 -8','none',{stroke:'#ddc89f','stroke-width':4,'stroke-linecap':'round'})+tree(-25,-2,1.1,1)+tree(-4,-11,1.25)+tree(17,-7,1.15,1)+tree(32,2,.91)+tree(-34,12,.83)+tree(9,17,.82)+garden(-11,16,14,7)+tree(28,19,.8,1);break;
 case 'tree':
 o=plaza(32,12)+ellipse(0,10,21,9,'#71945d')+tree(0,9,2.0)+line('M-18 17Q0 25 18 17','#b0926b',2)+rect(-20,15,10,2.5,'#866349',{rx:1})+rect(11,15,10,2.5,'#866349',{rx:1})+garden(-25,5,12,6)+garden(25,5,12,6);break;
 case 'piece':
 o=plaza(38,12)+box(-31,7,24,16,13,{front:'#dfba8d',side:'#a87961'})+box(-7,10,25,20,15,{front:'#c6d4b7',side:'#78997c'})+box(18,7,17,15,12,{front:'#d1c5a4',side:'#939d88'})+box(-17,-5,27,17,12,{front:'#d1a67e',side:'#9a7861',top:'#e4c28e',windows:false})+box(5,-6,19,16,11,{front:'#9eb99a',side:'#648977',top:'#bed1ac',windows:false})+path('M-17 -5V-17H-8Q-4 -23 0 -17H10V-5','#ddbb90',{stroke:'#f3e7c8','stroke-width':'.7'})+path('M5 -6V-17H11Q15 -23 19 -17H24V-6','#9eb99a',{stroke:'#e3e5cb','stroke-width':'.65'})+garden(-24,17,14,7)+tree(33,14,.7)+people(0,18);break;
 case 'signal':
 o=plaza(30,12)+pavilion(0,11,15,7,10)+ellipse(0,-10,18,18,'url(#pane)',{stroke:'#f0edce','stroke-width':'.9'})+ellipse(0,-10,8,18,'none',{stroke:'#cfdfc9','stroke-width':'.8'})+ellipse(0,-10,18,6,'none',{stroke:'#cfdfc9','stroke-width':'.8'})+line('M-15 -20Q0 -13 15 -20M-15 0Q0 -7 15 0','#d0dfc8',.6)+tree(-23,12,.67)+tree(24,10,.7);break;
 case 'knowledge':
 o=plaza(39,13)+box(-30,9,52,17,19,{front:'#e2d9bd',side:'#8e9e8f',windows:false})+poly([[-34,-10],[-4,-27],[26,-10],[35,-16],[5,-33],[-25,-16]],'#ad825c',{stroke:'#f3dcb1','stroke-width':'.8'})+poly([[-34,-10],[-4,-27],[26,-10]],'#d1a675',{stroke:'#f3dcb1','stroke-width':'.7'})+Array.from({length:5},(_,i)=>rect(-27+i*10,-8,4,17,'#f4e9cc',{stroke:'#b7b89f','stroke-width':'.45'})).join('')+rect(-12,-3,12,12,'url(#pane)')+line('M-33 10H25M-32 14H26','#b8ad92',1.5)+tree(33,14,.7)+tree(-36,13,.65);break;
 case 'eq':
 o=plaza(40,14)+ellipse(0,4,30,15,'#b4a384',{stroke:'#e6d6b0','stroke-width':'.8'})+ellipse(0,0,29,14,'#d8c49e')+ellipse(0,-2,25,11,'#c79076')+ellipse(0,-4,21,9,'#e0bd87')+ellipse(0,-6,16,6,'#a9c6a5')+ellipse(0,-6,11,4,'url(#water)')+path('M-30 4Q0 25 30 4','none',{stroke:'#efe0bf','stroke-width':2})+path('M-30 4V-8M30 4V-8M-30 -8Q0 -42 30 -8','none',{stroke:'#708c74','stroke-width':2.1,'stroke-linecap':'round'})+path('M-24 -8Q0 -32 24 -8','none',{stroke:'#c4d6b7','stroke-width':.9})+tree(-36,11,.66)+tree(36,12,.66)+people(-13,15)+people(13,15);break;
 case 'ai':
 o=plaza(38,12)+box(-27,8,18,15,13,{front:'#c8d6cd',side:'#829b97',windows:false})+box(12,8,19,15,13,{front:'#c7d6cb',side:'#789a94',windows:false})+rect(-17,-5,34,20,'#a9bfbb',{rx:4,stroke:'#e4ebd9','stroke-width':'.9'})+rect(-12,0,24,10,'#648582',{rx:2})+rect(-20,-32,40,26,'#c2d5c7',{rx:7,stroke:'#e7ead8','stroke-width':1.1})+poly([[20,-26],[28,-31],[28,-10],[20,-6]],'#73928c')+rect(-15,-27,30,16,'#395f69',{rx:4})+ellipse(-7,-19,2.6,2.6,gold)+ellipse(7,-19,2.6,2.6,gold)+line('M0 -32v-7M-5 -39H5','#647b6d',1.5)+ellipse(0,-39,2,2,gold)+tree(-35,15,.6)+tree(37,15,.6);break;
 case 'sunrise':
 o=ellipse(3,20,47,14,shadow,{opacity:'.2'})+ellipse(0,15,43,15,'#9aab74')+ellipse(0,10,37,13,'#c3bd8c')+ellipse(26,-27,13,13,'url(#sun)',{opacity:'.95'})+box(-25,9,50,20,20,{front:'#e7d2a4',side:'#ad9872',windows:false})+box(-32,3,13,14,27,{front:'#e7d2a4',side:'#ad9872',windows:false})+box(18,3,13,14,27,{front:'#e7d2a4',side:'#ad9872',windows:false})+poly([[-34,-24],[-25,-39],[-17,-24]],'#8c9a78',{stroke:'#efdeb3','stroke-width':'.6'})+poly([[16,-24],[25,-39],[34,-24]],'#8c9a78',{stroke:'#efdeb3','stroke-width':'.6'})+poly([[-10,-11],[-10,-22],[0,-33],[10,-22],[10,-11]],'#ddc18a',{stroke:'#f5e7ba','stroke-width':'.8'})+path('M-8 9V-3Q0 -14 8 -3V9Z','#788d7c',{stroke:'#fff0cc','stroke-width':'.9'})+line('M-14 16H14M-12 19H12M-9 22H9','#e6d6b0',1.5)+garden(-30,12,14,8)+garden(30,12,14,8)+tree(-36,2,.65)+tree(36,2,.65);break;
 }
 return o;
}
// Three non-assessed social destinations; separate from the thirteen learning/interaction anchors.
const socialSites={phone:{gameTime:[211,90,66,46],lunch:[199,267,64,48],dinner:[215,430,64,48]},wall:{gameTime:[392,80,104,70],lunch:[532,226,86,65],dinner:[735,380,115,80]}};
function socialModel(id){
 const table=(x,y,meal=false)=>group(ellipse(2,3,6,3,shadow,{opacity:'.2'})+rect(-.6,-1,1.2,4,wood)+ellipse(0,0,5,2.8,'#e5cda3',{stroke:'#f7e9ce','stroke-width':'.45'})+(meal?ellipse(-2,0,1.5,.8,'#f7e9ce')+ellipse(2,-.5,1.5,.8,'#a1b278'):rect(-1,-1.8,1.4,2,'#fff1d1',{rx:'.3'}))+people(-7,4)+people(7,1),'translate('+x+' '+y+')');
 const roofed=(x,y,w,d,h,night=false)=>box(x,y,w,d,h,{front:night?'#b6a58b':'#ddd4b7',side:'#73928a',top:night?'#b99069':'#e5c395',windows:night?'#f0c77b':'url(#pane)'});
 let o=plaza(38,14);
 if(id==='gameTime'){
  o+=box(-31,3,25,15,10,{front:'#adbf9a',side:'#648878',windows:false})+poly([[-34,-7],[-19,-25],[-4,-7],[5,-13],[-10,-31],[-25,-13]],'#789582',{stroke:'#e4dbbd','stroke-width':'.7'})+poly([[-34,-7],[-19,-25],[-4,-7]],'#c8c29b',{stroke:'#f3e6c8','stroke-width':'.65'})+path('M-27 3V-4Q-19 -13 -11 -4V3Z','#537a72',{stroke:'#e9e0c1','stroke-width':'.6'})+
  line('M-29 -3H-8','#f5e6c6',2)+table(-23,17)+table(-7,20)+
  poly([[7,13],[29,13],[37,8],[15,8]],'#386e71',{stroke:'#d9e6d8','stroke-width':'.65'})+
  line('M8 14v5M29 14v5M37 9v5M19 13l8-5m-8 5v-3l8-5v3','#f3e6c4',.75)+ellipse(24,9.5,.85,.85,'#fff0c4')+people(5,15)+people(37,12)+tree(-37,10,.7)+tree(36,-1,.65);
 }else if(id==='lunch'){
  o+=roofed(-28,0,41,14,12)+poly([[-33,-11],[13,-11],[23,-18],[-23,-18]],'#f3e6c2');
  for(let i=0;i<5;i++)o+=poly([[-33+i*9,-11],[-29+i*9,-11],[-19+i*9,-18],[-23+i*9,-18]],'#c99272');
  o+=line('M-32 -10V10M13 -10V10','#8b765c',1.2)+poly([[-23,15],[18,15],[27,9],[-14,9]],'#f4dfb4',{stroke:'#9e8c6c','stroke-width':'.6'});
  for(let i=0;i<6;i++){o+=ellipse(-17+i*7,13,2,1.1,'#f7eed7')+ellipse(-17+i*7,13,1,.6,i%2?'#b98762':'#79935e')+people(-18+i*7,20)}
  o+=people(-10,6)+people(4,6)+people(18,6)+tree(-35,13,.8)+tree(34,10,.65)+garden(28,21,13,6);
 }else{
  o+=box(-27,2,43,18,15,{front:'#c2b194',side:'#78958b',windows:false})+poly([[-30,-13],[-6,-32],[19,-13],[31,-20],[7,-39],[-18,-20]],'#9b745a',{stroke:'#f0d7a7','stroke-width':'.65'})+poly([[-30,-13],[-6,-32],[19,-13]],'#c5a17a',{stroke:'#f0d7a7','stroke-width':'.65'})+Array.from({length:3},(_,i)=>path('M'+(-22+i*13)+' 1v-8q5 -7 10 0v8Z','#e4bb78',{stroke:'#e9d5ac','stroke-width':'.55'})).join('');
  o+=line('M-33 2Q0 -12 35 5M-33 12Q0 0 35 15','#b89e75',.65);
  for(let i=0;i<9;i++){let x=-31+i*8,y=2-7*Math.sin(i*Math.PI/8);o+=ellipse(x,y,1.5,1.5,'#f8d58d',{opacity:'.6'})+ellipse(x,y,.65,.65,'#fff3c7')}
  o+=table(-22,17,true)+table(0,23,true)+table(24,16,true)+tree(-36,9,.7)+tree(36,7,.7);
 }
 return o;
}
const order=['time','sunrise','future','signal','evp','knowledge','ai','piece','eq','forest','tree','street','entry'];
// Each view uses identical architectural models and a consistent oblique camera, re-composed to fit its original interaction zones.
function bounds(points){const a=points.split(' ').map(p=>p.split(',').map(Number));return [Math.min(...a.map(p=>p[0])),Math.min(...a.map(p=>p[1])),Math.max(...a.map(p=>p[0])),Math.max(...a.map(p=>p[1]))]}
function zones(kind){
 if(kind==='phone')return Object.fromEntries(Object.entries(P).map(([id,[x,y,w,h]])=>[id,{x,y,w,h}]));
 return Object.fromEntries(Object.entries(K).map(([id,key])=>{let [l,t,r,b]=bounds(W[key]);return [id,{x:(l+r)/2,y:(t+b)/2,w:r-l,h:b-t}]}));
}
function generate(kind,parts=false){
 const phone=kind==='phone',w=phone?400:840,h=phone?600:473,z=zones(kind),random=rng(phone?3811:3812);
 const socials=Object.fromEntries(Object.entries(socialSites[kind]).map(([id,[x,y,w,h]])=>[id,{x,y,w,h}]));
 let out=rect(0,0,w,h,'url(#land)');
 // Broad irregular landforms, terrace faces and meadow belts.
 const form=(f,c)=>path('M0 '+n(h*f)+'C'+n(w*.16)+' '+n(h*(f-.15))+' '+n(w*.26)+' '+n(h*(f+.08))+' '+n(w*.42)+' '+n(h*(f-.025))+'S'+n(w*.7)+' '+n(h*(f-.13))+' '+w+' '+n(h*(f+.03))+'V'+h+'H0Z',c);
 // Subtle shaded terrace edges and graded meadow bands.
 out+=form(.13,'#9dab83')+form(.29,'#849d77')+form(.49,'#71936e')+form(.70,'#577e64')+form(.87,'#406d58');
 for(const f of [.29,.49,.70,.87]){
 const y=h*f;
 const edge='M0 '+n(y)+'C'+n(w*.16)+' '+n(y-h*.15)+' '+n(w*.26)+' '+n(y+h*.08)+' '+n(w*.42)+' '+n(y-h*.025)+'S'+n(w*.7)+' '+n(y-h*.13)+' '+w+' '+n(y+h*.03);
 out+=line(edge,'#264e43',4.5,{opacity:'.12'})+line(edge,'#c4d2a9',1.3,{opacity:'.28'});
 }
 for(let i=0;i<11;i++){let y=h*(.08+i*.083),k=(i%3-1)*h*.025;out+=line('M-10 '+n(y)+'C'+n(w*.17)+' '+n(y-h*.08+k)+' '+n(w*.34)+' '+n(y+h*.04)+' '+n(w*.51)+' '+n(y-h*.015)+'S'+n(w*.8)+' '+n(y-h*.08+k)+' '+n(w+10)+' '+n(y+h*.02),'#d1d9ae',.65,{opacity:'.22'})}
 // Waterfront: shore, depth, highlights. The same river-and-park motif bends across both compositions.
 const river=phone?'M-28 319C63 283 139 316 180 354S284 368 420 304':'M-30 292C135 245 229 269 331 302S556 326 869 286';
 const rw=phone?27:36;
 out+=line(river,'#314f49',rw+9,{opacity:'.26'})+line(river,'#d4c6a1',rw+4)+line(river,'url(#water)',rw)+line(river,'#c1d9c6',1.05,{opacity:'.45'});
 // Fine water reflections, following the actual river path.
 out+=line(river,'#e9edcf',.9,{'stroke-dasharray':'7 22','stroke-dashoffset':5,opacity:'.5'});
 // Narrow bank planting and small stone crossings give the landscape a more lived-in edge.
 for(let i=0;i<12;i++){const x=w*(.05+i*.08),y=phone?319+36*Math.sin((x-90)/w*Math.PI):292+25*Math.sin((x-220)/w*Math.PI);if(Object.values({...z,...socials}).some(a=>Math.hypot(x-a.x,y-a.y)<36))continue;out+=ellipse(x,y+rw*.65,3,1.6,'#d6cba6',{opacity:'.68'})}
 for(const a of Object.values(socials)){const A=z.street;const route='M'+n(A.x)+' '+n(A.y+9)+'Q'+n((A.x+a.x)/2+12)+' '+n((A.y+a.y)/2)+' '+n(a.x)+' '+n(a.y+10);out+=line(route,'#36594d',phone?4:6,{opacity:'.26'})+line(route,'#e0cfaa',phone?2.2:3.4)+line(route,'#f2e3be',.6,{opacity:'.8'})}
 // Deliberate, softly irregular green islands and ponds.
 out+=phone?pool(203,181,22,11)+pool(170,446,27,12):pool(349,107,33,12)+pool(535,278,40,15);
 const links=[['entry','street'],['entry','forest'],['entry','eq'],['street','eq'],['street','future'],['street','evp'],['forest','tree'],['tree','knowledge'],['knowledge','signal'],['signal','time'],['future','ai'],['ai','knowledge'],['future','signal'],['future','time'],['future','evp'],['evp','piece'],['piece','eq'],['evp','sunrise'],['future','sunrise']];
 for(const [a,b] of links){const A=z[a],B=z[b],mx=(A.x+B.x)/2,my=(A.y+B.y)/2;const dx=B.x-A.x,dy=B.y-A.y,offset=(a.charCodeAt(0)%3-1)*.12;let route='M'+n(A.x)+' '+n(A.y+8)+'Q'+n(mx-dy*offset)+' '+n(my+dx*offset)+' '+n(B.x)+' '+n(B.y+8);const sw=phone?3.2:4.6;out+=line(route,'#40594b',sw+2,{opacity:'.35'})+line(route,'#dfcfaa',sw)+line(route,'#f3e6c6',.7,{opacity:'.8'})}
 // Small footbridges are environmental features rather than UI icons.
 for(const [x,y,rot] of (phone?[[92,307,-16],[264,354,10]]:[[152,271,-14],[560,309,4]])){
 let bw=phone?10:13,bh=phone?32:43;
 out+=group(rect(-bw/2+3,-bh/2+3,bw,bh,shadow,{rx:2,opacity:'.32'})+rect(-bw/2,-bh/2,bw,bh,'#dbc398',{rx:1})+Array.from({length:7},(_,i)=>line('M'+(-bw/2)+' '+n(-bh/2+i*bh/6)+'H'+(bw/2),'#a18562',.6)).join('')+line('M'+(-bw/2)+' '+(-bh/2)+'V'+bh/2+'M'+bw/2+' '+(-bh/2)+'V'+bh/2,'#f0dfbd',.9),'translate('+x+' '+y+') rotate('+rot+')');
 }
 // A planted landscape, deliberately avoiding landmark cores and labels.
 const shrubs=[];
 for(let i=0;i<(phone?175:290);i++){
 let x=8+random()*(w-16),y=10+random()*(h-20),s=.38+random()*.5;
 if(Object.values({...z,...socials}).some(a=>((x-a.x)/(a.w*.48+5))**2+((y-a.y)/(a.h*.48+6))**2<1))continue;
 let ry=phone?319+36*Math.sin((x-90)/w*Math.PI):292+25*Math.sin((x-220)/w*Math.PI);
 if(Math.abs(y-ry)<rw*.8)continue;
 shrubs.push({x,y,s,k:random()<.37?1:0});
 }
 out+=shrubs.sort((a,b)=>a.y-b.y).map(t=>tree(t.x,t.y,t.s,t.k)).join('');
 // More varied park details in open spaces. The illustrative floor is never a grid.
 for(const [x,y] of (phone?[[181,95],[219,126],[174,232],[180,402],[125,479],[240,491]]:[[339,77],[395,150],[487,257],[550,342],[211,312],[727,337],[175,418]]))out+=garden(x,y,phone?18:26,phone?8:11);
 const terrain=out,models=[];
 const all={...z,...socials};
 for(const id of [...order,...Object.keys(socials)].sort((a,b)=>all[a].y-all[b].y)){
 const a=all[id];let x=a.x,y=a.y,scale=Math.min(a.w/95,a.h/84,phone?1.07:1.4);
 if(phone&&id==='forest'){x-=9;y-=12;scale*=.83}
 if(phone&&id==='tree'){x+=8;y+=8;scale*=.86}
 if(phone&&id==='street')scale=Math.min(1.06,scale);
 if(id==='entry')scale=Math.min(phone?1.24:1.45,a.h/72);
 if(!phone&&id==='sunrise')scale=Math.min(1.24,scale);
 // A restrained architectural ground shadow gives the whole site a common light direction.
 const ground=ellipse(x+5*scale,y+17*scale,Math.min(a.w*.38,37*scale),Math.min(a.h*.17,12*scale),'#294d43',{opacity:'.13'});
 const art=socials[id]?socialModel(id):landmark(id),transform='translate('+n(x)+' '+n(y+7*scale)+') scale('+n(scale)+')';
 models.push({id,ground,art,transform});out+=ground+group(art,transform,{'data-landmark':id});
 }
 // A warm directional wash, not a green neon overlay.
 const light=rect(0,0,w,h,'url(#glow)',{'pointer-events':'none'});out+=light;
 if(parts)return {defs,terrain,models,light,socialSites:socials};
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="DeloitteLand architectural atlas">'+defs+out+'</svg>';
}
if(typeof module!=='undefined')module.exports={generate,zones};
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module){
 const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
 for(const kind of ['phone','wall'])fs.writeFileSync(path.join(root,'demo/shared/campus-radiant-'+kind+'.svg'),generate(kind)+'\n');
 const file=path.join(root,'demo/participant/index.html'),html=fs.readFileSync(file,'utf8'),marker=/const MAP_ART="[^"]+"/;
 if(!marker.test(html))throw Error('Participant map artwork marker missing');
 fs.writeFileSync(file,html.replace(marker,()=>`const MAP_ART="../shared/campus-radiant-phone.svg?v=1.1.0"`));
 const display=path.join(root,'demo/display/index.html'),screen=fs.readFileSync(display,'utf8'),sceneMarker=/const CONSTRUCTION_ART387=[^\n]+;/;
 if(!sceneMarker.test(screen))throw Error('Projection construction artwork marker missing');
 fs.writeFileSync(display,screen.replace(sceneMarker,()=>`const CONSTRUCTION_ART387=${JSON.stringify(generate('wall',true))};`));
}
