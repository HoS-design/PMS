/* VU 3. Klasse – Habsburger, Österreichs Landschaften, Wiese und Wasser */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-mariatheresia', title: 'Maria Theresia und Joseph II.', area: 'vu-oesterreich', klassen: [3], img: 'MiniHoS_Erklaeren_Tafel-Idee',
    frage: 'Dass du heute in der Schule sitzt, hat auch mit einer Frau zu tun, die 16 Kinder hatte und ein Reich regierte. **Wer war Maria Theresia?**',
    kann: ['Du kannst erklären, warum Maria Theresia um ihr Erbe kämpfen musste.', 'Du kennst ihre wichtigsten Reformen.', 'Du kannst die Reformen Josephs II. beschreiben und beurteilen.'],
    einstieg: 'Stundenplan 1774: beten, lesen, schreiben, rechnen. Was fehlt? Was ist geblieben?',
    mehr: 'Schloss Schönbrunn virtuell besuchen ; Erste Hausnummer im Ort suchen ; Stammbaum mit den 16 Kindern: Wer wurde wohin verheiratet?',
    info: `
Eine Frau erbt :: Kaiser Karl VI. hatte keinen Sohn. Die **Pragmatische Sanktion** (1713) erlaubte auch Töchtern das Erbe.
Krieg um das Erbe :: **1740** wird Maria Theresia mit 23 Jahren Herrscherin. Friedrich II. von **Preußen** nimmt ihr **Schlesien** weg.
Titel :: Sie war Erzherzogin von Österreich, **Königin von Ungarn und Böhmen**. Kaiser wurde 1745 ihr Mann **Franz Stephan**.
Schule :: **1774**: Alle Kinder von **6 bis 12 Jahren** sollen unterrichtet werden, Mädchen und Buben.
Weitere Reformen :: Auch **Adel und Kirche zahlen Steuern**. Volkszählung, Hausnummern, besseres Heer, 1776 Ende der **Folter**
Heiratspolitik :: Sie hatte **16 Kinder**. Viele wurden aus politischen Gründen verheiratet, z. B. Marie Antoinette nach Frankreich.
Joseph II. (1780–1790) :: „Alles für das Volk, nichts durch das Volk.“ **1781**: Ende der **Leibeigenschaft** und **Toleranzpatent** für Evangelische und Orthodoxe.
Zu viel, zu schnell :: Joseph gründete Spitäler und Schulen, löste aber viele **Klöster** auf. Er regelte sogar die Begräbnisse. Viele Reformen musste er zurücknehmen.`,
    satz: `
Maria Theresia wurde im Jahr [1740] Herrscherin.
Ihr Vater war Kaiser [Karl] VI.
Friedrich II. war König von [Preußen].
Er nahm ihr das reiche Land [Schlesien] weg.
Ihr Mann hieß Franz [Stephan].
Seit 1774 gibt es bei uns die [Unterrichtspflicht].
Auch der [Adel] musste nun Steuern zahlen.
Im Jahr 1776 wurde die [Folter] abgeschafft.
Maria Theresia hatte [16] Kinder.
Ihr Sohn und Nachfolger hieß [Joseph] II.
Er beendete 1781 die [Leibeigenschaft] der Bauern.
Das Toleranzpatent erlaubte den Evangelischen ihren [Gottesdienst].
Joseph II. ließ viele [Klöster] auflösen.`,
    wort: `
Reform = Verbesserung durch neue Gesetze
Schlesien = reiches Land, das an Preußen verloren ging
Preußen = Königreich von Friedrich II.
Folter = Schmerzen zufügen, um ein Geständnis zu erzwingen
Schönbrunn = Sommerschloss der Habsburger in Wien
Toleranz = andere Meinungen und Religionen gelten lassen
Leibeigener = Bauer, der ohne Erlaubnis nicht wegziehen oder heiraten durfte
Volkszählung = Der Staat erfasst, wie viele Menschen wo leben
Hausnummer = half dem Staat, Soldaten und Steuerzahler zu finden
Kloster = Joseph II. löste viele davon auf
Erbfolge = Regel, wer nach dem Tod des Herrschers regiert
Hofburg = Residenz der Habsburger im Zentrum von Wien
Spital = Krankenhaus, Joseph II. gründete ein großes in Wien
Steuern = Abgaben, die nun auch der Adel zahlen musste`,
    rf: `
+ Maria Theresia war Königin von Ungarn.
+ Sie führte 1774 eine Schulordnung für alle Kinder ein.
+ Marie Antoinette war ihre Tochter.
+ Joseph II. schaffte die Leibeigenschaft ab.
+ Die Hausnummern halfen dem Staat, Soldaten zu finden.
- Maria Theresia wurde vom Volk zur Kaiserin gewählt. => Sie erbte ihre Länder. Kaiser war ihr Mann Franz Stephan, darum nannte man sie Kaiserin.
- Seit 1774 mussten nur Buben lernen. => Die Schulordnung galt für Mädchen und Buben.
- Friedrich II. von Preußen war ihr Verbündeter. => Friedrich II. war ihr Gegner und nahm ihr Schlesien weg.
- Joseph II. war der Bruder von Maria Theresia. => Joseph II. war ihr Sohn.
- Alle Reformen Josephs II. blieben für immer gültig. => Viele Reformen musste er wieder zurücknehmen.`,
    folge: [{ t: 'Maria Theresias Leben', w: 'KAISER', s: `
1717: Geburt in Wien
1736: Hochzeit mit Franz Stephan von Lothringen
1740: Sie tritt das Erbe ihres Vaters an.
1745: Ihr Mann wird Kaiser.
1774: Schulordnung für alle Kinder
1780: Tod, Joseph II. regiert allein.` }],
    sort: [{ t: 'Wer war es?', g: ['Maria Theresia', 'Joseph II.'], k: `
Schulordnung 1774|1
Verbot der Folter|1
Volkszählung und Hausnummern|1
Steuern auch für den Adel|1
Krieg um Schlesien|1
Ende der Leibeigenschaft|2
Toleranzpatent|2
Auflösung vieler Klöster|2
Allgemeines Krankenhaus in Wien|2
Regeln für Begräbnisse|2` }, { t: 'Wem nützte die Reform vor allem?', g: ['dem Staat', 'den Menschen'], k: `
Volkszählung|1
stehendes Heer|1
Steuern vom Adel|1
Hausnummern|1
Ende der Folter|2
Ende der Leibeigenschaft|2
Toleranzpatent|2
neue Spitäler|2` }],
    wer: `
Ich erbte mit 23 Jahren ein riesiges Reich. => Maria Theresia
Ich spielte Flöte und nahm ihr Schlesien weg. => Friedrich II.
Ich wurde Kaiser, aber meine Frau regierte. => Franz Stephan
Ich ging nach Frankreich und starb unter der Guillotine. => Marie Antoinette
Ich wollte alles auf einmal ändern. => Joseph II.
Ich bin gelb und habe über tausend Räume. => Schloss Schönbrunn`,
    weg: `
Schule, Steuern, Heer, *Eisenbahn => Die ersten Eisenbahnen fuhren erst rund 50 Jahre nach ihrem Tod.
Joseph, Leopold, Marie Antoinette, *Napoleon => Napoleon war kein Kind Maria Theresias.
Ungarn, Böhmen, Österreich, *England => England gehörte nicht zu ihrem Reich.
Toleranzpatent, Spitäler, Bauernbefreiung, *Kreuzzug => Kreuzzüge gab es im Mittelalter.`,
    denk: `
Warum wollte Maria Theresia, dass alle Kinder lesen und rechnen lernen? => Der Staat brauchte tüchtige Handwerker, Beamte und Soldaten. Für viele Kinder war es zugleich eine Chance.
„Alles für das Volk, nichts durch das Volk“: Was meinte Joseph II.? => Er wollte das Leben der Menschen verbessern, aber allein entscheiden. Mitreden durften sie nicht.
Warum schickten viele Bauern ihre Kinder trotzdem nicht in die Schule? => Die Kinder mussten auf dem Feld und im Stall arbeiten. Außerdem war der Schulweg oft weit.
Maria Theresia verheiratete ihre Kinder aus politischen Gründen. Was denkst du darüber? => Für den Staat: Bündnisse und Frieden. Für die Kinder: kein Mitspracherecht, oft unglücklich. Eigene Meinung mit Grund.`,
    geheim: `
WIE VIELE KINDER HATTE SIE => 16
WAS BEGANN IM JAHR 1774 => die Schulpflicht (Unterrichtspflicht)
WER NAHM IHR SCHLESIEN WEG => Friedrich II. von Preußen`,
    zeit: `
1713 | 1713 = Die Pragmatische Sanktion regelt das Erbe.
1740 | 1740 = Maria Theresia wird Herrscherin.
1745 | 1745 = Franz Stephan wird Kaiser.
1774 | 1774 = Schulordnung für alle Kinder
1776 | 1776 = Die Folter wird abgeschafft.
1781 | 1781 = Toleranzpatent und Ende der Leibeigenschaft
1790 | 1790 = Joseph II. stirbt.`,
    tun: `
T | Mein erster Schultag 1775 | Du bist ein Bauernkind und gehst zum ersten Mal in die Schule. Erzähle. => 60 bis 100 Kinder in einem Raum ; Lehrer streng, Rute ; Lesen aus dem Katechismus ; Arbeit am Hof wartet
S | Maria Theresia | Geboren; Eltern; Mann; Kinder; Gegner; Wichtigste Reformen; Gestorben; Mein Urteil => 1717 in Wien; Karl VI. und Elisabeth Christine; Franz Stephan von Lothringen; 16; Friedrich II. von Preußen; Schule, Steuern, Heer, Ende der Folter; 1780; eigene Meinung
I | Interview mit Joseph II. | Du darfst dem Kaiser vier Fragen stellen. => Warum haben Sie so viele Klöster aufgelöst? ; Wie geht es den Bauern jetzt? ; Warum reisen Sie ohne großen Hofstaat durchs Land? ; Was würden Sie heute anders machen?`,
    loes: 'SCHULE REFORM SCHLOSS KRONE'
  });

  UB.vu({
    id: 'vu-monarchie', title: 'Österreich-Ungarn um 1900', area: 'vu-oesterreich', klassen: [3, 4], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Ein Kaiser, über 50 Millionen Menschen, mehr als zehn Sprachen. **Kann so ein Staat funktionieren?**',
    kann: ['Du kannst Österreich-Ungarn als Vielvölkerstaat beschreiben.', 'Du kennst Franz Joseph I. und Elisabeth.', 'Du kannst erklären, welche Probleme zum Zerfall führten.'],
    einstieg: 'Wiener Familiennamen aus dem Telefonbuch: Novak, Horvath, Dworak, Kowalski. Woher kommen sie?',
    mehr: 'Speisekarte der Monarchie: Gulasch, Palatschinken, Strudel, Powidl ; Musik von Johann Strauss ; Alte Ansichtskarten von Graz um 1900 mit heute vergleichen',
    info: `
Der Ausgleich 1867 :: Das Kaisertum wird geteilt: **Österreich** und **Ungarn** sind zwei Staaten mit einem gemeinsamen Herrscher (**k. u. k.** = kaiserlich und königlich).
Gemeinsam :: Kaiser, **Heer, Außenpolitik** und das Geld dafür. Sonst hatte jeder Teil eigene Gesetze.
Vielvölkerstaat :: **1910** lebten hier rund **51 Millionen** Menschen: Deutsche, Ungarn, Tschechen, Polen, Kroaten, Serben, Ukrainer, Rumänen, Slowaken, Slowenen, Italiener.
Kaiser Franz Joseph I. :: Er regierte **68 Jahre** (1848–1916), stand um vier Uhr auf und arbeitete viel.
Elisabeth („Sisi“) :: Sie fühlte sich am Hof eingesperrt und reiste viel. **1898** wurde sie in Genf ermordet. Ihr Sohn Rudolf war 1889 gestorben.
Wien um 1900 :: Rund **2 Millionen** Einwohner. Ringstraße, Musik, Kunst (Klimt), Medizin, Sigmund Freud. Aber auch **Wohnungsnot** und Armut.
Streit der Völker :: Viele Völker wollten **gleiche Rechte** oder einen eigenen Staat. Das nennt man **Nationalismus**.
Das Ende :: **1914** wird Thronfolger Franz Ferdinand in Sarajevo ermordet, der Erste Weltkrieg beginnt. **1918** zerfällt die Monarchie.`,
    satz: `
Im Jahr [1867] wurde das Reich in zwei Teile geteilt.
Die beiden Teile hießen Österreich und [Ungarn].
Die Abkürzung k. u. k. bedeutet kaiserlich und [königlich].
Der Kaiser hieß Franz [Joseph] I.
Er regierte [68] Jahre lang.
Seine Frau Elisabeth ist als [Sisi] bekannt.
Österreich-Ungarn war ein [Vielvölkerstaat].
Die Hauptstadt des Reiches war [Wien].
Dort baute man um die Innenstadt die prächtige [Ringstraße].
Viele Völker wollten einen eigenen [Staat].
Der Thronfolger Franz Ferdinand wurde in [Sarajevo] ermordet.
Die Monarchie zerfiel im Jahr [1918].`,
    wort: `
Monarchie = Staat mit einem Kaiser oder König
Ausgleich = Vertrag von 1867 zwischen Österreich und Ungarn
Thronfolger = Person, die nach dem Herrscher regieren soll
Nationalismus = Das eigene Volk gilt als wichtiger oder besser als andere
Sarajevo = Stadt in Bosnien, Ort des Attentats von 1914
Böhmen = Land der Tschechen mit der Hauptstadt Prag
Galizien = armes Land im Nordosten, heute Polen und Ukraine
Budapest = Hauptstadt des ungarischen Teils
Triest = wichtigster Hafen der Monarchie
Ziegelböhmen = tschechische Arbeiter in den Ziegelwerken bei Wien
Walzer = Tanz, der durch Johann Strauss berühmt wurde
Kaffeehaus = Treffpunkt für Künstler und Zeitungsleser
Attentat = Mordanschlag auf eine wichtige Person
Republik = Staatsform Österreichs seit 1918`,
    rf: `
+ In Österreich-Ungarn sprach man mehr als zehn Sprachen.
+ Franz Joseph wurde mit 18 Jahren Kaiser.
+ Tschechien gehörte früher zu Österreich-Ungarn.
+ Triest war der wichtigste Hafen.
+ Viele Menschen zogen aus Böhmen und Mähren nach Wien.
- Deutsch war die Muttersprache fast aller Menschen im Reich. => Nur etwa 23 von 100 Menschen sprachen Deutsch.
- Österreich und Ungarn hatten zwei verschiedene Kaiser. => Franz Joseph war Kaiser von Österreich und zugleich König von Ungarn.
- In Wien ging es um 1900 allen gut. => Viele Arbeiterfamilien lebten in Armut und in überfüllten Wohnungen.
- Kaiserin Elisabeth lebte am liebsten in Wien. => Sie fühlte sich am Hof eingesperrt und reiste viel.
- Die Monarchie endete mit dem Tod Franz Josephs. => Er starb 1916. Danach regierte Karl I. bis 1918.`,
    folge: [{ t: 'Franz Joseph I.', w: 'SCHLOSS', s: `
1830: Geburt in Schönbrunn
1848: Mit 18 Jahren wird er Kaiser.
1854: Hochzeit mit Elisabeth von Bayern
1867: Krönung zum König von Ungarn
1889: Tod des Kronprinzen Rudolf
1898: Ermordung Elisabeths in Genf
1916: Franz Joseph stirbt mitten im Krieg.` }],
    sort: [{ t: 'Glanz oder Schatten?', g: ['Glanz der Monarchie', 'Schattenseite'], k: `
Ringstraße|1
Walzer und Oper|1
berühmte Ärzte|1
Bahnen in alle Länder|1
Kunst von Gustav Klimt|1
Bettgeher ohne Wohnung|2
Streit der Völker|2
Frauen ohne Wahlrecht|2
Armut in Galizien|2
Kinderarbeit|2` }, { t: 'Was war gemeinsam, was getrennt?', g: ['gemeinsam', 'in jedem Teil eigen'], k: `
Herrscher|1
Außenpolitik|1
Heer|1
Finanzen für das Heer|1
Parlament|2
Schulgesetze|2
Regierung für das Innere|2
Gerichte|2` }],
    wer: `
Ich regierte 68 Jahre und stand um vier Uhr auf. => Franz Joseph I.
Ich hatte knöchellanges Haar und schrieb Gedichte. => Kaiserin Elisabeth
Durch meinen Tod begann der Erste Weltkrieg. => Franz Ferdinand
Ich malte Bilder mit viel Gold. => Gustav Klimt
Ich bin eine breite Prachtstraße in Wien. => Ringstraße
Mit mir fuhr man von Wien nach Triest ans Meer. => Südbahn`,
    weg: `
Prag, Budapest, Triest, *Paris => Paris gehörte nie zu Österreich-Ungarn.
Gulasch, Palatschinken, Strudel, *Pizza => Die Pizza kommt aus Neapel, und Neapel gehörte nicht zu Österreich-Ungarn.
Klimt, Freud, Strauss, *Mozart => Mozart lebte hundert Jahre früher.
Tschechen, Polen, Slowaken, *Schweden => Schweden gehörten nicht zu den Völkern des Reiches.`,
    denk: `
Welche Vorteile hatte so ein großes Reich? => ein großer gemeinsamer Markt ohne Grenzen, Bahnlinien, Austausch von Kultur und Essen, gemeinsamer Schutz
Warum waren viele Tschechen unzufrieden? => Ungarn hatte 1867 eigene Rechte bekommen, die Tschechen nicht. Sie wollten Gleichberechtigung ihrer Sprache und Mitbestimmung.
Kann man Österreich-Ungarn mit der EU vergleichen? => Gleich: viele Sprachen, gemeinsamer Markt. Anders: In der EU sind die Staaten freiwillig dabei, es gibt keinen Kaiser, und alle Länder sind gleichberechtigt.
Woran erkennt man heute noch, dass Wien eine Vielvölkerstadt war? => an Familiennamen, an Speisen, an Wörtern im Dialekt und an Straßennamen`,
    geheim: `
WIE LANGE REGIERTE ER => 68 Jahre
WAS GESCHAH IN SARAJEVO => das Attentat auf Franz Ferdinand
WELCHER HAFEN GEHOERTE DAZU => Triest`,
    daten: [{ t: 'Wenn Österreich-Ungarn 100 Menschen gehabt hätte', i: 'So viele von 100 Menschen gaben 1910 diese Sprache an (gerundet).', h: () => F.saeulen({ d: [['Deutsch', 23], ['Unga-|risch', 20], ['Tsche-|chisch', 13], ['Pol-|nisch', 10], ['Serbo-|kroatisch', 8], ['Ukrai-|nisch', 8], ['Rumä-|nisch', 6], ['andere', 12]], max: 25, step: 5, val: true, y: 'Menschen' }), q: `
Welche Sprache wurde am häufigsten genannt? => Deutsch (23 von 100)
Wie viele von 100 Menschen sprachen nicht Deutsch? => 77
Welche zwei Gruppen waren am größten? => Deutsch und Ungarisch
Hatte eine Gruppe die Mehrheit (mehr als 50)? Was bedeutet das für den Staat? => Nein. Alle mussten miteinander auskommen, und keine Gruppe konnte allein bestimmen, ohne dass sich andere benachteiligt fühlten.` }],
    zeit: `
1848 | 1848 = Franz Joseph wird Kaiser.
1867 | 1867 = Ausgleich mit Ungarn
1873 | 1873 = Weltausstellung in Wien
1889 | 1889 = Tod von Kronprinz Rudolf
1898 | 1898 = Elisabeth wird ermordet.
1907 | 1907 = In Österreich dürfen alle Männer wählen.
1914 | 1914 = Attentat von Sarajevo, Kriegsbeginn
1918 | 1918 = Ende der Monarchie`,
    bild: [{ t: 'Welche heutigen Staaten gehörten dazu?', i: 'Die Länder 1 bis 6 lagen ganz in Österreich-Ungarn, die Länder 7 bis 10 nur zum Teil.', svg: () => F.eu(['Ungarn', 'Tschechien', 'Slowakei', 'Slowenien', 'Kroatien', 'Bosnien und Herzegowina', 'Polen', 'Ukraine', 'Rumänien', 'Italien'], { view: [76, 76, 78, 50], k: 2 }), l: ['Ungarn', 'Tschechien', 'Slowakei', 'Slowenien', 'Kroatien', 'Bosnien-Herzegowina', 'Polen (Teil)', 'Ukraine (Teil)', 'Rumänien (Teil)', 'Italien (Teil)'], f: `
Welches Land auf der Karte ist besonders gefärbt? => das heutige Österreich
Über welche Länder hatte das Reich Zugang zum Meer? => über Teile des heutigen Italien, Slowenien und Kroatien` }],
    tun: `
T | Ein Tag in Wien um 1900 | Wähle eine Person (Dienstmädchen aus Böhmen, Ziegelarbeiter, Tochter aus reichem Haus) und erzähle ihren Tag. => Wohnung, Arbeit, Essen und Sprache passen zur Person ; Unterschied zwischen Arm und Reich wird sichtbar
S | Ein Land der Monarchie | Name damals; Heute; Hauptstadt; Sprachen; Das kam von dort; Berühmte Person => z. B. Böhmen; Teil von Tschechien; Prag; Tschechisch und Deutsch; Glas, Bier, Kohle; z. B. Franz Kafka
D | Ein Staat mit vielen Völkern ist stärker als ein Staat mit nur einem Volk. | Austausch von Ideen; großer Markt; mehr Talente => Streit um Sprache und Rechte; Entscheidungen dauern lange; manche fühlen sich benachteiligt`,
    loes: 'KAISER WALZER VÖLKER REICH'
  });

  UB.vu({
    id: 'vu-grosslandschaften', title: 'Österreichs Großlandschaften und Höhenstufen', area: 'vu-oesterreich', klassen: [3], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'In der Früh im Weingarten, zu Mittag im Schnee: **Warum ist Österreich auf so kleinem Raum so verschieden?**',
    kann: ['Du findest die Großlandschaften Österreichs auf der Karte.', 'Du kannst die Landschaften beschreiben und vergleichen.', 'Du kannst die Höhenstufen der Alpen mit typischen Pflanzen nennen.'],
    einstieg: 'Fünf Landschaftsfotos im Raum aufhängen: Stell dich dorthin, wo du am liebsten wohnen würdest. Begründe.',
    mehr: 'Schichtenmodell eines Berges aus Karton bauen ; Lehrausgang: Höhenstufen am Schöckl ; Steckbriefe der Bundesländer verbinden',
    info: `
Alpen :: Größte Landschaft, rund **63 %** der Fläche. Hochgebirge, Almen, Täler. Höchster Berg: **Großglockner (3 798 m)**
Granit- und Gneishochland :: Mühlviertel und Waldviertel. **Uraltes, abgetragenes** Gebirge mit sanften Kuppen. Rau und kühl
Alpen- und Karpatenvorland :: Hügelig und **fruchtbar**, nördlich der Alpen bis ins Weinviertel. Viel Ackerbau
Wiener Becken :: Eben, dicht besiedelt, viel **Industrie und Verkehr**
Vorland im Osten und Südosten :: Zum Teil sehr flach, z. B. der Seewinkel am **Neusiedler See**. Warm und trocken: Wein, Gemüse, Mais. In der Südoststeiermark: Hügelland, Kürbis
Höhenstufen :: Pro **100 Höhenmeter** wird es etwa **0,5 bis 0,6 °C kälter**. Darum wachsen oben andere Pflanzen.
Von unten nach oben :: Laubwald und Äcker, **Mischwald**, **Nadelwald**, Zwergsträucher und **Almen**, Fels, **ewiger Schnee**
Anpassung :: Gebirgspflanzen sind **klein, behaart, polsterförmig**. So sind sie vor Wind, Kälte und Sonne geschützt.`,
    satz: `
Die größte Landschaft Österreichs sind die [Alpen].
Der höchste Berg ist der [Großglockner].
Das Mühlviertel und das Waldviertel gehören zum Granit- und [Gneishochland].
Nördlich der Alpen liegt das fruchtbare [Alpenvorland].
Viel Industrie und Verkehr gibt es im Wiener [Becken].
Im Osten liegt der flache Neusiedler [See].
In der Südoststeiermark wächst viel [Kürbis].
Je höher man kommt, desto [kälter] wird es.
Über dem Laubwald und dem Mischwald wächst [Nadelwald].
Dort, wo keine Bäume mehr wachsen, ist die [Baumgrenze].
Oberhalb davon weiden im Sommer Kühe auf der [Alm].
Gebirgspflanzen sind oft klein und [behaart].`,
    wort: `
Alpen = Hochgebirge, bedeckt fast zwei Drittel Österreichs
Granit = hartes Gestein im Mühlviertel und Waldviertel
Becken = tief liegende, ebene Landschaft zwischen Bergen
Vorland = hügelige Landschaft am Rand eines Gebirges
Baumgrenze = ab hier ist es für Bäume zu kalt
Alm = Bergweide, auf der Tiere den Sommer verbringen
Gletscher = Eismasse im Hochgebirge, die sich langsam bewegt
Lärche = Nadelbaum, der im Winter die Nadeln verliert
Zirbe = Nadelbaum, der nahe der Baumgrenze wächst
Latsche = niedrige, kriechende Kiefer im Gebirge
Edelweiß = geschützte Alpenpflanze mit weißem Filz
Murmeltier = pfeift bei Gefahr und hält langen Winterschlaf
Steinbock = Kletterkünstler mit großen, gebogenen Hörnern
Neusiedler See = großer, sehr seichter See im Burgenland`,
    rf: `
+ Fast zwei Drittel Österreichs liegen in den Alpen.
+ Das Granit- und Gneishochland ist älter als die Alpen.
+ Am Neusiedler See ist es wärmer und trockener als in den Alpen.
+ Die Lärche verliert im Winter ihre Nadeln.
+ Mit der Höhe wird es kälter.
- Der höchste Berg Österreichs ist der Schöckl. => Der höchste Berg Österreichs ist der Großglockner mit 3 798 Metern.
- Im Hochgebirge werden die Pflanzen besonders groß. => Im Hochgebirge bleiben die Pflanzen klein und wachsen dicht am Boden.
- Das Wiener Becken ist sehr gebirgig. => Das Wiener Becken ist eben.
- Der Neusiedler See ist der tiefste See Österreichs. => Der Neusiedler See ist sehr seicht, nicht einmal zwei Meter tief.
- Im Alpenvorland kann man nichts anbauen. => Das Alpenvorland ist sehr fruchtbar.`,
    folge: [{ t: 'Höhenstufen von unten nach oben', w: 'GIPFEL', s: `
Äcker, Obst und Laubwald
Mischwald mit Buche und Tanne
Nadelwald mit Fichte und Lärche
Zwergsträucher und Almwiesen
Fels mit Moos und Flechten
Eis und Schnee` }],
    sort: [{ t: 'Welche Landschaft?', g: ['Alpen', 'Granit- und Gneishochland', 'Vorland im Osten'], k: `
Großglockner|1
Gletscher|1
Almwirtschaft|1
Schigebiete|1
Waldviertel|2
Mühlviertel|2
runde Felsblöcke (Wackelsteine)|2
Erdäpfel und Mohn|2
Neusiedler See|3
Seewinkel|3
Weinbau und Störche|3
heiße, trockene Sommer|3` }, { t: 'Wo wächst es?', g: ['im Tal', 'im Bergwald', 'über der Baumgrenze'], k: `
Weinrebe|1
Kürbis|1
Apfelbaum|1
Mais|1
Fichte|2
Tanne|2
Heidelbeere im Nadelwald|2
Buche|2
Edelweiß|3
Enzian auf der Alm|3
Latsche|3
Flechten am Fels|3` }],
    wer: `
Ich bin mit 3 798 Metern der Höchste in Österreich. => Großglockner
Ich bin riesig, aber so seicht, dass man fast überall stehen kann. => Neusiedler See
Ich trage ein weißes Filzkleid gegen Kälte und Sonne. => Edelweiß
Ich pfeife, wenn der Adler kommt. => Murmeltier
Ich bin ein Nadelbaum und werde im Herbst goldgelb. => Lärche
Bei mir gibt es Mohn, Granit und kühle Sommer. => Waldviertel`,
    weg: `
Zirbe, Lärche, Fichte, *Buche => Die Buche ist ein Laubbaum.
Steinbock, Murmeltier, Schneehase, *Storch => Der Storch lebt im Flachland.
Großglockner, Dachstein, Hochgolling, *Bodensee => Der Bodensee ist ein See.
Mühlviertel, Waldviertel, Böhmerwald, *Seewinkel => Der Seewinkel ist flach und liegt im Osten.`,
    denk: `
Warum leben in den Alpen weniger Menschen als im Wiener Becken? => Steile Hänge, wenig Platz für Häuser und Felder, lange Winter, Gefahr durch Lawinen und Muren. Die meisten wohnen in den Tälern.
In Dobl (rund 350 m) hat es 20 °C. Wie warm ist es ungefähr auf 2 350 m? => 2 000 m höher: etwa 10 bis 12 °C kälter, also rund 8 bis 10 °C
Was passiert mit den Höhenstufen, wenn es immer wärmer wird? => Sie wandern nach oben. Bäume wachsen höher, Pflanzen vom Gipfel finden irgendwann keinen Platz mehr.
Warum sind Gebirgspflanzen oft behaart und klein? => Die Haare halten Wärme und Wasser zurück und schützen vor starker Sonne. Am Boden ist es windstiller und wärmer.`,
    geheim: `
WIE HEISST DER HOECHSTE BERG => Großglockner
WAS WAECHST AN DER BAUMGRENZE => z. B. Zirbe, Lärche, Latsche
WO WOHNEN DIE STOERCHE => im flachen Osten (Burgenland)`,
    bild: [{ t: 'Die Großlandschaften Österreichs', svg: () => F.grossland(), l: ['Alpen', 'Granit- und Gneishochland', 'Alpenvorland', 'Karpatenvorland', 'Wiener Becken', 'Vorland im Osten', 'Donau'], f: `
In welcher Landschaft liegt Graz? => am Rand der Alpen, im Übergang zum Vorland im Südosten
Welche Landschaft liegt nördlich der Donau? => vor allem das Granit- und Gneishochland und das Karpatenvorland` }, { t: 'Die Höhenstufen der Alpen', svg: () => F.hoehen(), l: ['Laubwald und Äcker', 'Mischwald', 'Nadelwald', 'Almen und Zwergsträucher', 'Fels', 'Schnee und Eis'], f: `
In welcher Höhe endet auf diesem Berg der Wald? => bei etwa 1 900 Metern
Welche Stufe liegt zwischen 800 und 1 400 Metern? => der Mischwald` }],
    tun: `
Z | Reiseplakat | Gestalte ein Plakat für eine Großlandschaft: Was sieht man? Was kann man dort tun und essen? => Landschaftsform passt ; typische Pflanzen, Tiere, Produkte ; kurzer Werbespruch
F | Warum ist es oben kälter? | Fahrradpumpe oder Deospray (Lehrkraft), Thermometer, Luftballon | Blas einen Ballon auf und halte ihn an die Wange. ; Lass die Luft schnell über die Hand ausströmen. ; Was spürst du? => Ausströmende Luft dehnt sich aus und kühlt ab. Auch aufsteigende Luft am Berg dehnt sich aus, weil der Druck sinkt, und wird kälter.
S | Tier oder Pflanze der Alpen | Name; Höhenstufe; Aussehen; Anpassung an die Kälte; Nahrung oder Standort; Geschützt? => z. B. Murmeltier; Almen über der Baumgrenze; braunes, dichtes Fell; Winterschlaf und Fettvorrat; Gräser und Kräuter; in vielen Gebieten geschont`,
    loes: 'ALPEN DONAU GIPFEL WALD'
  });

  UB.vu({
    id: 'vu-tourismus', title: 'Tourismus, Verkehr und Industrie in Österreich', area: 'vu-oesterreich', klassen: [3], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'In Österreich leben gut 9 Millionen Menschen, aber 48 Millionen Gäste kamen in einem Jahr. **Gut oder schlecht für das Land?**',
    kann: ['Du kannst erklären, warum der Tourismus für Österreich wichtig ist.', 'Du kannst Vorteile und Nachteile des Tourismus nennen.', 'Du kennst wichtige Verkehrswege und Industriegebiete.'],
    einstieg: 'Vier Ecken: Urlaub in den Bergen, am See, in der Stadt, am Bauernhof. Wohin gehst du und warum?',
    mehr: 'Einen umweltfreundlichen Wandertag planen (Fahrplan, Kosten) ; Prospekt für die eigene Gemeinde ; Betriebsbesichtigung in der Umgebung',
    info: `
Gäste in Zahlen :: **2025** gab es rund **157 Millionen Nächtigungen**, ein Rekord. Die meisten in **Tirol**, dann Salzburg und Wien
Woher? :: Die meisten Gäste kommen aus **Deutschland**, dann aus Österreich selbst und den Niederlanden.
Arten :: Wintersport, **Sommerurlaub** am See und Berg, **Städtereisen**, Thermen (Steiermark), Kultur
Vorteile :: **Arbeitsplätze**, Einnahmen, gute Straßen, Bäder und Lifte. Junge Leute können im Tal bleiben.
Nachteile :: **Verkehr**, Lärm, Müll, verbaute Landschaft, hohe Preise für Wohnungen, viel Wasser für **Schneekanonen**
Sanfter Tourismus :: Anreise mit der **Bahn**, regionale Produkte, Rücksicht auf Natur und Menschen
Verkehr :: Österreich ist ein **Transitland**. Wichtig sind Brenner, Tauern und Pyhrn, dazu die **Westbahn**, die **Südbahn** und die Donau. Seit Dezember 2025 fährt die **Koralmbahn** von Graz nach Klagenfurt.
Industrie :: **Linz** (Stahl, Chemie), **Graz** (Fahrzeuge), Steyr, Raum Wien, **Mur-Mürz-Furche** (Stahl), Donawitz, Leoben`,
    satz: `
Die meisten Nächtigungen hat das Bundesland [Tirol].
Die meisten Gäste kommen aus [Deutschland].
Im Winter kommen viele zum [Schifahren].
In der Steiermark sind die [Thermen] beliebt.
Der Tourismus schafft viele [Arbeitsplätze].
Ein Nachteil ist der starke [Verkehr].
Bei wenig Schnee laufen die [Schneekanonen].
Wer umweltfreundlich reist, nimmt die [Bahn].
Ein Land, durch das viele nur durchfahren, heißt [Transitland].
Der wichtigste Alpenpass für Lkw ist der [Brenner].
In Linz und Donawitz erzeugt man [Stahl].
In Graz werden [Fahrzeuge] gebaut.`,
    wort: `
Tourismus = alles, was mit Reisen und Urlaub zu tun hat
Nächtigung = eine Übernachtung eines Gastes
Transit = Durchfahrt durch ein Land
Brenner = Pass zwischen Tirol und Italien
Therme = Bad mit warmem Wasser aus der Tiefe
Saison = Zeit im Jahr, in der viele Gäste kommen
Stahl = Metall aus Linz und Donawitz
Südbahn = Strecke von Wien über den Semmering nach Süden
Koralmbahn = neue Strecke von Graz nach Klagenfurt
Maut = Gebühr für die Benützung einer Straße
Lawinenverbauung = schützt Häuser und Straßen vor Schneemassen
Zulieferer = Betrieb, der Teile für andere Firmen herstellt
Export = Verkauf von Waren ins Ausland
Dienstleistung = Arbeit für andere, z. B. im Hotel oder beim Friseur`,
    rf: `
+ Tirol hat die meisten Nächtigungen.
+ Schneekanonen brauchen viel Wasser und Strom.
+ Österreich ist ein Transitland.
+ Mit der Koralmbahn fährt man von Graz nach Klagenfurt unter einem Berg durch.
+ Auch im Sommer kommen viele Gäste.
- Die meisten Gäste kommen aus Italien. => Die meisten Gäste kommen aus Deutschland.
- Vom Tourismus haben nur die Hotels etwas. => Auch Geschäfte, Bauern, Handwerker und Liftbetriebe verdienen daran.
- In der Steiermark gibt es keine Industrie. => In der Steiermark gibt es Stahl in Donawitz, Fahrzeuge in Graz und viel Elektronik.
- Wer mit dem Auto anreist, schont das Klima. => Die Anreise mit Bahn oder Bus ist viel besser für das Klima.
- Thermen gibt es vor allem in Tirol. => Besonders viele Thermen gibt es in der Steiermark und im Burgenland.`,
    folge: [{ t: 'Vom Erz zum Auto', w: 'MOTOR', s: `
Eisenerz wird abgebaut oder mit dem Schiff geliefert.
Im Hochofen entsteht daraus Roheisen.
Im Stahlwerk wird daraus Stahl.
Bleche werden gewalzt und gepresst.
In der Autofabrik werden die Teile zusammengebaut.` }, { t: 'So wächst ein Schiort', w: 'SCHNEE', s: `
Ein kleines Bergdorf lebt von der Landwirtschaft.
Die ersten Gäste schlafen bei den Bauern.
Der erste Schilift wird gebaut.
Hotels und Geschäfte entstehen.
Straßen und Pisten werden größer, Wald verschwindet.
Der Ort lebt fast nur noch von den Gästen.` }],
    sort: [{ t: 'Vorteil oder Nachteil des Tourismus?', g: ['Vorteil', 'Nachteil'], k: `
Arbeitsplätze im Tal|1
neue Bäder und Lifte|1
Einnahmen für die Gemeinde|1
Bauern verkaufen Käse und Speck|1
Menschen lernen andere kennen|1
Stau am Samstag|2
teure Wohnungen|2
Müll am Berg|2
Wildtiere werden gestört|2
viel Wasser für Kunstschnee|2` }, { t: 'Sommer oder Winter?', g: ['Sommerurlaub', 'Winterurlaub'], k: `
Baden im Wörthersee|1
Radweg an der Mur|1
Klettersteig|1
Wandern auf die Alm|1
Schifahren in Schladming|2
Rodeln|2
Langlaufen in Ramsau|2
Schneeschuhwandern|2` }],
    wer: `
Ich bin der meistbefahrene Pass der Ostalpen. => Brenner
Ich mache Schnee, wenn keiner vom Himmel fällt. => Schneekanone
Ich bringe dich in rund 40 Minuten von Graz nach Klagenfurt. => Koralmbahn
Bei mir badest du auch im Winter im Warmen. => Therme
In meinen Werken fließt glühender Stahl, ich liege an der Donau. => Linz
Aus mir kommen die meisten Gäste Österreichs. => Deutschland`,
    weg: `
Brenner, Tauern, Pyhrn, *Mur => Die Mur ist ein Fluss, die anderen sind Wege über die Alpen.
Schladming, Kitzbühel, Ischgl, *Podersdorf => Podersdorf liegt am flachen Neusiedler See.
Bahn, Rad, Bus, *Flugzeug => Das Flugzeug belastet das Klima am stärksten.
Linz, Donawitz, Steyr, *Rust => Rust ist eine kleine Weinstadt, die anderen sind Industrieorte.`,
    denk: `
Ein Dorf will eine zweite Seilbahn bauen. Wer ist dafür, wer dagegen? => Dafür: Hotels, Liftbetrieb, Leute auf Arbeitssuche. Dagegen: Naturschutz, Anrainer, Bauern, deren Wiesen betroffen sind.
Warum ist der Brenner für Tirol ein Problem? => Sehr viele Lkw fahren durch das Tal. Lärm und Abgase schaden den Menschen, die dort wohnen.
Was passiert mit Schiorten, wenn es immer wärmer wird? => Tief gelegene Orte haben zu wenig Schnee. Sie müssen Kunstschnee erzeugen oder andere Angebote schaffen.
Was bringt die Koralmbahn Graz und Klagenfurt? => kurze Reisezeit, mehr Pendler, mehr Gäste, Firmen finden leichter Mitarbeiter, weniger Autos`,
    geheim: `
WO GIBT ES DIE MEISTEN GAESTE => in Tirol
WAS PRODUZIERT LINZ => Stahl
WELCHE BAHN IST NEU => die Koralmbahn`,
    daten: [{ t: 'Nächtigungen in den Bundesländern 2025', i: 'In Millionen, gerundet. Quelle: Statistik Austria.', h: () => F.saeulen({ d: [['T', 50], ['S', 31], ['W', 20], ['ST', 14], ['K', 13], ['V', 10], ['OÖ', 9], ['NÖ', 7], ['B', 3]], max: 50, step: 10, val: true, y: 'Millionen' }), q: `
Welche drei Bundesländer hatten die meisten Nächtigungen? => Tirol, Salzburg, Wien
Wie viele Millionen waren es in der Steiermark? => 14 Millionen
Wie viele Millionen hatten Tirol und Salzburg zusammen? => 81 Millionen
In Wien gibt es keine Berge. Warum kommen trotzdem so viele Gäste? => wegen Schlössern, Museen, Musik, Kongressen und Geschäften (Städtetourismus)` }],
    tun: `
Z | Werbeplakat für deine Gemeinde | Gestalte ein Plakat, das Gäste in deinen Ort lockt. => Bild einer Sehenswürdigkeit ; kurzer Werbespruch ; Hinweis auf umweltfreundliche Anreise
D | Unser Ort braucht mehr Touristen. | Arbeitsplätze; mehr Geschäfte und Freizeitangebote; Geld für die Gemeinde => mehr Verkehr und Lärm; teurere Wohnungen; Natur wird verbaut
S | Ein Betrieb aus der Umgebung | Name; Ort; Was wird hergestellt oder angeboten?; Zahl der Beschäftigten; Berufe; Wohin wird verkauft? => z. B. Fahrzeugwerk; Graz; Autos für andere Marken; mehrere Tausend; Technik, Lager, Büro; in viele Länder`,
    loes: 'URLAUB BAHN THERME STAHL'
  });

  UB.vu({
    id: 'vu-wiese', title: 'Wiese, Blüte und Honigbiene', area: 'vu-wasser', klassen: [3], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Für ein Glas Honig fliegt ein Bienenvolk eine Strecke, die mehr als zweimal um die Erde reicht. **Wozu der ganze Aufwand?**',
    kann: ['Du kannst eine Blüte beschriften und die Bestäubung erklären.', 'Du kennst Pflanzen und Tiere der Wiese.', 'Du kannst das Leben im Bienenstock beschreiben und sagen, warum Bienen wichtig sind.'],
    einstieg: 'Frühstückstisch mit und ohne Bienen: Was verschwindet, wenn niemand die Blüten bestäubt?',
    mehr: 'Blüten zerlegen und als Legebild aufkleben ; Imkerin oder Imker einladen ; Blumenwiese im Schulgarten anlegen, Herbarium',
    info: `
Lebensraum Wiese :: Eine Wiese wird **gemäht**, sonst wächst mit der Zeit Wald. Je seltener man mäht und düngt, desto **mehr Arten** leben dort.
Stockwerke :: **Boden und Wurzeln** (Regenwurm, Maulwurf), **Krautschicht** (Heuschrecke, Spinne), **Blütenschicht** (Biene, Schmetterling)
Aufbau der Blüte :: **Kelchblätter** schützen die Knospe. **Kronblätter** locken Insekten an. **Staubblätter** tragen den Pollen. Der **Stempel** besteht aus Narbe, Griffel und Fruchtknoten.
Bestäubung :: **Pollen** gelangt auf die **Narbe**, durch Insekten (Kirsche, Löwenzahn) oder durch den **Wind** (Gräser, Hasel).
Befruchtung :: Der Pollenschlauch wächst zur Eizelle im Fruchtknoten. Dann entstehen **Samen und Frucht**.
Bienenvolk :: Eine **Königin** (legt Eier), bis zu **50 000 Arbeiterinnen**, im Sommer einige Hundert **Drohnen** (Männchen)
Leben einer Arbeiterin :: Zuerst **Putzen, Füttern, Wabenbau, Wache**, dann Sammeln. Sie zeigt mit dem **Schwänzeltanz**, wo Futter ist.
Warum wichtig? :: Rund **drei Viertel** der wichtigsten Nutzpflanzen brauchen zumindest teilweise Bestäuber. Auch **Wildbienen** sind dabei unentbehrlich.`,
    satz: `
Die bunten [Kronblätter] locken Insekten an.
Die grünen [Kelchblätter] schützen die Knospe.
In den Staubblättern entsteht der [Pollen].
Der Stempel besteht aus Narbe, Griffel und [Fruchtknoten].
Bei der Bestäubung kommt Pollen auf die [Narbe].
Gräser werden vom [Wind] bestäubt.
Nach der Befruchtung entstehen Samen und [Frucht].
Im Bienenstock legt nur die [Königin] Eier.
Die männlichen Bienen heißen [Drohnen].
Fast alle Bienen im Stock sind [Arbeiterinnen].
Mit dem [Schwänzeltanz] zeigen Bienen, wo es Futter gibt.
Aus Nektar machen die Bienen [Honig].
Wird eine Wiese nie gemäht, wächst dort mit der Zeit [Wald].`,
    wort: `
Pollen = Blütenstaub
Nektar = süßer Saft in der Blüte
Narbe = klebriger, oberster Teil des Stempels
Knospe = noch geschlossene Blüte
Stempel = weiblicher Teil der Blüte
Drohne = männliche Biene
Königin = legt bis zu 2 000 Eier am Tag
Wabe = sechseckige Zellen aus Wachs
Imkerin = Frau, die Bienen hält
Bestäubung = Übertragung des Blütenstaubs auf die Narbe
Heuschrecke = zirpt und springt mit kräftigen Hinterbeinen
Löwenzahn = gelbe Wiesenblume, wird zur Pusteblume
Gänseblümchen = kleine weiße Blume mit gelber Mitte
Herbarium = Sammlung gepresster Pflanzen
Schwarm = Teil des Bienenvolkes auf der Suche nach einer neuen Wohnung`,
    rf: `
+ Die meisten Bienen im Stock sind Weibchen.
+ Gräser werden vom Wind bestäubt.
+ Eine Wiese muss gemäht oder beweidet werden.
+ Auch Hummeln sind Bienen.
+ Bienen brauchen Nektar und Pollen.
- Aus dem Kelchblatt entsteht die Frucht. => Die Frucht entsteht meist aus dem Fruchtknoten.
- Drohnen sammeln den meisten Honig. => Drohnen sammeln nichts, das machen die Arbeiterinnen.
- Bestäubung und Befruchtung sind dasselbe. => Zuerst kommt der Pollen auf die Narbe (Bestäubung), dann verschmilzt er mit der Eizelle (Befruchtung).
- Je öfter man mäht, desto mehr Blumen wachsen. => Bei häufigem Mähen verschwinden viele Blumen.
- Alle Wildbienen leben in großen Völkern. => Die meisten Wildbienen leben allein.`,
    folge: [{ t: 'Von der Blüte zur Kirsche', w: 'KIRSCHE', s: `
Der Baum bildet im Frühling Knospen.
Die Blüte öffnet sich und duftet.
Eine Biene bringt Pollen auf die Narbe.
Der Pollenschlauch wächst durch den Griffel.
Die Eizelle im Fruchtknoten wird befruchtet.
Die Kronblätter fallen ab.
Der Fruchtknoten wird zur Kirsche.` }, { t: 'Das Leben einer Arbeiterin', w: 'BIENEN', s: `
Sie schlüpft aus der Zelle.
Sie putzt die Waben.
Sie füttert die Larven.
Sie baut Waben aus Wachs.
Sie bewacht das Flugloch.
Sie sammelt Nektar und Pollen.` }],
    sort: [{ t: 'Welcher Teil der Blüte?', g: ['männlich (Staubblatt)', 'weiblich (Stempel)', 'schützt oder lockt an'], k: `
Pollen|1
Staubbeutel|1
Staubfaden|1
Narbe|2
Griffel|2
Fruchtknoten|2
Kelchblatt|3
Kronblatt|3
Duft und Farbe|3` }, { t: 'Wer arbeitet was im Bienenstock?', g: ['Königin', 'Arbeiterin', 'Drohne'], k: `
legt alle Eier|1
lebt mehrere Jahre|1
ist das größte Tier im Volk|1
sammelt Nektar|2
füttert Larven|2
hält Wache|2
baut Waben|2
ist ein Männchen|3
hat keinen Stachel|3
paart sich mit einer Königin|3` }],
    wer: `
Ich tanze, damit meine Schwestern das Futter finden. => Arbeiterin (Honigbiene)
Zuerst bin ich gelb, dann fliegen meine Samen mit dem Wind davon. => Löwenzahn
Ich lege im Sommer jeden Tag Hunderte Eier. => Bienenkönigin
Ich bin gelber Staub und bringe manche zum Niesen. => Pollen
Ich grabe Gänge unter der Wiese und lockere den Boden. => Regenwurm
Ich musiziere mit meinen Beinen oder Flügeln. => Heuschrecke`,
    weg: `
Kelchblatt, Kronblatt, Staubblatt, *Nadelblatt => Nadeln gehören nicht zur Blüte.
Biene, Hummel, Schmetterling, *Regenwurm => Der Regenwurm bestäubt keine Blüten und ist kein Insekt.
Klee, Margerite, Löwenzahn, *Fichte => Die Fichte ist ein Baum, die anderen sind Wiesenblumen.
Königin, Arbeiterin, Drohne, *Imker => Der Imker ist ein Mensch.`,
    denk: `
Warum hat ein Bauer weniger Kirschen, wenn es zur Blütezeit kalt ist und regnet? => Bienen fliegen dann kaum. Viele Blüten werden nicht bestäubt, und Frost kann die Blüten zerstören.
Wie kann man Bienen und Wildbienen im Garten helfen? => heimische Blumen säen, selten mähen, keine Gifte, offene Bodenstellen, Totholz und Nisthilfen
Warum haben Gräser keine bunten Blüten? => Sie werden vom Wind bestäubt und müssen keine Insekten anlocken.
Eine Wiese wird einmal im Jahr gemäht, eine andere sechsmal. Wo leben mehr Arten? => Auf der seltener gemähten Wiese: Blumen können blühen und Samen bilden, Insekten finden Nahrung.`,
    geheim: `
WER LEGT IM STOCK DIE EIER => die Königin
WAS LOCKT INSEKTEN AN => Farbe, Duft und Nektar
WAS ENTSTEHT AUS NEKTAR => Honig`,
    bild: [{ t: 'Der Aufbau einer Blüte', svg: () => F.bluete(), l: ['Kronblatt', 'Kelchblatt', 'Staubblatt', 'Narbe', 'Fruchtknoten', 'Stängel'], f: `
Welcher Teil wird zur Frucht? => der Fruchtknoten
Wo landet der Pollen bei der Bestäubung? => auf der Narbe` }],
    tun: `
F | Blüte zerlegen | Tulpe oder Kirschblüte, Pinzette, Lupe, Klebeband, Blatt Papier | Zupfe die Teile vorsichtig von außen nach innen ab. ; Klebe sie im Kreis auf, wie sie angeordnet waren. ; Beschrifte und zähle sie. => Reihenfolge von außen: Kelchblätter (bei der Tulpe fehlen sie), Kronblätter, Staubblätter, Stempel. Die Kirschblüte hat 5 Kelch- und 5 Kronblätter.
C | Eine Biene auf Tour | Zeichne in vier Bildern, wie eine Biene eine Blüte bestäubt. => Biene fliegt zur Blüte ; Pollen bleibt am Pelz hängen ; Biene fliegt zur nächsten Blüte ; Pollen streift an der Narbe ab
S | Eine Wiesenpflanze | Name; Blütenfarbe; Blütezeit; Blattform; Wird bestäubt durch; Verwendung => z. B. Spitzwegerich; bräunlich mit hellen Staubbeuteln; April bis September; schmal und lang; Wind; Hustensaft, bei Insektenstichen`,
    loes: 'BIENE BLÜTE HONIG WIESE'
  });

  UB.vu({
    id: 'vu-wasser', title: 'Wasser: Kreislauf und Eigenschaften', area: 'vu-wasser', klassen: [3], img: 'MiniHoS_Forschen_Reagenzglas',
    frage: 'Das Wasser in deinem Glas könnte schon ein Dinosaurier getrunken haben. **Wie ist das möglich?**',
    kann: ['Du kannst den Wasserkreislauf erklären.', 'Du kennst die drei Zustände des Wassers und ihre Übergänge.', 'Du kannst erklären, warum Eis schwimmt und warum das für Fische wichtig ist.'],
    einstieg: 'Ein Glas, randvoll mit Wasser: Wie viele Münzen passen noch hinein, bevor es überläuft? Schätzen und ausprobieren.',
    mehr: 'Wasserkreislauf im Einmachglas ; Eigenen Wasserverbrauch eine Woche lang messen ; Woher kommt unser Trinkwasser? Lehrausgang zum Wasserwerk',
    info: `
Wasserkreislauf :: **Verdunstung** (Sonne) → **Kondensation** (Wolken) → **Niederschlag** → Abfluss und **Versickerung** → Grundwasser, Fluss, Meer
Kein Tropfen geht verloren :: Seit Milliarden Jahren ist fast **dasselbe Wasser** unterwegs.
Süßwasser ist selten :: Rund **97 %** sind Salzwasser. Nur etwa 3 % sind Süßwasser, das meiste davon als **Eis**.
Drei Zustände :: **fest** (Eis), **flüssig**, **gasförmig** (Wasserdampf). Schmelzpunkt **0 °C**, Siedepunkt **100 °C** (auf Meereshöhe)
Übergänge :: schmelzen, erstarren (gefrieren), verdampfen, kondensieren
Anomalie des Wassers :: Bei **4 °C** ist Wasser am **dichtesten** und schwersten. **Eis ist leichter** und schwimmt.
Leben unter dem Eis :: Seen frieren von **oben** zu. Am Grund bleibt es bei etwa **4 °C**. Dort überleben die Fische.
Oberflächenspannung und Lösungsmittel :: Wasserteilchen halten zusammen, darum läuft der **Wasserläufer** auf dem Wasser. Salz und Zucker **lösen** sich, Öl nicht.`,
    satz: `
Durch die Wärme der Sonne [verdunstet] Wasser.
Hoch oben kühlt der Dampf ab, und es entstehen [Wolken].
Regen, Schnee und Hagel nennt man [Niederschlag].
Ein Teil des Wassers versickert und wird zu [Grundwasser].
Der größte Teil des Wassers auf der Erde ist [salzig].
Festes Wasser heißt [Eis].
Wasser gefriert bei [0] Grad Celsius.
Auf Meereshöhe siedet Wasser bei [100] Grad Celsius.
Am schwersten ist Wasser bei [4] Grad Celsius.
Darum schwimmt Eis [oben].
Die Fische überleben den Winter am [Grund] des Sees.
Der Wasserläufer nützt die [Oberflächenspannung].
Salz löst sich in Wasser, [Öl] nicht.`,
    wort: `
Verdunstung = Wasser wird unter dem Siedepunkt langsam zu Dampf
Kondensation = Dampf wird wieder flüssig
Niederschlag = Regen, Schnee, Hagel und Tau
Grundwasser = Wasser, das sich unter der Erde sammelt
Quelle = Hier tritt Wasser aus der Erde
Anomalie = Abweichung vom Üblichen
Dichte = sagt, wie schwer ein Stoff bei gleicher Größe ist
Eis = Wasser im festen Zustand
Wolke = viele winzige schwebende Tröpfchen
Lösung = Gemisch, in dem man den Stoff nicht mehr sieht, z. B. Salzwasser
Siedepunkt = Temperatur, bei der Wasser sprudelnd kocht
Gletscher = Eismasse, großer Speicher für Süßwasser
Wasserläufer = Insekt, das auf dem Teich gehen kann
Trinkwasser = kommt bei uns aus Quellen und aus dem Grundwasser`,
    rf: `
+ Eis schwimmt auf Wasser.
+ Seen frieren von oben nach unten zu.
+ Eine gefrorene, volle Glasflasche kann platzen.
+ Bei 4 °C ist Wasser am schwersten.
+ Fast das ganze Wasser der Erde ist Salzwasser.
- Wolken bestehen aus Watte und Rauch. => Wolken bestehen aus winzigen Wassertröpfchen und Eiskristallen.
- Beim Gefrieren wird Wasser kleiner. => Beim Gefrieren dehnt sich Wasser aus.
- Wasser verdunstet nur, wenn es kocht. => Wasser verdunstet auch bei niedriger Temperatur, zum Beispiel aus einer Lacke.
- Fische frieren im Winter im Eis ein. => Fische überleben am Grund, dort hat das Wasser etwa 4 °C.
- Öl löst sich in Wasser gut auf. => Öl löst sich nicht in Wasser, es schwimmt oben.`,
    folge: [{ t: 'Die Reise eines Wassertropfens', w: 'TROPFEN', s: `
Die Sonne erwärmt das Meer.
Der Tropfen verdunstet und steigt auf.
In der Höhe kühlt er ab und wird Teil einer Wolke.
Der Wind treibt die Wolke zu den Bergen.
Es regnet, der Tropfen fällt zu Boden.
Er versickert und kommt an einer Quelle heraus.
Bach und Fluss tragen ihn zurück ins Meer.` }],
    sort: [{ t: 'Fest, flüssig oder gasförmig?', g: ['fest', 'flüssig', 'gasförmig'], k: `
Schneeflocke|1
Hagelkorn|1
Gletscher|1
Eiszapfen|1
Regen|2
Tau auf der Wiese|2
Nebeltröpfchen|2
Grundwasser|2
Wasserdampf in der Luft|3
Dampf im Kochtopf (unsichtbar)|3
feuchte Luft aus dem Mund|3` }, { t: 'Löst es sich in Wasser?', g: ['löst sich', 'löst sich nicht'], k: `
Salz|1
Zucker|1
Brausetablette|1
Honig|1
Öl|2
Sand|2
Holz|2
Wachs|2` }],
    wer: `
Ich bestehe aus Millionen Tröpfchen und schwebe am Himmel. => Wolke
Ich bin Wasser, aber hart und kalt, und ich schwimme. => Eis
Ich laufe über den Teich, ohne unterzugehen. => Wasserläufer
Bei mir kommt das Grundwasser ans Licht. => Quelle
Ich bin der Motor des Wasserkreislaufs. => Sonne
Ich schwimme auf der Suppe in runden Augen. => Fett (Öl)`,
    weg: `
Regen, Schnee, Hagel, *Wind => Der Wind ist kein Niederschlag.
schmelzen, gefrieren, verdampfen, *schwimmen => Schwimmen ist kein Übergang zwischen den Zuständen.
Salz, Zucker, Brause, *Sand => Sand löst sich nicht in Wasser.
Quelle, Bach, Fluss, *Wüste => Die Wüste ist kein Gewässer.`,
    denk: `
Warum beschlägt im Winter die Fensterscheibe in der Klasse? => In der warmen Luft ist Wasserdampf. An der kalten Scheibe kühlt er ab und wird zu Tröpfchen (Kondensation).
Was wäre, wenn Eis schwerer als Wasser wäre? => Es würde zu Boden sinken. Seen würden von unten ganz zufrieren, und Fische könnten nicht überleben.
Warum entstehen im Frühling Schlaglöcher in den Straßen? => Wasser dringt in Risse ein, gefriert und dehnt sich aus. So wird der Belag gesprengt.
In Österreich gibt es genug Wasser. Warum sollen wir es trotzdem nicht verschmutzen und verschwenden? => Reinigen und Erwärmen kosten Energie. Im Sommer kann das Grundwasser knapp werden, und Gifte schaden Tieren und Menschen.`,
    geheim: `
WANN IST WASSER AM SCHWERSTEN => bei 4 °C
WAS IST DER MOTOR DES KREISLAUFS => die Sonne
WARUM SCHWIMMT EIS => Es ist leichter (weniger dicht) als Wasser.`,
    bild: [{ t: 'Der Wasserkreislauf', svg: () => F.wasserkreis(), l: ['Verdunstung', 'Wolken', 'Niederschlag', 'Versickerung', 'Grundwasser', 'Fluss', 'Meer'], f: `
Was bringt den Kreislauf in Gang? => die Wärme der Sonne
Auf welchen zwei Wegen kommt Regenwasser zurück ins Meer? => über Flüsse und über das Grundwasser` }, { t: 'Ein See im Winter', svg: () => F.see(), l: ['Eis', 'Wasser mit 4 °C', 'Fisch'], f: `
Wo ist das Wasser am wärmsten, wo am kältesten? => am Grund (4 °C) am wärmsten, unter dem Eis (0 °C) am kältesten
Warum darf man im Winter bei Fischteichen kein Loch mit Gewalt ins Eis schlagen? => Der Lärm und die Druckwellen schrecken die Fische auf. Sie verbrauchen dann viel Energie.` }],
    tun: `
F | Der Pfeffer flüchtet | Teller, Wasser, Pfeffer, Spülmittel | Gib Wasser in den Teller und streu Pfeffer darauf. ; Tauche einen sauberen Finger ein. ; Gib einen Tropfen Spülmittel auf den Finger und tauche ihn noch einmal ein. => Das Spülmittel zerstört die Oberflächenspannung in der Mitte. Das Wasser zieht sich zum Rand zurück und nimmt den Pfeffer mit.
C | Ein Tropfen erzählt | Zeichne die Reise eines Wassertropfens in vier Bildern mit Sprechblasen. => Verdunstung aus dem Meer ; Wolke ; Regen ; Fluss zurück ins Meer
F | Eis braucht Platz | kleine Plastikflasche mit Deckel, Wasser, Stift, Tiefkühlfach | Füll die Flasche halb voll und markiere den Wasserstand. ; Stell sie über Nacht ins Tiefkühlfach. ; Vergleiche mit der Marke. => Das Eis steht höher als vorher das Wasser: Beim Gefrieren dehnt sich Wasser um etwa ein Elftel aus.`,
    loes: 'WOLKE REGEN QUELLE DAMPF'
  });

  UB.vu({
    id: 'vu-gewaesser', title: 'Fluss, Teich und Kläranlage', area: 'vu-wasser', klassen: [3], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Eine einzige Teichmuschel filtert jeden Tag viele Liter Wasser. **Wer putzt sonst noch unsere Gewässer?**',
    kann: ['Du kennst Tiere und Pflanzen an Fluss und Teich.', 'Du kannst Nahrungsketten im Wasser erklären.', 'Du kannst beschreiben, wie eine Kläranlage arbeitet und was Gewässergüte bedeutet.'],
    einstieg: 'Schmutzwasser mischen (Erde, Öl, Papier, Salz): Wie bekommen wir es wieder sauber? Ideen sammeln und ausprobieren.',
    mehr: 'Kleintiere im Bach unter Steinen suchen und bestimmen ; Kläranlage der Gemeinde besuchen ; Flussausbau und Renaturierung der Mur vergleichen',
    info: `
Der Bach oben, der Fluss unten :: Oben schnell, **kalt, sauerstoffreich** (Forelle). Unten langsam, wärmer, trüber (Barbe, Karpfen).
Der Teich :: **Schilfgürtel**, Schwimmblätter (Seerose), Unterwasserpflanzen. Sie liefern Sauerstoff und Verstecke.
Die Forelle :: Stromlinienform, **Kiemen**, Flossen, **Seitenlinienorgan** (spürt Strömung). Braucht sauberes, kaltes Wasser
Die Teichmuschel :: Weichtier mit zwei Schalen. Sie **filtert** Nahrung aus dem Wasser. Ihre Larven hängen sich eine Zeit lang an Fische.
Nahrungskette :: **Algen → Wasserfloh → Stichling → Hecht**. Tote Reste werden von Bakterien zersetzt.
Gewässergüte :: Kleine Tiere zeigen, wie sauber das Wasser ist: **Steinfliegenlarven** = sehr sauber, **Schlammröhrenwürmer** = stark verschmutzt.
Zu viel Dünger :: Algen wachsen stark, sterben ab, und der **Sauerstoff** wird knapp. Das Gewässer „kippt um“.
Kläranlage :: **Mechanisch** (Rechen, Sandfang, Vorklärbecken), **biologisch** (Bakterien im Belebungsbecken), dann Nachklärbecken. Klärschlamm liefert im **Faulturm** Gas.`,
    satz: `
Die Forelle braucht kaltes und [sauberes] Wasser.
Fische atmen mit [Kiemen].
Mit dem [Seitenlinienorgan] spürt die Forelle die Strömung.
Die Teichmuschel [filtert] ihre Nahrung aus dem Wasser.
Am Rand des Teiches wächst dichtes [Schilf].
Die [Seerose] hat Blätter, die auf dem Wasser schwimmen.
Am Anfang der Nahrungskette stehen oft [Algen].
Steinfliegenlarven zeigen, dass ein Bach sehr [sauber] ist.
Durch zu viel Dünger fehlt im Wasser der [Sauerstoff].
Zuerst entfernt in der Kläranlage der [Rechen] den groben Schmutz.
Im Belebungsbecken arbeiten winzige [Bakterien].
Der Klärschlamm kommt in den [Faulturm].
Müll und Öl gehören nie in die [Toilette].`,
    wort: `
Forelle = Raubfisch in kalten, klaren Bächen
Kiemen = damit atmen Fische
Muschel = Weichtier mit zwei Schalen
Schilf = hohes Gras am Ufer, Nistplatz für Vögel
Seerose = Pflanze mit großen Schwimmblättern
Libelle = Jägerin mit vier Flügeln, ihre Larve lebt im Wasser
Biber = Nagetier, das Dämme baut
Hecht = Raubfisch, der im Schilf lauert
Alge = einfache Pflanze im Wasser, Beginn der Nahrungskette
Rechen = hält in der Kläranlage Papier und Holz zurück
Sandfang = Becken, in dem Kies und Steinchen absinken
Faulturm = Behälter, in dem aus Schlamm Gas entsteht
Gewässergüte = gibt an, wie sauber ein Bach oder Fluss ist
Renaturierung = Ein verbauter Fluss darf wieder natürlich fließen
Laich = Eier von Fischen und Fröschen`,
    rf: `
+ Die Forelle braucht viel Sauerstoff.
+ In kaltem Wasser ist mehr Sauerstoff gelöst als in warmem.
+ Die Teichmuschel ist ein Weichtier.
+ Bakterien helfen in der Kläranlage beim Reinigen.
+ Libellenlarven leben im Wasser.
- Alle Fische fühlen sich in jedem Wasser wohl. => Jeder Fisch braucht bestimmte Bedingungen, die Forelle zum Beispiel kaltes, sauberes Wasser.
- Schlammröhrenwürmer zeigen sehr sauberes Wasser an. => Schlammröhrenwürmer zeigen stark verschmutztes Wasser an.
- Dünger im Teich ist gut, weil dann alles wächst. => Zu viel Dünger lässt Algen wuchern, danach fehlt der Sauerstoff.
- Feuchttücher kann man in die Toilette werfen. => Feuchttücher verstopfen Kanäle und Pumpen, sie gehören in den Restmüll.
- Die Kläranlage macht aus Abwasser sofort Trinkwasser. => Das gereinigte Wasser wird in einen Fluss geleitet, es ist kein Trinkwasser.`,
    folge: [{ t: 'Der Weg durch die Kläranlage', w: 'SAUBER', s: `
Der Rechen hält Papier, Tücher und Holz zurück.
Im Sandfang sinken Sand und Kies ab.
Im Vorklärbecken setzt sich Schlamm ab.
Im Belebungsbecken fressen Bakterien den Schmutz.
Im Nachklärbecken sinken die Bakterien ab.
Das saubere Wasser fließt in den Fluss.` }, { t: 'Vom Ei zur Forelle', w: 'FISCH', s: `
Das Weibchen gräbt eine Grube in den Kies.
Es legt die Eier hinein.
Das Männchen befruchtet die Eier.
Kleine Larven mit Dottersack schlüpfen.
Junge Forellen jagen winzige Tiere.` }],
    sort: [{ t: 'Schneller Bach oder Teich?', g: ['schneller Bach', 'Teich'], k: `
Bachforelle|1
Steinfliegenlarve|1
Wasseramsel|1
kaltes Wasser, viel Sauerstoff|1
Kies am Grund|1
Seerose|2
Teichmuschel|2
Karpfen|2
Schlamm am Grund|2
warmes, stilles Wasser|2` }, { t: 'Darf das in den Abfluss?', g: ['ja', 'nein'], k: `
Seifenwasser|1
WC-Papier|1
Duschwasser|1
Spülwasser|1
Medikamente|2
Speiseöl|2
Feuchttücher|2
Farbreste|2
Zigaretten|2` }],
    wer: `
Ich habe zwei Schalen und filtere Wasser. => Teichmuschel
Ich habe rote Punkte und liebe kalte Bäche. => Bachforelle
Ich fälle Bäume mit den Zähnen und baue Burgen. => Biber
Ich halte Papier und Zweige auf, obwohl ich nicht im Garten stehe. => Rechen der Kläranlage
Ich bin unsichtbar klein und fresse Schmutz. => Bakterie
Meine Blätter sind Landeplätze für Frösche. => Seerose`,
    weg: `
Forelle, Karpfen, Hecht, *Fischotter => Der Fischotter ist ein Säugetier.
Rechen, Sandfang, Belebungsbecken, *Staudamm => Der Staudamm gehört nicht zur Kläranlage.
Schilf, Seerose, Rohrkolben, *Edelweiß => Das Edelweiß wächst im Hochgebirge.
Frosch, Molch, Kröte, *Eidechse => Die Eidechse ist ein Reptil, die anderen sind Amphibien.`,
    denk: `
Warum lebt die Forelle nicht im warmen Teich? => Warmes Wasser enthält weniger Sauerstoff. Die Forelle braucht aber viel davon.
Ein Bauer düngt zu viel, und es regnet stark. Was passiert im Bach? => Dünger wird ins Wasser geschwemmt. Algen wachsen, sterben ab, Bakterien verbrauchen beim Zersetzen den Sauerstoff, Fische ersticken.
Warum lässt man begradigte Flüsse wieder in Kurven fließen? => Das Wasser fließt langsamer, Hochwasser wird schwächer, und viele Tiere finden wieder Lebensraum.
Was könnte passieren, wenn alle Muscheln aus einem Teich verschwinden? => Das Wasser wird trüber, Algen nehmen zu, und dem Bitterling fehlt sein Platz für die Eier.`,
    geheim: `
WOMIT ATMEN FISCHE => mit Kiemen
WER FRISST IM KLAERBECKEN SCHMUTZ => Bakterien
WAS BAUT DER BIBER => Dämme und Burgen`,
    bild: [{ t: 'Leben am Teich', svg: () => F.teich(), l: ['Schilf und Rohrkolben', 'Seerose', 'Fisch', 'Muschel', 'Ente', 'Unterwasserpflanzen', 'Libelle'], f: `
Welches Tier filtert das Wasser? => die Muschel
Schreib eine Nahrungskette mit drei Gliedern auf. => z. B. Wasserpflanze oder Alge → kleiner Fisch → großer Fisch` }, { t: 'Die Kläranlage', svg: () => F.klaer(), l: ['Rechen', 'Sandfang', 'Vorklärbecken', 'Belebungsbecken', 'Nachklärbecken', 'Faulturm', 'Fluss'], f: `
Warum wird Luft in das Belebungsbecken geblasen? => Die Bakterien brauchen Sauerstoff.
Welche Teile gehören zur mechanischen Reinigung? => Rechen, Sandfang und Vorklärbecken` }],
    tun: `
F | Unsere kleine Kläranlage | 2 Plastikflaschen (oben abgeschnitten), Watte, Sand, Kies, Schmutzwasser | Füll Watte, Sand und Kies in Schichten in eine umgedrehte Flasche. ; Gieß das Schmutzwasser langsam hinein. ; Fang das Wasser auf und vergleiche (nicht trinken!). => Grober Schmutz bleibt im Kies, feiner im Sand und in der Watte. Das Wasser ist klarer, aber Salz, Seife und Bakterien sind noch darin.
S | Ein Tier am Wasser | Name; Tiergruppe; Lebensraum; Nahrung; Besonderheit; Gefährdung => z. B. Wasseramsel; Vögel; schnelle, saubere Bäche; Insektenlarven; läuft unter Wasser am Grund; verbaute Bäche
T | Aus dem Leben einer Teichmuschel | Erzähle als Muschel, wie dein Teich in den letzten zwanzig Jahren war. => klares Wasser, viele Fische ; Müll oder Dünger kommt ; Kinder räumen auf oder der Teich kippt`,
    loes: 'FORELLE LIBELLE TEICH'
  });

  UB.vu({
    id: 'vu-zelle', title: 'Die Zelle und das Mikroskop', area: 'vu-wasser', klassen: [3], img: 'MiniHoS_Forschen_Mikroskop',
    frage: 'Ein Elefant und eine Maus haben fast gleich große Bausteine. Der Elefant hat nur mehr davon. **Woraus bestehen alle Lebewesen?**',
    kann: ['Du kannst die Teile einer Pflanzen- und einer Tierzelle nennen.', 'Du kannst Pflanzenzelle und Tierzelle vergleichen.', 'Du kennst die Teile des Mikroskops und kannst es richtig bedienen.'],
    einstieg: 'Rätselbilder unter dem Mikroskop (Salz, Haar, Zwiebelhaut, Feder): Was könnte das sein?',
    mehr: 'Zellmodell aus Gelatine, Obst und Süßigkeiten ; Heuaufguss ansetzen und nach einer Woche mikroskopieren ; Wie groß ist das? Vom Meter zum Mikrometer',
    info: `
Bausteine des Lebens :: Alle Lebewesen bestehen aus **Zellen**. Ein Mensch hat etwa **30 Billionen** Körperzellen.
Beide haben :: **Zellkern** (steuert, enthält die Erbinformation), **Zellplasma**, **Zellmembran** (lässt Stoffe hinein und hinaus), **Mitochondrien** („Kraftwerke“)
Nur Pflanzenzellen haben :: feste **Zellwand**, **Blattgrünkörner** (Chloroplasten) und große **Vakuole** (mit Zellsaft gefüllt)
Von der Zelle zum Körper :: **Zelle → Gewebe → Organ → Organismus** (Lebewesen)
Einzeller :: Das **Pantoffeltierchen** besteht aus einer einzigen Zelle. Es bewegt sich mit **Wimpern** und lebt in Teichen und Lacken.
Bakterien :: Einzeller **ohne echten Zellkern**. Viele sind nützlich (Joghurt, Darm), manche machen krank.
Das Mikroskop :: Licht scheint durch das Präparat. **Objektiv und Okular** vergrößern: 10 × 40 = **400-fach**
Richtig mikroskopieren :: Mit der **kleinsten Vergrößerung** beginnen, Tisch vorsichtig bewegen, mit dem Feintrieb scharf stellen.`,
    satz: `
Alle Lebewesen bestehen aus [Zellen].
Der [Zellkern] steuert die Zelle.
Die Zelle ist gefüllt mit [Zellplasma].
Die [Zellmembran] lässt Stoffe hinein und hinaus.
Nur Pflanzenzellen haben eine feste [Zellwand].
In den Blattgrünkörnern findet die [Fotosynthese] statt.
Mit Zellsaft gefüllt ist die [Vakuole].
Viele gleiche Zellen bilden ein [Gewebe].
Das Pantoffeltierchen ist ein [Einzeller].
Es bewegt sich mit [Wimpern].
Beim Mikroskop schaut man durch das [Okular].
Zuerst wählt man die [kleinste] Vergrößerung.
Das Präparat liegt auf dem [Objekttisch].`,
    wort: `
Zellkern = steuert die Zelle und enthält die Erbinformation
Zellwand = gibt der Pflanzenzelle Halt
Vakuole = mit Saft gefüllter Raum in der Pflanzenzelle
Gewebe = Verband aus vielen gleichen Zellen
Organ = Körperteil mit einer Aufgabe, z. B. Herz oder Blatt
Okular = Linse, durch die man hineinschaut
Objektiv = Linse nahe am Präparat
Präparat = Objekt, das man unter dem Mikroskop anschaut
Bakterie = sehr kleiner Einzeller ohne echten Zellkern
Einzeller = Lebewesen aus nur einer Zelle
Pantoffeltierchen = Winziges Lebewesen mit Wimpern im Teich
Deckglas = dünnes Glas, das man auf das Präparat legt
Wimpern = damit rudern manche winzige Lebewesen
Chloroplast = Blattgrünkorn, hier entsteht Zucker aus Licht`,
    rf: `
+ Pflanzen und Tiere bestehen aus Zellen.
+ Pflanzenzellen haben eine Zellwand.
+ Das Pantoffeltierchen besteht aus einer einzigen Zelle.
+ Viele Bakterien sind für uns nützlich.
+ Okular 10 und Objektiv 40 ergeben 400-fache Vergrößerung.
- Tierzellen haben Blattgrünkörner. => Nur Pflanzenzellen haben Blattgrünkörner.
- Der Zellkern ist mit Luft gefüllt. => Der Zellkern enthält die Erbinformation.
- Beim Mikroskopieren beginnt man mit der größten Vergrößerung. => Man beginnt mit der kleinsten Vergrößerung.
- Zellen kann man meistens mit freiem Auge sehen. => Die meisten Zellen sieht man nur mit dem Mikroskop.
- Ein Elefant hat viel größere Zellen als eine Maus. => Die Zellen sind ähnlich groß, der Elefant hat viel mehr davon.`,
    folge: [{ t: 'Zwiebelhaut unter dem Mikroskop', w: 'ZWIEBEL', s: `
Schneide eine Zwiebel und löse ein Stück dünne Haut ab.
Gib einen Tropfen Wasser auf den Objektträger.
Leg das Häutchen glatt in den Tropfen.
Leg das Deckglas schräg an und lass es sinken.
Leg das Präparat auf den Objekttisch.
Stell mit der kleinsten Vergrößerung scharf.
Zeichne, was du siehst.` }, { t: 'Vom Kleinen zum Großen', w: 'ZELLE', s: `
Zellkern
Zelle
Gewebe
Organ
Lebewesen` }],
    sort: [{ t: 'Welche Zelle hat das?', g: ['nur Pflanzenzelle', 'Pflanzen- und Tierzelle'], k: `
Zellwand|1
Blattgrünkörner|1
große Vakuole mit Zellsaft|1
Fotosynthese|1
Zellkern|2
Zellplasma|2
Zellmembran|2
Mitochondrien|2` }, { t: 'Ein Einzeller oder viele Zellen?', g: ['Einzeller', 'Vielzeller'], k: `
Pantoffeltierchen|1
Amöbe|1
Bakterie|1
Augentierchen|1
Regenwurm|2
Gänseblümchen|2
Mensch|2
Ameise|2
Fichte|2` }],
    wer: `
Ich bin der Chef in der Zelle. => Zellkern
Ich gebe der Pflanzenzelle eine feste Form. => Zellwand
Ich mache aus Licht, Wasser und CO₂ Zucker. => Blattgrünkorn
Ich sehe aus wie ein Hausschuh und lebe im Teich. => Pantoffeltierchen
Durch mich schaust du ins Mikroskop. => Okular
Ohne mich gäbe es kein Joghurt. => Bakterie`,
    weg: `
Zellkern, Zellplasma, Zellmembran, *Zellwand => Die Zellwand gibt es nur bei Pflanzenzellen (und Pilzen), nicht bei Tierzellen.
Okular, Objektiv, Objekttisch, *Thermometer => Das Thermometer gehört nicht zum Mikroskop.
Amöbe, Pantoffeltierchen, Bakterie, *Ameise => Die Ameise besteht aus vielen Zellen.
Herz, Lunge, Blatt, *Zellkern => Der Zellkern ist kein Organ.`,
    denk: `
Warum brauchen Pflanzen eine Zellwand, Tiere aber nicht? => Pflanzen haben kein Skelett. Die Zellwände geben ihnen Halt. Tiere müssen beweglich sein.
Zwiebelzellen haben keine Blattgrünkörner. Warum? => Die Zwiebel wächst unter der Erde. Ohne Licht gibt es keine Fotosynthese, Blattgrün wäre nutzlos.
Warum wird ein welker Salat im Wasser wieder knackig? => Die Zellen nehmen Wasser auf. Die Vakuolen füllen sich und drücken von innen gegen die Zellwände.
Warum muss ein Präparat sehr dünn sein? => Das Licht muss von unten hindurchscheinen, sonst sieht man nur Schwarz.`,
    geheim: `
WER STEUERT DIE ZELLE => der Zellkern
WAS HAT NUR DIE PFLANZENZELLE => z. B. die Zellwand
WORAUS BESTEHEN LEBEWESEN => aus Zellen`,
    bild: [{ t: 'Pflanzenzelle und Tierzelle', svg: () => F.zelle(), l: ['Zellwand', 'Zellmembran', 'Zellkern', 'Vakuole', 'Blattgrünkorn', 'Zellplasma'], f: `
Welche drei Teile fehlen bei der Tierzelle? => Zellwand, Vakuole und Blattgrünkörner
Male in beiden Zellen den Zellkern rot an. => Kontrolle: Der Kern liegt in der Pflanzenzelle am Rand, in der Tierzelle in der Mitte.` }, { t: 'Das Mikroskop', svg: () => F.mikroskop(), l: ['Okular', 'Tubus', 'Objektiv', 'Objekttisch', 'Triebrad', 'Lampe'], f: `
Womit stellt man das Bild scharf? => mit dem Triebrad (Grob- und Feintrieb)
Okular 10-fach, Objektiv 4-fach: Wie stark ist die Vergrößerung? => 40-fach` }],
    tun: `
F | Zwiebelhaut mikroskopieren | Zwiebel, Messer, Pinzette, Objektträger, Deckglas, Mikroskop | Zieh von einer Zwiebelschuppe das dünne Häutchen ab. ; Leg es in einen Tropfen Wasser und deck es zu. ; Schau zuerst mit der kleinsten Vergrößerung. ; Zeichne zwei Zellen. => Die Zellen liegen wie Ziegel nebeneinander. Zu sehen sind Zellwand und Zellkern, mit etwas Jod oder Tinte noch besser.
Z | Unsere Zelle als Stadt | Eine Zelle arbeitet wie eine Stadt. Zeichne sie so: Wer ist das Rathaus, wer das Kraftwerk, wer die Stadtmauer? => Rathaus = Zellkern ; Kraftwerk = Mitochondrien ; Stadtmauer = Zellwand oder Zellmembran ; Wasserspeicher = Vakuole ; Solaranlage = Blattgrünkörner
T | Ausflug ins Pantoffeltierchen | Du schrumpfst und triffst in einem Wassertropfen ein Pantoffeltierchen. Erzähle. => Wimpern, Form wie ein Hausschuh, frisst Bakterien ; Größe: etwa ein Viertel Millimeter`,
    loes: 'ZELLE TROPFEN LINSE GEWEBE'
  });
})();
