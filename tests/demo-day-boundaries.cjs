'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const d=fs.readFileSync(path.join(__dirname,'..','demo/display/index.html'),'utf8');
const art=d.slice(d.indexOf('function dayBoundaryArt401('),d.indexOf('function rotationArt391('));
const render=new Function('wallArt36',art+';return dayBoundaryArt401')('future-expo-wall.jpg');
const night=render('endday'),morning=render('day2Welcome');
for(const svg of [night,morning]){assert(svg.includes('class="journey-camera"'));assert(svg.includes('data-landmark="entry"'))}
assert(night.includes('data-day-boundary="night"'));assert(morning.includes('data-day-boundary="morning"'));
assert(night.includes('expo-4k/dusk.webp'));assert(morning.includes('expo-4k/morning.webp'));
assert(d.includes("else if(st.key==='endday'||st.key==='day2Welcome')visual=dayBoundaryArt401(st.key)"));
console.log('PASS: distinct night/morning artwork, shared entrance model, responsive frame and stage routing');
