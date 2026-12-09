/* Statisches Muskelmann-Bild mit markiertem Muskel (für Bildkarten: ![…](mm:<ansicht>/<muskel-slug>)) */
window.mmSvg = function (vid, slug) {
  const MM = window.MUSKELMANN; if (!MM) return '';
  const v = MM.views.find(x => x.id === vid); const name = (MM.slugs || {})[vid + '/' + slug];
  if (!v) return '';
  let vb = `0 0 ${v.w} ${v.h}`;
  if (v.h > 600 && name) {   // Ganzkörper: auf die Körperregion des Muskels zoomen
    const xs = [], ys = [];
    v.shapes.filter(s => s[0] === name).forEach(([, d]) => { const n = d.match(/-?\d+(\.\d+)?/g).map(Number); for (let i = 0; i + 1 < n.length; i += 2) { xs.push(n[i]); ys.push(n[i + 1]); } });
    if (xs.length) {
      const cy = (Math.min(...ys) + Math.max(...ys)) / 2, hh = Math.max(320, (Math.max(...ys) - Math.min(...ys)) * 1.6);
      const y0 = Math.max(0, Math.min(v.h - hh, cy - hh / 2));
      vb = `0 ${y0.toFixed(0)} ${v.w} ${hh.toFixed(0)}`;
    }
  }
  return `<svg class="mm-static" viewBox="${vb}" role="img" aria-label="Muskelmann">` +
    v.outline.map(d => `<path class="mm-skin" d="${d}"/>`).join('') +
    v.shapes.map(([n, d]) => `<path class="mm-m${n === name ? ' sel' : ''}" d="${d}" fill-rule="evenodd"/>`).join('') + '</svg>';
};
