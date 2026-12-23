/* VU 1. Klasse – Epoche 1: Unsere Erde – Die Schöpfung (nach der Jahresplanung 5. Schulstufe) */
(function () {
  const F = UB.F;

  UB.vu({
    id: 'vu-quellen', title: 'Quellenkunde', area: 'vu-erde', klassen: [1], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Niemand von uns war dabei, als die Dinosaurier lebten oder Ritter kämpften. Trotzdem wissen wir viel darüber. **Wie geht das?**',
    kann: ['Du kannst erklären, was eine Quelle ist.', 'Du kennst die vier Quellenarten und kannst Funde zuordnen.', 'Du kannst beschreiben, wie Archäologinnen und Archäologen arbeiten.'],
    einstieg: 'Drei Gegenstände mitbringen (alter Brief, Münze, Foto): Was verraten sie über früher?',
    mehr: 'Zeitzeugen-Interview mit den Großeltern ; Schuhkarton-Grabung mit Sand und kleinen Fundstücken ; eigene Quellen von zu Hause mitbringen und ausstellen',
    info: `
Was ist eine Quelle? :: Quellen sind **Überreste aus der Vergangenheit**. Aus ihnen erfahren wir, wie Menschen früher lebten.
Sachquelle :: Gegenstände, die man **anfassen** kann: Werkzeug, Münze, Tonkrug, Kleidung.
Schriftquelle :: Texte, die man **lesen** kann: Brief, Tagebuch, Urkunde.
Bildquelle :: Bilder, die man **anschauen** kann: Höhlenmalerei, Gemälde, Foto.
Mündliche Quelle :: Erzählungen, die man **hören** kann: Bericht von Zeitzeugen, Sage.
Wie arbeiten Archäologen? :: Sie graben **Schicht für Schicht**, legen Funde mit dem Pinsel frei, messen, fotografieren und untersuchen sie im Labor.
Je tiefer, desto älter :: Ein Fund, der tiefer in der Erde liegt, ist **meistens älter** als ein Fund weiter oben.
Stimmt das immer? :: Zeitzeugen können sich irren, Bilder können übertreiben. Deshalb **vergleicht** man mehrere Quellen.`,
    satz: `
Quellen sind Überreste aus der [Vergangenheit].
Ein Tonkrug ist eine [Sachquelle].
Einen alten Brief nennt man eine [Schriftquelle].
Eine Höhlenmalerei ist eine [Bildquelle].
Wer etwas selbst erlebt hat und davon erzählt, ist ein [Zeitzeuge].
Fachleute, die nach Spuren früherer Menschen graben, heißen [Archäologen].
Bei einer Ausgrabung trägt man die Erde Schicht für [Schicht] ab.
Kleine Funde legt man mit dem [Pinsel] frei.
Jeder Fund wird vermessen, [fotografiert] und beschriftet.
Danach untersucht man den Fund im [Labor].
Je tiefer ein Fund liegt, desto [älter] ist er meistens.
Versteinerte Reste von Tieren und Pflanzen heißen [Fossilien].
Um sicher zu sein, soll man mehrere Quellen [vergleichen].`,
    wort: `
Quelle = Überrest aus der Vergangenheit, der uns etwas verrät
Sachquelle = Gegenstand aus früherer Zeit, z. B. ein Werkzeug
Schriftquelle = Text aus früherer Zeit, z. B. ein Tagebuch
Bildquelle = Gemälde, Zeichnung oder Foto aus früherer Zeit
Zeitzeuge = Mensch, der etwas selbst erlebt hat und davon erzählt
Archäologin = Forscherin, die nach Spuren früherer Menschen gräbt
Ausgrabung = Suche nach Funden in der Erde
Fossil = versteinerter Rest von einem Tier oder einer Pflanze
Urkunde = wichtiges Schriftstück mit Unterschrift oder Siegel
Labor = Raum, in dem Funde genau untersucht werden
Pinsel = Werkzeug, mit dem man Funde vorsichtig freilegt
Museum = Haus, in dem Funde aufbewahrt und gezeigt werden
Sage = alte Geschichte, die lange nur weitererzählt wurde
Münze = kleine Sachquelle aus Metall, mit der man bezahlt hat
Tagebuch = Heft, in das jemand seine Erlebnisse schreibt`,
    rf: `
+ Quellen sind Überreste aus der Vergangenheit.
+ Ein Fund, der tiefer in der Erde liegt, ist meistens älter.
+ Zeitzeugen erzählen, was sie selbst erlebt haben.
+ Eine Münze ist eine Sachquelle.
+ Fossilien sind versteinerte Reste von Pflanzen und Tieren.
+ Auch ein Foto von deiner Einschulung ist eine Quelle.
- Archäologen graben möglichst schnell mit dem Bagger. => Archäologen graben langsam und vorsichtig, Schicht für Schicht.
- Ein Foto ist eine Schriftquelle. => Ein Foto ist eine Bildquelle.
- Eine Sage ist eine Sachquelle. => Eine Sage ist eine mündliche Quelle.
- Zeitzeugen irren sich nie. => Auch Zeitzeugen können sich irren.
- Ein Tagebuch ist eine mündliche Quelle. => Ein Tagebuch ist eine Schriftquelle.
- Funde kommen gleich nach dem Ausgraben ins Museum. => Funde werden zuerst vermessen, fotografiert und im Labor untersucht.`,
    folge: [{ t: 'So läuft eine Ausgrabung ab', w: 'FUNDE', s: `
Man sucht einen Ort, an dem früher Menschen lebten.
Die Erde wird Schicht für Schicht abgetragen.
Der Fund wird vorsichtig mit dem Pinsel freigelegt.
Der Fund wird vermessen, fotografiert und beschriftet.
Im Labor wird der Fund genau untersucht.` }],
    sort: [{ t: 'Welche Quellenart?', g: ['Sachquelle', 'Schriftquelle', 'Bildquelle', 'mündliche Quelle'], k: `
Steinbeil|1
alte Münze|1
Tonkrug|1
Ritterhelm|1
Brief der Uroma|2
Tagebuch|2
Urkunde|2
altes Zeugnis|2
Höhlenmalerei|3
Hochzeitsfoto|3
Gemälde einer Burg|3
Zeichnung|3
Interview mit Opa|4
Sage|4
Erzählung einer Zeitzeugin|4
Bericht der Nachbarin|4` }],
    wer: `
Man kann mich anfassen. Früher hat man mit mir Holz gehackt. => Steinbeil
In mich hat jemand jeden Abend seine Erlebnisse geschrieben. => Tagebuch
Mich hat ein Mensch vor Tausenden Jahren an die Felswand gemalt. => Höhlenmalerei
Ich war dabei und kann dir davon erzählen. => Zeitzeuge
Ich grabe langsam und arbeite mit Kelle und Pinsel. => Archäologin
Ich war einmal ein Tier, jetzt bin ich aus Stein. => Fossil
Ich habe ein Siegel und eine Unterschrift. => Urkunde`,
    weg: `
Tonkrug, Münze, Steinbeil, *Brief => Der Brief ist eine Schriftquelle, die anderen sind Sachquellen.
Foto, Gemälde, Höhlenmalerei, *Helm => Der Helm ist eine Sachquelle, die anderen sind Bildquellen.
Pinsel, Kelle, Maßband, *Bagger => Mit dem Bagger würde man die Funde zerstören.
Tagebuch, Urkunde, Brief, *Sage => Die Sage wurde mündlich weitererzählt, die anderen sind Schriftquellen.
Zeitzeugin, Sage, Interview, *Foto => Das Foto ist eine Bildquelle, die anderen sind mündliche Quellen.`,
    denk: `
Warum ist ein tief liegender Fund meistens älter als einer weiter oben? => Im Lauf der Zeit lagert sich immer neue Erde ab. Was unten liegt, ist zuerst zugedeckt worden.
Warum soll man immer mehrere Quellen vergleichen? => Eine Quelle kann falsch, unvollständig oder übertrieben sein. Erst der Vergleich zeigt, was stimmt.
Welche Quellen bleiben in 500 Jahren von uns übrig? => Zum Beispiel Plastik, Gebäude, Münzen und Bücher. Handys kann man dann vielleicht nicht mehr einschalten.
Warum graben Archäologen so langsam? => Funde sind oft zerbrechlich. Außerdem ist wichtig, wo genau etwas gelegen ist.
Woher wissen wir etwas über Dinosaurier, obwohl damals kein Mensch lebte? => Durch Fossilien: versteinerte Knochen, Zähne, Eier und Fußspuren.`,
    geheim: `
WAS LIEGT MEISTENS TIEFER => das Ältere (ältere Funde)
WOMIT LEGT MAN FUNDE FREI => mit dem Pinsel
WO ZEIGT MAN FUNDE => im Museum`,
    bild: [{ t: 'Funde in der Erde', t0: 'Je tiefer, desto älter', svg: F.schichten, l: ['Plastikflasche', 'Ritterhelm', 'römische Münze', 'Steinbeil', 'Fossil'], f: `
Welcher Fund ist am ältesten? Woran erkennst du das? => Das Fossil. Es liegt in der tiefsten Schicht.
Welche Funde stammen nicht von Menschen? => Das Fossil. Es ist der versteinerte Rest eines Tieres.
Warum liegt die Plastikflasche ganz oben? => Sie ist erst vor kurzer Zeit in die Erde gekommen.` }],
    tun: `
S | Quellen aus meinem Leben | Sachquelle; Schriftquelle; Bildquelle; mündliche Quelle; Meine wichtigste Quelle => z. B. Kuscheltier; z. B. Geburtskarte, Zeugnis; z. B. Babyfoto; z. B. Erzählung der Eltern; eigene Antwort mit Grund
I | Wie war das früher? | Befrage deine Großeltern oder Nachbarn. Wie war die Schule? Womit haben sie gespielt? => Wie war dein Schulweg? ; Was gab es zu essen? ; Welche Spiele hast du gespielt? ; Was war besser, was schlechter als heute?
T | Ein Fund erzählt | Du bist eine alte Münze. Vor 1800 Jahren hat dich jemand verloren. Erzähle: Wem hast du gehört? Wie bist du in die Erde gekommen? Wer hat dich gefunden? => Erzählung in der Ich-Form ; Besitzer und Zeit passen zusammen ; Ausgrabung kommt vor: Pinsel, vermessen, Labor`,
    loes: 'FUNDE ZEUGE STEIN GRABUNG QUELLE'
  });

  UB.vu({
    id: 'vu-weltall', title: 'Urknall und Sonnensystem', area: 'vu-erde', klassen: [1], img: 'MiniHoS_Forschen_Fernrohr',
    frage: 'Die Erde, die Sonne, alle Sterne: **Wie hat das alles angefangen?** Und wo genau im Weltall wohnen wir?',
    kann: ['Du kannst erzählen, was beim Urknall geschah.', 'Du kennst die acht Planeten in der richtigen Reihenfolge.', 'Du kannst erklären, warum es Tag und Nacht gibt.'],
    einstieg: 'Luftballon mit Punkten bekleben und aufblasen: Alle Punkte entfernen sich voneinander, so dehnt sich das Universum aus.',
    mehr: 'Lehrausgang Planetarium Judenburg ; Planetenweg im Schulhof abschreiten ; Mondphasen vier Wochen lang zeichnen',
    info: `
Der Urknall :: Vor etwa **13,8 Milliarden Jahren** begann das Universum. Am Anfang war alles extrem heiß und dicht.
Seither :: Das Universum **dehnt sich aus** und kühlt ab. Der Urknall war keine Explosion an einem Ort: Der Raum selbst wurde größer.
Sterne und Galaxien :: Aus Gaswolken entstanden Sterne. Viele Milliarden Sterne bilden eine **Galaxie**. Unsere heißt **Milchstraße**.
Unsere Sonne :: Die Sonne ist ein **Stern**, eine riesige Kugel aus heißem Gas. Sie gibt uns Licht und Wärme.
Die acht Planeten :: **Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.** Sie kreisen um die Sonne. Planeten leuchten nicht selbst.
Merkspruch :: **M**ein **V**ater **e**rklärt **m**ir **j**eden **S**onntag **u**nseren **N**achthimmel.
Tag und Nacht :: Die Erde **dreht sich** in 24 Stunden einmal um sich selbst. Auf der Seite zur Sonne ist Tag.
Ein Jahr :: In rund **365 Tagen** wandert die Erde einmal um die Sonne. Der Mond umkreist die Erde in etwa einem Monat.`,
    satz: `
Das Universum begann mit dem [Urknall].
Das war vor etwa 13,8 [Milliarden] Jahren.
Seither dehnt sich das Universum [aus].
Unsere Galaxie heißt [Milchstraße].
Die Sonne ist ein [Stern].
Um die Sonne kreisen acht [Planeten].
Der größte Planet ist der [Jupiter].
Am nächsten bei der Sonne ist der [Merkur].
Der rote Planet heißt [Mars].
Der [Mond] umkreist die Erde.
In 24 Stunden dreht sich die Erde einmal um sich [selbst].
Ein Umlauf der Erde um die Sonne dauert ein [Jahr].
Der Planet mit den auffälligen Ringen heißt [Saturn].`,
    wort: `
Urknall = Beginn des Universums vor etwa 13,8 Milliarden Jahren
Universum = alles, was es gibt: Raum, Zeit, Sterne und Planeten
Galaxie = riesige Ansammlung von Milliarden Sternen
Milchstraße = unsere Galaxie
Stern = heiße Gaskugel, die selbst leuchtet
Planet = Himmelskörper, der um einen Stern kreist und nicht selbst leuchtet
Sonnensystem = Sonne mit Planeten, Monden, Asteroiden und Kometen
Mond = Himmelskörper, der einen Planeten umkreist
Komet = Brocken aus Eis und Staub mit einem leuchtenden Schweif
Asteroid = Gesteinsbrocken, der um die Sonne kreist
Merkur = Planet, der der Sonne am nächsten ist
Venus = heißester Planet, Nachbar der Erde
Mars = der rote Planet
Jupiter = größter Planet unseres Sonnensystems
Saturn = Planet mit auffälligen Ringen
Neptun = Planet, der von der Sonne am weitesten entfernt ist`,
    rf: `
+ Die Sonne ist ein Stern.
+ Das Universum dehnt sich noch immer aus.
+ Die Erde ist der dritte Planet von der Sonne aus.
+ Der Mond leuchtet nicht selbst, er wird von der Sonne beschienen.
+ Unsere Galaxie heißt Milchstraße.
+ Jupiter ist der größte Planet.
- Die Sonne kreist um die Erde. => Die Erde kreist um die Sonne.
- Unser Sonnensystem hat zwölf Planeten. => Unser Sonnensystem hat acht Planeten.
- Die Erde dreht sich in einer Woche einmal um sich selbst. => Die Erde dreht sich in 24 Stunden einmal um sich selbst.
- Der Urknall war vor etwa 100 Jahren. => Der Urknall war vor etwa 13,8 Milliarden Jahren.
- Der Mars ist der Planet mit den großen Ringen. => Der Saturn ist der Planet mit den großen Ringen.
- Planeten leuchten selbst. => Planeten leuchten nicht selbst, sie werden von der Sonne beschienen.`,
    folge: [{ t: 'Vom Urknall zum Leben', w: 'STERNE', s: `
Der Urknall: Das Universum beginnt.
Aus Gaswolken bilden sich die ersten Sterne.
Viele Sterne sammeln sich zu Galaxien.
Vor 4,6 Milliarden Jahren entstehen Sonne und Erde.
Im Wasser entsteht das erste Leben.
Vor etwa 300 000 Jahren erscheint der moderne Mensch.` }],
    sort: [{ t: 'Stern, Planet oder etwas anderes?', g: ['Stern', 'Planet', 'kleinere Himmelskörper'], k: `
Sonne|1
Polarstern|1
Sirius|1
Alpha Centauri|1
Venus|2
Mars|2
Saturn|2
Uranus|2
Erde|2
Mond|3
Komet|3
Asteroid|3
Zwergplanet Pluto|3` }, { t: 'Größer oder kleiner als die Erde?', g: ['größer als die Erde', 'kleiner als die Erde'], k: `
Jupiter|1
Saturn|1
Uranus|1
Neptun|1
Sonne|1
Merkur|2
Mars|2
Mond|2
Venus|2
Pluto|2` }],
    wer: `
Ich bin der rote Planet. => Mars
Ohne mich gäbe es auf der Erde weder Licht noch Wärme. => Sonne
Ich bin der größte Planet. => Jupiter
Auf mir haben 1969 zum ersten Mal Menschen gestanden. => Mond
Ich habe besonders auffällige Ringe. => Saturn
Auf mir lebst du. => Erde
Ich ziehe einen leuchtenden Schweif hinter mir her. => Komet`,
    weg: `
Mars, Venus, Jupiter, *Sonne => Die Sonne ist ein Stern, die anderen sind Planeten.
Merkur, Uranus, Neptun, *Mond => Der Mond umkreist die Erde, die anderen sind Planeten.
Komet, Asteroid, Mond, *Milchstraße => Die Milchstraße ist eine Galaxie, die anderen sind kleinere Himmelskörper.
Jupiter, Saturn, Neptun, *Merkur => Merkur ist ein kleiner Gesteinsplanet, die anderen sind riesige Planeten.`,
    denk: `
Warum ist es in Österreich Tag, wenn in Neuseeland Nacht ist? => Die Erde dreht sich. Die Sonne beleuchtet immer nur eine Hälfte. Neuseeland liegt fast genau auf der anderen Seite.
Warum gibt es auf der Erde Leben, auf der Venus aber nicht? => Die Erde hat flüssiges Wasser, Luft zum Atmen und angenehme Temperaturen. Auf der Venus ist es über 400 °C heiß.
Warum sehen wir die Sterne am Tag nicht? => Das Sonnenlicht macht den Himmel so hell, dass wir das schwache Licht der Sterne nicht erkennen.
Der Urknall war keine Explosion an einem Ort. Wie kann man ihn besser erklären? => Der Raum selbst hat sich ausgedehnt, so wie ein Luftballon beim Aufblasen überall größer wird.`,
    geheim: `
WELCHER PLANET HAT GROSSE RINGE => der Saturn
WIE HEISST UNSERE GALAXIE => Milchstraße
WAS DREHT SICH UM DIE ERDE => der Mond`,
    zeit: `
-13800 | 13,8 Mrd. J. = Urknall
-4600 | 4,6 Mrd. J. = Sonne und Erde entstehen.
-3500 | 3,5 Mrd. J. = Das erste Leben entsteht im Wasser.
-230 | 230 Mio. J. = Die ersten Dinosaurier leben.
-66 | 66 Mio. J. = Die Dinosaurier sterben aus.
-0.3 | 300 000 J. = Der moderne Mensch erscheint.`,
    bild: [{ t: 'Unsere acht Planeten', svg: F.planeten, l: ['Merkur', 'Venus', 'Erde', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'], f: `
Welche vier Planeten sind am größten? => Jupiter, Saturn, Uranus und Neptun
Zwischen welchen Planeten kreist die Erde? => zwischen Venus und Mars` }],
    tun: `
F | Tag und Nacht | Taschenlampe, Globus oder Ball, Klebepunkt | Klebe einen Punkt auf Österreich. ; Verdunkle den Raum und leuchte den Globus von der Seite an. ; Drehe den Globus langsam gegen den Uhrzeigersinn (von oben gesehen). => Nur die Seite, die zur Lampe zeigt, ist hell. Durch die Drehung wandert Österreich vom Tag in die Nacht und wieder zurück.
C | Reise durch das Sonnensystem | Zeichne eine Reise mit der Rakete: Start auf der Erde, zwei Planeten, Rückkehr. Schreib in jedes Bild einen Satz. => Reihenfolge der Planeten stimmt ; jeder Planet hat ein Merkmal, z. B. Mars rot, Saturn mit Ringen
T | Brief vom Mars | Du bist die erste Bewohnerin oder der erste Bewohner auf dem Mars. Schreib einen Brief an deine Klasse. Was siehst du? Was fehlt dir? => roter, staubiger Boden ; sehr kalt, dünne Luft, man braucht einen Raumanzug ; die Erde ist nur ein heller Punkt`,
    loes: 'STERN PLANET SONNE'
  });

  UB.vu({
    id: 'vu-erdzeitalter', title: 'Die vier Erdzeitalter', area: 'vu-erde', klassen: [1], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Wir reisen ganz an den Anfang zurück: zu einer Erde ohne Pflanzen, ohne Tiere und ohne Luft zum Atmen. **Wie kam das Leben auf die Erde?**',
    kann: ['Du kennst die vier Erdzeitalter in der richtigen Reihenfolge.', 'Du kannst zu jedem Erdzeitalter typische Lebewesen nennen.', 'Du kannst erklären, wie ein Fossil entsteht.'],
    einstieg: 'Eine 4,6 Meter lange Schnur spannen: 1 Millimeter ist 1 Million Jahre. Wo leben die Dinosaurier, wo beginnt der Mensch?',
    mehr: 'Zeitleiste aus Papierstreifen im Klassenzimmer ; Fossil-Abdruck mit Ton und Gips ; Naturkundemuseum Joanneum',
    info: `
Erdurzeit (ab 4,6 Mrd. Jahren) :: Die Erde ist glühend heiß. Langsam entstehen **Erdkruste und Meere**. Im Wasser leben die ersten **Einzeller**. Sie erzeugen Sauerstoff.
Erdaltertum (ab 540 Mio. Jahren) :: Im Meer leben **Trilobiten, Fische und Muscheln**. Pflanzen und Tiere erobern das Land. Große Farnwälder wachsen.
Erdmittelalter (ab 252 Mio. Jahren) :: Die Zeit der **Dinosaurier**. Es gibt auch Flugsaurier, erste kleine Säugetiere und erste Vögel.
Erdneuzeit (ab 66 Mio. Jahren) :: **Säugetiere** breiten sich aus. Es gibt mehrere Eiszeiten. Seit etwa **300 000 Jahren** lebt der moderne Mensch.
Das Ende der Dinosaurier :: Vor 66 Millionen Jahren schlug ein riesiger **Asteroid** ein. Viele Tiere starben aus. Aus kleinen Dinosauriern waren aber schon die **Vögel** entstanden.
Pangäa :: Am Ende des Erdaltertums hingen fast alle Kontinente zusammen. Dieser Urkontinent heißt **Pangäa**.
Fossilien :: Versteinerte Knochen, Schalen oder Abdrücke. Sie zeigen uns, **welche Lebewesen früher gelebt haben**.
Steinkohle :: Farnwälder versanken im Schlamm. Unter Druck wurde daraus in Millionen Jahren **Steinkohle**.`,
    satz: `
Die Erde ist ungefähr 4,6 [Milliarden] Jahre alt.
Die ersten Lebewesen waren winzige [Einzeller].
Sie lebten im [Wasser].
Mithilfe des Sonnenlichts erzeugten sie [Sauerstoff].
Im Erdaltertum lebten im Meer viele [Trilobiten].
Aus den großen Farnwäldern entstand [Steinkohle].
Der Urkontinent hieß [Pangäa].
Im Erdmittelalter lebten die [Dinosaurier].
Vor 66 Millionen Jahren schlug ein [Asteroid] ein.
Aus kleinen Dinosauriern entwickelten sich die [Vögel].
In der Erdneuzeit breiteten sich die [Säugetiere] aus.
Den modernen [Menschen] gibt es seit etwa 300 000 Jahren.
Versteinerte Reste von Lebewesen nennt man [Fossilien].`,
    wort: `
Erdurzeit = erstes und längstes Erdzeitalter
Erdaltertum = Zeitalter der Trilobiten, Fische und Farnwälder
Erdmittelalter = Zeitalter der Dinosaurier
Erdneuzeit = Zeitalter der Säugetiere, dauert bis heute
Einzeller = winziges Lebewesen aus nur einer Zelle
Trilobit = Meerestier des Erdaltertums mit einem dreiteiligen Panzer
Pangäa = Urkontinent, in dem fast alle Kontinente verbunden waren
Asteroid = Gesteinsbrocken aus dem Weltall
Fossil = versteinerter Rest oder Abdruck eines Lebewesens
Steinkohle = Brennstoff, der aus Farnwäldern entstanden ist
Mammut = Elefant der Eiszeit mit dickem Fell
Flugsaurier = Reptil des Erdmittelalters, das fliegen konnte
Amphibie = Tier, das im Wasser und an Land lebt
Eiszeit = lange kalte Zeit mit riesigen Gletschern
Sauerstoff = Gas in der Luft, das wir zum Atmen brauchen`,
    rf: `
+ Die ersten Lebewesen entstanden im Wasser.
+ Die Erdurzeit dauerte viel länger als alle anderen Zeitalter zusammen.
+ Im Erdmittelalter gab es schon kleine Säugetiere.
+ Wir leben in der Erdneuzeit.
+ Vögel stammen von Dinosauriern ab.
+ Am Ende des Erdaltertums gab es den Urkontinent Pangäa.
- Am Anfang konnte man auf der Erde gut atmen. => Am Anfang gab es auf der Erde keinen Sauerstoff zum Atmen.
- Menschen und Dinosaurier haben gemeinsam gelebt. => Die großen Dinosaurier waren schon rund 66 Millionen Jahre ausgestorben, als der Mensch erschien.
- Die ersten Lebewesen waren große Tiere. => Die ersten Lebewesen waren winzige Einzeller.
- Das Mammut lebte im Erdmittelalter. => Das Mammut lebte in der Erdneuzeit.
- Trilobiten lebten auf dem Land. => Trilobiten lebten im Meer.
- Steinkohle ist aus Dinosauriern entstanden. => Steinkohle ist aus großen Farnwäldern entstanden.`,
    folge: [{ t: 'Wie entsteht ein Fossil?', w: 'KNOCHEN', s: `
Ein Tier stirbt und sinkt auf den Boden eines Sees.
Schlamm und Sand decken es schnell zu.
Die weichen Teile verfaulen, die harten Knochen bleiben.
Immer mehr Schichten drücken von oben.
Minerale dringen in die Knochen ein: Sie werden zu Stein.
Nach Millionen Jahren kommen die Schichten wieder an die Oberfläche.
Forscherinnen und Forscher finden das Fossil.` }, { t: 'Die Erde wird bewohnbar', w: 'LEBEN', s: `
Die Erde ist glühend heiß, Vulkane brechen aus.
Die Erde kühlt ab, eine feste Kruste entsteht.
Es regnet sehr lange, die ersten Meere entstehen.
Im Wasser entstehen winzige Einzeller.
Einzeller erzeugen mit Sonnenlicht Sauerstoff.` }],
    sort: [{ t: 'Welches Erdzeitalter?', g: ['Erdurzeit', 'Erdaltertum', 'Erdmittelalter', 'Erdneuzeit'], k: `
glühend heiße Erde|1
erste Meere|1
erste Einzeller|1
erste feste Erdkruste|1
Trilobiten|2
erste Fische|2
große Farnwälder|2
erste Amphibien|2
Raubdinosaurier|3
Flugsaurier|3
erste Vögel|3
Asteroid schlägt ein|3
Mammut|4
Eiszeiten|4
moderner Mensch|4
Wale|4` }],
    wer: `
Ich habe ein dickes Fell und lebte in der Eiszeit. => Mammut
Ich fliege, bin aber kein Vogel. Ich lebte mit den Dinosauriern. => Flugsaurier
Mich sieht man nur mit dem Mikroskop. Ich war als Erster da. => Einzeller
Ich bin ein Urkontinent. => Pangäa
Aus Wäldern bin ich entstanden. Heute kann man mich verbrennen. => Steinkohle
Mein Panzer ist in drei Teile geteilt. Ich lebte im Meer. => Trilobit
Ich habe mich aus kleinen Dinosauriern entwickelt. => Vogel`,
    weg: `
Trilobit, Fisch, Muschel, *Mammut => Das Mammut lebte in der Erdneuzeit an Land, die anderen im Meer des Erdaltertums.
Dinosaurier, Flugsaurier, erste Vögel, *Mensch => Der Mensch erschien erst in der Erdneuzeit.
Erdurzeit, Erdaltertum, Erdneuzeit, *Steinzeit => Die Steinzeit ist ein Abschnitt der Menschheitsgeschichte, kein Erdzeitalter.
Wal, Mammut, Fledermaus, *Trilobit => Der Trilobit ist kein Säugetier.`,
    denk: `
Warum konnten Tiere erst so spät an Land leben? => Zuerst mussten Einzeller und Algen genug Sauerstoff erzeugen. Außerdem brauchten Landtiere Pflanzen als Nahrung.
Warum findet man Muschel-Fossilien auch hoch in den Bergen? => Dort war früher Meer. Später wurde der Meeresboden zu Gebirgen aufgefaltet.
Warum breiteten sich die Säugetiere erst nach den Dinosauriern stark aus? => Als die großen Dinosaurier ausgestorben waren, gab es für die Säugetiere mehr Platz und Nahrung.
Was fällt dir auf, wenn man die Erdgeschichte als einen Tag darstellt? => Die Erdurzeit dauert fast den ganzen Tag. Den Menschen gibt es erst in den letzten Sekunden.`,
    geheim: `
WIE HEISST DER URKONTINENT => Pangäa
WER LEBTE IM ERDMITTELALTER => die Dinosaurier
WO ENTSTAND DAS ERSTE LEBEN => im Wasser (im Meer)`,
    zeit: `
-4600 | 4,6 Mrd. J. = Die Erde entsteht.
-540 | 540 Mio. J. = Das Erdaltertum beginnt.
-252 | 252 Mio. J. = Das Erdmittelalter beginnt.
-66 | 66 Mio. J. = Die großen Dinosaurier sterben aus.
-0.3 | 300 000 J. = Der moderne Mensch erscheint.`,
    bild: [{ t: 'Die Erdgeschichte als ein Tag', i: 'Stell dir vor, die ganze Erdgeschichte passt in 24 Stunden. Welches Zeitalter gehört zu welcher Nummer?', svg: F.uhr, l: ['Erdurzeit', 'Erdaltertum', 'Erdmittelalter', 'Erdneuzeit'], f: `
Welches Erdzeitalter hat am längsten gedauert? => die Erdurzeit (mehr als 21 von 24 Stunden)
Der moderne Mensch erscheint erst 6 Sekunden vor Mitternacht. Was sagt dir das? => Den Menschen gibt es erst ganz kurz.` }],
    tun: `
F | Ein eigenes Fossil | Ton oder Knetmasse, Muschel oder Blatt, Gips, Wasser, Becher | Drücke die Muschel fest in den Ton und nimm sie heraus. ; Rühre Gips mit Wasser an und gieß ihn in den Abdruck. ; Warte eine Stunde und löse den Gips vorsichtig heraus. => Der Gips füllt den Abdruck und wird fest. So ähnlich füllt sich in der Natur ein Hohlraum mit Schlamm oder Mineralen.
C | Zeitreise | Du reist mit der Zeitmaschine durch die vier Erdzeitalter. Zeichne zu jedem Zeitalter ein Bild mit einem typischen Lebewesen. => Bild 1 Erdurzeit: Vulkane, Einzeller ; Bild 2 Erdaltertum: Trilobit, Farnwald ; Bild 3 Erdmittelalter: Dinosaurier ; Bild 4 Erdneuzeit: Mammut, Mensch
T | Mein Tag im Erdmittelalter | Du landest mit der Zeitmaschine im Erdmittelalter. Was siehst, hörst und riechst du? Wem begegnest du? Schreib einen Bericht. => Dinosaurier, Flugsaurier, kleine Säugetiere kommen vor ; keine Menschen, keine Häuser ; warmes Klima, viele Pflanzen`,
    loes: 'SAURIER FOSSIL STEIN KNOCHEN'
  });

  UB.vu({
    id: 'vu-gesteine', title: 'Gesteine und ihr Kreislauf', area: 'vu-erde', klassen: [1, 4], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Ein Stein sieht immer gleich aus? Falsch! In Millionen Jahren verwandelt er sich ständig. **Was passiert mit einem Stein?**',
    kann: ['Du kannst Element, Mineral und Gestein unterscheiden.', 'Du kennst die drei Gesteinsgruppen und Beispiele dazu.', 'Du kannst den Kreislauf der Gesteine erklären.'],
    einstieg: 'Jedes Kind bringt einen Stein mit. Zuerst ohne Vorwissen ordnen lassen: Welche passen zusammen und warum?',
    mehr: 'Steinsammlung mit Beschriftung anlegen ; Gesteine im Schulhaus suchen (Stiegen, Fensterbänke) ; Kristalle aus Salz züchten',
    info: `
Element :: Ein **Grundstoff**, den man chemisch nicht weiter zerlegen kann: Sauerstoff, Silizium, Eisen.
Mineral :: Elemente verbinden sich in der Natur zu einem **festen Stoff**, oft zu Kristallen: Quarz, Feldspat, Glimmer.
Gestein :: Ein **Gemisch aus Mineralen**: Granit besteht aus Feldspat, Quarz und Glimmer.
Magmatische Gesteine :: Heißes, flüssiges Gestein (**Magma**) kühlt ab und wird fest. Beispiele: **Granit, Basalt, Obsidian**
Sedimentgesteine :: Sand, Schlamm und Schalen lagern sich in **Schichten** ab und werden zusammengepresst. Beispiele: **Sandstein, Kalkstein, Konglomerat**
Metamorphe Gesteine :: Tief in der Erde verändern **Druck und Hitze** das Gestein. Beispiele: **Marmor** (war Kalkstein), **Gneis** (war oft Granit), **Schiefer**
Der Kreislauf :: abkühlen, verwittern und ablagern, Druck und Hitze, wieder schmelzen. **Das dauert Millionen Jahre.**
Merkspruch :: „**Feldspat, Quarz und Glimmer**, die drei vergess ich nimmer!“ Das sind die Minerale im Granit.`,
    satz: `
Ein [Element] kann man chemisch nicht weiter zerlegen.
Minerale bilden oft schöne [Kristalle].
Granit besteht aus Feldspat, [Quarz] und Glimmer.
Heißes, flüssiges Gestein in der Erde heißt [Magma].
Wenn Magma abkühlt, entsteht [magmatisches] Gestein.
Regen, Frost und Wind zerkleinern das Gestein. Das nennt man [Verwitterung].
Flüsse tragen Sand und Steine ins [Meer].
Dort lagern sie sich in [Schichten] ab.
So entsteht [Sedimentgestein].
Druck und [Hitze] verwandeln Gesteine tief in der Erde.
Aus Kalkstein wird dabei [Marmor].
Wird es noch heißer, [schmilzt] das Gestein wieder.`,
    wort: `
Element = Grundstoff, den man chemisch nicht weiter zerlegen kann
Mineral = fester Stoff aus der Natur, oft in Kristallform
Gestein = Gemisch aus einem oder mehreren Mineralen
Magma = heißes, flüssiges Gestein tief in der Erde
Lava = flüssiges Gestein, das aus einem Vulkan fließt
Granit = gesprenkeltes Gestein aus Feldspat, Quarz und Glimmer
Basalt = dunkles, feinkörniges Gestein aus Lava
Sandstein = Sedimentgestein aus zusammengepressten Sandkörnern
Kalkstein = helles Gestein, oft aus Schalen von Meerestieren
Marmor = metamorphes Gestein, das aus Kalkstein entsteht
Schiefer = Gestein, das sich in dünne Platten spalten lässt
Verwitterung = Regen, Frost und Wind zerkleinern das Gestein
Ablagerung = Sand und Schlamm sinken zu Boden und bilden Schichten
Kristall = regelmäßig gebauter, oft glänzender Körper
Quarz = graues, glasiges Mineral im Granit`,
    rf: `
+ Granit ist ein magmatisches Gestein.
+ In Sedimentgesteinen findet man oft Fossilien.
+ Marmor war früher Kalkstein.
+ Gesteine bestehen aus Mineralen.
+ Schiefer lässt sich in dünne Platten spalten.
+ Ein Gestein kann sich wieder in Magma verwandeln.
- Sandstein entsteht aus Lava. => Sandstein entsteht aus zusammengepresstem Sand.
- Der Gesteinskreislauf dauert ungefähr ein Jahr. => Der Gesteinskreislauf dauert Millionen Jahre.
- Basalt ist ein Sedimentgestein. => Basalt ist ein magmatisches Gestein.
- Granit besteht nur aus einem Mineral. => Granit besteht aus drei Mineralen: Feldspat, Quarz und Glimmer.
- Metamorphe Gesteine entstehen durch Regen und Wind. => Metamorphe Gesteine entstehen durch Druck und Hitze.
- Quarz ist ein Gestein. => Quarz ist ein Mineral.`,
    folge: [{ t: 'Die Reise eines Steins', w: 'GRANITE', s: `
Magma steigt in der Erde auf.
Es kühlt ab und wird zu festem Gestein.
Regen, Frost und Wind zerkleinern das Gestein.
Ein Fluss trägt Steine und Sand ins Meer.
Am Meeresboden entstehen Schichten: Sedimentgestein.
Druck und Hitze verwandeln es in metamorphes Gestein.
Das Gestein schmilzt und wird wieder zu Magma.` }, { t: 'Vom Berg zum Sandstein', w: 'STEIN', s: `
Wasser gefriert in den Spalten eines Felsens und sprengt ihn.
Bäche und Flüsse tragen die Brocken fort.
Unterwegs werden sie zu Kies und Sand zerrieben.
Im Meer sinkt der Sand zu Boden.
Neue Schichten pressen ihn zu Sandstein zusammen.` }],
    sort: [{ t: 'Zu welcher Gesteinsgruppe gehört es?', g: ['magmatisch', 'Sediment', 'metamorph'], k: `
Granit|1
Basalt|1
Obsidian|1
Bimsstein|1
Sandstein|2
Kalkstein|2
Konglomerat|2
Kreide|2
Marmor|3
Gneis|3
Schiefer|3
Quarzit|3` }, { t: 'Element, Mineral oder Gestein?', g: ['Element', 'Mineral', 'Gestein'], k: `
Sauerstoff|1
Eisen|1
Silizium|1
Aluminium|1
Quarz|2
Feldspat|2
Glimmer|2
Calcit|2
Granit|3
Marmor|3
Sandstein|3
Basalt|3` }],
    wer: `
Ich war einmal glühend heiß und flüssig. Man sieht meine drei Minerale. => Granit
Ich bestehe aus lauter kleinen Sandkörnern. => Sandstein
Früher war ich Kalkstein. Aus mir macht man Statuen. => Marmor
Ich glänze wie schwarzes Glas. => Obsidian
Ich bestehe aus Schalen von Meerestieren. => Kalkstein
Man kann mich in dünne Platten spalten. => Schiefer
Ich bestehe aus runden Kieseln, die zusammengekittet sind. => Konglomerat`,
    weg: `
Granit, Basalt, Obsidian, *Sandstein => Sandstein ist ein Sedimentgestein, die anderen sind magmatisch.
Quarz, Feldspat, Glimmer, *Marmor => Marmor ist ein Gestein, die anderen sind Minerale.
Marmor, Gneis, Schiefer, *Kalkstein => Kalkstein ist ein Sedimentgestein, die anderen sind metamorph.
Eisen, Sauerstoff, Silizium, *Quarz => Quarz ist ein Mineral, die anderen sind Elemente.
Regen, Frost, Wind, *Magma => Magma zerkleinert kein Gestein an der Oberfläche.`,
    denk: `
Warum findet man in Granit keine Fossilien? => Granit war flüssiges, heißes Magma. Lebewesen wären darin verbrannt.
Elemente sind wie Buchstaben. Was sind dann Minerale und Gesteine? Erkläre. => Minerale sind wie Wörter, Gesteine wie Sätze: Aus wenigen Bausteinen entsteht immer etwas Größeres.
Warum sind Steine im Fluss rund? => Sie stoßen beim Rollen ständig aneinander. Dabei werden die Kanten abgeschliffen.
Warum spricht man von einem Kreislauf der Gesteine? => Jedes Gestein kann sich in ein anderes verwandeln. Es gibt keinen Anfang und kein Ende.`,
    geheim: `
WIE HEISST FLUESSIGES GESTEIN => Magma (an der Oberfläche: Lava)
WAS WIRD AUS KALKSTEIN => Marmor
WORAUS BESTEHT GRANIT => aus Feldspat, Quarz und Glimmer`,
    bild: [{ t: 'Der Kreislauf der Gesteine', i: 'Was passiert bei den Pfeilen?', svg: F.kreislauf, l: ['abkühlen', 'verwittern und ablagern', 'Druck und Hitze', 'schmelzen'], f: `
Wie wird aus Granit Sandstein? => Er verwittert zu Sand, der Sand lagert sich ab und wird zusammengepresst.
Was braucht es, damit ein metamorphes Gestein entsteht? => Druck und Hitze tief in der Erde` }],
    tun: `
S | Mein Stein | Fundort; Farbe; Oberfläche (rau, glatt …); Kann man Körner oder Schichten sehen?; Ritzt ihn ein Nagel?; Meine Vermutung: Gesteinsgruppe => eigene Beobachtung; eigene Beobachtung; eigene Beobachtung; Körner: oft magmatisch, Schichten: oft Sediment; weich, z. B. Kalkstein, oder hart, z. B. Granit; mit Begründung
T | Ich bin ein Stein! | Stell dir vor, du bist ein Stein. Erzähle deine Reise durch den Kreislauf. Beginne so: „Vor Millionen von Jahren war ich glühend heißes Magma …“ => Reihenfolge stimmt: Magma, magmatisches Gestein, Verwitterung, Fluss, Ablagerung, Druck und Hitze ; mindestens vier Fachwörter
F | Salzkristalle züchten | warmes Wasser, Salz, Glas, Faden, Bleistift | Rühre Salz ins Wasser, bis sich keines mehr auflöst. ; Hänge einen Faden vom Bleistift ins Glas. ; Stelle das Glas zwei Wochen ruhig ans Fenster. => Das Wasser verdunstet, das Salz bleibt zurück und bildet am Faden Kristalle. Auch Minerale können so entstehen.`,
    loes: 'GRANIT STEIN KRISTALL MARMOR'
  });

  UB.vu({
    id: 'vu-erdaufbau', title: 'Aufbau der Erde, Erdbeben, Vulkane', area: 'vu-erde', klassen: [1], img: 'MiniHoS_Forschen_Globus',
    frage: 'Unter deinen Füßen ist die Erde nur ganz außen fest. Der Boden, auf dem wir stehen, bewegt sich sogar! **Was ist da unten los?**',
    kann: ['Du kannst die Schichten der Erde nennen.', 'Du kannst erklären, was Erdplatten sind und wie Erdbeben entstehen.', 'Du kannst einen Vulkan beschriften und einen Ausbruch beschreiben.'],
    einstieg: 'Ein hart gekochtes Ei anknacksen: Die Schale ist wie die Erdkruste mit ihren Platten, das Weiße der Mantel, der Dotter der Kern.',
    mehr: 'Backpulver-Vulkan bauen ; Erdbeben-Probe in der Klasse ; aktuelle Erdbeben auf der Website der GeoSphere Austria suchen',
    info: `
Der Aufbau der Erde :: Von außen nach innen: **Erdkruste, Erdmantel, äußerer Kern, innerer Kern**. Zum Mittelpunkt sind es rund 6 370 Kilometer.
Die Erdkruste :: Sie ist fest und dünn wie eine Eierschale: unter den Meeren etwa 5 bis 10 km, unter den Kontinenten etwa **30 bis 70 km** dick.
Erdplatten :: Die Kruste ist in **Platten** zerbrochen. Sie bewegen sich wenige Zentimeter im Jahr, etwa so schnell, wie Fingernägel wachsen.
Erdbeben :: Platten verhaken sich. Die Spannung wächst, bis sie sich **ruckartig** löst: Die Erde bebt. Über dem Bebenherd liegt das **Epizentrum**.
Tsunami :: Bebt der Meeresboden, kann eine riesige **Flutwelle** entstehen.
Vulkane :: **Magma** steigt aus der Magmakammer durch den Schlot auf. Was herausfließt, heißt **Lava**.
Gebirge :: Stoßen zwei Platten zusammen, wird Gestein hochgefaltet. So sind auch die **Alpen** entstanden.
Richtig handeln beim Beben :: Drinnen: **unter einen Tisch**, weg vom Fenster. Draußen: weg von Häusern. Keinen Lift benützen.`,
    satz: `
Die äußerste Schicht der Erde heißt [Erdkruste].
Darunter liegt der [Erdmantel].
Ganz innen ist der innere [Kern].
Die Erdkruste besteht aus mehreren großen [Platten].
Sie bewegen sich nur wenige [Zentimeter] im Jahr.
Wenn sich die Spannung ruckartig löst, entsteht ein [Erdbeben].
Der Punkt an der Oberfläche genau über dem Bebenherd heißt [Epizentrum].
Ein Seebeben kann einen [Tsunami] auslösen.
Bei einem Vulkanausbruch steigt [Magma] nach oben.
Fließt es aus dem Vulkan, nennt man es [Lava].
Die Öffnung oben am Vulkan heißt [Krater].
Auch die [Alpen] sind durch den Zusammenstoß von Platten entstanden.
Bei einem Erdbeben suchst du Schutz unter einem [Tisch].`,
    wort: `
Erdkruste = feste, dünne äußere Schicht der Erde
Erdmantel = dicke Schicht zwischen Kruste und Kern
Erdkern = heißes Inneres der Erde, vor allem aus Eisen
Erdplatte = großes Stück der Erdkruste, das sich langsam bewegt
Erdbeben = Erschütterung, wenn sich Spannung zwischen Platten löst
Epizentrum = Punkt an der Oberfläche genau über dem Bebenherd
Tsunami = riesige Flutwelle nach einem Seebeben
Magma = flüssiges Gestein im Inneren der Erde
Lava = flüssiges Gestein an der Erdoberfläche
Krater = Öffnung oben am Vulkan
Schlot = Gang, durch den Magma nach oben steigt
Magmakammer = Raum unter dem Vulkan, in dem sich Magma sammelt
Seismograf = Gerät, das Erdbeben aufzeichnet
Asche = feiner Staub, den ein Vulkan ausstößt
Geysir = heiße Quelle, die Wasser in die Höhe spritzt`,
    rf: `
+ Die Erdkruste ist im Vergleich zur ganzen Erde sehr dünn.
+ Die Erdplatten bewegen sich langsam.
+ Magma heißt Lava, sobald es an die Oberfläche kommt.
+ Der innere Erdkern ist fest, der äußere ist flüssig.
+ Auch in Österreich gibt es manchmal Erdbeben.
+ Vulkanasche macht den Boden fruchtbar.
- Die Erde ist innen hohl. => Die Erde besteht innen aus Mantel und Kern.
- Bei einem Erdbeben soll man schnell mit dem Lift hinunterfahren. => Bei einem Erdbeben darf man keinen Lift benützen.
- Erdplatten bewegen sich so schnell wie ein Fahrrad. => Erdplatten bewegen sich nur wenige Zentimeter im Jahr.
- Ein Tsunami entsteht durch starken Wind. => Ein Tsunami entsteht meist durch ein Seebeben.
- Der Erdmantel ist die äußerste Schicht der Erde. => Die Erdkruste ist die äußerste Schicht der Erde.
- In Österreich gibt es heute viele aktive Vulkane. => In Österreich gibt es heute keine aktiven Vulkane mehr.`,
    folge: [{ t: 'So bricht ein Vulkan aus', w: 'VULKAN', s: `
Tief in der Erde schmilzt Gestein zu Magma.
Das Magma sammelt sich in der Magmakammer.
Der Druck in der Kammer wird immer größer.
Magma steigt durch den Schlot nach oben.
Asche, Gase und Lava schießen aus dem Krater.
Die Lava kühlt ab und wird zu festem Gestein.` }, { t: 'So entsteht ein Erdbeben', w: 'BEBEN', s: `
Zwei Erdplatten schieben sich aneinander vorbei.
Die Platten verhaken sich.
Die Spannung im Gestein wird immer größer.
Das Gestein bricht ruckartig.
Wellen laufen durch die Erde, der Boden bebt.` }],
    sort: [{ t: 'Erdbeben oder Vulkan?', g: ['gehört zum Erdbeben', 'gehört zum Vulkan'], k: `
Epizentrum|1
Seismograf|1
Platten verhaken sich|1
Boden zittert|1
unter den Tisch!|1
Krater|2
Lava|2
Aschewolke|2
Schlot|2
Magmakammer|2` }],
    wer: `
Ich bin heiß und fließe den Berg hinunter. => Lava
Ich zeichne jedes Zittern der Erde auf. => Seismograf
Auf mir gehst du jeden Tag. Ich bin die dünnste Schicht. => Erdkruste
Ich bin eine riesige Welle nach einem Seebeben. => Tsunami
Ich bin das große Loch oben am Vulkan. => Krater
Ich bin ganz in der Mitte der Erde und bestehe vor allem aus Eisen. => Erdkern
Ich spritze heißes Wasser in die Luft. => Geysir`,
    weg: `
Erdkruste, Erdmantel, Erdkern, *Epizentrum => Das Epizentrum ist ein Punkt bei einem Erdbeben, keine Schicht der Erde.
Krater, Schlot, Magmakammer, *Seismograf => Der Seismograf ist ein Messgerät, die anderen gehören zum Vulkan.
Vesuv, Ätna, Stromboli, *Großglockner => Der Großglockner ist kein Vulkan.
Erdbeben, Vulkanausbruch, Tsunami, *Lawine => Eine Lawine besteht aus Schnee und kommt nicht aus dem Inneren der Erde.`,
    denk: `
Warum wohnen Menschen in der Nähe von Vulkanen, obwohl das gefährlich ist? => Der Boden ist durch die Asche sehr fruchtbar. Außerdem gibt es Erdwärme und viele Touristen.
Warum gibt es an manchen Orten viele Erdbeben und an anderen kaum welche? => Die meisten Erdbeben entstehen an den Rändern der Erdplatten.
Wie kann man Häuser vor Erdbeben schützen? => Man baut sie so, dass sie mitschwingen und nicht einstürzen, zum Beispiel mit Stahl und beweglichen Lagern.
Die Alpen wachsen noch immer. Wie ist das möglich? => Platten drücken gegeneinander und heben das Gestein weiter. Regen und Frost tragen es gleichzeitig ab.`,
    geheim: `
WIE HEISST DIE AEUSSERSTE SCHICHT => Erdkruste
WAS FLIESST AUS DEM VULKAN => Lava
WO SUCHST DU SCHUTZ BEIM BEBEN => unter einem Tisch`,
    bild: [{ t: 'Der Aufbau der Erde', svg: F.schalen, l: ['Erdkruste', 'Erdmantel', 'äußerer Kern', 'innerer Kern'], f: `
Welche Schicht ist die dünnste? => die Erdkruste
Welche Schicht ist flüssig? => der äußere Kern` }, { t: 'Ein Vulkan von innen', svg: F.vulkan, l: ['Magmakammer', 'Schlot', 'Krater', 'Lavastrom', 'Aschewolke', 'Nebenschlot'], f: `
Welchen Weg nimmt das Magma? => von der Magmakammer durch den Schlot zum Krater
Was ist der Unterschied zwischen Magma und Lava? => Magma ist unter der Erde, Lava an der Oberfläche.` }],
    tun: `
F | Vulkan in der Klasse | kleine Flasche, Sand, Backpulver, Essig, rote Farbe, Tablett | Baue aus Sand einen Berg um die Flasche. ; Fülle Backpulver hinein. ; Gieß Essig mit roter Farbe dazu und tritt zurück. => Aus Backpulver und Essig entsteht das Gas Kohlendioxid. Es schäumt und drückt die Flüssigkeit heraus. Auch beim echten Vulkan treiben Gase das Magma nach oben.
Z | Richtig handeln bei Erdbeben | Gestalte ein Plakat für die Klassentür: Was tun bei einem Erdbeben? Zeichne drei Bilder mit kurzen Sätzen. => unter einen stabilen Tisch, Kopf schützen ; weg von Fenstern und Regalen ; keinen Lift benützen, danach ins Freie
T | Reporter am Vulkan | Du berichtest live von einem Vulkanausbruch. Schreib deinen Bericht: Was siehst, hörst und riechst du? Was sollen die Menschen tun? => Lava, Asche, Krater kommen vor ; Reihenfolge des Ausbruchs stimmt ; Hinweis: Abstand halten, Gebiet verlassen`,
    loes: 'VULKAN BEBEN PLATTE KRUSTE'
  });

  UB.vu({
    id: 'vu-photosynthese', title: 'Photosynthese', area: 'vu-erde', klassen: [1, 2], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Menschen und Tiere müssen essen. Aber hast du schon einmal eine Pflanze essen sehen? **Woher bekommt sie ihre Nahrung?**',
    kann: ['Du weißt, was eine Pflanze für die Photosynthese braucht und was dabei entsteht.', 'Du kannst die Wortgleichung aufschreiben.', 'Du kannst erklären, warum Pflanzen für uns wichtig sind.'],
    einstieg: 'Das Rätsel vom Weidenbaum: Der Baum wird viel schwerer, die Erde im Topf aber kaum leichter. Woraus ist er gewachsen?',
    mehr: 'Kresse-Experiment über eine Woche ; Blätter unter dem Mikroskop ansehen ; Verbindung zu den Erdzeitaltern: Woher kommt der Sauerstoff?',
    info: `
Was ist das? :: Pflanzen stellen ihre **Nahrung selbst** her. Das heißt Photosynthese: „mit Licht zusammenbauen“.
Das braucht die Pflanze :: **Wasser** aus dem Boden, **Kohlendioxid** aus der Luft und **Sonnenlicht**.
Das entsteht :: **Traubenzucker** (Nahrung und Baustoff der Pflanze) und **Sauerstoff**.
Wo passiert es? :: In den grünen **Blättern**. Dort ist das Blattgrün (**Chlorophyll**). Es fängt das Sonnenlicht ein.
Die Wege :: Wasser wird von den **Wurzeln** aufgenommen und steigt im Stängel hoch. Luft kommt durch winzige **Spaltöffnungen** ins Blatt.
Die Wortgleichung :: Wasser + Kohlendioxid → (Licht, Blattgrün) → **Traubenzucker + Sauerstoff**
Warum ist das für uns wichtig? :: Ohne Pflanzen und Algen gäbe es kaum **Sauerstoff** zum Atmen und keine Nahrung.
Und in der Nacht? :: Ohne Licht gibt es **keine Photosynthese**. Die Pflanze lebt dann vom gespeicherten Zucker.`,
    satz: `
Pflanzen stellen ihre Nahrung selbst her. Das nennt man [Photosynthese].
Mit den [Wurzeln] nehmen sie Wasser aus dem Boden auf.
Aus der Luft holen sie [Kohlendioxid].
Der grüne Farbstoff im Blatt heißt [Chlorophyll].
Er fängt das [Sonnenlicht] ein.
Die Pflanze baut daraus [Traubenzucker].
Dabei entsteht auch [Sauerstoff].
Menschen und Tiere brauchen ihn zum [Atmen].
Die Photosynthese findet in den [Blättern] statt.
Das Wasser steigt durch den [Stängel] nach oben.
In der [Nacht] gibt es keine Photosynthese.
Durch winzige [Spaltöffnungen] kommt Luft ins Blatt.`,
    wort: `
Photosynthese = Pflanzen stellen mit Sonnenlicht ihre Nahrung selbst her
Chlorophyll = grüner Farbstoff im Blatt, der das Licht einfängt
Traubenzucker = Nahrung und Baustoff der Pflanze
Sauerstoff = Gas, das bei der Photosynthese entsteht und das wir atmen
Kohlendioxid = Gas aus der Luft, das die Pflanze aufnimmt
Wurzel = Teil der Pflanze, der Wasser aus dem Boden saugt
Stängel = leitet das Wasser von der Wurzel zu den Blättern
Blatt = Teil der Pflanze, in dem die Photosynthese stattfindet
Spaltöffnung = winzige Öffnung im Blatt, durch die Luft hineinkommt
Sonnenlicht = liefert die Energie für die Photosynthese
Wasser = kommt durch die Wurzeln in die Pflanze
Stärke = Vorratsstoff, zu dem die Pflanze Zucker umbaut
Holz = Baustoff von Bäumen, entsteht aus Traubenzucker
Alge = Lebewesen im Wasser, das auch Photosynthese betreibt`,
    rf: `
+ Für die Photosynthese braucht eine Pflanze Licht.
+ Bei der Photosynthese entsteht Sauerstoff.
+ Das Blattgrün heißt auch Chlorophyll.
+ Auch Algen betreiben Photosynthese.
+ Aus Traubenzucker baut ein Baum sein Holz.
+ Im Dunkeln kann eine Pflanze keine Photosynthese machen.
- Pflanzen holen ihre Nahrung fertig aus der Erde. => Pflanzen stellen ihre Nahrung selbst her. Aus der Erde holen sie Wasser und Mineralstoffe.
- Kohlendioxid nimmt die Pflanze mit den Wurzeln auf. => Kohlendioxid nimmt die Pflanze mit den Blättern auf.
- Traubenzucker ist für die Pflanze nur Abfall. => Traubenzucker ist die Nahrung und ein Baustoff der Pflanze.
- Bei der Photosynthese entsteht Kohlendioxid. => Bei der Photosynthese entstehen Traubenzucker und Sauerstoff.
- Die Photosynthese findet in den Wurzeln statt. => Die Photosynthese findet in den grünen Blättern statt.`,
    folge: [{ t: 'Der Weg zum Zucker', w: 'PFLANZE', s: `
Die Wurzeln saugen Wasser aus dem Boden.
Das Wasser wandert durch den Stängel in die Blätter.
Im Blatt treffen Wasser, Kohlendioxid und Sonnenlicht zusammen.
Das Blattgrün fängt das Sonnenlicht ein.
So entsteht aus Wasser und Kohlendioxid Traubenzucker.
Dabei entsteht auch Sauerstoff, er strömt in die Luft.
Menschen und Tiere atmen den Sauerstoff ein.` }],
    sort: [{ t: 'Was kommt hinein, was entsteht?', g: ['braucht die Pflanze', 'entsteht dabei'], k: `
Wasser|1
Kohlendioxid|1
Sonnenlicht|1
Blattgrün|1
Traubenzucker|2
Sauerstoff|2
Stärke als Vorrat|2
Holz (aus Zucker)|2` }],
    wer: `
Ich bin grün und fange das Sonnenlicht ein. => Chlorophyll
Ohne mich könntest du nicht atmen. Ich entstehe im Blatt. => Sauerstoff
Ich bin süß und die Nahrung der Pflanze. => Traubenzucker
Ich wachse in der Erde und sauge Wasser auf. => Wurzel
Du atmest mich aus, die Pflanze nimmt mich auf. => Kohlendioxid
Ich trage die Blätter und leite das Wasser hinauf. => Stängel`,
    weg: `
Wasser, Kohlendioxid, Sonnenlicht, *Sauerstoff => Sauerstoff entsteht bei der Photosynthese, die anderen braucht die Pflanze dafür.
Wurzel, Stängel, Blatt, *Regen => Der Regen ist kein Teil der Pflanze.
Buche, Alge, Kresse, *Pilz => Pilze haben kein Blattgrün und betreiben keine Photosynthese.
Traubenzucker, Stärke, Holz, *Sand => Sand entsteht nicht aus der Photosynthese.`,
    denk: `
Warum ist der Weidenbaum schwerer geworden, obwohl kaum Erde fehlte? => Er ist aus Wasser und Kohlendioxid gewachsen. Daraus hat er mit Sonnenlicht Zucker und Holz gebaut.
Eine Schale Kresse steht am Fenster, eine im dunklen Kasten. Was passiert nach einer Woche? => Am Fenster bleibt sie grün und kräftig. Im Dunkeln wird sie gelb und schwach, weil das Licht fehlt.
Warum brauchen wir den Wald, auch wenn wir nie Holz verwenden? => Er liefert Sauerstoff, speichert Kohlendioxid, reinigt die Luft und ist Lebensraum für Tiere.
Warum könnten Tiere ohne Pflanzen nicht leben? => Pflanzenfresser fressen Pflanzen, Fleischfresser fressen Pflanzenfresser. Außerdem brauchen alle den Sauerstoff.`,
    geheim: `
WAS ATMEN WIR EIN => Sauerstoff
WO IST DAS BLATTGRUEN => in den Blättern
WAS BRAUCHT DIE PFLANZE ALS ENERGIE => Sonnenlicht`,
    bild: [{ t: 'Was passiert wo?', svg: F.pflanze, l: ['Sonnenlicht', 'Kohlendioxid', 'Sauerstoff', 'Wasser', 'Blatt', 'Stängel', 'Wurzel'], f: `
Was geht in die Pflanze hinein? => Sonnenlicht, Kohlendioxid und Wasser
Was kommt aus dem Blatt heraus? => Sauerstoff` }],
    tun: `
F | Kresse mit und ohne Licht | Kressesamen, 2 Schalen, Watte, Wasser, Schachtel | Lege feuchte Watte in beide Schalen und streu Samen darauf. ; Stelle Schale A ans Fenster und Schale B unter die Schachtel. ; Gieße beide gleich viel und vergleiche nach einer Woche. => Ohne Licht kann die Kresse kein Blattgrün bilden und keinen Zucker herstellen. Sie wird lang, gelb und schwach.
C | Die Blatt-Fabrik | Zeichne das Blatt als Fabrik: Was wird angeliefert? Wer arbeitet darin? Was kommt heraus? => Anlieferung: Wasser, Kohlendioxid ; Energie: Sonnenlicht ; Arbeiter: Blattgrün ; Produkte: Traubenzucker, Sauerstoff
D | In jedem Klassenzimmer sollen viele Pflanzen stehen. | bessere Luft; schöner Raum; man lernt, sich zu kümmern => jemand muss gießen, auch in den Ferien; brauchen Platz am Fenster; manche Kinder sind allergisch`,
    loes: 'BLATT LICHT WASSER PFLANZE'
  });
})();
