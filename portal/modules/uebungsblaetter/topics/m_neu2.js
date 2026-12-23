/* Mathematik – neue Themen: Kopfrechnen (1.–4.), Rationale Zahlen (3.), Weg, Zeit, Geschwindigkeit (3./4.).
   Alle Aufgaben und Lösungen werden berechnet. */
(function () {
  const M = UB.M, { R, fmt, round, task, frac, fracR, gcd, lcm } = M;
  const { sol, blank, table, esc } = UB;
  const F = (x) => fmt(round(x, 6)), Fr = (x) => fmt(round(x, 2));
  const P = (x) => x < 0 ? '(' + F(x) + ')' : F(x);
  const pick = (rng, a) => a[rng.int(a.length)];
  const nz = (rng, a, b) => { let x = 0; while (x === 0) x = R(rng, a, b); return x; };
  const nz2 = (rng, m) => (rng.int(2) ? 1 : -1) * R(rng, 2, m);
  const noCard = (t) => { t.gen = null; return t; };
  const EUR = (x) => fmt(x, Number.isInteger(round(x, 2)) ? 0 : 2) + ' €';
  const stimmt = (n, cols, w, gen) => noCard(task({ title: 'Stimmt das?', instr: 'Rechne nach. Schreibe „richtig“ oder verbessere das Ergebnis.', n, cols, w,
    gen: (rng, lv, i) => { let g = gen(rng); const f = M.falsch(rng, i, 'st'); for (let t = 0; f && g[1] === g[2] && t < 15; t++) g = gen(rng); const [q, ok, bad] = g, show = f && bad !== ok ? bad : ok; return { q: q + ' = ' + show + ' &nbsp;{?}', a: show === ok ? 'richtig' : 'falsch: ' + ok, key: q }; } }));
  // eigene Aufgabe mit Tabelle o. Ä.: f(rng, zeigeLösung, zufallswerte)
  const own = (title, instr, make, draw) => ({ type: 'fn', fn: (rng) => { const d = make(rng); return { title, instr, body: draw(d, false), sol: draw(d, true) }; } });

  // ================================================================ Kopfrechnen
  const mal = (n, max) => task({ title: 'Einmaleins', instr: 'Rechne im Kopf.', n, cols: 4, w: 2.4,
    gen: (rng) => { const a = R(rng, 3, 10), b = R(rng, 3, max || 10), k = rng.int(4); return k === 0 ? { q: a + ' · ' + b, a: F(a * b) } : k === 1 ? { q: F(a * b) + ' : ' + a, a: F(b) } : k === 2 ? { q: a + ' · {?} = ' + F(a * b), a: F(b) } : { q: '{?} · ' + b + ' = ' + F(a * b), a: F(a) }; } });
  const pm = (n) => task({ title: 'Plus, Minus und Ergänzen', instr: 'Rechne im Kopf.', n, cols: 4, w: 2.6,
    gen: (rng) => { if (rng.int(3) === 0) { const z = pick(rng, [100, 100, 1000]), x = z === 100 ? R(rng, 11, 94) : R(rng, 11, 97) * 10; return { q: F(x) + ' + {?} = ' + F(z), a: F(z - x) }; } const a = R(rng, 14, 88), b = R(rng, 6, 69); if (rng.int(2)) return { q: a + ' + ' + b, a: F(a + b) }; const s = a + b; return { q: F(s) + ' − ' + b, a: F(a) }; } });
  const kette = (n, lv) => noCard(task({ title: 'Kettenrechnung', instr: 'Rechne Schritt für Schritt im Kopf.', n, cols: 1, w: 3.6,
    gen: (rng) => {
      let x = R(rng, 3, 9) * (lv > 2 ? 10 : 1), q = '<b>' + F(x) + '</b>', a = [];
      const seq = lv === 1 ? ['·', '+', ':', '−', '·'] : ['·', '−', ':', '+', '%'];
      seq.forEach(op => {
        let t;
        if (op === '·') { const b = R(rng, 2, x > 20 && lv < 3 ? 4 : 8); t = '· ' + b; x *= b; }
        else if (op === '+') { const d = R(rng, 2, 9); const m = lv === 1 ? pick(rng, [2, 3, 4, 5]) : 0; let b = d; if (m) { b = m - x % m; if (b < 3) b += m; } else b = d * 5; t = '+ ' + b; x += b; me = m; }
        else if (op === '−') { let b = R(rng, 2, 9); if (lv > 1) { const m = pick(rng, [2, 3, 4, 5]); b = x % m + m; me = m; } if (b >= x) b = x - 1; t = '− ' + b; x -= b; }
        else if (op === ':') { t = ': ' + me; x /= me; }
        else { x % 2 === 0 ? (t = 'die Hälfte', x /= 2) : (t = 'das Doppelte', x *= 2); }
        q += ' <span class="ko"><i>' + t + '</i>⟶</span> {?}'; a.push(F(x));
      });
      return { q, a, key: q };
    } }));
  let me = 2;
  const tabelle = (nr, zr, sp, instr) => own('Rechentabelle', instr || 'Multipliziere die Zahlen am Rand.', (rng) => ({ z: rng.sample(zr, nr), s: rng.sample(sp, 6) }),
    (d, s) => table(['·'].concat(d.s.map(x => F(x))), d.z.map(z => ['<b>' + F(z) + '</b>'].concat(d.s.map(x => s ? sol(F(z * x)) : ''))), 'rt'));
  // Zahlenmauer: jeder Stein ist die Summe der beiden darunter; given = sichtbare Steine
  const mauer = (n, lv) => own('Zahlenmauer', 'Jeder Stein ist die Summe der beiden Steine darunter.', (rng) => M.uniq(n, () => {
    const b = [0, 0, 0, 0].map(() => lv === 1 ? R(rng, 3, 25) : R(rng, 11, 60)); const rows = [b]; while (rows[0].length > 1) { const r = rows[0]; rows.unshift(r.slice(1).map((x, i) => x + r[i])); }
    const muster = lv === 1 ? [['3,0', '3,1', '3,2', '3,3'], ['3,0', '3,1', '2,1', '3,3'], ['2,0', '3,1', '2,1', '3,3']] : [['0,0', '1,0', '2,0', '3,0'], ['0,0', '1,1', '2,1', '3,1'], ['1,0', '1,1', '2,1', '3,0']];
    return { rows, show: pick(rng, muster) };
  }, x => x.rows[3].join()), (d, s) => '<div class="mauern">' + d.map(m => '<div class="mauer">' + m.rows.map((r, i) => '<div>' + r.map((x, j) => '<span>' + (m.show.includes(i + ',' + j) ? F(x) : s ? sol(F(x)) : '') + '</span>').join('') + '</div>').join('') + '</div>').join('') + '</div>');
  const zehner = (n, dez) => task({ title: 'Mal und durch 10, 100, 1000', instr: '', n, cols: 3, w: 3.6,
    gen: (rng) => { const z = pick(rng, [10, 100, 1000]), a = dez ? round(R(rng, 11, 999) / pick(rng, [10, 100]), 2) : R(rng, 12, 99); if (rng.int(2)) return { q: F(a) + ' · ' + F(z), a: F(a * z) }; return dez ? { q: F(a) + ' : ' + F(z), a: F(a / z) } : { q: F(a * z) + ' : ' + F(z), a: F(a) }; } });
  const quadrat = (n) => task({ title: 'Quadratzahlen', instr: 'Diese Zahlen solltest du auswendig können.', n, cols: 4, w: 2.6,
    gen: (rng) => { const a = R(rng, 4, 20); return rng.int(2) ? { q: a + '²', a: F(a * a), key: 'q' + a } : { q: '{?}² = ' + F(a * a), a: F(a), key: 'q' + a }; } });
  const vorteil = (n, lv) => noCard(task({ title: 'Rechne geschickt', instr: 'Suche einen Rechenvorteil, z. B. 4 · 25 = 100 oder 99 = 100 − 1.', n, cols: 2, w: 3.6,
    gen: (rng) => {
      const k = rng.int(6), a = R(rng, 6, 39);
      if (k === 0) return { q: '4 · ' + a + ' · 25', a: F(a * 100) };
      if (k === 1) return { q: '5 · ' + a + ' · 2', a: F(a * 10) };
      if (k === 2) { const c = pick(rng, [99, 98, 101, 102]); const b = R(rng, 3, 9); return { q: b + ' · ' + c, a: F(b * c) }; }
      if (k === 3) { const x = R(rng, 12, 88), y = R(rng, 21, 79); return { q: x + ' + ' + y + ' + ' + (100 - x), a: F(100 + y) }; }
      if (k === 4) { const b = R(rng, 3, 19), c = R(rng, 1, 9); return { q: b + ' · ' + (10 - c) + ' + ' + b + ' · ' + c, a: F(b * 10) }; }
      const x = R(rng, 24, 96) * 10 + R(rng, 1, 9), y = pick(rng, [99, 198, 299]); return { q: F(x) + ' + ' + y, a: F(x + y) };
    } }));
  const ueberschlag = (n, lv) => noCard(task({ title: 'Welches Ergebnis stimmt?', instr: 'Überschlage im Kopf. Schreibe das richtige Ergebnis auf.', n, cols: 1, w: 5,
    gen: (rng) => {
      let a = R(rng, 21, 98), b = R(rng, 11, 79), v;
      if (lv > 2) { a = a / 10; b = b / 10; if (Number.isInteger(a)) a += 0.1; if (Number.isInteger(b)) b += 0.3; }
      a = round(a, 1); b = round(b, 1); v = round(a * b, 4);
      const o = rng.shuffle([v, round(v / 10, 5), round(v * 10, 4)]);
      return { q: F(a) + ' · ' + F(b) + ' &nbsp;&nbsp;→&nbsp;&nbsp; ' + o.map(F).join(' &nbsp;oder&nbsp; ') + ' ? &nbsp; {?}', a: F(v), key: 'u' + a + b };
    } }));
  const dezKopf = (n) => task({ title: 'Dezimalzahlen im Kopf', instr: '', n, cols: 3, w: 3,
    gen: (rng) => { const k = rng.int(4), a = R(rng, 2, 98) / 10, b = R(rng, 2, 98) / 10; if (k === 0) return { q: F(a) + ' + ' + F(b), a: F(a + b) }; if (k === 1) { const s = round(a + b, 1); return { q: F(s) + ' − ' + F(a), a: F(b) }; } const c = R(rng, 2, 9), d = R(rng, 2, 12) / 10; return k === 2 ? { q: F(d) + ' · ' + c, a: F(c * d) } : { q: F(c * d) + ' : ' + c, a: F(d) }; } });
  const BR = [['1/2', 50], ['1/4', 25], ['3/4', 75], ['1/5', 20], ['2/5', 40], ['3/5', 60], ['4/5', 80], ['1/10', 10], ['3/10', 30], ['7/10', 70], ['9/10', 90], ['1/20', 5], ['1/100', 1], ['1/8', 12.5], ['1/1', 100], ['3/20', 15], ['7/20', 35], ['1/25', 4], ['3/25', 12], ['1/50', 2]];
  const bruchpro = (rows) => own('Bruch, Dezimalzahl, Prozent', 'Ergänze die Tabelle.', (rng) => rng.fresh(BR, rows, x => x[0]).map(x => ({ x, g: rng.int(3) })),
    (d, s) => table(['Bruch', 'Dezimalzahl', 'Prozent'], d.map(({ x, g }) => { const c = [frac(...x[0].split('/')), F(x[1] / 100), F(x[1]) + ' %']; return c.map((t, i) => i === g ? t : s ? sol(t) : ''); }), 'rt'));
  const proKopf = (n, lv) => task({ title: 'Prozente im Kopf', instr: lv > 3 ? 'Erhöhe oder vermindere im Kopf.' : 'Denk an Brüche: 25 % ist ein Viertel.', n, cols: lv > 3 ? 2 : 3, w: 3.2,
    gen: (rng) => {
      const [p, m] = pick(rng, [[10, 10], [20, 5], [25, 4], [50, 2], [5, 20], [75, 4], [1, 100], [30, 10]]); const g = m * R(rng, 2, m > 20 ? 9 : m > 5 ? 24 : 40) * (m < 10 ? pick(rng, [1, 2]) : 1), w = g * p / 100;
      if (lv < 4) return { q: p + ' % von ' + F(g), a: F(w) };
      return rng.int(2) ? { q: F(g) + ' € um ' + p + ' % teurer: {?}', a: EUR(g + w) } : { q: F(g) + ' € um ' + p + ' % billiger: {?}', a: EUR(g - w) };
    } });
  const wurz = (n) => task({ title: 'Quadrate und Wurzeln', instr: '', n, cols: 4, w: 2.6,
    gen: (rng) => { const a = R(rng, 5, 20), k = rng.int(4); return k === 0 ? { q: a + '²', a: F(a * a) } : k === 1 ? { q: '√' + F(a * a), a: F(a) } : k === 2 ? { q: F(a / 10) + '²', a: F(a * a / 100) } : { q: F(a * 10) + '²', a: F(a * a * 100) }; } });
  const binom = (n) => noCard(task({ title: 'Trick mit der binomischen Formel', instr: '(a + b) · (a − b) = a² − b², also 21 · 19 = 20² − 1² = 399', n, cols: 2, w: 3.6,
    gen: (rng) => { const a = pick(rng, [20, 30, 40, 50, 60, 70, 80, 90, 100]), b = R(rng, 1, 3); return { q: (a + b) + ' · ' + (a - b) + ' = ' + a + '² − ' + b + '² = {?}', a: F(a * a - b * b) }; } }));
  const kopfText = [
    (rng) => { const a = R(rng, 3, 9), p = R(rng, 2, 9) * 10 - 1; return { q: a + ' Hefte kosten je ' + F(p / 100) + ' €. Wie rechnest du geschickt? Wie viel kosten sie zusammen?', a: a + ' · ' + F((p + 1) / 100) + ' € − ' + a + ' Cent = ' + fmt(a * p / 100, 2) + ' €' }; },
    (rng) => { const s = R(rng, 12, 29), b = R(rng, 3, 9); return { q: 'In ' + b + ' Bussen sitzen je ' + s + ' Kinder. Wie viele Kinder sind es?', a: b + ' · ' + s + ' = ' + F(b * s) + ' Kinder' }; },
    (rng) => { const p = R(rng, 21, 89) / 10, g = p < 5 ? 5 : 10; return { q: 'Du zahlst ' + fmt(p, 2) + ' € mit einem ' + g + '-€-Schein. Wie viel bekommst du zurück?', a: fmt(g - p, 2) + ' €' }; },
    (rng) => { const z = R(rng, 3, 9), t = R(rng, 4, 12); return { q: 'Eine Folge dauert ' + (z * 5) + ' Minuten. Wie lange dauern ' + t + ' Folgen (in Stunden und Minuten)?', a: hm(z * 5 * t) }; },
    (rng) => { const p = pick(rng, [10, 20, 25, 50]), g = R(rng, 2, 12) * 20; return { q: 'Ein Paar Schuhe kostet ' + g + ' €. Es gibt ' + p + ' % Rabatt. Wie viel kosten die Schuhe jetzt?', a: g + ' € − ' + EUR(g * p / 100) + ' = ' + EUR(g - g * p / 100) }; },
    (rng) => { const n = pick(rng, [4, 5, 8, 10]), s = R(rng, 12, 45); return { q: n + ' Freunde teilen sich eine Rechnung von ' + F(n * s) + ' €. Wie viel zahlt jeder?', a: F(n * s) + ' € : ' + n + ' = ' + s + ' €' }; }
  ];
  const hm = (min) => { min = Math.round(min); const h = Math.floor(min / 60), m = min % 60; return h && m ? h + ' h ' + m + ' min' : h ? h + ' h' : m + ' min'; };
  const kText = (n, from, to) => noCard(task({ title: 'Schnell im Alltag', instr: 'Löse im Kopf. Schreibe das Ergebnis auf.', n, mode: 'lines', lines: 1, gen: (rng) => { const k = from + rng.int(to - from); return Object.assign(kopfText[k](rng), { key: 'kt' + k }); } }));

  UB.simple({
    id: 'm-kopfrechnen', fach: 'mathe', title: 'Kopfrechnen', area: 'zahlen', klassen: [1, 2, 3, 4], img: 'MiniHoS_Erklaeren_Idee-Gluehbirne',
    merk: '<b>Rechenvorteile nützen:</b> Zahlen tauschen und günstig zusammenfassen: 4 · 17 · 25 = 100 · 17. <b>Zerlegen:</b> 7 · 23 = 7 · 20 + 7 · 3. <b>Runde Zahl suchen:</b> 6 · 99 = 6 · 100 − 6; 347 + 98 = 347 + 100 − 2. <b>Prozente als Brüche:</b> 50 % = Hälfte, 25 % = Viertel, 10 % = Zehntel. <b>Üben:</b> lieber jeden Tag fünf Minuten als einmal eine Stunde.',
    pools: {},
    levels: {
      1: { ichkann: ['Du kannst das kleine Einmaleins auswendig.', 'Du addierst und subtrahierst im Kopf.'], tasks: [mal(12), pm(8), tabelle(4, [3, 4, 6, 7, 8, 9], [2, 3, 4, 5, 6, 7, 8, 9]), mauer(3, 1), kette(2, 1)] },
      2: { ichkann: ['Du nützt Rechenvorteile.', 'Du kannst Quadratzahlen auswendig.', 'Du überschlägst Ergebnisse.'], tasks: [vorteil(8, 2), quadrat(8), zehner(6), mauer(3, 2), ueberschlag(3, 2)] },
      3: { ichkann: ['Du rechnest mit Dezimalzahlen im Kopf.', 'Du kennst wichtige Brüche als Prozent.'], tasks: [dezKopf(9), bruchpro(5), proKopf(6, 3), ueberschlag(3, 3), kText(1, 0, 6)] },
      4: { ichkann: ['Du rechnest mit Prozenten im Kopf.', 'Du verwendest Rechentricks.'], tasks: [kette(3, 3), wurz(8), proKopf(6, 4), binom(4), kText(2, 2, 6)] }
    }
  });

  // ================================================================ Rationale Zahlen
  const strahl = own('Zahlengerade', 'Welche Zahlen sind markiert?', (rng) => {
    const step = pick(rng, [0.1, 0.5, 0.2, 0.25]), start = -step * R(rng, 9, 15), pos = rng.sample([2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 18], 5).sort((a, b) => a - b);
    return { step, start, pos };
  }, (d, s) => { const L = 'ABCDE'; return M.numberLine(round(d.start, 4), d.step, 20, { labelEvery: 5, arrows: d.pos.map((p, i) => ({ v: d.start + p * d.step, t: L[i] })) }) +
    '<div class="mgrid c5">' + d.pos.map((p, i) => '<div class="mi">' + L[i] + ' = ' + (s ? sol(F(d.start + p * d.step)) : blank(3)) + '</div>').join('') + '</div>'; });
  const zufR = (rng) => rng.int(3) === 0 ? nz(rng, -20, 20) : round(nz(rng, -99, 99) / 10, 1);
  const betrag = (rows) => own('Gegenzahl und Betrag', 'Ergänze. Der Betrag ist der Abstand von 0.', (rng) => { const a = M.uniq(rows * 2, () => zufR(rng), x => Math.abs(x)); return Array.from({ length: rows }, (_, i) => a.slice(i * 2, i * 2 + 2)); },
    (d, s) => table(['Zahl', 'Gegenzahl', 'Betrag', 'Zahl', 'Gegenzahl', 'Betrag'], d.map(r => r.flatMap(x => [F(x), s ? sol(F(-x)) : '', s ? sol('|' + F(x) + '| = ' + F(Math.abs(x))) : ''])), 'rt'));
  const vglR = (n) => task({ title: 'Vergleichen', instr: 'Setze < oder > ein.', n, cols: 4, w: 1.6,
    gen: (rng) => { const a = round(nz(rng, -60, 60) / 10, 1); let b = rng.int(2) ? round(a + nz(rng, -12, 12) / 100, 2) : round(nz(rng, -60, 60) / 10, 1); if (a === b) b = -a; return { q: F(a) + ' {?} ' + F(b), a: a > b ? '>' : '<' }; } });
  const ordne = (n) => noCard(task({ title: 'Ordnen', instr: 'Ordne von der kleinsten zur größten Zahl.', n, mode: 'lines', lines: 1,
    gen: (rng) => { const b = nz(rng, -5, 5), l = M.uniq(5, () => round(b + R(rng, -30, 30) / pick(rng, [10, 100, 4]), 2), x => x); return { q: l.map(F).join(' &nbsp;|&nbsp; '), a: l.slice().sort((x, y) => x - y).map(F).join(' &lt; ') }; } }));
  const addR = (n, lv) => task({ title: 'Addieren und Subtrahieren', instr: 'Achte auf die Vorzeichen.', n, cols: 3, w: 3.2,
    gen: (rng) => { const d = lv > 1 ? 10 : 2, a = round(nz(rng, -12 * d, 12 * d) / d, 1), b = round(nz(rng, -12 * d, 12 * d) / d, 1); return rng.int(2) ? { q: F(a) + ' + ' + P(b), a: F(a + b) } : { q: F(a) + ' − ' + P(b), a: F(a - b) }; } });
  const fz = (z, n) => (z < 0 ? M.MINUS : '') + (Math.abs(z) % n === 0 ? F(Math.abs(z) / n) : fracR(Math.abs(z), n));
  const fzU = (z, n) => (z < 0 ? M.MINUS : '') + frac(Math.abs(z), n);
  const kl = (z, n) => z < 0 ? '(' + fzU(z, n) + ')' : fzU(z, n);
  const zae = (rng, n) => { let z; do { z = nz(rng, -(2 * n - 1), 2 * n - 1); } while (gcd(z, n) > 1); return z; };
  const addBr = (n) => noCard(task({ title: 'Mit Brüchen', instr: 'Kürze das Ergebnis, wenn möglich.', n, cols: 3, w: 3.6,
    gen: (rng) => { const m = pick(rng, [2, 3, 4, 5, 6]), k = pick(rng, m === 5 ? [5, 10] : [m, m * 2]); const a = zae(rng, m), b = zae(rng, k); const g = lcm(m, k), plus = rng.int(2); const z = a * g / m + (plus ? 1 : -1) * b * g / k; return { q: fzU(a, m) + (plus ? ' + ' : ' − ') + kl(b, k), a: fz(z, g), key: [a, m, b, k, plus].join() }; } }));
  const mulR = (n) => task({ title: 'Multiplizieren und Dividieren', instr: 'Gleiche Vorzeichen: plus. Verschiedene Vorzeichen: minus.', n, cols: 3, w: 3.2,
    gen: (rng) => { const a = round(nz(rng, -25, 25) / 10, 1), b = nz2(rng, 9); return rng.int(2) ? { q: F(a) + ' · ' + P(b), a: F(a * b) } : { q: F(a * b) + ' : ' + P(b), a: F(a) }; } });
  const mulBr = (n) => noCard(task({ title: 'Brüche multiplizieren und dividieren', instr: 'Kürze das Ergebnis.', n, cols: 3, w: 3.6,
    gen: (rng) => { const m = pick(rng, [2, 3, 4, 5, 6]), k = pick(rng, [2, 3, 4, 5, 7]), a = zae(rng, m), b = zae(rng, k), mal2 = rng.int(2); const z = mal2 ? a * b : a * k * Math.sign(b), g = mal2 ? m * k : m * Math.abs(b); return { q: fzU(a, m) + (mal2 ? ' · ' : ' : ') + kl(b, k), a: fz(z, g), key: [a, m, b, k, mal2].join() }; } }));
  const vz = (n) => task({ title: 'Nur das Vorzeichen', instr: 'Ist das Ergebnis positiv (+) oder negativ (−)? Du musst nicht rechnen.', n, cols: 3, w: 1.6,
    gen: (rng) => { const l = Array.from({ length: R(rng, 2, 4) }, () => nz2(rng, 9)); return { q: l.map((x, i) => i ? P(x) : F(x)).join(' · ') + ' &nbsp;{?}', a: l.filter(x => x < 0).length % 2 ? '−' : '+' }; } });
  const mixR = (n) => noCard(task({ title: 'Rechenregeln', instr: 'Klammer vor Punkt vor Strich.', n, cols: 2, w: 3.4,
    gen: (rng) => { const h = () => round(nz(rng, -16, 16) / 2, 1), a = h(), b = nz2(rng, 6), c = h(), k = rng.int(4); if (k === 0) return { q: F(a) + ' · ' + P(b) + ' + ' + P(c), a: F(a * b + c) }; if (k === 1) return { q: F(c) + ' − ' + P(a) + ' · ' + P(b), a: F(c - a * b) }; if (k === 2) return { q: '(' + F(a) + ' − ' + P(c) + ') · ' + P(b), a: F((a - c) * b) }; return { q: F(round(a * b, 1)) + ' : ' + P(b) + ' + ' + P(c), a: F(a + c) }; } }));
  const ratText = [
    (rng) => { const a = -R(rng, 20, 90) * 5, b = R(rng, 30, 120) * 5, c = R(rng, 10, 60) * 5; return { q: 'Kontostand: ' + F(a) + ' €. Es kommen ' + F(b) + ' € auf das Konto, danach werden ' + F(c) + ' € abgebucht. Berechne den neuen Kontostand.', a: F(a) + ' + ' + F(b) + ' − ' + F(c) + ' = ' + F(a + b - c) + ' €' }; },
    (rng) => { const a = R(rng, -98, -11) / 10, b = R(rng, 12, 89) / 10; return { q: 'In der Nacht hatte es ' + F(a) + ' °C, zu Mittag ' + F(b) + ' °C. Um wie viel Grad ist es wärmer geworden?', a: F(b) + ' − (' + F(a) + ') = ' + F(b - a) + ' °C' }; },
    (rng) => { const l = M.uniq(4, () => R(rng, -80, 40) / 10, x => x); const s = l.reduce((x, y) => x + y, 0); let e = 0; const t = round(s, 1); if (round(t * 10, 0) % 4) { e = ((round(t * 10, 0) % 4) + 4) % 4; l[3] = round(l[3] - e / 10, 1); } const su = l.reduce((x, y) => x + y, 0); return { q: 'Temperaturen an vier Tagen: ' + l.map(x => F(x) + ' °C').join('; ') + '. Berechne die Durchschnittstemperatur.', a: F(su) + ' : 4 = ' + F(su / 4) + ' °C' }; },
    (rng) => { const h = R(rng, 3, 9), w = pick(rng, [1.5, 2.5, 3.5, 4.5]), t = -Math.ceil(h * w) - R(rng, 3, 15); return { q: 'Ein Taucher ist in ' + F(t) + ' m Tiefe. Er steigt ' + h + ' Minuten lang um je ' + F(w) + ' m pro Minute auf. In welcher Tiefe ist er dann?', a: F(t) + ' + ' + h + ' · ' + F(w) + ' = ' + F(t + h * w) + ' m' }; },
    (rng) => { const x = nz(rng, -12, 12), a = pick(rng, [2, 3, 4, 5, -2, -3]), b = nz(rng, -9, 9); return { q: 'Ich denke mir eine Zahl. Ich multipliziere sie mit ' + F(a) + ' und addiere ' + F(b) + '. Das Ergebnis ist ' + F(a * x + b) + '. Wie heißt die Zahl?', a: '(' + F(a * x + b) + ' − ' + P(b) + ') : ' + P(a) + ' = ' + F(x) }; },
    (rng) => { const r = R(rng, 5, 9), f = R(rng, 2, 6), pr = pick(rng, [2, 3, 4]), mi = pick(rng, [0.5, 1, 1.5]); return { q: 'Quiz: Jede richtige Antwort bringt ' + pr + ' Punkte, jede falsche −' + F(mi) + ' Punkte. Lena hat ' + r + ' richtige und ' + f + ' falsche Antworten. Wie viele Punkte hat sie?', a: r + ' · ' + pr + ' + ' + f + ' · (−' + F(mi) + ') = ' + F(r * pr - f * mi) + ' Punkte' }; }
  ];
  const rText = (n) => noCard(M.text('Rationale Zahlen im Alltag', 'Schreibe eine Rechnung und das Ergebnis auf.', ratText, 'rat', n, 2));
  const mengen = own('Welche Zahl gehört wohin?', 'Kreuze alle passenden Zahlenmengen an. ℕ = natürliche, ℤ = ganze, ℚ = rationale Zahlen', (rng) => {
    const l = [R(rng, 1, 30), -R(rng, 1, 30), round(-R(rng, 11, 99) / 10 + 0.01, 2), round(R(rng, 1, 9) + 0.5, 1)].map(x => ({ t: F(x), x })); const n = pick(rng, [3, 4, 5, 7]), z = zae(rng, n); l.push({ t: fzU(z, n), x: 0.123 }); const k = pick(rng, [2, 3, 4]), m = R(rng, 2, 5); l.push({ t: M.MINUS + frac(k * m, k), x: -m }); return rng.shuffle(l);
  }, (d, s) => { const bx = (ok) => s && ok ? '<span class="cbox on">' + sol('✗') + '</span>' : UB.box; return table(['Zahl', 'ℕ', 'ℤ', 'ℚ'], d.map(o => [o.t, bx(Number.isInteger(o.x) && o.x > 0), bx(Number.isInteger(o.x)), bx(true)]), 'rt'); });
  const ratFehler = (rng) => { const a = round(nz(rng, -60, 60) / 10, 1), b = round(nz(rng, -60, 60) / 10, 1), k = rng.int(2); return k === 0 ? [F(a) + ' − ' + P(b), F(a - b), F(a + b)] : [F(a) + ' + ' + P(b), F(a + b), F(round(Math.abs(a) + Math.abs(b), 1) * (a < 0 ? -1 : 1))]; };

  const ratFehlerM = (rng) => { const a = round(nz(rng, -45, 45) / 10, 1), c = nz2(rng, 9), k = rng.int(3); return k === 0 ? [F(a * c) + ' : ' + P(c), F(a), F(-a)] : k === 1 ? [F(a) + ' · ' + P(c), F(a * c), F(-a * c)] : [F(a) + ' · ' + P(c), F(a * c), F(a + c)]; };

  UB.simple({
    id: 'm-rational', fach: 'mathe', title: 'Rationale Zahlen', area: 'zahlen', klassen: [3], img: 'MiniHoS_Unterwegs_Rucksack',
    merk: '<b>Rationale Zahlen (ℚ)</b> sind alle Zahlen, die man als Bruch schreiben kann, auch negative: −2,5 = −5/2. <b>Betrag:</b> Abstand von 0, |−3,5| = 3,5. <b>Gegenzahl:</b> anderes Vorzeichen, gleicher Betrag. <b>Vergleichen:</b> Weiter rechts auf der Zahlengeraden ist größer: −1,2 > −1,5. <b>Subtrahieren</b> heißt: die Gegenzahl addieren: 2 − (−3,5) = 2 + 3,5. <b>Mal und durch:</b> gleiche Vorzeichen → plus, verschiedene → minus.',
    pools: {},
    levels: {
      1: { ichkann: ['Du liest rationale Zahlen von der Zahlengeraden ab.', 'Du kennst Betrag und Gegenzahl.', 'Du ordnest rationale Zahlen.'], tasks: [strahl, betrag(4), vglR(8), ordne(3)] },
      2: { ichkann: ['Du addierst und subtrahierst rationale Zahlen.'], tasks: [addR(15, 2), addBr(6), stimmt(6, 2, 6, ratFehler), noCard(M.text('Rationale Zahlen im Alltag', 'Schreibe eine Rechnung und das Ergebnis auf.', ratText.slice(0, 2), 'ratA', 2, 2))] },
      3: { ichkann: ['Du multiplizierst und dividierst rationale Zahlen.', 'Du bestimmst das Vorzeichen sicher.'], tasks: [mengen, vz(9), mulR(12), mulBr(9)] },
      4: { ichkann: ['Du beachtest die Rechenregeln.', 'Du löst Aufgaben aus dem Alltag.'], tasks: [mixR(8), mulBr(3), stimmt(4, 2, 6, ratFehlerM), rText(3)] }
    }
  });

  // ================================================================ Weg, Zeit, Geschwindigkeit
  // Name, Verb, v von–bis, Schritt, längste Dauer in h
  const V = [['Wanderin', 'geht', 3, 6, 1, 5], ['Läufer', 'läuft', 8, 14, 1, 2], ['Radfahrerin', 'fährt', 14, 26, 2, 4], ['Traktor', 'fährt', 20, 40, 5, 4], ['Auto', 'fährt', 40, 130, 10, 5], ['Zug', 'fährt', 80, 230, 10, 5]];
  const ART = { Wanderin: 'Eine Wanderin', Läufer: 'Ein Läufer', Radfahrerin: 'Eine Radfahrerin', Traktor: 'Ein Traktor', Auto: 'Ein Auto', Zug: 'Ein Zug' };
  const vz2 = (rng) => { const x = pick(rng, V); return { tm: x[5], n: x[0], a: ART[x[0]], vb: x[1], v: x[2] + x[4] * rng.int(Math.floor((x[3] - x[2]) / x[4]) + 1) }; };
  const zeitUm = (n, lv) => task({ title: 'Zeiten umwandeln', instr: '', n, cols: 3, w: 3.4,
    gen: (rng) => { const k = rng.int(lv > 1 ? 4 : 3); if (k === 0) { const h = R(rng, 1, 5), m = pick(rng, [5, 10, 15, 20, 25, 30, 40, 45, 50]); return { q: h + ' h ' + m + ' min = {?} min', a: F(h * 60 + m) }; } if (k === 1) { const m = pick(rng, [75, 80, 90, 95, 105, 110, 130, 135, 150, 165, 200, 210]); return { q: m + ' min = {?} h {?} min', a: [String(Math.floor(m / 60)), String(m % 60)], w: 2 }; } const d = pick(rng, [0.25, 0.5, 0.75, 1.5, 2.25, 1.75, 2.5, 3.5, 1.25, 0.1, 0.2]); return k === 2 ? { q: F(d) + ' h = {?} min', a: F(d * 60) } : { q: F(d * 60) + ' min = {?} h', a: F(d) }; } });
  const T1 = [0.5, 1.5, 2, 2.5, 3, 4, 5];
  const vTab = (rows, lv) => own('Weg, Zeit, Geschwindigkeit', 'Ergänze die Tabelle.', (rng) => M.uniq(rows, () => { const f = vz2(rng), t = pick(rng, (lv > 1 ? T1.concat([0.25, 0.75, 1.25]) : [2, 3, 4, 5, 0.5]).filter(x => x <= f.tm)); return Object.assign(f, { t, s: round(f.v * t, 2), g: lv > 1 ? rng.int(3) : 2 }); }, x => x.n + x.v + x.t).map((x, i) => Object.assign(x, lv > 1 ? { g: i % 3 } : {})),
    (d, s) => table(['', 'Weg s', 'Zeit t', 'Geschwindigkeit v'], d.map(x => [x.n].concat([F(x.s) + ' km', F(x.t) + ' h', F(x.v) + ' km/h'].map((c, i) => i !== x.g ? c : s ? sol(c) : ''))), 'rt'));
  const formel = (n) => noCard(task({ title: 'Welche Rechnung passt?', instr: 'Schreibe die Rechnung und das Ergebnis auf.', n, mode: 'lines', lines: 1,
    gen: (rng, lv, i) => { const f = vz2(rng), t = pick(rng, [2, 3, 4, 5].filter(x => x <= f.tm)), s = f.v * t, k = (i + 1) % 3; if (k === 0) return { q: f.a + ' ' + f.vb + ' ' + t + ' Stunden mit ' + f.v + ' km/h. Wie weit ist das?', a: 's = v · t = ' + f.v + ' · ' + t + ' = ' + F(s) + ' km', key: 'f' + f.n + k }; if (k === 1) return { q: f.a + ' ' + f.vb + ' in ' + t + ' Stunden ' + F(s) + ' km weit. Wie groß ist die durchschnittliche Geschwindigkeit?', a: 'v = s : t = ' + F(s) + ' : ' + t + ' = ' + f.v + ' km/h', key: 'f' + f.n + k }; return { q: f.a + ' ' + f.vb + ' mit ' + f.v + ' km/h. Wie lange dauert es für ' + F(s) + ' km?', a: 't = s : v = ' + F(s) + ' : ' + f.v + ' = ' + t + ' h', key: 'f' + f.n + k }; } }));
  const kmh = (n) => task({ title: 'km/h und m/s', instr: '1 m/s = 3,6 km/h', n, cols: 2, w: 3.6,
    gen: (rng) => { const m = rng.int(3) ? R(rng, 2, 35) : R(rng, 1, 7) * 5; return rng.int(2) ? { q: m + ' m/s = {?} km/h', a: F(m * 3.6), key: 'k' + m } : { q: F(m * 3.6) + ' km/h = {?} m/s', a: F(m), key: 'k' + m }; } });
  const uhr = (min) => { min = ((min % 1440) + 1440) % 1440; return Math.floor(min / 60) + ':' + String(min % 60).padStart(2, '0') + ' Uhr'; };
  const fahrplan = (rows) => own('Fahrplan', 'Ergänze die Tabelle.', (rng) => Array.from({ length: rows }, (_, i) => { const a = R(rng, 6 * 12, 20 * 12) * 5 + R(rng, 0, 4), d = R(rng, 25, 210); return { a, d, g: i % 3 }; }),
    (d, s) => table(['Abfahrt', 'Fahrzeit', 'Ankunft'], d.map(x => [uhr(x.a), hm(x.d), uhr(x.a + x.d)].map((c, i) => i !== [2, 1, 0][x.g] ? c : s ? sol(c) : '')), 'rt'));
  // Weg-Zeit-Diagramm: Abschnitte [Dauer in halben Stunden, Weg in km]
  const diag = (d) => {
    const X = 15, Y = 6, H = 40, dx = 14, max = d.max, py = (k) => Y + H - k / max * H; let s = '';
    for (let i = 0; i <= d.hs; i++) { s += '<line x1="' + (X + i * dx) + '" y1="' + Y + '" x2="' + (X + i * dx) + '" y2="' + (Y + H) + '" stroke="#ccc" stroke-width="0.25"/>'; if (i % 2 === 0) s += '<text x="' + (X + i * dx) + '" y="' + (Y + H + 5) + '" text-anchor="middle" font-size="3.4">' + (i / 2) + '</text>'; }
    for (let k = 0; k <= max; k += d.st) s += '<line x1="' + X + '" y1="' + py(k) + '" x2="' + (X + d.hs * dx) + '" y2="' + py(k) + '" stroke="#ccc" stroke-width="0.25"/><text x="' + (X - 2) + '" y="' + (py(k) + 1.2) + '" text-anchor="end" font-size="3.4">' + k + '</text>';
    s += '<path d="M' + X + ' ' + (Y - 4) + 'V' + (Y + H) + 'H' + (X + d.hs * dx + 5) + '" fill="none" stroke="#111" stroke-width="0.45"/><text x="' + (X + 2) + '" y="' + (Y - 1.5) + '" font-size="3.4">Weg in km</text><text x="' + (X + d.hs * dx + 6) + '" y="' + (Y + H + 1) + '" font-size="3.4">Zeit in h</text>';
    s += '<polyline points="' + d.pts.map(p => (X + p[0] * dx) + ',' + py(p[1]).toFixed(2)).join(' ') + '" fill="none" stroke="#1d4ed8" stroke-width="0.8"/>' + d.pts.map(p => '<circle cx="' + (X + p[0] * dx) + '" cy="' + py(p[1]).toFixed(2) + '" r="0.9" fill="#1d4ed8"/>').join('');
    const W = X + d.hs * dx + 24, HH = Y + H + 8; return '<svg class="mfig" width="' + W + 'mm" height="' + HH + 'mm" viewBox="0 0 ' + W + ' ' + HH + '" aria-hidden="true">' + s + '</svg>';
  };
  const diagramm = (lv) => own('Weg-Zeit-Diagramm', 'Das Diagramm zeigt einen Radausflug. Lies ab und rechne.', (rng) => {
    const st = 5, h1 = R(rng, 1, 2), h2 = 1, h3 = R(rng, 1, 2), a = pick(rng, [10, 15, 20]) * (h1 === 2 ? 1 : 0.5) , s1 = Math.ceil(a / 5) * 5, s2 = pick(rng, [5, 10, 15].filter(x => x / (h3 / 2) !== s1 / (h1 / 2) && x / (h3 / 2) <= 30)) || 5;
    const pts = [[0, 0], [h1 * 1, s1], [h1 + h2, s1], [h1 + h2 + h3, s1 + s2]]; let hs = h1 + h2 + h3;
    if (lv > 3) { pts.push([hs + 1, s1 + s2]); pts.push([hs + 1 + 2, 0]); hs += 3; }
    return { pts, hs: Math.max(hs, 6), st, max: Math.max(25, s1 + s2), h1, h2, h3, s1, s2 };
  }, (d, s) => {
    const v1 = d.s1 / (d.h1 / 2), v3 = d.s2 / (d.h3 / 2), t = (x) => hm(x * 30), ges = d.s1 + d.s2;
    const q = [['Wie weit ist der Ausflug bis zum Ziel?', ges + ' km'], ['Nach welcher Zeit beginnt die erste Pause, und wie lange dauert sie?', 'nach ' + t(d.h1) + ', ' + t(d.h2)], ['Wie schnell wird vor der Pause gefahren?', d.s1 + ' km : ' + F(d.h1 / 2) + ' h = ' + F(v1) + ' km/h'], ['Wann wird schneller gefahren: vor oder nach der ersten Pause? Woran erkennst du es?', (v1 > v3 ? 'vor' : 'nach') + ' der Pause (' + F(Math.max(v1, v3)) + ' km/h statt ' + F(Math.min(v1, v3)) + ' km/h) – die Linie ist steiler']];
    if (lv > 3) q.splice(2, 1), q.shift(), q.push(['Was zeigt die fallende Linie? Wie schnell wird dabei gefahren?', 'die Rückfahrt: ' + ges + ' km in 1 h, also ' + ges + ' km/h'], ['Berechne die Durchschnittsgeschwindigkeit bis zum Ziel (mit Pause).', ges + ' km : ' + F((d.h1 + d.h2 + d.h3) / 2) + ' h = ' + (Number.isInteger(round(ges / ((d.h1 + d.h2 + d.h3) / 2) * 10, 6)) ? '' : '≈ ') + fmt(round(ges / ((d.h1 + d.h2 + d.h3) / 2), 1)) + ' km/h']);
    return diag(d) + q.map(x => '<div class="item">' + x[0] + (s ? '<br>' + sol(x[1]) : '</div>' + UB.lines(1) + '<div>') + '</div>').join('');
  });
  const tText = [
    (rng) => { const v = pick(rng, [60, 80, 100, 120]), m = pick(rng, [15, 30, 45, 90]); return { q: 'Ein Auto fährt ' + m + ' Minuten mit durchschnittlich ' + v + ' km/h. Wie weit kommt es?', a: m + ' min = ' + F(m / 60) + ' h; ' + v + ' · ' + F(m / 60) + ' = ' + F(v * m / 60) + ' km' }; },
    (rng) => { const s = R(rng, 1, 9), t = s * 3; return { q: 'Du siehst einen Blitz und hörst den Donner ' + t + ' Sekunden später. Der Schall legt in 3 Sekunden etwa 1 km zurück. Wie weit ist das Gewitter entfernt?', a: t + ' : 3 = ' + s + ' km' }; },
    (rng) => { const v = pick(rng, [12, 15, 18]), m = pick(rng, [10, 20, 30, 40]), a = R(rng, 84, 90) * 5; return { q: 'Tim fährt um ' + uhr(a) + ' mit dem Rad los. Der Schulweg ist ' + F(v * m / 60) + ' km lang, er fährt ' + v + ' km/h. Wann kommt er an?', a: F(v * m / 60) + ' : ' + v + ' h = ' + m + ' min; Ankunft um ' + uhr(a + m) }; },
    (rng) => { const m = pick(rng, [60, 100, 200, 400]), v = pick(rng, [5, 8, 10]); return { q: 'Eine Sportlerin läuft ' + m + ' m in ' + F(m / v) + ' Sekunden. Berechne die Geschwindigkeit in m/s und in km/h.', a: m + ' : ' + F(m / v) + ' = ' + v + ' m/s; ' + v + ' · 3,6 = ' + F(v * 3.6) + ' km/h' }; },
    (rng) => { const v = pick(rng, [36, 54, 72, 90, 108]); return { q: 'Ein Auto fährt ' + v + ' km/h. Der Fahrer schaut 2 Sekunden auf sein Handy. Wie viele Meter fährt das Auto in dieser Zeit „blind“?', a: v + ' : 3,6 = ' + F(v / 3.6) + ' m/s; in 2 s: ' + F(v / 3.6 * 2) + ' m' }; }
  ];
  const tText4 = [
    (rng) => { const a = pick(rng, [60, 70, 80, 90]), b = pick(rng, [50, 100, 110, 120]), t = pick(rng, [2, 3, 1.5]); return { q: 'Zwei Autos fahren gleichzeitig von zwei Städten aufeinander zu. Die Städte sind ' + F((a + b) * t) + ' km voneinander entfernt. Ein Auto fährt ' + a + ' km/h, das andere ' + b + ' km/h. Wann treffen sie einander?', a: a + ' + ' + b + ' = ' + (a + b) + ' km/h; ' + F((a + b) * t) + ' : ' + (a + b) + ' = ' + F(t) + ' h' + (t % 1 ? ' = ' + hm(t * 60) : '') }; },
    (rng) => { const [a, b, v] = pick(rng, [[60, 30, 40], [60, 20, 30], [120, 60, 80], [40, 120, 60], [90, 45, 60], [100, 25, 40]]), s = a * b === 0 ? 0 : lcm(a, b); return { q: 'Eine Strecke von ' + s + ' km wird hin mit ' + a + ' km/h und zurück mit ' + b + ' km/h gefahren. Berechne die Durchschnittsgeschwindigkeit für die ganze Fahrt.', a: 'hin ' + F(s / a) + ' h, zurück ' + F(s / b) + ' h; ' + F(2 * s) + ' km : ' + F(s / a + s / b) + ' h = ' + v + ' km/h (nicht ' + F((a + b) / 2) + ' km/h!)' }; },
    (rng) => { const v = pick(rng, [15, 20, 18]), k = pick(rng, [2, 3]), h = pick(rng, [1, 2]); const w = v * k, t = v * h / (w - v); return { q: 'Eine Radfahrerin fährt mit ' + v + ' km/h los. ' + (h === 1 ? 'Eine Stunde' : 'Zwei Stunden') + ' später fährt ihr ein Moped mit ' + w + ' km/h nach. Wie lange braucht das Moped, bis es sie einholt?', a: 'Vorsprung: ' + v * h + ' km; Unterschied: ' + (w - v) + ' km/h; ' + v * h + ' : ' + (w - v) + ' = ' + F(t) + ' h' + (t % 1 ? ' = ' + hm(t * 60) : '') }; },
    (rng) => { const a = pick(rng, [100, 120]), s = pick(rng, [60, 120, 180]), b = a + 30; return { q: 'Auf der Autobahn sind ' + a + ' km/h statt 130 km/h ausgeschildert. Wie viele Minuten länger dauert eine Strecke von ' + s + ' km? Runde auf ganze Minuten.', a: s + ' : ' + a + ' h = ' + F(s / a * 60) + ' min; ' + s + ' : 130 h ≈ ' + Math.round(s / 130 * 60) + ' min; etwa ' + Math.round(s / a * 60 - s / 130 * 60) + ' min' }; },
    (rng) => { const v = pick(rng, [30, 50, 70, 80, 100, 130]); return { q: 'Faustformeln: Reaktionsweg = v : 10 · 3, Bremsweg = v : 10 · v : 10 (v in km/h, Ergebnis in Metern). Berechne den Anhalteweg (Reaktionsweg + Bremsweg) bei ' + v + ' km/h.', a: F(v / 10 * 3) + ' + ' + F(v * v / 100) + ' = ' + F(v / 10 * 3 + v * v / 100) + ' m' }; }
  ];
  const tFehler = (rng) => { const f = vz2(rng), t = pick(rng, [0.5, 1.5, 2.5, 2, 3].filter(x => x <= f.tm)), k = rng.int(2); return k ? [F(f.v) + ' km/h · ' + F(t) + ' h', F(f.v * t) + ' km', F(f.v + t) + ' km'] : [F(f.v * t) + ' km : ' + F(t) + ' h', F(f.v) + ' km/h', F(round(f.v * t * t, 2)) + ' km/h']; };

  UB.simple({
    id: 'm-tempo', fach: 'mathe', title: 'Weg, Zeit, Geschwindigkeit', area: 'variablen', klassen: [3, 4], img: 'MiniHoS_Unterwegs_Rucksack',
    merk: '<b>Geschwindigkeit = Weg : Zeit</b> &nbsp; v = s : t &nbsp;|&nbsp; <b>Weg</b> s = v · t &nbsp;|&nbsp; <b>Zeit</b> t = s : v. <b>Achtung Einheiten:</b> Bei km/h muss die Zeit in Stunden stehen: 30 min = 0,5 h, 15 min = 0,25 h. <b>Umrechnen:</b> m/s · 3,6 = km/h; km/h : 3,6 = m/s. <b>Weg-Zeit-Diagramm:</b> steile Linie = schnell, flache Linie = langsam, waagrechte Linie = Pause.',
    pools: {},
    levels: {
      1: { ichkann: ['Du wandelst Zeiten um.', 'Du berechnest die Geschwindigkeit.'], tasks: [zeitUm(9, 1), vTab(4, 1), formel(3), fahrplan(3)] },
      2: { ichkann: ['Du berechnest Weg, Zeit und Geschwindigkeit.', 'Du rechnest km/h und m/s um.'], tasks: [vTab(6, 2), kmh(8), stimmt(3, 1, 7, tFehler), noCard(M.text('Aus dem Alltag', 'Rechne und schreibe einen Antwortsatz.', tText.slice(0, 3), 'tA', 1, 2))] },
      3: { ichkann: ['Du liest ein Weg-Zeit-Diagramm.', 'Du löst Aufgaben aus dem Alltag.'], tasks: [diagramm(3), noCard(M.text('Aus dem Alltag', 'Rechne und schreibe einen Antwortsatz.', tText.slice(2), 'tB', 2, 2))] },
      4: { ichkann: ['Du deutest ein Weg-Zeit-Diagramm.', 'Du löst Aufgaben zum Treffen und Einholen.'], tasks: [diagramm(4), noCard(M.text('Treffen, Einholen, Durchschnitt', 'Rechne und schreibe einen Antwortsatz.', tText4, 'tC', 2, 2))] }
    }
  });
})();
