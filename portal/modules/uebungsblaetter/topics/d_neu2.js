/* Deutsch – neue Themen (Dezember 2026): Wörterbuch und Worttrennung, Wortfelder, Fehler finden,
   Standardsprache/Umgangssprache/Dialekt, Nachricht – Meinung – Werbung. Alle Sätze sind eigens geschrieben. */
(function () {
  const { esc, sol, box, table, blank, lines } = UB;
  const cmp = (a, b) => a.localeCompare(b, 'de');

  // ================================================================== Wörterbuch und Worttrennung
  const ABC = {
    B: 'Bad Bauer Berg Bild Blatt Bohne Brief Butter', F: 'Fahne Feder Fisch Flasche Form Frosch Fuchs Familie', G: 'Gabel Garten Geld Gitarre Glocke Gold Gras Gurke',
    H: 'Hafen Haus Heft Herz Himmel Honig Hose Hund', K: 'Kamel Keks Kino Klasse Knopf Koffer Kran Kuchen', L: 'Lampe Laub Lehrer Leiter Licht Linde Lohn Lupe',
    M: 'Mantel Maus Meer Messer Milch Mitte Mond Mutter', P: 'Papier Perle Pferd Pilz Platz Post Preis Puppe', R: 'Rad Rahmen Regen Reise Riese Ring Rose Rucksack',
    S: 'Salz Sand Schule See Segel Sieb Sonne Suppe', T: 'Tafel Tag Tee Teller Tisch Tor Traum Tulpe', W: 'Wagen Wald Weg Welle Wiese Wind Wolke Wurm'
  };
  const PRE = ['Schaf Schal Schatten Schatz Schaufel', 'Schnabel Schnecke Schnee Schnitzel Schnupfen Schnur', 'Stab Stachel Stadt Stall Stamm Stange', 'Spiegel Spiel Spinat Spinne Spitze', 'Klage Klammer Klang Klappe Klasse Klavier',
    'Kraft Kragen Kran Kranz Krater', 'Fladen Flagge Flamme Flasche Flaum', 'Hand Handel Handtuch Handy Hang', 'Mauer Maul Maurer Maus Maut', 'Graben Grad Gramm Gras Graben', 'Tracht Training Traktor Traube Traum',
    'Verband Verein Verkehr Verrat Versuch', 'Zeichen Zeiger Zeile Zeit Zeitung', 'Strand Straße Streit Strom Strumpf', 'Vorhang Vorname Vorrat Vorsicht Vorteil', 'Kerker Kerl Kern Kerze', 'Blase Blatt Blech Blei Blick Blitz'];
  const ALLE = Array.from(new Set(Object.values(ABC).concat(PRE).join(' ').split(' '))).sort(cmp);
  const abc = (n, cnt, mode) => ({ type: 'fn', fn: (rng) => {
    const keys = Object.keys(ABC);
    const make = () => mode === 1 ? rng.shuffle(keys).slice(0, cnt).map(k => rng.pick(ABC[k].split(' '))) : mode === 2 ? rng.sample(ABC[rng.pick(keys)].split(' '), cnt) : rng.sample(Array.from(new Set(rng.pick(PRE).split(' '))), cnt);
    const sets = []; for (let t = 0; sets.length < n && t < 80; t++) { const s = make(); if (!sets.some(x => x[0][0] === s[0][0] && (mode !== 1 ? x[0].slice(0, 3) === s[0].slice(0, 3) || mode === 2 : false))) sets.push(s); }
    const row = (s, on) => '<div class="item">' + s.map(esc).join(' · ') + '</div>' + (on ? '<div class="item">' + sol(s.slice().sort(cmp).map(esc).join(' – ')) + '</div>' : lines(1));
    return { title: 'Ordne nach dem Alphabet.', instr: mode === 1 ? 'Schreibe die Wörter in der richtigen Reihenfolge auf.' : mode === 2 ? 'Der erste Buchstabe ist gleich. Schau auf den zweiten Buchstaben.' : 'Schau so weit nach hinten, bis die Buchstaben verschieden sind.',
      body: sets.map(s => row(s, false)).join(''), sol: sets.map(s => row(s, true)).join('') };
  } });
  const leit = (n) => ({ type: 'fn', fn: (rng) => {
    const parts = [];
    for (let k = 0; k < n; k++) {
      const seg = Math.floor(ALLE.length / n), i = k * seg + 5 + rng.int(Math.max(1, seg - 22)), j = i + 8;
      const inn = rng.sample(ALLE.slice(i + 1, j), 3), out = rng.sample(ALLE.slice(Math.max(0, i - 5), i), 1).concat(rng.sample(ALLE.slice(j + 1, j + 7), 2));
      parts.push({ a: ALLE[i], b: ALLE[j], ws: rng.shuffle(inn.map(w => [w, true]).concat(out.map(w => [w, false]))) });
    }
    const cell = (p, s) => '<div class="item">Leitwörter: <b>' + esc(p.a) + ' – ' + esc(p.b) + '</b></div>' + table(p.ws.map(w => esc(w[0])), [p.ws.map(w => s ? (w[1] ? sol('ja') : '–') : box)], 'even');
    return { title: 'Welche Wörter stehen auf dieser Seite?', instr: 'Oben auf einer Wörterbuchseite stehen das erste und das letzte Wort der Seite (Leitwörter). Kreuze an, was dazwischen steht.',
      body: parts.map(p => cell(p, false)).join(''), sol: parts.map(p => cell(p, true)).join('') };
  } });
  UB.simple({
    id: 'woerterbuch', title: 'Wörterbuch und Worttrennung', area: 'rechtschreibung', klassen: [1, 2], img: 'MiniHoS_Lesen_Buch-Rot',
    merk: '<b>Nachschlagen:</b> Wörter stehen nach dem <b>Alphabet</b>. Ist der erste Buchstabe gleich, entscheidet der zweite, dann der dritte … (ä wie a, ß wie ss). Du findest: Nomen in der <b>Einzahl</b> (Häuser → Haus), Verben in der <b>Grundform</b> (ging → gehen), Adjektive in der <b>Grundstufe</b> (größer → groß). <b>Trennen:</b> Sprich in Silben: Som-mer, Kas-ten. <b>ch, sch, ck</b> bleiben zusammen: Ta-sche, Zu-cker. Ein einzelner Selbstlaut wird nicht abgetrennt: Abend, Igel.',
    pools: {
      grund1: `Häuser => Haus
ging => gehen
schönste => schön
Bücher => Buch
aß => essen
größer => groß
fiel => fallen
Äpfel => Apfel
trank => trinken
Mäuse => Maus
las => lesen
sah => sehen
kam => kommen
wärmer => warm
Väter => Vater
schrieb => schreiben
gab => geben
fand => finden
Gläser => Glas
sang => singen
kälter => kalt
Nüsse => Nuss
schlief => schlafen
Hände => Hand
trug => tragen
flog => fliegen
dünnste => dünn
Bäume => Baum
wusste => wissen
nahm => nehmen
Städte => Stadt
rief => rufen
höher => hoch
Zähne => Zahn
verlor => verlieren
saß => sitzen
Kühe => Kuh
lief => laufen
stärker => stark
Wälder => Wald`,
      grund2: `geschnitten => schneiden
gebracht => bringen
gedacht => denken
gebissen => beißen
er lädt => laden
du hältst => halten
sie rät => raten
gestohlen => stehlen
geschwommen => schwimmen
gerannt => rennen
er empfiehlt => empfehlen
befohlen => befehlen
geliehen => leihen
Museen => Museum
Kakteen => Kaktus
Atlanten => Atlas
Themen => Thema
am höchsten => hoch
näher => nah
er stößt => stoßen
gemocht => mögen
er tritt => treten
gezogen => ziehen
gefroren => frieren
er nimmt => nehmen
gestritten => streiten
gewonnen => gewinnen
gebeten => bitten
gebogen => biegen
gelegen => liegen
du fängst => fangen
gestiegen => steigen
sie vergisst => vergessen
geschlossen => schließen
er wäscht => waschen
besser => gut`,
      trenn1: `Sommer => Som-mer
Katze => Kat-ze
Tasche => Ta-sche
Blume => Blu-me
Fenster => Fens-ter
Zucker => Zu-cker
Lampe => Lam-pe
Wasser => Was-ser
Schule => Schu-le
Hase => Ha-se
Garten => Gar-ten
Kasten => Kas-ten
Jacke => Ja-cke
Mutter => Mut-ter
Winter => Win-ter
Sonne => Son-ne
Löffel => Löf-fel
Brille => Bril-le
Straße => Stra-ße
Küche => Kü-che
Wecker => We-cker
Teller => Tel-ler
Finger => Fin-ger
Birne => Bir-ne
Decke => De-cke
Puppe => Pup-pe
Kiste => Kis-te
Schere => Sche-re
Bruder => Bru-der
lachen => la-chen
trinken => trin-ken
backen => ba-cken
spielen => spie-len
waschen => wa-schen
rennen => ren-nen
kochen => ko-chen
schreiben => schrei-ben
Flasche => Fla-sche
Gabel => Ga-bel
Messer => Mes-ser`,
      trenn2: `Bananen => Ba-na-nen
Tomate => To-ma-te
Schokolade => Scho-ko-la-de
Geburtstag => Ge-burts-tag
Regenschirm => Re-gen-schirm
Lehrerin => Leh-re-rin
Kindergarten => Kin-der-gar-ten
Taschenlampe => Ta-schen-lam-pe
Schmetterling => Schmet-ter-ling
Krokodil => Kro-ko-dil
Fahrkarte => Fahr-kar-te
Bushaltestelle => Bus-hal-te-stel-le
Zuckerdose => Zu-cker-do-se
Wintermantel => Win-ter-man-tel
Apfelbaum => Ap-fel-baum
Hausaufgabe => Haus-auf-ga-be
Fensterbrett => Fens-ter-brett
Sonnenblume => Son-nen-blu-me
Marmelade => Mar-me-la-de
Wasserfall => Was-ser-fall
Radiergummi => Ra-dier-gum-mi
Gemüsesuppe => Ge-mü-se-sup-pe
Fußballplatz => Fuß-ball-platz
Klassenzimmer => Klas-sen-zim-mer
Geschwister => Ge-schwis-ter
Meerschweinchen => Meer-schwein-chen
Buchstabe => Buch-sta-be
Hausschuhe => Haus-schu-he
gewinnen => ge-win-nen
verstecken => ver-ste-cken
Bäckerei => Bä-cke-rei
Gummistiefel => Gum-mi-stie-fel
Schlüsselbund => Schlüs-sel-bund
Spaziergang => Spa-zier-gang
Donnerstag => Don-ners-tag
Weihnachten => Weih-nach-ten`,
      trenn3: `Abendessen => Abend-es-sen
Elefant => Ele-fant
Ameise => Amei-se
Ofentür => Ofen-tür
Übungsblatt => Übungs-blatt
Ananas => Ana-nas
Österreich => Ös-ter-reich
Ozean => Oze-an
Uhrzeiger => Uhr-zei-ger
Aufgabe => Auf-ga-be
Eidechse => Ei-dech-se
Kapitän => Ka-pi-tän
Temperatur => Tem-pe-ra-tur
Kastanie => Kas-ta-nie
Weihnachtsabend => Weih-nachts-abend
Geschwindigkeit => Ge-schwin-dig-keit
Verspätung => Ver-spä-tung
Verkäuferin => Ver-käu-fe-rin
Überraschung => Über-ra-schung
Freundschaft => Freund-schaft
Streichholzschachtel => Streich-holz-schach-tel
Wissenschaft => Wis-sen-schaft
entdecken => ent-de-cken
Häuschen => Häus-chen
Mittagessen => Mit-tag-es-sen
Obstsalat => Obst-sa-lat
Herbstferien => Herbst-fe-ri-en
Oberschenkel => Ober-schen-kel
Autoreifen => Au-to-rei-fen
Eisenbahnbrücke => Ei-sen-bahn-brü-cke
Igelfamilie => Igel-fa-mi-lie
Zahnbürste => Zahn-bürs-te
Schneeflocke => Schnee-flo-cke
Lieblingsessen => Lieb-lings-es-sen
Glücksschwein => Glücks-schwein
Taschenrechner => Ta-schen-rech-ner`,
      falsch: `Zuk-ker => Zu-cker
Fen-ster => Fens-ter
Ka-sten => Kas-ten
Wa-sser => Was-ser
Tasch-e => Ta-sche
O-fen => Ofen (nicht trennbar)
A-bend => Abend (nicht trennbar)
I-gel => Igel (nicht trennbar)
Lö-ffel => Löf-fel
Haust-ür => Haus-tür
Geb-urtstag => Ge-burts-tag
Schne-emann => Schnee-mann
Buchs-tabe => Buch-sta-be
Kind-ergarten => Kin-der-gar-ten
back-en => ba-cken
Meerschwei-nchen => Meer-schwein-chen
Straß-e => Stra-ße
Haussch-uh => Haus-schuh
Wintermant-el => Win-ter-man-tel
Autor-eifen => Au-to-rei-fen
Blumento-pf => Blu-men-topf
Häu-schen => Häus-chen
Schmette-rling => Schmet-ter-ling
Kat-zenfut-ter-dos-e => Kat-zen-fut-ter-do-se
Li-mo-nad-e => Li-mo-na-de
Bäc-ker => Bä-cker`
    },
    levels: {
      1: { ichkann: ['Du ordnest Wörter nach dem Alphabet.', 'Du findest das Stichwort im Wörterbuch.', 'Du trennst einfache Wörter.'],
        tasks: [abc(3, 5, 1), { type: 'pair', pool: 'grund1', title: 'Unter welchem Wort schlägst du nach?', instr: 'Schreibe die Grundform auf.', inline: true, two: true, head: 'Wort im Text', col: 'Stichwort', n: 12 },
          { type: 'pair', pool: 'trenn1', title: 'Trenne die Wörter.', instr: 'Sprich in Silben und klatsche mit.', inline: true, two: true, head: 'Wort', col: 'getrennt', n: 10 }] },
      2: { ichkann: ['Du ordnest auch Wörter mit gleichem Anfangsbuchstaben.', 'Du trennst längere Wörter.'],
        tasks: [abc(3, 5, 2), { type: 'pair', pool: 'grund1', title: 'Unter welchem Wort schlägst du nach?', instr: 'Schreibe die Grundform auf.', inline: true, two: true, head: 'Wort im Text', col: 'Stichwort', n: 10 },
          { type: 'pair', pool: 'trenn2', title: 'Trenne die Wörter an allen Stellen.', instr: 'ch, sch und ck bleiben zusammen.', inline: true, two: true, head: 'Wort', col: 'getrennt', n: 10 }] },
      3: { ichkann: ['Du arbeitest mit Leitwörtern.', 'Du findest auch schwierige Grundformen.', 'Du trennst zusammengesetzte Wörter.'],
        tasks: [leit(2), { type: 'pair', pool: 'grund2', title: 'Unter welchem Wort schlägst du nach?', instr: 'Schreibe die Grundform auf.', inline: true, two: true, head: 'Wort im Text', col: 'Stichwort', n: 10 },
          { type: 'pair', pool: 'trenn2', title: 'Trenne die Wörter an allen Stellen.', instr: 'Zusammengesetzte Wörter trennst du zuerst an der Naht.', inline: true, two: true, head: 'Wort', col: 'getrennt', n: 8 }] },
      4: { ichkann: ['Du ordnest Wörter, die fast gleich beginnen.', 'Du kennst die Ausnahmen bei der Worttrennung.'],
        tasks: [abc(2, 5, 3), leit(1), { type: 'pair', pool: 'trenn3', title: 'Trenne die Wörter an allen Stellen.', instr: 'Achtung: Ein einzelner Selbstlaut am Wortanfang wird nicht abgetrennt.', inline: true, two: true, head: 'Wort', col: 'getrennt', n: 8 },
          { type: 'pair', pool: 'falsch', title: 'Falsch getrennt!', instr: 'Verbessere die Trennung.', inline: true, two: true, head: 'falsch', col: 'richtig', n: 6 }] }
    }
  });

  // ================================================================== Wortfelder
  UB.simple({
    id: 'wortfelder', title: 'Wortfelder: treffende Wörter', area: 'sprache', klassen: [1, 2], img: 'MiniHoS_Schreiben_Stift-Heft',
    merk: '<b>Wortfeld</b>: Wörter mit ähnlicher Bedeutung. <b>gehen:</b> schleichen, rennen, humpeln, schlendern … <b>sagen:</b> flüstern, rufen, antworten, behaupten … <b>sehen:</b> beobachten, entdecken, starren … Mit <b>treffenden Wörtern</b> wird dein Text genauer und lebendiger. Achte darauf, dass das Wort zur Situation passt: Ein Dieb <i>schleicht</i>, ein Kranker <i>humpelt</i>.',
    pools: {
      sort: `schleichen|G
rennen|G
humpeln|G
schlendern|G
hüpfen|G
wandern|G
stolpern|G
marschieren|G
bummeln|G
spazieren|G
sausen|G
trippeln|G
flüstern|S
rufen|S
murmeln|S
antworten|S
erklären|S
schreien|S
behaupten|S
stottern|S
erzählen|S
verraten|S
brüllen|S
berichten|S
beobachten|H
entdecken|H
starren|H
blinzeln|H
bemerken|H
erblicken|H
glotzen|H
erkennen|H
betrachten|H
spähen|H
zuschauen|H
mustern|H`,
      luecke: `Der Hase [hoppelt] über die Wiese.
Leise [schleicht] der Dieb durch das dunkle Haus.
Mit dem Gips am Bein [humpelt] Tom zur Tür.
„Pst, das Baby schläft“, [flüstert] Mama.
„Hilfe!“, [schreit] der Bub laut.
Der Zug ist spät, wir [rennen] zum Bahnhof.
Die Schlange [kriecht] durch das Gras.
Mit dem Fernglas [beobachtet] der Förster die Rehe.
Vor Hunger [verschlingt] Paul drei Semmeln.
Der Adler [segelt] hoch über den Bergen.
Die Soldaten [marschieren] im Gleichschritt.
Lisa ist traurig und [schluchzt] in ihr Taschentuch.
Opa [schlürft] die heiße Suppe.
Der Löwe [brüllt] in seinem Käfig.
Am Sonntag [spazieren] wir gemütlich um den See.
Das Kleinkind [krabbelt] über den Teppich.
Der Hund [knurrt] den Briefträger an.
Die Gäste [plaudern] beim Kaffee über den Urlaub.
Unter dem Bett [entdeckt] Mia ihren verlorenen Ring.
Die Katze [springt] mit einem Satz auf den Kasten.
Der Frosch [hüpft] von Blatt zu Blatt.
Nach dem Marathon [keucht] der Läufer.
Der Koch [würzt] die Sauce mit Pfeffer.
Die Lehrerin [erklärt] die Aufgabe noch einmal.
Vor Kälte [zittern] die Kinder am ganzen Körper.
Das alte Tor [quietscht] im Wind.
Die Biene [summt] um die Blüte.
Der Bach [plätschert] durch das Tal.
Das Feuer im Ofen [knistert].
Hinter dem Baum [versteckt] sich ein Eichhörnchen.`,
      ersetzen: `„Komm sofort her!“, sagte der Trainer laut. => rief
„Ich habe Angst“, sagte Mia ganz leise. => flüsterte
„Wie spät ist es?“, sagte Ben. => fragte
„Um acht Uhr“, sagte Lena darauf. => antwortete
Der Dieb ging lautlos durch das Haus. => schlich
Mit dem verletzten Fuß ging er zum Arzt. => humpelte
Wir gingen auf den Gipfel des Berges. => wanderten, stiegen
Weil er spät dran war, ging er sehr schnell zum Bus. => rannte
Papa macht einen Kuchen. => backt
Lisa macht ein Bild von ihrem Hund. => malt, zeichnet
Der Tischler macht einen Kasten. => baut
Oma macht einen Schal aus Wolle. => strickt
Wir machen heute unsere Fahrräder wieder ganz. => reparieren
Der Forscher sah durch das Mikroskop genau auf die Zelle. => untersuchte
Heimlich sah er durch das Schlüsselloch. => spähte
Plötzlich sah sie in der Menge ihre Freundin. => entdeckte, erkannte
Der Ballon ging mit einem Knall kaputt. => platzte
Das Glas ging am Boden kaputt. => zerbrach
Sehr hungrig aß er den ganzen Kuchen. => verschlang
Er gab mir ein Buch für zwei Wochen. => borgte, lieh
Zum Geburtstag gab mir Oma eine Uhr. => schenkte
„Das stimmt nicht!“, sagte er wütend. => widersprach
„Bitte, bitte nimm mich mit“, sagte das Kind. => bettelte
Der Regen war so stark, dass wir ganz nass wurden. => prasselte, schüttete
Die Eltern gingen am Meer langsam hin und her. => schlenderten, spazierten
Die Maus ging blitzschnell ins Loch. => huschte`,
      synonym: `schnell => rasch, flott
klug => gescheit, schlau
beginnen => anfangen
traurig => betrübt, unglücklich
Freude => Spaß, Vergnügen
reden => sprechen
müde => schläfrig, erschöpft
mutig => tapfer
lustig => witzig, komisch
Angst => Furcht
schön => hübsch, wunderbar
sofort => gleich
schwierig => schwer, kompliziert
Lärm => Krach
kaputt => defekt, zerbrochen
antworten => erwidern
wütend => zornig, verärgert
beenden => aufhören
nett => freundlich
Geschenk => Gabe
schauen => blicken
winzig => sehr klein
manchmal => hin und wieder
Streit => Zank
fleißig => tüchtig, eifrig
schlecht => mies, übel
Haus => Gebäude
helfen => unterstützen
schmutzig => dreckig
leise => still
Weg => Pfad
Bub => Junge
bekommen => erhalten
häufig => oft
beinahe => fast
bummeln => trödeln`,
      stufen: `lauwarm >> warm >> heiß >> kochend heiß
kühl >> kalt >> eiskalt
flüstern >> sprechen >> rufen >> brüllen
schlendern >> gehen >> laufen >> rasen
tröpfeln >> regnen >> schütten
zufrieden >> froh >> überglücklich
verärgert >> wütend >> außer sich vor Wut
lächeln >> kichern >> laut lachen
winzig >> klein >> groß >> riesig
nippen >> trinken >> hinunterstürzen
schläfrig >> müde >> todmüde
lauer Wind >> starker Wind >> Sturm >> Orkan
besorgt >> ängstlich >> panisch
feucht >> nass >> triefnass
antippen >> klopfen >> hämmern
genügend >> befriedigend >> gut >> sehr gut
niemals >> selten >> manchmal >> oft >> immer
Bach >> Fluss >> Strom
Dorf >> Kleinstadt >> Großstadt
hübsch >> schön >> wunderschön`,
      passt: `Die alte Dame {schlurft|sprintet|hüpft} mit ihrem Stock zur Bank.
Der Schüler {gesteht|erzählt|plaudert} seinen Fehler ein.
Neugierig {späht|starrt|glotzt} sie um die Ecke, damit niemand sie bemerkt.
Der Zeuge {behauptet|flüstert|singt}, er habe den Täter gesehen.
Das Wasser {tropft|strömt|rauscht} langsam aus dem undichten Hahn.
Nach dem Sieg {jubeln|murmeln|jammern} die Fans.
Der Kranke {stöhnt|jubelt|kichert} vor Schmerzen.
Der Feinschmecker {kostet|verschlingt|schluckt} zuerst nur ein kleines Stück.
Der Bettler {bittet|befiehlt|verlangt} höflich um eine Münze.
Der General {befiehlt|bittet|bettelt} den Angriff.
Die Kinder {tuscheln|brüllen|rufen} heimlich hinter der Hand.
Der Bergsteiger {klettert|schlendert|bummelt} die steile Wand hinauf.
Vor Wut {knallt|lehnt|schiebt} sie die Tür zu.
Der Forscher {untersucht|überfliegt|übersieht} die Probe genau.
Sie {überfliegt|studiert|untersucht} die Zeitung nur kurz.
Vorsichtig {balanciert|rennt|stampft} er über den schmalen Balken.
Die Touristin {knipst|malt|zeichnet} mit dem Handy ein paar Fotos.
Der Kater {döst|tobt|rast} faul in der Sonne.
Sie {beteuert|bezweifelt|bestreitet} immer wieder: „Ich war es wirklich nicht!“
Das Auto {rast|rollt|kriecht} mit 180 km/h über die Autobahn.
Im Stau {kriecht|rast|flitzt} der Verkehr dahin.
Der Redner {verkündet|flüstert|murmelt} laut das Ergebnis.
Die Suppe {brodelt|gefriert|schmilzt} auf dem heißen Herd.
Er {zögert|eilt|hastet}, weil er sich nicht entscheiden kann.`,
      lebendig: `Das Essen war gut. => Das Essen schmeckte köstlich.
Der Mann ging in das Haus. => Der alte Mann schlich vorsichtig in das verlassene Haus.
Das Wetter war schlecht. => Es regnete in Strömen, und ein eisiger Wind pfiff um die Ecken.
Sie hatte Angst. => Ihr Herz klopfte bis zum Hals.
Der Hund war groß. => Vor mir stand ein riesiger, zotteliger Hund.
Er war sehr müde. => Er konnte die Augen kaum noch offen halten.
Dann kam ein Auto. => Plötzlich raste ein rotes Auto um die Kurve.
Sie sagte, dass es ihr leidtut. => Mit leiser Stimme entschuldigte sie sich.
Der Ausflug war schön. => Beim Ausflug haben wir den ganzen Tag gelacht.
Im Wald war es dunkel. => Zwischen den hohen Bäumen drang kaum ein Lichtstrahl durch.
Er war wütend. => Mit hochrotem Kopf stampfte er aus dem Zimmer.
Das Zimmer war unordentlich. => Überall im Zimmer lagen Socken, Bücher und leere Flaschen herum.
Die Katze machte ein Geräusch. => Die Katze fauchte laut.
Alle waren froh. => Alle jubelten und fielen einander um den Hals.
Es war laut. => Der Lärm dröhnte uns in den Ohren.
Das Kind weinte. => Dicke Tränen kullerten dem Kind über die Wangen.
Die Suppe war heiß. => Die Suppe dampfte, und ich verbrannte mir die Zunge.
Der Berg war hoch. => Der steile Gipfel ragte bis in die Wolken.`,
      fremd: `{Tisch|rennen|laufen|gehen}
{essen|flüstern|murmeln|rufen}
{schlafen|sehen|beobachten|entdecken}
{traurig|fröhlich|heiter|vergnügt}
{Gabel|Zorn|Wut|Ärger}
{langsam|rasch|flott|schnell}
{Bach|Haus|Villa|Hütte}
{kochen|weinen|schluchzen|heulen}
{billig|riesig|gewaltig|enorm}
{schwimmen|backen|braten|dünsten}
{Wolke|Pfad|Weg|Straße}
{antworten|schneiden|sägen|hacken}
{feige|mutig|tapfer|kühn}
{Lampe|Boot|Schiff|Kahn}
{lachen|trinken|schlürfen|nippen}
{hässlich|hübsch|schön|wunderbar}
{Regen|Freund|Kumpel|Kamerad}
{geben|nehmen|greifen|packen}
{Hammer|Sessel|Hocker|Bank}
{bauen|zerstören|kaputt machen|zertrümmern}
{gemütlich|kalt|eisig|frostig}
{laut|still|leise|ruhig}
{singen|werfen|schleudern|schmeißen}
{Buch|Hemd|Hose|Jacke}`
    },
    levels: {
      1: { ichkann: ['Du ordnest Wörter einem Wortfeld zu.', 'Du setzt treffende Verben ein.'],
        tasks: [{ type: 'sort', pool: 'sort', title: 'Ordne die Verben.', instr: 'Schreibe jedes Verb in das richtige Wortfeld.', keys: ['G', 'S', 'H'], opts: [['G', 'gehen'], ['S', 'sagen'], ['H', 'sehen']], cover: true, n: 12 },
          { type: 'gap', pool: 'luecke', title: 'Welches Verb passt?', instr: 'Setze die Verben aus dem Kasten ein.', wordbox: true, n: 8 }] },
      2: { ichkann: ['Du ersetzt „sagen“, „gehen“ und „machen“ durch treffende Verben.', 'Du findest Wörter mit gleicher Bedeutung.'],
        tasks: [{ type: 'pair', pool: 'ersetzen', title: 'Finde ein treffenderes Verb.', instr: 'Ersetze „sagen“, „gehen“, „machen“, „sehen“ … Oft gibt es mehrere Möglichkeiten.', inline: true, head: 'Satz', col: 'besser', n: 6, nocards: true },
          { type: 'pair', pool: 'synonym', title: 'Gleiche Bedeutung', instr: 'Schreibe ein Wort mit (fast) derselben Bedeutung auf.', inline: true, two: true, head: 'Wort', col: 'Synonym', n: 8 },
          { type: 'gap', pool: 'fremd', title: 'Welches Wort passt nicht dazu?', instr: 'Kreise das Wort ein, das nicht zum Wortfeld gehört.', cols2: true, n: 6 }] },
      3: { ichkann: ['Du wählst das Wort, das genau zur Situation passt.', 'Du ordnest Wörter nach ihrer Stärke.'],
        tasks: [{ type: 'gap', pool: 'passt', title: 'Welches Wort passt am besten?', instr: 'Kreise ein.', n: 8 },
          { type: 'order', pool: 'stufen', title: 'Vom Schwachen zum Starken', instr: 'Nummeriere: 1 = am schwächsten bzw. am kleinsten.', n: 2 },
          { type: 'pair', pool: 'synonym', title: 'Gleiche Bedeutung', instr: 'Schreibe ein Wort mit (fast) derselben Bedeutung auf.', inline: true, two: true, head: 'Wort', col: 'Synonym', n: 6 }] },
      4: { ichkann: ['Du machst langweilige Sätze lebendig.', 'Du unterscheidest feine Bedeutungsunterschiede.'],
        tasks: [{ type: 'pair', pool: 'lebendig', title: 'Schreibe die Sätze lebendiger.', instr: 'Verwende treffende Verben und Adjektive. In der Lösung steht je ein Beispiel.', lines: 2, n: 4, nocards: true },
          { type: 'gap', pool: 'passt', title: 'Welches Wort passt am besten?', instr: 'Kreise ein.', n: 6 },
          { type: 'order', pool: 'stufen', title: 'Vom Schwachen zum Starken', instr: 'Nummeriere: 1 = am schwächsten bzw. am kleinsten.', n: 1 }] }
    }
  });

  // ================================================================== Fehler finden
  UB.simple({
    id: 'fehlertexte', title: 'Fehler finden und verbessern', area: 'rechtschreibung', klassen: [1, 2, 3, 4], img: 'MiniHoS_Korrigieren_Rotstift',
    merk: '<b>So findest du Fehler:</b> Lies langsam, Wort für Wort – am besten von hinten nach vorne. <b>Verlängern:</b> Hund → Hunde. <b>Verwandtes Wort:</b> Bäume → Baum. <b>Artikelprobe:</b> Passt der, die, das (oder beim, zum, etwas) davor? Dann groß: beim Lesen. <b>Kurzer Selbstlaut:</b> meist doppelter Mitlaut (Sonne, Ball). <b>Ersatzprobe:</b> das = dieses/welches, sonst dass. Unsicher? <b>Wörterbuch!</b>',
    pools: {
      e1: `Der hund bellt laut. => Der Hund bellt laut.
Im Garten stehen drei Beume. => Im Garten stehen drei Bäume.
Die Sone scheint heute. => Die Sonne scheint heute.
Wir gehen in die schule. => Wir gehen in die Schule.
Mein Bruder hat ein rotes Farrad. => Mein Bruder hat ein rotes Fahrrad.
Der Bal rollt auf die Straße. => Der Ball rollt auf die Straße.
Ich habe großen Durßt. => Ich habe großen Durst.
Oma backt einen kuchen. => Oma backt einen Kuchen.
Das Kint spielt im Sand. => Das Kind spielt im Sand.
Am Abent lesen wir ein Buch. => Am Abend lesen wir ein Buch.
Die Kazte schläft auf dem Sofa. => Die Katze schläft auf dem Sofa.
Er trinkt ein Glaß Milch. => Er trinkt ein Glas Milch.
Wir faren mit dem Bus. => Wir fahren mit dem Bus.
Lisa hat einen neuen Rukcsack. => Lisa hat einen neuen Rucksack.
Der Wint weht stark. => Der Wind weht stark.
Im Winter ist es kald. => Im Winter ist es kalt.
Papa komt um fünf Uhr heim. => Papa kommt um fünf Uhr heim.
Das Wasser ist zihmlich kalt. => Das Wasser ist ziemlich kalt.
Ich esse gern Epfel. => Ich esse gern Äpfel.
Wir schpielen Verstecken. => Wir spielen Verstecken.
Der Berk ist sehr hoch. => Der Berg ist sehr hoch.
Meine Schwester ist krang. => Meine Schwester ist krank.
Heute ist ein schöner tag. => Heute ist ein schöner Tag.
Die Meuse fressen den Käse. => Die Mäuse fressen den Käse.
Er kan gut schwimmen. => Er kann gut schwimmen.
Wir haben fiel gelacht. => Wir haben viel gelacht.
Das Zimer ist aufgeräumt. => Das Zimmer ist aufgeräumt.
Der Lehrer schreibt an die Tafl. => Der Lehrer schreibt an die Tafel.
Mein Freunt heißt Ali. => Mein Freund heißt Ali.
Im Wasser schwimt ein Fisch. => Im Wasser schwimmt ein Fisch.
Der Zuk fährt ab. => Der Zug fährt ab.
Die Hende sind schmutzig. => Die Hände sind schmutzig.
Ich habe einen brief bekommen. => Ich habe einen Brief bekommen.
Das Auto stet in der Garage. => Das Auto steht in der Garage.
Sie hat blaue Agen. => Sie hat blaue Augen.
Er schleft noch. => Er schläft noch.
Der Schnee ist weis. => Der Schnee ist weiß.
Das Bett ist gans weich. => Das Bett ist ganz weich.
Im Keller ist es dungel. => Im Keller ist es dunkel.
Meine Oma wont in Weiz. => Meine Oma wohnt in Weiz.
Wir haben heute Besuhch. => Wir haben heute Besuch.
Das Pfert frisst Heu. => Das Pferd frisst Heu.
Ich putze mir die Zehne. => Ich putze mir die Zähne.
Die Suppe ist zu heis. => Die Suppe ist zu heiß.
Er wirft den Müll in die tonne. => Er wirft den Müll in die Tonne.
Der Schmeterling ist bunt. => Der Schmetterling ist bunt.
Morgen komen meine Freunde. => Morgen kommen meine Freunde.
Lena hat keine Zeid. => Lena hat keine Zeit.`,
      e2: `Am Montak haben wir eine lange pause. => Am Montag haben wir eine lange Pause.
Die Kinder renen über die wiese. => Die Kinder rennen über die Wiese.
Meine Mutter komt erst am abend heim. => Meine Mutter kommt erst am Abend heim.
Der Reuber versteckt sich im walt. => Der Räuber versteckt sich im Wald.
Beim lesen brauche ich eine Brile. => Beim Lesen brauche ich eine Brille.
Wir wünschen dir alles gute zum Geburstag. => Wir wünschen dir alles Gute zum Geburtstag.
Der Köhnig wohnt in einem alten Schloß. => Der König wohnt in einem alten Schloss.
Im Sommer faren wir ans Mehr. => Im Sommer fahren wir ans Meer.
Der Wecker leutet um siben Uhr. => Der Wecker läutet um sieben Uhr.
Ich weis nicht, wo mein Schlüßel ist. => Ich weiß nicht, wo mein Schlüssel ist.
Die Blume brauchen Wasser und licht. => Die Blumen brauchen Wasser und Licht.
Seit ihr schon müde vom wandern? => Seid ihr schon müde vom Wandern?
Der Arzt gibt mir einen guten Rad gegen die schmerzen. => Der Arzt gibt mir einen guten Rat gegen die Schmerzen.
Gestern sind wir ser früh aufgestanten. => Gestern sind wir sehr früh aufgestanden.
Das Meedchen hat lange hare. => Das Mädchen hat lange Haare.
Der Hunt nagt an einem Knohen. => Der Hund nagt an einem Knochen.
Zum Frühstük esse ich Brod. => Zum Frühstück esse ich Brot.
Wir haben etwas schönes erlebd. => Wir haben etwas Schönes erlebt.
Sie öffnet das fenster, weil es warm ißt. => Sie öffnet das Fenster, weil es warm ist.
Der Lerer erklert die Aufgabe. => Der Lehrer erklärt die Aufgabe.
Im Zoo sahen wir einen Elefanden und drei affen. => Im Zoo sahen wir einen Elefanten und drei Affen.
Mein Fater repariert das kaputte Rat. => Mein Vater repariert das kaputte Rad.
Das Flugzeuk landet pünklich. => Das Flugzeug landet pünktlich.
Oma erzält uns eine geschichte. => Oma erzählt uns eine Geschichte.
Die Heuser in unserer Straße sind alle geld. => Die Häuser in unserer Straße sind alle gelb.
Ihm Herbst fallen die Bletter. => Im Herbst fallen die Blätter.
Er hat sich beim Turnen verletzt und muß nach hause. => Er hat sich beim Turnen verletzt und muss nach Hause.
Der Bus hielt an der Haldestelle, und wir stigen ein. => Der Bus hielt an der Haltestelle, und wir stiegen ein.
Fiele Leute warten for dem Kino. => Viele Leute warten vor dem Kino.
Heute morgen war die Straße glat. => Heute Morgen war die Straße glatt.`,
      e3: `Ich hoffe, das du morgen kommst und das Buch mitbringsd. => Ich hoffe, dass du morgen kommst und das Buch mitbringst.
Beim aufräumen fand ich etwas interessantes. => Beim Aufräumen fand ich etwas Interessantes.
Er wiederspricht mir immer, obwohl er unrecht hat. => Er widerspricht mir immer, obwohl er unrecht hat.
Das spannenste am Ausflug war das klettern. => Das Spannendste am Ausflug war das Klettern.
Meine Schwester, dass Nesthäkchen, bekommt immer das gröste Stück. => Meine Schwester, das Nesthäkchen, bekommt immer das größte Stück.
Nach langem hin und her haben wir uns endschieden. => Nach langem Hin und Her haben wir uns entschieden.
Die Maschiene ist kaput. => Die Maschine ist kaputt.
Er erschrak, als plözlich das Licht außging. => Er erschrak, als plötzlich das Licht ausging.
Wir müßen noch die Fotos auf das handy laden. => Wir müssen noch die Fotos auf das Handy laden.
Seid gestern Nachmitag tut mir der Kopf weh. => Seit gestern Nachmittag tut mir der Kopf weh.
Der Verkäuffer war sehr freuntlich. => Der Verkäufer war sehr freundlich.
Zum glück war niemant verletzt. => Zum Glück war niemand verletzt.
Im Teater war es so dunkel, das ich stolperte. => Im Theater war es so dunkel, dass ich stolperte.
Sie hat viele Intressen, vorallem Musik. => Sie hat viele Interessen, vor allem Musik.
Der Ferkehr war am Nachmittag besonders stark, deshalb kahmen wir zu spät. => Der Verkehr war am Nachmittag besonders stark, deshalb kamen wir zu spät.
Entlich haben die ferien begonnen! => Endlich haben die Ferien begonnen!
Er hat sich nichts böses dabei gedacht, das weis ich. => Er hat sich nichts Böses dabei gedacht, das weiß ich.
Das Paket kommt vermudlich erst am montag. => Das Paket kommt vermutlich erst am Montag.
Wir haben die Reise sorgfeltig geplannt. => Wir haben die Reise sorgfältig geplant.
Ich finde es schade, das Du nicht mitkommst. => Ich finde es schade, dass du nicht mitkommst.
Der Schiedsrichter pfif das Spiel pünklich an. => Der Schiedsrichter pfiff das Spiel pünktlich an.
In der Bibliotek darf man nicht laut Reden. => In der Bibliothek darf man nicht laut reden.
Die Mannschaft trainirt jeden Abent. => Die Mannschaft trainiert jeden Abend.
Als erstes lesen wir den Text, danach beantworden wir die Fragen. => Als Erstes lesen wir den Text, danach beantworten wir die Fragen.`,
      text4: `Gestern Abent wollte ich etwas neues ausprobieren und habe zum ersten mal Risotto gekocht. Leider ist mir der Reis angebrant, weil ich telefonirt habe. => Gestern Abend wollte ich etwas Neues ausprobieren und habe zum ersten Mal Risotto gekocht. Leider ist mir der Reis angebrannt, weil ich telefoniert habe.
Unsere Klasse fährt nächste Woche nach wien. Wir besuchen das Parlament und ein Teater. Am meisten freue ich mich darauf, das wir im Hotel übernachten und Abends noch in den Prater gehen. => Unsere Klasse fährt nächste Woche nach Wien. Wir besuchen das Parlament und ein Theater. Am meisten freue ich mich darauf, dass wir im Hotel übernachten und abends noch in den Prater gehen.
Mein Vater arbeitet seid drei Jahren in einer Tischlerei. Das schwirigste ist das genaue messen. Er sagt, das man dafür sehr viel Geduld braucht. => Mein Vater arbeitet seit drei Jahren in einer Tischlerei. Das Schwierigste ist das genaue Messen. Er sagt, dass man dafür sehr viel Geduld braucht.
In der Nacht hat es stark geregnet. Am morgen standen viele Keller unter Wasser, und die Feuerwehr mußte ausrücken. Zum Glück wurde niemant verlezt. => In der Nacht hat es stark geregnet. Am Morgen standen viele Keller unter Wasser, und die Feuerwehr musste ausrücken. Zum Glück wurde niemand verletzt.
Letzten Samstak war ich mit meinem Bruder am Flohmarkt. Wir haben nichts besonderes gefunden, aber das handeln hat Spass gemacht. Am Ende kaufte er ein altes Radjo. => Letzten Samstag war ich mit meinem Bruder am Flohmarkt. Wir haben nichts Besonderes gefunden, aber das Handeln hat Spaß gemacht. Am Ende kaufte er ein altes Radio.
Viele Jugendliche schlafen zu wenik. Forscher vermuten, das dass Handy daran schuld ist. Wer Abends lange am Bildschirm sitzt, schläft schlechter ein. => Viele Jugendliche schlafen zu wenig. Forscher vermuten, dass das Handy daran schuld ist. Wer abends lange am Bildschirm sitzt, schläft schlechter ein.
Der Igel ist ein nachtaktives Tier. Am Tag schleft er in einem Nest aus Laup. Wenn er sich bedroht fült, rollt er sich zu einer Kugel zusammen. Das fressen besteht vor allem aus Käfern und Würmern. => Der Igel ist ein nachtaktives Tier. Am Tag schläft er in einem Nest aus Laub. Wenn er sich bedroht fühlt, rollt er sich zu einer Kugel zusammen. Das Fressen besteht vor allem aus Käfern und Würmern.
Sehr geerte Frau Direktorin, ich möchte mich endschuldigen, weil ich am Dienstag gefehlt habe. Ich hatte Fiber und konnte nicht aufsteen. => Sehr geehrte Frau Direktorin, ich möchte mich entschuldigen, weil ich am Dienstag gefehlt habe. Ich hatte Fieber und konnte nicht aufstehen.
Beim schwimmen sollte man einige Regeln beachten. Mit vollem Magen geht man nicht ins Wasser, und nach dem Sonnenbad külht man sich zuerst ap. Kinder düfen nie alleine baden. => Beim Schwimmen sollte man einige Regeln beachten. Mit vollem Magen geht man nicht ins Wasser, und nach dem Sonnenbad kühlt man sich zuerst ab. Kinder dürfen nie alleine baden.
Im Mittelalter lebten die Bauern in einfachen heusern aus Holz. Sie muste hart arbeiten und einen Teil der Ernte abgeben. Vom reisen konnten die meisten nur treumen. => Im Mittelalter lebten die Bauern in einfachen Häusern aus Holz. Sie mussten hart arbeiten und einen Teil der Ernte abgeben. Vom Reisen konnten die meisten nur träumen.
Ich finde, das unsere Schule mehr Fahrradständer braucht. Am morgen ist es oft so foll, dass man keinen Plaz findet. Etwas ähnliches hat auch der Elternverein geschrieben. => Ich finde, dass unsere Schule mehr Fahrradständer braucht. Am Morgen ist es oft so voll, dass man keinen Platz findet. Etwas Ähnliches hat auch der Elternverein geschrieben.
Der Zirkus ist wieder in der Statt. Das beste war der Auftritt der Artisten, die ohne Netz auf dem Seil balancirten. Beim zusehen hielten alle den Atem an. => Der Zirkus ist wieder in der Stadt. Das Beste war der Auftritt der Artisten, die ohne Netz auf dem Seil balancierten. Beim Zusehen hielten alle den Atem an.`,
      regel: `der **Hunt**|V
der **Berk**|V
das **Kint**|V
der **Korp**|V
der **Wek**|V
der **Walt**|V
**gelp**|V
das **Flugzeuk**|V
der **Freunt**|V
der **Diep**|V
die **Beume**|A
der **Reuber**|A
die **Heuser**|A
die **Hende**|A
die **Meuse**|A
**kelter**|A
der **Leufer**|A
die **Bletter**|A
**gefehrlich**|A
der **Becker** (macht Brot)|A
Beim **lesen** sitze ich.|G
Wir haben **spaß**.|G
Es gibt etwas **gutes**.|G
Das **lachen** tut gut.|G
Am **abend** ist es kühl.|G
Ich habe **hunger**.|G
Zum **glück** ist nichts passiert.|G
die **Sone**|K
der **Bal**|K
der **Himel**|K
wir **renen**|K
das **Zimer**|K
der **Teler**|K
die **Buter**|K
der **Löfel**|K
wir **schwimen**|K`
    },
    levels: {
      1: { ichkann: ['Du findest einen Fehler im Satz und verbesserst ihn.'],
        tasks: [{ type: 'error', pool: 'e1', title: 'Finde den Fehler.', instr: 'In jedem Satz ist ein Wort falsch geschrieben. Schreibe das Wort richtig – oder den ganzen Satz.', count: false, n: 9, nocards: true }] },
      2: { ichkann: ['Du findest zwei Fehler im Satz.', 'Du weißt, welche Probe dir hilft.'],
        tasks: [{ type: 'error', pool: 'e2', title: 'Finde die Fehler.', instr: 'Schreibe die Sätze richtig auf.', n: 5, nocards: true },
          { type: 'choice', pool: 'regel', title: 'Welche Probe hilft?', instr: 'Die fett gedruckten Wörter sind falsch geschrieben. Kreuze an, was dir beim Verbessern hilft.', head: 'falsch', keys: ['V', 'A', 'G', 'K'], cover: true, opts: [['V', 'Verlängern'], ['A', 'verwandtes Wort (a/au)'], ['G', 'Artikelprobe'], ['K', 'doppelter Mitlaut']], n: 8 }] },
      3: { ichkann: ['Du verbesserst Fehler aus verschiedenen Bereichen.'],
        tasks: [{ type: 'error', pool: 'e3', title: 'Finde die Fehler.', instr: 'Schreibe die Sätze richtig auf.', n: 6, nocards: true },
          { type: 'choice', pool: 'regel', title: 'Welche Probe hilft?', instr: 'Die fett gedruckten Wörter sind falsch geschrieben. Kreuze an, was dir beim Verbessern hilft.', head: 'falsch', keys: ['V', 'A', 'G', 'K'], cover: true, opts: [['V', 'Verlängern'], ['A', 'verwandtes Wort (a/au)'], ['G', 'Artikelprobe'], ['K', 'doppelter Mitlaut']], n: 8 }] },
      4: { ichkann: ['Du überarbeitest einen Text wie bei einer Schularbeit.'],
        tasks: [{ type: 'error', pool: 'text4', title: 'Verbessere die Texte.', instr: 'Unterstreiche zuerst die Fehler. Schreibe den Text dann richtig auf.', lines: 5, n: 2, nocards: true },
          { type: 'error', pool: 'e3', title: 'Zum Schluss', instr: 'Schreibe die Sätze richtig auf.', n: 2, nocards: true }] }
    }
  });

  // ================================================================== Standardsprache, Umgangssprache, Dialekt
  const SIT = [
    ['Du schreibst deiner Lehrerin.', 'Hallo Frau Berger, passt es, wenn ich die Hausübung erst morgen abgebe?', 'Ey, die HÜ kommt morgen, ok?', 'Eine Nachricht an eine Lehrerin braucht Anrede, ganze Sätze und Höflichkeit.'],
    ['Du schreibst einer Freundin im Chat.', 'Bin gleich da!', 'Hiermit teile ich dir mit, dass ich in Kürze eintreffen werde.', 'Unter Freunden ist kurze Alltagssprache passend.'],
    ['Du bewirbst dich um eine Lehrstelle.', 'Sehr geehrter Herr Gruber, ich bewerbe mich um eine Lehrstelle als Koch.', 'Hi Herr Gruber, ich will bei Ihnen kochen lernen!', 'Eine Bewerbung schreibt man in Standardsprache.'],
    ['Du schreibst einen Unfallbericht.', 'Der Unfall ereignete sich um 7.30 Uhr.', 'Um halb acht hat\'s voll gekracht.', 'Ein Bericht ist sachlich und in Standardsprache.'],
    ['Du telefonierst mit deiner Oma.', 'Servus Oma, i kumm am Sunntog zu dir!', 'Sehr geehrte Großmutter, ich beabsichtige einen Besuch.', 'In der Familie ist Dialekt ganz normal.'],
    ['Du fragst im Museum eine fremde Frau.', 'Könnten Sie mir bitte sagen, wo die Kassa ist?', 'Wo is'+' die Kassa?', 'Fremde Erwachsene spricht man höflich mit „Sie“ an.'],
    ['Du schreibst einen Leserbrief.', 'Meiner Meinung nach sollte die Pause länger sein.', 'Die Pause ist urkurz, das geht gar nicht.', 'In einem Leserbrief begründet man sachlich.'],
    ['Du kommst zu spät zum Vorstellungsgespräch.', 'Ich entschuldige mich für mein Zuspätkommen.', 'Sorry, hab verpennt.', 'Beim Vorstellungsgespräch wirkt Umgangssprache unhöflich.'],
    ['Nach dem Spiel gratulierst du einem Mitspieler.', 'Das war ein tolles Match, gratuliere!', 'Ihre sportliche Leistung verdient höchste Anerkennung.', 'Unter Gleichaltrigen klingt sehr förmliche Sprache übertrieben.'],
    ['Du machst eine Durchsage am Bahnhof.', 'Liebe Fahrgäste, wegen einer Störung verspätet sich der Zug.', 'Leute, der Zug spinnt, dauert noch.', 'Durchsagen müssen alle verstehen – deshalb Standardsprache.'],
    ['Du hältst ein Referat.', 'Das Referat handelt vom Vulkan Ätna.', 'Ich labere jetzt was über so einen Vulkan.', 'Ein Referat hält man in Standardsprache.'],
    ['Du lädst einen Freund ein.', 'Kommst du mit ins Schwimmbad?', 'Darf ich dich zu einem Besuch der Badeanstalt einladen?', 'Unter Freunden klingt die zweite Einladung übertrieben.']
  ];
  const situation = (n) => { const me = { type: 'fn', n, fn: (rng) => {
    const its = rng.fresh(SIT, me.n, x => '#sit#' + x[0]).map(x => ({ x, flip: rng.next() < 0.5 }));
    const one = (it, s) => { const o = it.flip ? [it.x[2], it.x[1]] : [it.x[1], it.x[2]];
      return '<div class="ab"><div class="item"><b>' + esc(it.x[0]) + '</b></div>' + o.map((t, k) => '<div class="ab-opt">' + (s && t === it.x[1] ? sol('✗') : box) + ' <b>' + 'AB'[k] + '</b> ' + esc(t) + '</div>').join('') + (s ? '<div class="hint">' + esc(it.x[3]) + '</div>' : '') + '</div>'; };
    return { title: 'Was passt besser?', instr: 'Kreuze an.', body: its.map(i => one(i, false)).join(''), sol: its.map(i => one(i, true)).join('') };
  } }; return me; };
  const EB = [['S', 'Standardsprache'], ['U', 'Umgangssprache'], ['D', 'Dialekt']];
  UB.simple({
    id: 'sprachebenen', title: 'Standardsprache, Umgangssprache, Dialekt', area: 'sprache', klassen: [3, 4], img: 'MiniHoS_Geste_Winken',
    merk: '<b>Standardsprache:</b> in Schule, Büchern, Nachrichten, Bewerbungen – überall verständlich. <b>Umgangssprache:</b> im Alltag mit Freunden (Das ist voll cool.). <b>Dialekt:</b> Sprache einer Region (I hob ka Zeit.). <b>Fachsprache:</b> genaue Wörter eines Berufs oder Fachs. <b>Jugendsprache:</b> ändert sich schnell. Keine Form ist „schlecht“ – sie muss zur <b>Situation</b> passen: Wem schreibe ich? Wozu? <b>Österreichisches Deutsch</b> hat eigene Standardwörter: Jänner, Marille, Sackerl.',
    pools: {
      ebene: `Ich habe heute keine Zeit.|S
Könnten Sie mir bitte helfen?|S
Der Zug fährt um zehn Uhr ab.|S
Wir treffen uns vor dem Kino.|S
Meine Mutter kommt aus Graz.|S
Das Konzert hat mir sehr gut gefallen.|S
Ich weiß es leider nicht.|S
Die Kinder spielen im Garten.|S
Haben Sie noch einen Tisch frei?|S
Das Fahrrad ist beschädigt.|S
Er ist gestern krank geworden.|S
Wir bitten um Ihre Antwort bis Freitag.|S
Das Match war voll spannend.|U
Hast du 'nen Kuli für mich?|U
Der Typ nervt total.|U
Ich hab grad null Bock.|U
Gib mal rüber!|U
Das kannst du dir abschminken.|U
Die Schularbeit war echt easy.|U
Er ist gestern abgehauen.|U
Das ist mir wurscht.|U
Ich bin total fertig.|U
Kommst eh auch mit?|U
Das kostet einen Haufen Geld.|U
I hob ka Zeit.|D
Kumm eina!|D
Wos host gsogt?|D
Gemma ham!|D
Des is a schens Haus.|D
Host du an Hunga?|D
I waaß ned.|D
Do drübn steht da Bua.|D
Mia san miad.|D
Wia geht's da denn?|D
Es regnt scho wieda.|D
Des Madl is no kloa.|D`,
      oest: `der Paradeiser => die Tomate
die Erdäpfel => die Kartoffeln
der Karfiol => der Blumenkohl
der Topfen => der Quark
das Schlagobers => die Schlagsahne
die Marille => die Aprikose
die Ribisel => die Johannisbeere
die Fisolen => die grünen Bohnen
die Melanzani => die Aubergine
das Faschierte => das Hackfleisch
der Kren => der Meerrettich
der Vogerlsalat => der Feldsalat
die Eierschwammerl => die Pfifferlinge
die Semmel => das Brötchen
die Palatschinke => der Pfannkuchen
das Zuckerl => das Bonbon
das Sackerl => die Tüte
der Jänner => der Januar
heuer => dieses Jahr
die Stiege => die Treppe
der Kasten => der Schrank
der Sessel => der Stuhl
der Polster => das Kissen
die Hausübung => die Hausaufgabe
der Turnsaal => die Turnhalle
die Matura => das Abitur
der Rauchfangkehrer => der Schornsteinfeger
das Spital => das Krankenhaus
die Jause => die Zwischenmahlzeit
der Mistkübel => der Mülleimer
das Pickerl => der Aufkleber
der Knödel => der Kloß
der Fleischhauer => der Metzger
die Kassa => die Kasse`,
      umg: `Das ist voll cool. => Das gefällt mir sehr gut.
Der Typ da drüben nervt total. => Der Mann dort drüben stört mich sehr.
Ich hab grad null Bock auf Lernen. => Ich habe gerade keine Lust zu lernen.
Kannst mir kurz helfen? => Kannst du mir bitte kurz helfen?
Die Schularbeit war echt easy. => Die Schularbeit war sehr leicht.
Er ist einfach abgehauen. => Er ist einfach weggegangen.
Das Handy hat ein Vermögen gekostet. => Das Handy war sehr teuer.
Schau mal, was der für ein Teil hat! => Sieh dir an, welches Gerät er hat!
Ich bin total fertig. => Ich bin sehr erschöpft.
Hast du 'nen Stift? => Hast du einen Stift?
Das haut nicht hin. => Das funktioniert nicht.
Der Film war mega fad. => Der Film war sehr langweilig.
Sie hat voll den Stress gehabt. => Sie hatte sehr viel Stress.
Ich kapier das nicht. => Ich verstehe das nicht.
Er labert die ganze Zeit. => Er redet ununterbrochen.
Wir haben uns kaputtgelacht. => Wir haben sehr viel gelacht.
Mach dir keinen Kopf! => Mach dir keine Sorgen!
Das ist mir wurscht. => Das ist mir gleichgültig.
Die Party war der Hammer. => Das Fest war großartig.
Gib her! => Gib mir das bitte!
Der hat Kohle ohne Ende. => Er hat sehr viel Geld.
Ich war gestern so was von müde. => Ich war gestern sehr müde.
Krieg ich ein Eis? => Bekomme ich ein Eis?
Das kannst du vergessen. => Das wird nicht möglich sein.`,
      dialekt: `I hob ka Zeit. => Ich habe keine Zeit.
Kumm eina! => Komm herein!
Wos host gsogt? => Was hast du gesagt?
Gemma ham! => Gehen wir nach Hause!
Des is a schens Haus. => Das ist ein schönes Haus.
Host an Hunga? => Hast du Hunger?
I waaß ned. => Ich weiß es nicht.
Mia san miad. => Wir sind müde.
Es regnt scho wieda. => Es regnet schon wieder.
Des Madl is no kloa. => Das Mädchen ist noch klein.
Wo is'n da Voda? => Wo ist denn der Vater?
Heit is' koit. => Heute ist es kalt.
Moch die Tia zua! => Mach die Tür zu!
I kumm glei. => Ich komme gleich.
Wos kost des? => Was kostet das?
Do is nix mea do. => Hier ist nichts mehr da.
Seids es fertig? => Seid ihr fertig?
Er is gestan kumman. => Er ist gestern gekommen.`,
      gruppe: `der Zylinder (Geometrie)|F
die Diagnose|F
der Quotient|F
die Bremsflüssigkeit|F
das Prädikat|F
die Zellteilung|F
der Dativ|F
die Narkose|F
der Median|F
chillen|J
cringe|J
der Swag|J
flexen|J
der Bro|J
slay|J
safe (= ganz sicher)|J
lost sein|J
das Mitgefühl|S
der Vertrag|S
wohnen|S
freundlich|S
die Einladung|S
das Gebäude|S
bezahlen|S
aufmerksam|S
das Dirndl (= Mädchen)|D
der Bua|D
hatschen|D
der Bam (= Baum)|D
Pfiat di!|D
der Erdopfl|D
liab (= lieb)|D
tschechern|D`,
      angl: `downloaden => herunterladen
der Event => die Veranstaltung
das Meeting => die Besprechung
das Ticket => die Eintrittskarte
der Sale => der Ausverkauf
canceln => absagen
der Shop => das Geschäft
relaxen => sich entspannen
das Team => die Mannschaft
liken => mit „Gefällt mir“ markieren
der Bodyguard => der Leibwächter
das Feedback => die Rückmeldung
der User => der Benutzer
die Kids => die Kinder
checken => überprüfen
die Story => die Geschichte
der Hit => der Erfolg
der Song => das Lied
das Outfit => die Kleidung`,
      mail: `Du schreibst im Chat: „Hey, bin morgen ned da, muss zum Arzt, sag's der Lehrerin!!“ **Schreibe daraus eine höfliche E-Mail an deine Klassenvorständin.** => Anrede „Sehr geehrte Frau …“ ; Grund: Arzttermin, mit Uhrzeit ; Bitte um Aufgaben ; höflicher Schluss und Name
Du schreibst im Chat: „Handy is hin, voll arg, will mein Geld zurück!“ **Schreibe daraus eine höfliche E-Mail an das Geschäft.** => Anrede „Sehr geehrte Damen und Herren“ ; Gerät und Kaufdatum ; Problem sachlich beschreiben ; Bitte um Reparatur oder Geld zurück ; Gruß und Name
Du schreibst im Chat: „Die beim Verein sind immer so laut, des nervt!“ **Schreibe daraus einen höflichen Brief an den Sportverein.** => höfliche Anrede ; sachlich: wann und wo ist es laut ; Vorschlag für eine Lösung ; Dank und Gruß
Du schreibst im Chat: „Kann i bei euch schnuppern? Autos taugen mir voll.“ **Schreibe daraus eine höfliche Anfrage an eine Autowerkstatt.** => Anrede ; wer du bist, welche Schule ; Interesse begründen ; Zeitraum der Schnupperlehre ; Bitte um Antwort, Gruß und Name
Du schreibst im Chat: „Hab mein Turnsackerl im Bus vergessen, Mist!“ **Schreibe daraus eine höfliche Anfrage an das Fundbüro.** => Anrede ; Buslinie, Tag und Uhrzeit ; Beschreibung der Tasche und des Inhalts ; Telefonnummer ; Dank und Name
Du schreibst im Chat: „Die Mensa is so teuer, wer soll des zahlen?“ **Schreibe daraus einen sachlichen Brief an die Direktion.** => Anrede ; Problem mit einem Beispiel ; Begründung ; Vorschlag (z. B. Ermäßigung) ; Gruß und Name`
    },
    levels: {
      1: { ichkann: ['Du unterscheidest Standardsprache, Umgangssprache und Dialekt.', 'Du kennst österreichische Wörter.'],
        tasks: [{ type: 'choice', pool: 'ebene', title: 'Welche Sprachebene ist das?', instr: 'Kreuze an.', keys: ['S', 'U', 'D'], cover: true, opts: EB, n: 9 },
          { type: 'pair', pool: 'oest', title: 'Österreichisches Deutsch', instr: 'Wie sagt man dazu in Deutschland?', inline: true, two: true, head: 'in Österreich', col: 'in Deutschland', n: 12 }] },
      2: { ichkann: ['Du überträgst Dialekt und Umgangssprache in die Standardsprache.'],
        tasks: [{ type: 'pair', pool: 'dialekt', title: 'Vom Dialekt zur Standardsprache', instr: 'Schreibe die Sätze in Standardsprache auf.', n: 4 },
          { type: 'pair', pool: 'umg', title: 'Von der Umgangssprache zur Standardsprache', instr: 'Schreibe die Sätze so, dass sie in einem Brief stehen könnten. Oft gibt es mehrere Lösungen.', n: 4, nocards: true }] },
      3: { ichkann: ['Du wählst die passende Sprache für eine Situation.', 'Du erkennst Fachsprache und Jugendsprache.'],
        tasks: [situation(3),
          { type: 'choice', pool: 'gruppe', title: 'Wo gehört das Wort hin?', instr: 'Kreuze an.', head: 'Wort', keys: ['F', 'J', 'S', 'D'], cover: true, opts: [['F', 'Fachsprache'], ['J', 'Jugendsprache'], ['S', 'Standard'], ['D', 'Dialekt']], n: 8 },
          { type: 'pair', pool: 'angl', title: 'Sag es auf Deutsch.', instr: 'Schreibe ein deutsches Wort dazu.', inline: true, two: true, head: 'englisch', col: 'deutsch', n: 6 }] },
      4: { ichkann: ['Du formst Nachrichten für eine offizielle Situation um.'],
        tasks: [{ type: 'pair', pool: 'umg', title: 'Schreibe in Standardsprache.', instr: 'Oft gibt es mehrere Lösungen.', n: 4, nocards: true },
          { type: 'write', pool: 'mail', title: 'Vom Chat zur E-Mail', check: ['Anrede und Gruß', 'ganze Sätze', 'höflich (Sie)', 'keine Umgangssprache', 'alle wichtigen Angaben'], lines: 12 }] }
    }
  });

  // ================================================================== Nachricht, Meinung, Werbung
  const NEWS = [
    { t: 'Brand in Lagerhalle rasch gelöscht', x: 'Feldbach. In der Nacht auf Dienstag brach in einer Lagerhalle am Stadtrand ein Feuer aus. Ein Anrainer bemerkte gegen 2 Uhr den Rauch und rief die Feuerwehr. 45 Einsatzkräfte löschten den Brand innerhalb einer Stunde. Verletzt wurde niemand. Ursache war nach ersten Ermittlungen ein defektes Kabel.',
      a: ['ein Anrainer, 45 Feuerwehrleute', 'Brand in einer Lagerhalle', 'in der Nacht auf Dienstag, gegen 2 Uhr', 'in Feldbach, am Stadtrand', 'defektes Kabel', 'niemand verletzt, Brand nach einer Stunde gelöscht'] },
    { t: 'Schülerinnen gewinnen Robotik-Preis', x: 'Leoben. Ein Team der Mittelschule hat am Freitag den steirischen Robotik-Wettbewerb gewonnen. Die vier Schülerinnen der 4a bauten einen Roboter, der Müll nach Farben sortiert. Sie setzten sich gegen 17 andere Teams durch, weil ihr Roboter als einziger alle Aufgaben fehlerfrei schaffte. Im März treten sie beim Finale in Wien an.',
      a: ['vier Schülerinnen der 4a', 'Sieg beim Robotik-Wettbewerb', 'am Freitag', 'in Leoben (Finale in Wien)', 'ihr Roboter schaffte als einziger alle Aufgaben fehlerfrei', 'Teilnahme am Finale im März'] },
    { t: 'Freibad öffnet später', x: 'Weiz. Das Freibad sperrt heuer erst am 1. Juni auf und damit zwei Wochen später als geplant. Grund sind Risse im Becken, die nach dem Winter entdeckt wurden. Die Stadtgemeinde rechnet mit Kosten von 60 000 Euro. Saisonkarten bleiben gültig und werden um zwei Wochen verlängert.',
      a: ['die Stadtgemeinde', 'das Freibad öffnet zwei Wochen später', 'am 1. Juni', 'in Weiz', 'Risse im Becken', 'Kosten von 60 000 Euro, Saisonkarten werden verlängert'] },
    { t: 'Reh verirrt sich in Supermarkt', x: 'Knittelfeld. Ein junges Reh lief am Mittwochvormittag in einen Supermarkt. Vermutlich war es vor einem Hund geflüchtet. Angestellte sperrten einen Teil des Geschäfts und verständigten einen Jäger. Dieser fing das Tier ein und brachte es in den Wald zurück. Der Einkauf war nach 40 Minuten wieder möglich.',
      a: ['ein junges Reh, Angestellte, ein Jäger', 'ein Reh lief in einen Supermarkt', 'am Mittwochvormittag', 'in Knittelfeld', 'vermutlich Flucht vor einem Hund', 'Reh eingefangen, Geschäft 40 Minuten gesperrt'] },
    { t: 'Neue Radbrücke über die Mur', x: 'Graz. Am Samstag eröffnete die Bürgermeisterin eine neue Brücke für Fußgänger und Radfahrer. Die Brücke ist 60 Meter lang und verbindet zwei Bezirke. Sie wurde gebaut, weil die alte Brücke für den Radverkehr zu schmal war. Hunderte Menschen kamen zum Eröffnungsfest.',
      a: ['die Bürgermeisterin, Hunderte Gäste', 'Eröffnung einer Rad- und Fußgängerbrücke', 'am Samstag', 'in Graz, an der Mur', 'die alte Brücke war zu schmal', 'zwei Bezirke sind verbunden'] },
    { t: 'Schulbus im Schnee stecken geblieben', x: 'Bad Aussee. Ein Schulbus mit 23 Kindern blieb am Montag um 7 Uhr auf einer Bergstraße im Schnee stecken. In der Nacht waren 40 Zentimeter Neuschnee gefallen. Der Fahrer alarmierte die Feuerwehr, die den Bus nach einer halben Stunde freischaufelte. Die Kinder kamen mit einer Stunde Verspätung in die Schule.',
      a: ['23 Kinder, der Busfahrer, die Feuerwehr', 'ein Schulbus blieb im Schnee stecken', 'am Montag um 7 Uhr', 'auf einer Bergstraße bei Bad Aussee', '40 Zentimeter Neuschnee', 'Bus freigeschaufelt, eine Stunde Verspätung'] }
  ];
  const WF = ['Wer?', 'Was?', 'Wann?', 'Wo?', 'Warum?', 'Welche Folgen?'];
  const news = { type: 'fn', fn: (rng) => {
    const x = rng.fresh(NEWS, 1, n => '#news#' + n.t)[0], st = '<div class="story"><h4>' + esc(x.t) + ' <span class="hint">(erfundene Meldung)</span></h4>' + esc(x.x) + '</div>';
    return { title: 'W-Fragen an eine Meldung', instr: 'Lies die Meldung und beantworte die W-Fragen in Stichworten.',
      body: st + table(['Frage', 'Antwort'], WF.map(w => ['<b>' + w + '</b>', '']), 'qa'), sol: st + table(['Frage', 'Antwort'], WF.map((w, i) => ['<b>' + w + '</b>', sol(esc(x.a[i]))]), 'qa') };
  } };
  UB.simple({
    id: 'lesen-medien', title: 'Nachricht, Meinung, Werbung', area: 'lesen', klassen: [3, 4], img: 'MiniHoS_Digital_Maus',
    merk: '<b>Nachricht:</b> sachlich, beantwortet W-Fragen, nennt Quellen, keine eigene Meinung. <b>Kommentar:</b> zeigt eine Meinung mit Begründung und steht mit Namen da. <b>Werbung:</b> will etwas verkaufen und weckt Gefühle; bezahlte Beiträge müssen als „Anzeige“ oder „Werbung“ gekennzeichnet sein. <b>Prüfen:</b> Wer schreibt? Woher kommt die Information? Von wann ist sie? Berichten auch andere darüber? <b>Vorsicht</b> bei reißerischen Überschriften, vielen Rufzeichen und Aufrufen wie „Sofort teilen!“.',
    pools: {
      tm: `Graz hat rund 300 000 Einwohner.|T
Graz ist die schönste Stadt Österreichs.|M
Das Spiel endete 2:1.|T
Das Spiel war unfair.|M
Die Schule beginnt um acht Uhr.|T
Die Schule beginnt viel zu früh.|M
Der Film dauert 98 Minuten.|T
Der Film ist viel zu lang.|M
Wien ist die Hauptstadt von Österreich.|T
In Wien sind die Leute unfreundlich.|M
Das Handy kostet 599 Euro.|T
Das Handy ist sein Geld nicht wert.|M
Hunde stammen vom Wolf ab.|T
Hunde sind die besten Haustiere.|M
Der Großglockner ist 3798 Meter hoch.|T
Wandern macht mehr Spaß als Schwimmen.|M
Am Dienstag hat es geregnet.|T
Regenwetter ist furchtbar.|M
Im Schulhof stehen vier Bänke.|T
Unser Schulhof sollte schöner sein.|M
Der Bus kam zwölf Minuten zu spät.|T
Busfahren ist mühsam.|M
Die Sängerin hat drei Alben veröffentlicht.|T
Ihr neues Album ist ihr bestes.|M
Eine Katze schläft etwa 12 bis 16 Stunden am Tag.|T
Katzen sind klüger als Hunde.|M
Der Eintritt kostet für Kinder vier Euro.|T
Vier Euro Eintritt sind zu viel.|M
In der Klasse sind 22 Kinder.|T
Kleine Klassen sind angenehmer.|M`,
      sorte: `„Bei einem Unfall auf der A2 wurden gestern zwei Personen leicht verletzt.“|N
„Der Gemeinderat beschloss am Montag den Bau eines neuen Kindergartens.“|N
„Laut Polizei stahlen Unbekannte in der Nacht drei Fahrräder.“|N
„Das Unwetter richtete am Samstag Schäden in Millionenhöhe an.“|N
„Nach Angaben der ÖBB ist die Strecke bis Freitag gesperrt.“|N
„Die Volksschule feierte gestern ihr 100-jähriges Bestehen.“|N
„Am Wochenende werden bis zu 34 Grad erwartet.“|N
„Die Steirerin gewann das Rennen mit zwei Sekunden Vorsprung.“|N
„Ein Tempolimit vor der Schule ist längst überfällig – worauf warten wir noch?“|K
„Meiner Ansicht nach ist das neue Handyverbot der falsche Weg.“|K
„Es ist eine Schande, dass so viel Essen im Müll landet.“|K
„Die Stadt sollte endlich mehr Radwege bauen, denn Radfahren ist gesund.“|K
„Ich halte die Entscheidung für mutig und richtig.“|K
„So darf es mit dem Plastikmüll nicht weitergehen!“|K
„Wer Kindern das Spielen verbietet, hat nichts verstanden.“|K
„Aus meiner Sicht verdient der Trainer eine zweite Chance.“|K
„Nur jetzt: zwei Pizzen zum Preis von einer!“|W
„Mit FrischWeiß strahlen deine Zähne wie nie zuvor!“|W
„Hol dir den Rucksack, den alle wollen!“|W
„Jetzt anmelden und 20 Euro Bonus sichern!“|W
„SuperKick – der Schuh für echte Sieger.“|W
„Gönn dir was: cremig, knusprig, unwiderstehlich.“|W
„Nur solange der Vorrat reicht!“|W
„Erlebe den Sommer deines Lebens im AquaPark!“|W`,
      serioes: `Forschungsteam entdeckt neue Käferart in Tirol|S
DIESES Obst macht dich über Nacht schlau!!!|R
Gemeinde erhöht Preise für Busfahrkarten ab März|S
Ärzte sind SCHOCKIERT: Das passiert, wenn du Wasser trinkst|R
Unwetterwarnung für die Südsteiermark am Abend|S
Du wirst nicht glauben, was dieser Hund getan hat!|R
Museum verzeichnet Besucherrekord im Vorjahr|S
Die Wahrheit, die man dir VERSCHWEIGT – sofort teilen!|R
Studie: Jugendliche schlafen im Schnitt sieben Stunden|S
Mit diesem Trick wirst du in 3 Tagen reich|R
Neue Bibliothek öffnet am 12. September|S
Star am Ende! Sein geheimes Leid (mit Bildern)|R
Parlament beschließt neues Tierschutzgesetz|S
Schau dir das an, bevor es GELÖSCHT wird!!!|R
Verkehrsunfall in Bruck: Straße zwei Stunden gesperrt|S
Zehn Gründe, warum dein Lehrer dich belügt|R
Schulen bekommen zusätzliche Laptops|S
Dieses Foto brachte das ganze Internet zum Weinen|R
Feuerwehr rettet Kuh aus Bach|S
Unglaublich! Oma (92) verrät ihr Wundermittel|R
Lawinengefahr steigt am Wochenende|S
So reagiert die ganze Welt auf dieses Video|R`,
      trick: `„Nur noch heute!“|Z
„Letzte Chance – das Angebot endet um Mitternacht!“|Z
„Nur mehr 3 Stück auf Lager!“|Z
„Schnell sein lohnt sich: Aktion bis 18 Uhr!“|Z
„9 von 10 Zahnärzten empfehlen diese Zahnbürste.“|E
„Von Wissenschaftlern entwickelt.“|E
„Dermatologen raten zu dieser Creme.“|E
„Testsieger im Labor!“|E
„Alle in deiner Klasse haben ihn schon!“|G
„Über eine Million Jugendliche können nicht irren.“|G
„Sei dabei – alle sind es!“|G
„Der Trend, dem jetzt jeder folgt.“|G
„Fußballstar Leo M. trägt nur diesen Schuh.“|P
„Die Lieblingsschokolade von Sängerin Mila.“|P
„Influencerin Lena zeigt ihr liebstes Getränk.“|P
„Weltmeister trinken PowerFit.“|P
„Der Duft von Weihnachten, die Wärme von zu Hause.“|F
„Schenk deinem Kind ein Lächeln.“|F
„Für die Menschen, die du liebst.“|F
„Weil Freundschaft unbezahlbar ist.“|F`,
      sachlich: `SCHOCK! Riesen-Chaos nach Schneefall!!! => Starker Schneefall behindert den Verkehr
Unfassbar: Dieser Bub rettete seinen Hund => Bub rettet Hund aus dem Teich
Horror-Hitze! Wir werden alle schmelzen! => Temperaturen bis 36 Grad erwartet
Diese Schule macht ALLES falsch! => Eltern kritisieren neue Pausenregeln der Schule
Mega-Skandal um das Schulbuffet! => Schulbuffet erhöht die Preise um zehn Prozent
Du glaubst nicht, wer gewonnen hat! => Außenseiter gewinnt das Finale mit 2:0
Geheim! Das plant die Stadt mit unserem Park! => Stadt will im Park einen Spielplatz bauen
Wahnsinn! Tier-Drama auf der Autobahn! => Entlaufene Kühe legen Autobahn für eine Stunde lahm
Achtung! Diese App zerstört dein Leben! => Fachleute warnen vor zu langer Nutzung der App
Der irrste Flug aller Zeiten! => Flugzeug muss wegen eines Gewitters umkehren
Zittern um den Kult-Bäcker! => Bäckerei sucht eine Nachfolgerin oder einen Nachfolger
Brutal! So teuer war Eis noch nie! => Eis kostet heuer im Schnitt zwei Euro pro Kugel`,
      wertend: `Der rücksichtslose Raser jagte mit irren 90 km/h durch den Ort. => Der Lenker fuhr mit 90 km/h durch das Ortsgebiet.
Die wunderbare neue Turnhalle begeistert alle. => Die neue Turnhalle wurde am Montag eröffnet.
Leider gewann die langweilige Mannschaft aus Linz. => Die Mannschaft aus Linz gewann das Spiel.
Zum Glück wurde der gemeine Dieb endlich geschnappt. => Die Polizei nahm am Dienstag einen mutmaßlichen Dieb fest.
Die völlig übertriebenen Preise wurden schon wieder erhöht. => Die Preise wurden um fünf Prozent erhöht.
Der arme Hund musste stundenlang in der glühenden Hitze leiden. => Der Hund war zwei Stunden lang in einem Auto eingesperrt.
Das großartige Konzert war natürlich ausverkauft. => Das Konzert war ausverkauft.
Die faulen Jugendlichen hängen nur mehr am Handy. => Jugendliche nützen das Handy laut Umfrage rund drei Stunden am Tag.
Ein unverantwortlicher Wanderer ignorierte alle Warnungen. => Ein Wanderer betrat trotz einer Warnung den gesperrten Weg.
Die Stadt verschwendet Unsummen für einen hässlichen Brunnen. => Die Stadt gibt 80 000 Euro für einen Brunnen aus.
Endlich verbietet die Schule diese nervigen Handys. => Ab Herbst sind Handys in der Schule verboten.
Der geniale Erfinder verblüffte wieder alle. => Der Erfinder stellte am Freitag ein neues Gerät vor.`,
      pruef: `Ein Freund schickt dir ein Video: „Morgen haben alle Schulen frei! Sofort teilen!“ Was machst du? => Nicht teilen. Auf der Website der Schule, der Bildungsdirektion oder in einer Zeitung nachsehen.
Auf einer Website ohne Impressum steht, ein Tee heile jede Krankheit. Warum bist du skeptisch? => Man weiß nicht, wer dahintersteckt. „Heilt jede Krankheit“ ist übertrieben, und vielleicht will jemand den Tee verkaufen.
Ein Foto zeigt einen Hai auf einer überfluteten Straße. Wie kannst du prüfen, ob es echt ist? => Mit der umgekehrten Bildersuche nachsehen, wo das Bild zuerst erschienen ist, und seriöse Nachrichtenseiten vergleichen.
Eine Influencerin lobt eine Creme. Unter dem Video steht klein „Anzeige“. Was bedeutet das? => Sie wird dafür bezahlt. Es ist Werbung und keine unabhängige Meinung.
Ein Beitrag über ein Unglück ist fünf Jahre alt, wird aber heute wieder geteilt. Warum ist das ein Problem? => Man glaubt, es sei gerade passiert. Deshalb immer das Datum prüfen.
Zwei Zeitungen berichten verschieden über denselben Unfall. Was kannst du tun? => Weitere Quellen vergleichen, z. B. die Meldung der Polizei, und auf Tatsachen statt Wertungen achten.
Du suchst Informationen für ein Referat. Woran erkennst du eine gute Quelle? => Autor oder Einrichtung sind genannt, die Seite ist aktuell, sachlich geschrieben und nennt selbst Quellen.
In einem Chat steht: „Das hat mir der Cousin eines Freundes erzählt, es stimmt sicher!“ Wie verlässlich ist das? => Nicht verlässlich. Es ist ein Gerücht vom Hörensagen; man braucht eine überprüfbare Quelle.
Eine Umfrage heißt „80 % lieben unser Produkt“. Was möchtest du noch wissen? => Wie viele Menschen und wer befragt wurde und wer die Umfrage bezahlt hat.
Ein Text macht dich sofort sehr wütend. Warum solltest du kurz warten, bevor du ihn teilst? => Falschmeldungen spielen mit starken Gefühlen. Zuerst prüfen, dann entscheiden.`,
      komm: `**Sollen Handys an unserer Schule ganz verboten werden?** => klare Meinung am Anfang ; zwei Begründungen mit Beispiel ; ein Gegenargument aufgreifen ; Schlusssatz mit Forderung oder Wunsch
**Soll es einen autofreien Tag vor unserer Schule geben?** => klare Meinung am Anfang ; zwei Begründungen mit Beispiel (Sicherheit, Abgase) ; ein Gegenargument aufgreifen ; Schlusssatz
**Sollen Kinder unter 14 Jahren soziale Medien verwenden dürfen?** => klare Meinung am Anfang ; zwei Begründungen mit Beispiel ; ein Gegenargument aufgreifen ; Schlusssatz
**Soll am Schulbuffet nur mehr gesundes Essen verkauft werden?** => klare Meinung am Anfang ; zwei Begründungen mit Beispiel ; ein Gegenargument aufgreifen ; Schlusssatz
**Sollen Hausübungen abgeschafft werden?** => klare Meinung am Anfang ; zwei Begründungen mit Beispiel ; ein Gegenargument aufgreifen ; Schlusssatz
**Soll Werbung für Süßigkeiten verboten werden?** => klare Meinung am Anfang ; zwei Begründungen mit Beispiel ; ein Gegenargument aufgreifen ; Schlusssatz`
    },
    levels: {
      1: { ichkann: ['Du unterscheidest Tatsachen und Meinungen.', 'Du erkennst Nachricht, Kommentar und Werbung.'],
        tasks: [{ type: 'choice', pool: 'tm', title: 'Tatsache oder Meinung?', instr: 'Eine Tatsache kann man überprüfen. Kreuze an.', opts: [['T', 'Tatsache'], ['M', 'Meinung']], keys: ['T', 'M'], cover: true, n: 8 },
          { type: 'choice', pool: 'sorte', title: 'Woher stammt der Satz?', instr: 'Kreuze an.', opts: [['N', 'Nachricht'], ['K', 'Kommentar'], ['W', 'Werbung']], keys: ['N', 'K', 'W'], cover: true, n: 8 }] },
      2: { ichkann: ['Du findest die Antworten auf die W-Fragen in einer Meldung.', 'Du erkennst reißerische Überschriften.'],
        tasks: [news, { type: 'choice', pool: 'serioes', title: 'Sachlich oder reißerisch?', instr: 'Kreuze an. Reißerische Überschriften sollen vor allem neugierig machen.', head: 'Überschrift', opts: [['S', 'sachlich'], ['R', 'reißerisch']], keys: ['S', 'R'], cover: true, n: 8 }] },
      3: { ichkann: ['Du durchschaust Werbetricks.', 'Du formulierst Überschriften sachlich.', 'Du prüfst Informationen.'],
        tasks: [{ type: 'choice', pool: 'trick', title: 'Welcher Werbetrick steckt dahinter?', instr: 'Kreuze an.', head: 'Werbespruch', opts: [['Z', 'Zeitdruck'], ['E', 'Experten'], ['G', 'Gruppendruck'], ['P', 'Promis'], ['F', 'Gefühle']], keys: ['Z', 'E', 'G', 'P', 'F'], cover: true, n: 6 },
          { type: 'pair', pool: 'sachlich', title: 'Schreibe eine sachliche Überschrift.', instr: 'Erfinde passende Informationen dazu. In der Lösung steht je ein Beispiel.', n: 2, nocards: true },
          { type: 'pair', pool: 'pruef', title: 'Stimmt das?', instr: 'Antworte in ein bis zwei Sätzen.', lines: 2, n: 2, nocards: true }] },
      4: { ichkann: ['Du trennst Tatsachen von Wertungen.', 'Du schreibst einen kurzen Kommentar.'],
        tasks: [{ type: 'pair', pool: 'wertend', title: 'Mach daraus eine sachliche Nachricht.', instr: 'Streiche alle Wertungen. In der Lösung steht je ein Beispiel.', n: 3, nocards: true },
          { type: 'pair', pool: 'pruef', title: 'Stimmt das?', instr: 'Antworte in ein bis zwei Sätzen.', lines: 2, n: 1, nocards: true },
          { type: 'write', pool: 'komm', title: 'Schreibe einen kurzen Kommentar.', check: ['Meinung', 'Begründungen mit Beispiel', 'Gegenargument', 'Schluss'], lines: 10 }] }
    }
  });
})();
