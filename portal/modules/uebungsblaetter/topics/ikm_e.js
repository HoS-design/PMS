/* iKM PLUS – Englisch (Rezeptive Fertigkeiten), 3./4. Klasse (7./8. Schulstufe).
   Aufbau wie das Basismodul: zuerst Listening, dann Reading, je mit den Teilbereichen
   Gist (globales Verstehen), Main idea and details (Hauptaussagen) und Specific information (Einzelinformationen).
   Formate wie in den Musteraufgaben: eine Antwort aus drei (A–C), Zuordnen (drei Texte, vier Möglichkeiten, eine bleibt übrig),
   kurze offene Antworten; bei „Specific information“ im Reading stehen die Fragen vor dem Text.
   Stufe 1–2: A2 (3. Klasse) · Stufe 3–4: A2/B1 (4. Klasse). Stufe 1 und 3: Einzelinformationen zum Ankreuzen, Stufe 2 und 4: offen.
   Hörtexte: in der Vorschau mit „Hörtext abspielen“ (Sprachausgabe des Browsers, zweimal) oder aus der Lösung vorlesen.
   Alle Texte stehen in ikm_e_data*.js und sind eigens geschrieben. */
(function () {
  const { esc, sol, box, lines, table } = UB;
  const E = UB.IKME = UB.IKME || {};
  const L3 = 'ABC', L4 = 'ABCD';
  const on = '<span class="cbox on">' + sol('✗') + '</span>';
  const plain = (h) => String(h).replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim();

  // ------------------------------------------------------------ Hörtexte
  const ROLE = { Woman: 'W', Man: 'M', Girl: 'G', Boy: 'B', Presenter: 'N', Announcer: 'N', Teacher: 'W', Mum: 'W', Dad: 'M', Shop_assistant: 'W' };
  const voiceOf = (l) => l[2] || ROLE[l[0].replace(/ /g, '_')] || 'N';
  const play = (s, label) => '<button type="button" class="ikm-play" data-say="' + esc(JSON.stringify(s.map(l => [voiceOf(l), l[1]]))) + '"><span class="ikm-tri"></span><span class="ikm-pl">' + esc(label) + '</span></button>';
  const transcript = (s) => '<div class="ikm-tr">' + s.map(l => '<p>' + (l[0] ? '<b>' + esc(l[0]) + ':</b> ' : '') + esc(l[1]) + '</p>').join('') + '</div>';

  // ------------------------------------------------------------ Antwortformate
  const SK = { lg: 'Listening · Gist', lm: 'Listening · Main idea', ls: 'Listening · Specific information', rg: 'Reading · Gist', rm: 'Reading · Main idea', rs: 'Reading · Specific information' };
  const skl = (k) => ' <span class="ikm-k ikm-ki">' + SK[k] + '</span>';
  // eine aus drei; opts[0] ist richtig
  function mc3(rng, opts) {
    const o = rng.shuffle(opts.map((t, i) => [t, i === 0]));
    const cls = o.every(x => plain(x[0]).length <= 22) ? ' c3' : ' w1';
    const g = (s) => '<div class="ikm-opts' + cls + '">' + o.map((x, k) => '<div class="ikm-opt">' + (s && x[1] ? on : box) + ' <b>' + L3[k] + '</b>&nbsp; ' + esc(x[0]) + '</div>').join('') + '</div>';
    return { body: g(false), sol: g(true), ans: L3[o.findIndex(x => x[1])] };
  }
  // Teilaufgabe mit Nummer
  // btn: Abspiel-Knopf rechts in der Fragezeile (nur am Bildschirm, braucht keinen Platz)
  const sub = (n, q, body, k, s, btn) => '<div class="ikm-sub"><div class="ikm-sq">' + (btn || '') + '<b class="ikm-sn">' + n + '</b> ' + esc(q) + (s && k ? skl(k) : '') + '</div>' + body + '</div>';
  // Zuordnen: rows = Beschriftungen der drei Texte, opts = vier Möglichkeiten (die ersten drei gehören der Reihe nach zu den Texten)
  function matchE(rng, rows, opts, heads) {
    const ord = rng.shuffle(opts.map((t, i) => i)), letter = (i) => L4[ord.indexOf(i)];
    const t = (s) => '<div class="ikm-match">' + table(heads, rows.map((r, i) => [r, s ? sol(letter(i)) : '<span class="ikm-nbox"></span>']), 'ikm-ml') +
      '<div class="ikm-mr">' + ord.map((i, k) => '<div><b>' + L4[k] + '</b>&nbsp; ' + esc(opts[i]) + '</div>').join('') + '</div></div>';
    return { body: t(false), sol: t(true) };
  }
  // Einzelinformation: Stufe 1/3 ankreuzen (Antwort + zwei falsche), Stufe 2/4 kurz schreiben
  function specItem(rng, n, a, k, open, btn) {
    if (!open) { const m = mc3(rng, [a[1], a[2], a[3]]); return { body: sub(n, a[0], m.body, k, false, btn), sol: sub(n, a[0], m.sol, k, true) }; }
    return { body: sub(n, a[0], lines(1), k, false, btn), sol: sub(n, a[0], '<div class="ikm-model">' + sol(a[1]) + '</div>', k, true) };
  }

  // ------------------------------------------------------------ Lesetexte
  const story = (x) => '<div class="story lt"><h4>' + esc(x.t) + '<span class="lt-tip">' + esc(x.src) + '</span></h4>' +
    x.p.map((p, i) => '<p><span class="pn">' + (i + 1) + '</span>' + esc(p) + '</p>').join('') + '</div>';
  const mails = (x) => '<div class="ikm-mails">' + x.texts.map((m, i) => '<div class="ikm-mail"><div class="ikm-mh"><b>' + (i + 1) + '</b>' + esc(m[0]) + '</div><div>' + esc(m[1]) + '</div></div>').join('') + '</div>';
  // nicht durchgehender Text (Anzeige, Prospekt, Programm): '# Titel', '## Zwischentitel', '- Aufzählung', 'Links|Rechts', sonst Absatz
  function adBox(x) {
    let h = '', list = false;
    const close = () => { if (list) { h += '</ul>'; list = false; } };
    x.box.forEach(l => {
      if (l.startsWith('- ')) { if (!list) { h += '<ul>'; list = true; } h += '<li>' + esc(l.slice(2)) + '</li>'; return; }
      close();
      if (l.startsWith('## ')) h += '<div class="ikm-ad2">' + esc(l.slice(3)) + '</div>';
      else if (l.startsWith('# ')) h += '<div class="ikm-ad1">' + esc(l.slice(2)) + '</div>';
      else if (l.includes('|')) { const ps = l.split('|'); h += '<div class="ikm-adr' + (ps.length > 2 ? ' c3' : '') + '">' + ps.map(x => '<span>' + esc(x) + '</span>').join('') + '</div>'; }
      else h += '<p>' + esc(l) + '</p>';
    });
    close();
    return '<div class="ikm-ad' + (x.box.some(l => l.split('|').length > 2) ? '' : ' two') + '"><div class="lt-tip">' + esc(x.src) + '</div>' + h + '</div>';
  }

  // ------------------------------------------------------------ Aufgaben (je Blatt in dieser Reihenfolge)
  const band = (level) => (level <= 2 ? E.A : E.B);
  const T = {
    // Listening 1: zwei kurze Hörtexte, je eine Frage (Gist)
    lg: (rng, level) => {
      const xs = rng.fresh(band(level).gist, 2, x => '#eg#' + x.s[0][1].slice(0, 30));
      let b = '', s = '';
      xs.forEach((x, i) => { const m = mc3(rng, x.o); b += sub(i + 1, x.q, m.body, 'lg', false, play(x.s, 'Hörtext ' + (i + 1))); s += sub(i + 1, x.q, m.sol, 'lg', true); });
      return { title: 'Listening: Short recordings', instr: 'You will hear two short recordings. You will hear each recording twice. Choose the correct answer: A, B or C.', body: b, sol: s, audio: xs.map((x, i) => ['Recording ' + (i + 1), x.s]) };
    },
    // Listening 2: drei Sprachnachrichten zuordnen (Gist)
    lm2: (rng, level) => {
      const x = rng.fresh(band(level).msgs, 1, x => '#em#' + x.t)[0], lab = x.label || 'Message', m = matchE(rng, [1, 2, 3].map(n => lab + ' ' + n), x.o, ['', 'Letter']);
      const pl = '<div class="ikm-plays">' + x.m.map((s, i) => play(s, lab + ' ' + (i + 1))).join('') + '</div>';
      return { title: 'Listening: ' + x.t, instr: 'You will hear three ' + (x.kind || 'voice messages') + '. You will hear each one twice. ' + x.q + ' Match the ' + (x.kshort || x.kind || 'messages') + ' (1–3) to the answers (A–D). There is one answer you do not need.',
        body: '<div class="ikm-mwrap">' + pl + m.body + '</div>', sol: m.sol + skl('lg').replace(' ikm-ki', ''), audio: x.m.map((s, i) => [lab + ' ' + (i + 1), s]) };
    },
    // Listening 3: längerer Hörtext, drei Fragen (Main idea and details)
    lm: (rng, level) => {
      const x = rng.fresh(band(level).main, 1, x => '#el#' + x.t)[0];
      let b = '', s = '';
      x.items.forEach((a, i) => { const m = mc3(rng, a.slice(1)); b += sub(i + 1, a[0], m.body, 'lm', false, i ? '' : play(x.s, 'Hörtext abspielen')); s += sub(i + 1, a[0], m.sol, 'lm', true); });
      return { title: 'Listening: ' + x.t, instr: 'You will hear ' + x.intro + '. You will hear it twice. Choose the correct answer: A, B or C.', body: b, sol: s, audio: [[x.t, x.s]] };
    },
    // Listening 4: Einzelinformationen
    ls: (rng, level) => {
      const x = rng.fresh(band(level).spec, 1, x => '#es#' + x.t)[0], open = level % 2 === 0;
      let b = '', s = '';
      x.items.forEach((a, i) => { const it = specItem(rng, i + 1, a, 'ls', open, i ? '' : play(x.s, 'Hörtext abspielen')); b += it.body; s += it.sol; });
      return { title: 'Listening: ' + x.t, instr: 'You will hear ' + x.intro + '. You will hear it twice. ' + (open ? 'Answer the questions in a few words.' : 'Choose the correct answer: A, B or C.'), body: b, sol: s, audio: [[x.t, x.s]] };
    },
    // Reading 1: drei kurze Texte zuordnen (Gist)
    rg: (rng, level) => {
      const x = rng.fresh(band(level).mail, 1, x => '#ea#' + x.t)[0], m = matchE(rng, x.texts.map((t, i) => (x.label || 'Text') + ' ' + (i + 1)), x.o, ['', 'Letter']);
      return { title: 'Reading: ' + x.t, instr: 'Read the three ' + (x.kind || 'emails') + '. ' + x.q + ' Match the ' + (x.kshort || x.kind || 'emails') + ' (1–3) to the answers (A–D). There is one answer you do not need.',
        body: mails(x) + m.body, sol: mails(x) + m.sol + skl('rg').replace(' ikm-ki', '') };
    },
    // Reading 2: Artikel oder Geschichte; erste Frage Gist, dann Main idea
    rm: (rng, level) => {
      const x = rng.fresh(band(level).art, 1, x => '#er#' + x.t)[0];
      let b = '', s = '';
      x.items.forEach((a, i) => { const k = i === 0 ? 'rg' : 'rm', m = mc3(rng, a.slice(1)); b += sub(i + 1, a[0], m.body, k, false); s += sub(i + 1, a[0], m.sol, k, true); });
      return { title: 'Reading: ' + x.t, instr: 'Read the text. Choose the correct answer: A, B or C.', body: story(x) + b, sol: story(x) + s };
    },
    // Reading 3: Fragen zuerst, dann der Text (Specific information)
    rs: (rng, level) => {
      const x = rng.fresh(band(level).info, 1, x => '#ei#' + x.t)[0], open = level % 2 === 0;
      let b = '', s = '';
      x.items.forEach((a, i) => { const it = specItem(rng, i + 1, a, 'rs', open); b += it.body; s += it.sol; });
      return { title: 'Reading: ' + x.t, instr: 'First read the questions. Then read the text and ' + (open ? 'answer the questions in a few words.' : 'choose the correct answer: A, B or C.'), body: b + adBox(x), sol: s + adBox(x) };
    }
  };

  // ------------------------------------------------------------ Höhen (mm) und Seitenumbrüche
  // Höhe einer Aufgabe in mm: Grundwert je Aufgabenart plus Zeilen; Koeffizienten aus Messungen im Browser (Abweichung meist unter 3 mm)
  const TYPES = ['lg', 'lm2', 'lm', 'ls', 'rg', 'rm', 'rs'];
  const KB = [1.3, 51.62, -8.43, -7.81, 65.94, 11.88, 4.48, 3.04, 6.91, 14.84, 8.77, 4.21, 4.45, 5.05, 0];
  const KS = [1.14, 54.48, -8.9, -7.79, 69.0, 11.99, 4.78, 3.09, 7.05, 14.53, 0, 4.18, 4.42, 5.05, 7.07];
  const nl = (h, w) => { const t = plain(h); return t ? Math.ceil(t.length / w) : 0; };
  function est(k, html, instr, K) {
    const h = html.replace(/<button[\s\S]*?<\/button>/g, '');
    const rows = (h.match(/ikm-opts c3/g) || []).length + 3 * (h.match(/ikm-opts w1/g) || []).length;
    const ql = (h.match(/<div class="ikm-sq">[\s\S]*?<\/div>/g) || []).reduce((a, q) => a + nl(q.replace(/<span class="ikm-k[^"]*">[\s\S]*?<\/span>/g, ''), 88), 0);
    const story = (h.match(/<div class="story lt">([\s\S]*?)<\/div>/) || [])[1];
    const sl = story ? (story.match(/<p>[\s\S]*?<\/p>/g) || []).reduce((a, p) => a + nl(p, 108), 0) : 0;
    const mm = Math.max(0, ...(h.match(/<div class="ikm-mail">[\s\S]*?<\/div><\/div>/g) || []).map(m => { const hd = (m.match(/<div class="ikm-mh">([\s\S]*?)<\/div>/) || ['', ''])[1]; return nl(m.replace(/<div class="ikm-mh">[\s\S]*?<\/div>/, ''), 33) + nl(hd, 40); }));
    const ad = h.match(/<div class="ikm-ad( two)?">([\s\S]*)$/); let al = 0;
    if (ad) { const w = ad[1] ? 48 : 100;
      (ad[2].match(/<(p|li)>[\s\S]*?<\/(p|li)>/g) || []).forEach(b => { al += nl(b, w); });
      (ad[2].match(/<div class="ikm-adr[^"]*">[\s\S]*?<\/div>/g) || []).forEach(b => { al += Math.max(1, nl(b, w)); });
      al += 1.4 * (ad[2].match(/class="ikm-ad2"/g) || []).length; if (ad[1]) al /= 2; }
    const ml = (h.match(/<div class="ikm-model">[\s\S]*?<\/div>/g) || []).reduce((a, m) => a + nl(m, 80), 0);
    const f = TYPES.map(t => (t === k ? 1 : 0)).concat([nl(instr, 98), rows, ql, (h.match(/class="wline"/g) || []).length, sl, mm, al, ml]);
    return f.reduce((a, x, n) => a + x * K[n], 0) + 2;
  }
  const ORDER_L = ['lg', 'lm2', 'lm', 'ls'];
  function plan(rng, level) {
    if (rng._ikme) return rng._ikme;
    const L = ORDER_L.map(k => Object.assign(T[k](rng, level), { k }));
    const Rd = ['rg', 'rs', 'rm'].map(k => Object.assign(T[k](rng, level), { k }));
    [...L, ...Rd].forEach(t => { t._hb = est(t.k, t.body, t.instr, KB); t._hs = est(t.k, t.sol, t.instr, KS); });
    const CB = 234, CS = 244, CB_LAST = 203;
    const layout = (seq) => {
      let rb = CB, rs = CS, pages = 1; const np = [];
      seq.forEach((t, k) => { const brk = k > 0 && (t._hb > rb || t._hs > rs); if (brk) { pages++; rb = CB; rs = CS; } np.push(brk); rb -= t._hb; rs -= t._hs; });
      const lastB = CB - rb; return { seq, np, pages: pages + (lastB > CB_LAST ? 1 : 0), slack: rb };
    };
    // Reihenfolge mit den wenigsten Seiten suchen (Listening immer vor Reading); bei Gleichstand die vollsten vorderen Seiten
    const perms = (a) => a.length <= 1 ? [a] : a.flatMap((x, i) => perms(a.slice(0, i).concat(a.slice(i + 1))).map(q => [x].concat(q)));
    const opts = []; perms([0, 1, 2, 3]).forEach(pl => perms([0, 1, 2]).forEach(pr => opts.push(layout(pl.map(i => L[i]).concat(pr.map(i => Rd[i]))))));
    const best = opts.sort((a, b) => a.pages - b.pages || b.slack - a.slack)[0];
    const seq = best.seq.map((t, k) => Object.assign(t, { newPage: best.np[k] }));
    // letzte Seite: Platz für „Das kannst du jetzt“
    let last = seq.length - 1; while (last > 0 && !seq[last].newPage) last--;
    if (seq.slice(last).reduce((a, t) => a + t._hb, 0) > CB_LAST && seq.length - last > 1) seq[seq.length - 1].newPage = true;
    // Hörtexte zum Vorlesen: nur in der Lösung, auf eigenen Seiten am Ende
    const aud = []; seq.forEach((t, n) => (t.audio || []).forEach(a => aud.push({ n: n + 1, title: a[0], s: a[1] })));
    const blocks = []; let cur = '', h = 4.5 + 14.6;
    aud.forEach((a, i) => {
      const html = '<div class="ikm-trb"><div class="ikm-trh">Aufgabe ' + a.n + (a.title ? ' · ' + esc(a.title) : '') + '</div>' + transcript(a.s) + '</div>';
      // Höhe aus Messungen: 12,4 mm je Block, 4,05 mm je Zeile, 1,45 mm je Absatz; Seite der Lösung ≈ 238 mm, die erste mit Überschrift
      const hh = 12.4 + a.s.reduce((x, l) => x + 4.05 * Math.ceil((l[1].length + l[0].length + 2) / 95) + 1.45, 0);
      if (cur && h + hh > 236) { blocks.push(cur); cur = ''; h = 4.5; }
      cur += html; h += hh;
    });
    if (cur) blocks.push(cur);
    const tr = blocks.map((b, i) => ({ plain: true, solOnly: true, newPage: true, body: '', sol: (i === 0 ? '<div class="ikm-trtitle">Hörtexte zum Vorlesen <span>Jeden Text zweimal vorlesen. In der Vorschau des Arbeitsblatts gibt es dafür auch „Hörtext abspielen“ (Computerstimme).</span></div>' : '') + b }));
    // Auswertung: jede richtige Antwort 1 Punkt (beim Zuordnen jede richtige Zuordnung)
    const PART = { lg: [['lg', '', 2]], lm2: [['lg', '', 3]], lm: [['lm', '', 3]], ls: [['ls', '', 3]], rg: [['rg', '', 3]], rm: [['rg', '.1', 1], ['rm', '.2–4', 3]], rs: [['rs', '', 3]] };
    const groups = [['lg', 'L Gist', 'Listening for gist'], ['lm', 'L Main', 'Listening for main idea'], ['ls', 'L Spec', 'Listening for specific information'],
      ['rg', 'R Gist', 'Reading for gist'], ['rm', 'R Main', 'Reading for main idea'], ['rs', 'R Spec', 'Reading for specific information']].map(g => ({ id: g[0], k: g[1], name: g[2], nums: [], max: 0 }));
    seq.forEach((t, n) => (PART[t.k] || []).forEach(p => { const g = groups.find(x => x.id === p[0]); g.nums.push(String(n + 1) + p[1]); g.max += p[2]; }));
    const ev = { plain: true, solOnly: true, newPage: true, body: '', sol: UB.ikmEval({ groups, split: 3,
      rule: 'Jede richtige Antwort 1 Punkt, beim Zuordnen jede richtige Zuordnung. Kurze Antworten zählen, wenn der Inhalt klar ist; Rechtschreibung und Grammatik zählen nicht.' }) };
    return (rng._ikme = seq.concat(tr, [ev]));
  }
  const N_T = 7;
  const task = (k) => ({ type: 'fn', fn: (rng, level) => {
    const t = plan(rng, level)[k];
    if (!t) return { title: '', body: '', sol: '', plain: true, solOnly: true };
    return { title: t.title || '', instr: t.instr || '', body: t.body, sol: t.sol, plain: !!t.plain, solOnly: !!t.solOnly, newPage: !!t.newPage };
  } });
  const tasks = Array.from({ length: N_T + 4 }, (_, k) => task(k));

  UB.simple({
    id: 'ikm-englisch', fach: 'englisch', lang: 'en', title: 'iKM PLUS: English', area: 'ikm', klassen: [3, 4], img: 'MiniHoS_Lesen_Buch-Sitzend',
    merk: '<b>Listening und Reading wie bei der iKM PLUS:</b> 1. Lies zuerst die Fragen – dann weißt du, worauf du hören oder achten musst. 2. Du hörst jeden Text <b>zweimal</b>: Beim ersten Mal den Inhalt verstehen, beim zweiten Mal die Antwort prüfen. 3. Du musst <b>nicht jedes Wort</b> verstehen. 4. <b>Gist</b>: Worum geht es insgesamt? <b>Main idea</b>: Was ist die wichtigste Aussage? <b>Specific information</b>: Namen, Zahlen, Zeiten, Orte genau suchen. 5. Beim Zuordnen bleibt <b>eine</b> Antwort übrig.',
    pool: () => '<p>Übungsblätter im Stil der iKM PLUS, Basismodul Englisch (Rezeptive Fertigkeiten). Jedes Blatt hat vier Listening- und drei Reading-Aufgaben mit zusammen 21 Punkten (jede richtige Antwort 1 Punkt, beim Zuordnen jede Zuordnung): kurze Hörtexte (Gist), drei Sprachnachrichten zuordnen, ein längerer Hörtext mit drei Fragen (Main idea), ein Hörtext mit Einzelinformationen (Specific information), drei kurze Texte zuordnen, ein Artikel oder eine Geschichte mit vier Fragen und ein Prospekt oder eine Anzeige, bei dem die Fragen vor dem Text stehen.</p>' +
      '<p><b>Hörtexte:</b> In der Vorschau des Arbeitsblatts hat jede Listening-Aufgabe einen Knopf „Hörtext abspielen“. Der Browser liest den Text mit einer englischen Computerstimme zweimal vor (am besten in Chrome oder Edge, Lautsprecher einschalten). Die Knöpfe werden nicht mitgedruckt. Alle Hörtexte stehen außerdem am Ende der Lösung zum Vorlesen.</p><p><b>Auswertung:</b> Die letzte Seite der Lösung zeigt, welche Aufgaben zu welchem Teilbereich gehören, und hat eine Klassenliste zum Eintragen der Punkte.</p>' +
      '<ul><li><b>Stufe 1–2 (3. Klasse, A2):</b> Alltag, Schule, Freizeit, Familie, Einkaufen; Stufe 1 Einzelinformationen zum Ankreuzen, Stufe 2 kurz schreiben.</li>' +
      '<li><b>Stufe 3–4 (4. Klasse, A2/B1):</b> längere Texte, Meinungen und Gründe, Berichte und Interviews; Stufe 3 zum Ankreuzen, Stufe 4 kurz schreiben.</li></ul>' +
      '<p>Alle Texte sind eigens geschrieben; es sind keine Originalaufgaben.</p>',
    levels: {
      1: { ichkann: ['Du verstehst kurze englische Hörtexte und Texte aus dem Alltag.', 'Du findest wichtige Informationen und kreuzt die richtige Antwort an.'], tasks },
      2: { ichkann: ['Du verstehst, worum es in englischen Hör- und Lesetexten geht.', 'Du schreibst Einzelinformationen kurz auf Englisch auf.'], tasks },
      3: { ichkann: ['Du verstehst längere englische Hörtexte und Artikel.', 'Du erkennst Hauptaussagen und wichtige Einzelheiten.'], tasks },
      4: { ichkann: ['Du verstehst Meinungen und Gründe in englischen Texten.', 'Du schreibst Einzelinformationen genau und kurz auf Englisch auf.'], tasks }
    }
  });
})();
