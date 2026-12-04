/* Lesen – Sachtexte verstehen (1.–4. Klasse). Texte: l_sach_data1.js (Stufe 1–2), l_sach_data2.js (Stufe 3–4). */
(function () {
  const { K, pool } = UB.lesenKit;
  const F = (fn) => ({ type: 'fn', fn });
  const P = (fn) => ({ type: 'fn', fn, newPage: true });   // beginnt Seite 2
  UB.simple({
    id: 'lesen-sach', title: 'Sachtexte verstehen', area: 'lesen', klassen: [1, 2, 3, 4], img: 'MiniHoS_Forschen_Lupe',
    pool: pool('sach'),
    merk: '<b>Sachtexte lesen – so gehst du vor:</b> 1. <b>Überfliegen</b>: Überschrift und erste Sätze lesen – worum geht es? 2. <b>Genau lesen</b>, Absatz für Absatz, und <b>Schlüsselwörter</b> markieren (nur das Wichtigste). 3. <b>Unbekannte Wörter</b> aus dem Zusammenhang erschließen oder nachschlagen. 4. Jeden <b>Absatz</b> mit einer Überschrift oder einem Satz zusammenfassen. 5. Bei Fragen im Text <b>nachsehen</b>, nicht raten. <b>Richtig – falsch – steht nicht im Text</b>: Es zählt nur, was wirklich im Text steht, nicht, was du selbst weißt.',
    levels: {
      1: {
        ichkann: ['Du findest Informationen in einem kurzen Sachtext.', 'Du beantwortest Fragen zum Text.'],
        tasks: [F(K.text('sach')), F(K.rf('sach', 3, false)), F(K.mc('sach', 2)), F(K.q('sach', 2, 1))]
      },
      2: {
        ichkann: ['Du unterscheidest richtig, falsch und „steht nicht im Text“.', 'Du findest zu jedem Absatz eine passende Überschrift.'],
        tasks: [F(K.text('sach')), F(K.rf('sach', 3, true, ['h'])), F(K.heads('sach')), F(K.q('sach', 1, 2))]
      },
      3: {
        ichkann: ['Du erschließt die Bedeutung von Wörtern aus dem Zusammenhang.', 'Du findest heraus, in welchem Absatz eine Information steht.'],
        tasks: [F(K.text('sach')), F(K.rf('sach', 5, true, ['h'])), P(K.heads('sach')), F(K.words('sach', 3)), F(K.q('sach', 3, 2, true))]
      },
      4: {
        ichkann: ['Du ziehst Schlussfolgerungen aus einem längeren Sachtext.', 'Du begründest deine Antworten mit Informationen aus dem Text.'],
        tasks: [F(K.text('sach')), F(K.rf('sach', 5, true)), P(K.z('sach', 3, 2)), F(K.words('sach', 2, true)), F(K.m('sach', 4))]
      }
    }
  });
})();
