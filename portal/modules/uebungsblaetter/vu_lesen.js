/* =====================================================================
   VU: Leseblätter (Lesekompetenz)
   Zu jedem VU-Thema ein eigener Lesetext (Infotext, Zeitungsbericht, Interview, Brief, Reportage, Forum …)
   mit Aufgaben wie bei der iKM PLUS:
     SK1 Informationen finden · SK2 Schlüsse ziehen · SK3 den Text als Ganzes erfassen · SK4 nachdenken und beurteilen

   UB.vuLesen('vu-thema', {
     t: 'Titel', art: 'Infotext',
     text:  'Überschrift :: Absatz'          eine Zeile = ein Absatz; „[2] “ davor: erst ab Stufe 2, „[3] “: erst ab Stufe 3
                                              **fett**, // = neue Zeile im Absatz
     hx:    'Überschrift, die zu keinem Absatz passt'
     kreuz: '3 Frage => richtig | falsch | falsch | falsch'     3 = Absatz im ganzen Text; „3* “ = Schluss ziehen (SK2)
     haupt: 'Frage zum ganzen Text => richtig | falsch | falsch | falsch'
     rf:    '3 + richtig'  /  '3 - falsch'  /  '? steht nicht im Text'
     wort:  'Wort = Bedeutung | falsch | falsch'                (kommt genau so im Text vor)
     frage: '3 Frage => Antwort'                                kurz, mit Angabe des Absatzes
     warum: '3 Frage => Antwort'                                steht nicht wörtlich da
     mein:  'Frage => worauf es ankommt' })
   Der Absatz bestimmt, ab welcher Stufe eine Aufgabe vorkommen kann.
   ===================================================================== */
