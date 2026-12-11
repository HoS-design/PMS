/* iKM PLUS – Deutsch, Sprachbewusstsein (Bonusmodul), 3./4. Klasse (7./8. Schulstufe).
   Vier Kompetenzfelder wie in der iKM PLUS:
   KF1 Text- und Satzstrukturen (Satzglieder, Umstellprobe, Gliedsätze, Beistrich, Zeitformen, Verweis- und Bindewörter, Passiv, Konjunktiv)
   KF2 Wortarten und Wortstrukturen (Wortart im Satz, Großschreibung von Nominalisierungen, Wortfamilie, Zusammensetzung, Ableitung)
   KF3 Wortschatz und sprachliche Ausdrucksmittel (Synonym im Zusammenhang, Gegenteil, Oberbegriff, Redewendungen, Sprachebenen)
   KF4 Rechtschreibbewusstsein (Stammprinzip, Verlängern, Dehnung und Schärfung, Fehler finden, Rechtschreibprogramm, Fremdwörter, Wörterbuch)
   Je Blatt 12 Aufgaben, drei je Kompetenzfeld. Formate: eine aus vier (A–D), Richtig-falsch- bzw. Groß-klein-Tabelle, kurze offene Antwort.
   Stufe 1–2: 3. Klasse · Stufe 3–4: 4. Klasse. Alle Sätze sind eigens geschrieben. */
