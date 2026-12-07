/* Physio Examen Sachsen – App-Logik (Hash-Router, keine Abhängigkeiten) */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const view = $('#view');
  const P = window.PHYSIO;
  const h = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const subjectOf = id => P.subjects.find(s => s.id === id);
  const topicOf = id => P.topics.find(t => t.id === id);
  const EXAM_LABEL = { 'schriftlich': 'S', 'mündlich': 'M', 'praktisch': 'P' };

  /* ---------- Daten-Helfer ---------- */
  function cardsOf(topics) {
    const out = [];
    topics.forEach(t => t.cards.forEach(([q, a]) => out.push({ id: SRS.cardId(t.id, q), q, a, topic: t })));
    return out;
  }
  function quizOf(topics) {
    const out = [];
    topics.forEach(t => t.quiz.forEach(x => out.push(Object.assign({ id: t.id + ':' + SRS.hash(x.q), topic: t }, x))));
    return out;
  }
  function oralOf(topics) {
    const out = [];
    topics.forEach(t => t.oral.forEach(x => out.push(Object.assign({ id: t.id + ':o:' + SRS.hash(x.q), topic: t }, x))));
    return out;
  }
  const GROUP_LABEL = { anatomie: 'Anatomie gesamt (alle 4 Anatomiefächer)' };
  function scopeTopics(scope) {
    if (!scope || scope === 'alle') return P.topics;
    if (scope.startsWith('fach:')) { const [, sid, lpe] = scope.split(':'); return P.topics_(sid, lpe ? +lpe : null); }
    if (scope.startsWith('gruppe:')) { const g = scope.slice(7); return P.topics.filter(t => (subjectOf(t.subject) || {}).group === g); }
    const t = topicOf(scope); return t ? [t] : [];
  }
  function scopeLabel(scope) {
    if (!scope || scope === 'alle') return 'Alle Fächer';
    if (scope.startsWith('fach:')) {
      const [, sid, lpe] = scope.split(':'); const s = subjectOf(sid);
      return s.title + (lpe ? ' · LPE ' + lpe : '');
    }
    if (scope.startsWith('gruppe:')) return GROUP_LABEL[scope.slice(7)] || scope.slice(7);
    const t = topicOf(scope); return t ? t.title : '';
  }
  function topicProgress(t) {
    const ids = t.cards.map(([q]) => SRS.cardId(t.id, q));
    const cardPct = ids.length ? ids.reduce((s, id) => s + SRS.strength(id), 0) / ids.length : 0;
    const qz = SRS.state.quiz[t.id];
    const quizPct = qz ? qz.best : 0;
    const read = SRS.state.read[t.id] ? 1 : 0;
    return Math.round((read * 0.15 + cardPct * 0.55 + quizPct * 0.30) * 100);
  }
  function dueCount(topics) { return cardsOf(topics).filter(c => !SRS.isNew(c.id) && SRS.isDue(c.id)).length; }
  function bar(pct) { return `<div class="bar"><span style="width:${pct}%"></span></div>`; }

  /* ---------- Router ---------- */
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  let cleanup = null;
  function render() {
    if (cleanup) { cleanup(); cleanup = null; }
    const hash = decodeURIComponent(location.hash.slice(1) || '/');
    const [path, query] = hash.split('?');
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (m) {
        const params = new URLSearchParams(query || '');
        view.innerHTML = '';
        fn(m.slice(1), params);
        view.focus({ preventScroll: true });
        window.scrollTo(0, 0);
        document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === tabFor(path)));
        $('#backBtn').hidden = path === '/';
        return;
      }
    }
    location.hash = '#/';
  }
  function tabFor(p) {
    if (p.startsWith('/wiederholen') || p.startsWith('/karten')) return 'review';
    if (p.startsWith('/pruefung') || p.startsWith('/quiz') || p.startsWith('/muendlich')) return 'exam';
    if (p.startsWith('/einstellungen')) return 'settings';
    return 'home';
  }
  window.addEventListener('hashchange', render);
  $('#backBtn').addEventListener('click', () => history.length > 1 ? history.back() : (location.hash = '#/'));
  $('#searchBtn').addEventListener('click', () => location.hash = '#/suche');

  /* ---------- Start ---------- */
  route(/^\/$/, () => {
    const due = dueCount(P.topics);
    const total = cardsOf(P.topics).length;
    const learned = cardsOf(P.topics).filter(c => !SRS.isNew(c.id)).length;
    const streak = SRS.streak();
    view.innerHTML = `
      <section class="hero">
        <h1>Hallo! 👋</h1>
        <p>Dein Lernstand für die staatliche Prüfung Physiotherapie in Sachsen.</p>
        <div class="stats">
          <div><b>${due}</b><span>fällig</span></div>
          <div><b>${learned}/${total}</b><span>Karten gelernt</span></div>
          <div><b>${streak}</b><span>Tage Serie</span></div>
        </div>
        <div class="row">
          <a class="btn primary" href="#/wiederholen">${due ? due + ' Karten wiederholen' : 'Neue Karten lernen'}</a>
          <a class="btn" href="#/pruefung">Prüfung üben</a>
        </div>
      </section>
      <h2 class="section-title">Fächer</h2>
      <div class="grid">
        ${P.subjects.map(s => {
          const ts = P.topics_(s.id);
          const pct = ts.length ? Math.round(ts.reduce((a, t) => a + topicProgress(t), 0) / ts.length) : 0;
          return `<a class="tile ${ts.length ? '' : 'empty'}" href="#/fach/${s.id}">
            <div class="tile-icon">${s.icon}</div>
            <div class="tile-body">
              <strong>${h(s.title)}</strong>
              <small>${ts.length ? ts.length + ' Themen' : 'Inhalte folgen'} ${s.exam.map(e => `<i class="pill pill-${e}">${EXAM_LABEL[e]}</i>`).join('')}</small>
              ${ts.length ? bar(pct) : ''}
            </div></a>`;
        }).join('')}
      </div>
      <p class="legend"><i class="pill pill-schriftlich">S</i> schriftlich · <i class="pill pill-mündlich">M</i> mündlich · <i class="pill pill-praktisch">P</i> praktisch (PhysTh-APrV)</p>`;
  });

  /* ---------- Fach ---------- */
  route(/^\/fach\/([\w-]+)$/, ([sid]) => {
    const s = subjectOf(sid);
    if (!s) return (location.hash = '#/');
    const ts = P.topics_(sid);
    if (!ts.length) {
      view.innerHTML = `<h1>${s.icon} ${h(s.title)}</h1><div class="card-box"><p>Für dieses Fach sind noch keine Inhalte eingepflegt. Sobald du den passenden Lernordner schickst, kommt er per Pull Request hier rein.</p><p class="muted">Lehrplan Sachsen: ${s.hours} Unterrichtsstunden · Prüfung: ${s.exam.join(', ') || '— (nicht gesondert geprüft)'}</p></div>`;
      return;
    }
    const groups = s.lpe.length ? s.lpe : [{ nr: null, title: 'Themen' }];
    view.innerHTML = `
      <h1>${s.icon} ${h(s.title)}</h1>
      ${s.info ? `<p class="muted">${h(s.info)}</p>` : ''}
      <div class="row wrap">
        <a class="btn primary" href="#/karten/fach:${sid}">Karteikarten</a>
        <a class="btn" href="#/quiz/fach:${sid}">Quiz</a>
        <a class="btn" href="#/muendlich/fach:${sid}">Mündlich üben</a>
        ${s.group ? `<a class="btn" href="#/muendlich/gruppe:${s.group}?n=3&min=30">Simulation ${h(GROUP_LABEL[s.group] || s.group)}</a>` : ''}
      </div>
      ${groups.map(g => {
        const gt = ts.filter(t => g.nr == null || t.lpe === g.nr);
        if (!gt.length) return '';
        return `<section class="lpe">
          <header><h2>${g.nr ? 'LPE ' + g.nr + ': ' : ''}${h(g.title)}</h2>${g.hours ? `<small>${g.hours} Ustd.</small>` : ''}</header>
          ${groupBySection(gt).map(([sec, list]) => `
            ${sec ? `<h3 class="sub">${h(sec)}</h3>` : ''}
            <ul class="topic-list">${list.map(t => {
              const pct = topicProgress(t); const d = dueCount([t]);
              return `<li><a href="#/thema/${t.id}"><span class="t-title">${h(t.title)}</span>
                <span class="t-meta">${t.cards.length} Karten · ${t.quiz.length} Fragen${d ? ` · <b class="due">${d} fällig</b>` : ''}</span>${bar(pct)}</a></li>`;
            }).join('')}</ul>`).join('')}
          <div class="row"><a class="btn small" href="#/karten/fach:${sid}:${g.nr}">Karten LPE ${g.nr}</a><a class="btn small" href="#/quiz/fach:${sid}:${g.nr}">Quiz LPE ${g.nr}</a></div>
        </section>`;
      }).join('')}`;
  });
  function groupBySection(list) {
    const m = new Map();
    list.forEach(t => { const k = t.section || ''; if (!m.has(k)) m.set(k, []); m.get(k).push(t); });
    return [...m.entries()];
  }

  /* ---------- Thema ---------- */
  route(/^\/thema\/([\w-]+)$/, ([tid], params) => {
    const t = topicOf(tid);
    if (!t) return (location.hash = '#/');
    const s = subjectOf(t.subject);
    const tab = params.get('tab') || 'lernen';
    const sib = P.topics_(t.subject); const idx = sib.indexOf(t);
    const prev = sib[idx - 1], next = sib[idx + 1];
    const toc = (t.body.match(/^##\s+.*$/gm) || []).map(l => l.replace(/^##\s+/, ''));
    view.innerHTML = `
      <p class="crumbs"><a href="#/fach/${s.id}">${h(s.title)}</a> · LPE ${t.lpe}${t.section ? ' · ' + h(t.section) : ''}</p>
      <h1>${h(t.title)}</h1>
      ${t.focus ? `<p class="focus">🎯 <b>Prüfungsschwerpunkt:</b> ${mdInline(t.focus)}</p>` : ''}
      <div class="tabs">
        ${[['lernen', 'Lernen'], ['karten', `Karten (${t.cards.length})`], ['quiz', `Quiz (${t.quiz.length})`], ['muendlich', `Mündlich (${t.oral.length})`]]
          .map(([k, l]) => `<a class="${k === tab ? 'active' : ''}" href="#/thema/${t.id}?tab=${k}">${l}</a>`).join('')}
      </div>
      <div id="tabBody"></div>`;
    const body = $('#tabBody');
    if (tab === 'lernen') {
      body.innerHTML = `
        ${toc.length > 2 ? `<details class="toc"><summary>Inhalt</summary><ol>${toc.map(x => `<li><a href="#" data-jump="${h(x.toLowerCase().replace(/[^a-z0-9äöüß]+/g, '-'))}">${mdInline(x)}</a></li>`).join('')}</ol></details>` : ''}
        <article class="prose">${md(t.body)}</article>
        ${t.sources ? `<p class="sources"><b>Quellen/Abgleich:</b> ${mdInline(t.sources)}</p>` : ''}
        <div class="row wrap">
          <button class="btn ${SRS.state.read[t.id] ? '' : 'primary'}" id="readBtn">${SRS.state.read[t.id] ? '✓ Gelesen' : 'Als gelesen markieren'}</button>
          <a class="btn" href="#/karten/${t.id}">Karten lernen</a>
          <a class="btn" href="#/quiz/${t.id}">Quiz starten</a>
        </div>
        <div class="pager">${prev ? `<a href="#/thema/${prev.id}">‹ ${h(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#/thema/${next.id}">${h(next.title)} ›</a>` : ''}</div>`;
      $('#readBtn').onclick = e => { SRS.markRead(t.id); e.target.textContent = '✓ Gelesen'; e.target.classList.remove('primary'); };
      body.querySelectorAll('[data-jump]').forEach(a => a.onclick = ev => { ev.preventDefault(); const el = document.getElementById(a.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
    } else if (tab === 'karten') {
      body.innerHTML = `<div class="row"><a class="btn primary" href="#/karten/${t.id}">Lernsitzung starten</a><a class="btn" href="#/karten/${t.id}?alle=1">Alle durchgehen</a></div>
        <ul class="card-list">${t.cards.map(([q, a]) => { const id = SRS.cardId(t.id, q); const st = SRS.get(id);
          return `<li><details><summary>${mdInline(q)} ${st ? `<small class="muted">· nächste in ${fmtDue(st.due)}</small>` : '<small class="new">neu</small>'}</summary><div class="prose">${md(a)}</div></details></li>`; }).join('')}</ul>`;
    } else if (tab === 'quiz') {
      const qz = SRS.state.quiz[t.id];
      body.innerHTML = `<div class="card-box"><p>${t.quiz.length} Multiple-Choice-Fragen zu diesem Thema.${qz ? ` Bestes Ergebnis: <b>${Math.round(qz.best * 100)} %</b> (${qz.attempts}×).` : ''}</p>
        <a class="btn primary" href="#/quiz/${t.id}">Quiz starten</a></div>`;
    } else {
      body.innerHTML = t.oral.length ? `<p class="muted">Typische Fragen der mündlichen Prüfung – erst laut beantworten (am Skelett/Muskelmann demonstrieren), dann aufklappen.</p>
        <ul class="card-list">${t.oral.map(o => `<li><details><summary>${mdInline(o.q)}</summary><div class="prose">${md(o.a)}</div></details></li>`).join('')}</ul>
        <a class="btn primary" href="#/muendlich/${t.id}">Prüfungssimulation</a>` : '<p class="muted">Noch keine mündlichen Fragen.</p>';
    }
  });
  function fmtDue(ts) {
    const d = (ts - Date.now()) / 864e5;
    if (d <= 0) return 'jetzt';
    if (d < 1) return Math.max(1, Math.round(d * 24)) + ' h';
    return Math.round(d) + ' T';
  }

  /* ---------- Karteikarten-Sitzung ---------- */
  route(/^\/karten\/(.+)$/, ([scope], params) => runCards(scopeTopics(scope), scopeLabel(scope), params.get('alle') === '1'));
  route(/^\/wiederholen$/, () => {
    const all = cardsOf(P.topics);
    const due = all.filter(c => !SRS.isNew(c.id) && SRS.isDue(c.id)).length;
    const wrongN = Object.keys(SRS.state.wrong).length;
    view.innerHTML = `<h1>Wiederholen</h1>
      <div class="card-box"><p><b>${due}</b> Karten sind fällig, <b>${all.filter(c => SRS.isNew(c.id)).length}</b> noch neu. Heute schon ${SRS.reviewedToday()} Wiederholungen.</p>
      <a class="btn primary" href="#/karten/alle">Lernsitzung starten</a></div>
      <div class="card-box"><p><b>${wrongN}</b> Quizfragen hast du zuletzt falsch beantwortet.</p>
      <a class="btn ${wrongN ? '' : 'disabled'}" href="#/quiz/fehler">Fehlerfragen üben</a></div>
      <h2 class="section-title">Nach Fach</h2>
      <ul class="topic-list">${P.subjects.filter(s => P.topics_(s.id).length).map(s => {
        const ts = P.topics_(s.id); return `<li><a href="#/karten/fach:${s.id}"><span class="t-title">${s.icon} ${h(s.title)}</span><span class="t-meta">${dueCount(ts)} fällig · ${cardsOf(ts).length} Karten</span></a></li>`; }).join('')}</ul>`;
  });

  function runCards(topics, label, all) {
    const cards = cardsOf(topics);
    const due = cards.filter(c => !SRS.isNew(c.id) && SRS.isDue(c.id));
    const fresh = cards.filter(c => SRS.isNew(c.id));
    let queue = all ? shuffle(cards) : shuffle(due).concat(fresh.slice(0, SRS.state.settings.newPerDay || 30));
    let done = 0;
    const total = queue.length;
    if (!queue.length) {
      view.innerHTML = `<h1>${h(label)}</h1><div class="card-box"><p>🎉 Nichts fällig. Alles im grünen Bereich!</p><a class="btn" href="#/karten/${topics.length === 1 ? topics[0].id : 'alle'}?alle=1">Trotzdem alle durchgehen</a></div>`;
      return;
    }
    function show() {
      if (!queue.length) {
        view.innerHTML = `<h1>Geschafft! ✅</h1><div class="card-box"><p>${done} Karten bearbeitet (${h(label)}).</p><a class="btn primary" href="#/">Zur Startseite</a></div>`;
        return;
      }
      const c = queue[0];
      view.innerHTML = `
        <p class="crumbs">${h(label)} · noch ${queue.length}</p>
        ${bar(Math.round(done / Math.max(total, done + queue.length) * 100))}
        <div class="flash" id="flash">
          <small class="muted">${h(c.topic.title)}</small>
          <div class="q">${md(c.q)}</div>
          <div class="a" hidden>${md(c.a)}</div>
          <button class="btn primary wide" id="reveal">Antwort zeigen</button>
          <div class="grades" hidden>
            <button data-g="0" class="g0">Nochmal<small>&lt;1 min</small></button>
            <button data-g="1" class="g1">Schwer</button>
            <button data-g="2" class="g2">Gut</button>
            <button data-g="3" class="g3">Leicht</button>
          </div>
        </div>`;
      const reveal = () => { $('.a').hidden = false; $('#reveal').hidden = true; $('.grades').hidden = false; };
      $('#reveal').onclick = reveal;
      view.querySelectorAll('.grades button').forEach(b => b.onclick = () => grade(+b.dataset.g));
      function grade(g) {
        SRS.grade(c.id, g); queue.shift(); done++;
        if (g === 0) queue.splice(Math.min(queue.length, 3), 0, c);
        show();
      }
      const key = e => {
        if (e.key === ' ' || e.key === 'Enter') { if (!$('.a').hidden) return; e.preventDefault(); reveal(); }
        else if ('1234'.includes(e.key) && !$('.a').hidden) grade(+e.key - 1);
      };
      document.addEventListener('keydown', key);
      cleanup = () => document.removeEventListener('keydown', key);
    }
    show();
  }

  /* ---------- Quiz ---------- */
  route(/^\/quiz\/(.+)$/, ([scope], params) => {
    let pool, label;
    if (scope === 'fehler') {
      const all = quizOf(P.topics); pool = all.filter(q => SRS.state.wrong[q.id]); label = 'Fehlerfragen';
    } else { pool = quizOf(scopeTopics(scope)); label = scopeLabel(scope); }
    const n = +(params.get('n') || (pool.length > 20 ? 20 : pool.length));
    runQuiz(shuffle(pool).slice(0, n), label, scope, +(params.get('min') || 0));
  });

  function runQuiz(qs, label, scope, minutes) {
    if (!qs.length) { view.innerHTML = `<h1>Quiz</h1><p class="muted">Keine Fragen vorhanden.</p>`; return; }
    let i = 0, correct = 0; const wrong = [];
    let timer = null, end = minutes ? Date.now() + minutes * 60e3 : 0;
    function tick() { const el = $('#timer'); if (!el) return; const s = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); if (s <= 0) finish(); }
    if (end) { timer = setInterval(tick, 1000); cleanup = () => clearInterval(timer); }
    function show() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      const order = shuffle(q.o.map((t, k) => k));
      view.innerHTML = `
        <p class="crumbs">${h(label)} · Frage ${i + 1}/${qs.length}${end ? ' · ⏱ <span id="timer"></span>' : ''}</p>
        ${bar(Math.round(i / qs.length * 100))}
        <div class="quiz">
          <small class="muted">${h(q.topic.title)}</small>
          <div class="q">${md(q.q)}</div>
          <div class="opts">${order.map(k => `<button data-k="${k}">${mdInline(q.o[k])}</button>`).join('')}</div>
          <div class="expl" hidden></div>
          <button class="btn primary wide" id="next" hidden>${i + 1 < qs.length ? 'Weiter' : 'Auswertung'}</button>
        </div>`;
      if (end) tick();
      view.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
        const k = +b.dataset.k; const ok = k === q.a;
        if (ok) correct++; else wrong.push(q);
        SRS.wrong(q.id, !ok);
        view.querySelectorAll('.opts button').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        const ex = $('.expl'); ex.hidden = false;
        ex.innerHTML = `<b>${ok ? '✓ Richtig.' : '✗ Leider falsch.'}</b> ${q.e ? md(q.e) : ''}`;
        $('#next').hidden = false; $('#next').focus();
      });
      $('#next').onclick = () => { i++; show(); };
    }
    function finish() {
      if (timer) clearInterval(timer);
      const answered = Math.min(i + ($('.expl') && !$('.expl').hidden ? 1 : 0), qs.length);
      const pct = Math.round(correct / qs.length * 100);
      if (topicOf(scope)) SRS.quizResult(scope, correct, qs.length);
      // Themen-Bestwerte auch bei Fach-Quiz pflegen
      const byTopic = {};
      qs.slice(0, answered).forEach(q => { const r = byTopic[q.topic.id] || (byTopic[q.topic.id] = [0, 0]); r[1]++; if (!wrong.includes(q)) r[0]++; });
      if (!topicOf(scope)) Object.entries(byTopic).forEach(([tid, [c, n]]) => { if (n >= 3) SRS.quizResult(tid, c, n); });
      const note = pct >= 93.75 ? '1 (sehr gut)' : pct >= 82.5 ? '2 (gut)' : pct >= 70 ? '3 (befriedigend)' : pct >= 51.25 ? '4 (ausreichend)' : pct >= 31.25 ? '5 (mangelhaft)' : '6 (ungenügend)';
      view.innerHTML = `<h1>Ergebnis</h1>
        <div class="card-box result"><b class="big">${pct} %</b><p>${correct} von ${qs.length} richtig · Orientierungsnote ${note}</p></div>
        ${wrong.length ? `<h2 class="section-title">Nochmal anschauen</h2><ul class="card-list">${wrong.map(q => `<li><details><summary>${mdInline(q.q)}</summary><div class="prose"><p><b>Richtig:</b> ${mdInline(q.o[q.a])}</p>${q.e ? md(q.e) : ''}<p><a href="#/thema/${q.topic.id}">→ ${h(q.topic.title)}</a></p></div></details></li>`).join('')}</ul>` : ''}
        <div class="row"><a class="btn primary" href="#/quiz/${scope}">Neues Quiz</a><a class="btn" href="#/">Start</a></div>
        <p class="muted small">Die Orientierungsnote nutzt eine übliche Prozentstaffel und ist keine offizielle Bewertung.</p>`;
    }
    show();
  }

  /* ---------- Mündliche Prüfung ---------- */
  route(/^\/muendlich\/(.+)$/, ([scope], params) => {
    const pool = oralOf(scopeTopics(scope));
    const n = +(params.get('n') || 3);
    const minutes = +(params.get('min') || 0);
    // möglichst aus verschiedenen Themen ziehen
    const picked = []; const used = new Set();
    shuffle(pool).forEach(o => { if (picked.length < n && !used.has(o.topic.id)) { picked.push(o); used.add(o.topic.id); } });
    shuffle(pool).forEach(o => { if (picked.length < n && !picked.includes(o)) picked.push(o); });
    if (!picked.length) { view.innerHTML = '<h1>Mündlich</h1><p class="muted">Keine Fragen vorhanden.</p>'; return; }
    let i = 0, ok = 0, timer = null; const end = minutes ? Date.now() + minutes * 60e3 : 0;
    if (end) { timer = setInterval(() => { const el = $('#timer'); if (!el) return; const s = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000); cleanup = () => clearInterval(timer); }
    function show() {
      if (i >= picked.length) {
        if (timer) clearInterval(timer);
        view.innerHTML = `<h1>Mündliche Simulation beendet</h1><div class="card-box result"><b class="big">${ok}/${picked.length}</b><p>Fragen nach eigener Einschätzung sicher beantwortet.</p></div>
          <div class="row"><a class="btn primary" href="#/muendlich/${scope}?n=${n}${minutes ? '&min=' + minutes : ''}">Neue Runde</a><a class="btn" href="#/pruefung">Zurück</a></div>`;
        return;
      }
      const o = picked[i];
      view.innerHTML = `<p class="crumbs">${h(scopeLabel(scope))} · Frage ${i + 1}/${picked.length}${end ? ' · ⏱ <span id="timer">–</span>' : ''}</p>
        <div class="flash">
          <small class="muted">${h(o.topic.title)}</small>
          <div class="q">${md(o.q)}</div>
          <p class="muted small">Antworte laut und vollständig (Aufbau → Funktion → Muskulatur mit U/A/I/F → klinischer Bezug). Dann aufdecken.</p>
          <div class="a" hidden>${md(o.a)}</div>
          <button class="btn primary wide" id="reveal">Musterantwort zeigen</button>
          <div class="grades two" hidden><button class="g0" data-v="0">Lücken</button><button class="g2" data-v="1">Sicher gewusst</button></div>
        </div>`;
      $('#reveal').onclick = () => { $('.a').hidden = false; $('#reveal').hidden = true; $('.grades').hidden = false; };
      view.querySelectorAll('.grades button').forEach(b => b.onclick = () => { const v = +b.dataset.v; ok += v; SRS.wrong(o.id, !v); i++; show(); });
    }
    show();
  });

  /* ---------- Prüfung (Übersicht) ---------- */
  route(/^\/pruefung$/, () => {
    const subs = P.subjects.filter(s => P.topics_(s.id).length);
    view.innerHTML = `<h1>Prüfung üben</h1>
      <div class="card-box exam-info">
        <h3>So läuft die staatliche Prüfung (PhysTh-APrV)</h3>
        <ul>
          <li><b>Schriftlich</b> (4 Aufsichtsarbeiten): BGS + Psychologie/Pädagogik/Soziologie · Physik/Biomechanik, Trainings- und Bewegungslehre · Prävention/Reha + Methodische Anwendung · Spezielle Krankheitslehre</li>
          <li><b>Mündlich</b>: Anatomie (≤ 30 min), Physiologie (≤ 15 min), Spezielle Krankheitslehre (≤ 30 min) – je zwei Fachprüfer</li>
          <li><b>Praktisch</b>: KG-Techniken & Bewegungserziehung · Massage, Elektro, Hydro · Methodische Anwendung am Patienten</li>
        </ul>
        <p class="muted small">Jedes Fach muss mindestens „ausreichend“ sein.</p>
      </div>
      ${(() => {
        const ts = scopeTopics('gruppe:anatomie'); if (!ts.length) return '';
        const nq = quizOf(ts).length, no = oralOf(ts).length;
        return `<section class="card-box">
          <h3>🦴🧠 Anatomie gesamt – mündliche Prüfung</h3>
          <p class="muted small">In der staatlichen Prüfung ist Anatomie <b>ein</b> mündliches Fach: Fragen können aus allen vier Anatomiefächern kommen.</p>
          <div class="row wrap">
            <a class="btn primary" href="#/muendlich/gruppe:anatomie?n=3&min=30">Mündliche Simulation (3 Fragen · 30 min)</a>
            <a class="btn" href="#/quiz/gruppe:anatomie?n=${Math.min(40, nq)}&min=45">Quiz ${Math.min(40, nq)} Fragen · 45 min</a>
          </div>
          <p class="muted small">${no} mündliche Prüfungsfragen · ${nq} MC-Fragen</p>
        </section>`;
      })()}
      ${subs.map(s => {
        const ts = P.topics_(s.id); const nq = quizOf(ts).length; const no = oralOf(ts).length;
        return `<section class="card-box">
          <h3>${s.icon} ${h(s.title)}</h3>
          <div class="row wrap">
            <a class="btn primary" href="#/muendlich/fach:${s.id}?n=3&min=30">Mündliche Simulation (3 Fragen · 30 min)</a>
            <a class="btn" href="#/quiz/fach:${s.id}?n=${Math.min(40, nq)}&min=45">Quiz ${Math.min(40, nq)} Fragen · 45 min</a>
            <a class="btn" href="#/quiz/fach:${s.id}?n=${nq}">Alle ${nq} Fragen</a>
          </div>
          <p class="muted small">${no} mündliche Prüfungsfragen · ${nq} MC-Fragen</p>
          <details><summary>Nach LPE üben</summary><div class="row wrap">${s.lpe.map(l => `<a class="btn small" href="#/muendlich/fach:${s.id}:${l.nr}?n=2">Mündlich LPE ${l.nr}</a><a class="btn small" href="#/quiz/fach:${s.id}:${l.nr}">Quiz LPE ${l.nr}</a>`).join('')}</div></details>
        </section>`;
      }).join('')}`;
  });

  /* ---------- Suche ---------- */
  route(/^\/suche$/, (_, params) => {
    view.innerHTML = `<h1>Suche</h1><input id="q" type="search" placeholder="z. B. Supraspinatus, Plexus, Menisken …" value="${h(params.get('q') || '')}" autofocus><div id="res"></div>`;
    const inp = $('#q'), res = $('#res');
    const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    function run() {
      const q = norm(inp.value.trim());
      if (q.length < 2) { res.innerHTML = ''; return; }
      const hits = [];
      P.topics.forEach(t => {
        let score = 0, snip = '';
        if (norm(t.title).includes(q)) score += 10;
        const b = norm(t.body); const k = b.indexOf(q);
        if (k >= 0) { score += 3; snip = t.body.slice(Math.max(0, k - 60), k + 100).replace(/[#|*>=]/g, ' '); }
        t.cards.forEach(([cq, ca]) => { if (norm(cq + ' ' + ca).includes(q)) score += 1; });
        if (score) hits.push([score, t, snip]);
      });
      hits.sort((a, b) => b[0] - a[0]);
      res.innerHTML = hits.length ? `<ul class="topic-list">${hits.slice(0, 30).map(([, t, snip]) => `<li><a href="#/thema/${t.id}"><span class="t-title">${h(t.title)}</span><span class="t-meta">${h(subjectOf(t.subject).title)} · LPE ${t.lpe}</span>${snip ? `<small class="snip">…${h(snip)}…</small>` : ''}</a></li>`).join('')}</ul>` : '<p class="muted">Keine Treffer.</p>';
    }
    inp.addEventListener('input', run); run();
  });

  /* ---------- Einstellungen ---------- */
  route(/^\/einstellungen$/, () => {
    view.innerHTML = `<h1>Mehr</h1>
      <section class="card-box"><h3>Neue Karten pro Sitzung</h3>
        <input type="number" id="npd" min="5" max="200" value="${SRS.state.settings.newPerDay || 30}"></section>
      <section class="card-box"><h3>Fortschritt sichern</h3>
        <p class="muted small">Dein Fortschritt liegt nur in diesem Browser. Exportiere ihn, um ihn auf ein anderes Gerät zu übertragen.</p>
        <div class="row wrap"><button class="btn" id="exp">Exportieren</button><button class="btn" id="cpy">Kopieren</button><label class="btn">Importieren<input type="file" id="imp" accept="application/json" hidden></label><button class="btn danger" id="rst">Zurücksetzen</button></div><p class="muted small" id="msg" role="status"></p></section>
      <section class="card-box"><h3>Über diese App</h3>
        <p>Inhalte nach dem <b>Lehrplan für die Berufsfachschule Physiotherapeut/Physiotherapeutin, Freistaat Sachsen (2005/2020)</b> und der <b>PhysTh-APrV</b>, abgeglichen mit deinen Unterrichtsunterlagen.</p>
        <p class="muted small">${P.topics.length} Themen · ${cardsOf(P.topics).length} Karteikarten · ${quizOf(P.topics).length} Quizfragen · ${oralOf(P.topics).length} mündliche Fragen</p>
        <p class="muted small">Lernhilfe ohne Gewähr – im Zweifel gelten Unterricht und Lehrbuch.</p></section>`;
    $('#npd').onchange = e => { SRS.state.settings.newPerDay = Math.max(5, +e.target.value || 30); SRS.save(); };
    $('#exp').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([SRS.exportJSON()], { type: 'application/json' }));
      a.download = 'physio-fortschritt-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
    };
    const msg = t => { $('#msg').textContent = t; };
    $('#cpy').onclick = () => { try { navigator.clipboard.writeText(SRS.exportJSON()).then(() => msg('Lernstand in die Zwischenablage kopiert.'), () => msg('Kopieren nicht möglich.')); } catch (e) { msg('Kopieren nicht möglich.'); } };
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { SRS.importJSON(t); render(); } catch (err) { msg('Import fehlgeschlagen: ' + err.message); } }); };
    let armed = false;
    $('#rst').onclick = e => {
      if (!armed) { armed = true; e.target.textContent = 'Wirklich alles löschen?'; msg('Zum Bestätigen nochmal tippen.'); return; }
      SRS.reset(); render();
    };
  });

  render();

  try {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  } catch (e) { /* in eingebetteten Ansichten nicht verfügbar */ }
})();
