/* VU: Epochen und Themen je Klasse nach den Jahresplanungen der PMS Dobl (2026/27).
   Hier – und nur hier – steht, welches Thema in welcher Klasse und Epoche vorkommt; die Angaben area/klassen in den Themen-Dateien
   werden damit überschrieben. Ein Thema darf in mehreren Klassen stehen (in jeder in der dortigen Epoche) und auch in zwei Epochen
   derselben Klasse, wenn es die Jahresplanung so vorsieht (z. B. Verkehrsmittel: Mittelmeer und Stadt).
   Muss nach allen Themen-Dateien geladen werden.
   Aufbau: Klasse: [[Epoche, Schulwochen, 'Themen in der Reihenfolge der Anzeige'], …] */
(function () {
  'use strict';
  const PLAN = UB.vuPlan = {
    1: [
      ['vu-erde', '2.–12.', 'quellen weltall erdzeitalter gesteine erdaufbau photosynthese kontinente karten bundeslaender europa naturgefahren'],
      ['vu-mensch', '13.–27.', 'zeit evolution steinzeit kelten aegypten skelett geld recycling orient afrika'],
      ['vu-leben', '29.–41.', 'wirbeltiere nutztiere amphibien bevoelkerung klima klimawandel extrem landwirtschaft']],
    2: [
      ['vu-koerper', '2.–8.', 'verdauung ernaehrung sinne gesundheit pubertaet einkauf'],
      ['vu-mittelmeer', '9.–25.', 'griechen demokratie rom caesar mittelmeer verkehrsmittel meer wirbellose'],
      ['vu-wald', '26.–35.', 'wald baeume insekten pilze neobiota regenwald sektoren'],
      ['vu-stadt', '36.–41.', 'stadtland mastadt verkehrsmittel energie sektoren neobiota']],
    3: [
      ['vu-mittelalter', '2.–11.', 'franken mittelalter burg mastadt kloster babenberger'],
      ['vu-neuzeit', '12.–21.', 'entdecker reformation absolutismus revolution napoleon nordamerika neuewelt'],
      ['vu-oesterreich', '22.–31.', 'mariatheresia monarchie bundeslaender grosslandschaften wiese tourismus'],
      ['vu-wasser', '32.–42.', 'wasser gewaesser meer zelle']],
    4: [
      ['vu-gesundheit', '3.–11.', 'nerven herz atmung verdauung sinne pubertaet schwanger sucht naehrstoffe ernaehrung'],
      ['vu-europa', '12.–34.', 'europa naturraum industrie imperialismus monarchie ersterkrieg zwischenkrieg ns zweiterkrieg nachkrieg kalterkrieg eu zusammenleben atom'],
      ['vu-boden', '35.–42.', 'gesteine boden erdoel eisen klimawandel china russland']]
  };
  const by = {}; UB.topics.forEach(t => { by[t.id] = t; });
  const neu = {};
  Object.keys(PLAN).forEach(k => PLAN[k].forEach(([a, , themen]) => themen.split(' ').forEach((s, i) => {
    const t = by['vu-' + s]; if (!t) return;
    const n = neu[t.id] = neu[t.id] || { epochen: {}, rang: {} }; (n.epochen[k] = n.epochen[k] || []).push(a); n.rang[k + a] = i;
  })));
  Object.keys(neu).forEach(id => { const t = by[id], n = neu[id]; t.klassen = Object.keys(n.epochen).map(Number); t.area = n.epochen[t.klassen[0]][0]; Object.assign(t, n); });
})();
