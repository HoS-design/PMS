/* =====================================================================
   Lesen – Baukasten für Leseverständnis-Blätter (Sachtexte, Erzähltexte)
   Alle Texte sind eigens für diese Blätter geschrieben (topics/l_*_data*.js).

   Ein Text:
     { t: 'Titel', s: Stufe 1–4, src: 'Sachtext', p: ['Absatz 1', …],
       rf: [['Aussage', 'R'|'F'|'N'], …]          richtig / falsch / steht nicht im Text
       mc: [['Frage', 'richtig', 'falsch', 'falsch'], …]
       q:  [['Frage', 'Musterantwort'], …]          offene Fragen (Absatz wird bei Stufe 3 erfragt: 3. Feld = Absatz)
       h:  ['Überschrift Absatz 1', …], hx: 'Überschrift, die zu keinem Absatz passt'
       w:  [['Wort', 'Bedeutung', 'falsch', 'falsch'], …]   Wort kommt genau so im Text vor
       z:  [['Frage', 'Musterantwort'], …]          Schlussfolgern / Begründen (Stufe 4)
       m:  ['Meinungsfrage', 'worauf es ankommt']   (Stufe 4)
       o:  ['Ereignis 1', …]                         Handlung in der richtigen Reihenfolge (Erzähltexte)
       f:  [['Hauptfigur', '…'], ['Ort', '…'], ['Zeit', '…']]   (Erzähltexte)
     }
   Blatt 1–6 einer Stufe bekommen sechs verschiedene Texte (rng.fresh).
   ===================================================================== */
