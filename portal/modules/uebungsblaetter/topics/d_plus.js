/* Deutsch – zusätzliche Aufgaben für Blätter mit viel Platz (Wort im Satz, eigene Sätze, verwandte Wörter). */
(function () {
  const add = (id, lvs, spec, src) => {
    const t = UB.topics.find(x => x.id === id); if (!t) return;
    const pool = spec.pool || 'plus_' + spec.title.toLowerCase().replace(/[^a-zäöüß]+/g, '') + '_' + lvs.join(''); t.pools[pool] = src.trim();
    lvs.forEach((l, i) => { if (t.levels[l]) t.levels[l].tasks.push(Object.assign({}, spec, { nocards: true, pool, n: Array.isArray(spec.n) ? spec.n[i] : spec.n })); });
  };
  const EIG = 'Die Antworten sind verschieden – in der Lösung steht je ein Beispiel.';

  add('fremdwoerter', [1], { type: 'gap', title: 'Setze das passende Fremdwort ein.', instr: 'Verwende die Wörter aus dem Kasten.', wordbox: true, n: 6, pool: 'plus_satz1' }, `
Wir essen heute Abend in einem [Restaurant].
Der Trainer pfeift, das [Training] beginnt.
Im [Theater] sitzen wir in der ersten Reihe.
Mein Bruder sammelt alte [Comics].
Im [Museum] sehen wir ein Dinosaurierskelett.
Der [Polizist] regelt den Verkehr.
Mit dem [Thermometer] messen wir die Temperatur.
Die [Maschine] macht großen Lärm.
Im [Supermarkt] ist heute Obst im Angebot.
Meine Oma hört gern klassische [Musik].
Ich brauche eine [Information] über die Abfahrtszeit.
Der Zug fährt pünktlich aus der [Station].
Im Zoo füttert ein Pfleger die [Giraffen].
Auf dem [Balkon] stehen viele Blumen.
Wir treffen uns um acht im [Café].
Der [Computer] ist abgestürzt.
Die [Rakete] fliegt zum Mond.
Im [Internet] suche ich ein Rezept.
Die [Ampel] springt auf Rot.
Der Zauberer zeigt einen [Trick].
Das [Orchester] spielt ein Lied von Mozart.
Papa parkt das Auto in der [Garage].
Im [Hotel] schlafen wir im dritten Stock.
Der [Direktor] begrüßt die neuen Klassen.`);
  add('fremdwoerter', [1], { type: 'gap', title: 'Welche Schreibung ist richtig?', instr: 'Kreise ein.', cols2: true, n: 8, pool: 'plus_schreib1' }, `
{Theater|Teater|Theather}
{Maschine|Maschiene|Mashine}
{Computer|Komputer|Compjuter}
{Restaurant|Restorant|Restaurand}
{Rhythmus|Rythmus|Rhytmus}
{Medizin|Medezin|Medizien}
{interessant|intressant|interresant}
{Garage|Garasche|Garrage}
{Kommission|Komission|Kommision}
{Physik|Fysik|Phisik}
{Ingenieur|Inschenör|Ingeneur}
{Orchester|Orkester|Orschester}
{Balkon|Ballkon|Balkong}
{Vitamin|Witamin|Vitamien}
{Rakete|Rackete|Rakette}
{Thermometer|Termometer|Thermomether}
{Telefon|Telefohn|Tellefon}
{Benzin|Benzien|Bentzin}
{Kiwi|Kiewi|Kivi}
{Apotheke|Apoteke|Apotehke}
{Paket|Packet|Pakett}
{Karussell|Karusell|Karussel}
{Krokodil|Krockodil|Krokodiel}
{Zirkus|Zirkuss|Zierkus}`);
  add('fremdwoerter', [2], { type: 'gap', title: 'Setze das passende Fremdwort ein.', instr: 'Verwende die Wörter aus dem Kasten.', wordbox: true, n: 6, pool: 'plus_satz2' }, `
Nach langer [Diskussion] einigten sich alle.
Der Arzt empfiehlt eine [Operation] am Knie.
Beide Seiten geben etwas nach und finden einen [Kompromiss].
Sie bleibt immer ruhig, auch in einer [Krise].
Für das Referat muss ich noch im Internet [recherchieren].
Der [Kandidat] beantwortet die letzte Frage richtig.
Ihre [Reaktion] hat mich überrascht.
Das neue Handy hat viele nützliche [Funktionen].
Wir müssen die Datei noch [kopieren].
Der Künstler hat viel [Fantasie].
Die [Konkurrenz] zwischen den beiden Firmen ist groß.
Die Forscher machen ein spannendes [Experiment].
Ihr Aufsatz enthält viele wichtige [Argumente].
Vor dem Auftritt war ich sehr [nervös].
Der [Produzent] stellt jeden Tag tausend Stück her.
Ich möchte gegen diese Entscheidung [protestieren].
Bei der [Inspektion] wurden keine Mängel gefunden.
Er kann sich schlecht [konzentrieren], wenn es laut ist.
Der Verein hat viele [aktive] Mitglieder.
In dieser [Region] wächst viel Kürbis.
Das Team hat die [Qualifikation] geschafft.
Die [Tradition] des Maibaums ist sehr alt.
Der Bericht ist [objektiv] und nennt nur Tatsachen.
Die Lehrerin [korrigiert] die Schularbeiten.`);
  add('beistrich', [1], { type: 'pair', title: 'Eigene Sätze', instr: 'Schreibe einen Satz mit einer Aufzählung. ' + EIG, n: 3 }, `
Drei Dinge in deiner Schultasche => In meiner Schultasche sind ein Heft, ein Buch und ein Lineal.
Drei Tiere im Zoo => Im Zoo sehen wir Affen, Löwen und Pinguine.
Drei Speisen, die du magst => Ich mag Pizza, Nudeln und Palatschinken.
Drei Fächer in der Schule => Heute haben wir Deutsch, Mathematik und Turnen.
Drei Dinge, die du am Wochenende machst => Am Wochenende spiele ich Fußball, lese und treffe Freunde.
Drei Farben => Mein Bild ist rot, blau und gelb.
Drei Eigenschaften deiner besten Freundin oder deines besten Freundes => Mein bester Freund ist lustig, hilfsbereit und mutig.
Drei Dinge, die du für einen Ausflug einpackst => Ich packe eine Jause, eine Flasche und eine Jacke ein.
Drei Sportarten => Im Turnsaal spielen wir Völkerball, Fußball und Basketball.
Drei Orte in deiner Gemeinde => In unserem Ort gibt es eine Schule, eine Kirche und ein Freibad.
Drei Obstsorten => Für den Obstsalat brauchen wir Äpfel, Bananen und Trauben.
Drei Personen aus deiner Familie => Am Sonntag kommen Oma, Opa und meine Tante.`);
  add('getrennt-zusammen', [1, 2], { type: 'pair', title: 'Eigene Sätze', instr: 'Bilde mit den Wörtern einen Satz. ' + EIG, n: [3, 3] }, `
Rad fahren => Am Sonntag wollen wir Rad fahren.
spazieren gehen => Oma möchte nach dem Essen spazieren gehen.
heute Abend => Heute Abend kommt mein Lieblingsfilm.
irgendetwas => Irgendetwas raschelt im Gebüsch.
Klavier spielen => Meine Schwester kann gut Klavier spielen.
morgen früh => Morgen früh müssen wir zeitig aufstehen.
schwimmen gehen => Bei der Hitze sollten wir schwimmen gehen.
irgendwann => Irgendwann möchte ich nach Japan reisen.
Fußball spielen => Nach der Schule können wir Fußball spielen.
einkaufen gehen => Am Samstag muss Papa einkaufen gehen.
gestern Nachmittag => Gestern Nachmittag hat es geregnet.
irgendjemand => Irgendjemand hat an der Tür geläutet.`);
  add('pronomen', [1], { type: 'pair', title: 'Vermeide Wiederholungen.', instr: 'Schreibe den zweiten Satz neu und verwende ein Pronomen.', n: 3 }, `
Lisa ist krank. Lisa bleibt zu Hause. => Sie bleibt zu Hause.
Paul und Tim sind müde. Paul und Tim gehen schlafen. => Sie gehen schlafen.
Der Hund bellt. Der Hund hat Hunger. => Er hat Hunger.
Das Baby weint. Das Baby will die Flasche. => Es will die Flasche.
Ich suche meinen Schlüssel. Ich brauche den Schlüssel. => Ich brauche ihn.
Oma hat Geburtstag. Ich schenke Oma Blumen. => Ich schenke ihr Blumen.
Der Film ist spannend. Ich finde den Film toll. => Ich finde ihn toll.
Die Jacke ist neu. Mama hat die Jacke gekauft. => Mama hat sie gekauft.
Jonas hat Fieber. Der Arzt hilft Jonas. => Der Arzt hilft ihm.
Die Kinder spielen im Hof. Die Lehrerin ruft die Kinder. => Die Lehrerin ruft sie.
Das Fahrrad ist kaputt. Papa repariert das Fahrrad. => Papa repariert es.
Meine Freunde kommen heute. Ich freue mich auf meine Freunde. => Ich freue mich auf sie.`);
  add('verwechslung', [1], { type: 'pair', title: 'Eigene Sätze', instr: 'Bilde einen Satz mit dem Wort. ' + EIG, n: 2 }, `
seid => Seid ihr schon fertig?
seit => Seit Montag habe ich Halsweh.
wieder => Morgen komme ich wieder.
wider => Er kam wider Erwarten doch noch.
Stadt => Graz ist eine schöne Stadt.
statt => Ich nehme Tee statt Kakao.
mehr => Ich möchte noch mehr Suppe.
Meer => Im Sommer fahren wir ans Meer.
Mann => Ein alter Mann sitzt auf der Bank.
man => Hier darf man nicht parken.
viel => Ich habe heute viel gelernt.
fiel => Der Apfel fiel vom Baum.`);
  add('relativsaetze', [1], { type: 'pair', title: 'Erkläre die Wörter.', instr: 'Ergänze den Relativsatz. ' + EIG, n: 2 }, `
Eine Zahnärztin ist eine Ärztin, die … => Eine Zahnärztin ist eine Ärztin, die Zähne behandelt.
Ein Regenschirm ist ein Gegenstand, der … => Ein Regenschirm ist ein Gegenstand, der vor Regen schützt.
Eine Bibliothek ist ein Ort, an dem … => Eine Bibliothek ist ein Ort, an dem man Bücher ausborgen kann.
Ein Vegetarier ist ein Mensch, der … => Ein Vegetarier ist ein Mensch, der kein Fleisch isst.
Ein Lineal ist ein Werkzeug, mit dem … => Ein Lineal ist ein Werkzeug, mit dem man gerade Linien zieht.
Ein Nachbar ist ein Mensch, der … => Ein Nachbar ist ein Mensch, der nebenan wohnt.
Eine Pilotin ist eine Frau, die … => Eine Pilotin ist eine Frau, die ein Flugzeug fliegt.
Ein Wörterbuch ist ein Buch, in dem … => Ein Wörterbuch ist ein Buch, in dem man Wörter nachschlägt.
Ein Kühlschrank ist ein Gerät, das … => Ein Kühlschrank ist ein Gerät, das Lebensmittel kühl hält.
Ein Museum ist ein Haus, in dem … => Ein Museum ist ein Haus, in dem man alte Dinge ansehen kann.
Ein Tourist ist ein Mensch, der … => Ein Tourist ist ein Mensch, der andere Orte besucht.
Eine Taschenlampe ist ein Gerät, das … => Eine Taschenlampe ist ein Gerät, das im Dunkeln Licht macht.`);
  add('gleich-klingend', [1], { type: 'pair', title: 'Finde das verwandte Wort mit a oder au.', instr: 'So weißt du, dass du ä oder äu schreibst.', inline: true, head: 'Wort mit ä oder äu', col: 'verwandtes Wort', n: 6 }, `
die Häuser => das Haus
der Räuber => rauben
die Bäume => der Baum
kälter => kalt
der Bäcker => backen
die Wärme => warm
die Hände => die Hand
der Läufer => laufen
die Gläser => das Glas
ängstlich => die Angst
die Träume => der Traum
gefährlich => die Gefahr
die Mäuse => die Maus
täglich => der Tag
der Verkäufer => verkaufen
die Wälder => der Wald
länger => lang
das Gebäude => bauen
die Äpfel => der Apfel
die Zähne => der Zahn
schädlich => der Schaden
die Kräuter => das Kraut
jährlich => das Jahr
das Gepäck => packen`);
})();
