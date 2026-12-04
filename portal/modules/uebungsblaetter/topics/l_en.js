/* Englisch – Reading comprehension (1.–4. Klasse). Texte: l_en_data1.js (Stufe 1–2), l_en_data2.js (Stufe 3–4).
   Baukasten: l_kit.js (Sorte 'en' = englische Beschriftungen). */
(function () {
  const { K, pool } = UB.lesenKit;
  const F = (fn) => ({ type: 'fn', fn });
  const P = (fn) => ({ type: 'fn', fn, newPage: true });   // beginnt Seite 2
  UB.simple({
    id: 'e-reading', title: 'Reading comprehension', fach: 'englisch', lang: 'en', area: 'e-reading', klassen: [1, 2, 3, 4], img: 'MiniHoS_Lesen_Buch-Sitzend',
    pool: pool('en'),
    merk: '<b>Reading – so gehst du vor:</b> 1. <b>Skimming</b>: Überschrift und erste Sätze überfliegen – worum geht es? 2. Zuerst die <b>Aufgaben lesen</b>, dann weißt du, worauf du achten musst. 3. <b>Scanning</b>: gezielt nach Namen, Zahlen und Schlüsselwörtern suchen. 4. Du musst <b>nicht jedes Wort</b> verstehen – unbekannte Wörter aus dem Zusammenhang erschließen. 5. <b>True – false – not in the text</b>: Es zählt nur, was im Text steht. Antworte in ganzen Sätzen: <i>Why …? – Because …</i>',
    levels: {
      1: {
        ichkann: ['Du verstehst einen kurzen englischen Text.', 'Du findest Informationen im Text.'],
        tasks: [F(K.text('en')), F(K.rf('en', 4, false)), F(K.mc('en', 2)), F(K.q('en', 2, 1))]
      },
      2: {
        ichkann: ['Du unterscheidest true, false und not in the text.', 'Du ordnest Absätzen passende Überschriften zu.'],
        tasks: [F(K.text('en')), F(K.rf('en', 3, true, ['h'])), F(K.heads('en')), F(K.q('en', 1, 2))]
      },
      3: {
        ichkann: ['Du erschließt die Bedeutung von Wörtern aus dem Zusammenhang.', 'Du findest heraus, in welchem Absatz eine Information steht.'],
        tasks: [F(K.text('en')), F(K.rf('en', 5, true)), F(K.mc('en', 2)), P(K.words('en', 3)), F(K.q('en', 3, 2, true))]
      },
      4: {
        ichkann: ['Du ziehst Schlussfolgerungen aus einem längeren englischen Text.', 'Du schreibst deine Meinung auf Englisch und begründest sie.'],
        tasks: [F(K.text('en')), F(K.rf('en', 5, true)), F(K.words('en', 2, true)), P(K.z('en', 3, 3)), F(K.m('en', 5))]
      }
    }
  });
})();
