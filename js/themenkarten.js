/* Themen-Karten: vorne nur das Thema (z. B. „Lungenkreislauf“), hinten die Stichpunkte aus dem Lerntext.
 * Wird nach allen Inhalten geladen und baut die Karteikarten aller Lernthemen aus deren Abschnitten (## / ###).
 * Ausgenommen sind deine eigenen Goodnotes-Karteikarten (ana-kk-*), die Muskeltabellen (ana-mt-*) und der Muskelmann (ana-mm-*).
 * Die bisherigen Frage-Antwort-Karten bleiben als „Detailkarten“ erhalten (Einstellung unter „Mehr“). */
(function () {
  const P = window.PHYSIO;
  const SKIP_TOPIC = /^ana-(kk|mt|mm)-/;
  const SKIP_HEAD = /^(Worum geht es|Zum Weiterlesen|So lernst du|Quellen|Inhalt)\b/i;
  const MAX = 14;

  const cleanHead = h => h.replace(/^(Vertiefung|Fließschema|Prüfungsfrage)\s*:\s*/i, m => /Fließschema/i.test(m) ? 'Fließschema: ' : '')
    .replace(/\*\*/g, '').trim();

  function sentences(p) {
    return p.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„(])/).map(s => s.trim()).filter(Boolean);
  }

  function toBullets(lines) {
    const out = []; let i = 0; let para = [];
    const flushPara = () => { if (para.length) { sentences(para.join(' ')).forEach(s => out.push('- ' + s)); para = []; } };
    while (i < lines.length) {
      let l = lines[i];
      if (!l.trim()) { flushPara(); i++; continue; }
      if (/^:::flow/.test(l)) {
        flushPara(); const title = l.replace(/^:::flow\s*/, ''); i++; let n = 1;
        if (title) out.push('- **' + title + ':**');
        while (i < lines.length && !/^:::\s*$/.test(lines[i])) {
          const s = lines[i].trim(); i++; if (!s) continue;
          const [t, ...e] = s.split('::');
          out.push('- ' + (n++) + '. **' + t.trim() + '**' + (e.join('::').trim() ? ' – ' + e.join('::').trim() : ''));
        }
        i++; continue;
      }
      if (/^!\[/.test(l)) { flushPara(); out.push(l.trim()); i++; continue; }
      if (/^\s*\|/.test(l)) {
        flushPara();
        const rows = []; while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        const head = cells(rows[0]);
        rows.slice(2).forEach(r => { const c = cells(r); out.push('- **' + c[0].replace(/\*\*/g, '') + ':** ' + c.slice(1).map((x, k) => (!x || x === '–') ? '' : (head[k + 1] && c.length > 2 ? head[k + 1].replace(/\*\*/g, '') + ': ' : '') + x).filter(Boolean).join(' · ')); });
        continue;
      }
      if (/^>/.test(l)) { flushPara(); out.push('- ' + l.replace(/^>\s*/, '')); i++; continue; }
      if (/^\s*(-|\*|\d+\.)\s/.test(l)) {
        flushPara();
        const ind = l.match(/^\s*/)[0].length;
        const txt = l.replace(/^\s*(-|\*|\d+\.)\s+/, '');
        out.push((ind >= 2 ? '- ↳ ' : '- ') + txt); i++; continue;
      }
      para.push(l.trim()); i++;
    }
    flushPara();
    const imgs = out.filter(x => x.startsWith('![')), bl = out.filter(x => !x.startsWith('!['));
    const cut = bl.length > MAX ? bl.slice(0, MAX).concat(['- *… weitere Details im Lerntext*']) : bl;
    return cut.join('\n') + (imgs.length ? '\n\n' + imgs[0] : '');
  }

  function themaCards(t) {
    const src = (t.body || '').replace(/\r/g, '');
    const parts = src.split(/^##\s+/m).slice(1);
    const cards = [];
    parts.forEach(p => {
      const [headLine, ...rest] = p.split('\n');
      const h2 = cleanHead(headLine);
      if (SKIP_HEAD.test(h2)) return;
      const body = rest.join('\n');
      const subs = body.split(/^###\s+/m);
      if (subs.length > 2) {
        if (subs[0].trim()) { const b = toBullets(subs[0].split('\n')); if (b.trim()) cards.push([h2, b]); }
        subs.slice(1).forEach(s => {
          const [h3l, ...r] = s.split('\n'); const h3 = cleanHead(h3l);
          const b = toBullets(r); if (b.trim()) cards.push([h3 + '\n\n*' + h2 + '*', b]);
        });
      } else {
        const b = toBullets(body.replace(/^###\s+(.*)$/gm, '**$1**').split('\n'));
        if (b.trim()) cards.push([h2, b]);
      }
    });
    // doppelte Vorderseiten zusammenführen
    const seen = new Map();
    cards.forEach(([q, a]) => { if (seen.has(q)) seen.set(q, seen.get(q) + '\n' + a); else seen.set(q, a); });
    return [...seen.entries()];
  }

  let detail = false;
  try { detail = !!(JSON.parse(localStorage.getItem('physio-examen-v1') || '{}').settings || {}).detailCards; } catch (e) {}
  P.topics.forEach(t => {
    if (SKIP_TOPIC.test(t.id)) return;
    const tc = themaCards(t);
    if (tc.length < 2) return;
    t.qaCards = t.cards;
    t.cards = detail ? tc.concat(t.cards) : tc;
    t.themaKarten = true;
  });
})();
