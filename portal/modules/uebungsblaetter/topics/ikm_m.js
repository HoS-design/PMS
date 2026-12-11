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
  function tf(q, rows) {
    const h = ['Aussage', 'richtig', 'falsch'];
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
      ['Ein Würfel hat 8 Ecken und 12 Kanten.', true, 'Oben und unten je 4 Ecken = 8 Ecken; je 4 Kanten oben, unten und senkrecht = 12 Kanten.']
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

  const BANK = { a: A, b: B };

  // ------------------------------------------------------------ Auswahl je Blatt: 10 Aufgaben, jeder Handlungs- und jeder Inhaltsbereich mindestens zweimal
  const N_ITEMS = 10;
  // Höhe einer Aufgabe in mm (aus Messungen im Browser angepasst, Abweichung meist unter 3 mm)
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ');
  function estH(q, html, model, knot) {
    const svgs = (html.match(/<svg[^>]*?height="[\d.]+mm"/g) || []).map(x => +x.match(/height="([\d.]+)mm"/)[1]);
    const all = (q.match(/<svg[^>]*?height="[\d.]+mm"/g) || []).map(x => +x.match(/height="([\d.]+)mm"/)[1]);
    const S = all.reduce((a, b) => a + b, 0) + (/ikm-charts/.test(html) ? Math.max(0, ...svgs) : /ikm-bpgrid/.test(html) ? 2 * Math.max(0, ...svgs) : svgs.reduce((a, b) => a + b, 0));
    const tx = q + html, no = (html.match(/class="ikm-opt"/g) || []).length, orow = /ikm-opts w1/.test(html) ? no : Math.ceil(no / 2);
    const numParts = (html.match(/<div class="ikm-num">(.*?)<\/div>/) || ['', ''])[1].split('</span><span>').length;
    return 18.2 + 4.4 * Math.ceil(strip(q).length / 98) + S + 7.5 * (tx.match(/<tr/g) || []).length + 5.8 * orow + 8.5 * (html.match(/class="wline"/g) || []).length +
      3.3 * (html.match(/class="ikm-num"/g) || []).length + (numParts > 3 ? 6 : 0) + 3.5 * (html.match(/ikm-yn/g) || []).length + 4.3 * (q.match(/ikm-claim/g) || []).length +
      (model ? 6.3 * Math.ceil(strip(model).length / 100) : 0) + (knot ? 3.9 : 0) + 2;
  }
  function plan(rng, level) {
    if (rng._ikm) return rng._ikm;
    const pool = BANK[level <= 2 ? 'a' : 'b'].filter(x => !x.only || x.only === level), hard = level % 2 === 0;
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
    const items = sel.map(x => { const it = x.g(rng, hard); return Object.assign(it, { h: x.h, i: x.i, t: it.t || x.t }); });
    // Seitenumbrüche nach geschätzter Höhe (Blatt oder Lösung, das Größere); Seite ≈ 235 mm, letzte Seite mit „Das kannst du“ ≈ 205 mm
    // Höhen getrennt für Blatt und Lösung (die Lösung hat keine Namenszeile und kein „Das kannst du“, aber Rechenwege)
    items.forEach(it => { const m = (it.solx ? it.solx + ' H0 Interpretieren · I0 Statistik' : '') + ((it.sol.match(/ikm-model">(.*?)<\/div>/) || ['', ''])[1]);
      it._hb = estH(it.q, it.body, '', false); it._hs = estH(it.q, it.sol, m, !it.solx); it._h = Math.max(it._hb, it._hs); });
    // Seiten füllen: jeweils die größte Aufgabe nehmen, die auf Blatt und Lösung noch Platz hat (Reihenfolge innerhalb der Seite nach Inhaltsbereich)
    const CB = 234, CB_LAST = 202, CS = 244, rest = items.slice(), pages = [];
    const sum = (pg, k) => pg.reduce((a, it) => a + it[k], 0);
    while (rest.length) {
      const pg = [];
      for (;;) { const rb = CB - sum(pg, '_hb'), rs = CS - sum(pg, '_hs');
        const fit = rest.filter(it => it._hb <= rb && it._hs <= rs).sort((a, b) => b._h - a._h)[0];
        if (!fit && pg.length) break; const it = fit || rest.slice().sort((a, b) => a._h - b._h)[0]; pg.push(it); rest.splice(rest.indexOf(it), 1); if (!fit) break; }
      if (!rest.length) { while (sum(pg, '_hb') > CB_LAST && pg.length > 1) { const over = sum(pg, '_hb') - CB_LAST, srt = pg.slice().sort((a, b) => a._hb - b._hb); const sm = srt.find(it => it._hb >= over) || srt[srt.length - 1]; pg.splice(pg.indexOf(sm), 1); rest.push(sm); } }
      pages.push(pg.sort((a, b) => a.i - b.i || a.h - b.h));
    }
    items.length = 0; pages.forEach((pg, i) => pg.forEach((it, k) => { it.newPage = i > 0 && k === 0; items.push(it); }));
    return (rng._ikm = items);
  }
  const knotT = (it) => 'H' + it.h + ' ' + H[it.h] + ' · I' + it.i + ' ' + I[it.i];
  const itemTask = (k) => ({ type: 'fn', fn: (rng, level) => {
    const it = plan(rng, level)[k];
    return { title: it.t, instr: '', body: '<div class="ikm-q">' + it.q + '</div>' + it.body,
      sol: '<div class="ikm-q">' + it.q + '</div>' + it.sol + (it.solx ? '<div class="ikm-model">' + sol(it.solx) + ' <span class="ikm-k">' + knotT(it) + '</span></div>' : '<div class="ikm-k">' + knotT(it) + '</div>'), newPage: it.newPage };
  } });
  const tasks = Array.from({ length: N_ITEMS }, (_, k) => itemTask(k));

  UB.simple({
    id: 'ikm-mathe', fach: 'mathe', title: 'iKM PLUS: Mathematik', area: 'ikm', klassen: [3, 4], img: 'MiniHoS_Mathe_Taschenrechner',
    merk: '<b>So arbeitest du wie bei der iKM PLUS</b>: Lies jede Aufgabe genau. Bei „Kreuze an“ ist genau <b>eine</b> Antwort richtig. Bei Richtig-falsch-Tabellen kreuzt du in <b>jeder</b> Zeile an. Bei „Begründe“ schreibst du in ganzen Sätzen, <b>warum</b> – eine Rechnung oder ein Beispiel hilft. Überspringe schwierige Aufgaben und komm später zurück.',
    pool: () => '<p>Übungsblätter im Stil der iKM PLUS (Basismodul Mathematik). Jedes Blatt hat 10 Aufgaben. Jeder Handlungsbereich (H1 Darstellen/Modellbilden, H2 Rechnen/Operieren, H3 Interpretieren, H4 Argumentieren/Begründen) und jeder Inhaltsbereich (I1 Zahlen und Maße, I2 Variable/funktionale Abhängigkeiten, I3 Geometrie, I4 Statistik) kommt mindestens zweimal vor. Die Lösung nennt bei jeder Aufgabe den Knoten (z. B. „H3 · I4“).</p>' +
      '<p>Formate wie bei der iKM PLUS: eine richtige Antwort aus vier (A–D), Richtig-falsch-Tabelle mit vier Aussagen, Zahl eintragen, offene Antwort mit Begründung und eine Zeichenaufgabe im Koordinatensystem. Alle Aufgaben sind eigens erzeugt, es sind keine Originalaufgaben.</p>' +
      '<ul><li><b>Stufe 1–2 (3. Klasse):</b> Anteile und Prozent, Ergebnisse deuten, Terme und Gleichungen, direkte Proportionalität, Koordinaten, Flächen und Volumen, Maßstab, Diagramme, Mittelwert und Median, relative Häufigkeit; Stufe 2 mit Pythagoras und schwierigeren Zahlen.</li>' +
      '<li><b>Stufe 3–4 (4. Klasse):</b> Zehnerpotenzen, Wachstum und Wertverlust, Prozent als Faktor, lineare Funktionen, Weg-Zeit-Diagramme, Tarife vergleichen, Formeln für Körper, Zylinder, Vergrößern, Pythagoras, Boxplots, irreführende Diagramme, Wahrscheinlichkeit.</li></ul>',
    levels: {
      1: { ichkann: ['Du löst Aufgaben aus allen vier Inhaltsbereichen der iKM PLUS.', 'Du begründest eine Aussage mit einer Rechnung oder einem Beispiel.'], tasks },
      2: { ichkann: ['Du löst Aufgaben aus allen vier Inhaltsbereichen der iKM PLUS.', 'Du deutest Ergebnisse und Diagramme im Zusammenhang.'], tasks },
      3: { ichkann: ['Du löst Aufgaben zum Stoff der 4. Klasse im Stil der iKM PLUS.', 'Du begründest mit Rechnungen und Gegenbeispielen.'], tasks },
      4: { ichkann: ['Du löst schwierige Aufgaben im Stil der iKM PLUS.', 'Du liest Diagramme kritisch und begründest deine Meinung.'], tasks }
    }
  });
})();
