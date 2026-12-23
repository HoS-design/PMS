/* =====================================================================
   Üben am Bildschirm – macht Aufgaben des Übungsblatt-Generators bedienbar.
   UB.online.convert(task, topic) baut aus Aufgabe (body) und Lösung (sol) – beide haben denselben Aufbau –
   eine Aufgabe mit Eingabefeldern, Knöpfen usw. und liefert die Antwortstellen (slots) samt Prüfung.
   Neue Themen brauchen dafür nichts Eigenes, solange sie die üblichen Bausteine verwenden.

   Ergebnis: { el, slots, kind: 'task' | 'info' | 'print', how: 'Bedienhinweis', math }
     info  = nur zum Lesen (Merkkasten, Text)      print = geht nur auf Papier (zeichnen, lange Texte)
   slot: { kind, check() → 'ok' | 'near' | 'no' | 'empty' | 'open', filled(), mark(state), lock(), reveal(), msg }
   ===================================================================== */
(function () {
  'use strict';
  const $$ = (s, r) => [...r.querySelectorAll(s)], $ = (s, r) => r.querySelector(s);
  const esc = UB.esc;
  const dom = (html) => { const d = document.createElement('div'); d.innerHTML = html || ''; return d; };
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  // ------------------------------------------------------------ Text aus der Lösung
  // Brüche → a/b, Hochzahlen → ^n, Zeichnungen und Gestrichenes weg
  function plain(el) {
    if (!el) return '';
    const c = el.cloneNode(true);
    $$('svg, s, .ix-corr', c).forEach(x => x.remove());
    $$('.fr', c).forEach(f => { const s = f.querySelectorAll(':scope > span'); f.replaceWith(' ' + (s[0] ? s[0].textContent : '') + '/' + (s[1] ? s[1].textContent : '') + ' '); });
    $$('sup', c).forEach(f => f.replaceWith('^' + f.textContent));
    $$('br', c).forEach(f => f.replaceWith(' '));
    return c.textContent.replace(/[\u00a0\u202f\u2009\u2002\u2003]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  // so wird die Lösung angezeigt: a^2 wieder als a²
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻', '−': '⁻', n: 'ⁿ', m: 'ᵐ' };
  const show = (s) => String(s).replace(/\^([-−]?[0-9nm]+)/g, (m, x) => [...x].map(c => SUP[c] || c).join(''));

  // ------------------------------------------------------------ Vergleichen: Zahlen
  function parseNum(s) {
    s = String(s).replace(/[−–]/g, '-').replace(/^\s*[≈=]\s*/, '').trim();
    let m = s.match(/^(-?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
    if (m) return (+m[1]) + (m[1][0] === '-' ? -1 : 1) * (+m[2] / +m[3]);
    m = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
    if (m) return +m[1] / +m[2];
    s = s.replace(/\s/g, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
    s = s.replace(',', '.');
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? parseFloat(s) : NaN;
  }
  const same = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));
  // alle Zahlen eines Textes (Tausender-Abstände zusammenziehen)
  const nums = (s) => (String(s).replace(/[−–]/g, '-').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/\^-?\d+/g, '')
    .match(/(?:(?<![\d)\w])-)?\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?/g) || []).map(parseNum).filter(isFinite);
  const POW = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-' };
  // Rechenausdruck vereinheitlichen
  function canon(s) {
    return String(s).toLowerCase().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => POW[c]).join('')).replace(/[−–—]/g, '-').replace(/[×*•∙]/g, '·').replace(/÷/g, ':')
      .replace(/\^\((-?\w+)\)/g, '^$1').replace(/wurzel/g, '√').replace(/\brest\b/g, 'r').replace(/\bpi\b/g, 'π').replace(/≤|<=/g, '≤').replace(/≥|>=/g, '≥').replace(/\s+/g, '').replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2').replace(/(\d),(\d)/g, '$1.$2')
      .replace(/([\dA-Za-zπ)])·(?=[a-zπ(√])/g, '$1').replace(/([a-z)])·(?=\d)/g, '$1·').replace(/√\((\d+)\)/g, '√$1').replace(/^=/, '').replace(/uhr$/, '').replace(/[.;]$/, '');
  }
  // Summen: Reihenfolge der Glieder egal (3a + 2b = 2b + 3a)
  function sorted(c) {
    if (/[=<>;(]/.test(c)) return c;
    const t = c.replace(/\^-/g, '^~').replace(/(.)-/g, '$1+-').split('+').filter(Boolean);
    return t.length < 2 ? c : t.map(x => x.replace(/^(-?\d*\.?\d*)([a-z]{2,4})$/, (m, k, v) => k + [...v].sort().join(''))).sort().join('+');
  }
  const UNIT = /^\s*(-?[\d\s.,/]*\d)\s*((?:€|%|°C?|‰|[a-zäöüß]{1,14}(?:\^[23])?(?:\/[a-z]{1,3})?)(?:\s.*)?)$/i;
  function mathCheck(user, exp) {
    const u = canon(user), e = canon(exp);
    if (!u) return 'empty';
    if (u === e || sorted(u) === sorted(e)) return 'ok';
    // „x = 4“ und „4“ sind gleich viel wert
    const tail = (c) => c.replace(/^[a-z]{1,2}_?\d?=/, '');
    if (tail(u) === tail(e)) return 'ok';
    const bare = (s) => String(s).replace(/^\s*[a-zA-Zαβγδ]{1,2}\s*=\s*/, '').replace(/^\s*[≈=]\s*/, '').replace(/[−–]/g, '-').replace(/²/g, '^2').replace(/³/g, '^3');
    const eu = bare(exp).match(UNIT), uu = bare(user).match(UNIT);
    const en = parseNum(eu ? eu[1] : bare(exp)), un = parseNum(uu ? uu[1] : bare(user));
    if (same(en, un)) {
      const ce = eu ? canon(eu[2].split(/\s/)[0]) : '', cu = uu ? canon(uu[2].split(/\s/)[0]) : '';
      if (cu && ce && cu !== ce) return 'unit';
      const frac = (x) => /\//.test(x);
      if (frac(exp) && !(eu && !frac(eu[1])) && canon(eu ? eu[1] : bare(exp)) !== canon(uu ? uu[1] : bare(user))) return frac(user) ? 'reduce' : 'form';
      return 'ok';
    }
    // Aufzählungen: Reihenfolge egal
    const split = (s) => String(s).replace(/[−–]/g, '-').replace(/\bund\b/g, ';').split(/;|,\s|\s\|\s/).map(canon).filter(Boolean);
    const se = split(exp), su = split(/;|,\s/.test(user) ? user : user.replace(/,/g, ', '));
    if (se.length > 1 && se.length === su.length && se.slice().sort().join('|') === su.slice().sort().join('|')) return 'ok';
    return 'no';
  }
  // Textaufgabe: es zählt das Ergebnis am Ende der Rechnung
  function calcTargets(model, answer) {
    const out = [];
    const isTerm = (t) => /(?:^|[·+(\s])[a-z](?:\s*[·+\-−)=<]|\^|$)|\d[a-z](?![a-zäöü])/i.test(t.replace(/\d\s*(?:mm|cm|dm|km|ml|kg|dag|min|m|l|g|h|s|t|€|%|°)(?:\^[23])?(?![a-z])/gi, ' '));
    const clean = model.replace(/(\S)\s+\((?=[^)]*(?:[A-Za-zÄÖÜäöüß]{2,}|=))[^)]*\)/g, '$1');
    let stmt = clean.split(/;\s|\s[–—]\s(?=[A-ZÄÖÜa-zäöü])/).filter(x => nums(x).length);
    if (/\s<\s.*\s<\s/.test(clean)) return { list: nums(clean) };
    stmt = stmt.length ? stmt[/;/.test(clean) ? stmt.length - 1 : 0] : clean;
    const arrow = /→/.test(stmt); if (arrow) stmt = stmt.split('→').pop();
    const parts = stmt.split(/\s*[=≈]\s*/);
    (parts.length > 1 ? parts.slice(arrow && nums(parts[0]).length ? 0 : 1) : [stmt.replace(/^.*[a-zäöüß)]:\s/, '')]).forEach(p => {
      if (isTerm(p)) { out.push({ term: p }); return; }
      const n = nums(/[a-zäöüß)]:\s/.test(p) ? p.replace(/^.*[a-zäöüß)]:\s/, '') : p); if (n.length && !(parts.length > 2 && /[·+:]|\s[−-]\s/.test(p))) out.push({ nums: n });
    });
    if (answer) { const n = nums(answer); if (n.length) out.push({ nums: n }); }
    return { any: out, full: clean };
  }
  function calcCheck(user, t) {
    if (!user.trim()) return 'empty';
    const un = nums(user);
    if (t.list) return un.length === t.list.length && un.every((x, i) => same(x, t.list[i])) ? 'ok' : 'no';
    if (canon(user) === canon(t.full)) return 'ok';
    const last = user.split(/[=≈→]/).pop();
    return t.any.some(o => o.term ? mathCheck(user, o.term) === 'ok' || mathCheck(last, o.term) === 'ok' || mathCheck(user, t.full) === 'ok'
      : o.nums.every(x => un.some(y => same(x, y)) || (x % 1 && un.some(y => Math.abs(x - y) <= 0.0051)))) ? 'ok' : 'no';
  }

  // ------------------------------------------------------------ Vergleichen: Wörter und Sätze
  const CONTR = [[/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'],
    [/\blet's\b/g, 'let us'], [/\b(he|she|it|that|what|who|where|there|here|how|when)'s\b/g, '$1 is']];
  function norm(s, en) {
    s = String(s).normalize('NFC').replace(/[\u00a0\u202f]/g, ' ').replace(/[„“”»«‟]/g, '"').replace(/[’‘‚´`]/g, "'").replace(/[–—−]/g, '-').replace(/…/g, '...').replace(/\s+/g, ' ').replace(/\s+([.,;:!?])/g, '$1').replace(/"\s+|\s+"/g, m => m.trim() === '"' ? (m[0] === '"' ? '" ' : ' "') : m).trim();
    if (en) { s = s.toLowerCase(); CONTR.forEach(c => { s = s.replace(c[0], c[1]); }); }
    return s;
  }
  // mögliche richtige Antworten: „a / b“, „(auch: …)“, eingeklammerte Teile
  function variants(exp) {
    const out = [], add = (x) => { x = x.replace(/\s+/g, ' ').trim(); if (x && !out.includes(x)) out.push(x); };
    exp = exp.replace(/^(?:falsch|richtig wäre):\s*/, '');
    const also = [...exp.matchAll(/\((?:auch|oder|oder auch|also|or)[:\s]\s*([^)]*)\)/g)].map(m => m[1]);
    const base = exp.replace(/\s*\((?:auch|oder|oder auch|also|or)[:\s][^)]*\)/g, '');
    [base].concat(also).forEach(b => b.split(/\s+\/\s+/).concat(b).forEach(p => { add(p); if (/\(/.test(p)) { add(p.replace(/\s*\([^)]*\)/g, '')); add(p.replace(/[()]/g, '')); } }));
    const two = exp.match(/^([^()]+)\s\(([^()]+)\)$/); if (two && two[2].split(' ').length <= 2) add(two[2]);   // „Vergangenheit (Perfekt)“
    return out;
  }
  const listOf = (s) => s.toLowerCase().split(/\s*[,;/|<]\s*|\s+-\s+|-(?=\s)|\s+/).map(x => x.replace(/^-+|[."]/g, '')).filter(Boolean).join('|');
  const noPunct = (s) => s.replace(/[.,;:!?"'()…]/g, '').replace(/\s*-\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const endless = (s) => s.replace(/[.!?;,:]+$/, '').trim();
  function textCheck(user, exp, o) {
    const u0 = norm(user, o.en); if (!u0) return 'empty';
    const vs = (o.alt ? variants(exp).flatMap(v => [v].concat(v.split(/,\s+/))).flatMap(v => [v, v.replace(/^(?:der|die|das|ein|eine|to|a|an|the)\s+/i, '')]) : variants(exp)).map(v => norm(v, o.en));
    if (/^[.,;:!?"'-]+$/.test(vs[0] || '')) return vs.includes(u0) ? 'ok' : 'no';
    if (vs.some(v => o.strict ? v === u0 : endless(v) === endless(u0))) return 'ok';
    if (vs.some(v => (v.match(/\s-\s/g) || []).length >= 1 && !/[.!?]/.test(v) && listOf(v) === listOf(u0))) return 'ok';
    const sq = (s) => s.replace(/\s*-\s*/g, '-').replace(/\s/g, '');
    if (vs.some(v => noPunct(v).toLowerCase() === noPunct(u0).toLowerCase())) return noPunct(vs[0]) === noPunct(u0) || vs.some(v => noPunct(v) === noPunct(u0)) ? 'punct' : 'case';
    if (vs.some(v => sq(v).toLowerCase() === sq(u0).toLowerCase())) return 'space';
    return 'no';
  }
  // Welche Wörter der Antwort stimmen nicht? (längste gemeinsame Folge)
  function wordDiff(user, exp, en) {
    const A = user.trim().split(/\s+/), nz = (w) => noPunct(norm(w, en)), best = { keep: -1 };
    variants(exp).forEach(v => {
      const B = v.split(/\s+/), n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = nz(A[i]) === nz(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      if (L[0][0] <= best.keep) return;
      const ok = []; let i = 0, j = 0; while (i < n && j < m) { if (nz(A[i]) === nz(B[j])) { ok[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
      best.keep = L[0][0]; best.html = A.map((w, k) => ok[k] ? esc(w) : '<u class="ix-w">' + esc(w) + '</u>').join(' '); best.missing = m > L[0][0] && A.every((w, k) => ok[k]);
    });
    return best;
  }

  const MSG = {
    unit: 'Die Zahl stimmt. Schau noch einmal auf die Einheit.', reduce: 'Der Wert stimmt. Kürze den Bruch noch oder schreib ihn wie verlangt.', form: 'Der Wert stimmt. Schreib das Ergebnis als Bruch.',
    case: 'Fast! Achte auf die Groß- und Kleinschreibung.', punct: 'Fast! Achte auf die Satzzeichen.', space: 'Fast! Achte auf Abstände: Wird es getrennt oder zusammengeschrieben?'
  };
  const NEAR = Object.keys(MSG);

  // ------------------------------------------------------------ Antwortstellen
  const S = {};
  const changed = (el) => el.dispatchEvent(new CustomEvent('ixchange', { bubbles: true }));

  // eine aus mehreren (oder mehrere): hosts = anklickbare Elemente
  S.choice = function (hosts, ok, multi) {
    const v = new Set(), good = new Set(ok); let locked = false;
    const paint = () => hosts.forEach((h, k) => { h.classList.toggle('sel', v.has(k)); h.setAttribute('aria-pressed', v.has(k)); });
    hosts.forEach((h, k) => {
      h.classList.add('ix-opt'); h.setAttribute('role', 'button'); h.tabIndex = 0;
      const go = () => { if (locked) return; if (multi) { v.has(k) ? v.delete(k) : v.add(k); } else { v.clear(); v.add(k); } hosts.forEach(x => x.classList.remove('ix-ok', 'ix-no')); paint(); changed(h); };
      h.addEventListener('click', go); h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    return {
      kind: 'choice', multi, at: hosts[0], filled: () => v.size > 0, optional: multi,
      check: () => !v.size && !multi ? 'empty' : v.size === good.size && [...v].every(k => good.has(k)) ? 'ok' : 'no',
      mark(st) { hosts.forEach((h, k) => { h.classList.remove('ix-ok', 'ix-no'); if (v.has(k)) h.classList.add(st === 'ok' || (multi && good.has(k)) ? 'ix-ok' : 'ix-no'); }); if (multi && st !== 'ok' && !v.size) hosts.forEach(h => h.classList.add('ix-miss')); else hosts.forEach(h => h.classList.remove('ix-miss')); },
      lock() { locked = true; hosts.forEach(h => { h.classList.add('ix-lock'); h.tabIndex = -1; }); },
      reveal() { hosts.forEach((h, k) => { if (good.has(k) && !v.has(k)) h.classList.add('ix-should'); }); },
      solve: () => { v.clear(); good.forEach(k => v.add(k)); paint(); }, fail: () => { v.clear(); const w = hosts.findIndex((h, k) => !good.has(k)); if (w < 0) return false; v.add(w); if (multi && good.size === 0) return true; paint(); return true; }
    };
  };

  // Eingabefeld: mode = num | text | sentence | calc | open
  S.input = function (host, exp, o) {
    const long = o.mode === 'sentence' || o.mode === 'open' || o.mode === 'calc';
    const free = o.mode === 'open' && o.rows > 1, area = free || (o.mode === 'sentence' && exp.length > 30);
    const el = document.createElement(area ? 'textarea' : 'input');
    if (area) { el.rows = free ? Math.min(6, o.rows + 1) : 1; if (free) el.dataset.long = '1'; const fit = () => { if (el.offsetParent) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 4 + 'px'; } }; el.addEventListener('input', fit); el.addEventListener('focus', fit); el.fit = fit; } else el.type = 'text';
    el.className = long ? 'ix-txt' + (o.mode === 'calc' ? ' ix-calc' : '') : 'ix-in'; el.autocomplete = 'off'; el.autocapitalize = 'off'; el.spellcheck = false; el.setAttribute('autocorrect', 'off');
    if (o.en) el.lang = 'en';
    const t = o.mode === 'calc' ? calcTargets(exp, o.answer) : null;
    if (o.mode === 'calc' && !t.list && !t.any.length) o.mode = nums(t.full).length ? 'num' : 'open';
    el.placeholder = o.mode === 'calc' ? 'dein Ergebnis' : '';
    el.setAttribute('aria-label', 'Deine Antwort');
    if (!long) {
      const w = parseFloat(((host.getAttribute && host.getAttribute('style')) || '').replace(/.*min-width:\s*([\d.]+)em.*/, '$1')) || 0, len = Math.max(...variants(exp).map(x => x.length), 1);
      el.style.width = Math.max(o.mode === 'num' ? 3.6 : 5, Math.min(24, Math.max(w, len * 0.62 + 1.6))).toFixed(1) + 'em';
      if (o.mode === 'num') el.inputMode = o.digits ? 'decimal' : 'text';
    }
    if (o.pre) el.value = o.pre;
    if (o.math) el.dataset.math = o.digits ? '' : '1';
    el.addEventListener('input', () => { el.classList.remove('ix-ok', 'ix-no', 'ix-near'); note.innerHTML = ''; changed(el); });
    if (host.tagName === 'TD') { host.appendChild(el); host.classList.add('ix-td'); } else host.replaceWith(el);
    const note = mk('span', 'ix-note'); el.insertAdjacentElement('afterend', note);
    const slot = {
      kind: o.mode === 'open' ? 'open' : 'text', mode: o.mode, at: el, el, exp, self: null, filled: () => el.value.trim() !== '' && el.value !== o.pre,
      check() {
        const u = el.value; if (!u.trim() || (o.pre && u === o.pre)) return 'empty';
        if (slot.self === 1) return 'ok';
        if (o.mode === 'open') return 'open';
        if (o.mode === 'calc') return calcCheck(u, t);
        if (o.mode === 'num') { const rs = variants(exp).concat(/[=≈]/.test(exp) ? exp.split(/[=≈]/).slice(1).filter(x => !/[·:+]/.test(x)) : []).map(v => mathCheck(u, v)); return rs.includes('ok') ? 'ok' : (rs.find(r => NEAR.includes(r)) || (textCheck(u, exp, { en: true }) === 'ok' ? 'ok' : 'no')); }
        return textCheck(u, exp, o);
      },
      mark(st, first) {
        el.classList.remove('ix-ok', 'ix-no', 'ix-near'); note.innerHTML = '';
        if (st === 'ok') el.classList.add('ix-ok'); else if (NEAR.includes(st)) { el.classList.add('ix-near'); note.innerHTML = '<span class="ix-msg">' + MSG[st] + '</span>'; }
        else if (st !== 'open') {
          el.classList.add('ix-no');
          if (o.mode === 'sentence' && first) { const d = wordDiff(el.value, exp, o.en); if (d.keep > 0) note.innerHTML = '<span class="ix-msg">' + (d.missing ? 'Da fehlt noch etwas.' : 'Schau dir die unterstrichenen Wörter an: ' + d.html) + '</span>'; }
        }
      },
      lock() { el.readOnly = true; el.classList.add('ix-lock'); },
      reveal() { note.innerHTML = '<span class="ix-corr">→ ' + esc(show(exp)) + '</span>'; },
      override: long, solve: () => { el.value = o.mode === 'calc' && t.any && t.any[0] ? (t.any[0].nums ? t.any[0].nums.map(x => String(x).replace('.', ',')).join(' ') : t.any[0].term) : variants(exp)[0] || exp; }, fail: () => { el.value = o.mode === 'num' || o.mode === 'calc' ? '98765' : 'xyz falsch'; return true; }
    };
    return slot;
  };

  S.select = function (host, exp, opts, preset) {
    const el = document.createElement('select'); el.className = 'ix-sel'; el.setAttribute('aria-label', 'Auswahl');
    el.innerHTML = (preset ? '' : '<option value="">?</option>') + opts.map(x => '<option' + (x === preset ? ' selected' : '') + '>' + esc(x) + '</option>').join('');
    el.addEventListener('change', () => { el.classList.remove('ix-ok', 'ix-no'); note.innerHTML = ''; changed(el); });
    host.innerHTML = ''; host.classList.add('ix-host'); const note = mk('span', 'ix-note'); host.append(el, note);
    return { kind: 'select', at: el, filled: () => !!el.value, check: () => !el.value ? 'empty' : el.value === exp ? 'ok' : 'no', mark(st) { el.classList.remove('ix-ok', 'ix-no'); el.classList.add(st === 'ok' ? 'ix-ok' : 'ix-no'); },
      lock() { el.disabled = true; }, reveal() { note.innerHTML = '<span class="ix-corr">→ ' + esc(exp) + '</span>'; }, solve: () => { el.value = exp; }, fail: () => { const w = opts.find(x => x !== exp); if (!w) return false; el.value = w; return true; } };
  };

  // Knöpfe an der Stelle einer Lücke (wenige mögliche Antworten)
  S.buttons = function (host, exp, opts) {
    const w = mk('span', 'ix-btns'), hs = opts.map(x => { const b = mk('span', 'ix-b', esc(show(x))); w.appendChild(b); return b; });
    if (host.tagName === 'TD') host.appendChild(w); else host.replaceWith(w);
    return S.choice(hs, [opts.indexOf(exp)], false);
  };

  // Beistriche oder Trennstriche setzen: zwischen die Wörter tippen
  S.marks = function (item, words, pos, sign) {
    const v = new Set(), good = new Set(pos); let locked = false; item.innerHTML = '';
    const line = mk('span', 'ix-line'), gaps = [];
    words.forEach((w, i) => {
      line.appendChild(mk('span', 'ix-word', esc(w)));
      if (i === words.length - 1) return;
      const g = mk('span', 'ix-gap'); g.setAttribute('role', 'button'); g.tabIndex = 0; g.setAttribute('aria-label', 'nach „' + w + '“'); gaps[i] = g; line.appendChild(g);
      const go = () => { if (locked) return; v.has(i) ? v.delete(i) : v.add(i); gaps.forEach(x => x.classList.remove('ix-ok', 'ix-no')); g.classList.toggle('on', v.has(i)); g.textContent = v.has(i) ? sign : ''; touched = true; changed(g); };
      g.addEventListener('click', go); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    let touched = false; item.appendChild(line);
    const set = (arr) => { v.clear(); arr.forEach(i => v.add(i)); gaps.forEach((g, i) => { g.classList.toggle('on', v.has(i)); g.textContent = v.has(i) ? sign : ''; }); touched = true; };
    return { kind: 'marks', at: line, filled: () => touched || v.size > 0, check: () => !v.size && good.size ? 'empty' : v.size === good.size && [...v].every(i => good.has(i)) ? 'ok' : 'no',
      mark(st) { gaps.forEach((g, i) => { g.classList.remove('ix-ok', 'ix-no'); if (v.has(i)) g.classList.add(good.has(i) ? 'ix-ok' : 'ix-no'); }); line.classList.toggle('ix-lok', st === 'ok'); line.classList.toggle('ix-lno', st !== 'ok'); },
      lock() { locked = true; gaps.forEach(g => { g.tabIndex = -1; g.classList.add('ix-lock'); }); }, reveal() { gaps.forEach((g, i) => { if (good.has(i) && !v.has(i)) { g.textContent = sign; g.classList.add('ix-should'); } }); },
      solve: () => set(pos), fail: () => { const w = gaps.findIndex((g, i) => !good.has(i)); if (w < 0) return false; set([w]); return true; } };
  };

  // Reihenfolge: der Reihe nach antippen
  S.order = function (rows, boxes, ok) {
    let seq = [], locked = false;
    const paint = () => { boxes.forEach((b, i) => { const p = seq.indexOf(i); b.textContent = p < 0 ? '' : p + 1; rows[i].classList.toggle('sel', p >= 0); }); };
    rows.forEach((r, i) => { r.classList.add('ix-row'); r.setAttribute('role', 'button'); r.tabIndex = 0; const go = () => { if (locked) return; rows.forEach(x => x.classList.remove('ix-ok', 'ix-no')); const p = seq.indexOf(i); if (p < 0) seq.push(i); else seq = seq.slice(0, p); paint(); changed(r); }; r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); });
    return { kind: 'order', at: rows[0], filled: () => seq.length === rows.length, check: () => seq.length < rows.length ? 'empty' : seq.every((i, p) => ok[i] === p + 1) ? 'ok' : 'no',
      mark() { rows.forEach((r, i) => { r.classList.remove('ix-ok', 'ix-no'); r.classList.add(seq.indexOf(i) + 1 === ok[i] ? 'ix-ok' : 'ix-no'); }); }, lock() { locked = true; rows.forEach(r => { r.tabIndex = -1; r.classList.add('ix-lock'); }); },
      reveal() { rows.forEach((r, i) => { if (seq.indexOf(i) + 1 !== ok[i]) r.insertAdjacentHTML('beforeend', '<span class="ix-corr">→ ' + ok[i] + '</span>'); }); },
      solve: () => { seq = ok.map((n, i) => [n, i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); paint(); }, fail: () => { seq = ok.map((n, i) => [n, i]).sort((a, b) => b[0] - a[0]).map(x => x[1]); paint(); return rows.length > 1; } };
  };

  // ------------------------------------------------------------ Umwandeln
  const OPEN_T = /eigene|Eigene |Antworten sind verschieden|Überarbeite|[Ss]achlich|[Ff]ormell|Bewerbungssprache|Höflich bitten|Wünsche|Denk über|[Bb]egründe|Meinung|Beantworte|Die Lehre|Kernaussage|Beschreib|Gegenargument|Stärken|Einleitungss|Ohne wörtliche|Gespräch|Was wäre|Erkläre|Erzähle|Zum Nachdenken|Überlegen statt|vergleichen|Diagramme kritisch|About you|[Yy]our (?:own|sentences|opinion)|[Oo]pinion|Answer (?:the|in)|Think|Explain|Say why|Give reasons|Write about/;
  // Antworten aus einer festen Gruppe: immer die ganze Gruppe zur Auswahl anbieten
  const FAM = [['spitzer Winkel', 'rechter Winkel', 'stumpfer Winkel', 'gestreckter Winkel', 'erhabener Winkel'], ['spitz', 'recht', 'stumpf', 'gestreckt', 'erhaben'], ['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ'],
    ['Wer oder was?', 'Wessen?', 'Wem?', 'Wen oder was?'], ['spitzwinkelig', 'rechtwinkelig', 'stumpfwinkelig'], ['gleichseitig', 'gleichschenkelig', 'allgemein'], ['Strecke', 'Strahl', 'Gerade'], ['ja', 'nein'], ['yes', 'no'],
    ['Zehntel', 'Hundertstel', 'Tausendstel'], ['am', 'is', 'are'], ['at', 'in', 'on'], ['by', 'on'], ['for', 'since'], ['who', 'which', 'whose', 'where'], ['Grund', 'Gegengrund', 'Bedingung', 'Zweck', 'Folge', 'Zeit'],
    ['1. Fall – Wer oder was?', '2. Fall – Wessen?', '3. Fall – Wem?', '4. Fall – Wen oder was?'], ['make', 'do', 'take', 'have', 'give'],
    ['Gegenwart (Präsens)', 'Mitvergangenheit (Präteritum)', 'Vergangenheit (Perfekt)', 'Zukunft (Futur I)'], ['Präsens', 'Präteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I', 'Futur II']];
  const CLOSED_T = /^(?:Einheitliche Form|Passiv|Ins Präsens setzen|Verbindungswörter|Quiz time)/;
  const OPEN_A = /^(?:e\.g\.|z\. ?B\.|zum Beispiel|Beispiel:|for example|Eigen|Own |Mögliche|Individuell)/i;
  const isCross = (el) => !!el && (/✗|✓/.test(el.textContent) || /^ja$/.test(el.textContent.trim()) || !!el.querySelector('.cbox.on') || el.classList.contains('on'));

  function convert(task, topic, instr) {
    // Aufgaben mit eigener Fassung für den Bildschirm (vu.js): online = { body, sol, title?, instr?, opts? }; null = nur auf Papier
    if (task.online === null) return { el: dom(task.body), sol: dom(task.sol), slots: [], kind: 'print', how: '' };
    if (task.online) { task.title = task.online.title || task.title; if (task.online.instr != null) task.instr = task.online.instr; task = Object.assign({}, task, task.online); }
    const en = topic.lang === 'en', math = topic.fach === 'mathe', b = dom(task.body), s = dom(task.sol), slots = [], how = new Set();
    b.className = 'ix-body'; s.className = 'ix-solution';
    const T = (task.title || '') + ' ' + (task.instr || '');
    const R = (kind) => ({ el: b, sol: s, slots, kind, how: [...how].join(' '), math });
    const put = (x) => { if (x) { x.i = slots.length; slots.push(x); } };
    if ($('.kfeld, .prompt', b) || topic.area === 'schreiben' && $('.wlines', b) && !$('.item + .wlines', b)) return R('print');
    if (/^\s*Zeichne|^\s*Spiegle|^\s*Konstruiere|Male /.test(task.instr || '') && !$('.blank, .wlines, .cbox', b)) return R('print');
    const strict = /Satzzeichen|direkte(?:r|n)? Rede|Begleitsatz/.test(T);
    const inputOpts = (extra) => Object.assign({ en, math, strict }, extra);

    // 1. Beistriche und Trennstriche
    if ($('.sol.comma', s) || $('.bar', s)) {
      const bar = !$('.sol.comma', s), bi = $$('.item', b).filter(x => x.textContent.trim()), si = $$('.item', s);
      if (bi.length === si.length) {
        bi.forEach((it, i) => {
          const c = si[i].cloneNode(true); $$('.hint', c).forEach(x => x.remove()); $$('.sol.comma, .bar', c).forEach(x => x.replaceWith('\u0001'));
          const words = [], pos = [];
          c.textContent.replace(/\s+/g, ' ').replace(/\s*\u0001\s*/g, '\u0001 ').trim().split(' ').forEach(w => { if (!w) return; if (/\u0001/.test(w)) pos.push(words.length); words.push(w.replace(/\u0001/g, '')); });
          put(S.marks(it, words, pos, bar ? '|' : ','));
        });
        how.add(bar ? 'Tippe zwischen die Wörter: Dort kommt ein Trennstrich hin. Noch einmal tippen löscht ihn.' : 'Tippe zwischen die Wörter: Dort kommt ein Beistrich hin. Noch einmal tippen löscht ihn.');
        return R('task');
      }
    }
    // 2. Satzglieder benennen
    if ($('.sg-l', b)) {
      const lb = $$('.sg-l', b), ls = $$('.sg-l', s), ex = ls.map(x => plain($('.sol', x) || x)), had = lb.map(x => plain(x));
      const fix = had.some(Boolean), opts = Array.from(new Set(ex.concat((T.match(/\b(?:S|P|O[234]|ZE|OE|AE|BE|PO)\b/g) || [])))).sort((x, y) => 'S P O2 O3 O4 PO ZE OE AE BE –'.indexOf(x) - 'S P O2 O3 O4 PO ZE OE AE BE –'.indexOf(y));
      lb.forEach((x, i) => { if (ex[i]) put(S.select(x, ex[i], opts, fix ? had[i] : null)); });
      if (fix) slots.forEach((x, i) => { x.preset = had[i] === ex[i]; });
      how.add(fix ? 'Ändere die Abkürzungen, die nicht stimmen.' : 'Wähle unter jedem Satzglied die passende Abkürzung.'); return R('task');
    }
    // 3. Wörter in Spalten ordnen
    const wb = $('.wordbox', b), tb0 = $('table.even', b);
    if (wb && tb0 && !$('.blank', b)) {
      const heads = $$('th', $('table.even', s)).map(x => x.textContent.trim()), cat = {};
      $$('tbody tr', $('table.even', s)).forEach(tr => $$('td', tr).forEach((td, c) => { const w = td.textContent.trim(); if (w) (cat[w] = cat[w] || []).push(c); }));
      const list = mk('div', 'ix-sort');
      wb.textContent.split(' · ').map(x => x.trim()).filter(Boolean).forEach(w => {
        const c = (cat[w] || []).shift(); if (c == null) return;
        const row = mk('div', 'ix-srow', '<b>' + esc(w) + '</b>'), bt = mk('span', 'ix-btns'); const hs = heads.map(h => { const x = mk('span', 'ix-b', esc(h)); bt.appendChild(x); return x; });
        row.appendChild(bt); list.appendChild(row); put(S.choice(hs, [c], false));
      });
      wb.remove(); tb0.replaceWith(list); how.add('Tippe jeweils auf die richtige Gruppe.'); return R('task');
    }
    // 4. Reihenfolge
    if ($('.orderbox', b)) {
      const os = $$('.orderbox', s);
      $$('.orderbox', b).forEach((o, i) => { const rows = $$('.ord', o); put(S.order(rows, rows.map(r => $('.numbox', r)), $$('.numbox', os[i]).map(x => +x.textContent.trim()))); });
      how.add('Tippe der Reihe nach an: zuerst, was an Stelle 1 kommt. Noch einmal tippen nimmt es zurück.');
    }
    // 5. Primzahlen u. Ä.: richtige Felder antippen
    const cells = $$('.mgrid > .mi', b), cs = $$('.mgrid > .mi', s);
    if (cells.length >= 12 && cells.length === cs.length && cs.some(x => /background/.test(x.getAttribute('style') || ''))) {
      put(S.choice(cells, cs.map((x, i) => /background/.test(x.getAttribute('style') || '') ? i : -1).filter(i => i >= 0), true)); how.add('Tippe alle passenden Felder an.'); return R('task');
    }
    // 6. Ankreuzen
    const usedBlank = new Set();
    const wrapOpts = (g) => $$('.cbox', g).map(c => {
      const h = c.closest('.lo, .sa-opt'); if (h && g.contains(h) && $$('.cbox', h).length === 1) return h;
      const w = mk('span', 'lo'); c.replaceWith(w); let n = w.nextSibling; w.appendChild(c);
      while (n && !(n.nodeType === 1 && (n.matches('.cbox') || n.querySelector('.cbox')))) { const x = n.nextSibling; w.appendChild(n); n = x; }
      return w;
    });
    const groups = [];
    $$('table', b).forEach((t, ti) => { if (!$('.cbox', t)) return; const st = $$('table', s)[ti]; $$('tr', t).forEach((tr, r) => { if (!$('.cbox', tr)) return; const tds = [...tr.children], sr = st && $$('tr', st)[r]; const idx = tds.map((d, i) => $('.cbox', d) ? i : -1).filter(i => i >= 0); groups.push({ hosts: idx.map(i => tds[i]), ok: idx.map((i, k) => sr && isCross(sr.children[i]) ? k : -1).filter(k => k >= 0), at: tr }); }); });
    $$('.ab', b).forEach((a, i) => { const sa = $$('.ab', s)[i]; if (sa) groups.push({ hosts: $$('.ab-opt', a), ok: $$('.ab-opt', sa).map((o, k) => isCross(o) ? k : -1).filter(k => k >= 0), at: a }); });
    const go = $$('.opts, .sa-opts', b).filter(g => $('.cbox', g)), gs = $$('.opts, .sa-opts', s);
    go.forEach((g, i) => {
      const it = g.closest('.item') || g, hosts = wrapOpts(g); let ok = [];
      if (gs.length === go.length) ok = ($$('.lo, .sa-opt', gs[i]).length === hosts.length ? $$('.lo, .sa-opt', gs[i]) : $$('.cbox', gs[i])).map((c, k) => isCross(c) ? k : -1).filter(k => k >= 0);
      if (!ok.length) {   // Lösung nennt nur die richtige Form: „(dem Hund)“
        const bi = $$('.item', b).indexOf(it), si = $$('.item', s)[bi], tx = si ? plain($$('.sol', si).pop()).replace(/^\(|\)$/g, '') : '';
        ok = hosts.map((h, k) => plain(h) === tx ? k : -1).filter(k => k >= 0); $$('.blank', it).forEach(x => usedBlank.add(x));
      }
      groups.push({ hosts, ok, at: it });
    });
    const loose = $$('.cbox', b).filter(c => !c.closest('table, .ab, .opts, .sa-opts, .lo'));
    if (loose.length) { const ls = $$('.cbox', s).filter(c => !c.closest('table, .ab, .opts, .sa-opts')), hs = loose.map(c => c.closest('.item, li, .mi') || c.parentElement); if (new Set(hs).size === hs.length && ls.length === loose.length) groups.push({ hosts: hs, ok: ls.map((c, k) => isCross(c) ? k : -1).filter(k => k >= 0), at: b, multi: true }); }
    const gm = groups.some(g => g.ok.length > 1) ? groups : groups.filter(g => g.ok.length || g.multi);
    if (gm.length) { const multi = gm.some(g => g.ok.length !== 1); gm.forEach(g => put(S.choice(g.hosts, g.ok, g.multi || multi))); how.add(multi ? 'Es können mehrere Antworten richtig sein.' : ''); }
    // 7. Einkreisen im Satz
    const cb = $$('.ch', b), csl = $$('.ch', s);
    if (cb.length && cb.length === csl.length) cb.forEach((c, i) => {
      const kids = [...csl[i].children], ok = kids.findIndex(k => k.classList.contains('sol')); if (ok < 0) return;
      const w = mk('span', 'ix-btns ix-inl'), hs = kids.map(k => { const x = mk('span', 'ix-b', k.innerHTML); w.appendChild(x); return x; }); c.replaceWith(w); put(S.choice(hs, [ok], false));
    });
    // 8. Kästchen für Buchstaben oder Absatznummern
    const nb = $$('.numbox', b).filter(x => !x.closest('.orderbox')), ns = $$('.numbox', s).filter(x => !x.closest('.orderbox'));
    if (nb.length && nb.length === ns.length) {
      const ex = ns.map(plain), let1 = $$('.lh-list b', b).map(x => x.textContent.trim()), letters = let1.length ? let1 : Array.from(new Set(ex)).sort(), num = ex.every(x => /^\d+$/.test(x)), opts = num ? Array.from({ length: Math.max(5, ...ex.map(Number)) }, (_, k) => String(k + 1)) : letters;
      nb.forEach((x, i) => { if (ex[i]) put(S.select(x, ex[i], opts)); });
    }
    // 9. Zahlenmauer
    $$('.mauer span', b).forEach((x, i) => { const y = $$('.mauer > div > span', s)[i], so = y && $('.sol', y); if (!x.textContent.trim() && so) { const e = plain(so); x.innerHTML = '<i></i>'; put(S.input(x.firstChild, e, inputOpts({ mode: 'num', digits: true }))); } });
    // 10. Sachaufgaben mit Plan: am Bildschirm zählt das Ergebnis
    const plan = $('table.sa-plan', b);
    if (plan) { const rows = $$('table.sa-plan tr', s), last = plain($('td', rows[rows.length - 1])), steps = $$('.sa-steps .sol', s).map(plain); const h = mk('div', 'ix-res'), x = mk('i'); h.append(x); plan.replaceWith(h); put(S.input(x, steps[steps.length - 1] || last, inputOpts({ mode: 'calc', answer: last, rows: 1 }))); how.add('Rechne auf einem Zettel und schreib das Ergebnis auf.'); }
    $$('.sa-item', b).forEach((it, i) => { const si = $$('.sa-item', s)[i]; if (!si) return; $$('svg.karo', it).forEach(x => x.remove()); const a = $('.sa-antw', it), so = $$('.sa-antw .sol', si).map(plain).join(' '), st = $$('.sa-steps .sol', si).map(plain); if (!a) return; const x = mk('i'); a.replaceWith(x); const r = st.slice().reverse().find(z => /[=≈]/.test(z)), last = st[st.length - 1] || '', why = !/[=≈]/.test(last) && last.split(' ').length > 8; put(S.input(x, why ? last : r || so, inputOpts({ mode: why ? 'open' : 'calc', answer: so, rows: why ? 2 : 1 }))); how.add('Rechne auf einem Zettel und schreib das Ergebnis auf.'); });
    // 11. Rechnen im Kästchenraster: Ergebnis eintippen
    const grids = $$('svg.grid', b), gsol = $$('svg.grid', s);
    if (grids.length && grids.length === gsol.length) grids.forEach((g, i) => {
      const mi = g.closest('.mi'), ma = mi && $$('.mi', s)[$$('.mi', b).indexOf(mi)], given = ma && $('.ma .sol', ma);
      let e = given ? plain(given).split('=').pop().trim() : '';
      if (!e) { const rows = {}; $$('text.gs', gsol[i]).forEach(t => { const y = t.getAttribute('y'); (rows[y] = rows[y] || []).push([+t.getAttribute('x'), t.textContent]); }); const ys = Object.keys(rows).map(Number).sort((p, q) => p - q); if (ys.length) e = rows[ys[ys.length - 1]].sort((p, q) => p[0] - q[0]).map(x => x[1]).join('').trim(); }
      if (!e) return; const h = mk('div', 'ix-res', '= '), x = mk('i'); h.appendChild(x); g.insertAdjacentElement('afterend', h); put(S.input(x, e, inputOpts({ mode: 'num', digits: /^\d/.test(e) }))); how.add('Rechne auf einem Zettel und schreib das Ergebnis auf.');
    });
    // Ordnen („Haus – Baum – Ast“, „0,5 | −2 | 1“): der Reihe nach antippen
    const tapOrder = (w, src, e) => {
      const sp = (x) => x.replace(/^\s*[a-z]\)\s*/, '').split(/\s+[–|<·>]\s+|,\s+/).map(y => y.trim()).filter(Boolean), g = sp(e), q = src ? sp(plain(src)) : [];
      if (g.length < 3 || q.length !== g.length || new Set(g).size !== g.length || q.slice().sort().join('#') !== g.slice().sort().join('#')) return false;
      const box = mk('div', 'ix-tap'), rows = q.map(x => mk('span', 'ix-tw', '<span class="numbox"></span> ' + esc(x))); rows.forEach(r => box.appendChild(r));
      w.replaceWith(box); put(S.order(rows, rows.map(r => $('.numbox', r)), q.map(x => g.indexOf(x) + 1))); how.add('Tippe der Reihe nach an. Noch einmal tippen nimmt es zurück.'); return true;
    };
    // 12. Textaufgaben (Mathe) mit Linien oder Kästchen
    $$('.mi.tx', b).forEach((m, i) => {
      const w = $('.wlines, svg.karo:not(.grid)', m), so = $$('.mi.tx', s)[i] && $('.ma', $$('.mi.tx', s)[i]); if (!w || !so) return;
      const e = plain($('.sol', so) || so), src = m.cloneNode(true); $$('.wlines, svg', src).forEach(x => x.remove()); if (tapOrder(w, src, e)) return; const open = OPEN_A.test(e) || OPEN_T.test(task.title || '') || /Begründe/.test(task.instr || ''), n = nums(e).length;
      put(S.input(w, e, inputOpts({ mode: !n && !/[a-z]\s*=|√/.test(e) && !open ? 'sentence' : open ? 'open' : 'calc', rows: open ? 2 : 1 }))); how.add(open ? '' : 'Rechne auf einem Zettel und schreib das Ergebnis auf.');
    });
    // 13. Schreiblinien und kurze Antwortzeilen
    const wl = $$('.wlines', b).filter(w => !w.closest('.mi.tx')), itemsB = $$('.item', b), itemsS = $$('.item', s), allSol = $$('.sol', s).filter(x => !x.closest('.numbox, .cbox, .ch, td') && !/^✗$/.test(x.textContent.trim()));
    wl.forEach((w, i) => {
      let e = ''; const prev = w.previousElementSibling && w.previousElementSibling.matches('.item, div') ? w.previousElementSibling : null, pi = prev ? itemsB.indexOf(prev) : -1;
      if (itemsS.length === wl.length && !$('.ab', b)) e = $$('.sol', itemsS[i]).filter(x => !x.closest('.numbox')).map(plain).join(' ');
      if (!e && pi >= 0 && itemsS[pi]) e = $$('.sol', itemsS[pi]).filter(x => !x.closest('.numbox')).map(plain).join(' ');
      if (!e && allSol.length === wl.length) e = plain(allSol[i]);
      if (!e && wl.length === 1) e = allSol.map(plain).join(' ');
      if (!e) return;
      if (tapOrder(w, prev, e)) return;
      const open = task.open ? true : CLOSED_T.test(task.title || '') ? false : OPEN_A.test(e) || OPEN_T.test(T) || topic.area === 'lesen' || topic.area === 'e-reading' || topic.area === 'schreiben' || topic.area === 'e-writing', rows = w.children.length;
      const calc = math && nums(e).length && !open;
      let pre = '';
      if (!calc && !open && prev) { const c = prev.cloneNode(true); $$('.hint, .labs, .numbox', c).forEach(x => x.remove()); const t = plain(c).replace(/\s*→.*$/, ''); const d = wordDiff(t, e, en), n = Math.max(t.split(/\s+/).length, e.split(/\s+/).length); if (n > 2 && d.keep / n >= 0.5 && /[Ff]ehler|[Mm]istake|[Rr]ichtig|[Vv]erbesser|[Cc]orrect|Satzzeichen/.test(T)) pre = t; }
      put(S.input(w, e, inputOpts({ mode: calc ? 'calc' : open ? 'open' : 'sentence', rows: pre.length > 45 ? Math.max(2, Math.ceil(pre.length / 45)) : rows, pre })));
      if (pre) how.add('Der Satz steht schon da: Verbessere ihn direkt im Feld.');
    });
    $$('.lf-line', b).forEach((l, i) => { const so = $$('.lf-line', s)[i], e = so ? plain($('.sol', so) || so) : ''; if (!e || l.textContent.trim()) return; put(S.input(l, e, inputOpts({ mode: 'open', rows: 1 }))); });
    // 14. leere Tabellenzellen
    const tS = $$('table', s);
    const gaps = [];
    $$('table', b).forEach((t, ti) => { if (!tS[ti]) return; const rb = $$('tr', t), rs = $$('tr', tS[ti]); rb.forEach((tr, r) => [...tr.children].forEach((td, c) => { const o = rs[r] && rs[r].children[c]; if (td.tagName !== 'TD' || td.textContent.trim() || td.children.length || !o || !o.textContent.trim()) return; gaps.push([td, plain($('.sol', o) && $$('.sol', o).length === 1 ? $('.sol', o) : o)]); })); });
    // 15. Lücken
    const bl = $$('.blank', b).filter(x => !usedBlank.has(x)), so = $$('.sol', s).filter(x => !x.closest('.ch, .numbox, .cbox, .ma, .mauer, .sa-item') && !/^✗$/.test(x.textContent.trim()) && !(x.closest('td') && gaps.some(g => g[1] === plain(x)) && !$('td .blank', b)));
    if (bl.length) {
      if (bl.length === so.length) bl.forEach((x, i) => gaps.push([x, plain(so[i])]));
      else {
        const U = 'tr, .item, .mi, .task, p, li', ub = $$(U, b).filter(u => $('.blank', u) && !$$(U, u).some(v => $('.blank', v))), all = $$(U, b);
        ub.forEach(u => { const us = $$(U, s)[all.indexOf(u)], x = $$('.blank', u).filter(z => !usedBlank.has(z)), y = us ? $$('.sol', us).filter(z => !/^✗$/.test(z.textContent.trim())) : []; if (x.length === y.length) x.forEach((z, i) => gaps.push([z, plain(y[i])])); else if (y.length) { const n = y.map(plain).join(' ').match(/[-−]?\d+(?:,\d+)?/g) || []; if (n.length === x.length) x.forEach((z, i) => gaps.push([z, n[i]])); } });
      }
    }
    if (gaps.length) {
      const ex = gaps.map(g => g[1]), set = Array.from(new Set(ex)), sym = ex.every(x => /^[<>=+−\-|⊥∥≤≥]$/.test(x)), numeric = ex.filter(x => nums(x).length).length > ex.length / 3;
      const fam = task.opts && set.every(x => task.opts.includes(x)) ? task.opts : gaps.length >= 3 ? FAM.find(f => set.every(x => f.includes(x))) : null;
      const few = sym || fam || (!numeric && !set.some(x => /^falsch|^wrong/.test(x)) && gaps.length >= 5 && set.length >= 2 && set.length <= 5 && set.length <= gaps.length * 0.6 && set.every(x => x.length <= 26 && !/\s\/\s/.test(x)));
      const symOpts = sym ? (set.every(x => '<>='.includes(x)) ? (set.includes('=') ? ['<', '=', '>'] : ['<', '>']) : set.every(x => '+−-'.includes(x)) ? ['+', '−'] : set.slice().sort()) : null;
      const digits = math && ex.every(x => /^[\d\s]+(?:,\d+)?$/.test(x)), typed = wb && !$('.ix-sort', b);
      gaps.sort((x, y) => x[0].compareDocumentPosition(y[0]) & 4 ? -1 : 1);
      gaps.forEach(g => {
        if (few && !typed) { const o = (symOpts || fam || set.slice().sort((x, y) => x.localeCompare(y, 'de'))); put(o.length <= 3 || sym ? S.buttons(g[0], g[1], o) : S.select(g[0].tagName === 'TD' ? g[0] : (() => { const h = mk('span', 'ix-host'); g[0].replaceWith(h); return h; })(), g[1], o)); return; }
        const words = g[1].split(/\s+/).length, soft = /^(?:schreiben|lesen|e-writing|e-reading)$/.test(topic.area), td = g[0].tagName === 'TD';
        const short = math && nums(g[1]).length > 0 && words < 6, alt = /[Bb]edeut|Synonym|Gegenteil|[Tt]reffend|What's it|What is it|in English|Finde das/.test(T);
        const open = !typed && !short && !CLOSED_T.test(task.title || '') && ((OPEN_A.test(g[1]) && (words > 3 || /^(?:e\.g|z\.)/.test(g[1]))) || (td && soft && (words > 3 || topic.area === 'schreiben' || topic.area === 'e-writing')) || (td && OPEN_T.test(T)));
        const x = S.input(g[0], g[1], inputOpts({ alt, mode: open ? 'open' : math ? (nums(g[1]).length || words < 4 || /[=·:√]/.test(g[1]) ? 'num' : 'open') : td && words > 3 ? 'sentence' : 'text', digits, rows: 1 }));
        if (alt || /[Ww]ord famil|more than one|mehrere|manchmal|verschieden/.test(T)) x.override = true;
        put(x);
      });
      if (set.some(x => /^falsch/.test(x))) how.add('Schreib „richtig“ oder das verbesserte Ergebnis.');
      if (typed) {   // Wörterkasten: Wort antippen, es kommt in die gewählte Lücke
        wb.innerHTML = wb.textContent.split(' · ').map(w => '<span class="ix-chip" role="button" tabindex="0">' + esc(w.trim()) + '</span>').join(''); wb.classList.add('ix-wb');
        let foc = null; const ins = slots.filter(x => x.el).map(x => x.el);
        ins.forEach(x => x.addEventListener('focus', () => { foc = x; }));
        const paint = () => { const used = ins.map(x => x.value.trim()); $$('.ix-chip', wb).forEach(c => { const k = used.indexOf(c.textContent); c.classList.toggle('used', k >= 0); if (k >= 0) used[k] = null; }); };
        wb.addEventListener('click', e => { const c = e.target.closest('.ix-chip'); if (!c) return; const x = foc && !foc.readOnly && (!foc.value.trim() || document.activeElement === foc) ? foc : ins.find(y => !y.value.trim() && !y.readOnly); if (!x) return; x.value = c.textContent; x.dispatchEvent(new Event('input')); foc = null; });
        ins.forEach(x => x.addEventListener('input', paint)); how.add('Tippe eine Lücke an und dann das passende Wort im Kasten. Du kannst auch selbst schreiben.');
      }
    }
    slots.sort((x, y) => x.at === y.at ? 0 : x.at.compareDocumentPosition(y.at) & 4 ? -1 : 1);
    how.delete('');
    if (!slots.length) return R($('svg, .wlines, .kfeld, td:empty, .blank', b) && !$('.merk, .story', b) ? 'print' : /Heft|Zeichne|Schreib/.test(b.textContent + T) && !$('.merk, .story', b) ? 'print' : 'info');
    return R('task');
  }

  // Themen, bei denen es am Bildschirm nichts zu üben gibt (nur zeichnen und konstruieren)
  const PAPER = ['m-dreieckkonstruktion', 'm-viereckkonstruktion'];

  UB.online = { PAPER, convert, plain, show, mathCheck, textCheck, calcTargets, calcCheck, NEAR, MSG };
})();
