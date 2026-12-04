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

  const textOf = (kind, rng, level) => rng.ltext || (rng.ltext = rng.fresh(L[kind].filter(x => x.s === level), 1, x => '#lesen#' + x.t)[0]);
  const absatzOf = (x, word) => { const lw = word.toLowerCase(); const i = x.p.findIndex(p => p.toLowerCase().includes(lw)); return i + 1; };

  // n Elemente, jede verlangte Kategorie mindestens einmal (falls vorhanden)
  function cover(rng, its, n, keys) {
    const first = [];
    keys.forEach(k => { const c = its.filter(r => r[1] === k && !first.includes(r)); if (c.length && first.length < n) first.push(rng.pick(c)); });
    const rest = rng.shuffle(its.filter(r => !first.includes(r))).slice(0, Math.max(0, n - first.length));
    return rng.shuffle(first.concat(rest));
  }

  function textBox(x, tip) {
    return '<div class="story lt"><h4>' + esc(x.t) + (x.src ? ' <span class="hint">(' + esc(x.src) + ')</span>' : '') + (tip ? '<span class="lt-tip">' + tip + '</span>' : '') + '</h4>' +
      x.p.map((p, i) => '<p><span class="pn">' + (i + 1) + '</span>' + esc(p) + '</p>').join('') + '</div>';
  }

  // ------------------------------------------------------------------ Aufgaben
  const K = {};
  K.text = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level), b = textBox(x, 'Lies zweimal. ① ② … = Absätze');
    return { plain: true, title: '', body: b, sol: b };
  };

  K.rf = (kind, n, withN) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const keys = withN ? ['R', 'F', 'N'] : ['R', 'F'];
    const its = cover(rng, x.rf.filter(r => keys.includes(r[1])), n, keys);
    const opts = withN ? [['R', 'richtig'], ['F', 'falsch'], ['N', 'steht nicht im Text']] : [['R', 'richtig'], ['F', 'falsch']];
    const h = ['Aussage'].concat(opts.map(o => o[1]));
    return {
      title: withN ? 'Richtig, falsch oder steht nicht im Text?' : 'Richtig oder falsch?',
      instr: withN ? '„Steht nicht im Text“ heißt: Der Text sagt dazu nichts – auch wenn du es vielleicht weißt.' : '',
      body: table(h, its.map(r => [esc(r[0])].concat(opts.map(() => box))), 'center-cols lrf'),
      sol: table(h, its.map(r => [esc(r[0])].concat(opts.map(o => o[0] === r[1] ? sol('✗') : ''))), 'center-cols lrf')
    };
  };

  function mcItem(rng, q, opts, right, solution) {
    const shown = rng.shuffle(opts);
    return '<div class="item lmc"><b>' + q + '</b><div class="opts">' +
      shown.map(o => '<span class="lo">' + (solution && o === right ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' ' + esc(o) + '</span>').join('') + '</div></div>';
  }
  K.mc = (kind, n) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const its = rng.sample(x.mc, n).map(m => ({ q: esc(m[0]), right: m[1], opts: m.slice(1), seed: rng.next() }));
    const render = (s) => its.map(m => mcItem(UB.makeRng(String(m.seed)), m.q, m.opts, m.right, s)).join('');
    return { title: 'Kreuze die richtige Antwort an.', instr: '', body: render(false), sol: render(true) };
  };

  K.words = (kind, n, short) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const its = rng.sample(x.w, n).map(w => ({ q: 'Was bedeutet „' + esc(w[0]) + '“ <span class="hint">(Absatz ' + absatzOf(x, w[0]) + ')</span>?', right: w[1], opts: w.slice(1), seed: rng.next() }));
    const render = (s) => its.map(m => mcItem(UB.makeRng(String(m.seed)), m.q, m.opts, m.right, s)).join('');
    return { title: 'Was bedeutet das Wort im Text?', instr: short ? '' : 'Lies die Stelle im Text noch einmal. Der Zusammenhang hilft dir.', body: render(false), sol: render(true) };
  };

  K.q = (kind, n, nl, withAbs) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const its = rng.sample(withAbs ? x.q.filter(q => q[2]) : x.q, n);
    const abs = (q, s) => withAbs ? ' <span class="labs">Absatz: ' + (s ? '<span class="numbox">' + sol(q[2]) + '</span>' : '<span class="numbox"></span>') + '</span>' : '';
    return {
      title: withAbs ? 'Beantworte die Fragen und gib den Absatz an.' : n === 1 ? 'Beantworte die Frage in ganzen Sätzen.' : 'Beantworte die Fragen in ganzen Sätzen.', instr: '',
      body: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b>' + abs(q, false) + '</div>' + lines(nl || 1)).join(''),
      sol: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b>' + abs(q, true) + '<br>' + sol(esc(q[1])) + '</div>').join('')
    };
  };

  K.z = (kind, n, nl) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const its = rng.sample(x.z, n);
    return {
      title: kind === 'erz' ? 'Denk über die Geschichte nach.' : 'Denk über den Text nach.', instr: 'Die Antworten stehen nicht wörtlich im Text. Begründe mit Informationen aus dem Text.',
      body: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b></div>' + lines(nl || 2)).join(''),
      sol: its.map(q => '<div class="item"><b>' + esc(q[0]) + '</b><br>' + sol(esc(q[1])) + '</div>').join('')
    };
  };

  K.m = (kind, nl) => (rng, level) => {
    const x = textOf(kind, rng, level);
    return {
      title: 'Deine Meinung', instr: 'Schreibe 3–4 Sätze. Begründe deine Meinung und beziehe dich auf den Text.',
      body: '<div class="item"><b>' + esc(x.m[0]) + '</b></div>' + lines(nl || 3),
      sol: '<div class="item"><b>' + esc(x.m[0]) + '</b><br>' + sol('Eigene Meinung. Darauf kommt es an: ' + esc(x.m[1])) + '</div>'
    };
  };

  K.heads = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level);
    const all = rng.shuffle(x.h.map((h, i) => ({ h, n: i + 1 })).concat([{ h: x.hx, n: 0 }]));
    const L = 'ABCDEFG';
    const letter = (n) => L[all.findIndex(o => o.n === n)];
    const r = (s) => '<div class="lheads"><div class="lh-list">' + all.map((o, i) => '<span><b>' + L[i] + '</b> ' + esc(o.h) + '</span>').join('') + '</div>' +
      '<div class="lh-abs">' + x.h.map((h, i) => '<span>Absatz <span class="pnum">' + (i + 1) + '</span> <span class="numbox">' + (s ? sol(letter(i + 1)) : '') + '</span></span>').join('') + '</div></div>';
    return { title: 'Welche Überschrift passt zu welchem Absatz?', instr: 'Trage die Buchstaben ein. Eine Überschrift bleibt übrig.', body: r(false), sol: r(true) };
  };

  K.order = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level);
    let idx = x.o.map((_, i) => i);
    for (let t = 0; t < 6; t++) { idx = rng.shuffle(idx); if (idx.some((v, i) => v !== i)) break; }
    const r = (s) => '<div class="orderbox">' + idx.map(i => '<div class="item ord">' + (s ? '<span class="numbox">' + sol(i + 1) + '</span>' : '<span class="numbox"></span>') + ' ' + esc(x.o[i]) + '</div>').join('') + '</div>';
    return { title: 'Was geschieht zuerst?', instr: 'Nummeriere die Ereignisse in der richtigen Reihenfolge (1, 2, 3 …).', body: r(false), sol: r(true) };
  };

  K.fig = (kind) => (rng, level) => {
    const x = textOf(kind, rng, level);
    return {
      title: 'Wer, wo, wann?', instr: 'Ergänze die Tabelle mit Informationen aus der Geschichte.',
      body: table(['', 'Antwort'], x.f.map(f => ['<b>' + esc(f[0]) + '</b>', '']), 'lfig'),
      sol: table(['', 'Antwort'], x.f.map(f => ['<b>' + esc(f[0]) + '</b>', sol(esc(f[1]))]), 'lfig')
    };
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

  UB.lesenKit = { K, textBox, pool };
})();
