/* iKM PLUS – gemeinsame Auswertungsseite am Ende der Lösung (Deutsch, Mathematik, Englisch):
   welche Aufgaben zu welchem Kompetenzbereich gehören, wie viele Punkte es gibt, und eine Klassenliste zum Eintragen. */
(function () {
  const { esc } = UB;
  // o.groups: [{ k: 'SK1', name: 'Informationen entnehmen', nums: ['1', '3'], max: 2 }]
  // o.split: Anzahl der Bereiche in der linken Tabelle (sonst eine Tabelle) · o.total: Gesamtpunkte (sonst Summe) · o.rule: Bewertungsregel
  UB.ikmEval = function (o) {
    const total = o.total != null ? o.total : o.groups.reduce((a, g) => a + g.max, 0);
    const map = (gs) => '<table class="ubt ikm-evm"><tr><th>Bereich</th><th>Aufgaben</th><th>Punkte</th></tr>' +
      gs.map(g => '<tr><td><b>' + esc(g.k) + '</b> ' + esc(g.name) + '</td><td>' + (g.nums.length ? g.nums.join(', ') : '–') + '</td><td>' + g.max + '</td></tr>').join('') + '</table>';
    let h = '<div class="ikm-ev"><div class="ikm-trtitle">Auswertung nach Kompetenzbereichen<span>' + o.rule + '</span></div>';
    h += o.split ? '<div class="ikm-evmaps">' + map(o.groups.slice(0, o.split)) + map(o.groups.slice(o.split)) + '</div>' : map(o.groups);
    h += '<div class="ikm-evtot">Gesamt: <b>' + total + ' Punkte</b>' + (o.totalNote ? ' ' + o.totalNote : '') + '</div>';
    h += '<div class="ikm-evh">Klassenliste: Punkte je Bereich eintragen. Bereiche, in denen viele unter der Hälfte der Punkte bleiben, gezielt üben.</div>';
    h += '<table class="ubt ikm-evk"><tr><th>Nr.</th><th>Name</th>' + o.groups.map(g => '<th>' + esc(g.k) + '<small>/' + g.max + '</small></th>').join('') + '<th>Gesamt<small>/' + total + '</small></th></tr>';
    for (let r = 1; r <= (o.rows || 24); r++) h += '<tr><td>' + r + '</td><td></td>' + o.groups.map(() => '<td></td>').join('') + '<td></td></tr>';
    h += '<tr class="ikm-evs"><td></td><td>Klasse (Ø)</td>' + o.groups.map(() => '<td></td>').join('') + '<td></td></tr></table></div>';
    return h;
  };
})();
