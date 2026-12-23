/* VU 2. Klasse – Epoche 2: Mittelmeer (Geografie und Biologie) */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-mittelmeer', title: 'Rund um das Mittelmeer', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Forschen_Globus',
    frage: 'Ein Meer, drei Kontinente, mehr als zwanzig Länder. **Warum fahren so viele Menschen im Sommer dorthin?**',
    kann: ['Du findest wichtige Länder, Inseln und Meeresteile auf der Karte.', 'Du kannst Klima und Pflanzen im Mittelmeerraum beschreiben.', 'Du kannst Vorteile und Probleme des Tourismus am Mittelmeer nennen.'],
    einstieg: 'Mitgebrachtes vom Urlaub am Mittelmeer (Muschel, Sand, Olivenöl, Eintrittskarte): Woher stammt es? Auf der Karte markieren.',
    mehr: 'Mediterranes Buffet mit Olivenöl, Tomaten, Brot ; Kräuter riechen und erkennen (Rosmarin, Thymian, Salbei) ; Reisebüro spielen',
    info: `
Lage :: Zwischen **Europa, Asien und Afrika**. Der Name bedeutet „**Meer in der Mitte der Länder**“.
Fast geschlossen :: Nur bei der **Straße von Gibraltar** (14 km breit) gibt es eine natürliche Verbindung zum **Atlantik**. Der **Suezkanal** (1869) führt ins Rote Meer.
Teile des Meeres :: **Adria** (zwischen Italien und Kroatien), **Ägäis** (zwischen Griechenland und Türkei), Tyrrhenisches Meer, Ionisches Meer
Große Inseln :: **Sizilien** (größte), **Sardinien, Zypern, Korsika, Kreta**, Mallorca
Klima :: **Heiße, trockene Sommer** und **milde, regenreiche Winter**
Pflanzen :: Angepasst an Trockenheit: **Olivenbaum, Zypresse, Pinie, Korkeiche, Lavendel, Rosmarin**. Kleine, harte Blätter, tiefe Wurzeln. Das Buschland heißt **Macchia**.
Landwirtschaft :: **Oliven, Wein, Zitrusfrüchte, Tomaten**, Feigen. Viele Felder müssen **bewässert** werden.
Probleme :: Wassermangel, **Waldbrände**, verbaute Küsten, Müll, sehr viele Gäste im Sommer`,
    satz: `
Das Mittelmeer liegt zwischen Europa, Asien und [Afrika].
Im Westen ist es durch die Straße von [Gibraltar] mit dem Atlantik verbunden.
Der [Suezkanal] verbindet es mit dem Roten Meer.
Zwischen Italien und Kroatien liegt die [Adria].
Die größte Insel im Mittelmeer ist [Sizilien].
Die Insel Kreta gehört zu [Griechenland].
Die Sommer sind heiß und [trocken].
Regen fällt vor allem im [Winter].
Aus den Früchten des Ölbaums macht man [Olivenöl].
Das immergrüne Buschland heißt [Macchia].
Viele Felder muss man künstlich [bewässern].
In trockenen Sommern gibt es oft [Waldbrände].`,
    wort: `
Adria = Teil des Mittelmeeres zwischen Italien und Kroatien
Ägäis = Teil des Meeres zwischen Griechenland und der Türkei
Gibraltar = Meerenge zwischen Spanien und Marokko
Sizilien = größte Insel im Mittelmeer, mit dem Vulkan Ätna
Kreta = größte griechische Insel
Macchia = immergrünes Buschland
Olive = kleine Frucht, aus der man Öl presst
Zypresse = schlanker, hoher Nadelbaum
Korkeiche = Aus ihrer Rinde macht man Stoppel
Pinie = Nadelbaum mit breitem Schirm
Lavendel = lila blühender Strauch mit starkem Duft
Tourismus = Reisen und Urlaub machen
Suezkanal = künstliche Wasserstraße in Ägypten
Hafen = Hier legen Schiffe an
Halbinsel = Land, das auf drei Seiten von Wasser umgeben ist`,
    rf: `
+ Auch Ägypten liegt am Mittelmeer.
+ Im Mittelmeerraum regnet es vor allem im Winter.
+ Sizilien ist die größte Insel im Mittelmeer.
+ Olivenbäume können viele Hundert Jahre alt werden.
+ Österreich hat keinen Zugang zum Meer.
- Das Mittelmeer ist ein Süßwassersee. => Das Mittelmeer ist ein salziges Meer.
- Am Mittelmeer liegen nur Länder aus Europa. => Es liegen auch Länder aus Asien und Afrika am Mittelmeer.
- Der Suezkanal führt zum Atlantik. => Der Suezkanal führt zum Roten Meer.
- Die Sommer am Mittelmeer sind kühl und nass. => Die Sommer sind heiß und trocken.
- Pflanzen am Mittelmeer haben große, weiche Blätter. => Viele haben kleine, harte Blätter, damit wenig Wasser verdunstet.`,
    folge: [{ t: 'Von der Olive zum Öl', w: 'OLIVEN', s: `
Der Baum blüht im Frühling.
Im Sommer wachsen die grünen Früchte.
Im Herbst werden sie geerntet, oft mit Netzen.
In der Mühle werden sie gewaschen und zerquetscht.
Der Brei wird gepresst oder geschleudert.
Das Öl wird abgefüllt.` }, { t: 'Reise mit dem Schiff von Westen nach Osten', w: 'REISE', s: `
Straße von Gibraltar
Mallorca
Sardinien
Sizilien
Kreta` }],
    sort: [{ t: 'Welcher Kontinent?', g: ['Europa', 'Afrika', 'Asien'], k: `
Spanien|1
Italien|1
Griechenland|1
Kroatien|1
Ägypten|2
Tunesien|2
Libyen|2
Marokko|2
Israel|3
Libanon|3
Syrien|3` }, { t: 'Insel, Land oder Meeresteil?', g: ['Insel', 'Land', 'Meeresteil'], k: `
Kreta|1
Sardinien|1
Korsika|1
Mallorca|1
Türkei|2
Albanien|2
Algerien|2
Adria|3
Ägäis|3
Ionisches Meer|3` }],
    wer: `
Ich bin aus Stein, 14 Kilometer schmal, und verbinde zwei Meere. => Straße von Gibraltar
Aus meiner Rinde macht man Korken. => Korkeiche
Ich bin eine Insel und habe einen Vulkan namens Ätna. => Sizilien
Ich bin klein, grün oder schwarz, und voller Öl. => Olive
Menschen haben mich gegraben, damit Schiffe nicht um Afrika müssen. => Suezkanal
Mein lila Feld duftet bis nach Hause. => Lavendel`,
    weg: `
Adria, Ägäis, Ionisches Meer, *Nordsee => Die Nordsee gehört nicht zum Mittelmeer.
Olivenbaum, Zypresse, Pinie, *Fichte => Die Fichte wächst in kühlen Gebieten.
Kreta, Zypern, Korsika, *Island => Island liegt im Atlantik.
Spanien, Italien, Frankreich, *Portugal => Portugal liegt nur am Atlantik.`,
    denk: `
Wie schützen sich Pflanzen am Mittelmeer vor dem Austrocknen? => kleine, harte oder behaarte Blätter, tiefe Wurzeln, Wachsschicht, Speicher in der Rinde
Was bringt der Tourismus den Menschen auf Mallorca, und was schadet ihnen? => Vorteile: Arbeit, Geld, gute Flugverbindungen. Nachteile: teure Wohnungen, Wassermangel, Müll, Lärm.
Warum war das Mittelmeer für Griechen und Römer so wichtig? => Es verband die Länder wie eine Straße. Mit Schiffen konnte man Waren viel leichter transportieren als über Land.
Warum brennen im Sommer am Mittelmeer so viele Wälder? => Es ist heiß, trocken und windig. Pflanzen mit Ölen brennen schnell. Viele Feuer entstehen durch Menschen.`,
    geheim: `
WAS BEDEUTET MITTELMEER => Meer in der Mitte der Länder
WANN REGNET ES DORT => vor allem im Winter
WAS LIEGT BEI GIBRALTAR => die Verbindung zum Atlantik`,
    bild: [{ t: 'Karte des Mittelmeeres', svg: () => F.mittelmeer(), l: ['Spanien', 'Italien', 'Ägäis', 'Straße von Gibraltar', 'Suezkanal', 'Adria', 'Sizilien', 'Kreta', 'Zypern', 'Nildelta', 'Türkei'], f: `
Welche zwei Kontinente sind bei der Straße von Gibraltar nur 14 Kilometer entfernt? => Europa und Afrika
Welches Meer ist Österreich am nächsten? => die Adria` }],
    daten: [{ t: 'Klima in Athen', i: 'Durchschnittliche Werte, gerundet. Rote Linie: Temperatur, blaue Säulen: Niederschlag.', h: () => F.klima({ name: 'Athen', t0: 10, tr: 40, nm: 160, ns: 40, t: [10, 11, 13, 17, 21, 26, 29, 29, 25, 20, 15, 12], n: [50, 45, 40, 28, 18, 10, 6, 6, 18, 45, 60, 70] }), q: `
Welche zwei Monate sind am trockensten? => Juli und August
Wie warm ist es im Juli ungefähr? => etwa 29 °C
In welcher Jahreszeit fällt der meiste Regen? => im Winter (und im Spätherbst)
Wann würdest du Athen besuchen, wenn du viel zu Fuß gehen willst? => im Frühling oder Herbst, da ist es nicht so heiß` }],
    tun: `
Z | Postkarte vom Mittelmeer | Zeichne die Vorderseite einer Postkarte mit typischen Pflanzen und einer Sehenswürdigkeit. => mindestens zwei Pflanzen ; Meer ; Land erkennbar
S | Ein Land am Mittelmeer | Name; Hauptstadt; Sprache; Kontinent; Sehenswürdigkeit; Typisches Essen; Ein Wort in der Landessprache => z. B. Kroatien; Zagreb; Kroatisch; Europa; Altstadt von Dubrovnik; Ćevapčići; bok (hallo)
F | Welches Blatt trocknet schneller? | 1 weiches Blatt (Salat), 1 Rosmarinzweig oder Lorbeerblatt, Küchenwaage | Wiege beide Pflanzenteile. ; Leg sie zwei Tage in die Sonne. ; Wiege und vergleiche. => Das weiche Blatt verliert schnell viel Wasser und wird welk. Harte, kleine Blätter verlieren viel weniger.`,
    loes: 'INSEL ADRIA OLIVE SONNE'
  });

  UB.vu({
    id: 'vu-verkehrsmittel', title: 'Schiff, Bahn, Flugzeug, Auto', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'Deine Turnschuhe sind weiter gereist als du. **Womit, und was kostet das die Umwelt?**',
    kann: ['Du kannst Vor- und Nachteile von Schiff, Bahn, Flugzeug und Auto nennen.', 'Du kannst erklären, warum die meisten Waren mit dem Schiff kommen.', 'Du kannst Ideen für umweltfreundliche Wege begründen.'],
    einstieg: 'Etiketten in der Kleidung lesen: Woher kommt sie? Strecken mit Fäden auf der Weltkarte spannen.',
    mehr: 'Schulweg-Umfrage in allen Klassen mit Diagramm ; Fahrplan lesen: Mit Bus und Bahn nach Graz ; Container-Modell aus Schachteln beladen',
    info: `
Schiff :: Rund **80 bis 90 %** aller Waren im Welthandel reisen übers Meer. Die größten **Containerschiffe** sind 400 Meter lang und tragen über **20 000 Container**. Langsam, aber billig
Nachteile des Schiffs :: Schweröl verschmutzt Luft und Meer, Lärm stört Wale, **Ölunfälle**
Bahn :: Sehr **umweltfreundlich**, sicher, viel Platz. Fährt nur dort, wo Schienen sind. **Nachtzüge** werden wieder beliebter.
Flugzeug :: Am **schnellsten** auf langen Strecken. Verursacht am **meisten CO₂** pro Person und viel Lärm.
Auto :: Fährt **jederzeit überallhin**. Braucht viel Platz, macht Stau, Lärm und Abgase. Im Durchschnitt sitzt nur gut **eine Person** drin.
Lkw :: Bringt Waren bis zur Tür. Laut und schädlich für Straßen und Luft
Mobilität neu denken :: **Öffis, Rad, Zufußgehen**, Carsharing, Elektroautos, Güter auf die Schiene
Braucht jede Familie ein Auto? :: Am Land ist es oft **schwer ohne**, in der Stadt geht es **leicht**. Das hängt von Bus, Bahn und Wegen ab.`,
    satz: `
Die meisten Waren der Welt werden mit dem [Schiff] transportiert.
Sie reisen in großen Metallkisten, den [Containern].
Das schnellste Verkehrsmittel auf langen Strecken ist das [Flugzeug].
Pro Person verursacht es am meisten [CO₂].
Umweltfreundlich reist man mit der [Bahn].
Ein Auto braucht viel [Platz] in der Stadt.
Kurze Wege kann man mit dem [Rad] fahren.
Busse und Straßenbahnen nennt man kurz [Öffis].
Wenn sich mehrere Leute ein Auto teilen, heißt das [Carsharing].
Bei einem Unfall mit einem Tanker läuft [Öl] ins Meer.
Güterzüge entlasten die [Straßen].
Am Land ist es ohne [Auto] oft schwierig.`,
    wort: `
Container = Metallkiste für Waren, passt auf Schiff, Zug und Lkw
Tanker = Schiff, das Öl transportiert
Fähre = Schiff für Menschen und Autos
Fracht = Waren, die transportiert werden
Nachtzug = Man steigt am Abend ein und am Morgen am Ziel aus
Lokomotive = zieht den Zug
Öffis = Bus, Bahn, Straßenbahn und U-Bahn
Pendler = Person, die täglich zur Arbeit fährt
Carsharing = Mehrere teilen sich ein Auto
Stau = Viele Autos stehen
Abgase = giftige Gase aus dem Auspuff
Kerosin = Treibstoff für Flugzeuge
Mobilität = Beweglichkeit, von einem Ort zum anderen kommen
Hafen = Hier werden Schiffe be- und entladen`,
    rf: `
+ Ein Containerschiff ist langsam, aber billig.
+ Elektroautos stoßen beim Fahren keine Abgase aus.
+ Mit der Bahn reist man viel klimafreundlicher als mit dem Flugzeug.
+ Viele Autofahrten sind kürzer als fünf Kilometer.
+ Ein voller Bus ersetzt viele Autos.
- Die meisten Waren kommen mit dem Flugzeug zu uns. => Die meisten Waren kommen mit dem Schiff.
- Das Flugzeug ist das umweltfreundlichste Verkehrsmittel. => Das Flugzeug verursacht pro Person am meisten CO₂.
- Im Auto sitzen meistens vier Personen. => Im Durchschnitt sitzt nur gut eine Person im Auto.
- Mit dem Rad ist man in der Stadt immer langsamer als mit dem Auto. => Auf kurzen Strecken ist man mit dem Rad oft schneller.
- Container passen nur auf Schiffe. => Container passen auch auf Züge und Lkw.`,
    folge: [{ t: 'Die Reise deiner Turnschuhe', w: 'CONTAINER', s: `
In einer Fabrik in Asien werden die Schuhe genäht.
Sie werden in Schachteln verpackt.
Die Schachteln kommen in eine Metallkiste.
Ein Lkw bringt die Kiste zum Hafen.
Ein Kran hebt sie auf das Schiff.
Das Schiff fährt durch den Suezkanal.
In Triest oder Hamburg wird ausgeladen.
Ein Zug bringt die Kiste nach Österreich.
Du kaufst die Schuhe im Geschäft.` }],
    sort: [{ t: 'Zu welchem Verkehrsmittel passt es?', g: ['Schiff', 'Bahn', 'Flugzeug'], k: `
Container|1
Hafen|1
Kapitänin auf hoher See|1
Suezkanal|1
Schienen|2
Bahnsteig|2
Tunnel durch die Koralm|2
Speisewagen|2
Kerosin|3
Startbahn|3
Tower|3
10 Kilometer Höhe|3` }, { t: 'Gut oder schlecht für die Umwelt?', g: ['umweltfreundlich', 'belastet die Umwelt'], k: `
zu Fuß gehen|1
Rad fahren|1
Straßenbahn|1
Güterzug|1
Fahrgemeinschaft|1
Kurzstreckenflug|2
allein im großen Auto|2
Kreuzfahrtschiff|2
Motor im Stand laufen lassen|2` }],
    wer: `
Ich trage 20 000 bunte Kisten über den Ozean. => Containerschiff
Bei mir schläfst du in Graz ein und wachst am Meer auf. => Nachtzug
Ich brauche keinen Motor, nur deine Beine und zwei Räder. => Fahrrad
Ich hebe in Triest schwere Kisten vom Schiff. => Hafenkran
Ich bringe dich in zwei Stunden nach Griechenland, aber das Klima leidet. => Flugzeug
Ich stehe fast den ganzen Tag nur herum und brauche einen Parkplatz. => Auto`,
    weg: `
Fähre, Tanker, Containerschiff, *Lkw => Der Lkw fährt auf der Straße.
Bus, Straßenbahn, S-Bahn, *Taxi => Das Taxi ist kein öffentliches Verkehrsmittel mit Fahrplan.
Gehen, Rad, Roller ohne Motor, *Moped => Das Moped hat einen Motor.
Wien, Triest, Hamburg, *Großglockner => Der Großglockner ist ein Berg, die anderen haben einen Hafen.`,
    denk: `
Deine Oma wohnt in einem kleinen Dorf ohne Bus. Braucht sie ein Auto? Welche anderen Lösungen gäbe es? => z. B. Rufbus oder Sammeltaxi, Mitfahrbankerl, Nachbarschaftshilfe, Zustelldienst
Warum kommen Bananen mit dem Schiff, frische Blumen aus Kenia aber mit dem Flugzeug? => Bananen reifen gekühlt nach und halten die lange Reise aus. Blumen verwelken schnell.
Was wäre, wenn alle Kinder zu Fuß oder mit dem Rad in die Schule kämen? => weniger Autos vor der Schule, sicherer, bessere Luft, mehr Bewegung. Für weite Wege braucht es den Bus.
Der Transport mit dem Schiff ist sehr billig. Welchen Nachteil hat das? => Waren werden dort produziert, wo Löhne niedrig sind. Betriebe bei uns schließen, und die Waren reisen weit.`,
    geheim: `
WOMIT REISEN DIE MEISTEN WAREN => mit dem Schiff
WAS IST GUT FUER DAS KLIMA => Bahn, Bus, Rad, zu Fuß gehen
WO WIRD DAS SCHIFF BELADEN => im Hafen`,
    daten: [{ t: 'So viele Menschen passen hinein', i: 'Sitzplätze, ungefähre Werte.', h: () => F.saeulen({ d: [['Auto', 5], ['Linienbus', 45], ['Flugzeug|(A320)', 180], ['Railjet', 440]], max: 500, step: 100, val: true, y: 'Personen' }), q: `
Wie viele Personen passen in einen Railjet? => etwa 440
Wie viele volle Autos ersetzt ein Railjet? => 440 : 5 = 88 Autos
In den meisten Autos sitzt nur eine Person. Wie viele Autos wären es dann? => 440 Autos
Was bedeutet das für den Stau? => Wenn mehr Menschen mit der Bahn fahren, gibt es viel weniger Autos und weniger Stau.` }],
    zeit: `
1804 | 1804 = Die erste Dampflokomotive fährt.
1869 | 1869 = Der Suezkanal wird eröffnet.
1886 | 1886 = Carl Benz meldet sein Auto zum Patent an.
1903 | 1903 = Erster Motorflug der Brüder Wright
1956 | 1956 = Erstes Containerschiff
2025 | 2025 = Die Koralmbahn wird eröffnet.`,
    tun: `
S | Mein Schulweg | Länge; Womit?; Dauer; Gefährliche Stelle; Alternative; CO₂-Tipp => z. B. 6 Kilometer; Schulbus; 15 Minuten; Kreuzung beim Kreisverkehr; mit dem Rad; einmal pro Woche mit dem Rad statt mit dem Auto
D | Jede Familie braucht ein eigenes Auto. | am Land fährt selten ein Bus; Einkäufe und Notfälle; schneller und bequemer => teuer; schlecht fürs Klima; in der Stadt gibt es Öffis und Carsharing
Z | Das Fahrzeug der Zukunft | Erfinde ein Verkehrsmittel für das Jahr 2050. Zeichne es und beschrifte fünf Teile. => Antrieb ohne Abgase ; Platz für mehrere Personen ; eigene Ideen`,
    loes: 'HAFEN SCHIENE FAHRRAD FRACHT'
  });

  UB.vu({
    id: 'vu-meer', title: 'Lebensraum Meer in Gefahr', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Forschen_Fernglas',
    frage: 'Jeder zweite Atemzug kommt aus dem Meer. **Von wem, und wie lange noch?**',
    kann: ['Du kannst die Zonen des Meeres und ihre Lebewesen beschreiben.', 'Du kannst eine Nahrungskette im Meer erklären.', 'Du kannst sagen, was das Meer bedroht und wie man es schützt.'],
    einstieg: 'Eine Schüssel Wasser mit Plastikstückchen und Reis („Plankton“): Versuche mit einem Löffel nur das Plankton zu fischen.',
    mehr: 'Eine Woche lang Plastik zu Hause sammeln und zählen ; Müllsammelaktion am Schulweg ; Mikroplastik in Peeling suchen',
    info: `
Zonen :: **Flachwasser** (viel Licht, Seegras, Korallen), **offenes Meer**, **Tiefsee** (ab 200 Metern dunkel, kalt, hoher Druck)
Plankton :: Winzige Algen und Tiere, die im Wasser schweben. Algen erzeugen rund die **Hälfte des Sauerstoffs** der Erde.
Nahrungskette :: **Pflanzliches Plankton → Kleinkrebse → Sardine → Thunfisch → Hai**
Neptungras :: Die **Seegraswiesen** des Mittelmeeres sind Kinderstube für Fische, liefern Sauerstoff und speichern CO₂.
Plastik :: **Millionen Tonnen** gelangen jedes Jahr ins Meer. Tiere fressen es oder verfangen sich. Es zerfällt zu **Mikroplastik**.
Überfischung :: Es wird mehr gefangen, als nachwächst. **Beifang**: Delfine, Schildkröten und junge Fische sterben im Netz.
Weitere Gefahren :: Abwasser, Dünger, Öl, Lärm, **Erwärmung**, eingeschleppte Arten
Schutz :: **Meeresschutzgebiete**, Fangpausen, weniger Plastik, Kläranlagen, Fischkauf mit Gütesiegel. Rückzugsorte für **Mönchsrobbe** und Meeresschildkröte`,
    satz: `
Winzige Lebewesen, die im Wasser schweben, heißen [Plankton].
Pflanzliches Plankton erzeugt viel [Sauerstoff].
In der [Tiefsee] ist es dunkel und kalt.
Seegraswiesen sind eine Kinderstube für [Fische].
Der [Hai] steht am Ende vieler Nahrungsketten.
Im Meer zerfällt Plastik zu winzigem [Mikroplastik].
Meeresschildkröten verwechseln Plastiksackerl mit [Quallen].
Wenn mehr gefischt wird, als nachwächst, heißt das [Überfischung].
Tiere, die ungewollt im Netz landen, nennt man [Beifang].
In einem [Schutzgebiet] ist Fischen verboten oder eingeschränkt.
Seltene Robben am Mittelmeer heißen [Mönchsrobben].
Wer Müll vermeidet, schützt das [Meer].`,
    wort: `
Plankton = winzige Lebewesen, die im Wasser treiben
Tiefsee = Meer unterhalb von 200 Metern
Seegras = blühende Pflanze am Meeresboden, bildet Wiesen
Koralle = festsitzendes Tier, das Riffe baut
Mikroplastik = Plastikteilchen, kleiner als 5 Millimeter
Beifang = Tiere, die ungewollt im Netz landen
Überfischung = Es wird mehr gefangen, als nachwächst
Delfin = Säugetier, das zum Atmen auftaucht
Thunfisch = großer, schneller Raubfisch
Sardine = kleiner Fisch, der in Schwärmen lebt
Schildkröte = legt ihre Eier am Strand ab
Ölpest = Verschmutzung nach einem Tankerunfall
Schutzgebiet = Hier haben Tiere und Pflanzen Vorrang
Salzgehalt = im Mittelmeer etwa 38 Gramm pro Liter`,
    rf: `
+ Delfine atmen mit Lungen.
+ Algen im Meer erzeugen sehr viel Sauerstoff.
+ Korallen sind Tiere.
+ Auch Plastik aus Österreich kann über Flüsse ins Meer kommen.
+ Im Mittelmeer leben auch Haie.
- Delfine sind Fische. => Delfine sind Säugetiere.
- Plastik löst sich im Meer nach einem Jahr auf. => Plastik zerfällt sehr langsam in immer kleinere Teile.
- In der Tiefsee gibt es kein Leben. => In der Tiefsee leben Fische, Krebse und andere Tiere, manche leuchten sogar.
- Im Meer gibt es unendlich viele Fische. => Viele Arten sind überfischt.
- Der meiste Müll kommt von Schiffen. => Der meiste Müll kommt vom Land, oft über Flüsse.`,
    folge: [{ t: 'Der Weg eines Plastiksackerls', w: 'MEERTIER', s: `
Jemand lässt am Ufer der Mur ein Sackerl liegen.
Der Wind weht es in den Fluss.
Die Mur fließt in die Drau.
Die Drau fließt in die Donau.
Die Donau mündet ins Schwarze Meer.
Eine Strömung trägt es ins Mittelmeer.
Eine Schildkröte hält es für eine Qualle.
Der Rest zerfällt zu winzigen Teilchen.` }, { t: 'Nahrungskette im Meer', w: 'FRISS', s: `
Algen (pflanzliches Plankton)
Kleine Krebse
Sardine
Thunfisch
Hai` }],
    sort: [{ t: 'Wo leben sie?', g: ['Flachwasser', 'offenes Meer', 'Tiefsee'], k: `
Seestern|1
Seepferdchen|1
Seegras|1
Seeigel|1
Thunfisch|2
Delfin|2
Sardinenschwarm|2
Blauhai|2
Anglerfisch mit Leuchtorgan|3
Riesenkalmar|3
Vampirtintenfisch|3` }, { t: 'Gefahr oder Schutz?', g: ['Gefahr', 'Schutz'], k: `
Plastikmüll|1
Ölunfall|1
Grundschleppnetz|1
zu viel Dünger|1
Lärm von Schiffen|1
Meeresschutzgebiet|2
Mehrwegflasche|2
Fangpause|2
Kläranlage|2
Strand säubern|2` }],
    wer: `
Ich bin winzig, aber ohne mich gäbe es viel weniger Sauerstoff. => pflanzliches Plankton
Ich sehe aus wie ein Pferd, und bei uns bekommt der Vater die Jungen. => Seepferdchen
Ich komme an den Strand, auf dem ich geschlüpft bin, und lege Eier. => Meeresschildkröte
Ich leuchte im Dunkeln und angle mir mein Essen. => Anglerfisch
Ich bin ein Säugetier und spreche in Klicklauten. => Delfin
Ich bin kleiner als ein Reiskorn, und niemand bekommt mich mehr aus dem Meer. => Mikroplastik`,
    weg: `
Hai, Thunfisch, Sardine, *Delfin => Der Delfin ist ein Säugetier, die anderen sind Fische.
Sackerl, Flasche, Strohhalm, *Seetang => Seetang wächst im Meer, die anderen sind Plastikmüll.
Koralle, Seestern, Qualle, *Seegras => Seegras ist eine Pflanze, die anderen sind Tiere.
Adria, Ägäis, Tyrrhenisches Meer, *Wörthersee => Der Wörthersee ist ein Süßwassersee.`,
    denk: `
Warum ist Plastik im Meer auch für uns Menschen ein Problem? => Mikroplastik gelangt über Fische und Muscheln in unser Essen. Außerdem verschmutzt es Strände.
Was passiert, wenn es keine Haie mehr gibt? => Ihre Beutetiere vermehren sich stark und fressen andere Arten weg. Das Gleichgewicht gerät durcheinander.
Warum sind Seegraswiesen so wertvoll? => Sie geben Sauerstoff ab, speichern CO₂, schützen die Küste vor Wellen und bieten Jungfischen Verstecke.
Was hat Österreich mit dem Meer zu tun, obwohl es keine Küste hat? => Unsere Flüsse tragen Müll und Dünger ins Meer. Wir essen Fisch, machen Urlaub am Strand und kaufen Waren, die per Schiff kommen.`,
    geheim: `
WAS SCHWEBT IM MEER => Plankton (und leider Plastik)
WAS FRESSEN SCHILDKROETEN => z. B. Quallen
WAS SCHUETZT DAS MEER => z. B. weniger Plastik`,
    daten: [{ t: 'Wie lange bleibt Müll im Meer?', i: 'Schätzungen in Jahren. Genau weiß es niemand, denn so lange gibt es Plastik noch nicht.', h: () => F.saeulen({ d: [['Plastik-|sackerl', 20], ['Getränke-|dose', 200], ['Plastik-|flasche', 450], ['Angel-|schnur', 600]], max: 600, step: 100, val: true, y: 'Jahre' }), q: `
Welcher Müll bleibt am längsten im Meer? => die Angelschnur (etwa 600 Jahre)
Eine Plastikflasche fällt heute ins Meer. In welchem Jahr wäre sie zerfallen? => heuriges Jahr + 450
Warum kann man die Zeit nur schätzen? => Plastik gibt es erst seit gut 100 Jahren.
Was bleibt nach dem Zerfall übrig? => winzige Teilchen (Mikroplastik)` }],
    tun: `
F | Öl auf Federn | Schüssel Wasser, Speiseöl, Kakaopulver, Feder, Spülmittel, Löffel | Misch Öl mit etwas Kakao und gieß es auf das Wasser. ; Tauch die Feder ein und schau sie an. ; Versuche, sie mit Wasser zu reinigen, dann mit Spülmittel. => Die Feder klebt zusammen und hält keine Luft mehr. Wasser allein hilft nicht, erst Spülmittel löst das Öl. Ein Seevogel würde frieren und ertrinken.
S | Ein Meerestier | Name; Tiergruppe; Zone; Nahrung; Feinde; Besonderheit; Gefährdung => z. B. Oktopus; Weichtiere; Flachwasser; Krebse und Muscheln; Muräne, Delfin; acht Arme, drei Herzen, wechselt die Farbe; Fischerei
T | Protestbrief vom Meeresgrund | Schreib als Meerestier einen Brief an die Menschen. => Wer schreibt? ; Was stört mich? ; Drei Forderungen`,
    loes: 'DELFIN KORALLE WELLE FISCH'
  });

  UB.vu({
    id: 'vu-wirbellose', title: 'Tiere ohne Wirbelsäule', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Mehr als neun von zehn Tierarten haben keinen einzigen Knochen. **Wie halten sie zusammen?**',
    kann: ['Du kannst Wirbeltiere und wirbellose Tiere unterscheiden.', 'Du kennst die wichtigsten Gruppen wirbelloser Tiere mit Beispielen.', 'Du kannst Anpassungen von Meerestieren erklären.'],
    einstieg: 'Muscheln, Schneckenhäuser, Krebspanzer, Schwamm herumgeben: Was davon ist innen, was außen am Tier?',
    mehr: 'Regenwurm-Beobachtungsglas ; Schneckenrennen mit respektvollem Umgang ; Sepiaschale unter der Lupe',
    info: `
Wirbellos :: Tiere **ohne Wirbelsäule**. Über **95 %** aller Tierarten gehören dazu.
Schwämme :: Einfachste Tiere. Sie sitzen fest und **filtern** Wasser.
Nesseltiere :: **Quallen, Korallen, Seeanemonen**. Sie fangen Beute mit **Nesselzellen**.
Weichtiere :: **Schnecken, Muscheln, Tintenfische**. Weicher Körper, oft mit **Schale** aus Kalk
Ringelwürmer :: **Regenwurm, Wattwurm**. Körper aus vielen Ringen, Haut immer feucht
Gliederfüßer :: Größte Gruppe: **Insekten, Spinnentiere, Krebstiere**, Tausendfüßer. **Außenpanzer** und gegliederte Beine. Beim Wachsen müssen sie sich **häuten**.
Stachelhäuter :: **Seestern, Seeigel, Seegurke**. Sie leben nur im Meer, meist mit **fünf** gleichen Teilen.
Oktopus :: Das klügste wirbellose Tier: **acht Arme, drei Herzen, blaues Blut**. Er wechselt die Farbe und spritzt Tinte.`,
    satz: `
Tiere ohne Wirbelsäule nennt man [wirbellose] Tiere.
Schnecken, Muscheln und Tintenfische sind [Weichtiere].
Quallen fangen ihre Beute mit [Nesselzellen].
Insekten, Spinnen und Krebse sind [Gliederfüßer].
Ihr Körper ist von einem festen [Panzer] umgeben.
Wenn sie wachsen, müssen sie sich [häuten].
Seestern und Seeigel gehören zu den [Stachelhäutern].
Der Regenwurm ist ein [Ringelwurm].
Der Oktopus hat acht [Arme].
Bei Gefahr spritzt er [Tinte].
Die Schale der Muschel besteht aus [Kalk].
Schwämme leben von winzigen Teilchen, die sie aus dem Wasser [filtern].`,
    wort: `
Qualle = Nesseltier, das fast nur aus Wasser besteht
Oktopus = Weichtier mit acht Armen
Seestern = Stachelhäuter, meist mit fünf Armen
Seeigel = kugeliges Tier mit vielen Stacheln
Muschel = Weichtier mit zwei Schalen
Schnecke = Weichtier, oft mit gewundenem Haus
Krabbe = Krebs, der oft seitwärts läuft
Regenwurm = lockert die Erde und macht Humus
Koralle = kleines Nesseltier, das Riffe baut
Schwamm = einfaches Tier, das am Boden festsitzt
Panzer = harte Hülle, die den Körper schützt
Tentakel = Fangarm
Einsiedlerkrebs = wohnt in einem leeren Schneckenhaus
Weichtiere = Gruppe mit Schnecken, Muscheln und Tintenfischen`,
    rf: `
+ Die meisten Tierarten haben keine Wirbelsäule.
+ Der Oktopus hat drei Herzen.
+ Korallen sind Tiere.
+ Der Seestern kann einen verlorenen Arm nachwachsen lassen.
+ Spinnen und Krebse sind miteinander verwandt.
- Der Tintenfisch ist ein Fisch. => Der Tintenfisch ist ein Weichtier.
- Die Schlange ist ein wirbelloses Tier. => Die Schlange hat eine Wirbelsäule, sie ist ein Reptil.
- Krebse wachsen in ihrem Panzer immer weiter. => Krebse müssen sich häuten, der alte Panzer wird zu klein.
- Alle Schnecken haben ein Haus. => Nacktschnecken haben kein Haus.
- Seesterne leben auch in unseren Seen. => Seesterne leben nur im Meer.`,
    folge: [{ t: 'Ein Krebs häutet sich', w: 'KREBS', s: `
Der alte Panzer wird zu eng.
Er reißt am Rücken auf.
Der Krebs zieht sich heraus und ist ganz weich.
Er versteckt sich, denn ohne Schutz ist er leichte Beute.
Der neue Panzer wird hart.` }, { t: 'Aus dem Leben einer Qualle', w: 'QUALLE', s: `
Aus einem Ei schlüpft eine Larve.
Sie schwimmt und sucht festen Grund.
Dort wächst sie zu einem Polypen.
Der Polyp schnürt kleine Scheiben ab.
Jede Scheibe schwimmt davon.
Sie wächst zu einer großen Meduse heran.` }],
    sort: [{ t: 'Welche Gruppe?', g: ['Weichtiere', 'Gliederfüßer', 'Stachelhäuter'], k: `
Weinbergschnecke|1
Miesmuschel|1
Oktopus|1
Nacktschnecke|1
Hummer|2
Garnele|2
Kreuzspinne|2
Maikäfer|2
Seestern|3
Seeigel|3
Seegurke|3` }, { t: 'Mit oder ohne Wirbelsäule?', g: ['mit Wirbelsäule', 'ohne Wirbelsäule'], k: `
Frosch|1
Sardine|1
Schlange|1
Delfin|1
Seepferdchen|1
Qualle|2
Regenwurm|2
Krabbe|2
Tintenfisch|2
Schnecke|2` }],
    wer: `
Ich habe drei Herzen und acht Arme. => Oktopus
Ich bestehe fast nur aus Wasser und kann brennen. => Qualle
Ich trage mein Haus am Rücken. => Schnecke
Ich ziehe in ein leeres Schneckenhaus ein. => Einsiedlerkrebs
Ich habe fünf Arme, aber keine Hände. => Seestern
Ich pflüge die Erde, ohne Traktor. => Regenwurm`,
    weg: `
Qualle, Koralle, Seeanemone, *Seeigel => Der Seeigel ist ein Stachelhäuter, die anderen sind Nesseltiere.
Schnecke, Muschel, Tintenfisch, *Krabbe => Die Krabbe ist ein Gliederfüßer, die anderen sind Weichtiere.
Spinne, Käfer, Hummer, *Regenwurm => Der Regenwurm hat keine gegliederten Beine.
Hai, Frosch, Amsel, *Garnele => Die Garnele hat keine Wirbelsäule.`,
    denk: `
Warum sind die größten wirbellosen Tiere im Meer zu Hause? => Das Wasser trägt ihren Körper. An Land würden sie ohne Skelett zusammenfallen.
Warum haben Schnecken und Muscheln eine Schale? => Schutz vor Feinden und vor dem Austrocknen
Welche wirbellosen Tiere sind für uns nützlich? => z. B. Bienen (Bestäubung), Regenwürmer (Boden), Muscheln (filtern Wasser), Seidenraupen
Warum darf man am Strand keine lebenden Seesterne und Schnecken mitnehmen? => Sie sterben an der Luft, viele sind geschützt und wichtig für den Lebensraum.`,
    geheim: `
WER HAT DREI HERZEN => der Oktopus
WAS TUT EIN KREBS BEIM WACHSEN => Er häutet sich.
WAS FEHLT DIESEN TIEREN => die Wirbelsäule`,
    daten: [{ t: 'Gruppen im Vergleich', h: () => T(['', 'Körper', 'Schutz', 'Beispiele'], [['Weichtiere', 'weich, ohne Glieder', 'oft Schale aus Kalk', 'Schnecke, Muschel'], ['Gliederfüßer', 'in Abschnitte geteilt', 'Panzer außen', 'Käfer, Spinne, Krebs'], ['Nesseltiere', 'wie ein Sack mit Öffnung', 'Nesselzellen', 'Qualle, Koralle'], ['Stachelhäuter', 'fünf gleiche Teile', 'Stacheln, Kalkplatten', 'Seestern, Seeigel']], 'even'), q: `
Welche Gruppe hat einen Panzer außen? => die Gliederfüßer
Womit schützen sich Nesseltiere? => mit Nesselzellen
Zu welcher Gruppe gehört ein Tier mit fünf gleichen Teilen? => zu den Stachelhäutern
Du findest ein Tier mit weichem Körper und zwei Schalen. Was ist es? => eine Muschel, ein Weichtier` }],
    tun: `
F | Tintenfisch-Antrieb | Luftballon, Wasserbecken oder Badewanne | Füll den Ballon mit Wasser und halte ihn zu. ; Leg ihn ins Becken. ; Lass los und beobachte die Richtung. => Das Wasser spritzt nach hinten, der Ballon saust nach vorne. So schwimmt der Tintenfisch: Rückstoß.
Z | Unterwasserwelt | Zeichne eine Szene am Meeresgrund mit mindestens fünf wirbellosen Tieren und beschrifte sie. => fünf Tiere richtig benannt ; drei verschiedene Gruppen
S | Ein wirbelloses Tier | Name; Gruppe; Lebensraum; Nahrung; Besonderheit; Nutzen oder Gefahr => z. B. Regenwurm; Ringelwürmer; Boden; welke Blätter; atmet durch die Haut; lockert die Erde`,
    loes: 'QUALLE KREBS MUSCHEL SEESTERN'
  });
})();
