/* =====================================================================
   VU-Baukasten (Vernetzter Unterricht)
   Ein Thema = ein Wissensspeicher. Daraus entstehen sechs Blätter mit sechs verschiedenen Methoden:
     1 Lesen und Lücken   2 Rätsel   3 Schneiden und Kleben   4 Bild, Karte, Zeit   5 Detektiv   6 Forschen und Gestalten
   Stufe 1–3 ändert Hilfen und Anspruch. „Neue Blätter“ mischt neu.

   UB.vu({ id, title, area, klassen, img, frage, kann: [...],
     info:   'Überschrift :: Text mit **fett**'            (eine Zeile = ein Kasten)
     satz:   'Satz mit [Lücke]'
     wort:   'Begriff = Erklärung'                          (Erklärung höchstens ca. 95 Zeichen)
     rf:     '+ richtige Aussage'  /  '- falsche Aussage => richtige Aussage'
     folge:  [{ t: Titel, w: 'LÖSUNGSWORT', s: 'Schritt 1 / je Zeile ein Schritt' }]   (gleich viele Schritte wie Buchstaben)
     sort:   [{ t, g: ['Gruppe A', 'Gruppe B'], k: 'Karte|1 …' }]
     wer:    'Rätsel => Lösung'
     weg:    'a, b, *c, d => Begründung'                    (* = passt nicht)
     denk:   'Frage => Musterantwort'
     geheim: 'FRAGE IN GROSSBUCHSTABEN => Antwort'
     zeit:   '-3000 | um 3000 v. Chr. = Ereignis'           (oder '1492 = Ereignis')
     bild:   [{ t, i, svg: () => '<svg…>', l: ['Wort zu 1', …], f: 'Frage => Antwort' }]
     daten:  [{ t, i, h: () => Diagramm oder Tabelle, q: 'Frage => Antwort' }]
     tun:    'F | Titel | Material | Schritt ; Schritt => Erklärung'      Versuch mit Protokoll
             'T | Titel | Auftrag => Hinweis ; Hinweis'                    Text schreiben
             'C | Titel | Auftrag => Hinweis'                              Comic in vier Bildern
             'Z | Titel | Auftrag => Hinweis'                              zeichnen
             'S | Titel | Feld ; Feld ; Feld => Lösung ; Lösung ; Lösung'  Steckbrief
             'I | Titel | Auftrag => Beispielfragen'                       Interview
             'D | These | dafür ; dafür => dagegen ; dagegen'              Pro und Kontra
     loes:   'WORT WORT'     mögliche Lösungswörter des Kreuzworträtsels (sonst Begriffe des Themas)
     einstieg: Idee für den Einstieg (Unterrichtsablauf)      mehr: 'Idee ; Idee'  Vertiefung, Lehrausgang, Praxis
     area, klassen: maßgeblich ist vu_plan.js (Epochen je Klasse nach den Jahresplanungen)
     ernst:  true            ernstes Thema: keine Rätsel und Spiele })
   Dazu gibt es für jedes Thema ein Infoblatt (mit Unterrichtsablauf), ein Leseblatt (vu_lesen.js) und eine LZK (Gruppe A/B).
   ===================================================================== */
