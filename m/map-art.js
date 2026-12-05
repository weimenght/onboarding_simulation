// The ground and every clipped landmark reference this one registered image.
function installMapArt(svg, style) {
  if (svg.dataset.requestedStyle === style) return;
  svg.dataset.requestedStyle = style;
  const scene = svg.querySelector('#scene');
  const original = svg._originalArtwork ||= scene.getAttribute('href');
  const layout = mode === 'participant' ? 'phone' : 'wall';
  const source = style === 'modern' ? original :
    new URL('campus-' + layout + '-' + style + '.webp', svg.ownerDocument.baseURI).href;
  const image = new Image();
  image.onload = () => {
    if (svg.dataset.requestedStyle !== style) return;
    scene.setAttribute('href', source);
    svg.dataset.artStyle = style;
  };
  image.onerror = () => {
    if (svg.dataset.requestedStyle === style) delete svg.dataset.requestedStyle;
  };
  image.src = source;
}
