/* Mathematik: Sachaufgaben aus dem Alltag (Stufe 1–4 ≈ 1.–4. Klasse).
   Jede Aufgabe wird neu erzeugt; die Lösung zeigt den Rechenweg Schritt für Schritt und einen Antwortsatz.
   Aufgabenformen: Plan (gegeben – gesucht – Rechnung – Antwort), Welche Rechnung passt?, Rechnen mit Antwortsatz,
   Was brauchst du nicht? (eine Angabe ist überflüssig). */
(function () {
  const M = UB.M, { R, fmt, round, frac, karo } = M;
  const { sol, box } = UB;
  const MI = M.MINUS;
  const F = (x) => fmt(round(x, 6));
  const E2 = (c) => fmt(c / 100, 2) + ' €';                                  // Cent → „4,80 €“
  const EU = (x) => (Number.isInteger(round(x, 2)) ? fmt(round(x, 2)) : fmt(round(x, 2), 2)) + ' €';   // Euro → „60 €“ / „4,80 €“
  const E2n = (c) => fmt(c / 100, 2);                                         // ohne €-Zeichen (für Rechnungen)
  const hm = (m) => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
  const dauer = (m) => (m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min');
  const sup = (b, e) => b + '<sup>' + e + '</sup>';
  const pick = (rng, a) => a[rng.int(a.length)];
  // Name, er/sie, Er/Sie, Dativ (ihrem/seinem), Nominativ (Ihr/Sein)
  const KIDS = [['Lena', 'sie', 'Sie', 'ihrem', 'Ihr'], ['Max', 'er', 'Er', 'seinem', 'Sein'], ['Mia', 'sie', 'Sie', 'ihrem', 'Ihr'], ['Jonas', 'er', 'Er', 'seinem', 'Sein'],
    ['Emma', 'sie', 'Sie', 'ihrem', 'Ihr'], ['Amir', 'er', 'Er', 'seinem', 'Sein'], ['Sophie', 'sie', 'Sie', 'ihrem', 'Ihr'], ['Elias', 'er', 'Er', 'seinem', 'Sein'],
    ['Sara', 'sie', 'Sie', 'ihrem', 'Ihr'], ['Luca', 'er', 'Er', 'seinem', 'Sein'], ['Hanna', 'sie', 'Sie', 'ihrem', 'Ihr'], ['David', 'er', 'Er', 'seinem', 'Sein']];
  const kid = (rng) => { const k = pick(rng, KIDS); return { n: k[0], p: k[1], P: k[2], d: k[3], Pos: k[4], gen: /[sxzß]$/.test(k[0]) ? k[0] + '’' : k[0] + 's' }; };
  const FAM = ['Huber', 'Gruber', 'Berger', 'Wagner', 'Pichler', 'Moser', 'Steiner', 'Hofer'];

  // Aufgabe: t = Sachverhalt, f = Frage, x = überflüssige Angabe (optional), g = gegeben, s = gesucht, r = Rechenschritte, a = Antwortsatz,
  // ok/bad = richtige und falsche Rechnung für „Welche Rechnung passt?“ (optional)
  const P = (o) => o;

  // ================================================================ Stufe 1 (natürliche Zahlen, Geld, Zeit, Maße)
  const S1 = [
    (rng) => { const k = kid(rng), n = R(rng, 2, 5), p = R(rng, 8, 18) * 10; let m, q; do { m = R(rng, 2, 4); q = R(rng, 5, 15) * 10; } while (m === n || q === p); const tot = n * p + m * q, pay = tot < 1000 ? 10 : 20;
      return P({ t: k.n + ' kauft ' + n + ' Hefte zu je ' + E2(p) + ' und ' + m + ' Stifte zu je ' + E2(q) + '. ' + k.P + ' zahlt mit einem ' + pay + '-€-Schein.', f: 'Wie viel Geld bekommt ' + k.p + ' zurück?',
        x: 'Im Geschäft gibt es ' + R(rng, 20, 40) + ' verschiedene Hefte.',
        g: [n + ' Hefte zu je ' + E2(p), m + ' Stifte zu je ' + E2(q), 'bezahlt mit ' + pay + ' €'], s: 'Rückgeld',
        r: [n + ' · ' + E2(p) + ' = ' + E2(n * p), m + ' · ' + E2(q) + ' = ' + E2(m * q), E2(n * p) + ' + ' + E2(m * q) + ' = ' + E2(tot), E2(pay * 100) + ' ' + MI + ' ' + E2(tot) + ' = ' + E2(pay * 100 - tot)],
        a: k.n + ' bekommt ' + E2(pay * 100 - tot) + ' zurück.' }); },
    (rng) => { const per = R(rng, 6, 15), n = R(rng, 38, 52), B = per * n;
      return P({ t: 'Die 1a und die 1b fahren gemeinsam ins Museum. Der Bus kostet ' + B + ' €. Es fahren ' + n + ' Kinder mit.', f: 'Wie viel muss jedes Kind für den Bus zahlen?',
        x: 'Die Fahrt dauert ' + R(rng, 35, 55) + ' Minuten.', g: ['Bus: ' + B + ' €', n + ' Kinder'], s: 'Preis pro Kind',
        r: [B + ' € : ' + n + ' = ' + per + ' €'], a: 'Jedes Kind zahlt ' + per + ' €.', ok: B + ' : ' + n, bad: [B + ' · ' + n, B + ' ' + MI + ' ' + n] }); },
    (rng) => { const fam = pick(rng, FAM), k = R(rng, 3, 6), p = R(rng, 65, 95) * 10;
      return P({ t: 'Familie ' + fam + ' geht ins Kino. Eine Karte kostet ' + E2(p) + '. Sie kaufen ' + k + ' Karten.', f: 'Wie viel zahlen sie zusammen?',
        x: 'Der Film dauert ' + R(rng, 90, 125) + ' Minuten.', g: [k + ' Karten', 'eine Karte: ' + E2(p)], s: 'Preis für alle Karten',
        r: [k + ' · ' + E2(p) + ' = ' + E2(k * p)], a: 'Sie zahlen zusammen ' + E2(k * p) + '.', ok: k + ' · ' + E2n(p), bad: [k + ' + ' + E2n(p), E2n(p) + ' : ' + k] }); },
    (rng) => { const st = 15 * 60 + R(rng, 0, 45) * 5, d = R(rng, 17, 27) * 5, end = st + d;
      return P({ t: 'Ein Film beginnt um ' + hm(st) + ' Uhr. Er dauert ' + d + ' Minuten.', f: 'Um wie viel Uhr ist der Film aus?',
        x: 'Eine Karte kostet ' + E2(R(rng, 75, 95) * 10) + '.', g: ['Beginn: ' + hm(st) + ' Uhr', 'Dauer: ' + d + ' min'], s: 'Ende des Films',
        r: [d + ' min = ' + dauer(d), hm(st) + ' Uhr + ' + dauer(d) + ' = ' + hm(end) + ' Uhr'], a: 'Der Film ist um ' + hm(end) + ' Uhr aus.' }); },
    (rng) => { const k = kid(rng), it = pick(rng, [['einen Fahrradhelm', 'Der Helm'], ['Kopfhörer', 'Die Kopfhörer'], ['ein Skateboard', 'Das Skateboard'], ['eine Sportuhr', 'Die Sportuhr']]), a = R(rng, 10, 40), w = R(rng, 3, 8), n = R(rng, 4, 10), Z = a + w * n;
      return P({ t: k.n + ' möchte ' + it[0] + ' um ' + Z + ' € kaufen. ' + k.P + ' hat schon ' + a + ' €. Jede Woche spart ' + k.p + ' ' + w + ' € dazu.', f: 'Wie viele Wochen muss ' + k.p + ' noch sparen?',
        x: 'Das Geschäft ist ' + R(rng, 2, 6) + ' km entfernt.', g: ['Preis: ' + Z + ' €', 'schon gespart: ' + a + ' €', 'pro Woche: ' + w + ' €'], s: 'Anzahl der Wochen',
        r: [Z + ' € ' + MI + ' ' + a + ' € = ' + (Z - a) + ' €', (Z - a) + ' € : ' + w + ' € = ' + n], a: k.n + ' muss noch ' + n + ' Wochen sparen.' }); },
    (rng) => { const k = kid(rng), n = R(rng, 5, 15);
      return P({ t: 'Eine Runde auf dem Sportplatz ist 400 m lang. ' + k.n + ' läuft ' + n + ' Runden.', f: 'Wie viele Meter läuft ' + k.p + '? Wie viele Kilometer sind das?',
        x: k.P + ' braucht für eine Runde ' + R(rng, 2, 3) + ' Minuten.', g: ['1 Runde: 400 m', n + ' Runden'], s: 'Strecke in m und km',
        r: [n + ' · 400 m = ' + n * 400 + ' m', fmt(n * 400) + ' m = ' + F(n * 0.4) + ' km'], a: k.n + ' läuft ' + fmt(n * 400) + ' m, das sind ' + F(n * 0.4) + ' km.', ok: n + ' · 400', bad: [n + ' + 400', '400 : ' + n] }); },
    (rng) => { let n, g; do { n = R(rng, 21, 31); g = R(rng, 4, 6); } while (n % g === 0); const q = Math.floor(n / g), re = n % g;
      return P({ t: n + ' Kinder feiern ein Klassenfest. An einen Tisch passen ' + g + ' Kinder.', f: 'Wie viele Tische braucht man mindestens?',
        x: 'Das Fest beginnt um ' + R(rng, 14, 17) + ' Uhr.', g: [n + ' Kinder', g + ' Kinder pro Tisch'], s: 'Anzahl der Tische',
        r: [n + ' : ' + g + ' = ' + q + ' Rest ' + re, 'Für die restlichen ' + re + (re === 1 ? ' Kind' : ' Kinder') + ' braucht man noch einen Tisch: ' + q + ' + 1 = ' + (q + 1)], a: 'Man braucht mindestens ' + (q + 1) + ' Tische.' }); },
    (rng) => { const k = kid(rng), a = R(rng, 62, 81), b = R(rng, 10, 13);
      return P({ t: k.n + ' ist ' + b + ' Jahre alt. ' + k.Pos + ' Opa ist ' + a + ' Jahre alt.', f: 'Um wie viele Jahre ist der Opa älter?',
        x: k.Pos + 'e Oma ist ' + (a - R(rng, 1, 4)) + ' Jahre alt.', g: [k.n + ': ' + b + ' Jahre', 'Opa: ' + a + ' Jahre'], s: 'Altersunterschied',
        r: [a + ' ' + MI + ' ' + b + ' = ' + (a - b)], a: 'Der Opa ist ' + (a - b) + ' Jahre älter.', ok: a + ' ' + MI + ' ' + b, bad: [a + ' + ' + b, a + ' : ' + b] }); },
    (rng) => { const k = kid(rng), dep = 6 * 60 + R(rng, 0, 23) * 5 + rng.pick([0, 0, 3, 7]), d = R(rng, 65, 170), arr = dep + d;
      const nh = Math.ceil(dep / 60) * 60, m1 = nh - dep, hh = Math.floor(arr / 60) * 60, m3 = arr - hh, full = (hh - nh) / 60;
      const steps = [];
      if (m1) steps.push('von ' + hm(dep) + ' bis ' + hm(nh) + ' Uhr: ' + m1 + ' min');
      if (full) steps.push('von ' + hm(nh) + ' bis ' + hm(hh) + ' Uhr: ' + full + ' h');
      if (m3) steps.push('von ' + hm(hh) + ' bis ' + hm(arr) + ' Uhr: ' + m3 + ' min');
      steps.push('zusammen: ' + dauer(d));
      return P({ t: k.n + ' fährt mit dem Zug zur Oma. Der Zug fährt um ' + hm(dep) + ' Uhr ab und kommt um ' + hm(arr) + ' Uhr an.', f: 'Wie lange dauert die Fahrt?',
        x: 'Die Fahrkarte kostet ' + E2(R(rng, 150, 290) * 10) + '.', g: ['Abfahrt: ' + hm(dep) + ' Uhr', 'Ankunft: ' + hm(arr) + ' Uhr'], s: 'Fahrzeit',
        r: steps, a: 'Die Fahrt dauert ' + dauer(d) + '.' }); },
    (rng) => { const r = R(rng, 3, 6), b = R(rng, 4, 6), n = R(rng, 18, 30);
      return P({ t: 'In der Schulbibliothek stehen ' + r + ' Regale. Jedes Regal hat ' + b + ' Bretter. Auf jedem Brett stehen ' + n + ' Bücher.', f: 'Wie viele Bücher sind das zusammen?',
        x: 'Die Bibliothek ist an ' + R(rng, 3, 4) + ' Tagen in der Woche offen.', g: [r + ' Regale', b + ' Bretter pro Regal', n + ' Bücher pro Brett'], s: 'Anzahl der Bücher',
        r: [r + ' · ' + b + ' = ' + r * b + ' Bretter', r * b + ' · ' + n + ' = ' + r * b * n + ' Bücher'], a: 'Es sind ' + r * b * n + ' Bücher.', ok: r + ' · ' + b + ' · ' + n, bad: [r + ' + ' + b + ' + ' + n, r + ' · ' + b + ' + ' + n] }); },
    (rng) => { const k = kid(rng), m = R(rng, 10, 25);
      return P({ t: k.n + ' bekommt jeden Monat ' + m + ' € Taschengeld.', f: 'Wie viel Taschengeld bekommt ' + k.p + ' in einem Jahr?',
        x: k.P + ' ist ' + R(rng, 10, 12) + ' Jahre alt.', g: ['pro Monat: ' + m + ' €', '1 Jahr = 12 Monate'], s: 'Taschengeld in einem Jahr',
        r: ['1 Jahr = 12 Monate', '12 · ' + m + ' € = ' + 12 * m + ' €'], a: k.n + ' bekommt ' + 12 * m + ' € im Jahr.', ok: '12 · ' + m, bad: ['12 + ' + m, m + ' : 12'] }); },
    (rng) => { const k = kid(rng), j = R(rng, 3, 7) * 50, fl = pick(rng, [500, 750, 1000]), bk = R(rng, 1, 2), bg = R(rng, 1, 9) * 100, b = bk * 1000 + bg, tot = j + fl + b;
      return P({ t: 'In ' + k.gen + ' Rucksack sind die Jause (' + j + ' g), eine Trinkflasche (' + fl + ' g) und Bücher (' + bk + ' kg ' + bg + ' g).', f: 'Wie schwer ist alles zusammen? Gib das Ergebnis in kg und g an.',
        g: ['Jause: ' + j + ' g', 'Flasche: ' + fl + ' g', 'Bücher: ' + bk + ' kg ' + bg + ' g'], s: 'Gesamtgewicht',
        r: [bk + ' kg ' + bg + ' g = ' + fmt(b) + ' g', j + ' g + ' + fl + ' g + ' + fmt(b) + ' g = ' + fmt(tot) + ' g', fmt(tot) + ' g = ' + Math.floor(tot / 1000) + ' kg ' + tot % 1000 + ' g'],
        a: 'Alles zusammen wiegt ' + Math.floor(tot / 1000) + ' kg ' + tot % 1000 + ' g.' }); }
  ];

  // ================================================================ Stufe 2 (Dezimalzahlen, Brüche, Schlussrechnung, Prozent, Flächen)
  const S2 = [
    (rng) => { const it = pick(rng, ['Äpfel', 'Tomaten', 'Kartoffeln', 'Bananen']), a = R(rng, 2, 4), c = R(rng, 12, 35) * 10; let b; do { b = R(rng, 5, 8); } while (b === a);
      return P({ t: a + ' kg ' + it + ' kosten ' + E2(a * c) + '.', f: 'Wie viel kosten ' + b + ' kg ' + it + '?',
        x: 'Eine Melone kostet ' + E2(R(rng, 19, 39) * 10) + '.', g: [a + ' kg kosten ' + E2(a * c)], s: 'Preis für ' + b + ' kg',
        r: ['1 kg: ' + E2(a * c) + ' : ' + a + ' = ' + E2(c), b + ' kg: ' + E2(c) + ' · ' + b + ' = ' + E2(b * c)], a: b + ' kg ' + it + ' kosten ' + E2(b * c) + '.',
        ok: E2n(a * c) + ' : ' + a + ' · ' + b, bad: [E2n(a * c) + ' · ' + a + ' : ' + b, E2n(a * c) + (a * c + 100 * b === b * c ? ' ' + MI + ' ' : ' + ') + b] }); },
    (rng) => { let w1, d1, w2, T; do { w1 = R(rng, 2, 6); d1 = R(rng, 3, 12); T = w1 * d1; w2 = R(rng, 2, 8); } while (w2 === w1 || T % w2 !== 0 || T / w2 < 2);
      return P({ t: w1 + ' Maler streichen den Turnsaal in ' + d1 + ' Tagen.', f: 'Wie lange brauchen ' + w2 + ' Maler, wenn alle gleich schnell arbeiten?',
        x: 'Der Turnsaal ist ' + R(rng, 24, 40) + ' m lang.', g: [w1 + ' Maler brauchen ' + d1 + ' Tage'], s: 'Tage für ' + w2 + ' Maler',
        r: ['1 Maler: ' + d1 + ' · ' + w1 + ' = ' + T + ' Tage', w2 + ' Maler: ' + T + ' : ' + w2 + ' = ' + T / w2 + ' Tage'], a: w2 + ' Maler brauchen ' + T / w2 + ' Tage.',
        ok: d1 + ' · ' + w1 + ' : ' + w2, bad: [d1 + ' : ' + w1 + ' · ' + w2, d1 + ' · ' + w2 + ' : ' + w1] }); },
    (rng) => { const p = pick(rng, [10, 20, 25, 50]), P0 = R(rng, 4, 16) * 5 * (p === 25 ? 4 : p === 10 ? 2 : 1), d = P0 * p / 100;
      return P({ t: 'Eine Jacke kostet ' + P0 + ' €. Im Abverkauf gibt es ' + p + ' % Rabatt.', f: 'Wie viel kostet die Jacke jetzt?',
        x: 'Die Jacke gibt es in ' + R(rng, 3, 5) + ' Farben.', g: ['Preis: ' + P0 + ' €', 'Rabatt: ' + p + ' %'], s: 'neuer Preis',
        r: [p + ' % von ' + P0 + ' € = ' + P0 + ' € : ' + 100 / p + ' = ' + EU(d), P0 + ' € ' + MI + ' ' + EU(d) + ' = ' + EU(P0 - d)], a: 'Die Jacke kostet jetzt ' + EU(P0 - d) + '.',
        ok: P0 + ' ' + MI + ' ' + P0 + ' : ' + 100 / p, bad: [P0 + (P0 === 100 ? ' + ' : ' ' + MI + ' ') + p, p === 50 ? P0 + ' + ' + P0 + ' : 2' : P0 + ' : ' + 100 / p] }); },
    (rng) => { const [z, n] = pick(rng, [[3, 4], [2, 3], [3, 5], [5, 6], [2, 5], [4, 5]]); let k; do { k = R(rng, 20, 30); } while (k % n !== 0); const res = k / n * z;
      return P({ t: 'In der Klasse sind ' + k + ' Kinder. ' + frac(z, n) + ' der Kinder fahren mit auf Skikurs.', f: 'Wie viele Kinder fahren mit?',
        x: 'Der Skikurs dauert ' + R(rng, 4, 5) + ' Tage.', g: [k + ' Kinder', frac(z, n) + ' fahren mit'], s: 'Anzahl der Kinder auf Skikurs',
        r: [k + ' : ' + n + ' = ' + k / n, k / n + ' · ' + z + ' = ' + res], a: res + ' Kinder fahren mit auf Skikurs.',
        ok: k + ' : ' + n + ' · ' + z, bad: [k + ' · ' + n + ' : ' + z, k + (k - z === res ? ' + ' : ' ' + MI + ' ') + z] }); },
    (rng) => { const a = R(rng, 30, 55) / 10, b = R(rng, 25, 40) / 10, p = R(rng, 9, 25), A = round(a * b, 2), c = round(A * p, 2);
      return P({ t: 'Ein Zimmer ist ' + F(a) + ' m lang und ' + F(b) + ' m breit. Es bekommt einen neuen Boden. 1 m² Boden kostet ' + p + ' €.', f: 'Wie viel kostet der Boden für das ganze Zimmer?',
        x: 'Das Zimmer hat ' + R(rng, 2, 3) + ' Fenster.', g: ['Länge: ' + F(a) + ' m', 'Breite: ' + F(b) + ' m', '1 m²: ' + p + ' €'], s: 'Kosten für den Boden',
        r: ['A = ' + F(a) + ' m · ' + F(b) + ' m = ' + F(A) + ' m²', F(A) + ' · ' + p + ' € = ' + EU(c)], a: 'Der Boden kostet ' + EU(c) + '.' }); },
    (rng) => { const a = R(rng, 12, 30), b = R(rng, 8, 20), p = R(rng, 8, 25), u = 2 * (a + b);
      return P({ t: 'Ein rechteckiger Garten ist ' + a + ' m lang und ' + b + ' m breit. Er bekommt rundherum einen Zaun. 1 m Zaun kostet ' + p + ' €.', f: 'Wie viel kostet der Zaun?',
        x: 'Im Garten stehen ' + R(rng, 3, 8) + ' Obstbäume.', g: ['Länge: ' + a + ' m', 'Breite: ' + b + ' m', '1 m Zaun: ' + p + ' €'], s: 'Kosten für den Zaun',
        r: ['u = 2 · (' + a + ' m + ' + b + ' m) = ' + u + ' m', u + ' · ' + p + ' € = ' + fmt(u * p) + ' €'], a: 'Der Zaun kostet ' + fmt(u * p) + ' €.',
        ok: '(' + a + ' + ' + b + ') · 2 · ' + p, bad: [a + ' · ' + b + ' · ' + p, '(' + a + ' + ' + b + ') · ' + p] }); },
    (rng) => { const v = [0, 1, 2, 3, 4].map(() => R(rng, 12, 24)), s = v.reduce((x, y) => x + y, 0), m = round(s / 5, 1);
      return P({ t: 'Die Klasse misst eine Woche lang zu Mittag die Temperatur: Mo ' + v[0] + ' °C, Di ' + v[1] + ' °C, Mi ' + v[2] + ' °C, Do ' + v[3] + ' °C, Fr ' + v[4] + ' °C.', f: 'Wie hoch ist der Mittelwert?',
        g: ['5 Werte: ' + v.join(', ') + ' (°C)'], s: 'Mittelwert',
        r: [v.join(' + ') + ' = ' + s, s + ' : 5 = ' + F(m)], a: 'Der Mittelwert ist ' + F(m) + ' °C.' }); },
    (rng) => { const per = R(rng, 5, 12) * 10, n1 = 4, n2 = pick(rng, [2, 6, 8, 10]);
      return P({ t: 'Für Palatschinken für ' + n1 + ' Personen braucht man ' + per * n1 + ' g Mehl.', f: 'Wie viel Mehl braucht man für ' + n2 + ' Personen?',
        x: 'Eine Palatschinke bäckt ' + R(rng, 2, 4) + ' Minuten.', g: [n1 + ' Personen: ' + per * n1 + ' g Mehl'], s: 'Mehl für ' + n2 + ' Personen',
        r: ['1 Person: ' + per * n1 + ' g : ' + n1 + ' = ' + per + ' g', n2 + ' Personen: ' + per + ' g · ' + n2 + ' = ' + fmt(per * n2) + ' g'], a: 'Für ' + n2 + ' Personen braucht man ' + fmt(per * n2) + ' g Mehl.',
        ok: per * n1 + ' : ' + n1 + ' · ' + n2, bad: [per * n1 + ' · ' + n2, per * n1 + ' + ' + n2] }); },
    (rng) => { const sc = pick(rng, [25000, 50000]), d = R(rng, 6, 24) / 2, cm = d * sc, km = cm / 100000;
      return P({ t: 'Auf einer Wanderkarte im Maßstab 1 : ' + fmt(sc) + ' ist ein Weg ' + F(d) + ' cm lang.', f: 'Wie lang ist der Weg in Wirklichkeit? Gib das Ergebnis in km an.',
        x: 'Der Weg führt auf einen ' + fmt(R(rng, 14, 22) * 100) + ' m hohen Berg.', g: ['Maßstab 1 : ' + fmt(sc), 'auf der Karte: ' + F(d) + ' cm'], s: 'wirkliche Länge in km',
        r: [F(d) + ' cm · ' + fmt(sc) + ' = ' + fmt(cm) + ' cm', fmt(cm) + ' cm = ' + fmt(cm / 100) + ' m = ' + F(km) + ' km'], a: 'Der Weg ist ' + F(km) + ' km lang.',
        ok: F(d) + ' · ' + fmt(sc), bad: [F(d) + ' : ' + fmt(sc), F(d) + ' + ' + fmt(sc)] }); },
    (rng) => { const w = pick(rng, [0.25, 0.5, 0.75, 1.5, 0.4, 1.2]), p = R(rng, 98, 248) * 10, raw = w * p, c = Math.round(raw);
      return P({ t: '1 kg Bergkäse kostet ' + E2(p) + '. Papa kauft ' + F(w) + ' kg.', f: 'Wie viel muss er zahlen?',
        x: 'Im Geschäft gibt es ' + R(rng, 8, 15) + ' Käsesorten.', g: ['1 kg: ' + E2(p), 'gekauft: ' + F(w) + ' kg'], s: 'Preis',
        r: [F(w) + ' · ' + E2(p) + ' = ' + (Math.abs(raw - c) > 1e-9 ? fmt(raw / 100, 3) + ' € ≈ ' : '') + E2(c)], a: 'Papa zahlt ' + E2(c) + '.',
        ok: F(w) + ' · ' + E2n(p), bad: [E2n(p) + ' : ' + F(w), E2n(p) + ' + ' + F(w)] }); },
    (rng) => { const m = R(rng, 8, 25) * 100 - 10, D = R(rng, 5, 30) * 10, s = 24 * m;
      return P({ t: 'Ein Handyvertrag kostet ' + E2(m) + ' im Monat und läuft 24 Monate. Das Handy kostet einmalig ' + D + ' €.', f: 'Wie viel zahlt man insgesamt?',
        x: 'Man hat ' + R(rng, 10, 40) + ' GB Daten im Monat.', g: ['pro Monat: ' + E2(m), '24 Monate', 'Handy: ' + D + ' €'], s: 'Gesamtkosten',
        r: ['24 · ' + E2(m) + ' = ' + E2(s), E2(s) + ' + ' + D + ' € = ' + E2(s + D * 100)], a: 'Man zahlt insgesamt ' + E2(s + D * 100) + '.' }); }
  ];

  // ================================================================ Stufe 3 (Prozent, Zinsen, Pythagoras, Volumen, Geschwindigkeit, ganze Zahlen)
  const fak = (p) => fmt(1 + p / 100), fakm = (p) => fmt(1 - p / 100);
  const S3 = [
    (rng) => { const p = pick(rng, [5, 8, 10, 12, 15, 20]), P0 = R(rng, 2, 9) * 50 / (p === 8 || p === 12 ? 2 : 1), inc = round(P0 * p / 100, 2);
      return P({ t: 'Ein Jahresticket für den Bus kostet ' + EU(P0) + '. Der Preis steigt um ' + p + ' %.', f: 'Wie viel kostet das Ticket danach?',
        x: 'Es gilt für ' + R(rng, 2, 4) + ' Zonen.', g: ['Preis: ' + EU(P0), 'Erhöhung: ' + p + ' %'], s: 'neuer Preis',
        r: [p + ' % von ' + EU(P0) + ' = ' + EU(inc), EU(P0) + ' + ' + EU(inc) + ' = ' + EU(P0 + inc), 'oder kurz: ' + fmt(P0) + ' · ' + fak(p) + ' = ' + EU(P0 + inc)], a: 'Das Ticket kostet danach ' + EU(P0 + inc) + '.',
        ok: fmt(P0) + ' · ' + fak(p), bad: [P0 === 100 ? fmt(P0) + ' : ' + fak(p) : fmt(P0) + ' + ' + p, fmt(P0) + ' · ' + fakm(p)] }); },
    (rng) => { const p = pick(rng, [10, 20, 25, 30, 40]), G = p === 25 ? R(rng, 3, 10) * 20 : R(rng, 4, 20) * 10, paid = G * (100 - p) / 100;
      return P({ t: 'Nach ' + p + ' % Rabatt kosten Sportschuhe ' + EU(paid) + '.', f: 'Wie viel kosteten die Schuhe vorher?',
        x: 'Die Schuhe gibt es in den Größen 36 bis 45.', g: ['Preis nach Rabatt: ' + EU(paid), 'Rabatt: ' + p + ' %'], s: 'Preis vorher (100 %)',
        r: [(100 - p) + ' % ≙ ' + EU(paid), '1 % ≙ ' + EU(paid) + ' : ' + (100 - p) + ' = ' + EU(G / 100), '100 % ≙ ' + EU(G / 100) + ' · 100 = ' + EU(G)], a: 'Die Schuhe kosteten vorher ' + EU(G) + '.',
        ok: fmt(paid) + ' : ' + fakm(p), bad: [fmt(paid) + (paid + p === G ? ' ' + MI + ' ' : ' + ') + p, fmt(paid) + ' · ' + fak(p)] }); },
    (rng) => { const k = kid(rng), K = R(rng, 5, 40) * 200, p = pick(rng, [1, 1.5, 2, 2.5, 3]), Z = K * p / 100, ke = Z / 4, net = Z - ke;
      return P({ t: k.n + ' legt ' + fmt(K) + ' € auf ein Sparbuch. Die Bank zahlt ' + F(p) + ' % Zinsen pro Jahr. Davon gehen 25 % KESt an den Staat.', f: 'Wie viel Geld ist nach einem Jahr auf dem Sparbuch?',
        g: ['Kapital: ' + fmt(K) + ' €', 'Zinssatz: ' + F(p) + ' %', 'KESt: 25 %'], s: 'Kontostand nach 1 Jahr',
        r: ['Zinsen: ' + fmt(K) + ' € · ' + F(p) + ' : 100 = ' + EU(Z), 'KESt: ' + EU(Z) + ' : 4 = ' + EU(ke), EU(Z) + ' ' + MI + ' ' + EU(ke) + ' = ' + EU(net), fmt(K) + ' € + ' + EU(net) + ' = ' + EU(K + net)],
        a: 'Nach einem Jahr sind ' + EU(K + net) + ' auf dem Sparbuch.' }); },
    (rng) => { const L = pick(rng, [3, 3.5, 4, 5, 6]), a = R(rng, 8, 15) / 10, d = round(L * L - a * a, 4), h = round(Math.sqrt(d), 2);
      return P({ t: 'Eine ' + F(L) + ' m lange Leiter lehnt an einer Hauswand. Unten steht sie ' + F(a) + ' m von der Wand weg.', f: 'Wie hoch reicht die Leiter an der Wand?',
        x: 'Die Hauswand ist ' + R(rng, 7, 10) + ' m hoch.', g: ['Leiter: ' + F(L) + ' m', 'Abstand unten: ' + F(a) + ' m'], s: 'Höhe h an der Wand',
        r: ['h² = ' + F(L) + '² ' + MI + ' ' + F(a) + '² = ' + F(L * L) + ' ' + MI + ' ' + F(round(a * a, 4)) + ' = ' + F(d), 'h = √' + F(d) + ' ≈ ' + fmt(h, 2) + ' m'], a: 'Die Leiter reicht etwa ' + fmt(h, 2) + ' m hoch.' }); },
    (rng) => { const l = R(rng, 6, 12) * 10, b = R(rng, 3, 5) * 10, h = R(rng, 3, 6) * 10, V = l * b * h;
      return P({ t: 'Ein Aquarium ist ' + l + ' cm lang, ' + b + ' cm breit und ' + h + ' cm hoch.', f: 'Wie viele Liter Wasser passen hinein?',
        x: 'Darin schwimmen ' + R(rng, 5, 12) + ' Fische.', g: ['l = ' + l + ' cm', 'b = ' + b + ' cm', 'h = ' + h + ' cm'], s: 'Volumen in Litern',
        r: ['V = ' + l + ' cm · ' + b + ' cm · ' + h + ' cm = ' + fmt(V) + ' cm³', fmt(V) + ' cm³ = ' + F(V / 1000) + ' dm³ = ' + F(V / 1000) + ' l'], a: 'In das Aquarium passen ' + F(V / 1000) + ' l Wasser.',
        ok: l + ' · ' + b + ' · ' + h, bad: [l + ' + ' + b + ' + ' + h, '2 · (' + l + ' + ' + b + ')'] }); },
    (rng) => { const k = kid(rng), v = R(rng, 12, 24), t = pick(rng, [15, 30, 45, 90, 150]), th = t / 60, s = round(v * th, 2);
      return P({ t: k.n + ' fährt mit dem Rad im Durchschnitt ' + v + ' km/h.', f: 'Wie weit kommt ' + k.p + ' in ' + t + ' Minuten?',
        x: 'Das Rad hat ' + pick(rng, [21, 24, 27]) + ' Gänge.', g: ['v = ' + v + ' km/h', 't = ' + t + ' min'], s: 'Strecke s',
        r: [t + ' min = ' + F(th) + ' h', 's = ' + v + ' km/h · ' + F(th) + ' h = ' + F(s) + ' km'], a: k.n + ' kommt ' + F(s) + ' km weit.',
        ok: v + ' · ' + F(th), bad: [v + ' · ' + t, v + ' : ' + F(th)] }); },
    (rng) => { const a = R(rng, 3, 12), b = R(rng, 2, 14);
      return P({ t: 'In der Früh hat es ' + MI + a + ' °C. Zu Mittag hat es ' + b + ' °C.', f: 'Um wie viel Grad ist es wärmer geworden?',
        x: 'Am Abend hat es ' + R(rng, 1, 6) + ' °C.', g: ['Früh: ' + MI + a + ' °C', 'Mittag: ' + b + ' °C'], s: 'Temperaturunterschied',
        r: [b + ' ' + MI + ' (' + MI + a + ') = ' + b + ' + ' + a + ' = ' + (a + b)], a: 'Es ist um ' + (a + b) + ' °C wärmer geworden.',
        ok: b + ' ' + MI + ' (' + MI + a + ')', bad: [b + ' ' + MI + ' ' + a, a + ' ' + MI + ' ' + b] }); },
    (rng) => { const k = kid(rng); let v, m, need; do { v = [0, 1, 2, 3].map(() => R(rng, 6, 18)); m = R(rng, 10, 15); need = 5 * m - v.reduce((x, y) => x + y, 0); } while (need < 4 || need > 24);
      const s = v.reduce((x, y) => x + y, 0);
      return P({ t: k.n + ' hat in vier Basketballspielen ' + v[0] + ', ' + v[1] + ', ' + v[2] + ' und ' + v[3] + ' Punkte erzielt. Nach dem fünften Spiel soll der Durchschnitt genau ' + m + ' Punkte sein.', f: 'Wie viele Punkte braucht ' + k.p + ' im fünften Spiel?',
        g: ['Punkte: ' + v.join(', '), 'Durchschnitt nach 5 Spielen: ' + m], s: 'Punkte im 5. Spiel',
        r: ['Summe nach 5 Spielen: 5 · ' + m + ' = ' + 5 * m, 'bisher: ' + v.join(' + ') + ' = ' + s, 5 * m + ' ' + MI + ' ' + s + ' = ' + need], a: k.n + ' braucht ' + need + ' Punkte im fünften Spiel.' }); },
    (rng) => { const G = R(rng, 5, 12) * 100 - 1, p = R(rng, 2, 6) * 50, x = R(rng, 3, 15), K = G + p * x;
      return P({ t: 'Ein Handytarif kostet im Monat ' + E2(G) + ' Grundgebühr und ' + E2(p) + ' für jedes GB Daten.', f: 'Stelle einen Term für die Kosten bei x GB auf. Wie viel zahlt man bei ' + x + ' GB?',
        x: 'Telefonieren ist im Tarif gratis.', g: ['Grundgebühr: ' + E2(G), 'pro GB: ' + E2(p), x + ' GB'], s: 'Term und Kosten bei ' + x + ' GB',
        r: ['K = ' + E2n(G) + ' + ' + E2n(p) + ' · x', 'K = ' + E2n(G) + ' + ' + E2n(p) + ' · ' + x + ' = ' + E2(K)], a: 'Bei ' + x + ' GB zahlt man ' + E2(K) + ' im Monat.' }); },
    (rng) => { const [n, k] = pick(rng, [[20, R(rng, 3, 17)], [25, R(rng, 3, 22)], [50, R(rng, 7, 43)], [40, 2 * R(rng, 3, 18)]]), pct = k / n * 100;
      return P({ t: 'Von ' + n + ' Kindern haben ' + k + ' ein Haustier.', f: 'Wie viel Prozent sind das?',
        x: 'Die Umfrage dauerte ' + R(rng, 10, 20) + ' Minuten.', g: ['Grundwert: ' + n + ' Kinder', 'Anteil: ' + k + ' Kinder'], s: 'Prozentsatz',
        r: [k + ' : ' + n + ' = ' + F(k / n), F(k / n) + ' = ' + F(pct) + ' %'], a: F(pct) + ' % der Kinder haben ein Haustier.',
        ok: k + ' : ' + n + ' · 100', bad: [n + ' : ' + k + ' · 100', k + ' · ' + n + ' : 100'] }); },
    (rng) => { let V, r, t; do { V = R(rng, 18, 60); r = pick(rng, [200, 250, 400, 500]); t = V * 1000 / r; } while (!Number.isInteger(t) || t < 60);
      return P({ t: 'Ein Pool fasst ' + V + ' m³ Wasser. Ein Schlauch liefert ' + r + ' Liter pro Minute.', f: 'Wie lange dauert es, bis der Pool voll ist? Gib das Ergebnis in Stunden und Minuten an.',
        x: 'Das Wasser hat ' + R(rng, 14, 20) + ' °C.', g: ['V = ' + V + ' m³', r + ' l pro Minute'], s: 'Füllzeit',
        r: [V + ' m³ = ' + fmt(V * 1000) + ' l', fmt(V * 1000) + ' l : ' + r + ' l pro Minute = ' + t + ' min', t + ' min = ' + dauer(t)], a: 'Es dauert ' + dauer(t) + ', bis der Pool voll ist.' }); },
    (rng) => { const d = R(rng, 8, 16) * 10, u = round(d * 3.14, 2);
      return P({ t: 'Ein runder Tisch hat einen Durchmesser von ' + d + ' cm. Rundherum soll eine Zierleiste kommen. Rechne mit π ≈ 3,14.', f: 'Wie lang muss die Leiste sein?',
        x: 'Der Tisch ist ' + R(rng, 72, 78) + ' cm hoch.', g: ['d = ' + d + ' cm', 'π ≈ 3,14'], s: 'Umfang u',
        r: ['u = d · π', 'u = ' + d + ' cm · 3,14 = ' + F(u) + ' cm'], a: 'Die Leiste muss ' + F(u) + ' cm (etwa ' + F(round(u / 100, 2)) + ' m) lang sein.' }); }
  ];

  // ================================================================ Stufe 4 (Funktionen, Gleichungen, Wachstum, Körper, Wahrscheinlichkeit)
  const S4 = [
    (rng) => { let pA, GB, pB, x; do { pA = R(rng, 8, 15); pB = R(rng, 3, pA - 2); x = R(rng, 4, 9); GB = (pA - pB) * x; } while (GB < 15 || GB > 60);
      return P({ t: 'Eine Kletterhalle bietet zwei Tarife an. Tarif A: ' + pA + ' € pro Besuch. Tarif B: ' + GB + ' € im Monat und ' + pB + ' € pro Besuch.', f: 'Ab wie vielen Besuchen im Monat ist Tarif B günstiger?',
        x: 'Die Halle ist ' + R(rng, 12, 18) + ' m hoch.', g: ['A: ' + pA + ' € pro Besuch', 'B: ' + GB + ' € + ' + pB + ' € pro Besuch'], s: 'Anzahl der Besuche x',
        r: ['A: K = ' + pA + 'x', 'B: K = ' + GB + ' + ' + pB + 'x', pA + 'x = ' + GB + ' + ' + pB + 'x → ' + (pA - pB) + 'x = ' + GB + ' → x = ' + x, 'Bei ' + x + ' Besuchen kosten beide ' + pA * x + ' €.'],
        a: 'Ab ' + (x + 1) + ' Besuchen im Monat ist Tarif B günstiger.' }); },
    (rng) => { const k = kid(rng), K = R(rng, 4, 20) * 500, p = pick(rng, [1.5, 2, 2.5, 3, 3.5]), n = R(rng, 3, 8), q = 1 + p / 100, E = round(K * Math.pow(q, n), 2);
      return P({ t: k.gen + ' Oma legt ' + fmt(K) + ' € für ' + n + ' Jahre an. Die Bank zahlt ' + F(p) + ' % Zinsen pro Jahr (nach Abzug der KESt). Die Zinsen werden jedes Jahr mitverzinst.', f: 'Wie viel Geld ist nach ' + n + ' Jahren auf dem Konto?',
        g: ['K₀ = ' + fmt(K) + ' €', 'p = ' + F(p) + ' %', 'n = ' + n + ' Jahre'], s: 'Kapital nach ' + n + ' Jahren',
        r: ['Zinsfaktor q = 1 + ' + F(p) + ' : 100 = ' + fmt(q), 'K = ' + fmt(K) + ' · ' + sup(fmt(q), n) + ' ≈ ' + EU(E)], a: 'Nach ' + n + ' Jahren sind etwa ' + EU(E) + ' auf dem Konto.',
        ok: fmt(K) + ' · ' + sup(fmt(q), n), bad: [fmt(K) + ' · ' + fmt(q) + ' · ' + n, fmt(K) + ' + ' + F(p) + ' · ' + n] }); },
    (rng) => { const d = R(rng, 5, 8) * 10, h = R(rng, 8, 12) * 10, r = d / 2, V = r * r * Math.PI * h, l = round(V / 1000, 1);
      return P({ t: 'Eine Regentonne hat die Form eines Zylinders. Sie ist ' + h + ' cm hoch und hat einen Durchmesser von ' + d + ' cm.', f: 'Wie viele Liter Wasser fasst sie?',
        x: 'Sie steht ' + R(rng, 2, 5) + ' m vom Haus entfernt.', g: ['d = ' + d + ' cm', 'h = ' + h + ' cm'], s: 'Volumen in Litern',
        r: ['r = ' + d + ' : 2 = ' + r + ' cm', 'V = r² · π · h = ' + r + '² · π · ' + h + ' ≈ ' + fmt(Math.round(V)) + ' cm³', fmt(Math.round(V)) + ' cm³ ≈ ' + F(l) + ' l'], a: 'Die Regentonne fasst etwa ' + F(l) + ' l.' }); },
    (rng) => { const k = pick(rng, [3, 4]), x = R(rng, 8, 14), S = x * (1 + k);
      return P({ t: 'Ein Vater ist ' + k + '-mal so alt wie sein Sohn. Zusammen sind sie ' + S + ' Jahre alt.', f: 'Wie alt sind die beiden? Stelle eine Gleichung auf.',
        x: 'Die Mutter ist ' + (k * x - R(rng, 1, 4)) + ' Jahre alt.', g: ['Vater = ' + k + ' · Sohn', 'zusammen ' + S + ' Jahre'], s: 'Alter von Sohn und Vater',
        r: ['Sohn: x, Vater: ' + k + 'x', 'x + ' + k + 'x = ' + S, (k + 1) + 'x = ' + S + ' → x = ' + x, 'Vater: ' + k + ' · ' + x + ' = ' + k * x], a: 'Der Sohn ist ' + x + ' Jahre alt, der Vater ' + k * x + ' Jahre.',
        ok: 'x + ' + k + 'x = ' + S, bad: ['x + ' + k + ' = ' + S, k + 'x = ' + S] }); },
    (rng) => { const p = pick(rng, [10, 20, 25]), P0 = R(rng, 4, 16) * 50, a1 = P0 * (1 + p / 100), a2 = round(a1 * (1 - p / 100), 2);
      return P({ t: 'Ein Fahrrad kostet ' + P0 + ' €. Zuerst wird der Preis um ' + p + ' % erhöht, später wieder um ' + p + ' % gesenkt.', f: 'Wie viel kostet das Fahrrad am Ende? Kostet es wieder ' + P0 + ' €?',
        x: 'Das Fahrrad wiegt ' + R(rng, 11, 16) + ' kg.', g: ['Preis: ' + P0 + ' €', '+' + p + ' %, dann ' + MI + p + ' %'], s: 'Endpreis',
        r: [P0 + ' · ' + fak(p) + ' = ' + EU(a1), fmt(a1) + ' · ' + fakm(p) + ' = ' + EU(a2), 'Die Senkung rechnet mit dem höheren Preis: ' + p + ' % von ' + EU(a1) + ' sind mehr als ' + p + ' % von ' + P0 + ' €.'],
        a: 'Am Ende kostet das Fahrrad ' + EU(a2) + ', also ' + EU(P0 - a2) + ' weniger als am Anfang.',
        ok: P0 + ' · ' + fak(p) + ' · ' + fakm(p), bad: [P0 + ' + ' + p + ' ' + MI + ' ' + p, P0 + ' · ' + fak(p) + ' ' + MI + ' ' + p] }); },
    (rng) => { const K = R(rng, 15, 40) * 1000, p = pick(rng, [10, 12, 15, 20]), n = 3, q = 1 - p / 100, E = Math.round(K * Math.pow(q, n));
      return P({ t: 'Ein Auto kostet neu ' + fmt(K) + ' €. Es verliert jedes Jahr ' + p + ' % seines Wertes.', f: 'Wie viel ist es nach ' + n + ' Jahren noch wert?',
        x: 'Es verbraucht ' + R(rng, 5, 8) + ' l Benzin auf 100 km.', g: ['Neupreis: ' + fmt(K) + ' €', 'Wertverlust: ' + p + ' % pro Jahr', n + ' Jahre'], s: 'Wert nach ' + n + ' Jahren',
        r: ['Faktor: 1 ' + MI + ' ' + fmt(p / 100) + ' = ' + fmt(q), fmt(K) + ' · ' + sup(fmt(q), n) + ' ≈ ' + fmt(E) + ' €'], a: 'Nach ' + n + ' Jahren ist das Auto noch etwa ' + fmt(E) + ' € wert.',
        ok: fmt(K) + ' · ' + sup(fmt(q), n), bad: [fmt(K) + ' ' + MI + ' ' + n + ' · ' + p, fmt(K) + ' · ' + fmt(q) + ' · ' + n] }); },
    (rng) => { const k = kid(rng), G = R(rng, 30, 50) * 10, p = R(rng, 14, 25) * 10, x = R(rng, 4, 18), T = G + p * x;
      return P({ t: 'Ein Taxi verlangt ' + E2(G) + ' Grundgebühr und ' + E2(p) + ' pro Kilometer. ' + k.n + ' zahlt für eine Fahrt ' + E2(T) + '.', f: 'Wie viele Kilometer ist ' + k.p + ' gefahren?',
        x: 'Die Fahrt dauert ' + R(rng, 12, 30) + ' Minuten.', g: ['Grundgebühr: ' + E2(G), 'pro km: ' + E2(p), 'bezahlt: ' + E2(T)], s: 'Strecke x in km',
        r: [E2n(G) + ' + ' + E2n(p) + ' · x = ' + E2n(T), E2n(p) + ' · x = ' + E2n(T - G), 'x = ' + E2n(T - G) + ' : ' + E2n(p) + ' = ' + x], a: k.n + ' ist ' + x + ' km gefahren.',
        ok: '(' + E2n(T) + ' ' + MI + ' ' + E2n(G) + ') : ' + E2n(p), bad: [E2n(T) + ' : ' + E2n(p) + ' ' + MI + ' ' + E2n(G), E2n(T) + ' ' + MI + ' ' + E2n(G) + ' : ' + E2n(p)] }); },
    (rng) => { const [N, W] = pick(rng, [[200, R(rng, 1, 6) * 10], [400, R(rng, 2, 12) * 10], [250, R(rng, 2, 15) * 5], [500, R(rng, 2, 15) * 10]]), pr = W / N;
      return P({ t: 'In einer Lostrommel sind ' + N + ' Lose. ' + W + ' davon sind Gewinne.', f: 'Wie groß ist die Wahrscheinlichkeit, mit einem Los zu gewinnen? Gib sie in Prozent an.',
        x: 'Ein Los kostet ' + E2(R(rng, 5, 20) * 10) + '.', g: [N + ' Lose', W + ' Gewinne'], s: 'Gewinnwahrscheinlichkeit',
        r: ['P = günstige : mögliche = ' + W + ' : ' + N + ' = ' + F(pr), F(pr) + ' = ' + F(pr * 100) + ' %'], a: 'Die Wahrscheinlichkeit zu gewinnen ist ' + F(pr * 100) + ' %.',
        ok: W + ' : ' + N, bad: [N + ' : ' + W, W + ' : (' + N + ' ' + MI + ' ' + W + ')'] }); },
    (rng) => { const k = R(rng, 4, 8), w = 16 * k, h = 9 * k, d2 = w * w + h * h, d = round(Math.sqrt(d2), 1), z = Math.round(d / 2.54);
      return P({ t: 'Ein Fernseher ist ' + w + ' cm breit und ' + h + ' cm hoch. Die Größe eines Fernsehers gibt man mit der Diagonale in Zoll an (1 Zoll = 2,54 cm).', f: 'Wie groß ist der Fernseher in Zoll?',
        x: 'Er kostet ' + R(rng, 30, 90) * 10 + ' €.', g: ['Breite: ' + w + ' cm', 'Höhe: ' + h + ' cm', '1 Zoll = 2,54 cm'], s: 'Diagonale in Zoll',
        r: ['d² = ' + w + '² + ' + h + '² = ' + fmt(d2), 'd = √' + fmt(d2) + ' ≈ ' + F(d) + ' cm', F(d) + ' cm : 2,54 ≈ ' + z + ' Zoll'], a: 'Der Fernseher hat etwa ' + z + ' Zoll.' }); },
    (rng) => { let a, T, s; do { a = pick(rng, [4, 5, 6, 7, 9]); T = R(rng, 5, 30); s = T / (a + 1); } while (!Number.isInteger(round(s * 10, 6)));
      return P({ t: 'Holundersirup wird im Verhältnis 1 : ' + a + ' mit Wasser gemischt. Für das Schulfest braucht man ' + T + ' l Getränk.', f: 'Wie viel Sirup und wie viel Wasser braucht man?',
        x: 'Ein Becher fasst 0,25 l.', g: ['Sirup : Wasser = 1 : ' + a, T + ' l Getränk'], s: 'Liter Sirup und Liter Wasser',
        r: ['1 + ' + a + ' = ' + (a + 1) + ' Teile', '1 Teil: ' + T + ' l : ' + (a + 1) + ' = ' + F(s) + ' l (Sirup)', 'Wasser: ' + F(s) + ' l · ' + a + ' = ' + F(round(s * a, 6)) + ' l'],
        a: 'Man braucht ' + F(s) + ' l Sirup und ' + F(round(s * a, 6)) + ' l Wasser.',
        ok: T + ' : ' + (a + 1), bad: [T + ' : ' + a, T + ' · ' + a] }); },
    (rng) => { const N = R(rng, 4, 30) * 5, B = N * 1.2, S = B - N;
      return P({ t: 'Kopfhörer kosten ' + EU(B) + '. Im Preis sind 20 % Umsatzsteuer enthalten.', f: 'Wie viel kosten sie ohne Umsatzsteuer? Wie viel Steuer ist enthalten?',
        x: 'Der Akku hält ' + R(rng, 20, 40) + ' Stunden.', g: ['Preis mit Steuer: ' + EU(B) + ' (120 %)', 'USt: 20 %'], s: 'Preis ohne Steuer und Steuerbetrag',
        r: [EU(B) + ' ≙ 120 %', 'ohne Steuer: ' + fmt(B) + ' : 1,2 = ' + EU(N), 'Steuer: ' + EU(B) + ' ' + MI + ' ' + EU(N) + ' = ' + EU(S)], a: 'Ohne Steuer kosten sie ' + EU(N) + '. Es sind ' + EU(S) + ' Steuer enthalten.',
        ok: fmt(B) + ' : 1,2', bad: [fmt(B) + ' · 0,8', fmt(B) + (N === 100 ? ' + ' : ' ' + MI + ' ') + '20'] }); },
    (rng) => { const k = R(rng, 5, 10), h = 6 * k, w = 100 * k, s = Math.sqrt(w * w + h * h), sr = round(s, 1);
      return P({ t: 'Eine Rampe für Rollstühle soll ' + h + ' cm Höhe überwinden. Sie darf höchstens 6 % Steigung haben: 6 cm Höhe auf 100 cm Länge.', f: 'Wie lang muss die Rampe waagrecht mindestens sein? Wie lang ist dann die schräge Fläche?',
        x: 'Die Rampe ist ' + R(rng, 100, 130) + ' cm breit.', g: ['Höhe: ' + h + ' cm', 'Steigung: 6 %'], s: 'waagrechte und schräge Länge',
        r: ['waagrecht: ' + h + ' : 6 · 100 = ' + fmt(w) + ' cm = ' + F(w / 100) + ' m', 'schräg: √(' + fmt(w) + '² + ' + h + '²) ≈ ' + F(sr) + ' cm ≈ ' + fmt(sr / 100, 2) + ' m'],
        a: 'Die Rampe muss waagrecht mindestens ' + F(w / 100) + ' m lang sein, die schräge Fläche ist etwa ' + fmt(sr / 100, 2) + ' m lang.' }); }
  ];
  const BANK = { 1: S1, 2: S2, 3: S3, 4: S4 };

  // ------------------------------------------------------------ Auswahl je Blatt (ohne Wiederholung, über die 6 Blätter verteilt)
  // Für jede Aufgabe wird einmal eine „Probe“ erzeugt, um zu sehen, ob sie eine Rechenwahl (ok) oder eine überflüssige Angabe (x) hat.
  const META = {};
  function meta(level) {
    if (META[level]) return META[level];
    const probe = UB.makeRng('sa-meta|' + level);
    return (META[level] = BANK[level].map((f, i) => { const p = f(probe); return { k: 'sa' + level + '-' + i, f, mc: !!p.ok, x: !!p.x }; }));
  }
  function plan(rng, level) {
    if (rng._sa) return rng._sa;
    const m = meta(level), gen = (e) => Object.assign(e.f(rng), { key: e.k });
    const mc = rng.fresh(m.filter(e => e.mc), 3, e => e.k).map(gen);
    const xx = rng.fresh(m.filter(e => e.x), 1, e => e.k).map(gen);
    const rest = rng.fresh(m, 4, e => e.k).map(gen);
    return (rng._sa = { mc, xx, one: rest[0], calc: rest.slice(1) });
  }

  // ------------------------------------------------------------ Darstellung
  const qtext = (p, withX) => p.t + (withX && p.x ? ' ' + p.x : '') + ' <b>' + p.f + '</b>';
  const steps = (p) => '<div class="sa-steps s">' + p.r.map(x => '<div>' + sol(x) + '</div>').join('') + '</div>';
  const antw = '<div class="sa-antw"><span>Antwort:</span><span class="sa-line"></span></div>';
  const solAntw = (p) => '<div class="sa-antw s"><span>Antwort:</span> ' + sol(p.a) + '</div>';
  const let_ = (i, n) => n > 1 ? '<b class="mlet">' + 'abcdef'[i] + ')</b> ' : '';

  // A: Gegeben – gesucht – Rechnung – Antwort
  const planTask = () => ({ type: 'fn', fn: (rng, level) => {
    const p = plan(rng, level).one;
    const row = (h, c, cls) => '<tr' + (cls ? ' class="' + cls + '"' : '') + '><th>' + h + '</th><td>' + c + '</td></tr>';
    const body = '<div class="sa-q">' + qtext(p) + '</div><table class="sa-plan">' + row('Gegeben', '', 'g') + row('Gesucht', '', 's') + row('Rechnung', karo(28, 4), 'r') + row('Antwort', '', 'a') + '</table>';
    const solH = '<div class="sa-q">' + qtext(p) + '</div><table class="sa-plan">' + row('Gegeben', sol(p.g.join('; '))) + row('Gesucht', sol(p.s)) + row('Rechnung', steps(p)) + row('Antwort', sol(p.a)) + '</table>';
    return { title: 'Schritt für Schritt', instr: 'Lies genau. Fülle den Plan aus.', body, sol: solH };
  } });
  // B: Welche Rechnung passt?
  const mcTask = () => ({ type: 'fn', fn: (rng, level) => {
    const ps = plan(rng, level).mc;
    const one = (p, i, s) => {
      const opts = rng._saOpt && rng._saOpt[p.key] || ((rng._saOpt = rng._saOpt || {})[p.key] = rng.shuffle([[p.ok, 1]].concat(p.bad.map(b => [b, 0]))));
      return '<div class="sa-mc"><div class="sa-q">' + let_(i, ps.length) + qtext(p) + '</div><div class="sa-opts">' +
        opts.map(o => '<span class="sa-opt">' + (s && o[1] ? sol('✗') + ' ' : box + ' ') + o[0] + '</span>').join('') + '</div>' +
        (s ? '<div class="sa-res">' + sol(p.a) + '</div>' : '') + '</div>';
    };
    return { title: 'Welche Rechnung passt?', instr: 'Kreuze die passende Rechnung an. Du musst nicht ausrechnen.', body: ps.map((p, i) => one(p, i, false)).join(''), sol: ps.map((p, i) => one(p, i, true)).join('') };
  } });
  // C: Rechnen mit Antwortsatz
  const calcTask = () => ({ type: 'fn', fn: (rng, level) => {
    const ps = plan(rng, level).calc;
    const one = (p, i, s) => '<div class="sa-item"><div class="sa-q">' + let_(i, ps.length) + qtext(p) + '</div>' + (s ? steps(p) + solAntw(p) : karo(34, 5) + antw) + '</div>';
    return { title: 'Rechne und antworte.', instr: 'Schreibe die Rechnung und einen Antwortsatz.', body: ps.map((p, i) => one(p, i, false)).join(''), sol: ps.map((p, i) => one(p, i, true)).join(''), newPage: true };
  } });
  // D: Was brauchst du nicht?
  const xTask = () => ({ type: 'fn', fn: (rng, level) => {
    const ps = plan(rng, level).xx;
    const one = (p, i, s) => '<div class="sa-item"><div class="sa-q">' + let_(i, ps.length) + qtext(p, true) + '</div>' +
      (s ? '<div class="sa-steps s">' + sol('Nicht nötig: „' + p.x + '“') + '</div>' + steps(p) + solAntw(p) : karo(34, 4) + antw) + '</div>';
    return { title: 'Was brauchst du nicht?', instr: 'Eine Angabe brauchst du nicht. Streiche sie durch. Rechne dann.', body: ps.map((p, i) => one(p, i, false)).join(''), sol: ps.map((p, i) => one(p, i, true)).join('') };
  } });

  UB.simple({
    id: 'm-sachaufgaben', fach: 'mathe', title: 'Sachaufgaben aus dem Alltag', area: 'zahlen', klassen: [1, 2, 3, 4], img: 'MiniHoS_Lob_Klemmbrett',
    merk: '<b>So löst du eine Sachaufgabe</b>: 1. <b>Lies genau</b> – am besten zweimal. 2. <b>Gegeben</b>: Welche Zahlen mit Einheit kenne ich? 3. <b>Gesucht</b>: Was soll ich herausfinden? 4. <b>Rechnung</b>: Welche Rechenart passt? Rechne Schritt für Schritt. 5. <b>Antwortsatz</b> mit Einheit. 6. <b>Prüfen</b>: Kann das Ergebnis stimmen?',
    pool: () => '<p>Alle Sachaufgaben werden für jedes Blatt neu erzeugt (andere Zahlen, Namen und Zusammenhänge), die Lösung zeigt den Rechenweg und einen Antwortsatz. Blatt 1–6 sind fest, „Neue Variante“ liefert weitere Blätter.</p>' +
      '<p>Jedes Blatt hat vier Teile: ein Plan (gegeben – gesucht – Rechnung – Antwort), „Welche Rechnung passt?“ (ankreuzen ohne Rechnen), Aufgaben mit Antwortsatz und eine Aufgabe mit einer überflüssigen Angabe.</p>' +
      '<ul><li><b>Stufe 1:</b> Einkauf und Rückgeld, Preis pro Kind, Uhrzeiten und Fahrzeiten, Sparen, Meter und Kilometer, Gramm und Kilogramm, Division mit Rest (Tische).</li>' +
      '<li><b>Stufe 2:</b> Schlussrechnung direkt und indirekt, Rabatt, Bruchteile, Bodenfläche und Zaun, Mittelwert, Rezept, Maßstab, Dezimalzahlen beim Einkauf, Handyvertrag.</li>' +
      '<li><b>Stufe 3:</b> Preiserhöhung, Preis vor dem Rabatt, Zinsen mit KESt, Leiter (Pythagoras), Aquarium, Geschwindigkeit, Temperaturen unter null, Durchschnitt, Handytarif als Term, Prozentsatz, Pool füllen, Kreisumfang.</li>' +
      '<li><b>Stufe 4:</b> Tarife vergleichen, Zinseszins, Regentonne (Zylinder), Gleichung aufstellen, zweimal Prozent, Wertverlust, Taxi rückwärts rechnen, Wahrscheinlichkeit, Fernseher in Zoll, Mischungsverhältnis, Umsatzsteuer herausrechnen, Rampe mit 6 % Steigung.</li></ul>',
    levels: {
      1: { ichkann: ['Du findest in einer Sachaufgabe, was gegeben und was gesucht ist.', 'Du wählst die passende Rechenart.', 'Du schreibst einen Antwortsatz mit Einheit.'], tasks: [planTask(), mcTask(), xTask(), calcTask()] },
      2: { ichkann: ['Du löst Sachaufgaben mit Schlussrechnung, Brüchen und Prozent.', 'Du erkennst Angaben, die du nicht brauchst.'], tasks: [planTask(), mcTask(), xTask(), calcTask()] },
      3: { ichkann: ['Du löst Sachaufgaben mit Prozent, Zinsen, Pythagoras und Volumen.', 'Du rechnest in mehreren Schritten und prüfst das Ergebnis.'], tasks: [planTask(), mcTask(), xTask(), calcTask()] },
      4: { ichkann: ['Du stellst zu einer Sachaufgabe einen Term oder eine Gleichung auf.', 'Du löst Sachaufgaben mit Wachstum, Körpern und Wahrscheinlichkeit.'], tasks: [planTask(), mcTask(), xTask(), calcTask()] }
    }
  });
})();
