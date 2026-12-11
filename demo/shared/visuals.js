/* V3.8.4 shared visual vocabulary; stable existing avatar identifiers. */
window.DLVisual384=(()=>{
const avatarPaths=["M5 9h14v10H5zM12 5v4M10 5h4M5 13H3M19 13h2", "M5 20V10a7 7 0 0 1 14 0v10l-4-3-3 3-3-3z", "M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h2a3 3 0 0 1 0 6h-2M7 3v2M11 3v2M15 3v2", "M4 12V5l6 4h4l6-4v7a8 8 0 1 1-16 0zM10 16l2 1 2-1", "M4 19 12 3l9 17-17-1zM7 14l11 4M11 9h.1M15 13h.1", "M7 10 5 4q3-3 5 1l2 5 2-5q2-4 5-1l-2 6a7 7 0 1 1-10 0z", "M5 16a6 6 0 1 1 10 0h5l-1-4M3 19h18M8 14a2 2 0 1 0 3-2", "M3 12q7-10 15 0l4-4v8l-4-4q-8 10-15 0zM8 12h.1", "M5 15a7 7 0 1 1 14 0zM5 15l-2 4M19 15l2 4M19 12h3M12 6v9M7 10h10", "M4 14q0-9 8-9 5 0 6 5l4 2-4 2q-1 6-8 6-6 0-6-6zM9 10h.1", "M7 4h10l2 15H5zM8 8h8M9 20v1M15 20v1", "M7 5q5-3 10 0l3 5-4 10H8L4 10zM7 5l5 5 5-5", "M6 17q-4-4 0-7t7-5q5 2 5 6t0 7q-6 4-12-1zM13 5l3-3", "M5 10q2-7 7-7t7 7v8q-7 5-14 0zM4 10h16", "M4 8q8-9 16 0v11H4zM8 8h8", "M5 12a7 7 0 1 1 14 0 7 7 0 0 1-14 0zM10 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0z", "M4 8h16l-2 13H6zM3 8l3-4h12l3 4M8 10v8M12 10v8M16 10v8", "M8 10q0-6 4-8 4 2 4 8l4 6-5-1-3 7-3-7-5 1zM10 9h4", "M3 12q1-4 9-4t9 4q-1 5-9 5t-9-5zM8 8q0-6 4-6t4 6M6 19l-1 2M18 19l1 2", "M17 3a9 9 0 1 0 4 14 10 10 0 0 1-4-14z", "M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2", "M4 18a4 4 0 0 1 0-8 6 6 0 0 1 12-1 5 5 0 0 1 2 9z", "M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z", "M8 21h8M12 21V6a2 2 0 0 1 4 0v7h2V9a2 2 0 0 1 4 0v5q0 4-6 4M12 13H8V8a2 2 0 0 0-4 0v5q0 4 8 4", "M12 20v-8M12 15Q3 15 4 6q8 0 8 9M12 12q0-8 8-8 1 9-8 8", "M5 13a7 7 0 1 1 14 0zM10 13h4l2 8H8z", "M4 13v-2a8 8 0 0 1 16 0v2M4 11h4v8H4zM16 11h4v8h-4z", "M4 7h16v12H4zM8 7l2-3h4l2 3M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0", "M7 6h10a5 5 0 0 1 4 9l-2 3-5-4h-4l-5 4-2-3a5 5 0 0 1 4-9zM7 9v5M4.5 11.5h5M16 10h.1M19 13h.1", "M5 6h5v4q3-3 5 0V6h4v6q4-2 4 2t-4 2v4H5v-5q-4 2-4-2t4-2z"];
avatarPaths.push(...["M4 14Q4 5 12 5T20 14L18 20H6zM8 5V2M16 5V2", "M3 13L7 5h10l4 8-4 7H7zM8 9h8", "M4 8h16v12H4zM4 8q8-9 16 0M8 13h8M8 16h8", "M5 6h14l-3 14H8zM7 6l2-4h6l2 4M9 11h6", "M4 13q3-9 8-9t8 9l-3 7H7zM8 8l8 8", "M5 6h14v13H5zM8 6V3h8v3M8 10h8M8 15h8", "M4 12q8-16 16 0v8H4zM8 14h8M9 20v2M15 20v2", "M4 19V9q8-10 16 0v10zM7 12h10M12 9v6", "M5 8l7-5 7 5v11H5zM8 19v-6h8v6", "M12 3 20 8v9l-8 5-8-5V8zM4 8l8 5 8-5M12 13v9", "M4 6h16v14H4zM8 6V3h8v3M8 12h8M8 16h5", "M7 5q-5 4-3 11t8 5q9-2 8-9T12 4zM8 9q4-4 7 1", "M6 4h12v8l-6 9-6-9zM10 9h4", "M4 13h16v5H4zM8 13V6h8v7M6 18v3M18 18v3", "M5 15q0-8 7-12 7 4 7 12l-7 6zM9 13h6", "M3 9h18v9H3zM6 9V5h12v4M7 13h10", "M6 4h12v16H6zM9 8h6M9 12h6M9 16h6", "M4 9h16l-2 12H6zM8 9V5q4-5 8 0v4", "M3 12 12 4l9 8v8H3zM7 16h10", "M12 4q10 1 8 11-2 7-8 7-6 0-8-7Q2 5 12 4zM12 4v-2", "M4 7h16v13H4zM8 7V3M16 7V3M8 13h8", "M5 10q7-12 14 0l-2 10H7zM9 14h6", "M4 6h16l-2 13H6zM8 10l8 5m0-5-8 5", "M3 12q5-10 9-6 4-4 9 6l-9 10z", "M3 12q9-16 18 0-9 16-18 0zM12 8v8", "M4 5h16v14H4zM8 8h8M8 12h8M8 16h3", "M5 17V7l7-4 7 4v10l-7 5zM9 8h6v9H9z", "M4 9q8-8 16 0v10H4zM7 9l5-5 5 5M8 14h8", "M4 11h16v9H4zM6 11V7l6-4 6 4v4", "M3 13q1-6 9-6t9 6l-3 6H6zM8 7V3M16 7V3"]);
// Enamel shells, glazed visors and small lapel emblems echo the Expo architecture.
// Existing identities retain their original emblem, colour, accessory and expression slots.
const finishes = [
 ['#a9d963','#568659','#d8edaf'], ['#64c5c2','#337e85','#baebe1'],
 ['#efbb68','#a77947','#ffdf9c'], ['#8caee2','#536ea3','#d3e4fa'],
 ['#e3a29d','#a86775','#f8d0c4'], ['#9bbba7','#588473','#d4e7d7']
];
const shells = [
 'M5.5 18Q5 9 12 8L25 7Q33 7 35 16L34 23Q32 29 21 29Q8 30 6 24Z',
 'M6 20Q6 11 11 8Q17 4 24 6Q32 7 34 16Q38 25 31 28Q25 30 20 27Q14 30 9 27Q5 25 6 20Z',
 'M5 16Q5 9 12 8L28 8Q35 9 35 16L33 24Q30 29 20 29Q10 29 7 25Z',
 'M6 19L6 5Q6 3 9 5L15 10Q20 8 25 10L32 4Q34 3 34 6L34 21Q32 29 21 29Q8 29 6 23Z',
 'M6 20L14 8Q20 0 25 8L34 19Q38 26 31 28Q20 31 9 28Q2 26 6 20Z',
 'M7 18Q6 12 12 10L10 5Q9 1 12 1Q16 2 18 9L22 9Q25 1 28 2Q31 3 27 11Q34 13 34 21Q34 29 21 29Q7 29 7 23Z',
 'M5 21Q7 16 11 16Q9 11 13 7Q18 2 24 6Q29 6 31 13Q36 16 35 23Q33 29 22 29L12 28Q5 28 5 21Z',
 'M5 19Q8 9 18 8Q26 7 30 12L35 8Q37 7 36 11L35 20Q37 24 34 24L30 22Q25 29 17 29Q7 28 5 22Z',
 'M4 21Q5 11 12 8Q22 3 30 11Q35 15 36 22L34 25L29 25Q26 29 20 29Q14 29 10 25L6 25Z',
 'M6 20Q5 10 13 8Q20 4 28 9Q32 11 33 16L37 19Q38 20 33 22Q30 29 21 29Q7 29 6 23Z'
];
const silhouettes=[0,1,2,3,4,5,6,7,8,9,0,4,6,8,2,1,2,4,8,1,4,6,4,5,5,8,0,2,3,9,
 0,4,2,2,8,0,5,1,4,2,0,6,4,8,9,2,0,5,8,1,2,4,2,3,7,0,4,8,2,8];
const trims=[
 '<path d="m21 6 2-4 2 4" fill="#a5c773" stroke="#445c50" stroke-width=".8"/><circle cx="23" cy="2" r="1.3" fill="#e9f9c5"/>',
 '<path d="M7 17Q5 10 10 7" fill="none" stroke="#51696a" stroke-width="1.4"/><rect x="4.2" y="15" width="4" height="7" rx="2" fill="#8cc6c3" stroke="#46676b" stroke-width=".9"/>',
 '<path d="m26 8 4-5 2 1-2 5" fill="#ffc583" stroke="#816b51" stroke-width=".8"/>',
 '<path d="M16 8Q10 8 10 3Q16 2 18 8M18 8Q18 2 23 2Q24 7 18 9" fill="#a2ce7d" stroke="#5c805b" stroke-width=".8"/>'
];
const eyes=[
 '<ellipse cx="14.4" cy="18.3" rx="1.65" ry="2.2"/><ellipse cx="24.3" cy="17.4" rx="1.65" ry="2.2"/>',
 '<ellipse cx="14.4" cy="18.3" rx="1.65" ry="2.2"/><path d="M22.1 18.3q1.8-3.4 4.3-.6" fill="none" stroke="#e5fff4" stroke-width="1.7" stroke-linecap="round"/>',
 '<path d="M12.4 19q1.7-3.8 4.1-.5m5.8-.5q1.7-3.8 4.1-.5" fill="none" stroke="#e5fff4" stroke-width="1.65" stroke-linecap="round"/>'
];
function avatarFigure(id){
 const k=id%avatarPaths.length,variant=Math.floor(id/avatarPaths.length);
 const [enamel,shadow,light]=finishes[(variant%6+k)%6];
 const trim=Math.floor(variant/6)%4,face=Math.floor(variant/24)%3;
 const shell=shells[silhouettes[k]];
 return '<ellipse cx="20.6" cy="36.1" rx="12.1" ry="2" fill="#193e40" opacity=".24"/>'+
  '<g stroke="#34534f" stroke-linejoin="round" stroke-linecap="round">'+
  '<path d="M10 29q-2.3 0-3.1 3.4l1.7 1.4 4.6-3.4m15-1.8q1.9-2.3 4.6-2.5l1.2 1.5-4.8 4" fill="'+enamel+'" stroke-width=".95"/>'+
  '<path d="m13 32-1.3 2.8q-1.8 2.5 3.7 2.1l3-.8.5-3.8m4.1-.9.7 3.9q.3 2.4 5.2 1.5l1.2-1-2.2-4.2" fill="'+shadow+'" stroke-width="1"/>'+
  '<path d="M12.5 25q6.6-2.7 14.8-1l2 7q.6 2.6-3.1 3.3l-11.6.7q-3.5 0-3.4-2.9Z" fill="'+enamel+'" stroke-width="1"/>'+
  '<path d="M12.8 29q6.4 1.9 15.6-1.2l.4 2.4q-8.5 3.4-16.5 1.3Z" fill="#faf4dc" stroke="none"/>'+
  '<path d="'+shell+'" fill="'+shadow+'" stroke-width="1.1"/>'+
  '<path d="'+shell+'" transform="translate(.5 -.15) scale(.965 .935)" fill="'+light+'" stroke="none"/>'+
  '<path d="M8.4 17q.9-3 6.6-3.8l11.3-1.4q4.4-.5 5.5 3.2 1.7 6.6-2.5 8.7-8.8 4.1-17.3 1.2-4.9-1.8-3.6-7.9Z" fill="#294e53" stroke-width=".85"/>'+
  '<path d="M9.7 17.7q1-2.7 5.5-3.2l10.9-1.4q3.4-.3 4.3 2.2-12.4-.9-20.7 5.3z" fill="#54878a" stroke="none"/>'+
  '<path d="M10 14q4.6-3.8 14.1-3.6" fill="none" stroke="#fffdf0" stroke-width="1.4"/>'+
  '<g fill="#e5fff4" stroke="none">'+eyes[face]+'</g>'+
  '<path d="M18 21.7q1.6 1.6 3.3-.3" fill="none" stroke="#a9e7d9" stroke-width="1"/>'+
  '</g>'+trims[trim]+
  '<g transform="translate(16.4 27.2) scale(.3)" fill="'+shadow+'" stroke="#31534e" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+avatarPaths[k]+'"/></g>';
}
function validAvatarId(id){
 return Number.isInteger(id)&&id>=0&&id<avatarPaths.length*72?id:2;
}
function avatarArt(i){
 const id=validAvatarId(i);
 return '<svg class="avatar-art" viewBox="0 0 40 40" aria-hidden="true"><rect x=".6" y=".6" width="38.8" height="38.8" rx="10" fill="#dce7da" stroke="#9db1a0" stroke-width=".8"/><path d="M2 29.5q18-11 36-5.8" fill="none" stroke="#fffdf4" stroke-width="1.1"/>'+avatarFigure(id)+'</svg>';
}
// Map markers provide their own group and interaction rings around the silhouette.
function mapAvatar(id,x,y,size){
 if(![x,y,size].every(Number.isFinite)||size<=0)return '';
 return '<svg x="'+(x-size/2)+'" y="'+(y-size/2)+'" width="'+size+'" height="'+size+'" viewBox="0 0 40 40" aria-hidden="true" pointer-events="none">'+avatarFigure(validAvatarId(id))+'</svg>';
}
const wallArt36='../shared/expo-4k/wall.webp';
const wallZones36={"time":"65,91 67,23 77,21 86,0 98,9 102,49 149,59 153,89 112,102","castle":"644,94 646,41 659,23 670,58 682,45 691,60 699,18 709,5 721,45 730,24 743,0 753,29 770,12 787,52 797,48 809,33 818,58 819,96 741,109 687,103","future":"99,171 102,127 120,99 151,85 181,86 207,106 221,145 217,170 200,196 210,221 189,236 111,232 114,211 131,198","future01":"25,183 45,180 51,188 73,188 88,197 80,215 27,217","future02":"31,131 48,97 85,104 90,134 98,149 93,168 31,171","future03":"229,139 231,97 241,82 260,70 282,77 295,99 297,130 279,143","future04":"239,147 280,126 308,128 332,142 333,166 350,168 350,182 245,183","future05":"211,227 252,203 270,193 296,202 331,223 331,251 289,263 213,255","evp":"444,179 470,127 497,83 550,51 578,82 587,64 603,51 622,55 633,69 625,96 613,110 643,145 632,178 589,192 546,170 495,198 451,198","evp01":"699,176 713,150 741,142 770,139 787,145 793,154 816,161 833,177 834,202 803,215 702,203","evp02":"597,207 633,185 665,184 681,194 693,192 728,202 730,231 698,245 599,233","evp03":"594,292 607,260 638,248 662,236 671,244 675,274 685,260 695,287 700,303 687,325 635,318 603,307","evp04":"688,270 714,247 741,221 750,208 762,235 791,246 812,264 821,279 797,289 708,289","forest":"0,218 41,224 77,245 90,274 126,286 134,323 99,341 53,324 11,350 0,346","forest01":"20,350 48,330 72,329 96,347 132,344 154,331 187,341 195,356 175,373 167,387 118,394 56,381 22,369","street":"354,255 376,246 370,239 384,230 362,222 385,213 400,201 412,198 424,207 444,216 426,230 445,239 433,247 453,254 451,281 413,293 364,279","entry":"258,391 292,379 328,374 333,360 346,354 358,374 378,369 383,351 401,341 422,316 436,345 460,354 469,373 487,375 502,355 515,355 528,376 574,378 603,389 601,430 546,444 498,430 455,440 390,432 348,445 269,437"};
const wallKeys36={"entry":"entry","time":"time","street":"street","evp":"evp","future":"future","forest":"forest","piece":"evp01","tree":"forest01","signal":"future03","knowledge":"future04","eq":"evp02","ai":"future05","sunrise":"castle"};
Object.assign(wallKeys36,{gameTime:'gameTime',lunch:'lunch',dinner:'dinner'});
Object.assign(wallZones36,{gameTime:'340,45 444,45 444,115 340,115',lunch:'489,193.5 575,193.5 575,258.5 489,258.5',dinner:'677.5,340 792.5,340 792.5,420 677.5,420'});

const wallBounds36=id=>{const pts=wallZones36[wallKeys36[id]||id].split(' ').map(p=>p.split(',').map(Number)),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
function wallCrop36(id){const [l,t,r,b]=wallBounds36(id);let w=Math.max(200,(r-l)*1.32,(b-t)*1.65),h=w*.75;w=Math.min(630,w);h=Math.min(473,h);return [Math.max(0,Math.min(840-w,(l+r-w)/2)),Math.max(0,Math.min(473-h,(t+b-h)/2)),w,h].map(v=>Math.round(v*10)/10).join(' ')}

function portrait(id){
 const camera=typeof expoCameras!=='undefined'&&expoCameras[id];
 if(camera)return '<svg class="atlas-portrait384" viewBox="0 0 1440 810" aria-hidden="true"><image href="'+camera.phone+'" width="1440" height="810"/></svg>';
if(!wallKeys36[id])return '';return '<svg class="atlas-portrait384" viewBox="'+wallCrop36(id)+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><image href="'+wallArt36+'" width="840" height="473" preserveAspectRatio="xMidYMid meet"/></svg>'}

function avatarGroup(ids=[0,8,15]){return '<div class="avatar-group384" aria-hidden="true">'+ids.map(avatarArt).join('')+'</div>'}
function diceArt(){return '<svg class="dice-art384" viewBox="0 0 600 220" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><ellipse cx="300" cy="193" rx="230" ry="15" fill="#132b27" opacity=".7"/><g stroke="#263d39" stroke-width="3"><rect x="110" y="28" width="155" height="155" rx="24" fill="#d9e6bc"/><rect x="335" y="28" width="155" height="155" rx="24" fill="#cce9e9"/><path d="M123 42h125M348 42h125" stroke="#fff0d5" stroke-width="4" stroke-linecap="round"/></g><g fill="#366b55"><circle cx="145" cy="63" r="10"/><circle cx="230" cy="148" r="10"/><circle cx="187.5" cy="105.5" r="10"/></g><g fill="#366f82"><circle cx="370" cy="63" r="10"/><circle cx="455" cy="63" r="10"/><circle cx="370" cy="148" r="10"/><circle cx="455" cy="148" r="10"/><circle cx="412.5" cy="105.5" r="10"/></g><path d="M280 105h40" stroke="#f2dfb2" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/></svg>'}
return Object.freeze({avatarArt,mapAvatar,count:avatarPaths.length*6*4*3,avatarGroup,diceArt,portrait});
})();
