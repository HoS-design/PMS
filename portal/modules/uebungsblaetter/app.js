/* Übungsblatt-Werkstatt – Oberfläche, Vorschau, Druck */
(function () {
  'use strict';
  const { esc } = UB;
  const $ = (id) => document.getElementById(id);
  const IMG = (name) => '/assets/minihos/' + name + '.webp?v=2';
  const BLATT_COUNT = 6;
  const params = new URLSearchParams(location.search);
  const showDrafts = params.has('entwurf') || params.has('lehrer');

  const state = { fach: 'deutsch', klasse: 1, topic: null, level: 1, blatt: 0, variant: null, view: 'blatt', merkheft: false, format: 'blatt' };
  const fachOf = (t) => t.fach || 'deutsch';

  // ------------------------------------------------------------------
  // Adresse: #thema-stufe-blatt  bzw. #thema-stufe-v123456 ; ?klasse=2
  // ------------------------------------------------------------------
  function readHash() {
    const mh = location.hash.match(/^#merkheft(?:-(mathe|englisch|vu))?(?:-(\d))?$/);
    if (mh) { state.merkheft = true; state.fach = mh[1] || 'deutsch'; if (mh[2] && +mh[2] >= 1 && +mh[2] <= 4) state.klasse = +mh[2]; return; }
    if (['#mathe', '#deutsch', '#englisch', '#vu'].includes(location.hash)) { state.fach = location.hash.slice(1); state.topic = null; state.merkheft = false; return; }
    state.merkheft = false;
    const m = location.hash.replace('#', '').match(/^([a-z0-9-]+?)(?:-(\d))?(?:-(\d+|v\d+))?(?:-(domino|memory|trimino|info|lesen|lzk))?$/);
    if (!m) return;
    const t = UB.topics.find(x => x.id === m[1]);
    if (!t || (t.review && !showDrafts)) return;
    state.topic = t.id;
    state.fach = fachOf(t);
    if (m[2] && +m[2] >= 1 && +m[2] <= 4) state.level = +m[2];
    state.format = m[4] || 'blatt';
    state.blatt = 0; state.variant = null;
    if (m[3]) {
      if (m[3].startsWith('v')) state.variant = m[3].slice(1);
      else if (+m[3] >= 1 && +m[3] <= BLATT_COUNT) state.blatt = +m[3];
    }
    const k = +(params.get('klasse') || 0);
    state.klasse = t.klassen.includes(k) ? k : t.klassen[0];
  }
  function writeHash() {
    if (state.merkheft) { history.replaceState(null, '', location.pathname + (showDrafts ? '?entwurf=1' : '') + '#merkheft-' + (state.fach !== 'deutsch' ? state.fach + '-' : '') + state.klasse); return; }
    if (!state.topic) return;
    const nr = state.variant ? '-v' + state.variant : state.blatt ? '-' + state.blatt : '';
    const h = '#' + state.topic + '-' + state.level + nr + (state.format !== 'blatt' ? '-' + state.format : '');
    history.replaceState(null, '', location.pathname + (showDrafts ? '?entwurf=1' : '') + h);
  }
  const shareUrl = () => location.origin + '/uebungsblaetter/' + (showDrafts ? '?entwurf=1' : '') + location.hash;

  // ------------------------------------------------------------------
  // Katalog
  // ------------------------------------------------------------------
  function visibleTopics() {
    const list = UB.topics.filter(t => fachOf(t) === state.fach && t.klassen.includes(state.klasse) && (!t.review || showDrafts));
    // Eigene Reihenfolge für eine Klasse (z. B. wie im Schulbuch); nicht aufgeführte Themen bleiben dahinter
    const ord = UB.ORDER && UB.ORDER[state.fach + '-' + state.klasse];
    if (!ord) return list;
    const pos = (t) => { const i = ord.indexOf(t.id); return i < 0 ? ord.length + list.indexOf(t) : i; };
    return list.slice().sort((x, y) => pos(x) - pos(y));
  }
  function renderCatalog() {
    const list = visibleTopics();
    let html = list.some(t => t.merk) ? '<button type="button" class="cat-item merkheft' + (state.merkheft ? ' current' : '') + '" data-merkheft="1"><img src="' + IMG('MiniHoS_Original_Notizbuch') + '" alt=""><span><b>Merkheft</b><small>' + (state.fach === 'vu' ? 'das Wichtigste' : 'alle Regeln') + ' der ' + state.klasse + '. Klasse auf einen Blick</small></span></button>' : '';
    Object.keys(UB.AREAS).forEach(area => {
      const ts = list.filter(t => t.area === area);
      if (!ts.length) return;
      html += '<div class="cat-area">' + esc(UB.AREAS[area]) + '</div>';
      html += ts.map(t => '<button type="button" class="cat-item' + (t.id === state.topic ? ' current' : '') + '" data-topic="' + t.id + '">' +
        '<img src="' + IMG(t.img) + '" alt="" loading="lazy"><span><b>' + esc(t.title) + '</b><small>' + (t.klassen.length < 2 ? t.klassen[0] + '.' : t.klassen[t.klassen.length - 1] - t.klassen[0] === t.klassen.length - 1 ? t.klassen[0] + '.–' + t.klassen[t.klassen.length - 1] + '.' : t.klassen.join('. und ') + '.') + ' Klasse' +
        (t.review ? ' · <span class="draft">Entwurf</span>' : '') + '</small></span></button>').join('');
    });
    if (!list.length) html = '<p class="cat-empty">Für die ' + state.klasse + '. Klasse kommen bald Themen dazu.</p>';
    const q = ($('catSearch') && $('catSearch').value) || '';
    $('catalog').innerHTML = '<input type="search" class="cat-search" id="catSearch" placeholder="Thema suchen …" aria-label="Thema suchen">' + html + '<div id="catOther"></div>';
    const inp = $('catSearch');
    inp.value = q;
    const filter = () => {
      const v = inp.value.trim().toLowerCase();
      $('catalog').querySelectorAll('[data-topic]').forEach(btn => {
        const t = UB.topics.find(x => x.id === btn.dataset.topic);
        btn.hidden = !!v && !(t.title + ' ' + t.id + ' ' + (t.merk || '')).toLowerCase().includes(v);
      });
      $('catalog').querySelectorAll('.cat-area').forEach(h => {
        let n = h.nextElementSibling, any = false;
        while (n && !n.classList.contains('cat-area')) { if (n.dataset.topic && !n.hidden) any = true; n = n.nextElementSibling; }
        h.hidden = !any;
      });
      // Treffer aus anderen Klassen und Fächern (nur im Titel gesucht): ein Klick wechselt dorthin
      const FN = { deutsch: 'Deutsch', mathe: 'Mathematik', englisch: 'Englisch', vu: 'VU' };
      const other = v.length < 3 ? [] : UB.topics.filter(t => (!t.review || showDrafts) && !list.includes(t) && (t.title + ' ' + t.id).toLowerCase().includes(v)).slice(0, 12);
      $('catOther').innerHTML = other.length ? '<div class="cat-area">Andere Klassen und Fächer</div>' + other.map(t => '<button type="button" class="cat-item" data-other="' + t.id + '"><img src="' + IMG(t.img) + '" alt=""><span><b>' + esc(t.title) + '</b><small>' + FN[fachOf(t)] + ' · ' + t.klassen.map(k => k + '.').join(', ') + ' Klasse</small></span></button>').join('')
        : v && !$('catalog').querySelector('[data-topic]:not([hidden])') ? '<p class="cat-empty">Kein Thema gefunden.</p>' : '';
      $('catOther').querySelectorAll('[data-other]').forEach(b => b.addEventListener('click', () => {
        const t = UB.topics.find(x => x.id === b.dataset.other);
        state.fach = fachOf(t); if (!t.klassen.includes(state.klasse)) state.klasse = t.klassen[0];
        state.topic = t.id; state.blatt = 0; state.variant = null; state.merkheft = false; inp.value = ''; render();
      }));
    };
    inp.addEventListener('input', filter);
    if (q) filter();
    $('catalog').querySelectorAll('[data-topic]').forEach(b => b.addEventListener('click', () => {
      state.topic = b.dataset.topic; state.blatt = 0; state.variant = null; state.merkheft = false; render();
    }));
    const mb = $('catalog').querySelector('[data-merkheft]');
    if (mb) mb.addEventListener('click', () => { state.merkheft = true; render(); });
  }

  // ------------------------------------------------------------------
  // Blatt bauen
  // ------------------------------------------------------------------
  // Welche Blätter werden gezeigt und gedruckt? Standard: alle sechs Blätter eines Themas.
  // Ein Link mit Nummer (#thema-2-3) zeigt nur dieses eine Blatt; „Neue Blätter“ erzeugt sechs neue Varianten.
  function sheetList() {
    // VU: Infoblatt (eines je Thema), LZK (Gruppe A und B)
    if (state.format === 'info') return [{ blatt: 1 }];
    if (state.format === 'lesen') return [state.variant ? { variant: state.variant } : { blatt: 1 }];
    if (state.format === 'lzk') return state.variant ? [{ variant: state.variant }, { variant: String(+state.variant + 1) }] : [{ blatt: 1 }, { blatt: 2 }];
    if (state.format !== 'blatt') return [state.variant ? { variant: state.variant } : { blatt: state.blatt || 1 }];
    if (state.variant) { const base = +state.variant; return Array.from({ length: BLATT_COUNT }, (_, i) => ({ variant: String(base + i) })); }
    if (state.blatt) return [{ blatt: state.blatt }];
    return Array.from({ length: BLATT_COUNT }, (_, i) => ({ blatt: i + 1 }));
  }
  function seedText(b) {
    return state.topic + '|' + state.level + '|' + (b.variant ? 'v' + b.variant : 'b' + b.blatt);
  }
  function buildAll(t, solution) { return sheetList().map(b => buildSheet(t, solution, b)).join(''); }
  function buildSheet(t, solution, b) {
    const code = state.topic + '-' + state.level + '-' + (b.variant ? 'v' + b.variant : b.blatt) + (state.format !== 'blatt' ? '-' + state.format : '');
    const blattLabel = (b.variant ? 'Zusatzblatt ' + b.variant : 'Blatt ' + b.blatt) + (t.sheetName ? ' · ' + t.sheetName(b.variant ? +b.variant : b.blatt - 1) : '');
    if (/^(?:info|lesen|lzk)$/.test(state.format)) return t.special(state.format, { level: state.level, seed: seedText(b), nr: b.variant ? +b.variant : b.blatt - 1, solution, code, klasse: state.klasse, img: IMG });
    if (state.format !== 'blatt') return UB.cards.build(t, { format: state.format, level: state.level, klasse: state.klasse, fach: fachOf(t), seed: seedText(b), solution, code, meta: (b.variant ? 'Zusatzset ' + b.variant : 'Set ' + b.blatt) });
    const rng = UB.makeRng(seedText(b));
    // solOnly: Baustein nur in der Lösung (z. B. Hörtexte zum Vorlesen)
    const tasks = t.build(state.level, rng).filter(x => solution || !x.solOnly);
    const img = solution ? 'MiniHoS_Lob_Pokal' : t.img;
    // Aufgaben mit newPage beginnen eine neue A4-Seite (z. B. Lesetext auf Seite 1, Fragen auf Seite 2)
    const pages = [[]];
    // Ausschneidebogen (cut): eigene Seite ohne Namenszeile und Selbsteinschätzung, nur auf dem Blatt (nicht in der Lösung)
    tasks.filter(x => !(solution && x.cut)).forEach(task => { if (task.newPage && pages[pages.length - 1].length) pages.push([]); pages[pages.length - 1].push(task); });
    const isCut = (l) => !!l[0] && l[0].cut, lastTask = pages.reduce((a, l, i) => isCut(l) ? a : i, 0);
    let nr = 0;
    return pages.map((list, pi) => {
      const last = pi === lastTask, cut = isCut(list);
      const meta = blattLabel + (pages.length > 1 ? ' · Seite ' + (pi + 1) + ' von ' + pages.length : '');
      let html = '<article class="sheet fach-' + fachOf(t) + (solution ? ' solution' : '') + (cut ? ' cutsheet' : '') + '">' +
        '<header class="sh-head"><div><div class="sh-kicker">' + UB.FACH[fachOf(t)] + ' · ' + state.klasse + '. Klasse</div>' +
        '<h1>' + esc(t.title) + '</h1><div class="sh-meta">' + esc(meta) + '</div></div>' +
        '<img class="sh-img" src="' + IMG(img) + '" alt=""></header>';
      if (!solution && !cut) html += t.lang === 'en' ? '<div class="sh-name"><span>Name:</span><span class="short">Class:</span><span class="short">Date:</span></div>' : '<div class="sh-name"><span>Name:</span><span class="short">Klasse:</span><span class="short">Datum:</span></div>';
      list.forEach((task) => {
        // plain: Baustein ohne Nummer und Überschrift (z. B. der Lesetext über den Aufgaben)
        if (task.plain) { html += '<section class="task plain">' + (solution ? task.sol : task.body) + '</section>'; return; }
        html += '<section class="task"><h3><span class="nr">' + (++nr) + '</span>' + esc(task.title) + '</h3>' +
          (task.instr ? '<p class="instr">' + esc(task.instr) + '</p>' : '') + (solution ? task.sol : task.body) + '</section>';
      });
      html += '<div class="sh-spacer"></div>';
      if (!solution && last) {
        html += '<div class="sh-ichkann"><b>Das kannst du jetzt – kreuze an:</b><table>' +
          t.levels[state.level].ichkann.map(s => '<tr><td>' + esc(s) + '</td><td class="self">☐ sicher&nbsp; ☐ fast&nbsp; ☐ noch nicht</td></tr>').join('') + '</table></div>';
      }
      html += '<footer class="sh-foot"><span>chatisthisreal.at/uebungsblaetter' + (solution || t.area === 'ikm' || /konstruktion$/.test(t.id) ? '' : ' · am Bildschirm üben: chatisthisreal.at/ueben') + '</span><span>Code: ' + esc(code) + (pages.length > 1 ? ' · ' + (pi + 1) + '/' + pages.length : '') + '</span></footer></article>';
      return html;
    }).join('');
  }

  // Nach dem Setzen (Element muss sichtbar oder außerhalb des Bildschirms liegen):
  // 1. Kein Blatt darf über eine A4-Seite laufen – notfalls werden die Abstände etwas enger.
  // 2. Mathe-Blätter bekommen im freien Rest der Seite Rechenkästchen (nur auf dem Blatt, nicht in der Lösung).
  const A4 = 1123, MM = 96 / 25.4;
  function finishSheets(root) {
    root.querySelectorAll('.sheet').forEach(s => {
      ['tight', 'tighter'].forEach(c => { if (s.offsetHeight > A4 + 1) s.classList.add(c); });
      if (!s.classList.contains('fach-mathe') || s.classList.contains('solution') || s.classList.contains('merkheft')) return;
      const sp = s.querySelector('.sh-spacer'); if (!sp || sp.firstChild) return;
      const rows = Math.floor((sp.offsetHeight / MM - 9.5) / 5); if (rows < 4) return;
      sp.classList.add('rechenplatz');
      sp.innerHTML = '<span>Platz zum Rechnen</span>' + UB.M.karo(36, rows);
    });
  }

  // ------------------------------------------------------------------
  // Merkheft: alle Merkkästen der Klasse, automatisch auf A4-Seiten verteilt
  // ------------------------------------------------------------------
  function merkPage(nr, body) {
    return '<article class="sheet merkheft fach-' + state.fach + '"><header class="sh-head"><div><div class="sh-kicker">' + UB.FACH[state.fach] + ' · ' + state.klasse + '. Klasse</div>' +
      '<h1>Merkheft</h1><div class="sh-meta">Seite ' + nr + ' von %TOTAL%</div></div><img class="sh-img" src="' + IMG(nr === 1 ? 'MiniHoS_Original_Notizbuch' : 'MiniHoS_Erklaeren_Tafel-Idee') + '" alt=""></header>' +
      '<div class="mh-body">' + body + '</div><div class="sh-spacer"></div><footer class="sh-foot"><span>chatisthisreal.at/uebungsblaetter</span><span>Merkheft ' + state.klasse + '. Klasse</span></footer></article>';
  }
  function buildMerkheft() {
    const list = visibleTopics().filter(t => t.merk);
    const box = (t) => '<section class="mh-box"><h3><img src="' + IMG(t.img) + '" alt="">' + esc(t.title) + '<span class="mh-ok">☐ verstanden</span></h3><div class="mh-in">' + (UB.merkBody ? UB.merkBody(t) : t.merk) + '</div></section>';
    const meas = document.createElement('div');
    meas.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden';
    document.body.appendChild(meas);
    const fits = (blocks) => { meas.innerHTML = merkPage(1, blocks.join('')); return meas.firstChild.offsetHeight <= 1123; };
    // Seiten möglichst voll machen: Passt das nächste Thema nicht mehr, darf ein späteres Thema desselben Bereichs nachrücken.
    const pages = []; let cur = [];
    Object.keys(UB.AREAS).forEach(area => {
      const queue = list.filter(t => t.area === area).map(box);
      let head = '<div class="mh-area">' + esc(UB.AREAS[area]) + '</div>';
      while (queue.length) {
        const k = queue.findIndex(b => fits(cur.concat([head + b])));
        if (k < 0) { if (cur.length) { pages.push(cur); cur = []; continue; } cur.push(head + queue.shift()); head = ''; continue; }
        cur.push(head + queue.splice(k, 1)[0]); head = '';
      }
    });
    if (cur.length) pages.push(cur);
    meas.remove();
    return pages.map((p, i) => merkPage(i + 1, p.join(''))).join('').replace(/%TOTAL%/g, pages.length);
  }

  // ------------------------------------------------------------------
  // Darstellung
  // ------------------------------------------------------------------
  function render() {
    document.querySelectorAll('#klasseSeg button').forEach(b => b.classList.toggle('active', +b.dataset.klasse === state.klasse));
    document.querySelectorAll('#fachSeg button').forEach(b => b.classList.toggle('active', b.dataset.fach === state.fach));
    ['deutsch', 'mathe', 'englisch', 'vu'].forEach(f => document.body.classList.toggle('subject-' + f, state.fach === f));
    const fb = $('fachBadge'); if (fb) { fb.textContent = UB.FACH[state.fach]; fb.className = 'badge-main is-' + state.fach; }
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === state.view));
    // Einzelblatt (aus einem Link) oder neue Varianten: zurück zu den sechs Standardblättern
    const single = state.format === 'blatt' && (state.blatt || state.variant);
    $('blattBtns').innerHTML = single ? '<button type="button" class="hos-btn small soft" id="allBtn">alle ' + BLATT_COUNT + ' Blätter</button>' : '';
    if (single) $('allBtn').addEventListener('click', () => { state.blatt = 0; state.variant = null; render(); });
    renderCatalog();
    // Dieselben Aufgaben am Bildschirm (portal/modules/ueben)
    const ot = !state.merkheft && UB.topics.find(x => x.id === state.topic), nr = state.variant ? 'v' + state.variant : state.blatt || 1;
    $('onlineBtn').href = !ot ? '/ueben/#' + state.fach : ot.area === 'ikm' ? '/portal/modules/ikm-training/#' + state.fach : '/ueben/#' + ot.id + (state.format === 'blatt' ? '-' + state.level + '-' + nr : state.format === 'lesen' ? '-' + state.level + '-lesen' : '');
    $('onlineBtn').style.display = ot && /^m-(?:dreieck|viereck)konstruktion$/.test(ot.id) ? 'none' : '';

    if (state.merkheft) {
      ['printSolBtn', 'poolBtn', 'variantBtn'].forEach(id => { $(id).disabled = true; });
      ['printBtn', 'linkBtn'].forEach(id => { $(id).disabled = false; });
      $('printBtn').textContent = 'Merkheft drucken'; $('printSolBtn').textContent = 'Lösung drucken';
      $('previewScale').innerHTML = buildMerkheft();
      const n = $('previewScale').querySelectorAll('.sheet').length;
      $('sheetInfo').textContent = 'Merkheft · ' + state.klasse + '. Klasse · ' + n + (n === 1 ? ' Seite' : ' Seiten');
      document.querySelector('[data-view="blatt"]').textContent = 'Merkheft'; $('formatSeg').querySelectorAll('button').forEach(b => { b.hidden = true; });
      setMsg((state.fach === 'vu' ? 'Das Wichtigste' : 'Alle Regeln') + ' der ' + state.klasse + '. Klasse. Drucke das Merkheft aus und hake ab, was du verstanden hast.', '');
      writeHash();
      fitPreview();
      return;
    }
    const t = UB.topics.find(x => x.id === state.topic);
    const hasTopic = !!t && t.klassen.includes(state.klasse);
    // Stufe 4 (Profi) gibt es nicht bei jedem Thema: dann auf die höchste vorhandene Stufe zurückfallen
    if (hasTopic && !t.levels[state.level]) state.level = Math.max(...Object.keys(t.levels).map(Number));
    document.querySelectorAll('#levelSeg button').forEach(b => { const off = hasTopic && !t.levels[+b.dataset.level]; b.classList.toggle('off', off); b.title = off ? 'Für dieses Thema gibt es diese Stufe (noch) nicht' : ''; b.classList.toggle('active', +b.dataset.level === state.level); });
    ['printBtn', 'printSolBtn', 'linkBtn', 'poolBtn', 'variantBtn'].forEach(id => { $(id).disabled = !hasTopic; });
    if (!hasTopic) {
      $('previewScale').innerHTML = '';
      $('sheetInfo').textContent = '';
      setMsg('Wähle links ein Thema, dann Stufe und Blatt.', '');
      return;
    }
    const av = UB.cards.available(t, state.level);
    av.info = av.lzk = !!t.special; av.lesen = !!t.lesen && t.lesen();
    if (state.format !== 'blatt' && !av[state.format]) state.format = 'blatt';
    document.querySelectorAll('#formatSeg button').forEach(b => { const f = b.dataset.format, off = f !== 'blatt' && !av[f]; b.hidden = /^(?:info|lesen|lzk)$/.test(f) && !t.special; b.classList.toggle('off', off); b.setAttribute('aria-disabled', off ? 'true' : 'false'); b.classList.toggle('active', f === state.format); b.title = off ? 'Für dieses Thema und diese Stufe nicht möglich' : ''; });
    const special = /^(?:info|lesen|lzk)$/.test(state.format), lesen = state.format === 'lesen', cardsMode = state.format !== 'blatt' && !special;
    document.querySelector('[data-view="blatt"]').textContent = cardsMode ? 'Karten' : state.format === 'info' ? 'Infoblatt' : lesen ? 'Leseblatt' : state.format === 'lzk' ? 'LZK' : 'Übungsblatt';
    document.querySelector('[data-view="loesung"]').textContent = state.format === 'info' ? 'Unterrichtsablauf' : 'Lösung';
    const n = sheetList().length;
    $('printBtn').textContent = state.format === 'info' ? 'Infoblatt drucken' : lesen ? 'Leseblatt drucken' : state.format === 'lzk' ? 'LZK A und B drucken' : cardsMode ? 'Karten drucken' : n > 1 ? n + ' Blätter drucken' : 'Blatt drucken';
    $('printSolBtn').textContent = state.format === 'info' ? 'Ablauf drucken' : state.format === 'lzk' ? 'Lösung drucken' : !cardsMode && n > 1 ? n + ' Lösungen drucken' : 'Lösung drucken';
    $('previewScale').innerHTML = buildAll(t, state.view === 'loesung');
    if (cardsMode) UB.cards.fit($('previewScale'));
    else { $('previewScale').style.transform = 'none'; finishSheets($('previewScale')); }
    $('sheetInfo').textContent = t.title + ' · ' + UB.LEVEL_NAMES[state.level] + ' · ' + (cardsMode ? UB.cards.FORMATS[state.format].label + ' · ' : '') + (special ? (state.format === 'info' ? 'Infoblatt' : lesen ? 'Leseblatt „' + UB.vuLese.title(t.id) + '“ (' + UB.vuLese.art(t.id) + ')' : 'LZK Gruppe A und B') : cardsMode ? (state.variant ? 'Zusatzset ' + state.variant : 'Set ' + (state.blatt || 1)) : state.variant ? n + ' neue Blätter' : state.blatt ? 'Blatt ' + state.blatt : 'Blatt 1–' + n);
    setMsg(t.review ? 'Entwurf: Dieses Thema ist noch nicht freigegeben. Bitte in der Lehrer-Ansicht prüfen.' : state.format === 'info' ? 'Zum Erarbeiten des Themas und fürs Epochenbuch. „Unterrichtsablauf“ zeigt einen Vorschlag für die Stunden.' : lesen ? 'Lesekompetenz wie bei der iKM PLUS: ein Text und Aufgaben zum Finden, Verstehen und Beurteilen. Höhere Stufen haben einen längeren Text. Beidseitig drucken. „Neue Blätter“ stellt andere Fragen zum selben Text.' : state.format === 'lzk' ? 'Zwei Gruppen mit verschiedenen Aufgaben. Die Punkte stehen nur auf der Lösung. „Neue Blätter“ erzeugt eine neue LZK.' : cardsMode ? 'In 100 % drucken (am besten auf dickeres Papier) und entlang der Strichlinien ausschneiden. Die Lösung dient zur Selbstkontrolle.' :
      (n > 1 && t.fach === 'vu' ? 'Sechs Blätter mit sechs Methoden, auch als Stationen verwendbar.' + (t.still ? '' : ' Blatt 3 hat einen Ausschneidebogen: einseitig drucken.') : n > 1 ? n + ' verschiedene Blätter zum selben Thema – alle werden zusammen gedruckt. Jedes hat unten einen eigenen Code.' : 'Tipp: Erst selbst lösen, dann mit der Lösung vergleichen.'), t.review ? 'warn' : '');
    writeHash();
    fitPreview();
  }
  function setMsg(text, kind) { const el = $('msg'); el.className = 'hos-feedback' + (kind ? ' ' + kind : ''); el.textContent = text; }

  function fitPreview() {
    const scroll = $('previewScroll'), scale = $('previewScale');
    const sheet = scale.querySelector('.sheet');
    if (!sheet) return;
    scale.style.transform = 'none';
    scale.style.height = 'auto';
    const w = sheet.offsetWidth, h = scale.scrollHeight;
    const f = Math.min(1, (scroll.clientWidth - 26) / w);
    scale.style.transform = 'scale(' + f + ')';
    scale.style.width = w + 'px';
    scale.style.height = (h * f) + 'px';
    scale.style.marginLeft = Math.max(0, (scroll.clientWidth - 24 - w * f) / 2) + 'px';
  }
  window.addEventListener('resize', fitPreview);

  // ------------------------------------------------------------------
  // Druck, Link, Lehrer-Ansicht
  // ------------------------------------------------------------------
  function doPrint(solution) {
    const t = UB.topics.find(x => x.id === state.topic);
    if (state.merkheft) $('printArea').innerHTML = buildMerkheft();
    else if (!t) return;
    else {
      // Erst sichtbar (außerhalb des Bildschirms) setzen und anpassen, dann drucken
      const tmp = document.createElement('div'); tmp.style.cssText = 'position:absolute;left:-10000px;top:0';
      tmp.innerHTML = buildAll(t, solution); document.body.appendChild(tmp);
      if (!/^(?:blatt|info|lesen|lzk)$/.test(state.format)) UB.cards.fit(tmp); else finishSheets(tmp);
      $('printArea').innerHTML = tmp.innerHTML; tmp.remove();
    }
    const imgs = Array.from($('printArea').querySelectorAll('img'));
    Promise.all(imgs.map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r; }))).then(() => window.print());
  }
  $('printBtn').addEventListener('click', () => doPrint(false));
  $('printSolBtn').addEventListener('click', () => doPrint(true));

  $('linkBtn').addEventListener('click', () => {
    const url = shareUrl();
    const done = () => setMsg('Link kopiert: ' + url, 'good');
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => setMsg('Link: ' + url, ''));
    else setMsg('Link: ' + url, '');
  });

  $('poolBtn').addEventListener('click', () => {
    const t = UB.topics.find(x => x.id === state.topic);
    if (!t) return;
    $('poolTitle').textContent = 'Lehrer-Ansicht: ' + t.title + (t.review ? ' (Entwurf)' : '');
    $('poolBody').innerHTML = '<p class="hos-muted">Alle Sätze und Wörter, aus denen die Blätter zusammengesetzt werden, mit Lösungen.</p><div class="sheet" style="width:auto;min-height:0;padding:0">' + t.pool() + '</div>';
    $('poolDialog').showModal();
  });
  $('poolClose').addEventListener('click', () => $('poolDialog').close());

  // ------------------------------------------------------------------
  // Steuerung
  // ------------------------------------------------------------------
  document.querySelectorAll('#klasseSeg button').forEach(b => b.addEventListener('click', () => {
    state.klasse = +b.dataset.klasse;
    const t = UB.topics.find(x => x.id === state.topic);
    if (!state.merkheft && (!t || !t.klassen.includes(state.klasse))) { state.topic = null; history.replaceState(null, '', location.pathname + location.search); }
    render();
  }));
  document.querySelectorAll('#levelSeg button').forEach(b => b.addEventListener('click', () => { if (b.classList.contains('off')) { setMsg('Die Profi-Stufe gibt es für dieses Thema noch nicht.', 'warn'); return; } state.level = +b.dataset.level; state.merkheft = false; render(); }));
  document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { state.view = b.dataset.view; render(); }));
  document.querySelectorAll('#fachSeg button').forEach(b => b.addEventListener('click', () => {
    if (state.fach === b.dataset.fach) return;
    state.fach = b.dataset.fach; state.topic = null; state.merkheft = false;
    history.replaceState(null, '', location.pathname + (showDrafts ? '?entwurf=1' : '') + '#' + state.fach);
    render();
  }));
  document.querySelectorAll('#formatSeg button').forEach(b => b.addEventListener('click', () => {
    const t = UB.topics.find(x => x.id === state.topic);
    if (!t || state.merkheft) { setMsg('Wähle zuerst links ein Thema, dann das Format.', 'warn'); return; }
    if (b.classList.contains('off')) {
      if (!UB.cards.FORMATS[b.dataset.format]) { setMsg('Zu „' + t.title + '“ gibt es noch kein Leseblatt.', 'warn'); return; }
      const name = UB.cards.FORMATS[b.dataset.format].label;
      setMsg(name + ' gibt es für „' + t.title + '“ auf ' + UB.LEVEL_NAMES[state.level] + ' nicht: Die Aufgaben sind dafür zu lang oder haben zu wenige verschiedene Antworten.' + (b.dataset.format === 'trimino' ? ' Probiere eine andere Stufe oder Domino/Memory.' : ''), 'warn');
      return;
    }
    state.format = b.dataset.format; render();
  }));
  $('variantBtn').addEventListener('click', () => { state.variant = String(6 * (16667 + Math.floor(Math.random() * 149990))); state.blatt = 0; state.view = 'blatt'; render(); });
  window.addEventListener('hashchange', () => { UBTTS.stop(); readHash(); render(); });

  // Hörtexte (iKM PLUS Englisch): Vorlesen mit der Sprachausgabe des Browsers (tts.js)
  UBTTS.bind(() => setMsg('Dieser Browser kann keine Texte vorlesen. Bitte den Hörtext aus der Lösung vorlesen.', 'warn'));

  readHash();
  render();
})();
