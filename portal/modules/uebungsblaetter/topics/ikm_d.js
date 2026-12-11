/* iKM PLUS – Deutsch (Lesen), 3./4. Klasse (7./8. Schulstufe).
   Jedes Blatt hat zwei Texte verschiedener Textsorten mit je 7 Aufgaben zu den vier Kompetenzbereichen der iKM PLUS:
   SK1 Informationen auswählen und wiedergeben, SK2 Schlussfolgerungen ziehen, SK3 Den Text als Ganzes erfassen,
   SK4 Reflektieren und beurteilen. Formate: eine aus vier (A–D), Richtig-falsch-Tabelle, offene Antwort, Umordnen, Zuordnen.
   Stufe 1: Sachtext + Infografik · Stufe 2: Erzähltext + Infografik · Stufe 3: Gedicht + Sachtext · Stufe 4: Kurzgeschichte + Infografik (mehrteilig).
   Die Texte stehen in ikm_d_data*.js (alle eigens geschrieben), die Infografiken werden hier mit Beispieldaten erzeugt. */
(function () {
  const { esc, sol, box, lines, table } = UB;
  const D = UB.IKMD = UB.IKMD || [];
  const R = (rng, a, b) => a + rng.int(b - a + 1);
  const pick = (rng, a) => a[rng.int(a.length)];
  const L4 = 'ABCD';
  const SK = { 1: 'SK1 Informationen auswählen und wiedergeben', 2: 'SK2 Schlussfolgerungen ziehen', 3: 'SK3 Den Text als Ganzes erfassen', 4: 'SK4 Reflektieren und beurteilen' };
  const SKS = { 1: 'SK1 · Informationen entnehmen', 2: 'SK2 · Schlussfolgern', 3: 'SK3 · Text als Ganzes', 4: 'SK4 · Reflektieren' };
  const fmtN = (x) => String(Math.round(x * 10) / 10).replace('.', ',');

  // ------------------------------------------------------------ Antwortformate
  const on = '<span class="cbox on">' + sol('✗') + '</span>';
  // Antwortmöglichkeiten ohne Doppelte; fehlen welche, werden Zahlen der richtigen Antwort leicht verändert
  const plainO = (h) => String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;|\s+/g, ' ').trim();
  const tweak = (s, k) => String(s).replace(/(\d+(?:,\d+)?)/, (m) => { const dec = (m.split(',')[1] || '').length, v = parseFloat(m.replace(',', '.')) + k * Math.pow(10, -dec); return v <= 0 ? m : v.toFixed(dec).replace('.', ','); });
  function uniqOpts(opts) {
    const o = []; opts.forEach(x => { if (!o.some(y => plainO(y) === plainO(x))) o.push(x); });
    for (let k = 1; o.length < 4 && k < 30; k++) { const c = tweak(opts[0], k % 2 ? Math.ceil(k / 2) : -Math.ceil(k / 2)); if (!o.some(y => plainO(y) === plainO(c))) o.push(c); }
    return o.slice(0, 4);
  }
  function mc(rng, q, opts) {
    const o = rng.shuffle(uniqOpts(opts).map((t, i) => [t, i === 0]));
    const wide = o.some(x => plainO(x[0]).length > 34);
    const g = (s) => '<div class="ikm-opts' + (wide ? ' w1' : '') + '">' + o.map((x, k) => '<div class="ikm-opt">' + (s && x[1] ? on : box) + ' <b>' + L4[k] + '</b>&nbsp; ' + x[0] + '</div>').join('') + '</div>';
    return { q, body: g(false), sol: g(true) };
  }
  function tf(q, rows) {
    const h = ['Aussage', 'richtig', 'falsch'];
    return { q, body: table(h, rows.map(r => [r[0], box, box]), 'center-cols ikm-tf'), sol: table(h, rows.map(r => [r[0], r[1] ? sol('✗') : '', r[1] ? '' : sol('✗')]), 'center-cols ikm-tf') };
  }
  const open = (q, model, n) => ({ q, body: lines(n || 3), sol: '<div class="ikm-model">' + sol(model) + '</div>' });
  function order(rng, q, ev, head) {
    let o; do { o = rng.shuffle(ev.map((t, i) => [t, i + 1])); } while (o.every((x, k) => x[1] === k + 1));
    const t = (s) => table(['Nr.', head || 'Ereignis'], o.map(x => [s ? sol(String(x[1])) : '<span class="ikm-nbox"></span>', x[0]]), 'ikm-ord');
    return { q, body: t(false), sol: t(true) };
  }
  function match(rng, q, pairs, extra, heads) {
    const right = rng.shuffle(pairs.map(p => p[1]).concat(extra ? [extra] : []));
    const t = (s) => '<div class="ikm-match">' + table([heads ? heads[0] : '', heads ? heads[1] : 'Buchstabe'], pairs.map(p => [p[0], s ? sol(L4.concat('E')[right.indexOf(p[1])]) : '<span class="ikm-nbox"></span>']), 'ikm-ml') +
      '<div class="ikm-mr">' + right.map((r, k) => '<div><b>' + 'ABCDE'[k] + '</b>&nbsp; ' + r + '</div>').join('') + '</div></div>';
    return { q, body: t(false), sol: t(true) };
  }
  // Datensatz-Aufgabe → Format
  function item(rng, a) {
    const [kind, sk] = a; let it;
    if (kind === 'mc') it = mc(rng, a[2], a.slice(3, 7));
    else if (kind === 'tf') it = tf(a[2], a[3]);
    else if (kind === 'open') it = open(a[2], a[3], a[4]);
    else if (kind === 'order') it = order(rng, a[2], a[3], a[4]);
    else if (kind === 'match') it = match(rng, a[2], a[3], a[4], a[5]);
    it.sk = sk; it.kind = kind; return it;
  }

  // ------------------------------------------------------------ Textdarstellung
  function textBox(x) {
    const head = '<h4>' + esc(x.t) + (x.by ? ' <span class="hint">' + esc(x.by) + '</span>' : '') + '<span class="lt-tip">' + esc(x.src) + '</span></h4>';
    if (x.v) { let n = 0; return '<div class="story lt poem">' + head + x.v.map(st => '<div class="stz">' + st.map(l => { n++; return '<div class="vl"><span class="vn">' + (n % 5 === 0 ? n : '') + '</span>' + esc(l) + '</div>'; }).join('') + '</div>').join('') + '</div>'; }
    return '<div class="story lt">' + head + x.p.map((p, i) => '<p><span class="pn">' + (i + 1) + '</span>' + esc(p).replace(/\n/g, '<br>') + '</p>').join('') + (x.note ? '<div class="ikm-src">' + esc(x.note) + '</div>' : '') + '</div>';
  }

  // ------------------------------------------------------------ SVG für Infografiken
  const n2 = (x) => Math.round(x * 100) / 100;
  const svg = (w, h, s) => '<svg class="mfig ikm-fig" width="' + n2(w) + 'mm" height="' + n2(h) + 'mm" viewBox="0 0 ' + n2(w) + ' ' + n2(h) + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  const ln = (x1, y1, x2, y2, c, w, d) => '<line x1="' + n2(x1) + '" y1="' + n2(y1) + '" x2="' + n2(x2) + '" y2="' + n2(y2) + '" stroke="' + (c || '#111') + '" stroke-width="' + (w || 0.35) + '"' + (d ? ' stroke-dasharray="' + d + '"' : '') + '/>';
  const tx = (x, y, t, o) => { o = o || {}; return '<text x="' + n2(x) + '" y="' + n2(y) + '" font-size="' + (o.fs || 3) + '" text-anchor="' + (o.a || 'middle') + '"' + (o.b ? ' font-weight="700"' : '') + ' fill="' + (o.c || '#111') + '">' + esc(String(t)) + '</text>'; };
  const rc = (x, y, w, h, f, s) => '<rect x="' + n2(x) + '" y="' + n2(y) + '" width="' + n2(Math.max(0, w)) + '" height="' + n2(Math.max(0, h)) + '" fill="' + f + '" stroke="' + (s || '#333') + '" stroke-width="0.3"/>';
  const PAL = ['#c62828', '#ef9a9a', '#8d6e63', '#b0bec5', '#ffcc80', '#5d4037'];
  // senkrechte Säulen; o: { cats, vals, max, step, unit, w, h, col, ref:{v, t} }
  function bars(o) {
    const W = o.w || 70, H = o.h || 46, L = 11, T = 7, B = H - 9, Y = (v) => B - v / o.max * (B - T);
    let s = tx(L, 3.2, o.unit, { fs: 2.6, a: 'start', c: '#444' });
    for (let v = 0; v <= o.max + 1e-9; v += o.step) s += ln(L, Y(v), W - 1, Y(v), '#e3e3e3', 0.25) + tx(L - 1.5, Y(v) + 1, fmtN(v), { fs: 2.5, a: 'end' });
    const slot = (W - L - 2) / o.cats.length, bw = Math.min(11, slot * 0.6);
    o.cats.forEach((c, i) => { const x = L + slot * i + (slot - bw) / 2; s += rc(x, Y(o.vals[i]), bw, B - Y(o.vals[i]), o.cols ? o.cols[i] : (o.col || '#ef9a9a')) + tx(x + bw / 2, B + 3.6, c, { fs: 2.5 }) + (o.labels ? tx(x + bw / 2, Y(o.vals[i]) - 1.2, fmtN(o.vals[i]) + (o.lu || ''), { fs: 2.4, b: true }) : ''); });
    s += ln(L, B, W - 1, B, '#111', 0.35);
    if (o.ref) s += ln(L, Y(o.ref.v), W - 1, Y(o.ref.v), '#c62828', 0.45, '1.6 1') + ln(L + 15, 2.4, L + 19, 2.4, '#c62828', 0.45, '1.6 1') + tx(L + 20, 3.3, o.ref.t, { fs: 2.4, a: 'start', c: '#c62828' });
    return svg(W, H, s);
  }
  // Kreisdiagramm mit Legende rechts; vals in %
  function pie(labels, vals, cols, w) {
    const cx = 27, cy = 22, r = 18; let a = -90, s = '';
    vals.forEach((p, i) => {
      const a2 = a + p * 3.6, r1 = a * Math.PI / 180, r2 = a2 * Math.PI / 180, large = p > 50 ? 1 : 0;
      s += '<path d="M' + cx + ' ' + cy + ' L' + n2(cx + r * Math.cos(r1)) + ' ' + n2(cy + r * Math.sin(r1)) + ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + n2(cx + r * Math.cos(r2)) + ' ' + n2(cy + r * Math.sin(r2)) + ' Z" fill="' + cols[i] + '" stroke="#fff" stroke-width="0.5"/>';
      const m = (a + a2) / 2 * Math.PI / 180, big = p >= 12, rr = big ? r * 0.62 : r + 1.6, cs = Math.cos(m);
      s += tx(cx + rr * cs, cy + rr * Math.sin(m) + 1, p + ' %', { fs: 2.6, b: true, a: big ? 'middle' : cs >= 0 ? 'start' : 'end', c: big && (cols[i] === '#c62828' || cols[i] === '#5d4037' || cols[i] === '#8d6e63') ? '#fff' : '#111' });
      a = a2;
    });
    labels.forEach((l, i) => { s += rc(53, 6 + i * 6, 3.6, 3.6, cols[i]) + tx(58.5, 9.1 + i * 6, l, { fs: 2.8, a: 'start' }); });
    return svg(Math.max(72, 60 + Math.max(...labels.map(l => l.length)) * 1.6), 45, s);
  }
  // Liniendiagramm; o: { xs, series:[{t, v, c, d}], max, step, unit }
  function linechart(o) {
    const W = o.w || 74, H = o.h || 48, L = 11, T = 6, B = H - 9, X = (i) => L + 3 + i * (W - L - 8) / (o.xs.length - 1), Y = (v) => B - v / o.max * (B - T);
    let s = tx(L, 3.2, o.unit, { fs: 2.6, a: 'start', c: '#444' });
    for (let v = 0; v <= o.max + 1e-9; v += o.step) s += ln(L, Y(v), W - 1, Y(v), '#e3e3e3', 0.25) + tx(L - 1.5, Y(v) + 1, fmtN(v), { fs: 2.5, a: 'end' });
    o.xs.forEach((x, i) => { s += tx(X(i), B + 3.6, x, { fs: 2.5 }); });
    s += ln(L, B, W - 1, B, '#111', 0.35);
    o.series.forEach(se => { s += '<polyline points="' + se.v.map((v, i) => n2(X(i)) + ',' + n2(Y(v))).join(' ') + '" fill="none" stroke="' + se.c + '" stroke-width="0.7"' + (se.d ? ' stroke-dasharray="' + se.d + '"' : '') + '/>' + se.v.map((v, i) => '<circle cx="' + n2(X(i)) + '" cy="' + n2(Y(v)) + '" r="0.8" fill="' + se.c + '"/>').join(''); });
    if (o.series.length > 1) o.series.forEach((se, k) => { s += ln(W - 34, T + 1 + k * 4.5, W - 29, T + 1 + k * 4.5, se.c, 0.7, se.d) + tx(W - 28, T + 2 + k * 4.5, se.t, { fs: 2.5, a: 'start' }); });
    return svg(W, H, s);
  }
  const panel = (lbl, title, inner) => '<div class="ikm-panel"><div class="ikm-ph"><b>' + lbl + '</b> ' + title + '</div>' + inner + '</div>';
  const pct = (rng, n, min, step) => { let v; do { v = Array.from({ length: n }, () => R(rng, min / step, 60 / step) * step); const s = v.reduce((a, b) => a + b, 0); v[n - 1] += 100 - s; } while (v[n - 1] < min || v[n - 1] > 60 || new Set(v).size < n); return v; };
  const idxMax = (v) => v.indexOf(Math.max(...v)), idxMin = (v) => v.indexOf(Math.min(...v));
  const rfPick = (rng, pool, n) => { let rows, t = 0; do { const seen = new Set(); rows = rng.shuffle(pool).filter(r => !seen.has(r[2]) && seen.add(r[2])).slice(0, n); } while (rows.filter(r => r[1]).length !== Math.floor(n / 2) && ++t < 80); return rows.map(r => [r[0], r[1]]); };

  // ------------------------------------------------------------ Infografiken Stufe 1–2 (zwei Teile)
  const SRC = 'Quelle: Umfrage an einer Mittelschule (Beispieldaten)';
  const INFO = [
    { t: 'So kommen wir zur Schule', g: (rng) => {
      const cats = ['zu Fuß', 'Fahrrad', 'Bus', 'Auto', 'Roller'], v = pct(rng, 5, 5, 5), min = [R(rng, 8, 14), R(rng, 9, 15), R(rng, 18, 28), R(rng, 8, 12), R(rng, 7, 12)];
      const N = pick(rng, [200, 300, 400]), iM = idxMax(v), im = idxMin(v), a = R(rng, 0, 4); let b; do { b = R(rng, 0, 4); } while (b === a);
      const fig = '<div class="ikm-info"><div class="ikm-ih">Wie kommst du meistens zur Schule? (' + N + ' Kinder befragt)</div><div class="ikm-row">' +
        panel('A', 'Anteil der Kinder', bars({ cats, vals: v, max: 60, step: 10, unit: 'Prozent', labels: true, lu: ' %' })) +
        panel('B', 'So lange dauert der Schulweg im Durchschnitt', table(['Weg', 'Minuten'], cats.map((c, i) => [c, String(min[i])]), 'ikm-small ikm-it')) + '</div><div class="ikm-src">' + SRC + '</div></div>';
      const slow = idxMax(min);
      return { fig, items: [
        mc(rng, 'Wie viel Prozent der Kinder fahren mit dem Bus?', [v[2] + ' %', v[2] + 5 + ' %', min[2] + ' %', (100 - v[2]) + ' %']),
        mc(rng, 'Wie lange braucht ein Kind mit dem Fahrrad im Durchschnitt?', [min[1] + ' Minuten', min[0] + ' Minuten', v[1] + ' Minuten', min[3] + ' Minuten'].filter((x, i, arr) => arr.indexOf(x) === i).concat(['eine Stunde']).slice(0, 4)),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Die meisten Kinder kommen ' + (cats[iM] === 'zu Fuß' ? 'zu Fuß' : 'mit dem ' + ({ Fahrrad: 'Fahrrad', Bus: 'Bus', Auto: 'Auto', Roller: 'Roller' })[cats[iM]]) + '.', true, 'max'],
          ['Mit dem ' + ({ 'zu Fuß': 'Bus', Fahrrad: 'Bus', Bus: 'Fahrrad', Auto: 'Bus', Roller: 'Bus' })[cats[iM]] + ' kommen die meisten Kinder.', false, 'max'],
          ['Der Weg mit dem ' + (slow === 0 ? 'Bus' : { 1: 'Fahrrad', 2: 'Bus', 3: 'Auto', 4: 'Roller' }[slow]) + ' dauert am längsten.', slow !== 0, 'slow'],
          ['Mit dem Roller kommen ' + Math.round(N * v[4] / 100) + ' Kinder.', true, 'n'], ['Mit dem Roller kommen ' + (Math.round(N * v[4] / 100) + 10) + ' Kinder.', false, 'n'],
          [cats[a] + ' und ' + cats[b] + ' zusammen: ' + (v[a] + v[b]) + ' % der Kinder.', true, 'sum'], ['Mehr als die Hälfte der Kinder kommt mit dem Auto.', v[3] > 50, 'auto']
        ], 4)),
        mc(rng, 'Wie viele Kinder von ' + N + ' kommen ' + (cats[im] === 'zu Fuß' ? 'zu Fuß' : 'mit dem ' + cats[im]) + ' zur Schule?', [String(N * v[im] / 100), String(v[im]), String(N - N * v[im] / 100), String(N * v[im] / 100 * 2)]),
        mc(rng, 'Was zeigt Teil B der Grafik?', ['wie lange der Schulweg im Durchschnitt dauert', 'wie viele Kinder mit jedem Verkehrsmittel kommen', 'wie weit die Kinder von der Schule entfernt wohnen', 'welches Verkehrsmittel die Kinder am liebsten mögen']),
        mc(rng, 'Welche Überschrift passt am besten zur ganzen Grafik?', ['Schulweg: Wie und wie lange', 'Der Bus ist immer zu spät', 'Kinder sollen mit dem Rad fahren', 'Verkehr in Österreich']),
        open('Die Schülerzeitung schreibt: „Mit dem Auto ist man am schnellsten in der Schule.“ Passt diese Aussage zur Grafik? Begründe mit Zahlen aus Teil B.',
          (min[3] === Math.min(...min) ? 'Ja: Mit dem Auto dauert der Weg im Durchschnitt ' + min[3] + ' Minuten, das ist die kürzeste Zeit in Teil B.' : 'Nein: Mit dem Auto dauert der Weg ' + min[3] + ' Minuten, mit ' + cats[idxMin(min)] + ' nur ' + Math.min(...min) + ' Minuten.') + ' Aber Achtung: Die Zeit hängt auch davon ab, wie weit jemand von der Schule wohnt.', 3)
      ], sk: [1, 1, 2, 2, 3, 3, 4] }; } },
    { t: 'Wofür wir Zeit am Bildschirm verwenden', g: (rng) => {
      const act = ['Videos', 'Chatten', 'Spiele', 'Musik', 'Lernen'], v = pct(rng, 5, 5, 5), cols = PAL.slice(0, 5);
      const hrs = [R(rng, 8, 14), R(rng, 14, 22), R(rng, 20, 30), R(rng, 24, 34)].map(x => x / 10), sl = ['1. Kl.', '2. Kl.', '3. Kl.', '4. Kl.'];
      const fig = '<div class="ikm-info"><div class="ikm-ih">Bildschirmzeit in der Freizeit (Schultag)</div><div class="ikm-row">' +
        panel('A', 'Stunden pro Tag (Durchschnitt)', bars({ cats: sl, vals: hrs, max: 4, step: 0.5, unit: 'Stunden', labels: true, ref: { v: 2, t: 'Empfehlung: höchstens 2 h' } })) +
        panel('B', 'Wofür die Zeit verwendet wird', pie(act, v, cols, 82)) + '</div><div class="ikm-src">' + SRC + '</div></div>';
      const over = sl.filter((s, i) => hrs[i] > 2), iM = idxMax(v);
      return { fig, items: [
        mc(rng, 'Wie viele Stunden verbringen Kinder der 3. Klasse am Schultag im Durchschnitt am Bildschirm?', [fmtN(hrs[2]) + ' Stunden', fmtN(hrs[1]) + ' Stunden', fmtN(hrs[3]) + ' Stunden', '2 Stunden']),
        mc(rng, 'Wofür wird die meiste Bildschirmzeit verwendet?', [act[iM], act[(iM + 1) % 5], act[(iM + 2) % 5], act[(iM + 3) % 5]]),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Je älter die Kinder, desto mehr Zeit verbringen sie am Bildschirm.', hrs.every((h, i) => i === 0 || h > hrs[i - 1]), 'tr'],
          ['Die 1. Klasse bleibt unter der Empfehlung.', hrs[0] <= 2, 'k1'],
          ['Für ' + act[4] + ' wird ' + v[4] + ' % der Zeit verwendet.', true, 'l'], ['Für ' + act[4] + ' wird ' + (v[4] + 10) + ' % der Zeit verwendet.', false, 'l'],
          ['Videos und Spiele zusammen machen ' + (v[0] + v[2]) + ' % aus.', true, 'vs'], ['Videos und Spiele zusammen machen mehr als drei Viertel aus.', v[0] + v[2] > 75, 'vs2']
        ], 4)),
        mc(rng, 'In welchen Klassen liegt die Bildschirmzeit über der Empfehlung?', [over.length ? over.join(', ') : 'in keiner Klasse', sl.join(', '), 'nur in der 1. Klasse', over.length === 4 ? 'in keiner Klasse' : 'nur in der 4. Klasse'].filter((x, i, a) => a.indexOf(x) === i).concat(['in der 2. und 4. Klasse']).slice(0, 4)),
        mc(rng, 'Wozu dient die rote gestrichelte Linie in Teil A?', ['Sie zeigt, wie viel Bildschirmzeit empfohlen wird.', 'Sie zeigt den Durchschnitt aller Klassen.', 'Sie trennt die Klassen voneinander.', 'Sie zeigt, wie viel Zeit Erwachsene am Bildschirm verbringen.']),
        mc(rng, 'Was ist das Hauptthema der Grafik?', ['wie lange und wofür Kinder den Bildschirm nutzen', 'welche Handys Kinder besitzen', 'wie man weniger Zeit am Handy verbringt', 'welche Videos Kinder am liebsten sehen']),
        open('Lena sagt: „Die Grafik beweist, dass Kinder mit dem Handy nichts Sinnvolles machen.“ Stimmst du zu? Begründe mit Teil B.',
          'Nein (nicht ganz): Laut Teil B werden ' + v[4] + ' % der Zeit zum Lernen und ' + v[3] + ' % für Musik genutzt. Ob Videos, Chatten und Spiele sinnvoll sind, zeigt die Grafik nicht – sie sagt nur, wofür die Zeit verwendet wird.', 3)
      ], sk: [1, 1, 2, 2, 3, 3, 4] }; } },
    { t: 'Müll an unserer Schule', g: (rng) => {
      const cats = ['Altpapier', 'Plastik', 'Bio', 'Restmüll'], cols = ['#c62828', '#fbc02d', '#795548', '#616161'], cn = ['Rot', 'Gelb', 'Braun', 'Grau'];
      const w1 = [R(rng, 12, 20), R(rng, 6, 12), R(rng, 4, 10), R(rng, 10, 18)].map(x => x * 2), w2 = w1.map((x, i) => i === 3 ? x - R(rng, 4, 8) : x + R(rng, -2, 2) * 2);
      const fig = '<div class="ikm-info"><div class="ikm-ih">Müll pro Woche an der Schule – vor und nach dem Projekt „Richtig trennen“</div><div class="ikm-row">' +
        panel('A', 'Kilogramm pro Woche', bars({ cats, vals: w2, max: 50, step: 10, unit: 'kg (nach dem Projekt)', cols, labels: true })) +
        panel('B', 'Vorher und nachher', table(['Müll', 'Tonne', 'vorher', 'nachher'], cats.map((c, i) => [c, cn[i], w1[i] + ' kg', w2[i] + ' kg']), 'ikm-small ikm-it')) + '</div><div class="ikm-src">Quelle: Messung an einer Mittelschule (Beispieldaten)</div></div>';
      const s1 = w1.reduce((a, b) => a + b, 0), s2 = w2.reduce((a, b) => a + b, 0), iM = idxMax(w2);
      return { fig, items: [
        mc(rng, 'In welche Tonne kommt Plastik?', ['in die gelbe Tonne', 'in die rote Tonne', 'in die braune Tonne', 'in die graue Tonne']),
        mc(rng, 'Wie viel Restmüll gab es nach dem Projekt pro Woche?', [w2[3] + ' kg', w1[3] + ' kg', (w1[3] - w2[3]) + ' kg', w2[0] + ' kg']),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Nach dem Projekt gibt es weniger Restmüll als vorher.', true, 'r'], ['Nach dem Projekt gibt es mehr Restmüll als vorher.', false, 'r'],
          ['Von ' + cats[iM] + ' gibt es nach dem Projekt am meisten.', true, 'm'], ['Von Bio gibt es nach dem Projekt am meisten.', iM === 2, 'm2'],
          ['Insgesamt sind es nach dem Projekt ' + s2 + ' kg pro Woche.', true, 's'], ['Insgesamt sind es nach dem Projekt ' + (s2 + 6) + ' kg pro Woche.', false, 's']
        ], 4)),
        mc(rng, 'Um wie viel Kilogramm ist der Restmüll pro Woche weniger geworden?', [(w1[3] - w2[3]) + ' kg', w2[3] + ' kg', (s1 - s2) + ' kg', w1[3] + ' kg'].filter((x, i, a) => a.indexOf(x) === i).concat([(w1[3] - w2[3] + 2) + ' kg']).slice(0, 4)),
        mc(rng, 'Warum haben die Säulen in Teil A verschiedene Farben?', ['Die Farben passen zu den Mülltonnen.', 'Jede Farbe steht für eine Klasse.', 'Die Farben zeigen, welcher Müll gefährlich ist.', 'Damit die Grafik schöner aussieht – die Farben bedeuten nichts.']),
        mc(rng, 'Welche Aussage fasst die Grafik am besten zusammen?', ['Nach dem Projekt landet weniger im Restmüll.', 'Die Schule produziert jede Woche mehr Müll.', 'Altpapier ist der schlimmste Müll.', 'Mülltrennung ist zu kompliziert.']),
        open('Der Direktor sagt: „Das Projekt hat sich gelohnt.“ Stimmst du zu? Begründe mit Zahlen aus der Grafik.',
          'Ja: Der Restmüll ist von ' + w1[3] + ' kg auf ' + w2[3] + ' kg pro Woche gesunken (' + (w1[3] - w2[3]) + ' kg weniger). Mehr Müll wird richtig getrennt und kann wiederverwertet werden.', 3)
      ], sk: [1, 1, 2, 2, 3, 3, 4] }; } },
    { t: 'Wie lange schlafen wir?', g: (rng) => {
      const sl = ['1. Kl.', '2. Kl.', '3. Kl.', '4. Kl.'], h = [R(rng, 88, 96), R(rng, 82, 90), R(rng, 78, 86), R(rng, 72, 82)].map(x => x / 10).map((x, i, a) => i && x >= a[i - 1] ? a[i - 1] - 0.3 : x).map(x => Math.round(x * 10) / 10);
      const why = ['Handy/Tablet', 'Hausübung', 'Sport am Abend', 'nicht müde'], v = pct(rng, 4, 10, 5);
      const fig = '<div class="ikm-info"><div class="ikm-ih">Schlaf an Schultagen</div><div class="ikm-row">' +
        panel('A', 'Stunden Schlaf pro Nacht (Durchschnitt)', bars({ cats: sl, vals: h, max: 10, step: 1, unit: 'Stunden', labels: true, ref: { v: 9, t: 'empfohlen: 9 h' } })) +
        panel('B', 'Warum gehst du spät schlafen?', pie(why, v, PAL.slice(0, 4), 82)) + '</div><div class="ikm-src">' + SRC + '</div></div>';
      const iM = idxMax(v), under = sl.filter((s, i) => h[i] < 9);
      return { fig, items: [
        mc(rng, 'Wie lange schlafen Kinder der 2. Klasse im Durchschnitt?', [fmtN(h[1]) + ' Stunden', fmtN(h[0]) + ' Stunden', fmtN(h[2]) + ' Stunden', '9 Stunden']),
        mc(rng, 'Welcher Grund für spätes Schlafengehen wird am häufigsten genannt?', [why[iM], why[(iM + 1) % 4], why[(iM + 2) % 4], why[(iM + 3) % 4]]),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Ältere Kinder schlafen weniger als jüngere.', true, 'tr'], ['Ältere Kinder schlafen mehr als jüngere.', false, 'tr'],
          ['Die 4. Klasse schläft etwa ' + fmtN(Math.round((9 - h[3]) * 10) / 10) + ' Stunden weniger als empfohlen.', true, 'd'],
          [v[2] + ' % nennen Sport am Abend als Grund.', true, 's'], [(v[2] + 10) + ' % nennen Sport am Abend als Grund.', false, 's'],
          ['Alle Klassen erreichen die Empfehlung.', under.length === 0, 'all']
        ], 4)),
        mc(rng, 'Welche Klassen schlafen weniger als empfohlen?', [under.length ? under.join(', ') : 'keine', sl.join(', '), 'nur die 1. Klasse', 'keine'].filter((x, i, a) => a.indexOf(x) === i).concat(['nur die 4. Klasse', 'die 1. und 2. Klasse']).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4)),
        mc(rng, 'Was zeigt Teil B?', ['Gründe, warum Kinder spät schlafen gehen', 'wie viele Stunden Kinder schlafen', 'wann Kinder aufstehen', 'wie viele Kinder ein Handy haben']),
        mc(rng, 'Welche Überschrift passt am besten zur Grafik?', ['Zu wenig Schlaf – und warum', 'Kinder schlafen zu viel', 'Sport macht müde', 'So funktioniert Schlaf']),
        open('Ein Elternbrief rät: „Das Handy sollte am Abend nicht im Kinderzimmer sein.“ Passt dieser Rat zur Grafik? Begründe.',
          'Ja: Laut Teil B nennen ' + v[0] + ' % „Handy/Tablet“ als Grund für spätes Schlafengehen' + (iM === 0 ? ' – das ist der häufigste Grund.' : '.') + ' Ohne Handy im Zimmer könnten sie früher schlafen und näher an die empfohlenen 9 Stunden kommen.', 3)
      ], sk: [1, 1, 2, 2, 3, 3, 4] }; } },
    { t: 'Wasser im Haushalt', g: (rng) => {
      const use = ['Duschen/Baden', 'WC-Spülung', 'Wäsche', 'Geschirr', 'Kochen/Trinken'], v = pct(rng, 5, 5, 5);
      const L0 = [R(rng, 6, 9) * 10, R(rng, 6, 9), R(rng, 5, 8) * 10, R(rng, 10, 20), 3], what = ['Duschen (8 min)', 'WC einmal spülen', 'Waschmaschine (1 Mal)', 'Geschirrspüler (1 Mal)', 'Glas Wasser trinken'];
      L0[4] = 0.2;
      const fig = '<div class="ikm-info"><div class="ikm-ih">Wofür wir zu Hause Wasser verwenden</div><div class="ikm-row">' +
        panel('A', 'Anteil am Wasserverbrauch', pie(use, v, PAL.slice(0, 5), 82)) +
        panel('B', 'So viel Wasser braucht man (Liter)', table(['Tätigkeit', 'Liter'], what.map((w, i) => [w, fmtN(L0[i])]), 'ikm-small ikm-it')) + '</div><div class="ikm-src">Quelle: Beispieldaten für einen Haushalt</div></div>';
      const iM = idxMax(v);
      return { fig, items: [
        mc(rng, 'Wie viele Liter braucht man laut Teil B für einmal Duschen (8 Minuten)?', [L0[0] + ' Liter', L0[2] + ' Liter', v[0] + ' Liter', L0[1] + ' Liter']),
        mc(rng, 'Wofür wird der größte Teil des Wassers verwendet?', [use[iM], use[(iM + 1) % 5], use[(iM + 2) % 5], use[(iM + 3) % 5]]),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Für Kochen und Trinken wird ' + v[4] + ' % des Wassers verwendet.', true, 'k'], ['Für Kochen und Trinken wird ' + (v[4] + 15) + ' % des Wassers verwendet.', false, 'k'],
          ['Einmal Duschen braucht mehr Wasser als einmal WC spülen.', true, 'dw'], ['Der Geschirrspüler braucht pro Mal mehr Wasser als die Waschmaschine.', L0[3] > L0[2], 'gw'],
          ['Duschen/Baden und WC-Spülung zusammen sind ' + (v[0] + v[1]) + ' %.', true, 's'], ['Duschen/Baden und WC-Spülung zusammen sind weniger als ein Viertel.', v[0] + v[1] < 25, 's2']
        ], 4)),
        mc(rng, 'Wie oft könnte man ungefähr das WC spülen mit dem Wasser für einmal Duschen?', [String(Math.round(L0[0] / L0[1])) + '-mal', String(Math.round(L0[0] / L0[1]) * 2) + '-mal', '1-mal', String(L0[0] + L0[1]) + '-mal']),
        mc(rng, 'Wie unterscheiden sich Teil A und Teil B?', ['A zeigt Anteile am gesamten Verbrauch, B zeigt Liter für einzelne Tätigkeiten.', 'A zeigt Liter, B zeigt Prozent.', 'A und B zeigen genau dasselbe.', 'A zeigt einen Tag, B zeigt ein ganzes Jahr.']),
        mc(rng, 'Wozu könnte diese Grafik in einer Broschüre stehen?', ['um zu zeigen, wo man am meisten Wasser sparen kann', 'um eine neue Dusche zu verkaufen', 'um zu erklären, wie eine Kläranlage funktioniert', 'um vor verschmutztem Wasser zu warnen']),
        open('Max sagt: „Wer Wasser sparen will, soll weniger Wasser trinken.“ Ist das ein guter Tipp? Begründe mit der Grafik.',
          'Nein: Kochen/Trinken macht nur ' + v[4] + ' % des Verbrauchs aus, ein Glas Wasser sind nur 0,2 Liter. Sparen lohnt sich vor allem beim ' + use[iM].replace('/', ' oder ') + ' (' + v[iM] + ' %), z. B. kürzer duschen.', 3)
      ], sk: [1, 1, 2, 2, 3, 3, 4] }; } },
    { t: 'Lesen in der Freizeit', g: (rng) => {
      const kinds = ['Comics', 'Romane', 'Sachbücher', 'Zeitschriften', 'Online-Artikel'], v = pct(rng, 5, 5, 5);
      const g = ['nie', 'selten', 'pro Woche', 'täglich'], m = pct(rng, 4, 10, 5), w = pct(rng, 4, 10, 5);
      const fig = '<div class="ikm-info"><div class="ikm-ih">Wie oft und was liest du in deiner Freizeit?</div><div class="ikm-row">' +
        panel('A', 'Wie oft? (in Prozent)', table(['', ...g], [['Buben', ...m.map(x => x + ' %')], ['Mädchen', ...w.map(x => x + ' %')]], 'ikm-small ikm-it center-cols')) +
        panel('B', 'Was am liebsten gelesen wird', pie(kinds, v, PAL.slice(0, 5), 82)) + '</div><div class="ikm-src">' + SRC + '</div></div>';
      const iM = idxMax(v);
      return { fig, items: [
        mc(rng, 'Wie viel Prozent der Mädchen lesen täglich?', [w[3] + ' %', m[3] + ' %', w[0] + ' %', (w[2] + w[3]) + ' %'].filter((x, i, a) => a.indexOf(x) === i).concat([(w[3] + 5) + ' %', (w[3] + 10) + ' %']).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4)),
        mc(rng, 'Was wird am liebsten gelesen?', [kinds[iM], kinds[(iM + 1) % 5], kinds[(iM + 2) % 5], kinds[(iM + 4) % 5]]),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          [(m[0] > w[0] ? 'Mehr Buben als Mädchen' : 'Mehr Mädchen als Buben') + ' lesen nie.', m[0] !== w[0], 'n'], [(m[0] > w[0] ? 'Mehr Mädchen als Buben' : 'Mehr Buben als Mädchen') + ' lesen nie.', m[0] === w[0], 'n'],
          [m[2] + m[3] + ' % der Buben lesen mindestens einmal pro Woche.', true, 'w'], [m[3] + ' % der Buben lesen mindestens einmal pro Woche.', m[2] === 0, 'w'],
          ['Sachbücher werden von ' + v[2] + ' % am liebsten gelesen.', true, 's'], ['Sachbücher werden von ' + (v[2] + 5) + ' % am liebsten gelesen.', false, 's'],
          ['Mehr als die Hälfte der Mädchen liest mindestens einmal pro Woche.', w[2] + w[3] > 50, 'mw'], ['Comics sind beliebter als Romane.', v[0] > v[1], 'cr']
        ], 4)),
        mc(rng, 'Welche Aussage über Buben und Mädchen stimmt?', (m[3] > w[3] ? ['Buben lesen öfter täglich als Mädchen.', 'Mädchen lesen öfter täglich als Buben.'] : m[3] < w[3] ? ['Mädchen lesen öfter täglich als Buben.', 'Buben lesen öfter täglich als Mädchen.'] : ['Buben und Mädchen lesen gleich oft täglich.', 'Buben lesen öfter täglich als Mädchen.']).concat(['Kein Bub liest nie.', 'Alle Mädchen lesen jede Woche.'])),
        mc(rng, 'Welche Frage beantwortet Teil A, aber nicht Teil B?', ['Wie oft lesen Buben und Mädchen?', 'Welche Texte werden am liebsten gelesen?', 'Wie viele Bücher hat die Schulbibliothek?', 'Warum lesen manche Kinder nicht gern?']),
        mc(rng, 'Welche Überschrift passt am besten?', ['Wie oft und was wir lesen', 'Bücher sind langweilig', 'Mädchen lesen mehr Comics', 'Die Bibliothek bekommt neue Bücher']),
        open('Die Schulbibliothek möchte neue Bücher kaufen. Welche Art von Lesestoff würdest du ihr nach dieser Grafik empfehlen? Begründe.',
          'Zum Beispiel ' + kinds[iM] + ', weil sie laut Teil B am beliebtesten sind (' + v[iM] + ' %). Andere Begründungen sind möglich, wenn sie sich auf die Grafik beziehen (z. B. Kinder, die selten lesen, mit beliebten Texten gewinnen).', 3)
      ], sk: [1, 1, 2, 2, 3, 3, 4] }; } }
  ];

  // ------------------------------------------------------------ Infografiken Stufe 4 (drei Teile)
  const INFO4 = [
    { t: 'Radfahren in der Stadt', g: (rng) => {
      const ys = ['2019', '2020', '2021', '2022', '2023', '2024', '2025'], base = R(rng, 30, 40) / 10; let v = [base]; for (let i = 1; i < 7; i++) v.push(Math.round((v[i - 1] + R(rng, -2, 6) / 10) * 10) / 10);
      const why = ['schneller', 'gesund', 'billiger', 'Umwelt', 'Spaß'], p = pct(rng, 5, 5, 5), acc = [R(rng, 30, 40), R(rng, 30, 45), R(rng, 25, 40)];
      const fig = '<div class="ikm-info"><div class="ikm-ih">Radverkehr in einer Stadt (Beispieldaten)</div><div class="ikm-row">' +
        panel('A', 'Radfahrten pro Tag (in Tausend)', linechart({ xs: ys, series: [{ t: 'Radfahrten', v, c: '#c62828' }], max: Math.ceil(Math.max(...v) + 1), step: 1, unit: 'Tausend' })) +
        panel('B', 'Warum fährst du mit dem Rad?', pie(why, p, PAL.slice(0, 5), 82)) + '</div><div class="ikm-row">' +
        panel('C', 'Radwege in der Stadt', table(['Jahr', '2019', '2022', '2025'], [['Radwege (km)', String(acc[0] * 3), String(acc[0] * 3 + acc[1]), String(acc[0] * 3 + acc[1] + acc[2])]], 'ikm-small ikm-it center-cols')) + '</div><div class="ikm-src">Quelle: Stadtverwaltung (Beispieldaten)</div></div>';
      const iM = idxMax(p), up = Math.round((v[6] - v[0]) * 10) / 10, drop = v.findIndex((x, i) => i && x < v[i - 1]);
      return { fig, items: [
        mc(rng, 'Wie viele Radfahrten gab es im Jahr 2023 pro Tag?', [fmtN(v[4]) + ' Tausend', fmtN(v[3]) + ' Tausend', fmtN(v[5]) + ' Tausend', fmtN(v[4] + 1) + ' Tausend']),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Von 2019 bis 2025 sind die Radfahrten um ' + fmtN(up) + ' Tausend pro Tag gestiegen.', true, 'up'], ['Von 2019 bis 2025 sind die Radfahrten um ' + fmtN(up + 1) + ' Tausend pro Tag gestiegen.', false, 'up'],
          ['Die Radfahrten sind jedes Jahr gestiegen.', drop < 0, 'ev'],
          ['Der häufigste Grund ist „' + why[iM] + '“.', true, 'w'], ['Der häufigste Grund ist „' + why[(iM + 2) % 5] + '“.', false, 'w'],
          ['Von 2019 bis 2025 kamen ' + (acc[1] + acc[2]) + ' km Radwege dazu.', true, 'k']
        ], 4)),
        mc(rng, 'Wie viel Prozent nennen „billiger“ oder „Umwelt“ als Grund?', [(p[2] + p[3]) + ' %', p[2] + ' %', p[3] + ' %', (p[2] + p[3] + 10) + ' %']),
        mc(rng, 'Was kann man aus Teil A und Teil C zusammen ablesen?', ['In den Jahren mit mehr Radwegen gab es auch mehr Radfahrten.', 'Neue Radwege sind teuer.', 'Radfahren ist gefährlich.', 'Die meisten Menschen fahren mit dem Auto.']),
        mc(rng, 'Welche Funktion hat die Infografik vor allem?', ['Sie informiert über die Entwicklung des Radverkehrs.', 'Sie will Fahrräder verkaufen.', 'Sie erzählt eine Geschichte über einen Radfahrer.', 'Sie erklärt, wie man ein Fahrrad repariert.']),
        open('Eine Zeitung titelt: „Neue Radwege sind der Grund für den Rad-Boom.“ Kann man das aus der Grafik sicher schließen? Begründe.',
          'Nicht sicher: Die Grafik zeigt nur, dass Radwege und Radfahrten beide mehr geworden sind. Ob die Radwege der Grund sind, zeigt sie nicht – laut Teil B nennen die Leute andere Gründe (z. B. „' + why[iM] + '“, ' + p[iM] + ' %). Ein Zusammenhang ist möglich, aber kein Beweis.', 3),
        open('Für wen könnte diese Infografik interessant sein? Nenne eine Gruppe und begründe.', 'Zum Beispiel für Politikerinnen und Politiker der Stadt (Planung neuer Radwege), für Eltern oder für Radfahrerinnen und Radfahrer. Die Begründung muss zum Inhalt passen.', 2)
      ], sk: [1, 2, 1, 2, 3, 4, 4] }; } },
    { t: 'Lebensmittel im Müll', g: (rng) => {
      const what = ['Brot', 'Obst/Gemüse', 'Milchprodukte', 'Reste vom Essen', 'Sonstiges'], p = pct(rng, 5, 5, 5);
      const kg = [R(rng, 30, 40), R(rng, 26, 36), R(rng, 22, 32), R(rng, 20, 28)], ys = ['2022', '2023', '2024', '2025'];
      const why = [['zu viel gekauft', R(rng, 25, 40)], ['abgelaufen', R(rng, 20, 35)], ['schmeckt nicht', R(rng, 10, 20)]];
      const fig = '<div class="ikm-info"><div class="ikm-ih">Lebensmittelabfälle in Haushalten (Beispieldaten)</div><div class="ikm-row">' +
        panel('A', 'Weggeworfen pro Person und Jahr (kg)', bars({ cats: ys, vals: kg, max: 50, step: 10, unit: 'kg', labels: true })) +
        panel('B', 'Was weggeworfen wird', pie(what, p, PAL.slice(0, 5), 82)) + '</div><div class="ikm-row">' +
        panel('C', 'Warum Lebensmittel weggeworfen werden (Prozent der Befragten)', table(['Grund', 'Prozent'], why.map(w => [w[0], w[1] + ' %']), 'ikm-small ikm-it')) + '</div><div class="ikm-src">Quelle: Haushaltsbefragung (Beispieldaten, Mehrfachnennungen möglich)</div></div>';
      const iM = idxMax(p), d = kg[0] - kg[3], wM = why.slice().sort((a, b) => b[1] - a[1])[0];
      return { fig, items: [
        mc(rng, 'Wie viele Kilogramm Lebensmittel warf eine Person 2024 weg?', [kg[2] + ' kg', kg[1] + ' kg', kg[3] + ' kg', p[2] + ' kg']),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Von 2022 bis 2025 ist die Menge um ' + d + ' kg gesunken.', true, 'd'], ['Von 2022 bis 2025 ist die Menge um ' + (d + 5) + ' kg gesunken.', false, 'd'],
          ['Am häufigsten wird ' + what[iM] + ' weggeworfen.', true, 'm'], ['Am häufigsten wird ' + what[(iM + 1) % 5] + ' weggeworfen.', false, 'm'],
          ['Der häufigste Grund ist „' + wM[0] + '“.', true, 'g'], ['Die Menge ist jedes Jahr gestiegen.', false, 'st']
        ], 4)),
        mc(rng, 'Warum ergeben die Prozentzahlen in Teil C zusammen nicht 100 %?', ['Man konnte mehrere Gründe nennen.', 'Es fehlen Kinder in der Umfrage.', 'Die Zahlen sind falsch gerechnet.', 'Teil C zeigt Kilogramm, nicht Prozent.']),
        mc(rng, 'Wie viel Prozent der weggeworfenen Lebensmittel sind Brot oder Obst/Gemüse?', [(p[0] + p[1]) + ' %', p[0] + ' %', p[1] + ' %', (100 - p[0] - p[1]) + ' %']),
        mc(rng, 'Wie ist die Infografik aufgebaut?', ['Drei Teile: Entwicklung über Jahre, Anteile, Gründe', 'Ein einziges großes Diagramm', 'Ein Text mit einem Foto', 'Eine Landkarte mit Zahlen']),
        open('Welcher Teil der Grafik ist am hilfreichsten, wenn man weniger wegwerfen will? Begründe.', 'Zum Beispiel Teil C: Er zeigt die Gründe. Wenn „' + wM[0] + '“ der häufigste Grund ist, kann man z. B. mit Einkaufsliste einkaufen. (Auch Teil B ist möglich: Er zeigt, bei welchen Lebensmitteln man aufpassen sollte.)', 3),
        open('Eine Werbung sagt: „Wir werfen immer mehr Essen weg!“ Passt das zur Grafik? Begründe.', 'Nein: Laut Teil A ist die Menge von ' + kg[0] + ' kg (2022) auf ' + kg[3] + ' kg (2025) gesunken. Es wird also weniger weggeworfen, auch wenn es noch immer viel ist.', 2)
      ], sk: [1, 2, 3, 2, 3, 4, 4] }; } },
    { t: 'Strom aus der Sonne', g: (rng) => {
      const ys = ['2020', '2021', '2022', '2023', '2024', '2025'], v = [R(rng, 4, 6)]; for (let i = 1; i < 6; i++) v.push(v[i - 1] + R(rng, 1, 4));
      const mon = ['Jän', 'Apr', 'Jul', 'Okt'], mv = [R(rng, 2, 4), R(rng, 8, 12), R(rng, 14, 18), R(rng, 5, 8)].map(x => x * 10);
      const src = ['Wasserkraft', 'Wind', 'Sonne', 'Gas', 'Sonstige'], p = [R(rng, 50, 60)]; const pS = v[5] - 2; p.push(R(rng, 10, 15), Math.min(15, Math.max(5, Math.round(pS / 2))), R(rng, 8, 14)); p.push(100 - p.reduce((a, b) => a + b, 0));
      const fig = '<div class="ikm-info"><div class="ikm-ih">Sonnenstrom in einer Gemeinde (Beispieldaten)</div><div class="ikm-row">' +
        panel('A', 'Solaranlagen auf Dächern (Anzahl in Hundert)', linechart({ xs: ys, series: [{ t: 'Anlagen', v, c: '#c62828' }], max: Math.ceil((v[5] + 2) / 5) * 5, step: 5, unit: 'Hundert' })) +
        panel('B', 'Sonnenstrom im Jahr 2025 (Megawattstunden)', bars({ cats: mon, vals: mv, max: 200, step: 50, unit: 'MWh', labels: true, w: 70 })) + '</div><div class="ikm-row">' +
        panel('C', 'Woher der Strom der Gemeinde kommt (2025)', pie(src, p, PAL.slice(0, 5), 82)) + '</div><div class="ikm-src">Quelle: Gemeindeamt (Beispieldaten)</div></div>';
      return { fig, items: [
        mc(rng, 'Wie viele Solaranlagen gab es 2022?', [v[2] * 100 + ' Anlagen', v[2] + ' Anlagen', v[3] * 100 + ' Anlagen', v[1] * 100 + ' Anlagen']),
        mc(rng, 'In welchem Monat wurde am meisten Sonnenstrom erzeugt?', ['im Juli', 'im Jänner', 'im April', 'im Oktober']),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Die Zahl der Solaranlagen ist jedes Jahr gestiegen.', true, 'st'], ['Von 2020 bis 2025 kamen ' + (v[5] - v[0]) * 100 + ' Anlagen dazu.', true, 'd'], ['Von 2020 bis 2025 kamen ' + (v[5] - v[0]) + ' Anlagen dazu.', false, 'd'],
          ['Im Jänner wird mehr Sonnenstrom erzeugt als im Oktober.', mv[0] > mv[3], 'jo'], ['Den größten Teil des Stroms liefert die Sonne.', false, 'gr'], ['Wasserkraft liefert mehr als die Hälfte des Stroms.', p[0] > 50, 'w']
        ], 4)),
        mc(rng, 'Warum ist in Teil B der Wert im Jänner am kleinsten?', ['Im Winter scheint die Sonne kürzer und schwächer.', 'Im Jänner gibt es weniger Solaranlagen als im Juli.', 'Im Jänner brauchen die Menschen keinen Strom.', 'Die Anlagen werden im Winter abgeschaltet.']),
        mc(rng, 'Was zeigt Teil C, aber nicht Teil A?', ['wie groß der Anteil des Sonnenstroms am ganzen Strom ist', 'wie viele Solaranlagen es gibt', 'wie viel Strom im Juli erzeugt wird', 'wie viel eine Solaranlage kostet']),
        open('Der Bürgermeister sagt: „Bei uns kommt der Strom schon fast nur aus der Sonne.“ Stimmt das? Begründe mit Teil C.', 'Nein: Laut Teil C kommen nur ' + p[2] + ' % aus der Sonne. Den größten Anteil hat die Wasserkraft (' + p[0] + ' %). Die Zahl der Anlagen wächst (Teil A), aber der Anteil ist noch klein.', 3),
        open('Welche zusätzliche Information würdest du dir in der Grafik wünschen? Begründe.', 'Zum Beispiel: wie viel Strom die Gemeinde insgesamt braucht, was eine Anlage kostet oder wie sich der Anteil der Sonne über die Jahre verändert hat. Die Begründung muss erklären, warum diese Information hilft.', 2)
      ], sk: [1, 1, 2, 2, 3, 4, 4] }; } },
    { t: 'Freizeit von Jugendlichen', g: (rng) => {
      const act = ['Freunde treffen', 'Sport', 'Handy/PC', 'Musik machen', 'Lesen'], g1 = [R(rng, 6, 9), R(rng, 4, 7), R(rng, 8, 12), R(rng, 1, 3), R(rng, 2, 4)], g2 = g1.map((x, i) => Math.max(1, x + R(rng, -3, 3)));
      const club = [['Sportverein', R(rng, 30, 45)], ['Musikschule', R(rng, 10, 20)], ['Jugendfeuerwehr', R(rng, 5, 10)], ['kein Verein', R(rng, 25, 40)]];
      const sat = pct(rng, 3, 15, 5);
      const fig = '<div class="ikm-info"><div class="ikm-ih">Freizeit von 12- bis 14-Jährigen (Beispieldaten)</div><div class="ikm-row">' +
        panel('A', 'Stunden pro Woche', table(['Tätigkeit', 'Stadt', 'Land'], act.map((a, i) => [a, String(g1[i]), String(g2[i])]), 'ikm-small ikm-it center-cols')) +
        panel('B', 'Bist du in einem Verein? (Prozent, Mehrfachnennung)', bars({ cats: club.map(c => c[0].replace('Jugend', 'J.-')), vals: club.map(c => c[1]), max: 50, step: 10, unit: 'Prozent', labels: true, lu: ' %', w: 82 })) + '</div><div class="ikm-row">' +
        panel('C', 'Hast du genug Freizeit?', pie(['ja', 'eher nicht', 'nein'], sat, ['#c62828', '#ef9a9a', '#b0bec5'], 82)) + '</div><div class="ikm-src">Quelle: Jugendbefragung (Beispieldaten)</div></div>';
      const iS = idxMax(g1), iL = idxMax(g2), diffS = g1[1] - g2[1];
      return { fig, items: [
        mc(rng, 'Wie viele Stunden pro Woche treffen Jugendliche auf dem Land Freunde?', [g2[0] + ' Stunden', g1[0] + ' Stunden', g2[1] + ' Stunden', (g1[0] + g2[0]) + ' Stunden'].filter((x, i, a) => a.indexOf(x) === i).concat([(g2[0] + 2) + ' Stunden', (g2[0] + 4) + ' Stunden']).filter((x, i, a) => a.indexOf(x) === i).slice(0, 4)),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['In der Stadt verbringen Jugendliche die meiste Zeit mit „' + act[iS] + '“.', true, 's'], ['In der Stadt verbringen Jugendliche die meiste Zeit mit „Lesen“.', iS === 4, 's'],
          [club[3][1] + ' % sind in keinem Verein.', true, 'k'], [(club[3][1] + 10) + ' % sind in keinem Verein.', false, 'k'],
          ['Mehr als die Hälfte findet, dass sie genug Freizeit hat.', sat[0] > 50, 'f'], ['In der Stadt wird mehr Sport gemacht als auf dem Land.', diffS > 0, 'sp']
        ], 4)),
        mc(rng, 'Warum ergibt Teil B zusammen mehr als 100 %?', ['Manche Jugendliche sind in mehreren Vereinen.', 'Die Zahlen wurden gerundet.', 'Es wurden auch Erwachsene befragt.', 'Teil B zeigt Stunden, nicht Prozent.']),
        mc(rng, 'Wie viel Prozent sagen „eher nicht“ oder „nein“ zur Frage nach genug Freizeit?', [(sat[1] + sat[2]) + ' %', sat[1] + ' %', sat[2] + ' %', sat[0] + ' %']),
        mc(rng, 'Welche Aussage beschreibt den Inhalt der ganzen Infografik am besten?', ['Sie zeigt, wie Jugendliche ihre Freizeit verbringen und wie zufrieden sie damit sind.', 'Sie zeigt, dass Jugendliche zu viel am Handy sind.', 'Sie vergleicht die Schulnoten von Stadt und Land.', 'Sie wirbt für den Sportverein.']),
        open('Ein Artikel behauptet: „Jugendliche auf dem Land sind sportlicher.“ Was sagt Teil A dazu? Begründe.', (diffS < 0 ? 'Teil A passt dazu: Auf dem Land ' + g2[1] + ' Stunden Sport pro Woche, in der Stadt ' + g1[1] + '.' : diffS > 0 ? 'Teil A widerspricht: In der Stadt ' + g1[1] + ' Stunden Sport pro Woche, auf dem Land nur ' + g2[1] + '.' : 'Teil A zeigt keinen Unterschied: Stadt und Land je ' + g1[1] + ' Stunden Sport.') + ' „Sportlicher“ heißt aber mehr als Stunden – das zeigt die Grafik nicht.', 3),
        open('Wäre ein Säulendiagramm für Teil A besser als die Tabelle? Begründe deine Meinung.', 'Beide Meinungen sind möglich: Ein Säulendiagramm zeigt Unterschiede zwischen Stadt und Land auf einen Blick; die Tabelle zeigt die genauen Zahlen. Die Begründung muss sich auf die Darstellung beziehen.', 2)
      ], sk: [1, 2, 3, 2, 3, 4, 4] }; } },
    { t: 'Nachrichten und Jugendliche', g: (rng) => {
      const srcs = ['Social Media', 'Fernsehen', 'Familie', 'Zeitung'];
      const use = [R(rng, 55, 75), R(rng, 35, 50), R(rng, 30, 45), R(rng, 15, 30)], trust = [R(rng, 15, 30), R(rng, 45, 60), R(rng, 55, 75), R(rng, 55, 70)];
      const chk = pct(rng, 3, 15, 5);
      const fig = '<div class="ikm-info"><div class="ikm-ih">Wie sich 13- bis 15-Jährige über Nachrichten informieren (Beispieldaten)</div><div class="ikm-row">' +
        panel('A', 'Woher bekommst du Nachrichten? (Prozent)', bars({ cats: srcs, vals: use, max: 80, step: 20, unit: 'Prozent', labels: true, lu: ' %', w: 82 })) +
        panel('B', 'Prüfst du, ob eine Nachricht stimmt?', pie(['immer', 'manchmal', 'nie'], chk, ['#c62828', '#ef9a9a', '#b0bec5'], 82)) + '</div><div class="ikm-row">' +
        panel('C', 'Dieser Quelle vertraue ich (Prozent)', table(['Quelle', 'Prozent'], srcs.map((q, i) => [q, trust[i] + ' %']), 'ikm-small ikm-it')) + '</div><div class="ikm-src">Quelle: Jugendbefragung (Beispieldaten, bei Teil A und C waren mehrere Antworten möglich)</div></div>';
      return { fig, items: [
        mc(rng, 'Wie viel Prozent der Jugendlichen bekommen Nachrichten aus dem Fernsehen?', [use[1] + ' %', use[0] + ' %', trust[1] + ' %', use[2] + ' %']),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Die meisten Jugendlichen bekommen Nachrichten über Social Media.', true, 'm'], ['Die meisten Jugendlichen bekommen Nachrichten aus der Zeitung.', false, 'm'],
          ['Der Familie vertrauen mehr Jugendliche als Social Media.', true, 'f'],
          ['Mehr als die Hälfte prüft Nachrichten nie.', chk[2] > 50, 'n'],
          ['Die Prozentzahlen in Teil A ergeben zusammen genau 100 %.', false, 's'],
          [use[3] + ' % bekommen Nachrichten aus der Zeitung.', true, 'z'], [(use[3] + 10) + ' % bekommen Nachrichten aus der Zeitung.', false, 'z']
        ], 4)),
        mc(rng, 'Wie viel Prozent prüfen eine Nachricht nur manchmal oder nie?', [(chk[1] + chk[2]) + ' %', chk[1] + ' %', chk[2] + ' %', chk[0] + ' %']),
        mc(rng, 'Was fällt auf, wenn man Teil A und Teil C vergleicht?', ['Der Quelle, die am meisten genutzt wird, vertrauen am wenigsten Jugendliche.', 'Jugendliche vertrauen Social Media am meisten.', 'Die Zeitung wird am häufigsten genutzt.', 'Alle Quellen werden gleich oft genutzt.']),
        mc(rng, 'Welche Funktion hat die Infografik vor allem?', ['Sie informiert, woher Jugendliche Nachrichten bekommen und wie sehr sie ihnen vertrauen.', 'Sie wirbt für eine Zeitung.', 'Sie erklärt, wie man ein Video dreht.', 'Sie erzählt die Geschichte einer Journalistin.']),
        open('Jemand behauptet: „Jugendliche glauben alles, was sie auf Social Media sehen.“ Passt das zur Grafik? Begründe mit Teil B oder Teil C.',
          'Eher nicht: Laut Teil C vertrauen nur ' + trust[0] + ' % Social Media, und laut Teil B prüfen ' + (chk[0] + chk[1]) + ' % eine Nachricht immer oder manchmal. Was jede und jeder Einzelne tut, zeigt die Grafik aber nicht.', 3),
        open('In der Grafik steht nicht, wie viele Jugendliche befragt wurden. Warum wäre diese Angabe wichtig? Begründe.', 'Wenn nur wenige Jugendliche befragt wurden, sagen die Prozentzahlen wenig aus – ein paar Antworten verändern dann viel. Bei sehr vielen Befragten kann man den Ergebnissen eher vertrauen.', 2)
      ], sk: [1, 2, 1, 2, 3, 4, 4] }; } },
    { t: 'Hitze in der Stadt', g: (rng) => {
      const dec = ['1970er', '1990er', '2010er', '2020er'], h = [R(rng, 2, 5), R(rng, 6, 9), R(rng, 12, 17), R(rng, 19, 26)];
      const mon = ['Juni', 'Juli', 'August', 'Sept.'], st = [R(rng, 19, 21), R(rng, 22, 24), R(rng, 21, 23), R(rng, 15, 17)], dd = st.map(() => R(rng, 1, 3)), um = st.map((x, i) => x - dd[i]);
      const surf = [['Asphalt', R(rng, 48, 55)], ['Rasen', R(rng, 30, 35)], ['Schatten unter Bäumen', R(rng, 25, 28)]];
      const fig = '<div class="ikm-info"><div class="ikm-ih">Hitze in einer Stadt (Beispieldaten)</div><div class="ikm-row">' +
        panel('A', 'Hitzetage über 30 °C (Durchschnitt pro Jahr)', bars({ cats: dec, vals: h, max: 30, step: 10, unit: 'Tage pro Jahr', labels: true })) +
        panel('B', 'Mittlere Temperatur im Sommer 2025', linechart({ xs: mon, series: [{ t: 'Stadt', v: st, c: '#c62828' }, { t: 'Umland', v: um, c: '#8d6e63', d: '1.6 1' }], max: 30, step: 5, unit: '°C' })) + '</div><div class="ikm-row">' +
        panel('C', 'Temperatur verschiedener Oberflächen an einem Hitzetag', table(['Oberfläche', 'Temperatur'], surf.map(x => [x[0], x[1] + ' °C']), 'ikm-small ikm-it')) + '</div><div class="ikm-src">Quelle: Messungen einer Wetterstation (Beispieldaten)</div></div>';
      const dAll = h[3] - h[0], dJul = dd[1], dSurf = surf[0][1] - surf[2][1];
      return { fig, items: [
        mc(rng, 'Wie viele Hitzetage gab es in den 2010er-Jahren durchschnittlich pro Jahr?', [h[2] + ' Tage', h[1] + ' Tage', h[3] + ' Tage', (h[2] + 5) + ' Tage']),
        tf('Kreuze bei jeder Aussage an, ob sie zur Grafik passt (richtig) oder nicht (falsch).', rfPick(rng, [
          ['Die Zahl der Hitzetage ist in jedem Zeitraum gestiegen.', true, 'st'],
          ['Seit den 1970er-Jahren gibt es pro Jahr ' + dAll + ' Hitzetage mehr.', true, 'd'], ['Seit den 1970er-Jahren gibt es pro Jahr ' + (dAll + 5) + ' Hitzetage mehr.', false, 'd'],
          ['Im Juli ist es in der Stadt kühler als im Umland.', false, 'j'],
          ['Im September ist es in der Stadt wärmer als im August.', false, 'se'],
          ['Asphalt wird an einem Hitzetag heißer als Rasen.', true, 'a']
        ], 4)),
        mc(rng, 'Um wie viel Grad ist es im Juli in der Stadt wärmer als im Umland?', [dJul + ' °C', (dJul + 2) + ' °C', st[1] + ' °C', um[1] + ' °C']),
        mc(rng, 'Was kann man aus Teil B und Teil C zusammen schließen?', ['Viel Asphalt und wenig Schatten machen die Stadt wärmer.', 'Im Umland gibt es mehr Hitzetage als in der Stadt.', 'Bäume machen die Stadt wärmer.', 'Im September ist es in der Stadt am heißesten.']),
        mc(rng, 'Wie ist die Infografik aufgebaut?', ['Drei Teile: Hitzetage, Stadt und Umland, Oberflächen', 'Ein einziges großes Diagramm', 'Ein Text mit einem Foto', 'Eine Landkarte mit Zahlen']),
        open('Die Stadt überlegt, einen Parkplatz in einen Park mit Bäumen umzubauen. Welche Teile der Grafik sprechen dafür? Begründe.',
          'Vor allem Teil C: Im Schatten unter Bäumen ist es ' + dSurf + ' °C kühler als auf Asphalt. Teil A zeigt, dass es immer mehr Hitzetage gibt, und Teil B, dass die Stadt wärmer ist als das Umland.', 3),
        open('Teil A zeigt Durchschnittswerte für Jahrzehnte. Warum ist das sinnvoller als die Zahl eines einzigen Jahres? Begründe.', 'Ein einzelnes Jahr kann zufällig besonders heiß oder kühl sein. Der Durchschnitt über viele Jahre zeigt die Entwicklung verlässlicher.', 2)
      ], sk: [1, 2, 1, 2, 3, 4, 4] }; } }
  ];
  const infoOf = (rng, list, key) => { const th = rng.fresh(list, 1, x => key + x.t)[0]; return Object.assign({ t: th.t, src: 'Infografik' }, th.g(rng)); };

  // ------------------------------------------------------------ Blatt planen
  const KIND = { 1: ['sach', 'info'], 2: ['erz', 'info'], 3: ['ged', 'sach3'], 4: ['kg', 'info4'] };
  const N_IT = 7;
  // Höhenschätzung in mm (Formeln aus Messungen im Browser, Abweichung meist unter 3 mm)
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ');
  const cnt = (h, re) => (h.match(re) || []).length;
  function estItem(q, html, model, sk) {
    const no = cnt(html, /class="ikm-opt"/g), orow = /ikm-opts w1/.test(html) ? no : Math.ceil(no / 2);
    return 11.8 + 5.6 * Math.ceil(strip(q).length / 98) + 7.0 * orow + 7.9 * cnt(html, /<tr/g) + 8.35 * cnt(html, /class="wline"/g) + (/ikm-match/.test(html) ? 2.7 : 0) +
      (model ? 5.9 * Math.ceil(strip(model).length / 100) : 0) + (sk ? 4 : 0) + 1;
  }
  const INFO_H = { 'So kommen wir zur Schule': 86, 'Wofür wir Zeit am Bildschirm verwenden': 86, 'Müll an unserer Schule': 86, 'Wie lange schlafen wir?': 86, 'Wasser im Haushalt': 85, 'Lesen in der Freizeit': 120,
    'Radfahren in der Stadt': 114, 'Lebensmittel im Müll': 126, 'Strom aus der Sonne': 144, 'Freizeit von Jugendlichen': 142, 'Nachrichten und Jugendliche': 133, 'Hitze in der Stadt': 128 };
  function estText(x) {
    if (x.fig) return (INFO_H[x.t] || 140) + 2;
    if (x.v) return 0.6 + 6.63 * x.v.reduce((a, st) => a + st.length, 0) + 1.7 * x.v.length + 2;
    return 17.7 + 5.33 * x.p.reduce((a, p) => a + p.split('\n').reduce((b, seg) => b + Math.ceil(Math.max(1, seg.length) / 100), 0), 0) + 0.3 * x.p.length + 2;
  }
  function plan(rng, level) {
    if (rng._ikmd) return rng._ikmd;
    const blocks = KIND[level].map((k, bi) => {
      let x;
      if (k === 'info') x = infoOf(rng, INFO, '#ikmi#');
      else if (k === 'info4') x = infoOf(rng, INFO4, '#ikmi4#');
      else { const pool = D.filter(d => d.k === k); x = rng.fresh(pool, 1, d => '#ikmd#' + d.t)[0]; }
      const items = x.items.length && x.items[0].body ? x.items.map((it, j) => Object.assign(it, { sk: x.sk[j] })) : x.items.map(a => item(rng, a));
      return { x, items: items.slice(0, N_IT) };
    });
    // Seitenumbrüche nach geschätzter Höhe (Text B darf auf derselben Seite beginnen, wenn er ganz Platz hat)
    const seq = [];
    blocks.forEach((b, bi) => {
      const th = estText(b.x);
      seq.push({ text: b.x, _hb: th, _hs: th });
      b.items.forEach(it => { const m = (it.sol.match(/ikm-model">([\s\S]*?)<\/div>/) || ['', ''])[1]; seq.push({ it, _hb: estItem(it.q, it.body, '', false), _hs: estItem(it.q + ' ' + SKS[it.sk], it.sol, m, false) }); });
    });
    const CB = 237, CS = 246, CB_LAST = 206; let rb = CB, rs = CS, start = 0;
    seq.forEach((e, k) => {
      if (k > 0 && (e.forceNew || e._hb > rb || e._hs > rs)) { e.newPage = true; rb = CB; rs = CS; start = k; }
      rb -= e._hb; rs -= e._hs;
    });
    // letzte Seite braucht Platz für „Das kannst du jetzt“
    let last = seq.length - 1; while (last > 0 && !seq[last].newPage) last--;
    const sumB = seq.slice(last).reduce((a, e) => a + e._hb, 0);
    if (sumB > CB_LAST && seq.length - last > 1) { let acc = 0, k = last; for (; k < seq.length; k++) { acc += seq[k]._hb; if (acc > CB_LAST) break; } seq[Math.max(last + 1, k)].newPage = true; }
    return (rng._ikmd = seq);
  }
  const TITLE = { mc: 'Kreuze an.', tf: 'Richtig oder falsch?', open: 'Schreib deine Antwort.', order: 'Bring in die richtige Reihenfolge.', match: 'Ordne zu.' };
  const SLOTS = 2 * (N_IT + 1);
  const slot = (k) => ({ type: 'fn', fn: (rng, level) => {
    const e = plan(rng, level)[k];
    if (!e) return { plain: true, body: '', sol: '' };
    if (e.text) { const html = e.text.fig ? '<div class="story lt ikm-infobox"><h4>' + esc(e.text.t) + '<span class="lt-tip">Infografik</span></h4>' + e.text.fig + '</div>' : textBox(e.text);
      return { plain: true, body: html, sol: html, newPage: e.newPage }; }
    const it = e.it;
    return { title: TITLE[it.kind || (it.body.includes('ikm-tf') ? 'tf' : it.body.includes('ikm-opts') ? 'mc' : 'open')], instr: '', body: '<div class="ikm-q">' + it.q + '</div>' + it.body,
      sol: '<div class="ikm-q">' + it.q + ' <span class="ikm-k ikm-ki">' + SKS[it.sk] + '</span></div>' + it.sol, newPage: e.newPage };
  } });
  // Auswertung am Ende der Lösung
  const evalTask = { type: 'fn', fn: (rng, level) => {
    const its = plan(rng, level).filter(e => !e.text).map(e => e.it);
    const groups = [1, 2, 3, 4].map(k => ({ k: 'SK' + k, name: SK[k].replace(/^SK\d /, ''), nums: its.map((it, n) => (it.sk === k ? String(n + 1) : null)).filter(Boolean) }));
    groups.forEach(g => { g.max = g.nums.length; });
    return { plain: true, solOnly: true, newPage: true, body: '', sol: UB.ikmEval({ groups,
      rule: 'Jede Aufgabe 1 Punkt. Richtig-falsch, Umordnen und Zuordnen: 1 Punkt nur, wenn alles stimmt. Offene Antworten: 1 Punkt, wenn der Inhalt zur Musterlösung passt; Rechtschreibung zählt hier nicht.' }) };
  } };
  const tasks = Array.from({ length: SLOTS }, (_, k) => slot(k)).concat([evalTask]);

  UB.simple({
    id: 'ikm-lesen', title: 'iKM PLUS: Deutsch – Lesen', area: 'ikm', klassen: [3, 4], img: 'MiniHoS_Lesen_Buch-Stehend',
    merk: '<b>So liest du wie bei der iKM PLUS</b>: Lies zuerst die Überschrift und schau dir Bilder und Grafiken an. Lies den Text einmal ganz durch. Lies dann jede Frage genau und such die Stelle im Text. Bei „Kreuze an“ ist genau <b>eine</b> Antwort richtig. Bei Richtig-falsch-Tabellen kreuzt du in jeder Zeile an. Bei „Begründe“ schreibst du, <b>warum</b> – mit einer Stelle aus dem Text.',
    pool: () => '<p>Übungsblätter im Stil der iKM PLUS (Basismodul Deutsch – Lesen). Jedes Blatt hat zwei Texte verschiedener Textsorten mit je 7 Aufgaben. Die Aufgaben decken die vier Kompetenzbereiche ab: SK1 Informationen auswählen und wiedergeben, SK2 Schlussfolgerungen ziehen, SK3 Den Text als Ganzes erfassen, SK4 Reflektieren und beurteilen (steht in der Lösung bei jeder Aufgabe). Die letzte Seite der Lösung ordnet die Aufgaben den Bereichen zu und hat eine Klassenliste zum Eintragen der Punkte.</p>' +
      '<p>Formate wie bei der iKM PLUS: eine richtige Antwort aus vier (A–D), Richtig-falsch-Tabelle, offene Antwort, Umordnen und Zuordnen. Alle Texte sind eigens geschrieben; die Infografiken verwenden Beispieldaten und werden für jedes Blatt neu erzeugt.</p>' +
      '<ul><li><b>Stufe 1 (3. Klasse):</b> Sachtext + Infografik</li><li><b>Stufe 2 (3. Klasse):</b> Erzähltext + Infografik</li><li><b>Stufe 3 (4. Klasse):</b> Gedicht + Sachtext</li><li><b>Stufe 4 (4. Klasse):</b> Kurzgeschichte + mehrteilige Infografik</li></ul>' +
      '<p>Texte: ' + ['sach', 'erz', 'ged', 'sach3', 'kg'].map(k => '<i>' + D.filter(d => d.k === k).map(d => esc(d.t)).join(', ') + '</i>').join(' · ') + '</p>',
    levels: {
      1: { ichkann: ['Du findest Informationen in einem Sachtext und in einer Grafik.', 'Du beurteilst eine Aussage mit Zahlen aus einer Grafik.'], tasks },
      2: { ichkann: ['Du verstehst, warum Figuren in einer Geschichte so handeln.', 'Du liest Werte und Zusammenhänge aus einer Grafik ab.'], tasks },
      3: { ichkann: ['Du erkennst Aufbau, Reim und Sprachbilder in einem Gedicht.', 'Du verstehst einen längeren Sachtext und beurteilst Aussagen dazu.'], tasks },
      4: { ichkann: ['Du deutest eine Kurzgeschichte und ihren Titel.', 'Du liest eine mehrteilige Infografik kritisch.'], tasks }
    }
  });
})();
