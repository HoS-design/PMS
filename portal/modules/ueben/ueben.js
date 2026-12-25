/* Üben am Bildschirm: dieselben Aufgaben wie auf den Übungsblättern, mit sofortiger Rückmeldung.
   Themen, Baukasten und Reihenfolge kommen aus dem Übungsblatt-Generator (dessen index.html nennt alle Themen-Dateien) –
   ein neues Thema im Generator erscheint hier von selbst. Umwandeln und Prüfen: ../uebungsblaetter/online.js

   VU steht hier nicht zur Auswahl (die Materialien sind für Lehrpersonen: ../vu). Erst ein VU-Link, ein QR-Code oder der Code eines
   VU-Blatts lädt die VU-Themen nach und blendet das Fach auf diesem Gerät ein.

   Adresse: #thema  (Stufe wählen) · #thema-stufe-blatt (wie der Code auf dem gedruckten Blatt) · #thema-stufe-v123456 (gemischt) · #mathe · #vu-2 (alle VU-Themen der 2. Klasse) */
(function () {
  'use strict';
  const GEN = '/portal/modules/uebungsblaetter/', VU = '/portal/modules/vu/';
  const R = HoSResults.init({ app: 'ueben', title: 'Üben am Bildschirm', onReset: () => route() });
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const IMG = (n) => '/assets/minihos/' + (/^MiniHoS_/.test(n) ? n : 'MiniHoS_' + n) + '.webp?v=2';
  const top = $('#top'), stage = $('#stage'), bottom = $('#bottom'), keys = $('#keys');
  const FACH = { deutsch: ['Deutsch', 'is-deutsch'], mathe: ['Mathe', 'is-mathe'], englisch: ['Englisch', 'is-englisch'], vu: ['VU', 'is-vu'] };
  const fachOf = (t) => t.fach || 'deutsch';
  const LV = { 1: 'leicht', 2: 'mittel', 3: 'schwer', 4: 'Profi' };
  let W = Object.assign({ fach: 'deutsch', klasse: 1 }, R.load('wahl', {}));
  if (!FACH[W.fach] || (W.fach === 'vu' && !W.vu)) W.fach = 'deutsch';
  let T = null;   // laufende Übung
  const stand = () => R.load('stand', {}) || {};
  const tone = (p) => (p >= 80 ? 'ok' : p >= 50 ? 'mid' : 'no');
  const n1 = (n, one, many) => n + ' ' + (n === 1 ? one : many);

  // ------------------------------------------------------------ Themen laden
  const have = new Set();
  function load(from, extra) {
    return fetch(from + 'index.html', { cache: 'no-cache' }).then(r => r.text()).then(html => {
      const v = (html.match(/engine\.js\?(v=\w+)/) || [])[1];
      const list = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).concat(extra ? extra + (v ? '?' + v : '') : []).map(s => s[0] === '/' ? s : from + s)
        .filter(s => !/^\/\//.test(s) && !/\/(?:app|blatt|cards|merkheft|tts|seite|qrcode|hos-results)\.js/.test(s) && !/topics\/ikm_/.test(s) && !have.has(s.split('?')[0]));
      return new Promise((ok, no) => {
        let open = list.length; if (!open) return ok();
        list.forEach(src => { have.add(src.split('?')[0]); const s = document.createElement('script'); s.src = src; s.async = false; s.onload = () => { if (!--open) ok(); }; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
      });
    });
  }
  let vuReady = false, vuJob = null;
  const loadVU = () => vuJob || (vuJob = load(VU).then(() => { vuReady = true; }).catch(e => { vuJob = null; throw e; }));
  const failed = () => { stage.innerHTML = '<section class="hos-panel"><p>Die Aufgaben konnten nicht geladen werden. Prüfe die Internetverbindung und lade die Seite neu.</p></section>'; bottom.innerHTML = '<div class="hos-feedback bad">Laden fehlgeschlagen.</div>'; };
  const topicsOf = (fach, kl) => {
    const l = UB.topics.filter(t => !t.review && t.area !== 'ikm' && fachOf(t) === fach && t.klassen.includes(kl) && !UB.online.PAPER.includes(t.id)), ord = UB.ORDER && UB.ORDER[fach + '-' + kl];
    if (!ord) return l; const pos = (t) => { const i = ord.indexOf(t.id); return i < 0 ? ord.length + l.indexOf(t) : i; };
    return l.slice().sort((a, b) => pos(a) - pos(b));
  };

  function subject(f) { document.body.className = 'hos-app subject-' + f; const b = $('#badge'); b.className = 'badge-main ' + FACH[f][1]; b.textContent = FACH[f][0]; }
  const seg = (k, opts, cur) => '<div class="hos-seg">' + opts.map(o => '<button type="button" data-k="' + k + '" data-v="' + o[0] + '"' + (String(o[0]) === String(cur) ? ' class="active"' : '') + '>' + esc(o[1]) + '</button>').join('') + '</div>';
  const go = (h) => { if (location.hash === '#' + h || (!h && !location.hash)) route(); else location.hash = h; };

  // ------------------------------------------------------------ Adresse
  function route() {
    keys.hidden = true;
    const h = decodeURIComponent(location.hash.slice(1));
    if (/^vu(?:$|-)/.test(h) || (!h && W.fach === 'vu')) {
      if (!vuReady) { stage.innerHTML = '<section class="hos-panel"><p class="hos-muted">Die Aufgaben werden geladen …</p></section>'; loadVU().then(route).catch(failed); return; }
      W.vu = true;
    }
    const f = h.match(/^([a-z]+)(?:-([1-4]))?$/);
    if (f && FACH[f[1]]) { W.fach = f[1]; if (f[2]) W.klasse = +f[2]; return viewCatalog(); }
    const m = h.match(/^([a-z0-9-]+?)(?:-([1-4]))?(?:-([1-6]|v\d+))?(-lesen)?$/), t = m && UB.topics.find(x => x.id === m[1] && !x.review);
    if (!t) return viewCatalog();
    W.fach = fachOf(t); if (!t.klassen.includes(W.klasse)) W.klasse = t.klassen[0];
    if (m[2] && t.levels[m[2]]) return m[4] && canRead(t) ? startRun(t, +m[2], /^v/.test(m[3]) ? m[3] : '1', true) : startRun(t, +m[2], m[3] || newSet());
    viewTopic(t);
  }
  const canRead = (t) => !!t.lesen && t.lesen();   // VU: eigener Lesetext je Thema (vu_lesen.js)
  const newSet = () => 'v' + (6 * (16667 + Math.floor(Math.random() * 149990)) + Math.floor(Math.random() * 6));

  // ------------------------------------------------------------ Themenliste
  function dots(t) { const s = stand(); return '<span class="dots" title="Stufe 1 bis 4">' + [1, 2, 3, 4].map(l => { const x = s[t.id + '|' + l]; return '<i' + (x ? ' class="' + tone(x.p) + '"' : '') + '></i>'; }).join('') + '</span>'; }
  const item = (t, sub) => '<button type="button" class="cat-item" data-topic="' + t.id + '"><img src="' + IMG(t.img) + '" alt="" loading="lazy"><span><b>' + esc(t.title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' + dots(t) + '</button>';
  function viewCatalog() {
    if (W.fach === 'vu' && !vuReady) return route();
    T = null; subject(W.fach); R.save('wahl', W);
    top.innerHTML = seg('fach', Object.keys(FACH).filter(f => f !== 'vu' || W.vu).map(f => [f, FACH[f][0]]), W.fach) + '<b class="small">Klasse:</b>' + seg('klasse', [[1, '1.'], [2, '2.'], [3, '3.'], [4, '4.']], W.klasse) + '<span class="hos-spacer"></span><span class="hos-muted small">Die Punkte zeigen, welche Stufen du schon geübt hast.</span>';
    stage.className = 'hos-stage one';
    stage.innerHTML = '<section class="hos-panel scroll"><input type="search" class="cat-search" id="q" placeholder="Thema suchen oder Blatt-Code eingeben" aria-label="Thema suchen"><div id="list"></div></section>';
    bottom.innerHTML = '<div class="hos-feedback">Wähle ein Thema.</div>' + paper(W.fach, 'Übungsblätter zum Ausdrucken');
    const q = $('#q'); q.addEventListener('input', () => paintList(q.value)); paintList('');
  }
  const paper = (h, text, cls) => /^vu(?:$|-)/.test(h) ? '' : '<a class="hos-btn' + (cls || '') + '" href="/uebungsblaetter/#' + h + '">' + text + '</a>';   // VU-Blätter druckt die Lehrperson
  function paintList(q) {
    const list = topicsOf(W.fach, W.klasse); let h = ''; q = q.trim().toLowerCase();
    if (q) {
      if (/^(?:code:?\s*)?vu-[a-z]{3}/.test(q) && !vuReady) { $('#list').innerHTML = '<p class="hos-muted">Einen Moment …</p>'; loadVU().then(() => { const x = $('#q'); if (x) paintList(x.value); }).catch(failed); return; }
      const c = q.replace(/^code:?\s*/, ''), only = /^vu-/.test(c) && UB.topics.find(x => x.id === c);
      if (only) h += '<div class="cat-area">Dein Blatt</div><div class="cat-grid">' + item(only) + '</div>';
      const m = q.replace(/^code:?\s*/, '').match(/^([a-z0-9-]+?)-([1-4])-([1-6]|v\d+)(-lesen)?$/), t = m && UB.topics.find(x => x.id === m[1]);
      if (t) h += '<div class="cat-area">Dein Blatt</div><div class="cat-grid"><button type="button" class="cat-item" data-go="' + esc(m[0]) + '"><img src="' + IMG(t.img) + '" alt=""><span><b>' + esc(t.title) + '</b><small>Stufe ' + m[2] + (m[4] ? ' · Lesetext' : ' · Blatt ' + esc(m[3].replace('v', ''))) + '</small></span></button></div>';
      const hit = (x) => (x.title + ' ' + x.id).toLowerCase().includes(q), here = list.filter(hit), other = q.length < 3 || only ? [] : UB.topics.filter(x => !x.review && (fachOf(x) !== 'vu' || W.vu) && x.area !== 'ikm' && !UB.online.PAPER.includes(x.id) && !list.includes(x) && hit(x)).slice(0, 24);
      if (here.length) h += '<div class="cat-area">Gefunden</div><div class="cat-grid">' + here.map(x => item(x)).join('') + '</div>';
      if (other.length) h += '<div class="cat-area">Andere Klassen und Fächer</div><div class="cat-grid">' + other.map(x => item(x, FACH[fachOf(x)][0] + ' · ' + x.klassen.map(k => k + '.').join(', ') + ' Klasse')).join('') + '</div>';
      $('#list').innerHTML = h || '<p class="hos-muted">Kein Thema gefunden.</p>'; return;
    }
    Object.keys(UB.AREAS).forEach(a => { const ts = UB.areaTopics(list, a, W.klasse); if (ts.length) h += '<div class="cat-area">' + esc(UB.areaTitle(a, W.klasse)) + '</div><div class="cat-grid">' + ts.map(t => item(t)).join('') + '</div>'; });
    if (W.klasse > 2 && W.fach !== 'vu') h += '<div class="cat-area">iKM PLUS</div><div class="cat-grid"><a class="cat-item" href="/portal/modules/ikm-training/#' + W.fach + '"><img src="' + IMG('Lob_Ziel') + '" alt=""><span><b>iKM PLUS Training</b><small>üben wie bei der Testung</small></span></a></div>';
    $('#list').innerHTML = h;
  }

  // ------------------------------------------------------------ Thema: Stufe wählen
  const readBox = (t, s) => !canRead(t) ? '' : '<div class="rd"><img src="' + IMG('Lesen_Buch-Stehend') + '" alt=""><div><b>Lesen: ' + esc(UB.vuLese.title(t.id)) + '</b><div class="hos-muted small">' + esc(UB.vuLese.art(t.id)) + ' mit Aufgaben wie bei der iKM PLUS. Je höher die Stufe, desto länger der Text.</div><div class="rd-b">' +
    [1, 2, 3].map(l => { const x = s[t.id + '|L' + l]; return '<button type="button" class="hos-btn small" data-read="' + l + '" data-id="' + t.id + '">Stufe ' + l + (x ? ' · ' + x.p + ' %' : '') + '</button>'; }).join('') + '</div></div></div>';
  function viewTopic(t) {
    T = null; subject(fachOf(t)); const s = stand();
    top.innerHTML = '<button type="button" class="hos-btn small" data-home="1">← Themen</button><span class="hos-pill"><b>' + esc(t.title) + '</b></span>';
    stage.className = 'hos-stage one';
    stage.innerHTML = '<section class="hos-panel scroll"><div class="th-head"><img src="' + IMG(t.img) + '" alt=""><div><h2>' + esc(t.title) + '</h2><div class="hos-muted">Wähle eine Stufe. Du bekommst jedes Mal neue Aufgaben.</div></div></div><div class="lv-grid">' +
      [1, 2, 3, 4].filter(l => t.levels[l]).map(l => {
        const n = build(t, l, 'b1').screens.length, x = s[t.id + '|' + l];
        return '<button type="button" class="lv" data-level="' + l + '" data-id="' + t.id + '"' + (n ? '' : ' disabled') + '><b>Stufe ' + l + ' · ' + LV[l] + '</b><ul>' + t.levels[l].ichkann.map(i => '<li>' + esc(i) + '</li>').join('') + '</ul><span class="last">' + (!n ? 'Diese Stufe gibt es nur auf dem Blatt.' : x ? 'Zuletzt ' + x.p + ' % auf Anhieb richtig' : n1(n, 'Aufgabe', 'Aufgaben')) + '</span></button>';
      }).join('') + '</div>' + readBox(t, s) + (t.merk ? '<details class="ix-merk"><summary>Merkkasten</summary><div>' + t.merk + '</div></details>' : '') + '</section>';
    bottom.innerHTML = '<div class="hos-feedback">Tippe auf eine Stufe, dann geht es los.</div>' + paper(t.id, 'Blatt ausdrucken');
  }

  // ------------------------------------------------------------ Übung aufbauen
  function build(t, level, set, read) {
    const tasks = read ? t.read(level, /^v/.test(set) ? set : 'b1') : t.mix && (/^v/.test(set) || set === 'b1') ? t.mix(level, set) : t.build(level, UB.makeRng(t.id + '|' + level + '|' + (/^v/.test(set) ? set : 'b' + String(set).replace(/^b/, ''))));
    const screens = [], paper = [], info = []; let ctx = '', fresh = true;
    tasks.forEach(k => {
      if (k.solOnly) return;
      const text = (h) => { ctx = fresh ? ctx + h : h; fresh = true; };
      if (k.plain) { text(k.body); return; }
      const c = UB.online.convert(k, t);
      if (c.kind === 'info') { if (/class="story/.test(k.body)) text(k.body); else info.push('<b>' + esc(k.title) + '</b>' + k.body); return; }
      fresh = false;
      if (c.kind === 'print') { paper.push(k.title); return; }
      const st = $('.story', c.el), own = st && !$('input, select, textarea, .ix-opt', st) && st.textContent.length > 350 ? st : null; let left = ctx;
      if (own) { left = own.outerHTML; own.remove(); }
      screens.push({ title: k.title, instr: k.instr, how: c.how, el: c.el, sol: c.sol, slots: c.slots, left, tries: 0, math: c.math });
    });
    return { screens, paper, info };
  }
  function startRun(t, level, set, read) {
    const b = build(t, level, set, read);
    if (!b.screens.length) return viewTopic(t);
    T = Object.assign({ t, level, set, read: !!read, key: t.id + '|' + (read ? 'L' : '') + level, code: t.id + '-' + level + '-' + set + (read ? '-lesen' : ''), cur: 0, saved: false, t0: Date.now() }, b);
    T.screens.forEach((sc, i) => {
      const d = document.createElement('div'); d.className = 'ubx'; d.hidden = true;
      d.innerHTML = '<div class="task"><h3><span class="nr">' + (i + 1) + '</span>' + esc(sc.title) + '</h3>' + (sc.instr ? '<p class="instr">' + esc(sc.instr) + '</p>' : '') + (sc.how ? '<p class="how">' + esc(sc.how) + '</p>' : '') + '</div>';
      $$('table', sc.el).forEach(x => { const w = document.createElement('div'); w.className = 'ix-scroll'; x.replaceWith(w); w.appendChild(x); });
      if (t.lang === 'en') sc.el.lang = 'en';
      $('.task', d).appendChild(sc.el); sc.box = d; keysFor(sc);
      d.addEventListener('ixchange', () => { if (sc.done) return; sc.sure = false; sc.msg = null; paintBottom(); });
    });
    viewRun();
  }
  function viewRun() {
    subject(fachOf(T.t));
    stage.innerHTML = '<section class="hos-panel scroll" id="left"><div class="ubx" id="leftIn"></div></section><section class="hos-panel scroll" id="right"></section>';
    const r = $('#right'); T.screens.forEach(s => r.appendChild(s.box));
    const m = [T.t.merk].concat(T.info).filter(Boolean);
    if (m.length) r.insertAdjacentHTML('beforeend', '<details class="ix-merk ubx"><summary>Merkkasten zum Thema</summary>' + m.map(x => '<div>' + x + '</div>').join('') + '</details>');
    show(T.cur, true);
  }
  function show(i, force) {
    i = Math.max(0, Math.min(T.screens.length - 1, i)); const prev = T.screens[T.cur], sc = T.screens[i]; T.cur = i; T.view = 'run';
    T.screens.forEach(s => { s.box.hidden = s !== sc; }); stage.className = 'hos-stage ' + (sc.left ? 'two' : 'one');
    $('#left').hidden = !sc.left; if (sc.left && (force || prev.left !== sc.left || !$('#leftIn').innerHTML)) { $('#leftIn').innerHTML = sc.left; $('#left').scrollTop = 0; }
    sc.slots.forEach(x => { if (x.el && x.el.fit) x.el.fit(); });
    $('#right').scrollTop = 0; keys.hidden = true; paintTop(); paintBottom();
    if (!force || i) { const y = sc.left && innerWidth <= 1000 && prev && prev.left === sc.left ? $('#right') : $('.hos-main'); if (innerWidth <= 1000) y.scrollIntoView({ block: 'start' }); }
  }
  const pts = (sc) => ({ first: sc.slots.filter(s => s.pt === 2).length, second: sc.slots.filter(s => s.pt === 1).length, all: sc.slots.length });
  const state = (sc) => { if (!sc.done) return ''; const p = pts(sc); return p.first === p.all ? ' done' : p.first + p.second ? ' part' : ' bad'; };
  function paintTop() {
    top.innerHTML = '<button type="button" class="hos-btn small" data-topicview="1">← Stufen</button><span class="hos-pill"><b>' + esc(T.t.title) + '</b>&nbsp;· Stufe ' + T.level + (T.read ? ' · Lesetext' : /^v/.test(T.set) ? '' : ' · Blatt ' + T.set) + '</span><div class="hos-steps">' +
      T.screens.map((s, i) => '<button type="button" class="hos-step' + (i === T.cur ? ' current' : '') + state(s) + '" data-step="' + i + '" aria-label="Aufgabe ' + (i + 1) + '">' + (i + 1) + '</button>').join('') + '</div>';
  }
  function paintBottom() {
    const sc = T.screens[T.cur], last = T.screens.every((s, i) => i === T.cur || s.done), p = pts(sc);
    let f = sc.msg, cls = sc.cls || '', b = '';
    if (sc.done) {
      f = f || (p.first === p.all ? 'Alles auf Anhieb richtig. Stark!' : p.first + ' von ' + p.all + ' auf Anhieb richtig' + (p.second ? ', ' + p.second + ' im zweiten Versuch' : '') + '.'); cls = p.first === p.all ? 'good' : p.first + p.second >= p.all / 2 ? 'warn' : 'bad';
      b = '<button type="button" class="hos-btn primary" id="next">' + (last ? 'Zum Ergebnis' : 'Weiter →') + '</button>';
    } else if (sc.judge) { f = f || 'Vergleiche mit der Musterlösung und entscheide: Passt deine Antwort?'; }
    else {
      f = f || (sc.tries ? 'Verbessere die roten Stellen.' : 'Aufgabe ' + (T.cur + 1) + ' von ' + T.screens.length);
      b = (sc.tries ? '<button type="button" class="hos-btn" id="solve">Lösung zeigen</button>' : T.screens.length > 1 ? '<button type="button" class="hos-btn soft" id="skip">Überspringen</button>' : '') + '<button type="button" class="hos-btn primary" id="check">' + (sc.tries ? 'Erneut prüfen' : 'Prüfen') + '</button>';
    }
    bottom.innerHTML = '<div class="hos-feedback ' + cls + '" role="status" aria-live="polite">' + esc(f) + '</div>' + b;
  }

  // ------------------------------------------------------------ Prüfen
  function check(giveUp) {
    const sc = T.screens[T.cur]; if (sc.done || sc.judge) return;
    const todo = sc.slots.filter(s => s.pt == null), empty = todo.filter(s => !s.optional && s.check() === 'empty'), some = todo.some(s => s.filled());
    if (!giveUp) {
      if (!some && !sc.slots.some(s => s.preset)) { sc.msg = 'Beantworte zuerst die Aufgabe.'; sc.cls = 'warn'; paintBottom(); return; }
      if (empty.length && !sc.sure) { sc.sure = true; sc.msg = 'Noch ' + n1(empty.length, 'Stelle ist', 'Stellen sind') + ' frei. Fülle sie aus oder tippe noch einmal auf „Prüfen“.'; sc.cls = 'warn'; paintBottom(); focus(empty[0]); return; }
    }
    sc.tries++; const fin = giveUp || sc.tries >= 2; let wrong = 0, near = 0, firstBad = null;
    todo.forEach(s => {
      const r = s.check();
      if (s.kind === 'open') { s.lock(); s.wait = r !== 'empty'; if (!s.wait) { s.pt = 0; s.reveal(); } else judge(s, sc); return; }
      if (r === 'ok') { s.pt = sc.tries === 1 && !giveUp ? 2 : 1; s.mark('ok'); s.lock(); return; }
      wrong++; if (UB.online.NEAR.includes(r)) near++; firstBad = firstBad || s;
      if (!fin) { if (r !== 'empty' || s.optional) s.mark(r, true); return; }
      if (r !== 'empty' || s.optional) s.mark(UB.online.NEAR.includes(r) ? 'no' : r, false); s.lock(); s.reveal(); s.pt = 0;
      if (s.override && r !== 'empty') own(s, sc);
    });
    sc.judge = sc.slots.some(s => s.wait && s.pt == null); sc.sure = false; sc.cls = ''; sc.msg = null;
    if (!fin && wrong) { sc.msg = (near === wrong && near ? 'Fast geschafft! ' : '') + n1(wrong, 'Stelle stimmt', 'Stellen stimmen') + ' noch nicht. Verbessere und prüfe noch einmal.'; sc.cls = 'warn'; }
    settle(sc);
    if (firstBad && firstBad.at && innerWidth <= 1000) firstBad.at.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function settle(sc) {
    sc.judge = sc.slots.some(s => s.wait && s.pt == null);
    if (!sc.done && sc.slots.every(s => s.pt != null)) {
      sc.done = true; sc.msg = null; keys.hidden = true;
      sc.slots.forEach(s => R.answer(s.pt === 2, T.t.title));
      const d = document.createElement('details'); d.className = 'ix-solbox'; d.innerHTML = '<summary>Ganze Lösung ansehen</summary>'; d.appendChild(sc.sol); sc.box.appendChild(d);
      $$('table', sc.sol).forEach(x => { const w = document.createElement('div'); w.className = 'ix-scroll'; x.replaceWith(w); w.appendChild(x); });
    }
    paintTop(); paintBottom();
  }
  // offene Antwort: selbst mit der Musterlösung vergleichen
  function judge(s, sc) {
    const d = document.createElement('div'); d.className = 'ix-judge';
    d.innerHTML = '<span><b>Musterlösung:</b> ' + esc(UB.online.show(s.exp)) + '</span><button type="button" class="hos-btn small">Passt</button><button type="button" class="hos-btn small">Passt nicht</button>';
    const b = $$('button', d); b.forEach((x, i) => x.addEventListener('click', () => { if (sc.done && s.pt != null) return; s.pt = i ? 0 : 2; b[0].classList.toggle('on1', !i); b[1].classList.toggle('on0', !!i); s.el.classList.remove('ix-ok', 'ix-no'); s.el.classList.add(i ? 'ix-no' : 'ix-ok'); settle(sc); }));
    s.el.parentElement.classList.contains('ix-td') ? s.el.parentElement.appendChild(d) : s.el.insertAdjacentElement('afterend', d);
  }
  // Sätze lassen sich oft auch anders richtig sagen
  function own(s, sc) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'hos-btn small soft ix-own'; b.textContent = 'Meine Antwort passt auch';
    b.addEventListener('click', () => { s.pt = 1; s.el.classList.remove('ix-no'); s.el.classList.add('ix-ok'); b.remove(); sc.msg = null; paintTop(); paintBottom(); });
    const n = s.el.nextElementSibling; (n || s.el).insertAdjacentElement('afterend', b);
  }
  const focus = (s) => { const e = s.el || s.at; if (e && e.focus) { e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'center', behavior: 'smooth' }); } };

  // ------------------------------------------------------------ Sonderzeichen-Leiste (nur Zeichen, die in der Aufgabe vorkommen)
  function keysFor(sc) {
    const inp = sc.slots.filter(s => s.el); if (!inp.length) return;
    const all = inp.map(s => s.mode === 'calc' ? s.exp.split(/[=≈→]/).pop() : s.exp).join(' '), k = [];
    if (sc.math) { [['−', /[−-]\s?\(?[\d√a-z]/], ['·', /·/], [':', /\s:\s/], ['/', /\//], ['²', /\^2/], ['³', /\^3/], ['^', /\^(?![23](?!\d))/], ['√', /√/], ['(', /\(/], [')', /\)/], ['|', /\|/], ['<', /</], ['>', />/], ['π', /π/], ['°', /°/], ['α', /α/], ['β', /β/], ['γ', /γ/]].forEach(x => { if (x[1].test(all)) k.push(x[0]); }); }
    else if (/„/.test(all)) k.push('„', '“', ':', ',', '!', '?');
    else return; if (!k.length) return;
    inp.forEach(s => s.el.addEventListener('focus', () => { if (s.el.readOnly) return; keys.innerHTML = k.map(c => '<button type="button" tabindex="-1">' + esc(c) + '</button>').join(''); keys.hidden = false; keys.el = s.el; }));
  }
  keys.addEventListener('pointerdown', e => e.preventDefault());
  keys.addEventListener('mousedown', e => e.preventDefault());
  keys.addEventListener('click', e => { const b = e.target.closest('button'), x = keys.el; if (!b || !x || x.readOnly) return; const c = b.textContent, a = x.selectionStart, z = x.selectionEnd; x.value = x.value.slice(0, a) + c + x.value.slice(z); x.focus(); x.setSelectionRange(a + c.length, a + c.length); x.dispatchEvent(new Event('input')); });
  document.addEventListener('focusin', e => { if (!e.target.matches('.ix-in, .ix-txt')) { if (!e.target.closest('#keys')) keys.hidden = true; } });

  // ------------------------------------------------------------ Ergebnis
  function viewResult() {
    const openT = T.screens.filter(s => !s.done).length, sum = T.screens.reduce((a, s) => { const p = pts(s); a.first += p.first; a.second += p.second; a.all += p.all; return a; }, { first: 0, second: 0, all: 0 });
    const p = Math.round(sum.first / sum.all * 100); T.view = 'result'; keys.hidden = true;
    if (!T.saved && !openT) {
      T.saved = true; const s = stand(); s[T.key] = { p, d: Date.now() }; R.save('stand', s);
      R.round({ score: sum.first, total: sum.all, label: FACH[fachOf(T.t)][0] + ': ' + T.t.title + (T.read ? ' (Lesetext)' : '') + ', Stufe ' + T.level, wrong: T.screens.filter(x => pts(x).first < pts(x).all).map(x => x.title + ': ' + pts(x).first + ' von ' + pts(x).all) });
    }
    top.innerHTML = '<button type="button" class="hos-btn small" data-topicview="1">← Stufen</button><span class="hos-pill"><b>Ergebnis</b>&nbsp;· ' + esc(T.t.title) + ' · Stufe ' + T.level + '</span>';
    stage.className = 'hos-stage one';
    const img = p >= 80 ? 'Lob_Pokal' : p >= 50 ? 'Lob_Daumen-Hoch' : 'Gesicht_Nachdenken-Idee', code = T.code;
    stage.innerHTML = '<section class="hos-panel scroll"><div class="res-head"><img src="' + IMG(img) + '" alt=""><div><div class="res-big">' + sum.first + ' von ' + sum.all + ' auf Anhieb richtig</div><div class="hos-muted">' +
      (sum.second ? n1(sum.second, 'Stelle hast', 'Stellen hast') + ' du im zweiten Versuch geschafft. ' : '') + (openT ? n1(openT, 'Aufgabe ist', 'Aufgaben sind') + ' noch offen. Mach sie fertig, dann wird dein Ergebnis gespeichert.' : p >= 80 ? 'Das sitzt! Probier die nächste Stufe.' : p >= 50 ? 'Gut! Mit neuen Aufgaben wirst du noch sicherer.' : 'Lies den Merkkasten und übe diese Stufe noch einmal.') + '</div></div></div>' +
      '<table class="res-t">' + T.screens.map((s, i) => { const x = pts(s), c = !s.done ? '' : tone(x.first / x.all * 100); return '<tr data-step="' + i + '" tabindex="0"><td>' + (i + 1) + '. ' + esc(s.title) + '</td><td class="r ' + c + '">' + (s.done ? x.first + ' / ' + x.all : 'offen') + '</td></tr>'; }).join('') + '</table>' +
      '<p class="hos-muted small">Tippe auf eine Aufgabe, um sie noch einmal anzusehen.' + (T.paper.length ? ' Nur auf dem ausgedruckten Blatt: ' + esc(T.paper.join(', ')) + '.' : '') + '</p></section>';
    const nx = T.level < 4 && T.t.levels[T.level + 1] && build(T.t, T.level + 1, 'b1', T.read).screens.length;
    bottom.innerHTML = '<div class="hos-feedback ' + (openT ? 'warn' : 'good') + '">' + (openT ? 'Noch nicht fertig.' : 'Gespeichert. Unter „Meine Ergebnisse“ (oben) kannst du es zeigen.') + '</div>' + paper(code, 'Blatt ausdrucken', ' soft') +
      '<button type="button" class="hos-btn' + (p >= 80 && nx ? '' : ' primary') + '" id="again">Neue Aufgaben</button>' + (nx ? '<button type="button" class="hos-btn' + (p >= 80 ? ' primary' : '') + '" id="up">Stufe ' + (T.level + 1) + ' →</button>' : '');
  }

  // ------------------------------------------------------------ Bedienung
  document.addEventListener('click', e => {
    const t = e.target.closest('button, tr[data-step]'); if (!t || t.closest('#keys')) return; const d = t.dataset;
    if (d.k) { W[d.k] = d.k === 'klasse' ? +d.v : d.v; if (location.hash) history.replaceState(null, '', location.pathname + location.search); viewCatalog(); return; }
    if (d.topic) { go(d.topic); return; }
    if (d.go) { go(d.go); return; }
    if (d.home) { history.replaceState(null, '', location.pathname + location.search); viewCatalog(); return; }
    if (d.read) { go(d.id + '-' + d.read + '-1-lesen'); return; }
    if (d.level) { go(d.id + '-' + d.level + '-' + newSet()); return; }
    if (d.topicview) { go(T.t.id); return; }
    if (!T) return;
    if (d.step != null) { if (T.view === 'result') { T.cur = +d.step; viewRun(); } else show(+d.step); return; }
    if (t.id === 'check') check(false);
    else if (t.id === 'solve') check(true);
    else if (t.id === 'skip') { const n = T.screens.findIndex((s, i) => i > T.cur && !s.done); if (n >= 0) show(n); else viewResult(); }
    else if (t.id === 'next') { let n = T.screens.findIndex((s, i) => i > T.cur && !s.done); if (n < 0) n = T.screens.findIndex(s => !s.done); if (n < 0) viewResult(); else show(n); }
    else if (t.id === 'again') go(T.t.id + '-' + T.level + '-' + newSet() + (T.read ? '-lesen' : ''));
    else if (t.id === 'up') go(T.t.id + '-' + (T.level + 1) + '-' + newSet() + (T.read ? '-lesen' : ''));
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !T || T.view !== 'run') return; const x = e.target; if (!x.matches('.ix-in, .ix-txt') || x.dataset.long) return;
    e.preventDefault(); const l = T.screens[T.cur].slots.filter(s => s.el && !s.el.readOnly).map(s => s.el), n = l.slice(l.indexOf(x) + 1).find(y => !y.value.trim()) || l.find(y => !y.value.trim()); if (n) n.focus(); else check(false);
  });

  load(GEN, 'online.js').then(() => { window.addEventListener('hashchange', route); window.Ueben = { state: () => T, loadVU }; route(); }).catch(failed);
})();
