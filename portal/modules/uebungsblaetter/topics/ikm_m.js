/* iKM PLUS – Mathematik (3./4. Klasse ≈ 7./8. Schulstufe).
   Aufgaben im Stil der iKM PLUS: jede Aufgabe gehört zu einem Knoten des Kompetenzmodells
   (Handlungsbereich H1–H4 × Inhaltsbereich I1–I4). Formate: eine richtige Antwort aus vier (A–D),
   Richtig-falsch-Tabelle mit vier Aussagen, Zahl eintragen, offene Antwort mit Begründung, Zeichnen.
   Alle Aufgaben und Lösungen werden erzeugt; die Lösung nennt den Knoten.
   Stufe 1–2: Stoff bis zur 7. Schulstufe, Stufe 3–4: Stoff der 8. Schulstufe. Gerade Stufen haben schwierigere Zahlen. */
(function () {
  const M = UB.M, { R, fmt, round, frac, fracR, gcd } = M;
  const { sol, box, lines, table } = UB;
  const MI = M.MINUS;
  const F = (x) => fmt(round(x, 6));
  const pick = (rng, a) => a[rng.int(a.length)];
  const H = { 1: 'Darstellen', 2: 'Rechnen', 3: 'Interpretieren', 4: 'Begründen' };
  const I = { 1: 'Zahlen und Maße', 2: 'Variable', 3: 'Geometrie', 4: 'Statistik' };
  const sgn = (x) => (x < 0 ? MI + fmt(-x) : fmt(x));

  // ------------------------------------------------------------ SVG
  const n2 = (x) => Math.round(x * 100) / 100;
  const svg = (w, h, s) => '<svg class="mfig ikm-fig" width="' + n2(w) + 'mm" height="' + n2(h) + 'mm" viewBox="0 0 ' + n2(w) + ' ' + n2(h) + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  const ln = (x1, y1, x2, y2, c, w, d) => '<line x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + (c || '#111') + '" stroke-width="' + (w || 0.35) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>';
  const tx = (x, y, t, o) => { o = o || {}; return '<text x="' + n2(x) + '" y="' + n2(y) + '" font-size="' + (o.fs || 3.2) + '" text-anchor="' + (o.a || 'middle') + '"' + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || '#111') + '">' + t + '</text>'; };
  const rc = (x, y, w, h, f, s, sw) => '<rect x="' + n2(x) + '" y="' + n2(y) + '" width="' + n2(w) + '" height="' + n2(h) + '" fill="' + (f || 'none') + '" stroke="' + (s || '#111') + '" stroke-width="' + (sw || 0.35) + '"/>';
  const BL = '#1d4ed8', BL2 = '#dbe5fb', SC = '#c62828';

  // ------------------------------------------------------------ Antwortformate
  const L4 = 'ABCD';
  // eine richtige Antwort aus vier; opts: [richtig, falsch, falsch, falsch] → werden gemischt
  // Antwortmöglichkeiten ohne Doppelte; fehlen welche, werden Zahlen der richtigen Antwort leicht verändert
  const plainO = (h) => String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;|\s+/g, ' ').trim();
  const tweak = (s, k) => String(s).replace(/(\d+(?:,\d+)?)/, (m) => { const dec = (m.split(',')[1] || '').length, v = parseFloat(m.replace(',', '.')) + k * Math.pow(10, -dec); return v <= 0 ? m : v.toFixed(dec).replace('.', ','); });
  function uniqOpts(opts) {
    const o = []; opts.forEach(x => { if (!o.some(y => plainO(y) === plainO(x))) o.push(x); });
    for (let k = 1; o.length < 4 && k < 30; k++) { const c = tweak(opts[0], k % 2 ? Math.ceil(k / 2) : -Math.ceil(k / 2)); if (!o.some(y => plainO(y) === plainO(c))) o.push(c); }
    return o.slice(0, 4);
  }
  function mc(rng, q, opts, wide) {
    const o = rng.shuffle(uniqOpts(opts).map((t, i) => [t, i === 0]));
    const cell = (x, k, s) => '<div class="ikm-opt">' + (s && x[1] ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' <b>' + L4[k] + '</b>&nbsp; ' + x[0] + '</div>';
    const grid = (s) => '<div class="ikm-opts' + (wide ? ' w1' : '') + '">' + o.map((x, k) => cell(x, k, s)).join('') + '</div>';
    return { q, body: grid(false), sol: grid(true), ans: L4[o.findIndex(x => x[1])] };
  }
  // Richtig-falsch-Tabelle; rows: [[Aussage, true|false], …]
  function tf(q, rows, head) {
    const h = [head || 'Aussage', 'richtig', 'falsch'];
    return { q, body: table(h, rows.map(r => [r[0], box, box]), 'center-cols ikm-tf'), sol: table(h, rows.map(r => [r[0], r[1] ? sol('✗') : '', r[1] ? '' : sol('✗')]), 'center-cols ikm-tf') };
  }
  // Zahl eintragen; parts: [[Beschriftung, Lösung, Einheit], …]
  function num(q, parts) {
    const row = (s) => '<div class="ikm-num">' + parts.map(p => '<span>' + p[0] + ' ' + (s ? sol(p[1]) : '<span class="blank" style="min-width:6em"></span>') + ' ' + (p[2] || '') + '</span>').join('') + '</div>';
    return { q, body: row(false), sol: row(true) };
  }
  // offene Antwort (mit optionalem Ankreuzen davor)
  function open(q, n, model, choice) {
    const ch = (s) => choice ? '<div class="ikm-yn">' + choice.opts.map((t, i) => '<span>' + (s && i === choice.ok ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' ' + t + '</span>').join('') + '</div>' : '';
    return { q, body: ch(false) + lines(n), sol: ch(true) + '<div class="ikm-model">' + sol(model) + '</div>' };
  }

  // ================================================================ Stufe 1–2 (7. Schulstufe)
  const A = [];
  // H1·I1 Anteil einer Fläche
  A.push({ h: 1, i: 1, t: 'Anteile', g: (rng, hard) => {
    const [r, c] = pick(rng, hard ? [[4, 10], [5, 8], [5, 5]] : [[4, 5], [5, 4], [2, 10]]), n = r * c; let k; do { k = R(rng, 2, n - 2); } while (k * 2 === n || k % (n - k) === 0 || (hard ? false : (k * 100 / n) % 5 !== 0));
    const cells = rng.shuffle(Array.from({ length: n }, (_, j) => j)).slice(0, k), s = 6;
    let g = ''; for (let j = 0; j < n; j++) g += rc(1 + (j % c) * s, 1 + Math.floor(j / c) * s, s, s, cells.includes(j) ? BL2 : '#fff', '#555', 0.3);
    const p = k * 100 / n, pq = (n - k) * 100 / n;
    const it = mc(rng, 'Welcher Anteil der Fläche ist <b>gefärbt</b>?<div class="ikm-figrow">' + svg(c * s + 2, r * s + 2, g) + '</div>',
      [F(p) + ' %', F(k) + ' %', F(pq) + ' %', fracR(k, n - k)]);
    it.solx = k + ' von ' + n + ' Kästchen: ' + k + ' : ' + n + ' = ' + F(k / n) + ' = ' + F(p) + ' %'; return it; } });
  // H2·I1 Prozent rechnen
  A.push({ h: 2, i: 1, t: 'Prozent', g: (rng, hard) => {
    if (rng.int(2)) { const P = R(rng, 4, 16) * 10, p = pick(rng, hard ? [15, 35, 12, 8] : [10, 20, 25, 30]), d = round(P * p / 100, 2);
      const nw = round(P - d, 2), it = num('Ein Rucksack kostet ' + P + ' €. Er wird um ' + p + ' % billiger. Wie viel kostet er jetzt?', [['', Number.isInteger(nw) ? fmt(nw) : fmt(nw, 2), '€']]);
      it.solx = p + ' % von ' + P + ' € = ' + F(d) + ' €; ' + P + ' € ' + MI + ' ' + F(d) + ' € = ' + F(P - d) + ' €'; return it; }
    const N = pick(rng, [200, 240, 300, 360, 400, 480]), p = pick(rng, hard ? [15, 35, 45, 65] : [10, 25, 50, 75]), v = N * p / 100;
    const it = num('An einer Schule sind ' + N + ' Kinder. ' + p + ' % kommen mit dem Bus. Wie viele Kinder sind das?', [['', fmt(v), 'Kinder']]);
    it.solx = N + ' · ' + F(p / 100) + ' = ' + fmt(v); return it; } });
  // H3·I1 Ergebnis im Zusammenhang deuten
  A.push({ h: 3, i: 1, t: 'Ergebnis deuten', g: (rng) => {
    if (rng.int(2)) { let n; do { n = R(rng, 17, 46); } while (n % 8 === 0); const q = n / 8, c = Math.ceil(q);
      const it = mc(rng, 'Für einen Ausflug fahren ' + n + ' Personen mit Kleinbussen. In einen Kleinbus passen 8 Personen. Der Taschenrechner zeigt: ' + n + ' : 8 = ' + F(q) + '. Wie viele Kleinbusse braucht man?',
        [String(c), String(c - 1), F(q), String(n - 8)]);
      it.solx = 'Mit ' + (c - 1) + ' Bussen hätten nicht alle Platz, also ' + c + ' Busse.'; return it; }
    let n; do { n = R(rng, 40, 99); } while (n % 6 === 0); const q = n / 6, f = Math.floor(q);
    const it = mc(rng, 'Ein Bauernhof hat heute ' + n + ' Eier. Sie werden in Schachteln zu 6 Stück verpackt. Der Taschenrechner zeigt: ' + n + ' : 6 = ' + fmt(round(q, 4)) + '… Wie viele <b>volle</b> Schachteln gibt es?',
      [String(f), String(f + 1), fmt(round(q, 2)), String(n - 6)]);
    it.solx = f + ' volle Schachteln; ' + (n - f * 6) + ' Eier bleiben übrig.'; return it; } });
  // H4·I1 Aussagen über Zahlen
  A.push({ h: 4, i: 1, t: 'Zahlen', g: (rng) => {
    const a = R(rng, 2, 9), b = R(rng, 1, 9);
    const bank = [
      ['0,' + a + ' ist größer als 0,' + (a - 1) + b + '.', true, 'dez'], ['0,' + (a - 1) + b + ' ist größer als 0,' + a + '.', false, 'dez'],
      [frac(3, 4) + ' sind 75 %.', true, 'pz'], [frac(1, 5) + ' sind 15 %.', false, 'pz'], [frac(2, 5) + ' sind 40 %.', true, 'pz'],
      ['Multipliziert man eine positive Zahl mit 0,5, wird das Ergebnis kleiner.', true, 'md'],
      ['Dividiert man eine positive Zahl durch 0,5, wird das Ergebnis kleiner.', false, 'md'],
      ['Jede Primzahl ist ungerade.', false, 'pr'], [MI + '5 ist kleiner als ' + MI + '3.', true, 'neg'],
      ['Das Produkt zweier negativer Zahlen ist negativ.', false, 'neg'],
      ['25 % von 80 ist gleich viel wie 80 % von 25.', true, 'pz2'],
      ['Jede Zahl, die durch 6 teilbar ist, ist auch durch 3 teilbar.', true, 'tb'], ['Jede Zahl, die durch 3 teilbar ist, ist auch durch 6 teilbar.', false, 'tb'],
      ['1 m² sind 100 dm².', true, 'me'], ['1 l sind 100 cm³.', false, 'me']
    ];
    let rows; do { const seen = new Set(); rows = rng.shuffle(bank).filter(r => !seen.has(r[2]) && seen.add(r[2])).slice(0, 4); } while (rows.filter(r => r[1]).length !== 2);
    return tf('Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows); } });
  // H4·I1 Begründen (Brüche vergleichen)
  A.push({ h: 4, i: 1, t: 'Brüche vergleichen', g: (rng) => {
    const z = R(rng, 2, 5); let n1, n2; do { n1 = R(rng, z + 1, 12); n2 = R(rng, z + 1, 12); } while (n1 <= n2 + 1);
    return open('Tom sagt: „' + frac(z, n1) + ' ist größer als ' + frac(z, n2) + ', weil ' + n1 + ' größer ist als ' + n2 + '.“ Hat Tom recht? Kreuze an und begründe.', 2,
      'Nein. Bei gleichem Zähler ist der Bruch mit dem kleineren Nenner größer: Wird ein Ganzes in ' + n1 + ' Teile geteilt, sind die Teile kleiner als bei ' + n2 + ' Teilen. Also ist ' + frac(z, n2) + ' größer.',
      { opts: ['Tom hat recht.', 'Tom hat nicht recht.'], ok: 1 }); } });
  // H1·I2 Term zur Situation
  A.push({ h: 1, i: 2, t: 'Terme', g: (rng) => {
    const e = R(rng, 6, 11), g = R(rng, 3, 6);
    const v = pick(rng, [
      ['Ein Rechteck ist doppelt so lang wie breit. Die Breite ist <i>x</i>. Welcher Term gibt den <b>Umfang</b> an?', ['6<i>x</i>', '3<i>x</i>', '2<i>x</i>²', '4<i>x</i> + 2'], 'u = 2 · (2x + x) = 6x'],
      ['Eine Kinokarte kostet ' + e + ' €. Eine Familie kauft <i>n</i> Karten und eine große Packung Popcorn um 6 €. Welcher Term gibt die Gesamtkosten an?', [e + ' · <i>n</i> + 6', '(' + e + ' + 6) · <i>n</i>', '<i>n</i> + ' + e + ' + 6', '6 · <i>n</i> + ' + e], 'Karten: ' + e + ' · n, Popcorn einmal 6 €'],
      ['Lena hat <i>x</i> Euro. Max hat 5 € mehr als doppelt so viel wie Lena. Welcher Term gibt an, wie viel Max hat?', ['2<i>x</i> + 5', '2 · (<i>x</i> + 5)', '5<i>x</i> + 2', '<i>x</i> + 7'], 'doppelt so viel: 2x, dazu 5 €'],
      ['Ein Taxi kostet ' + g + ' € Grundgebühr und 2 € pro Kilometer. Welcher Term gibt die Kosten für <i>k</i> km an?', [g + ' + 2<i>k</i>', (g + 2) + '<i>k</i>', '2 + ' + g + '<i>k</i>', g + '<i>k</i> + 2<i>k</i>'], 'Grundgebühr einmal, 2 € für jeden km']
    ]);
    const it = mc(rng, v[0], v[1]); it.solx = v[2]; return it; } });
  // H2·I2 Gleichung lösen
  A.push({ h: 2, i: 2, t: 'Gleichungen', g: (rng, hard) => {
    const x = R(rng, 2, 12);
    if (!hard) { const a = R(rng, 2, 9), b = R(rng, 3, 30), c = a * x + b; const it = num('Löse die Gleichung: ' + a + '<i>x</i> + ' + b + ' = ' + c, [['<i>x</i> =', String(x)]]); it.solx = a + 'x = ' + (c - b) + ' → x = ' + x; return it; }
    let a, b, c, d; do { a = R(rng, 3, 9); c = R(rng, 1, a - 1); b = R(rng, 1, 20); d = (a - c) * x + b; } while (d > 60);
    const it = num('Löse die Gleichung: ' + a + '<i>x</i> + ' + b + ' = ' + c + '<i>x</i> + ' + d, [['<i>x</i> =', String(x)]]); it.solx = a + 'x ' + MI + ' ' + c + 'x = ' + d + ' ' + MI + ' ' + b + ' → ' + (a - c === 1 ? '' : a - c) + 'x = ' + (d - b) + (a - c === 1 ? '' : ' → x = ' + x); return it; } });
  // H3·I2 Tabelle einer Zuordnung deuten
  A.push({ h: 3, i: 2, t: 'Zuordnungen', g: (rng) => {
    const p = R(rng, 12, 38) / 10, kg = [1, 2, 3, 5].map(k => k), pr = kg.map(k => round(k * p, 2));
    const tab = table(['Menge (kg)'].concat(kg.map(String)), [['Preis (€)'].concat(pr.map(v => fmt(v, 2)))], 'center-cols ikm-small');
    const y = R(rng, 6, 10), ok = rng.int(2) === 1, py = round(y * p * (ok ? 1 : 1.1), 2);
    const rows = rng.shuffle([
      ['Für die doppelte Menge zahlt man den doppelten Preis.', true],
      ['1 kg kostet ' + fmt(p, 2) + ' €.', true],
      ['Die Zuordnung ist indirekt proportional.', false],
      [y + ' kg kosten ' + fmt(py, 2) + ' €.', ok],
      ['Je mehr Äpfel man kauft, desto weniger kostet 1 kg.', false]
    ]).slice(0, 4);
    return tf('Die Tabelle zeigt die Preise für Äpfel am Markt.' + tab + 'Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows); } });
  // H4·I2 Ist die Zuordnung direkt proportional?
  A.push({ h: 4, i: 2, t: 'Direkt proportional?', g: (rng) => {
    const prop = rng.int(2) === 1, s = R(rng, 8, 14), G = R(rng, 4, 9), h = [1, 2, 3, 4];
    const v = h.map(x => prop ? s * x : G + s * x);
    const tab = table([prop ? 'Arbeitszeit (h)' : 'Fahrstrecke (km)'].concat(h.map(String)), [[prop ? 'Lohn (€)' : 'Preis (€)'].concat(v.map(String))], 'center-cols ikm-small');
    const ctx = prop ? 'Sophie hilft im Garten. Die Tabelle zeigt, wie viel sie verdient.' : 'Die Tabelle zeigt die Preise einer Fahrradtaxi-Firma.';
    return open(ctx + tab + 'Ist die Zuordnung direkt proportional? Kreuze an und begründe.', 2,
      prop ? 'Ja. Zur doppelten (dreifachen …) Zeit gehört der doppelte (dreifache …) Lohn; der Quotient ist immer ' + s + ' € pro Stunde.'
        : 'Nein. Zur doppelten Strecke (2 km) gehört nicht der doppelte Preis: ' + v[1] + ' € ist nicht 2 · ' + v[0] + ' € = ' + 2 * v[0] + ' €. Es gibt eine Grundgebühr.',
      { opts: ['ja', 'nein'], ok: prop ? 0 : 1 }); } });
  // H1·I3 Koordinatensystem
  A.push({ h: 1, i: 3, t: 'Koordinaten', g: (rng) => {
    let x1, y1, w, hh, sh; do { x1 = R(rng, 0, 3); y1 = R(rng, 0, 2); w = R(rng, 3, 5); hh = R(rng, 2, 3); sh = rng.int(2) ? 0 : R(rng, 1, 2); } while (x1 + w + sh > 8 || y1 + hh > 6);
    const P = [[x1, y1], [x1 + w, y1], [x1 + w + sh, y1 + hh], [x1 + sh, y1 + hh]], nm = sh ? 'Parallelogramm' : 'Rechteck';
    const u = 5.5, X = (x) => 6 + x * u, Y = (y) => 4 + (6 - y) * u;
    const fig = (s) => { let g = ''; for (let i = 0; i <= 8; i++) g += ln(X(i), Y(0), X(i), Y(6), '#ddd', 0.25); for (let j = 0; j <= 6; j++) g += ln(X(0), Y(j), X(8), Y(j), '#ddd', 0.25);
      g += ln(X(0), Y(0), X(8.6), Y(0), '#111', 0.4) + ln(X(0), Y(0), X(0), Y(6.6), '#111', 0.4);
      for (let i = 1; i <= 8; i++) g += tx(X(i), Y(0) + 3.6, i, { fs: 2.6 }); for (let j = 1; j <= 6; j++) g += tx(X(0) - 1.8, Y(j) + 1, j, { fs: 2.6, a: 'end' }); g += tx(X(0) - 1.8, Y(0) + 3.6, '0', { fs: 2.6, a: 'end' });
      if (s) g += '<polygon points="' + P.map(p => n2(X(p[0])) + ',' + n2(Y(p[1]))).join(' ') + '" fill="rgba(198,40,40,0.08)" stroke="' + SC + '" stroke-width="0.5"/>';
      P.slice(0, s ? 4 : 3).forEach((p, k) => { g += '<circle cx="' + n2(X(p[0])) + '" cy="' + n2(Y(p[1])) + '" r="0.9" fill="' + (k === 3 ? SC : '#111') + '"/>' + tx(X(p[0]) + (k === 1 || k === 2 ? 2 : -2), Y(p[1]) + (k < 2 ? 3.6 : -1.6), 'ABCD'[k], { fs: 3, b: true, a: k === 1 || k === 2 ? 'start' : 'end', c: k === 3 ? SC : '#111' }); });
      return svg(X(8.6) + 3, Y(0) + 6, g); };
    const q = 'Die Punkte A(' + P[0].join('|') + '), B(' + P[1].join('|') + ') und C(' + P[2].join('|') + ') sind Eckpunkte eines <b>' + nm + 's</b> ABCD. Zeichne das ' + nm + ' fertig. Gib die Koordinaten von D an.';
    return { q, body: '<div class="ikm-figrow">' + fig(false) + '<div class="ikm-num"><span>D( <span class="blank" style="min-width:2.5em"></span> | <span class="blank" style="min-width:2.5em"></span> )</span></div></div>',
      sol: '<div class="ikm-figrow">' + fig(true) + '<div class="ikm-num"><span>' + sol('D(' + P[3].join('|') + ')') + '</span></div></div>' }; } });
  // H2·I3 Fläche oder Volumen
  A.push({ h: 2, i: 3, t: 'Fläche und Volumen', g: (rng, hard) => {
    if (rng.int(2)) { const a = R(rng, 8, 14), b = R(rng, 6, 10), c = R(rng, 3, a - 4), d = R(rng, 2, b - 3), A0 = a * b - c * d;
      const W = 52, Hh = 52 * b / a, cw = W * c / a, dh = Hh * d / b, x0 = 8, y0 = 3;
      const pts = [[x0, y0], [x0 + W - cw, y0], [x0 + W - cw, y0 + dh], [x0 + W, y0 + dh], [x0 + W, y0 + Hh], [x0, y0 + Hh]];
      const g = '<polygon points="' + pts.map(p => n2(p[0]) + ',' + n2(p[1])).join(' ') + '" fill="' + BL2 + '" stroke="#111" stroke-width="0.45"/>' +
        tx(x0 + W / 2, y0 + Hh + 4.5, a + ' cm') + tx(x0 - 1.5, y0 + Hh / 2 + 1, b + ' cm', { a: 'end' }) + tx(x0 + W - cw / 2, y0 + dh + 4.2, c + ' cm') + tx(x0 + W + 1.5, y0 + dh / 2 + 1, d + ' cm', { a: 'start' });
      const it = num('Berechne den Flächeninhalt der Figur. Alle Ecken sind rechte Winkel.<div class="ikm-figrow">' + svg(x0 + W + 16, y0 + Hh + 7, g) + '</div>', [['A =', fmt(A0), 'cm²']]);
      it.solx = a + ' · ' + b + ' ' + MI + ' ' + c + ' · ' + d + ' = ' + (a * b) + ' ' + MI + ' ' + (c * d) + ' = ' + A0 + ' cm²'; return it; }
    const l = R(rng, 4, 8) * 10, b = R(rng, 3, 5) * 10, h = R(rng, 3, 5) * 10, V = l * b * h;
    const it = num('Ein Aquarium hat die Form eines Quaders: ' + l + ' cm lang, ' + b + ' cm breit, ' + h + ' cm hoch. Wie viele Liter Wasser passen hinein?' + (hard ? ' Es wird nur bis 5 cm unter den Rand gefüllt.' : ''),
      [['', F((hard ? l * b * (h - 5) : V) / 1000), 'Liter']]);
    it.solx = hard ? l + ' · ' + b + ' · ' + (h - 5) + ' = ' + fmt(l * b * (h - 5)) + ' cm³ = ' + F(l * b * (h - 5) / 1000) + ' l' : l + ' · ' + b + ' · ' + h + ' = ' + fmt(V) + ' cm³ = ' + F(V / 1000) + ' l'; return it; } });
  // H3·I3 Plan im Maßstab
  A.push({ h: 3, i: 3, t: 'Maßstab', g: (rng) => {
    const a = R(rng, 3, 7), b = R(rng, 2, a - 1), t = pick(rng, [70, 80, 90]);
    const pool = [
      ['Das Zimmer ist in Wirklichkeit ' + a + ' m lang.', true, 'l'], ['Das Zimmer ist in Wirklichkeit ' + a * 10 + ' m lang.', false, 'l'],
      ['Das Zimmer ist ' + a * b + ' m² groß.', true, 'A'], ['Das Zimmer ist ' + a * b * 10 + ' m² groß.', false, 'A'],
      ['1 cm im Plan sind in Wirklichkeit 1 m.', true, 'm'], ['1 cm im Plan sind in Wirklichkeit 10 m.', false, 'm'],
      ['Eine ' + t + ' cm breite Tür ist im Plan ' + t / 10 + ' mm breit.', true, 't'], ['Eine ' + t + ' cm breite Tür ist im Plan ' + t / 10 + ' cm breit.', false, 't'],
      ['Das Zimmer ist in Wirklichkeit ' + (a - b) + ' m länger als breit.', true, 'd']
    ];
    let rows; do { const seen = new Set(); rows = rng.shuffle(pool).filter(r => !seen.has(r[2]) && seen.add(r[2])).slice(0, 4); } while (rows.filter(r => r[1]).length !== 2);
    return tf('Ein Wohnungsplan hat den Maßstab 1 : 100. Ein rechteckiges Zimmer ist im Plan ' + a + ' cm lang und ' + b + ' cm breit. Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows); } });
  // H4·I3 Aussage über Figuren begründen
  A.push({ h: 4, i: 3, t: 'Figuren', g: (rng) => {
    const a = R(rng, 35, 70), b = R(rng, 30, 80), c = 180 - a - b, wrong = rng.int(2) === 1, cc = wrong ? c + 10 : c;
    const v = pick(rng, [
      ['Ein Dreieck kann zwei rechte Winkel haben.', false, 'Zwei rechte Winkel sind schon 180°. Die Winkelsumme im Dreieck ist aber 180°, für den dritten Winkel bliebe 0°.'],
      ['Jedes Quadrat ist ein Rechteck.', true, 'Ein Rechteck hat vier rechte Winkel. Das Quadrat hat auch vier rechte Winkel (und zusätzlich gleich lange Seiten).'],
      ['Jedes Rechteck ist ein Quadrat.', false, 'Bei einem Rechteck müssen die Seiten nicht gleich lang sein, z. B. 4 cm × 2 cm.'],
      ['In einem Dreieck sind zwei Winkel ' + a + '° und ' + b + '° groß. Der dritte Winkel ist ' + cc + '° groß.', !wrong, 'Winkelsumme 180°: 180° ' + MI + ' ' + a + '° ' + MI + ' ' + b + '° = ' + c + '°.'],
      ['Verdoppelt man die Seitenlänge eines Quadrats, verdoppelt sich auch sein Flächeninhalt.', false, 'Die Fläche vervierfacht sich: (2a)² = 4a². Beispiel: 1 cm² wird zu 4 cm².'],
      ['Ein Würfel hat 8 Ecken und 12 Kanten.', true, 'Oben und unten je 4 Ecken = 8 Ecken; je 4 Kanten oben, unten und senkrecht = 12 Kanten.'],
      ['In einem rechtwinkligen Dreieck ist ein spitzer Winkel ' + a + '° groß. Dann ist der andere spitze Winkel ' + (wrong ? 100 - a : 90 - a) + '° groß.', !wrong, 'Winkelsumme 180°, der rechte Winkel hat 90°. Die beiden spitzen Winkel ergeben zusammen 90°: 90° ' + MI + ' ' + a + '° = ' + (90 - a) + '°.']
    ]);
    return open('Stimmt die Aussage? Kreuze an und begründe.<div class="ikm-claim">„' + v[0] + '“</div>', 2, v[2], { opts: ['stimmt', 'stimmt nicht'], ok: v[1] ? 0 : 1 }); } });
  // H2·I3 Pythagoras (nur Stufe 2)
  A.push({ h: 2, i: 3, t: 'Pythagoras', only: 2, g: (rng) => {
    const [a, b] = pick(rng, [[6, 8], [5, 12], [9, 12], [8, 15], [7, 9], [5, 7], [6, 9]]), c = Math.sqrt(a * a + b * b), ex = Number.isInteger(c);
    const it = num('Berechne die Länge der längsten Seite <i>c</i> des rechtwinkligen Dreiecks.' + (ex ? '' : ' Runde auf eine Nachkommastelle.') + '<div class="ikm-figrow">' + M.rtri(a + ' cm', b + ' cm', '<tspan font-style="italic">c</tspan>') + '</div>', [['<i>c</i> ' + (ex ? '=' : '≈'), F(round(c, 1)), 'cm']]);
    it.solx = 'c² = ' + a + '² + ' + b + '² = ' + (a * a + b * b) + ', c = √' + (a * a + b * b) + (ex ? ' = ' : ' ≈ ') + F(round(c, 1)) + ' cm'; return it; } });
  // H1·I4 Welches Diagramm passt?
  A.push({ h: 1, i: 4, t: 'Diagramme', g: (rng) => {
    const cats = pick(rng, [['Mo', 'Di', 'Mi', 'Do'], ['Rot', 'Blau', 'Grün', 'Gelb'], ['1a', '1b', '1c', '1d']]);
    let v; do { v = cats.map(() => R(rng, 1, 8) * 5); } while (new Set(v).size < 4);
    const sw = v.slice(); const i1 = R(rng, 0, 3); let i2; do { i2 = R(rng, 0, 3); } while (i2 === i1); [sw[i1], sw[i2]] = [sw[i2], sw[i1]];
    const half = v.map((x, k) => k === i1 ? x + 10 : x), rev = v.slice().reverse();
    const chart = (vals) => { const W = 34, Hh = 24, mx = 50; let g = ln(4, Hh, W, Hh, '#111', 0.35);
      [0, 25, 50].forEach(t => { g += ln(4, Hh - t / mx * (Hh - 3), W, Hh - t / mx * (Hh - 3), '#ddd', 0.2) + tx(3.2, Hh - t / mx * (Hh - 3) + 1, t, { fs: 2.2, a: 'end' }); });
      vals.forEach((x, k) => { const bw = 5, xx = 6 + k * 7; g += rc(xx, Hh - x / mx * (Hh - 3), bw, x / mx * (Hh - 3), BL2, BL, 0.3) + tx(xx + bw / 2, Hh + 3.3, cats[k], { fs: 2.2 }); });
      return svg(W + 1, Hh + 5, g); };
    const opts = [[v, 1], [sw, 0], [half, 0], [rev, 0]].filter((o, k, arr) => k === 0 || arr.slice(0, k).every(p => p[0].join() !== o[0].join()));
    while (opts.length < 4) opts.push([v.map((x, k) => k === (opts.length % 4) ? Math.max(5, x - 10) : x), 0]);
    const o = rng.shuffle(opts);
    const tab = table([''].concat(cats), [['Anzahl'].concat(v.map(String))], 'center-cols ikm-small');
    const cell = (x, k, s) => '<div class="ikm-chart">' + (s && x[1] ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' <b>' + L4[k] + '</b><br>' + chart(x[0]) + '</div>';
    return { q: 'Welches Diagramm passt zur Tabelle?' + tab, body: '<div class="ikm-charts">' + o.map((x, k) => cell(x, k, false)).join('') + '</div>', sol: '<div class="ikm-charts">' + o.map((x, k) => cell(x, k, true)).join('') + '</div>' }; } });
  // H2·I4 Mittelwert und Median
  A.push({ h: 2, i: 4, t: 'Mittelwert', g: (rng, hard) => {
    const n = hard ? 6 : 5; let v, s; do { v = Array.from({ length: n }, () => R(rng, 28, 45) / 10); s = round(v.reduce((x, y) => x + y, 0), 2); } while (!hard && !Number.isInteger(round(s / n * 100, 6)));
    const sorted = v.slice().sort((x, y) => x - y), md = n % 2 ? sorted[(n - 1) / 2] : round((sorted[n / 2 - 1] + sorted[n / 2]) / 2, 3);
    const q = 'Beim Weitsprung erreicht ' + pick(rng, ['Lena', 'Amir', 'Sara', 'Elias']) + ' diese Weiten (in m): ' + v.map(x => fmt(x, 1)).join('; ') + '. Berechne ' + (hard ? 'den Mittelwert (auf zwei Nachkommastellen gerundet) und den Median.' : 'den Mittelwert.');
    const it = num(q, hard ? [['Mittelwert ≈', fmt(round(s / n, 2), 2), 'm'], ['Median =', F(md), 'm']] : [['Mittelwert =', F(round(s / n, 2)), 'm']]);
    it.solx = 'Summe ' + F(s) + ' m : ' + n + (hard ? ' ≈ ' + fmt(round(s / n, 2), 2) + ' m; geordnet: ' + sorted.map(x => fmt(x, 1)).join('; ') + ', Median ' + F(md) + ' m' : ' = ' + F(round(s / n, 2)) + ' m'); return it; } });
  // H3·I4 Säulendiagramm lesen
  A.push({ h: 3, i: 4, t: 'Diagramm lesen', g: (rng) => {
    const days = ['Mo', 'Di', 'Mi', 'Do', 'Fr']; let v; do { v = days.map(() => R(rng, 1, 8) * 20); } while (new Set(v).size < 5);
    const W = 80, Hh = 36, mx = 160; let g = ln(10, Hh, W, Hh, '#111', 0.35);
    for (let t = 0; t <= mx; t += 20) g += ln(10, Hh - t / mx * (Hh - 4), W, Hh - t / mx * (Hh - 4), '#ddd', 0.25) + tx(8.5, Hh - t / mx * (Hh - 4) + 1, t, { fs: 2.5, a: 'end' });
    v.forEach((x, k) => { g += rc(14 + k * 13, Hh - x / mx * (Hh - 4), 8, x / mx * (Hh - 4), BL2, BL, 0.3) + tx(18 + k * 13, Hh + 3.6, days[k], { fs: 2.6 }); });
    g += tx(10, 2.4, 'verkaufte Brezeln', { fs: 2.5, a: 'start' });
    const DAY = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'], sum = v.reduce((x, y) => x + y, 0);
    const imax = v.indexOf(Math.max(...v)), imin = v.indexOf(Math.min(...v)), i = R(rng, 0, 4); let j; do { j = R(rng, 0, 4); } while (j === imin || j === i);
    const pool = [
      ['Am ' + DAY[imax] + ' wurden die meisten Brezeln verkauft.', true, 'max'], ['Am ' + DAY[(imax + 2) % 5] + ' wurden die meisten Brezeln verkauft.', false, 'max'],
      ['Am ' + DAY[i] + ' wurden ' + v[i] + ' Brezeln verkauft.', true, 'v'], ['Am ' + DAY[i] + ' wurden ' + (v[i] + 20) + ' Brezeln verkauft.', false, 'v'],
      ['Am ' + DAY[j] + ' wurden ' + (v[j] - v[imin]) + ' Brezeln mehr verkauft als am ' + DAY[imin] + '.', true, 'd'], ['Am ' + DAY[j] + ' wurden ' + (v[j] - v[imin] + 20) + ' Brezeln mehr verkauft als am ' + DAY[imin] + '.', false, 'd'],
      ['Insgesamt wurden ' + sum + ' Brezeln verkauft.', true, 's'], ['Insgesamt wurden ' + (sum + 40) + ' Brezeln verkauft.', false, 's']
    ];
    let rows; do { const seen = new Set(); rows = rng.shuffle(pool).filter(r => !seen.has(r[2]) && seen.add(r[2])).slice(0, 4); } while (rows.filter(r => r[1]).length !== 2);
    return tf('Das Diagramm zeigt, wie viele Brezeln das Schulbuffet an einem Tag verkauft hat.<div class="ikm-figrow">' + svg(W + 2, Hh + 5, g) + '</div>Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows); } });
  // H4·I4 Mittelwert oder Median?
  A.push({ h: 4, i: 4, t: 'Mittelwert oder Median?', g: (rng) => {
    let v; do { v = [R(rng, 8, 12), R(rng, 10, 15), R(rng, 12, 16), R(rng, 13, 18)].sort((a, b) => a - b); } while (new Set(v).size < 3);
    const big = R(rng, 60, 90), all = v.concat([big]), m = round(all.reduce((x, y) => x + y, 0) / 5, 2), md = all.slice().sort((a, b) => a - b)[2];
    return open('Fünf Kinder bekommen so viel Taschengeld im Monat: ' + all.join(' €, ') + ' €. Max sagt: „Im Durchschnitt bekommen die Kinder ' + fmt(m, 2) + ' €. Das beschreibt die Gruppe gut.“ Hat Max recht? Kreuze an und begründe.', 2,
      'Nein. Der Mittelwert ' + fmt(m, 2) + ' € ist größer als das Taschengeld von vier der fünf Kinder; der eine hohe Wert (' + big + ' €) zieht ihn nach oben. Der Median (' + md + ' €) beschreibt die Gruppe besser.',
      { opts: ['Max hat recht.', 'Max hat nicht recht.'], ok: 1 }); } });
  // H3·I4 relative Häufigkeit
  A.push({ h: 3, i: 4, t: 'Häufigkeit', g: (rng) => {
    const n = pick(rng, [20, 25, 50]), k = R(rng, 2, n === 20 ? 7 : n === 25 ? 9 : 16), p = k / n * 100;
    const who = pick(rng, [['Emma', 'sie'], ['Jonas', 'er'], ['Hanna', 'sie'], ['Elias', 'er']]);
    const it = mc(rng, who[0] + ' würfelt ' + n + '-mal. Dabei würfelt ' + who[1] + ' ' + k + '-mal eine Sechs. Wie groß ist die relative Häufigkeit für „Sechs“?', [F(p) + ' %', F(k) + ' %', F(round(100 / 6, 1)) + ' %', F((n - k) / n * 100) + ' %']);
    it.solx = k + ' : ' + n + ' = ' + F(k / n) + ' = ' + F(p) + ' %'; return it; } });

  // ---------------------------------------------------------------- nach dem Vorbild der iKM-Musteraufgaben (eigene Zusammenhänge und Zahlen)
  const C4 = [BL, '#f59e0b', '#16a34a', '#9ca3af'], GR = '#d1d5db';
  // Kreisdiagramm (ohne Rahmen-SVG), Start oben, im Uhrzeigersinn
  function pieG(vals, cols, r, cx, cy) {
    const tot = vals.reduce((a, b) => a + b, 0); let a0 = -Math.PI / 2, g = '';
    vals.forEach((v, k) => { if (!v) return; const a1 = a0 + v / tot * 2 * Math.PI;
      g += v === tot ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + cols[k] + '"/>' : '<path d="M' + cx + ',' + cy + ' L' + n2(cx + r * Math.cos(a0)) + ',' + n2(cy + r * Math.sin(a0)) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + n2(cx + r * Math.cos(a1)) + ',' + n2(cy + r * Math.sin(a1)) + ' Z" fill="' + cols[k] + '" stroke="#fff" stroke-width="0.4"/>';
      a0 = a1; });
    return g + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#111" stroke-width="0.3"/>';
  }
  // H1·I1 Welche Rechnungen passen zur Beschreibung? (wie Musteraufgabe „Rechenanweisung“ / „Badeurlaub“)
  function rechAnw(rng, v) {
    let ctx, pool, ex;
    if (v === 0) { const a = R(rng, 12, 40) * 2, b = R(rng, 3, 15);
      ctx = 'Mia beschreibt ihre Rechnung: „Ich nehme ' + a + ', verdopple die Zahl und ziehe dann ' + b + ' ab.“';
      pool = [[a + ' · 2 ' + MI + ' ' + b, true], ['2 · ' + a + ' ' + MI + ' ' + b, true], [a + ' + ' + a + ' ' + MI + ' ' + b, true],
        ['(' + a + ' ' + MI + ' ' + b + ') · 2', false], [a + ' · (2 ' + MI + ' ' + b + ')', false], [a + ' : 2 ' + MI + ' ' + b, false]];
      ex = 'Zuerst verdoppeln, dann ' + b + ' abziehen. Eine Klammer um ' + a + ' ' + MI + ' ' + b + ' würde zuerst abziehen.'; }
    else if (v === 1) { const a = R(rng, 5, 30) * 4, b = R(rng, 2, 12);
      ctx = 'Jonas beschreibt seine Rechnung: „Ich teile ' + a + ' durch 4 und zähle dann ' + b + ' dazu.“';
      pool = [[a + ' : 4 + ' + b, true], [b + ' + ' + a + ' : 4', true], [a + ' · 0,25 + ' + b, true],
        ['(' + a + ' + ' + b + ') : 4', false], [a + ' : (4 + ' + b + ')', false], [a + ' · 4 + ' + b, false]];
      ex = 'Durch 4 teilen ist dasselbe wie · 0,25. Punktrechnung vor Strichrechnung, ohne Klammer.'; }
    else if (v === 2) { const P = R(rng, 3, 12) * 5, s0 = pick(rng, [2, 3, 4, 5]);
      ctx = 'Ein T-Shirt kostet ' + P + ' €. Es wird um 20 % billiger. Dazu kommen ' + s0 + ' € Versand.';
      pool = [[P + ' · 0,8 + ' + s0, true], [P + ' ' + MI + ' ' + P + ' · 0,2 + ' + s0, true], [P + ' ' + MI + ' ' + P + ' : 5 + ' + s0, true],
        ['(' + P + ' + ' + s0 + ') · 0,8', false], [P + ' · 0,2 + ' + s0, false], [P + ' ' + MI + ' 20 + ' + s0, false]];
      ex = '20 % billiger: man zahlt 80 % (· 0,8) oder zieht 20 % (· 0,2 oder : 5) ab. Der Versand wird nicht verbilligt.'; }
    else if (v === 3) { const n = R(rng, 9, 16) * 5, p = R(rng, 3, 5), t = R(rng, 3, 7), o = pick(rng, [2, 2.5, 3]), os = fmt(o, o % 1 ? 1 : 0).replace('.', ',');
      ctx = 'Eine Familie mit ' + p + ' Personen bleibt ' + t + ' Nächte in einer Ferienwohnung. Die Wohnung kostet ' + n + ' € pro Nacht. Dazu kommt eine Ortstaxe von ' + os + ' € pro Person und Nacht.';
      pool = [[t + ' · (' + n + ' + ' + p + ' · ' + os + ')', true], [t + ' · ' + n + ' + ' + t + ' · ' + p + ' · ' + os, true], [n + ' · ' + t + ' + ' + os + ' · ' + (p * t), true],
        [t + ' · ' + n + ' + ' + p + ' · ' + os, false], ['(' + t + ' + ' + p + ') · (' + n + ' + ' + os + ')', false], [t + ' · (' + n + ' + ' + os + ') · ' + p, false]];
      ex = 'Wohnung: ' + t + ' · ' + n + ' €; Ortstaxe: ' + t + ' Nächte · ' + p + ' Personen · ' + os + ' €.'; }
    else { const P = R(rng, 12, 40) * 10, p = pick(rng, [5, 8, 12, 15]), r = pick(rng, [10, 15, 20]), f = fmt(1 + p / 100), q0 = fmt(p / 100);
      ctx = 'Ein Fahrrad kostet ' + P + ' €. Der Preis steigt um ' + p + ' %. Danach bekommt Lukas einen Gutschein über ' + r + ' €.';
      pool = [[P + ' · ' + f + ' ' + MI + ' ' + r, true], [P + ' + ' + P + ' · ' + q0 + ' ' + MI + ' ' + r, true], ['(' + P + ' + ' + P + ' · ' + q0 + ') ' + MI + ' ' + r, true],
        ['(' + P + ' ' + MI + ' ' + r + ') · ' + f, false], [P + ' · ' + q0 + ' ' + MI + ' ' + r, false], [P + ' · ' + fmt(1 + p / 10) + ' ' + MI + ' ' + r, false]];
      ex = p + ' % mehr: · ' + f + ' (100 % + ' + p + ' %); der Gutschein wird erst danach abgezogen.'; }
    const rows = rng.shuffle(pool).slice(0, 4);
    const it = tf(ctx + ' Mit welchen Rechnungen kann man das richtige Ergebnis berechnen? Kreuze bei jeder Rechnung an.', rows, 'Rechnung');
    it.solx = ex; return it;
  }
  A.push({ h: 1, i: 1, t: 'Rechnungen auswählen', g: (rng, hard) => rechAnw(rng, hard ? R(rng, 1, 3) : R(rng, 0, 2)) });
  // H1·I1 Masse eines Kartons (wie Musteraufgabe „Masse“)
  A.push({ h: 1, i: 1, t: 'Masse berechnen', g: (rng) => {
    const g1 = pick(rng, [85, 90, 120, 150, 180]), n = pick(rng, [20, 24, 30, 40, 50]), k = pick(rng, [250, 300, 400, 500]), what = pick(rng, [['Heft', 'Hefte'], ['Buch', 'Bücher'], ['Glas Marmelade', 'Gläser']]);
    const g0 = what[0] === 'Buch' ? g1 * 3 : what[0] === 'Heft' ? g1 : g1 + 250;
    const it = mc(rng, 'Ein ' + what[0] + ' wiegt ' + g0 + ' g. In einem Karton sind ' + n + ' ' + what[1] + '. Der leere Karton wiegt ' + k + ' g. Mit welcher Rechnung erhält man die Masse des vollen Kartons in <b>Kilogramm</b>?',
      ['(' + n + ' · ' + g0 + ' + ' + k + ') : 1000', n + ' · ' + g0 + ' + ' + k + ' : 1000', n + ' · (' + g0 + ' + ' + k + ') : 1000', '(' + n + ' · ' + g0 + ' + ' + k + ') · 1000']);
    it.solx = n + ' · ' + g0 + ' g + ' + k + ' g = ' + fmt(n * g0 + k) + ' g = ' + F((n * g0 + k) / 1000) + ' kg (1 kg = 1000 g)'; return it; } });
  // H2·I1 Brüche dividieren
  A.push({ h: 2, i: 1, t: 'Brüche dividieren', g: (rng, hard) => {
    if (rng.int(2)) { const [z1, n1, z2, n2] = pick(rng, hard ? [[3, 2, 1, 4], [5, 2, 1, 4], [9, 4, 3, 8], [5, 4, 1, 8], [3, 2, 3, 8], [7, 4, 1, 8]] : [[2, 1, 1, 4], [3, 1, 1, 4], [3, 2, 1, 4], [1, 1, 1, 8], [3, 2, 1, 8], [5, 2, 1, 2]]), c = z1 * n2 / (n1 * z2);
      const V = n1 === 1 ? fmt(z1) : M.mixed(z1, n1);
      const it = num('Eine Flasche enthält ' + V + ' Liter Saft. Wie viele Gläser zu ' + frac(z2, n2) + ' Liter kann man damit füllen?', [['', String(c), 'Gläser']]);
      it.solx = (n1 === 1 ? z1 : frac(z1, n1)) + ' : ' + frac(z2, n2) + ' = ' + (n1 === 1 ? z1 : frac(z1, n1)) + ' · ' + frac(n2, z2) + ' = ' + c; return it; }
    let a, b, c, d; do { b = R(rng, 2, 9); d = R(rng, 2, 9); a = R(rng, 1, b - 1); c = R(rng, 1, d - 1); } while (gcd(a, b) > 1 || gcd(c, d) > 1 || b === d || (a * d) % (b * c) === 0);
    const w = hard ? R(rng, 1, 2) : 0, za = w * b + a;
    const it = num('Berechne und kürze so weit wie möglich: ' + (w ? w + '&#8239;' : '') + frac(a, b) + ' : ' + frac(c, d), [['=', M.mixed(za * d, b * c)]]);
    it.solx = (w ? w + '&#8239;' + frac(a, b) + ' = ' + frac(za, b) + '; ' : '') + frac(za, b) + ' · ' + frac(d, c) + ' = ' + frac(za * d, b * c) + (gcd(za * d, b * c) > 1 || za * d > b * c ? ' = ' + M.mixed(za * d, b * c) : ''); return it; } });
  // H3·I1 Was bedeutet das Ergebnis? (wie Musteraufgabe „Lkw“)
  A.push({ h: 3, i: 1, t: 'Rechnung deuten', g: (rng) => {
    const v = rng.int(3);
    if (v === 0) { const w = pick(rng, [40, 45, 50]), n = R(rng, 8, 16), kg = w * n;
      return open('In einem Lift steht: „höchstens ' + fmt(kg) + ' kg“. Ein Kind wiegt etwa ' + w + ' kg. Felix rechnet: ' + fmt(kg) + ' : ' + w + ' = ' + n + '. Was bedeutet die Zahl ' + n + ' in diesem Zusammenhang?', 2,
        'Höchstens ' + n + ' Kinder (mit je etwa ' + w + ' kg) dürfen gleichzeitig mit dem Lift fahren.'); }
    if (v === 1) { const k = R(rng, 3, 6), p = R(rng, 12, 25), r = R(rng, 5, 40), K = k * p + r;
      return open('In der Klassenkasse sind ' + K + ' €. Die Klasse kauft ' + k + ' Bälle um je ' + p + ' €. Emma rechnet: ' + K + ' ' + MI + ' ' + k + ' · ' + p + ' = ' + r + '. Was bedeutet die Zahl ' + r + ' in diesem Zusammenhang?', 2,
        'Nach dem Kauf der ' + k + ' Bälle sind noch ' + r + ' € in der Klassenkasse.'); }
    const L = R(rng, 14, 22), t = pick(rng, [2, 3]), r = L - 4 * t;
    return open('Eine Wanderung ist ' + L + ' km lang. Die Gruppe geht ' + t + ' Stunden lang, etwa 4 km pro Stunde. Jonas rechnet: ' + L + ' ' + MI + ' ' + t + ' · 4 = ' + r + '. Was bedeutet die Zahl ' + r + ' in diesem Zusammenhang?', 2,
      'Nach ' + t + ' Stunden muss die Gruppe noch etwa ' + r + ' km bis zum Ziel gehen.'); } });
  // H3·I1 Negative Zahlen in einer Tabelle (wie Musteraufgabe „Gefrierpunkt“)
  A.push({ h: 3, i: 1, t: 'Temperaturen', g: (rng) => {
    const ort = rng.shuffle(['Graz', 'Mariazell', 'Schladming', 'Leibnitz', 'Murau', 'Bad Aussee']).slice(0, 5);
    let t; do { t = ort.map(() => R(rng, -12, 4)); } while (new Set(t).size < 5 || t.filter(x => x < 0).length < 3 || !t.some(x => x > 0));
    const tab = table(['Ort'].concat(ort), [['Temperatur'].concat(t.map(x => sgn(x) + ' °C'))], 'center-cols ikm-small');
    const imin = t.indexOf(Math.min(...t)), imax = t.indexOf(Math.max(...t)), neg = t.map((x, k) => k).filter(k => t[k] < 0);
    let i, j; do { i = R(rng, 0, 4); j = R(rng, 0, 4); } while (t[i] <= t[j] || t[i] * t[j] >= 0);
    const d = t[i] - t[j]; let dw = Math.abs(Math.abs(t[i]) - Math.abs(t[j])); if (dw === d || dw === 0) dw = d + 2;
    const sp = t[imax] - t[imin]; let sw = Math.abs(Math.abs(t[imax]) - Math.abs(t[imin])); if (sw === sp || sw === 0) sw = sp - 2;
    const [ca, cb] = rng.shuffle(neg).slice(0, 2), cold = t[ca] < t[cb];
    const pool = [
      ['In ' + ort[imin] + ' war es am kältesten.', true, 'min'], ['In ' + ort[neg.find(k => k !== imin && t[k] === Math.max(...neg.map(n => t[n])))] + ' war es am kältesten.', false, 'min'],
      ['In ' + ort[i] + ' war es um ' + d + ' °C wärmer als in ' + ort[j] + '.', true, 'd'], ['In ' + ort[i] + ' war es um ' + dw + ' °C wärmer als in ' + ort[j] + '.', false, 'd'],
      ['Zwischen dem wärmsten und dem kältesten Ort liegen ' + sp + ' °C.', true, 's'], ['Zwischen dem wärmsten und dem kältesten Ort liegen ' + sw + ' °C.', false, 's'],
      ['In ' + ort[ca] + ' war es kälter als in ' + ort[cb] + '.', cold, 'c']
    ];
    let rows; do { const seen = new Set(); rows = rng.shuffle(pool).filter(r => !seen.has(r[2]) && seen.add(r[2])).slice(0, 4); } while (rows.filter(r => r[1]).length < 1 || rows.filter(r => r[1]).length > 3);
    const it = tf('Die Tabelle zeigt die Temperaturen an einem Wintermorgen.' + tab + 'Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows.map(r => r.slice(0, 2)));
    it.solx = 'Je weiter links auf der Zahlengeraden, desto kälter. ' + sgn(t[i]) + ' °C ' + MI + ' (' + sgn(t[j]) + ' °C) = ' + d + ' °C'; return it; } });
  // H4·I1 Fehler bei der Zeitrechnung erklären (wie Musteraufgabe „Fahrzeit“)
  A.push({ h: 4, i: 1, t: 'Zeit rechnen', g: (rng) => {
    let h1, m1, h2, m2; do { h1 = R(rng, 6, 15); m1 = R(rng, 5, 11) * 5; h2 = h1 + R(rng, 1, 3); m2 = R(rng, 1, 9) * 5; } while (m2 >= m1);
    const pad = (m) => (m < 10 ? '0' : '') + m, dec = (h2 * 100 + m2 - h1 * 100 - m1) / 100, dh = Math.floor(dec), dm = Math.round((dec - dh) * 100);
    const tot = (h2 * 60 + m2) - (h1 * 60 + m1), dur = (x) => (Math.floor(x / 60) ? Math.floor(x / 60) + ' h ' : '') + (x % 60 ? x % 60 + ' min' : '');
    const hw = (x) => x === 1 ? '1 Stunde' : x + ' Stunden', who = pick(rng, [['Lisa', 'Sie'], ['Ben', 'Er'], ['Selin', 'Sie'], ['Noah', 'Er']]), dest = pick(rng, ['Wien', 'Salzburg', 'Linz', 'Klagenfurt', 'Villach']);
    return open('Ein Zug fährt um ' + h1 + ':' + pad(m1) + ' Uhr in Graz ab und kommt um ' + h2 + ':' + pad(m2) + ' Uhr in ' + dest + ' an. ' + who[0] + ' rechnet: ' + h2 + ',' + pad(m2) + ' ' + MI + ' ' + h1 + ',' + pad(m1) + ' = ' + fmt(dec, 2) + '. ' + who[1] + ' sagt: „Der Zug braucht ' + (dh ? hw(dh) + ' und ' : '') + dm + ' Minuten.“ Erkläre den Fehler und gib die richtige Fahrzeit an.', 3,
      'Eine Stunde hat 60 Minuten, nicht 100. Uhrzeiten darf man nicht wie Kommazahlen abziehen. Richtig: von ' + h1 + ':' + pad(m1) + ' bis ' + (h1 + 1) + ':00 sind ' + (60 - m1) + ' min, von ' + (h1 + 1) + ':00 bis ' + h2 + ':' + pad(m2) + ' sind ' + dur((h2 - h1 - 1) * 60 + m2).trim() + '. Zusammen: ' + dur(tot).trim() + '.'); } });
  // H1·I2 Formel mit zwei Variablen aufstellen (wie Musteraufgabe „Kinokarten“)
  function formel2(rng, hard) {
    const v = pick(rng, [['Im Zoo', 14, 7], ['Im Freibad', 6, 3.5], ['In der Kletterhalle', 12, 8], ['Im Museum', 9, 4.5], ['Im Kino', 11, 7.5]]), park = R(rng, 3, 6);
    const pr = (x) => fmt(x, x % 1 ? 2 : 0), pk = (x) => (x % 1 ? fmt(x, 1) : fmt(x));
    const q = v[0] + ' zahlen Erwachsene ' + pr(v[1]) + ' €, Kinder ' + pr(v[2]) + ' €.' + (hard ? ' Für das Parken zahlt die Gruppe einmal ' + park + ' €.' : '') + ' Schreib eine Formel für den Gesamtpreis <i>P</i> (in €), wenn <i>e</i> Erwachsene und <i>k</i> Kinder kommen.';
    const f = pk(v[1]) + ' · <i>e</i> + ' + pk(v[2]) + ' · <i>k</i>' + (hard ? ' + ' + park : '');
    return { q, body: '<div class="ikm-num"><span><i>P</i> = <span class="blank" style="min-width:18em"></span></span></div>', sol: '<div class="ikm-num"><span><i>P</i> = ' + sol(f) + '</span></div>',
      solx: 'Erwachsene: ' + pk(v[1]) + ' · e, Kinder: ' + pk(v[2]) + ' · k' + (hard ? ', Parken nur einmal' : '') + '. Andere Schreibweisen sind auch richtig.' };
  }
  A.push({ h: 1, i: 2, t: 'Formeln aufstellen', g: formel2 });
  // H3·I2 Was passiert mit dem Ergebnis? (wie Musteraufgabe „Produkt“)
  A.push({ h: 3, i: 2, t: 'Rechnungen verändern', g: (rng) => {
    const v = pick(rng, [
      ['Bei einer Multiplikation wird der erste Faktor verdoppelt und der zweite Faktor halbiert.', 0, 'Das Ergebnis bleibt gleich: (2 · a) · (b : 2) = a · b. Beispiel: 6 · 8 = 48 und 12 · 4 = 48.'],
      ['Bei einer Multiplikation werden beide Faktoren verdoppelt.', 1, 'Das Ergebnis wird 4-mal so groß: (2 · a) · (2 · b) = 4 · a · b. Beispiel: 3 · 5 = 15 und 6 · 10 = 60.'],
      ['Bei einer Multiplikation wird der erste Faktor verdreifacht und der zweite durch 3 geteilt.', 0, 'Das Ergebnis bleibt gleich: (3 · a) · (b : 3) = a · b. Beispiel: 4 · 9 = 36 und 12 · 3 = 36.'],
      ['Bei einer Division werden beide Zahlen verdoppelt.', 0, 'Das Ergebnis bleibt gleich: (2 · a) : (2 · b) = a : b. Beispiel: 12 : 3 = 4 und 24 : 6 = 4.'],
      ['Bei einer Division wird die erste Zahl verdoppelt, die zweite bleibt gleich.', 1, 'Das Ergebnis wird doppelt so groß. Beispiel: 12 : 3 = 4 und 24 : 3 = 8.'],
      ['Bei einer Division wird die zweite Zahl verdoppelt, die erste bleibt gleich.', 2, 'Das Ergebnis wird halb so groß: Man teilt in doppelt so viele Teile. Beispiel: 12 : 2 = 6 und 12 : 4 = 3.']
    ]);
    return open(v[0] + ' Was passiert mit dem Ergebnis? Kreuze an und begründe mit einem Beispiel.', 2, v[2], { opts: ['Es bleibt gleich.', 'Es wird größer.', 'Es wird kleiner.'], ok: v[1] }); } });
  // H4·I2 Fehler in einer Gleichung erklären (wie Musteraufgabe „Alter“)
  function gleichFehler(rng, hard) {
    const v = hard ? rng.int(3) : rng.int(2);
    if (v === 0) { const d = R(rng, 2, 6), x = R(rng, 8, 15), S = 2 * x + d;
      return open('Anna ist ' + d + ' Jahre älter als ihr Bruder Ben. Zusammen sind sie ' + S + ' Jahre alt. Tim stellt für das Alter <i>x</i> von Ben diese Gleichung auf: <i>x</i> + ' + d + '<i>x</i> = ' + S + '. Erkläre Tims Fehler und stelle die richtige Gleichung auf.', 3,
        '„' + d + ' Jahre älter“ heißt <i>x</i> + ' + d + ', nicht ' + d + '<i>x</i> (das wäre ' + d + '-mal so alt). Richtig: <i>x</i> + (<i>x</i> + ' + d + ') = ' + S + ' → <i>x</i> = ' + x + '. Ben ist ' + x + ', Anna ' + (x + d) + ' Jahre alt.'); }
    if (v === 1) { const f = pick(rng, [2, 3]), x = R(rng, 5, 14), S = (f + 1) * x, fw = f === 2 ? 'doppelt' : 'dreimal';
      return open('Lena hat ' + fw + ' so viele Sticker wie Max. Zusammen haben sie ' + S + ' Sticker. Sara stellt für die Anzahl <i>x</i> der Sticker von Max diese Gleichung auf: <i>x</i> + ' + f + ' + <i>x</i> = ' + S + '. Erkläre Saras Fehler und stelle die richtige Gleichung auf.', 3,
        '„' + (f === 2 ? 'Doppelt' : 'Dreimal') + ' so viele“ heißt ' + f + '<i>x</i>, nicht <i>x</i> + ' + f + '. Richtig: <i>x</i> + ' + f + '<i>x</i> = ' + S + ' → ' + (f + 1) + '<i>x</i> = ' + S + ' → <i>x</i> = ' + x + '. Max hat ' + x + ', Lena ' + f * x + ' Sticker.'); }
    const d = R(rng, 2, 6), x = R(rng, 4, 12), U = 2 * (2 * x + d);
    return open('Ein Rechteck ist ' + d + ' cm länger als breit. Sein Umfang ist ' + U + ' cm. Paul stellt für die Breite <i>x</i> diese Gleichung auf: <i>x</i> + <i>x</i> + ' + d + ' = ' + U + '. Erkläre Pauls Fehler und stelle die richtige Gleichung auf.', 3,
      'Paul hat nur eine Länge und eine Breite addiert. Der Umfang hat aber zwei Längen und zwei Breiten. Richtig: 2 · (<i>x</i> + <i>x</i> + ' + d + ') = ' + U + ' → <i>x</i> = ' + x + '. Das Rechteck ist ' + x + ' cm breit und ' + (x + d) + ' cm lang.');
  }
  A.push({ h: 4, i: 2, t: 'Gleichung prüfen', g: (rng) => gleichFehler(rng, false) });
  // H1·I3 Punkte im Viereck (wie Musteraufgabe „Punkte im Viereck“)
  A.push({ h: 1, i: 3, t: 'Punkte im Viereck', g: (rng) => {
    let P, pts, tries = 0;
    const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const dist = (p, a, b) => cross(a, b, p) / Math.hypot(b[0] - a[0], b[1] - a[1]);
    do {
      P = [[R(rng, 0, 3), R(rng, 0, 2)], [R(rng, 5, 8), R(rng, 0, 2)], [R(rng, 5, 8), R(rng, 4, 6)], [R(rng, 0, 3), R(rng, 4, 6)]];
      const conv = [0, 1, 2, 3].every(k => cross(P[k], P[(k + 1) % 4], P[(k + 2) % 4]) > 0);
      const ins = [], out = [];
      if (conv) for (let x = 0; x <= 8; x++) for (let y = 0; y <= 6; y++) { const ds = [0, 1, 2, 3].map(k => dist([x, y], P[k], P[(k + 1) % 4])); if (ds.every(d => d >= 0.45)) ins.push([x, y]); else if (ds.some(d => d <= -0.45) && ds.every(d => Math.abs(d) >= 0.45)) out.push([x, y]); }
      const nT = R(rng, 1, 3);
      pts = conv && ins.length >= 3 && out.length >= 3 ? rng.shuffle(rng.shuffle(ins).slice(0, nT).map(p => [p, true]).concat(rng.shuffle(out.filter(p => p[0] >= 1 && p[0] <= 7 && p[1] >= 1 && p[1] <= 5)).slice(0, 4 - nT).map(p => [p, false]))) : null;
    } while ((!pts || pts.length < 4) && ++tries < 300);
    const u = 5.5, X = (x) => 6 + x * u, Y = (y) => 4 + (6 - y) * u;
    let g = ''; for (let i = 0; i <= 8; i++) g += ln(X(i), Y(0), X(i), Y(6), '#ddd', 0.25); for (let j = 0; j <= 6; j++) g += ln(X(0), Y(j), X(8), Y(j), '#ddd', 0.25);
    g += ln(X(0), Y(0), X(8.6), Y(0), '#111', 0.4) + ln(X(0), Y(0), X(0), Y(6.6), '#111', 0.4);
    for (let i = 1; i <= 8; i++) g += tx(X(i), Y(0) + 3.6, i, { fs: 2.6 }); for (let j = 1; j <= 6; j++) g += tx(X(0) - 1.8, Y(j) + 1, j, { fs: 2.6, a: 'end' }); g += tx(X(0) - 1.8, Y(0) + 3.6, '0', { fs: 2.6, a: 'end' });
    g += '<polygon points="' + P.map(p => n2(X(p[0])) + ',' + n2(Y(p[1]))).join(' ') + '" fill="rgba(29,78,216,0.10)" stroke="' + BL + '" stroke-width="0.55"/>';
    const it = tf('Im Koordinatensystem ist ein Viereck eingezeichnet.<div class="ikm-figrow">' + svg(X(8.6) + 3, Y(0) + 6, g) + '</div>Kreuze bei jedem Punkt an, ob er <b>innerhalb</b> des Vierecks liegt (richtig) oder nicht (falsch).',
      pts.map(p => ['Der Punkt (' + p[0].join('|') + ') liegt innerhalb des Vierecks.', p[1]]));
    it.solx = 'Zuerst nach rechts (x), dann nach oben (y) gehen und nachsehen, ob der Punkt in der gefärbten Fläche liegt.'; return it; } });
  // H1·I3 Winkel zwischen den Uhrzeigern (wie Musteraufgabe „Uhr“)
  A.push({ h: 1, i: 3, t: 'Winkel an der Uhr', g: (rng, hard) => {
    let hh; do { hh = R(rng, 1, 11); } while (hh === 6 && !hard);
    const half = hard && rng.int(2) === 1, ah = hh * 30 + (half ? 15 : 0), am = half ? 180 : 0; let w = Math.abs(ah - am); if (w > 180) w = 360 - w;
    const c = 16, r = 14, rad = (d) => d * Math.PI / 180;
    const clock = (s) => { let g = '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="#fff" stroke="#111" stroke-width="0.5"/>';
      for (let k = 0; k < 12; k++) { const a = rad(k * 30); g += ln(c + Math.sin(a) * (r - 1.8), c - Math.cos(a) * (r - 1.8), c + Math.sin(a) * r, c - Math.cos(a) * r, '#111', 0.5) + tx(c + Math.sin(a) * (r - 4.4), c - Math.cos(a) * (r - 4.4) + 1.1, k || 12, { fs: 2.9 }); }
      for (let k = 0; k < 60; k++) if (k % 5) { const a = rad(k * 6); g += ln(c + Math.sin(a) * (r - 0.9), c - Math.cos(a) * (r - 0.9), c + Math.sin(a) * r, c - Math.cos(a) * r, '#888', 0.2); }
      if (s) g += ln(c, c, c + Math.sin(rad(ah)) * 7.5, c - Math.cos(rad(ah)) * 7.5, SC, 1.1) + ln(c, c, c + Math.sin(rad(am)) * 11.2, c - Math.cos(rad(am)) * 11.2, SC, 0.7);
      return svg(32, 32, g + '<circle cx="' + c + '" cy="' + c + '" r="0.9" fill="#111"/>'); };
    const T = hh + ':' + (half ? '30' : '00');
    return { q: 'Zeichne den großen und den kleinen Zeiger für ' + T + ' Uhr ein. Wie groß ist der <b>kleinere</b> Winkel zwischen den beiden Zeigern?',
      body: '<div class="ikm-figrow">' + clock(false) + '<div class="ikm-num"><span>Winkel: <span class="blank" style="min-width:4em"></span> °</span></div></div>',
      sol: '<div class="ikm-figrow">' + clock(true) + '<div class="ikm-num"><span>Winkel: ' + sol(w + '°') + '</span></div></div>',
      solx: 'Von einer Zahl zur nächsten sind es 360° : 12 = 30°. ' + (half ? 'Um ' + T + ' steht der kleine Zeiger genau zwischen ' + hh + ' und ' + (hh % 12 + 1) + ', der große auf 6: ' + Math.floor(w / 30) + ' · 30° + 15° = ' + w + '°' : Math.round(w / 30) + ' · 30° = ' + w + '°') }; } });
  // H2·I3 Dreieck aus Stäben (wie Musteraufgabe „Dreieck“)
  A.push({ h: 2, i: 3, t: 'Dreiecke', g: (rng, hard) => {
    const T = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]]; let s, ok;
    do { s = Array.from({ length: 4 }, () => R(rng, 2, hard ? 15 : 12)).sort((a, b) => a - b); ok = T.filter(t => s[t[0]] + s[t[1]] > s[t[2]]); } while (new Set(s).size < 4 || ok.length !== 1);
    const txt = (t) => s[t[0]] + ' cm, ' + s[t[1]] + ' cm und ' + s[t[2]] + ' cm', bad = T.filter(t => t !== ok[0]);
    const who = pick(rng, [['Leon', 'Er'], ['Mira', 'Sie'], ['Tarik', 'Er'], ['Sophie', 'Sie']]);
    const it = mc(rng, who[0] + ' hat vier Holzstäbe: ' + s.join(' cm, ') + ' cm. ' + who[1] + ' will mit drei davon ein Dreieck legen. Mit welchen drei Stäben geht das?', [txt(ok[0])].concat(bad.map(txt)), true);
    const t0 = ok[0], b0 = bad.find(t => s[t[0]] + s[t[1]] === s[t[2]]) || bad[0];
    it.solx = 'Die zwei kürzeren Stäbe müssen zusammen länger sein als der längste: ' + s[t0[0]] + ' + ' + s[t0[1]] + ' = ' + (s[t0[0]] + s[t0[1]]) + ' > ' + s[t0[2]] + '. Bei ' + s[b0[0]] + ', ' + s[b0[1]] + ', ' + s[b0[2]] + ': ' + (s[b0[0]] + s[b0[1]]) + ' ≤ ' + s[b0[2]] + '.'; return it; } });
  // H3·I3 Welche Aussage gilt für jedes …? (wie Musteraufgabe „Trapez“)
  A.push({ h: 3, i: 3, t: 'Vierecke', g: (rng) => {
    const v = pick(rng, [
      ['Welche Aussage gilt für <b>jedes</b> gleichschenklige Trapez?', ['Die beiden Diagonalen sind gleich lang.', 'Die beiden Diagonalen stehen normal aufeinander.', 'Alle vier Seiten sind gleich lang.', 'Es hat vier rechte Winkel.'], 'Das gleichschenklige Trapez ist symmetrisch, daher sind die Diagonalen gleich lang.'],
      ['Welche Aussage gilt für <b>jede</b> Raute?', ['Die Diagonalen stehen normal aufeinander.', 'Die Diagonalen sind gleich lang.', 'Sie hat vier rechte Winkel.', 'Nur zwei Seiten sind gleich lang.'], 'Alle Seiten sind gleich lang; die Diagonalen halbieren einander und stehen normal aufeinander.'],
      ['Welche Aussage gilt für <b>jedes</b> Parallelogramm?', ['Gegenüberliegende Seiten sind gleich lang.', 'Alle Winkel sind gleich groß.', 'Die Diagonalen sind gleich lang.', 'Die Diagonalen stehen normal aufeinander.'], 'Gegenüberliegende Seiten sind parallel und gleich lang.'],
      ['Welche Aussage gilt für <b>jedes</b> Rechteck?', ['Die Diagonalen sind gleich lang.', 'Alle Seiten sind gleich lang.', 'Die Diagonalen stehen normal aufeinander.', 'Die Diagonalen sind Symmetrieachsen.'], 'Die Diagonalen sind gleich lang und halbieren einander; normal aufeinander stehen sie nur beim Quadrat.'],
      ['Welche Aussage gilt für <b>jedes</b> Deltoid (Drachenviereck)?', ['Eine Diagonale ist Symmetrieachse.', 'Alle vier Seiten sind gleich lang.', 'Gegenüberliegende Seiten sind parallel.', 'Es hat vier rechte Winkel.'], 'Ein Deltoid hat zwei Paare gleich langer Nachbarseiten; eine Diagonale ist Symmetrieachse.']
    ]);
    const it = mc(rng, v[0], v[1], true); it.solx = v[2]; return it; } });
  // H3·I3 Parallel oder normal? (wie Musteraufgabe „Geraden“)
  A.push({ h: 3, i: 3, t: 'Parallel und normal', g: (rng) => {
    const DIRS = [[2, 1], [1, 2], [1, 1], [3, 1], [1, 3], [3, 2], [2, 3]], GW = 10, GH = 7, u = 4.6, X = (x) => 3 + x * u, Y = (y) => 3 + (GH - y) * u;
    const clip = (p, d) => { let t0 = -1e9, t1 = 1e9; [[d[0], p[0], GW], [d[1], p[1], GH]].forEach(([dd, pp, hi]) => { if (!dd) return; let ta = -pp / dd, tb = (hi - pp) / dd; if (ta > tb) [ta, tb] = [tb, ta]; t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); }); return [[p[0] + t0 * d[0], p[1] + t0 * d[1]], [p[0] + t1 * d[0], p[1] + t1 * d[1]]]; };
    let L, d1, d2, ok, tries = 0;
    do {
      d1 = pick(rng, DIRS).slice(); if (rng.int(2)) d1[0] = -d1[0];
      const dp = [-d1[1], d1[0]];
      do { d2 = pick(rng, DIRS.concat([[1, 0], [0, 1]])).slice(); if (rng.int(2)) d2[0] = -d2[0]; } while (d2[0] * d1[1] - d2[1] * d1[0] === 0 || d2[0] * d1[0] + d2[1] * d1[1] === 0);
      const pt = () => [R(rng, 2, GW - 2), R(rng, 2, GH - 2)];
      L = [{ d: d1, p: pt() }, { d: d1, p: pt() }, { d: dp, p: pt() }, { d: d2, p: pt() }];
      const cr = (L[1].p[0] - L[0].p[0]) * d1[1] - (L[1].p[1] - L[0].p[1]) * d1[0];
      L.forEach(l => { l.seg = clip(l.p, l.d); l.len = Math.hypot(l.seg[1][0] - l.seg[0][0], l.seg[1][1] - l.seg[0][1]); });
      ok = Math.abs(cr) / Math.hypot(d1[0], d1[1]) >= 1.5 && L.every(l => l.len >= 4.5);
      if (ok) { L.forEach(l => { const e = l.seg[0][1] > l.seg[1][1] + 1e-9 || (Math.abs(l.seg[0][1] - l.seg[1][1]) < 1e-9 && l.seg[0][0] > l.seg[1][0]) ? l.seg[0] : l.seg[1], o = e === l.seg[0] ? l.seg[1] : l.seg[0];
        const ux = (o[0] - e[0]) / l.len, uy = (o[1] - e[1]) / l.len; let px = -uy, py = ux; if (px < 0) { px = -px; py = -py; }
        l.lab = [e[0] + ux * 1.1 + px * 0.65, e[1] + uy * 1.1 + py * 0.65]; });
        for (let i = 0; i < 4; i++) { if (L[i].lab[0] < 0.4 || L[i].lab[0] > GW - 0.3 || L[i].lab[1] < 0.4 || L[i].lab[1] > GH - 0.2) ok = false; for (let j = i + 1; j < 4; j++) if (Math.hypot(L[i].lab[0] - L[j].lab[0], L[i].lab[1] - L[j].lab[1]) < 1.8) ok = false; } }
    } while (!ok && ++tries < 400);
    const nm = rng.shuffle(['g', 'h', 'k', 'm']), I_ = (k) => '<i>' + nm[k] + '</i>';
    let g = ''; for (let i = 0; i <= GW; i++) g += ln(X(i), Y(0), X(i), Y(GH), '#e2e2e2', 0.22); for (let j = 0; j <= GH; j++) g += ln(X(0), Y(j), X(GW), Y(j), '#e2e2e2', 0.22);
    L.forEach((l, k) => { g += ln(X(l.seg[0][0]), Y(l.seg[0][1]), X(l.seg[1][0]), Y(l.seg[1][1]), BL, 0.6) + '<text x="' + n2(X(l.lab[0])) + '" y="' + n2(Y(l.lab[1]) + 1.1) + '" font-size="3.4" font-style="italic" font-weight="700" text-anchor="middle" fill="#111">' + nm[k] + '</text>'; });
    const par = (a, b) => (rng.int(2) ? I_(a) + ' ist parallel zu ' + I_(b) : I_(b) + ' ist parallel zu ' + I_(a)) + '.', nor = (a, b) => (rng.int(2) ? I_(a) + ' steht normal auf ' + I_(b) : I_(b) + ' steht normal auf ' + I_(a)) + '.';
    const pool = [[par(0, 1), true], [nor(0, 2), true], [nor(1, 2), true], [par(0, 3), false], [nor(2, 3), false], [par(1, 2), false], [nor(1, 3), false], [par(2, 3), false]];
    let rows; do { rows = rng.shuffle(pool).slice(0, 4); } while (rows.filter(r => r[1]).length < 1 || rows.filter(r => r[1]).length > 3);
    const dirT = (d) => { let [a, b] = d; if (b < 0 || (b === 0 && a < 0)) { a = -a; b = -b; } return (a ? Math.abs(a) + ' nach ' + (a > 0 ? 'rechts' : 'links') : '') + (a && b ? ', ' : '') + (b ? b + ' hinauf' : ''); };
    const it = tf('Im Gitter sind vier Geraden <i>g</i>, <i>h</i>, <i>k</i> und <i>m</i> eingezeichnet.<div class="ikm-figrow">' + svg(X(GW) + 3, Y(0) + 3, g) + '</div>Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows);
    it.solx = I_(0) + ' und ' + I_(1) + ' haben dieselbe Richtung (' + dirT(d1) + '), sie sind parallel. ' + I_(2) + ' ist um 90° gedreht (' + dirT([-d1[1], d1[0]]) + '), steht also normal auf beiden.'; return it; } });
  // H1·I4 Welche Diagramme passen zur Aussage? (wie Musteraufgabe „2 von 5“)
  function passtAussage(rng) {
    const [a, b] = pick(rng, [[2, 5], [3, 4], [4, 5], [3, 5], [3, 10], [7, 10]]), f = a / b;
    const ctx = pick(rng, [['Jugendlichen', 'machen täglich Sport'], ['Kindern', 'haben ein Haustier'], ['Jugendlichen', 'lesen gern'], ['Kindern', 'fahren mit dem Rad zur Schule']]);
    const W = 36, Hh = 31, key = (y) => rc(6, y - 2.2, 2.4, 2.4, BL, BL, 0.2) + tx(9.4, y, 'ja', { fs: 2.4, a: 'start' }) + rc(19, y - 2.2, 2.4, 2.4, GR, '#999', 0.2) + tx(22.4, y, 'nein', { fs: 2.4, a: 'start' });
    const alt = (k) => (Math.abs(a / (a + b) - f) >= 0.1 && k) ? a / (a + b) : 1 - f;
    const D = {
      pie: (ok) => { const s = ok ? f : alt(rng.int(2)); return pieG([s, 1 - s], [BL, GR], 11, 18, 13) + key(29.5); },
      strip: (ok) => { const s = ok ? f : alt(rng.int(2)); let g = rc(2, 7, 32 * s, 7, BL, '#111', 0.25) + rc(2 + 32 * s, 7, 32 * (1 - s), 7, GR, '#111', 0.25);
        for (let k = 1; k < 10; k++) g += ln(2 + 3.2 * k, 14, 2 + 3.2 * k, 15.2, '#111', 0.25); return g + tx(2, 18.6, '0 %', { fs: 2.3, a: 'start' }) + tx(18, 18.6, '50 %', { fs: 2.3 }) + tx(34, 18.6, '100 %', { fs: 2.3, a: 'end' }) + key(29.5); },
      bars: (ok) => { const m = R(rng, 1, 3), U = ok ? a * m : a, V = ok ? (b - a) * m : b, mx = Math.max(U, V) <= 10 ? 10 : Math.ceil(Math.max(U, V) / 5) * 5, st = mx <= 10 ? 2 : 5, y0 = 25, hh = 20; let g = '';
        for (let t = 0; t <= mx; t += st) g += ln(7, y0 - t / mx * hh, 34, y0 - t / mx * hh, '#e2e2e2', 0.2) + tx(5.8, y0 - t / mx * hh + 0.8, t, { fs: 2.1, a: 'end' });
        g += ln(7, y0, 34, y0, '#111', 0.3) + rc(11, y0 - U / mx * hh, 7, U / mx * hh, BL, BL, 0.2) + rc(23, y0 - V / mx * hh, 7, V / mx * hh, GR, '#999', 0.2);
        return g + tx(14.5, y0 + 3.4, 'ja', { fs: 2.4 }) + tx(26.5, y0 + 3.4, 'nein', { fs: 2.4 }) + tx(7, 2.4, 'Anzahl', { fs: 2.1, a: 'start' }); },
      pict: (ok) => { const k = ok ? f * 20 : (a !== f * 20 ? a : 20 - f * 20); let g = ''; for (let j = 0; j < 20; j++) g += '<circle cx="' + n2(3.4 + (j % 10) * 3.3) + '" cy="' + n2(8 + Math.floor(j / 10) * 4) + '" r="1.35" fill="' + (j < k ? BL : GR) + '" stroke="#666" stroke-width="0.15"/>';
        return g + tx(18, 18.5, '20 Personen', { fs: 2.3 }) + key(29.5); }
    };
    const types = rng.shuffle(Object.keys(D)); let truth; do { truth = types.map(() => rng.int(2) === 1); } while (truth.filter(Boolean).length < 1 || truth.filter(Boolean).length > 3);
    const charts = types.map((t, k) => '<div class="ikm-chart"><b>' + L4[k] + '</b><br>' + svg(W, Hh, D[t](truth[k])) + '</div>').join('');
    const it = tf('„' + a + ' von ' + b + ' ' + ctx[0] + ' ' + ctx[1] + '.“ Welche Diagramme passen zu dieser Aussage?<div class="ikm-charts">' + charts + '</div>Kreuze bei jedem Diagramm an, ob es passt (richtig) oder nicht (falsch).',
      types.map((t, k) => ['Diagramm ' + L4[k] + ' passt zur Aussage.', truth[k]]));
    it.solx = a + ' von ' + b + ' sind ' + F(f * 100) + ' %. Im Säulendiagramm muss „ja“ zu „nein“ wie ' + a + ' zu ' + (b - a) + ' stehen (nicht ' + a + ' zu ' + b + ').'; return it;
  }
  A.push({ h: 1, i: 4, t: 'Diagramm und Aussage', g: passtAussage });
  // H2·I4 Mittelwert aus einer Häufigkeitstabelle (wie Musteraufgabe „Fernsehzeit“)
  A.push({ h: 2, i: 4, t: 'Mittelwert aus Tabelle', g: (rng, hard) => {
    const n = hard ? 20 : 10; let h; do { const wt = [0, 1, 2, 3, 4].map(() => R(rng, 1, 5)); h = [0, 0, 0, 0, 0]; for (let k = 0; k < n; k++) { let r = R(rng, 1, wt.reduce((x, y) => x + y, 0)), j = 0; while (r > wt[j]) { r -= wt[j]; j++; } h[j]++; } } while (h.filter(x => x > 0).length < 4);
    const S = h.reduce((x, y, k) => x + y * k, 0), m = S / n, what = pick(rng, [['Bücher', 'gelesen haben'], ['Kinobesuche', 'gemacht haben'], ['Tore', 'geschossen haben']]);
    const tab = table(['Anzahl ' + what[0], '0', '1', '2', '3', '4'], [['Anzahl Kinder'].concat(h.map(String))], 'center-cols ikm-small');
    const it = num('Die Tabelle zeigt, wie viele ' + what[0] + ' die ' + n + ' Kinder einer Gruppe im letzten Monat ' + what[1] + '. Berechne den Mittelwert.' + tab, [['Mittelwert =', F(round(m, 2)), what[0]]]);
    it.solx = '(' + h.map((x, k) => k + ' · ' + x).join(' + ') + ') : ' + n + ' = ' + S + ' : ' + n + ' = ' + F(round(m, 2)); return it; } });
  // H4·I4 Kreis- oder Säulendiagramm? (wie Musteraufgabe „Hälfte“)
  function kreisSaeule(rng) {
    const N = pick(rng, [20, 24, 28, 32]), cats = ['Rad', 'Bus', 'zu Fuß', 'Auto'], hi = R(rng, 0, 3), rest = [0, 1, 2, 3].filter(k => k !== hi); let v;
    do { v = [0, 0, 0, 0]; v[hi] = N / 2; v[rest[0]] = R(rng, 1, N / 2 - 2); v[rest[1]] = R(rng, 1, Math.max(1, N / 2 - v[rest[0]] - 1)); v[rest[2]] = N / 2 - v[rest[0]] - v[rest[1]]; } while (v.some(x => x < 1) || new Set(v).size < 4);
    const mx = Math.ceil((N / 2 + 1) / 4) * 4, y0 = 26, hh = 21; let g = '';
    for (let t = 0; t <= mx; t += 4) g += ln(8, y0 - t / mx * hh, 50, y0 - t / mx * hh, '#e2e2e2', 0.2) + tx(6.6, y0 - t / mx * hh + 0.8, t, { fs: 2.2, a: 'end' });
    g += ln(8, y0, 50, y0, '#111', 0.3); v.forEach((x, k) => { g += rc(11 + k * 10, y0 - x / mx * hh, 7, x / mx * hh, C4[k], C4[k], 0.2) + tx(14.5 + k * 10, y0 + 3.3, cats[k], { fs: 2.2 }); });
    g += tx(8, 2.4, 'Anzahl Kinder', { fs: 2.2, a: 'start' });
    let p = pieG(v, C4, 12.5, 14, 15); cats.forEach((c, k) => { p += rc(31, 6 + k * 5.2, 2.6, 2.6, C4[k], C4[k], 0.2) + tx(35, 8.3 + k * 5.2, c, { fs: 2.6, a: 'start' }); });
    const how = cats[hi] === 'zu Fuß' ? 'zu Fuß geht' : 'mit dem ' + cats[hi] + ' kommt', o = pick(rng, rest.filter(k => v[k] >= 2)), ow = cats[o] === 'zu Fuß' ? 'zu Fuß gehen' : 'mit dem ' + cats[o] + ' kommen';
    const intro = 'Die Diagramme zeigen, wie die ' + N + ' Kinder einer Klasse zur Schule kommen.<div class="ikm-charts"><div class="ikm-chart">' + svg(52, 30, g) + '</div><div class="ikm-chart">' + svg(52, 30, p) + '</div></div>';
    if (rng.int(2)) return open(intro + 'Lukas sagt: „Wie viele Kinder ' + ow + ', kann man im Kreisdiagramm genauer ablesen als im Säulendiagramm.“ Hat Lukas recht? Kreuze an und begründe.', 3,
      'Nein. Im Säulendiagramm liest man die Anzahl an der Achse ab: ' + v[o] + ' Kinder. Das Kreisdiagramm zeigt nur Anteile, keine Anzahlen; man müsste den Anteil schätzen und mit ' + N + ' rechnen.',
      { opts: ['Lukas hat recht.', 'Lukas hat nicht recht.'], ok: 1 });
    return open(intro + 'Sophie sagt: „Dass genau die Hälfte ' + how + ', sieht man im Kreisdiagramm besser als im Säulendiagramm.“ Hat Sophie recht? Kreuze an und begründe.', 3,
      'Ja. Der ganze Kreis steht für alle ' + N + ' Kinder, ein halber Kreis ist leicht zu erkennen. Im Säulendiagramm sieht man das Ganze nicht: Man muss erst alle Werte addieren (' + v.join(' + ') + ' = ' + N + ') und dann mit ' + N / 2 + ' vergleichen.',
      { opts: ['Sophie hat recht.', 'Sophie hat nicht recht.'], ok: 0 });
  }
  A.push({ h: 4, i: 4, t: 'Kreis oder Säulen?', g: kreisSaeule });

  // ================================================================ Stufe 3–4 (8. Schulstufe)
  const B = [];
  const sup = (b, e) => b + '<sup>' + e + '</sup>';
  // H1·I1 Zehnerpotenzen
  B.push({ h: 1, i: 1, t: 'Zehnerpotenzen', g: (rng) => {
    const a = pick(rng, [1.5, 2.4, 3.8, 4.5, 6.2, 7.3]), e = R(rng, 5, 9), v = a * Math.pow(10, e);
    const ctx = pick(rng, ['Eine Zeitung schreibt: „Das Spiel haben etwa ' + F(a) + ' · ' + sup(10, e) + ' Menschen gesehen.“', 'In einem Bericht steht: „Die Strecke ist etwa ' + F(a) + ' · ' + sup(10, e) + ' m lang.“']);
    const it = mc(rng, ctx + ' Welche Zahl ist das?', [fmt(v), fmt(v / 10), fmt(v * 10), fmt(round(a * 10 * e, 2))]);
    it.solx = F(a) + ' · ' + sup(10, e) + ': das Komma um ' + e + ' Stellen nach rechts → ' + fmt(v); return it; } });
  // H2·I1 Wachstum / Wertverlust
  B.push({ h: 2, i: 1, t: 'Wachstum', g: (rng, hard) => {
    if (rng.int(2)) { const K = R(rng, 4, 20) * 500, p = pick(rng, [2, 2.5, 3, 4]), n = hard ? R(rng, 4, 8) : R(rng, 2, 3), E = round(K * Math.pow(1 + p / 100, n), 2);
      const it = num(fmt(K) + ' € werden ' + n + ' Jahre lang mit ' + F(p) + ' % pro Jahr verzinst. Die Zinsen werden mitverzinst. Wie viel Geld ist es am Ende? Runde auf Cent.', [['', fmt(E, 2), '€']]);
      it.solx = fmt(K) + ' · ' + sup(fmt(1 + p / 100), n) + ' ≈ ' + fmt(E, 2) + ' €'; return it; }
    const K = R(rng, 12, 30) * 1000, p = pick(rng, [10, 15, 20]), n = hard ? 4 : 2, E = Math.round(K * Math.pow(1 - p / 100, n));
    const it = num('Ein Auto kostet neu ' + fmt(K) + ' €. Sein Wert sinkt jedes Jahr um ' + p + ' %. Wie viel ist es nach ' + n + ' Jahren wert? Runde auf ganze Euro.', [['', fmt(E), '€']]);
    it.solx = fmt(K) + ' · ' + sup(fmt(1 - p / 100), n) + ' ≈ ' + fmt(E) + ' €'; return it; } });
  // H3·I1 Faktor deuten
  B.push({ h: 3, i: 1, t: 'Prozent als Faktor', g: (rng) => {
    const p = pick(rng, [5, 8, 12, 15, 20, 25, 30]), up = rng.int(2) === 1, f = up ? fmt(1 + p / 100) : fmt(1 - p / 100);
    const it = mc(rng, 'Ein Preis wird mit dem Faktor ' + f + ' multipliziert. Was bedeutet das?', up
      ? ['Der Preis steigt um ' + p + ' %.', 'Der Preis steigt um ' + f + ' %.', 'Der Preis steigt um ' + (100 + p) + ' %.', 'Der Preis sinkt um ' + p + ' %.']
      : ['Der Preis sinkt um ' + p + ' %.', 'Der Preis sinkt um ' + (100 - p) + ' %.', 'Der Preis steigt um ' + p + ' %.', 'Der Preis sinkt um ' + f + ' %.'], true);
    it.solx = up ? f + ' = 100 % + ' + p + ' %' : f + ' = 100 % ' + MI + ' ' + p + ' %'; return it; } });
  // H4·I1 Begründen
  B.push({ h: 4, i: 1, t: 'Begründen', g: (rng) => {
    if (rng.int(2)) { const p = pick(rng, [10, 20, 50]), tot = round(Math.pow(1 + p / 100, 2) * 100 - 100, 2);
      return open('Tom sagt: „Wenn ein Preis zweimal hintereinander um ' + p + ' % steigt, ist er insgesamt um ' + 2 * p + ' % gestiegen.“ Hat Tom recht? Kreuze an und begründe.', 2,
        'Nein. Die zweite Erhöhung rechnet mit dem schon erhöhten Preis. Beispiel: 100 € → ' + F(100 + p) + ' € → ' + F(round((100 + p) * (1 + p / 100), 2)) + ' €, also insgesamt um ' + F(tot) + ' %.', { opts: ['Tom hat recht.', 'Tom hat nicht recht.'], ok: 1 }); }
    const n = R(rng, 3, 9), lo = n * n, hi = (n + 1) * (n + 1); const x = R(rng, lo + 1, hi - 1), yes = rng.int(2) === 1, m = yes ? n : n + 1;
    return open('Lena sagt: „√' + x + ' liegt zwischen ' + m + ' und ' + (m + 1) + '.“ Hat Lena recht? Kreuze an und begründe ohne Taschenrechner.', 2,
      (yes ? 'Ja. ' : 'Nein. ') + n + '² = ' + lo + ' und ' + (n + 1) + '² = ' + hi + '. Weil ' + x + ' zwischen ' + lo + ' und ' + hi + ' liegt, liegt √' + x + ' zwischen ' + n + ' und ' + (n + 1) + (yes ? '.' : ', nicht zwischen ' + m + ' und ' + (m + 1) + '.'), { opts: ['Lena hat recht.', 'Lena hat nicht recht.'], ok: yes ? 0 : 1 }); } });
  // H1·I2 Gleichung einer Geraden
  B.push({ h: 1, i: 2, t: 'Lineare Funktion', g: (rng) => {
    let k, d; do { k = pick(rng, [-2, -1, -0.5, 0.5, 1, 2]); d = R(rng, -3, 3); } while (d === 0 || Math.abs(k) === Math.abs(d) || Math.abs(k * 4 + d) > 5 && Math.abs(-k * 4 + d) > 5);
    const u = 4.6, X = (x) => 26 + x * u, Y = (y) => 26 - y * u;
    let g = ''; for (let i = -5; i <= 5; i++) { g += ln(X(i), Y(-5), X(i), Y(5), '#e3e3e3', 0.2) + ln(X(-5), Y(i), X(5), Y(i), '#e3e3e3', 0.2); }
    g += ln(X(-5.3), Y(0), X(5.3), Y(0), '#111', 0.4) + ln(X(0), Y(-5.3), X(0), Y(5.3), '#111', 0.4) + tx(X(5.3), Y(0) - 1.3, 'x', { fs: 3, a: 'end' }) + tx(X(0) + 1.3, Y(5.3) + 2, 'y', { fs: 3, a: 'start' });
    [-4, -2, 2, 4].forEach(i => { g += tx(X(i), Y(0) + 3.4, sgn(i), { fs: 2.4 }) + tx(X(0) - 1.2, Y(i) + 0.9, sgn(i), { fs: 2.4, a: 'end' }); });
    const e1 = (-5 - d) / k, e2 = (5 - d) / k, xa = Math.max(-5, Math.min(e1, e2)), xb = Math.min(5, Math.max(e1, e2));
    g += ln(X(xa), Y(k * xa + d), X(xb), Y(k * xb + d), BL, 0.7);
    const kk = (v) => (v === 1 ? '' : v === -1 ? MI : F(v).replace('-', MI)), eq = (a, b) => '<i>y</i> = ' + kk(a) + '<i>x</i> ' + (b < 0 ? MI + ' ' + (-b) : '+ ' + b);
    const it = mc(rng, 'Welche Gleichung gehört zur Geraden?<div class="ikm-figrow">' + svg(52, 52, g) + '</div>', [eq(k, d), eq(-k, d), eq(k, -d), eq(-k, -d)]);
    it.solx = 'Schnitt mit der y-Achse bei ' + sgn(d) + ', Steigung ' + F(k).replace('-', MI) + ' (1 nach rechts, ' + F(Math.abs(k)) + (k > 0 ? ' nach oben)' : ' nach unten)'); return it; } });
  // H2·I2 Gleichung mit Klammern / Formel
  B.push({ h: 2, i: 2, t: 'Gleichungen', g: (rng, hard) => {
    if (!hard || rng.int(2)) { let x, a, b, c, rhs0, t = 0; do { x = R(rng, 4, 12); a = R(rng, 3, 6); b = R(rng, 1, x - 2); c = R(rng, 1, a - 1); rhs0 = a * (x - b) - c * x; } while (rhs0 <= 0 && ++t < 60);
      if (rhs0 > 0) { const it = num('Löse die Gleichung: ' + a + '(<i>x</i> ' + MI + ' ' + b + ') = ' + (c === 1 ? '' : c) + '<i>x</i> + ' + rhs0, [['<i>x</i> =', String(x)]]); it.solx = a + 'x ' + MI + ' ' + a * b + ' = ' + (c === 1 ? '' : c) + 'x + ' + rhs0 + ' → ' + (a - c) + 'x = ' + (rhs0 + a * b) + ' → x = ' + x; return it; } }
    const h = R(rng, 4, 12), a = R(rng, 3, 10) * 2, A0 = a * h / 2;
    const it = num('Für den Flächeninhalt eines Dreiecks gilt A = ' + frac('<i>a</i> · <i>h</i>', 2) + '. Ein Dreieck hat A = ' + A0 + ' cm² und <i>a</i> = ' + a + ' cm. Wie lang ist die Höhe <i>h</i>?', [['<i>h</i> =', String(h), 'cm']]);
    it.solx = 'h = 2 · A : a = 2 · ' + A0 + ' : ' + a + ' = ' + h + ' cm'; return it; } });
  // H3·I2 Weg-Zeit-Diagramm
  B.push({ h: 3, i: 2, t: 'Graphen deuten', g: (rng) => {
    if (rng.int(2)) { const G = R(rng, 5, 12) + 0.9, p = pick(rng, [1.5, 2, 2.5, 0.8]), askP = rng.int(2) === 1;
      const it = mc(rng, 'Die Kosten eines Handytarifs berechnet man mit K = ' + fmt(G, 2) + ' + ' + fmt(p, 2) + ' · <i>x</i> (K in Euro pro Monat, <i>x</i> = Anzahl der GB). Was bedeutet die Zahl <b>' + fmt(askP ? p : G, 2) + '</b>?',
        askP ? ['Für jedes GB zahlt man ' + fmt(p, 2) + ' € dazu.', 'So viel kostet der Tarif im Monat, auch ohne Daten.', 'So viele GB bekommt man im Monat.', 'So viel kostet der Tarif insgesamt bei 1 GB.']
          : ['So viel zahlt man im Monat, auch wenn man keine Daten verbraucht.', 'Für jedes GB zahlt man ' + fmt(G, 2) + ' € dazu.', 'So viele GB bekommt man im Monat.', 'So viel kostet der Tarif bei ' + fmt(p, 2) + ' GB.'], true);
      it.t = 'Terme deuten'; it.solx = askP ? 'Steigung: Preis pro GB' : 'Grundgebühr: Wert für x = 0'; return it; }
    const s1 = R(rng, 2, 4) * 5, pause = pick(rng, [0.5, 1]), s2 = R(rng, 1, 3) * 5, t2 = 1;
    const pts = [[0, 0], [1, s1], [1 + pause, s1], [1 + pause + t2, s1 + s2]], tot = s1 + s2, tEnd = 1 + pause + t2;
    const W = 80, Hh = 40, X = (t) => 12 + t / 3 * (W - 16), Y = (s) => Hh - 2 - s / 40 * (Hh - 8);
    let g = ''; for (let t = 0; t <= 3; t += 0.5) g += ln(X(t), Y(0), X(t), Y(40), '#e3e3e3', 0.2) + tx(X(t), Y(0) + 3.6, F(t), { fs: 2.5 });
    for (let s = 0; s <= 40; s += 10) g += ln(X(0), Y(s), X(3), Y(s), '#e3e3e3', 0.2) + tx(X(0) - 1.4, Y(s) + 0.9, s, { fs: 2.5, a: 'end' });
    g += ln(X(0), Y(0), X(3.1), Y(0), '#111', 0.4) + ln(X(0), Y(0), X(0), Y(42), '#111', 0.4) + tx(X(3.1), Y(0) + 7, 'Zeit (h)', { fs: 2.5, a: 'end' }) + tx(X(0), 2.4, 'Weg (km)', { fs: 2.5, a: 'start' });
    g += '<polyline points="' + pts.map(p => n2(X(p[0])) + ',' + n2(Y(p[1]))).join(' ') + '" fill="none" stroke="' + BL + '" stroke-width="0.7"/>';
    const faster = s2 / t2 > s1; const pool = [
      ['Nach 1 Stunde ist sie ' + s1 + ' km weit gefahren.', true], ['Nach 1 Stunde ist sie ' + (s1 + 5) + ' km weit gefahren.', false],
      ['Sie macht eine Pause von ' + (pause === 1 ? '1 Stunde' : '30 Minuten') + '.', true], ['Sie macht eine Pause von ' + (pause === 1 ? '30 Minuten' : '1 Stunde') + '.', false],
      ['Nach der Pause fährt sie schneller als vorher.', faster], ['Insgesamt fährt sie ' + tot + ' km.', true], ['Insgesamt ist sie ' + F(tEnd + 0.5) + ' Stunden unterwegs.', false]
    ];
    let rows; do { rows = rng.shuffle(pool).slice(0, 4); } while (rows.filter(r => r[1]).length !== 2 || new Set(rows.map(r => r[0].slice(0, 12))).size < 4);
    return tf('Das Diagramm zeigt eine Radtour von ' + pick(rng, ['Mia', 'Sara', 'Lena', 'Hanna']) + '.<div class="ikm-figrow">' + svg(W, Hh + 5, g) + '</div>Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows); } });
  // H4·I2 Tarife vergleichen
  B.push({ h: 4, i: 2, t: 'Tarife vergleichen', g: (rng) => {
    let G, pa, pb, x; do { pb = R(rng, 8, 14); pa = R(rng, 3, pb - 3); x = R(rng, 3, 8); G = (pb - pa) * x; } while (G > 60 || G < 12);
    return open('Ein Fitnessstudio hat zwei Tarife. Tarif A: ' + G + ' € im Monat und ' + pa + ' € pro Besuch. Tarif B: ' + pb + ' € pro Besuch, keine Grundgebühr. Max sagt: „Tarif B ist immer günstiger, weil er keine Grundgebühr hat.“ Hat Max recht? Kreuze an und begründe.', 3,
      'Nein. Bei wenigen Besuchen ist B günstiger, bei vielen A. Bei ' + x + ' Besuchen kosten beide ' + pb * x + ' € (' + G + ' + ' + pa + ' · ' + x + ' = ' + pb + ' · ' + x + '). Ab ' + (x + 1) + ' Besuchen ist A günstiger, z. B. ' + (x + 2) + ' Besuche: A ' + (G + pa * (x + 2)) + ' €, B ' + pb * (x + 2) + ' €.',
      { opts: ['Max hat recht.', 'Max hat nicht recht.'], ok: 1 }); } });
  // H1·I3 Formel zum Körper
  B.push({ h: 1, i: 3, t: 'Formeln', g: (rng) => {
    const v = pick(rng, [
      ['Welche Formel gibt das Volumen eines <b>Zylinders</b> mit Durchmesser <i>d</i> und Höhe <i>h</i> an?', ['V = (<i>d</i> : 2)² · π · <i>h</i>', 'V = <i>d</i>² · π · <i>h</i>', 'V = <i>d</i> · π · <i>h</i>', 'V = (<i>d</i> : 2) · π · <i>h</i>'], 'Radius r = d : 2, Grundfläche r² · π'],
      ['Welche Formel gibt das Volumen eines <b>Kegels</b> mit Radius <i>r</i> und Höhe <i>h</i> an?', ['V = ' + frac(1, 3) + ' · <i>r</i>² · π · <i>h</i>', 'V = <i>r</i>² · π · <i>h</i>', 'V = ' + frac(1, 3) + ' · <i>r</i> · π · <i>h</i>', 'V = 2 · <i>r</i> · π · <i>h</i>'], 'Kegel = ein Drittel des Zylinders'],
      ['Welche Formel gibt den <b>Umfang</b> eines Kreises mit Radius <i>r</i> an?', ['u = 2 · <i>r</i> · π', 'u = <i>r</i>² · π', 'u = <i>r</i> · π', 'u = 2 · <i>r</i>² · π'], 'u = d · π = 2r · π'],
      ['Welche Formel gibt die <b>Oberfläche</b> eines Würfels mit Kantenlänge <i>a</i> an?', ['O = 6 · <i>a</i>²', 'O = <i>a</i>³', 'O = 4 · <i>a</i>²', 'O = 12 · <i>a</i>'], '6 gleiche Quadrate']
    ]);
    const it = mc(rng, v[0], v[1], true); it.solx = v[2]; return it; } });
  // H2·I3 Zylinder
  B.push({ h: 2, i: 3, t: 'Zylinder', g: (rng, hard) => {
    const d = R(rng, 4, 10) * 2, h = R(rng, 8, 20), r = d / 2, V = r * r * Math.PI * h;
    const it = num('Eine Dose hat die Form eines Zylinders mit Durchmesser ' + d + ' cm und Höhe ' + h + ' cm. Berechne ' + (hard ? 'das Volumen in Litern (auf 2 Nachkommastellen).' : 'das Volumen in cm³ (auf ganze cm³ gerundet).'),
      [['V ≈', hard ? fmt(round(V / 1000, 2), 2) : fmt(Math.round(V)), hard ? 'l' : 'cm³']]);
    it.solx = 'r = ' + r + ' cm; V = ' + r + '² · π · ' + h + ' ≈ ' + fmt(Math.round(V)) + ' cm³' + (hard ? ' ≈ ' + fmt(round(V / 1000, 2), 2) + ' l' : ''); return it; } });
  // H3·I3 Was passiert beim Vergrößern?
  B.push({ h: 3, i: 3, t: 'Vergrößern', g: (rng) => {
    const v = pick(rng, [
      ['Der Radius eines Kreises wird verdoppelt. Wie ändert sich der Flächeninhalt?', ['Er wird 4-mal so groß.', 'Er wird 2-mal so groß.', 'Er bleibt gleich.', 'Er wird 8-mal so groß.'], 'A = r² · π: (2r)² = 4r²'],
      ['Die Kantenlänge eines Würfels wird verdoppelt. Wie ändert sich das Volumen?', ['Es wird 8-mal so groß.', 'Es wird 2-mal so groß.', 'Es wird 4-mal so groß.', 'Es wird 6-mal so groß.'], 'V = a³: (2a)³ = 8a³'],
      ['Die Seitenlänge eines Quadrats wird verdreifacht. Wie ändert sich der Flächeninhalt?', ['Er wird 9-mal so groß.', 'Er wird 3-mal so groß.', 'Er wird 6-mal so groß.', 'Er wird 27-mal so groß.'], 'A = a²: (3a)² = 9a²'],
      ['Die Höhe eines Zylinders wird verdoppelt, der Radius bleibt gleich. Wie ändert sich das Volumen?', ['Es wird 2-mal so groß.', 'Es wird 4-mal so groß.', 'Es bleibt gleich.', 'Es wird 8-mal so groß.'], 'V = r² · π · h: h kommt einmal vor']
    ]);
    const it = mc(rng, v[0], v[1], true); it.solx = v[2]; return it; } });
  // H4·I3 Rechtwinklig? (Pythagoras)
  B.push({ h: 4, i: 3, t: 'Rechtwinklig?', g: (rng) => {
    const yes = rng.int(2) === 1; let [a, b, c] = pick(rng, [[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [7, 24, 25], [12, 16, 20]]); if (!yes) c += pick(rng, [-1, 1]);
    return open('Ein Dreieck hat die Seitenlängen ' + a + ' cm, ' + b + ' cm und ' + c + ' cm. Ist es rechtwinklig? Kreuze an und begründe mit einer Rechnung.', 2,
      (yes ? 'Ja. ' : 'Nein. ') + a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b) + ' und ' + c + '² = ' + c * c + (yes ? '. Die Werte sind gleich, also gilt der Satz des Pythagoras.' : '. Die Werte sind verschieden, also ist das Dreieck nicht rechtwinklig.'),
      { opts: ['ja', 'nein'], ok: yes ? 0 : 1 }); } });
  // H1·I4 Welcher Boxplot passt?
  const med = (a) => { const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
  const quart = (d) => { const a = d.slice().sort((x, y) => x - y), n = a.length, h = Math.floor(n / 2); return { min: a[0], q1: med(a.slice(0, h)), md: med(a), q3: med(a.slice(n - h)), max: a[n - 1], s: a }; };
  function boxplot(q, mx, w, label, scale) {
    const L = 8, W = w || 118, u = (W - L - 4) / mx, X = (v) => L + v * u, y = 8;
    let g = ln(X(0), 16, X(mx), 16, '#111', 0.35);
    if (scale !== false) for (let t = 0; t <= mx; t += mx / 10) g += ln(X(t), 15.2, X(t), 16.8, '#111', 0.3) + tx(X(t), 19.6, F(t), { fs: 2.4 });
    g += ln(X(q.min), y, X(q.q1), y, '#111', 0.45) + ln(X(q.q3), y, X(q.max), y, '#111', 0.45) + ln(X(q.min), y - 2.5, X(q.min), y + 2.5, '#111', 0.45) + ln(X(q.max), y - 2.5, X(q.max), y + 2.5, '#111', 0.45) +
      rc(X(q.q1), y - 4, (q.q3 - q.q1) * u, 8, BL2, BL, 0.45) + ln(X(q.md), y - 4, X(q.md), y + 4, SC, 0.7);
    if (label) g += tx(1, y + 1.2, label, { fs: 2.8, a: 'start', b: true });
    return svg(W, scale === false ? 14 : 21, g);
  }
  B.push({ h: 1, i: 4, t: 'Boxplot', g: (rng) => {
    let d, q; do { d = Array.from({ length: 9 }, () => R(rng, 2, 19)); q = quart(d); } while (q.q1 === q.md || q.md === q.q3 || q.min === q.q1 || q.q3 === q.max);
    const wrong = [Object.assign({}, q, { md: q.md === q.q1 + 1 ? q.q3 - 0.5 : q.q1 + 1 }), Object.assign({}, q, { q1: q.min, min: Math.max(0, q.min - 2) }), Object.assign({}, q, { max: q.q3 + (q.max - q.q3) / 2 })];
    const o = rng.shuffle([[q, 1]].concat(wrong.map(x => [x, 0])));
    const cell = (x, k, s) => '<div class="ikm-bp">' + (s && x[1] ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' <b>' + L4[k] + '</b>' + boxplot(x[0], 20, 76, '', true) + '</div>';
    const grid = (s) => '<div class="ikm-bpgrid">' + o.map((x, k) => cell(x, k, s)).join('') + '</div>';
    return { q: 'Hier sind die Punkte von 9 Kindern bei einem Quiz: ' + d.join(', ') + '. Welcher Boxplot passt zu den Daten?', body: grid(false), sol: grid(true),
      solx: 'geordnet: ' + q.s.join(', ') + '; Min ' + q.min + ', q₁ = ' + F(q.q1) + ', Median ' + F(q.md) + ', q₃ = ' + F(q.q3) + ', Max ' + q.max }; } });
  // H2·I4 Kennzahlen
  B.push({ h: 2, i: 4, t: 'Kennzahlen', g: (rng, hard) => {
    const n = hard ? 10 : 9, d = Array.from({ length: n }, () => R(rng, 10, 40)), q = quart(d);
    const it = num('Bei einem Sponsorlauf laufen ' + n + ' Kinder so viele Runden: ' + d.join(', ') + '. Bestimme den Median, die Quartile und die Spannweite.',
      [['Median =', F(q.md)], ['q₁ =', F(q.q1)], ['q₃ =', F(q.q3)], ['Spannweite =', F(q.max - q.min)]]);
    it.solx = 'geordnet: ' + q.s.join(', '); return it; } });
  // H3·I4 Zwei Boxplots vergleichen
  B.push({ h: 3, i: 4, t: 'Boxplots vergleichen', g: (rng) => {
    let a, b; do { a = [R(rng, 1, 4), R(rng, 5, 8), R(rng, 8, 12), R(rng, 12, 15), R(rng, 15, 20)].map(x => x * 2); b = [R(rng, 1, 4), R(rng, 4, 8), R(rng, 8, 12), R(rng, 12, 16), R(rng, 16, 20)].map(x => x * 2); } while (a[2] === b[2] || a[4] - a[0] === b[4] - b[0] || a[1] === b[1] || a[3] === b[3]);
    const qa = { min: a[0], q1: a[1], md: a[2], q3: a[3], max: a[4] }, qb = { min: b[0], q1: b[1], md: b[2], q3: b[3], max: b[4] };
    const pool = [
      ['Der Median ist in der 4a höher als in der 4b.', a[2] > b[2]],
      ['Die Spannweite ist in der 4a größer als in der 4b.', a[4] - a[0] > b[4] - b[0]],
      ['In der 4b hat mindestens die Hälfte der Kinder ' + b[2] + ' oder mehr Punkte.', true],
      ['In der 4a hat ein Viertel der Kinder weniger als ' + a[1] + ' Punkte.', true],
      ['In der 4a hat niemand mehr als ' + (a[4] - 2) + ' Punkte.', false],
      ['In der 4b liegt die mittlere Hälfte der Punkte zwischen ' + b[1] + ' und ' + b[3] + '.', true]
    ];
    let rows; do { rows = rng.shuffle(pool).slice(0, 4); } while (rows.filter(r => r[1]).length < 1 || rows.filter(r => r[1]).length > 3);
    return tf('Die Boxplots zeigen die Punkte bei einem Mathe-Test (höchstens 40 Punkte).<div class="ikm-bps">' + boxplot(qa, 40, 128, '4a', false) + boxplot(qb, 40, 128, '4b', true) + '</div>Kreuze bei jeder Aussage an, ob sie richtig oder falsch ist.', rows); } });
  // H4·I4 Irreführendes Diagramm
  B.push({ h: 4, i: 4, t: 'Diagramme kritisch lesen', g: (rng) => {
    const a = R(rng, 92, 99) * 10, b = R(rng, 101, 108) * 10, y0 = 900;
    const W = 60, Hh = 38, Y = (v) => Hh - 2 - (v - y0) / (1100 - y0) * (Hh - 8);
    let g = ln(14, Y(y0), W, Y(y0), '#111', 0.35); for (let t = y0; t <= 1100; t += 50) g += ln(14, Y(t), W, Y(t), '#e3e3e3', 0.2) + tx(12.5, Y(t) + 0.9, fmt(t), { fs: 2.4, a: 'end' });
    g += rc(20, Y(a), 12, Y(y0) - Y(a), BL2, BL, 0.3) + rc(38, Y(b), 12, Y(y0) - Y(b), BL2, BL, 0.3) + tx(26, Y(y0) + 3.6, 'Firma A', { fs: 2.5 }) + tx(44, Y(y0) + 3.6, 'Firma B', { fs: 2.5 }) + tx(14, 2.6, 'verkaufte Räder', { fs: 2.5, a: 'start' });
    return open('Firma B wirbt mit diesem Diagramm: „Wir verkaufen viel mehr Räder als Firma A!“<div class="ikm-figrow">' + svg(W + 2, Hh + 4, g) + '</div>Warum täuscht das Diagramm? Begründe.', 3,
      'Die Achse beginnt nicht bei 0, sondern bei ' + fmt(y0) + '. Dadurch wirkt die Säule von B viel höher. In Wirklichkeit sind es ' + fmt(b) + ' zu ' + fmt(a) + ' Rädern, nur ' + fmt(b - a) + ' mehr (etwa ' + F(round((b - a) / a * 100, 0)) + ' %).'); } });
  // H3·I4 Wahrscheinlichkeit
  B.push({ h: 3, i: 4, t: 'Wahrscheinlichkeit', g: (rng) => {
    const r = R(rng, 2, 6), bl = R(rng, 2, 6), gr = R(rng, 2, 5), n = r + bl + gr; const col = pick(rng, [['rote', r], ['blaue', bl]]);
    const it = mc(rng, 'In einer Box sind ' + r + ' rote, ' + bl + ' blaue und ' + gr + ' grüne Kugeln. Man zieht ohne hinzusehen eine Kugel. Wie groß ist die Wahrscheinlichkeit für eine <b>' + col[0] + ' Kugel</b>?',
      [fracR(col[1], n), fracR(col[1], n - col[1]), frac(1, 3), fracR(1, col[1])]);
    it.solx = col[1] + ' günstige von ' + n + ' möglichen: ' + col[1] + ' : ' + n; return it; } });
  // H2·I1 Prozent: Grundwert
  B.push({ h: 2, i: 1, t: 'Grundwert', g: (rng) => {
    const p = pick(rng, [20, 25, 30, 40]), G = R(rng, 3, 15) * 20, W = G * (100 - p) / 100;
    const it = num('Nach einer Preissenkung um ' + p + ' % kostet ein Paar Schuhe ' + fmt(W) + ' €. Wie viel kosteten sie vorher?', [['', fmt(G), '€']]);
    it.solx = (100 - p) + ' % ≙ ' + fmt(W) + ' €; 100 % ≙ ' + fmt(W) + ' : ' + fmt((100 - p) / 100) + ' = ' + fmt(G) + ' €'; return it; } });

  // ---------------------------------------------------------------- nach dem Vorbild der iKM-Musteraufgaben
  B.push({ h: 1, i: 1, t: 'Rechnungen auswählen', g: (rng) => rechAnw(rng, R(rng, 3, 4)) });
  B.push({ h: 1, i: 2, t: 'Formeln aufstellen', g: (rng) => {
    if (rng.int(2)) return formel2(rng, true);
    const G = pick(rng, [3.5, 4, 4.5]), k = pick(rng, [1.6, 1.8, 2.1, 2.4]), w = pick(rng, [0.4, 0.5, 0.6]), e = (x) => fmt(x, x % 1 ? 2 : 0), d = (x) => F(x);
    return { q: 'Eine Taxifahrt kostet ' + e(G) + ' € Grundgebühr, ' + e(k) + ' € pro Kilometer und ' + e(w) + ' € pro Minute Wartezeit. Schreib eine Formel für den Fahrpreis <i>P</i> (in €) für <i>x</i> Kilometer und <i>t</i> Minuten Wartezeit.',
      body: '<div class="ikm-num"><span><i>P</i> = <span class="blank" style="min-width:18em"></span></span></div>', sol: '<div class="ikm-num"><span><i>P</i> = ' + sol(d(G) + ' + ' + d(k) + ' · <i>x</i> + ' + d(w) + ' · <i>t</i>') + '</span></div>',
      solx: 'Grundgebühr einmal, dazu ' + e(k) + ' € für jeden Kilometer und ' + e(w) + ' € für jede Minute.' }; } });
  B.push({ h: 3, i: 1, t: 'Rechnung deuten', g: (rng) => {
    const v = rng.int(3);
    if (v === 0) { const P = R(rng, 20, 60) * 10, p = pick(rng, [10, 15, 20, 25, 30]), f = fmt(1 - p / 100), W = round(P * (1 - p / 100), 2);
      return open('Ein Handy kostet ' + P + ' €. An der Kassa wird gerechnet: ' + P + ' · ' + f + ' = ' + F(W) + '. Was bedeutet die Zahl ' + f + ' und was bedeutet ' + F(W) + ' in diesem Zusammenhang?', 2,
        f + ' heißt: Man zahlt ' + (100 - p) + ' % des Preises, es gibt also ' + p + ' % Rabatt. ' + F(W) + ' € ist der neue Preis.'); }
    if (v === 1) { const K = R(rng, 4, 20) * 250, p = pick(rng, [1.5, 2, 2.5, 3]), n = R(rng, 2, 5), E = round(K * Math.pow(1 + p / 100, n), 2);
      return open('Auf einem Sparbuch liegen ' + fmt(K) + ' €. Nina rechnet: ' + fmt(K) + ' · ' + sup(fmt(1 + p / 100), n) + ' ≈ ' + fmt(E, 2) + '. Was bedeutet die Zahl ' + fmt(E, 2) + ' in diesem Zusammenhang?', 2,
        'So viel Geld (' + fmt(E, 2) + ' €) ist nach ' + n + ' Jahren auf dem Sparbuch, wenn es jedes Jahr ' + F(p) + ' % Zinsen gibt und die Zinsen mitverzinst werden.'); }
    const c = pick(rng, [5.5, 6, 6.5, 7, 8]), T = pick(rng, [40, 45, 50, 52, 55]), s0 = round(T / c * 100, 0);
    return open('Ein Auto verbraucht ' + F(c) + ' l Benzin auf 100 km. Der Tank fasst ' + T + ' l. Jakob rechnet: ' + T + ' : ' + F(c) + ' · 100 ≈ ' + fmt(s0) + '. Was bedeutet die Zahl ' + fmt(s0) + ' in diesem Zusammenhang?', 2,
      'Mit einer vollen Tankfüllung kann das Auto etwa ' + fmt(s0) + ' km weit fahren.'); } });
  B.push({ h: 4, i: 2, t: 'Gleichung prüfen', g: (rng) => gleichFehler(rng, true) });
  B.push({ h: 1, i: 4, t: 'Diagramm und Aussage', g: passtAussage });
  B.push({ h: 4, i: 4, t: 'Kreis oder Säulen?', g: kreisSaeule });

  const BANK = { a: A, b: B };

  // ------------------------------------------------------------ Auswahl je Blatt: 10 Aufgaben, jeder Handlungs- und jeder Inhaltsbereich mindestens zweimal
  const N_ITEMS = 10;
  // Höhe einer Aufgabe in mm
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ');
  // Koeffizienten aus Messungen im Browser (lineare Regression, Abweichung meist unter 2 mm); Blatt und Lösung getrennt
  const KB = [13.67, 4.80, 1.04, 7.96, 6.86, 8.10, 7.19, 8.76, 8.46, 6.37, 0, 0, 0.85, 1.26, 0];
  const KS = [12.74, 5.12, 1.03, 8.02, 6.94, 0, 7.61, 0.32, 7.91, 6.73, 5.40, 4.57, 2.57, 1.36, 3.93];
  const hts = (h) => (h.match(/<svg[^>]*?height="[\d.]+mm"/g) || []).map(x => +x.match(/height="([\d.]+)mm"/)[1]);
  function estH(q, html, model, knot, K) {
    const svgs = hts(html), all = hts(q);
    const S = (/ikm-charts/.test(q) ? Math.max(0, ...all) : all.reduce((a, b) => a + b, 0)) + (/ikm-charts/.test(html) ? Math.max(0, ...svgs) : /ikm-bpgrid/.test(html) ? 2 * Math.max(0, ...svgs) : svgs.reduce((a, b) => a + b, 0));
    const tx = q + html, no = (html.match(/class="ikm-opt"/g) || []).length, orow = /ikm-opts w1/.test(html) ? no : Math.ceil(no / 2);
    const numParts = (html.match(/<div class="ikm-num">(.*?)<\/div>/) || ['', ''])[1].split('</span><span>').length, fig = /ikm-figrow">[\s\S]*ikm-num/.test(html) ? 1 : 0;
    const f = [1, Math.ceil(strip(q).length / 98), S, (tx.match(/<tr/g) || []).length, orow, (html.match(/class="wline"/g) || []).length, (html.match(/class="ikm-num"/g) || []).length - fig, numParts > 3 ? 1 : 0,
      (html.match(/ikm-yn/g) || []).length, (q.match(/ikm-claim/g) || []).length, model ? Math.ceil(strip(model).length / 100) : 0, knot ? 1 : 0,
      /class="fr"/.test(q) ? 1 : 0, html.split('class="ikm-opt"').slice(1).filter(x => /class="fr"/.test(x)).length, /ikm-num[\s\S]*class="fr"/.test(html) ? 1 : 0];
    return f.reduce((a, x, k) => a + x * K[k], 0) + 1.5;
  }
  function plan(rng, level) {
    if (rng._ikm) return rng._ikm;
    const pool = BANK[level <= 2 ? 'a' : 'b'].filter(x => !x.only || x.only === level), hard = level % 2 === 0;
    // Auswahl: jeder Handlungs- und Inhaltsbereich mindestens zweimal; ist der Satz zu lang für drei Seiten, wird bis zu achtmal neu gewählt
    let best = null;
    for (let att = 0; att < 8; att++) {
      let sel = [], tries = 0;
      do {
        sel = [];
        const order = rng.shuffle(pool);
        const ch = { 1: 0, 2: 0, 3: 0, 4: 0 }, ci = { 1: 0, 2: 0, 3: 0, 4: 0 }, used = new Set();
        for (const x of order) {
          if (sel.length >= N_ITEMS) break;
          const node = x.h + '-' + x.i;
          if (ch[x.h] >= 3 || ci[x.i] >= 3 || used.has(node)) continue;
          sel.push(x); ch[x.h]++; ci[x.i]++; used.add(node);
        }
        tries++;
      } while ((sel.length < N_ITEMS || [1, 2, 3, 4].some(k => sel.filter(x => x.h === k).length < 2 || sel.filter(x => x.i === k).length < 2)) && tries < 200);
      sel.sort((a, b) => a.i - b.i || a.h - b.h);
      const its = sel.map(x => { const it = x.g(rng, hard); return Object.assign(it, { h: x.h, i: x.i, t: it.t || x.t }); });
      // Höhen getrennt für Blatt und Lösung (die Lösung hat keine Namenszeile und kein „Das kannst du“, aber Rechenwege)
      its.forEach(it => { const m = (it.solx ? it.solx + ' H0 Interpretieren · I0 Statistik' : '') + ((it.sol.match(/ikm-model">(.*?)<\/div>/) || ['', ''])[1]);
        it._hb = estH(it.q, it.body, '', false, KB); it._hs = estH(it.q, it.sol, m, !it.solx, KS); it._h = Math.max(it._hb, it._hs); });
      const tot = its.reduce((a, it) => a + it._h, 0);
      if (!best || tot < best.tot) best = { its, tot };
      if (tot <= 655) break;
    }
    const items = best.its;
    // Seiten füllen: kleinste Seitenzahl suchen (Tiefensuche, große Aufgaben zuerst); jede Seite muss auf Blatt und Lösung passen, die letzte Seite hat weniger Platz
    const CB = 234, CB_LAST = 201, CS = 241, ord = items.slice().sort((a, b) => b._h - a._h);
    function pack(k) {
      const bins = Array.from({ length: k }, () => ({ b: 0, s: 0, it: [] })); let steps = 0;
      const dfs = (n) => {
        if (n === ord.length) return bins[k - 1].it.length > 0; if (++steps > 100000) return false;
        const it = ord[n], seen = {};
        for (let j = 0; j < k; j++) {
          const B = bins[j], cap = j === k - 1 ? CB_LAST : CB;
          if (!B.it.length) { const key = j === k - 1 ? 'L' : 'N'; if (seen[key]) continue; seen[key] = 1; }
          if (B.b + it._hb > cap || B.s + it._hs > CS) continue;
          B.b += it._hb; B.s += it._hs; B.it.push(it); if (dfs(n + 1)) return true; B.b -= it._hb; B.s -= it._hs; B.it.pop();
        }
        return false;
      };
      return dfs(0) ? bins.map(B => B.it) : null;
    }
    let pages = null; for (let k = 1; !pages && k <= items.length; k++) pages = pack(k);
    if (!pages) pages = ord.map(it => [it]);
    const key = (it) => it.i * 10 + it.h, mn = (pg) => Math.min(...pg.map(key));
    pages = pages.filter(pg => pg.length).map(pg => pg.sort((a, b) => key(a) - key(b)));
    pages = pages.slice(0, -1).sort((a, b) => mn(a) - mn(b)).concat(pages.slice(-1));
    items.length = 0; pages.forEach((pg, i) => pg.forEach((it, k) => { it.newPage = i > 0 && k === 0; items.push(it); }));
    return (rng._ikm = items);
  }
  const knotT = (it) => 'H' + it.h + ' ' + H[it.h] + ' · I' + it.i + ' ' + I[it.i];
  const itemTask = (k) => ({ type: 'fn', fn: (rng, level) => {
    const it = plan(rng, level)[k];
    return { title: it.t, instr: '', body: '<div class="ikm-q">' + it.q + '</div>' + it.body,
      sol: '<div class="ikm-q">' + it.q + '</div>' + it.sol + (it.solx ? '<div class="ikm-model">' + sol(it.solx) + ' <span class="ikm-k">' + knotT(it) + '</span></div>' : '<div class="ikm-k">' + knotT(it) + '</div>'), newPage: it.newPage };
  } });
  // Auswertung am Ende der Lösung: jede Aufgabe zählt einmal bei H und einmal bei I
  const HL = { 1: 'Darstellen, Modellbilden', 2: 'Rechnen, Operieren', 3: 'Interpretieren', 4: 'Argumentieren, Begründen' };
  const IL = { 1: 'Zahlen und Maße', 2: 'Variable, funktionale Abhängigkeiten', 3: 'Geometrische Figuren und Körper', 4: 'Statistische Darstellungen' };
  const evalTask = { type: 'fn', fn: (rng, level) => {
    const items = plan(rng, level), nums = (f) => items.map((it, n) => (f(it) ? String(n + 1) : null)).filter(Boolean);
    const groups = [1, 2, 3, 4].map(k => ({ k: 'H' + k, name: HL[k], nums: nums(it => it.h === k) })).concat([1, 2, 3, 4].map(k => ({ k: 'I' + k, name: IL[k], nums: nums(it => it.i === k) })));
    groups.forEach(g => { g.max = g.nums.length; });
    return { plain: true, solOnly: true, newPage: true, body: '', sol: UB.ikmEval({ groups, split: 4, total: items.length, totalNote: '(jede Aufgabe zählt einmal bei H und einmal bei I)',
      rule: 'Jede Aufgabe 1 Punkt. Richtig-falsch-Tabellen und Aufgaben mit mehreren Teilen: 1 Punkt nur, wenn alles stimmt. Begründungen: 1 Punkt, wenn Entscheidung und Begründung passen.' }) };
  } };
  const tasks = Array.from({ length: N_ITEMS }, (_, k) => itemTask(k)).concat([evalTask]);

  UB.simple({
    id: 'ikm-mathe', fach: 'mathe', title: 'iKM PLUS: Mathematik', area: 'ikm', klassen: [3, 4], img: 'MiniHoS_Mathe_Taschenrechner',
    merk: '<b>So arbeitest du wie bei der iKM PLUS</b>: Lies jede Aufgabe genau. Bei „Kreuze an“ ist genau <b>eine</b> Antwort richtig. Bei Richtig-falsch-Tabellen kreuzt du in <b>jeder</b> Zeile an. Bei „Begründe“ schreibst du in ganzen Sätzen, <b>warum</b> – eine Rechnung oder ein Beispiel hilft. Überspringe schwierige Aufgaben und komm später zurück.',
    pool: () => '<p>Übungsblätter im Stil der iKM PLUS (Basismodul Mathematik). Jedes Blatt hat 10 Aufgaben. Jeder Handlungsbereich (H1 Darstellen/Modellbilden, H2 Rechnen/Operieren, H3 Interpretieren, H4 Argumentieren/Begründen) und jeder Inhaltsbereich (I1 Zahlen und Maße, I2 Variable/funktionale Abhängigkeiten, I3 Geometrie, I4 Statistik) kommt mindestens zweimal vor. Die Lösung nennt bei jeder Aufgabe den Knoten (z. B. „H3 · I4“); ihre letzte Seite ordnet die Aufgaben den Bereichen zu und hat eine Klassenliste zum Eintragen der Punkte.</p>' +
      '<p>Formate wie bei der iKM PLUS: eine richtige Antwort aus vier (A–D), Richtig-falsch-Tabelle mit vier Aussagen, Zahl eintragen, offene Antwort mit Begründung und eine Zeichenaufgabe im Koordinatensystem. Alle Aufgaben sind eigens erzeugt, es sind keine Originalaufgaben. Viele sind den veröffentlichten Musteraufgaben nachempfunden (gleiche Aufgabenart, eigene Zahlen und Zusammenhänge): passende Rechnungen zu einer Beschreibung auswählen, Fehler in einer Zeitrechnung oder Gleichung erklären, ein Rechenergebnis im Zusammenhang deuten, Dreieck aus drei Stäben, Punkte im Viereck, Winkel an der Uhr, parallele und normale Geraden, Diagramme zu einer Aussage, Mittelwert aus einer Tabelle, Kreis- oder Säulendiagramm.</p>' +
      '<ul><li><b>Stufe 1–2 (3. Klasse):</b> Anteile, Prozent, Brüche dividieren, negative Zahlen, Ergebnisse deuten, Terme, Formeln und Gleichungen, direkte Proportionalität, Koordinaten, Flächen und Volumen, Maßstab, Diagramme, Mittelwert und Median, relative Häufigkeit; Stufe 2 mit Pythagoras und schwierigeren Zahlen.</li>' +
      '<li><b>Stufe 3–4 (4. Klasse):</b> Zehnerpotenzen, Wachstum und Wertverlust, Prozent als Faktor, lineare Funktionen, Weg-Zeit-Diagramme, Tarife vergleichen, Formeln für Körper, Zylinder, Vergrößern, Pythagoras, Boxplots, irreführende Diagramme, Wahrscheinlichkeit.</li></ul>',
    levels: {
      1: { ichkann: ['Du löst Aufgaben aus allen vier Inhaltsbereichen der iKM PLUS.', 'Du begründest eine Aussage mit einer Rechnung oder einem Beispiel.'], tasks },
      2: { ichkann: ['Du löst Aufgaben aus allen vier Inhaltsbereichen der iKM PLUS.', 'Du deutest Ergebnisse und Diagramme im Zusammenhang.'], tasks },
      3: { ichkann: ['Du löst Aufgaben zum Stoff der 4. Klasse im Stil der iKM PLUS.', 'Du begründest mit Rechnungen und Gegenbeispielen.'], tasks },
      4: { ichkann: ['Du löst schwierige Aufgaben im Stil der iKM PLUS.', 'Du liest Diagramme kritisch und begründest deine Meinung.'], tasks }
    }
  });
})();
