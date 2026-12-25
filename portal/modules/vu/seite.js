/* VU-Materialien für Lehrpersonen.
   Übersicht nach Klasse und Epoche → Mappe eines Themas mit allen Materialien → drucken (einzeln oder als Paket).
   Themen und Baukasten: ../uebungsblaetter (vu.js, vu_lesen.js, topics/vu_*.js); bauen und drucken: ../uebungsblaetter/blatt.js
   Neue VU-Themen-Dateien nur hier in die index.html eintragen; „Üben am Bildschirm“ (../ueben) liest diese Liste mit.

   Epochen und Themen je Klasse: ../uebungsblaetter/vu_plan.js
   Adresse: #klasse-2 · #merkheft-2 · #vu-rom (Mappe) · #vu-rom-info · #vu-rom-ablauf · #vu-rom-inhalt
            #vu-rom-2 (sechs Blätter, Stufe 2) · #vu-rom-2-4 (nur Blatt 4) · #vu-rom-2-v600006 (neue Blätter) · dazu -lesen, -domino, -memory, -trimino
            #vu-rom-2-v600006-lzk (LZK mit dieser Nummer; ohne Nummer wird sie zufällig erzeugt)
            #klasse-4-vu-europa-… (Thema aus Sicht der 4. Klasse, wenn es in mehreren Klassen vorkommt) */
