/* =====================================================================
   Blätter bauen, auf A4 einpassen, anzeigen und drucken.
   Gemeinsam für den Übungsblatt-Generator (app.js) und die VU-Materialien (../vu/seite.js).

   UB.blatt.build(thema, { format, level, klasse, blatt | variant, solution })  → HTML eines Blatts
     format: blatt | domino | memory | trimino, bei VU auch info | lesen | lzk
   ===================================================================== */
(function () {
  'use strict';
  const { esc } = UB;
  const IMG = (name) => '/assets/minihos/' + name + '.webp?v=2';
  const fachOf = (t) => t.fach || 'deutsch';
  const SPECIAL = /^(?:info|lesen|lzk)$/;

  function build(t, o) {
    const nr = o.variant ? 'v' + o.variant : o.blatt || 1, L = o.level, solution = !!o.solution;
    const seed = t.id + '|' + L + '|' + (o.variant ? '' : 'b') + nr, code = t.id + '-' + L + '-' + nr + (o.format !== 'blatt' ? '-' + o.format : ''), idx = o.variant ? +o.variant : (o.blatt || 1) - 1;
    if (SPECIAL.test(o.format)) return t.special(o.format, { level: L, seed, nr: idx, solution, code, klasse: o.klasse, img: IMG });
    if (o.format !== 'blatt') return UB.cards.build(t, { format: o.format, level: L, klasse: o.klasse, fach: fachOf(t), seed, solution, code, meta: (o.variant ? 'Zusatzset ' + o.variant : 'Set ' + (o.blatt || 1)) });
    const label = (o.variant ? 'Zusatzblatt ' + o.variant : 'Blatt ' + (o.blatt || 1)) + (t.sheetName ? ' · ' + t.sheetName(idx) : '');
    // solOnly: Baustein nur in der Lösung (z. B. Hörtexte zum Vorlesen)
    const tasks = t.build(L, UB.makeRng(seed)).filter(x => solution || !x.solOnly), img = solution ? 'MiniHoS_Lob_Pokal' : t.img;
    // Aufgaben mit newPage beginnen eine neue A4-Seite (z. B. Lesetext auf Seite 1, Fragen auf Seite 2)
    // Ausschneidebogen (cut): eigene Seite ohne Namenszeile und Selbsteinschätzung, nur auf dem Blatt (nicht in der Lösung)
    const pages = [[]];
    tasks.filter(x => !(solution && x.cut)).forEach(task => { if (task.newPage && pages[pages.length - 1].length) pages.push([]); pages[pages.length - 1].push(task); });
    const isCut = (l) => !!l[0] && l[0].cut, lastTask = pages.reduce((a, l, i) => isCut(l) ? a : i, 0);
    const foot = t.fach === 'vu' ? (solution ? 'chatisthisreal.at/vu' : 'Am Bildschirm üben: chatisthisreal.at/ueben')
      : 'chatisthisreal.at/uebungsblaetter' + (solution || t.area === 'ikm' || /konstruktion$/.test(t.id) ? '' : ' · am Bildschirm üben: chatisthisreal.at/ueben');
    let n = 0;
    return pages.map((list, pi) => {
      const last = pi === lastTask, cut = isCut(list), meta = label + (pages.length > 1 ? ' · Seite ' + (pi + 1) + ' von ' + pages.length : '');
      let html = '<article class="sheet fach-' + fachOf(t) + (solution ? ' solution' : '') + (cut ? ' cutsheet' : '') + '">' +
        '<header class="sh-head"><div><div class="sh-kicker">' + UB.FACH[fachOf(t)] + ' · ' + o.klasse + '. Klasse</div>' +
        '<h1>' + esc(t.title) + '</h1><div class="sh-meta">' + esc(meta) + '</div></div>' +
        '<img class="sh-img" src="' + IMG(img) + '" alt=""></header>';
      if (!solution && !cut) html += t.lang === 'en' ? '<div class="sh-name"><span>Name:</span><span class="short">Class:</span><span class="short">Date:</span></div>' : '<div class="sh-name"><span>Name:</span><span class="short">Klasse:</span><span class="short">Datum:</span></div>';
      list.forEach((task) => {
        // plain: Baustein ohne Nummer und Überschrift (z. B. der Lesetext über den Aufgaben)
        if (task.plain) { html += '<section class="task plain">' + (solution ? task.sol : task.body) + '</section>'; return; }
        html += '<section class="task"><h3><span class="nr">' + (++n) + '</span>' + esc(task.title) + '</h3>' +
          (task.instr ? '<p class="instr">' + esc(task.instr) + '</p>' : '') + (solution ? task.sol : task.body) + '</section>';
      });
      html += '<div class="sh-spacer"></div>';
      if (!solution && last) {
        html += '<div class="sh-ichkann"><b>Das kannst du jetzt – kreuze an:</b><table>' +
          t.levels[L].ichkann.map(s => '<tr><td>' + esc(s) + '</td><td class="self">☐ sicher&nbsp; ☐ fast&nbsp; ☐ noch nicht</td></tr>').join('') + '</table></div>';
      }
      return html + '<footer class="sh-foot"><span>' + foot + '</span><span>Code: ' + esc(code) + (pages.length > 1 ? ' · ' + (pi + 1) + '/' + pages.length : '') + '</span></footer></article>';
    }).join('');
  }

  // Nach dem Setzen (Element muss sichtbar oder außerhalb des Bildschirms liegen):
  // 1. Kein Blatt darf über eine A4-Seite laufen – notfalls werden die Abstände etwas enger.
  // 2. Mathe-Blätter bekommen im freien Rest der Seite Rechenkästchen (nur auf dem Blatt, nicht in der Lösung).
  // 3. Kartenformate: Schrift verkleinern, wo Text nicht in die Karte passt.
  const A4 = 1123, MM = 96 / 25.4;
  function finish(root, format) {
    if (format && format !== 'blatt' && !SPECIAL.test(format)) { UB.cards.fit(root); return; }
    root.querySelectorAll('.sheet').forEach(s => {
      ['tight', 'tighter'].forEach(c => { if (s.offsetHeight > A4 + 1) s.classList.add(c); });
      if (!s.classList.contains('fach-mathe') || s.classList.contains('solution') || s.classList.contains('merkheft')) return;
      const sp = s.querySelector('.sh-spacer'); if (!sp || sp.firstChild) return;
      const rows = Math.floor((sp.offsetHeight / MM - 9.5) / 5); if (rows < 4) return;
      sp.classList.add('rechenplatz');
      sp.innerHTML = '<span>Platz zum Rechnen</span>' + UB.M.karo(36, rows);
    });
  }

  // Merkheft: alle Merkkästen der Klasse, automatisch auf A4-Seiten verteilt
  function merkheft(topics, fach, klasse) {
    const page = (nr, body) => '<article class="sheet merkheft fach-' + fach + '"><header class="sh-head"><div><div class="sh-kicker">' + UB.FACH[fach] + ' · ' + klasse + '. Klasse</div>' +
      '<h1>Merkheft</h1><div class="sh-meta">Seite ' + nr + ' von %TOTAL%</div></div><img class="sh-img" src="' + IMG(nr === 1 ? 'MiniHoS_Original_Notizbuch' : 'MiniHoS_Erklaeren_Tafel-Idee') + '" alt=""></header>' +
      '<div class="mh-body">' + body + '</div><div class="sh-spacer"></div><footer class="sh-foot"><span>' + (fach === 'vu' ? 'Am Bildschirm üben: chatisthisreal.at/ueben' : 'chatisthisreal.at/uebungsblaetter') + '</span><span>Merkheft ' + klasse + '. Klasse</span></footer></article>';
    const list = topics.filter(t => t.merk);
    const box = (t) => '<section class="mh-box"><h3><img src="' + IMG(t.img) + '" alt="">' + esc(t.title) + '<span class="mh-ok">☐ verstanden</span></h3><div class="mh-in">' + (UB.merkBody ? UB.merkBody(t) : t.merk) + '</div></section>';
    const meas = document.createElement('div');
    meas.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden';
    document.body.appendChild(meas);
    const fits = (blocks) => { meas.innerHTML = page(1, blocks.join('')); return meas.firstChild.offsetHeight <= 1123; };
    // Seiten möglichst voll machen: Passt das nächste Thema nicht mehr, darf ein späteres Thema desselben Bereichs nachrücken.
    const pages = []; let cur = [];
    Object.keys(UB.AREAS).forEach(area => {
      const queue = UB.areaTopics(list, area, klasse).filter(t => UB.areasOf(t, klasse)[0] === area).map(box);   // jedes Thema nur einmal
      let head = '<div class="mh-area">' + esc(UB.areaTitle(area, klasse)) + '</div>';
      while (queue.length) {
        const k = queue.findIndex(b => fits(cur.concat([head + b])));
        if (k < 0) { if (cur.length) { pages.push(cur); cur = []; continue; } cur.push(head + queue.shift()); head = ''; continue; }
        cur.push(head + queue.splice(k, 1)[0]); head = '';
      }
    });
    if (cur.length) pages.push(cur);
    meas.remove();
    return pages.map((p, i) => page(i + 1, p.join(''))).join('').replace(/%TOTAL%/g, pages.length);
  }

  // Vorschau auf die Breite des Fensters verkleinern
  function fitPreview(scroll, scale) {
    const sheet = scale.querySelector('.sheet'); if (!sheet) return;
    scale.style.transform = 'none'; scale.style.height = 'auto';
    const w = sheet.offsetWidth, h = scale.scrollHeight, f = Math.min(1, (scroll.clientWidth - 26) / w);
    scale.style.transform = 'scale(' + f + ')';
    scale.style.width = w + 'px'; scale.style.height = (h * f) + 'px';
    scale.style.marginLeft = Math.max(0, (scroll.clientWidth - 24 - w * f) / 2) + 'px';
  }

  // Teile = [{ html, format }] außerhalb des Bildschirms setzen und einpassen.
  // duplex: Jeder Teil beginnt auf einer Vorderseite, die Rückseite eines Ausschneidebogens bleibt leer (dicht: ohne leere Seiten hintereinander, z. B. Lösungen).
  function set(parts, duplex) {
    const tmp = document.createElement('div'); tmp.style.cssText = 'position:absolute;left:-10000px;top:0';
    parts.forEach(p => { const d = document.createElement('div'); d.innerHTML = p.html; tmp.appendChild(d); });
    document.body.appendChild(tmp);
    [...tmp.children].forEach((d, i) => { if (!parts[i].fertig) finish(d, parts[i].format); });
    let out = '', n = 0; const blank = '<article class="sheet leerseite"></article>', add = (h) => { out += h; n++; };
    [...tmp.children].forEach((d, i) => {
      [...d.querySelectorAll('.sheet')].forEach(s => { const cut = duplex && s.classList.contains('cutsheet'); if (cut && n % 2) add(blank); add(s.outerHTML); if (cut) add(blank); });
      if (duplex && n % 2 && !(parts[i].dicht && parts[i + 1] && parts[i + 1].dicht)) add(blank);
    });
    tmp.remove(); return { html: out, pages: n };
  }
  function print(area, parts, o) {
    const x = set(parts, o && o.duplex), title = document.title; area.innerHTML = x.html;
    if (o && o.name) { document.title = o.name; window.addEventListener('afterprint', () => { document.title = title; }, { once: true }); }   // Dateiname beim Speichern als PDF
    const imgs = Array.from(area.querySelectorAll('img'));
    return Promise.all(imgs.map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))).then(() => window.print());
  }

  UB.blatt = { IMG, build, finish, merkheft, fitPreview, set, print };
})();
