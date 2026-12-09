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
    if (scope.startsWith('klausur:')) { const a = (P.areas || []).find(x => x.id === scope.slice(8)); return a ? a.rows.flatMap(r => r.subjects).filter(id => (subjectOf(id).exam || []).includes('schriftlich')).flatMap(id => P.topics_(id)) : []; }
    if (scope.startsWith('gruppe:')) { const g = scope.slice(7); return P.topics.filter(t => (subjectOf(t.subject) || {}).group === g); }
    const t = topicOf(scope); return t ? [t] : [];
  }
  function scopeLabel(scope) {
    if (!scope || scope === 'alle') return 'Alle Fächer';
    if (scope.startsWith('fach:')) {
      const [, sid, lpe] = scope.split(':'); const s = subjectOf(sid);
      return s.title + (lpe ? ' · LPE ' + lpe : '');
    }
    if (scope.startsWith('klausur:')) { const a = (P.areas || []).find(x => x.id === scope.slice(8)); return 'Klausur ' + (a ? a.title : ''); }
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
  /* Kartenvorderseite in Listen: Bildkarten als kleines Vorschaubild */
  function qPreview(q) {
    const mm = q.match(/^!\[([^\]]*)\]\(mm:([\w-]+)\/([\w-]+)\)/);
    if (mm && window.mmSvg) return `<span class="thumb">${window.mmSvg(mm[2], mm[3])}</span> ${mdInline(mm[1])}`;
    const m = q.match(/^!\[([^\]]*)\]\((img\/[\w\/.-]+)\)\s*([\s\S]*)$/);
    return m ? `<img class="thumb" src="${m[2]}" alt="" loading="lazy"> ${mdInline(m[3] || m[1])}` : mdInline(q);
  }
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
        document.body.dataset.page = path === '/' ? 'home' : path.split('/')[1];
        return;
      }
    }
    location.hash = '#/';
  }
  function tabFor(p) {
    if (p.startsWith('/fehler') || p.startsWith('/karten/fehler') || p.startsWith('/quiz/fehler')) return 'fehler';
    if (p.startsWith('/klausur') || p.startsWith('/pruefung') || p.startsWith('/quiz') || p.startsWith('/muendlich')) return 'klausur';
    if (p.startsWith('/einstellungen')) return 'settings';
    return 'home';
  }
  window.addEventListener('hashchange', render);
  $('#backBtn').addEventListener('click', () => history.length > 1 ? history.back() : (location.hash = '#/'));
  $('#searchBtn').addEventListener('click', () => location.hash = '#/suche');

  /* ---------- Start ---------- */
  const ART = { 'schriftlich': 'Schriftlich', 'mündlich': 'Mündlich', 'praktisch': 'Praktisch' };
  const rowTopics = r => r.subjects.flatMap(id => P.topics_(id));
  const rowTitle = r => r.title || (subjectOf(r.subjects[0]) || {}).title || r.id;
  const rowHref = r => r.subjects.length > 1 ? `#/bereich/${r.id}` : `#/fach/${r.subjects[0]}`;
  function rowExams(r) { const e = new Set(); r.subjects.forEach(id => ((subjectOf(id) || {}).exam || []).forEach(x => e.add(x))); return [...e]; }
  function wrongCount() { return Object.keys(SRS.state.wrongCards).length + Object.keys(SRS.state.wrong).length; }
  function areaRow(r) {
    const ts = rowTopics(r); const nq = quizOf(ts).length + cardsOf(ts).length;
    const pct = ts.length ? Math.round(ts.reduce((a, t) => a + topicProgress(t), 0) / ts.length) : 0;
    const d = ts.length ? dueCount(ts) : 0;
    const sub = r.sub || (r.subjects.length === 1 && subjectOf(r.subjects[0]).lpe.length > 1 ? subjectOf(r.subjects[0]).lpe.map(l => l.title).join(' · ') : '');
    return `<a class="xrow ${ts.length ? '' : 'leer'}" href="${rowHref(r)}">
      <div class="xrow-head"><span class="xrow-title">${h(rowTitle(r))}</span><span class="xrow-count">${ts.length ? nq + ' Fragen' : 'Aufzeichnungen folgen'}</span></div>
      ${sub ? `<div class="xrow-sub">${h(sub)}</div>` : ''}
      <div class="xrow-meta">${rowExams(r).map(e => `<i class="tag tag-${e}">${ART[e]}</i>`).join('')}${d ? `<span class="due">${d} fällig</span>` : ''}</div>
      ${ts.length ? bar(pct) : ''}</a>`;
  }
  route(/^\/$/, (_, params) => {
    const due = dueCount(P.topics);
    const wrongN = wrongCount();
    const areas = P.areas || [];
    let cur = params.get('bereich') || localStorage.getItem('physio-bereich') || 'anaphy';
    if (!areas.some(a => a.id === cur)) cur = areas[0] && areas[0].id;
    const area = areas.find(a => a.id === cur);
    view.innerHTML = `
      <section class="masthead">
        <p class="eyebrow">Abschlussprüfung Physiotherapie · Sachsen</p>
        <h1 class="display">Vom Ursprung<br><em>zum Ansatz.</em></h1>
        <p class="status"><a href="#/wiederholen">${due ? due + ' Karten heute fällig' : 'Heute nichts fällig'}</a> · <a href="#/fehler">${wrongN ? 'Fehlerstapel: ' + wrongN : 'Fehlerstapel leer'}</a>${SRS.streak() ? ' · ' + SRS.streak() + ' Tage Serie' : ''}</p>
      </section>
      <nav class="seg" role="tablist">${areas.map(a => `<a role="tab" href="#/?bereich=${a.id}" class="${a.id === cur ? 'active' : ''}" aria-selected="${a.id === cur}">${h(a.tab)}</a>`).join('')}</nav>
      ${area ? `<section class="area">
        <header class="area-head"><h2 class="serif">${h(area.title)}</h2>
          <ul class="exam-forms">${area.exams.map(e => `<li><i class="tag tag-${e.art}">${ART[e.art]}</i> ${h(e.text)} <span class="muted">${h(e.ref)}</span></li>`).join('')}</ul></header>
        <div class="xrows">${area.rows.map(areaRow).join('')}</div>
      </section>` : ''}
      <div class="quick">
        <a class="btn primary" href="#/wiederholen">${due ? due + ' Karten wiederholen' : 'Neue Karten lernen'}</a>
        <a class="btn" href="#/klausur">Klausur schreiben</a>
        ${cur === 'anaphy' ? '<a class="btn" href="#/muskelmann">Muskelmann</a>' : ''}
      </div>`;
    if (area) try { localStorage.setItem('physio-bereich', cur); } catch (e) {}
  });

  /* ---------- Sammelseite (z. B. Anatomie mit 4 Fächern) ---------- */
  route(/^\/bereich\/([\w-]+)$/, ([rid]) => {
    const r = (P.areas || []).flatMap(a => a.rows).find(x => x.id === rid);
    if (!r) return (location.hash = '#/');
    const ts = rowTopics(r);
    view.innerHTML = `<p class="eyebrow">Prüfungsfach</p><h1 class="serif">${h(rowTitle(r))}</h1>
      ${r.sub ? `<p class="muted">${h(r.sub)}</p>` : ''}
      <div class="row wrap">
        <a class="btn primary" href="#/karten/${r.group ? 'gruppe:' + r.group : 'fach:' + r.subjects[0]}">Karteikarten</a>
        <a class="btn" href="#/quiz/${r.group ? 'gruppe:' + r.group : 'fach:' + r.subjects[0]}">Quiz</a>
        ${r.group ? `<a class="btn" href="#/muendlich/gruppe:${r.group}?n=3&min=30">Mündliche Simulation</a>` : ''}
        ${r.group === 'anatomie' ? '<a class="btn" href="#/muskelmann">Muskelmann</a>' : ''}
      </div>
      <div class="xrows">${r.subjects.map(id => areaRow({ id, subjects: [id] })).join('')}</div>
      <p class="muted small">${ts.length} Themen · ${cardsOf(ts).length} Karten · ${quizOf(ts).length} Quizfragen</p>`;
  });

  /* ---------- Fehlerstapel ---------- */
  route(/^\/fehler$/, () => {
    const cards = cardsOf(P.topics).filter(c => SRS.state.wrongCards[c.id]);
    const qs = quizOf(P.topics).concat(oralOf(P.topics)).filter(q => SRS.state.wrong[q.id]);
    const bySub = {};
    cards.forEach(c => (bySub[c.topic.subject] = bySub[c.topic.subject] || { c: 0, q: 0 }).c++);
    qs.forEach(q => (bySub[q.topic.subject] = bySub[q.topic.subject] || { c: 0, q: 0 }).q++);
    view.innerHTML = `<p class="eyebrow">Fehlerstapel</p><h1 class="serif">Was noch hakt.</h1>
      <p class="muted">Karten, die du mit „Nochmal“ bewertet hast, und falsch beantwortete Quiz- bzw. Prüfungsfragen. Sie verschwinden, sobald du sie richtig beantwortest bzw. mit „Gut“ oder „Leicht“ bewertest.</p>
      <div class="xrows">
        <a class="xrow ${cards.length ? '' : 'leer'}" href="#/karten/fehler"><div class="xrow-head"><span class="xrow-title">Fehlerkarten</span><span class="xrow-count">${cards.length}</span></div><div class="xrow-sub">Karteikarten mit „Nochmal“</div></a>
        <a class="xrow ${qs.length ? '' : 'leer'}" href="#/quiz/fehler"><div class="xrow-head"><span class="xrow-title">Fehlerfragen</span><span class="xrow-count">${qs.length}</span></div><div class="xrow-sub">Quizfragen, die zuletzt falsch waren</div></a>
      </div>
      ${Object.keys(bySub).length ? `<h2 class="label">Nach Fach</h2><ul class="plain">${Object.entries(bySub).map(([sid, v]) => `<li><span>${h(subjectOf(sid).title)}</span><span class="muted">${v.c} Karten · ${v.q} Fragen</span></li>`).join('')}</ul>` : '<p class="empty-note">Der Fehlerstapel ist leer. Gute Arbeit!</p>'}
      ${cards.length ? `<h2 class="label">Fehlerkarten</h2><ul class="card-list">${cards.map(c => `<li><details><summary>${qPreview(c.q)} <small class="muted">· ${h(c.topic.title)}</small></summary><div class="prose">${md(c.a)}</div><button class="btn small" data-drop="${c.id}">Aus dem Stapel nehmen</button></details></li>`).join('')}</ul>` : ''}`;
    view.querySelectorAll('[data-drop]').forEach(b => b.onclick = () => { SRS.dropWrong(b.dataset.drop); b.closest('li').remove(); });
  });

  /* ---------- Fach ---------- */
  route(/^\/fach\/([\w-]+)$/, ([sid]) => {
    const s = subjectOf(sid);
    if (!s) return (location.hash = '#/');
    const ts = P.topics_(sid);
    if (!ts.length) {
      view.innerHTML = `<p class="eyebrow">${s.exam.map(e => ART[e]).join(' · ') || 'Unterrichtsfach'}</p><h1>${h(s.title)}</h1><p class="empty-note">Aufzeichnungen folgen.</p><div class="card-box"><p>Sobald du die Unterlagen zu diesem Fach schickst, kommen sie hier als Lerntexte, Karteikarten, Quiz und Prüfungsfragen rein.</p><p class="muted">Lehrplan Sachsen: ${s.hours} Unterrichtsstunden · Prüfung: ${s.exam.join(', ') || '— (nicht gesondert geprüft)'}</p></div>`;
      return;
    }
    const groups = s.lpe.length ? s.lpe : [{ nr: null, title: 'Themen' }];
    view.innerHTML = `
      <p class="eyebrow">${s.exam.map(e => ART[e]).join(' · ')}</p>
      <h1>${h(s.title)}</h1>
      ${s.info ? `<p class="muted">${h(s.info)}</p>` : ''}
      <div class="row wrap">
        <a class="btn primary" href="#/karten/fach:${sid}">Karteikarten</a>
        <a class="btn" href="#/quiz/fach:${sid}">Quiz</a>
        <a class="btn" href="#/muendlich/fach:${sid}">Mündlich üben</a>
        ${sid === 'ana-bewegung' ? '<a class="btn" href="#/muskelmann">Muskelmann</a>' : ''}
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
      window.initFlows && initFlows(body);
      $('#readBtn').onclick = e => { SRS.markRead(t.id); e.target.textContent = '✓ Gelesen'; e.target.classList.remove('primary'); };
      body.querySelectorAll('[data-jump]').forEach(a => a.onclick = ev => { ev.preventDefault(); const el = document.getElementById(a.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
    } else if (tab === 'karten') {
      body.innerHTML = `<div class="row"><a class="btn primary" href="#/karten/${t.id}">Lernsitzung starten</a><a class="btn" href="#/karten/${t.id}?alle=1">Alle durchgehen</a></div>
        <ul class="card-list">${t.cards.map(([q, a]) => { const id = SRS.cardId(t.id, q); const st = SRS.get(id);
          return `<li><details><summary>${qPreview(q)} ${st ? `<small class="muted">· nächste in ${fmtDue(st.due)}</small>` : '<small class="new">neu</small>'}</summary><div class="prose">${md(a)}</div></details></li>`; }).join('')}</ul>`;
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
  route(/^\/karten\/(.+)$/, ([scope], params) => scope === 'fehler'
    ? runCards(P.topics, 'Fehlerkarten', true, c => SRS.state.wrongCards[c.id])
    : runCards(scopeTopics(scope), scopeLabel(scope), params.get('alle') === '1'));
  route(/^\/wiederholen$/, () => {
    const all = cardsOf(P.topics);
    const due = all.filter(c => !SRS.isNew(c.id) && SRS.isDue(c.id)).length;
    const wrongN = Object.keys(SRS.state.wrong).length;
    view.innerHTML = `<p class="eyebrow">Spaced Repetition</p><h1>Wiederholen</h1>
      <div class="card-box"><p><b>${due}</b> Karten sind fällig, <b>${all.filter(c => SRS.isNew(c.id)).length}</b> noch neu. Heute schon ${SRS.reviewedToday()} Wiederholungen.</p>
      <a class="btn primary" href="#/karten/alle">Lernsitzung starten</a></div>
      <div class="card-box"><p><b>${wrongN}</b> Quizfragen hast du zuletzt falsch beantwortet.</p>
      <a class="btn ${wrongN ? '' : 'disabled'}" href="#/quiz/fehler">Fehlerfragen üben</a></div>
      <h2 class="section-title">Nach Fach</h2>
      <ul class="topic-list">${P.subjects.filter(s => P.topics_(s.id).length).map(s => {
        const ts = P.topics_(s.id); return `<li><a href="#/karten/fach:${s.id}"><span class="t-title">${h(s.title)}</span><span class="t-meta">${dueCount(ts)} fällig · ${cardsOf(ts).length} Karten</span></a></li>`; }).join('')}</ul>`;
  });

  function runCards(topics, label, all, filter) {
    const cards = filter ? cardsOf(topics).filter(filter) : cardsOf(topics);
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
      if (!pool.length) { view.innerHTML = '<h1 class="serif">Fehlerfragen</h1><p class="empty-note">Keine falsch beantworteten Fragen – der Stapel ist leer.</p>'; return; }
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
        ${wrong.length ? `<h2 class="section-title">Nochmal anschauen</h2><ul class="card-list">${wrong.map(q => `<li><details><summary>${qPreview(q.q)}</summary><div class="prose"><p><b>Richtig:</b> ${mdInline(q.o[q.a])}</p>${q.e ? md(q.e) : ''}<p><a href="#/thema/${q.topic.id}">→ ${h(q.topic.title)}</a></p></div></details></li>`).join('')}</ul>` : ''}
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
          <div class="row"><a class="btn primary" href="#/muendlich/${scope}?n=${n}${minutes ? '&min=' + minutes : ''}">Neue Runde</a><a class="btn" href="#/klausur">Zurück</a></div>`;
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

  /* ---------- Klausur ---------- */
  route(/^\/pruefung$/, () => { location.replace('#/klausur'); });
  route(/^\/klausur$/, () => {
    const areas = P.areas || [];
    const block = a => {
      const subs = a.rows.flatMap(r => r.subjects);
      const items = a.exams.map(e => {
        let pool, href, desc;
        if (e.art === 'schriftlich') {
          const ts = subs.filter(id => (subjectOf(id).exam || []).includes('schriftlich')).flatMap(id => P.topics_(id));
          const min = +(e.text.match(/(\d+)\s*min/) || [0, 45])[1];
          const n = Math.min(quizOf(ts).length, Math.round(min * 0.6));
          pool = n; href = `#/quiz/${ts.length ? 'klausur:' + a.id : ''}?n=${n}&min=${min}`; desc = `${n} MC-Fragen · ${min} min`;
        } else {
          const rows = a.rows.filter(r => r.subjects.some(id => (subjectOf(id).exam || []).includes(e.art)));
          return rows.map(r => {
            const ts = rowTopics(r); const no = oralOf(ts).length;
            const min = r.group ? 30 : r.subjects[0] === 'physiologie' ? 15 : 30;
            const n = r.subjects[0] === 'physiologie' ? 2 : 3;
            const scope = r.group ? 'gruppe:' + r.group : 'fach:' + r.subjects[0];
            return line(`${ART[e.art]} · ${rowTitle(r)}`, no ? `${n} Fragen · ${min} min · aus ${no} Prüfungsfragen` : 'Aufzeichnungen folgen', no ? `#/muendlich/${scope}?n=${n}&min=${min}` : '');
          }).join('');
        }
        return line(`${ART[e.art]} · ${e.text.split(' · ')[0]}`, pool ? desc : 'Aufzeichnungen folgen', pool ? href : '');
      }).join('');
      return `<section class="kblock"><h2 class="serif">${h(a.title)}</h2>${items}</section>`;
    };
    const line = (t, d, href) => href
      ? `<a class="xrow" href="${href}"><div class="xrow-head"><span class="xrow-title small">${h(t)}</span><span class="xrow-count">Start ›</span></div><div class="xrow-sub">${h(d)}</div></a>`
      : `<div class="xrow leer"><div class="xrow-head"><span class="xrow-title small">${h(t)}</span><span class="xrow-count">${h(d)}</span></div></div>`;
    view.innerHTML = `<p class="eyebrow">Klausur · auf Zeit</p><h1 class="serif">Prüfung simulieren.</h1>
      <p class="muted">Schriftlich: Multiple Choice unter Zeitdruck mit Orientierungsnote. Mündlich/praktisch: Prüfungsfragen laut beantworten, dann mit der Musterantwort vergleichen. Jedes Fach muss mindestens „ausreichend“ sein.</p>
      ${areas.map(block).join('')}`;
  });

  /* ---------- Muskelmann ---------- */
  route(/^\/muskelmann$/, (_, params) => {
    const MM = window.MUSKELMANN; if (!MM) return (view.innerHTML = '<p class="muted">Muskelmann nicht geladen.</p>');
    const v = MM.views.find(x => x.id === params.get('v')) || MM.views[0];
    const mode = params.get('m') || 'erkunden';
    const names = [...new Set(v.shapes.map(s => s[0]))];
    const link = (vid, m) => `#/muskelmann?v=${vid}&m=${m}`;
    const groups = [...new Set(MM.views.map(x => x.group))];
    view.innerHTML = `<p class="eyebrow">Muskelmann · ${names.length} Muskeln in dieser Ansicht</p><h1>${h(v.title)}</h1>
      ${groups.map(g => `<p class="label">${h(g)}</p><nav class="seg">${MM.views.filter(x => x.group === g).map(x => `<a href="${link(x.id, mode)}" class="${x.id === v.id ? 'active' : ''}">${h(x.title.replace(/^Gesamt · /, ''))}</a>`).join('')}</nav>`).join('')}
      <div class="tabs">${[['erkunden', 'Erkunden'], ['finden', 'Finden'], ['benennen', 'Benennen']].map(([k, l]) => `<a class="${k === mode ? 'active' : ''}" href="${link(v.id, k)}">${l}</a>`).join('')}</div>
      <div class="mm-wrap">
        <div class="mm-fig"><svg viewBox="0 0 ${v.w} ${v.h}" role="img" aria-label="${h(v.title)}">
          ${v.outline.map(d => `<path class="mm-skin" d="${d}"/>`).join('')}
          ${v.shapes.map(([n, d]) => `<path class="mm-m" data-n="${h(n)}" d="${d}" fill-rule="evenodd"><title>${h(n)}</title></path>`).join('')}
        </svg></div>
        <aside class="mm-panel" id="mmPanel"></aside>
      </div>`;
    const panel = $('#mmPanel');
    const paths = [...view.querySelectorAll('.mm-m')];
    const mark = (n, cls) => paths.forEach(p => p.classList.toggle(cls, p.dataset.n === n));
    const clear = () => paths.forEach(p => p.classList.remove('sel', 'ok', 'bad', 'ask'));
    const infoHtml = n => `<h2 class="serif">${h(n)}</h2><div class="prose">${MM.info[v.id + '|' + n] ? md(MM.info[v.id + '|' + n]) : '<p class="muted">Keine Daten.</p>'}</div>`;
    if (mode === 'erkunden') {
      panel.innerHTML = `<p class="empty-note">Tippe auf einen Muskel.</p><ul class="mm-list">${names.slice().sort().map(n => `<li><a href="#" data-n="${h(n)}">${h(n)}</a></li>`).join('')}</ul>`;
      const show = n => { clear(); mark(n, 'sel'); panel.innerHTML = infoHtml(n) + `<button class="btn small" id="mmBack">Alle Muskeln</button>`; $('#mmBack').onclick = () => render(); };
      paths.forEach(p => p.onclick = () => show(p.dataset.n));
      panel.querySelectorAll('[data-n]').forEach(a => a.onclick = e => { e.preventDefault(); show(a.dataset.n); });
    } else if (mode === 'finden') {
      let order = shuffle(names), i = 0, right = 0, locked = false;
      const ask = () => {
        clear(); locked = false;
        if (i >= order.length) { panel.innerHTML = `<p class="big">${right}/${order.length}</p><p>richtig gefunden.</p><a class="btn primary" href="${link(v.id, 'finden')}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')),0)">Nochmal</a>`; return; }
        panel.innerHTML = `<p class="label">Tippe auf</p><h2 class="serif">${h(order[i])}</h2><p class="muted small">${i + 1} von ${order.length} · ${right} richtig</p>`;
      };
      paths.forEach(p => p.onclick = () => {
        if (locked || i >= order.length) return; locked = true;
        const ok = p.dataset.n === order[i]; if (ok) right++;
        mark(order[i], 'ok'); if (!ok) mark(p.dataset.n, 'bad');
        panel.innerHTML = `<p class="${ok ? 'ok-t' : 'bad-t'}">${ok ? '✓ Richtig' : '✗ Das war ' + h(p.dataset.n)}</p>` + infoHtml(order[i]) + `<button class="btn primary wide" id="mmNext">Weiter</button>`;
        $('#mmNext').onclick = () => { i++; ask(); };
      });
      ask();
    } else {
      const ids = n => SRS.cardId('ana-mm-bildkarten', MM.card[v.id + '|' + n] || n);
      const due = names.filter(n => SRS.isDue(ids(n)));
      let order = shuffle(due.length ? due : names), i = 0;
      const ask = () => {
        clear();
        if (i >= order.length) { panel.innerHTML = `<p class="empty-note">Alle Muskeln dieser Ansicht durch.</p><a class="btn" href="${link(v.id, 'erkunden')}">Erkunden</a>`; return; }
        const n = order[i]; mark(n, 'ask');
        panel.innerHTML = `<p class="label">Welcher Muskel ist markiert?</p><p class="muted small">Nenne Name, Innervation, Ursprung, Ansatz und Funktion – dann aufdecken. (${i + 1}/${order.length})</p><button class="btn primary wide" id="mmRev">Lösung zeigen</button>`;
        $('#mmRev').onclick = () => {
          panel.innerHTML = infoHtml(n) + `<div class="grades"><button data-g="0" class="g0">Nochmal</button><button data-g="1" class="g1">Schwer</button><button data-g="2" class="g2">Gut</button><button data-g="3" class="g3">Leicht</button></div>`;
          panel.querySelectorAll('.grades button').forEach(b => b.onclick = () => { SRS.grade(ids(n), +b.dataset.g); if (+b.dataset.g === 0) order.push(n); i++; ask(); });
        };
      };
      ask();
    }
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
      <section class="card-box"><h3>Karteikarten-Format</h3>
        <label class="row"><input type="checkbox" id="detail" ${SRS.state.settings.detailCards ? 'checked' : ''}> Zusätzlich die Detailfragen lernen</label>
        <p class="muted small">Standard: vorne nur das Thema, hinten die Stichpunkte. Mit Häkchen kommen die bisherigen Frage-Antwort-Karten dazu. Deine eigenen Goodnotes-Karten und die Muskelkarten bleiben immer gleich.</p></section>
      <section class="card-box"><h3>Fortschritt sichern</h3>
        <p class="muted small">Dein Fortschritt liegt nur in diesem Browser. Exportiere ihn, um ihn auf ein anderes Gerät zu übertragen.</p>
        <div class="row wrap"><button class="btn" id="exp">Exportieren</button><button class="btn" id="cpy">Kopieren</button><label class="btn">Importieren<input type="file" id="imp" accept="application/json" hidden></label><button class="btn danger" id="rst">Zurücksetzen</button></div><p class="muted small" id="msg" role="status"></p></section>
      <section class="card-box"><h3>Über diese App</h3>
        <p>Inhalte nach dem <b>Lehrplan für die Berufsfachschule Physiotherapeut/Physiotherapeutin, Freistaat Sachsen (2005/2020)</b> und der <b>PhysTh-APrV</b>, abgeglichen mit deinen Unterrichtsunterlagen.</p>
        <p class="muted small">${P.topics.length} Themen · ${cardsOf(P.topics).length} Karteikarten · ${quizOf(P.topics).length} Quizfragen · ${oralOf(P.topics).length} mündliche Fragen</p>
        <p class="muted small">Lernhilfe ohne Gewähr – im Zweifel gelten Unterricht und Lehrbuch.</p></section>`;
    $('#detail').onchange = e => { SRS.state.settings.detailCards = e.target.checked; SRS.save(); location.reload(); };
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