(function () {
  'use strict';
  const { esc } = UB, P = UB.blatt, $ = (id) => document.getElementById(id);
  const SUS = 'https://chatisthisreal.at/ueben/', BASIS = 'https://chatisthisreal.at/vu/';
  const topics = UB.topics.filter(t => t.fach === 'vu' && !t.review), by = (id) => topics.find(t => t.id === id);
  const MAT = ['ablauf', 'info', 'lesen', 'blatt', 'karten', 'lzk', 'inhalt'], KARTEN = ['domino', 'memory', 'trimino'];
  const OHNE = ['ablauf', 'info', 'inhalt'];   // gilt für alle Stufen
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem('vu-' + k)) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('vu-' + k, JSON.stringify(v)); } catch (e) { /* ohne Speicher geht es auch */ } };
  const state = { view: 'liste', klasse: 1, topic: null, level: 1, mat: 'ablauf', karte: 'memory', blatt: 0, v: {}, loesung: false };
  Object.assign(state, load('wahl', {}));

  // QR-Code als SVG (lib/qrcode.js)
  UB.qr = (text) => {
    const q = qrcode(0, 'M'); q.addData(text); q.make(); const n = q.getModuleCount(); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let w = 1; while (x + w < n && q.isDark(y, x + w)) w++; d += 'M' + x + ' ' + y + 'h' + w + 'v1h-' + w + 'z'; x += w; }
    return '<svg viewBox="-1 -1 ' + (n + 2) + ' ' + (n + 2) + '" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><path fill="#fff" d="M-1 -1h' + (n + 2) + 'v' + (n + 2) + 'h-' + (n + 2) + 'z"/><path d="' + d + '"/></svg>';
  };

  // ------------------------------------------------------------ Zufall und LZK-Nummern
  const neu = () => String(6 * (16667 + Math.floor(Math.random() * 149990)));
  // Die LZK ist immer zufällig, bleibt aber auf diesem Gerät gleich, bis man „Neue LZK“ wählt – so passt die Lösung später noch dazu.
  const lzk = load('lzk', {});
  function lzkNr(t, L, set) { const k = t.id + '|' + L; if (set || !lzk[k]) { lzk[k] = set || neu(); save('lzk', lzk); } return lzk[k]; }

  // ------------------------------------------------------------ Adresse
  function read() {
    const h = decodeURIComponent(location.hash.slice(1)); let m;
    if ((m = h.match(/^(?:merkheft|merkheft-vu)(?:-([1-4]))?$/))) { state.view = 'merkheft'; if (m[1]) state.klasse = +m[1]; return; }
    if ((m = h.match(/^klasse-([1-4])$/))) { state.view = 'liste'; state.klasse = +m[1]; return; }
    const kl = h.match(/^klasse-([1-4])-(?=vu-)/);   // Thema, das in mehreren Klassen vorkommt: Klasse steht im Link
    if (kl) state.klasse = +kl[1];
    m = h.replace(/^klasse-[1-4]-/, '').match(/^(vu-[a-z0-9-]+?)(?:-([1-4]))?(?:-(\d+|v\d+))?(?:-(ablauf|info|lesen|lzk|inhalt|domino|memory|trimino))?$/); const t = m && by(m[1]);
    if (!t) { state.view = 'liste'; return; }
    if (state.topic !== t.id) { state.v = {}; state.loesung = false; }
    state.view = 'mappe'; state.topic = t.id; state.blatt = 0; if (!t.klassen.includes(state.klasse)) state.klasse = t.klassen[0];
    if (m[2]) state.level = Math.min(3, +m[2]);
    const f = m[4]; state.mat = KARTEN.includes(f) ? 'karten' : f || (m[2] ? 'blatt' : 'ablauf'); if (KARTEN.includes(f)) state.karte = f;
    if (state.mat === 'lesen' && !t.lesen()) state.mat = 'ablauf';
    if (state.mat === 'karten' && !karten(t, state.level).length) state.mat = t.ernst ? 'ablauf' : 'blatt';
    const v = m[3] && m[3][0] === 'v' ? m[3].slice(1) : null;
    if (state.mat === 'lzk') { if (v) lzkNr(t, state.level, String(+v - +v % 2)); }
    else if (state.mat === 'blatt' && +v % 6) { state.v.blatt = String(+v - +v % 6); state.blatt = +v % 6 + 1; }   // Code von einem einzelnen Zusatzblatt
    else { state.v[state.mat] = v; if (state.mat === 'blatt' && !v && +m[3] >= 1 && +m[3] <= 6) state.blatt = +m[3]; }
  }
  function hash() {
    if (state.view === 'merkheft') return 'merkheft-' + state.klasse;
    if (state.view === 'liste') return 'klasse-' + state.klasse;
    const t = by(state.topic), id = (state.klasse !== t.klassen[0] ? 'klasse-' + state.klasse + '-' : '') + t.id, v = state.v[state.mat] ? '-v' + state.v[state.mat] : '';
    if (state.mat === 'ablauf') return id; if (OHNE.includes(state.mat)) return id + '-' + state.mat;
    if (state.mat === 'lzk') return id + '-' + state.level + '-v' + lzkNr(t, state.level) + '-lzk';
    if (state.mat === 'blatt') return id + '-' + state.level + (v ? '-v' + (+state.v.blatt + (state.blatt ? state.blatt - 1 : 0)) : state.blatt ? '-' + state.blatt : '');
    return id + '-' + state.level + v + '-' + (state.mat === 'karten' ? state.karte : state.mat);
  }
  const write = () => { history.replaceState(null, '', location.pathname + '#' + hash()); save('wahl', { klasse: state.klasse, level: state.level }); };
  const open = (h) => { if (location.hash === '#' + h) { read(); render(); } else location.hash = h; };

  // ------------------------------------------------------------ Materialien eines Themas
  const karten = (t, L) => { const a = UB.cards.available(t, L); return KARTEN.filter(f => a[f]); };
  const NAME = { ablauf: 'Unterrichtsablauf', info: 'Infoblatt', lesen: 'Leseblatt', blatt: 'Übungsblätter', karten: 'Karten', lzk: 'LZK', inhalt: 'Alle Aufgaben' };
  const ICON = { ablauf: 'Planen_Kalender', info: 'Erklaeren_Tafel-Idee', lesen: 'Lesen_Buch-Stehend', blatt: 'Original_Notizbuch', karten: 'Basteln_Schere', lzk: 'Lob_Checkliste', inhalt: 'Schreiben_Stift-Heft' };
  const SUB = {
    ablauf: () => 'Lernziele und fünf Stunden', info: () => 'mit QR-Code zum Üben',
    lesen: (t) => '„' + UB.vuLese.title(t.id) + '“', blatt: () => 'sechs Methoden, Stationen',
    karten: (t, l) => l.length ? l.map(f => UB.cards.FORMATS[f].label).join(', ') : 'auf dieser Stufe nicht möglich', lzk: () => 'Gruppe A und B, zufällig', inhalt: () => 'mit allen Lösungen'
  };
  // Welche Einzelblätter gehören dazu? Ergebnis: Teile für blatt.js
  function parts(t, mat, L, solution) {
    const o = { level: L, klasse: state.klasse, solution }, v = state.v[mat], one = (x) => ({ html: P.build(t, Object.assign({}, o, x)), format: x.format });
    if (mat === 'ablauf') return [one({ format: 'info', solution: true })];
    if (mat === 'info') return [one({ format: 'info', solution: false })];
    if (mat === 'lesen') return [one({ format: 'lesen', variant: v })];
    if (mat === 'karten') return [one({ format: state.karte, variant: v })];
    if (mat === 'lzk') { const n = +lzkNr(t, L); return [n, n + 1].map(x => one({ format: 'lzk', variant: String(x) })); }
    return (state.blatt ? [state.blatt] : [1, 2, 3, 4, 5, 6]).map(i => one(v ? { format: 'blatt', variant: String(+v + i - 1) } : { format: 'blatt', blatt: i }));
  }

  // ------------------------------------------------------------ Darstellung
  const msg = (text, kind) => { const e = $('msg'); e.className = 'hos-feedback' + (kind ? ' ' + kind : ''); e.textContent = text; };
  const seg = (k, l, cur, label) => '<div class="hos-seg" role="group" aria-label="' + label + '">' + l.map(x => '<button type="button" data-' + k + '="' + x[0] + '"' + (String(x[0]) === String(cur) ? ' class="active" aria-pressed="true"' : '') + '>' + esc(x[1]) + '</button>').join('') + '</div>';
  const klassen = () => seg('klasse', [[1, '1.'], [2, '2.'], [3, '3.'], [4, '4.']], state.klasse, 'Klasse');

  function render() {
    const m = state.view === 'mappe';
    $('liste').hidden = state.view !== 'liste'; $('mappe').hidden = state.view === 'liste'; $('mappe').classList.toggle('ohne', !m); $('material').hidden = !m;
    ['linkBtn', 'printSolBtn', 'printBtn'].forEach(id => { $(id).hidden = state.view === 'liste'; });
    document.title = (m ? by(state.topic).title + ' – ' : '') + 'VU-Materialien für Lehrpersonen';
    if (state.view === 'liste') viewListe(); else if (m) viewMappe(); else viewMerkheft();
    write();
  }

  // Übersicht: Themen einer Klasse nach Epochen, Suche in allen Klassen
  const inhalte = (t) => t.K.info.map(x => x[0]).filter(x => !/\?$/.test(x)).slice(0, 5).join(' · ');
  const karte = (t, sub) => '<a class="vu-karte" href="#' + t.id + '"><img src="' + P.IMG(t.img) + '" alt="" loading="lazy"><span><b>' + esc(t.title) + '</b><small>' + esc(sub == null ? inhalte(t) : sub) + '</small></span></a>';
  function viewListe() {
    $('top').innerHTML = '<b>Klasse:</b>' + klassen() + '<input type="search" id="q" class="vu-suche" placeholder="Thema, Begriff oder Blatt-Code suchen" aria-label="Thema, Begriff oder Blatt-Code suchen"><span class="hos-spacer"></span><button type="button" class="hos-btn small" data-open="merkheft-' + state.klasse + '">Merkheft drucken</button><button type="button" class="hos-btn small" data-sus="alle">Link für SuS</button>';
    $('q').addEventListener('input', () => malen($('q').value)); malen('');
    msg('Wähle ein Thema. Die Epochen folgen den Jahresplanungen 2026/27.');
  }
  function malen(q) {
    const w = q.trim().toLowerCase(), h = [], k = $('katalog');
    const c = w.replace(/^code:?\s*/, ''), ct = /^vu-/.test(c) && topics.filter(t => c === t.id || c.startsWith(t.id + '-')).sort((x, y) => y.id.length - x.id.length)[0];
    if (ct) { k.innerHTML = '<h2 class="vu-epoche">Material zu diesem Code</h2><div class="vu-karten"><a class="vu-karte" href="#' + esc(c) + '"><img src="' + P.IMG(ct.img) + '" alt=""><span><b>' + esc(ct.title) + '</b><small>' + esc(c) + '</small></span></a></div>'; return; }
    if (w.length > 1) {
      const hit = topics.map(t => ({ t, a: (t.title + ' ' + t.id).toLowerCase().includes(w), b: t.K.wort.map(x => x.w).filter(x => x.toLowerCase().includes(w)) })).filter(x => x.a || x.b.length)
        .sort((x, y) => y.a - x.a || y.t.klassen.includes(state.klasse) - x.t.klassen.includes(state.klasse));
      k.innerHTML = hit.length ? '<h2 class="vu-epoche">' + (hit.length === 1 ? '1 Thema' : hit.length + ' Themen') + ' in allen Klassen</h2><div class="vu-karten">' + hit.map(x => karte(x.t, x.t.klassen.map(y => y + '.').join(' und ') + ' Klasse' + (x.b.length ? ' · ' + x.b.slice(0, 3).join(', ') : ''))).join('') + '</div>' : '<p class="hos-muted">Dazu gibt es kein Thema. Probiere einen anderen Begriff.</p>';
      return;
    }
    UB.vuPlan[state.klasse].forEach(([a, wochen]) => { const l = UB.areaTopics(topics.filter(t => t.klassen.includes(state.klasse)), a, state.klasse); if (l.length) h.push('<h2 class="vu-epoche">' + esc(UB.areaTitle(a, state.klasse)) + ' <small>' + wochen + ' Schulwoche</small></h2><div class="vu-karten">' + l.map(t => karte(t)).join('') + '</div>'); });
    k.innerHTML = h.join('');
  }

  const HILFE = {
    ablauf: 'Ein Vorschlag, wie du mit den Materialien aus dieser Mappe fünf Stunden gestalten kannst.',
    info: 'Zum Erarbeiten und fürs Epochenbuch. Der QR-Code führt die SuS direkt zum Üben am Bildschirm.',
    lesen: (t) => UB.vuLese.art(t.id) + ' mit Aufgaben wie bei der iKM PLUS. Höhere Stufen haben einen längeren Text. Beidseitig drucken. „Neue Aufgaben“ stellt andere Fragen zum selben Text.',
    karten: 'In 100 % drucken, am besten auf dickeres Papier, und entlang der Strichlinien ausschneiden.',
    lzk: 'Zwei Gruppen mit verschiedenen Aufgaben, zufällig zusammengestellt. Mit der LZK-Nummer findest du später die passende Lösung wieder.',
    inhalt: 'Alle Fragen, Begriffe und Texte, aus denen die Blätter gemischt werden. Gut zum Nachsehen und Kontrollieren.'
  };
  function viewMappe() {
    const t = by(state.topic), L = state.level, kl = karten(t, L), mat = state.mat, ohne = OHNE.includes(mat);
    if (mat === 'karten' && kl.length && !kl.includes(state.karte)) state.karte = kl[0];
    $('top').innerHTML = '<button type="button" class="hos-btn small" data-open="klasse-' + state.klasse + '">← Themen</button><span class="hos-pill"><b>' + esc(t.title) + '</b>&nbsp;· ' + state.klasse + '. Klasse</span><span class="hos-spacer"></span>' +
      '<b>Stufe:</b>' + seg('stufe', [[1, '1'], [2, '2'], [3, '3']], L, 'Stufe') + '<button type="button" class="hos-btn small" data-sus="thema">Link für SuS</button><button type="button" class="hos-btn small primary" id="paketBtn">Paket drucken</button>';
    $('material').innerHTML = MAT.filter(m => (m !== 'lesen' || t.lesen()) && (m !== 'karten' || !t.ernst)).map(m => '<button type="button" class="vu-m' + (m === mat ? ' current' : '') + '" data-mat="' + m + '"' + (m === mat ? ' aria-current="true"' : '') + (m === 'karten' && !kl.length ? ' disabled' : '') + '><img src="' + P.IMG('MiniHoS_' + ICON[m]) + '" alt=""><span><b>' + NAME[m] + '</b><small>' + esc(SUB[m](t, kl)) + '</small></span></button>').join('');
    $('ansicht').hidden = ohne; if (ohne) state.loesung = false;
    document.querySelectorAll('[data-view]').forEach(b => { const a = (b.dataset.view === 'loesung') === state.loesung; b.classList.toggle('active', a); b.setAttribute('aria-pressed', a); });
    // Auswahl je Material
    const nb = (x) => '<button type="button" class="hos-btn small soft" id="neuBtn">↻ ' + x + '</button>' + (state.v[mat] ? '<button type="button" class="hos-btn small soft" id="stdBtn">zurück zum Standard</button>' : '');
    $('optionen').innerHTML = mat === 'blatt' ? '<select id="blattWahl" aria-label="Welches Blatt?"><option value="0">alle sechs Blätter</option>' + [1, 2, 3, 4, 5, 6].map(i => '<option value="' + i + '"' + (state.blatt === i ? ' selected' : '') + '>Blatt ' + i + ': ' + esc(t.sheetName(i - 1)) + '</option>').join('') + '</select>' + nb('Neue Blätter')
      : mat === 'lesen' ? nb('Neue Aufgaben') : mat === 'karten' ? seg('karte', kl.map(f => [f, UB.cards.FORMATS[f].label]), state.karte, 'Kartenspiel') + nb('Neue Karten')
      : mat === 'lzk' ? '<label class="vu-nr">Nr. <input type="text" inputmode="numeric" id="lzkNr" value="' + lzkNr(t, L) + '" size="7" maxlength="7"></label><button type="button" class="hos-btn small soft" id="neuBtn">↻ Neue LZK</button>' : '';
    const box = $('previewScale'), inh = $('inhalt'); box.hidden = mat === 'inhalt'; inh.hidden = mat !== 'inhalt';
    if (mat === 'inhalt') { box.innerHTML = ''; inh.innerHTML = '<div class="sheet fach-vu">' + t.pool() + '</div>'; $('sheetInfo').textContent = ''; }
    else {
      const p = parts(t, mat, L, state.loesung); inh.innerHTML = ''; box.innerHTML = p.map(x => x.html).join(''); box.style.transform = 'none'; P.finish(box, p[0].format); P.fitPreview($('previewScroll'), box);
      const n = box.querySelectorAll('.sheet').length; $('sheetInfo').textContent = n === 1 ? '1 Seite' : n + ' Seiten';
    }
    $('previewScroll').scrollTop = 0;
    $('printSolBtn').hidden = ohne;
    $('printBtn').textContent = mat === 'blatt' ? (state.blatt ? 'Blatt drucken' : 'Sechs Blätter drucken') : mat === 'lzk' ? 'LZK A und B drucken' : (mat === 'ablauf' ? 'Ablauf' : NAME[mat]) + ' drucken';
    $('printBtn').hidden = mat === 'inhalt';
    msg(mat === 'blatt' ? 'Sechs Blätter mit sechs Methoden.' + (t.still ? '' : ' Blatt 3 hat einen Ausschneidebogen: einseitig drucken.') : mat === 'lesen' ? HILFE.lesen(t) : HILFE[mat]);
  }
  function viewMerkheft() {
    $('top').innerHTML = '<button type="button" class="hos-btn small" data-open="klasse-' + state.klasse + '">← Themen</button><b>Merkheft, Klasse:</b>' + klassen();
    $('ansicht').hidden = true; $('optionen').innerHTML = ''; $('inhalt').hidden = true; $('printSolBtn').hidden = true; $('printBtn').textContent = 'Merkheft drucken';
    const box = $('previewScale'); box.hidden = false; box.innerHTML = merkheft(); P.fitPreview($('previewScroll'), box); $('previewScroll').scrollTop = 0;
    $('sheetInfo').textContent = box.querySelectorAll('.sheet').length + ' Seiten'; msg('Das Wichtigste aus allen Themen der ' + state.klasse + '. Klasse, zum Lernen und Abhaken.');
  }
  const merkheft = () => P.merkheft(topics.filter(t => t.klassen.includes(state.klasse)), 'vu', state.klasse);
  window.addEventListener('resize', () => { if (state.view !== 'liste') P.fitPreview($('previewScroll'), $('previewScale')); });

  // ------------------------------------------------------------ Drucken
  const druck = (p, name, duplex) => P.print($('printArea'), p, { name, duplex });
  $('printBtn').addEventListener('click', () => { if (state.view === 'merkheft') return druck([{ html: merkheft(), fertig: true }], 'VU Merkheft ' + state.klasse + '. Klasse'); const t = by(state.topic); druck(parts(t, state.mat, state.level, false), 'VU ' + t.title + ' ' + NAME[state.mat]); });
  $('printSolBtn').addEventListener('click', () => { const t = by(state.topic); druck(parts(t, state.mat, state.level, true), 'VU ' + t.title + ' ' + NAME[state.mat] + ' Lösung'); });

  // Paket: ausgewählte Materialien in einem Druckauftrag, zuerst die Seiten für die Lehrperson
  let wahl = { m: ['ablauf', 'info', 'lesen', 'blatt', 'lzk'], l: null, loes: true, duplex: false };
  function paketTeile(t) {
    const mm = MAT.filter(m => wahl.m.includes(m)), out = [], je = (f) => mm.forEach(m => { if (m === 'ablauf') return; (OHNE.includes(m) ? [1] : wahl.l).forEach(L => f(m, L)); });
    if (mm.includes('ablauf')) out.push(...parts(t, 'ablauf', 1));
    const st = state.karte, geht = (m, L) => { if (m !== 'karten') return true; const k = karten(t, L); if (k.length && !k.includes(state.karte)) state.karte = k[0]; return k.length; };
    if (wahl.loes) je((m, L) => { if (m !== 'info' && geht(m, L)) out.push(...parts(t, m, L, true)); });
    out.forEach(x => { x.dicht = true; });   // Seiten für die Lehrperson: ohne leere Rückseiten
    je((m, L) => { if (geht(m, L)) out.push(...parts(t, m, L, false)); });
    state.karte = st; return out;
  }
  function paket() {
    const t = by(state.topic); wahl.l = [state.level]; if (state.blatt) state.blatt = 0;
    const cb = (n, v, on, text, sub) => '<label class="vu-cb"><input type="checkbox" name="' + n + '" value="' + v + '"' + (on ? ' checked' : '') + '><span><b>' + esc(text) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span></label>';
    $('paketTitel').textContent = 'Paket drucken: ' + t.title;
    $('paketInhalt').innerHTML = '<div class="vu-cbs">' + MAT.filter(m => m !== 'inhalt' && (m !== 'lesen' || t.lesen()) && (m !== 'karten' || (!t.ernst && karten(t, state.level).length))).map(m => cb('m', m, wahl.m.includes(m), NAME[m], SUB[m](t, m === 'karten' ? [karten(t, state.level).includes(state.karte) ? state.karte : karten(t, state.level)[0]] : []))).join('') + '</div>' +
      '<div class="vu-reihe"><b>Stufen:</b>' + [1, 2, 3].map(l => cb('l', l, wahl.l.includes(l), 'Stufe ' + l)).join('') + '</div>' +
      '<div class="vu-cbs">' + cb('x', 'loes', wahl.loes, 'Lösungen dazu', 'kommen mit dem Ablauf zuerst aus dem Drucker') + cb('x', 'duplex', wahl.duplex, 'Für beidseitigen Druck', 'jedes Material beginnt auf einem neuen Blatt Papier') + '</div>' +
      '<div class="vu-reihe ende"><span class="hos-muted" id="paketInfo" aria-live="polite"></span><button type="button" class="hos-btn primary" id="paketDruck">Paket drucken</button></div>';
    zaehlen(); $('paket').showModal();
  }
  let zt = 0;
  function zaehlen() {
    const get = (n) => [...document.querySelectorAll('#paketInhalt input[name="' + n + '"]')].filter(x => x.checked).map(x => x.value);
    const da = [...document.querySelectorAll('#paketInhalt input[name="m"]')].map(x => x.value); wahl.m = wahl.m.filter(m => !da.includes(m)).concat(get('m')); wahl.l = get('l').map(Number); wahl.loes = get('x').includes('loes'); wahl.duplex = get('x').includes('duplex');
    $('paketInfo').textContent = 'wird berechnet …'; clearTimeout(zt);
    zt = setTimeout(() => { const p = paketTeile(by(state.topic)), n = p.length ? P.set(p, wahl.duplex).pages : 0; $('paketInfo').textContent = !n ? 'Wähle mindestens ein Material' + (wahl.l.length ? '.' : ' und eine Stufe.') : n + (n === 1 ? ' Seite' : ' Seiten') + (wahl.duplex ? ' (samt leeren Rückseiten)' : ''); $('paketDruck').disabled = !n; }, 60);
  }
  $('paket').addEventListener('change', zaehlen);
  $('paket').addEventListener('click', e => { if (e.target.id !== 'paketDruck') return; const t = by(state.topic), p = paketTeile(t); $('paket').close(); render(); druck(p, 'VU ' + t.title + ' Paket', wahl.duplex); });

  // ------------------------------------------------------------ Link und QR-Code für SuS
  let ziel = 'thema';
  function sus(z) {
    ziel = z; const t = by(state.topic), l = state.view === 'mappe' ? [['thema', 'Thema üben']].concat(t.lesen() ? [['lesen', 'Lesetext']] : [], [['alle', 'Alle Themen']]) : [['alle', 'Alle Themen']];
    const h = z === 'alle' ? 'vu-' + state.klasse : z === 'lesen' ? t.id + '-' + state.level + '-lesen' : t.id, url = SUS + '#' + h;
    $('susTitel').textContent = z === 'alle' ? 'VU ' + state.klasse + '. Klasse üben' : z === 'lesen' ? 'Lesetext: ' + UB.vuLese.title(t.id) : 'Üben: ' + t.title;
    $('susInhalt').innerHTML = (l.length > 1 ? seg('ziel', l, z, 'Ziel') : '') + '<div class="vu-qr">' + UB.qr(url) + '</div><p class="vu-url">' + esc(url.replace('https://', '')) + '</p>' +
      '<p class="hos-muted">' + (z === 'alle' ? 'Die SuS sehen alle VU-Themen der ' + state.klasse + '. Klasse zum Üben.' : z === 'lesen' ? 'Öffnet den Lesetext auf Stufe ' + state.level + ' mit Aufgaben und sofortiger Rückmeldung.' : 'Die SuS wählen ihre Stufe und bekommen sofort Rückmeldung.') + ' Diese Materialien hier sehen sie dabei nicht.</p>' +
      '<div class="vu-reihe ende"><button type="button" class="hos-btn" id="susGross">Groß zeigen</button><button type="button" class="hos-btn primary" id="susKopie" data-url="' + esc(url) + '">Link kopieren</button></div>';
    $('sus').classList.remove('gross'); if (!$('sus').open) $('sus').showModal();
  }
  const kopie = (url, ok, no) => { if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, no); else no(); };
  $('sus').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ziel) sus(b.dataset.ziel);
    else if (b.id === 'susGross') { const g = $('sus').classList.toggle('gross'); b.textContent = g ? 'Kleiner' : 'Groß zeigen'; }
    else if (b.id === 'susKopie') kopie(b.dataset.url, () => { b.textContent = 'Kopiert'; }, () => { b.textContent = 'Bitte von Hand kopieren'; });
  });
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
  $('linkBtn').addEventListener('click', () => { const u = BASIS + '#' + hash(); kopie(u, () => msg('Link für Kolleginnen und Kollegen kopiert: ' + u, 'good'), () => msg('Link: ' + u)); });

  // ------------------------------------------------------------ Bedienung
  document.querySelector('.hos-main').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.open) return open(d.open);
    if (d.klasse) { state.klasse = +d.klasse; const q = $('q') && $('q').value; render(); if (q) { $('q').value = q; malen(q); } return; }
    if (d.sus) return sus(d.sus);
    if (b.id === 'paketBtn') return paket();
    if (d.stufe) { state.level = +d.stufe; if (state.mat === 'karten' && !karten(by(state.topic), state.level).length) state.mat = 'blatt'; return render(); }
    if (d.mat) { state.mat = d.mat; state.loesung = false; render(); if (innerWidth <= 1000) $('tabs').scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    if (d.view) { state.loesung = d.view === 'loesung'; return render(); }
    if (d.karte) { state.karte = d.karte; return render(); }
    if (b.id === 'neuBtn') { if (state.mat === 'lzk') lzkNr(by(state.topic), state.level, neu()); else state.v[state.mat] = neu(); state.loesung = false; return render(); }
    if (b.id === 'stdBtn') { state.v[state.mat] = null; return render(); }
  });
  document.querySelector('.hos-main').addEventListener('change', e => {
    if (e.target.id === 'blattWahl') { state.blatt = +e.target.value; render(); }
    if (e.target.id === 'lzkNr') { const n = +e.target.value.replace(/\D/g, ''); if (n > 1) lzkNr(by(state.topic), state.level, String(n - n % 2)); render(); }
  });
  window.addEventListener('hashchange', () => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); read(); render(); });
  read(); render();
})();