(function () {
  'use strict';
  const { esc, sol, blank, box, table } = UB;
  UB.FACH.vu = 'Vernetzter Unterricht';
  Object.assign(UB.AREAS, {
    'vu-erde': 'Unsere Erde – Die Schöpfung', 'vu-mensch': 'Menschwerdung', 'vu-leben': 'Wo und wie Menschen und Tiere leben',
    'vu-koerper': 'Ich und mein Körper', 'vu-mittelmeer': 'Kultur- und Naturraum Mittelmeer', 'vu-wald': 'Lebensraum Wald', 'vu-stadt': 'Unterwegs in der Stadt',
    'vu-mittelalter': 'Leben im Mittelalter', 'vu-neuzeit': 'Aufbruch in die neuen Zeiten', 'vu-oesterreich': 'Österreich – das Land, in dem wir leben', 'vu-wasser': 'Wasser ist Leben',
    'vu-gesundheit': 'Mensch und Gesundheit', 'vu-europa': 'Europa – unser Kontinent', 'vu-boden': 'Boden und Rohstoffe'
  });
  const SHEETS = ['Lesen und Lücken', 'Rätsel', 'Schneiden und Kleben', 'Bild, Karte, Zeit', 'Detektiv', 'Forschen und Gestalten'];
  const SHEETS_E = ['Lesen und Lücken', 'Begriffe klären', 'Schneiden und Kleben', 'Bild, Karte, Zeit', 'Genau prüfen', 'Nachdenken und Gestalten'];

  // ---------------------------------------------------------------- kleine Helfer
  const rows = (s) => (s || '').split('\n').map(l => l.trim()).filter(l => l && l[0] !== '#');
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const cut2 = (l, sep) => { const i = l.indexOf(sep); return i < 0 ? [l.trim(), ''] : [l.slice(0, i).trim(), l.slice(i + sep.length).trim()]; };
  const up = (s) => s.toUpperCase().replace(/ẞ/g, 'SS');
  const single = (w) => /^[A-Za-zÄÖÜäöüß]+$/.test(w);
  const list = (s, sep) => s.split(sep || ';').map(x => x.trim()).filter(Boolean);
  const wbox = (words) => '<div class="wordbox">' + words.map(esc).join(' · ') + '</div>';
  const abc = 'ABCDEFGHIJKL';
  const wl = (n) => UB.lines(n);
  const solLi = (arr) => '<ul class="solist">' + arr.map(x => '<li>' + sol(md(x)) + '</li>').join('') + '</ul>';

  function parse(d) {
    const K = {};
    K.info = rows(d.info).map(l => cut2(l, ' :: '));
    K.satz = rows(d.satz);
    K.wort = rows(d.wort).map(l => { const [w, e] = cut2(l, ' = '); return { w, e }; });
    K.rf = rows(d.rf).map(l => { const ok = l[0] === '+', [q, a] = cut2(l.slice(1).trim(), ' => '); return { q, ok, a }; });
    K.folge = (d.folge || []).map(f => ({ t: f.t, w: f.w, s: rows(f.s) }));
    K.sort = (d.sort || []).map(f => ({ t: f.t, i: f.i, g: f.g, k: rows(f.k).map(l => { const i = l.lastIndexOf('|'); return { q: l.slice(0, i).trim(), g: +l.slice(i + 1) - 1 }; }) }));
    K.wer = rows(d.wer).map(l => { const [q, a] = cut2(l, ' => '); return { q, a }; });
    K.weg = rows(d.weg).map(l => { const [q, a] = cut2(l, ' => '); return { o: list(q, ',').map(x => ({ t: x.replace(/^\*/, ''), x: x[0] === '*' })), a }; });
    K.denk = rows(d.denk).map(l => { const [q, a] = cut2(l, ' => '); return { q, a }; });
    K.geheim = rows(d.geheim).map(l => { const [q, a] = cut2(l, ' => '); return { q, a }; });
    K.zeit = rows(d.zeit).map(l => { let [k, e] = cut2(l, ' = '); let [n, lab] = cut2(k, ' | '); return { n: parseFloat(n.replace(',', '.')), lab: lab || n, e }; }).sort((a, b) => a.n - b.n);
    K.bild = d.bild || []; K.daten = (d.daten || []).map(x => Object.assign({}, x, { q: rows(x.q).map(l => { const [q, a] = cut2(l, ' => '); return { q, a }; }) }));
    K.tun = rows(d.tun).map(l => { const p = l.split(' | ').map(x => x.trim()); const last = cut2(p[p.length - 1], ' => '); p[p.length - 1] = last[0]; return { k: p[0], t: p[1], p: p.slice(2), a: last[1] }; });
    K.loes = list((d.loes || '').replace(/\s+/g, ';'));
    return K;
  }

  // ---------------------------------------------------------------- Bausteine: jeder liefert { title, instr, body, sol, online?, … } oder null
  const B = {};
  const take = (r, arr, n) => r.shuffle(arr).slice(0, n);

  B.start = (d) => d.frage ? { plain: true, body: bubble(d.frage), sol: '' } : null;
  const bubble = (t) => '<div class="vbub"><img src="/assets/minihos/MiniHoS_Forschen_Lupe.webp?v=2" alt=""><div><b>Mini HoS forscht nach</b>' + md(t) + '</div></div>';
  const infoHtml = (K) => '<div class="vinfo">' + K.info.map(x => '<div>' + (x[1] ? '<b class="vih">' + esc(x[0]) + '</b>' + md(x[1]) : md(x[0])) + '</div>').join('') + '</div>';
  B.info = (d, K) => K.info.length ? { plain: true, body: infoHtml(K), sol: '' } : null;

  const answers = (s) => (s.match(/\[([^\[\]]+)\]/g) || []).map(x => x.slice(1, -1).split('|')[0]);
  B.luecken = (d, K, r, L, n, extra) => {
    const pickd = []; const seen = new Set();   // keine zwei Sätze mit derselben Lösung
    // zusammenhängender Ausschnitt; der erste Satz darf sich nicht auf den Satz davor beziehen
    const T = K.satz.length, from = r.shuffle(Array.from({ length: T }, (_, i) => i)).find(i => !/^(?:So|Dort|Dabei|Er|Sie|Es|Darunter|Darin|Dann|Danach|Damit|Dazu|Davon|Daraus|Diese[rsn]?|Dafür|Deshalb|Daher)\b/.test(K.satz[i])) || 0;
    K.satz.map((_, i) => K.satz[(from + i) % T]).forEach(s => { const a = answers(s); if (pickd.length < n && !a.some(x => seen.has(x.toLowerCase()))) { pickd.push(s); a.forEach(x => seen.add(x.toLowerCase())); } });
    // Reihenfolge wie im Wissensspeicher (ergibt einen zusammenhängenden Text)
    pickd.sort((a, b) => K.satz.indexOf(a) - K.satz.indexOf(b));
    let words = pickd.flatMap(answers), more = [];
    if (extra) { const all = Array.from(new Set(K.satz.flatMap(answers))).filter(w => !seen.has(w.toLowerCase()) && !pickd.some(s => s.toLowerCase().includes(w.toLowerCase()))); more = take(r, all, extra); }
    const f = (s) => '<div class="gapwrap">' + pickd.map(x => '<div class="item">' + UB.mark(x, s).replace(/class="mk"/g, 'class="vb"') + '</div>').join('') + '</div>';
    const wb = wbox(r.shuffle(words.concat(more)));
    return { title: 'Fülle die Lücken aus.', instr: more.length ? 'Die Wörter stehen im Kasten. ' + (more.length === 1 ? 'Ein Wort bleibt' : (more.length === 2 ? 'Zwei' : 'Drei') + ' Wörter bleiben') + ' übrig.' : 'Die Wörter findest du im Kasten.', body: wb + f(false), sol: wb + f(true) };
  };

  B.rf = (d, K, r, L, n, fix) => {
    let f = take(r, K.rf.filter(x => !x.ok), fix ? 2 : Math.max(2, Math.floor(n / 2))), t = take(r, K.rf.filter(x => x.ok), n - f.length); if (f.length + t.length < 3) return null;
    const its = r.shuffle(f.concat(t)), h = ['Aussage', 'richtig', 'falsch'], wrong = its.filter(x => !x.ok);
    const body = table(h, its.map(x => [md(x.q), box, box]), 'center-cols vrf'), so = table(h, its.map(x => [md(x.q), x.ok ? sol('✗') : '', x.ok ? '' : sol('✗')]), 'center-cols vrf');
    const lab = '<div class="item vsub">Schreib die falschen Sätze richtig auf:</div>';
    return { title: 'Richtig oder falsch?', instr: 'Kreuze an.', body: body + (fix ? lab + wl(wrong.length) : ''), sol: so + lab.replace('Schreib die falschen Sätze richtig auf:', 'Richtig ist:') + solLi(wrong.map(x => x.a)), online: { body, sol: so } };
  };

  // Verbinden: links Begriffe, rechts Erklärungen; Lösung mit Linien
  const RH = 10.4, MID = 30;
  B.paare = (d, K, r, L, n) => {
    const its = take(r, K.wort, n); if (its.length < 4) return null;
    let right = r.shuffle(its); for (let t = 0; t < 12 && right.some((x, i) => x === its[i]); t++) right = r.shuffle(its);
    const y = (i) => RH * i + RH / 2, dots = its.map((x, i) => '<circle cx="1.6" cy="' + y(i) + '" r="1"/><circle cx="' + (MID - 1.6) + '" cy="' + y(i) + '" r="1"/>').join('');
    const f = (s) => '<div class="vm"><div class="vml">' + its.map(x => '<div>' + esc(x.w) + '</div>').join('') + '</div><svg class="vmm" width="' + MID + 'mm" height="' + RH * its.length + 'mm" viewBox="0 0 ' + MID + ' ' + RH * its.length + '" aria-hidden="true">' + dots +
      (s ? its.map((x, i) => '<line x1="1.6" y1="' + y(i) + '" x2="' + (MID - 1.6) + '" y2="' + y(right.indexOf(x)) + '" stroke="#c62828" stroke-width="0.6"/>').join('') : '') + '</svg><div class="vmr">' + right.map(x => '<div>' + md(x.e) + '</div>').join('') + '</div></div>';
    const ot = (s) => table(['Erklärung', 'Begriff'], right.map(x => [md(x.e), s ? sol(esc(x.w)) : blank(9)]));
    return { title: 'Was passt zusammen?', instr: 'Verbinde mit einem Lineal.', body: f(false), sol: f(true), online: { instr: 'Wähle den passenden Begriff.', body: ot(false), sol: ot(true), opts: its.map(x => x.w) } };
  };

  // Kreuzworträtsel mit Lösungswort in der markierten Spalte
  function kreuz(r, words, loes, min, max) {
    const W = words.filter(x => single(x.w) && x.w.length >= 3 && x.w.length <= 15).map(x => ({ w: up(x.w), e: x.e, o: x.w }));
    const cand = loes.map(up).concat(r.shuffle(W.map(x => x.w))).filter((w, i, a) => w.length >= min && w.length <= max && a.indexOf(w) === i);
    const first = r.shuffle(cand.filter(w => loes.map(up).includes(w))), rest = cand.filter(w => !first.includes(w));
    for (const lw of first.concat(rest)) {
      let best = null;
      for (let t = 0; t < 160; t++) {
        const used = new Set([lw]), row = []; let ok = true;
        const pos = r.shuffle([...lw].map((c, i) => i)).sort((a, b) => W.filter(x => x.w.includes(lw[a])).length - W.filter(x => x.w.includes(lw[b])).length);
        for (const i of pos) {
          const c = r.shuffle(W.filter(x => !used.has(x.w) && x.w.includes(lw[i])))[0]; if (!c) { ok = false; break; }
          used.add(c.w); const at = []; [...c.w].forEach((ch, k) => { if (ch === lw[i]) at.push(k); });
          row[i] = { c, k: at.sort((a, b) => Math.abs(a - c.w.length / 2) - Math.abs(b - c.w.length / 2))[0] };
        }
        if (!ok) continue;
        const l = Math.max(...row.map(x => x.k)), q = Math.max(...row.map(x => x.c.w.length - x.k)); if (!best || l + q < best.w) best = { w: l + q, l, row, lw };
      }
      if (best && best.w <= 19) return best;
    }
    return null;
  }
  B.kreuz = (d, K, r, L) => {
    const x = kreuz(r, K.wort, K.loes, L === 1 ? 4 : 5, L === 1 ? 6 : L === 2 ? 7 : 9) || kreuz(r, K.wort, K.loes, 4, 9); if (!x) return null;
    const C = Math.min(6.6, 102 / x.w), H = x.row.length * (C + 0.9), X0 = 6;
    const g = (s) => '<svg class="vfig" width="' + (x.w * C + X0 + 1).toFixed(1) + 'mm" height="' + (H + 1).toFixed(1) + 'mm" viewBox="0 0 ' + (x.w * C + X0 + 1).toFixed(1) + ' ' + (H + 1).toFixed(1) + '" aria-hidden="true">' + x.row.map((q, i) => {
      const y = 0.4 + i * (C + 0.9), x0 = X0 + (x.l - q.k) * C;
      return '<text x="3" y="' + (y + C * 0.7).toFixed(2) + '" font-size="4" font-weight="700" fill="var(--red)" text-anchor="middle">' + (i + 1) + '</text>' + [...q.c.w].map((ch, k) => '<rect x="' + (x0 + k * C).toFixed(2) + '" y="' + y.toFixed(2) + '" width="' + C.toFixed(2) + '" height="' + C.toFixed(2) + '" fill="' + (k === q.k ? '#f6d9c6' : '#fff') + '" stroke="#333" stroke-width="' + (k === q.k ? 0.55 : 0.3) + '"/>' +
        (s ? '<text x="' + (x0 + (k + 0.5) * C).toFixed(2) + '" y="' + (y + C * 0.74).toFixed(2) + '" font-size="' + (C * 0.62).toFixed(1) + '" text-anchor="middle" fill="#c62828" font-weight="700">' + ch + '</text>' : '')).join('');
    }).join('') + '</svg>';
    const clue = '<ol class="vclue">' + x.row.map(q => '<li>' + md(q.c.e) + '</li>').join('') + '</ol>';
    const lw = (s) => '<div class="vlw"><b>Lösungswort:</b> ' + [...x.lw].map(c => '<span class="numbox">' + (s ? sol(c) : '') + '</span>').join('') + '</div>';
    const wb = L === 1 ? wbox(r.shuffle(x.row.map(q => q.c.o))) : '';
    const f = (s) => wb + '<div class="vkw">' + g(s) + clue + '</div>' + lw(s);
    const ot = (s) => table(['Erklärung', 'Wort'], x.row.map(q => [md(q.c.e) + ' <span class="hint">(' + q.c.w.length + ' Buchstaben)</span>', s ? sol(esc(q.c.o)) : blank(9)]));
    return { title: 'Kreuzworträtsel', instr: 'Schreib in GROSSBUCHSTABEN. Ä, Ö und Ü bleiben ein Buchstabe.', body: f(false), sol: f(true), online: { title: 'Welches Wort ist gesucht?', instr: '', body: wb + ot(false), sol: wb + ot(true) } };
  };

  B.erklaeren = (d, K, r, L, n) => {
    const its = take(r, K.wort, n);
    return { title: 'Erkläre die Begriffe.', instr: 'Schreib zu jedem Begriff einen Satz.', open: true, body: its.map(x => '<div class="item"><b class="vb">' + esc(x.w) + '</b></div>' + wl(1)).join(''), sol: its.map(x => '<div class="item"><b class="vb">' + esc(x.w) + '</b><br>' + sol(md(x.e)) + '</div>').join('') };
  };

  // ---- Schneiden und Kleben
  const scissors = '<svg class="vsci" width="6mm" height="4.4mm" viewBox="0 0 30 22" aria-hidden="true"><g fill="none" stroke="#333" stroke-width="2"><circle cx="6" cy="6" r="4"/><circle cx="6" cy="16" r="4"/><path d="M9.5 8.5 29 18M9.5 13.500 29 4"/></g></svg>';
  B.streifen = (d, K, r, L) => {
    if (!K.folge.length) return null;
    const f = K.folge.length > 1 ? K.folge[L === 1 ? 0 : L === 2 ? 1 % K.folge.length : r.int(K.folge.length)] : K.folge[0], S = f.s.map((t, i) => ({ t, i, c: f.w[i] }));
    let mix = r.shuffle(S); for (let t = 0; t < 9 && mix.some((x, i) => x.i === i && i < 2); t++) mix = r.shuffle(S);
    const lw = (s) => '<div class="vlw"><b>Lösungswort von oben nach unten:</b> ' + [...f.w].map(c => '<span class="numbox">' + (s ? sol(c) : '') + '</span>').join('') + '</div>';
    const slots = (s) => '<div class="vslots">' + S.map((x, i) => '<div class="vslot"><b>' + (i + 1) + '</b><span' + (s ? '>' + sol(md(x.t)) : ' class="ph">hier aufkleben') + '</span></div>').join('') + '</div>';
    const oo = (s) => '<div class="orderbox">' + mix.map(x => '<div class="item ord"><span class="numbox' + (s ? ' sol-num">' + sol(x.i + 1) : '">') + '</span> ' + md(x.t) + '</div>').join('') + '</div>';
    return { title: f.t, instr: 'Schneide die Streifen aus und klebe sie in der richtigen Reihenfolge auf.', body: slots(false) + lw(false), sol: slots(true) + lw(true), online: { instr: 'Bring die Schritte in die richtige Reihenfolge.', body: oo(false), sol: oo(true) },
      cut: '<div class="vcut-h">' + scissors + ' Streifen: ' + esc(f.t) + '</div><div class="vstrips">' + mix.map(x => '<div class="vstrip"><span>' + md(x.t) + '</span><i>' + x.c + '</i></div>').join('') + '</div>' };
  };
  B.karten = (d, K, r, L) => {
    if (!K.sort.length) return null;
    const f = K.sort[(L - 1) % K.sort.length], per = f.g.length === 2 ? L === 1 ? 4 : 5 : f.g.length === 3 ? L === 1 ? 3 : 4 : L === 3 && f.g.length === 4 ? 3 : 2;
    const by = f.g.map((g, i) => take(r, f.k.filter(x => x.g === i), per)), max = Math.max(...by.map(x => x.length)), mix = r.shuffle(by.flat());
    const h = f.g.map(esc), t = (s) => table(h, Array.from({ length: max }, (_, i) => by.map(c => c[i] ? s ? sol(md(c[i].q)) : '<span class="ph">aufkleben</span>' : '')), 'even vpaste');
    const wb = wbox(mix.map(x => x.q)), ob = (s) => wb + table(h, Array.from({ length: max }, (_, i) => by.map(c => s && c[i] ? sol(esc(c[i].q)) : '')), 'even');
    return { title: f.t, instr: 'Schneide die Kärtchen aus und klebe sie in die richtige Spalte.', body: t(false), sol: t(true), online: { instr: 'Ordne zu.', body: ob(false), sol: ob(true) },
      cut: '<div class="vcut-h">' + scissors + ' Kärtchen: ' + esc(f.t) + '</div><div class="vcards">' + mix.map(x => '<div>' + md(x.q) + '</div>').join('') + '</div>' };
  };
  B.sortieren = (d, K, r, L) => { const x = B.karten(d, K, r, L); return x && { title: x.title, instr: 'Schreib die Wörter in die richtige Spalte.', body: x.online.body, sol: x.online.sol }; };
  B.schere = (d, K, r, L) => {
    const a = B.streifen(d, K, r, L), b = B.karten(d, K, r, L), out = [a, b].filter(Boolean); if (!out.length) return [];
    if (L === 3 && a) out.push({ title: 'Erkläre es in eigenen Worten.', instr: 'Decke die Streifen zu und beschreibe den Ablauf in drei bis vier Sätzen.', body: wl(out.length > 1 ? 3 : 6), sol: '<div class="item">' + sol('Die Reihenfolge stimmt mit den Streifen überein. Wichtige Wörter kommen vor.') + '</div>', online: null });
    out.push({ plain: true, cut: true, newPage: true, body: '<div class="vcut-top"><img src="/assets/minihos/MiniHoS_Basteln_Schere.webp?v=2" alt=""><div><b>Ausschneidebogen</b>Schneide genau an den gestrichelten Linien. Leg zuerst alles auf, prüfe – und klebe erst dann.</div></div>' + out.filter(x => x.cut).map(x => x.cut).join(''), sol: '', online: null });
    return out.map(x => x.plain ? x : Object.assign({}, x, { cut: false }));
  };

  // ---- Bild, Karte, Zeit
  const labs = (l, s, L) => '<div class="vlabs' + (l.length > 8 ? ' c3' : '') + '">' + l.map((w, i) => '<div class="item"><b class="vn">' + (i + 1) + '</b> ' + (s ? sol(esc(w.replace(/\|/g, ' / '))) : L === 3 ? '<span class="vfl">' + esc(w[0]) + '</span>' + blank(8) : blank(9)) + '</div>').join('') + '</div>';
  B.bild = (d, K, r, L) => {
    if (!K.bild.length) return null;
    const b = K.bild[(L - 1) % K.bild.length], fig = '<div class="vfigw">' + b.svg() + '</div>', first = b.l.map(w => w.split('|')[0]);
    const wb = L < 3 ? wbox(r.shuffle(first)) : '';
    const fr = L > 1 ? take(r, rows(b.f).map(l => cut2(l, ' => ')), L === 2 ? 1 : 2) : [];
    const more = (s) => fr.map(x => '<div class="item">' + md(x[0]) + (s ? '<br>' + sol(md(x[1])) : '') + '</div>' + (s ? '' : wl(1))).join('');
    return { title: b.t, instr: b.i || (L < 3 ? 'Schreib die Wörter aus dem Kasten zur richtigen Nummer.' : 'Schreib die richtigen Wörter zu den Nummern. Der erste Buchstabe hilft dir.'), body: fig + wb + labs(b.l, false, L) + more(false), sol: fig + labs(b.l, true, L) + more(true),
      online: { instr: 'Welches Wort gehört zu welcher Nummer?', body: fig + '<div class="vlabs">' + first.map((w, i) => '<div class="item"><b class="vn">' + (i + 1) + '</b> ' + blank(9) + '</div>').join('') + '</div>', sol: '<div class="vlabs">' + first.map((w, i) => '<div class="item"><b class="vn">' + (i + 1) + '</b> ' + sol(esc(w)) + '</div>').join('') + '</div>', opts: first.slice().sort((x, y) => x.localeCompare(y, 'de')) } };
  };
  // Diagramm oder Tabelle lesen
  B.daten = (d, K, r, L, n) => {
    if (!K.daten.length) return null;
    const x = K.daten[(L - 1) % K.daten.length], q = x.q.slice(0, L === 1 ? 3 : 99), its = take(r, q, n).sort((a, b) => x.q.indexOf(a) - x.q.indexOf(b)), fig = '<div class="vfigw">' + x.h() + '</div>';
    return { title: x.t, instr: x.i || 'Lies genau und beantworte die Fragen.', open: true, body: fig + its.map(y => '<div class="item">' + md(y.q) + '</div>' + wl(1)).join(''), sol: fig + its.map(y => '<div class="item">' + md(y.q) + '<br>' + sol(md(y.a)) + '</div>').join('') };
  };
  // Zeitleiste: Jahreszahlen stehen in der richtigen Reihenfolge, Ereignisse werden zugeordnet
  B.zeit = (d, K, r, L, n) => {
    if (K.zeit.length < 5) return null;
    n = Math.min(n, K.zeit.length); const pickd = take(r, K.zeit, n).sort((a, b) => a.n - b.n), ev = r.shuffle(pickd);
    const w = 176 / n, f = (s) => '<svg class="vfig" width="180mm" height="25mm" viewBox="0 0 180 25" aria-hidden="true"><path d="M2 12H176" stroke="var(--red)" stroke-width="1.2"/><path d="M180 12l-5-2.6v5.200z" fill="var(--red)"/>' + pickd.map((x, i) => {
      const cx = 2 + w * (i + 0.5); return '<circle cx="' + cx.toFixed(1) + '" cy="12" r="1.7" fill="#fff" stroke="var(--red)" stroke-width="0.7"/><text x="' + cx.toFixed(1) + '" y="7.4" font-size="' + (x.lab.length > 13 ? 3 : 3.5) + '" font-weight="700" text-anchor="middle">' + esc(x.lab) + '</text><rect x="' + (cx - 4).toFixed(1) + '" y="16" width="8" height="8" rx="1" fill="#fff" stroke="#333" stroke-width="0.35"/>' +
        (s ? '<text x="' + cx.toFixed(1) + '" y="21.800" font-size="4.6" text-anchor="middle" fill="#c62828" font-weight="700">' + abc[ev.indexOf(x)] + '</text>' : ''); }).join('') + '</svg>';
    const l = '<div class="vev">' + ev.map((x, i) => '<div><b>' + abc[i] + '</b> ' + md(x.e) + '</div>').join('') + '</div>';
    const oo = (s) => '<div class="orderbox">' + ev.map(x => '<div class="item ord"><span class="numbox' + (s ? ' sol-num">' + sol(pickd.indexOf(x) + 1) : '">') + '</span> ' + md(x.e) + (s ? ' <span class="hint">(' + esc(x.lab) + ')</span>' : '') + '</div>').join('') + '</div>';
    return { title: 'Zeitleiste', instr: 'Was geschah wann? Schreib den richtigen Buchstaben in jedes Kästchen.', body: f(false) + l, sol: f(true) + l, online: { instr: 'Beginne mit dem, was zuerst geschah.', body: oo(false), sol: oo(true) } };
  };
  B.wer = (d, K, r, L, n) => {
    const its = [], seen = new Set(); r.shuffle(K.wer).forEach(x => { if (its.length < n && !seen.has(x.a)) { its.push(x); seen.add(x.a); } }); if (its.length < 3) return null;
    const wb = L < 3 ? wbox(r.shuffle(its.map(x => x.a.split(' / ')[0]))) : '', f = (s) => '<div class="vwer">' + its.map(x => '<div class="item"><span>' + (d.werT ? md(x.q) : '„' + md(x.q) + '“') + '</span> ' + (s ? sol(esc(x.a)) : blank(11)) + '</div>').join('') + '</div>';
    return { title: d.werT || 'Wer oder was bin ich?', instr: L < 3 ? 'Die Lösungen stehen im Kasten.' : 'Löse die Rätsel.', body: wb + f(false), sol: wb + f(true) };
  };

  // ---- Detektiv
  function glyph(c, x, y, s) {
    const i = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(c), p = (a) => 'M' + a.map(q => (x + q[0] * s).toFixed(2) + ' ' + (y + q[1] * s).toFixed(2)).join('L'); let o = '', dot = null;
    if (i < 18) { const k = i % 9, col = k % 3, row = Math.floor(k / 3); if (col < 2) o += p([[1, 0], [1, 1]]); if (col > 0) o += p([[0, 0], [0, 1]]); if (row < 2) o += p([[0, 1], [1, 1]]); if (row > 0) o += p([[0, 0], [1, 0]]); if (i > 8) dot = [0.5, 0.5]; }
    else { const k = (i - 18) % 4; o = p([[[0, 0], [0.5, 1], [1, 0]], [[0, 0], [1, 0.5], [0, 1]], [[1, 0], [0, 0.5], [1, 1]], [[0, 1], [0.5, 0], [1, 1]]][k]); if (i > 21) dot = [[0.5, 0.35], [0.35, 0.5], [0.65, 0.5], [0.5, 0.65]][k]; }
    return '<path d="' + o + '" fill="none" stroke="#111" stroke-width="0.55" stroke-linecap="square"/>' + (dot ? '<circle cx="' + (x + dot[0] * s).toFixed(2) + '" cy="' + (y + dot[1] * s).toFixed(2) + '" r="0.55"/>' : '');
  }
  const plainCode = (s) => up(s).replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE').replace(/[^A-Z ]/g, '');
  const cipher = (t, s) => '<div class="vgs">' + plainCode(t).split(/\s+/).map(w => '<span class="vgw">' + '<svg width="' + (w.length * 6) + 'mm" height="12.4mm" viewBox="0 0 ' + w.length * 6 + ' 12.4" aria-hidden="true">' + [...w].map((c, i) => '<rect x="' + (i * 6 + 0.25) + '" y="0.25" width="5.500" height="5.800" fill="#fff" stroke="#bbb" stroke-width="0.2"/><rect x="' + (i * 6 + 0.25) + '" y="6.050" width="5.500" height="6" fill="#fff" stroke="#bbb" stroke-width="0.2"/>' + glyph(c, i * 6 + 1.35, 1.4, 3.3) +
    (s ? '<text x="' + (i * 6 + 3) + '" y="10.700" font-size="4.200" text-anchor="middle" fill="#c62828" font-weight="700">' + c + '</text>' : '')).join('') + '</svg></span>').join('') + '</div>';
  const keyFig = () => {
    const ln = (d) => '<path d="' + d + '" stroke="#111" stroke-width="0.6" fill="none"/>', tx = (c, x, y) => '<text x="' + x + '" y="' + y + '" font-size="4.200" font-weight="700" text-anchor="middle" fill="var(--red)">' + c + '</text>';
    const g = (x0, s, dot) => ln('M' + (x0 + 7) + ' 1V22M' + (x0 + 14) + ' 1V22M' + x0 + ' 8H' + (x0 + 21) + 'M' + x0 + ' 15H' + (x0 + 21)) + [...s].map((c, i) => { const cx = x0 + 3.5 + (i % 3) * 7, cy = 6 + Math.floor(i / 3) * 7; return tx(c, cx - (dot ? 0.8 : 0), cy) + (dot ? '<circle cx="' + (cx + 2.100) + '" cy="' + (cy - 3) + '" r="0.6"/>' : ''); }).join('');
    const xx = (x0, s, dot) => ln('M' + x0 + ' 1l21 21M' + (x0 + 21) + ' 1l-21 21') + tx(s[0], x0 + 10.5, 5.6) + tx(s[1], x0 + 3.6, 13) + tx(s[2], x0 + 17.4, 13) + tx(s[3], x0 + 10.5, 20.6) + (dot ? [[10.5, 8], [7, 11.5], [14, 11.5], [10.5, 15]].map(q => '<circle cx="' + (x0 + q[0]) + '" cy="' + q[1] + '" r="0.6"/>').join('') : '');
    return '<svg class="vfig" width="150mm" height="27mm" viewBox="0 0 150 27" aria-hidden="true">' + g(8, 'ABCDEFGHI') + g(46, 'JKLMNOPQR', true) + xx(84, 'STUV') + xx(122, 'WXYZ', true) + ['ohne Punkt', 'mit Punkt', 'ohne Punkt', 'mit Punkt'].map((t, i) => '<text x="' + (18.5 + i * 38) + '" y="26" font-size="2.800" text-anchor="middle" fill="#555">' + t + '</text>').join('') + '</svg>';
  };
  B.geheim = (d, K, r, L, n) => {
    const its = take(r, K.geheim, n); if (!its.length) return null;
    const ex = '<svg width="25mm" height="4.200mm" viewBox="0 0 25 4.200" aria-hidden="true" style="vertical-align:-0.7mm">' + glyph('E', 0.6, 0.4, 3.3) + '<text x="5.400" y="3.500" font-size="3.400">= E</text>' + glyph('N', 13.600, 0.4, 3.3) + '<text x="18.400" y="3.500" font-size="3.400">= N</text></svg>';
    const key = '<div class="vkey">' + keyFig() + '<div class="hint">Jeder Buchstabe ist die Form seines Kästchens: ' + ex + ' &nbsp;Ä = AE, Ö = OE, Ü = UE</div></div>';
    const f = (s) => key + its.map((x, i) => '<div class="vgq"><b class="mlet">' + 'abc'[i] + ')</b>' + cipher(x.q, s) + '<div class="item">Antwort: ' + (s ? sol(esc(x.a)) : blank(16)) + '</div></div>').join('');
    return { title: 'Geheimschrift', instr: 'Entschlüssle ' + (its.length > 1 ? 'die Fragen und schreib die Antworten' : 'die Frage und schreib die Antwort') + ' auf.', body: f(false), sol: f(true) };
  };
  B.salat = (d, K, r, L, n) => {
    const its = take(r, K.wort.filter(x => single(x.w) && x.w.length >= 4 && x.w.length <= 12), n); if (its.length < 4) return null;
    const mix = (w) => { const u = [...up(w)]; let m = u; for (let t = 0; t < 20; t++) { m = r.shuffle(u); if (m[0] !== u[0] && m.join('') !== u.join('')) break; } return m.join(' '); }, q = its.map(x => mix(x.w));
    const f = (s) => '<div class="vsalat">' + its.map((x, i) => '<div class="item"><b>' + q[i] + '</b> ' + (s ? sol(esc(x.w)) : (L === 1 ? '<span class="vfl">' + esc(x.w[0]) + '</span>' : '') + blank(8)) + '</div>').join('') + '</div>';
    return { title: 'Buchstabensalat', instr: 'Ordne die Buchstaben' + (L === 1 ? '. Der erste Buchstabe steht schon da.' : ' und schreib die Wörter auf.'), body: f(false), sol: f(true),
      online: { instr: 'Ordne die Buchstaben. Schreib das ganze Wort.', body: '<div class="vsalat">' + its.map((x, i) => '<div class="item"><b>' + q[i] + '</b> ' + blank(8) + '</div>').join('') + '</div>', sol: f(true) } };
  };
  B.fehler = (d, K, r, L, n) => {
    const its = take(r, K.rf.filter(x => !x.ok), n); if (its.length < 2) return null;
    return { title: d.ernst ? 'Stell richtig.' : 'Finde die Fehler.', instr: 'In jedem Satz stimmt etwas nicht. Schreib den Satz richtig auf.', open: true, body: its.map(x => '<div class="item">' + md(x.q) + '</div>' + wl(1)).join(''), sol: its.map(x => '<div class="item">' + md(x.q) + '<br>' + sol(md(x.a)) + '</div>').join('') };
  };
  B.weg = (d, K, r, L, n) => {
    const its = take(r, K.weg, n).map(x => ({ a: x.a, o: r.shuffle(x.o) })); if (!its.length) return null;
    const f = (s) => its.map(x => '<div class="vweg"><div class="vchips">' + x.o.map(o => '<span' + (s && o.x ? ' class="out"' : '') + '>' + esc(o.t) + '</span>').join('') + '</div>' + (s ? '<div class="item">' + sol(md(x.a)) + '</div>' : L > 1 ? '<div class="item vweil">Grund: <span class="vline"></span></div>' : '') + '</div>').join('');
    const ob = (s) => its.map(x => '<div class="item"><div class="opts">' + x.o.map(o => '<span class="lo"><span class="cbox' + (s && o.x ? ' on">' + sol('✗') : '">') + '</span> ' + esc(o.t) + '</span>').join(' ') + '</div>' + (s ? '<div class="hint">' + md(x.a) + '</div>' : '') + '</div>').join('');
    return { title: 'Was passt nicht dazu?', instr: L > 1 ? 'Streiche in jeder Reihe ein Wort durch und schreib den Grund auf.' : 'Streiche in jeder Reihe ein Wort durch.', body: f(false), sol: f(true), online: { instr: 'Tippe in jeder Reihe das Wort an, das nicht passt.', body: ob(false), sol: ob(true) } };
  };
  const BAD = /NAZI|ARSCH|FICK|HURE|SEX|KKK|FUCK|NUTTE|SAU|DEPP|TOD|MORD|PENIS|KACK|SHIT|FOTZ|HASS/;
  B.suchsel = (d, K, r, L, n) => {
    const C = 13, R = 11, W = [], seen = new Set();
    r.shuffle(K.wort).forEach(x => { const w = up(x.w); if (single(x.w) && w.length >= 4 && w.length <= 11 && W.length < n && !W.some(y => y.w.includes(w) || w.includes(y.w))) W.push({ w, x }); }); if (W.length < 5) return null;
    let g, at;
    for (let t = 0; t < 80; t++) {
      g = Array.from({ length: R }, () => Array(C).fill('')); at = []; let ok = true;
      for (const { w } of W.slice().sort((a, b) => b.w.length - a.w.length)) {
        let done = false;
        for (let k = 0; k < 120 && !done; k++) { const h = r.next() < 0.55, x = r.int(h ? C - w.length + 1 : C), y = r.int(h ? R : R - w.length + 1); if (!h && w.length > R) continue; if ([...w].every((c, i) => { const q = g[h ? y : y + i][h ? x + i : x]; return !q || q === c; })) { [...w].forEach((c, i) => { g[h ? y : y + i][h ? x + i : x] = c; }); at.push({ x, y, h, n: w.length }); done = true; } }
        if (!done) { ok = false; break; }
      }
      if (!ok) continue;
      const F = 'BDFGHKLMNPRSTVWZAEIOU'; g.forEach(row => row.forEach((c, i) => { if (!c) row[i] = F[r.int(F.length)]; }));
      const all = g.map(q => q.join('')).concat(g[0].map((_, i) => g.map(q => q[i]).join(''))).join('#'); if (W.every(q => all.split(q.w).length === 2) && !BAD.test(W.reduce((s, q) => s.replace(q.w, '#'), all))) break;
    }
    const S = 6.4, f = (s) => '<svg class="vfig" width="' + (C * S + 1) + 'mm" height="' + (R * S + 1) + 'mm" viewBox="0 0 ' + (C * S + 1) + ' ' + (R * S + 1) + '" aria-hidden="true"><rect x="0.300" y="0.300" width="' + C * S + '" height="' + R * S + '" fill="#fff" stroke="#333" stroke-width="0.4"/>' + (s ? at.map(q => '<rect x="' + (q.x * S + 0.9) + '" y="' + (q.y * S + 0.9) + '" width="' + ((q.h ? q.n : 1) * S - 1.2) + '" height="' + ((q.h ? 1 : q.n) * S - 1.2) + '" rx="2.400" fill="#fbe3e3" stroke="#c62828" stroke-width="0.4"/>').join('') : '') +
      g.map((row, y) => row.map((c, x) => '<text x="' + (x * S + S / 2 + 0.3).toFixed(1) + '" y="' + (y * S + S * 0.72 + 0.3).toFixed(1) + '" font-size="4" text-anchor="middle">' + c + '</text>').join('')).join('') + '</svg>';
    const cl = (s) => '<div class="vsuch">' + W.map(q => '<div class="item">' + md(q.x.e) + '<br>' + (s ? sol(esc(q.x.w)) : blank(12)) + '</div>').join('') + '</div>';
    return { title: 'Wortsuche', instr: 'Finde ' + W.length + ' Wörter (→ und ↓). Schreib jedes Wort zur passenden Erklärung.', body: '<div class="vkw">' + f(false) + cl(false) + '</div>', sol: '<div class="vkw">' + f(true) + cl(true) + '</div>' };
  };

  // ---- Forschen und Gestalten
  B.denk = (d, K, r, L, n) => { const its = take(r, K.denk, n); if (!its.length) return null; const nl = L === 1 ? 2 : L === 2 ? 2 : 3; return { title: L === 3 ? 'Denk nach und begründe.' : 'Beantworte die Fragen.', instr: '', open: true, body: its.map(x => '<div class="item">' + md(x.q) + '</div>' + wl(nl)).join(''), sol: its.map(x => '<div class="item">' + md(x.q) + '<br>' + sol(md(x.a)) + '</div>').join('') }; };
  B.merke = () => ({ title: 'Das merke ich mir.', instr: 'Schreib die zwei wichtigsten Sätze auf.', online: null, body: wl(2), sol: '<div class="item">' + sol('Die Sätze enthalten das Wichtigste aus dem Infoblatt.') + '</div>' });
  B.saetze = (L) => ({ title: 'Bilde Sätze.', instr: 'Nimm ' + (L === 1 ? 'zwei' : 'drei') + ' Wörter aus dem Rätsel und schreib zu jedem einen eigenen Satz.', online: null, body: wl(L + 1), sol: '<div class="item">' + sol('Eigene Sätze: Das Wort ist richtig verwendet, der Satz stimmt.') + '</div>' });
  B.saetzeB = (d, K, r, n) => { const w = take(r, K.wort, n).map(x => x.w); return { title: 'Bilde Sätze.', instr: 'Verwende jedes Wort in einem eigenen Satz: ' + w.join(' · '), online: null, body: wl(n), sol: '<div class="item">' + sol('Eigene Sätze: Das Wort ist richtig verwendet, der Satz stimmt.') + '</div>' }; };
  B.fragen = (d, K, r, L, n) => { const x = B.denk(d, K, r, L, n); return x && Object.assign(x, { title: 'Erkläre.' }); };
  B.partner = (K) => ({ plain: true, online: null, body: '<div class="vpart"><b>Zu zweit</b> ' + (K.folge.length ? 'Erzählt euch den Ablauf abwechselnd: Jede und jeder sagt einen Schritt.' : 'Eine Person nennt ein Kärtchen, die andere sagt die Gruppe und den Grund.') + '<span>☐ gemacht mit: <i></i></span></div>', sol: '' });
  B.quiz = () => ({ title: 'Mach selbst ein Quiz.', instr: 'Schreib drei Fragen mit Antworten auf. Teste damit eine Mitschülerin oder einen Mitschüler.', online: null, body: table(['Meine Frage', 'Antwort'], [['', ''], ['', ''], ['', '']], 'vquiz'), sol: '<div class="item">' + sol('Die Fragen sind klar gestellt, die Antworten stimmen mit dem Heft überein.') + '</div>' });
  B.drei = (d, K, r) => {
    const its = take(r, K.wort, 9); if (its.length < 9) return null; const c = (i) => '<div>' + esc(its[i].w) + '</div>';
    return { title: 'Drei gewinnt (zu zweit)', instr: 'Erkläre einen Begriff. Stimmt es, gehört dir das Feld (X oder O). Drei Felder in einer Reihe gewinnen.', online: null, body: '<div class="vdrei">' + its.map((x, i) => c(i)).join('') + '</div>', sol: '<ul class="solist">' + its.map(x => '<li><b>' + esc(x.w) + ':</b> ' + sol(md(x.e)) + '</li>').join('') + '</ul>' };
  };
  const TUN = {
    F: (x) => ({ title: 'Versuch: ' + x.t, instr: 'Vermute zuerst, probiere dann aus und schreib auf, was du beobachtest.', body: '<table class="ubt vprot"><tbody><tr><th>Du brauchst</th><td>' + md(x.p[0]) + '</td></tr><tr><th>So geht es</th><td><ol>' + list(x.p[1]).map(s => '<li>' + md(s) + '</li>').join('') + '</ol></td></tr><tr class="w"><th>Ich vermute</th><td></td></tr><tr class="w"><th>Ich beobachte</th><td></td></tr><tr class="w"><th>Das kommt daher, dass …</th><td></td></tr></tbody></table>', sol: '<div class="item"><b>Erklärung:</b> ' + sol(md(x.a)) + '</div>' }),
    T: (x, L, n) => ({ title: x.t, instr: '', body: '<div class="prompt">' + md(x.p[0]) + '</div>' + wl(n || (L === 1 ? 7 : L === 2 ? 8 : 9)), sol: '<div class="prompt">' + md(x.p[0]) + '</div><div class="item"><b>Darauf kommt es an:</b></div>' + solLi(list(x.a)) }),
    C: (x) => ({ title: 'Comic: ' + x.t, instr: '', body: '<div class="prompt">' + md(x.p[0]) + '</div><div class="vcomic">' + '<div></div>'.repeat(4) + '</div>', sol: '<div class="item"><b>Das könnte zu sehen sein:</b></div>' + solLi(list(x.a)) }),
    Z: (x) => ({ title: x.t, instr: '', body: '<div class="prompt">' + md(x.p[0]) + '</div><div class="vdraw"></div>', sol: '<div class="item"><b>Darauf kommt es an:</b></div>' + solLi(list(x.a)) }),
    S: (x) => { const a = list(x.a), f = (s) => '<table class="ubt vsteck"><tbody>' + list(x.p[0]).map((q, i) => '<tr><th>' + md(q) + '</th><td>' + (s ? sol(md(a[i] || '')) : '') + '</td></tr>').join('') + '</tbody></table>'; return { title: 'Steckbrief: ' + x.t, instr: 'Fülle den Steckbrief aus. Dein Heft oder ein Buch hilft dir.', body: f(false), sol: f(true) }; },
    I: (x) => ({ title: 'Interview: ' + x.t, instr: '', body: '<div class="prompt">' + md(x.p[0]) + '</div>' + table(['Meine Frage', 'Antwort'], Array(4).fill(['', '']), 'vquiz'), sol: '<div class="item"><b>Mögliche Fragen:</b></div>' + solLi(list(x.a)) }),
    D: (x) => ({ title: 'Pro und Kontra', instr: 'Sammle Gründe für beide Seiten. Schreib dann deine Meinung auf.', body: '<div class="prompt"><b>' + md(x.t) + '</b></div>' + table(['dafür', 'dagegen'], [['', '']], 'vpro') + '<div class="item">Meine Meinung:</div>' + wl(3), sol: table(['dafür', 'dagegen'], [[list(x.p[0]).map(s => sol('– ' + md(s))).join('<br>'), list(x.a).map(s => sol('– ' + md(s))).join('<br>')]], 'vpro') })
  };
  B.tun = (d, K, r, L, i, n) => { if (!K.tun.length) return null; const x = K.tun[i == null ? r.int(K.tun.length) : i % K.tun.length]; return Object.assign({ online: null }, TUN[x.k](x, L, n)); };

  // ---------------------------------------------------------------- die sechs Blätter
  const N = (a, L) => a[L - 1];
  // Jeder Plan: { must: Aufgaben, die immer dabei sind, plus: weitere der Reihe nach, solange Platz ist ([a, b] = die erste, die passt) }
  const PLAN = [
    (d, K, r, L) => L < 3 ? { must: [B.start(d, K), B.luecken(d, K, r, L, N([8, 9], L), L === 2 ? 2 : 0), B.rf(d, K, r, L, N([6, 5], L), L === 2)], plus: [[B.wer(d, K, r, L, 4), B.wer(d, K, r, L, 3)], B.merke()] }
      : { must: [B.luecken(d, K, r, L, 9, 3), B.rf(d, K, r, L, 5, true)], plus: [[B.erklaeren(d, K, r, L, 4), B.erklaeren(d, K, r, L, 3), B.erklaeren(d, K, r, L, 2)], B.merke()] },
    (d, K, r, L) => d.ernst ? { must: [B.paare(d, K, r, L, N([6, 7, 7], L)), L > 1 ? B.erklaeren(d, K, r, L, N([0, 3, 4], L)) : B.sortieren(d, K, r, L)], plus: [[B.wer(d, K, r, L, 5), B.wer(d, K, r, L, 3)], B.merke()] }
      : { must: [B.kreuz(d, K, r, L), L < 3 ? B.paare(d, K, r, L, N([5, 6], L)) : B.erklaeren(d, K, r, L, 4)], plus: [L < 3 ? [B.saetze(L), B.saetze(1)] : [B.salat(d, K, r, L, 6), B.salat(d, K, r, L, 4)], L < 3 ? null : B.saetze(2)] },
    (d, K, r, L) => { const x = d.still ? [] : B.schere(d, K, r, L); return x.length ? { must: x.filter(q => q.title !== 'Erkläre es in eigenen Worten.'), plus: [x.find(q => q.title === 'Erkläre es in eigenen Worten.'), B.partner(K)] } : { must: [B.sortieren(d, K, r, L), B.zeit(d, K, r, L, 6)], plus: [[B.denk(d, K, r, L, 2), B.denk(d, K, r, L, 1)], B.merke()] }; },
    (d, K, r, L) => { const b = B.bild(d, K, r, L), z = B.zeit(d, K, r, L, N([5, 6, 7], L)), w = (n) => B.wer(d, K, r, L, n), t = B.daten(d, K, r, L, N([3, 3, 4], L));
      if ((!b || (L === 2 && K.bild.length < 2)) && t) return { must: [t, L > 1 && z ? z : w(4)], plus: [L > 1 && z ? w(4) : z, [B.fragen(d, K, r, L, 2), B.fragen(d, K, r, L, 1)]], less: [B.daten(d, K, r, L, 3), L > 1 && z ? B.zeit(d, K, r, L, 5) : w(4)] };
      if (b && L === 2 && K.bild.length < 2 && z) return { must: [z, w(5)], plus: [B.sortieren(d, K, r, 1), [B.fragen(d, K, r, L, 2), B.fragen(d, K, r, L, 1)]] };
      return b ? { must: [b], plus: [t, z, [w(5), w(4), w(3)], [B.fragen(d, K, r, L, 2), B.fragen(d, K, r, L, 1)]] } : { must: [z, w(5)], plus: [B.sortieren(d, K, r, L), B.fragen(d, K, r, L, 2)] }; },
    (d, K, r, L) => d.ernst ? { must: [B.fehler(d, K, r, L, N([3, 4, 5], L)), B.weg(d, K, r, L, 3)], plus: [[B.denk(d, K, r, L, 2), B.denk(d, K, r, L, 1)], B.merke()] }
      : L === 1 ? { must: [B.suchsel(d, K, r, L, 7), B.weg(d, K, r, L, 3)], plus: [[B.salat(d, K, r, L, 8), B.salat(d, K, r, L, 6), B.salat(d, K, r, L, 4)]] }
      : { must: [B.geheim(d, K, r, L, 2), B.fehler(d, K, r, L, 3)], plus: [[B.weg(d, K, r, L, 4), B.weg(d, K, r, L, 3), B.weg(d, K, r, L, 2)], B.merke()] },
    (d, K, r, L, fix) => ({ must: [B.denk(d, K, r, L, 2), B.tun(d, K, r, L, fix ? L - 1 : null)], plus: [d.ernst ? null : L === 3 ? B.quiz() : B.drei(d, K, r), [B.saetzeB(d, K, r, 3), B.saetzeB(d, K, r, 2)], B.merke()] })
  ];
  // am Bildschirm gemischt: alles, was sich dort gut üben lässt
  const MIX = (d, K, r, L) => [B.luecken(d, K, r, L, N([5, 6, 7], L), N([0, 1, 3], L)), B.bild(d, K, r, L), B.rf(d, K, r, L, N([5, 6, 7], L)), B.paare(d, K, r, L, N([4, 5, 6], L)),
    r.next() < 0.5 ? B.streifen(d, K, r, L) || B.karten(d, K, r, L) : B.karten(d, K, r, L) || B.streifen(d, K, r, L), B.wer(d, K, r, L, N([3, 4, 4], L)), B.zeit(d, K, r, L, N([4, 5, 6], L)), B.daten(d, K, r, L, 3), B.weg(d, K, r, L, 3)];

  function poolView(d, K) {
    let h = infoHtml(K); const sec = (t, x) => { if (x) h += '<h4 class="pool-h">' + t + '</h4>' + x; };
    sec('Begriffe (' + K.wort.length + ')', table(['Begriff', 'Erklärung'], K.wort.map(x => [esc(x.w), md(x.e)])));
    sec('Lückensätze (' + K.satz.length + ')', K.satz.map(x => '<div class="item">' + UB.mark(x, true) + '</div>').join(''));
    sec('Richtig oder falsch (' + K.rf.length + ')', table(['Aussage', '', 'Richtig ist'], K.rf.map(x => [md(x.q), x.ok ? 'richtig' : 'falsch', md(x.a)])));
    K.folge.forEach(f => sec('Reihenfolge: ' + esc(f.t) + ' (' + f.w + ')', '<ol class="pool-ol">' + f.s.map(x => '<li>' + md(x) + '</li>').join('') + '</ol>'));
    K.sort.forEach(f => sec('Zuordnen: ' + esc(f.t), table(f.g.map(esc), [f.g.map((g, i) => f.k.filter(x => x.g === i).map(x => esc(x.q)).join(', '))])));
    if (K.zeit.length) sec('Zeitleiste', table(['Zeit', 'Ereignis'], K.zeit.map(x => [esc(x.lab), md(x.e)])));
    sec('Rätsel', table(['Rätsel', 'Lösung'], K.wer.map(x => [md(x.q), esc(x.a)])));
    if (K.weg.length) sec('Was passt nicht?', table(['Wörter', 'passt nicht, weil'], K.weg.map(x => [x.o.map(o => o.x ? '<s>' + esc(o.t) + '</s>' : esc(o.t)).join(', '), md(x.a)])));
    K.daten.forEach(x => sec(esc(x.t), '<div class="vfigw">' + x.h() + '</div>' + table(['Frage', 'Antwort'], x.q.map(y => [md(y.q), md(y.a)]))));
    sec('Fragen zum Nachdenken', table(['Frage', 'Musterantwort'], K.denk.map(x => [md(x.q), md(x.a)])));
    return h;
  }

  // ---------------------------------------------------------------- Infoblatt, Unterrichtsablauf, LZK
  const head = (d, o, kick, title, meta, img) => '<header class="sh-head"><div><div class="sh-kicker">' + kick + '</div><h1>' + esc(title) + '</h1><div class="sh-meta">' + esc(meta) + '</div></div><img class="sh-img" src="' + o.img(img) + '" alt=""></header>';
  const foot = (o, code) => '<div class="sh-spacer"></div><footer class="sh-foot"><span>' + (o.solution ? 'chatisthisreal.at/vu' : o.fuss || 'Am Bildschirm üben: chatisthisreal.at/ueben') + '</span><span>' + (o.nummer || 'Code: ' + esc(code || o.code)) + '</span></footer>';
  const sect = (n, t) => '<section class="task"><h3>' + (n ? '<span class="nr">' + n + '</span>' : '') + esc(t.title) + (t.pts ? '<span class="vpts">' + t.pts + ' P</span>' : '') + '</h3>' + (t.instr ? '<p class="instr">' + esc(t.instr) + '</p>' : '') + t.h + '</section>';
  function infoSheet(d, K, o) {
    const kick = UB.FACH.vu + ' · ' + o.klasse + '. Klasse', ep = UB.areasOf(UB.topics.find(t => t.id === d.id) || d, o.klasse).map(a => UB.AREAS[a]).join(' / ');
    if (o.solution) return plan(d, K, o, kick, ep);
    const figOf = (l) => l.map(b => '<section class="task vib"><h3>' + esc(b.t0 || b.t) + '</h3><div class="vfigw">' + b.svg() + '</div><div class="vleg">' + b.l.map((w, i) => '<span><b class="vn">' + (i + 1) + '</b> ' + esc(w.split('|')[0]) + '</span>').join('') + '</div></section>').join(''), fig = figOf(K.bild.slice(0, 1)), fig2 = figOf(K.bild.slice(1, 2)) + (K.bild.length < 2 && K.daten.length ? '<section class="task"><h3>' + esc(K.daten[0].t) + '</h3><div class="vfigw">' + K.daten[0].h() + '</div></section>' : '');
    const words = (n) => '<section class="task"><h3>Wichtige Wörter</h3><div class="vww">' + K.wort.slice(0, n).map(x => '<div><b>' + esc(x.w) + '</b><span>' + md(x.e) + '</span></div>').join('') + '</div></section>';
    const zeit = K.zeit.length ? '<section class="task"><h3>Zeitleiste</h3><div class="vzt">' + K.zeit.map(x => '<div><b>' + esc(x.lab) + '</b><span>' + md(x.e) + '</span></div>').join('') + '</div></section>' : '';
    const name = '<div class="sh-name"><span>Name:</span><span class="short">Klasse:</span><span class="short">Datum:</span></div>';
    const lead = (d.frage ? bubble(d.frage) : '') + '<p class="instr vles">Lies die Kästen. Unterstreiche in jedem Kasten die zwei wichtigsten Wörter. Erzähl danach deiner Nachbarin oder deinem Nachbarn, was du dir gemerkt hast.</p>' + infoHtml(K);
    const own = (n) => '<section class="task"><h3>Das merke ich mir</h3>' + wl(n) + '</section>', ask = '<section class="task"><h3>Meine Frage zum Thema</h3>' + wl(1) + '</section>';
    const go = (l, n) => flow([lead, fig, words(n), fig2, zeit].concat(l).filter(Boolean), (h, i, last) => '<article class="sheet fach-vu vinfosheet">' + head(d, o, kick, d.title, 'Infoblatt · ' + (i ? 'Seite ' + (i + 1) : ep), d.img).replace('<img class="sh-img"', (i || !UB.qr ? '' : '<div class="vqr">' + UB.qr('https://chatisthisreal.at/ueben/#' + d.id) + '<span>Üben</span></div>') + '<img class="sh-img"') + (i ? '' : name) + h + foot(o, d.id) + '</article>');
    // Schreibzeilen nur, solange dafür keine eigene Seite nötig ist
    // (und weniger Wörter, wenn damit zwei Seiten reichen)
    const cnt = (x) => x.split('<article').length - 1, n = [15, 12, 10, 8].find(k => cnt(go([], k)) <= 2) || 15, base = cnt(go([], n)); for (const l of [[own(4), ask], [own(3), ask], [own(2), ask], [own(2)]]) { const x = go(l, n); if (cnt(x) === base) return x; } return go([], n);
  }
  function plan(d, K, o, kick, ep) {
    const has = (n) => ({ 3: K.folge.length || K.sort.length, 4: K.bild.length || K.zeit.length || K.daten.length }[n]), T = K.tun.map(x => ({ F: 'Versuch', T: 'Schreibauftrag', C: 'Comic', Z: 'Zeichnen', S: 'Steckbrief', I: 'Interview', D: 'Pro und Kontra' }[x.k] + ' „' + x.t + '“'));
    const st = [
      ['1. Stunde', '**Einstieg:** ' + (d.einstieg || 'Frage auf dem Infoblatt vorlesen, Vermutungen an der Tafel sammeln.') + '||**Erarbeiten:** Infoblatt lesen, Schlüsselwörter unterstreichen, zu zweit nacherzählen.||**Sichern:** Blatt 1 (Lesen und Lücken).'],
      ['2. Stunde', '**Wiederholen:** Drei Begriffe erklären lassen, die Klasse errät sie.||**Üben:** ' + (has(4) ? 'Blatt 4 (Bild, Karte, Zeit), dann ' : '') + (has(3) ? (d.still ? 'Blatt 3 (Ordnen und Verstehen).' : 'Blatt 3 (Schneiden und Kleben) fürs Epochenbuch.') : 'Blatt 2.')],
      ['3. Stunde', '**Stationen:** Blatt 2 und Blatt 5 zur Wahl, dazu ' + (d.ernst ? 'Üben am Bildschirm' : 'Memory oder Domino') + ' für Schnelle. Selbstkontrolle mit der Lösung.' + (d.lesen() ? '||**Lesekompetenz:** Leseblatt „' + UB.vuLese.title(d.id) + '“ (' + UB.vuLese.art(d.id) + ') in drei Stufen, auch als eigene Lesestunde oder Hausübung.' : '')],
      ['4. Stunde', '**Forschen und Gestalten:** Blatt 6. Zur Wahl: ' + T.join(', ') + '. Ergebnisse kurz vorstellen.'],
      ['5. Stunde', '**Festigen:** Üben am Bildschirm (QR-Code auf dem Infoblatt oder Code unten auf jedem Blatt), offene Fragen klären.||**Überprüfen:** LZK, Gruppe A und B.']];
    const bl = [
      '<section class="task"><h3>Lernziele</h3><ul class="vul">' + d.kann.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>',
      '<section class="task"><h3>Vorschlag für die Stunden</h3><table class="ubt vstd"><tbody>' + st.map(x => '<tr><th>' + x[0] + '</th><td>' + x[1].split('||').map(y => '<div>' + md(y) + '</div>').join('') + '</td></tr>').join('') + '</tbody></table></section>',
      '<section class="task"><h3>Differenzieren</h3><ul class="vul"><li>Stufe 1: mit Wortkasten und kurzen Aufgaben. Stufe 2: mehr Begriffe, ein Wort bleibt übrig. Stufe 3: ohne Hilfen, mit eigenen Sätzen.</li><li>„Neue Blätter“ erzeugt frische Varianten, zum Beispiel als Hausübung, für den Förderunterricht oder als Reserve, wenn die Klasse schneller fertig ist.</li></ul></section>',
      (d.mehr ? '<section class="task"><h3>Vertiefen</h3><ul class="vul">' + list(d.mehr).map(x => '<li>' + md(x) + '</li>').join('') + '</ul></section>' : ''),
      '<section class="task"><h3>Fragen fürs Gespräch</h3><div class="vqa">' + K.denk.map(x => '<div><b>' + md(x.q) + '</b><br>' + md(x.a) + '</div>').join('') + '</div></section>'].filter(Boolean);
    return paginate(bl, (h, i) => '<article class="sheet fach-vu solution vplan">' + head(d, o, kick, d.title, 'Unterrichtsablauf · ' + ep + (i ? ' · Seite ' + (i + 1) : ''), 'MiniHoS_Planen_Kalender').replace('<h1>', '<h1 class="noausw">') + h + foot(o, d.id + '-ablauf') + '</article>');
  }
  B.reihe = (d, K, r, L) => { const x = B.streifen(d, K, r, L); return x && { title: x.title, instr: 'Nummeriere die Schritte in der richtigen Reihenfolge.', body: x.online.body, sol: x.online.sol, n: K.folge.length ? (x.online.body.match(/numbox/g) || []).length : 0 }; };
  // Aufgaben einer Gruppe; beide Gruppen bekommen dieselben Aufgabenarten mit anderen Inhalten
  function lzkTasks(d, K, L, seed, odd) {
    const r = UB.makeRng(seed + (odd ? 'B' : 'A')), add = [], put = (t, p) => { if (t) add.push(Object.assign({}, t, { pts: p })); };
    const g = B.luecken(d, K, r, L, N([6, 7, 8], L), N([0, 0, 2], L)); put(g, (g.body.match(/class="blank"/g) || []).length);
    const b = B.bild(d, Object.assign({}, K, { bild: K.bild.map(x => Object.assign({}, x, { f: '' })) }), r, L); if (b) put(b, K.bild[(L - 1) % K.bild.length].l.length); else if (K.daten.length) { const x = B.daten(d, K, r, L, 3); put(x, 6); } else put(B.zeit(d, K, r, L, N([5, 6, 7], L)), N([5, 6, 7], L));
    put(B.rf(d, K, r, L, 6), 6);
    if (L === 3) put(B.erklaeren(d, K, r, L, 3), 6); else if (L === 2 && K.folge.length) { const x = B.reihe(d, K, r, L); put(x, x.n); } else put(B.paare(d, K, r, L, 5), 5);
    const n = N([1, 2, 2], L), Q = UB.makeRng(seed + 'frage').shuffle(K.denk), q = B.denk(d, Object.assign({}, K, { denk: odd ? Q.slice(n, 2 * n) : Q.slice(0, n) }), r, L, n); if (q) { q.title = 'Beantworte ' + (n === 1 ? 'die Frage.' : 'die Fragen.'); put(q, N([2, 4, 6], L)); }
    return add;
  }
  function lzk(d, K, o) {
    const L = o.level, odd = o.nr % 2, grp = odd ? 'B' : 'A', seed = d.id + '|' + L + '|' + (/\|v/.test(o.seed) ? 'v' + Math.floor(o.nr / 2) : 'b') + '#lzk';
    const G = [lzkTasks(d, K, L, seed, 0), lzkTasks(d, K, L, seed, 1)], add = G[odd];
    // höchstens zwei Seiten (ein Blatt): passende Aufteilung für beide Gruppen suchen, sonst eine Aufgabe weglassen
    if (canMeasure() && G[0].length === G[1].length) {
      const hh = (x) => height('<article class="sheet fach-vu" style="min-height:0">' + sect(1, { title: x.title, instr: x.instr, h: x.body }) + '</article>') - height('<article class="sheet fach-vu" style="min-height:0"></article>') + 2, H = G[0].map((x, i) => Math.max(hh(x), hh(G[1][i]))), cap = [A4 - 250, A4 - 325];
      let best = null; const n = add.length;
      for (let drop = 0; drop <= n - 3 && !best; drop++) for (let m = 0; m < (1 << n) * (1 << n); m++) { const inn = m & ((1 << n) - 1), pg = m >> n; if (pg & ~inn) continue; let c = 0, a = 0, b = 0; for (let i = 0; i < n; i++) if (inn >> i & 1) { c++; if (pg >> i & 1) b += H[i]; else a += H[i]; } if (c !== n - drop || !(inn & 1) || a > cap[0] || b > cap[1] || !a) continue; const sc = Math.abs((cap[0] - a) - (cap[1] - b)) + (pg & 1 ? 500 : 0); if (!best || sc < best.sc) best = { sc, inn, pg }; }
      if (best) { const l = add.slice(), A = l.filter((x, i) => best.inn >> i & 1 && !(best.pg >> i & 1)), Z = l.filter((x, i) => best.pg >> i & 1); if (Z.length) Z[0].brk = true; add.length = 0; add.push(...A, ...Z); }
    }
    o = Object.assign({}, o, { fuss: 'Lernzielkontrolle', nummer: 'LZK-Nr. ' + (/\|v/.test(o.seed) ? 2 * Math.floor(o.nr / 2) : 'Muster') });
    const sum = add.reduce((a, x) => a + x.pts, 0), kick = UB.FACH.vu + ' · ' + o.klasse + '. Klasse';
    const kreis = '<svg class="vkreis" width="26mm" height="26mm" viewBox="-13 -13 26 26" aria-hidden="true"><circle r="12" fill="#fff" stroke="#222" stroke-width="0.7"/>' + [-90, 30, 150].map(a => '<path d="M0 0L' + (12 * Math.cos(a * Math.PI / 180)).toFixed(2) + ' ' + (12 * Math.sin(a * Math.PI / 180)).toFixed(2) + '" stroke="#222" stroke-width="0.7"/>').join('') + '</svg>';
    const h = (t, i) => { const x = Object.assign({}, t, { h: o.solution ? t.sol : t.body }); if (!o.solution) delete x.pts; return (t.brk ? '<!--brk-->' : '') + sect(i + 1, x); };
    const end = o.solution ? '<div class="sh-ichkann"><b>Punkte: ' + sum + '</b><br>Vorschlag für den Kreis: ein Teil ab ' + Math.ceil(sum * 0.5) + ', zwei Teile ab ' + Math.ceil(sum * 0.7) + ', ganzer Kreis ab ' + Math.ceil(sum * 0.9) + ' Punkten. Bitte an eure Vereinbarung anpassen.</div>'
      : '<div class="vlz">' + kreis + '<div><b>Lernziele</b>' + d.kann.map(x => '<div>' + esc(x) + '</div>').join('') + '</div></div>';
    const meta = 'Lernzielkontrolle · Gruppe ' + grp, name = o.solution ? '' : '<div class="sh-name"><span>Name:</span><span class="short">Klasse:</span><span class="short">Datum:</span></div>';
    return paginate(add.map(h), (q, i, last) => '<article class="sheet fach-vu vlzk' + (o.solution ? ' solution' : '') + '">' + head(d, o, kick, d.title, meta + ' · Seite ' + (i + 1) + ' von %N%', o.solution ? 'MiniHoS_Lob_Pokal' : 'MiniHoS_Lob_Checkliste') + (i ? '' : name) + q + (last ? '<div class="sh-spacer"></div>' + end + foot(o).replace('<div class="sh-spacer"></div>', '') : foot(o)) + '</article>');
  }

  // ---------------------------------------------------------------- Einpassen: A4-Seite messen und füllen
  const A4 = 1112; let meas = null;
  const canMeasure = () => typeof document !== 'undefined' && !!document.body && !!document.createElement('div').style;
  function height(html) {
    if (!meas) { meas = document.createElement('div'); meas.style.cssText = 'position:absolute;left:-12000px;top:0;visibility:hidden;width:210mm'; meas.setAttribute('aria-hidden', 'true'); }
    if (!meas.isConnected) document.body.appendChild(meas);
    meas.innerHTML = html; const h = meas.firstChild.offsetHeight; meas.innerHTML = ''; return h;
  }
  const DUMMY = { klasse: 1, img: (n) => '/assets/minihos/' + n + '.webp?v=2', code: 'x' };
  const taskHtml = (x, n, s) => x.plain ? '<section class="task plain">' + (s ? x.sol : x.body) + '</section>' : sect(n, { title: x.title, instr: x.instr, h: s ? x.sol : x.body });
  const pageHtml = (d, l, L) => { let n = 0; return '<article class="sheet fach-vu" style="min-height:0">' + head(d, DUMMY, UB.FACH.vu, d.title, 'Blatt', d.img) + '<div class="sh-name"><span>Name:</span></div>' + l.map(x => taskHtml(x, x.plain ? 0 : ++n)).join('') + '<div class="sh-ichkann"><b>Das kannst du jetzt – kreuze an:</b><table>' + d.levels[L].ichkann.map(q => '<tr><td>' + esc(q) + '</td><td class="self">☐ sicher&nbsp; ☐ fast&nbsp; ☐ noch nicht</td></tr>').join('') + '</table></div>' + foot(DUMMY) + '</article>'; };
  const fitCache = {};
  function fill(d, p, L, key) {
    const must = p.must.filter(Boolean), cut = must.filter(x => x.cut); let list = must.filter(x => !x.cut);
    if (!canMeasure()) return list.concat(p.plus.map(q => Array.isArray(q) ? q.find(Boolean) : q).filter(Boolean), cut);
    // zu viel für eine Seite: kürzere Fassung nehmen
    if (p.less) { const k = key + '#kurz'; if (fitCache[k] == null) fitCache[k] = height(pageHtml(d, list, L)) > A4; if (fitCache[k]) list = p.less.filter(Boolean); }
    if (!fitCache[key]) {
      const pick = [];
      p.plus.forEach((q, i) => { const alt = Array.isArray(q) ? q : [q]; const k = alt.findIndex(x => x && height(pageHtml(d, list.concat(pick.map(z => z.x), [x]), L)) <= A4); if (k >= 0) pick.push({ x: alt[k], i, k }); });
      fitCache[key] = pick.map(z => [z.i, z.k]);
    }
    return list.concat(fitCache[key].map(([i, k]) => Array.isArray(p.plus[i]) ? p.plus[i][k] : p.plus[i]), cut);
  }
  // Abschnitte auf A4-Seiten verteilen; frame(inhalt, seite, letzte) liefert die ganze Seite
  // Infoblatt: Jeder Block kommt auf die erste Seite, auf der noch Platz ist – so bleiben keine halben Seiten leer
  function flow(blocks, frame) {
    if (!canMeasure()) return frame(blocks.join(''), 0, true);
    const pages = [], fits = (p, i, b) => height(frame(p.concat([b]).join(''), i, true).replace('<article class="', '<article style="min-height:0" class="')) <= A4;
    blocks.forEach(b => { const i = pages.findIndex((p, k) => fits(p, k, b)); if (i < 0) pages.push([b]); else pages[i].push(b); });
    return pages.map((p, i) => frame(p.join(''), i, i === pages.length - 1)).join('');
  }
  function paginate(blocks, frame) {
    if (!canMeasure()) return frame(blocks.join(''), 0, true);
    const pages = []; let cur = []; const fixed = blocks.some(b => /^<!--brk-->/.test(b));   // Umbruch schon festgelegt (LZK)
    blocks.forEach(b => { if (cur.length && (fixed ? /^<!--brk-->/.test(b) : height(frame(cur.concat([b]).join(''), pages.length, true).replace('<article class="', '<article style="min-height:0" class="')) > A4)) { pages.push(cur); cur = []; } cur.push(b); });
    if (cur.length) pages.push(cur);
    return pages.map((p, i) => frame(p.join(''), i, i === pages.length - 1)).join('').replace(/%N%/g, pages.length);
  }

  UB.vu = function (d) {
    const K = parse(d); d.fach = 'vu'; d.K = K;
    d.levels = {}; [1, 2, 3].forEach(L => { d.levels[L] = { ichkann: L === 1 ? d.kann.slice(0, 3) : d.kann.slice(-3) }; });
    const clean = (l) => l.filter(Boolean).map(x => Object.assign({ title: '', instr: '' }, x));
    d.build = function (L, rng) {
      const dl = rng.deal || { deck: 'x' + rng.int(1e6) + '|v', slot: rng.int(6) }, s = dl.slot % 6, r = UB.makeRng(dl.deck + '#' + s);
      return clean(fill(d, PLAN[s](d, K, r, L, /\|b$/.test(dl.deck)), L, dl.deck + '#' + s));
    };
    d.mix = (L, seed) => clean(MIX(d, K, UB.makeRng(d.id + '#' + L + '#' + seed), L));
    d.sheetName = (n) => d.still && n % 6 === 2 ? 'Ordnen und Verstehen' : (d.ernst ? SHEETS_E : SHEETS)[n % 6];
    d.pairs = (L, rng, want) => d.ernst ? [] : rng.shuffle(K.wort.map(x => ({ q: md(x.e), a: esc(x.w), instr: 'Welcher Begriff passt zur Erklärung?' }))).slice(0, want || 40);
    d.merk = infoHtml(K) + '<div class="vmw">' + K.wort.slice(0, 8).map(x => '<div><b>' + esc(x.w) + '</b> ' + md(x.e) + '</div>').join('') + '</div>';
    d.lesen = () => !!UB.vuLese && UB.vuLese.has(d.id);
    d.read = (L, seed) => clean(UB.vuLese.online(d, K, L, seed));
    d.special = (f, o) => f === 'info' ? infoSheet(d, K, o) : f === 'lesen' ? UB.vuLese.sheet(d, K, o) : lzk(d, K, o);
    d.pool = () => poolView(d, K) + (d.lesen() ? UB.vuLese.pool(d.id) : '');
    UB.register(d);
  };
  UB.vu.B = B;
  UB.vu.H = { head, foot, sect, height, paginate, md, rows, cut2, list, A4, canMeasure };
})();
