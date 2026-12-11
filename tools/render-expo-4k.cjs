// Run with Node and sharp available. Export the approved Future Expo illustrations at projection and handset delivery sizes.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const shared = path.join(__dirname, '../demo/shared');
const out = path.join(shared, 'expo-4k');
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

async function render(source, box, width, height, file) {
  const prefix = source==='wall'||source==='phone'?'future-expo-':'expo-';
  const input = sharp(path.join(shared,prefix+source+'.jpg'));
  if(box){
    const {width:sw,height:sh}=await input.metadata();
    const [x,y,w,h]=box;
    const left=Math.round(x*sw/840),top=Math.round(y*sh/473);
    input.extract({left,top,width:Math.min(sw-left,Math.round(w*sw/840)),height:Math.min(sh-top,Math.round(h*sh/473))});
  }
  await input.resize(width,height,{fit:'cover',kernel:'lanczos3'})
    .sharpen({sigma:0.7,m1:0.55,m2:1.05})
    .webp({quality:93,effort:3,smartSubsample:true}).toFile(path.join(out,file+'.webp'));
}

async function main() {
  await fs.mkdir(out,{recursive:true});
  // Landmark transforms supply established interaction coordinates only.
  const atlas = await fs.readFile(path.join(shared,'future-expo-4k-wall.svg'),'utf8');
  await render('wall',null,3840,2160,'wall');
  await render('phone',null,1600,2400,'phone');
  const cameras = {};
  for(const tag of atlas.match(/<g\b[^>]*data-landmark="[^"]+"[^>]*>/g)||[]) {
    const id = tag.match(/data-landmark="([^"]+)"/)[1];
    const tr = tag.match(/translate\(([-.\d]+)[ ,]+([-.\d]+)\)\s*scale\(([-.\d]+)\)/);
    if(!tr || cameras[id])continue;
    const [cx,cy,scale] = tr.slice(1).map(Number);
    const w=clamp(360*scale,355,590),h=w*9/16;
    const x=clamp(cx-w*.52,0,840-w),y=clamp(cy-h*.54,0,473-h);
    const box=[x,y,w,h];
    await render('wall',box,3840,2160,id);
    await render('wall',box,1440,810,id+'-phone');
    cameras[id]={x:Math.round((cx-x)/w*960),y:Math.round((cy-y)/h*540),wall:'../shared/expo-4k/'+id+'.webp',phone:'../shared/expo-4k/'+id+'-phone.webp'};
  }
  if(Object.keys(cameras).length!==16)throw Error('Expected 16 named landmark cameras');
  for(const [id,box] of Object.entries({dusk:[155,156,535,317],morning:[215,190,430,283]})) {
    await render('wall',box,3840,2160,id);
  }
  for(const id of ['check-in','team-terrace']){
    await render(id,null,3840,2160,id);
    await render(id,null,1440,810,id+'-phone');
  }
  await fs.writeFile(path.join(shared,'expo-cameras.js'),'const expoCameras = '+JSON.stringify(cameras,null,2)+';\n');
}
main().catch(e=>{console.error(e);process.exitCode=1});
