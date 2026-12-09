/* Spaced Repetition (vereinfachter SM-2) + Fortschrittsspeicher in localStorage. */
(function () {
  const KEY = 'physio-examen-v1';
  const DAY = 864e5;
  let state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { state = {}; }
  state.cards = state.cards || {};   // cardId -> {ef, iv, due, reps, lapses}
  state.quiz = state.quiz || {};     // topicId -> {best, last, attempts}
  state.read = state.read || {};     // topicId -> timestamp
  state.wrong = state.wrong || {};   // questionId -> count
  state.settings = state.settings || { newPerDay: 30 };
  state.log = state.log || {};       // YYYY-MM-DD -> reviews
  state.wrongCards = state.wrongCards || {}; // cardId -> Zeitpunkt des letzten „Nochmal“ (Fehlerstapel)

  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function today() { return new Date().toISOString().slice(0, 10); }

  const SRS = {
    state, save, hash,
    cardId(topicId, q) { return topicId + ':' + hash(q); },
    get(id) { return state.cards[id]; },
    isDue(id, now = Date.now()) { const c = state.cards[id]; return !c || c.due <= now; },
    isNew(id) { return !state.cards[id]; },
    /* grade: 0 = nochmal, 1 = schwer, 2 = gut, 3 = leicht */
    grade(id, g) {
      const c = state.cards[id] || { ef: 2.5, iv: 0, reps: 0, lapses: 0, due: 0 };
      const q = [1, 3, 4, 5][g];
      c.ef = Math.max(1.3, c.ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
      if (g === 0) { c.reps = 0; c.lapses++; c.iv = 0; c.due = Date.now() + 60e3; }
      else {
        c.reps++;
        if (c.reps === 1) c.iv = g === 3 ? 4 : g === 1 ? 0.5 : 1;
        else if (c.reps === 2) c.iv = g === 3 ? 8 : g === 1 ? 2 : 4;
        else c.iv = Math.round(c.iv * c.ef * (g === 1 ? 0.6 : g === 3 ? 1.3 : 1) * 10) / 10;
        c.due = Date.now() + c.iv * DAY;
      }
      state.cards[id] = c;
      if (g === 0) state.wrongCards[id] = Date.now(); else if (g >= 2) delete state.wrongCards[id];
      const d = today(); state.log[d] = (state.log[d] || 0) + 1;
      save();
      return c;
    },
    /* Kenntnisstand einer Karte 0..1 */
    strength(id) { const c = state.cards[id]; if (!c) return 0; return Math.min(1, c.iv / 21); },
    markRead(topicId) { state.read[topicId] = Date.now(); save(); },
    quizResult(topicId, correct, total) {
      const r = state.quiz[topicId] || { best: 0, attempts: 0 };
      const pct = total ? correct / total : 0;
      r.best = Math.max(r.best, pct); r.last = pct; r.attempts++;
      state.quiz[topicId] = r; save();
    },
    wrong(qid, wasWrong) {
      if (wasWrong) state.wrong[qid] = (state.wrong[qid] || 0) + 1;
      else if (state.wrong[qid]) { state.wrong[qid]--; if (!state.wrong[qid]) delete state.wrong[qid]; }
      save();
    },
    dropWrong(id) { delete state.wrongCards[id]; delete state.wrong[id]; save(); },
    reviewedToday() { return state.log[today()] || 0; },
    streak() {
      let n = 0; const d = new Date();
      for (;;) { const k = d.toISOString().slice(0, 10); if (state.log[k]) { n++; d.setDate(d.getDate() - 1); } else break; }
      return n;
    },
    exportJSON() { return JSON.stringify(state); },
    importJSON(txt) {
      const s = JSON.parse(txt);
      if (!s || typeof s !== 'object' || !s.cards) throw new Error('Ungültige Datei');
      Object.keys(state).forEach(k => delete state[k]);
      Object.assign(state, s); state.wrongCards = state.wrongCards || {}; save();
    },
    reset() { Object.keys(state).forEach(k => delete state[k]); Object.assign(state, { cards: {}, quiz: {}, read: {}, wrong: {}, wrongCards: {}, settings: { newPerDay: 30 }, log: {} }); save(); }
  };
  window.SRS = SRS;
})();
