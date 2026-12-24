/* Übungsblatt-Werkstatt (Deutsch, Mathematik, Englisch) – Oberfläche. Blätter bauen, einpassen und drucken: blatt.js.
   VU hat eine eigene Seite für Lehrpersonen: ../vu/ */
(function () {
  'use strict';
  const { esc } = UB, P = UB.blatt;
  const $ = (id) => document.getElementById(id);
  const IMG = P.IMG;
  const BLATT_COUNT = 6;
  const params = new URLSearchParams(location.search);
  const showDrafts = params.has('entwurf') || params.has('lehrer');

  const state = { fach: 'deutsch', klasse: 1, topic: null, level: 1, blatt: 0, variant: null, view: 'blatt', merkheft: false, format: 'blatt' };
  const fachOf = (t) => t.fach || 'deutsch';

  // ------------------------------------------------------------------
  // Adresse: #thema-stufe-blatt  bzw. #thema-stufe-v123456 ; ?klasse=2
  // ------------------------------------------------------------------
  const VU = /^#(?:vu(?:$|-)|merkheft-vu)/;   // alte VU-Links (auch von ausgedruckten Blättern) → VU-Materialien
  function readHash() {
    const mh = location.hash.match(/^#merkheft(?:-(mathe|englisch))?(?:-(\d))?$/);
    if (mh) { state.merkheft = true; state.fach = mh[1] || 'deutsch'; if (mh[2] && +mh[2] >= 1 && +mh[2] <= 4) state.klasse = +mh[2]; return; }
    if (['#mathe', '#deutsch', '#englisch'].includes(location.hash)) { state.fach = location.hash.slice(1); state.topic = null; state.merkheft = false; return; }
    state.merkheft = false;
    const m = location.hash.replace('#', '').match(/^([a-z0-9-]+?)(?:-(\d))?(?:-(\d+|v\d+))?(?:-(domino|memory|trimino))?$/);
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
    let html = list.some(t => t.merk) ? '<button type="button" class="cat-item merkheft' + (state.merkheft ? ' current' : '') + '" data-merkheft="1"><img src="' + IMG('MiniHoS_Original_Notizbuch') + '" alt=""><span><b>Merkheft</b><small>alle Regeln der ' + state.klasse + '. Klasse auf einen Blick</small></span></button>' : '';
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
      const FN = { deutsch: 'Deutsch', mathe: 'Mathematik', englisch: 'Englisch' };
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
    if (state.format !== 'blatt') return [state.variant ? { variant: state.variant } : { blatt: state.blatt || 1 }];
    if (state.variant) { const base = +state.variant; return Array.from({ length: BLATT_COUNT }, (_, i) => ({ variant: String(base + i) })); }
    if (state.blatt) return [{ blatt: state.blatt }];
    return Array.from({ length: BLATT_COUNT }, (_, i) => ({ blatt: i + 1 }));
  }
  const buildAll = (t, solution) => sheetList().map(b => P.build(t, Object.assign({ format: state.format, level: state.level, klasse: state.klasse, solution }, b))).join('');
  const buildMerkheft = () => P.merkheft(visibleTopics(), state.fach, state.klasse);

  // ------------------------------------------------------------------
  // Darstellung
  // ------------------------------------------------------------------
  function render() {
    document.querySelectorAll('#klasseSeg button').forEach(b => b.classList.toggle('active', +b.dataset.klasse === state.klasse));
    document.querySelectorAll('#fachSeg button').forEach(b => b.classList.toggle('active', b.dataset.fach === state.fach));
    ['deutsch', 'mathe', 'englisch'].forEach(f => document.body.classList.toggle('subject-' + f, state.fach === f));
    const fb = $('fachBadge'); if (fb) { fb.textContent = UB.FACH[state.fach]; fb.className = 'badge-main is-' + state.fach; }
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === state.view));
    // Einzelblatt (aus einem Link) oder neue Varianten: zurück zu den sechs Standardblättern
    const single = state.format === 'blatt' && (state.blatt || state.variant);
    $('blattBtns').innerHTML = single ? '<button type="button" class="hos-btn small soft" id="allBtn">alle ' + BLATT_COUNT + ' Blätter</button>' : '';
    if (single) $('allBtn').addEventListener('click', () => { state.blatt = 0; state.variant = null; render(); });
    renderCatalog();
    // Dieselben Aufgaben am Bildschirm (portal/modules/ueben)
    const ot = !state.merkheft && UB.topics.find(x => x.id === state.topic), nr = state.variant ? 'v' + state.variant : state.blatt || 1;
    $('onlineBtn').href = !ot ? '/ueben/#' + state.fach : ot.area === 'ikm' ? '/portal/modules/ikm-training/#' + state.fach : '/ueben/#' + ot.id + (state.format === 'blatt' ? '-' + state.level + '-' + nr : '');
    $('onlineBtn').style.display = ot && /^m-(?:dreieck|viereck)konstruktion$/.test(ot.id) ? 'none' : '';

    if (state.merkheft) {
      ['printSolBtn', 'poolBtn', 'variantBtn'].forEach(id => { $(id).disabled = true; });
      ['printBtn', 'linkBtn'].forEach(id => { $(id).disabled = false; });
      $('printBtn').textContent = 'Merkheft drucken'; $('printSolBtn').textContent = 'Lösung drucken';
      $('previewScale').innerHTML = buildMerkheft();
      const n = $('previewScale').querySelectorAll('.sheet').length;
      $('sheetInfo').textContent = 'Merkheft · ' + state.klasse + '. Klasse · ' + n + (n === 1 ? ' Seite' : ' Seiten');
      document.querySelector('[data-view="blatt"]').textContent = 'Merkheft'; $('formatSeg').querySelectorAll('button').forEach(b => { b.hidden = true; });
      setMsg('Alle Regeln der ' + state.klasse + '. Klasse. Drucke das Merkheft aus und hake ab, was du verstanden hast.', '');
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
    if (state.format !== 'blatt' && !av[state.format]) state.format = 'blatt';
    document.querySelectorAll('#formatSeg button').forEach(b => { const f = b.dataset.format, off = f !== 'blatt' && !av[f]; b.hidden = false; b.classList.toggle('off', off); b.setAttribute('aria-disabled', off ? 'true' : 'false'); b.classList.toggle('active', f === state.format); b.title = off ? 'Für dieses Thema und diese Stufe nicht möglich' : ''; });
    const cardsMode = state.format !== 'blatt';
    document.querySelector('[data-view="blatt"]').textContent = cardsMode ? 'Karten' : 'Übungsblatt';
    const n = sheetList().length;
    $('printBtn').textContent = cardsMode ? 'Karten drucken' : n > 1 ? n + ' Blätter drucken' : 'Blatt drucken';
    $('printSolBtn').textContent = !cardsMode && n > 1 ? n + ' Lösungen drucken' : 'Lösung drucken';
    $('previewScale').innerHTML = buildAll(t, state.view === 'loesung');
    $('previewScale').style.transform = 'none'; P.finish($('previewScale'), state.format);
    $('sheetInfo').textContent = t.title + ' · ' + UB.LEVEL_NAMES[state.level] + ' · ' + (cardsMode ? UB.cards.FORMATS[state.format].label + ' · ' : '') + (cardsMode ? (state.variant ? 'Zusatzset ' + state.variant : 'Set ' + (state.blatt || 1)) : state.variant ? n + ' neue Blätter' : state.blatt ? 'Blatt ' + state.blatt : 'Blatt 1–' + n);
    setMsg(t.review ? 'Entwurf: Dieses Thema ist noch nicht freigegeben. Bitte in der Lehrer-Ansicht prüfen.' : cardsMode ? 'In 100 % drucken (am besten auf dickeres Papier) und entlang der Strichlinien ausschneiden. Die Lösung dient zur Selbstkontrolle.' :
      (n > 1 ? n + ' verschiedene Blätter zum selben Thema – alle werden zusammen gedruckt. Jedes hat unten einen eigenen Code.' : 'Tipp: Erst selbst lösen, dann mit der Lösung vergleichen.'), t.review ? 'warn' : '');
    writeHash();
    fitPreview();
  }
  function setMsg(text, kind) { const el = $('msg'); el.className = 'hos-feedback' + (kind ? ' ' + kind : ''); el.textContent = text; }

  const fitPreview = () => P.fitPreview($('previewScroll'), $('previewScale'));
  window.addEventListener('resize', fitPreview);

  // ------------------------------------------------------------------
  // Druck, Link, Lehrer-Ansicht
  // ------------------------------------------------------------------
  function doPrint(solution) {
    const t = UB.topics.find(x => x.id === state.topic);
    if (!state.merkheft && !t) return;
    P.print($('printArea'), [state.merkheft ? { html: buildMerkheft(), fertig: true } : { html: buildAll(t, solution), format: state.format }]);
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
      const name = UB.cards.FORMATS[b.dataset.format].label;
      setMsg(name + ' gibt es für „' + t.title + '“ auf ' + UB.LEVEL_NAMES[state.level] + ' nicht: Die Aufgaben sind dafür zu lang oder haben zu wenige verschiedene Antworten.' + (b.dataset.format === 'trimino' ? ' Probiere eine andere Stufe oder Domino/Memory.' : ''), 'warn');
      return;
    }
    state.format = b.dataset.format; render();
  }));
  $('variantBtn').addEventListener('click', () => { state.variant = String(6 * (16667 + Math.floor(Math.random() * 149990))); state.blatt = 0; state.view = 'blatt'; render(); });
  window.addEventListener('hashchange', () => { if (VU.test(location.hash)) return location.replace('/vu/' + location.hash); UBTTS.stop(); readHash(); render(); });

  // Hörtexte (iKM PLUS Englisch): Vorlesen mit der Sprachausgabe des Browsers (tts.js)
  UBTTS.bind(() => setMsg('Dieser Browser kann keine Texte vorlesen. Bitte den Hörtext aus der Lösung vorlesen.', 'warn'));

  readHash();
  render();
})();
