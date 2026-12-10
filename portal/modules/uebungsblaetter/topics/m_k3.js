/* Mathematik 3./4. Klasse: ganze Zahlen, Potenzen, Terme, Pythagoras, Kreis, Zinsen, Funktionen, Körper */
(function () {
  const M = UB.M, { R, fmt, round, task, rtri } = M;
  const F = (x) => fmt(round(x, 6));
  const F2 = (x) => fmt(round(x, 2));
  const P = (x) => x < 0 ? '(' + F(x) + ')' : F(x);     // negative Zahl als zweiter Operand in Klammern
  const svg = (w, h, inner) => '<svg class="mfig" width="' + w + 'mm" height="' + h + 'mm" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + inner + '</svg>';
  const tx = (x, y, t, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="3.5">' + t + '</text>';
  const nz = (rng, a, b) => { let x = 0; while (x === 0) x = R(rng, a, b); return x; };

  // ---------------------------------------------------------------- Ganze Zahlen
  const vglZ = (n) => task({
    title: 'Vergleichen', instr: 'Setze < oder > ein.', n, cols: 4, w: 1.6,
    gen: (rng) => { let a = R(rng, -30, 30), b = R(rng, -30, 30); if (a === b) b = -a || 1; return { q: F(a) + ' {?} ' + F(b), a: a > b ? '>' : '<' }; }
  });
  const temp = (n) => task({
    title: 'Temperaturen', instr: 'Berechne die Temperatur oder den Unterschied.', n, cols: 1, w: 5,
    gen: (rng) => {
      const a = R(rng, -15, 10), d = R(rng, 2, 18);
      if (rng.int(2)) return { q: 'Am Morgen hat es ' + F(a) + ' °C. Bis Mittag steigt die Temperatur um ' + d + ' °C. Mittags hat es {?}', a: F(a + d) + ' °C' };
      const b = a - d; return { q: 'Von ' + F(a) + ' °C auf ' + F(b) + ' °C: Die Temperatur sinkt um {?}', a: d + ' °C' };
    }
  });
  const addZ = (n) => task({
    title: 'Addieren und Subtrahieren', instr: 'Rechne mit ganzen Zahlen.', n, cols: 3, w: 3,
    gen: (rng) => { const a = nz(rng, -40, 40), b = nz(rng, -40, 40); return rng.int(2) ? { q: F(a) + ' + ' + P(b), a: F(a + b) } : { q: F(a) + ' − ' + P(b), a: F(a - b) }; }
  });
  const mulZ = (n) => task({
    title: 'Multiplizieren und Dividieren', instr: 'Achte auf das Vorzeichen.', n, cols: 3, w: 3,
    gen: (rng) => { const a = nz(rng, -12, 12), b = nz(rng, -12, 12); return rng.int(2) ? { q: F(a) + ' · ' + P(b), a: F(a * b) } : { q: F(a * b) + ' : ' + P(b), a: F(a) }; }
  });
  const mixZ = (n) => task({
    title: 'Gemischte Aufgaben', instr: 'Klammer vor Punkt vor Strich.', n, cols: 2, w: 3,
    gen: (rng) => {
      const a = nz(rng, -9, 9), b = nz(rng, -9, 9), c = nz(rng, -9, 9), d = nz(rng, -9, 9);
      return rng.int(2) ? { q: P(a) + ' · ' + P(b) + ' + ' + P(c), a: F(a * b + c) } : { q: '(' + F(a) + ' − ' + P(b) + ') · ' + P(d), a: F((a - b) * d) };
    }
  });
  UB.simple({
    id: 'm-negative', fach: 'mathe', title: 'Ganze Zahlen', area: 'zahlen', klassen: [2, 3], img: 'MiniHoS_Gesicht_Ueberrascht',
    merk: '<b>Ganze Zahlen</b>: …, −3, −2, −1, 0, 1, 2, 3, … Auf der Zahlengeraden ist die Zahl weiter rechts größer: −2 > −5. <b>Betrag</b>: Abstand von 0, |−5| = 5. <b>Addieren</b>: Plus einer negativen Zahl ist wie Minus: 7 + (−3) = 4. <b>Subtrahieren</b>: Minus einer negativen Zahl ist wie Plus: 7 − (−3) = 10. <b>Multiplizieren/Dividieren</b>: gleiche Vorzeichen → +, verschiedene Vorzeichen → −.',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst ganze Zahlen vergleichen.', 'Du kannst mit Temperaturen rechnen.'], tasks: [vglZ(12), temp(4), addZ(6)] },
      2: { ichkann: ['Du kannst ganze Zahlen addieren und subtrahieren.'], tasks: [addZ(15), mulZ(6)] },
      3: { ichkann: ['Du kannst ganze Zahlen multiplizieren und dividieren.', 'Du beachtest die Rechenregeln.'], tasks: [mulZ(12), mixZ(8)] }
    }
  });

  // ---------------------------------------------------------------- Potenzen und Wurzeln
  const sup = (b, e) => b + '<sup>' + e + '</sup>';
  const pot = (n) => task({
    title: 'Potenzen berechnen', instr: 'Berechne.', n, cols: 4, w: 3.5,
    gen: (rng) => { const b = R(rng, 2, 12), e = b <= 3 ? R(rng, 2, 6) : b <= 5 ? R(rng, 2, 4) : 2; return { q: sup(b, e), a: F(Math.pow(b, e)) }; }
  });
  const wurzel = (n) => task({
    title: 'Quadratwurzeln', instr: 'Berechne ohne Taschenrechner.', n, cols: 4, w: 3,
    gen: (rng) => { const b = R(rng, 2, 20); const k = rng.int(3); const v = k === 2 ? b * 10 : b; return { q: '√' + F(v * v), a: F(v), key: v }; }
  });
  const gleitkomma = (n, small) => task({
    title: 'Zehnerpotenzen', instr: 'Schreibe in Gleitkommadarstellung (z. B. 3,4 · 10⁶) oder als Dezimalzahl.', n, cols: 2, w: 6,
    gen: (rng) => {
      const m = round(R(rng, 11, 99) / 10, 1); const e = small && rng.int(2) ? -R(rng, 1, 5) : R(rng, 3, 9);
      const val = m * Math.pow(10, e); const dec = e < 0 ? round(val, 8).toFixed(-e + 1).replace('.', ',') : F(round(val, 0));
      const sci = F(m) + ' · ' + sup(10, e < 0 ? '−' + -e : e);
      return rng.int(2) ? { q: dec, a: sci } : { q: sci, a: dec };
    }
  });
  const regeln = (n) => task({
    title: 'Rechenregeln für Potenzen', instr: 'Schreibe als eine Potenz.', n, cols: 3, w: 3,
    gen: (rng) => {
      const b = rng.pick(['a', 'x', '2', '5', '10']), m = R(rng, 2, 7), k = R(rng, 1, 6), t = rng.int(3);
      if (t === 0) return { q: sup(b, m) + ' · ' + sup(b, k), a: sup(b, m + k) };
      if (t === 1) return { q: sup(b, m + k) + ' : ' + sup(b, k), a: sup(b, m) };
      return { q: '(' + sup(b, m) + ')<sup>' + k + '</sup>', a: sup(b, m * k) };
    }
  });
  UB.simple({
    id: 'm-potenzen', fach: 'mathe', title: 'Potenzen und Wurzeln', area: 'zahlen', klassen: [3, 4], img: 'MiniHoS_Erklaeren_Tafel-Idee',
    merk: '<b>Potenz</b>: 2<sup>5</sup> = 2 · 2 · 2 · 2 · 2 = 32 (Basis 2, Hochzahl/Exponent 5). <b>Quadratwurzel</b>: √49 = 7, weil 7<sup>2</sup> = 49. <b>Zehnerpotenzen</b>: 10<sup>6</sup> = 1 000 000, 10<sup>−3</sup> = 0,001. Gleitkommadarstellung: 3 400 000 = 3,4 · 10<sup>6</sup>. <b>Regeln</b>: a<sup>m</sup> · a<sup>n</sup> = a<sup>m+n</sup>, a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup>, (a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup>.',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst Potenzen und Quadratzahlen berechnen.', 'Du kannst einfache Quadratwurzeln ziehen.'], tasks: [pot(12), wurzel(12)] },
      2: { ichkann: ['Du kannst große Zahlen mit Zehnerpotenzen schreiben.'], tasks: [gleitkomma(8, false), pot(8)] },
      3: { ichkann: ['Du kennst die Rechenregeln für Potenzen.', 'Du kannst kleine Zahlen mit negativen Hochzahlen schreiben.'], tasks: [regeln(9), gleitkomma(6, true)] }
    }
  });

  // ---------------------------------------------------------------- Terme
  const co = (k, v, first) => { const s = k < 0 ? (first ? '−' : ' − ') : (first ? '' : ' + '); const a = Math.abs(k); return s + (a === 1 && v ? '' : F(a)) + (v || ''); };
  const term = (pairs) => { const t = pairs.filter(p => p[0] !== 0).map((p, i) => co(p[0], p[1], i === 0)).join(''); return t || '0'; };
  const zusammen = (n) => task({
    title: 'Terme vereinfachen', instr: 'Fasse gleichartige Glieder zusammen.', n, cols: 2, w: 6,
    gen: (rng, level) => {
      const v = rng.pick(['x', 'a', 'y']), w = rng.pick(['b', 'z']);
      const k = [...Array(level === 1 ? 3 : 4)].map(() => nz(rng, -9, 9));
      if (level === 1) return { q: term([[Math.abs(k[0]), v], [k[1], v], [k[2], v]]), a: term([[Math.abs(k[0]) + k[1] + k[2], v]]) };
      return { q: term([[Math.abs(k[0]), v], [k[1], w], [k[2], v], [k[3], w]]), a: term([[Math.abs(k[0]) + k[2], v], [k[1] + k[3], w]]) };
    }
  });
  const einsetzen = (n) => task({
    title: 'Termwert berechnen', instr: 'Setze den Wert ein und berechne.', n, cols: 2, w: 3,
    gen: (rng) => { const a = R(rng, 2, 9), b = nz(rng, -12, 12), x = R(rng, -5, 8); return { q: term([[a, 'x'], [b, '']]) + ' für x = ' + F(x) + ': {?}', a: F(a * x + b) }; }
  });
  const ausmult = (n) => task({
    title: 'Ausmultiplizieren', instr: 'Löse die Klammer auf.', n, cols: 2, w: 6,
    gen: (rng) => { const k = nz(rng, -8, 9), a = R(rng, 1, 7), b = nz(rng, -9, 9); return { q: F(k) + ' · (' + term([[a, 'x'], [b, '']]) + ')', a: term([[k * a, 'x'], [k * b, '']]) }; }
  });
  const herausheben = (n) => task({
    title: 'Herausheben', instr: 'Hebe den größten gemeinsamen Faktor heraus.', n, cols: 2, w: 6,
    gen: (rng) => { const k = R(rng, 2, 9); let a, b; do { a = R(rng, 1, 6); b = R(rng, 1, 9); } while (M.gcd(a, b) !== 1); return { q: term([[k * a, 'x'], [k * b, '']]), a: k + ' · (' + term([[a, 'x'], [b, '']]) + ')', key: k * a + 'x' + k * b }; }
  });
  const binom = (n) => task({
    title: 'Binomische Formeln', instr: 'Multipliziere aus.', n, cols: 2, w: 8,
    gen: (rng) => {
      const v = rng.pick(['x', 'a']), b = R(rng, 1, 9), k = rng.int(3), m = R(rng, 1, 3);
      const vv = (m === 1 ? '' : m) + v;
      if (k === 0) return { q: '(' + vv + ' + ' + b + ')<sup>2</sup>', a: term([[m * m, v + '<sup>2</sup>'], [2 * m * b, v], [b * b, '']]) };
      if (k === 1) return { q: '(' + vv + ' − ' + b + ')<sup>2</sup>', a: term([[m * m, v + '<sup>2</sup>'], [-2 * m * b, v], [b * b, '']]) };
      return { q: '(' + vv + ' + ' + b + ') · (' + vv + ' − ' + b + ')', a: term([[m * m, v + '<sup>2</sup>'], [-b * b, '']]) };
    }
  });
  UB.simple({
    id: 'm-terme', fach: 'mathe', title: 'Terme', area: 'variablen', klassen: [3, 4], img: 'MiniHoS_Schreiben_Notizblock',
    merk: 'Nur <b>gleichartige Glieder</b> (gleiche Variable) kann man zusammenfassen: 3x + 5x = 8x, aber 3x + 5y bleibt. <b>Ausmultiplizieren</b>: 3 · (x + 4) = 3x + 12. <b>Herausheben</b>: 6x + 9 = 3 · (2x + 3). <b>Binomische Formeln</b>: (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup>, (a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup>, (a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup>.',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst gleichartige Glieder zusammenfassen.', 'Du kannst den Wert eines Terms berechnen.'], tasks: [zusammen(8), einsetzen(6)] },
      2: { ichkann: ['Du kannst Klammern ausmultiplizieren.', 'Du kannst Terme mit zwei Variablen vereinfachen.'], tasks: [ausmult(8), zusammen(6)] },
      3: { ichkann: ['Du kannst herausheben.', 'Du kennst die binomischen Formeln.'], tasks: [herausheben(6), binom(8)] }
    }
  });

  // ---------------------------------------------------------------- Pythagoras
  const TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [9, 40, 41]];
  const pyth = (n, mode) => ({ type: 'fn', fn: (rng) => {
    const its = M.uniq(n, () => {
      let a, b, c;
      if (mode === 'dez') { a = R(rng, 3, 15); b = R(rng, 3, 15); c = round(Math.sqrt(a * a + b * b), 2); }
      else { const t = rng.pick(TRIPEL), k = rng.pick([1, 1, 2, 3]); [a, b, c] = t.map(x => x * k); if (rng.int(2)) [a, b] = [b, a]; }
      const want = mode === 'kathete' ? rng.pick(['a', 'b']) : 'c';
      const L = { a: want === 'a' ? 'a = ?' : 'a = ' + F(a) + ' cm', b: want === 'b' ? 'b = ?' : 'b = ' + F(b) + ' cm', c: want === 'c' ? 'c = ?' : 'c = ' + F(c) + ' cm' };
      return { fig: rtri(L.a, L.b, L.c), want, val: { a, b, c }[want], key: a + '/' + b + want };
    }, x => x.key);
    const mk = (s) => '<div class="mgrid c3">' + its.map(x => '<div class="mi">' + x.fig + x.want + ' = ' + (s ? UB.sol((mode === 'dez' ? fmt(round(x.val, 2), 2) : F(x.val)) + ' cm' + (mode === 'dez' ? ' (gerundet)' : '')) : UB.blank(4)) + '</div>').join('') + '</div>';
    return { title: mode === 'kathete' ? 'Kathete berechnen' : 'Hypotenuse berechnen', instr: 'Der rechte Winkel ist markiert. Rechne am Rand' + (mode === 'dez' ? ', runde auf zwei Dezimalstellen.' : '.'), body: mk(false), sol: mk(true) };
  } });
  const TX_PY = [
    (r) => { const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]).map(x => x * 1); return { q: 'Eine ' + c + ' m lange Leiter lehnt an einer Hauswand. Ihr Fuß steht ' + a + ' m von der Wand entfernt. Wie hoch reicht die Leiter?', a: '√(' + c + '² − ' + a + '²) = ' + b + ' m' }; },
    (r) => { const a = R(r, 3, 12), b = R(r, 3, 12); return { q: 'Ein rechteckiger Bildschirm ist ' + a * 10 + ' cm breit und ' + b * 10 + ' cm hoch. Wie lang ist die Diagonale?', a: '√(' + a * 10 + '² + ' + b * 10 + '²) ≈ ' + F2(Math.sqrt(a * a + b * b) * 10) + ' cm' }; },
    (r) => { const s = R(r, 4, 20); return { q: 'Ein Quadrat hat die Seitenlänge ' + s + ' cm. Wie lang ist seine Diagonale?', a: '√(' + s + '² + ' + s + '²) ≈ ' + F2(Math.sqrt(2) * s) + ' cm' }; },
    (r) => { const a = R(r, 30, 80), b = R(r, 40, 90); return { q: 'Statt um die Ecke eines rechteckigen Parks (' + a + ' m und ' + b + ' m) zu gehen, geht Lena quer durch. Wie viele Meter spart sie?', a: 'Weg außen: ' + (a + b) + ' m, quer: √(' + a + '² + ' + b + '²) ≈ ' + F2(Math.sqrt(a * a + b * b)) + ' m, Ersparnis ≈ ' + F2(a + b - Math.sqrt(a * a + b * b)) + ' m' }; }
  ];
  const textPy = (n) => task({ title: 'Sachaufgaben', instr: 'Fertige eine Skizze an und rechne.', n, mode: 'lines', lines: 2, gen: (rng) => M.pickT(rng, TX_PY, 'TX_PY') });
  UB.simple({
    id: 'm-pythagoras', fach: 'mathe', title: 'Pythagoräischer Lehrsatz', area: 'geometrie', klassen: [3, 4], img: 'MiniHoS_Forschen_Lupe',
    merk: 'Im <b>rechtwinkeligen Dreieck</b> heißt die längste Seite (gegenüber dem rechten Winkel) <b>Hypotenuse</b> c, die beiden anderen Seiten sind die <b>Katheten</b> a und b. <b>Pythagoräischer Lehrsatz</b>: a<sup>2</sup> + b<sup>2</sup> = c<sup>2</sup>. Hypotenuse: c = √(a<sup>2</sup> + b<sup>2</sup>). Kathete: a = √(c<sup>2</sup> − b<sup>2</sup>).',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst die Hypotenuse berechnen.'], tasks: [pyth(6, 'hyp')] },
      2: { ichkann: ['Du kannst eine Kathete berechnen.'], tasks: [pyth(6, 'kathete'), pyth(3, 'hyp')] },
      3: { ichkann: ['Du kannst Sachaufgaben mit dem pythagoräischen Lehrsatz lösen.'], tasks: [pyth(3, 'dez'), textPy(3)] }
    }
  });

  // ---------------------------------------------------------------- Kreis
  const PI = 3.14;
  const kreisFig = (lab) => svg(34, 32, '<circle cx="16" cy="16" r="13" fill="#f3f6ff" stroke="#111" stroke-width="0.45"/><circle cx="16" cy="16" r="0.8"/><line x1="' + (lab === 'd' ? 3 : 16) + '" y1="16" x2="29" y2="16" stroke="#1d4ed8" stroke-width="0.45"/>' + tx(lab === 'd' ? 9.5 : 22.5, 14.5, lab));
  const kreis = (n, what) => ({ type: 'fn', fn: (rng) => {
    const its = M.uniq(n, () => { const useD = rng.int(3) === 0; const r = R(rng, 2, 25) * (rng.int(4) ? 1 : 0.5); return { r, useD }; }, x => x.r);
    const mk = (s) => '<div class="mgrid c3">' + its.map(x => {
      const lab = x.useD ? 'd = ' + F(2 * x.r) + ' cm' : 'r = ' + F(x.r) + ' cm';
      const u = 2 * x.r * PI, A = x.r * x.r * PI;
      return '<div class="mi">' + kreisFig(x.useD ? 'd' : 'r') + lab + '<br>' + (what !== 'A' ? 'u ≈ ' + (s ? UB.sol(F2(u) + ' cm') : UB.blank(4)) + ' ' : '') + (what !== 'u' ? 'A ≈ ' + (s ? UB.sol(F2(A) + ' cm²') : UB.blank(4)) : '') + '</div>';
    }).join('') + '</div>';
    return { title: what === 'u' ? 'Umfang des Kreises' : what === 'A' ? 'Flächeninhalt des Kreises' : 'Umfang und Flächeninhalt', instr: 'Rechne mit π ≈ 3,14 und runde auf zwei Dezimalstellen.', body: mk(false), sol: mk(true) };
  } });
  const kreisRueck = (n) => task({
    title: 'Rückwärts rechnen', instr: 'Rechne mit π ≈ 3,14 und runde auf zwei Dezimalstellen.', n, cols: 1, w: 5,
    gen: (rng) => {
      const r = R(rng, 2, 20);
      return rng.int(2) ? { q: 'Ein Kreis hat den Umfang u = ' + F2(2 * r * PI) + ' cm. Radius r ≈ {?}', a: F2(r) + ' cm' } : { q: 'Ein Kreis hat den Flächeninhalt A = ' + F2(r * r * PI) + ' cm². Radius r ≈ {?}', a: F2(r) + ' cm' };
    }
  });
  UB.simple({
    id: 'm-kreis', fach: 'mathe', title: 'Kreis', area: 'geometrie', klassen: [3, 4], img: 'MiniHoS_Erklaeren_Tafel-Idee',
    merk: '<b>Radius</b> r, <b>Durchmesser</b> d = 2 · r. <b>Umfang</b>: u = d · π = 2 · r · π. <b>Flächeninhalt</b>: A = r · r · π = r<sup>2</sup> · π. π (Pi) ≈ 3,14. Rückwärts: r = u : (2 · π), r = √(A : π).',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst den Umfang eines Kreises berechnen.'], tasks: [kreis(6, 'u')] },
      2: { ichkann: ['Du kannst den Flächeninhalt eines Kreises berechnen.'], tasks: [kreis(6, 'uA')] },
      3: { ichkann: ['Du kannst aus Umfang oder Fläche den Radius berechnen.'], tasks: [kreisRueck(6), kreis(3, 'uA')] }
    }
  });

  // ---------------------------------------------------------------- Zinsen
  const zinsen = (n, level) => task({
    title: 'Zinsen berechnen', instr: 'Berechne die Zinsen. Runde auf Cent.', n, cols: 1, w: 5,
    gen: (rng, lv) => {
      const K = R(rng, 4, 80) * 100, p = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]);
      if (lv === 1) return { q: 'Kapital ' + F(K) + ' €, Zinssatz ' + F(p) + ' % – Jahreszinsen: {?}', a: fmt(round(K * p / 100, 2), 2) + ' €' };
      const m = R(rng, 2, 11); return { q: 'Kapital ' + F(K) + ' €, Zinssatz ' + F(p) + ' %, Laufzeit ' + m + ' Monate – Zinsen: {?}', a: fmt(round(K * p / 100 * m / 12, 2), 2) + ' €' };
    }
  });
  const zinseszins = (n) => task({
    title: 'Zinseszinsen', instr: 'Die Zinsen werden jedes Jahr dazugerechnet. Runde auf Cent.', n, cols: 1, w: 6,
    gen: (rng) => { const K = R(rng, 5, 50) * 100, p = rng.pick([1, 2, 2.5, 3, 4]), y = R(rng, 2, 5); return { q: F(K) + ' € werden ' + y + ' Jahre lang mit ' + F(p) + ' % verzinst. Endkapital: {?}', a: fmt(round(K * Math.pow(1 + p / 100, y), 2), 2) + ' €' }; }
  });
  const kest = (n) => task({
    title: 'Mit Kapitalertragsteuer', instr: 'Von den Zinsen werden 25 % KESt abgezogen. Berechne die Zinsen nach Abzug der KESt.', n, cols: 1, w: 5,
    gen: (rng) => { const K = R(rng, 10, 90) * 100, p = rng.pick([1, 2, 3, 4]); return { q: 'Kapital ' + F(K) + ' €, ' + p + ' % Zinsen, 1 Jahr: {?}', a: fmt(round(K * p / 100 * 0.75, 2), 2) + ' €' }; }
  });
  UB.simple({
    id: 'm-zinsen', fach: 'mathe', title: 'Zinsrechnung', area: 'zahlen', klassen: [3, 4], img: 'MiniHoS_Mathe_Taschenrechner',
    merk: '<b>Kapital</b> K, <b>Zinssatz</b> p % (pro Jahr), <b>Zinsen</b> Z. Jahreszinsen: Z = K · p : 100. Für m Monate: Z = K · p : 100 · m : 12. <b>Zinseszinsen</b>: Kapital nach n Jahren = K · (1 + p/100)<sup>n</sup>. In Österreich werden von Sparzinsen 25 % <b>Kapitalertragsteuer</b> (KESt) abgezogen.',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst Jahreszinsen berechnen.'], tasks: [zinsen(8)] },
      2: { ichkann: ['Du kannst Zinsen für Monate berechnen.', 'Du kennst die Kapitalertragsteuer.'], tasks: [zinsen(6), kest(4)] },
      3: { ichkann: ['Du kannst Zinseszinsen berechnen.'], tasks: [zinseszins(5), kest(3)] }
    }
  });

  // ---------------------------------------------------------------- Lineare Funktionen
  function koord(lineK, lineD, show) {
    const S = 4, N = 6, O = 3 + N * S; let s = '';
    for (let i = -N; i <= N; i++) { s += '<line x1="' + (O + i * S) + '" y1="3" x2="' + (O + i * S) + '" y2="' + (3 + 2 * N * S) + '" stroke="#ddd" stroke-width="0.2"/><line x1="3" y1="' + (O + i * S) + '" x2="' + (3 + 2 * N * S) + '" y2="' + (O + i * S) + '" stroke="#ddd" stroke-width="0.2"/>'; }
    s += '<line x1="3" y1="' + O + '" x2="' + (4 + 2 * N * S) + '" y2="' + O + '" stroke="#111" stroke-width="0.4"/><line x1="' + O + '" y1="' + (3 + 2 * N * S) + '" x2="' + O + '" y2="2" stroke="#111" stroke-width="0.4"/>';
    s += tx(5 + 2 * N * S, O + 1, 'x', 'start') + tx(O + 2, 3.5, 'y', 'start') + tx(O + S, O + 4, '1') + tx(O - 1.5, O - S + 1, '1', 'end');
    if (show) { const x1 = -N, x2 = N; const y1 = lineK * x1 + lineD, y2 = lineK * x2 + lineD; s += '<clipPath id="kc"><rect x="3" y="3" width="' + 2 * N * S + '" height="' + 2 * N * S + '"/></clipPath><line clip-path="url(#kc)" x1="' + (O + x1 * S) + '" y1="' + (O - y1 * S) + '" x2="' + (O + x2 * S) + '" y2="' + (O - y2 * S) + '" stroke="#c62828" stroke-width="0.6"/>'; }
    return svg(2 * N * S + 8, 2 * N * S + 6, s);
  }
  const fstr = (k, d) => 'y = ' + (k === 1 ? '' : k === -1 ? '−' : F(k)) + 'x' + (d ? (d < 0 ? ' − ' + F(-d) : ' + ' + F(d)) : '');
  const wertetab = () => ({ type: 'fn', fn: (rng) => {
    const k = nz(rng, -3, 3) * rng.pick([1, 1, 0.5]), d = R(rng, -4, 4); const xs = [-2, -1, 0, 1, 2, 3];
    const mk = (s) => '<div class="mi">' + fstr(k, d) + '</div>' + UB.table(['x'].concat(xs.map(F)), [['y'].concat(xs.map(x => s ? UB.sol(F(k * x + d)) : ''))], 'center-cols');
    return { title: 'Wertetabelle', instr: 'Berechne die y-Werte.', body: mk(false), sol: mk(true) };
  } });
  const zeichnen = (n) => ({ type: 'fn', fn: (rng) => {
    const fs = M.uniq(n, () => ({ k: nz(rng, -2, 2) * rng.pick([1, 0.5]), d: R(rng, -3, 3) }), f => f.k + '/' + f.d);
    const mk = (s) => '<div class="mgrid c2">' + fs.map(f => '<div class="mi">' + fstr(f.k, f.d) + koord(f.k, f.d, s) + (s ? UB.sol('Punkte: (0 | ' + F(f.d) + '), (2 | ' + F(2 * f.k + f.d) + ')') : '') + '</div>').join('') + '</div>';
    return { title: 'Graphen zeichnen', instr: 'Zeichne den Graphen. Tipp: Starte bei d auf der y-Achse und geh mit k weiter.', body: mk(false), sol: mk(true) };
  } });
  const kd = (n) => task({
    title: 'Steigung und Achsenabschnitt', instr: 'Lies k und d ab.', n, cols: 2, w: 2.5,
    gen: (rng) => { const k = nz(rng, -5, 5) * rng.pick([1, 0.5]), d = R(rng, -9, 9); return { q: fstr(k, d) + ': k = {?}, d = {?}', a: [F(k), F(d)] }; }
  });
  const punkt = (n) => task({
    title: 'Liegt der Punkt auf dem Graphen?', instr: 'Setze ein und schreibe „ja“ oder „nein“.', n, cols: 1, w: 3,
    gen: (rng) => { const c = rng._aufG = rng._aufG || { j: 0, n: 0 }; let on = rng.int(2); if (c.j >= Math.ceil(n / 2)) on = 0; if (c.n >= Math.ceil(n / 2)) on = 1; on ? c.j++ : c.n++; const k = nz(rng, -3, 3), d = R(rng, -5, 5), x = R(rng, -4, 4); const y = k * x + d + (on ? 0 : nz(rng, -2, 2)); return { q: fstr(k, d) + ', P(' + F(x) + ' | ' + F(y) + '): {?}', a: on ? 'ja' : 'nein' }; }
  });
  UB.simple({
    id: 'm-funktionen', fach: 'mathe', title: 'Lineare Funktionen', area: 'variablen', klassen: [4], img: 'MiniHoS_Digital_Laptop-Sitzend',
    merk: 'Eine <b>lineare Funktion</b> hat die Form y = k · x + d. Der Graph ist eine Gerade. <b>d</b> (Achsenabschnitt): Dort schneidet die Gerade die y-Achse. <b>k</b> (Steigung): Geht man 1 nach rechts, geht man k nach oben (k > 0) oder nach unten (k < 0). Ein Punkt P(x | y) liegt auf dem Graphen, wenn beim Einsetzen eine wahre Aussage entsteht.',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst Wertetabellen für lineare Funktionen erstellen.', 'Du kannst k und d ablesen.'], tasks: [wertetab(), wertetab(), kd(6)] },
      2: { ichkann: ['Du kannst Graphen linearer Funktionen zeichnen.'], tasks: [zeichnen(4)] },
      3: { ichkann: ['Du kannst prüfen, ob ein Punkt auf einem Graphen liegt.'], tasks: [punkt(6), zeichnen(2)] }
    }
  });

  // ---------------------------------------------------------------- Prisma, Zylinder, Pyramide, Kegel
  const koerper = (n, kinds) => task({
    title: 'Volumen und Oberfläche', instr: 'Rechne mit π ≈ 3,14 und runde auf zwei Dezimalstellen.', n, cols: 1, w: 6,
    gen: (rng, level, i) => {
      const k = kinds[i % kinds.length];
      if (k === 'prisma') { const a = R(rng, 3, 12), b = R(rng, 3, 12), h = R(rng, 4, 20); return { q: 'Prisma mit rechtwinkelig-dreieckiger Grundfläche (Katheten ' + a + ' cm und ' + b + ' cm), Höhe ' + h + ' cm: V = {?}', a: F(a * b / 2 * h) + ' cm³' }; }
      if (k === 'zylinder') { const r = R(rng, 2, 12), h = R(rng, 3, 25); return { q: 'Zylinder r = ' + r + ' cm, h = ' + h + ' cm: V ≈ {?}, O ≈ {?}', a: [F2(r * r * PI * h) + ' cm³', F2(2 * r * r * PI + 2 * r * PI * h) + ' cm²'] }; }
      if (k === 'pyramide') { const a = R(rng, 3, 15), h = R(rng, 3, 20); return { q: 'Quadratische Pyramide a = ' + a + ' cm, h = ' + h + ' cm: V ≈ {?}', a: F2(a * a * h / 3) + ' cm³' }; }
      if (k === 'kugel') { const r = R(rng, 1, 12); return { q: 'Kugel r = ' + r + ' cm: V ≈ {?}, O ≈ {?}', a: [F2(4 / 3 * r * r * r * PI) + ' cm³', F2(4 * r * r * PI) + ' cm²'] }; }
      if (k === 'kegelO') { const r = R(rng, 2, 10), h = R(rng, 3, 20), s = Math.sqrt(r * r + h * h); return { q: 'Kegel r = ' + r + ' cm, h = ' + h + ' cm: Mantellinie s ≈ {?}, O ≈ {?}', a: [F2(s) + ' cm', F2(r * r * PI + r * PI * round(s, 2)) + ' cm²'] }; }
      const r = R(rng, 2, 10), h = R(rng, 3, 20); return { q: 'Kegel r = ' + r + ' cm, h = ' + h + ' cm: V ≈ {?}', a: F2(r * r * PI * h / 3) + ' cm³' };
    }
  });
  const TX_KO = [
    (r) => { const d = R(r, 6, 12), h = R(r, 10, 20); const V = (d / 2) ** 2 * PI * h; return { q: 'Eine zylinderförmige Dose hat einen Durchmesser von ' + d + ' cm und ist ' + h + ' cm hoch. Wie viel Liter passen hinein?', a: 'V = ' + F(d / 2) + '² · 3,14 · ' + h + ' ≈ ' + F2(V) + ' cm³ ≈ ' + F2(V / 1000) + ' l' }; },
    (r) => { const d = R(r, 2, 6), h = R(r, 5, 15) / 10; return { q: 'Ein kegelförmiger Sandhaufen hat einen Durchmesser von ' + d + ' m und ist ' + F(h) + ' m hoch. Wie viel m³ Sand sind es?', a: 'V = ' + F(d / 2) + '² · 3,14 · ' + F(h) + ' : 3 ≈ ' + F2((d / 2) ** 2 * PI * h / 3) + ' m³' }; },
    (r) => { const d = r.pick([22, 24, 6, 4]); const rr = d / 2; return { q: 'Ein kugelförmiger Ball hat einen Durchmesser von ' + d + ' cm. Wie viel Luft (in Liter) ist darin, wie groß ist seine Oberfläche?', a: 'V = 4/3 · ' + F(rr) + '³ · 3,14 ≈ ' + F2(4 / 3 * rr * rr * rr * PI) + ' cm³ ≈ ' + F2(4 / 3 * rr * rr * rr * PI / 1000) + ' l; O = 4 · ' + F(rr) + '² · 3,14 ≈ ' + F2(4 * rr * rr * PI) + ' cm²' }; },
    (r) => { const rr = R(r, 2, 5), h = R(r, 8, 15); return { q: 'Eine Eistüte ist kegelförmig (r = ' + rr + ' cm, h = ' + h + ' cm). Wie viel cm³ Eis passen hinein (ohne Haube)?', a: 'V = ' + rr + '² · 3,14 · ' + h + ' : 3 ≈ ' + F2(rr * rr * PI * h / 3) + ' cm³' }; }
  ];
  const textKo = (n) => task({ title: 'Sachaufgaben', instr: 'Schreibe die Formel, die Rechnung und das Ergebnis.', n, mode: 'lines', lines: 2, gen: (rng) => M.pickT(rng, TX_KO, 'TX_KO') });
  UB.simple({
    id: 'm-koerper2', fach: 'mathe', title: 'Zylinder, Kegel und Kugel', area: 'geometrie', klassen: [4], img: 'MiniHoS_Forschen_Lupe',
    merk: '<b>Drehzylinder</b>: V = r<sup>2</sup> · π · h, O = 2 · r<sup>2</sup> · π + 2 · r · π · h. <b>Drehkegel</b>: V = r<sup>2</sup> · π · h : 3; Mantellinie s = √(r<sup>2</sup> + h<sup>2</sup>); O = r<sup>2</sup> · π + r · π · s. <b>Kugel</b>: V = 4/3 · r<sup>3</sup> · π, O = 4 · r<sup>2</sup> · π. Zylinder und Kegel mit gleicher Grundfläche und Höhe: Der Kegel hat ein Drittel des Volumens. 1 dm³ = 1 l.',
    pools: {},
    levels: {
      1: { ichkann: ['Du berechnest Volumen und Oberfläche von Zylindern.'], tasks: [koerper(6, ['zylinder'])] },
      2: { ichkann: ['Du berechnest Volumen und Oberfläche von Kegel und Kugel.'], tasks: [koerper(6, ['kegel', 'kugel', 'kegelO'])] },
      3: { ichkann: ['Du löst Sachaufgaben zu Zylinder, Kegel und Kugel.'], tasks: [textKo(3), koerper(3, ['zylinder', 'kugel', 'kegelO'])] }
    }
  });
  // ================================================================ Stufe 4 · Profi
  const { L4, text } = M;
  const mixZ4 = (n) => task({
    title: 'Gemischte Aufgaben', instr: 'Klammern zuerst, dann Potenzen, dann Punkt vor Strich.', n, cols: 2, w: 3.5,
    gen: (rng) => {
      const a = nz(rng, -6, 6), b = nz(rng, -9, 9), c = nz(rng, -9, 9), d = nz(rng, 2, 5), k = rng.int(4);
      if (k === 0) return { q: (a < 0 ? '(' + F(a) + ')' : F(a)) + '<sup>2</sup> − ' + d + ' · ' + P(b), a: F(a * a - d * b) };
      if (k === 1) { const q = nz(rng, -9, 9), s = b - c === 0 ? 1 : b - c; return { q: F(q * s) + ' : [' + F(b) + ' − ' + P(c) + ']' + (s === b - c ? '' : ''), a: F(q), skip: s !== b - c }; }
      if (k === 2) return { q: '−' + d + ' · [' + F(b) + ' − (' + F(c) + ' + ' + P(a) + ')]', a: F(-d * (b - (c + a))) };
      return { q: (a < 0 ? '(' + F(a) + ')' : F(a)) + '<sup>3</sup> + ' + P(b) + ' · ' + P(c), a: F(a * a * a + b * c) };
    }
  });
  const TX_Z4 = [
    (r) => { const t1 = R(r, -18, -4), t2 = R(r, 3, 14), h = R(r, 4, 9); return { q: 'In der Früh hatte es ' + F(t1) + ' °C, zu Mittag ' + F(t2) + ' °C. Um wie viel Grad ist es pro Stunde wärmer geworden, wenn ' + h + ' Stunden vergangen sind? (auf eine Dezimalstelle runden)', a: F(t2) + ' − ' + P(t1) + ' = ' + (t2 - t1) + ' °C; ' + (t2 - t1) + ' : ' + h + ' ≈ ' + F(round((t2 - t1) / h, 1)) + ' °C pro Stunde' }; },
    (r) => { const k = R(r, -300, -50), e = R(r, 2, 6) * 50, a = R(r, 40, 90); return { q: 'Ein Konto steht bei ' + F(k) + ' €. Es werden ' + e + ' € eingezahlt, dann dreimal ' + a + ' € abgehoben. Wie hoch ist der Kontostand?', a: F(k) + ' + ' + e + ' − 3 · ' + a + ' = ' + F(k + e - 3 * a) + ' €' }; },
    (r) => { const tief = R(r, 8, 30), hoch = R(r, 120, 900); return { q: 'Ein Taucher ist ' + tief + ' m unter dem Meeresspiegel, eine Möwe fliegt ' + hoch + ' m darüber. Wie groß ist der Höhenunterschied?', a: hoch + ' − (−' + tief + ') = ' + (hoch + tief) + ' m' }; }
  ];
  L4('m-negative', ['Du rechnest mit ganzen Zahlen auch bei Klammern und Potenzen.', 'Du löst Sachaufgaben mit negativen Zahlen.'],
    [task(Object.assign({}, { title: 'Gemischte Aufgaben', instr: 'Klammern zuerst, dann Potenzen, dann Punkt vor Strich.', n: 8, cols: 2, w: 3.5, gen: (rng) => { let it; do { it = mixZ4(1).gen(rng); } while (it.skip); return it; } })),
     text('Sachaufgaben', 'Schreibe die Rechnung und einen Antwortsatz.', TX_Z4, 'z4', 3)]);

  const supE = (b, e) => sup(b, e < 0 ? '−' + -e : e);
  const potRech = (n) => task({
    title: 'Potenzregeln anwenden', instr: 'Vereinfache und berechne, wenn möglich.', n, cols: 2, w: 4,
    gen: (rng) => {
      const k = rng.int(4);
      if (k === 0) { const a = R(rng, 2, 6), b = R(rng, 2, 6), c = R(rng, 2, a + b - 1); return { q: sup(2, a) + ' · ' + sup(2, b) + ' : ' + sup(2, c), a: sup(2, a + b - c) + ' = ' + F(Math.pow(2, a + b - c)) }; }
      if (k === 1) { const a = R(rng, 2, 4), b = R(rng, 2, 3), c = R(rng, 1, 5); return { q: '(' + sup('x', a) + ')<sup>' + b + '</sup> · ' + sup('x', c), a: sup('x', a * b + c) }; }
      if (k === 2) { const a = -R(rng, 2, 6), b = R(rng, 3, 9); return { q: supE(10, a) + ' · ' + supE(10, b), a: supE(10, a + b) + ' = ' + F(Math.pow(10, a + b)) }; }
      const a = R(rng, 2, 9), b = R(rng, 2, 4); return { q: sup(a, b) + ' · ' + sup(a, 0) + ' + ' + sup(a, 1), a: sup(a, b) + ' + ' + a + ' = ' + F(Math.pow(a, b) + a) };
    }
  });
  const gkRech = (n) => task({
    title: 'Rechnen in Gleitkommadarstellung', instr: 'Gib das Ergebnis in Gleitkommadarstellung an.', n, cols: 1, w: 6,
    gen: (rng) => {
      const m1 = R(rng, 2, 4), m2 = R(rng, 2, 2), e1 = R(rng, 3, 8), e2 = R(rng, 2, 6);
      if (rng.int(2)) { const m = m1 * m2; return { q: '(' + m1 + ' · ' + sup(10, e1) + ') · (' + m2 + ' · ' + sup(10, e2) + ')', a: (m >= 10 ? F(m / 10) + ' · ' + sup(10, e1 + e2 + 1) : m + ' · ' + sup(10, e1 + e2)) }; }
      const q = R(rng, 2, 4), d = R(rng, 2, 2); return { q: '(' + q * d + ' · ' + sup(10, e1 + e2) + ') : (' + d + ' · ' + sup(10, e2) + ')', a: q + ' · ' + sup(10, e1) };
    }
  });
  const TX_POT4 = [
    (r) => { const j = R(r, 2, 9); return { q: 'Licht legt in einer Sekunde etwa 3 · ' + sup(10, 5) + ' km zurück. Wie weit kommt es in ' + j + ' · ' + sup(10, 2) + ' Sekunden?', a: '3 · ' + sup(10, 5) + ' · ' + j + ' · ' + sup(10, 2) + ' = ' + (3 * j >= 10 ? F(3 * j / 10) + ' · ' + sup(10, 8) : 3 * j + ' · ' + sup(10, 7)) + ' km' }; },
    (r) => { const n = R(r, 2, 6); return { q: 'Ein Bakterium teilt sich alle 20 Minuten. Wie viele Bakterien sind es nach ' + n + ' Stunden, wenn man mit einem beginnt?', a: sup(2, 3 * n) + ' = ' + F(Math.pow(2, 3 * n)) + ' Bakterien' }; },
    (r) => { const m = R(r, 2, 9), e = R(r, 6, 8); return { q: 'Ein Sandkorn wiegt etwa ' + m + ' · ' + supE(10, -4) + ' g. Wie viel wiegen ' + sup(10, e) + ' Sandkörner in kg?', a: m + ' · ' + supE(10, e - 4) + ' g = ' + F(m * Math.pow(10, e - 4) / 1000) + ' kg' }; }
  ];
  L4('m-potenzen', ['Du wendest die Potenzregeln auch bei negativen Hochzahlen an.', 'Du rechnest mit Zahlen in Gleitkommadarstellung.', 'Du löst Sachaufgaben mit großen und kleinen Zahlen.'],
    [potRech(6), gkRech(3), text('Sachaufgaben', 'Schreibe die Rechnung und das Ergebnis.', TX_POT4, 'pt4', 2)]);

  const v2 = (v) => v + '<sup>2</sup>';
  const zweiKl = (n) => task({
    title: 'Klammern auflösen und zusammenfassen', instr: 'Multipliziere aus und fasse zusammen.', n, cols: 2, w: 7,
    gen: (rng) => {
      const k = rng.int(2);
      if (k === 0) { const a = R(rng, 2, 6), b = nz(rng, -7, 7), c = R(rng, 2, 5); let d; do { d = nz(rng, -7, 7); } while (d === b); return { q: a + ' · (x' + (b < 0 ? ' − ' + -b : ' + ' + b) + ') − ' + c + ' · (x' + (d < 0 ? ' − ' + -d : ' + ' + d) + ')', a: term([[a - c, 'x'], [a * b - c * d, '']]) }; }
      const a = R(rng, 1, 4), b = nz(rng, -6, 6), c = R(rng, 1, 3), d = nz(rng, -6, 6);
      const A = (m, v) => (m === 1 ? '' : m) + v;
      return { q: '(' + A(a, 'x') + (b < 0 ? ' − ' + -b : ' + ' + b) + ') · (' + A(c, 'x') + (d < 0 ? ' − ' + -d : ' + ' + d) + ')', a: term([[a * c, v2('x')], [a * d + b * c, 'x'], [b * d, '']]) };
    }
  });
  const heraus2 = (n) => task({
    title: 'Herausheben mit Variablen', instr: 'Hebe den größten gemeinsamen Faktor (Zahl und Variable) heraus.', n, cols: 2, w: 6,
    gen: (rng) => { const k = R(rng, 2, 6); let a, b; do { a = R(rng, 1, 5); b = R(rng, 1, 7); } while (M.gcd(a, b) !== 1); return { q: term([[k * a, v2('x')], [k * b, 'x']]), a: k + 'x · (' + term([[a, 'x'], [b, '']]) + ')', key: k * a + 'xx' + k * b }; }
  });
  const binomR = (n) => task({
    title: 'Binomische Formeln rückwärts', instr: 'Schreibe als Quadrat oder als Produkt.', n, cols: 2, w: 6,
    gen: (rng) => {
      const b = R(rng, 1, 9), k = rng.int(3);
      if (k === 0) return { q: term([[1, v2('x')], [2 * b, 'x'], [b * b, '']]), a: '(x + ' + b + ')<sup>2</sup>' };
      if (k === 1) return { q: term([[1, v2('x')], [-2 * b, 'x'], [b * b, '']]), a: '(x − ' + b + ')<sup>2</sup>' };
      return { q: term([[1, v2('x')], [-b * b, '']]), a: '(x + ' + b + ') · (x − ' + b + ')' };
    }
  });
  L4('m-terme', ['Du multiplizierst zwei Klammern aus.', 'Du hebst Zahlen und Variablen heraus.', 'Du wendest die binomischen Formeln auch rückwärts an.'],
    [zweiKl(6), heraus2(4), binomR(6)]);

  const TX_PY4 = [
    (r) => { const a = R(r, 3, 12), b = R(r, 2, 8), c = R(r, 2, 8); const d = Math.sqrt(a * a + b * b + c * c); return { q: 'Ein Quader ist ' + a + ' cm lang, ' + b + ' cm breit und ' + c + ' cm hoch. Wie lang ist die Raumdiagonale?', a: 'Flächendiagonale: √(' + a + '² + ' + b + '²) ≈ ' + F2(Math.sqrt(a * a + b * b)) + ' cm; Raumdiagonale: √(' + a + '² + ' + b + '² + ' + c + '²) ≈ ' + F2(d) + ' cm' }; },
    (r) => { const a = R(r, 4, 16); return { q: 'Ein gleichseitiges Dreieck hat die Seitenlänge ' + a + ' cm. Wie hoch ist es? Wie groß ist seine Fläche?', a: 'h = √(' + a + '² − ' + F(a / 2) + '²) ≈ ' + F2(Math.sqrt(3) / 2 * a) + ' cm; A ≈ ' + F2(a * round(Math.sqrt(3) / 2 * a, 2) / 2) + ' cm²' }; },
    (r) => { const x1 = R(r, -4, 2), y1 = R(r, -3, 2), t = r.pick([[3, 4], [6, 8], [5, 12], [4, 3], [8, 6]]); const x2 = x1 + t[0], y2 = y1 + t[1]; return { q: 'Wie weit sind die Punkte A(' + F(x1) + ' | ' + F(y1) + ') und B(' + F(x2) + ' | ' + F(y2) + ') voneinander entfernt (1 Einheit = 1 cm)?', a: 'Δx = ' + t[0] + ', Δy = ' + t[1] + '; AB = √(' + t[0] + '² + ' + t[1] + '²) = ' + Math.sqrt(t[0] ** 2 + t[1] ** 2) + ' cm' }; },
    (r) => { const g = R(r, 6, 16) * 2, s = g / 2 + R(r, 2, 8); const h = Math.sqrt(s * s - g * g / 4); return { q: 'Ein Satteldach ist ' + g + ' m breit, die Dachschrägen sind je ' + s + ' m lang. Wie hoch ist der Dachgiebel?', a: 'h = √(' + s + '² − ' + g / 2 + '²) ≈ ' + F2(h) + ' m' }; }
  ];
  L4('m-pythagoras', ['Du berechnest Raumdiagonalen und Höhen mit dem pythagoräischen Lehrsatz.', 'Du berechnest Abstände im Koordinatensystem.'],
    [pyth(3, 'kathete'), text('Sachaufgaben', 'Fertige eine Skizze an und rechne. Runde auf zwei Dezimalstellen.', TX_PY4, 'py4', 3)]);

  const TX_KR4 = [
    (r) => { const R2 = R(r, 6, 15), r1 = R(r, 2, R2 - 2); return { q: 'Ein Kreisring hat den Außenradius ' + R2 + ' cm und den Innenradius ' + r1 + ' cm. Wie groß ist seine Fläche?', a: 'A = ' + R2 + '² · 3,14 − ' + r1 + '² · 3,14 = ' + F2((R2 * R2 - r1 * r1) * PI) + ' cm²' }; },
    (r) => { const d = r.pick([50, 56, 60, 66, 70]), km = R(r, 1, 5); const u = d * PI; return { q: 'Ein Fahrrad hat Räder mit ' + d + ' cm Durchmesser. Wie oft dreht sich ein Rad auf einer Strecke von ' + km + ' km?', a: 'u = ' + d + ' · 3,14 = ' + F2(u) + ' cm; ' + F(km * 100000) + ' : ' + F2(u) + ' ≈ ' + F(Math.round(km * 100000 / u)) + ' Umdrehungen' }; },
    (r) => { const a = R(r, 4, 20) * 2; return { q: 'In ein Quadrat mit der Seitenlänge ' + a + ' cm wird ein möglichst großer Kreis gezeichnet. Wie groß ist die Fläche, die vom Quadrat übrig bleibt?', a: a + '² − ' + a / 2 + '² · 3,14 = ' + a * a + ' − ' + F2(a * a / 4 * PI) + ' = ' + F2(a * a - a * a / 4 * PI) + ' cm²' }; },
    (r) => { const u = R(r, 40, 120); const rr = u / (2 * PI); return { q: 'Ein Baumstamm hat einen Umfang von ' + u + ' cm. Wie groß ist die Querschnittsfläche?', a: 'r = ' + u + ' : (2 · 3,14) ≈ ' + F2(rr) + ' cm; A ≈ ' + F2(round(rr, 2) ** 2 * PI) + ' cm²' }; }
  ];
  L4('m-kreis', ['Du berechnest Kreisringe und zusammengesetzte Flächen.', 'Du löst Sachaufgaben mit Umfang und Fläche.'],
    [kreisRueck(4), text('Sachaufgaben', 'Rechne mit π ≈ 3,14 und runde auf zwei Dezimalstellen.', TX_KR4, 'kr4', 3)]);

  const zinsR = (n) => task({
    title: 'Rückwärts rechnen', instr: 'Berechne die fehlende Größe (Zinsen für 1 Jahr).', n, cols: 1, w: 5,
    gen: (rng) => {
      const K = R(rng, 5, 80) * 100, p = rng.pick([0.5, 1, 1.5, 2, 2.5, 3, 4]), Z = round(K * p / 100, 2);
      return rng.int(2) ? { q: 'Kapital ' + F(K) + ' €, Zinsen ' + fmt(Z, 2) + ' € – Zinssatz: {?}', a: F(p) + ' %' } : { q: 'Zinssatz ' + F(p) + ' %, Zinsen ' + fmt(Z, 2) + ' € – Kapital: {?}', a: F(K) + ' €' };
    }
  });
  const TX_ZI4 = [
    (r) => { const K = R(r, 10, 50) * 100, p = r.pick([2, 3, 4]), y = R(r, 2, 4); let k = K; const rows = []; for (let i = 0; i < y; i++) { const z = round(k * p / 100 * 0.75, 2); k = round(k + z, 2); rows.push(fmt(k, 2)); } return { q: F(K) + ' € werden ' + y + ' Jahre lang mit ' + p + ' % verzinst. Von den Zinsen werden jedes Jahr 25 % KESt abgezogen. Wie hoch ist das Endkapital?', a: 'effektiv ' + F(p * 0.75) + ' % pro Jahr: ' + rows.join(' € → ') + ' €' }; },
    (r) => { const K = R(r, 20, 80) * 100, p1 = r.pick([2, 2.5, 3]), p2 = p1 + r.pick([0.5, 1]), g = R(r, 2, 6) * 5; const z1 = K * p1 / 100, z2 = K * p2 / 100 - g; return { q: 'Bank A bietet ' + F(p1) + ' % Zinsen, Bank B ' + F(p2) + ' %, verlangt aber ' + g + ' € Kontogebühr pro Jahr. Welche Bank ist für ' + F(K) + ' € (1 Jahr) besser?', a: 'A: ' + fmt(z1, 2) + ' €; B: ' + fmt(K * p2 / 100, 2) + ' − ' + g + ' = ' + fmt(z2, 2) + ' € – ' + (z1 > z2 ? 'Bank A' : z1 < z2 ? 'Bank B' : 'beide gleich') }; },
    (r) => { const K = R(r, 10, 40) * 100, p = r.pick([4, 5, 6, 8]), m = r.pick([3, 4, 6, 8, 9]); const Z = round(K * p / 100 * m / 12, 2); return { q: 'Für einen Kredit über ' + F(K) + ' € verlangt die Bank ' + p + ' % Zinsen pro Jahr. Der Kredit wird nach ' + m + ' Monaten mit Zinsen zurückgezahlt. Wie viel muss man zurückzahlen?', a: 'Z = ' + F(K) + ' · ' + p + ' : 100 · ' + m + ' : 12 = ' + fmt(Z, 2) + ' €; gesamt ' + fmt(K + Z, 2) + ' €' }; }
  ];
  L4('m-zinsen', ['Du berechnest Zinssatz und Kapital rückwärts.', 'Du rechnest Zinseszinsen mit KESt.', 'Du vergleichst Angebote und berechnest Kreditzinsen.'],
    [zinsR(4), text('Sachaufgaben', 'Schreibe die Rechnung und einen Antwortsatz. Runde auf Cent.', TX_ZI4, 'zi4', 3)]);

  const zweiP = (n) => task({
    title: 'Funktionsgleichung aus zwei Punkten', instr: 'Berechne k = (y₂ − y₁) : (x₂ − x₁), dann d.', n, cols: 1, w: 6,
    gen: (rng) => {
      const k = nz(rng, -3, 3) * rng.pick([1, 1, 0.5]), d = R(rng, -5, 5), x1 = R(rng, -4, 0), x2 = x1 + R(rng, 2, 5);
      return { q: 'A(' + F(x1) + ' | ' + F(k * x1 + d) + '), B(' + F(x2) + ' | ' + F(k * x2 + d) + '): {?}', a: fstr(k, d), key: k + '/' + d };
    }
  });
  const nullst = (n) => task({
    title: 'Schnittpunkt mit der x-Achse', instr: 'Setze y = 0 und löse nach x auf.', n, cols: 2, w: 5,
    gen: (rng) => { const k = nz(rng, -4, 4), x0 = R(rng, -5, 5); const d = -k * x0; return { q: fstr(k, d) + ': N({?} | 0)', a: F(x0), key: k + '/' + d }; }
  });
  const TX_F4 = [
    (r) => { const g = r.pick([3, 3.5, 4, 4.5]), p = r.pick([1.5, 1.8, 2, 2.2]), km = R(r, 4, 20); return { q: 'Ein Taxi verlangt ' + fmt(g, 2) + ' € Grundgebühr und ' + fmt(p, 2) + ' € pro km. Stelle die Funktionsgleichung auf. Wie viel kostet eine Fahrt über ' + km + ' km?', a: 'y = ' + F(p) + 'x + ' + F(g) + '; y = ' + F(p) + ' · ' + km + ' + ' + F(g) + ' = ' + fmt(round(p * km + g, 2), 2) + ' €' }; },
    (r) => { const g1 = R(r, 0, 4) * 5, k1 = R(r, 6, 9) * 0.5, k2 = k1 - r.pick([0.5, 1, 1.5]), x = R(r, 4, 20); const g2 = g1 + (k1 - k2) * x; return { q: 'Tarif A: ' + F(g1) + ' € Grundgebühr und ' + fmt(k1, 2) + ' € pro Stunde. Tarif B: ' + F(g2) + ' € Grundgebühr und ' + fmt(k2, 2) + ' € pro Stunde. Ab wie vielen Stunden ist Tarif B günstiger?', a: F(k1) + 'x + ' + F(g1) + ' = ' + F(k2) + 'x + ' + F(g2) + ' → x = ' + x + '; ab mehr als ' + x + ' Stunden ist B günstiger.' }; },
    (r) => { const v = R(r, 3, 9) * 10, t = R(r, 2, 5); return { q: 'Ein Tank enthält ' + v * t + ' l Wasser. Pro Minute fließen ' + v + ' l ab. Stelle die Funktionsgleichung auf. Wann ist der Tank leer?', a: 'y = −' + v + 'x + ' + v * t + '; 0 = −' + v + 'x + ' + v * t + ' → x = ' + t + ' Minuten' }; }
  ];
  L4('m-funktionen', ['Du stellst die Funktionsgleichung aus zwei Punkten auf.', 'Du berechnest den Schnittpunkt mit der x-Achse.', 'Du löst Sachaufgaben mit linearen Funktionen.'],
    [zweiP(4), nullst(4), text('Sachaufgaben', 'Stelle die Funktionsgleichung auf und rechne.', TX_F4, 'f4', 2)]);

  const TX_KO4 = [
    (r) => { const rr = R(r, 3, 10), h = R(r, 5, 20); const V = round(rr * rr * PI * h, 2); return { q: 'Ein Zylinder hat ein Volumen von ' + F2(V) + ' cm³ und einen Radius von ' + rr + ' cm. Wie hoch ist er?', a: 'h = ' + F2(V) + ' : (' + rr + '² · 3,14) = ' + h + ' cm' }; },
    (r) => { const rr = R(r, 2, 8); const V = round(4 / 3 * rr ** 3 * PI, 2); return { q: 'Eine Kugel hat ein Volumen von ' + F2(V) + ' cm³. Wie groß ist ihr Radius?', a: 'r = ∛(' + F2(V) + ' · 3 : 4 : 3,14) ≈ ' + rr + ' cm' }; },
    (r) => { const rr = R(r, 2, 6), h = R(r, 6, 15); const V = rr * rr * PI * h + 2 / 3 * rr ** 3 * PI; return { q: 'Ein Silo besteht aus einem Zylinder (r = ' + rr + ' m, h = ' + h + ' m) mit einer Halbkugel als Dach. Wie groß ist das Volumen?', a: 'V = ' + rr + '² · 3,14 · ' + h + ' + 2/3 · ' + rr + '³ · 3,14 ≈ ' + F2(V) + ' m³' }; },
    (r) => { const rr = R(r, 2, 6), h = R(r, 10, 40); const V = rr * rr * PI * h; return { q: 'Eine Eisenstange (Zylinder, r = ' + rr + ' mm, Länge ' + h + ' cm) hat die Dichte 7,8 g/cm³. Wie schwer ist sie?', a: 'V = ' + F(rr / 10) + '² · 3,14 · ' + h + ' ≈ ' + F2(V / 100) + ' cm³; m ≈ ' + F2(round(V / 100, 2) * 7.8) + ' g' }; }
  ];
  L4('m-koerper2', ['Du berechnest fehlende Maße aus dem Volumen.', 'Du berechnest zusammengesetzte Körper und Massen.'],
    [text('Sachaufgaben', 'Schreibe die Formel, die Rechnung und das Ergebnis. Rechne mit π ≈ 3,14.', TX_KO4, 'ko4', 4), koerper(2, ['kegelO', 'kugel'])]);


  // ================================================================ Mehr Sachaufgaben (Pool-Erweiterung)
  TX_PY.push(
    (r) => { const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); return { q: 'Eine Rampe überwindet ' + a + ' dm Höhe auf ' + b + ' dm waagrechter Länge. Wie lang ist die Rampe?', a: '√(' + a + '² + ' + b + '²) = ' + c + ' dm' }; },
    (r) => { const h = R(r, 10, 40), d = R(r, 10, 40); return { q: 'Ein Drachen fliegt ' + h + ' m hoch. Lena steht ' + d + ' m von der Stelle direkt unter dem Drachen entfernt. Wie lang ist die Schnur mindestens?', a: '√(' + h + '² + ' + d + '²) ≈ ' + F2(Math.sqrt(h * h + d * d)) + ' m' }; },
    (r) => { const [a, b, c] = r.pick([[6, 8, 10], [9, 12, 15], [5, 12, 13], [8, 15, 17], [12, 16, 20]]); return { q: 'Ein rechteckiges Tablet hat eine Bildschirmdiagonale von ' + c + ' cm und ist ' + b + ' cm breit. Wie hoch ist der Bildschirm?', a: '√(' + c + '² − ' + b + '²) = ' + a + ' cm' }; }
  );
  TX_KO.push(
    (r) => { const d = R(r, 10, 16) / 10, h = R(r, 25, 40) / 10; return { q: 'Eine Litfaßsäule (Zylinder) hat einen Durchmesser von ' + F(d) + ' m und ist ' + F(h) + ' m hoch. Wie viel m² Plakatfläche bietet der Mantel?', a: 'M = ' + F(d) + ' · 3,14 · ' + F(h) + ' ≈ ' + F2(d * PI * h) + ' m²' }; },
    (r) => { const rr = R(r, 2, 4), h = R(r, 8, 14); return { q: 'Eine kegelförmige Eiswaffel hat innen einen Radius von ' + rr + ' cm und ist ' + h + ' cm tief. Wie viel cm³ Eis passen hinein?', a: 'V = ' + rr + '² · 3,14 · ' + h + ' : 3 ≈ ' + F2(rr * rr * PI * h / 3) + ' cm³' }; },
    (r) => { const d = r.pick([20, 26, 30, 32, 40]), rr = d / 2; return { q: 'Ein Globus hat einen Durchmesser von ' + d + ' cm. Wie viel cm² Papier braucht man für die Weltkarte darauf?', a: 'O = 4 · ' + F(rr) + '² · 3,14 ≈ ' + F2(4 * rr * rr * PI) + ' cm²' }; }
  );
  TX_Z4.push(
    (r) => { const u = R(r, -4, -1), o = R(r, 5, 15); return { q: 'Ein Lift fährt vom Stockwerk ' + F(u) + ' (Tiefgarage) in den ' + o + '. Stock. Wie viele Stockwerke fährt er? Danach fährt er 7 Stockwerke nach unten. In welchem Stockwerk ist er jetzt?', a: o + ' − ' + P(u) + ' = ' + (o - u) + ' Stockwerke; ' + o + ' − 7 = ' + F(o - 7) }; },
    (r) => { const t = R(r, 2, 15), h = R(r, 4, 7) * 500; const T = t - 6 * h / 1000; return { q: 'Im Tal (auf etwa 0 m) hat es ' + t + ' °C. Pro 1 000 m Höhe wird es um 6 °C kälter. Welche Temperatur hat es auf einem ' + F(h) + ' m hohen Gipfel?', a: t + ' − 6 · ' + F(h / 1000) + ' = ' + F(T) + ' °C' }; },
    (r) => { const s = -R(r, 15, 40) * 10, a = R(r, 3, 6) * 10, b = R(r, 5, 12) * 5; return { q: 'Ein U-Boot befindet sich auf ' + F(s) + ' m. Es steigt dreimal um je ' + a + ' m und sinkt danach um ' + b + ' m. Wo befindet es sich jetzt?', a: F(s) + ' + 3 · ' + a + ' − ' + b + ' = ' + F(s + 3 * a - b) + ' m' }; }
  );
  TX_POT4.push(
    (r) => { const g = r.pick([16, 32, 64, 128]), m = r.pick([2, 4, 5, 8]); return { q: 'Ein Foto braucht etwa ' + m + ' · ' + sup(10, 6) + ' Byte Speicher. Wie viele Fotos passen auf eine Speicherkarte mit ' + g + ' GB (' + g + ' · ' + sup(10, 9) + ' Byte)?', a: g + ' · ' + sup(10, 9) + ' : (' + m + ' · ' + sup(10, 6) + ') = ' + F(g * 1000 / m) + ' Fotos' }; },
    () => ({ q: 'Die Sonne ist etwa 1,5 · ' + sup(10, 8) + ' km von der Erde entfernt. Licht legt in einer Sekunde 3 · ' + sup(10, 5) + ' km zurück. Wie lange braucht das Sonnenlicht zur Erde?', a: '1,5 · ' + sup(10, 8) + ' : (3 · ' + sup(10, 5) + ') = 0,5 · ' + sup(10, 3) + ' = 500 s ≈ 8 min 20 s' })
  );
  TX_PY4.push(
    (r) => { const a = R(r, 5, 30), b = R(r, 5, 30); return { q: 'Ein Schiff fährt ' + a + ' km nach Norden und dann ' + b + ' km nach Osten. Wie weit ist es jetzt (Luftlinie) vom Hafen entfernt?', a: '√(' + a + '² + ' + b + '²) ≈ ' + F2(Math.sqrt(a * a + b * b)) + ' km' }; },
    (r) => { const [x, h, s] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5]]); const c = R(r, 4, 12), a = c + 2 * x; return { q: 'Ein gleichschenkeliges Trapez hat die Grundlinien a = ' + a + ' cm und c = ' + c + ' cm, die Schenkel sind je ' + s + ' cm lang. Wie hoch ist es? Wie groß ist die Fläche?', a: '(' + a + ' − ' + c + ') : 2 = ' + x + '; h = √(' + s + '² − ' + x + '²) = ' + h + ' cm; A = (' + a + ' + ' + c + ') · ' + h + ' : 2 = ' + F((a + c) * h / 2) + ' cm²' }; }
  );
  TX_KR4.push(
    (r) => { const d1 = r.pick([24, 26, 28]), d2 = r.pick([34, 36, 40]); const a1 = 2 * (d1 / 2) ** 2 * PI, a2 = (d2 / 2) ** 2 * PI; return { q: 'Bekommt man mehr Pizza mit zwei kleinen Pizzen (Durchmesser ' + d1 + ' cm) oder mit einer großen (Durchmesser ' + d2 + ' cm)?', a: '2 · ' + F(d1 / 2) + '² · 3,14 ≈ ' + F2(a1) + ' cm²; ' + F(d2 / 2) + '² · 3,14 ≈ ' + F2(a2) + ' cm² – ' + (a1 > a2 ? 'mit den zwei kleinen' : 'mit der großen') }; },
    (r) => { const l = R(r, 70, 100), rr = R(r, 25, 40); return { q: 'Eine Laufbahn besteht aus zwei geraden Stücken (je ' + l + ' m) und zwei Halbkreisen mit dem Radius ' + rr + ' m. Wie lang ist eine Runde?', a: '2 · ' + l + ' + 2 · ' + rr + ' · 3,14 = ' + F2(2 * l + 2 * rr * PI) + ' m' }; }
  );
  TX_ZI4.push(
    (r) => { const p = r.pick([2, 2.5, 4, 5]), Z = R(r, 2, 20) * 10; return { q: 'Wie viel Geld muss man ein Jahr lang zu ' + F(p) + ' % anlegen, um ' + Z + ' € Zinsen zu bekommen (ohne KESt)?', a: 'K = ' + Z + ' · 100 : ' + F(p) + ' = ' + F(Z * 100 / p) + ' €' }; },
    (r) => { const K = R(r, 10, 60) * 100, p = r.pick([3, 4, 6]), t = r.pick([30, 60, 90, 120, 180]); const Z = K * p / 100 * t / 360; return { q: F(K) + ' € werden ' + t + ' Tage lang mit ' + p + ' % verzinst (Bankjahr mit 360 Tagen). Wie viele Zinsen gibt es?', a: 'Z = ' + F(K) + ' · ' + p + ' : 100 · ' + t + ' : 360 = ' + fmt(round(Z, 2), 2) + ' €' }; },
    (r) => { const p = r.pick([5, 6, 8, 10]); let k = 1, y = 0; while (k < 2) { k *= 1 + p / 100; y++; } return { q: 'Nach wie vielen Jahren hat sich ein Kapital bei ' + p + ' % Zinseszins (ohne KESt) mindestens verdoppelt?', a: 'Faktor ' + F(1 + p / 100) + ' pro Jahr: nach ' + y + ' Jahren ≈ ' + F2(Math.pow(1 + p / 100, y)) + '-fach – also nach ' + y + ' Jahren' }; }
  );
  TX_F4.push(
    (r) => { const g = R(r, 5, 15), k = r.pick([2, 2.5, 3]), x = R(r, 2, 10); return { q: 'Ein Handytarif kostet ' + g + ' € Grundgebühr im Monat und ' + fmt(k, 2) + ' € pro GB Daten. Stelle die Funktionsgleichung auf. Wie viel zahlt man bei ' + x + ' GB?', a: 'y = ' + F(k) + 'x + ' + g + '; y = ' + F(k) + ' · ' + x + ' + ' + g + ' = ' + fmt(round(k * x + g, 2), 2) + ' €' }; },
    (r) => { const c = R(r, 1, 3), t = R(r, 6, 12), h0 = c * t; return { q: 'Eine Kerze ist ' + h0 + ' cm hoch und brennt pro Stunde ' + c + ' cm ab. Stelle die Funktionsgleichung auf. Wie hoch ist sie nach 4 Stunden? Wann ist sie abgebrannt?', a: 'y = −' + c + 'x + ' + h0 + '; nach 4 h: ' + (h0 - 4 * c) + ' cm; abgebrannt nach ' + t + ' Stunden' }; },
    (r) => { const s = R(r, 1, 5) * 5, v = R(r, 2, 6), t = R(r, 5, 20); return { q: 'In einem Becken stehen ' + s + ' cm Wasser. Pro Minute steigt der Wasserstand um ' + v + ' cm. Stelle die Funktionsgleichung auf. Wann ist das Wasser ' + (s + v * t) + ' cm hoch?', a: 'y = ' + v + 'x + ' + s + '; ' + (s + v * t) + ' = ' + v + 'x + ' + s + ' → x = ' + t + ' Minuten' }; }
  );
  TX_KO4.push(
    (r) => { const d = r.pick([6, 6.6, 7]), h = R(r, 10, 16); const V = (d / 2) ** 2 * PI * h; return { q: 'Eine zylinderförmige Dose hat innen einen Durchmesser von ' + F(d) + ' cm und fasst ' + F2(V) + ' ml. Wie hoch ist sie innen?', a: 'h = ' + F2(V) + ' : (' + F(d / 2) + '² · 3,14) ≈ ' + h + ' cm' }; },
    (r) => { const rr = R(r, 2, 10); const O = round(4 * rr * rr * PI, 2); return { q: 'Eine Kugel hat eine Oberfläche von ' + F2(O) + ' cm². Wie groß ist ihr Radius? Wie groß ist ihr Volumen?', a: 'r = √(' + F2(O) + ' : (4 · 3,14)) = ' + rr + ' cm; V = 4/3 · ' + rr + '³ · 3,14 ≈ ' + F2(4 / 3 * rr ** 3 * PI) + ' cm³' }; }
  );
})();
