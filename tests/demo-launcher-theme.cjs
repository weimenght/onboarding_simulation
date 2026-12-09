'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const h=fs.readFileSync(path.join(__dirname,'../demo/index.html'),'utf8');
const script=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
function boot(saved,blocked=false){let store=saved,ready,change,select={value:'',addEventListener:(name,fn)=>{assert.equal(name,'change');change=fn}},root={dataset:{}};
const doc={documentElement:root,addEventListener:(name,fn)=>{assert.equal(name,'DOMContentLoaded');ready=fn},getElementById:()=>select};
const storage={getItem:()=>{if(blocked)throw Error('blocked');return store},setItem:(key,v)=>{if(blocked)throw Error('blocked');assert.equal(key,'dl-launch-theme-v1');store=v}};
new Function('document','localStorage',script)(doc,storage);ready();return {root,select,choose:v=>{select.value=v;change()},saved:()=>store}}
for(const x of [null,'bad','system','day','night']){const b=boot(x);assert.equal(b.root.dataset.launchTheme,['day','night'].includes(x)?x:'system');assert.equal(b.select.value,b.root.dataset.launchTheme)}
const b=boot('day');b.choose('night');assert.equal(b.root.dataset.launchTheme,'night');assert.equal(b.saved(),'night');b.choose('system');assert.equal(b.saved(),'system');b.choose('invalid');assert.equal(b.root.dataset.launchTheme,'system');
const blocked=boot(null,true);blocked.choose('day');assert.equal(blocked.root.dataset.launchTheme,'day');
assert(h.includes('@media(prefers-color-scheme:dark)'));for(const route of ['admin/?role=admin','admin/?role=host','display/','participant/'])assert(h.includes('href="'+route+'"'));
console.log('PASS: launcher system default, saved preference, manual switching, storage denial and unchanged routes');
