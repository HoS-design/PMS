/* VU 1. Klasse – Epoche 1: Geografie (Kontinente, Karten, Österreich, Europa, Naturgefahren) */
(function () {
  const F = UB.F;

  UB.vu({
    id: 'vu-kontinente', title: 'Kontinente und Weltmeere', area: 'vu-erde', klassen: [1], img: 'MiniHoS_Forschen_Globus',
    frage: 'Vom Weltall aus sieht die Erde blau aus. Warum? Und **wo auf dieser blauen Kugel** wohnen wir?',
    kann: ['Du kennst die sieben Kontinente und findest sie auf der Karte.', 'Du kennst die fünf Weltmeere.', 'Du kannst zu jedem Kontinent etwas Typisches sagen.'],
    einstieg: 'Einen aufblasbaren Globus werfen: Wo landet der rechte Daumen, auf Land oder auf Wasser? Strichliste an der Tafel.',
    mehr: 'Kontinente aus Papier ausschneiden und wie ein Puzzle auflegen ; Herkunft von Lebensmitteln aus dem Kühlschrank auf der Karte markieren ; Plakat zu einem Kontinent',
    info: `
Wasser und Land :: Etwa **71 %** der Erde sind Wasser, nur 29 % sind Land. Darum heißt die Erde „blauer Planet“.
Sieben Kontinente :: **Europa, Asien, Afrika, Nordamerika, Südamerika, Australien (mit Ozeanien), Antarktis**
Asien und Afrika :: Asien ist der **größte** Kontinent. Dort leben die meisten Menschen. Afrika ist der zweitgrößte, dort liegt die Wüste **Sahara**.
Amerika :: Nordamerika mit Kanada, USA und Mexiko. Südamerika mit dem Regenwald am **Amazonas** und den **Anden**.
Europa :: Hier liegt **Österreich**. Europa hat mildes Klima und viele kleine Länder.
Australien und Antarktis :: Australien ist der **kleinste** Kontinent. Die Antarktis am Südpol ist von **Eis** bedeckt.
Fünf Weltmeere :: **Pazifik** (größtes), **Atlantik**, **Indischer Ozean**, **Südlicher Ozean** (um die Antarktis), **Arktischer Ozean** (kleinstes, am Nordpol)
Salzwasser und Süßwasser :: Fast das ganze Wasser der Erde ist **salzig**. Trinken kann man nur Süßwasser.`,
    satz: `
Auf der Erde gibt es [sieben] Kontinente.
Der größte Kontinent ist [Asien].
Österreich liegt in [Europa].
Die Wüste Sahara liegt in [Afrika].
Der kleinste Kontinent ist [Australien].
Der Amazonas fließt durch [Südamerika].
Die USA und Kanada liegen in [Nordamerika].
Um den Südpol liegt die [Antarktis].
Das größte Weltmeer ist der [Pazifik].
Zwischen Europa und Amerika liegt der [Atlantik].
Das Meer rund um den Nordpol heißt [Arktischer] Ozean.
Fast drei Viertel der Erde sind von [Wasser] bedeckt.`,
    wort: `
Kontinent = sehr große, zusammenhängende Landmasse
Ozean = anderes Wort für Weltmeer
Asien = größter Kontinent, hier liegen China und Indien
Afrika = Kontinent mit der Sahara und dem Nil
Europa = Kontinent, in dem Österreich liegt
Australien = kleinster Kontinent, Heimat der Kängurus
Antarktis = eisbedeckter Kontinent am Südpol
Nordamerika = Kontinent mit Kanada, den USA und Mexiko
Südamerika = Kontinent mit den Anden und dem Amazonas
Pazifik = größtes und tiefstes Weltmeer
Atlantik = Weltmeer zwischen Europa und Amerika
Arktis = Gebiet rund um den Nordpol
Insel = Land, das ganz von Wasser umgeben ist
Sahara = größte heiße Wüste der Erde
Globus = verkleinertes Modell der Erdkugel`,
    rf: `
+ Die Erde hat sieben Kontinente.
+ Asien ist der größte Kontinent.
+ Der Pazifik ist das größte Weltmeer.
+ In der Antarktis leben keine Menschen dauerhaft, nur Forschungsteams.
+ Auf der Erde gibt es mehr Wasser als Land.
+ Afrika ist der zweitgrößte Kontinent.
- Österreich ist ein Kontinent. => Österreich ist ein Land auf dem Kontinent Europa.
- Die Antarktis liegt am Nordpol. => Die Antarktis liegt am Südpol.
- Der Atlantik liegt zwischen Asien und Amerika. => Der Atlantik liegt zwischen Europa, Afrika und Amerika.
- Australien ist der größte Kontinent. => Australien ist der kleinste Kontinent.
- Die Sahara liegt in Südamerika. => Die Sahara liegt in Afrika.
- Das Wasser in den Weltmeeren kann man trinken. => Das Wasser in den Weltmeeren ist salzig, man kann es nicht trinken.`,
    folge: [{ t: 'Vom Großen zum Kleinen', w: 'WELTALL', s: `
Milchstraße
Sonnensystem
Erde
Europa
Österreich
Steiermark
Dobl` }, { t: 'Kontinente der Größe nach (vom größten zum kleinsten)', w: 'ERDTEIL', s: `
Asien
Afrika
Nordamerika
Südamerika
Antarktis
Europa
Australien` }],
    sort: [{ t: 'Kontinent, Weltmeer oder Land?', g: ['Kontinent', 'Weltmeer', 'Land (Staat)'], k: `
Asien|1
Afrika|1
Europa|1
Antarktis|1
Südamerika|1
Pazifik|2
Atlantik|2
Indischer Ozean|2
Südlicher Ozean|2
Österreich|3
Kanada|3
Ägypten|3
China|3
Brasilien|3` }, { t: 'Auf welchem Kontinent?', g: ['Afrika', 'Asien', 'Südamerika'], k: `
Sahara|1
Nil|1
Kenia|1
Kilimandscharo|1
Mount Everest|2
China|2
Japan|2
Indien|2
Amazonas|3
Anden|3
Brasilien|3
Argentinien|3` }],
    wer: `
Auf mir leben Pinguine, aber kein Mensch dauerhaft. => Antarktis
Ich bin der kleinste Kontinent, bei mir leben Kängurus. => Australien
Ich bin das größte Weltmeer. => Pazifik
Auf mir liegt der höchste Berg der Erde. => Asien
Ich trenne Europa und Amerika. => Atlantik
Durch mich fließt der Amazonas. => Südamerika
Auf mir liegt Österreich. => Europa`,
    weg: `
Asien, Afrika, Europa, *Atlantik => Der Atlantik ist ein Weltmeer, die anderen sind Kontinente.
Pazifik, Atlantik, Indischer Ozean, *Sahara => Die Sahara ist eine Wüste, die anderen sind Weltmeere.
Kanada, USA, Mexiko, *Brasilien => Brasilien liegt in Südamerika, die anderen in Nordamerika.
Europa, Asien, Antarktis, *Österreich => Österreich ist ein Land, die anderen sind Kontinente.`,
    denk: `
Warum heißt die Erde auch „blauer Planet“? => Weil fast drei Viertel der Oberfläche von Wasser bedeckt sind. Vom Weltall sieht sie blau aus.
Warum leben in der Antarktis keine Menschen dauerhaft? => Es ist extrem kalt, alles ist von Eis bedeckt und es wächst nichts zum Essen.
Warum ist Trinkwasser kostbar, obwohl es auf der Erde so viel Wasser gibt? => Fast alles Wasser ist salzig. Nur ein ganz kleiner Teil ist Süßwasser, das wir trinken können.
Viele Leute sagen „Afrika ist ein Land“. Was antwortest du? => Afrika ist ein Kontinent mit 54 Ländern, vielen Sprachen und ganz verschiedenen Landschaften.`,
    geheim: `
WELCHES MEER IST AM GROESSTEN => der Pazifik
WO LEBEN KAENGURUS => in Australien
WO LIEGT DIE SAHARA => in Afrika`,
    bild: [{ t: 'Die sieben Kontinente', svg: () => F.welt('k'), l: ['Europa', 'Asien', 'Afrika', 'Nordamerika', 'Südamerika', 'Australien', 'Antarktis'], f: `
Durch welche Kontinente geht der Äquator? => durch Südamerika, Afrika und Asien (Indonesien)
Welcher Kontinent liegt ganz im Süden? => die Antarktis` }, { t: 'Die fünf Weltmeere', svg: () => F.welt('o'), l: ['Pazifik', 'Atlantik', 'Indischer Ozean', 'Arktischer Ozean', 'Südlicher Ozean'], f: `
Welches Meer überquerst du auf dem Weg von Österreich in die USA? => den Atlantik
Welches Meer liegt zwischen Afrika und Australien? => der Indische Ozean` }],
    tun: `
S | Mein Kontinent | Name; Lage (welche Meere liegen rundherum?); drei Länder; ein Berg, Fluss oder See; ein Tier; Das finde ich spannend => z. B. Afrika; Atlantik, Indischer Ozean, Mittelmeer; Ägypten, Kenia, Südafrika; Nil, Kilimandscharo; Elefant, Löwe; eigene Antwort
F | Wie viel Wasser hat die Erde? | aufblasbarer Globus oder Wasserball mit Weltkarte | Werft den Globus 20-mal im Kreis. ; Schaut jedes Mal: Liegt der rechte Zeigefinger auf Land oder Wasser? ; Macht eine Strichliste. => Der Finger landet viel öfter auf Wasser, etwa 14 von 20 Mal. Denn rund 71 % der Erde sind Wasser.
T | Flaschenpost | Du wirfst in Italien eine Flaschenpost ins Meer. Erzähle ihre Reise: Welche Meere durchquert sie, an welchen Kontinenten kommt sie vorbei, wer findet sie? => mindestens zwei Weltmeere und drei Kontinente ; Reihenfolge ist auf der Karte möglich`,
    loes: 'ERDE GLOBUS KARTE MEERE'
  });

  UB.vu({
    id: 'vu-karten', title: 'Karten, Atlas und Gradnetz', area: 'vu-erde', klassen: [1], img: 'MiniHoS_Forschen_Fernglas',
    frage: 'Du findest eine alte Karte mit einem Kreuz: 47° N, 15° O. **Wo musst du graben?**',
    kann: ['Du kannst Legende, Maßstab und Höhenfarben einer Karte lesen.', 'Du kannst Orte im Atlas mit Register und Suchgitter finden.', 'Du kannst das Gradnetz und die Himmelsrichtungen erklären.'],
    einstieg: 'Atlas-Rallye: Wer findet zuerst den Traunsee, Graz und den Nil im Namensregister?',
    mehr: 'Schatzsuche im Schulhof mit Kompass ; Plan vom Klassenzimmer im Maßstab 1 : 50 zeichnen ; Orte mit Google Maps oder basemap.at suchen und Koordinaten ablesen',
    info: `
Was ist eine Karte? :: Eine Karte zeigt einen Teil der Erde **verkleinert, vereinfacht und von oben**.
Legende und Maßstab :: Die **Legende** erklärt Farben und Zeichen. Der **Maßstab** sagt, wie stark verkleinert wurde. Bei 1 : 100 000 ist 1 cm in Wirklichkeit 1 km.
Höhenfarben :: Grün = tief, gelb = Hügel, hellbraun = Berge, dunkelbraun = Hochgebirge. **Höhenlinien** verbinden Punkte mit gleicher Höhe.
Himmelsrichtungen :: Auf den meisten Karten ist oben **Norden**. Rechts ist Osten, unten Süden, links Westen.
Im Atlas suchen :: Im **Namensregister** hinten steht zum Beispiel „Traunsee 27 E3“: Seite 27, Feld E3 im **Suchgitter**.
Das Gradnetz :: Ein gedachtes Netz aus **Breitenkreisen** (waagrecht) und **Längenkreisen** (von Pol zu Pol).
Äquator und Nullmeridian :: Der **Äquator** teilt die Erde in Nord- und Südhalbkugel. Der **Nullmeridian** geht durch Greenwich in London.
Koordinaten :: Zuerst die Breite, dann die Länge: Graz liegt ungefähr bei **47° N, 15° O**.`,
    satz: `
Eine Karte zeigt die Erde verkleinert und von [oben].
Was Farben und Zeichen bedeuten, steht in der [Legende].
Wie stark verkleinert wurde, sagt der [Maßstab].
Tiefland ist auf physischen Karten [grün] gefärbt.
Auf den meisten Karten ist oben [Norden].
Orte findest du im Atlas über das [Namensregister].
Die Felder mit Buchstaben und Zahlen heißen [Suchgitter].
Der längste Breitenkreis ist der [Äquator].
Der Nullmeridian geht durch [Greenwich] bei London.
Die Angaben für Breite und Länge heißen [Koordinaten].
Die Sonne geht im [Osten] auf.
Im [Westen] geht die Sonne unter.`,
    wort: `
Legende = erklärt die Farben und Zeichen einer Karte
Maßstab = sagt, wie stark eine Karte verkleinert ist
Atlas = Buch mit vielen Landkarten
Globus = verkleinertes Modell der Erde
Register = Liste aller Namen hinten im Atlas
Suchgitter = Felder aus Buchstaben und Zahlen auf der Karte
Äquator = längster Breitenkreis, teilt die Erde in zwei Halbkugeln
Nullmeridian = Längenkreis durch Greenwich bei London
Gradnetz = gedachtes Netz aus Breiten- und Längenkreisen
Koordinaten = genaue Angabe eines Ortes, z. B. 47° N, 15° O
Kompass = Gerät, dessen Nadel nach Norden zeigt
Höhenlinie = verbindet Punkte, die gleich hoch liegen
Norden = Himmelsrichtung, die auf Karten meist oben ist
Osten = Himmelsrichtung, in der die Sonne aufgeht
Pol = nördlichster oder südlichster Punkt der Erde`,
    rf: `
+ Die Legende erklärt die Zeichen auf der Karte.
+ Alle Längenkreise treffen sich an den Polen.
+ Der Äquator ist der längste Breitenkreis.
+ Bei Koordinaten nennt man zuerst die Breite.
+ Dunkelbraun bedeutet auf der Karte Hochgebirge.
+ Eine thematische Karte zeigt zum Beispiel, wo welche Sprache gesprochen wird.
- Auf den meisten Karten ist oben Süden. => Auf den meisten Karten ist oben Norden.
- Der Nullmeridian geht durch Wien. => Der Nullmeridian geht durch Greenwich bei London.
- Grün bedeutet auf physischen Karten immer Wald. => Grün bedeutet auf physischen Karten Tiefland.
- Beim Maßstab 1 : 100 000 ist 1 cm in Wirklichkeit 100 km. => Beim Maßstab 1 : 100 000 ist 1 cm in Wirklichkeit 1 km.
- Das Namensregister steht ganz vorne und ist nach Größe geordnet. => Das Namensregister steht hinten im Atlas und ist nach dem Alphabet geordnet.
- Breitenkreise verlaufen von Pol zu Pol. => Breitenkreise verlaufen waagrecht rund um die Erde. Von Pol zu Pol verlaufen die Längenkreise.`,
    folge: [{ t: 'So findest du einen Ort im Atlas', w: 'ATLAS', s: `
Schlage hinten im Atlas das Namensregister auf.
Suche den Ort nach dem Alphabet.
Merke dir Seite und Feld, zum Beispiel 27 E3.
Schlage die Seite auf.
Suche das Feld: Spalte E und Zeile 3.` }, { t: 'So gibst du Koordinaten an', w: 'KARTE', s: `
Suche den Ort auf der Karte.
Lies am linken oder rechten Rand den Breitengrad ab.
Schreib dazu N für Norden oder S für Süden.
Lies am oberen oder unteren Rand den Längengrad ab.
Schreib dazu O für Osten oder W für Westen.` }],
    sort: [{ t: 'Physische oder thematische Karte?', g: ['physische Karte', 'thematische Karte'], k: `
Höhen der Berge|1
Flüsse und Seen|1
Tiefland in Grün|1
Lage der Gebirge|1
Hochgebirge in Dunkelbraun|1
Religionen der Welt|2
Wirtschaft in Österreich|2
Niederschlag im Jahr|2
Sprachen in Europa|2
Zahl der Einwohner|2` }],
    wer: `
Ohne mich weißt du nicht, was die Zeichen bedeuten. => Legende
Meine Nadel zeigt immer nach Norden. => Kompass
Ich bin ein Buch voller Karten. => Atlas
Ich teile die Erde in Nord und Süd. => Äquator
Ich bin rund und stehe auf vielen Schreibtischen. => Globus
Ich sage dir, wie stark verkleinert wurde. => Maßstab
Hier geht die Sonne unter. => Westen`,
    weg: `
Norden, Osten, Süden, *Oben => „Oben“ ist keine Himmelsrichtung.
Legende, Maßstab, Titel, *Kompassnadel => Legende, Maßstab und Titel stehen auf der Karte, die Nadel gehört zum Kompass.
Äquator, Breitenkreis, Längenkreis, *Donau => Die Donau ist ein Fluss, die anderen gehören zum Gradnetz.
Atlas, Globus, Landkarte, *Lineal => Mit dem Lineal misst man, es zeigt nicht die Erde.`,
    denk: `
Warum ist eine Karte nie ganz genau wie die Wirklichkeit? => Die Erde ist rund, die Karte flach. Außerdem lässt man viele Einzelheiten weg, damit man sie lesen kann.
Wofür braucht man heute noch Koordinaten? => Für Navi und GPS, für Schiffe und Flugzeuge und bei Rettungseinsätzen, wenn es keine Adresse gibt.
Du hast dich verlaufen und keinen Kompass. Wie findest du Süden? => Zu Mittag steht die Sonne bei uns im Süden. Auch am Morgen (Osten) und am Abend (Westen) hilft sie.
Zwei Karten zeigen dieselbe Stadt, eine mit 1 : 10 000, eine mit 1 : 1 000 000. Welche nimmst du für einen Spaziergang? => Die Karte mit 1 : 10 000. Sie zeigt mehr Einzelheiten, 1 cm sind nur 100 m.`,
    geheim: `
WAS ERKLAERT DIE ZEICHEN => die Legende
WO GEHT DIE SONNE AUF => im Osten
WAS TEILT DIE ERDE IN ZWEI HAELFTEN => der Äquator`,
    bild: [{ t: 'Das Gradnetz der Erde', svg: F.globus, l: ['Nordpol', 'Äquator', 'Südpol', 'Nullmeridian', 'Breitenkreis', 'Längenkreis'], f: `
Auf welcher Halbkugel liegt Österreich? => auf der Nordhalbkugel
Welche Linien sind alle gleich lang? => die Längenkreise (Meridiane)` }, { t: 'Die Windrose', svg: F.windrose, l: ['Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'], f: `
Du schaust nach Norden. Welche Richtung liegt hinter dir? => Süden
Der Wind kommt aus dem Westen. In welche Richtung weht er? => nach Osten` }],
    tun: `
Z | Plan vom Klassenzimmer | Zeichne dein Klassenzimmer von oben. Verwende für Tische, Tafel, Fenster und Tür eigene Zeichen und schreib eine Legende dazu. Wo ist Norden? => Sicht von oben ; einheitliche Zeichen mit Legende ; Nordpfeil ; Größen passen zueinander
F | Kompass selbst gebaut | Nadel, Magnet, Korkscheibe, Schüssel mit Wasser | Streiche 30-mal mit dem Magneten in dieselbe Richtung über die Nadel. ; Lege die Nadel auf die Korkscheibe ins Wasser. ; Warte, bis sie ruhig ist, und vergleiche mit einem Kompass. => Die Nadel wird magnetisch und dreht sich in Nord-Süd-Richtung, weil die Erde selbst wie ein großer Magnet wirkt.
T | Schatzsuche | Verstecke in Gedanken einen Schatz in Österreich. Schreib eine Anleitung mit Atlasseite, Feld, Himmelsrichtungen und Koordinaten. Lass jemanden suchen. => Angaben stimmen mit dem Atlas überein ; mindestens drei Himmelsrichtungen ; Reihenfolge ist klar`,
    loes: 'KARTE ATLAS NORDEN GLOBUS'
  });

  UB.vu({
    id: 'vu-bundeslaender', title: 'Österreich: Bundesländer und Nachbarn', area: 'vu-erde', klassen: [1, 3], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'Österreich hat neun Bundesländer und acht Nachbarstaaten. **Findest du sie ohne Hilfe auf der Karte?**',
    kann: ['Du kennst die neun Bundesländer und ihre Hauptstädte.', 'Du kennst die acht Nachbarstaaten und ihre Hauptstädte.', 'Du findest wichtige Flüsse, Seen und Berge auf der Karte.'],
    einstieg: 'Stumme Karte an die Wand: In 60 Sekunden so viele Bundesländer wie möglich benennen. Am Ende der Woche noch einmal.',
    mehr: 'Bundesländer-Puzzle ; Werbeplakat für ein Bundesland ; Österreich-Quiz mit eigenen Fragekarten',
    info: `
Neun Bundesländer :: **Burgenland, Kärnten, Niederösterreich, Oberösterreich, Salzburg, Steiermark, Tirol, Vorarlberg, Wien**
Landeshauptstädte :: Eisenstadt, Klagenfurt, St. Pölten, Linz, Salzburg, **Graz**, Innsbruck, Bregenz. **Wien** ist Bundesland und Bundeshauptstadt.
Groß und klein :: Niederösterreich ist das **größte** Bundesland, Wien das kleinste. In Wien leben aber die **meisten** Menschen.
Acht Nachbarn :: **Deutschland, Tschechien, Slowakei, Ungarn, Slowenien, Italien, Schweiz, Liechtenstein**
Hauptstädte der Nachbarn :: Berlin, Prag, Bratislava, Budapest, Laibach (Ljubljana), Rom, Bern, Vaduz
Flüsse :: Die **Donau** ist der längste Fluss. Die **Mur** fließt durch Graz, der **Inn** durch Innsbruck, die Drau durch Kärnten.
Berge und Seen :: Der höchste Berg ist der **Großglockner** (3 798 m). Der **Neusiedler See** liegt im Burgenland, der **Bodensee** im Westen.
Land der Unterschiede :: Im Westen und Süden liegen die **Alpen**, im Osten ist es flach. Dort wachsen Getreide und Wein.`,
    satz: `
Österreich hat [neun] Bundesländer.
Die Hauptstadt der Steiermark ist [Graz].
Die Bundeshauptstadt heißt [Wien].
Das größte Bundesland ist [Niederösterreich].
Die Landeshauptstadt von Tirol ist [Innsbruck].
Ganz im Westen liegt [Vorarlberg].
Der längste Fluss Österreichs ist die [Donau].
Durch Graz fließt die [Mur].
Der höchste Berg ist der [Großglockner].
Österreich hat [acht] Nachbarstaaten.
Im Norden grenzen Deutschland und [Tschechien] an Österreich.
Der Neusiedler See liegt im [Burgenland].
Die Hauptstadt von Ungarn heißt [Budapest].`,
    wort: `
Graz = Landeshauptstadt der Steiermark
Linz = Landeshauptstadt von Oberösterreich
Innsbruck = Landeshauptstadt von Tirol
Bregenz = Landeshauptstadt von Vorarlberg, liegt am Bodensee
Klagenfurt = Landeshauptstadt von Kärnten, liegt am Wörthersee
Eisenstadt = Landeshauptstadt des Burgenlandes
Wien = Bundeshauptstadt und zugleich Bundesland
St. Pölten = Landeshauptstadt von Niederösterreich
Donau = längster Fluss Österreichs, fließt auch durch Linz
Mur = Fluss, der durch Graz fließt
Großglockner = höchster Berg Österreichs, 3 798 Meter hoch
Prag = Hauptstadt von Tschechien
Bern = Hauptstadt der Schweiz
Budapest = Hauptstadt von Ungarn
Rom = Hauptstadt von Italien`,
    rf: `
+ Wien ist ein Bundesland und die Bundeshauptstadt.
+ Die Steiermark grenzt an Slowenien.
+ Liechtenstein ist der kleinste Nachbarstaat.
+ Bregenz liegt am Bodensee.
+ Niederösterreich ist das größte Bundesland.
+ Osttirol ist vom Rest Tirols getrennt.
- Österreich hat zehn Bundesländer. => Österreich hat neun Bundesländer.
- Die Hauptstadt von Kärnten ist Villach. => Die Hauptstadt von Kärnten ist Klagenfurt.
- Kroatien ist ein Nachbarstaat von Österreich. => Kroatien grenzt nicht an Österreich. Der Nachbar im Süden heißt Slowenien.
- Die Mur ist der längste Fluss Österreichs. => Die Donau ist der längste Fluss Österreichs.
- Die Hauptstadt der Schweiz ist Zürich. => Die Hauptstadt der Schweiz ist Bern.
- Der Dachstein ist der höchste Berg Österreichs. => Der Großglockner ist der höchste Berg Österreichs.`,
    folge: [{ t: 'Mit dem Zug von Westen nach Osten', w: 'DONAU', s: `
Bregenz am Bodensee
Innsbruck am Inn
Salzburg an der Salzach
Linz an der Donau
Wien` }, { t: 'Die Donau entlang (in Fließrichtung)', w: 'FLUSS', s: `
Die Donau kommt aus Deutschland.
Sie fließt durch Linz.
Sie fließt durch die Wachau.
Sie fließt durch Wien.
Nach Hainburg verlässt sie Österreich.` }],
    sort: [{ t: 'Bundesland, Landeshauptstadt oder Fluss?', g: ['Bundesland', 'Landeshauptstadt', 'Fluss'], k: `
Tirol|1
Kärnten|1
Burgenland|1
Vorarlberg|1
Steiermark|1
Graz|2
Linz|2
Bregenz|2
Eisenstadt|2
Innsbruck|2
Donau|3
Mur|3
Inn|3
Drau|3
Enns|3` }, { t: 'Welche Hauptstadt gehört zu Österreich, welche zu einem Nachbarn?', g: ['österreichische Landeshauptstadt', 'Hauptstadt eines Nachbarstaates'], k: `
Linz|1
St. Pölten|1
Klagenfurt|1
Innsbruck|1
Eisenstadt|1
Graz|1
Prag|2
Bern|2
Budapest|2
Rom|2
Bratislava|2
Berlin|2` }],
    wer: `
Ich bin die Landeshauptstadt mit dem Uhrturm. => Graz
Ich bin ein Bundesland und eine Stadt zugleich. => Wien
Ich bin mit 3 798 Metern der Höchste. => Großglockner
Ich bin das westlichste Bundesland. => Vorarlberg
Ich fließe durch Linz und Wien bis ins Schwarze Meer. => Donau
Ich bin die Hauptstadt von Tschechien. => Prag
Meine Hauptstadt ist Eisenstadt, bei mir liegt ein großer, flacher See. => Burgenland`,
    weg: `
Graz, Linz, Bregenz, *Villach => Villach ist keine Landeshauptstadt.
Donau, Mur, Inn, *Dachstein => Der Dachstein ist ein Berg, die anderen sind Flüsse.
Italien, Ungarn, Schweiz, *Kroatien => Kroatien grenzt nicht an Österreich.
Tirol, Kärnten, Salzburg, *Bayern => Bayern liegt in Deutschland.
Wörthersee, Bodensee, Neusiedler See, *Drau => Die Drau ist ein Fluss.`,
    denk: `
Warum leben im Osten Österreichs mehr Menschen als im Westen? => Der Osten ist flacher. Dort gibt es mehr Platz für Städte, Felder und Straßen. In den Alpen kann man nur in den Tälern gut wohnen.
Warum ist die Donau für Österreich so wichtig? => Schiffe transportieren Waren, Kraftwerke erzeugen Strom, an ihrem Ufer liegen große Städte.
Kärnten hat viele Seen, das Burgenland viel Wein. Was hat die Steiermark? => zum Beispiel viel Wald, Thermen, Kürbisse und Äpfel, den Erzberg
Warum ist es ein Vorteil, dass Österreich acht Nachbarn hat? => Man kann leicht handeln, reisen und zusammenarbeiten. Österreich liegt mitten in Europa.`,
    geheim: `
WIE HEISST DER HOECHSTE BERG => Großglockner
WELCHER FLUSS GEHT DURCH GRAZ => die Mur
WELCHE STADT LIEGT AM BODENSEE => Bregenz`,
    bild: [{ t: 'Die neun Bundesländer', svg: () => F.at('l'), l: ['Burgenland', 'Kärnten', 'Niederösterreich', 'Oberösterreich', 'Salzburg', 'Steiermark', 'Tirol', 'Vorarlberg', 'Wien'], f: `
Welche Bundesländer grenzen an die Steiermark? => Oberösterreich, Niederösterreich, Burgenland, Kärnten und Salzburg
Welche Bundesländer grenzen an kein Nachbarland? => nur Wien` }, { t: 'Die acht Nachbarstaaten', svg: () => F.at('n'), l: ['Deutschland', 'Tschechien', 'Slowakei', 'Ungarn', 'Slowenien', 'Italien', 'Schweiz', 'Liechtenstein'], f: `
Welche Nachbarn liegen im Süden? => Italien und Slowenien
Mit welchem Nachbarn hat Österreich die längste Grenze? => mit Deutschland` }],
    tun: `
S | Mein Bundesland | Name; Landeshauptstadt; Nachbar-Bundesländer; Fluss oder See; höchster Berg; Das soll man gesehen haben => z. B. Steiermark; Graz; OÖ, NÖ, Burgenland, Kärnten, Salzburg; Mur, Enns; Hoher Dachstein (2 995 m); z. B. Uhrturm, Riegersburg, Erzberg
C | Urlaub in Österreich | Eine Familie fährt eine Woche durch Österreich. Zeichne vier Stationen in vier verschiedenen Bundesländern. => Reihenfolge ist auf der Karte sinnvoll ; zu jedem Bundesland eine passende Sehenswürdigkeit
T | Werbung für die Steiermark | Schreib einen Werbetext, der Kinder in die Steiermark lockt. Was kann man sehen, tun und essen? => mindestens drei Orte ; direkte Ansprache: Komm …! ; Angaben stimmen`,
    loes: 'STADT ALPEN LINZ GRENZE'
  });

  UB.vu({
    id: 'vu-europa', title: 'Europa: Länder und Hauptstädte', area: 'vu-erde', klassen: [1, 4], img: 'MiniHoS_Forschen_Globus',
    frage: 'In Europa gibt es über 40 Länder und noch mehr Sprachen. **Wie viele Hauptstädte kennst du schon?**',
    kann: ['Du findest wichtige Länder Europas auf der Karte.', 'Du kannst Ländern ihre Hauptstadt zuordnen.', 'Du kannst erklären, warum Europa ein Kontinent der Vielfalt ist.'],
    einstieg: 'Grußwörter aus der Klasse sammeln: In welchen europäischen Sprachen können wir „Guten Tag“ sagen?',
    mehr: 'Länderausstellung: Jedes Kind gestaltet ein Land ; europäisches Buffet mit Rezeptkarten ; Flaggen-Memory selbst machen',
    info: `
Grenzen Europas :: Im Osten bilden **Ural-Gebirge** und Ural-Fluss die Grenze zu Asien. Im Süden liegt das **Mittelmeer**, im Westen der Atlantik.
Viele Länder :: In Europa gibt es mehr als **40 Staaten**. Der größte ist Russland (es liegt auch in Asien), der kleinste die **Vatikanstadt**.
Teile Europas :: Nordeuropa (Schweden), Westeuropa (Frankreich), **Mitteleuropa (Österreich)**, Südeuropa (Spanien), Osteuropa (Ukraine), Südosteuropa (Bulgarien)
Wichtige Hauptstädte :: **Paris, London, Rom, Madrid, Berlin, Warschau, Athen, Stockholm, Lissabon, Budapest**
Gebirge :: **Alpen**, Pyrenäen, Karpaten, Skandinavisches Gebirge. Der höchste Berg der Alpen ist der **Mont Blanc**.
Flüsse :: **Donau**, Rhein, Elbe, Wolga. Die Wolga ist der längste Fluss Europas.
Halbinseln und Inseln :: Italien sieht aus wie ein **Stiefel**. Großbritannien, Irland und Island sind Inseln.
Vielfalt :: Verschiedene **Sprachen, Speisen, Feste und Religionen** auf engem Raum. Viele Länder arbeiten in der **EU** zusammen.`,
    satz: `
Die Hauptstadt von Frankreich ist [Paris].
In Spanien liegt die Hauptstadt [Madrid].
Rom ist die Hauptstadt von [Italien].
Die Hauptstadt von Deutschland heißt [Berlin].
Österreich liegt in [Mitteleuropa].
Italien hat die Form eines [Stiefels].
Die Hauptstadt von Griechenland ist [Athen].
Im Süden Europas liegt das [Mittelmeer].
Das Gebirge an der Grenze zu Asien heißt [Ural].
Der kleinste Staat ist die [Vatikanstadt].
Der längste Fluss Europas ist die [Wolga].
Die Hauptstadt von Polen heißt [Warschau].
Island ist eine [Insel] im Atlantik.`,
    wort: `
Paris = Hauptstadt von Frankreich, hier steht der Eiffelturm
London = Hauptstadt des Vereinigten Königreichs
Rom = Hauptstadt von Italien, hier steht das Kolosseum
Madrid = Hauptstadt von Spanien
Berlin = Hauptstadt von Deutschland
Warschau = Hauptstadt von Polen
Athen = Hauptstadt von Griechenland
Stockholm = Hauptstadt von Schweden
Lissabon = Hauptstadt von Portugal
Oslo = Hauptstadt von Norwegen
Ural = Gebirge an der Grenze zwischen Europa und Asien
Halbinsel = Land, das fast ganz von Wasser umgeben ist
Hauptstadt = Stadt, in der meist die Regierung eines Landes sitzt
Vatikanstadt = kleinster Staat der Welt, liegt mitten in Rom
Alpen = höchstes Gebirge Mitteleuropas`,
    rf: `
+ In Europa gibt es mehr als 40 Staaten.
+ Österreich liegt in Mitteleuropa.
+ Die Vatikanstadt ist der kleinste Staat der Welt.
+ Russland liegt in Europa und in Asien.
+ Die Donau fließt durch mehrere Hauptstädte.
+ Griechenland liegt in Südeuropa.
- Die Hauptstadt von Spanien ist Barcelona. => Die Hauptstadt von Spanien ist Madrid.
- Europa ist der größte Kontinent. => Europa ist der zweitkleinste Kontinent. Der größte ist Asien.
- In Europa spricht man nur vier Sprachen. => In Europa spricht man sehr viele verschiedene Sprachen.
- Irland liegt am Mittelmeer. => Irland ist eine Insel im Atlantik.
- Stockholm ist die Hauptstadt von Norwegen. => Stockholm ist die Hauptstadt von Schweden. Norwegens Hauptstadt ist Oslo.
- Die Alpen trennen Europa von Asien. => Das Ural-Gebirge trennt Europa von Asien.`,
    folge: [{ t: 'Reise von Norden nach Süden', w: 'REISE', s: `
Oslo (Norwegen)
Kopenhagen (Dänemark)
Berlin (Deutschland)
Wien (Österreich)
Rom (Italien)` }, { t: 'Reise von Westen nach Osten', w: 'ZIELE', s: `
Lissabon (Portugal)
Madrid (Spanien)
Paris (Frankreich)
Wien (Österreich)
Kiew (Ukraine)` }],
    sort: [{ t: 'In welchem Teil Europas?', g: ['Nordeuropa', 'Mitteleuropa', 'Südeuropa'], k: `
Schweden|1
Norwegen|1
Finnland|1
Island|1
Österreich|2
Schweiz|2
Deutschland|2
Tschechien|2
Spanien|3
Italien|3
Portugal|3
Griechenland|3` }, { t: 'Land oder Hauptstadt?', g: ['Land', 'Hauptstadt'], k: `
Portugal|1
Polen|1
Ungarn|1
Norwegen|1
Irland|1
Belgien|1
Lissabon|2
Warschau|2
Dublin|2
Brüssel|2
Oslo|2
Prag|2` }],
    wer: `
Bei mir steht der Eiffelturm. => Paris
Ich sehe auf der Karte aus wie ein Stiefel. => Italien
Bei mir stehen Big Ben und viele rote Busse. => London
Ich bin der kleinste Staat und liege mitten in Rom. => Vatikanstadt
Bei mir steht das Brandenburger Tor. => Berlin
Ich bin eine Insel mit Vulkanen und Geysiren. => Island
Bei mir begannen die Olympischen Spiele der Antike. => Griechenland`,
    weg: `
Paris, Rom, Berlin, *Barcelona => Barcelona ist keine Hauptstadt eines Staates.
Schweden, Norwegen, Finnland, *Portugal => Portugal liegt in Südeuropa, die anderen in Nordeuropa.
Donau, Rhein, Elbe, *Pyrenäen => Die Pyrenäen sind ein Gebirge, die anderen sind Flüsse.
Irland, Island, Malta, *Ungarn => Ungarn hat kein Meer, die anderen sind Inseln.`,
    denk: `
Warum gibt es in Europa so viele verschiedene Sprachen? => Gebirge, Meere und Grenzen haben die Menschen lange getrennt. So entwickelten sich viele eigene Sprachen.
Was haben die Menschen in Europa gemeinsam, obwohl sie verschieden leben? => zum Beispiel ähnliche Rechte, Handel, Reisen ohne Kontrollen in vielen Ländern, gemeinsame Geschichte
Welches Land würdest du gern besuchen und warum? => Eigene Antwort mit Begründung: Lage, Sprache, Essen, Sehenswürdigkeit
Warum liegen viele Hauptstädte an einem Fluss? => Flüsse gaben Wasser und waren wichtige Handelswege. Deshalb entstanden dort früh große Städte.`,
    geheim: `
WO STEHT DER EIFFELTURM => in Paris
WELCHES LAND IST WIE EIN STIEFEL => Italien
WIE HEISST DIE HAUPTSTADT VON POLEN => Warschau`,
    bild: [{ t: 'Länder in Europa (1)', svg: () => F.eu(['Deutschland', 'Frankreich', 'Italien', 'Spanien', 'Polen', 'Schweden', 'Griechenland', 'Portugal', 'Ungarn', 'Vereinigtes Königreich'], { k: 0.82 }), l: ['Deutschland', 'Frankreich', 'Italien', 'Spanien', 'Polen', 'Schweden', 'Griechenland', 'Portugal', 'Ungarn', 'Großbritannien'], f: `
Welches Land auf der Karte ist besonders gefärbt? Warum? => Österreich, unser Land` }, { t: 'Länder in Europa (2)', svg: () => F.eu(['Norwegen', 'Finnland', 'Dänemark', 'Niederlande', 'Tschechien', 'Rumänien', 'Ukraine', 'Irland', 'Bulgarien', 'Kroatien', 'Schweiz', 'Türkei'], { k: 0.82 }), l: ['Norwegen', 'Finnland', 'Dänemark', 'Niederlande', 'Tschechien', 'Rumänien', 'Ukraine', 'Irland', 'Bulgarien', 'Kroatien', 'Schweiz', 'Türkei'], f: `
Welche dieser Länder grenzen an Österreich? => Tschechien und die Schweiz` }],
    tun: `
S | Ein Land in Europa | Name; Hauptstadt; Sprache; Nachbarländer; typisches Essen; Sehenswürdigkeit => z. B. Italien; Rom; Italienisch; Frankreich, Schweiz, Österreich, Slowenien; Pizza, Pasta; Kolosseum
T | Postkarte aus Europa | Du bist in einer europäischen Hauptstadt. Schreib eine Postkarte an deine Klasse: Was siehst, isst und erlebst du? Verrate die Stadt nicht, die anderen sollen raten. => mindestens drei Hinweise, die zur Stadt passen ; Gruß und Anrede
D | Alle in Europa sollen dieselbe Sprache sprechen. | man versteht sich überall; Reisen und Arbeiten wird leichter; weniger Kosten für Übersetzungen => Sprachen gehören zur Kultur; kleine Sprachen würden verschwinden; Sprachenlernen macht klug`,
    loes: 'EUROPA LAND STADT REISE'
  });

  UB.vu({
    id: 'vu-naturgefahren', title: 'Naturgefahren und Schutz', area: 'vu-erde', klassen: [1], img: 'MiniHoS_Geste_Stopp',
    frage: 'Hochwasser, Lawinen, Stürme, Waldbrände: Die Natur kann gefährlich werden. **Wie schützen wir uns?**',
    kann: ['Du kennst wichtige Naturgefahren in Österreich und in der Welt.', 'Du kannst erklären, wie Hochwasser und Lawinen entstehen.', 'Du kennst Schutzmaßnahmen und die Notrufnummern.'],
    einstieg: 'Sirenensignale anhören (Zivilschutzverband): Was bedeutet welches Signal, was tun wir?',
    mehr: 'Besuch der Feuerwehr ; Notfallrucksack packen und begründen ; Hangmodell mit und ohne „Wald“ in der Sandkiste',
    info: `
Hochwasser :: Nach starkem Regen oder Schneeschmelze treten Bäche und Flüsse über die Ufer. Schutz: **Dämme, Rückhaltebecken**, Platz für Flüsse.
Lawinen :: Große Schneemassen rutschen ins Tal. Gefährlich ist es bei viel Neuschnee, Wind und steilen Hängen. Schutz: **Schutzwald, Lawinenverbauung**.
Muren :: Wasser, Schlamm und Steine schießen aus Gräben ins Tal. Schutz: **Wildbachsperren**.
Wirbelstürme :: Über **warmen Meeren** entstehen riesige Stürme. In Amerika heißen sie **Hurrikan**, in Ostasien **Taifun**.
Brände und Dürre :: Lange Trockenheit und Hitze: Schon ein Funke kann einen **Waldbrand** auslösen. Oft ist der Mensch schuld.
Sirenen :: 3 Minuten gleich bleibender Ton: **Warnung**. 1 Minute auf und ab: **Alarm**. 1 Minute gleich bleibend: **Entwarnung**.
Notruf :: **122** Feuerwehr, **133** Polizei, **144** Rettung, **140** Bergrettung, **112** Euro-Notruf
Am Notruf sagst du :: **Wo** ist es passiert? **Was** ist passiert? **Wie viele** Verletzte? **Wer** ruft an? Dann warten!`,
    satz: `
Wenn Flüsse über die Ufer treten, spricht man von [Hochwasser].
Schneemassen, die ins Tal rutschen, nennt man [Lawine].
Ein dichter [Schutzwald] hält Schnee und Steine auf.
Schlamm und Steine aus einem Graben heißen [Mure].
Wirbelstürme entstehen über warmen [Meeren].
In Amerika nennt man einen Wirbelsturm [Hurrikan].
Bei großer Trockenheit kann ein [Waldbrand] ausbrechen.
Die Nummer der Feuerwehr ist [122].
Die Rettung erreichst du unter [144].
Ein drei Minuten gleich bleibender Sirenenton bedeutet [Warnung].
An Flüssen schützen [Dämme] die Häuser.
Der Euro-Notruf hat die Nummer [112].`,
    wort: `
Hochwasser = Ein Fluss tritt nach starkem Regen über die Ufer
Lawine = Schneemassen, die einen Hang hinunterrutschen
Mure = Strom aus Wasser, Schlamm und Steinen
Hurrikan = Wirbelsturm über dem Atlantik
Taifun = Wirbelsturm in Ostasien
Tornado = schmaler, sehr schneller Wirbelwind über dem Land
Dürre = lange Zeit ohne Regen
Schutzwald = Bäume am Hang, die Schnee und Steine aufhalten
Damm = Wall am Fluss, der das Wasser zurückhält
Sirene = warnt die Menschen mit einem lauten Ton
Notruf = Telefonnummer für Hilfe, z. B. 144
Waldbrand = Feuer, das sich in trockenen Wäldern ausbreitet
Feuerwehr = hilft bei Bränden und Hochwasser, Nummer 122
Rettung = hilft Verletzten und Kranken, Nummer 144
Erdrutsch = Ein Teil eines Hanges rutscht ab`,
    rf: `
+ Wälder an steilen Hängen schützen vor Lawinen.
+ Die Nummer der Rettung ist 144.
+ Viele Waldbrände werden von Menschen verursacht.
+ Ein Hurrikan entsteht über warmem Meerwasser.
+ Ein auf- und abschwellender Sirenenton bedeutet Alarm.
+ Bei Lawinengefahr muss man auf den gesicherten Pisten bleiben.
- Bei Hochwasser soll man im Keller Schutz suchen. => Bei Hochwasser muss man den Keller verlassen und nach oben gehen.
- Die Feuerwehr hat die Nummer 133. => Die Feuerwehr hat die Nummer 122. 133 ist die Polizei.
- Lawinen gibt es nur im Sommer. => Lawinen gibt es, wenn viel Schnee liegt, also vor allem im Winter und Frühling.
- Am Notruf legt man sofort nach dem ersten Satz auf. => Am Notruf wartet man, bis alle Fragen beantwortet sind.
- Wenn man Wälder am Hang abholzt, wird die Lawinengefahr kleiner. => Wenn man Wälder am Hang abholzt, wird die Lawinengefahr größer.
- Gewitter sind harmlos, man kann unter einem Baum warten. => Bei Gewitter darf man nicht unter einem Baum stehen, der Blitz kann einschlagen.`,
    folge: [{ t: 'So entsteht ein Hochwasser', w: 'WASSER', s: `
Es regnet tagelang sehr stark.
Der Boden kann kein Wasser mehr aufnehmen.
Das Wasser rinnt in die Bäche.
Viele Bäche füllen den Fluss.
Der Fluss tritt über die Ufer.
Straßen und Keller stehen unter Wasser.` }, { t: 'Ein Notruf Schritt für Schritt', w: 'HILFE', s: `
Bleib ruhig und wähle die richtige Nummer.
Sag, wo etwas passiert ist.
Sag, was passiert ist und wie viele Menschen Hilfe brauchen.
Sag deinen Namen und beantworte die Fragen.
Leg erst auf, wenn die Leitstelle es sagt.` }],
    sort: [{ t: 'Naturgefahr oder Schutz?', g: ['Naturgefahr', 'Schutzmaßnahme'], k: `
Lawine|1
Hochwasser|1
Mure|1
Waldbrand|1
Hurrikan|1
Damm|2
Schutzwald|2
Wildbachsperre|2
Sirene|2
Rückhaltebecken|2` }, { t: 'Häufig in Österreich oder nur anderswo?', g: ['gibt es in Österreich oft', 'gibt es bei uns nicht'], k: `
Lawinen|1
Hochwasser|1
Muren|1
Hagel|1
Gewitter|1
Hurrikan|2
Tsunami|2
Taifun|2
aktiver Vulkan|2
Sandsturm in der Wüste|2` }],
    wer: `
Ich bin weiß, schnell und komme vom Berg. => Lawine
Ich heule, wenn Gefahr droht. => Sirene
Ich komme mit Schlauch und Leiter, wenn es brennt. => Feuerwehr
Meine Bäume halten den Schnee am Hang fest. => Schutzwald
Ich drehe mich über dem Atlantik und bin riesengroß. => Hurrikan
Ich bestehe aus Schlamm und Steinen. => Mure
Ich halte den Fluss in seinem Bett. => Damm`,
    weg: `
122, 133, 144, *100 => 100 ist keine österreichische Notrufnummer.
Damm, Sperre, Schutzwald, *Mure => Die Mure ist eine Gefahr, die anderen schützen uns.
Hurrikan, Taifun, Tornado, *Lawine => Die Lawine besteht aus Schnee, die anderen sind Wirbelstürme.
Feuerwehr, Rettung, Polizei, *Supermarkt => Der Supermarkt ist keine Einsatzorganisation.`,
    denk: `
Warum gibt es heute öfter Schäden durch Hochwasser als früher? => Es wird mehr gebaut und asphaltiert, Flüsse haben weniger Platz. Durch den Klimawandel gibt es mehr Starkregen.
Warum darf man im Schutzwald nicht einfach alle Bäume fällen? => Ohne Bäume rutschen Schnee, Steine und Erde leichter ins Tal. Häuser und Straßen wären in Gefahr.
Was gehört in einen Notfallrucksack? Nenne fünf Dinge und begründe eines. => z. B. Wasser, haltbares Essen, Taschenlampe, Radio mit Batterien, Verbandszeug, Ausweise, Decke
Warum soll man nach einem Notruf nicht gleich auflegen? => Die Leitstelle hat vielleicht noch Fragen und kann erklären, was du bis zum Eintreffen der Hilfe tun sollst.`,
    geheim: `
WELCHE NUMMER HAT DIE RETTUNG => 144
WAS SCHUETZT VOR LAWINEN => der Schutzwald (Lawinenverbauung)
WAS HAELT DAS WASSER ZURUECK => ein Damm`,
    bild: [{ t: 'So schützen wir uns im Gebirge', svg: F.schutz, l: ['Lawinenverbauung', 'Schutzwald', 'Wildbachsperre', 'Damm', 'Fluss', 'Schnee'], f: `
Was passiert, wenn der Schutzwald fehlt? => Lawinen, Steine und Erde können bis zu den Häusern kommen.
Wovor schützt der Damm? => vor Hochwasser` }],
    tun: `
F | Hang mit und ohne Wald | 2 Backbleche, Erde, Moos oder Gras, Gießkanne, 2 Schüsseln | Fülle beide Bleche mit Erde. Belege ein Blech mit Moos. ; Stelle beide schräg, darunter je eine Schüssel. ; Gieße gleich viel Wasser darüber und vergleiche das Wasser in den Schüsseln. => Moos und Wurzeln halten Erde und Wasser fest. Ohne Pflanzen rinnt mehr Wasser ab und nimmt Erde mit.
C | Der richtige Notruf | Zeichne einen Comic: Beim Wandern verletzt sich jemand. Wie wird richtig Hilfe geholt? => Unfallstelle sichern ; 140 oder 112 oder 144 wählen ; wo, was, wie viele, wer ; warten und helfen
Z | Unser Notfallrucksack | Zeichne einen Rucksack und alles, was hineingehört. Beschrifte jedes Ding. => Wasser, Essen ; Taschenlampe, Radio, Batterien ; Verbandszeug, Medikamente ; warme Kleidung, Ausweise`,
    loes: 'STURM REGEN ALARM GEFAHR'
  });
})();