(function () {
  const { sol, box, lines, table, esc } = UB;
  const pick = (rng, a) => a[rng.int(a.length)];
  const L4 = 'ABCD';
  const KF = { 1: 'Text- und Satzstrukturen', 2: 'Wortarten und Wortstrukturen', 3: 'Wortschatz und Ausdrucksmittel', 4: 'Rechtschreibbewusstsein' };
  const KFS = { 1: 'KF1 · Satzstrukturen', 2: 'KF2 · Wortarten', 3: 'KF3 · Wortschatz', 4: 'KF4 · Rechtschreibung' };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const u = (s) => '<u>' + s + '</u>';

  // ------------------------------------------------------------ Antwortformate
  function mc(rng, q, opts, wide) {
    const o = rng.shuffle(opts.map((t, i) => [t, i === 0]));
    const w = wide || o.some(x => String(x[0]).replace(/<[^>]+>/g, '').length > 30);
    const cell = (x, k, s) => '<div class="ikm-opt">' + (s && x[1] ? '<span class="cbox on">' + sol('✗') + '</span>' : box) + ' <b>' + L4[k] + '</b>&nbsp; ' + x[0] + '</div>';
    const grid = (s) => '<div class="ikm-opts' + (w ? ' w1' : '') + '">' + o.map((x, k) => cell(x, k, s)).join('') + '</div>';
    return { q, body: grid(false), sol: grid(true) };
  }
  // Tabelle mit zwei Spalten zum Ankreuzen; rows: [[Text, true = erste Spalte], …]
  function tf(q, rows, head, cols) {
    const c = cols || ['richtig', 'falsch'], h = [head || 'Aussage'].concat(c);
    return { q, body: table(h, rows.map(r => [r[0], box, box]), 'center-cols ikm-tf'), sol: table(h, rows.map(r => [r[0], r[1] ? sol('✗') : '', r[1] ? '' : sol('✗')]), 'center-cols ikm-tf') };
  }
  const open = (q, n, model) => ({ q, body: lines(n), sol: '<div class="ikm-model">' + sol(model) + '</div>' });
  // 1–3 richtige Zeilen aus einem Vorrat [[Text, wahr, Schlüssel], …]; je Schlüssel höchstens eine Zeile
  function rowsOf(rng, pool, n) {
    let rows, tries = 0;
    do { const seen = new Set(); rows = rng.shuffle(pool).filter(r => !seen.has(r[2]) && seen.add(r[2])).slice(0, n || 4); }
    while ((rows.filter(r => r[1]).length < 1 || rows.filter(r => r[1]).length > 3) && ++tries < 50);
    return rows.map(r => [r[0], r[1]]);
  }

  // ================================================================ KF1 Text- und Satzstrukturen
  // Satzglieder: S Subjekt, P Prädikat, D Dativobjekt, A Akkusativobjekt, Z Zeit, O Ort, M Art und Weise, G Grund
  const SG = [
    [['am Montag', 'Z'], ['schenkt', 'P'], ['die Oma', 'S'], ['ihrem Enkel', 'D'], ['ein Fahrrad', 'A']],
    [['der Hausmeister', 'S'], ['repariert', 'P'], ['heute', 'Z'], ['die kaputte Heizung', 'A']],
    [['Lena', 'S'], ['zeigt', 'P'], ['ihrer Freundin', 'D'], ['das neue Handy', 'A']],
    [['wegen des Regens', 'G'], ['spielen', 'P'], ['die Kinder', 'S'], ['in der Turnhalle', 'O']],
    [['mein Bruder', 'S'], ['fährt', 'P'], ['jeden Morgen', 'Z'], ['zur Schule', 'O']],
    [['die Lehrerin', 'S'], ['erklärt', 'P'], ['der Klasse', 'D'], ['die Aufgabe', 'A'], ['sehr genau', 'M']],
    [['im Sommer', 'Z'], ['besuchen', 'P'], ['wir', 'S'], ['unsere Verwandten', 'A'], ['in Kärnten', 'O']],
    [['Paul', 'S'], ['schreibt', 'P'], ['seinem Opa', 'D'], ['einen langen Brief', 'A']],
    [['nach der Schule', 'Z'], ['treffen', 'P'], ['wir', 'S'], ['unsere Freunde', 'A'], ['im Park', 'O']],
    [['wegen der Hitze', 'G'], ['bleiben', 'P'], ['viele Leute', 'S'], ['zu Hause', 'O']],
    [['der Trainer', 'S'], ['gibt', 'P'], ['jedem Spieler', 'D'], ['einen Tipp', 'A']],
    [['gestern Abend', 'Z'], ['las', 'P'], ['meine Schwester', 'S'], ['ein spannendes Buch', 'A']],
    [['der Bäcker', 'S'], ['verkauft', 'P'], ['frisches Brot', 'A'], ['am Hauptplatz', 'O']],
    [['am Wochenende', 'Z'], ['hilft', 'P'], ['Tim', 'S'], ['seinem Vater', 'D'], ['im Garten', 'O']],
    [['die Schülerinnen', 'S'], ['präsentieren', 'P'], ['ihr Projekt', 'A'], ['stolz', 'M']],
    [['aus Neugier', 'G'], ['öffnete', 'P'], ['Mia', 'S'], ['das Paket', 'A']],
    [['der Arzt', 'S'], ['untersucht', 'P'], ['den Patienten', 'A'], ['gründlich', 'M']],
    [['im Winter', 'Z'], ['füttern', 'P'], ['wir', 'S'], ['die Vögel', 'A'], ['im Garten', 'O']]
  ];
  const ROLE_A = { S: 'Subjekt', P: 'Prädikat', D: 'Dativobjekt', A: 'Akkusativobjekt', Z: 'Adverbiale', O: 'Adverbiale', M: 'Adverbiale', G: 'Adverbiale' };
  const ROLE_B = { S: 'Subjekt', P: 'Prädikat', D: 'Dativobjekt', A: 'Akkusativobjekt', Z: 'Adverbiale der Zeit', O: 'Adverbiale des Ortes', M: 'Adverbiale der Art und Weise', G: 'Adverbiale des Grundes' };
  const FRAGE = { S: 'Wer oder was?', P: 'Was tut jemand? (das Verb)', D: 'Wem?', A: 'Wen oder was?', Z: 'Wann?', O: 'Wo? Wohin?', M: 'Wie?', G: 'Warum?' };
  const sentence = (parts, mark) => cap(parts.map((p, i) => (i === mark ? u(p[0]) : p[0])).join(' ')).replace(/^<u>(.)/, (m, c) => '<u>' + c.toUpperCase()) + '.';
  const sgKey = (s) => '#sg#' + s.map(p => p[0]).join(' ');
  const satzglied = (rng, b) => {
    const s = rng.fresh(SG, 1, sgKey)[0], R = b ? ROLE_B : ROLE_A;
    let i; do { i = rng.int(s.length); } while (!b && s[i][1] === 'P' && rng.int(3));
    const right = R[s[i][1]], all = [...new Set(Object.values(R))].filter(x => x !== right);
    const it = mc(rng, 'Welches Satzglied ist unterstrichen?<div class="ikm-claim">' + sentence(s, i) + '</div>', [right].concat(rng.shuffle(all).slice(0, 3)), b);
    it.solx = 'Frageprobe: ' + FRAGE[s[i][1]] + ' → ' + right; return it;
  };
  const zaehlen = (rng) => {
    const s = rng.fresh(SG, 1, sgKey)[0], n = s.length, w = s.reduce((a, p) => a + p[0].split(' ').length, 0);
    const opts = [n, n + 1, n - 1, w === n || w === n + 1 || w === n - 1 ? n + 2 : w].map(String);
    const it = mc(rng, 'Wie viele Satzglieder hat dieser Satz? Tipp: Was bei der Umstellprobe zusammenbleibt, ist ein Satzglied.<div class="ikm-claim">' + sentence(s, -1) + '</div>', opts);
    it.solx = s.map(p => p[0]).join(' | ') + ' → ' + n + ' Satzglieder'; return it;
  };
  const umstellen = (rng) => {
    const s = rng.fresh(SG.filter(x => x.length >= 4), 1, sgKey)[0], v = s.findIndex(p => p[1] === 'P');
    const rest = s.filter((p, i) => i !== v);
    // nach dem Prädikat zuerst das Subjekt, dann die übrigen Satzglieder in der Ausgangsreihenfolge
    const mk = (first) => { const o = rest.filter(p => p !== first); o.sort((x, y) => (y[1] === 'S') - (x[1] === 'S')); return cap([first[0], s[v][0]].concat(o.map(p => p[0])).join(' ')) + '.'; };
    const firsts = rng.shuffle(rest.filter(p => p !== s[0]));
    const multi = rest.find(p => p[0].split(' ').length > 1 && p !== s[0]) || rest.find(p => p[0].split(' ').length > 1);
    const pool = [[mk(firsts[0]), true, 't1'], [firsts[1] ? mk(firsts[1]) : mk(s[0]), true, 't2']];
    // falsch: Verb an dritter Stelle
    // (zweites Satzglied nie mit „der/des“, sonst könnte ein Genitiv entstehen)
    const pr = rest.flatMap((x, i) => rest.map((y, j) => [x, y, i, j])).filter(q => q[2] !== q[3] && !/^(der|des) /.test(q[1][0]))[0];
    pool.push([cap([pr[0][0], pr[1][0], s[v][0]].concat(rest.filter(p => p !== pr[0] && p !== pr[1]).map(p => p[0])).join(' ')) + '.', false, 'f1']);
    // falsch: ein Satzglied auseinandergerissen
    if (multi) { const ws = multi[0].split(' '), last = ws.pop(); pool.push([cap([last, s[v][0]].concat(s.filter((p, i) => i !== v).map(p => (p === multi ? ws.join(' ') : p[0]))).join(' ')) + '.', false, 'f2']); }
    const it = tf('Ausgangssatz: <i>' + sentence(s, -1) + '</i> Welche Sätze sind richtig umgestellt? Kreuze bei jedem Satz an.', rng.shuffle(pool).map(r => [r[0], r[1]]), 'Umgestellter Satz');
    it.solx = 'Satzglieder bleiben zusammen, das Prädikat steht an zweiter Stelle.'; return it;
  };
  const ZF = {
    a: [['Die Katze schläft auf dem Sofa.', 'Präsens'], ['Wir spielen im Hof Fußball.', 'Präsens'], ['Der Zug fährt um acht Uhr ab.', 'Präsens'],
      ['Die Katze schlief auf dem Sofa.', 'Präteritum'], ['Wir spielten im Hof Fußball.', 'Präteritum'], ['Lisa las ein spannendes Buch.', 'Präteritum'],
      ['Die Katze hat auf dem Sofa geschlafen.', 'Perfekt'], ['Wir haben im Hof Fußball gespielt.', 'Perfekt'], ['Der Zug ist um acht Uhr abgefahren.', 'Perfekt'],
      ['Die Katze wird auf dem Sofa schlafen.', 'Futur I'], ['Wir werden im Hof Fußball spielen.', 'Futur I'], ['Lisa wird ein Buch lesen.', 'Futur I']],
    b: [['Als wir ankamen, war der Zug schon abgefahren.', 'Plusquamperfekt'], ['Nachdem Lisa gegessen hatte, ging sie hinaus.', 'Plusquamperfekt'],
      ['Bis morgen wird er das Buch gelesen haben.', 'Futur II'], ['Bis zum Abend werden wir das Zimmer aufgeräumt haben.', 'Futur II'],
      ['Wir haben im Hof Fußball gespielt.', 'Perfekt'], ['Der Zug fuhr pünktlich ab.', 'Präteritum'], ['Morgen wird es regnen.', 'Futur I'], ['Die Katze hatte das Futter gefressen.', 'Plusquamperfekt']]
  };
  const zeitform = (rng, b) => {
    const x = rng.fresh(ZF[b ? 'b' : 'a'], 1, z => '#zf#' + z[0])[0], all = b ? ['Präsens', 'Präteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I', 'Futur II'] : ['Präsens', 'Präteritum', 'Perfekt', 'Futur I', 'Plusquamperfekt'];
    const it = mc(rng, 'In welcher Zeitform steht der Satz?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(rng.shuffle(all.filter(t => t !== x[1])).slice(0, 3)));
    it.solx = x[1]; return it;
  };
  const ZB = [['Morgen schreiben wir die Schularbeit.', 'in der Zukunft', 'Das Wort „morgen“ zeigt die Zukunft, obwohl das Verb im Präsens steht.'],
    ['Nächste Woche fahren wir nach Wien.', 'in der Zukunft', '„Nächste Woche“ zeigt die Zukunft; das Präsens wird oft für Zukünftiges verwendet.'],
    ['Pst! Das Baby schläft gerade.', 'jetzt gerade', '„gerade“ zeigt: Es passiert in diesem Moment.'],
    ['Wasser gefriert bei 0 °C.', 'immer (das gilt allgemein)', 'Das gilt immer – Präsens für allgemeine Aussagen.'],
    ['Stell dir vor: Gestern komme ich nach Hause, und im Garten steht ein Pferd!', 'in der Vergangenheit', '„Gestern“ zeigt die Vergangenheit; das Präsens macht die Erzählung lebendig.'],
    ['Die Sonne geht im Osten auf.', 'immer (das gilt allgemein)', 'Das gilt jeden Tag – Präsens für allgemeine Aussagen.']];
  const zeitbezug = (rng) => {
    const x = rng.fresh(ZB, 1, z => '#zb#' + z[0])[0];
    const it = mc(rng, 'Das Verb in diesem Satz steht im Präsens. Wann passiert das?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(['in der Zukunft', 'jetzt gerade', 'in der Vergangenheit', 'immer (das gilt allgemein)'].filter(t => t !== x[1]).slice(0, 3)));
    it.solx = x[2]; return it;
  };
  const BS = [['Ich glaube, dass es morgen regnet.', 'Ich glaube dass es morgen regnet.', 'dass'],
    ['Wir kaufen Äpfel, Birnen und Bananen.', 'Wir kaufen Äpfel, Birnen, und Bananen.', 'auf'],
    ['Als es dunkel wurde, gingen wir nach Hause.', 'Als es dunkel wurde gingen wir nach Hause.', 'als'],
    ['Mein Freund, der in Graz wohnt, besucht mich.', 'Mein Freund der in Graz wohnt, besucht mich.', 'rel'],
    ['Sie fragte, ob wir mitkommen.', 'Sie fragte ob wir mitkommen.', 'ob'],
    ['Weil es regnete, blieben wir drinnen.', 'Weil es regnete blieben wir drinnen.', 'weil'],
    ['Der Hund bellt laut.', 'Der Hund, bellt laut.', 'einf'],
    ['Komm bitte, wenn du Zeit hast.', 'Komm bitte wenn du Zeit hast.', 'wenn'],
    ['Er lachte, denn der Witz war lustig.', 'Er lachte denn, der Witz war lustig.', 'denn']];
  const beistrich = (rng) => {
    const xs = rng.shuffle(BS).slice(0, 4); let ok; do { ok = xs.map(() => rng.int(2) === 1); } while (ok.filter(Boolean).length < 1 || ok.filter(Boolean).length > 3);
    const it = tf('Sind die Beistriche (Kommas) richtig gesetzt? Kreuze bei jedem Satz an.', xs.map((x, i) => [ok[i] ? x[0] : x[1], ok[i]]), 'Satz');
    it.solx = 'Gliedsätze (mit dass, weil, als, ob, wenn, der …) werden mit Beistrich abgetrennt; vor „und“ in einer Aufzählung steht kein Beistrich.'; return it;
  };
  const BZ = [['Lisa hat ihrer Oma einen Kuchen gebacken. ' + u('Er') + ' war noch warm.', 'der Kuchen', ['Lisa', 'die Oma', 'Lisas Opa']],
    ['Der Trainer lobte die Spielerinnen, weil ' + u('sie') + ' so gut gekämpft hatten.', 'die Spielerinnen', ['der Trainer', 'die Zuschauer', 'die Gegnerinnen']],
    ['Ben fand im Park eine Geldbörse. ' + u('Dort') + ' hatte sie jemand verloren.', 'im Park', ['bei Ben', 'in der Geldbörse', 'zu Hause']],
    ['Mein Bruder hat einen neuen Laptop. ' + u('Diesen') + ' hat er selbst bezahlt.', 'den Laptop', ['meinen Bruder', 'mich', 'das Geld']],
    ['Tom rief Max an, aber ' + u('er') + ' ging nicht ans Telefon.', 'Max', ['Tom', 'das Telefon', 'beide Buben']],
    ['Die Schüler bauten ein Vogelhaus. Im Winter hängten sie ' + u('es') + ' in einen Baum.', 'das Vogelhaus', ['den Baum', 'den Winter', 'die Schüler']],
    ['Anna und ihre Mutter gehen einkaufen. ' + u('Diese') + ' braucht neue Schuhe.', 'die Mutter', ['Anna', 'beide', 'die Verkäuferin']],
    ['Die Klasse 3b hat den Wettbewerb gewonnen. ' + u('Darüber') + ' freut sich die Direktorin.', 'den Sieg der Klasse 3b', ['die Direktorin', 'die Klasse 3a', 'einen neuen Wettbewerb']]];
  const bezug = (rng) => {
    const x = rng.fresh(BZ, 1, z => '#bz#' + z[0])[0];
    const it = mc(rng, 'Worauf bezieht sich das unterstrichene Wort?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(x[2]));
    it.solx = 'Verweiswörter (er, sie, es, dort, diese …) beziehen sich auf etwas, das schon genannt wurde: hier ' + x[1] + '.'; return it;
  };
  const BW = [['Ich nehme einen Schirm mit, ___ es regnen könnte.', 'weil', ['obwohl', 'sodass', 'ob']],
    ['Wir gehen trotzdem spazieren, ___ es regnet.', 'obwohl', ['weil', 'damit', 'dass']],
    ['Ich lerne Vokabeln, ___ ich die Schularbeit schaffe.', 'damit', ['obwohl', 'als', 'ob']],
    ['Es war schon spät. ___ gingen wir nach Hause.', 'Deshalb', ['Obwohl', 'Trotzdem', 'Damit']],
    ['Ich weiß nicht, ___ er heute kommt.', 'ob', ['weil', 'damit', 'obwohl']],
    ['Sie hat viel geübt. ___ hat sie gewonnen.', 'Deshalb', ['Obwohl', 'Trotzdem', 'Ob']],
    ['___ ich nach Hause kam, war niemand da.', 'Als', ['Ob', 'Obwohl', 'Damit']]];
  const bindewort = (rng) => {
    const x = rng.fresh(BW, 1, z => '#bw#' + z[0])[0];
    const it = mc(rng, 'Welches Wort passt in die Lücke?<div class="ikm-claim">' + x[0].replace('___', '______') + '</div>', [x[1]].concat(x[2]));
    it.solx = x[0].replace('___', x[1]); return it;
  };
  const PV = [['Der Gärtner gießt die Blumen.', 'Die Blumen werden vom Gärtner gegossen.', 'Die Blumen wurden vom Gärtner gegossen.', 'Der Gärtner wird die Blumen gießen.', 'Die Blumen haben vom Gärtner gegossen.'],
    ['Die Polizei sucht den Dieb.', 'Der Dieb wird von der Polizei gesucht.', 'Der Dieb wurde von der Polizei gesucht.', 'Die Polizei wird den Dieb suchen.', 'Der Dieb ist von der Polizei suchen.'],
    ['Der Mechaniker repariert das Auto.', 'Das Auto wird vom Mechaniker repariert.', 'Das Auto wurde vom Mechaniker repariert.', 'Der Mechaniker wird das Auto reparieren.', 'Das Auto hat vom Mechaniker repariert.'],
    ['Die Lehrerin korrigiert die Tests.', 'Die Tests werden von der Lehrerin korrigiert.', 'Die Tests wurden von der Lehrerin korrigiert.', 'Die Lehrerin wird die Tests korrigieren.', 'Die Tests haben von der Lehrerin korrigiert.'],
    ['Die Kinder schmücken die Klasse.', 'Die Klasse wird von den Kindern geschmückt.', 'Die Klasse wurde von den Kindern geschmückt.', 'Die Kinder werden die Klasse schmücken.', 'Die Klasse hat von den Kindern geschmückt.'],
    ['Der Bäcker backt das Brot.', 'Das Brot wird vom Bäcker gebacken.', 'Das Brot wurde vom Bäcker gebacken.', 'Der Bäcker wird das Brot backen.', 'Das Brot hat vom Bäcker gebacken.'],
    ['Die Trainerin lobt die Mannschaft.', 'Die Mannschaft wird von der Trainerin gelobt.', 'Die Mannschaft wurde von der Trainerin gelobt.', 'Die Trainerin wird die Mannschaft loben.', 'Die Mannschaft hat von der Trainerin gelobt.']];
  const passiv = (rng) => {
    const x = rng.fresh(PV, 1, z => '#pv#' + z[0])[0];
    const it = mc(rng, 'Welcher Satz ist das <b>Passiv</b> (gleiche Zeitform) von diesem Satz?<div class="ikm-claim">' + x[0] + '</div>', x.slice(1), true);
    it.solx = 'Passiv Präsens: werden + Partizip (' + x[1] + ')'; return it;
  };
  const KJ = [['Lisa sagt: „Ich habe keine Zeit.“', 'Lisa sagt, sie ___ keine Zeit.', 'habe', ['hat', 'hatte', 'haben']],
    ['Tom sagt: „Ich bin krank.“', 'Tom sagt, er ___ krank.', 'sei', ['ist', 'war', 'seid']],
    ['Die Lehrerin sagt: „Der Test findet am Montag statt.“', 'Die Lehrerin sagt, der Test ___ am Montag statt.', 'finde', ['findet', 'fand', 'finden']],
    ['Mia sagt: „Ich kann nicht kommen.“', 'Mia sagt, sie ___ nicht kommen.', 'könne', ['kann', 'konnte', 'können']],
    ['Der Arzt sagt: „Das Kind muss im Bett bleiben.“', 'Der Arzt sagt, das Kind ___ im Bett bleiben.', 'müsse', ['muss', 'musste', 'müssen']],
    ['Jonas sagt: „Ich weiß die Antwort.“', 'Jonas sagt, er ___ die Antwort.', 'wisse', ['weiß', 'wusste', 'wissen']]];
  const konjunktiv = (rng) => {
    const x = rng.fresh(KJ, 1, z => '#kj#' + z[0])[0];
    const it = mc(rng, 'Gib den Satz in der indirekten Rede wieder. Welche Form (Konjunktiv I) passt?<div class="ikm-claim">' + x[0] + '<br>→ ' + x[1].replace('___', '______') + '</div>', [x[2]].concat(x[3]));
    it.solx = x[1].replace('___', x[2]) + ' (Konjunktiv I)'; return it;
  };
  const GS = { ja: ['Ich freue mich, weil morgen die Ferien beginnen.', 'Als wir ankamen, regnete es.', 'Das ist das Buch, das ich dir empfohlen habe.', 'Sie hofft, dass der Bus pünktlich kommt.', 'Wenn du Zeit hast, ruf mich an.', 'Obwohl es kalt war, gingen wir schwimmen.', 'Der Hund, der im Garten bellt, gehört Tom.'],
    nein: ['Ich freue mich, denn morgen beginnen die Ferien.', 'Wir kamen an, und es regnete.', 'Dieses Buch habe ich dir empfohlen.', 'Sie hofft auf einen pünktlichen Bus.', 'Es regnete, aber wir gingen trotzdem hinaus.', 'Ruf mich bitte heute Abend an.', 'Es war kalt, trotzdem gingen wir schwimmen.', 'Im Garten bellt der Hund von Tom.'] };
  const gliedsatz = (rng) => {
    const r = pick(rng, GS.ja), it = mc(rng, 'In welchem Satz steht ein <b>Gliedsatz</b> (Nebensatz)?', [r].concat(rng.shuffle(GS.nein).slice(0, 3)), true);
    it.solx = 'Im Gliedsatz steht das gebeugte Verb am Ende (' + r.replace(/\.$/, '') + '). Nach „denn“, „und“, „aber“ folgt ein Hauptsatz.'; return it;
  };

  const SZ = [['Komm bitte sofort her', '!', 'Aufforderungssatz'], ['Wann beginnt das Konzert', '?', 'Fragesatz'], ['Der Zug hat heute Verspätung', '.', 'Aussagesatz'],
    ['Was für ein schöner Tag', '!', 'Ausrufesatz'], ['Hast du deine Hausübung gemacht', '?', 'Fragesatz'], ['Unsere Schule hat einen neuen Turnsaal', '.', 'Aussagesatz'],
    ['Mach bitte das Fenster zu', '!', 'Aufforderungssatz'], ['Wie spät ist es', '?', 'Fragesatz'], ['Im Winter wird es früh dunkel', '.', 'Aussagesatz'], ['Hör sofort damit auf', '!', 'Aufforderungssatz']];
  const satzart = (rng) => {
    const x = rng.fresh(SZ, 1, z => '#sz#' + z[0])[0];
    const it = mc(rng, 'Welche Satzart ist das?<div class="ikm-claim">' + x[0] + x[1] + '</div>', [x[2]].concat(['Aussagesatz', 'Fragesatz', 'Aufforderungssatz', 'Ausrufesatz'].filter(o => o !== x[2])));
    it.solx = x[2] + (x[2] === 'Aufforderungssatz' ? ': Jemand soll etwas tun.' : x[2] === 'Ausrufesatz' ? ': Ein Gefühl wird ausgedrückt.' : x[2] === 'Fragesatz' ? ': Jemand möchte etwas wissen.' : ': Etwas wird festgestellt.'); return it;
  };
  const WR = [['Lena fragt: „Kommst du mit?“', 'Lena fragt „Kommst du mit?“'], ['„Ich komme gleich“, ruft Max.', '„Ich komme gleich.“, ruft Max.'],
    ['„Wo warst du?“, fragt die Mutter.', '„Wo warst du“? fragt die Mutter.'], ['Der Trainer sagt: „Heute laufen wir.“', 'Der Trainer sagt: „heute laufen wir.“'],
    ['„Pass auf!“, schreit Tim.', '„Pass auf“! schreit Tim.'], ['„Morgen“, sagt Oma, „backen wir einen Kuchen.“', '„Morgen“ sagt Oma „backen wir einen Kuchen.“'],
    ['Mia ruft: „Ich habe gewonnen!“', 'Mia ruft: „Ich habe gewonnen“!']];
  const woertlich = (rng) => {
    const xs = rng.shuffle(WR).slice(0, 4); let ok; do { ok = xs.map(() => rng.int(2) === 1); } while (ok.filter(Boolean).length < 1 || ok.filter(Boolean).length > 3);
    const it = tf('Ist die wörtliche Rede richtig geschrieben? Kreuze bei jedem Satz an.', xs.map((x, i) => [ok[i] ? x[0] : x[1], ok[i]]), 'Satz');
    it.solx = 'Steht der Begleitsatz vorne, folgt ein Doppelpunkt. Steht er hinten, folgt nach dem Schlusszeichen ein Beistrich; ein Punkt fällt dann weg. Frage- und Rufzeichen stehen vor dem Schlusszeichen.'; return it;
  };

  // ================================================================ KF2 Wortarten und Wortstrukturen
  const WA = {
    a: [['Das ' + u('Laufen') + ' macht mir Spaß.', 'Nomen'], ['Wir ' + u('laufen') + ' jeden Tag um den See.', 'Verb'], ['Der Hund ist sehr ' + u('schnell') + '.', 'Adjektiv'],
      ['Die Katze schläft ' + u('auf') + ' dem Sofa.', 'Präposition'], ['Ich bleibe zu Hause, ' + u('weil') + ' ich krank bin.', 'Konjunktion'], [u('Sie') + ' hat mir geholfen.', 'Pronomen'],
      ['Ich mag ' + u('das') + ' Buch.', 'Artikel'], ['Beim ' + u('Lesen') + ' vergesse ich die Zeit.', 'Nomen'], ['Das ist ein ' + u('spannender') + ' Film.', 'Adjektiv'],
      ['Wir treffen uns ' + u('nach') + ' der Schule.', 'Präposition'], ['Er sagt, ' + u('dass') + ' er kommt.', 'Konjunktion'], ['Kannst du ' + u('mir') + ' helfen?', 'Pronomen']],
    b: [['Wir gehen ' + u('morgen') + ' ins Kino.', 'Adverb'], ['Sie wohnt ' + u('dort') + '.', 'Adverb'], ['Wir wünschen dir alles ' + u('Gute') + '.', 'Nomen'],
      ['Das Buch, ' + u('das') + ' du mir geliehen hast, ist spannend.', 'Pronomen'], ['Ich hoffe, ' + u('dass') + ' du kommst.', 'Konjunktion'], ['Das ' + u('Schwimmen') + ' im See ist erlaubt.', 'Nomen'],
      ['Er kam ' + u('trotz') + ' des Regens.', 'Präposition'], ['Sie singt ' + u('gern') + '.', 'Adverb'], ['Er ' + u('wird') + ' bald kommen.', 'Verb'], ['Das war ein ' + u('langer') + ' Tag.', 'Adjektiv']]
  };
  const wortart = (rng, b) => {
    const x = rng.fresh(WA[b ? 'b' : 'a'], 1, z => '#wa#' + z[0])[0], all = ['Nomen', 'Verb', 'Adjektiv', 'Pronomen', 'Präposition', 'Konjunktion', 'Artikel'].concat(b ? ['Adverb'] : []);
    const it = mc(rng, 'Welche Wortart ist das unterstrichene Wort in diesem Satz?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(rng.shuffle(all.filter(w => w !== x[1])).slice(0, 3)));
    it.solx = x[1]; return it;
  };
  const GK = [['Beim LESEN vergesse ich die Zeit.', true, 'lesen'], ['Ich will heute noch LESEN.', false, 'lesen'],
    ['Das laute SINGEN stört die Nachbarn.', true, 'singen'], ['Wir SINGEN im Chor.', false, 'singen'],
    ['Ich wünsche dir alles GUTE.', true, 'gut'], ['Das war eine GUTE Idee.', false, 'gut'],
    ['Wir haben nichts NEUES erfahren.', true, 'neu'], ['Hast du ein NEUES Handy?', false, 'neu'],
    ['Zum LERNEN brauche ich Ruhe.', true, 'lernen'], ['Ich muss noch LERNEN.', false, 'lernen'],
    ['Am MORGEN ist es kalt.', true, 'morgen'], ['Wir fahren MORGEN weg.', false, 'morgen'],
    ['Am ABEND gehen wir spazieren.', true, 'abend'], ['Wir gehen ABENDS spazieren.', false, 'abend'],
    ['Das LACHEN tut gut.', true, 'lachen'], ['Alle LACHEN über den Witz.', false, 'lachen']];
  const grossklein = (rng) => {
    const it = tf('Das Wort in GROSSBUCHSTABEN: Schreibt man es groß oder klein? Kreuze an.', rowsOf(rng, GK), 'Satz', ['groß', 'klein']);
    it.solx = 'Groß, wenn ein Begleiter davorsteht oder davorstehen kann (das, beim, zum, am, alles, nichts, etwas): Dann ist das Wort ein Nomen.'; return it;
  };
  const WF = [['fahren', ['Fahrrad', 'Abfahrt', 'Fahrer'], 'Farbe'], ['spielen', ['Spielplatz', 'Mitspieler', 'verspielt'], 'Spiegel'], ['lesen', ['Lesebuch', 'Leser', 'lesbar'], 'lösen'],
    ['Haus', ['Häuschen', 'Hausaufgabe', 'häuslich'], 'Hase'], ['fallen', ['Unfall', 'Abfall', 'Einfall'], 'Falte'], ['kalt', ['Kälte', 'erkälten', 'eiskalt'], 'Kalb'],
    ['fliegen', ['Flugzeug', 'Abflug', 'Flieger'], 'Flagge'], ['schreiben', ['Schrift', 'Schreibtisch', 'beschreiben'], 'schreien']];
  const wortfamilie = (rng) => {
    const x = rng.fresh(WF, 1, z => '#wf#' + z[0])[0];
    const it = mc(rng, 'Welches Wort gehört <b>nicht</b> zur Wortfamilie „' + x[0] + '“?', [x[2]].concat(x[1]));
    it.solx = '„' + x[2] + '“ sieht ähnlich aus, hat aber einen anderen Wortstamm. Die anderen Wörter sind mit „' + x[0] + '“ verwandt.'; return it;
  };
  const GW = [['Welches Wort bezeichnet eine Art von <b>Schuh</b>?', 'Hausschuh', ['Schuhgeschäft', 'Schuhband', 'Schuhcreme']],
    ['Welches Wort bezeichnet eine Art von <b>Tasche</b>?', 'Schultasche', ['Taschenlampe', 'Taschengeld', 'Taschenmesser']],
    ['Welches Wort bezeichnet eine Art von <b>Geld</b>?', 'Taschengeld', ['Geldbörse', 'Geldautomat', 'Geldstrafe']],
    ['Welches Wort bezeichnet eine Art von <b>Baum</b>?', 'Apfelbaum', ['Baumhaus', 'Baumstamm', 'Baumschule']],
    ['Welches Wort bezeichnet eine Art von <b>Haus</b>?', 'Baumhaus', ['Hausaufgabe', 'Haustür', 'Haushalt']],
    ['Welches Wort bezeichnet eine Art von <b>Ball</b>?', 'Fußball', ['Ballkleid', 'Ballspiel', 'Balljunge']]];
  const grundwort = (rng) => {
    const x = rng.fresh(GW, 1, z => '#gw#' + z[0])[0];
    const it = mc(rng, x[0], [x[1]].concat(x[2]));
    it.solx = 'Bei zusammengesetzten Nomen bestimmt das letzte Wort (Grundwort), was gemeint ist: ' + x[1] + '.'; return it;
  };
  const AB = [['frei', '-heit', 'Freiheit', 'Nomen'], ['Freund', '-lich', 'freundlich', 'Adjektiv'], ['lesen', '-bar', 'lesbar', 'Adjektiv'], ['üben', '-ung', 'Übung', 'Nomen'],
    ['schön', '-heit', 'Schönheit', 'Nomen'], ['Angst', '-lich', 'ängstlich', 'Adjektiv'], ['klein', 'ver- … -ern', 'verkleinern', 'Verb'], ['Kind', '-heit', 'Kindheit', 'Nomen'], ['klar', 'er- … -en', 'erklären', 'Verb']];
  const ableitung = (rng) => {
    const x = rng.fresh(AB, 1, z => '#ab#' + z[2])[0];
    const it = mc(rng, 'Das Wort „' + x[2] + '“ ist aus „' + x[0] + '“ und „' + x[1] + '“ gebildet. Welche Wortart ist „' + x[2] + '“?', [x[3]].concat(['Nomen', 'Adjektiv', 'Verb', 'Pronomen'].filter(w => w !== x[3]).slice(0, 3)));
    it.solx = x[1] + ' macht aus „' + x[0] + '“ ein ' + x[3] + (x[3] === 'Nomen' ? ' (großgeschrieben)' : '') + '.'; return it;
  };

  const FA = [['Ich gebe ' + u('dem Hund') + ' Futter.', 'Dativ', 'Wem gebe ich Futter?'], [u('Der Hund') + ' bellt laut.', 'Nominativ', 'Wer bellt?'],
    ['Das ist das Fahrrad ' + u('meines Bruders') + '.', 'Genitiv', 'Wessen Fahrrad ist das?'], ['Wir sehen uns ' + u('den Film') + ' an.', 'Akkusativ', 'Wen oder was sehen wir an?'],
    ['Sie hilft ' + u('ihrer Freundin') + '.', 'Dativ', 'Wem hilft sie?'], ['Er wartet auf ' + u('den Bus') + '.', 'Akkusativ', 'Auf wen oder was wartet er?'],
    ['Trotz ' + u('des Regens') + ' gehen wir hinaus.', 'Genitiv', 'Trotz wessen gehen wir hinaus?'], ['Mit ' + u('dem Rad') + ' bin ich schneller.', 'Dativ', 'Womit bin ich schneller?'],
    [u('Mein Opa') + ' erzählt gern Geschichten.', 'Nominativ', 'Wer erzählt Geschichten?'], ['Ich besuche ' + u('meine Tante') + '.', 'Akkusativ', 'Wen besuche ich?']];
  const fall = (rng) => {
    const x = rng.fresh(FA, 1, z => '#fa#' + z[0])[0];
    const it = mc(rng, 'In welchem Fall steht das unterstrichene Satzglied?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(['Nominativ', 'Genitiv', 'Dativ', 'Akkusativ'].filter(c => c !== x[1])));
    it.solx = 'Frageprobe: ' + x[2] + ' → ' + x[1]; return it;
  };
  const ST = [['Der Elefant ist ___ als das Pferd. (groß)', 'größer', ['großer', 'am größten', 'mehr groß']], ['Dieser Weg ist ___ als der andere. (kurz)', 'kürzer', ['kurzer', 'am kürzesten', 'mehr kurz']],
    ['Heute geht es mir ___ als gestern. (gut)', 'besser', ['guter', 'am besten', 'güter']], ['Ich trinke Tee ___ als Kaffee. (gern)', 'lieber', ['gerner', 'am liebsten', 'mehr gern']],
    ['Der Großglockner ist der ___ Berg Österreichs. (hoch)', 'höchste', ['höher', 'hochste', 'höhere']], ['Im Winter sind die Tage ___ als im Sommer. (kurz)', 'kürzer', ['kurzer', 'kürzeste', 'mehr kurz']],
    ['Lisa hat ___ Punkte als ich. (viel)', 'mehr', ['vieler', 'am meisten', 'mehrere']]];
  const steigerung = (rng) => {
    const x = rng.fresh(ST, 1, z => '#st#' + z[0])[0];
    const it = mc(rng, 'Welche Form passt in die Lücke?<div class="ikm-claim">' + x[0].replace('___', '______') + '</div>', [x[1]].concat(x[2]));
    it.solx = x[0].replace('___', x[1]).replace(/ \(.*\)$/, ''); return it;
  };

  // ================================================================ KF3 Wortschatz und sprachliche Ausdrucksmittel
  const SY = [['Der Film war wirklich ' + u('spannend') + '.', 'fesselnd', ['gespannt', 'langweilig', 'dehnbar']],
    ['Die Aufgabe war ' + u('leicht') + '.', 'einfach', ['federleicht', 'schwierig', 'dünn']],
    ['Kannst du mir bitte das Salz ' + u('geben') + '?', 'reichen', ['schenken', 'spenden', 'liefern']],
    ['Sie hat die Prüfung ' + u('bestanden') + '.', 'geschafft', ['ausgehalten', 'behauptet', 'verloren']],
    ['Der alte Mann ging ' + u('langsam') + ' über die Straße.', 'gemächlich', ['spät', 'leise', 'eilig']],
    ['Er hat den Brief ' + u('sofort') + ' beantwortet.', 'umgehend', ['später', 'manchmal', 'selten']],
    ['Wir müssen ' + u('rasch') + ' nach Hause.', 'schnell', ['pünktlich', 'heimlich', 'langsam']],
    ['Der Lehrer ' + u('erklärt') + ' die Aufgabe.', 'erläutert', ['befiehlt', 'vermutet', 'verspricht']]];
  const synonym = (rng) => {
    const x = rng.fresh(SY, 1, z => '#sy#' + z[0])[0];
    const it = mc(rng, 'Welches Wort kann das unterstrichene Wort <b>in diesem Satz</b> ersetzen, ohne dass sich die Bedeutung ändert?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(x[2]));
    it.solx = x[0].replace(/<u>.*?<\/u>/, x[1]); return it;
  };
  const GT = [['großzügig', 'geizig', ['klein', 'ängstlich', 'freundlich']], ['mutig', 'feige', ['schwach', 'traurig', 'leise']], ['die Ankunft', 'die Abfahrt', ['der Anfang', 'die Ausfahrt', 'der Ausflug']],
    ['erlauben', 'verbieten', ['vergessen', 'verlieren', 'entschuldigen']], ['fleißig', 'faul', ['müde', 'langsam', 'leise']], ['selten', 'häufig', ['pünktlich', 'früh', 'leicht']],
    ['billig', 'teuer', ['schön', 'neu', 'groß']], ['der Freund', 'der Feind', ['der Fremde', 'der Nachbar', 'der Bekannte']]];
  const gegenteil = (rng) => {
    const x = rng.fresh(GT, 1, z => '#gt#' + z[0])[0];
    const it = mc(rng, 'Was ist das Gegenteil von „' + x[0] + '“?', [x[1]].concat(x[2]));
    it.solx = x[0] + ' ↔ ' + x[1]; return it;
  };
  const OB = [['Tanne, Buche, Eiche, Ahorn', 'Bäume', ['Wald', 'Holz', 'Blätter']], ['Hammer, Säge, Zange, Schraubenzieher', 'Werkzeuge', ['Baumarkt', 'Eisen', 'Handwerker']],
    ['Gitarre, Geige, Flöte, Trommel', 'Musikinstrumente', ['Orchester', 'Musik', 'Noten']], ['Rose, Tulpe, Nelke, Lilie', 'Blumen', ['Garten', 'Strauß', 'Gärtnerei']],
    ['Forelle, Hecht, Karpfen, Lachs', 'Fische', ['See', 'Angel', 'Meer']], ['Jacke, Hose, Pullover, Rock', 'Kleidungsstücke', ['Kasten', 'Mode', 'Stoff']],
    ['Bus, Zug, Straßenbahn, Taxi', 'Verkehrsmittel', ['Bahnhof', 'Fahrplan', 'Straße']]];
  const oberbegriff = (rng) => {
    const x = rng.fresh(OB, 1, z => '#ob#' + z[0])[0];
    const it = mc(rng, 'Welches Wort ist der <b>Oberbegriff</b> für diese Wörter?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(x[2]));
    it.solx = x[0] + ' sind ' + x[1] + '.'; return it;
  };
  const RW = {
    a: [['Tomaten auf den Augen haben', 'etwas Offensichtliches nicht sehen', ['müde sein', 'vor Freude weinen', 'gerne Gemüse essen']],
      ['jemandem die Daumen drücken', 'jemandem Glück wünschen', ['jemanden ärgern', 'mit jemandem raufen', 'jemandem etwas versprechen']],
      ['auf dem Holzweg sein', 'sich irren', ['im Wald spazieren gehen', 'Holz sammeln', 'den Weg kennen']],
      ['ins Fettnäpfchen treten', 'etwas Peinliches sagen oder tun', ['beim Kochen helfen', 'schmutzige Schuhe haben', 'zu viel essen']],
      ['jemandem auf die Nerven gehen', 'jemanden stören', ['jemandem helfen', 'jemanden untersuchen', 'jemanden beruhigen']],
      ['etwas auf die lange Bank schieben', 'etwas aufschieben', ['Möbel verrücken', 'sich ausruhen', 'etwas verkaufen']],
      ['jemandem einen Bären aufbinden', 'jemandem eine Lüge erzählen', ['jemandem ein Stofftier schenken', 'jemanden festhalten', 'jemandem einen Rucksack geben']]],
    b: [['jemandem den Kopf waschen', 'jemanden streng tadeln', ['jemandem beim Friseur helfen', 'jemanden trösten', 'jemanden loben']],
      ['den Nagel auf den Kopf treffen', 'genau das Richtige sagen', ['sich beim Hämmern verletzen', 'etwas reparieren', 'sehr wütend werden']],
      ['jemandem reinen Wein einschenken', 'jemandem die Wahrheit sagen', ['jemanden einladen', 'jemanden betrügen', 'mit jemandem feiern']],
      ['die Katze im Sack kaufen', 'etwas kaufen, ohne es geprüft zu haben', ['ein Haustier kaufen', 'etwas sehr billig kaufen', 'etwas verstecken']],
      ['Schwein haben', 'Glück haben', ['schmutzig sein', 'auf einem Bauernhof wohnen', 'sehr hungrig sein']],
      ['sich ins Zeug legen', 'sich sehr anstrengen', ['sich neu anziehen', 'sich hinlegen', 'aufgeben']],
      ['kalte Füße bekommen', 'plötzlich Angst bekommen und zögern', ['frieren', 'krank werden', 'schnell weglaufen']],
      ['unter vier Augen', 'nur zu zweit, ohne andere Zuhörer', ['mit Brille', 'sehr genau', 'in einer großen Gruppe']]]
  };
  const redewendung = (rng, b) => {
    const x = rng.fresh(RW[b ? 'b' : 'a'], 1, z => '#rw#' + z[0])[0];
    const it = mc(rng, 'Was bedeutet die Redewendung „' + x[0] + '“?', [x[1]].concat(x[2]), true);
    it.solx = x[0] + ': ' + x[1]; return it;
  };
  const SE = [['Ich habe heute keine Zeit.', 'Ich hab heut keine Zeit.', 'I hob heit ka Zeit.'],
    ['Gehen wir ins Kino?', 'Gehn wir ins Kino?', 'Gemma ins Kino?'],
    ['Was hast du gesagt?', 'Was hast gesagt?', 'Wos host gsogt?'],
    ['Das Spiel war sehr spannend.', 'Das Match war voll spannend.', 'Des Match woa ur spannend.'],
    ['Hast du schon gegessen?', 'Hast schon gegessen?', 'Hast scho gessn?'],
    ['Ich weiß es nicht.', 'Ich weiß nicht.', 'I woaß ned.'],
    ['Komm, wir gehen nach Hause.', 'Komm, gehn wir heim.', 'Kumm, gemma ham.']];
  const sprachebene = (rng) => {
    const x = rng.fresh(SE, 1, z => '#se#' + z[0])[0], ask = rng.int(2);
    const it = mc(rng, 'In welchem Satz wird ' + (ask ? '<b>Dialekt</b>' : '<b>Standardsprache</b>') + ' verwendet?', ask ? [x[2], x[0], x[1]] : [x[0], x[1], x[2]], true);
    it.solx = 'Standardsprache: „' + x[0] + '“ · Umgangssprache: „' + x[1] + '“ · Dialekt: „' + x[2] + '“'; return it;
  };
  const RG = [['eine E-Mail an die Direktorin', 'Sehr geehrte Frau Direktorin, ich möchte mich für die Exkursion anmelden.', ['Hey Frau Direktorin, ich will beim Ausflug mit!', 'Servus! Schreib mich bitte für den Ausflug auf.', 'Hallo, bin beim Ausflug dabei, passt?']],
    ['eine Bewerbung für ein Praktikum', 'Ich interessiere mich sehr für den Beruf der Tischlerin.', ['Tischlern ist voll cool, deshalb will ich zu euch.', 'I mog des Tischlern echt gern.', 'Tischlerin find ich mega, nehmt mich!']],
    ['einen Zeitungsbericht', 'Am Samstag fand in Graz ein Stadtlauf mit 3 000 Teilnehmern statt.', ['Am Samstag war in Graz so ein Lauf, echt lässig.', 'Leute, ihr glaubt nicht, was am Samstag los war!', 'Samstag, Graz, Lauf – mega Stimmung!']],
    ['eine Entschuldigung an die Klassenvorständin', 'Liebe Frau Berger, ich konnte gestern leider nicht kommen, weil ich krank war.', ['Hi, war gestern nicht da, war krank, sorry!', 'Servus Frau Berger, i woa krank.', 'Gestern? Ging nicht. Krank. LG']],
    ['eine Beschwerde an eine Firma', 'Sehr geehrte Damen und Herren, leider ist das bestellte Paket beschädigt angekommen.', ['Hallo Leute, euer Paket war voll kaputt!', 'Servus, des Packerl is hin.', 'Paket kaputt. Bitte Geld zurück!!!']],
    ['eine Einladung an die Direktorin', 'Wir laden Sie herzlich zu unserem Schulfest am 20. Juni ein.', ['Kommen Sie halt vorbei, wird lässig!', 'Fest am 20. – sei dabei!', 'Wir feiern, kommts alle!']]];
  const register = (rng) => {
    const x = rng.fresh(RG, 1, z => '#rg#' + z[0])[0];
    const it = mc(rng, 'Welcher Satz passt am besten in ' + x[0] + '?', [x[1]].concat(x[2]), true);
    it.solx = 'Für offizielle Texte passt die Standardsprache, höflich und vollständig.'; return it;
  };

  const WFD = [['Im Kino ___ Mia ihrer Freundin etwas ins Ohr.', 'flüstert', ['brüllt', 'ruft', 'singt']], ['Der Dieb ___ leise durch das dunkle Haus.', 'schleicht', ['rennt', 'stampft', 'hüpft']],
    ['Mit dem verstauchten Knöchel ___ Ben zum Arzt.', 'humpelt', ['joggt', 'tanzt', 'spaziert']], ['Die Kinder ___ fröhlich über die Wiese.', 'hüpfen', ['schleichen', 'humpeln', 'kriechen']],
    ['Vor Schmerz ___ er laut auf.', 'schreit', ['flüstert', 'murmelt', 'erklärt']], ['Leise ___ Opa vor sich hin, sodass ihn niemand versteht.', 'murmelt', ['brüllt', 'verkündet', 'ruft']],
    ['Die Lehrerin ___ die schwierige Aufgabe noch einmal.', 'erklärt', ['flüstert', 'brüllt', 'jammert']]];
  const wortfeld = (rng) => {
    const x = rng.fresh(WFD, 1, z => '#wd#' + z[0])[0];
    const it = mc(rng, 'Welches Verb passt <b>am besten</b> in die Lücke?<div class="ikm-claim">' + x[0].replace('___', '______') + '</div>', [x[1]].concat(x[2]));
    it.solx = x[0].replace('___', x[1]); return it;
  };
  const FB = [['Kompromiss', 'eine Einigung, bei der beide Seiten etwas nachgeben', ['ein heftiger Streit ohne Ende', 'eine Entscheidung, die nur einer trifft', 'ein Vertrag mit einer Firma']],
    ['optimistisch', 'zuversichtlich, mit der Erwartung, dass es gut ausgeht', ['traurig und ängstlich', 'sehr genau und ordentlich', 'schnell beleidigt']],
    ['tolerant', 'bereit, andere Meinungen und Lebensweisen gelten zu lassen', ['sehr streng', 'schnell wütend', 'nicht interessiert']],
    ['Konsequenz', 'die Folge einer Handlung', ['der Anfang einer Geschichte', 'ein guter Ratschlag', 'eine Entschuldigung']],
    ['präzise', 'ganz genau', ['ungefähr', 'sehr schnell', 'unhöflich']], ['Motivation', 'der Antrieb, etwas tun zu wollen', ['die Müdigkeit nach der Arbeit', 'eine Pause im Unterricht', 'die Angst vor einer Prüfung']],
    ['Konflikt', 'ein Streit oder eine Auseinandersetzung', ['eine Feier unter Freunden', 'eine gute Zusammenarbeit', 'eine Reise ins Ausland']],
    ['recherchieren', 'gezielt nach Informationen suchen', ['etwas auswendig lernen', 'einen Text abschreiben', 'eine Meinung vertreten']]];
  const fremdbed = (rng) => {
    const x = rng.fresh(FB, 1, z => '#fb#' + z[0])[0];
    const it = mc(rng, 'Was bedeutet das Fremdwort „' + x[0] + '“?', [x[1]].concat(x[2]), true);
    it.solx = x[0] + ': ' + x[1]; return it;
  };

  // ================================================================ KF4 Rechtschreibbewusstsein
  const SP = [['Räuber', 'äu', 'rauben'], ['Bäume', 'äu', 'Baum'], ['Kälte', 'ä', 'kalt'], ['Gläser', 'ä', 'Glas'], ['Läufer', 'äu', 'laufen'],
    ['Häuser', 'äu', 'Haus'], ['ängstlich', 'ä', 'Angst'], ['Wände', 'ä', 'Wand'], ['Gebäude', 'äu', 'bauen'], ['Gemälde', 'ä', 'malen']];
  const stamm = (rng) => {
    const x = rng.fresh(SP, 1, z => '#sp#' + z[0])[0];
    const it = mc(rng, 'Warum schreibt man „' + x[0] + '“ mit „' + x[1] + '“?', ['weil es mit „' + x[2] + '“ verwandt ist', 'weil man es genau so hört', 'weil es ein langes Wort ist', 'weil man nach einem Mitlaut immer „' + x[1] + '“ schreibt'], true);
    it.solx = 'Stammprinzip: ' + x[0] + ' kommt von ' + x[2] + '.'; return it;
  };
  const VL = [['Hund', 'd', 'die Hunde'], ['Kind', 'd', 'die Kinder'], ['Berg', 'g', 'die Berge'], ['Dieb', 'b', 'die Diebe'], ['gelb', 'b', 'gelber'], ['Wald', 'd', 'die Wälder'], ['Zwerg', 'g', 'die Zwerge'], ['lieb', 'b', 'lieber']];
  const HOM = [['Das R__ von meinem Fahrrad ist kaputt.', 'Rad', 'd', 'man „die Räder“ sagt'], ['Er gab mir einen guten R__.', 'Rat', 't', 'es von „raten“ kommt'],
    ['Das Kind hat ein neues Kl__.', 'Kleid', 'd', 'man „die Kleider“ sagt'], ['Im Winter ist es oft k__.', 'kalt', 't', 'man „kälter“ sagt'],
    ['Das Brot ist schon h__.', 'hart', 't', 'man „härter“ sagt'], ['Wir gehen im W__ spazieren.', 'Wald', 'd', 'man „die Wälder“ sagt']];
  const verlaengern = (rng, b) => {
    if (b) {
      const x = rng.fresh(HOM, 1, z => '#hm#' + z[0])[0];
      return open('Schreib das ganze Wort auf und begründe, warum es am Ende mit „d“ oder „t“ geschrieben wird:<div class="ikm-claim">' + x[0].replace('__', '____') + '</div>', 2, x[1] + ' – mit „' + x[2] + '“, weil ' + x[3] + ' (beim Verlängern oder mit einem verwandten Wort hört man den Laut deutlich).');
    }
    const x = rng.fresh(VL, 1, z => '#vl#' + z[0])[0];
    const it = mc(rng, 'Warum schreibt man „' + x[0] + '“ mit „' + x[1] + '“ am Ende?', ['weil man „' + x[2] + '“ sagt', 'weil man am Ende ein „' + x[1] + '“ hört', 'weil es ein kurzes Wort ist', 'weil man nach „' + x[0].slice(-2, -1) + '“ immer „' + x[1] + '“ schreibt'], true);
    it.solx = 'Verlängern: ' + x[0] + ' → ' + x[2] + '. Dann hört man das „' + x[1] + '“ deutlich.'; return it;
  };
  const DS = [['Mitte', 'i', false], ['Miete', 'ie', true], ['Hölle', 'ö', false], ['Höhle', 'ö', true], ['Stadt', 'a', false], ['Staat', 'aa', true],
    ['offen', 'o', false], ['Ofen', 'o', true], ['Bett', 'e', false], ['Beet', 'ee', true], ['Ratte', 'a', false], ['Rate', 'a', true], ['Schiff', 'i', false], ['schief', 'ie', true]];
  const dehnung = (rng) => {
    const xs = rng.shuffle(DS).slice(0, 4); let say; do { say = xs.map(() => rng.int(2) === 1); } while (xs.filter((x, i) => say[i] === x[2]).length < 1 || xs.filter((x, i) => say[i] === x[2]).length > 3);
    const it = tf('Wird der Selbstlaut lang oder kurz gesprochen? Kreuze bei jeder Aussage an, ob sie richtig ist.', xs.map((x, i) => ['In „' + x[0] + '“ wird „' + x[1] + '“ ' + (say[i] ? 'lang' : 'kurz') + ' gesprochen.', say[i] === x[2]]));
    it.solx = 'Doppelter Mitlaut (tt, ll, ff) oder zwei Mitlaute: meist kurz. ie, h, Doppelselbstlaut (aa, ee): lang.'; return it;
  };
  const FF = [['Ich hoffe, dass du morgen kommst.', 'Ich hoffe, das du morgen kommst.'], ['Beim Lesen vergesse ich die Zeit.', 'Beim lesen vergesse ich die Zeit.'],
    ['Wir haben viel Spaß gehabt.', 'Wir haben viel spaß gehabt.'], ['Die Maschine ist kaputt.', 'Die Maschiene ist kaputt.'], ['Er wiederholt die Aufgabe.', 'Er widerholt die Aufgabe.'],
    ['Am Abend sehen wir fern.', 'Am abend sehen wir fern.'], ['Das Wetter ist ziemlich kühl.', 'Das Wetter ist ziemlich kül.'], ['Sie fährt mit dem Fahrrad.', 'Sie färt mit dem Fahrrad.'],
    ['Wir spielen im Hof.', 'Wir spilen im Hof.'], ['Der Ball rollt über die Straße.', 'Der Ball rolt über die Straße.'], ['Das Buch, das ich lese, ist spannend.', 'Das Buch, dass ich lese, ist spannend.']];
  const fehler = (rng) => {
    const xs = rng.shuffle(FF).slice(0, 4);
    const it = mc(rng, 'In welchem Satz ist <b>alles</b> richtig geschrieben?', [xs[0][0], xs[1][1], xs[2][1], xs[3][1]], true);
    it.solx = 'Richtig: ' + xs[1][0] + ' · ' + xs[2][0] + ' · ' + xs[3][0]; return it;
  };
  const PG = [['Im Sommer fahren wir ans Mehr.', 'Mehr', ['Sommer', 'fahren', 'ans'], 'Meer'], ['Beim Konzert sang sie ein schönes Lid.', 'Lid', ['Konzert', 'sang', 'schönes'], 'Lied'],
    ['Der Wahl ist das größte Tier im Meer.', 'Wahl', ['größte', 'Tier', 'Meer'], 'Wal'], ['Mit der Kaffeemühle malen wir die Bohnen.', 'malen', ['Kaffeemühle', 'wir', 'Bohnen'], 'mahlen'],
    ['Auf der Gitarre ist eine Seite gerissen.', 'Seite', ['Gitarre', 'eine', 'gerissen'], 'Saite'], ['Der Besen hat einen langen Stil.', 'Stil', ['Besen', 'hat', 'langen'], 'Stiel'],
    ['Er hat mir das Buch geliehen, dass ich wollte.', 'dass', ['Buch', 'geliehen', 'wollte'], 'das'], ['Die Mine meines Kugelschreibers ist leer, ich brauche eine neue Miene.', 'Miene', ['Mine', 'Kugelschreibers', 'leer'], 'Mine']];
  const programm = (rng) => {
    const x = rng.fresh(PG, 1, z => '#pg#' + z[0])[0];
    const it = mc(rng, 'Ein Rechtschreibprogramm hat in diesem Satz <b>keinen</b> Fehler markiert. Trotzdem ist ein Wort falsch geschrieben. Welches?<div class="ikm-claim">' + x[0] + '</div>', [x[1]].concat(x[2]));
    it.solx = 'Richtig: „' + x[3] + '“. Das Programm erkennt nur Wörter, die es nicht gibt – „' + x[1] + '“ gibt es, aber mit anderer Bedeutung.'; return it;
  };
  const FW = { a: [['Maschine', 'Maschiene', 'Mashine', 'Maschinne'], ['Theater', 'Teater', 'Theather', 'Thehater'], ['Computer', 'Kompjuter', 'Komputer', 'Computa'],
    ['interessant', 'intressant', 'interresant', 'interessannt'], ['Diskussion', 'Diskusion', 'Dißkussion', 'Diskussjon'], ['Chance', 'Schangse', 'Chanse', 'Schance'], ['Garage', 'Garasche', 'Garahge', 'Garrage']],
    b: [['Rhythmus', 'Rythmus', 'Rhytmus', 'Rytmus'], ['Physik', 'Fysik', 'Phüsik', 'Physick'], ['Ingenieur', 'Ingeneur', 'Inschenör', 'Ingenier'], ['Restaurant', 'Restorant', 'Restaurang', 'Restaurannt'], ['Atmosphäre', 'Atmosfäre', 'Athmosphäre', 'Atmosphere'], ['Interview', 'Interwiew', 'Intervju', 'Interwiu'], ['Theorie', 'Teorie', 'Theori', 'Theorrie']] };
  const fremdwort = (rng, b) => {
    const x = rng.fresh(FW[b ? 'b' : 'a'], 1, z => '#fw#' + z[0])[0];
    const it = mc(rng, 'Welches Fremdwort ist richtig geschrieben?', x);
    it.solx = x[0] + ' (im Zweifel im Wörterbuch nachschlagen)'; return it;
  };
  const WB = [['Schule', 'Schuh', 'Schulter', 'Schuss'], ['Brief', 'Brille', 'Brot', 'Bruder'], ['Spiel', 'Spinne', 'Spitze', 'Spur'], ['Ast', 'Auge', 'Auto', 'Axt'], ['Mond', 'Moos', 'Moped', 'Mord'], ['Haken', 'Hals', 'Hand', 'Hase']];
  const woerterbuch = (rng) => {
    const x = rng.fresh(WB, 1, z => '#wb#' + z.join())[0], ok = x.slice().sort((a, b) => a.localeCompare(b, 'de'));
    const perms = new Set([ok.join(', ')]); const opts = [ok.join(', ')];
    for (let k = 0; opts.length < 4 && k < 50; k++) { const p = rng.shuffle(ok).join(', '); if (!perms.has(p)) { perms.add(p); opts.push(p); } }
    const it = mc(rng, 'In welcher Reihenfolge stehen diese Wörter im Wörterbuch?<div class="ikm-claim">' + rng.shuffle(x).join(' · ') + '</div>', opts, true);
    it.solx = ok.join(' – ') + ' (bei gleichen Anfangsbuchstaben entscheidet der nächste Buchstabe)'; return it;
  };
  const GF = [['lief', 'laufen', ['lief', 'liefern', 'Lauf']], ['gingen', 'gehen', ['gingen', 'ging', 'Gang']], ['Häuser', 'Haus', ['Häuser', 'Häuschen', 'hausen']],
    ['schönste', 'schön', ['schönste', 'Schönheit', 'schöner']], ['fiel', 'fallen', ['fiel', 'Fall', 'füllen']], ['aß', 'essen', ['aß', 'Aas', 'aßen']], ['trug', 'tragen', ['trug', 'Trage', 'trügen']]];
  const grundform = (rng) => {
    const x = rng.fresh(GF, 1, z => '#gf#' + z[0])[0];
    const it = mc(rng, 'Du willst die Schreibung von „' + x[0] + '“ im Wörterbuch überprüfen. Unter welchem Stichwort suchst du?', [x[1]].concat(x[2]));
    it.solx = 'Im Wörterbuch stehen Verben in der Grundform, Nomen in der Einzahl, Adjektive in der Grundstufe: ' + x[0] + ' → ' + x[1] + '.'; return it;
  };

  const DD = [['Ich hoffe, ___ du morgen kommst.', false, 'h'], ['___ Buch auf dem Tisch gehört mir.', true, 'b'], ['Er sagt, ___ es morgen regnet.', false, 's'],
    ['Das Kind, ___ dort spielt, ist mein Bruder.', true, 'k'], ['Weißt du, ___ morgen schulfrei ist?', false, 'w'], ['___ ist mir wirklich egal.', true, 'e'],
    ['Es ist wichtig, ___ wir zusammenhalten.', false, 'z'], ['Hast du ___ gesehen?', true, 'g'], ['Ich glaube nicht, ___ er Recht hat.', false, 'r'], ['Das Fahrrad, ___ ich mir wünsche, ist rot.', true, 'f']];
  const dasdass = (rng) => {
    const it = tf('Setze ein: <b>das</b> oder <b>dass</b>? Kreuze bei jedem Satz an.', rowsOf(rng, DD), 'Satz', ['das', 'dass']);
    it.solx = '„das“ kann man durch „dieses“, „jenes“ oder „welches“ ersetzen. Geht das nicht, schreibt man „dass“ (Bindewort).'; return it;
  };
  const SS = [['Fluss', 'Fluß', 'Flus', 'Fluhs'], ['Fuß', 'Fuss', 'Fus', 'Fuhs'], ['Gras', 'Grass', 'Graß', 'Grahs'], ['Schloss', 'Schloß', 'Schlos', 'Schlohs'],
    ['heißen', 'heissen', 'heisen', 'heihsen'], ['wissen', 'wißen', 'wisen', 'wiessen'], ['Kuss', 'Kuß', 'Kus', 'Kuhs'], ['Straße', 'Strasse', 'Strase', 'Strahse']];
  const sz = (rng) => {
    const x = rng.fresh(SS, 1, z => '#ss#' + z[0])[0];
    const it = mc(rng, 'Welches Wort ist richtig geschrieben?', x);
    it.solx = x[0] + ' · Nach kurzem Selbstlaut steht „ss“, nach langem Selbstlaut oder Doppellaut „ß“. Hört man beim Verlängern ein weiches „s“ (Gras – Gräser), schreibt man „s“.'; return it;
  };

  // ------------------------------------------------------------ Vorrat je Kompetenzfeld (a: Stufe 1–2, b: Stufe 3–4)
  const BANK = [
    { k: 1, t: 'Satzglieder', g: (r, b) => satzglied(r, b), a: 1, b: 1 },
    { k: 1, t: 'Satzglieder zählen', g: zaehlen, a: 1 },
    { k: 1, t: 'Umstellprobe', g: umstellen, a: 1, b: 1, h: 1 },
    { k: 1, t: 'Zeitformen', g: (r, b) => zeitform(r, b), a: 1, b: 1 },
    { k: 1, t: 'Präsens – aber wann?', g: zeitbezug, a: 1, b: 1 },
    { k: 1, t: 'Beistrich', g: beistrich, a: 1, b: 1, h: 1 },
    { k: 1, t: 'Verweiswörter', g: bezug, a: 1, b: 1 },
    { k: 1, t: 'Bindewörter', g: bindewort, a: 1 },
    { k: 1, t: 'Passiv', g: passiv, b: 1 },
    { k: 1, t: 'Indirekte Rede', g: konjunktiv, b: 1 },
    { k: 1, t: 'Gliedsätze', g: gliedsatz, b: 1 },
    { k: 1, t: 'Satzarten', g: satzart, a: 1 },
    { k: 1, t: 'Wörtliche Rede', g: woertlich, a: 1, b: 1, h: 1 },
    { k: 2, t: 'Wortarten', g: (r, b) => wortart(r, b), a: 1, b: 1 },
    { k: 2, t: 'Groß oder klein?', g: grossklein, a: 1, b: 1, h: 1 },
    { k: 2, t: 'Wortfamilie', g: wortfamilie, a: 1, b: 1 },
    { k: 2, t: 'Zusammengesetzte Wörter', g: grundwort, a: 1 },
    { k: 2, t: 'Wörter bilden', g: ableitung, a: 1, b: 1, h: 1 },
    { k: 2, t: 'Steigerung', g: steigerung, a: 1 },
    { k: 2, t: 'Die vier Fälle', g: fall, b: 1 },
    { k: 3, t: 'Gleiche Bedeutung', g: synonym, a: 1, b: 1, h: 1 },
    { k: 3, t: 'Gegenteil', g: gegenteil, a: 1 },
    { k: 3, t: 'Oberbegriff', g: oberbegriff, a: 1 },
    { k: 3, t: 'Redewendungen', g: (r, b) => redewendung(r, b), a: 1, b: 1, h: 1 },
    { k: 3, t: 'Sprachebenen', g: sprachebene, a: 1, b: 1 },
    { k: 3, t: 'Passende Sprache', g: register, b: 1 },
    { k: 3, t: 'Treffende Verben', g: wortfeld, a: 1 },
    { k: 3, t: 'Fremdwörter verstehen', g: fremdbed, b: 1 },
    { k: 4, t: 'Verwandte Wörter', g: stamm, a: 1 },
    { k: 4, t: 'Verlängern', g: (r, b) => verlaengern(r, b), a: 1, b: 1 },
    { k: 4, t: 'Lang oder kurz?', g: dehnung, a: 1, b: 1, h: 1 },
    { k: 4, t: 'Fehler finden', g: fehler, a: 1, b: 1, h: 1 },
    { k: 4, t: 'Rechtschreibprogramm', g: programm, b: 1 },
    { k: 4, t: 'Fremdwörter', g: (r, b) => fremdwort(r, b), a: 1, b: 1 },
    { k: 4, t: 'Wörterbuch', g: woerterbuch, a: 1 },
    { k: 4, t: 'Stichwort im Wörterbuch', g: grundform, b: 1 },
    { k: 4, t: 'das oder dass?', g: dasdass, a: 1, b: 1 },
    { k: 4, t: 's, ss oder ß?', g: sz, b: 1 }
  ];

  // ------------------------------------------------------------ Höhen (wie iKM Mathematik, gleiche Bausteine) und Seiten
  const strip = (h) => h.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ');
  // Höhen in mm, an gemessenen Blättern angepasst (Lösung: Frage mit Kompetenzfeld-Hinweis und Erklärung)
  const ADJ_B = { 'Präsens – aber wann?': -1.7, 'Verweiswörter': -3.1, 'Gleiche Bedeutung': 2.5, 'Umstellprobe': 2.6, 'Wörterbuch': -1, 'Wortarten': -1.2, 'Satzglieder': -0.8, 'Wörter bilden': -1.7, 'Satzglieder zählen': 2.5, 'Lang oder kurz?': -2.9, 'Stichwort im Wörterbuch': 1.6, 'Rechtschreibprogramm': 2.5, 'Indirekte Rede': 1.9, 'Passiv': -3.1 };
  const ADJ_S = { 'Präsens – aber wann?': -1.8, 'Verweiswörter': -0.6, 'Gleiche Bedeutung': 3.3, 'Redewendungen': -0.6, 'Umstellprobe': 3.2, 'Groß oder klein?': -1.2, 'Wortarten': -1.8, 'Sprachebenen': 1.1, 'Fremdwörter': -1.1, 'Satzglieder': -0.8, 'Oberbegriff': -1.8, 'Beistrich': -1.2, 'Zusammengesetzte Wörter': 0.5, 'Gegenteil': -1.1, 'Satzglieder zählen': 1, 'Lang oder kurz?': -0.6, 'Bindewörter': -1.8, 'Verwandte Wörter': 0.6, 'Passende Sprache': -1.3, 'Stichwort im Wörterbuch': 3.2, 'Rechtschreibprogramm': 2.5, 'Gliedsätze': 2.1, 'Indirekte Rede': 1.5 };
  function feat(q, html, model, cq, lab) {
    const no = (html.match(/class="ikm-opt"/g) || []).length, orow = /ikm-opts w1/.test(html) ? no : Math.ceil(no / 2);
    return { ql: Math.ceil((strip(q).length + lab) / cq), tr: ((q + html).match(/<tr/g) || []).length, orow, wl: (html.match(/class="wline"/g) || []).length, cl: (q.match(/ikm-claim/g) || []).length, ml: model ? Math.ceil(strip(model).length / 92) : 0 };
  }
  const estB = (it) => { const f = feat(it.q, it.body, '', 88, 0); return 14.45 + 2.79 * f.ql + 7.86 * f.tr + 7.02 * f.orow + 7.34 * f.wl + 7.14 * f.cl + (ADJ_B[it.t] || 0); };
  const estS = (it) => { const m = (it.solx || '') + ((it.sol.match(/ikm-model">(.*?)<\/div>/) || ['', ''])[1]), f = feat(it.q, it.sol, m, 84, 25);
    return 18.96 + 2.77 * f.ql + 7.21 * f.tr + 6.18 * f.orow + 10.41 * f.cl + 3.8 * f.ml + (ADJ_S[it.t] || 0); };
  const N_ITEMS = 12;
  function plan(rng, level) {
    if (rng._ikmsb) return rng._ikmsb;
    const b = level >= 3, hard = level % 2 === 0;
    const items = [];
    [1, 2, 3, 4].forEach(k => {
      let pool = rng.shuffle(BANK.filter(x => x.k === k && (b ? x.b : x.a)));
      // Stufe 2 und 4: je Kompetenzfeld mindestens eine anspruchsvollere Aufgabe
      if (hard) { const hs = pool.filter(x => x.h || (level === 4 && !x.a)); if (hs.length) { const f = hs[rng.int(hs.length)]; pool = [f].concat(pool.filter(x => x !== f)); } }
      pool.slice(0, 3).forEach(x => { const it = x.g(rng, b || (hard && k === 1 && x.t === 'Satzglieder')); items.push(Object.assign(it, { k, t: x.t })); });
    });
    items.forEach(it => { it._hb = estB(it); it._hs = estS(it); });
    items.forEach((it, n) => { it._n = it.k * 100 + n; it._h = Math.max(it._hb, it._hs); });
    // Seiten füllen: kleinste Seitenzahl suchen (Tiefensuche, große Aufgaben zuerst); jede Seite muss auf Blatt und Lösung passen, die letzte Seite hat weniger Platz.
    // Danach stehen die Aufgaben auf jeder Seite nach Kompetenzfeld geordnet.
    const CB = 232, CB_LAST = 203, CS = 235, ord = items.slice().sort((a, b) => b._h - a._h);
    function pack(k, sh) {
      const bins = Array.from({ length: k }, () => ({ b: 0, s: 0, it: [] })); let steps = 0;
      const dfs = (n) => {
        if (n === ord.length) return bins[k - 1].it.length > 0; if (++steps > 100000) return false;
        const it = ord[n], seen = {};
        for (let j = 0; j < k; j++) {
          const B = bins[j], cap = (j === k - 1 ? CB_LAST : CB) - sh;
          if (!B.it.length) { const key = j === k - 1 ? 'L' : 'N'; if (seen[key]) continue; seen[key] = 1; }
          if (B.b + it._hb > cap || B.s + it._hs > CS - sh) continue;
          B.b += it._hb; B.s += it._hs; B.it.push(it); if (dfs(n + 1)) return true; B.b -= it._hb; B.s -= it._hs; B.it.pop();
        }
        return false;
      };
      return dfs(0) ? bins.map(B => B.it) : null;
    }
    // kleinste Seitenzahl, dann den freien Platz möglichst gleichmäßig auf die Seiten verteilen
    let pages = null, kk = 1; for (; !pages && kk <= items.length; kk++) pages = pack(kk, 0); kk--;
    for (let sh = 80; pages && sh > 0; sh -= 5) { const p = pack(kk, sh); if (p) { pages = p; break; } }
    if (!pages) pages = ord.map(it => [it]);
    const mn = (pg) => Math.min(...pg.map(it => it._n));
    pages = pages.filter(pg => pg.length).map(pg => pg.sort((a, b) => a._n - b._n));
    pages = pages.slice(0, -1).sort((a, b) => mn(a) - mn(b)).concat(pages.slice(-1));
    items.length = 0; pages.forEach((pg, i) => pg.forEach((it, k) => { it.newPage = i > 0 && k === 0; items.push(it); }));
    return (rng._ikmsb = items);
  }
  const itemTask = (n) => ({ type: 'fn', fn: (rng, level) => {
    const it = plan(rng, level)[n];
    return { title: it.t, instr: '', body: '<div class="ikm-q">' + it.q + '</div>' + it.body,
      sol: '<div class="ikm-q">' + it.q + ' <span class="ikm-k ikm-ki">' + KFS[it.k] + '</span></div>' + it.sol + (it.solx ? '<div class="ikm-model">' + sol(it.solx) + '</div>' : ''), newPage: !!it.newPage };
  } });
  const evalTask = { type: 'fn', fn: (rng, level) => {
    const items = plan(rng, level);
    const groups = [1, 2, 3, 4].map(k => ({ k: 'KF' + k, name: KF[k], nums: items.map((it, n) => (it.k === k ? String(n + 1) : null)).filter(Boolean) }));
    groups.forEach(g => { g.max = g.nums.length; });
    return { plain: true, solOnly: true, newPage: true, body: '', sol: UB.ikmEval({ groups,
      rule: 'Jede Aufgabe 1 Punkt. Tabellen zum Ankreuzen: 1 Punkt nur, wenn alle Zeilen stimmen. Offene Antworten: 1 Punkt, wenn Wort und Begründung passen.' }) };
  } };
  const tasks = Array.from({ length: N_ITEMS }, (_, n) => itemTask(n)).concat([evalTask]);

  UB.simple({
    id: 'ikm-sprache', fach: 'deutsch', title: 'iKM PLUS: Deutsch – Sprachbewusstsein', area: 'ikm', klassen: [3, 4], img: 'MiniHoS_Korrigieren_Rotstift',
    merk: '<b>Werkzeuge für Sprachbewusstsein:</b> <b>Umstellprobe</b> – was zusammenbleibt, ist ein Satzglied; das Prädikat steht an 2. Stelle. <b>Frageprobe</b> – Wer/was? (Subjekt), Wem? (Dativobjekt), Wen/was? (Akkusativobjekt), Wann/Wo/Wie/Warum? (Adverbiale). <b>Begleiterprobe</b> – passt „das“, „beim“, „etwas“ davor, schreibst du groß. <b>Verlängern</b> – Hund → Hunde. <b>Verwandte Wörter</b> – Räuber → rauben.',
    pool: () => '<p>Übungsblätter im Stil des iKM-PLUS-Bonusmoduls Deutsch (Sprachbewusstsein). Jedes Blatt hat 12 Aufgaben, je drei aus den vier Kompetenzfeldern: KF1 Text- und Satzstrukturen, KF2 Wortarten und Wortstrukturen, KF3 Wortschatz und sprachliche Ausdrucksmittel, KF4 Rechtschreibbewusstsein. Die Lösung nennt bei jeder Aufgabe das Kompetenzfeld und eine kurze Erklärung; ihre letzte Seite hat die Auswertung mit Klassenliste.</p>' +
      '<ul><li><b>Stufe 1–2 (3. Klasse):</b> Satzglieder bestimmen und zählen, Umstellprobe, Zeitformen und ihr Zeitbezug, Beistrich, Verweis- und Bindewörter, Wortarten im Satz, Großschreibung von Nominalisierungen, Wortfamilien, zusammengesetzte und abgeleitete Wörter, Synonyme im Zusammenhang, Gegenteil, Oberbegriff, Redewendungen, Standardsprache und Dialekt, Stammprinzip, Verlängern, lange und kurze Selbstlaute, Fehler finden, Fremdwörter, Wörterbuch.</li>' +
      '<li><b>Stufe 3–4 (4. Klasse):</b> zusätzlich Adverbiale genau bestimmen, Plusquamperfekt und Futur II, Passiv, indirekte Rede mit Konjunktiv I, Gliedsätze, schwierigere Redewendungen, passende Sprache für E-Mail, Bewerbung und Bericht, Rechtschreibprogramme prüfen, Stichwörter im Wörterbuch.</li></ul>' +
      '<p>Alle Sätze sind eigens geschrieben; es sind keine Originalaufgaben.</p>',
    levels: {
      1: { ichkann: ['Du bestimmst Satzglieder, Wortarten und Zeitformen.', 'Du begründest Schreibungen mit verwandten Wörtern und dem Verlängern.'], tasks },
      2: { ichkann: ['Du bestimmst Satzglieder, Wortarten und Zeitformen.', 'Du unterscheidest Standardsprache, Umgangssprache und Dialekt.'], tasks },
      3: { ichkann: ['Du erkennst Gliedsätze, Passiv und indirekte Rede.', 'Du prüfst, was ein Rechtschreibprogramm übersieht.'], tasks },
      4: { ichkann: ['Du bestimmst Satzglieder und Adverbiale genau.', 'Du wählst die passende Sprache für verschiedene Texte.'], tasks }
    }
  });
})();