(function () {
  'use strict';
  const { esc, sol, lines, box, table } = UB;
  const L = UB.LESEN = UB.LESEN || { sach: [], erz: [] };
  L.en = L.en || [];
  // Beschriftungen je Sprache; Englisch für „Reading comprehension“ (Sorte 'en')
  const STR = {
    de: { tip: 'Lies zweimal. ① ② … = Absätze', stmt: 'Aussage', R: 'richtig', F: 'falsch', N: 'steht nicht im Text',
      rfN: 'Richtig, falsch oder steht nicht im Text?', rf: 'Richtig oder falsch?', rfNi: '„Steht nicht im Text“ heißt: Der Text sagt dazu nichts – auch wenn du es vielleicht weißt.',
      mc: 'Kreuze die richtige Antwort an.', wq: (w, a) => 'Was bedeutet „' + w + '“ <span class="hint">(Absatz ' + a + ')</span>?', w: 'Was bedeutet das Wort im Text?', wi: 'Lies die Stelle im Text noch einmal. Der Zusammenhang hilft dir.',
      qa: 'Beantworte die Fragen und gib den Absatz an.', q1: 'Beantworte die Frage in ganzen Sätzen.', qn: 'Beantworte die Fragen in ganzen Sätzen.', abs: 'Absatz:',
      zS: 'Denk über die Geschichte nach.', zT: 'Denk über den Text nach.', zi: 'Die Antworten stehen nicht wörtlich im Text. Begründe mit Informationen aus dem Text.',
      mK: 'Schreibauftrag', mM: 'Deine Meinung', mKi: 'Schreibe 4–5 Sätze. Bleib bei dem, was du aus der Geschichte über die Figuren weißt.', mMi: 'Schreibe 3–4 Sätze. Begründe deine Meinung und beziehe dich auf den Text.',
      solK: 'Eigener Text. ', solM: 'Eigene Meinung. ', solX: 'Darauf kommt es an: ',
      h: 'Welche Überschrift passt zu welchem Absatz?', hi: 'Trage die Buchstaben ein. Eine Überschrift bleibt übrig.', para: 'Absatz',
      o: 'Was geschieht zuerst?', oi: 'Nummeriere die Ereignisse in der richtigen Reihenfolge (1, 2, 3 …).', f: 'Wer, wo, wann?' },
    en: { tip: 'Read twice. ① ② … = paragraphs', stmt: 'Statement', R: 'true', F: 'false', N: 'not in the text',
      rfN: 'True, false or not in the text?', rf: 'True or false?', rfNi: '“Not in the text” means: the text does not say anything about it – even if you know the answer.',
      mc: 'Tick the correct answer.', wq: (w, a) => 'What does “' + w + '” mean <span class="hint">(paragraph ' + a + ')</span>?', w: 'What does the word mean in the text?', wi: 'Read the sentence in the text again. The context helps you.',
      qa: 'Answer the questions and write the paragraph number.', q1: 'Answer the question in full sentences.', qn: 'Answer the questions in full sentences.', abs: 'Paragraph:',
      zS: 'Think about the text.', zT: 'Think about the text.', zi: 'The answers are not in the text word for word. Give reasons from the text.',
      mK: 'Writing task', mM: 'Your opinion', mKi: 'Write 4–5 sentences. Stick to what you know about the characters.', mMi: 'Write 3–4 sentences. Give reasons and refer to the text.',
      solK: 'Own text. ', solM: 'Own opinion. ', solX: 'What matters: ',
      h: 'Which heading fits which paragraph?', hi: 'Write the letters in the boxes. There is one heading you do not need.', para: 'Paragraph',
      o: 'What happens first?', oi: 'Number the events in the correct order (1, 2, 3 …).', f: 'Who, where, when?' }
  };
  const S = (kind) => STR[kind === 'en' ? 'en' : 'de'];

  const textOf = (kind, rng, level) => rng.ltext || (rng.ltext = rng.fresh(L[kind].filter(x => x.s === level), 1, x => '#lesen#' + x.t)[0]);
  const absatzOf = (x, word) => { const lw = word.toLowerCase(); const i = x.p.findIndex(p => p.toLowerCase().includes(lw)); return i + 1; };

  // ------------------------------------------------------------------ Keine Lösungshinweise innerhalb eines Blatts
  // Jede Aufgabe merkt sich die „Inhaltswörter“, die auf dem Blatt schon zu sehen sind (rng.lseen).
  // Spätere Aufgaben wählen bevorzugt Bausteine ohne gemeinsame Inhaltswörter – sonst verrät z. B. eine
  // Richtig-falsch-Aussage die Antwort auf eine Frage weiter unten. Wörter, die im Text oft vorkommen
  // (das Thema selbst, z. B. „Igel“), zählen nicht.
  const STOP = new Set(('aber alle allem allen aller alles also anders auch beim beide beiden dabei damit dann darf darum dass dein deine dem den denn der des dessen deshalb dich die dies diese diesem diesen dieser dieses doch dort durch eine einem einen einer eines einfach einige etwas euch falsch ganz gegen geht gibt habe haben hatte hatten heißt hier ihm ihn ihnen ihr ihre ihrem ihren ihrer immer jede jedem jeden jeder jedes jetzt kann kein keine keinen können konnte konnten machen macht mehr mein meine mich mit muss nach nicht noch nur oder ohne richtig schon sehr seid sein seine seinem seinen seiner seit sich sie sind soll sollen sollte über unter viel viele vielen vom von vor war waren warum was weil welche welcher welches wenn wer werden wie will wird wurde wurden zum zur zwei drei' +
    ' about after again also because been before being both could does done down each even every from have here into just like little made make many more most much must only other over said same should some still such than that their them then there these they thing think this those through very want were what when where which while with would your yours true false text writer didn doesn couldn wasn isn aren also went came took gets goes away back well often always never').split(' '));
  // Stamm: einfache Endungen weg (lives/live, walked/walk), dann 5 Zeichen
  const stem = (w) => { let t = w;
    if (/[^s]s$/.test(t) && t.length > 4) t = t.slice(0, -1);
    else if (/ed$/.test(t)) t = t.length > 5 ? t.slice(0, -2) : t.slice(0, -1);
    else if (/ing$/.test(t) && t.length > 6) t = t.slice(0, -3);
    return t.slice(0, 5); };
  function topicStems(x) {
    if (x._ts) return x._ts;
    const cnt = {};
    (x.p.join(' ').toLowerCase().match(/[a-zäöüßà-öø-ÿ]+/g) || []).forEach(w => { if (w.length >= 4) { const k = stem(w); cnt[k] = (cnt[k] || 0) + 1; } });
    return (x._ts = new Set(Object.keys(cnt).filter(k => cnt[k] >= 3)));
  }
  function stemsOf(x, str) {
    const ts = topicStems(x);
    return (String(str).toLowerCase().match(/[a-zäöüßà-öø-ÿ]+/g) || []).filter(w => w.length >= 4 && !STOP.has(w)).map(stem).filter(k => !ts.has(k));
  }
  function seen(rng, x, avoid) {
    const u = rng.lseen || (rng.lseen = new Set());
    (avoid || []).forEach(f => (x[f] || []).concat(f === 'h' && x.hx ? [x.hx] : []).forEach(it => stemsOf(x, Array.isArray(it) ? it.join(' ') : it).forEach(k => u.add(k))));
    return u;
  }
  // n Bausteine auswählen: zuerst je Kategorie einer (keys), dann auffüllen – jeweils der mit den wenigsten
  // schon sichtbaren Inhaltswörtern (bei Gleichstand zufällig). show(it) = was davon auf dem Blatt steht.
  function pickGuarded(rng, x, its, n, show, keys, catOf) {
    const u = seen(rng, x), out = [], pool = rng.shuffle(its);
    const cost = (it) => stemsOf(x, show(it)).filter(k => u.has(k)).length;
    const take = (cands) => {
      if (!cands.length) return;
      let best = cands[0], bc = cost(best);
      cands.slice(1).forEach(c => { const cc = cost(c); if (cc < bc) { best = c; bc = cc; } });
      if (bc) (rng.lconf = rng.lconf || []).push(show(best) + '  ⟷  ' + stemsOf(x, show(best)).filter(k => u.has(k)).join(','));   // nur zur Kontrolle
      out.push(best); pool.splice(pool.indexOf(best), 1);
      stemsOf(x, show(best)).forEach(k => u.add(k));
    };
    (keys || []).forEach(k => { if (out.length < n) take(pool.filter(it => catOf(it) === k)); });
    while (out.length < n && pool.length) take(pool);
    return rng.shuffle(out);
  }

  function textBox(x, tip) {
    return '<div class="story lt"><h4>' + esc(x.t) + (x.src ? ' <span class="hint">(' + esc(x.src) + ')</span>' : '') + (tip ? '<span class="lt-tip">' + tip + '</span>' : '') + '</h4>' +
      x.p.map((p, i) => '<p><span class="pn">' + (i + 1) + '</span>' + esc(p) + '</p>').join('') + '</div>';
  }

  // ------------------------------------------------------------------ Aufgaben
  const K = {};
  K.text = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level), b = textBox(x, S(kind).tip);
    return { plain: true, title: '', body: b, sol: b };
  };

  K.rf = (kind, n, withN, avoid) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const keys = withN ? ['R', 'F', 'N'] : ['R', 'F'];
    seen(rng, x, avoid);
    const its = pickGuarded(rng, x, x.rf.filter(r => keys.includes(r[1])), n, r => r[0], keys, r => r[1]);
    const t = S(kind), opts = (withN ? ['R', 'F', 'N'] : ['R', 'F']).map(k => [k, t[k]]);
    const h = [t.stmt].concat(opts.map(o => o[1]));
    return {
      title: withN ? t.rfN : t.rf,
      instr: withN ? t.rfNi : '',
      body: table(h, its.map(r => [esc(r[0])].concat(opts.map(() => box))), 'center-cols lrf'),
      sol: table(h, its.map(r => [esc(r[0])].concat(opts.map(o => o[0] === r[1] ? sol('✗') : ''))), 'center-cols lrf')
    };
  };

  function mcItem(rng, q, opts, right, solution) {
    const shown = rng.shuffle(opts);
    return '<div class="item lmc"><b>' + q + '</b><div class="opts">' +
      shown.map(o => '<span class="lo">' + (solution && o === right ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' ' + esc(o) + '</span>').join('') + '</div></div>';
  }
  K.mc = (kind, n, avoid) => (rng, level) => {
    const x = textOf(kind, rng, level);
    seen(rng, x, avoid);
    const its = pickGuarded(rng, x, x.mc, n, m => m.join(' ')).map(m => ({ q: esc(m[0]), right: m[1], opts: m.slice(1), seed: rng.next() }));
    const render = (s) => its.map(m => mcItem(UB.makeRng(String(m.seed)), m.q, m.opts, m.right, s)).join('');
    return { title: S(kind).mc, instr: '', body: render(false), sol: render(true) };
  };

  K.words = (kind, n, short) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const t = S(kind);
    const its = rng.sample(x.w, n).map(w => ({ q: t.wq(esc(w[0]), absatzOf(x, w[0])), right: w[1], opts: w.slice(1), seed: rng.next() }));
    const render = (s) => its.map(m => mcItem(UB.makeRng(String(m.seed)), m.q, m.opts, m.right, s)).join('');
    return { title: t.w, instr: short ? '' : t.wi, body: render(false), sol: render(true) };
  };

  K.q = (kind, n, nl, withAbs, avoid) => (rng, level) => {
    const x = textOf(kind, rng, level);
    seen(rng, x, avoid);
    // Frage und (verdeckte) Antwort prüfen: Eine sichtbare Aussage darf die Antwort nicht vorwegnehmen.
    const its = pickGuarded(rng, x, withAbs ? x.q.filter(q => q[2]) : x.q, n, q => q[0] + ' ' + q[1]);
    const t = S(kind);
    const abs = (q, s) => withAbs ? ' <span class="labs">' + t.abs + ' ' + (s ? '<span class="numbox">' + sol(q[2]) + '</span>' : '<span class="numbox"></span>') + '</span>' : '';
    return {
      title: withAbs ? t.qa : n === 1 ? t.q1 : t.qn, instr: '',
      body: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b>' + abs(q, false) + '</div>' + lines(nl || 1)).join(''),
      sol: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b>' + abs(q, true) + '<br>' + sol(esc(q[1])) + '</div>').join('')
    };
  };

  K.z = (kind, n, nl, avoid) => (rng, level) => {
    const x = textOf(kind, rng, level);
    seen(rng, x, avoid);
    const its = pickGuarded(rng, x, x.z, n, q => q[0]);
    return {
      title: kind === 'erz' ? S(kind).zS : S(kind).zT, instr: S(kind).zi,
      body: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b></div>' + lines(nl || 2)).join(''),
      sol: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b><br>' + sol(esc(q[1])) + '</div>').join('')
    };
  };

  // m: ['Frage oder Schreibauftrag', 'worauf es ankommt', 'k' = kreativer Schreibauftrag statt Meinung, eigene Anweisung (optional)]
  K.m = (kind, nl) => (rng, level) => {
    const x = textOf(kind, rng, level), k = x.m[2] === 'k', t = S(kind);
    return {
      title: k ? t.mK : t.mM, instr: x.m[3] || (k ? t.mKi : t.mMi),
      body: '<div class="item"><b>' + esc(x.m[0]) + '</b></div>' + lines(nl || 3),
      sol: '<div class="item"><b>' + esc(x.m[0]) + '</b><br>' + sol((k ? t.solK : t.solM) + t.solX + esc(x.m[1])) + '</div>'
    };
  };

  K.heads = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const all = rng.shuffle(x.h.map((h, i) => ({ h, n: i + 1 })).concat([{ h: x.hx, n: 0 }]));
    seen(rng, x, ['h']);
    const L = 'ABCDEFG';
    const letter = (n) => L[all.findIndex(o => o.n === n)];
    const r = (s) => '<div class="lheads"><div class="lh-list">' + all.map((o, i) => '<span><b>' + L[i] + '</b> ' + esc(o.h) + '</span>').join('') + '</div>' +
      '<div class="lh-abs">' + x.h.map((h, i) => '<span>' + S(kind).para + ' <span class="pnum">' + (i + 1) + '</span> <span class="numbox">' + (s ? sol(letter(i + 1)) : '') + '</span></span>').join('') + '</div></div>';
    return { title: S(kind).h, instr: S(kind).hi, body: r(false), sol: r(true) };
  };

  K.order = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level);
    let idx = x.o.map((_, i) => i);
    for (let t = 0; t < 6; t++) { idx = rng.shuffle(idx); if (idx.some((v, i) => v !== i)) break; }
    const r = (s) => '<div class="orderbox">' + idx.map(i => '<div class="item ord">' + (s ? '<span class="numbox">' + sol(i + 1) + '</span>' : '<span class="numbox"></span>') + ' ' + esc(x.o[i]) + '</div>').join('') + '</div>';
    return { title: S(kind).o, instr: S(kind).oi, body: r(false), sol: r(true) };
  };

  K.fig = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const r = (s) => '<div class="lfigc">' + x.f.map(f => '<div class="lf-row"><b>' + esc(f[0]) + '</b><span class="lf-line">' + (s ? sol(esc(f[1])) : '') + '</span></div>').join('') + '</div>';
    return { title: S(kind).f, instr: '', body: r(false), sol: r(true) };
  };

  // Lehrer-Ansicht: alle Texte einer Sorte mit allen Aufgaben und Lösungen
  function pool(kind) {
    return () => [1, 2, 3, 4].map(s => {
      const xs = L[kind].filter(x => x.s === s);
      if (!xs.length) return '';
      return '<h4 class="pool-h">Stufe ' + s + ' (' + xs.length + ' Texte)</h4>' + xs.map(x => textBox(x) +
        (x.rf ? table(['Aussage', 'Lösung'], x.rf.map(r => [esc(r[0]), { R: 'richtig', F: 'falsch', N: 'steht nicht im Text' }[r[1]]])) : '') +
        (x.mc ? table(['Frage', 'Richtig', 'Ablenker'], x.mc.map(m => [esc(m[0]), esc(m[1]), esc(m.slice(2).join(' · '))])) : '') +
        (x.w ? table(['Wort', 'Bedeutung', 'Ablenker'], x.w.map(m => [esc(m[0]), esc(m[1]), esc(m.slice(2).join(' · '))])) : '') +
        (x.h ? table(['Absatz', 'Überschrift'], x.h.map((h, i) => [String(i + 1), esc(h)]).concat([['–', esc(x.hx)]])) : '') +
        (x.o ? '<ol class="pool-ol">' + x.o.map(o => '<li>' + esc(o) + '</li>').join('') + '</ol>' : '') +
        (x.f ? table(['', 'Antwort'], x.f.map(f => [esc(f[0]), esc(f[1])])) : '') +
        (x.q ? table(['Frage', 'Musterantwort'], x.q.map(q => [esc(q[0]) + (q[2] ? ' (Absatz ' + q[2] + ')' : ''), esc(q[1])])) : '') +
        (x.z ? table(['Nachdenkfrage', 'Musterantwort'], x.z.map(q => [esc(q[0]), esc(q[1])])) : '') +
        (x.m ? '<div class="item"><b>Meinung:</b> ' + esc(x.m[0]) + ' <span class="hint">(' + esc(x.m[1]) + ')</span></div>' : '')).join('<hr>');
    }).join('');
  }

  UB.lesenKit = { K, textBox, pool, pick: pickGuarded };
})();
