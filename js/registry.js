/* Zentrales Register für alle Lerninhalte.
 * Inhaltsdateien rufen PHYSIO.subject(...) bzw. PHYSIO.topic(...) auf.
 */
window.PHYSIO = {
  subjects: [],
  topics: [],
  subject(s) { this.subjects.push(s); },
  topic(t) {
    if (this.topics.some(x => x.id === t.id)) {
      console.warn('Doppelte Themen-ID:', t.id);
      return;
    }
    t.cards = t.cards || [];
    t.quiz = t.quiz || [];
    t.oral = t.oral || [];
    this.topics.push(t);
  },
  /* Ergänzt ein vorhandenes Thema um Unterrichtsinhalte (Text, Karten, Quiz, mündliche Fragen). */
  extend(id, x) {
    const t = this.topics.find(t => t.id === id);
    if (!t) { console.warn('extend: Thema fehlt', id); return; }
    if (x.body) t.body += '\n' + x.body;
    if (x.focus) t.focus = x.focus;
    ['cards', 'quiz', 'oral'].forEach(k => { if (x[k]) t[k] = t[k].concat(x[k]); });
    if (x.sources) t.sources = (t.sources ? t.sources + ' ' : '') + x.sources;
  },
  topics_(subjectId, lpe) {
    return this.topics.filter(t => t.subject === subjectId && (lpe == null || t.lpe === lpe));
  }
};