(function () {
  'use strict';
  const { esc, sol, lines, box, table } = UB, H = UB.vu.H, B = UB.vu.B, LK = UB.lesenKit;
  const { md, rows, cut2 } = H, DATA = {}, N = (a, L) => a[L - 1];
  const SK = ['', 'Informationen finden', 'Schlüsse ziehen', 'Den Text als Ganzes erfassen', 'Nachdenken und beurteilen'];
  const OPT = 'ABCD', plain = (s) => s.replace(/\*\*/g, '').replace(/\s*\/\/\s*/g, ' ');

  // Zahlen wie 28 800 nicht am Zeilenende trennen
  UB.vuLesen = (id, x) => { Object.keys(x).forEach(k => { x[k] = x[k].replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0'); }); DATA[id] = x; };
  const has = (id) => !!DATA[id];

  function parse(id) {
    const x = DATA[id]; if (x.P) return x.P;
    const T = rows(x.text).map(l => { const m = l.match(/^\[(\d)\]\s*/), [h, p] = cut2(m ? l.slice(m[0].length) : l, ' :: '); return { L: m ? +m[1] : 1, h, p }; });
    const num = (l) => { const m = l.match(/^(\d*)(\*?)\s*/); return { a: +m[1] || 0, s: !!m[2], l: l.slice(m[0].length) }; };
    const qa = (s) => rows(s).map(l => { const n = num(l), [q, a] = cut2(n.l, ' => '); return { a: n.a, s: n.s, q, r: a }; });
    const mc = (s) => qa(s).map(o => Object.assign(o, { o: o.r.split(' | ').map(y => y.trim()) }));
    return (x.P = { x, T, kreuz: mc(x.kreuz), haupt: mc(x.haupt), frage: qa(x.frage), warum: qa(x.warum), mein: qa(x.mein),
      rf: rows(x.rf).map(l => { const m = l.match(/^(\d*)\s*([+\-?])\s*(.*)$/); return { a: +m[1] || 0, k: { '+': 'R', '-': 'F', '?': 'N' }[m[2]], q: m[3] }; }),
      wort: rows(x.wort).map(l => { const [w, r] = cut2(l, ' = '); return { w, o: r.split(' | ').map(y => y.trim()), a: T.findIndex(p => new RegExp('(?:^|[^a-zäöüß])' + w.toLowerCase() + '(?![a-zäöüß])').test(plain(p.p).toLowerCase())) + 1 }; }) });
  }
  // Text und Aufgaben einer Stufe: nur, was auf dieser Stufe im Text steht; Absätze neu gezählt
  function level(id, L) {
    const P = parse(id); P.v = P.v || {}; if (P.v[L]) return P.v[L];
    const idx = P.T.map((t, i) => i + 1).filter(i => P.T[i - 1].L <= L), at = (a) => idx.indexOf(a) + 1, on = (o) => !o.a || idx.includes(o.a), re = (l) => l.filter(on).map(o => Object.assign({}, o, { a: o.a ? at(o.a) : 0 }));
    const T = idx.map(i => P.T[i - 1]), mein = re(P.mein);
    return (P.v[L] = { t: P.x.t, art: P.x.art, T, kreuz: re(P.kreuz), haupt: P.haupt, rf: re(P.rf), wort: re(P.wort), frage: re(P.frage), warum: re(P.warum), mein,
      // Form für den Lese-Baukasten (l_kit.js)
      k: { t: P.x.t, src: P.x.art, p: T.map(t => plain(t.p)), h: T.map(t => t.h), hx: P.x.hx, w: re(P.wort).map(o => [o.w].concat(o.o)), z: re(P.warum).map(o => [o.q, o.r]) } });
  }

  const textBox = (x, L) => '<div class="story lt vlt vl' + L + '"><h4>' + esc(x.t) + '<span class="lt-tip">' + esc(x.art) + '</span></h4>' + x.T.map((t, i) => '<p><span class="pn">' + (i + 1) + '</span>' + md(t.p).replace(/\s*\/\/\s*/g, '<br>') + '</p>').join('') + '</div>';
  const tag = (...k) => ' <span class="vsk">' + k.map(i => 'SK' + i).join(' · ') + '</span>';
  const abs = (a) => a ? ' <span class="hint">(Absatz ' + a + ')</span>' : '';

  // ---------------------------------------------------------------- Aufgaben (jede Frage ist eine eigene Aufgabe wie bei der iKM PLUS)
  // p = Wichtigkeit: Wenn zwei Seiten nicht reichen, fällt die Aufgabe mit der höchsten Zahl zuerst weg
  const last = (x, f) => Object.assign(x, f);
  function mcTask(r, q, L) {
    const o = r.shuffle(L === 1 ? q.o.slice(0, 3) : q.o), w = Math.max(...o.map(y => y.length));
    const f = (s) => '<div class="item lmc"><div class="opts vopt' + (w > 44 ? ' w1' : w > 24 || (o.length > 3 && w > 15) ? ' w2' : ' w4') + '">' + o.map((y, i) => '<span class="lo">' + (s && y === q.o[0] ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' <span class="voa">' + OPT[i] + '</span> <span>' + esc(y) + '</span></span>').join('') + '</div></div>';
    return { title: q.q, body: f(false), sol: f(true), solP: '<div class="item">' + sol(OPT[o.indexOf(q.o[0])] + '&nbsp; ' + esc(q.o[0])) + '</div>', a: q.a };
  }
  function rfTask(x, r, n, withN) {
    const keys = withN ? ['R', 'F', 'N'] : ['R', 'F'], its = LK.pick(r, x.k, x.rf.filter(q => keys.includes(q.k)), n, q => q.q, keys.concat(withN ? ['R', 'F'] : ['F', 'R']), q => q.k);
    if (its.length < 4) return null;
    const h = ['Aussage', 'richtig', 'falsch'].concat(withN ? ['steht nicht im Text'] : []), f = (s, a) => table(h, its.map(q => [esc(q.q) + (a && q.k !== 'N' ? abs(q.a) : '')].concat(keys.map(k => s ? (k === q.k ? sol('✗') : '') : box))), 'center-cols lrf vrf');
    return { title: withN ? 'Richtig, falsch oder steht nicht im Text?' : 'Richtig oder falsch?', instr: withN ? '„Steht nicht im Text“ heißt: Der Text sagt dazu nichts, auch wenn du es vielleicht weißt.' : '', body: f(false), sol: f(true, true), online: { body: f(false), sol: f(true) } };
  }
  const openTask = (q, n, where) => { const lab = (s) => where ? '<span class="labs">Das steht in Absatz <span class="numbox">' + (s ? sol(q.a) : '') + '</span></span>' : ''; return { title: q.q, body: lab() + lines(n), sol: lab(true) + '<div class="item">' + sol(esc(q.r)) + '</div>', a: where ? 0 : q.a, open: true, online: { body: lines(n), sol: '<div class="item">' + sol(esc(q.r)) + '</div>' } }; };
  function tasks(d, L, seed) {
    const x = level(d.id, L), r = UB.makeRng(d.id + '#lesen#' + L + '#' + seed); r.ltext = x.k;
    const out = [], add = (t, sk, p) => { if (t) out.push(last(t, { sk: [sk], p })); };
    if (x.T.length > 2) add(LK.K.heads('sach')(r, 0), 3, 1);
    // Ankreuzen: Informationen (SK1) und Schlüsse (SK2) gemischt, nach dem Absatz geordnet
    const nM = N([3, 3, 4], L), mc = LK.pick(r, x.k, x.kreuz, nM, q => q.q + ' ' + q.o.join(' '), L === 1 ? ['2', '1', '1'] : ['2', '1', '2', '1'], q => q.s ? '2' : '1'), nr = { true: 0, false: 0 }; mc.forEach(q => { q.p = (q.s ? [1, 4, 9] : [1, 5, 7])[nr[q.s]++] || 9; });
    mc.slice().sort((a, b) => a.a - b.a).forEach(q => add(mcTask(r, q, L), q.s ? 2 : 1, q.p));
    add(rfTask(x, r, N([5, 6, 6], L), L > 1), 1, 1);
    r.shuffle(x.wort).slice(0, N([2, 2, 3], L)).forEach((q, i) => add(mcTask(r, { q: 'Was bedeutet „' + q.w + '“ in Absatz ' + q.a + '?', o: q.o, a: 0 }, L), 2, [2, 6, 10][i]));
    LK.pick(r, x.k, x.frage, 2, q => q.q + ' ' + q.r).map((q, i) => [q, [1, 8][i]]).sort((a, b) => a[0].a - b[0].a).forEach(([q, p]) => add(openTask(q, 1, true), 1, p));
    LK.pick(r, x.k, x.warum, N([1, 1, 2], L), q => q.q).forEach((q, i) => add(openTask(q, 2), 2, [2, 9][i]));
    if (x.haupt.length) add(mcTask(r, x.haupt[r.int(x.haupt.length)], L), 3, 3);
    if (x.mein.length) { const m = x.mein[r.int(x.mein.length)]; add(last(openTask({ q: m.q, r: 'Eigene Antwort. Darauf kommt es an: ' + m.r.replace(/^(?:Eine?|Mindestens|Zwei|Ob)\b/, z => z.toLowerCase()), a: 0 }, N([2, 3, 3], L)), { instr: N(['Schreib einen oder zwei Sätze.', 'Schreib zwei oder drei Sätze und begründe deine Meinung.', 'Schreib drei oder vier Sätze und begründe deine Meinung mit dem Text.'], L) }), 4, 1); }
    return out.map(t => last({ instr: '' }, t));
  }

  // ---------------------------------------------------------------- Blatt: zwei Seiten (Vorder- und Rückseite)
  const cache = {};
  function sheet(d, K, o) {
    const L = o.level, x = level(d.id, L), kick = UB.FACH.vu + ' · ' + o.klasse + '. Klasse', seed = /\|v/.test(o.seed) ? 'v' + o.nr : 'b1', key = d.id + L + seed;
    const name = '<div class="sh-name"><span>Name:</span><span class="short">Klasse:</span><span class="short">Datum:</span></div>';
    const frame = (h, i, n, end, so) => '<article class="sheet fach-vu vlese' + (so ? ' solution' : '') + '">' + (i && !so ? '<header class="sh-head slim"><b>' + esc(x.t) + '</b><span>Lesen und Verstehen · Seite ' + (i + 1) + ' von ' + n + '</span></header>' : H.head(d, o, kick, d.title, 'Lesen und Verstehen' + (so ? ' · „' + x.t + '“' : '') + ' · Seite ' + (i + 1) + ' von ' + n, so ? 'MiniHoS_Lob_Pokal' : 'MiniHoS_Lesen_Buch-Stehend')) + (i || so ? '' : name) + h + (end ? '<div class="sh-spacer"></div>' + end : '') + H.foot(o).replace('<div class="sh-spacer"></div>', end ? '' : '<div class="sh-spacer"></div>') + '</article>';
    const can = ['Du findest Informationen in einem Text.', 'Du verstehst auch, was nicht wörtlich im Text steht.', 'Du sagst deine Meinung zu einem Text und begründest sie.'];
    const end = '<div class="sh-ichkann"><b>Das kannst du jetzt – kreuze an:</b><table>' + can.map(q => '<tr><td>' + esc(q) + '</td><td class="self">☐ sicher&nbsp; ☐ fast&nbsp; ☐ noch nicht</td></tr>').join('') + '</table></div>';
    const lead = '<p class="instr vles">' + ['Lies den Text zweimal. Unterstreiche beim zweiten Mal in jedem Absatz das wichtigste Wort.', 'Lies den Text zweimal. Unterstreiche beim zweiten Mal in jedem Absatz die wichtigsten Wörter.', 'Lies den Text genau und schreib zu jedem Absatz ein Stichwort an den Rand.'][L - 1] + ' Bei Fragen zum Ankreuzen stimmt immer nur eine Antwort.</p>' + textBox(x, L);
    const show = (t, n, s) => H.sect(n, { title: t.title, instr: s ? '' : t.instr, h: s ? t.solP || t.sol : t.body }).replace('</h3>', s ? abs(t.a) + tag(...t.sk) + '</h3>' : '</h3>');
    if (!cache[key]) {
      let l = tasks(d, L, seed), one = [], two = l;
      if (H.canMeasure()) {
        const hh = (q) => H.height(q.replace('<article class="', '<article style="min-height:0" class="')), base = hh(frame('', 1, 2)), size = (t) => hh(frame(show(t, 10), 1, 2)) - base, cap = [H.A4 - hh(frame(lead, 0, 2)), H.A4 - hh(frame('', 1, 2, end))];
        const g = B.daten && K.daten.length ? B.daten(d, K, UB.makeRng(key + 'daten'), L, 2) : null; if (g) Object.assign(g, { title: 'Lies die Grafik: ' + (g.title || ''), sk: [1], a: 0, p: 5 });
        l.forEach(t => { t.h = size(t); });
        // Seite 1 der Reihe nach füllen, der Rest kommt auf Seite 2 (Platz, der dort bleibt, oder null)
        const pack = (l) => { let a = cap[0], b = cap[1]; const o = [], z = []; l.forEach((t, i) => { if (t.h <= a && i < l.length - 1) { o.push(t); a -= t.h; } else { z.push(t); b -= t.h; } }); return b < 0 ? null : { o, z, b }; };
        // passt nicht alles, fallen die unwichtigsten Aufgaben weg; danach kommt zurück, was doch noch Platz hat
        const alle = l; let q = pack(l);
        while (!q && l.length > 3) { const w = Math.max(...l.map(t => t.p)), i = l.findIndex(t => t.p === w); l = l.filter((_, k) => k !== i); q = pack(l); }
        alle.filter(t => !l.includes(t)).sort((x, y) => x.p - y.p).forEach(t => { const m = alle.filter(y => y === t || l.includes(y)), w = pack(m); if (w) { l = m; q = w; } });
        q = q || { o: [], z: l, b: 0 }; one = q.o; two = q.z;
        if (g) { g.h = size(g); if (g.h <= q.b) two.splice(Math.max(0, two.length - 1), 0, g); }
      }
      cache[key] = { one, two };
    }
    const { one, two } = cache[key], all = one.concat(two);
    if (o.solution) {
      const info = '<div class="sh-ichkann vskbox"><b>Lesekompetenz wie bei der iKM PLUS (Nummern der Aufgaben)</b>' + [1, 2, 3, 4].map(k => { const n = all.map((t, i) => t.sk.includes(k) ? i + 1 : 0).filter(Boolean); return n.length ? '<div><b>SK' + k + '</b> ' + SK[k] + ': ' + n.join(', ') + '</div>' : ''; }).join('') + '</div>';
      return H.paginate(all.map((t, i) => show(t, i + 1, true)).concat(info), (h, i) => frame(h, i, '%N%', '', true));
    }
    return frame(lead + one.map((t, i) => show(t, i + 1)).join(''), 0, 2) + frame(two.map((t, i) => show(t, one.length + i + 1)).join(''), 1, 2, end);
  }

  // Üben am Bildschirm: Text links, Aufgaben rechts
  const online = (d, K, L, seed) => { const x = level(d.id, L); return [{ plain: true, title: '', instr: '', body: textBox(x, L), sol: '' }].concat(tasks(d, L, seed)); };

  function pool(id) {
    const P = parse(id), t = (h, l) => l.length ? table(h, l) : '';
    return '<h4 class="pool-h">Lesetext: ' + esc(P.x.t) + ' (' + esc(P.x.art) + ')</h4>' + P.T.map((p, i) => '<p><b>' + (i + 1) + ' ' + esc(p.h) + (p.L > 1 ? ' [ab Stufe ' + p.L + ']' : '') + '</b><br>' + md(p.p).replace(/\s*\/\/\s*/g, '<br>') + '</p>').join('') +
      t(['Kreuze an', 'Richtig', 'Ablenker'], P.kreuz.concat(P.haupt).map(q => [esc(q.q) + abs(q.a), esc(q.o[0]), esc(q.o.slice(1).join(' · '))])) + t(['Aussage', 'Lösung'], P.rf.map(q => [esc(q.q) + abs(q.a), { R: 'richtig', F: 'falsch', N: 'steht nicht im Text' }[q.k]])) +
      t(['Wort', 'Bedeutung', 'Ablenker'], P.wort.map(q => [esc(q.w) + abs(q.a), esc(q.o[0]), esc(q.o.slice(1).join(' · '))])) + t(['Frage', 'Musterantwort'], P.frage.concat(P.warum, P.mein).map(q => [esc(q.q) + abs(q.a), esc(q.r)]));
  }
  UB.vuLese = { cache, has, sheet, online, pool, parse, level, tasks, title: (id) => DATA[id].t, art: (id) => DATA[id].art };
})();
