/* Mathematik – Zusatzaufgaben für Blätter, die bisher nur eine Aufgabenart hatten:
   Fehler finden, Vom Text zur Rechnung, Alltag, Überlegen statt rechnen. Alle Lösungen werden berechnet. */
(function () {
  const M = UB.M, { R, fmt, round, task, frac } = M;
  const F = (x) => fmt(round(x, 6)), F2 = (x) => fmt(round(x, 2), 2), Fr = (x) => fmt(round(x, 2));
  const pick = (rng, a) => a[rng.int(a.length)];
  const PI = 3.14;
  const EUR = (x) => fmt(x, Number.isInteger(round(x, 2)) ? 0 : 2) + ' €';
  // Aufgabe an ein bestehendes Thema anhängen (nicht für Domino/Memory verwenden)
  const add = (id, lv, t, can) => {
    const T = UB.topics.find(x => x.id === id); if (!T || !T.levels[lv]) return;
    t.gen = null; T.levels[lv].tasks.push(t);
    if (can && T.levels[lv].ichkann.length < 3) T.levels[lv].ichkann.push(can);
  };
  // Behauptung prüfen: list liefert [Anzeige, richtiger Wert, falscher Wert]
  const stimmt = (title, n, cols, w, gen, instr) => task({ title, instr: instr || 'Rechne nach. Schreibe „richtig“ oder verbessere das Ergebnis.', n, cols, w,
    gen: (rng, lv, i) => { let g = gen(rng); const f = M.falsch(rng, i, title); for (let t = 0; f && g[1] === g[2] && t < 15; t++) g = gen(rng); const [q, ok, bad] = g, show = f && bad !== ok ? bad : ok; return { q: q + ' = ' + show + ' &nbsp;{?}', a: show === ok ? 'richtig' : 'falsch: ' + ok, key: q }; } });
  const texte = (title, instr, list, pre, n, lines) => M.text(title, instr, list, 'P' + pre, n, lines);

  // ------------------------------------------------------------ Rechenregeln
  const regelnF = (rng) => {
    const k = rng.int(4), a = R(rng, 3, 20), b = R(rng, 2, 9), c = R(rng, 2, 9);
    if (k === 0) return [F(a) + ' + ' + b + ' · ' + c, F(a + b * c), F((a + b) * c)];
    if (k === 1) { const g = b * c + R(rng, 2, 30); return [g + ' − ' + b + ' · ' + c, F(g - b * c), F((g - b) * c)]; }
    if (k === 2) return [b + ' · (' + a + ' + ' + c + ')', F(b * (a + c)), F(b * a + c)];
    const s = c * R(rng, 2, 9), t = c * R(rng, 2, 9); return [s + ' + ' + t + ' : ' + c, F(s + t / c), F((s + t) / c)];
  };
  add('m-rechenregeln', 1, stimmt('Stimmt das Ergebnis?', 8, 2, 6.5, regelnF));
  const textZuR = [
    (rng) => { const a = R(rng, 4, 30), b = R(rng, 3, 20), c = R(rng, 2, 9); return { q: 'Multipliziere die Summe aus ' + a + ' und ' + b + ' mit ' + c + '.', a: '(' + a + ' + ' + b + ') · ' + c + ' = ' + F((a + b) * c) }; },
    (rng) => { const b = R(rng, 3, 9), c = R(rng, 3, 9), a = b * c + R(rng, 5, 60); return { q: 'Subtrahiere von ' + a + ' das Produkt aus ' + b + ' und ' + c + '.', a: a + ' − ' + b + ' · ' + c + ' = ' + F(a - b * c) }; },
    (rng) => { const c = R(rng, 2, 9), q = R(rng, 3, 12), b = R(rng, 3, 20), a = c * q + b; return { q: 'Dividiere die Differenz aus ' + a + ' und ' + b + ' durch ' + c + '.', a: '(' + a + ' − ' + b + ') : ' + c + ' = ' + q }; },
    (rng) => { const a = R(rng, 3, 9), b = R(rng, 3, 9), c = R(rng, 2, 9), d = R(rng, 2, 9); return { q: 'Addiere zum Produkt aus ' + a + ' und ' + b + ' das Produkt aus ' + c + ' und ' + d + '.', a: a + ' · ' + b + ' + ' + c + ' · ' + d + ' = ' + F(a * b + c * d) }; },
    (rng) => { const c = R(rng, 2, 9), q = R(rng, 3, 12), a = R(rng, 10, 60); return { q: 'Addiere zu ' + a + ' den Quotienten aus ' + F(c * q) + ' und ' + c + '.', a: a + ' + ' + F(c * q) + ' : ' + c + ' = ' + F(a + q) }; },
    (rng) => { const p = R(rng, 7, 12), g = R(rng, 2, 5), n = R(rng, 3, 6); return { q: n + ' Kinder gehen ins Kino. Jede Karte kostet ' + p + ' €, jedes Getränk ' + g + ' €. Schreibe eine einzige Rechnung.', a: n + ' · (' + p + ' + ' + g + ') = ' + F(n * (p + g)) + ' €' }; },
    (rng) => { const n = R(rng, 3, 8), p = R(rng, 2, 6), z = pick(rng, [50, 100]); return { q: 'Du kaufst ' + n + ' Hefte zu je ' + p + ' € und zahlst mit ' + z + ' €. Wie viel bekommst du zurück? Schreibe eine einzige Rechnung.', a: z + ' − ' + n + ' · ' + p + ' = ' + F(z - n * p) + ' €' }; }
  ];
  add('m-rechenregeln', 1, texte('Vom Text zur Rechnung', 'Schreibe eine Rechnung mit Rechenzeichen und Klammern. Rechne sie aus.', textZuR, 'rrA', 3, 1));
  const vorteil = task({ title: 'Rechne vorteilhaft', instr: 'Vertausche, verbinde oder zerlege so, dass du im Kopf rechnen kannst.', n: 8, cols: 2, w: 4, gen: (rng) => {
    const k = rng.int(4);
    if (k === 0) { const [x, y] = pick(rng, [[25, 4], [5, 20], [50, 2], [125, 8]]), m = R(rng, 6, 29); return { q: x + ' · ' + m + ' · ' + y, a: F(x * y * m) }; }
    if (k === 1) { const x = R(rng, 13, 88), y = 100 - x, m = R(rng, 14, 79); return { q: x + ' + ' + m + ' + ' + y, a: F(100 + m) }; }
    if (k === 2) { const m = R(rng, 3, 9), t = pick(rng, [98, 99, 101, 102]); return { q: m + ' · ' + t, a: F(m * t) }; }
    const m = R(rng, 3, 9), x = R(rng, 11, 89), y = 100 - x; return { q: m + ' · ' + x + ' + ' + m + ' · ' + y, a: F(m * 100) };
  } });
  add('m-rechenregeln', 2, vorteil, 'Du nützt Rechenvorteile.');
  add('m-rechenregeln', 2, texte('Vom Text zur Rechnung', 'Schreibe eine Rechnung mit Rechenzeichen und Klammern. Rechne sie aus.', textZuR, 'rrB', 3, 1));
  add('m-rechenregeln', 3, stimmt('Stimmt das Ergebnis?', 6, 2, 6.5, (rng) => {
    const a = R(rng, 2, 9), b = R(rng, 2, 9), c = R(rng, 2, 9), d = R(rng, 2, 9);
    return rng.int(2) ? [a + ' · ' + b + ' + ' + c + ' · ' + d, F(a * b + c * d), F((a * b + c) * d)] : [(a * b + 20) + ' − (' + (a + c) + ' − ' + c + ')', F(a * b + 20 - a), F(a * b + 20 - a - 2 * c)];
  }));
  add('m-rechenregeln', 3, texte('Vom Text zur Rechnung', 'Schreibe eine Rechnung mit Rechenzeichen und Klammern. Rechne sie aus.', textZuR, 'rrC', 4, 1));

  // ------------------------------------------------------------ Gleichungen
  add('m-gleichungen', 1, task({ title: 'Ist das die Lösung?', instr: 'Setze die Zahl ein und mach die Probe. Schreibe ja oder nein.', n: 8, cols: 2, w: 3, gen: (rng) => {
    const a = R(rng, 2, 9), x = R(rng, 2, 12), b = R(rng, 1, 20), ok = rng.int(2) === 0, s = ok ? x : x + pick(rng, [-1, 1, 2]);
    return { q: a + 'x + ' + b + ' = ' + F(a * x + b) + ', &nbsp;x = ' + s + ': {?}', a: ok ? 'ja' : 'nein (' + F(a * s + b) + ')', key: a + '/' + b + '/' + x };
  } }), 'Du überprüfst eine Lösung mit der Probe.');
  add('m-gleichungen', 1, texte('Zahlenrätsel', 'Schreibe eine Gleichung mit x und löse sie.', [
    (rng) => { const x = R(rng, 5, 60), b = R(rng, 5, 40); return { q: 'Ich denke mir eine Zahl und addiere ' + b + '. Ich erhalte ' + (x + b) + '.', a: 'x + ' + b + ' = ' + (x + b) + ' → x = ' + x }; },
    (rng) => { const b = R(rng, 5, 30), x = b + R(rng, 5, 50); return { q: 'Ich denke mir eine Zahl und subtrahiere ' + b + '. Ich erhalte ' + (x - b) + '.', a: 'x − ' + b + ' = ' + (x - b) + ' → x = ' + x }; },
    (rng) => { const a = R(rng, 3, 9), x = R(rng, 4, 15); return { q: 'Das ' + a + '-Fache meiner Zahl ist ' + F(a * x) + '.', a: a + 'x = ' + F(a * x) + ' → x = ' + x }; },
    (rng) => { const a = R(rng, 3, 9), q = R(rng, 4, 15); return { q: 'Ich dividiere meine Zahl durch ' + a + ' und erhalte ' + q + '.', a: 'x : ' + a + ' = ' + q + ' → x = ' + F(a * q) }; }
  ], 'glA', 3, 1));
  add('m-gleichungen', 2, task({ title: 'Wo steckt der Fehler?', instr: 'Der erste Umformungsschritt ist falsch. Schreibe die richtige Zeile und die Lösung auf.', n: 3, cols: 1, mode: 'lines', lines: 1, gen: (rng) => {
    const k = rng.int(3), a = R(rng, 2, 9), x = R(rng, 3, 12), b = R(rng, 3, 20);
    if (k === 0) return { q: a + 'x + ' + b + ' = ' + F(a * x + b) + ' &nbsp;→&nbsp; ' + a + 'x = ' + F(a * x + 2 * b), a: a + 'x = ' + F(a * x) + ' (auf beiden Seiten ' + b + ' subtrahieren) → x = ' + x, key: 'ff0' };
    if (k === 1) return { q: a + 'x − ' + b + ' = ' + F(a * x - b) + ' &nbsp;→&nbsp; ' + a + 'x = ' + fmt(a * x - 2 * b), a: a + 'x = ' + F(a * x) + ' (auf beiden Seiten ' + b + ' addieren) → x = ' + x, key: 'ff1' };
    return { q: a + 'x = ' + F(a * x) + ' &nbsp;→&nbsp; x = ' + F(a * x) + ' − ' + a, a: 'x = ' + F(a * x) + ' : ' + a + ' (durch ' + a + ' dividieren) → x = ' + x, key: 'ff2' };
  } }));

  // ------------------------------------------------------------ Zylinder, Kegel, Kugel
  add('m-koerper2', 1, texte('Zylinder im Alltag', 'Schreibe die Rechnung und das Ergebnis. Rechne mit π ≈ 3,14.', [
    (rng) => { const d = pick(rng, [6, 8, 10]), h = R(rng, 9, 14), v = PI * d * d / 4 * h; return { q: 'Eine Konservendose hat ' + d + ' cm Durchmesser und ist ' + h + ' cm hoch. Wie viel ml passen hinein (1 cm³ = 1 ml)?', a: 'V = ' + d / 2 + '² · 3,14 · ' + h + ' ≈ ' + Fr(v) + ' ml' }; },
    (rng) => { const d = pick(rng, [6, 8, 10]), h = R(rng, 9, 14); return { q: 'Das Etikett einer Dose (Durchmesser ' + d + ' cm, Höhe ' + h + ' cm) geht genau einmal rundherum. Wie groß ist es?', a: 'M = ' + d + ' · 3,14 · ' + h + ' ≈ ' + Fr(PI * d * h) + ' cm²' }; },
    (rng) => { const r = pick(rng, [2, 3]), h = pick(rng, [1, 1.2, 1.5]); return { q: 'Ein rundes Schwimmbecken hat einen Radius von ' + r + ' m. Das Wasser steht ' + F(h) + ' m hoch. Wie viel m³ Wasser sind das?', a: 'V = ' + r + '² · 3,14 · ' + F(h) + ' ≈ ' + Fr(PI * r * r * h) + ' m³' }; },
    (rng) => { const r = pick(rng, [3, 4]), h = R(rng, 10, 15), v = PI * r * r * h; return { q: 'Ein Trinkglas ist innen ' + h + ' cm hoch und hat einen Radius von ' + r + ' cm. Passt ein halber Liter hinein?', a: 'V = ' + r + '² · 3,14 · ' + h + ' ≈ ' + Fr(v) + ' cm³ – ' + (v >= 500 ? 'ja' : 'nein') + ' (½ l = 500 cm³)' }; },
    (rng) => { const d = pick(rng, [40, 50, 60]), l = pick(rng, [2, 3, 4]), v = PI * (d / 200) * (d / 200) * l; return { q: 'Ein Baumstamm ist ' + l + ' m lang und hat ' + d + ' cm Durchmesser. Wie viel m³ Holz sind das?', a: 'V = ' + F(d / 200) + '² · 3,14 · ' + l + ' ≈ ' + Fr(v) + ' m³' }; }
  ], 'zyl', 3, 2), 'Du berechnest Zylinder in Alltagssituationen.');
  add('m-koerper2', 2, texte('Überlegen statt rechnen', 'Du brauchst keine lange Rechnung. Begründe kurz.', [
    (rng) => { const v = 3 * R(rng, 20, 90); return { q: 'Ein Zylinder hat ein Volumen von ' + v + ' cm³. Welches Volumen hat ein Kegel mit gleicher Grundfläche und gleicher Höhe?', a: v + ' : 3 = ' + v / 3 + ' cm³ (ein Drittel des Zylinders)' }; },
    (rng) => { const v = R(rng, 20, 90); return { q: 'Ein Kegel fasst ' + v + ' ml. Wie viel fasst ein Zylinder mit gleicher Grundfläche und gleicher Höhe?', a: '3 · ' + v + ' = ' + 3 * v + ' ml' }; },
    () => ({ q: 'Der Radius einer Kugel wird verdoppelt. Auf das Wievielfache wächst das Volumen?', a: 'auf das 8-Fache (2³ = 8)' }),
    () => ({ q: 'Der Radius einer Kugel wird verdoppelt. Auf das Wievielfache wächst die Oberfläche?', a: 'auf das 4-Fache (2² = 4)' }),
    () => ({ q: 'Die Höhe eines Kegels wird verdoppelt, der Radius bleibt gleich. Wie ändert sich das Volumen?', a: 'es verdoppelt sich (V = r² · π · h : 3)' })
  ], 'kk', 3, 1));

  // ------------------------------------------------------------ Zinsen
  add('m-zinsen', 1, task({ title: 'Kapital nach einem Jahr', instr: 'Rechne die Jahreszinsen zum Kapital dazu.', n: 5, cols: 1, w: 5, gen: (rng) => {
    const k = 100 * R(rng, 5, 80), p = pick(rng, [1, 1.5, 2, 2.5, 3, 4]); return { q: 'Kapital ' + fmt(k) + ' €, Zinssatz ' + F(p) + ' % – nach einem Jahr: {?}', a: F2(k * (1 + p / 100)) + ' €' }; } }));
  add('m-zinsen', 1, texte('Sparen und Leihen', 'Schreibe die Rechnung und einen Antwortsatz.', [
    (rng) => { const k = 100 * R(rng, 3, 20), p = pick(rng, [1, 2, 3]); return { q: 'Oma legt für Emma ' + fmt(k) + ' € auf ein Sparbuch mit ' + p + ' % Zinsen. Wie viel Zinsen gibt es nach einem Jahr?', a: fmt(k) + ' · ' + F(p / 100) + ' = ' + EUR(k * p / 100) + ' – Es gibt ' + EUR(k * p / 100) + ' Zinsen.' }; },
    (rng) => { const k = 1000 * R(rng, 3, 12), p = pick(rng, [5, 6, 7, 8]); return { q: 'Herr Berger leiht sich bei der Bank ' + fmt(k) + ' € zu ' + p + ' % Zinsen. Wie viel muss er nach einem Jahr zurückzahlen?', a: fmt(k) + ' · ' + F(1 + p / 100) + ' = ' + EUR(k * (1 + p / 100)) + ' – Er muss ' + EUR(k * (1 + p / 100)) + ' zurückzahlen.' }; },
    (rng) => { const k = 100 * R(rng, 10, 40), p = pick(rng, [1, 1.5]), q = p + pick(rng, [0.5, 1]); return { q: 'Bank A gibt ' + F(p) + ' % Zinsen, Bank B ' + F(q) + ' %. Wie viel mehr Zinsen bekommt man bei Bank B für ' + fmt(k) + ' € in einem Jahr?', a: EUR(k * q / 100) + ' − ' + EUR(k * p / 100) + ' = ' + EUR(k * (q - p) / 100) + ' – Man bekommt um ' + EUR(k * (q - p) / 100) + ' mehr.' }; }
  ], 'zi', 2, 2));

  // ------------------------------------------------------------ Pythagoras
  const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 12, 15], [6, 8, 10], [12, 16, 20], [10, 24, 26], [15, 20, 25]];
  add('m-pythagoras', 1, task({ title: 'Rechtwinkelig oder nicht?', instr: 'Prüfe mit a² + b² = c². Schreibe ja oder nein.', n: 6, cols: 2, w: 4, gen: (rng) => {
    const t = pick(rng, TRI), ok = rng.int(2) === 0, c = t[2] + (ok ? 0 : pick(rng, [-1, 1])); const l = t[0] * t[0] + t[1] * t[1];
    return { q: t[0] + ' cm, ' + t[1] + ' cm, ' + c + ' cm: {?}', a: ok ? 'ja (' + F(l) + ')' : 'nein (' + F(l) + ' ≠ ' + F(c * c) + ')', key: t.join() };
  } }), 'Du prüfst, ob ein Dreieck rechtwinkelig ist.');
  add('m-pythagoras', 1, texte('Alltag', 'Mach eine Skizze. Schreibe die Rechnung und das Ergebnis.', [
    (rng) => { const [a, b, c] = pick(rng, [[3, 4, 5], [6, 8, 10], [5, 12, 13]]); return { q: 'Ein Kind geht ' + a + ' km nach Osten und dann ' + b + ' km nach Norden. Wie weit ist es in Luftlinie vom Start entfernt?', a: '√(' + a + '² + ' + b + '²) = ' + c + ' km' }; },
    (rng) => { const [a, b, c] = pick(rng, [[8, 15, 17], [20, 21, 29], [12, 16, 20]]); return { q: 'Ein rechteckiges Tablet ist ' + a + ' cm breit und ' + b + ' cm hoch. Wie lang ist die Diagonale?', a: '√(' + a + '² + ' + b + '²) = ' + c + ' cm' }; },
    (rng) => { const [a, b, c] = pick(rng, [[30, 40, 50], [60, 80, 100], [50, 120, 130]]); return { q: 'Ein rechteckiger Park ist ' + a + ' m breit und ' + b + ' m lang. Wie lang ist der Weg quer von Ecke zu Ecke?', a: '√(' + a + '² + ' + b + '²) = ' + c + ' m' }; }
  ], 'py', 2, 2));

  // ------------------------------------------------------------ Kreis
  add('m-kreis', 1, task({ title: 'Radius und Durchmesser', instr: 'd = 2 · r. Ergänze.', n: 6, cols: 3, w: 3, gen: (rng) => { const r = R(rng, 3, 60) / pick(rng, [1, 1, 2]), k = rng.int(2); return k ? { q: 'r = ' + F(r) + ' cm, d = {?}', a: F(2 * r) + ' cm' } : { q: 'd = ' + F(2 * r) + ' cm, r = {?}', a: F(r) + ' cm' }; } }));
  add('m-kreis', 1, texte('Kreise im Alltag', 'Schreibe die Rechnung und das Ergebnis. Rechne mit π ≈ 3,14.', [
    (rng) => { const d = pick(rng, [50, 60, 70]); return { q: 'Das Rad eines Fahrrads hat ' + d + ' cm Durchmesser. Wie weit kommt man mit einer Umdrehung?', a: 'u = ' + d + ' · 3,14 = ' + F(d * PI) + ' cm' }; },
    (rng) => { const r = R(rng, 5, 15); return { q: 'Eine Zirkusmanege ist ein Kreis mit ' + r + ' m Radius. Wie lang ist die Bande rundherum?', a: 'u = 2 · ' + r + ' · 3,14 = ' + F(2 * r * PI) + ' m' }; },
    (rng) => { const d = R(rng, 24, 32); return { q: 'Eine Pizza hat ' + d + ' cm Durchmesser. Wie lang ist ihr Rand?', a: 'u = ' + d + ' · 3,14 = ' + F(d * PI) + ' cm' }; },
    (rng) => { const l = pick(rng, [5, 10, 15]); return { q: 'Der Minutenzeiger einer Uhr ist ' + l + ' cm lang. Welchen Weg legt seine Spitze in einer Stunde zurück?', a: 'u = 2 · ' + l + ' · 3,14 = ' + F(2 * l * PI) + ' cm' }; }
  ], 'kr', 2, 1), 'Du löst Alltagsaufgaben zum Kreisumfang.');
  add('m-kreis', 2, task({ title: 'Rückwärts rechnen', instr: 'Der Umfang ist gegeben. Berechne Durchmesser und Radius (π ≈ 3,14).', n: 4, cols: 1, w: 4, gen: (rng) => { const d = 2 * R(rng, 2, 40); return { q: 'u = ' + F(d * PI) + ' cm: &nbsp;d = {?} &nbsp;r = {?}', a: [F(d) + ' cm', F(d / 2) + ' cm'] }; } }));

  // ------------------------------------------------------------ Prisma, Pyramide, Vielecke
  add('m-prisma', 1, task({ title: 'Fehlende Größe', instr: 'V = G · h. Berechne die fehlende Größe.', n: 6, cols: 2, w: 4, gen: (rng) => { const g = R(rng, 6, 60), h = R(rng, 3, 25); return rng.int(2) ? { q: 'G = ' + g + ' cm², V = ' + F(g * h) + ' cm³: h = {?}', a: h + ' cm' } : { q: 'h = ' + h + ' cm, V = ' + F(g * h) + ' cm³: G = {?}', a: g + ' cm²' }; } }));
  add('m-prisma', 2, task({ title: 'Prisma und Pyramide vergleichen', instr: 'Bei gleicher Grundfläche und Höhe gilt: V(Pyramide) = V(Prisma) : 3.', n: 6, cols: 2, w: 4, gen: (rng) => { const v = R(rng, 12, 160); return rng.int(2) ? { q: 'Prisma ' + 3 * v + ' cm³ → Pyramide {?}', a: v + ' cm³' } : { q: 'Pyramide ' + v + ' cm³ → Prisma {?}', a: 3 * v + ' cm³' }; } }));
  add('m-vielecke', 1, task({ title: 'Umfang regelmäßiger Vielecke', instr: 'Alle Seiten sind gleich lang.', n: 6, cols: 2, w: 3.5, gen: (rng) => { const n = R(rng, 5, 12), a = R(rng, 2, 15) + pick(rng, [0, 0, 0.5]); return rng.int(2) ? { q: n + '-Eck mit a = ' + F(a) + ' cm: u = {?}', a: F(n * a) + ' cm' } : { q: n + '-Eck mit u = ' + F(n * a) + ' cm: a = {?}', a: F(a) + ' cm' }; } }));
  add('m-vielecke', 1, task({ title: 'Fehlender Winkel', instr: 'Nütze die Winkelsumme: Viereck 360°, Fünfeck 540°, Sechseck 720°.', n: 4, cols: 1, w: 3, gen: (rng) => {
    const n = R(rng, 4, 6), S = (n - 2) * 180; let ws, last; do { ws = Array.from({ length: n - 1 }, () => R(rng, 12, 30) * 5); last = S - ws.reduce((a, b) => a + b, 0); } while (last < 50 || last > 165);
    return { q: { 4: 'Viereck', 5: 'Fünfeck', 6: 'Sechseck' }[n] + ' mit ' + ws.map(w => w + '°').join(', ') + ' und {?}', a: last + '°' }; } }), 'Du berechnest fehlende Winkel in Vielecken.');

  // ------------------------------------------------------------ Statistik
  add('m-statistik', 3, task({ title: 'Welche Zahl fehlt?', instr: 'Der Mittelwert ist bekannt. Berechne den fehlenden Wert.', n: 4, cols: 1, w: 3, gen: (rng) => {
    const n = R(rng, 4, 5); let v, x, m; do { v = Array.from({ length: n - 1 }, () => R(rng, 2, 25)); m = R(rng, 8, 18); x = m * n - v.reduce((a, b) => a + b, 0); } while (x < 1 || x > 40);
    return { q: v.join(', ') + ' und {?} – Mittelwert ' + m, a: String(x) }; } }));
  add('m-statistik', 3, texte('Kennzahlen im Alltag', 'Schreibe die Rechnung und das Ergebnis.', [
    (rng) => { const b = [10, 10, 15, 15, 20], g = pick(rng, [100, 150]); const all = b.concat(g), s = all.reduce((x, y) => x + y, 0); return { q: 'Sechs Kinder bekommen Taschengeld: ' + all.map(x => x + ' €').join(', ') + '. Berechne Mittelwert und Median. Was beschreibt die Gruppe besser?', a: 'Mittelwert ' + F2(s / 6) + ' €, Median 15 € – der Median, weil ein sehr hoher Wert den Mittelwert verzerrt.' }; },
    (rng) => { const x = R(rng, 2, 4); const n = [1, 2, 2, 3, x]; const s = n.reduce((p, q) => p + q, 0); return { q: 'Mia hat die Noten ' + n.join(', ') + '. Welchen Notenschnitt hat sie?', a: s + ' : 5 = ' + F(s / 5) }; },
    (rng) => { const m = R(rng, 9, 14), n = 5, z = R(rng, 16, 24); const neu = (m * n + z) / 6; return { q: 'Fünf Kinder sind im Schnitt ' + m + ' Jahre alt. Ein Jugendlicher mit ' + z + ' Jahren kommt dazu. Wie hoch ist der Altersschnitt jetzt?', a: '(5 · ' + m + ' + ' + z + ') : 6 ≈ ' + Fr(neu) + ' Jahre' }; }
  ], 'st', 2, 2));
  add('m-statistik2', 1, task({ title: 'Spannweite und Quartilsabstand', instr: 'Spannweite = Max − Min, Quartilsabstand = q₃ − q₁.', n: 4, cols: 1, w: 2.6, gen: (rng) => {
    const a = R(rng, 2, 10), b = a + R(rng, 2, 8), m = b + R(rng, 1, 7), c = m + R(rng, 1, 8), d = c + R(rng, 2, 12); return { q: 'Min ' + a + ', q₁ ' + b + ', Median ' + m + ', q₃ ' + c + ', Max ' + d + ': Spannweite {?} Quartilsabstand {?}', a: [String(d - a), String(c - b)] }; } }));

  // ------------------------------------------------------------ Potenzen, Wurzeln
  const sup = (b, e) => b + '<sup>' + e + '</sup>';
  add('m-potenzen', 1, stimmt('Stimmt das?', 6, 2, 6, (rng) => { const b = R(rng, 2, 9), e = b < 5 ? R(rng, 2, 4) : R(rng, 2, 3); return [sup(b, e), F(Math.pow(b, e)), F(b * e)]; }));
  add('m-potenzen', 1, task({ title: 'Größer, kleiner oder gleich?', instr: 'Setze <, > oder = ein.', n: 8, cols: 4, w: 1.6, gen: (rng) => { const [a, b, c, d] = pick(rng, [[2, 3, 3, 2], [2, 4, 4, 2], [2, 5, 5, 2], [3, 4, 4, 3], [2, 6, 8, 2], [3, 3, 5, 2], [10, 2, 5, 3], [4, 3, 2, 6], [6, 2, 2, 5], [7, 2, 3, 4], [9, 2, 3, 4], [2, 7, 11, 2]]); const x = a ** b, y = c ** d; return { q: sup(a, b) + ' {?} ' + sup(c, d), a: x > y ? '&gt;' : x < y ? '&lt;' : '=' }; } }));
  add('m-potenzen', 2, texte('Große und kleine Zahlen', 'Schreibe die Zahl in Gleitkommadarstellung (z. B. 3,4 · 10⁶).', [
    () => ({ q: 'Das Licht legt in einer Sekunde rund 300 000 km zurück.', a: '3 · 10⁵ km' }), () => ({ q: 'Die Erde ist rund 150 000 000 km von der Sonne entfernt.', a: '1,5 · 10⁸ km' }),
    () => ({ q: 'Österreich hat rund 9 200 000 Einwohnerinnen und Einwohner.', a: '9,2 · 10⁶' }), () => ({ q: 'Ein Haar ist etwa 0,00007 m dick.', a: '7 · 10⁻⁵ m' }),
    () => ({ q: 'Der Mond ist rund 384 000 km von der Erde entfernt.', a: '3,84 · 10⁵ km' }), () => ({ q: 'Ein rotes Blutkörperchen misst etwa 0,0000075 m.', a: '7,5 · 10⁻⁶ m' })
  ], 'gk', 4, 1));
  add('m-potenzen', 3, stimmt('Stimmt das?', 8, 2, 6, (rng) => { const b = pick(rng, ['a', 'x', '2', '3', '5']), m = R(rng, 3, 8), n = R(rng, 2, 4); const k = rng.int(3);
    if (k === 0) return [sup(b, m) + ' · ' + sup(b, n), sup(b, m + n), sup(b, m * n)];
    if (k === 1) return [sup(b, m * n) + ' : ' + sup(b, n), sup(b, m * n - n), sup(b, m)];
    return ['(' + sup(b, m) + ')<sup>' + n + '</sup>', sup(b, m * n), sup(b, m + n)]; }, 'Prüfe mit den Potenzregeln. Schreibe „richtig“ oder verbessere.'));
  add('m-wurzeln', 1, task({ title: 'Quadrat: Fläche und Seite', instr: 'Die Seitenlänge ist die Wurzel aus dem Flächeninhalt.', n: 6, cols: 2, w: 3.5, gen: (rng) => { const a = rng.int(3) ? R(rng, 3, 20) : R(rng, 2, 12) / 10; return { q: 'A = ' + F(a * a) + ' cm²: a = {?}', a: F(a) + ' cm' }; } }));
  add('m-wurzeln', 2, task({ title: 'Ordne der Größe nach.', instr: 'Schreibe die Zahlen von klein nach groß auf.', n: 5, cols: 2, w: 7, gen: (rng) => {
    const k = R(rng, 3, 11), r = R(rng, k * k + 2, (k + 1) * (k + 1) - 2); const list = [['√' + r, Math.sqrt(r)], [F(k), k], [F(k + 1), k + 1], [F(k + 0.5), k + 0.5]].filter(x => Math.abs(x[1] - Math.sqrt(r)) > 0.03 || x[0][0] === '√'); const three = [list[0]].concat(rng.shuffle(list.slice(1)).slice(0, 2));
    return { q: rng.shuffle(three).map(x => x[0]).join('; ') + ' → {?}', a: three.slice().sort((x, y) => x[1] - y[1])  .map(x => x[0]).join(' &lt; '), key: 'w' + r }; } }));
  add('m-wurzeln', 3, task({ title: 'Stimmt das?', instr: 'Prüfe mit Zahlen. Schreibe richtig oder falsch.', n: 6, cols: 2, w: 4, gen: (rng, level, i) => {
    const [a, b] = pick(rng, [[9, 16], [16, 9], [4, 9], [25, 144], [36, 64], [4, 25], [9, 4], [16, 25], [100, 4], [81, 9]]); const A = Math.sqrt(a), B = Math.sqrt(b), k = [0, 1, 2, 1, 0, 3, 2, 1][i % 8], hi = Math.max(a, b), lo = Math.min(a, b);
    if (k === 0) return { q: '√' + a + ' + √' + b + ' = √' + (a + b) + ' {?}', a: 'falsch (' + (A + B) + ')', key: 'p' + (a + b) };
    if (k === 1) return { q: '√' + a + ' · √' + b + ' = √' + F(a * b) + ' {?}', a: 'richtig (' + A * B + ')', key: 'm' + a * b };
    if (k === 2) return { q: '√' + hi + ' − √' + lo + ' = √' + (hi - lo) + ' {?}', a: 'falsch (' + (Math.sqrt(hi) - Math.sqrt(lo)) + ')', key: 's' + hi + lo };
    return { q: '(√' + a + ')² = ' + a + ' {?}', a: 'richtig', key: 'q' + a }; } }));

  // ------------------------------------------------------------ Terme, Bruchterme
  add('m-terme', 1, task({ title: 'Vom Text zum Term', instr: 'Schreibe als Term mit x.', n: 6, cols: 1, w: 5, gen: (rng) => { const a = R(rng, 2, 9), b = R(rng, 2, 20); return pick(rng, [
    { q: 'das ' + a + '-Fache einer Zahl, vermehrt um ' + b + ': {?}', a: a + 'x + ' + b, key: 't1' + a }, { q: 'das ' + a + '-Fache einer Zahl, vermindert um ' + b + ': {?}', a: a + 'x − ' + b, key: 't2' + a },
    { q: 'der ' + { 2: 'zweite', 3: 'dritte', 4: 'vierte', 5: 'fünfte', 6: 'sechste', 7: 'siebte', 8: 'achte', 9: 'neunte' }[a] + ' Teil einer Zahl: {?}', a: 'x : ' + a, key: 't3' }, { q: 'die Summe aus einer Zahl und ' + b + ', multipliziert mit ' + a + ': {?}', a: a + ' · (x + ' + b + ')', key: 't4' },
    { q: 'das Quadrat einer Zahl, vermehrt um ' + b + ': {?}', a: 'x² + ' + b, key: 't5' }, { q: 'um ' + b + ' mehr als eine Zahl: {?}', a: 'x + ' + b, key: 't6' }, { q: 'die Differenz aus ' + (b + 10) + ' und dem ' + a + '-Fachen einer Zahl: {?}', a: (b + 10) + ' − ' + a + 'x', key: 't7' }]); } }), 'Du stellst einfache Terme auf.');
  add('m-terme', 2, task({ title: 'Umfang als Term', instr: 'Schreibe den Umfang so kurz wie möglich.', n: 5, cols: 1, w: 5, gen: (rng) => { const a = R(rng, 2, 9), b = R(rng, 1, 9), c = R(rng, 2, 8); return pick(rng, [
    { q: 'Rechteck mit den Seiten ' + a + 'x und ' + b + ': u = {?}', a: 2 * a + 'x + ' + 2 * b, key: 'u1' + a }, { q: 'Quadrat mit der Seite ' + a + 'x + ' + b + ': u = {?}', a: 4 * a + 'x + ' + 4 * b, key: 'u2' + a },
    { q: 'Dreieck mit den Seiten ' + a + 'x, ' + c + 'x und ' + b + ': u = {?}', a: (a + c) + 'x + ' + b, key: 'u3' + a }, { q: 'gleichschenkeliges Dreieck mit den Schenkeln ' + a + 'x und der Basis ' + b + ': u = {?}', a: 2 * a + 'x + ' + b, key: 'u4' + a },
    { q: 'Rechteck mit den Seiten x + ' + b + ' und ' + a + 'x: u = {?}', a: (2 * a + 2) + 'x + ' + 2 * b, key: 'u5' + a }]); } }));
  add('m-terme', 3, task({ title: 'Wo steckt der Fehler?', instr: 'Jede Umformung ist falsch. Schreibe das richtige Ergebnis.', n: 6, cols: 2, w: 5.5, gen: (rng) => { const a = R(rng, 2, 9), b = R(rng, 2, 9); return pick(rng, [
    { q: '(x + ' + a + ')² ≠ x² + ' + a * a + ' → {?}', a: 'x² + ' + 2 * a + 'x + ' + a * a, key: 'f1' + a }, { q: '(x − ' + a + ')² ≠ x² − ' + a * a + ' → {?}', a: 'x² − ' + 2 * a + 'x + ' + a * a, key: 'f2' + a },
    { q: a + ' · (x + ' + b + ') ≠ ' + a + 'x + ' + b + ' → {?}', a: a + 'x + ' + a * b, key: 'f3' + a }, { q: a + 'x + ' + b + ' ≠ ' + (a + b) + 'x → {?}', a: 'lässt sich nicht zusammenfassen', key: 'f4' },
    { q: 'x · x ≠ 2x → {?}', a: 'x²', key: 'f5' }, { q: '−(x − ' + a + ') ≠ −x − ' + a + ' → {?}', a: '−x + ' + a, key: 'f6' }]); } }));
  add('m-bruchterme', 1, task({ title: 'Termwert berechnen', instr: 'Setze die Zahl für x ein und berechne.', n: 6, cols: 2, w: 3, gen: (rng) => { const x = R(rng, 2, 9), b = R(rng, 1, 6), k = rng.int(2), n = k ? x + b : x > b ? x - b : x + b, plus = n === x + b, q = R(rng, 2, 8); return { q: frac(n * q, 'x ' + (plus ? '+ ' : '− ') + b) + ' &nbsp;für x = ' + x + ': {?}', a: String(q) }; } }));
  add('m-bruchterme', 2, task({ title: 'Erweitern', instr: 'Ergänze den Zähler.', n: 6, cols: 3, w: 2.4, gen: (rng) => { const a = R(rng, 2, 9), k = R(rng, 2, 6), v = rng.int(2); return v ? { q: frac(a, 'x') + ' = ' + frac('{?}', k + 'x'), a: String(a * k) } : { q: frac(a, 'x') + ' = ' + frac('{?}', 'x²'), a: a + 'x' }; } }));
  add('m-bruchterme', 3, texte('Zahlenrätsel mit Brüchen', 'Stelle eine Bruchgleichung auf und löse sie.', [
    (rng) => { const x = R(rng, 2, 9), q = R(rng, 2, 8); return { q: 'Dividiert man ' + x * q + ' durch eine Zahl, erhält man ' + q + '.', a: frac(x * q, 'x') + ' = ' + q + ' → x = ' + x }; },
    (rng) => { const x = R(rng, 3, 9), b = R(rng, 1, 6), q = R(rng, 2, 6); return { q: 'Dividiert man ' + (x + b) * q + ' durch eine um ' + b + ' vermehrte Zahl, erhält man ' + q + '.', a: frac((x + b) * q, 'x + ' + b) + ' = ' + q + ' → x = ' + x }; },
    (rng) => { const n = pick(rng, [4, 5, 6, 8]), p = R(rng, 6, 15); return { q: 'Eine Busfahrt kostet ' + n * p + ' €. Jedes Kind zahlt ' + p + ' €. Wie viele Kinder fahren mit?', a: frac(n * p, 'x') + ' = ' + p + ' → x = ' + n + ' Kinder' }; }
  ], 'br', 2, 1));

  // ------------------------------------------------------------ Römische Zahlen, Zweiersystem
  const rom = (n) => { const t = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; t.forEach(([v, z]) => { while (n >= v) { s += z; n -= v; } }); return s; };
  add('m-zahlensysteme', 1, task({ title: 'Rechnen wie die Römer', instr: 'Schreibe das Ergebnis als römische Zahl.', n: 8, cols: 2, w: 4.5, gen: (rng) => { const a = R(rng, 3, 30), b = R(rng, 2, 19); return rng.int(2) ? { q: rom(a) + ' + ' + rom(b), a: rom(a + b) + ' (' + a + ' + ' + b + ' = ' + (a + b) + ')' } : { q: rom(a + b) + ' − ' + rom(b), a: rom(a) + ' (' + (a + b) + ' − ' + b + ' = ' + a + ')' }; } }));
  add('m-zahlensysteme', 1, task({ title: 'Falsch geschrieben', instr: 'So schreibt man das nicht. Verbessere die römische Zahl.', n: 6, cols: 3, w: 3, gen: (rng) => { const l = [['IIII', 4], ['VIIII', 9], ['XXXX', 40], ['VX', 5], ['IIX', 8], ['LXXXX', 90], ['VV', 10], ['XIIII', 14], ['IL', 49], ['XVIIII', 19], ['XXXXII', 42], ['IC', 99]]; const x = pick(rng, l); return { q: x[0] + ' (gemeint: ' + x[1] + ') → {?}', a: rom(x[1]) }; } }));
  add('m-zahlensysteme', 3, task({ title: 'Gerade oder ungerade?', instr: 'Du erkennst es an der letzten Ziffer der Zahl im Zweiersystem.', n: 6, cols: 3, w: 4, gen: (rng) => { const n = R(rng, 9, 120); return { q: n.toString(2) + '<sub>2</sub> {?}', a: (n % 2 ? 'ungerade' : 'gerade') + ' (' + n + ')' }; } }));
  add('m-zahlensysteme', 3, texte('Zum Nachdenken', 'Begründe kurz.', [
    () => ({ q: 'Wie viele verschiedene Zahlen kann man mit vier Stellen im Zweiersystem darstellen (von 0000 bis 1111)?', a: '16 Zahlen (0 bis 15), denn 2 · 2 · 2 · 2 = 16' }),
    () => ({ q: 'Warum gibt es im Zweiersystem keine Ziffer 2?', a: 'Zwei Einer ergeben schon die nächste Stelle: 2 wird als 10 geschrieben.' }),
    () => ({ q: 'Im Zweiersystem hängt man an eine Zahl eine 0 an. Wie ändert sich die Zahl?', a: 'Sie verdoppelt sich, z. B. 101 (5) → 1010 (10).' }),
    () => ({ q: 'Welche römische Zahl unter 100 ist am längsten?', a: 'LXXXVIII (88) mit 8 Zeichen' })
  ], 'zs', 2, 1));

  // ------------------------------------------------------------ Maße
  const EINH = [['Eine Zimmertür ist etwa 2 {?} hoch.', 'm'], ['Ein Bleistift ist etwa 18 {?} lang.', 'cm'], ['Von Graz nach Wien sind es etwa 200 {?}.', 'km'], ['Eine Ein-Cent-Münze ist knapp 2 {?} dick.', 'mm'], ['Ein Apfel wiegt etwa 150 {?}.', 'g'], ['Eine Semmel wiegt etwa 5 {?}.', 'dag'],
    ['Ein Auto wiegt etwa 1,5 {?}.', 't'], ['Ein Neugeborenes wiegt etwa 3 {?}.', 'kg'], ['Eine Unterrichtsstunde dauert 50 {?}.', 'min'], ['Ein 100-Meter-Lauf dauert etwa 15 {?}.', 's'], ['Eine Nacht Schlaf dauert etwa 9 {?}.', 'h'], ['Ein Tischtennisball hat etwa 40 {?} Durchmesser.', 'mm'],
    ['Eine volle Badewanne fasst etwa 150 {?}.', 'l'], ['Ein Teelöffel fasst etwa 5 {?}.', 'ml'], ['Ein Klassenzimmer ist etwa 8 {?} lang.', 'm'], ['Ein Marathon ist etwa 42 {?} lang.', 'km'], ['Ein Brief wiegt etwa 20 {?}.', 'g'], ['Ein Elefant wiegt etwa 5 {?}.', 't']];
  add('m-masse', 1, task({ title: 'Welche Einheit passt?', instr: 'Ergänze: mm, cm, m, km, g, dag, kg, t, ml, l, s, min oder h.', n: 8, cols: 2, w: 2, gen: (rng) => { const x = pick(rng, EINH); return { q: x[0], a: x[1] }; } }), 'Du wählst passende Einheiten.');
  add('m-masse', 2, texte('Alltag', 'Wandle in passende Einheiten um. Schreibe die Rechnung und das Ergebnis.', [
    (rng) => { const p = pick(rng, [125, 250]), kg = pick(rng, [1.5, 2, 2.5]); return { q: 'Ein Sack Reis wiegt ' + F(kg) + ' kg. Wie viele Portionen zu ' + p + ' g sind das?', a: fmt(kg * 1000) + ' g : ' + p + ' g = ' + F(kg * 1000 / p) + ' Portionen' }; },
    (rng) => { const l = pick(rng, [1.5, 2, 3]), g = pick(rng, [250, 125]); return { q: 'Wie viele Gläser zu ' + g + ' ml kann man mit ' + F(l) + ' l Saft füllen?', a: fmt(l * 1000) + ' ml : ' + g + ' ml = ' + F(l * 1000 / g) + ' Gläser' }; },
    (rng) => { const m = pick(rng, [2.4, 3.6, 4.8]), c = pick(rng, [20, 30, 40]); return { q: 'Ein ' + F(m) + ' m langes Brett wird in Stücke zu ' + c + ' cm geschnitten. Wie viele Stücke sind es?', a: F(m * 100) + ' cm : ' + c + ' cm = ' + F(m * 100 / c) + ' Stücke' }; },
    (rng) => { const km = pick(rng, [1.2, 1.5, 1.8]), n = pick(rng, [4, 5]); return { q: 'Lena geht jeden Schultag ' + F(km) + ' km zur Schule und wieder zurück. Wie viele Kilometer sind das in ' + n + ' Tagen?', a: '2 · ' + F(km) + ' · ' + n + ' = ' + F(2 * km * n) + ' km' }; }
  ], 'ma', 3, 1));

  // ------------------------------------------------------------ Ganze Zahlen, Wachstum, Winkel, Vierecke, Funktionen
  add('m-negative', 2, texte('Kontostand und Höhe', 'Schreibe die Rechnung und das Ergebnis.', [
    (rng) => { const a = R(rng, 20, 90), b = a + R(rng, 10, 80); return { q: 'Auf einem Konto sind ' + a + ' €. Es werden ' + b + ' € abgebucht. Wie hoch ist der neue Kontostand?', a: a + ' − ' + b + ' = ' + F(a - b) + ' €' }; },
    (rng) => { const a = R(rng, 30, 120), b = a + R(rng, 20, 90); return { q: 'Ein Konto ist mit ' + a + ' € im Minus. Es werden ' + b + ' € eingezahlt. Wie hoch ist der neue Kontostand?', a: F(-a) + ' + ' + b + ' = ' + F(b - a) + ' €' }; },
    (rng) => { const a = R(rng, 12, 60), b = R(rng, 5, 40); return { q: 'Ein Taucher ist ' + a + ' m unter dem Meeresspiegel und taucht noch ' + b + ' m tiefer. In welcher Höhe ist er jetzt?', a: F(-a) + ' − ' + b + ' = ' + F(-a - b) + ' m' }; },
    (rng) => { const a = R(rng, 1, 4), b = R(rng, 5, 9); return { q: 'Ein Lift startet im ' + a + '. Untergeschoß (Stockwerk −' + a + ') und fährt ' + b + ' Stockwerke nach oben. Wo kommt er an?', a: F(-a) + ' + ' + b + ' = ' + (b - a) + ' → ' + (b - a) + '. Stock' }; }
  ], 'nz', 3, 1));
  add('m-negative', 3, stimmt('Stimmt das?', 8, 2, 5.5, (rng) => { const a = R(rng, 2, 12), b = R(rng, 2, 12), k = rng.int(4);
    if (k === 0) return ['(−' + a + ') · (−' + b + ')', F(a * b), F(-a * b)]; if (k === 1) return ['(−' + a + ') − (−' + b + ')', F(b - a), F(-a - b)];
    if (k === 2) return ['(−' + a + ') + (−' + b + ')', F(-a - b), F(a + b)]; return ['(−' + a * b + ') : (−' + b + ')', F(a), F(-a)]; }));
  add('m-wachstum', 1, task({ title: 'Vom Faktor zum Prozentsatz', instr: 'Schreibe z. B. „+15 %“ oder „−15 %“.', n: 8, cols: 4, w: 2.6, gen: (rng) => { const p = pick(rng, [2, 3, 4, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50]), s = rng.int(2) ? 1 : -1; return { q: 'Faktor ' + F(1 + s * p / 100) + ': {?}', a: (s > 0 ? '+' : '−') + p + ' %' }; } }));
  add('m-wachstum', 2, texte('Wachstum im Alltag', 'Schreibe die Rechnung und das Ergebnis. Runde sinnvoll.', [
    (rng) => { const n = 1000 * R(rng, 2, 9), p = pick(rng, [2, 3, 5]); return { q: 'Eine Gemeinde hat ' + fmt(n) + ' Einwohner und wächst jedes Jahr um ' + p + ' %. Wie viele Einwohner hat sie nach 2 Jahren?', a: fmt(n) + ' · ' + F(1 + p / 100) + '² ≈ ' + fmt(Math.round(n * (1 + p / 100) ** 2)) }; },
    (rng) => { const k = 1000 * R(rng, 12, 30), p = pick(rng, [10, 20]); return { q: 'Ein Auto kostet ' + fmt(k) + ' € und verliert jedes Jahr ' + p + ' % an Wert. Wie viel ist es nach 2 Jahren wert?', a: fmt(k) + ' · ' + F(1 - p / 100) + '² = ' + fmt(round(k * (1 - p / 100) ** 2, 2)) + ' €' }; },
    (rng) => { const f = 10 * R(rng, 20, 60), p = pick(rng, [50, 100]); return { q: 'Ein Kanal hat ' + f + ' Abos. Die Zahl wächst jeden Monat um ' + p + ' %. Wie viele Abos sind es nach 2 Monaten?', a: f + ' · ' + F(1 + p / 100) + '² = ' + fmt(f * (1 + p / 100) ** 2) }; }
  ], 'wa', 2, 2));
  add('m-winkel', 2, task({ title: 'Welche Winkelart ist das?', instr: 'spitz, recht, stumpf, gestreckt oder erhaben', n: 9, cols: 3, w: 4, gen: (rng, level, i) => { const d = [R(rng, 5, 89), R(rng, 91, 179), R(rng, 181, 355), 90, R(rng, 5, 89), R(rng, 181, 355), R(rng, 91, 179), 180, R(rng, 70, 89)][(i * 4 + 2) % 9]; return { q: d + '°: {?}', a: d < 90 ? 'spitz' : d === 90 ? 'recht' : d < 180 ? 'stumpf' : d === 180 ? 'gestreckt' : 'erhaben' }; } }));
  add('m-vierecke', 1, texte('Flächen im Alltag', 'Schreibe die Formel, die Rechnung und das Ergebnis.', [
    (rng) => { const g = 2 * R(rng, 2, 6), h = R(rng, 2, 9); return { q: 'Ein dreieckiges Segel ist unten ' + g + ' m breit und ' + h + ' m hoch. Wie viel m² Stoff sind das?', a: 'A = ' + g + ' · ' + h + ' : 2 = ' + F(g * h / 2) + ' m²' }; },
    (rng) => { const a = R(rng, 6, 20), h = R(rng, 4, 12); return { q: 'Ein Beet hat die Form eines Parallelogramms (Seite ' + a + ' m, Höhe ' + h + ' m). Wie groß ist es?', a: 'A = ' + a + ' · ' + h + ' = ' + F(a * h) + ' m²' }; },
    (rng) => { const g = 2 * R(rng, 3, 9), h = R(rng, 3, 9); return { q: 'Ein dreieckiger Wimpel ist ' + 5 * g + ' cm breit und ' + 5 * h + ' cm hoch. Wie viel Stoff braucht man für 10 Wimpel?', a: '10 · ' + 5 * g + ' · ' + 5 * h + ' : 2 = ' + F(10 * 25 * g * h / 2) + ' cm²' }; }
  ], 'vi', 2, 2));
  add('m-funktionen', 2, task({ title: 'Liegt der Punkt auf der Geraden?', instr: 'Setze die Koordinaten ein. Schreibe ja oder nein.', n: 4, cols: 2, w: 3.5, gen: (rng) => { const k = pick(rng, [-3, -2, -1, 1, 2, 3]), d = R(rng, -4, 4), x = R(rng, -4, 5), ok = rng.int(2) === 0, y = k * x + d + (ok ? 0 : pick(rng, [-1, 1, 2]));
    return { q: 'y = ' + (k === 1 ? 'x' : k === -1 ? '−x' : F(k) + 'x') + (d ? (d > 0 ? ' + ' : ' − ') + Math.abs(d) : '') + ', P(' + F(x) + ' | ' + F(y) + '): {?}', a: ok ? 'ja' : 'nein (y = ' + F(k * x + d) + ')', key: k + '/' + d + '/' + x }; } }));
})();
