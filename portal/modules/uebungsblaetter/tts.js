/* Hörtexte vorlesen (iKM PLUS Englisch) mit der Sprachausgabe des Browsers.
   Genutzt vom Übungsblatt-Generator (Vorschau) und vom iKM-PLUS-Training.
   Knopf: <button class="ikm-play" data-say='[[Stimme, Text], …]'><span class="ikm-tri"></span><span class="ikm-pl">Beschriftung</span></button>
   Stimmen: W Frau, M Mann, G Mädchen, B Bub, N Sprecher/in. Jeder Text läuft zweimal (3 Sekunden Pause dazwischen). */
(function () {
  const S = { btn: null, timer: null };
  function voices() {
    const all = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en[-_]/i.test(v.lang));
    const gb = all.filter(v => /GB/i.test(v.lang)), pool = gb.length >= 2 ? gb : all;
    const fem = pool.filter(v => /female|woman|libby|sonia|hazel|susan|serena|kate|karen|samantha|zira|aria|jenny|emma|amy|fiona|moira|tessa|maisie/i.test(v.name));
    const male = pool.filter(v => !fem.includes(v) && /male|ryan|george|daniel|david|guy|mark|arthur|oliver|thomas|james|alex|fred|rishi/i.test(v.name));
    return { f: fem[0] || pool[0], g: fem[1] || fem[0] || pool[0], m: male[0] || pool[1] || pool[0], b: male[1] || male[0] || pool[0], n: pool[0] };
  }
  const VOICE = { W: ['f', 1.0], G: ['g', 1.25], M: ['m', 0.95], B: ['b', 1.2], N: ['n', 1.0] };
  function stop() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    clearTimeout(S.timer);
    if (S.btn) { S.btn.classList.remove('on'); const l = S.btn.querySelector('.ikm-pl'); if (l) l.textContent = S.btn.dataset.label; }
    S.btn = null;
  }
  function play(btn) {
    const lines = JSON.parse(btn.dataset.say), V = voices(); let round = 0;
    S.btn = btn; btn.classList.add('on');
    const lab = btn.querySelector('.ikm-pl'); btn.dataset.label = btn.dataset.label || (lab ? lab.textContent : ''); if (lab) lab.textContent = 'Stopp';
    const run = () => lines.forEach((l, i) => {
      const u = new SpeechSynthesisUtterance(l[1]), t = VOICE[l[0]] || VOICE.N;
      u.lang = 'en-GB'; if (V[t[0]]) u.voice = V[t[0]]; u.pitch = t[1]; u.rate = 0.9;
      if (i === lines.length - 1) u.onend = () => { if (S.btn !== btn) return; if (++round < 2) S.timer = setTimeout(run, 3000); else stop(); };
      speechSynthesis.speak(u);
    });
    run();
  }
  // Klicks auf .ikm-play im ganzen Dokument; noSpeech() wird aufgerufen, wenn der Browser nicht vorlesen kann
  function bind(noSpeech) {
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('.ikm-play');
      if (!b) return;
      e.preventDefault();
      if (!window.speechSynthesis) { if (noSpeech) noSpeech(); return; }
      const again = S.btn === b; stop(); if (!again) play(b);
    });
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();
  window.UBTTS = { play, stop, bind, supported: () => !!window.speechSynthesis };
})();
