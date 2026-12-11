// Slow pickup as the heavy fabric takes tension, then a cushioned stop.
function curtainAperture(progress) {
  const t = Math.max(0, Math.min(1, Number(progress) || 0));
  return t * t * t * (4 - 3 * t);
}

// Each of the twelve strips retains its section of the original velvet photograph.
function gatherOpeningCloth(panel, progress, mirrored) {
  const count = 12;
  if (!panel.childElementCount) {
    for (let i = 0; i < count; i++) {
      const strip = document.createElement('span');
      strip.className = 'velvet-strip';
      strip.style.backgroundPositionX = (100 * i / (count - 1)) + '%';
      panel.appendChild(strip);
    }
  }
  const aperture = curtainAperture(progress);
  const bunch = 0.64 * Math.sin(Math.PI * aperture) + 0.27 * aperture;
  let left = 0;
  Array.from(panel.children).forEach((strip, i) => {
    const u = (i + 1) / count;
    const wave = Math.sin(i * 2.4) * 0.014 * aperture * Math.sin(Math.PI * u);
    const right = u * (1 - bunch * (1 - u)) + wave;
    strip.style.left = (100 * (mirrored ? 1 - right : left)) + '%';
    strip.style.width = (100 * (right - left) + 0.035) + '%';
    strip.style.setProperty('--depth', 0.29 + 0.54 * aperture + 0.11 * Math.sin(i * 2.4));
    left = right;
  });
}
