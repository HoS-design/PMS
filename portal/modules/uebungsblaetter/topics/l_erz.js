/* Lesen – Erzähltexte verstehen (1.–4. Klasse). Geschichten: l_erz_data1.js (Stufe 1–2), l_erz_data2.js (Stufe 3–4). */
(function () {
  const { K, pool } = UB.lesenKit;
  const F = (fn) => ({ type: 'fn', fn });
  const P = (fn) => ({ type: 'fn', fn, newPage: true });   // beginnt Seite 2
  UB.simple({
    id: 'lesen-erz', title: 'Erzähltexte verstehen', area: 'lesen', klassen: [1, 2, 3, 4], img: 'MiniHoS_Lesen_Buch-Stehend',
    pool: pool('erz'),
    merk: '<b>Erzähltexte lesen:</b> Stell dir beim Lesen die <b>W-Fragen</b>: <b>Wer</b> kommt vor (Figuren)? <b>Wo</b> und <b>wann</b> spielt die Geschichte? <b>Was</b> passiert – am Anfang, am Wendepunkt, am Ende? <b>Warum</b> handeln die Figuren so? Gefühle stehen oft nicht direkt im Text. Achte darauf, was die Figuren <b>sagen, tun und denken</b> (z. B. „Ihre Hände wurden feucht“ = sie ist aufgeregt). Belege deine Antworten mit einer <b>Textstelle</b>. Frage dich am Schluss: Was will die Geschichte <b>zeigen</b>?',
    levels: {
      1: {
        ichkann: ['Du verstehst eine kurze Geschichte.', 'Du bringst die Handlung in die richtige Reihenfolge.'],
        tasks: [F(K.text('erz')), F(K.rf('erz', 3, false, ['o'])), F(K.mc('erz', 2)), F(K.order('erz'))]
      },
      2: {
        ichkann: ['Du erkennst Figuren, Ort und Zeit einer Geschichte.', 'Du bringst die Handlung in die richtige Reihenfolge.'],
        tasks: [F(K.text('erz')), F(K.fig('erz')), F(K.order('erz')), F(K.q('erz', 1, 2, false, ['o', 'f']))]
      },
      3: {
        ichkann: ['Du erschließt Gefühle und Gründe der Figuren.', 'Du erklärst Wörter aus dem Zusammenhang.'],
        tasks: [F(K.text('erz')), F(K.rf('erz', 5, true)), F(K.mc('erz', 2)), P(K.words('erz', 2)), F(K.z('erz', 3, 3))]
      },
      4: {
        ichkann: ['Du deutest das Verhalten von Figuren und begründest mit dem Text.', 'Du schreibst passend zu einer Geschichte.'],
        tasks: [F(K.text('erz')), F(K.rf('erz', 5, true)), F(K.words('erz', 2, true)), P(K.z('erz', 3, 3)), F(K.m('erz', 5))]
      }
    }
  });
})();
