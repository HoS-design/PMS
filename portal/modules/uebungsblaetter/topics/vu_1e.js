/* VU 1. Klasse – Epoche 3: Lebensräume, Klima, Landwirtschaft */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-amphibien', title: 'Bedrohte Tiere: Lurche und Kriechtiere', area: 'vu-leben', klassen: [1], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Im Frühling tragen Menschen Kröten in Kübeln über die Straße. **Warum tun sie das?**',
    kann: ['Du kannst Lurche und Kriechtiere vergleichen.', 'Du kannst erklären, warum viele Arten bedroht sind.', 'Du kennst Maßnahmen zum Schutz und weißt, was die Rote Liste ist.'],
    einstieg: 'Froschkonzert vom Tonband (oder aus dem Internet) vorspielen: Welches Tier ist das? Wo hast du es zuletzt gehört?',
    mehr: 'Bei der Krötenwanderung mithelfen (Naturschutzbund) ; einen Steinhaufen für Eidechsen im Schulgarten bauen ; Teich oder Tümpel beobachten',
    info: `
Lurche :: **Froschlurche** (Frösche, Kröten, Unken) haben keinen Schwanz. **Schwanzlurche** (Molche, Salamander) haben einen.
Kriechtiere in Österreich :: **Zauneidechse, Smaragdeidechse, Blindschleiche, Ringelnatter, Kreuzotter.** Die Blindschleiche ist eine Echse ohne Beine.
Giftig oder nicht? :: Nur **zwei Schlangenarten** bei uns sind giftig: Kreuzotter und Hornotter (Sandviper). Schlangen fliehen lieber, als zu beißen.
Winterstarre :: Lurche und Kriechtiere sind **wechselwarm**. Im Winter liegen sie starr in Erdlöchern.
Krötenwanderung :: Im Frühling wandern Kröten zu dem Gewässer, in dem sie **geboren** wurden. Viele sterben auf Straßen.
Die Rote Liste :: Sie zeigt, welche Arten **gefährdet** oder ausgestorben sind. Fast alle Lurche und Kriechtiere Österreichs stehen darauf.
Warum bedroht? :: Tümpel werden zugeschüttet, Wiesen verbaut, **Straßen** zerschneiden Lebensräume, Gifte töten Insekten.
Was hilft? :: **Krötenzäune**, Tunnel, neue Teiche, Steinhaufen, ungemähte Wiesenstreifen. Tiere und Laich nicht mitnehmen!`,
    satz: `
Frösche und Kröten gehören zu den [Lurchen].
Eidechsen und Schlangen gehören zu den [Kriechtieren].
Die Blindschleiche ist eine [Echse] ohne Beine.
Die Haut der Lurche muss immer [feucht] bleiben.
Die Zauneidechse wärmt sich gern in der [Sonne].
Den Winter verbringen Eidechsen in [Winterstarre].
Im Frühling wandern Kröten zu ihrem [Laichgewässer].
Krötenzäune schützen die Tiere vor den [Autos].
Bedrohte Arten stehen auf der [Roten] Liste.
Die [Kreuzotter] ist eine giftige Schlange in Österreich.
Die [Ringelnatter] ist harmlos und kann gut schwimmen.
Froschlaich darf man nicht mit nach Hause [nehmen].`,
    wort: `
Kröte = Froschlurch mit warziger Haut
Molch = Schwanzlurch, der im Frühling im Wasser lebt
Salamander = schwarz-gelber Schwanzlurch im feuchten Wald
Eidechse = flinkes Kriechtier, kann den Schwanz abwerfen
Blindschleiche = Echse ohne Beine, keine Schlange
Ringelnatter = harmlose Schlange mit gelben Flecken am Kopf
Kreuzotter = giftige Schlange mit Zickzackband
Laich = Eier der Frösche und Kröten im Wasser
Winterstarre = Zustand wechselwarmer Tiere in der Kälte
Artenschutz = alles, was bedrohten Tieren und Pflanzen hilft
Tümpel = kleines Gewässer, das austrocknen kann
Biotop = Lebensraum für bestimmte Tiere und Pflanzen
Unke = kleiner Froschlurch mit gelb oder rot geflecktem Bauch
Häutung = Schlangen streifen ihre alte Haut ab`,
    rf: `
+ Die Blindschleiche ist keine Schlange.
+ Viele Kröten kehren zum Gewässer zurück, in dem sie geboren wurden.
+ Eidechsen können ihren Schwanz abwerfen.
+ Lurche atmen auch durch die Haut.
+ Die Ringelnatter ist für Menschen ungefährlich.
- Alle Schlangen in Österreich sind giftig. => Nur zwei Schlangenarten in Österreich sind giftig.
- Lurche haben eine trockene Haut mit Schuppen. => Lurche haben eine feuchte, nackte Haut.
- Auf der Roten Liste stehen Tiere, die rot sind. => Auf der Roten Liste stehen gefährdete Arten.
- Schlangen greifen Menschen gern an. => Schlangen fliehen meistens. Sie beißen nur, wenn sie sich bedroht fühlen.
- Eidechsen spielen im Winter im Schnee. => Eidechsen liegen im Winter in Winterstarre.
- Man soll Kaulquappen im Gurkenglas zu Hause halten. => Lurche und ihr Laich sind geschützt und dürfen nicht mitgenommen werden.`,
    folge: [{ t: 'Ein Krötenjahr', w: 'KRÖTE', s: `
Im Winter liegt die Kröte starr in einem Erdloch.
Im März wird es warm, sie wandert zum Teich.
Im Teich legt sie lange Laichschnüre ab.
Im Sommer verlassen winzige Kröten das Wasser.
Im Herbst sucht sie wieder ein Versteck.` }],
    sort: [{ t: 'Lurch oder Kriechtier?', g: ['Lurch', 'Kriechtier'], k: `
Erdkröte|1
Bergmolch|1
Feuersalamander|1
Laubfrosch|1
feuchte Haut|1
Zauneidechse|2
Ringelnatter|2
Blindschleiche|2
Schildkröte|2
Hornschuppen|2` }, { t: 'Was hilft, was schadet?', g: ['hilft den Tieren', 'schadet den Tieren'], k: `
Krötenzaun|1
neuer Teich|1
Steinhaufen im Garten|1
Hecke pflanzen|1
Wiese spät mähen|1
Tümpel zuschütten|2
neue Straße|2
Insektengift|2
Laich mitnehmen|2
Mähroboter in der Nacht|2` }],
    wer: `
Ich habe keine Beine und bin trotzdem keine Schlange. => Blindschleiche
Werde ich gefangen, lasse ich meinen Schwanz zurück. => Eidechse
Auf meinem Rücken ist ein Zickzackband. Ich bin giftig. => Kreuzotter
Ich trage Schwarz und Gelb und liebe Regen. => Feuersalamander
Im März werde ich in Kübeln über die Straße getragen. => Kröte
Ich bin harmlos und schwimme gut. => Ringelnatter`,
    weg: `
Kröte, Frosch, Unke, *Molch => Der Molch hat einen Schwanz, die anderen sind Froschlurche.
Kreuzotter, Ringelnatter, Hornotter, *Blindschleiche => Die Blindschleiche ist eine Echse, die anderen sind Schlangen.
Krötenzaun, Teich, Hecke, *Parkplatz => Ein Parkplatz zerstört Lebensraum, die anderen helfen.
Eidechse, Schlange, Schildkröte, *Salamander => Der Salamander ist ein Lurch, die anderen sind Kriechtiere.`,
    denk: `
Warum wandern Kröten jedes Jahr über gefährliche Straßen? => Sie wollen zu dem Gewässer zurück, in dem sie geboren wurden. Dort legen sie ihre Eier ab.
Warum schadet es uns Menschen, wenn Lurche verschwinden? => Sie fressen viele Schnecken und Insekten und sind selbst Nahrung für andere. Fehlen sie, gerät die Natur aus dem Gleichgewicht.
Wie könnte ein Schulgarten für Eidechsen aussehen? => Steinhaufen in der Sonne, sandige Stellen, Holzstapel, hohe Wiese, keine Gifte
Du siehst im Wald eine Schlange. Was tust du? => Stehen bleiben, Abstand halten, sie in Ruhe lassen und langsam weitergehen.`,
    geheim: `
WELCHE SCHLANGE IST GIFTIG => Kreuzotter
WOHIN WANDERN DIE KROETEN => zum Laichgewässer (Teich)
WER WIRFT DEN SCHWANZ AB => die Eidechse`,
    bild: [{ t: 'Wer ist mit wem verwandt?', i: 'Dieses Kladogramm zeigt die Verwandtschaft. An jedem Punkt kommt ein neues Merkmal dazu. Ordne die Tiere zu.', svg: () => F.klado(), l: ['Forelle', 'Frosch', 'Eidechse', 'Amsel', 'Katze'], f: `
Welches Merkmal haben alle fünf Tiere? => die Wirbelsäule
Welche drei Tiere sind ganz an das Leben an Land angepasst? => Eidechse, Amsel und Katze` }],
    tun: `
S | Steckbrief für die Rote Liste | Tierart; Lurch oder Kriechtier?; Aussehen; Lebensraum; Warum gefährdet?; So kann man helfen => z. B. Gelbbauchunke; Lurch; klein, Bauch gelb gefleckt; Pfützen und Tümpel; Tümpel verschwinden; kleine Gewässer erhalten
Z | Ein Garten für Eidechsen und Kröten | Zeichne einen Garten von oben, in dem sich beide wohlfühlen. Beschrifte mindestens fünf Dinge. => Teich ; Steinhaufen in der Sonne ; Hecke, Laubhaufen ; hohe Wiese ; Loch im Zaun
T | Die große Wanderung | Erzähle aus der Sicht einer Kröte von ihrer Wanderung im Frühling. => Ich-Form ; Winterstarre, Straße, Zaun, Kübel, Teich ; ein spannender Moment`,
    loes: 'KRÖTE TEICH NATUR FROSCH'
  });

  UB.vu({
    id: 'vu-bevoelkerung', title: 'Wo Menschen leben: Gunst- und Ungunsträume', area: 'vu-leben', klassen: [1], img: 'MiniHoS_Forschen_Globus',
    frage: 'Über 8 Milliarden Menschen leben auf der Erde, aber **nicht überall gleich viele**. Warum wollen so viele an denselben Orten wohnen?',
    kann: ['Du kannst Gunstraum und Ungunstraum erklären.', 'Du kannst beschreiben, wie die Menschen auf der Erde verteilt sind.', 'Du kannst Gründe nennen, warum Menschen wegziehen.'],
    einstieg: 'Die Klasse stellt die Welt dar: 20 Kinder verteilen sich auf „Kontinente“ am Boden (Asien 12, Afrika 4, Amerika 2 bis 3, Europa 2).',
    mehr: 'Umfrage: Woher kommen unsere Großeltern? ; Nachtbild der Erde suchen: Wo ist es hell? ; Gemeinde Dobl: Warum ziehen Leute hierher?',
    info: `
Weltbevölkerung :: Auf der Erde leben über **8 Milliarden** Menschen. Mehr als die Hälfte davon lebt in **Asien**.
Gunstraum :: Hier ist das Leben leicht: **mildes Klima, Wasser, fruchtbarer Boden**, ebenes Land, gute Verkehrswege.
Ungunstraum :: Hier ist es schwer: **zu kalt, zu heiß, zu trocken, zu hoch**, zu nass. Beispiele: Wüste, Hochgebirge, Polargebiet, Regenwald
Dicht und dünn besiedelt :: **Dicht**: viele Menschen auf wenig Fläche, z. B. Flussebenen in Indien. **Dünn**: wenige, z. B. Sahara, Sibirien
Push-Faktoren :: Gründe, die Menschen **wegdrücken**: Krieg, Armut, keine Arbeit, Dürre.
Pull-Faktoren :: Gründe, die Menschen **anziehen**: Arbeit, Sicherheit, Schulen, Ärzte.
In Österreich :: Viele Menschen leben im **Osten**, im **Grazer Becken** und in den großen Tälern. In den Bergen und Randgebieten leben immer weniger.
Peripherie :: So heißt ein Gebiet **weit weg von den Zentren**. Dort gibt es oft weniger Jobs, Geschäfte und Busse.`,
    satz: `
Auf der Erde leben mehr als acht [Milliarden] Menschen.
Die meisten Menschen leben in [Asien].
Ein Gebiet mit mildem Klima und Wasser ist ein [Gunstraum].
Wüsten und Hochgebirge sind [Ungunsträume].
Die Sahara ist sehr [dünn] besiedelt.
Flussebenen haben oft sehr [fruchtbaren] Boden.
Krieg und Armut sind [Push-Faktoren].
Arbeit und Sicherheit sind [Pull-Faktoren].
Ein Gebiet weit weg von den Zentren heißt [Peripherie].
In Österreich leben viele Menschen im [Grazer] Becken.
Wenn Menschen für immer wegziehen, spricht man von [Migration].`,
    wort: `
Gunstraum = Gebiet mit guten Bedingungen zum Leben
Ungunstraum = zu heiß, zu kalt, zu trocken oder zu hoch zum Wohnen
Peripherie = Gebiet am Rand, weit weg von den Zentren
Zentrum = Ort mit vielen Geschäften, Ämtern und Arbeitsplätzen
Migration = Menschen ziehen dauerhaft in ein anderes Gebiet
Flucht = Menschen müssen wegen Krieg oder Gefahr weg
Armut = Das Geld reicht nicht für das Nötigste
Milliarde = tausend Millionen
Siedlung = Gruppe von Häusern, in denen Menschen wohnen
Ebene = flaches Land ohne Berge
Bevölkerung = alle Menschen, die in einem Gebiet leben
Dürre = lange Zeit ohne Regen
Pendler = fährt täglich zur Arbeit in einen anderen Ort
Sibirien = riesiges, sehr kaltes Gebiet in Russland`,
    rf: `
+ In Asien leben mehr Menschen als auf allen anderen Kontinenten zusammen.
+ Wüsten sind sehr dünn besiedelt.
+ Flussebenen sind oft Gunsträume.
+ Krieg ist ein Push-Faktor.
+ In Österreich leben mehr Menschen im Osten als in den Alpen.
- Auf der Erde sind die Menschen gleichmäßig verteilt. => Die Menschen sind sehr ungleich verteilt.
- In Europa leben die meisten Menschen der Erde. => In Asien leben die meisten Menschen der Erde.
- Das Hochgebirge ist ein Gunstraum. => Das Hochgebirge ist ein Ungunstraum.
- Gute Arbeitsplätze sind ein Push-Faktor. => Gute Arbeitsplätze sind ein Pull-Faktor.
- Peripherie bedeutet Stadtzentrum. => Peripherie bedeutet Gebiet am Rand, weit weg vom Zentrum.`,
    folge: [{ t: 'Warum Jonas vom Dorf in die Stadt zieht', w: 'UMZUG', s: `
Im Dorf sperrt die letzte Fabrik zu.
Jonas findet in der Nähe keine Arbeit.
Er liest von einer freien Stelle in Graz.
Er sucht eine Wohnung in der Stadt.
Er packt seine Sachen und übersiedelt.` }],
    sort: [{ t: 'Gunstraum oder Ungunstraum?', g: ['Gunstraum', 'Ungunstraum'], k: `
Flussebene|1
Grazer Becken|1
mildes Klima|1
fruchtbarer Boden|1
Küste mit Hafen|1
Sahara|2
Antarktis|2
Hochgebirge|2
Sibirien|2
Sumpf|2` }, { t: 'Push oder Pull?', g: ['Push (drückt weg)', 'Pull (zieht an)'], k: `
Krieg|1
Dürre|1
keine Arbeit|1
Hunger|1
keine Schule|1
gute Jobs|2
Frieden|2
Ärzte und Spitäler|2
Verwandte dort|2
gute Schulen|2` }],
    wer: `
Bei mir ist es mild, flach und fruchtbar. => Gunstraum
Ich bin riesig, kalt und liege in Russland. => Sibirien
Ich bestehe aus tausend Millionen. => Milliarde
Ich fahre jeden Tag weit zur Arbeit und wieder zurück. => Pendler
Ich liege am Rand, bei mir fährt selten ein Bus. => Peripherie
Ich bin der Kontinent mit den meisten Menschen. => Asien`,
    weg: `
Wüste, Hochgebirge, Polargebiet, *Flussebene => Die Flussebene ist ein Gunstraum, die anderen sind Ungunsträume.
Krieg, Hunger, Dürre, *Arbeitsplatz => Ein Arbeitsplatz zieht an (Pull), die anderen drücken weg (Push).
Wasser, Boden, mildes Klima, *Sandsturm => Ein Sandsturm macht das Leben schwer.
Asien, Afrika, Europa, *Milliarde => Eine Milliarde ist eine Zahl, die anderen sind Kontinente.`,
    denk: `
Warum entstanden viele große Städte an Flüssen und Küsten? => Dort gab es Wasser, fruchtbares Land, Fische und gute Wege für Schiffe und Handel.
Warum leben in den Alpen vor allem Menschen in den Tälern? => In den Tälern ist es flacher und wärmer. Dort ist Platz für Häuser, Straßen und Felder.
Was könnte man tun, damit junge Leute am Land bleiben? => Arbeitsplätze, schnelles Internet, gute Busverbindungen, Schulen, Ärzte, Freizeitangebote
Kann aus einem Ungunstraum ein Gunstraum werden? => Teilweise: durch Bewässerung, Klimaanlagen oder Straßen, zum Beispiel in Dubai. Das kostet aber viel Energie und Wasser.`,
    geheim: `
WO LEBEN DIE MEISTEN MENSCHEN => in Asien
WARUM IST DIE WUESTE FAST LEER => zu heiß und zu trocken
WAS FEHLT OFT AM RAND => z. B. Arbeit, Geschäfte, Busse`,
    daten: [{ t: 'Wenn die Welt 100 Menschen hätte', i: 'So viele von 100 Menschen leben auf jedem Kontinent (gerundet, 2026).', h: () => F.saeulen({ d: [['Asien', 59], ['Afrika', 19], ['Amerika', 13], ['Europa', 9]], max: 60, step: 10, val: true, y: 'Menschen' }), q: `
Auf welchem Kontinent leben die meisten Menschen? => in Asien
Wie viele von 100 Menschen leben in Europa? => 9
Leben in Afrika mehr oder weniger Menschen als in Amerika? => mehr (19 gegenüber 13)
Wie viele leben zusammen in Asien und Afrika? => 78 von 100
Australien und Ozeanien fehlen. Warum wohl? => Dort lebt nicht einmal einer von 100 Menschen.` }],
    tun: `
S | Mein Wohnort | Name; Einwohner (ungefähr); flach oder bergig?; Wo arbeiten die Leute?; Vorteile; Nachteile; Gunstraum? => z. B. Dobl-Zwaring; eigene Recherche; flach, Kainachtal; in Graz und im Ort; eigene Antwort; eigene Antwort; ja, mit Begründung
I | Von dort nach hier | Befrage jemanden, der nach Österreich oder in deinen Ort gezogen ist. Frag freundlich und nur, was die Person erzählen mag. => Woher kommen Sie? ; Warum sind Sie umgezogen? ; Was war am Anfang schwer? ; Was gefällt Ihnen hier?
D | Alle sollen in Städten leben, damit die Natur Platz hat. | kurze Wege; weniger Straßen in der Natur; viele Angebote => Lebensmittel kommen vom Land; in Städten wird es eng und teuer; viele Menschen brauchen Ruhe und Natur`,
    loes: 'MENSCH LEBEN STADT KLIMA'
  });

  UB.vu({
    id: 'vu-klima', title: 'Wetter, Klima, Klimazonen', area: 'vu-leben', klassen: [1], img: 'MiniHoS_Erklaeren_Diagramm',
    frage: 'Heute regnet es. Ist das Wetter oder Klima? Und **warum ist es am Äquator so heiß**, am Nordpol aber eiskalt?',
    kann: ['Du kannst Wetter und Klima unterscheiden.', 'Du kennst die Klimazonen der Erde.', 'Du kannst ein Klimadiagramm lesen.'],
    einstieg: 'Taschenlampe gerade und schräg auf ein Blatt leuchten: Der schräge Lichtfleck ist größer und schwächer. So trifft die Sonne die Pole.',
    mehr: 'Zwei Wochen lang Wetter messen: Temperatur, Regen, Wind ; Wettervorhersage als Video aufnehmen ; Kofferpacken für vier Klimazonen',
    info: `
Wetter :: Zustand der Luft **jetzt an einem Ort**: Sonne, Regen, Wind. Es ändert sich schnell.
Klima :: Durchschnitt des Wetters über **mindestens 30 Jahre**.
Wetterelemente :: **Temperatur** (Thermometer), **Niederschlag** (Regenmesser), **Wind** (Windmesser), **Luftdruck** (Barometer), Bewölkung
Warum verschieden? :: Am Äquator treffen die Sonnenstrahlen **steil** auf, an den Polen **schräg**. Dort verteilt sich die Wärme auf eine größere Fläche.
Tropen :: Rund um den Äquator: immer **heiß**, am Äquator fast täglich Regen, **keine Jahreszeiten** wie bei uns.
Subtropen :: Heiße, trockene Sommer, milde Winter. Hier liegen das **Mittelmeer** und viele **Wüsten**.
Gemäßigte Zone :: **Vier Jahreszeiten**, Regen das ganze Jahr. Hier liegt **Österreich**.
Polare Zone :: Sehr **kalt**, viel Eis. Im Sommer geht die Sonne wochenlang nicht unter, im Winter nicht auf.`,
    satz: `
Der Zustand der Luft an einem bestimmten Tag heißt [Wetter].
Der Durchschnitt über mindestens 30 Jahre heißt [Klima].
Die Temperatur misst man mit dem [Thermometer].
Regen, Schnee und Hagel nennt man [Niederschlag].
Am [Äquator] ist es das ganze Jahr heiß.
Österreich liegt in der [gemäßigten] Zone.
Bei uns gibt es vier [Jahreszeiten].
Das Mittelmeer liegt in den [Subtropen].
Um den Äquator liegen die [Tropen].
An den Polen treffen die Sonnenstrahlen [schräg] auf.
In der Polarzone geht im Sommer die [Sonne] wochenlang nicht unter.
Im Klimadiagramm zeigt die rote Linie die [Temperatur].`,
    wort: `
Wetter = Zustand der Luft an einem Ort zu einer bestimmten Zeit
Klima = Durchschnitt über mindestens 30 Jahre
Niederschlag = Regen, Schnee, Hagel und Graupel
Thermometer = Messgerät für die Temperatur
Barometer = Messgerät für den Luftdruck
Tropen = heiße Zone rund um den Äquator
Subtropen = Zone mit heißen, trockenen Sommern und milden Wintern
Polarzone = kälteste Zone der Erde
Äquator = Linie rund um die Erde, hier steht die Sonne hoch
Klimazone = Gebiet mit ähnlichem Klima rund um die Erde
Jahreszeiten = Frühling, Sommer, Herbst und Winter
Polarnacht = Die Sonne geht wochenlang nicht auf
Gewitter = Blitz, Donner und starker Regen
Monsun = Wind in Asien, der starke Regenfälle bringt
Meteorologe = Fachmann für das Wetter`,
    rf: `
+ Klima ist der Durchschnitt des Wetters über viele Jahre.
+ Österreich liegt in der gemäßigten Zone.
+ In den Tropen gibt es keine Jahreszeiten wie bei uns.
+ Schnee gehört zum Niederschlag.
+ An den Polen treffen die Sonnenstrahlen schräg auf.
- Wetter und Klima bedeuten dasselbe. => Wetter ist kurzfristig, Klima ist der Durchschnitt über mindestens 30 Jahre.
- Am Äquator gibt es viel Schnee. => Am Äquator ist es das ganze Jahr heiß. Schnee liegt dort nur auf sehr hohen Bergen.
- Den Luftdruck misst man mit dem Thermometer. => Den Luftdruck misst man mit dem Barometer.
- Das Mittelmeer liegt in der Polarzone. => Das Mittelmeer liegt in den Subtropen.
- In der Polarzone ist es im Sommer immer finster. => In der Polarzone geht die Sonne im Sommer wochenlang nicht unter.`,
    folge: [{ t: 'So entsteht Regen', w: 'WOLKEN', s: `
Die Sonne erwärmt Meere, Seen und Böden.
Wasser verdunstet und steigt als Wasserdampf auf.
In der Höhe kühlt der Wasserdampf ab.
Es bilden sich winzige Tropfen: eine Wolke.
Die Tropfen stoßen zusammen und werden schwerer.
Sie fallen als Regen, Schnee oder Hagel herunter.` }, { t: 'Klimazonen vom Äquator zum Pol', w: 'ZONE', s: `
Tropen
Subtropen
gemäßigte Zone
Polarzone` }],
    sort: [{ t: 'Wetter oder Klima?', g: ['Wetter', 'Klima'], k: `
Heute regnet es in Graz.|1
Morgen wird es sonnig.|1
Gestern gab es ein Gewitter.|1
Zu Mittag hatte es 28 °C.|1
In der Sahara ist es trocken.|2
Bei uns ist der Juli warm.|2
Am Pol ist es immer kalt.|2
Am Äquator regnet es viel.|2` }, { t: 'Welche Klimazone?', g: ['Tropen', 'gemäßigte Zone', 'Polarzone'], k: `
Regenwald|1
immer heiß|1
Amazonas|1
Affen und Papageien|1
Österreich|2
vier Jahreszeiten|2
Laubwald|2
Schnee nur im Winter|2
Eisbär|3
Grönland|3
Polarnacht|3
Eis das ganze Jahr|3` }],
    wer: `
Ich zeige dir, wie warm es ist. => Thermometer
Ich ändere mich oft jeden Tag. => Wetter
In mir liegt Österreich. => gemäßigte Zone
Bei mir ist es immer heiß, und es regnet fast jeden Tag. => Tropen
Ich dauere Wochen, und die Sonne geht nicht auf. => Polarnacht
Ich erkläre im Fernsehen, ob morgen die Sonne scheint. => Meteorologe`,
    weg: `
Regen, Schnee, Hagel, *Wind => Wind ist kein Niederschlag.
Thermometer, Barometer, Regenmesser, *Mikroskop => Mit dem Mikroskop misst man kein Wetter.
Tropen, Subtropen, Polarzone, *Steiermark => Die Steiermark ist ein Bundesland, keine Klimazone.
Eisbär, Polarfuchs, Robbe, *Papagei => Der Papagei lebt in warmen Gebieten.`,
    denk: `
Warum ist es am Äquator heißer als an den Polen? => Am Äquator treffen die Strahlen steil auf und erwärmen eine kleine Fläche stark. An den Polen verteilen sie sich schräg auf eine große Fläche.
Jemand sagt im Mai: „Es schneit, also gibt es keine Klimaerwärmung.“ Was antwortest du? => Ein Schneetag ist Wetter. Das Klima ist der Durchschnitt über mindestens 30 Jahre.
Warum brauchen Bauern, Piloten und Feuerwehr gute Wetterberichte? => Sie planen Ernte, Flüge und Einsätze. Unwetter können gefährlich werden.
Warum ist es auf dem Berg kälter als im Tal, obwohl man näher bei der Sonne ist? => Die Luft wird vom Boden erwärmt und ist oben dünner. Pro 100 Meter wird es ungefähr ein halbes Grad kälter.`,
    geheim: `
WOMIT MISST MAN DIE TEMPERATUR => mit dem Thermometer
WO IST ES IMMER HEISS => in den Tropen (am Äquator)
IN WELCHER ZONE LEBEN WIR => in der gemäßigten Zone`,
    bild: [{ t: 'Die Klimazonen der Erde', svg: F.zonen, l: ['Tropen', 'Subtropen', 'gemäßigte Zone', 'Polarzone'], f: `
Warum gibt es jede Zone außer den Tropen zweimal? => einmal auf der Nordhalbkugel und einmal auf der Südhalbkugel
In welcher Zone liegt Österreich? => in der gemäßigten Zone` }],
    daten: [{ t: 'Klimadiagramm von Graz', i: 'Die rote Linie zeigt die Temperatur (links), die blauen Säulen den Niederschlag (rechts). Durchschnitt 1991 bis 2020, gerundet.', h: () => F.klima({ name: 'Graz', t0: 10, tr: 40, nm: 160, ns: 40, t: [-1, 1, 5, 10, 14, 19, 20, 19, 15, 10, 5, -1], n: [19, 29, 34, 54, 89, 114, 118, 126, 96, 67, 55, 42] }), q: `
In welchem Monat fällt der meiste Niederschlag? => im August
Welche Monate sind im Durchschnitt unter 0 °C? => Jänner und Dezember
Wie warm ist es im Juli ungefähr? => etwa 20 °C
Regnet es in Graz im Sommer oder im Winter mehr? => im Sommer
Wann würdest du Graz besuchen? Begründe mit dem Diagramm. => eigene Antwort, z. B. im September: noch warm und weniger Regen als im Sommer` }],
    tun: `
F | Steile und schräge Strahlen | Taschenlampe, kariertes Papier, Bleistift | Leuchte gerade von oben auf das Papier und umrande den Lichtfleck. ; Leuchte aus gleicher Entfernung schräg und umrande wieder. ; Zähle die Kästchen in beiden Flecken. => Schräg verteilt sich das gleiche Licht auf mehr Kästchen. Jedes bekommt weniger. So ist es auch an den Polen.
S | Mein Wettertagebuch | Datum; Temperatur am Morgen; Temperatur zu Mittag; Himmel (sonnig, bewölkt); Niederschlag; Wind; Passt es zur Jahreszeit? => eigene Messung; eigene Messung; eigene Messung; eigene Beobachtung; eigene Beobachtung; eigene Beobachtung; Vergleich mit dem Klimadiagramm
T | Wetterbericht | Schreib eine Wettervorhersage für die Steiermark und lies sie wie im Fernsehen vor. => Vormittag, Nachmittag, Nacht ; Temperatur, Wind, Niederschlag ; Tipp für die Kleidung`,
    loes: 'KLIMA WETTER REGEN TROPEN'
  });

  UB.vu({
    id: 'vu-klimawandel', title: 'Klimawandel', area: 'vu-leben', klassen: [1, 4], img: 'MiniHoS_Forschen_Prisma',
    frage: 'Der Pasterze-Gletscher am Großglockner wird jedes Jahr kürzer. **Was passiert mit unserem Klima, und was können wir tun?**',
    kann: ['Du kannst den Treibhauseffekt erklären.', 'Du kennst Ursachen und Folgen des Klimawandels.', 'Du kannst sagen, was du selbst und die Politik tun können.'],
    einstieg: 'Zwei Fotos der Pasterze (früher und heute) vergleichen: Was hat sich verändert? Was könnte der Grund sein?',
    mehr: 'CO₂-Fußabdruck berechnen ; Klima-Versprechen der Klasse auf ein Plakat ; Gespräch mit einem Bauern: Was hat sich verändert?',
    info: `
Der Treibhauseffekt :: Gase in der Luft halten Wärme zurück wie das Glas eines **Glashauses**. Ohne sie wäre es auf der Erde eiskalt.
Das Problem :: Menschen blasen **zu viel Kohlendioxid (CO₂)** in die Luft. Die Erde wird wärmer.
Woher kommt das CO₂? :: Wir verbrennen **Kohle, Erdöl und Erdgas** für Strom, Heizung, Verkehr und Industrie.
Andere Ursachen :: Rinder und Reisfelder erzeugen **Methan**. Wälder werden **gerodet**, sie können dann kein CO₂ mehr speichern.
Folgen weltweit :: Gletscher und Polareis **schmelzen**, der Meeresspiegel steigt, es gibt mehr **Hitze, Dürre und Starkregen**.
Folgen in Österreich :: Hier ist es seit 1900 schon um rund **3 °C** wärmer geworden, stärker als im Weltdurchschnitt.
Landwirtschaft :: Trockenheit, Hagel und neue Schädlinge gefährden die Ernte. Manche Bauern bauen neue Sorten an.
Was hilft? :: **Weniger Energie** verbrauchen, Öffis und Rad, Sonne, Wind und Wasser nutzen, regional essen, Wälder schützen. Auch Politik und Firmen müssen handeln.`,
    satz: `
Gase in der Luft halten die Wärme zurück. Das nennt man [Treibhauseffekt].
Beim Verbrennen von Kohle und Erdöl entsteht [Kohlendioxid].
Dadurch wird es auf der Erde immer [wärmer].
In den Alpen schmelzen die [Gletscher].
Der [Meeresspiegel] steigt und bedroht Küsten.
Rinder erzeugen beim Verdauen das Gas [Methan].
Bäume nehmen CO₂ auf. Darum ist es schlecht, [Wälder] zu roden.
Strom aus Sonne, Wind und Wasser nennt man [erneuerbare] Energie.
Mit [Öffis] und Rad spart man CO₂.
Lange Trockenheit heißt [Dürre].
Lebensmittel aus der Nähe nennt man [regional].`,
    wort: `
Klimawandel = Veränderung des Klimas auf der ganzen Erde
Treibhauseffekt = Gase halten die Wärme auf der Erde zurück
Kohlendioxid = Gas, das beim Verbrennen von Kohle und Öl entsteht
Methan = Treibhausgas, das zum Beispiel Rinder ausstoßen
Gletscher = Eismasse im Gebirge, die langsam fließt
Pasterze = Gletscher am Großglockner, lange der größte in Österreich
Erdöl = Rohstoff für Benzin, Heizöl und Plastik
Windrad = erzeugt Strom aus bewegter Luft
Solarzelle = erzeugt Strom aus Sonnenlicht
Rodung = Fällen von Wäldern, um Platz zu schaffen
Hitzewelle = viele sehr heiße Tage hintereinander
Starkregen = sehr viel Niederschlag in kurzer Zeit
regional = aus der Umgebung
Emission = Ausstoß von Gasen in die Luft`,
    rf: `
+ Ohne Treibhauseffekt wäre es auf der Erde viel zu kalt.
+ Beim Autofahren mit Benzin entsteht CO₂.
+ Gletscher in den Alpen werden kleiner.
+ Wälder speichern Kohlendioxid.
+ Auch die Politik muss etwas gegen den Klimawandel tun.
- Der Klimawandel betrifft Österreich nicht. => In Österreich ist es sogar stärker wärmer geworden als im Weltdurchschnitt.
- Strom aus Kohle ist erneuerbare Energie. => Kohle ist ein fossiler Brennstoff. Erneuerbar sind Sonne, Wind und Wasser.
- Ein kalter Winter beweist, dass es keinen Klimawandel gibt. => Ein Winter ist Wetter. Beim Klima zählt der Durchschnitt über viele Jahre.
- Wenn man Wälder rodet, sinkt der CO₂-Gehalt der Luft. => Wenn man Wälder rodet, steigt der CO₂-Gehalt der Luft.
- Der Meeresspiegel sinkt, weil das Eis schmilzt. => Der Meeresspiegel steigt, weil Eis an Land schmilzt und sich warmes Wasser ausdehnt.`,
    folge: [{ t: 'So wird es auf der Erde wärmer', w: 'WARMES', s: `
Menschen verbrennen Kohle, Erdöl und Erdgas.
Dabei entsteht viel Kohlendioxid.
Das Gas sammelt sich in der Luft.
Es hält mehr Wärme auf der Erde zurück.
Die Luft und die Meere werden wärmer.
Gletscher schmelzen, das Wetter wird extremer.` }],
    sort: [{ t: 'Ursache oder Folge des Klimawandels?', g: ['Ursache', 'Folge'], k: `
Autos mit Benzin|1
Kohlekraftwerke|1
viele Flugreisen|1
Wald abholzen|1
Heizen mit Öl|1
Gletscher schmelzen|2
mehr Hitzewellen|2
Meeresspiegel steigt|2
Dürre|2
Starkregen|2` }, { t: 'Gut oder schlecht für das Klima?', g: ['gut für das Klima', 'schlecht für das Klima'], k: `
Rad fahren|1
Zug statt Flugzeug|1
Handy lange benützen|1
Solarstrom|1
Äpfel aus der Region|1
Licht brennen lassen|2
Erdbeeren im Winter|2
täglich Fleisch|2
kurze Strecken mit dem Auto|2
Wald roden|2` }],
    wer: `
Ich bin aus Eis und werde jedes Jahr kleiner. => Gletscher
Ich drehe mich und mache Strom. => Windrad
Ich bin ein Gas aus dem Auspuff und dem Schornstein. => Kohlendioxid
Ich mache aus Sonnenlicht Strom. => Solarzelle
Ich komme aus dem Bauch der Kuh. => Methan
Aus mir macht man Benzin und Plastik. => Erdöl`,
    weg: `
Sonne, Wind, Wasser, *Kohle => Kohle ist nicht erneuerbar, beim Verbrennen entsteht CO₂.
Zug, Bus, Fahrrad, *Flugzeug => Das Flugzeug verursacht am meisten CO₂.
Dürre, Hitzewelle, Starkregen, *Solarzelle => Die Solarzelle ist eine Lösung, die anderen sind Folgen.
Äpfel, Erdäpfel, Kürbis, *Mango => Die Mango kommt von weit her, die anderen wachsen bei uns.`,
    denk: `
Warum ist es nicht genug, wenn nur einzelne Menschen Strom sparen? => Ein großer Teil des CO₂ kommt von Industrie, Kraftwerken und Verkehr. Es braucht auch Gesetze und Entscheidungen von Politik und Firmen.
Was bedeutet der Klimawandel für Bäuerinnen und Bauern in der Steiermark? => Trockenheit, Hagel und Spätfrost schaden der Ernte. Sie brauchen Bewässerung, Hagelnetze oder andere Sorten.
Warum verursacht ein Apfel aus der Steiermark im Herbst weniger CO₂ als Erdbeeren im Winter? => Er hat einen kurzen Weg und braucht kein beheiztes Glashaus.
Was könnte unsere Schule für das Klima tun? => z. B. mit Rad und Bus kommen, Licht abdrehen, stoßlüften, Müll vermeiden, Solaranlage, Schulgarten`,
    geheim: `
WAS SCHMILZT IN DEN ALPEN => die Gletscher
WELCHES GAS ENTSTEHT BEIM AUTOFAHREN => Kohlendioxid (CO₂)
WAS MACHT STROM AUS WIND => das Windrad`,
    daten: [{ t: 'Wie viel CO₂ entsteht auf 1 Kilometer?', i: 'Ungefähre Werte pro Person, gerundet.', h: () => F.saeulen({ d: [['Fahrrad', 0], ['Bahn|(ÖBB)', 10], ['Bus', 50], ['Auto (Benzin,|1 Person)', 200], ['Flugzeug|(kurze Strecke)', 400]], max: 400, step: 100, val: true, y: 'Gramm CO₂' }), q: `
Womit entsteht am wenigsten CO₂? => mit dem Fahrrad
Wie viel CO₂ entsteht beim Auto auf 10 Kilometern? => 2 000 Gramm = 2 kg
Wie vielmal so viel wie die Bahn verursacht das Auto? => etwa 20-mal so viel
Im Auto sitzen vier Personen statt einer. Wie viel CO₂ entsteht dann pro Person und Kilometer? => etwa 50 Gramm
Warum ist das Ergebnis bei der Bahn so niedrig? => Sie fährt mit Strom aus erneuerbarer Energie, und viele Menschen fahren gemeinsam.` }],
    tun: `
F | Das Glashaus im Glas | 2 Thermometer, 1 großes Glas, Sonne oder Lampe, Uhr | Lege beide Thermometer in die Sonne. ; Stülpe über eines das Glas. ; Lies nach 5, 10 und 15 Minuten beide Temperaturen ab. => Unter dem Glas wird es wärmer, weil die Wärme nicht so leicht entweichen kann. So ähnlich wirken Treibhausgase.
T | Brief an die Zukunft | Schreib einen Brief an ein Kind im Jahr 2075. Erkläre, was ihr heute für das Klima tut und was du dir wünschst. => zwei Folgen des Klimawandels ; drei eigene Ideen ; ein Wunsch
D | Am Freitag kommen alle ohne Auto in die Schule. | weniger CO₂ und Stau; Bewegung ist gesund; gemeinsam macht es Spaß => manche wohnen weit weg; am Land fährt selten ein Bus; bei Schlechtwetter ist es schwierig`,
    loes: 'KLIMA ENERGIE WALD HITZE'
  });

  UB.vu({
    id: 'vu-extrem', title: 'Leben in Eis und Wüste', area: 'vu-leben', klassen: [1], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'Minus 40 Grad oder plus 45 Grad: **Wie können Menschen und Tiere hier überleben?**',
    kann: ['Du kannst Arktis und Antarktis unterscheiden.', 'Du kannst beschreiben, wie Menschen in Polargebiet und Wüste leben.', 'Du kannst Anpassungen von Tieren erklären.'],
    einstieg: 'Zwei Koffer packen: einer für Grönland, einer für die Sahara. Was kommt in beide? (z. B. Sonnenbrille!)',
    mehr: 'Speck-Handschuh: Hand mit Fett im Sackerl in Eiswasser halten ; Film über Inuit oder Tuareg ansehen ; Oase im Schuhkarton bauen',
    info: `
Arktis :: Gebiet um den **Nordpol**: ein gefrorenes Meer, umgeben von Land. Hier leben Eisbären und Menschen, zum Beispiel die **Inuit**.
Antarktis :: Kontinent am **Südpol**, bis zu 4 km dickes Eis. Pinguine leben hier, aber **keine Menschen dauerhaft**.
Leben der Inuit :: Früher jagten sie Robben und Fische und bauten auf der Jagd **Iglus**. Heute wohnen die meisten in festen Häusern und fahren Motorschlitten.
Die Wüste :: Es regnet **fast nie**. Tagsüber ist es sehr heiß, in der Nacht oft kalt. Es gibt **Sand-, Kies- und Felswüsten**.
Oasen :: Orte mit **Wasser** in der Wüste. Hier wachsen Dattelpalmen, Gemüse und Getreide in „Stockwerken“.
Nomaden :: Die **Tuareg** zogen mit Kamelen und Zelten von Ort zu Ort. Heute leben viele in Städten und arbeiten zum Beispiel im Tourismus.
Eisbär :: **Dichtes Fell, dicke Fettschicht**, kleine Ohren, breite Tatzen
Dromedar :: **Höcker mit Fett**, breite Füße, verschließbare Nase. Es kann in kurzer Zeit über 100 Liter trinken.`,
    satz: `
Um den Nordpol liegt die [Arktis].
Der Kontinent am Südpol heißt [Antarktis].
Eisbären leben am [Nordpol].
Pinguine leben auf der [Südhalbkugel].
In der Arktis leben die [Inuit].
Ein Haus aus Schnee heißt [Iglu].
Ein Ort mit Wasser in der Wüste heißt [Oase].
In der Oase wachsen [Dattelpalmen].
Die Tuareg waren [Nomaden] und zogen umher.
Das Dromedar speichert im Höcker [Fett].
In der Wüste ist es in der [Nacht] oft kalt.
Der Eisbär ist durch Fell und eine dicke [Fettschicht] geschützt.`,
    wort: `
Arktis = Gebiet um den Nordpol
Antarktis = eisbedeckter Kontinent am Südpol
Inuit = Volk, das in Grönland und Nordkanada lebt
Iglu = Unterkunft aus Schneeblöcken
Eisbär = größtes Landraubtier, lebt im hohen Norden
Pinguin = Vogel, der nicht fliegt und auf der Südhalbkugel lebt
Wüste = Gebiet, in dem es fast nie regnet
Oase = Ort in der Wüste mit Wasser
Tuareg = Nomadenvolk der Sahara
Dromedar = Kamel mit einem Höcker
Karawane = Zug von Kamelen mit Waren
Düne = Hügel aus Sand, vom Wind geformt
Nomade = zieht mit seinen Tieren von Ort zu Ort
Dattel = süße Frucht der Palme
Packeis = schwimmende Eisschollen auf dem Meer`,
    rf: `
+ Eisbären und Pinguine treffen sich in der Natur nie.
+ Die meisten Wüsten bestehen nicht aus Sand, sondern aus Fels und Kies.
+ Im Höcker speichert das Dromedar Fett.
+ Die Antarktis ist ein Kontinent.
+ In der Wüste kann es in der Nacht sehr kalt werden.
- Pinguine leben am Nordpol. => Pinguine leben auf der Südhalbkugel, zum Beispiel in der Antarktis.
- Die Inuit wohnen heute alle in Iglus. => Die meisten Inuit wohnen heute in festen Häusern.
- Im Höcker des Dromedars ist Wasser. => Im Höcker des Dromedars ist Fett.
- Die Arktis ist ein Kontinent aus Fels. => Die Arktis ist vor allem ein gefrorenes Meer.
- In der Wüste gibt es kein Leben. => In der Wüste leben viele angepasste Tiere, Pflanzen und auch Menschen.`,
    folge: [{ t: 'So baut man ein Iglu', w: 'KUPPEL', s: `
Fester Schnee wird in Blöcke geschnitten.
Die Blöcke werden im Kreis aufgestellt.
Reihe für Reihe wird die Wand nach innen geneigt.
Oben schließt ein letzter Block die Kuppel.
Ritzen werden mit Schnee verstopft.
Ein niedriger Eingang hält die Kälte draußen.` }, { t: 'Mit der Karawane zur Oase', w: 'KAMEL', s: `
Vor Sonnenaufgang werden die Kamele beladen.
In der kühlen Früh zieht die Karawane los.
Zu Mittag rastet sie im Schatten.
Am Abend erreicht sie die Oase.
Menschen und Tiere trinken und ruhen sich aus.` }],
    sort: [{ t: 'Arktis oder Antarktis?', g: ['Arktis (Norden)', 'Antarktis (Süden)'], k: `
Eisbär|1
Inuit|1
Nordpol|1
gefrorenes Meer|1
Grönland|1
Pinguin|2
Südpol|2
Kontinent|2
nur Forschungsstationen|2
dickster Eispanzer der Erde|2` }, { t: 'Angepasst an Eis oder an Wüste?', g: ['Eis', 'Wüste'], k: `
dicke Fettschicht|1
weißes Fell|1
kleine Ohren|1
eng zusammenstehen|1
große Ohren zum Kühlen|2
Höcker mit Fett|2
verschließbare Nase|2
nachts jagen|2` }],
    wer: `
Ich bin weiß, stark und lebe am Nordpol. => Eisbär
Ich watschle im Frack und kann nicht fliegen. => Pinguin
Ich bin aus Schnee und trotzdem warm. => Iglu
Bei mir gibt es Wasser und Palmen mitten im Sand. => Oase
Ich habe einen Höcker und trage Lasten durch die Sahara. => Dromedar
Der Wind baut mich auf und trägt mich weiter. => Düne`,
    weg: `
Eisbär, Robbe, Polarfuchs, *Dromedar => Das Dromedar lebt in der Wüste, die anderen in der Arktis.
Sahara, Gobi, Atacama, *Grönland => Grönland ist eine eisige Insel, die anderen sind Wüsten.
Iglu, Motorschlitten, Robbe, *Dattelpalme => Dattelpalmen wachsen in Oasen, nicht in der Arktis.
Skorpion, Fennek, Kamel, *Pinguin => Der Pinguin lebt nicht in der Wüste Sahara.`,
    denk: `
Warum braucht man in der Arktis und in der Wüste eine Sonnenbrille? => Schnee und Sand werfen das Licht zurück. Das blendet stark und schadet den Augen.
Warum tragen Menschen in der Sahara lange, weite Kleidung? => Sie schützt vor Sonne und Sand. Zwischen Stoff und Haut kann die Luft zirkulieren und kühlen.
Warum ist es in einem Iglu wärmer als draußen? => Schnee enthält viel Luft und hält die Wärme der Menschen drinnen. Der Wind bleibt draußen.
Wie verändert sich das Leben der Inuit durch den Klimawandel? => Das Meereis wird dünner und schmilzt früher. Jagen und Reisen wird gefährlicher.`,
    geheim: `
WO LEBEN PINGUINE => auf der Südhalbkugel (Antarktis)
WAS IST IM HOECKER => Fett
WIE HEISST EIN HAUS AUS SCHNEE => Iglu`,
    daten: [{ t: 'Drei Orte im Vergleich', h: () => T(['', 'Graz', 'Assuan (Ägypten)', 'Wostok (Antarktis)'], [['Juli am Tag', 'etwa 26 °C', 'über 40 °C', 'etwa −63 °C'], ['Jänner am Tag', 'etwa 3 °C', 'etwa 23 °C', 'etwa −28 °C'], ['Niederschlag im Jahr', 'etwa 840 mm', 'fast 0 mm', 'etwa 20 mm'], ['Jahreszeit im Juli', 'Sommer', 'Sommer', 'Winter']], 'even'), q: `
Wo ist es im Juli am heißesten? => in Assuan
Warum ist es in Wostok im Juli kälter als im Jänner? => Wostok liegt auf der Südhalbkugel. Dort ist im Juli Winter.
Wo fällt am wenigsten Niederschlag? => in Assuan
Auch die Antarktis nennt man „Eiswüste“. Warum? => Es fällt nur sehr wenig Niederschlag, fast wie in einer Wüste.` }],
    tun: `
F | Der Speck-Handschuh | Eiswasser, 2 Plastiksackerl, Pflanzenfett oder Margarine, Uhr | Fülle Fett zwischen zwei Sackerl. ; Stecke eine Hand hinein, die andere in ein leeres Sackerl. ; Halte beide Hände in Eiswasser und vergleiche (höchstens 30 Sekunden). => Das Fett leitet die Wärme schlecht. Es schützt die Hand vor der Kälte, so wie die Fettschicht den Eisbären.
S | Ein Tier in Eis oder Wüste | Name; Lebensraum; Nahrung; Schutz vor Kälte oder Hitze; Feinde; Das finde ich erstaunlich => z. B. Fennek (Wüstenfuchs); Sahara; Insekten, Mäuse, Pflanzen; große Ohren geben Wärme ab, nachts aktiv; z. B. Greifvögel; eigene Antwort
T | Funkspruch aus der Station | Du arbeitest in einer Forschungsstation in der Antarktis. Schreib einen Bericht über einen Tag im Juli. => Winter, Polarnacht, sehr kalt ; Arbeit: Eis bohren, Wetter messen ; Was fehlt dir?`,
    loes: 'WÜSTE POLAR KAMEL ROBBE'
  });

  UB.vu({
    id: 'vu-landwirtschaft', title: 'Landwirtschaft in Österreich', area: 'vu-leben', klassen: [1], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Kürbis aus der Weststeiermark, Wein vom Neusiedler See, Milch aus Tirol: **Warum wächst nicht alles überall?**',
    kann: ['Du kennst die Landwirtschaftsregionen Österreichs.', 'Du kannst konventionelle und biologische Landwirtschaft vergleichen.', 'Du weißt, welche Lebensmittel aus deiner Region kommen.'],
    einstieg: 'Einkaufskorb auspacken: Woher kommen Milch, Apfel, Banane, Kernöl? Mit Fäden auf der Karte verbinden.',
    mehr: 'Bauernmarkt besuchen ; Erdäpfel im Kübel ziehen ; Saisonkalender für die Klasse gestalten',
    info: `
Ackerbau :: Braucht **ebenes Land und Wärme**: Weizen, Mais, Zuckerrüben. Vor allem im **Osten** und Südosten.
Viehwirtschaft :: In den **Alpen** ist es steil und kühl. Dort gibt es Wiesen und Almen für **Rinder** und Milch.
Wein und Obst :: Wein wächst in **Niederösterreich, im Burgenland und in der Südsteiermark**. Die Steiermark ist das wichtigste **Apfelland**.
Kürbis :: In der **Weststeiermark und Südoststeiermark** wächst der Ölkürbis. Aus den Kernen macht man **Kernöl**.
Wald :: Fast **die Hälfte** Österreichs ist Wald. Die Steiermark ist das waldreichste Bundesland.
Konventionell :: Mit **Kunstdünger und Pflanzenschutzmitteln** erntet man mehr auf gleicher Fläche. Die Produkte sind billiger.
Biologisch :: **Kein Kunstdünger**, keine chemischen Spritzmittel, mehr Platz für Tiere. In Österreich wird mehr als **ein Viertel** der Fläche biologisch bewirtschaftet.
Graz und das Grazer Becken :: Mildes Klima, ebener Boden. Bekannt sind der **Grazer Krauthäuptel** (Salat), Käferbohnen und Kren.`,
    satz: `
Ackerbau braucht ebenes Land und viel [Wärme].
In den Alpen gibt es viele Wiesen und [Almen].
Aus Kürbiskernen macht man [Kernöl].
Viele Äpfel kommen aus der [Steiermark].
Rund um den Neusiedler See wächst viel [Wein].
Fast die Hälfte Österreichs ist mit [Wald] bedeckt.
Bio-Bauern verwenden keinen [Kunstdünger].
In Österreich sind mehr als ein Viertel der Flächen [biologisch].
Aus Weizen macht man [Mehl].
Aus Zuckerrüben gewinnt man [Zucker].
Obst, das gerade bei uns reif ist, nennt man [saisonal].
Der Krauthäuptel ist ein [Salat] aus dem Grazer Becken.`,
    wort: `
Acker = Feld, auf dem Getreide oder Gemüse wächst
Alm = Bergweide, auf der Rinder den Sommer verbringen
Weizen = Getreide für Mehl und Brot
Mais = hohe Pflanze mit gelben Kolben
Zuckerrübe = Pflanze, aus der man Zucker gewinnt
Kernöl = dunkelgrüne Spezialität aus der Steiermark
Weinbau = braucht viel Sonne und milde Lagen
Dünger = Nährstoffe für die Pflanzen
Biobauer = arbeitet ohne Kunstdünger und chemische Spritzmittel
Ernte = Das reife Getreide oder Obst wird eingebracht
Traktor = Zugmaschine am Bauernhof
Saison = Zeit, in der ein Obst oder Gemüse bei uns reif ist
Förster = kümmert sich um den Wald
Fruchtfolge = jedes Jahr wächst etwas anderes auf dem Feld
Käferbohne = große, gefleckte Hülsenfrucht aus der Steiermark`,
    rf: `
+ In den Alpen gibt es vor allem Viehwirtschaft.
+ Steirisches Kernöl macht man aus Kürbiskernen.
+ Die Steiermark hat viel Wald.
+ Bio-Produkte sind meistens teurer.
+ Fruchtfolge hält den Boden gesund.
- Weizen wächst am besten im Hochgebirge. => Weizen wächst am besten im flachen, warmen Osten.
- Bananen wachsen in der Oststeiermark auf Feldern. => Bananen wachsen in den Tropen. In der Oststeiermark wachsen viele Äpfel.
- Bio-Bauern verwenden besonders viel Kunstdünger. => Bio-Bauern verwenden keinen Kunstdünger, sondern z. B. Mist und Kompost.
- In Österreich gibt es keinen Weinbau. => Wein wächst zum Beispiel in Niederösterreich, im Burgenland und in der Steiermark.
- Erdbeeren haben bei uns im Jänner Saison. => Erdbeeren haben bei uns im Frühsommer Saison (Mai bis Juli).`,
    folge: [{ t: 'Vom Korn zum Brot', w: 'WEIZEN', s: `
Im Herbst sät der Bauer den Weizen.
Im Frühling wachsen die Halme.
Im Juli erntet der Mähdrescher das Getreide.
Die Mühle mahlt die Körner zu Mehl.
Die Bäckerin knetet Mehl, Wasser und Germ zu Teig.
Das Brot wird gebacken und verkauft.` }, { t: 'Vom Kürbis zum Kernöl', w: 'KERNE', s: `
Im Herbst werden die Kürbisse geerntet.
Eine Maschine holt die Kerne heraus.
Die Kerne werden gewaschen und getrocknet.
In der Ölmühle werden sie gemahlen und geröstet.
Beim Pressen fließt das dunkelgrüne Öl heraus.` }],
    sort: [{ t: 'Wo gibt es das vor allem?', g: ['Alpen', 'flacher Osten', 'Steiermark (Süden)'], k: `
Milchkühe auf der Alm|1
Bergwiesen|1
Heuernte am Hang|1
Bergkäse|1
Weizen|2
Zuckerrüben|2
große Felder|2
Marillen aus der Wachau|2
Ölkürbis|3
Äpfel|3
Käferbohnen|3
Krauthäuptel|3` }, { t: 'Konventionell oder biologisch?', g: ['konventionell', 'biologisch'], k: `
Kunstdünger|1
chemische Spritzmittel|1
mehr Ertrag pro Feld|1
billiger im Geschäft|1
Mist und Kompost|2
Unkraut mechanisch entfernen|2
mehr Platz für Tiere|2
Fruchtfolge ist Pflicht|2` }],
    wer: `
Ich bin dunkelgrün und komme auf den Salat. => Kernöl
Im Sommer bin ich voller Kühe, im Winter liegt Schnee auf mir. => Alm
Aus mir wird Mehl für dein Brot. => Weizen
Ich ziehe den Pflug über den Acker. => Traktor
Aus mir macht man Zucker. => Zuckerrübe
Ich passe auf den Wald auf. => Förster`,
    weg: `
Weizen, Roggen, Gerste, *Kürbis => Der Kürbis ist kein Getreide.
Äpfel, Marillen, Birnen, *Bananen => Bananen wachsen nicht in Österreich im Freien.
Mist, Kompost, Fruchtfolge, *Kunstdünger => Kunstdünger ist in der Bio-Landwirtschaft verboten.
Kernöl, Käferbohnen, Krauthäuptel, *Olivenöl => Olivenöl kommt vom Mittelmeer, die anderen aus der Steiermark.`,
    denk: `
Warum gibt es in den Alpen wenig Ackerbau? => Es ist steil, kühl und der Boden ist dünn. Maschinen können dort schwer fahren. Gras wächst aber gut.
Was spricht für Lebensmittel aus der Region? => kurze Wege, frisch, weniger CO₂, Arbeitsplätze in der Nähe, man weiß, woher sie kommen
Warum steigen nicht alle Bauern auf Bio um? => Bio macht mehr Arbeit und bringt weniger Ertrag. Es lohnt sich nur, wenn die Menschen mehr dafür bezahlen.
Immer weniger Höfe werden immer größer. Welche Folgen hat das? => Weniger Bauernfamilien, mehr Maschinen, größere Felder. Steile Wiesen wachsen zu, die Landschaft verändert sich.`,
    geheim: `
WAS MACHT MAN AUS KUERBISKERNEN => Kernöl
WO VERBRINGEN KUEHE DEN SOMMER => auf der Alm
WORAUS MACHT MAN MEHL => aus Getreide (Weizen)`,
    bild: [{ t: 'Was wächst wo in Österreich?', svg: () => F.atland(), l: ['Milchvieh und Almen', 'Weizen und Zuckerrüben', 'Wein', 'Äpfel', 'Ölkürbis', 'Wald'], f: `
In welchen Bundesländern gibt es viele Almen? => z. B. Tirol, Vorarlberg, Salzburg, Kärnten, Steiermark
Warum liegt das Weizengebiet im Osten? => Dort ist es flach und warm.` }],
    tun: `
S | Produkt aus meiner Region | Name; Woher?; Wann ist Saison?; Wie wird es angebaut oder gemacht?; Was kocht man damit?; Wo kann man es kaufen? => z. B. Käferbohnen; Weststeiermark und Südoststeiermark; Ernte im Herbst; ranken an Stangen oder am Mais hinauf; Käferbohnensalat mit Kernöl; Bauernmarkt, Hofladen
F | Bohnen beim Wachsen zusehen | Käferbohnen, Glas, Küchenrolle, Wasser | Stelle feuchte Küchenrolle in ein Glas und stecke Bohnen zwischen Glas und Papier. ; Halte das Papier feucht. ; Zeichne jeden zweiten Tag, was du siehst. => Zuerst kommt die Wurzel, dann der Stängel mit den Blättern. Die Nährstoffe stecken in der Bohne selbst.
D | In der Schule soll es nur noch Obst geben, das gerade bei uns Saison hat. | frisch und kurze Wege; hilft den Bauern in der Region; gut für das Klima => im Winter wenig Auswahl; viele mögen Bananen und Mandarinen; Abwechslung ist gesund`,
    loes: 'ERNTE KÜRBIS BAUER WEIZEN'
  });
})();
