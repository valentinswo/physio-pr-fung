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
  topics_(subjectId, lpe) {
    return this.topics.filter(t => t.subject === subjectId && (lpe == null || t.lpe === lpe));
  }
};
