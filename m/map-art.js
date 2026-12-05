// Re-illustrate the same source pixels so every landmark keeps its registered footprint.
const campusArtwork = new WeakMap();

function installMapArt(svg, style = 'modern') {
  const scene = svg.querySelector('#scene');
  if (!scene) return;
  let art = campusArtwork.get(scene);
  if (!art) {
    const source = scene.getAttribute('href');
    art = { source, rendered: new Map(), requested: null };
    campusArtwork.set(scene, art);
  }
  if (!['ancient', 'techno', 'future'].includes(style)) style = 'modern';
  if (art.requested === style) return;
  art.requested = style;
  if (style === 'modern') {
    scene.setAttribute('href', art.source);
    return;
  }
  if (!art.rendered.has(style)) {
    art.rendered.set(style, drawCampusEdition(art.source, style));
  }
  return art.rendered.get(style).then(url => {
    if (art.requested === style) scene.setAttribute('href', url);
  }).catch(() => {
    art.rendered.delete(style);
    if (art.requested === style) {
      art.requested = null;
      scene.setAttribute('href', art.source);
    }
  });
}

async function drawCampusEdition(source, style) {
  const image = new Image();
  image.src = source;
  await image.decode();
  const canvas = document.createElement('canvas');
  const w = canvas.width = image.naturalWidth;
  const h = canvas.height = image.naturalHeight;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  ctx.drawImage(image, 0, 0);
  const frame = ctx.getImageData(0, 0, w, h);
  const pixels = frame.data;
  const tone = new Uint8Array(w*h);
  for (let i=0; i<tone.length; i++) {
    const k=i*4;
    tone[i]=Math.round(.23*pixels[k]+.65*pixels[k+1]+.12*pixels[k+2]);
  }
  // Wide-area relief and fine ink lines come from the artwork's own light and shadow.
  const clamp = x => Math.max(0, Math.min(1, x));
  for (let y=0; y<h; y++) {
    const row=y*w, above=Math.max(0,y-1)*w, below=Math.min(h-1,y+1)*w;
    for (let x=0; x<w; x++) {
      const i=row+x, k=i*4, t=tone[i]/255;
      const edge=clamp((Math.abs(tone[row+Math.min(w-1,x+1)]-tone[row+Math.max(0,x-1)])+
                        Math.abs(tone[below+x]-tone[above+x]))/94);
      const green=clamp((pixels[k+1]-pixels[k+2])/78);
      const water=clamp((pixels[k+2]-pixels[k])/58);
      let r,g,b;
      if (style==='ancient') {
        // Hand-tinted copperplate: etched slopes, sage washes, and warm rag paper.
        const hatch=(x+2*y+Math.floor(t*4))%9===0 ? (1-t)*.22 : 0;
        const ink=clamp((1-t)**1.65*.85 + edge*.65 + hatch);
        const grain=((x*17+y*31+(x*y)%47)%19-9)*.35;
        r=239-ink*167-green*34-water*48+grain;
        g=225-ink*147-green*12-water*16+grain;
        b=185-ink*131-green*35-water*2+grain;
      } else if (style==='techno') {
        // Architectural blueprint with fine drafting grid and lime survey highlights.
        const grid=x%64===0 || y%64===0 ? 8 : 0;
        const line=clamp(edge*1.3);
        const lime=green*line;
        r=10+t*19+line*74+lime*44+grid;
        g=28+t*40+line*145+lime*21+grid;
        b=40+t*48+line*126-lime*122+grid;
      } else {
        // Architectural model under cool exhibition lighting, with luminous cut edges.
        const facet=Math.round(t*11)/11;
        const shade=clamp((facet-.12)*1.25);
        const glow=edge*(1-t);
        r=13+shade*196+green*20-water*19+glow*31;
        g=31+shade*184+green*29+water*10+glow*61;
        b=46+shade*170-green*109+water*26+glow*55;
      }
      pixels[k]=r; pixels[k+1]=g; pixels[k+2]=b;
    }
  }
  ctx.putImageData(frame,0,0);
  return canvas.toDataURL('image/webp',.94);
}
