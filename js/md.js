/* Minimaler Markdown-Renderer für Lerntexte.
 * Unterstützt: ## / ### Überschriften, Absätze, Listen (- / 1.) mit Einrückung,
 * Tabellen (| a | b |), > Merkkasten, **fett**, *kursiv*, ==Markierung==,
 * Abbildungen (eigene Zeile: ![Bildunterschrift](img/datei.svg)) und Links [Text](https://…).
 */
(function () {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, '$1<em>$2</em>')
    .replace(/==(.+?)==/g, '<mark>$1</mark>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/-&gt;/g, '→').replace(/&lt;-/g, '←');

  function list(lines) {
    // lines: [{indent, ordered, text}]
    let html = '';
    const stack = [];
    for (const l of lines) {
      while (stack.length && stack[stack.length - 1].indent > l.indent) {
        html += '</li></' + stack.pop().tag + '>';
      }
      const top = stack[stack.length - 1];
      if (!top || l.indent > top.indent) {
        const tag = l.ordered ? 'ol' : 'ul';
        stack.push({ indent: l.indent, tag });
        html += '<' + tag + '><li>' + inline(l.text);
      } else {
        html += '</li><li>' + inline(l.text);
      }
    }
    while (stack.length) html += '</li></' + stack.pop().tag + '>';
    return html;
  }

  function table(rows) {
    const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
    const head = cells(rows[0]);
    const body = rows.slice(2).map(cells);
    return '<div class="table-wrap"><table><thead><tr>' + head.map(h => '<th>' + inline(h) + '</th>').join('') +
      '</tr></thead><tbody>' + body.map(r => '<tr>' + r.map((c, i) => '<td data-label="' + esc((head[i] || '').replace(/\*\*|__|`/g, '')) + '">' + inline(c) + '</td>').join('') + '</tr>').join('') +
      '</tbody></table></div>';
  }

  /* Fließschemata interaktiv machen: Schritt für Schritt aufdecken */
  window.initFlows = function (root) {
    (root || document).querySelectorAll('[data-flow]').forEach(f => {
      const steps = [...f.querySelectorAll('.flow-step')];
      const btn = f.querySelector('[data-fstep]'), all = f.querySelector('[data-fall]');
      let n = steps.length;
      const show = () => { steps.forEach((s, k) => s.classList.toggle('hid', k >= n)); btn.textContent = n >= steps.length ? 'Schritt für Schritt' : `Weiter (${n}/${steps.length})`; };
      btn.onclick = () => { n = n >= steps.length ? 1 : n + 1; show(); };
      all.onclick = () => { n = steps.length; show(); };
    });
  };

  window.md = function (src) {
    if (!src) return '';
    const lines = src.replace(/\r/g, '').split('\n');
    let out = '', i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      let m;
      if ((m = line.match(/^(#{2,4})\s+(.*)/))) {
        const lvl = m[1].length;
        const id = m[2].toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-');
        out += `<h${lvl} id="${id}">${inline(m[2])}</h${lvl}>`; i++; continue;
      }
      if ((m = line.match(/^:::flow\s*(.*)$/))) {   // Fließschema: Zeilen „Schritt :: Erläuterung“ bis „:::“
        const steps = []; i++;
        while (i < lines.length && !/^:::\s*$/.test(lines[i])) {
          const l = lines[i].trim(); i++;
          if (!l) continue;
          const [t, ...rest] = l.split('::');
          steps.push([t.trim(), rest.join('::').trim()]);
        }
        i++;
        out += `<div class="flow" data-flow><div class="flow-head"><b>${inline(m[1] || 'Fließschema')}</b><span class="flow-ctl"><button type="button" class="btn small" data-fstep>Schritt für Schritt</button><button type="button" class="btn small" data-fall>Alles zeigen</button></span></div><ol class="flow-steps">` +
          steps.map(([t, e], k) => `<li class="flow-step"><div class="flow-box"><span class="flow-n">${k + 1}</span><span class="flow-t">${inline(t)}</span></div>${e ? `<div class="flow-e">${inline(e)}</div>` : ''}</li>`).join('') + '</ol></div>';
        continue;
      }
      if ((m = line.match(/^!\[([^\]]*)\]\(mm:([\w-]+)\/([\w-]+)\)\s*$/)) && window.mmSvg) {
        out += `<figure class="abb mm">${window.mmSvg(m[2], m[3])}<figcaption>${inline(m[1])}</figcaption></figure>`;
        i++; continue;
      }
      if ((m = line.match(/^!\[([^\]]*)\]\((img\/(?:[\w-]+\/)?[\w.-]+\.(?:svg|png|jpe?g|webp))\)\s*$/))) {
        out += `<figure class="abb"><a href="${m[2]}" target="_blank" rel="noopener"><img src="${m[2]}" alt="${esc(m[1])}" loading="lazy"></a><figcaption>${inline(m[1])}<small> · antippen zum Vergrößern</small></figcaption></figure>`;
        i++; continue;
      }
      if (/^\s*\|/.test(line)) {
        const rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
        out += table(rows); continue;
      }
      if (/^>\s?/.test(line)) {
        const buf = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
        out += '<aside class="merke">' + window.md(buf.join('\n')) + '</aside>'; continue;
      }
      if (/^\s*(-|\d+\.)\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*(-|\d+\.)\s+/.test(lines[i])) {
          const mm = lines[i].match(/^(\s*)(-|\d+\.)\s+(.*)/);
          items.push({ indent: mm[1].length, ordered: mm[2] !== '-', text: mm[3] });
          i++;
        }
        out += list(items); continue;
      }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|\s*\||>|\s*(-|\d+\.)\s|!\[)/.test(lines[i])) buf.push(lines[i++]);
      out += '<p>' + inline(buf.join(' ')) + '</p>';
    }
    return out;
  };
  window.mdInline = inline;
})();
