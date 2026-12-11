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
  const aperture = Math.pow(progress, 1.35 * 1.65);
  const bunch = 0.72 * Math.sin(Math.PI * aperture);
  let left = 0;
  Array.from(panel.children).forEach((strip, i) => {
    const u = (i + 1) / count;
    const right = u * (1 - bunch * (1 - u));
    strip.style.left = (100 * (mirrored ? 1 - right : left)) + '%';
    strip.style.width = (100 * (right - left) + 0.035) + '%';
    strip.style.setProperty('--depth', 1 - Math.min(1, (1 - aperture) * count * (right - left)));
    left = right;
  });
}
