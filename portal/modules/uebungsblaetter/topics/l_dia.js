/* Deutsch – Lesen: Diagramme und Tabellen (nichtlineare Texte).
   Alle Daten werden für jedes Blatt neu erzeugt, alle Lösungen rechnet das Programm aus.
   Alle Stufen zwei Seiten: Stufe 1/2 (Umfrage, Stundenplan, Preisliste, Strichliste, Fahrplan, Balken), Stufe 3/4
   (Liniendiagramm, Kreisdiagramm, Tabelle + Diagramm, Diagramme kritisch lesen). Wenig Fließtext. */
(function () {
  const { esc, sol, blank, table, lines, box } = UB;
  const R = (rng, a, b) => a + rng.int(b - a + 1);
  const F = (x) => String(Math.round(x * 100) / 100).replace('.', ',');
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const RED = '#c62828', RED2 = '#f3b6b1', GRID = '#d6d6d6';
  const hhmm = (m) => Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0');
  const dur = (m) => (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? (m % 60) + ' min' : '') : m + ' min').trim();
  const euro = (c) => (c / 100).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+,)/g, '\u202f') + ' €';
  const KLASSEN = ['1a', '1b', '1c', '1d', '2a', '2b', '2c', '2d'];
  const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
  const TK = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

  // ------------------------------------------------------------ SVG-Bausteine (Maße in mm)
  const svg = (w, h, inner) => '<svg class="mfig dia" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + 'mm" height="' + h + 'mm" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  const tx = (x, y, s, o) => { o = o || {}; return '<text x="' + F(x).replace(',', '.') + '" y="' + F(y).replace(',', '.') + '" font-size="' + (o.fs || 3) + '" text-anchor="' + (o.a || 'middle') + '"' + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.fill || '#111') + '">' + esc(String(s)) + '</text>'; };
  const n2 = (v) => String(Math.round(v * 100) / 100);
  const ln = (x1, y1, x2, y2, c, w) => '<line x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + (c || '#111') + '" stroke-width="' + (w || 0.3) + '"/>';
  const rect = (x, y, w, h, fill, stroke) => '<rect x="' + n2(x) + '" y="' + n2(y) + '" width="' + n2(w) + '" height="' + n2(h) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="0.3"/>';

  // Säulendiagramm: Werte liegen immer genau auf einer Gitterlinie oder in der Mitte dazwischen
  function bars(o) {
    const W = o.w || 118, H = o.h || 56, L = 13, B = H - 8, top = 6, n = o.cats.length, y0 = o.y0 || 0;
    const Y = (v) => B - (v - y0) * (B - top) / (o.max - y0);
    let s = tx(L - 1, 3.2, o.unit || 'Anzahl', { fs: 2.7, a: 'start', fill: '#444' });
    if (o.minor) for (let v = y0 + o.step / 2; v < o.max; v += o.step) s += ln(L, Y(v), W - 1, Y(v), '#ececec', 0.2);
    for (let v = y0; v <= o.max + 1e-9; v += o.step) s += ln(L, Y(v), W - 1, Y(v), GRID, 0.25) + tx(L - 1.6, Y(v) + 1, v, { fs: 2.7, a: 'end' });
    const slot = (W - 2 - L) / n, bw = Math.min(13, slot * 0.58);
    o.vals.forEach((v, i) => { const x = L + slot * i + (slot - bw) / 2; s += (o.empty ? '' : rect(x, Y(v), bw, B - Y(v), RED2, RED)) + tx(x + bw / 2, B + 4.2, o.cats[i], { fs: 2.8 }); });
    s += ln(L, top - 2, L, B) + ln(L, B, W - 1, B);
    return svg(W, H, s);
  }
  // Balkendiagramm (waagrecht)
  function hbars(o) {
    const W = o.w || 118, n = o.cats.length, rowH = 7, top = 6, L = o.lw || 20, H = top + n * rowH + 8, Rr = W - 3;
    const X = (v) => L + v * (Rr - L) / o.max;
    let s = '';
    for (let v = 0; v <= o.max + 1e-9; v += o.step) s += ln(X(v), top - 1, X(v), top + n * rowH, GRID, 0.25) + tx(X(v), top + n * rowH + 4, v, { fs: 2.7 });
    o.vals.forEach((v, i) => { const y = top + i * rowH + 1.4; s += rect(L, y, X(v) - L, rowH - 2.8, RED2, RED) + tx(L - 1.6, y + (rowH - 2.8) / 2 + 1, o.cats[i], { fs: 2.9, a: 'end' }); });
    s += ln(L, top - 1, L, top + n * rowH) + tx(Rr, 3, o.unit, { fs: 2.7, a: 'end', fill: '#444' });
    return svg(W, H, s);
  }
  // Piktogramm: ● = 2, halber Kreis = 1
  function picto(o) {
    const n = o.cats.length, rowH = 7, L = 24, W = 118, H = n * rowH + 9;
    let s = '';
    o.vals.forEach((v, i) => {
      const y = 3 + i * rowH + rowH / 2;
      s += tx(L - 2, y + 1.1, o.cats[i], { fs: 3, a: 'end' }) + ln(L, y + rowH / 2, W - 2, y + rowH / 2, GRID, 0.2);
      for (let k = 0; k < Math.floor(v / 2); k++) s += '<circle cx="' + n2(L + 4 + k * 7) + '" cy="' + n2(y) + '" r="2.4" fill="' + RED + '"/>';
      if (v % 2) { const cx = L + 4 + Math.floor(v / 2) * 7; s += '<path d="M' + n2(cx) + ' ' + n2(y - 2.4) + ' A2.4 2.4 0 0 0 ' + n2(cx) + ' ' + n2(y + 2.4) + ' Z" fill="' + RED + '"/><circle cx="' + n2(cx) + '" cy="' + n2(y) + '" r="2.4" fill="none" stroke="' + RED + '" stroke-width="0.3"/>'; }
    });
    s += '<circle cx="' + (L + 4) + '" cy="' + (n * rowH + 5.6) + '" r="2" fill="' + RED + '"/>' + tx(L + 7.5, n * rowH + 6.7, '= 2 Kinder', { fs: 2.9, a: 'start' }) +
      '<path d="M' + (L + 34) + ' ' + (n * rowH + 3.6) + ' A2 2 0 0 0 ' + (L + 34) + ' ' + (n * rowH + 7.6) + ' Z" fill="' + RED + '"/><circle cx="' + (L + 34) + '" cy="' + (n * rowH + 5.6) + '" r="2" fill="none" stroke="' + RED + '" stroke-width="0.3"/>' + tx(L + 37.5, n * rowH + 6.7, '= 1 Kind', { fs: 2.9, a: 'start' });
    return svg(W, H, s);
  }
  // Liniendiagramm
  function linechart(o) {
    const W = o.w || 118, H = o.h || 58, L = 13, B = H - 8, top = 6, n = o.labels.length;
    const Y = (v) => B - (v - o.min) * (B - top) / (o.max - o.min), X = (i) => L + 5 + i * (W - L - 9) / (n - 1);
    let s = tx(L - 1, 3.2, o.unit, { fs: 2.7, a: 'start', fill: '#444' });
    for (let v = o.min; v <= o.max + 1e-9; v += o.step) s += ln(L, Y(v), W - 1, Y(v), GRID, 0.25) + tx(L - 1.6, Y(v) + 1, v, { fs: 2.7, a: 'end' });
    o.labels.forEach((l, i) => { s += ln(X(i), top, X(i), B, '#eee', 0.2) + tx(X(i), B + 4.2, l, { fs: 2.7 }); });
    s += '<polyline points="' + o.vals.map((v, i) => n2(X(i)) + ',' + n2(Y(v))).join(' ') + '" fill="none" stroke="' + RED + '" stroke-width="0.6"/>';
    o.vals.forEach((v, i) => { s += '<circle cx="' + n2(X(i)) + '" cy="' + n2(Y(v)) + '" r="0.9" fill="' + RED + '"/>'; });
    s += ln(L, top - 2, L, B) + ln(L, B, W - 1, B);
    return svg(W, H, s);
  }
  // Kreisdiagramm: Prozent im Feld, Legende rechts
  const PIE = ['#c62828', '#f3b6b1', '#ffffff', '#7a7a7a', '#e9dcdc'];
  function pie(labels, pct) {
    const cx = 26, cy = 25, r = 18; let a = -90, s = '';
    pct.forEach((p, i) => {
      const a2 = a + p * 3.6, rad = (d) => d * Math.PI / 180;
      const p1 = [cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a))], p2 = [cx + r * Math.cos(rad(a2)), cy + r * Math.sin(rad(a2))];
      s += '<path d="M' + cx + ' ' + cy + ' L' + n2(p1[0]) + ' ' + n2(p1[1]) + ' A' + r + ' ' + r + ' 0 ' + (p > 50 ? 1 : 0) + ' 1 ' + n2(p2[0]) + ' ' + n2(p2[1]) + ' Z" fill="' + PIE[i] + '" stroke="#111" stroke-width="0.3"/>';
      const am = rad((a + a2) / 2), rr = p >= 15 ? r * 0.62 : r + 5;
      s += tx(cx + rr * Math.cos(am), cy + rr * Math.sin(am) + 1, p + ' %', { fs: 2.9, b: true, fill: (i === 0 || i === 3) && p >= 15 ? '#fff' : '#111' });
      a = a2;
    });
    labels.forEach((l, i) => { s += rect(56, 9 + i * 6, 3.6, 3.6, PIE[i], '#111') + tx(61.5, 12.2 + i * 6, l, { fs: 3, a: 'start' }); });
    return svg(112, 50, s);
  }

  // ------------------------------------------------------------ Bausteine für Aufgaben
  const mat = (tag, title, inner, cap) => '<div class="dia-m"><div class="dia-mh"><span class="dia-tag">' + tag + '</span>' + esc(title) + '</div>' + inner + (cap ? '<div class="dia-cap">' + esc(cap) + '</div>' : '') + '</div>';
  const plainTask = (html) => ({ title: '', instr: '', body: html, sol: html, plain: true });
  const qa = (title, instr, qs, w) => ({
    title, instr,
    body: '<div class="dia-qs">' + qs.map(q => '<div class="item">' + esc(q[0]) + ' ' + blank(w || 8) + '</div>').join('') + '</div>',
    sol: '<div class="dia-qs">' + qs.map(q => '<div class="item">' + esc(q[0]) + ' ' + sol(esc(q[1])) + '</div>').join('') + '</div>'
  });
  const qaLines = (title, instr, qs, nl) => ({
    title, instr,
    body: qs.map(q => '<div class="item"><b>' + esc(q[0]) + '</b></div>' + lines(nl || 2)).join(''),
    sol: qs.map(q => '<div class="item"><b>' + esc(q[0]) + '</b><br>' + sol(esc(q[1])) + '</div>').join('')
  });
  const RFH = { R: 'richtig', F: 'falsch', N: 'steht nicht da' };
  function rfTask(title, instr, items, withN) {
    const keys = withN ? ['R', 'F', 'N'] : ['R', 'F'], h = ['Aussage'].concat(keys.map(k => RFH[k]));
    return {
      title, instr,
      body: table(h, items.map(r => [esc(r[0])].concat(keys.map(() => box))), 'center-cols lrf'),
      sol: table(h, items.map(r => [esc(r[0])].concat(keys.map(k => k === r[1] ? sol('✗') : ''))), 'center-cols lrf')
    };
  }
  // Aussagen auswählen: ausgewogen richtig/falsch (+ N), jede Tatsache (3. Feld) und jede Gruppe (4. Feld, z. B. derselbe Tag) höchstens einmal
  function pickStatements(rng, pool, n, nN) {
    const out = [], used = new Set(), groups = new Set();
    const ok = (s) => !out.includes(s) && !(s[2] && used.has(s[2])) && !(s[3] && groups.has(s[3]));
    const add = (c) => { if (c) { out.push(c); if (c[2]) used.add(c[2]); if (c[3]) groups.add(c[3]); } return !!c; };
    const take = (want) => add(rng.shuffle(pool.filter(s => s[1] === want && ok(s)))[0]);
    const nR = Math.ceil((n - nN) / 2), nF = n - nN - nR;
    for (let i = 0; i < nR; i++) take('R');
    for (let i = 0; i < nF; i++) take('F');
    for (let i = 0; i < nN; i++) take('N');
    while (out.length < n && add(rng.shuffle(pool.filter(s => s[1] !== 'N' && ok(s)))[0]));
    return rng.shuffle(out);
  }

  // ------------------------------------------------------------ Umfragen (Stufe 1)
  const SURVEYS = [
    { q: 'Wie kommst du meistens zur Schule?', cats: ['zu Fuß', 'Bus', 'Rad', 'Auto', 'Roller'], nn: ['Die Kinder, die mit dem Bus fahren, wohnen am weitesten weg.', 'Im Winter kommen mehr Kinder mit dem Bus.', 'Die meisten Buben kommen mit dem Rad.'] },
    { q: 'Welchen Sport magst du am liebsten?', cats: ['Fußball', 'Schwimmen', 'Tanzen', 'Radfahren', 'Turnen'], nn: ['Die meisten Kinder trainieren in einem Verein.', 'Tanzen ist bei Mädchen beliebter als bei Buben.', 'Die Klasse hat dreimal in der Woche Turnen.'] },
    { q: 'Welches Obst isst du am liebsten?', cats: ['Apfel', 'Banane', 'Erdbeere', 'Traube', 'Birne'], nn: ['Die Äpfel kommen aus der Steiermark.', 'Im Sommer essen die Kinder mehr Obst.', 'Alle Kinder essen jeden Tag Obst.'] },
    { q: 'Welches Fach magst du am liebsten?', cats: ['Turnen', 'Mathe', 'Deutsch', 'Englisch', 'Werken'], nn: ['Die Klasse hat jeden Tag Mathe.', 'Die Englischlehrerin ist neu an der Schule.', 'Die Mädchen mögen Deutsch lieber als die Buben.'] },
    { q: 'Welche Jahreszeit magst du am liebsten?', cats: ['Frühling', 'Sommer', 'Herbst', 'Winter'], nn: ['Im Winter fahren alle Kinder Ski.', 'Die Kinder freuen sich am meisten auf die Ferien.', 'Im Herbst geht die Klasse wandern.'] },
    { q: 'Welches Tier möchtest du im Zoo sehen?', cats: ['Elefant', 'Löwe', 'Affe', 'Pinguin', 'Giraffe'], nn: ['Die Klasse fährt nächste Woche in den Zoo.', 'Im Zoo gibt es drei Elefanten.', 'Die Kinder waren schon einmal im Tiergarten.'] }
  ];
  // Werte mit eindeutigem Maximum und Minimum
  function surveyVals(rng, n, lo, hi) {
    let v; do { v = Array.from({ length: n }, () => R(rng, lo, hi)); } while (v.filter(x => x === Math.max(...v)).length > 1 || v.filter(x => x === Math.min(...v)).length > 1);
    return v;
  }
  function survey(rng, level) {
    if (rng._dsv) return rng._dsv;
    const c = rng.fresh(SURVEYS, 1, s => s.q)[0], k = KLASSEN[R(rng, 0, 7)];
    const vals = surveyVals(rng, c.cats.length, 1, level === 1 ? 12 : 14);
    const imax = vals.indexOf(Math.max(...vals)), imin = vals.indexOf(Math.min(...vals));
    const picto1 = level === 1 && (rng.deal ? rng.deal.slot % 2 === 1 : rng.int(2) === 1);
    return (rng._dsv = { c, k, vals, imax, imin, picto: picto1 });
  }
  const surveyMat = (level) => (rng) => {
    const s = survey(rng, level);
    const fig = s.picto ? picto({ cats: s.c.cats, vals: s.vals }) : bars({ cats: s.c.cats, vals: s.vals, max: level === 1 ? 12 : 14, step: 2, minor: true, unit: 'Anzahl der Kinder' });
    return plainTask(mat('M1', 'Umfrage in der ' + s.k + ': „' + s.c.q + '“', fig));
  };
  const surveyRead = (level) => (rng) => {
    const s = survey(rng, level), cats = s.c.cats, v = s.vals;
    const others = cats.map((c, i) => i).filter(i => i !== s.imax && i !== s.imin);
    const i1 = others[R(rng, 0, others.length - 1)];
    let a = R(rng, 0, cats.length - 1), b; do { b = R(rng, 0, cats.length - 1); } while (b === a || v[b] === v[a]);
    if (v[a] < v[b]) [a, b] = [b, a];
    s.usedRead = [i1, s.imax, s.imin];
    s.askSum = rng.int(2) === 1;
    const qs = [['Wie viele Kinder haben „' + cats[i1] + '“ gewählt?', String(v[i1])], ['Was wurde am häufigsten gewählt?', cats[s.imax]], ['Was wurde am seltensten gewählt?', cats[s.imin]],
      s.askSum ? ['Wie viele Kinder wurden insgesamt befragt?', String(sum(v))] : ['Wie viele Kinder mehr haben „' + cats[a] + '“ als „' + cats[b] + '“ gewählt?', String(v[a] - v[b])]];
    return qa('Lies das Diagramm ab.', 'Schau dir M1 genau an.', qs, 9);
  };
  const surveyRF = (level, nN) => (rng) => {
    const s = survey(rng, level), cats = s.c.cats, v = s.vals, pool = [];
    cats.forEach((c, i) => {
      if (i !== s.usedRead[0]) {
        const kh = (n) => n === 1 ? '1 Kind hat' : n + ' Kinder haben';
        pool.push([kh(v[i]) + ' „' + c + '“ gewählt.', 'R', 'v' + i]);
        pool.push([kh(v[i] + (v[i] > 2 && rng.int(2) ? -1 : 1) * R(rng, 1, 2)) + ' „' + c + '“ gewählt.', 'F', 'v' + i]);
        const k = R(rng, 3, 9); if (Math.abs(v[i] - k) >= 1) pool.push(['Weniger als ' + k + ' Kinder haben „' + c + '“ gewählt.', v[i] < k ? 'R' : 'F', 'v' + i]);
      }
    });
    for (let i = 0; i < cats.length; i++) for (let j = 0; j < cats.length; j++) if (i !== j && v[i] !== v[j] && i !== s.imax) pool.push(['„' + cats[i] + '“ wurde öfter gewählt als „' + cats[j] + '“.', v[i] > v[j] ? 'R' : 'F', 'c' + Math.min(i, j) + Math.max(i, j)]);
    if (!s.askSum) { pool.push(['Insgesamt wurden ' + sum(v) + ' Kinder befragt.', 'R', 'sum']); pool.push(['Insgesamt wurden ' + (sum(v) + R(rng, 2, 5)) + ' Kinder befragt.', 'F', 'sum']); }
    s.c.nn.forEach(t => pool.push([t, 'N']));
    return rfTask(nN ? 'Richtig, falsch oder steht nicht da?' : 'Richtig oder falsch?', nN ? '„Steht nicht da“ heißt: Das Diagramm sagt nichts darüber.' : 'Kreuze an.', pickStatements(rng, pool, 4, nN), !!nN);
  };

  // ------------------------------------------------------------ Tabellen (Stufe 1/2)
  const FAECHER = [['Deutsch', 4], ['Mathe', 4], ['Englisch', 3], ['Turnen', 3], ['Bio', 2], ['GW', 2], ['Musik', 2], ['BE', 2], ['Religion', 2]];
  function stundenplan(rng) {
    for (let t = 0; t < 400; t++) {
      const bag = rng.shuffle([].concat(...FAECHER.map(([f, n]) => Array(n).fill(f))));
      const days = [5, 5, 5, 5, 4].map(n => bag.splice(0, n));
      if (days.every(d => d.filter(f => f === 'Turnen').length <= 2 && d.every((f, i) => d.indexOf(f) === i || (f === 'Turnen' && d[i - 1] === 'Turnen')))) return days;
    }
    return null;
  }
  function tableS1(rng) {
    if (rng._dtab) return rng._dtab;
    const kind = rng.deal ? ['plan', 'buffet', 'plan', 'buffet', 'plan', 'buffet'][rng.deal.slot % 6] : rng.pick(['plan', 'buffet']);
    if (kind === 'plan') {
      const d = stundenplan(rng), k = KLASSEN[R(rng, 0, 7)];
      const head = ['Stunde'].concat(TAGE.slice(0, 5));
      const rows = [0, 1, 2, 3, 4].map(h => [String(h + 1) + '.'].concat(d.map(day => esc(day[h] || '–'))));
      const dI = R(rng, 0, 4), hI = R(rng, 0, 3);
      const two = FAECHER.filter(f => f[1] === 2).map(f => f[0]), f2 = rng.pick(two), on = TAGE.slice(0, 5).filter((t, i) => d[i].includes(f2));
      const fc = rng.pick(['Deutsch', 'Mathe', 'Englisch', 'Turnen']), cnt = sum(d.map(x => x.filter(y => y === fc).length));
      const qs = [['Welches Fach hat die ' + k + ' am ' + TAGE[dI] + ' in der ' + (hI + 1) + '. Stunde?', d[dI][hI]],
        ['Wie viele Stunden ' + fc + ' hat die ' + k + ' in der Woche?', String(cnt)],
        ['An welchen Tagen hat die ' + k + ' ' + f2 + '?', on.join(' und ')],
        ['Wie viele Stunden hat die ' + k + ' am Freitag?', '4']];
      return (rng._dtab = { title: 'Stundenplan der ' + k, html: table(head, rows, 'dia-t'), qs: rng.shuffle(qs).slice(0, 3), cap: 'GW = Geografie, BE = Bildnerische Erziehung' });
    }
    // [Ware, Artikel Nominativ, Artikel Akkusativ, Preis von, Preis bis] in Cent
    const ITEMS = [['Wurstsemmel', 'eine', 'eine', 200, 260], ['Käsesemmel', 'eine', 'eine', 180, 240], ['Vollkornweckerl', 'ein', 'ein', 150, 210], ['Apfel', 'ein', 'einen', 40, 70], ['Banane', 'eine', 'eine', 50, 80], ['Kakao', 'ein', 'einen', 100, 150], ['Mineralwasser', 'ein', 'ein', 80, 120], ['Müsliriegel', 'ein', 'einen', 70, 110]];
    let its; do { its = rng.sample(ITEMS, 6).map(([n, an, aa, a, b]) => [n, R(rng, a / 10, b / 10) * 10, an, aa]); } while (new Set(its.map(x => x[1])).size < 6);
    const cheapest = its.reduce((m, x) => x[1] < m[1] ? x : m), name = rng.pick(['Lena', 'Max', 'Mia', 'Jonas', 'Emma', 'Amir']);
    const [a, b] = rng.sample(its.filter(x => x !== cheapest), 2), c = rng.pick(its.filter(x => x !== a && x !== b && x !== cheapest));
    const qs = [['Was kostet ' + c[2] + ' ' + c[0] + '?', euro(c[1])], ['Was ist am billigsten?', cheapest[0]],
      [name + ' kauft ' + a[3] + ' ' + a[0] + ' und ' + b[3] + ' ' + b[0] + '. Wie viel muss ' + name + ' zahlen?', euro(a[1] + b[1])]];
    return (rng._dtab = { title: 'Preisliste am Schulbuffet', html: table(['Ware', 'Preis'], its.map(x => [esc(x[0]), euro(x[1])]), 'dia-t sm'), qs });
  }
  const tableMat = (tag) => (rng) => { const t = tableS1(rng); return plainTask(mat(tag, t.title, t.html, t.cap)); };
  const tableQs = () => (rng) => qa('Lies in der Tabelle nach.', 'Schau dir M2 genau an.', tableS1(rng).qs, 10);

  // Busfahrplan (Stufe 2)
  const STOPS = [['Bahnhof', 'Hauptplatz', 'Sportplatz', 'Mittelschule'], ['Feldgasse', 'Kirche', 'Gemeindeamt', 'Mittelschule'], ['Siedlung Süd', 'Bäckerei', 'Bad', 'Mittelschule']];
  function fahrplan(rng) {
    if (rng._dfp) return rng._dfp;
    const stops = rng.pick(STOPS), line = R(rng, 2, 9) * 10 + R(rng, 1, 9);
    const legs = [R(rng, 3, 7), R(rng, 3, 7), R(rng, 3, 7)];
    const first = 6 * 60 + 30 + R(rng, 0, 4) * 5, gap = rng.pick([15, 20, 20, 25]);
    const runs = [0, 1, 2, 3].map(k => { let t = first + k * gap; return [t].concat(legs.map(l => (t += l))); });
    const begin = 7 * 60 + 45;
    const head = ['Haltestelle'].concat(runs.map((r, i) => (i + 1) + '. Bus'));
    const rows = stops.map((s, si) => [esc(s)].concat(runs.map(r => hhmm(r[si]))));
    const si = R(rng, 0, 2), rn = R(rng, 1, 3), now = runs[rn][si] - R(rng, 2, Math.min(9, gap - 2));
    const fit = runs.filter(r => r[3] <= begin - 5), late = fit[fit.length - 1];
    const qs = [['Du bist um ' + hhmm(now) + ' Uhr bei der Haltestelle „' + stops[si] + '“. Wann fährt der nächste Bus?', hhmm(runs[rn][si]) + ' Uhr'],
      ['Wie lange fährt der Bus von „' + stops[0] + '“ bis zur „' + stops[3] + '“?', (sum(legs)) + ' min'],
      ['Die Schule beginnt um 7:45 Uhr. Du willst 5 Minuten vorher dort sein. Welchen Bus nimmst du spätestens bei „' + stops[0] + '“?', late ? hhmm(late[0]) + ' Uhr' : 'keinen – der erste Bus ist zu spät']];
    return (rng._dfp = { title: 'Fahrplan Buslinie ' + line + ' (Montag bis Freitag)', html: table(head, rows, 'dia-t center-cols'), qs, stops, runs, legs, gap, si, rn });
  }

  // Fahrplan: richtig oder falsch (Stufe 2)
  const fahrRF = () => (rng) => {
    const f = fahrplan(rng), S = f.stops, pool = [];
    const sh = (m) => m + (rng.int(2) ? 1 : -1) * R(rng, 2, 4);
    for (let k = 0; k < 4; k++) for (let i = 1; i < 4; i++) if (!(k === f.rn && i === f.si)) {
      pool.push(['Der ' + (k + 1) + '. Bus ist um ' + hhmm(f.runs[k][i]) + ' Uhr bei der Haltestelle „' + S[i] + '“.', 'R', 'b' + k + i]);
      pool.push(['Der ' + (k + 1) + '. Bus ist um ' + hhmm(sh(f.runs[k][i])) + ' Uhr bei der Haltestelle „' + S[i] + '“.', 'F', 'b' + k + i]);
    }
    pool.push(['Der Bus fährt alle ' + f.gap + ' Minuten.', 'R', 'gap']);
    pool.push(['Der Bus fährt alle ' + (f.gap + rng.pick([-5, 5, 10])) + ' Minuten.', 'F', 'gap']);
    [0, 1, 2].forEach(i => {
      pool.push(['Von „' + S[i] + '“ bis „' + S[i + 1] + '“ braucht der Bus ' + f.legs[i] + ' Minuten.', 'R', 'l' + i]);
      pool.push(['Von „' + S[i] + '“ bis „' + S[i + 1] + '“ braucht der Bus ' + (f.legs[i] + rng.pick([-2, 2, 3])) + ' Minuten.', 'F', 'l' + i]);
    });
    pool.push(['Der erste Bus fährt um ' + hhmm(f.runs[0][0]) + ' Uhr bei „' + S[0] + '“ ab.', 'R', 'first']);
    pool.push(['Der letzte Bus kommt um ' + hhmm(sh(f.runs[3][3])) + ' Uhr bei der „' + S[3] + '“ an.', 'F', 'last']);
    // höchstens zwei Aussagen der Art „Der k. Bus ist um …“
    let st, t = 0; do { st = pickStatements(rng, pool, 4, 0); } while (st.filter(x => /^Der \d\. Bus/.test(x[0])).length > 2 && ++t < 50);
    return rfTask('Richtig oder falsch?', 'Prüfe mit dem Fahrplan.', st, false);
  };

  // Strichliste -> Säulendiagramm selbst zeichnen (Stufe 1)
  const TALLY = [
    { t: 'Haustiere in der Klasse', q: 'Welches Haustier hast du?', cats: ['Hund', 'Katze', 'Hase', 'Fisch'] },
    { t: 'Lieblingsfarben', q: 'Welche Farbe magst du am liebsten?', cats: ['Rot', 'Blau', 'Grün', 'Gelb'] },
    { t: 'Spiele in der Pause', q: 'Was spielst du in der Pause?', cats: ['Fangen', 'Fußball', 'Seilspringen', 'Verstecken'] },
    { t: 'Lieblingsessen', q: 'Was isst du am liebsten?', cats: ['Pizza', 'Nudeln', 'Schnitzel', 'Suppe'] },
    { t: 'Getränke', q: 'Was trinkst du am liebsten?', cats: ['Wasser', 'Saft', 'Milch', 'Tee'] },
    { t: 'Instrumente', q: 'Welches Instrument möchtest du lernen?', cats: ['Gitarre', 'Klavier', 'Flöte', 'Schlagzeug'] }
  ];
  function tallySvg(n) {
    let s = '', x = 1;
    for (let g = 0; g < Math.ceil(n / 5); g++) {
      const m = Math.min(5, n - g * 5), x0 = x;
      for (let k = 0; k < Math.min(m, 4); k++) { s += ln(x, 0.8, x, 5.2, '#111', 0.35); x += 1.5; }
      if (m === 5) s += ln(x0 - 0.8, 4.4, x - 0.7, 1.4, '#111', 0.35);
      x += 1.8;
    }
    return '<svg class="dia" style="display:inline-block;margin:0" viewBox="0 0 ' + n2(x) + ' 6" width="' + n2(x) + 'mm" height="6mm" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }
  const drawTask = () => (rng) => {
    const c = rng.fresh(TALLY, 1, x => x.t)[0];
    let v; do { v = c.cats.map(() => R(rng, 1, 10)); } while (new Set(v).size < 4);
    const tab = table(['', 'Strichliste'], c.cats.map((k, i) => [esc(k), tallySvg(v[i])]), 'dia-t sm');
    const chart = (empty) => bars({ cats: c.cats, vals: v, max: 10, step: 1, unit: 'Anzahl der Kinder', w: 98, h: 66, empty });
    const row = (empty) => '<div class="dia-row" style="align-items:center">' + tab + chart(empty) + '</div>';
    return { title: 'Zeichne ein Säulendiagramm.', instr: 'Frage: „' + c.q + '“ Zähle die Striche. Zeichne für jede Antwort eine Säule.', body: row(true), sol: row(false) + '<div class="item">' + sol(c.cats.map((k, i) => k + ': ' + v[i]).join(' · ')) + '</div>' };
  };

  // Waagrechte Balken (Stufe 2)
  const HB = [
    { t: 'Altpapier-Sammlung: gesammelt in kg', unit: 'kg', cats: () => ['1a', '1b', '1c', '1d', '2a'], who: 'die', q: (c) => 'Wie viel kg Altpapier hat die ' + c + ' gesammelt?', qsum: 'Wie viel kg haben alle Klassen zusammen gesammelt?', qd: (a, b) => 'Wie viel kg mehr hat die ' + a + ' gesammelt als die ' + b + '?', st: (c, v) => 'Die ' + c + ' hat ' + v + ' kg gesammelt.', sm: (c) => 'Die ' + c + ' hat am meisten gesammelt.', nn: ['Die Klasse mit dem meisten Altpapier bekommt einen Preis.', 'Die Sammlung hat zwei Wochen gedauert.', 'Die 1b hat vor allem Zeitungen gebracht.'], cap: 'erfundene Beispielzahlen' },
    { t: 'Ausgeliehene Bücher in der Schulbibliothek', unit: 'Bücher', cats: () => ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'], who: 'am', q: (c) => 'Wie viele Bücher wurden am ' + c + ' ausgeliehen?', qsum: 'Wie viele Bücher wurden in der ganzen Woche ausgeliehen?', qd: (a, b) => 'Wie viele Bücher wurden am ' + a + ' mehr ausgeliehen als am ' + b + '?', st: (c, v) => 'Am ' + c + ' wurden ' + v + ' Bücher ausgeliehen.', sm: (c) => 'Am ' + c + ' wurden die meisten Bücher ausgeliehen.', nn: ['Die meisten ausgeliehenen Bücher waren Comics.', 'Am Freitag ist die Bibliothek nur am Vormittag offen.', 'Die Bibliothek hat 2000 Bücher.'], cap: 'erfundene Beispielzahlen' },
    { t: 'Spendenlauf: gelaufene Runden pro Klasse', unit: 'Runden', cats: () => ['1a', '1b', '1c', '2a', '2b'], who: 'die', q: (c) => 'Wie viele Runden ist die ' + c + ' gelaufen?', qsum: 'Wie viele Runden sind alle Klassen zusammen gelaufen?', qd: (a, b) => 'Wie viele Runden mehr ist die ' + a + ' gelaufen als die ' + b + '?', st: (c, v) => 'Die ' + c + ' ist ' + v + ' Runden gelaufen.', sm: (c) => 'Die ' + c + ' ist die meisten Runden gelaufen.', nn: ['Eine Runde ist 400 m lang.', 'Für jede Runde gab es 1 € Spende.', 'Beim Spendenlauf hat es geregnet.'], cap: 'erfundene Beispielzahlen' }
  ];
  function hbData(rng) {
    if (rng._dhb) return rng._dhb;
    const c = rng.fresh(HB, 1, x => x.t)[0], cats = c.cats();
    let vals; do { vals = cats.map(() => R(rng, 2, 12) * 5); } while (vals.filter(x => x === Math.max(...vals)).length > 1 || new Set(vals).size < 4);
    return (rng._dhb = { c, cats, vals, imax: vals.indexOf(Math.max(...vals)) });
  }
  const hbMat = (tag) => (rng) => { const h = hbData(rng); return plainTask(mat(tag, h.c.t, hbars({ cats: h.cats, vals: h.vals, max: 60, step: 5, unit: h.c.unit, lw: h.c.who === 'am' ? 22 : 12 }), h.c.cap)); };
  const hbQs = () => (rng) => {
    const h = hbData(rng), v = h.vals; const i1 = rng.pick(v.map((x, i) => i).filter(i => i !== h.imax));
    let a, b; do { a = R(rng, 0, 4); b = R(rng, 0, 4); } while (a === b || v[a] <= v[b] || a === i1 || b === i1);
    h.used = [i1, a, b];
    return qa('Lies das Balkendiagramm ab.', 'Schau dir M2 genau an.', [[h.c.q(h.cats[i1]), v[i1] + ' ' + h.c.unit], [h.c.qd(h.cats[a], h.cats[b]), (v[a] - v[b]) + ' ' + h.c.unit], [h.c.qsum, sum(v) + ' ' + h.c.unit]], 9);
  };
  const hbRF = () => (rng) => {
    const h = hbData(rng), v = h.vals, pool = [];
    h.cats.forEach((c, i) => { if (!(h.used || []).includes(i)) { pool.push([h.c.st(c, v[i]), 'R', c]); pool.push([h.c.st(c, v[i] + (rng.int(2) ? 5 : -5)), 'F', c]); } });
    pool.push([h.c.sm(h.cats[h.imax]), 'R', 'max']); pool.push([h.c.sm(h.cats[(h.imax + 1 + R(rng, 0, 3)) % 5]), 'F', 'max']);
    h.c.nn.forEach(t => pool.push([t, 'N']));
    return rfTask('Richtig, falsch oder steht nicht da?', '„Steht nicht da“ heißt: Das Diagramm sagt nichts darüber.', pickStatements(rng, pool, 4, 1), true);
  };

  // ------------------------------------------------------------ Liniendiagramme (Stufe 3)
  const LINES = [
    { id: 'temp', t: 'Temperatur an einem Sommertag', unit: '°C', labels: ['6', '8', '10', '12', '14', '16', '18', '20'], xw: (l) => 'um ' + l + ' Uhr', xs: 'Uhr',
      gen: (rng) => { let v = R(rng, 7, 9) * 2, out = [v]; const peak = R(rng, 3, 5); for (let i = 1; i < 8; i++) { v += i <= peak ? R(rng, 1, 2) * 2 : -R(rng, 1, 2) * 2; out.push(v); } return out; },
      min: 10, max: 34, step: 2, qv: (x) => 'Wie warm war es um ' + x + ' Uhr?', vu: ' °C', qmax: 'Um wie viel Uhr war es am wärmsten?', amax: (x) => 'um ' + x + ' Uhr',
      qd: (a, b) => 'Um wie viel Grad wurde es von ' + a + ' Uhr bis ' + b + ' Uhr wärmer?', st: (x, v) => 'Um ' + x + ' Uhr hatte es ' + v + ' °C.', smax: (x) => 'Um ' + x + ' Uhr war es am wärmsten.',
      nn: ['Am Nachmittag gab es ein Gewitter.', 'Am nächsten Tag war es noch wärmer.', 'Um 14 Uhr waren viele Menschen im Freibad.'],
      desc: (d) => 'Die Temperatur steigt von ' + d.v[0] + ' °C um 6 Uhr bis auf ' + d.max + ' °C um ' + d.lmax + ' Uhr. Danach sinkt sie bis 20 Uhr auf ' + d.v[7] + ' °C.' },
    { id: 'blume', t: 'So wächst unsere Sonnenblume', unit: 'Höhe in cm', labels: ['1', '2', '3', '4', '5', '6', '7', '8'], xs: 'Woche', min: 0, max: 200, step: 20,
      gen: (rng) => { let v = 10, out = [v]; for (let i = 1; i < 8; i++) { v += R(rng, 1, 3) * 10; out.push(v); } return out; },
      qv: (x) => 'Wie hoch war die Sonnenblume in Woche ' + x + '?', vu: ' cm', qmax: 'In welcher Woche war die Sonnenblume zum ersten Mal höher als 100 cm?', amax: null,
      qd: (a, b) => 'Um wie viele Zentimeter wuchs die Sonnenblume von Woche ' + a + ' bis Woche ' + b + '?', st: (x, v) => 'In Woche ' + x + ' war die Sonnenblume ' + v + ' cm hoch.', smax: null,
      nn: ['Die Sonnenblume wurde jeden Tag gegossen.', 'Die Sonnenblume steht im Schulgarten.', 'Nach Woche 8 hat die Sonnenblume geblüht.'],
      desc: (d) => 'Die Sonnenblume wird jede Woche größer. Sie wächst von ' + d.v[0] + ' cm in Woche 1 auf ' + d.v[7] + ' cm in Woche 8.' },
    { id: 'schritte', t: 'Mias Schritte in einer Woche', unit: 'Schritte (in Tausend)', labels: TK, xs: '', min: 0, max: 16, step: 2,
      gen: (rng) => { let v; do { v = TK.map(() => R(rng, 3, 15)); } while (v.filter(x => x === Math.max(...v)).length > 1 || v.filter(x => x === Math.min(...v)).length > 1); return v; },
      qv: (x) => 'Wie viele Schritte (in Tausend) ging Mia am ' + TAGE[TK.indexOf(x)] + '?', vu: ' Tausend', qmax: 'An welchem Tag ging Mia am meisten?', amax: (x) => 'am ' + TAGE[TK.indexOf(x)],
      qd: (a, b) => 'Wie viele Tausend Schritte ging Mia am ' + TAGE[TK.indexOf(b)] + ' mehr oder weniger als am ' + TAGE[TK.indexOf(a)] + '?', st: (x, v) => 'Am ' + TAGE[TK.indexOf(x)] + ' ging Mia ' + v + ' Tausend Schritte.', smax: (x) => 'Am ' + TAGE[TK.indexOf(x)] + ' ging Mia am meisten.',
      nn: ['Am Samstag war Mia im Schwimmbad.', 'Mia geht jeden Tag zu Fuß zur Schule.', 'Mia trägt eine Sportuhr.'],
      desc: (d) => 'Mia geht jeden Tag unterschiedlich viel. Am meisten geht sie am ' + TAGE[d.imax] + ' (' + d.max + ' Tausend Schritte), am wenigsten am ' + TAGE[d.imin] + ' (' + d.minv + ' Tausend).' }
  ];
  function lineData(rng) {
    if (rng._dln) return rng._dln;
    const c = rng.fresh(LINES, 1, x => x.id)[0];
    let v; do { v = c.gen(rng); } while (c.id === 'temp' && (v.filter(x => x === Math.max(...v)).length > 1 || Math.max(...v) > c.max || Math.min(...v) < c.min) || c.id === 'blume' && (v[7] > c.max || v[7] <= 100));
    const imax = v.indexOf(Math.max(...v)), imin = v.indexOf(Math.min(...v));
    return (rng._dln = { c, v, imax, imin, max: v[imax], minv: v[imin], lmax: c.labels[imax] });
  }
  const lineMat = (tag) => (rng) => { const d = lineData(rng); return plainTask(mat(tag, d.c.t, linechart({ labels: d.c.labels, vals: d.v, min: d.c.min, max: d.c.max, step: d.c.step, unit: d.c.unit }) + (d.c.xs ? '<div class="dia-cap">waagrecht: ' + esc(d.c.xs) + ' · erfundene Beispielzahlen</div>' : '<div class="dia-cap">erfundene Beispielzahlen</div>'))); };
  const lineQs = () => (rng) => {
    const d = lineData(rng), c = d.c, L = c.labels, v = d.v;
    const i1 = rng.pick(v.map((x, i) => i).filter(i => i !== d.imax && i !== 0));
    let a = R(rng, 0, 4), b = Math.min(L.length - 1, a + R(rng, 2, 3)); if (c.id === 'temp') { a = R(rng, 0, Math.max(0, d.imax - 2)); b = d.imax; }
    const qs = [[c.qv(L[i1]), v[i1] + c.vu]];
    if (c.id === 'blume') { const w = v.findIndex(x => x > 100); qs.push([c.qmax, 'in Woche ' + L[w]]); }
    else qs.push([c.qmax, c.amax(L[d.imax])]);
    const dv = v[b] - v[a];
    qs.push([c.qd(L[a], L[b]), (c.id === 'schritte' ? (dv >= 0 ? dv + ' Tausend mehr' : -dv + ' Tausend weniger') : dv + c.vu)]);
    d.used = [i1, a, b];
    return qa('Lies das Liniendiagramm ab.', 'Schau dir M1 genau an.', qs, 10);
  };
  const lineRF = () => (rng) => {
    const d = lineData(rng), c = d.c, L = c.labels, v = d.v, pool = [];
    L.forEach((x, i) => { if (!(d.used || []).includes(i)) { pool.push([c.st(x, v[i]), 'R', x]); pool.push([c.st(x, v[i] + (rng.int(2) && v[i] - c.step >= c.min ? -1 : 1) * c.step), 'F', x]); } });
    // kein „am meisten“: das fragt schon Aufgabe 1
    if (c.id === 'blume') { pool.push(['Die Sonnenblume wuchs jede Woche gleich viel.', new Set(v.slice(1).map((x, i) => x - v[i])).size === 1 ? 'R' : 'F', 'gleich']); pool.push(['In Woche 8 war die Sonnenblume ' + v[7] + ' cm hoch.', 'R', '8']); }
    c.nn.forEach(t => pool.push([t, 'N']));
    return rfTask('Richtig, falsch oder steht nicht da?', '„Steht nicht da“ heißt: Das Diagramm sagt nichts darüber.', pickStatements(rng, pool.filter(p => !/undefined/.test(p[0])), 4, 1), true);
  };
  const lineDesc = () => (rng) => { const d = lineData(rng); return qaLines('Beschreibe M1 in einem oder zwei Sätzen.', 'Nenne den Anfang, das Ende und den höchsten Wert.', [['Was zeigt das Liniendiagramm?', 'Zum Beispiel: ' + d.c.desc(d)]], 3); };

  // Kreisdiagramme (Stufe 3)
  const PIES = [
    { q: 'Was machst du in deiner Freizeit am liebsten?', cats: ['Sport', 'Freunde treffen', 'Handy/Computer', 'Lesen', 'Musik'] },
    { q: 'Wofür gibst du dein Taschengeld aus?', cats: ['Süßigkeiten', 'Sparen', 'Spiele', 'Kleidung', 'Ausflüge'] },
    { q: 'Wie lange schläfst du unter der Woche?', cats: ['unter 8 Stunden', '8 bis 9 Stunden', '9 bis 10 Stunden', 'über 10 Stunden'] }
  ];
  function pieData(rng) {
    if (rng._dpie) return rng._dpie;
    const c = rng.fresh(PIES, 1, x => x.q)[0], k = c.cats.length;
    let p; do { const cut = rng.shuffle(Array.from({ length: 19 }, (x, i) => (i + 1) * 5)).slice(0, k - 1).sort((a, b) => a - b); p = cut.concat([100]).map((x, i) => x - (i ? cut[i - 1] : 0)); }
    while (p.some(x => x < 5) || p.filter(x => x === Math.max(...p)).length > 1 || p.filter(x => x === Math.min(...p)).length > 1 || !p.includes(25) && rng.int(3) > 0);
    const N = rng.pick([20, 40, 60, 80, 100, 200]);
    return (rng._dpie = { c, p, N, imax: p.indexOf(Math.max(...p)), imin: p.indexOf(Math.min(...p)) });
  }
  const pieMat = (tag) => (rng) => { const d = pieData(rng); return plainTask(mat(tag, 'Umfrage mit ' + d.N + ' Kindern: „' + d.c.q + '“', pie(d.c.cats, d.p), 'erfundene Beispielzahlen')); };
  const pieQs = () => (rng) => {
    const d = pieData(rng), C = d.c.cats, p = d.p;
    const i1 = rng.pick(p.map((x, i) => i).filter(i => i !== d.imax && p[i] !== 25));
    let a, b; do { a = R(rng, 0, C.length - 1); b = R(rng, 0, C.length - 1); } while (a === b || a === i1 || b === i1);
    const qs = [['Wie viel Prozent der Kinder haben „' + C[i1] + '“ gewählt?', p[i1] + ' %'],
      ['Wie viele Kinder sind das?', (p[i1] * d.N / 100) + ' Kinder (' + p[i1] + ' % von ' + d.N + ')'],
      ['Wie viel Prozent haben „' + C[a] + '“ oder „' + C[b] + '“ gewählt?', (p[a] + p[b]) + ' %'],
      p.includes(25) ? ['Welche Antwort hat genau ein Viertel der Kinder gewählt?', C[p.indexOf(25)]] : ['Welche Antwort wurde am seltensten gewählt?', C[d.imin]]];
    return qa('Lies das Kreisdiagramm ab und rechne.', 'Schau dir M2 genau an.', qs, 10);
  };

  // ------------------------------------------------------------ Stufe 4: Tabelle + Diagramm, Diagramme kritisch lesen
  const WEEK = [
    { id: 'bad', t: 'Freibad Sonnental: eine Woche im Juli', col: 'Besucher', price: [450, 550],
      most: 'An welchem Tag kamen die meisten Besucher? Wie war da das Wetter?', wk: 'Wie viele Besucher kamen am Wochenende (Samstag und Sonntag) zusammen?',
      earn: (p, t) => 'Ein Eintritt kostet ' + p + '. Wie viel nahm das Freibad am ' + t + ' ein?', st: (t, n) => 'Am ' + t + ' kamen ' + n + ' Besucher.', n: (n) => n + ' Besucher',
      rain: (l) => 'An Regentagen kamen weniger als ' + l + ' Besucher.', both: 'Am wärmsten Tag kamen auch die meisten Besucher.',
      kern: (t, n) => 'Zum Beispiel: An warmen, sonnigen Tagen kamen deutlich mehr Besucher als an kühlen Regentagen. Am meisten waren es am ' + t + ' mit ' + n + ' Besuchern.',
      nn: ['Am Mittwoch gab es im Freibad ein Schwimmfest.', 'Die meisten Besucher kamen mit dem Rad.', 'Im Freibad gibt es eine Wasserrutsche.'] },
    { id: 'eis', t: 'Eiskiosk am Badesee: eine Woche im Juli', col: 'verkaufte Eistüten', price: [150, 250],
      most: 'An welchem Tag wurden die meisten Eistüten verkauft? Wie war da das Wetter?', wk: 'Wie viele Eistüten wurden am Wochenende (Samstag und Sonntag) zusammen verkauft?',
      earn: (p, t) => 'Eine Eistüte kostet ' + p + '. Wie viel nahm der Kiosk am ' + t + ' ein?', st: (t, n) => 'Am ' + t + ' wurden ' + n + ' Eistüten verkauft.', n: (n) => n + ' Eistüten',
      rain: (l) => 'An Regentagen wurden weniger als ' + l + ' Eistüten verkauft.', both: 'Am wärmsten Tag wurden auch die meisten Eistüten verkauft.',
      kern: (t, n) => 'Zum Beispiel: An warmen, sonnigen Tagen wurden deutlich mehr Eistüten verkauft als an kühlen Regentagen. Am meisten waren es am ' + t + ' mit ' + n + ' Eistüten.',
      nn: ['Erdbeere war die beliebteste Sorte.', 'Am Wochenende hatte der Kiosk länger offen.', 'Der Kiosk verkauft auch Getränke.'] }
  ];
  function weekData(rng) {
    if (rng._dwk) return rng._dwk;
    const c = rng.fresh(WEEK, 1, x => x.id)[0];
    for (let t = 0; t < 500; t++) {
      const temp = TK.map(() => R(rng, 20, 33)), wx = temp.map(x => x >= 27 ? (rng.int(4) ? 'sonnig' : 'bewölkt') : rng.pick(['bewölkt', 'Regen', 'sonnig']));
      const cnt = temp.map((x, i) => Math.max(1, Math.round(((x - 18) * (wx[i] === 'Regen' ? 12 : wx[i] === 'bewölkt' ? 28 : 40) + (i >= 5 ? 120 : 0) + R(rng, -2, 2) * 10) / 50)) * 50);
      const imax = cnt.indexOf(Math.max(...cnt)), tmax = temp.indexOf(Math.max(...temp));
      if (cnt.filter(x => x === cnt[imax]).length > 1 || temp.filter(x => x === temp[tmax]).length > 1 || Math.max(...cnt) > 800 || !wx.includes('Regen') || wx.filter(x => x === 'Regen').length > 2) continue;
      return (rng._dwk = { c, temp, wx, cnt, imax, tmax, price: R(rng, c.price[0] / 50, c.price[1] / 50) * 50 });
    }
    return null;
  }
  const weekMat = () => (rng) => {
    const d = weekData(rng);
    const t = table(['', ...TK], [['Höchsttemperatur'].concat(d.temp.map(x => x + ' °C')), ['Wetter'].concat(d.wx)], 'dia-t center-cols wk');
    return plainTask(mat('M1', d.c.t + ' – Wetter', t) + mat('M2', d.c.t + ' – ' + d.c.col, bars({ cats: TK, vals: d.cnt, max: 800, step: 100, minor: true, unit: d.c.col, h: 46 }), 'erfundene Beispielzahlen'));
  };
  const weekQs = () => (rng) => {
    const d = weekData(rng), c = d.c; const rainy = d.wx.map((w, i) => i).filter(i => d.wx[i] === 'Regen');
    let a, b; do { a = R(rng, 0, 6); b = R(rng, 0, 6); } while (a === b || d.temp[a] <= d.temp[b]);
    const pi = rng.pick([0, 1, 2, 3, 4].filter(i => i !== d.imax));
    const qs = [[c.most, TAGE[d.imax] + ': ' + c.n(d.cnt[d.imax]) + ', ' + d.temp[d.imax] + ' °C, ' + d.wx[d.imax]],
      [c.wk, c.n(d.cnt[5] + d.cnt[6])],
      ['Um wie viel Grad war es am ' + TAGE[a] + ' wärmer als am ' + TAGE[b] + '?', (d.temp[a] - d.temp[b]) + ' °C'],
      [c.earn(euro(d.price), TAGE[pi]), d.cnt[pi] + ' · ' + euro(d.price).replace(' €', '') + ' = ' + euro(d.cnt[pi] * d.price)]];
    d.usedT = [d.imax, a, b]; d.usedN = [d.imax, 5, 6, pi]; d.usedW = [d.imax];
    void rainy;
    return qa('Verbinde Tabelle und Diagramm.', 'Du brauchst M1 und M2.', qs, 12);
  };
  const weekRF = () => (rng) => {
    const d = weekData(rng), c = d.c, pool = [];
    const rainMax = Math.max(...d.cnt.filter((x, i) => d.wx[i] === 'Regen')), lim = Math.ceil((rainMax + 1) / 100) * 100;
    pool.push([c.rain(lim), 'R', 'regen']);
    if (rainMax >= 100) pool.push([c.rain(Math.floor(rainMax / 100) * 100), 'F', 'regen']);
    pool.push(['Am ' + TAGE[d.tmax] + ' war es am wärmsten.', 'R', 'tmax', 'd' + d.tmax]);
    pool.push(['Am ' + TAGE[(d.tmax + 3) % 7] + ' war es am wärmsten.', 'F', 'tmax', 'd' + ((d.tmax + 3) % 7)]);
    pool.push([c.both, d.tmax === d.imax ? 'R' : 'F', 'beide']);
    const free = (list) => [0, 1, 2, 3, 4, 5, 6].filter(i => !(list || []).includes(i));
    free(d.usedN).forEach(j => {
      pool.push([c.st(TAGE[j], d.cnt[j]), 'R', 'n' + j, 'd' + j]);
      pool.push([c.st(TAGE[j], d.cnt[j] + (d.cnt[j] > 100 && rng.int(2) ? -100 : 100)), 'F', 'n' + j, 'd' + j]);
    });
    free(d.usedT).forEach(j => {
      pool.push(['Am ' + TAGE[j] + ' hatte es ' + d.temp[j] + ' °C.', 'R', 't' + j, 'd' + j]);
      pool.push(['Am ' + TAGE[j] + ' hatte es ' + (d.temp[j] + (rng.int(2) ? 2 : -2)) + ' °C.', 'F', 't' + j, 'd' + j]);
    });
    free(d.usedW).forEach(j => pool.push(['Am ' + TAGE[j] + ' hat es geregnet.', d.wx[j] === 'Regen' ? 'R' : 'F', 'w' + j, 'd' + j]));
    c.nn.forEach(t => pool.push([t, 'N']));
    return rfTask('Richtig, falsch oder steht nicht da?', 'Prüfe mit M1 und M2.', pickStatements(rng, pool, 5, 1), true);
  };
  const weekSum = () => (rng) => {
    const d = weekData(rng), c = d.c;
    return qaLines('Die Kernaussage', 'Was zeigen M1 und M2 zusammen? Schreibe zwei Sätze.', [['Kernaussage von M1 und M2:', c.kern(TAGE[d.imax], d.cnt[d.imax])]], 3);
  };

  // Diagramme kritisch lesen: dieselben Zahlen, einmal mit abgeschnittener Achse
  const WAHL = [['Schulsprecherwahl: Stimmen', ['Lena', 'Amir', 'Sophie', 'Jonas'], 'Stimmen'], ['Klassenwahl Ausflugsziel: Stimmen', ['Zoo', 'Museum', 'Kletterpark', 'Schifffahrt'], 'Stimmen'], ['Abstimmung: Lieblingsessen in der Schulküche', ['Pizza', 'Nudeln', 'Schnitzel', 'Curry'], 'Stimmen']];
  function critData(rng) {
    if (rng._dcr) return rng._dcr;
    const w = rng.fresh(WAHL, 1, x => x[0])[0];
    let v; do { v = w[1].map(() => R(rng, 8, 12) * 5); } while (new Set(v).size < 4);
    const imax = v.indexOf(Math.max(...v)), imin = v.indexOf(Math.min(...v));
    return (rng._dcr = { w, v, imax, imin });
  }
  const critMat = () => (rng) => {
    const d = critData(rng);
    const A = bars({ cats: d.w[1], vals: d.v, max: 70, step: 10, unit: d.w[2], w: 84, h: 40 }), B = bars({ cats: d.w[1], vals: d.v, max: 65, step: 5, y0: 35, unit: d.w[2], w: 84, h: 40 });
    return Object.assign(plainTask(mat('M3', d.w[0] + ' – zwei Diagramme mit denselben Zahlen', '<div class="dia-row"><div><b>Diagramm A</b>' + A + '</div><div><b>Diagramm B</b>' + B + '</div></div>')), { newPage: true });
  };
  const critQs = () => (rng) => {
    const d = critData(rng), N = d.w[1], v = d.v;
    const iq = rng.pick([0, 1, 2, 3].filter(i => i !== d.imax && i !== d.imin));
    const lbl = (i) => '„' + N[i] + '“';
    return qaLines('Diagramme kritisch lesen', 'Schau dir beide Diagramme in M3 genau an.', [
      ['Lies in A und in B ab: Wie viele ' + d.w[2] + ' hat ' + lbl(iq) + '?', 'In beiden Diagrammen ' + v[iq] + ' ' + d.w[2] + '.'],
      ['In Diagramm B sieht es so aus, als hätte ' + lbl(d.imax) + ' viel mehr ' + d.w[2] + ' als ' + lbl(d.imin) + '. Stimmt das? Begründe.', 'Nein. Der Unterschied ist nur ' + (v[d.imax] - v[d.imin]) + ' ' + d.w[2] + ' (' + v[d.imax] + ' zu ' + v[d.imin] + '). In B beginnt die Achse erst bei 35, darum wirken die Unterschiede viel größer.'],
      ['Wer würde lieber Diagramm B zeigen? Warum?', 'Wer für ' + lbl(d.imax) + ' ist: In B sieht der Vorsprung von ' + lbl(d.imax) + ' viel größer aus, als er wirklich ist.']], 2);
  };

  // ------------------------------------------------------------ Thema
  const P = (fn) => ({ type: 'fn', fn });
  const NP = (fn) => ({ type: 'fn', fn: (rng, lv) => Object.assign(fn(rng, lv), { newPage: true }) });
  UB.simple({
    id: 'lesen-dia', title: 'Diagramme und Tabellen lesen', area: 'lesen', klassen: [1, 2, 3, 4], img: 'MiniHoS_Erklaeren_Diagramm',
    merk: '<b>Diagramme und Tabellen lesen</b>: 1. <b>Überschrift</b> lesen – worum geht es? 2. <b>Achsen und Legende</b> anschauen: Was wird gezählt, in welcher Einheit? 3. <b>Genau ablesen</b>: mit dem Lineal von der Säule zur Achse. 4. Bei Tabellen: <b>Zeile und Spalte</b> mit dem Finger verfolgen. 5. „Steht nicht da“: Nur was im Diagramm oder in der Tabelle steht, zählt. 6. Kritisch bleiben: Beginnt die Achse bei 0?',
    pool: () => '<p>Alle Diagramme und Tabellen werden für jedes Blatt neu erzeugt, die Lösungen rechnet das Programm aus. Blatt 1–6 sind fest, „Neue Variante“ liefert weitere Blätter.</p>' +
      '<ul><li><b>Stufe 1:</b> Umfrage als Säulendiagramm oder Piktogramm (Schulweg, Sport, Obst, Lieblingsfach, Jahreszeit, Zoo), Stundenplan oder Preisliste am Schulbuffet, Strichliste als Säulendiagramm selbst zeichnen. Zwei Seiten.</li>' +
      '<li><b>Stufe 2:</b> Busfahrplan (nächster Bus, Fahrzeit, rechtzeitig in der Schule, richtig/falsch), Balkendiagramm (Altpapier, Bibliothek, Spendenlauf) mit „steht nicht da“. Zwei Seiten.</li>' +
      '<li><b>Stufe 3:</b> Liniendiagramm (Temperatur, Sonnenblume, Schritte) mit Beschreibung, Kreisdiagramm (Freizeit, Taschengeld, Schlaf) mit Prozent und Anzahl.</li>' +
      '<li><b>Stufe 4:</b> Tabelle und Diagramm verbinden (Freibad, Eiskiosk), Kernaussage formulieren, zwei Diagramme mit abgeschnittener Achse kritisch vergleichen.</li></ul>',
    levels: {
      1: { ichkann: ['Du liest Werte aus einem Diagramm ab.', 'Du findest Angaben in einer Tabelle.', 'Du zeichnest ein Säulendiagramm aus einer Strichliste.'],
        tasks: [P(surveyMat(1)), P(surveyRead(1)), P(surveyRF(1, 0)), NP(tableMat('M2')), P(tableQs()), P(drawTask())] },
      2: { ichkann: ['Du liest einen Fahrplan und rechnest mit Uhrzeiten.', 'Du unterscheidest richtig, falsch und „steht nicht da“.'],
        tasks: [P((rng) => { const f = fahrplan(rng); return plainTask(mat('M1', f.title, f.html)); }), P((rng) => qa('Lies den Fahrplan.', 'Schau dir M1 genau an.', fahrplan(rng).qs, 9)), P(fahrRF()), NP(hbMat('M2')), P(hbQs()), P(hbRF())] },
      3: { ichkann: ['Du liest Liniendiagramme und Kreisdiagramme.', 'Du beschreibst, was ein Diagramm zeigt.'],
        tasks: [P(lineMat('M1')), P(lineQs()), P(lineRF()), NP(pieMat('M2')), P(pieQs()), P(lineDesc())] },
      4: { ichkann: ['Du verbindest Angaben aus Tabelle und Diagramm.', 'Du erkennst, wenn ein Diagramm täuscht.'],
        tasks: [P(weekMat()), P(weekQs()), P(weekRF()), P(critMat()), P(critQs()), P(weekSum())] }
    }
  });
})();
