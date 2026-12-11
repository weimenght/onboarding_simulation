/* DeloitteLand Future Expo architectural atlas.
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
const ivory='#fffae9',lime='#c1dc36',deep='#21554f',pearl='url(#pearl)',glass='url(#glass)',metal='url(#metal)',gold='#ccaa76',edge='#b49e80';
const linear=(id,stops,vertical=false)=>el('linearGradient',{id,x1:'0%',y1:'0%',x2:vertical?'0%':'100%',y2:'100%'},stops.map(([offset,color])=>el('stop',{offset,'stop-color':color})).join(''));
const defs='<defs>'+
 linear('pearl',[['0%','#fffcf3'],['32%','#fff8e9'],['72%','#e8d9bd'],['100%','#b4b5a5']])+
 linear('metal',[['0%','#ab8a67'],['22%','#f6dab1'],['35%','#ffedce'],['60%','#bfa080'],['82%','#f0d9b7'],['100%','#ae9877']])+
 linear('glass',[['0%','#accbc1'],['22%','#608f89'],['48%','#38756f'],['72%','#245c56'],['100%','#477e75']])+
 linear('water',[['0%','#83d7c5'],['45%','#2baaa3'],['80%','#158883'],['100%','#62c3b2']])+
 linear('floor',[['0%','#f4e9ca'],['55%','#e2ddc2'],['100%','#d2cdb2']])+
 linear('backdrop',[['0%','#fff3dc'],['55%','#f4dfc4'],['100%','#e6c8aa']])+
 linear('trees',[['0%','#d2da75'],['30%','#a9bf68'],['75%','#64935d'],['100%','#477a59']])+
 linear('trunk',[['0%','#978a65'],['100%','#75694f']])+
 linear('petal',[['0%','#ffe4d5'],['50%','#eeb5ac'],['100%','#c99191']])+
 linear('shade',[['0%','#b9baa4'],['100%','#a2ad92']])+'</defs>';
const at=(x,y,art,s=1)=>group(art,'translate('+n(x)+' '+n(y)+') scale('+n(s)+')');
const layers=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
function plinth(rx=40,ry=12){
 return ellipse(4,15,rx+3,ry+1,'#809479',{opacity:'.21'})+
 path('M-'+rx+' 10a'+rx+' '+ry+' 0 1 1 '+2*rx+' 0v4a'+rx+' '+ry+' 0 1 1 -'+2*rx+' 0Z',metal)+
 ellipse(0,10,rx,ry,pearl,{stroke:'#fff4d9','stroke-width':.9})+ellipse(0,10,rx-4,ry-2,'none',{stroke:'#cbb79a','stroke-width':.6});
}
function disk(x,y,rx,ry,height,face=glass,roof=pearl){
 return at(x,y,path('M-'+rx+' 0a'+rx+' '+ry+' 0 1 0 '+rx*2+' 0v-'+height+'h-'+rx*2+'Z',face)+
  ellipse(0,-height,rx,ry,roof,{stroke:'#f5e9d0','stroke-width':.7})+
  path('M-'+rx+' -1a'+rx+' '+ry+' 0 0 0 '+rx*2+' 0v2a'+rx+' '+ry+' 0 0 1 -'+rx*2+' 0Z',metal));
}
function hall(x,y,rx,ry,h){
 let a=disk(0,0,rx,ry,h);
 for(let i=-3;i<=3;i++){
  const xx=i*rx/4,yy=ry*Math.sqrt(1-(xx/rx)**2);
  a+=line('M'+n(xx)+' '+n(yy-1)+'v-'+n(h-2),'#c7d1bc',1);
 }
 return at(x,y,a+disk(0,-h,rx+1,ry+.3,2,metal));
}
function tree(x,y,s=1,pink=false){
 const crown=pink?'url(#petal)':'url(#trees)',glint=pink?'#ffddd1':'#d7e39a';
 const art=ellipse(3,2,10.5,3.4,'#63876e',{opacity:.24})+
 path('M-1 3Q1 -8 -2 -17L1 -18Q2 -9 2 3Z','url(#trunk)')+
 line('M0 -5l-5-6m6 2 5-6','#958766',1.2)+
 path('M-9 -12Q-12 -15 -9 -18Q-10 -22 -6 -24Q-4 -27 0 -25Q3 -28 7 -25Q11 -25 10 -21Q14 -18 11 -16Q12 -11 7 -11Q3 -7 -1 -10Q-5 -8 -9 -12Z',crown)+
 layers(17,i=>{const a=i*2.4,rad=2.75*Math.sqrt(i),xx=Math.cos(a)*rad*.82,yy=-17+Math.sin(a)*rad*.51;
  return ellipse(xx,yy,2.4+i%3*.45,1.65+i%2*.3,crown,{opacity:.85});})+
 layers(8,i=>{const a=i*2.39,r=1.9*Math.sqrt(i);return ellipse(-2+r*Math.cos(a),-20+r*Math.sin(a)*.67,.9,.55,glint,{opacity:.7});});
 return at(x,y,art,s);
}
function planter(x,y,s=1,pink=false){
 return at(x,y,disk(0,0,11.5,3.5,2.6,metal,'#829964')+tree(0,-2,s*.87,pink),s);
}
function border(x,y,length=23,s=1){
 const art=path('M0 3q'+n(length*.5)+' -9 '+length+' -3v3q-'+n(length*.5)+' -5 -'+length+' 4Z',metal)+
 path('M0 3q'+n(length*.5)+' -13 '+length+' -3q-'+n(length*.5)+' -2 -'+length+' 3Z','#8eab64')+
 layers(10,i=>{const xx=length*(i+.5)/10,yy=1-4*Math.sin(i*Math.PI/10);return ellipse(xx,yy-(i%3),1.3,1.1,i%3===0?'#b2a4bb':i%3===1?ivory:'#ced87f')});
 return at(x,y,art,s);
}
function pool(x,y,rx,ry){
 return at(x,y,ellipse(0,2,rx+1,ry+1,metal)+ellipse(0,0,rx,ry,ivory)+ellipse(0,0,rx-2,ry-1,'url(#water)')+
 line('M'+n(-rx*.65)+' 0q'+n(rx*.4)+' -2 '+n(rx*.85)+' -1','#a1e3d1',.8));
}
function ribbons(x,y,scale=1){
 // Two flowing shell sections frame an open threshold. The second face
 // and champagne hem describe the ribbon thickness even at phone scale.
 const silhouette='M-42 10C-34 5 -31 -25 -18 -35C-6 -46 7 -31 19 -24C29 -18 37 -18 44 -21C47 -15 39 7 31 13L25 12C31 4 38 -12 36 -14C26 -11 18 -14 7 -20C-6 -28 -11 -32 -17 -27C-26 -19 -29 6 -34 12Z';
 return at(x,y,group(path(silhouette,metal),'translate(1.5 2.3)')+path(silhouette,pearl,{stroke:'#b79e78','stroke-width':.7})+
 line('M-39 8C-32 2 -29 -23 -17 -32C-7 -39 7 -25 17 -20C26 -16 33 -15 39 -17',ivory,1.5)+
 line('M-34 8Q-30 2 -27 -7',lime,2)+line('M18 -16q10 6 17 3','#e9e4c6',1),scale);
}
function archSpan(x,y,s=1,mirrored=false){
 const art=path('M-39 2L-3 -5 2 -2 2 9-7 10Q-12 -3 -18 2Q-23 6 -22 16L-31 18Z',deep)+
 path('M-39 1l34-8 8 5-34 9Z',pearl,{stroke:edge,'stroke-width':.65})+
 path('M-31 7l34-8v3l-34 8Z',metal)+
 path('M-38 1l-.5-8 33-8 .5 8Z','#b7d8cf',{opacity:'.78',stroke:'#a6b9a5','stroke-width':.55})+
 line('M-39 -7l33-8',gold,1.4);
 return group(art,'translate('+x+' '+y+') scale('+(mirrored?-s:s)+' '+s+')');
}
function expoLandmark(id){
 switch(id){
 case 'entry':
  return plinth(52,14)+ellipse(0,10,32,9,'none',{stroke:'#d4c695','stroke-width':1.2})+
   ellipse(0,10,22,6,'none',{stroke:lime,'stroke-width':1.5})+hall(-6,-3,24,6,10)+
   ribbons(0,1,1.05)+border(-46,16,18)+border(28,15,17)+
   path('M-13 16q14 4 25 -1','none',{stroke:'#435f55','stroke-width':.85});
 case 'time': {
  const d='M-10 8L-9 -30Q-8 -39 0 -43L11 -48 9 3Z';
  return plinth(33,11)+hall(-1,7,25,7,10)+group(path(d,metal),'translate(7 -2)')+
   path(d,pearl,{stroke:edge,'stroke-width':.8})+path('M-5 3v-29l8-8-1 34Z',glass)+
   ellipse(-1,-25,8.8,9.4,metal)+ellipse(-1,-25,7.3,7.9,'#f5f0db')+
   line('M-1 -30v5l4 1',deep,1.5)+line('M8 -39L7 -5',lime,1.6)+border(-30,12,16);
 }
 case 'future':
  return plinth()+disk(0,8,30,9,5)+hall(0,1,23,7,9)+
   path('M-17 0L0 -44Q2 -48 5 -45L12 -2Z',pearl,{stroke:edge,'stroke-width':.9})+
   path('M3 -43L17 -5 10 2 6 -3Z',glass)+line('M3 -39L10 -5',gold,1.4)+
   group(ellipse(0,-15,29,6,'none',{stroke:metal,'stroke-width':3})+path('M-28 -14q12 7 26 5','none',{stroke:lime,'stroke-width':1.8}),'rotate(-15)')+
   border(-31,13,19);
 case 'signal':
  return plinth(32,11)+hall(0,8,20,7,12)+disk(0,-4,16,4,3)+
   ellipse(0,-18,17,18,glass,{stroke:metal,'stroke-width':1.9})+
   layers(3,i=>ellipse(0,-18,4+i*4.7,17.5,'none',{stroke:i===0?lime:'#bfd8c9','stroke-width':.7}))+
   line('M-16 -24q16 5 32 0m-33 9q16 6 34 0',ivory,.9)+
   line('M-24 -25q-6 6-2 13m-3-18q-9 9-5 20M23 -26q6 7 4 13',gold,1.6);
 case 'knowledge': {
  const book='M-31 -8v-17q16-3 30 6 18-13 32-11v17Q15 -11 0 -4q-14-8-31-4Z';
  return plinth(36,11)+hall(0,7,27,8,15)+group(path(book,metal),'translate(2 -1)')+path(book,pearl,{stroke:edge,'stroke-width':1})+
   line('M-1 -19v15m-24-16q10 0 19 4m-19 1q10 0 18 4m12-6q10-8 21-8m-21 13q10-8 21-8','#a9b8a6',1.1)+
   path('M5 -21l5-2v10l-3-1-2 3Z',lime)+border(-32,12,18);
 }
 case 'ai': {
  const chip='M-23 -20L-5 -32 26 -22 8 -10Z';
  return plinth(35,11)+hall(0,7,26,8,10)+path('M-23 -20l31 10v9l-31-10Z',glass)+
   path('M8 -10l18-12v9L8 -1Z',deep)+path(chip,pearl,{stroke:gold,'stroke-width':1.4})+
   path('M-13 -20l10-6 18 5-10 7Z',glass)+path('M-7 -20l5-3 8 2-5 4Z',lime)+
   layers(6,i=>line('M'+(-20+i*4.3)+' '+n(-10+i*1.35)+'v4l-4 2',gold,.95))+
   layers(4,i=>line('M'+(11+i*4)+' '+(-3-i*2.6)+'l2 2 2-1',gold,.9));
 }
 case 'piece': {
  return plinth(40,12)+pool(0,10,35,10)+archSpan(-3,1,.92)+archSpan(4,-5,.89,true)+
   path('M-12 -4l10-3q-4-4-1-5 4-2 6 3l9-2 5 5-7 2q4 4 0 5-4 1-5-3l-9 2Z','#8aab29')+
   path('M-12 -6l10-3q-4-4-1-5 4-2 6 3l9-2 5 5-7 2q4 4 0 5-4 1-5-3l-9 2Z',lime,{stroke:'#e6ef8a','stroke-width':.7})+
   border(-32,15,15)+border(19,10,14);
 }
 case 'eq': {
  let wheel=ellipse(0,-17,21,21,'none',{stroke:metal,'stroke-width':3.8})+ellipse(0,-17,18.5,18.5,'none',{stroke:'#ebecd0','stroke-width':1});
  for(let i=0;i<8;i++){const x=n(20*Math.sin(i*Math.PI/4)),y=n(-17+20*Math.cos(i*Math.PI/4));wheel+=line('M0 -17L'+x+' '+y,gold,1)+at(x,y,disk(0,0,3.5,1.4,3.5,glass,i%2?pearl:lime));}
  return plinth(35,11)+disk(0,10,24,6,5)+line('M-13 10L1 -18 16 10',deep,3.8)+wheel+ellipse(0,-17,3.1,3.1,lime)+border(-27,14,14);
 }
 case 'evp': {
  const vault='M-30 -6Q-22 -30 -6 -34Q15 -39 28 -11L25 -5Q7 -16 -10 -10Z';
  return plinth(40,12)+hall(0,7,30,9,15)+group(path(vault,metal),'translate(2 3)')+path(vault,pearl,{stroke:edge,'stroke-width':.8})+
   path('M-19 -11Q-8 -29 1 -29Q8 -30 13 -27Q0 -25 -5 -12Z',glass)+
   path('M-8 -13l5-11 11-2 7 8-11 10Z',lime,{stroke:'#f7f9d1','stroke-width':.8})+line('M-3 -23l6 12 4-13',ivory,.65)+line('M-19 7q20 8 37 -2',gold,1.3)+border(14,13,19);
 }
 case 'forest':
  return plinth(39,12)+path('M-37 8q15-14 33-5T36 2Q21 22 -6 18T-37 8Z','#a9be85')+
   path('M-9 20q5-6 4-11t-13-12m13 12Q7 1 22 -2','none',{stroke:'#f6efce','stroke-width':4.5})+
   tree(-23,3,.85)+tree(-12,-3,1.1)+tree(21,-5,.95)+tree(29,6,.70)+tree(-30,10,.65)+
   at(1,7,path('M-3 0l1-13 4-1 1 14Z',metal)+path('M-8 -12l8-4 7 2-7 4Z',lime))+
   border(8,15,17);
 case 'tree':
  return plinth(34,11)+disk(0,8,23,7,7)+tree(0,2,1.6)+
   path('M-29 9Q-22 -4 -4 -5Q14 -6 20 -13','none',{stroke:metal,'stroke-width':3.2})+
   line('M-28 6q8-12 24-12t23-9',ivory,1.4)+disk(20,-10,8,3,2,metal)+border(14,14,15);
 case 'street':
  return plinth(43,13)+hall(-20,4,13,6,14)+hall(1,-4,13,6,22)+hall(20,5,13,6,14)+
   path('M-38 -10Q-33 -15 -19 -14T8 -18Q22 -22 35 -16l3 3q-16-5-29 0t-27 4q-12-2-20 2Z',pearl,{stroke:gold,'stroke-width':1})+
   line('M-30 7q13-5 25 0t29-2',lime,1.3)+border(-34,13,14)+border(22,14,14);
 case 'sunrise': {
  const sail=(x,y,s)=>at(x,y,path('M-9 3Q-4 -28 8 -48Q12 -32 9 -3Z',pearl,{stroke:edge,'stroke-width':.7})+
    path('M7 -43Q4 -10 -1 1L7 -2Q10 -17 7 -43Z',glass)+line('M7 -35q0 17-4 28',gold,.9),s);
  return plinth(43,13)+ellipse(0,-19,16,16,'none',{stroke:metal,'stroke-width':3.5})+
   sail(-14,-4,.72)+sail(13,-2,.88)+sail(-1,1,1.05)+hall(0,8,29,8,10)+
   path('M-16 7Q-6 -4 11 -6L19 -4Q1 -3 -8 10Z',pearl,{stroke:gold,'stroke-width':.7})+border(-34,13,15)+border(18,12,15);
 }
 case 'gameTime':
  return plinth(37,12)+hall(-8,7,22,6,10)+
   path('M-24 -12l14 -7 18 4-14 8Z',pearl,{stroke:gold,'stroke-width':1})+
   path('M-24 -12l18 5v15l-18-6Z',glass)+path('M-6 -7l14-8V1L-6 8Z',deep)+
   layers(3,i=>ellipse(-20+5*i,-7+4*i,1.5,1.7,lime))+ellipse(0,-3,1.4,1.5,ivory)+
   at(17,9,path('M-13 -3L0 -9 15 -4 1 4Z',glass,{stroke:ivory,'stroke-width':.8})+line('M1 4v5m-11-10v4m22-6v5',gold,1.3)+
     path('M-5 -7l11 4v-4l-11-4Z','#c8d89f',{stroke:gold,'stroke-width':.65})+ellipse(7,-4,1.3,.8,lime))+border(-30,13,16);
 case 'lunch':
  return plinth(37,12)+hall(-7,6,21,6,10)+
   path('M-31 -8Q-24 -26 -15 -30Q-5 -21 10 -16L12 -11Q-7 -12 -31 -8Z',pearl,{stroke:gold,'stroke-width':1})+
   line('M-15 -28q-2 12 -10 18m10-18q1 10 10 15',gold,.8)+
   at(11,11,disk(0,0,9,3,3.4,metal,ivory)+ellipse(-2,-3.8,2.5,1.2,'#c7bfa3')+ellipse(-2,-4,1.6,.9,lime))+
   at(23,4,disk(0,0,6.5,2.5,2.7,metal,ivory))+
   border(-30,13,17)+border(21,13,13);
 case 'dinner':
  return plinth(39,12)+hall(-3,5,29,8,12)+
   path('M-32 -10Q-26 -27 -8 -30Q12 -34 28 -14Q4 -22 -21 -9Z',metal,{stroke:edge,'stroke-width':.8})+
   path('M-23 -12q11-17 27-15 10 1 16 7-16-6-34 5Z',pearl)+
   layers(7,i=>ellipse(-23+i*7,-7+2*Math.sin(i*.8),1.2,1.2,'#f7d35f'))+
   at(-14,12,disk(0,0,6,2,2.8,metal,ivory))+at(8,13,disk(0,0,6,2,2.8,metal,ivory))+border(17,13,16);
 }
}
const socialSites={phone:{gameTime:[211,90,66,46],lunch:[199,267,64,48],dinner:[215,430,64,48]},wall:{gameTime:[392,80,104,70],lunch:[532,226,86,65],dinner:[735,380,115,80]}};
const order=['time','sunrise','future','signal','evp','knowledge','ai','piece','eq','forest','tree','street','entry'];
// Each view uses identical architectural models and a consistent oblique camera, re-composed to fit its original interaction zones.
function bounds(points){const a=points.split(' ').map(p=>p.split(',').map(Number));return [Math.min(...a.map(p=>p[0])),Math.min(...a.map(p=>p[1])),Math.max(...a.map(p=>p[0])),Math.max(...a.map(p=>p[1]))]}
function zones(kind){
 if(kind==='phone')return Object.fromEntries(Object.entries(P).map(([id,[x,y,w,h]])=>[id,{x,y,w,h}]));
 return Object.fromEntries(Object.entries(K).map(([id,key])=>{let [l,t,r,b]=bounds(W[key]);return [id,{x:(l+r)/2,y:(t+b)/2,w:r-l,h:b-t}]}));
}
function smoothPath(points){
 return points.reduce((d,p,i)=>{
  if(!i)return 'M'+p.join(' ');
  const a=points[i-1],before=points[Math.max(0,i-2)],after=points[Math.min(points.length-1,i+1)];
  return d+'C'+n(a[0]+(p[0]-before[0])/6)+' '+n(a[1]+(p[1]-before[1])/6)+' '+n(p[0]-(after[0]-a[0])/6)+' '+n(p[1]-(after[1]-a[1])/6)+' '+p.join(' ');
 },'');
}
function transit(points,vehicle){
 const d=smoothPath(points);
 let a=group(line(d,'#748c79',6.8,{opacity:'.22'}),'translate(4 14)');
 for(const [x,y] of points.slice(1,-1)){
  a+=ellipse(x+4,y+16,7,2.4,'#85937b',{opacity:.23})+path('M'+(x-2)+' '+(y-1)+'v14l3 3 3-1V'+(y-1)+'Z',metal)+ellipse(x+1,y+14,4,1.6,'#c9b396');
 }
 a+=group(line(d,'#b3a184',5.7),'translate(0 2.8)')+line(d,ivory,5.6)+line(d,'#a69b82',1.7)+
 line(d,'#e1c89c',.6);
 const tram=path('M-21 1Q-20 -7 -13 -8H11Q19 -7 22 -1L20 2Q12 5 -13 5Q-20 5 -21 1Z',pearl,{stroke:edge,'stroke-width':.85})+
 path('M-16 0Q-14 -5 -10 -6H9Q15 -6 18 -1L17 0Z',glass)+
 line('M-8 -5v5m8-5v5m8-5v5','#d4d8c4',.9)+path('M-20 2q18 4 39-1l-1 2q-19 5-36 1Z',lime);
 return a+group(tram,'translate('+vehicle[0]+' '+vehicle[1]+') rotate('+vehicle[2]+')');
}
function destinationTerrain(kind,z,socials){
 const phone=kind==='phone',w=phone?400:840,h=phone?600:473,rand=rng(phone?1980:1979);
 const island=phone?'M-16 37Q66 10 165 15Q261 -1 362 16L415 44V557Q387 594 315 592L46 592Q2 586 -16 554Z':'M-20 54Q89 11 194 15Q308 -2 416 12Q586 -10 727 9Q797 7 861 31V406Q818 445 742 453Q536 475 393 463Q190 475 66 450Q17 443 -20 414Z';
 let a=rect(0,0,w,h,'url(#backdrop)')+group(path(island,'#b0aa90',{opacity:.23}),'translate(5 10)')+
 group(path(island,metal,{stroke:'#bea587','stroke-width':2}),'translate(0 5)')+
 path(island,'url(#floor)',{stroke:ivory,'stroke-width':2});
 const parklands=phone?[
 'M-10 37Q65 11 133 22Q157 26 143 51T71 111Q26 132 -10 110Z',
 'M263 26Q345 10 404 45V146Q391 169 366 162Q344 152 331 103T263 26Z',
 'M10 244Q32 206 67 224Q113 257 145 279Q119 302 55 292T10 244Z',
 'M5 371Q61 327 121 369Q166 402 123 438T9 460Z',
 'M259 385Q312 337 390 352V481Q356 495 313 464T259 385Z',
 'M-12 517Q42 480 94 501T144 571Q44 604 -12 553Z']:
 ['M-16 48Q97 1 197 24Q207 49 152 80T-17 101Z',
 'M486 25Q582 2 671 15Q689 32 656 65T564 75Q514 71 486 25Z',
 'M727 31Q798 5 864 42V146Q787 151 767 121T727 31Z',
 'M6 214Q54 157 141 176Q197 185 219 230Q164 260 85 266T-8 253Z',
 'M76 359Q180 310 277 336Q342 357 354 405Q239 449 149 423T76 359Z',
 'M562 344Q642 295 744 316Q795 326 846 361V405Q768 443 665 422T562 344Z'];
 for(const d of parklands)a+=group(path(d,'#c2c8a1'),'translate(0 3)')+path(d,'#b5c993',{stroke:'#ebe3c6','stroke-width':2.3});
 const banks=phone?[[-12,324],[69,307],[140,317],[205,349],[268,362],[326,346],[412,308]]:[[-15,295],[99,268],[208,268],[310,293],[446,315],[556,320],[684,304],[855,279]];
 const river=smoothPath(banks),rw=phone?27:34;
 a+=line(river,'#c1af8d',rw+8)+line(river,ivory,rw+5)+line(river,'#91b9a8',rw+1.6)+line(river,'url(#water)',rw);
 for(let i=0;i<banks.length-1;i++){
  const [ax,ay]=banks[i],[bx,by]=banks[i+1];
  for(let j=0;j<(phone?11:20);j++){
   const f=rand(),x=ax+(bx-ax)*f,y=ay+(by-ay)*f+(rand()-.5)*rw*.66,l=2+rand()*6;
   a+=line('M'+n(x)+' '+n(y)+'q'+n(l*.5)+' -1 '+n(l)+' -.5','#c2e7d8',.65,{opacity:.6});
  }
 }
 const links=[['time','future'],['future','signal'],['signal','knowledge'],['knowledge','ai'],['future','gameTime'],['gameTime','evp'],['evp','sunrise'],['evp','piece'],['piece','eq'],['eq','lunch'],['lunch','street'],['street','entry'],['entry','tree'],['tree','forest'],['forest','knowledge'],['entry','dinner']];
 const all={...z,...socials};
 for(const [from,to] of links){
  const p=all[from],q=all[to],dx=q.x-p.x,dy=q.y-p.y,curvature=(from.length%2?1:-1)*.13;
  const d='M'+n(p.x)+' '+n(p.y+8)+'Q'+n((p.x+q.x)/2-dy*curvature)+' '+n((p.y+q.y)/2+dx*curvature)+' '+n(q.x)+' '+n(q.y+8);
  const width=phone?5:6.2;
  a+=line(d,'#c5ba9e',width+2.2)+line(d,ivory,width)+line(d,'#ded4b7',.8,{'stroke-dasharray':'1 5'});
 }
 // Paving rings describe an open ceremonial square behind the welcome pavilion.
 const entrance=z.entry,scale=phone?1:1.3;
 a+=at(entrance.x,entrance.y+12,
  ellipse(0,0,66,22,pearl,{stroke:gold,'stroke-width':1.2})+
  layers(3,i=>ellipse(0,0,59-i*9,19-i*3,'none',{stroke:i===1?'#c3cf61':'#dac9a6','stroke-width':i===1?1.5:.8})),scale);
 const metro=phone?[[-8,209],[8,137],[28,80],[79,48],[155,32],[233,34],[320,27],[377,51],[404,98]]:
 [[-15,179],[17,115],[70,77],[149,55],[237,43],[333,34],[422,31],[513,33],[613,25],[706,25],[797,48],[855,89]];
 a+=transit(metro,phone?[158,32,-3]:[429,31,1]);
 const promenade=phone?[[375,337],[387,305],[392,257],[381,222]]:[[567,307],[611,291],[659,279],[688,253]];
 a+=transit(promenade,phone?[391,259,-83]:[623,288,-15]);
 for(const stop of [promenade[0],promenade[promenade.length-1]]){
  const [x,y]=stop;
  a+=at(x,y+6,disk(0,3,6,2.1,6,metal)+disk(0,-4,7.6,2.4,2,glass,pearl),.92);
 }
 const bridges=phone?[[92,311,-15],[271,360,10]]:[[145,265,-14],[559,320,5]];
 for(const [x,y,angle] of bridges){
  const span=phone?15:20;
  const deck=rect(-5,-span,10,span*2,pearl,{stroke:edge,'stroke-width':1})+
   line('M-6 '+(-span)+'v'+(span*2)+'m12 0v-'+(span*2),metal,2.1)+
   line('M-4 '+(-span)+'v'+(span*2),lime,.8);
  a+=group(deck,'translate('+x+' '+y+') rotate('+angle+')');
 }
 const gardens=phone?[[7,119,.72],[181,62,.7],[326,104,.67],[9,494,1.1],[153,408,.67],[338,385,.81],[359,543,.84],[82,475,.60],[175,174,.64]]:
 [[11,126,.95],[175,48,.86],[319,83,.95],[590,63,.84],[809,106,.95],[20,402,1.1],[178,376,.92],[280,320,.8],[681,338,1.0],[782,325,.87],[604,428,.83],[285,422,.87]];
 for(let i=0;i<gardens.length;i++){
  const [x,y,s]=gardens[i];
  a+=at(x,y,ellipse(0,1,21,6,'#abb78d')+tree(-7,-2,.91)+tree(5,-3,1.12,i%3===0)+tree(12,1,.79)+border(-16,5,27,.87),s);
 }
 // Layered pools and running water at the civic-side garden.
 // Perimeter terraces carry clipped hedges and flowering canopies. Leave
 // the middle of the concourse clear for the location labels and live layer.
 const terraces=phone?[[54,555,1],[333,512,.85],[39,511,.8],[285,115,.76],[8,204,.66],[362,403,.7],[118,365,.65]]:
 [[64,418,.95],[215,373,.95],[304,387,.85],[759,339,.90],[606,379,.8],[468,96,.8],[354,151,.65],[135,230,.83],[765,92,.68],[47,48,.76],[576,174,.68],[515,428,.82]];
 for(let i=0;i<terraces.length;i++){
  const [x,y,s]=terraces[i];
  const bed=path('M-17 5Q-8 -4 11 -4q8 0 9 4T4 6q-12 5-21 0Z',metal)+
   path('M-17 3Q-8 -5 11 -6q8 0 9 4T4 4q-12 5-21 0Z','#92aa76')+
   tree(-3,0,.85,i%4===0)+tree(7,-3,.67)+border(-13,5,20,.67);
  a+=at(x,y,bed,s);
 }
 const cascade=pool(0,5,22,7)+disk(0,-1,16,4,4,metal,'url(#water)')+disk(0,-7,11,3,5,metal,'url(#water)')+
   path('M-5 -5q1 5-1 9l8 1q2-6 0-10Z','#b6e6d5')+line('M-3 -5v7m3-7v8',ivory,.8);
 a+=phone?at(173,445,cascade,.76)+pool(199,182,17,7):at(534,277,cascade,.95)+pool(347,104,20,7);
 // Lime pennants share the glazing's champagne support detail.
 const standards=(x,y,width)=>{
  let v=line('M0 0v-16M'+width+' 0v-16',gold,1.3)+line('M0 -16Q'+width/2+' -7 '+width+' -16',gold,.7);
  for(let i=1;i<6;i++){const t=i/6,xx=t*width,yy=-16+18*t*(1-t);v+=path('M'+n(xx-2.3)+' '+n(yy)+'l4.6 0-1.5 5Z',i%3===0?ivory:lime);}
  return at(x,y,v);
 };
 a+=phone?standards(131,493,26)+standards(230,151,20):standards(360,360,32)+standards(469,359,32)+standards(338,117,24);
 return a;
}
function generate(kind,parts=false){
 const phone=kind==='phone',w=phone?400:840,h=phone?600:473,z=zones(kind);
 const socials=Object.fromEntries(Object.entries(socialSites[kind]).map(([id,[x,y,w,h]])=>[id,{x,y,w,h}]));
 const terrain=destinationTerrain(kind,z,socials),models=[],all={...z,...socials};
 let out=terrain;
 for(const id of [...order,...Object.keys(socials)].sort((a,b)=>all[a].y-all[b].y)){
  const a=all[id];let x=a.x,y=a.y,scale=Math.min(a.w/87,a.h/74,phone?1.13:1.45);
  if(phone&&id==='forest'){x-=9;y-=13;scale*=.83}
  if(phone&&id==='tree'){x+=8;y+=9;scale*=.85}
  if(phone&&id==='street')scale=Math.min(1.08,scale);
  if(id==='entry')scale=phone?1.27:1.49;
  if(!phone&&id==='sunrise'){scale=Math.min(1.23,scale);y+=6}
  const ground=ellipse(x+5*scale,y+17*scale,Math.min(a.w*.40,37*scale),Math.min(a.h*.17,12*scale),'#667b68',{opacity:'.15'});
  const art=expoLandmark(id),transform='translate('+n(x)+' '+n(y+6*scale)+') scale('+n(scale)+')';
  models.push({id,ground,art,transform});out+=ground+group(art,transform,{'data-landmark':id});
 }
 const light=rect(0,0,w,h,'#fff0c7',{opacity:'.018','pointer-events':'none'});out+=light;
 if(parts)return {defs,terrain,models,light,socialSites:socials};
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="DeloitteLand Future Expo theme park">'+defs+out+'</svg>';
}
if(typeof module!=='undefined')module.exports={generate,zones};
if(typeof require!=='undefined'&&typeof module!=='undefined'&&require.main===module){
 const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
 for(const kind of ['phone','wall'])fs.writeFileSync(path.join(root,'demo/shared/campus-radiant-'+kind+'.svg'),generate(kind)+'\n');
 const file=path.join(root,'demo/participant/index.html'),html=fs.readFileSync(file,'utf8'),marker=/const MAP_ART="[^"]+"/;
 if(!marker.test(html))throw Error('Participant map artwork marker missing');
 fs.writeFileSync(file,html.replace(marker,()=>`const MAP_ART="../shared/expo-4k/phone.webp"`));
 const display=path.join(root,'demo/display/index.html'),screen=fs.readFileSync(display,'utf8'),sceneMarker=/const CONSTRUCTION_ART387=[^\n]+;/;
 if(!sceneMarker.test(screen))throw Error('Projection construction artwork marker missing');
 fs.writeFileSync(display,screen.replace(sceneMarker,()=>`const CONSTRUCTION_ART387=${JSON.stringify(generate('wall',true))};`));
}
