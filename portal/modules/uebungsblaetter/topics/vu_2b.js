/* VU 2. Klasse – Epoche 2: Kultur- und Naturraum Mittelmeer (Geschichte) */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-griechen', title: 'Das alte Griechenland', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Lesen_Buch-Stehend',
    frage: 'Alle vier Jahre legten die Griechen ihre Waffen nieder, um um die Wette zu laufen. **Was können wir noch von ihnen lernen?**',
    kann: ['Du kannst erklären, was eine Polis ist, und Athen mit Sparta vergleichen.', 'Du kennst wichtige Götter und die Olympischen Spiele.', 'Du kannst Beispiele nennen, was wir den Griechen verdanken.'],
    einstieg: 'Wörter an der Tafel: Demokratie, Theater, Olympiade, Mathematik, Alphabet. Aus welcher Sprache kommen sie?',
    mehr: 'Klassen-Olympiade mit Weitsprung aus dem Stand und Papierspeer ; Odysseus-Comic lesen ; Griechische Buchstaben: den eigenen Namen schreiben',
    info: `
Land und Meer :: Viele Berge, Inseln und Küsten. Darum wurden die Griechen **Seefahrer und Händler** und gründeten **Kolonien** rund ums Mittelmeer.
Die Polis :: Kein gemeinsamer Staat, sondern viele **Stadtstaaten**, z. B. **Athen, Sparta, Korinth**. Gemeinsam: Sprache, Götter, Spiele
Athen :: Handel, Kunst, Theater, **Demokratie**. Über der Stadt steht die **Akropolis** mit dem Parthenon-Tempel.
Sparta :: **Kriegerstaat**. Buben kamen mit 7 Jahren in die Kaserne. Auch Mädchen trieben Sport. Zwei Könige
Götter :: Sie wohnten auf dem **Olymp**: **Zeus** (Himmel), **Hera** (Ehe), **Poseidon** (Meer), **Athene** (Weisheit), Aphrodite (Liebe), Ares (Krieg), Hermes (Bote)
Olympische Spiele :: Seit **776 v. Chr.** in Olympia zu Ehren des Zeus. Nur freie Männer durften starten. Preis: **Olivenzweig**
Kriege :: Gegen die **Perser** (Marathon 490 v. Chr.) hielten viele zusammen, danach kämpften Athen und Sparta gegeneinander.
Alexander der Große :: König aus **Makedonien**. Er eroberte ab 334 v. Chr. ein Reich bis **Indien** und verbreitete die griechische Kultur.`,
    satz: `
Ein griechischer Stadtstaat hieß [Polis].
In [Athen] entstand die Demokratie.
Die Stadt [Sparta] war ein Kriegerstaat.
Der oberste Gott der Griechen war [Zeus].
Der Gott des Meeres hieß [Poseidon].
Die Götter wohnten auf dem Berg [Olymp].
Die ersten Olympischen Spiele fanden 776 v. Chr. in [Olympia] statt.
Die Sieger bekamen einen Zweig vom [Olivenbaum].
Der Burgberg von Athen heißt [Akropolis].
Bei Marathon besiegten die Athener die [Perser].
Der König aus Makedonien hieß [Alexander] der Große.
Sein Reich reichte bis nach [Indien].`,
    wort: `
Polis = griechischer Stadtstaat
Athen = Stadt der Kunst, des Handels und der Demokratie
Sparta = Stadt, in der sich alles um den Krieg drehte
Olympia = Ort der Wettkämpfe zu Ehren des Zeus
Akropolis = Burgberg mit Tempeln über Athen
Tempel = Haus für eine Göttin oder einen Gott
Poseidon = Gott des Meeres mit dem Dreizack
Athene = Göttin der Weisheit
Hermes = Götterbote mit Flügeln an den Schuhen
Orakel = Hier fragte man die Götter nach der Zukunft
Kolonie = neue Stadt, von Auswanderern gegründet
Theater = halbrunder Bau für Tragödien und Komödien
Philosoph = Denker, zum Beispiel Sokrates
Homer = Dichter, der von Troja und Odysseus erzählt
Marathon = Ort eines Sieges über die Perser, heute ein langer Lauf`,
    rf: `
+ Die Griechen lebten in vielen Stadtstaaten.
+ Bei den Olympischen Spielen durften nur Männer antreten.
+ In Sparta trainierten auch Mädchen.
+ Unser Wort Theater kommt aus dem Griechischen.
+ Alexander der Große kam aus Makedonien.
- Griechenland war ein einziges großes Reich mit einem König. => Griechenland bestand aus vielen selbständigen Stadtstaaten.
- Die Olympiasieger bekamen Goldmedaillen. => Die Olympiasieger bekamen einen Olivenzweig.
- Die Götter der Griechen machten nie Fehler. => Die Götter stritten, liebten und waren eifersüchtig wie Menschen.
- Athen war ein reiner Kriegerstaat. => Der Kriegerstaat war Sparta.
- Die Griechen konnten nicht gut zur See fahren. => Die Griechen waren gute Seefahrer und Händler.`,
    folge: [{ t: 'Geschichte Griechenlands', w: 'TEMPEL', s: `
776 v. Chr.: Erste Olympische Spiele
Um 750 v. Chr.: Griechen gründen Kolonien am Mittelmeer.
490 v. Chr.: Sieg über die Perser bei Marathon
447 v. Chr.: In Athen beginnt der Bau des Parthenon.
431 v. Chr.: Krieg zwischen Athen und Sparta
334 v. Chr.: Alexander zieht gegen das Perserreich.` }, { t: 'Fünf Tage in Olympia', w: 'SPORT', s: `
Die Athleten schwören, ehrlich zu kämpfen.
Wagenrennen und Fünfkampf
Großes Opfer für Zeus
Laufen, Ringen und Boxen
Siegerehrung und Festessen` }],
    sort: [{ t: 'Athen oder Sparta?', g: ['Athen', 'Sparta'], k: `
Volksversammlung|1
Theater und Kunst|1
Handel mit Schiffen|1
Akropolis|1
Buben lernen lesen und reden|1
zwei Könige|2
Kaserne ab 7 Jahren|2
Mädchen treiben Sport|2
bestes Landheer|2
einfache schwarze Suppe|2` }, { t: 'Göttin oder Gott?', g: ['Göttin', 'Gott'], k: `
Hera|1
Athene|1
Aphrodite|1
Artemis|1
Demeter|1
Zeus|2
Poseidon|2
Hermes|2
Ares|2
Apollon|2` }],
    wer: `
Ich schleudere Blitze, wenn ich wütend bin. => Zeus
Ich trage geflügelte Schuhe und bringe Nachrichten. => Hermes
Ich brauchte zehn Jahre für die Heimfahrt von Troja. => Odysseus
Ich eroberte mit meinem Pferd Bukephalos ein Weltreich. => Alexander der Große
Ich bin der Burgberg von Athen. => Akropolis
Auf mir wohnen die Götter. => Olymp`,
    weg: `
Athen, Sparta, Korinth, *Rom => Rom liegt in Italien.
Zeus, Hera, Athene, *Jupiter => Jupiter ist der römische Name des Zeus.
Laufen, Ringen, Speerwurf, *Fußball => Fußball war keine Disziplin im alten Olympia.
Sokrates, Platon, Aristoteles, *Alexander => Alexander war Feldherr, die anderen waren Philosophen.`,
    denk: `
Warum entstand in Griechenland kein einziger großer Staat? => Berge und Meer trennten die Städte voneinander. Jede Polis wollte selbst bestimmen.
Möchtest du lieber in Athen oder in Sparta aufwachsen? Begründe. => eigene Meinung mit Grund, zum Beispiel Athen wegen Theater und Schule, Sparta wegen Sport und Gemeinschaft
Warum ruhten während der Spiele die Kriege? => Damit alle sicher nach Olympia reisen konnten. Die Spiele waren ein Fest für Zeus und verbanden die Griechen.
Was unterscheidet die Olympischen Spiele heute von damals? => heute: Frauen, alle Länder, Medaillen, Winterspiele, Fernsehen. Damals: nur freie Griechen, Olivenzweig, Fest für Zeus`,
    geheim: `
WER WOHNT AUF DEM OLYMP => die Götter
WAS BEKAM DER SIEGER => einen Olivenzweig
WIE HEISST EIN STADTSTAAT => Polis`,
    zeit: `
-776 | 776 v. Chr. = Erste Olympische Spiele
-508 | 508 v. Chr. = In Athen beginnt die Demokratie.
-490 | 490 v. Chr. = Schlacht bei Marathon
-431 | 431 v. Chr. = Krieg zwischen Athen und Sparta
-334 | 334 v. Chr. = Alexander zieht nach Asien.
-146 | 146 v. Chr. = Die Römer erobern Griechenland.`,
    bild: [{ t: 'Ein griechischer Tempel', svg: () => F.tempel(), l: ['Giebel', 'Kapitell', 'Säule', 'Stufen', 'Raum für das Götterbild', 'Gebälk'], f: `
Wie viele Säulen stehen an der Vorderseite? => sechs
Welches Gebäude in Österreich sieht so ähnlich aus? => z. B. das Parlament in Wien` }],
    tun: `
Z | Neue Vase aus Athen | Die Griechen malten Geschichten auf Vasen, schwarz auf orange. Zeichne eine Vase mit einer Szene aus deinem Leben. => Vasenform ; Figuren von der Seite ; Muster am Rand
T | Reporter in Olympia | Schreib eine Radioreportage vom Wagenrennen im Jahr 400 v. Chr. => Ort, Hitze, Staub, Zuschauer ; spannende Sprache ; Siegerehrung mit Olivenzweig
S | Eine griechische Gottheit | Name; Zuständig für; Zeichen oder Tier; Verwandte; Eine Geschichte über sie; Römischer Name => z. B. Athene; Weisheit und Handwerk; Eule; Tochter des Zeus; Sie wurde aus dem Kopf des Zeus geboren; Minerva`,
    loes: 'ZEUS POLIS ATHEN SÄULE'
  });

  UB.vu({
    id: 'vu-demokratie', title: 'Demokratie und andere Herrschaftsformen', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Lob_Klemmbrett',
    frage: 'In Athen warf man Scherben in einen Topf, um einen Politiker loszuwerden. **Wer bestimmt eigentlich, und wer darf mitreden?**',
    kann: ['Du kannst Monarchie, Aristokratie, Diktatur und Demokratie unterscheiden.', 'Du kannst erklären, wie die Demokratie in Athen funktionierte.', 'Du kannst sie mit der Demokratie in Österreich vergleichen.'],
    einstieg: 'Drei Wege, das nächste Klassenspiel zu bestimmen: Einer entscheidet, die Größten entscheiden, alle stimmen ab. Ausprobieren und vergleichen.',
    mehr: 'Klassensprecherwahl mit Wahlzelle und Stimmzettel ; Gemeinderat besuchen ; Demokratiewebstatt des Parlaments',
    info: `
Wer herrscht? :: **Monarchie**: eine Person, durch Erbe. **Aristokratie**: wenige Adelige. **Demokratie**: das Volk. **Diktatur**: eine Person oder Partei, mit Gewalt
Das Wort Demokratie :: Griechisch **demos** = Volk, **kratein** = herrschen: „Herrschaft des Volkes“
Athen um 450 v. Chr. :: In der **Volksversammlung** stimmten die Bürger selbst über Gesetze und Krieg ab. Viele Ämter wurden **ausgelost**.
Das Scherbengericht :: Wer zu mächtig wurde, konnte für **10 Jahre verbannt** werden. Man ritzte den Namen in eine Scherbe.
Wer durfte nicht mitreden? :: **Frauen, Sklaven, Fremde**. Nur etwa **jeder Zehnte** hatte ein Stimmrecht.
Demokratie heute :: Wir wählen **Vertreter** in den **Nationalrat** (183 Abgeordnete). In Österreich darf man ab **16 Jahren** wählen.
Regeln fürs Wählen :: **Allgemein, gleich, geheim, frei, persönlich, unmittelbar**. Jede Stimme zählt gleich viel.
Das braucht Demokratie :: Menschenrechte, **freie Medien**, unabhängige Gerichte, Schutz von **Minderheiten** und Menschen, die mitmachen`,
    satz: `
Demokratie bedeutet Herrschaft des [Volkes].
Das Wort kommt aus dem [Griechischen].
In einer [Monarchie] herrscht ein König oder eine Königin.
In einer [Diktatur] darf man die Regierung nicht frei kritisieren.
In Athen traf man sich zur [Volksversammlung].
Frauen und [Sklaven] durften in Athen nicht mitbestimmen.
Beim Scherbengericht ritzte man einen [Namen] in eine Tonscherbe.
In Österreich wählt man Vertreter in den [Nationalrat].
Wählen darf man bei uns ab [16] Jahren.
Die Wahl ist [geheim], niemand darf zuschauen.
Jede Stimme zählt [gleich] viel.
In einer Demokratie dürfen Zeitungen frei [berichten].`,
    wort: `
Demokratie = Das Volk bestimmt
Monarchie = Eine Person herrscht, meist durch Erbe
Diktatur = Einer oder eine Partei herrscht mit Gewalt
Aristokratie = Wenige Adelige herrschen
Wahl = Abstimmung über Vertreter
Bürger = Mitglied eines Staates mit Rechten
Parlament = Hier beschließen Abgeordnete die Gesetze
Partei = Gruppe mit gemeinsamen politischen Zielen
Minderheit = kleinere Gruppe in einem Land
Kompromiss = Lösung, bei der alle ein wenig nachgeben
Verbannung = Strafe, bei der man die Stadt verlassen muss
Stimmzettel = Auf ihm kreuzt man an
Mehrheit = mehr als die Hälfte
Opposition = Parteien, die nicht in der Regierung sind`,
    rf: `
+ In Athen stimmten die Bürger selbst über Gesetze ab.
+ In Österreich darf man mit 16 wählen.
+ Eine Monarchie kann heute auch demokratisch sein, zum Beispiel Schweden.
+ In einer Demokratie gibt es mehrere Parteien.
+ Auch die Klassensprecherwahl ist Demokratie.
- In Athen durften alle Menschen abstimmen. => Nur freie Bürger durften abstimmen, keine Frauen, Sklaven und Fremden.
- In einer Demokratie darf die Mehrheit alles. => Auch die Mehrheit muss die Menschenrechte und Minderheiten achten.
- Bei der Wahl muss man laut sagen, wen man wählt. => Die Wahl ist geheim.
- In einer Diktatur kann man die Regierung einfach abwählen. => In einer Diktatur gibt es keine freien Wahlen.
- Der Bundespräsident wird vererbt. => Der Bundespräsident wird vom Volk gewählt.`,
    folge: [{ t: 'So wählt man in Österreich', w: 'STIMME', s: `
Du bekommst eine Wahlinformation nach Hause.
Du gehst mit einem Ausweis ins Wahllokal.
Du bekommst Stimmzettel und Kuvert.
In der Wahlzelle kreuzt du allein an.
Du wirfst das Kuvert in die Wahlurne.
Am Abend werden die Stimmen ausgezählt.` }],
    sort: [{ t: 'Demokratie oder Diktatur?', g: ['Demokratie', 'Diktatur'], k: `
geheime Wahl|1
mehrere Parteien|1
freie Zeitungen|1
unabhängige Gerichte|1
Man darf demonstrieren|1
nur eine Partei|2
Gegner kommen ins Gefängnis|2
Zeitungen werden kontrolliert|2
Gesetze gelten nicht für alle|2` }, { t: 'Athen damals oder Österreich heute?', g: ['Athen damals', 'Österreich heute'], k: `
Bürger stimmen auf dem Hügel ab|1
Ämter werden ausgelost|1
Scherbengericht|1
Frauen dürfen nicht mitreden|1
Nationalrat|2
Wahl ab 16|2
Frauen und Männer wählen|2
Briefwahl|2` }],
    wer: `
Mein Name heißt „Herrschaft des Volkes“. => Demokratie
Auf mir steht der Name eines Politikers, der gehen soll. => Tonscherbe
Bei mir erbt man die Krone. => Monarchie
In mir bist du ganz allein mit deinem Kreuz. => Wahlzelle
Ich habe 183 Mitglieder und beschließe Gesetze. => Nationalrat
Bei mir geben beide Seiten ein Stück nach. => Kompromiss`,
    weg: `
geheim, frei, gleich, *vererbt => Wahlen sind geheim, frei und gleich. Vererbt wird nur eine Krone.
Nationalrat, Bundesrat, Landtag, *Schulhof => Der Schulhof beschließt keine Gesetze.
Monarchie, Diktatur, Demokratie, *Olympiade => Die Olympiade ist keine Herrschaftsform.
Klassenrat, Schülervertretung, Wahl, *Faustrecht => Beim Faustrecht gewinnt der Stärkere, nicht die Mehrheit.`,
    denk: `
Warum stimmen heute nicht alle 9 Millionen Menschen über jedes Gesetz ab? => Das wäre zu aufwendig. Darum wählen wir Vertreterinnen und Vertreter. Über besonders wichtige Fragen kann es eine Volksabstimmung geben.
War Athen wirklich demokratisch? => Für seine Zeit ja, weil viele mitreden durften. Nach heutigen Regeln nein, weil Frauen, Sklaven und Fremde ausgeschlossen waren.
Die Mehrheit der Klasse will, dass ein Kind nie mitspielen darf. Ist das demokratisch? => Nein. Auch die Mehrheit muss die Rechte jedes Einzelnen achten.
Warum ist es wichtig, dass eine Wahl geheim ist? => Niemand kann unter Druck gesetzt oder bestraft werden. So wählt man wirklich frei.`,
    geheim: `
AB WANN DARF MAN WAEHLEN => ab 16 Jahren
WAS HEISST DEMOS => Volk
WER DURFTE NICHT MITREDEN => Frauen, Sklaven und Fremde`,
    daten: [{ t: 'Wer durfte in Athen abstimmen?', i: 'Wenn Athen um 430 v. Chr. nur 100 Einwohner gehabt hätte (ungefähre Schätzung).', h: () => F.saeulen({ d: [['Bürger|(Männer)', 12], ['Frauen und Kinder|der Bürger', 38], ['Fremde', 12], ['Sklaven', 38]], max: 40, step: 10, val: true, y: 'von 100' }), q: `
Wie viele von 100 Menschen durften abstimmen? => etwa 12
Wie viele von 100 waren Sklaven? => etwa 38
Wie viele durften nicht abstimmen? => 88
Die Zahlen sind geschätzt. Warum weiß man es nicht genau? => Es gab keine vollständigen Listen. Forschende rechnen mit Funden und alten Texten.` }],
    zeit: `
-508 | 508 v. Chr. = Demokratie in Athen
1215 | 1215 = Magna Carta in England
1789 | 1789 = Französische Revolution
1918 | 1918 = Wahlrecht für Frauen in Österreich
1945 | 1945 = Neubeginn der Demokratie in Österreich
2007 | 2007 = Wählen ab 16 in Österreich`,
    tun: `
S | Unser Klassenrat | Das wollen wir besprechen; Vorschlag 1; Vorschlag 2; So stimmen wir ab; Ergebnis; Unser Kompromiss => eigenes Thema; eigener Vorschlag; anderer Vorschlag; z. B. geheim mit Zetteln; Zahl der Stimmen; gemeinsame Lösung
D | Auch 14-Jährige sollen wählen dürfen. | Gesetze betreffen auch sie; sie lernen Verantwortung; es geht um ihre Zukunft => ihnen fehlt noch Erfahrung; sie sind leicht zu beeinflussen; mit 16 ist es früh genug
T | Scherbengericht | Ein mächtiger Politiker soll Athen verlassen. Schreib eine kurze Rede dafür oder dagegen. => Anrede „Bürger von Athen!“ ; zwei Gründe ; Aufforderung zur Abstimmung`,
    loes: 'WAHL VOLK STIMME RECHT'
  });

  UB.vu({
    id: 'vu-rom', title: 'Rom: Stadt, Reich und Alltag', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Lesen_Buch-Sitzend',
    frage: 'Von einem Dorf am Tiber zum Herrscher über das ganze Mittelmeer. **Wie lebte man in Rom, und wer musste dafür arbeiten?**',
    kann: ['Du kannst erzählen, wie aus Rom ein Weltreich wurde.', 'Du kannst den Alltag in einem römischen Haus beschreiben.', 'Du kannst erklären, was Sklaverei bedeutet, und dazu Stellung nehmen.'],
    einstieg: 'Römische Zahlen im Klassenzimmer suchen oder den eigenen Geburtstag schreiben. Was ist daran mühsam?',
    mehr: 'Römermuseum Flavia Solva bei Leibnitz ; Römisch kochen: Moretum (Kräuterkäse) ; Mosaik aus Papierquadraten',
    info: `
Der Anfang :: Sage: **Romulus und Remus**, von einer Wölfin gerettet, gründeten Rom **753 v. Chr.** Tatsächlich entstand es aus Dörfern am **Tiber**.
Republik :: Ab etwa 509 v. Chr. regierten zwei **Konsuln** für ein Jahr. Der **Senat** beriet sie. **Patrizier** (Adel) und **Plebejer** (Volk) stritten um Rechte.
Weltreich :: Mit dem **Heer der Legionäre** eroberte Rom Italien, dann **Karthago** (Hannibal!) und das ganze Mittelmeer: „mare nostrum“, unser Meer
Straßen und Wasser :: „Alle Wege führen nach Rom.“ **Aquädukte** brachten Wasser. Dazu Thermen, Abwasserkanäle, Beton
Reich und Arm :: Reiche wohnten im **Domus** mit Atrium und Garten, Arme in hohen Mietshäusern (**Insulae**), eng und feuergefährlich.
Brot und Spiele :: **Gladiatoren** kämpften im **Kolosseum** (50 000 Plätze), Wagenrennen gab es im Circus Maximus.
Sklaverei :: Sklaven waren **Eigentum** ihres Herrn: Kriegsgefangene oder Kinder von Sklaven. Sie arbeiteten im Haus, am Feld und in **Bergwerken**. **Spartacus** führte 73 v. Chr. einen Aufstand an.
Römer in Österreich :: Provinzen **Noricum** und Pannonien. Städte: **Carnuntum**, Flavia Solva, Vindobona (Wien), Iuvavum (Salzburg)`,
    satz: `
Der Sage nach wurde Rom im Jahr [753] v. Chr. gegründet.
Die Zwillinge hießen Romulus und [Remus].
Rom liegt am Fluss [Tiber].
In der Republik regierten zwei [Konsuln].
Der Rat der Ältesten hieß [Senat].
Hannibal war ein Feldherr aus [Karthago].
Durch [Aquädukte] floss das Wasser in die Stadt.
Reiche Familien wohnten in einem [Domus].
Im [Kolosseum] kämpften Gladiatoren.
Sklaven waren das [Eigentum] ihres Herrn.
Den großen Sklavenaufstand führte [Spartacus] an.
Unsere Gegend gehörte zur Provinz [Noricum].`,
    wort: `
Senat = Rat der mächtigen Männer in Rom
Konsul = einer der zwei höchsten Beamten der Republik
Legionär = römischer Soldat
Patrizier = Adeliger in Rom
Plebejer = Bürger aus dem einfachen Volk
Aquädukt = Wasserleitung auf Bögen
Gladiator = Kämpfer in der Arena
Kolosseum = riesiges Amphitheater in Rom
Forum = Marktplatz und Zentrum der Stadt
Atrium = Innenhof im Haus der Reichen
Toga = weißes Wollgewand der Bürger
Therme = öffentliches Bad
Latein = Sprache der Römer
Sklave = unfreier Mensch, der verkauft werden konnte
Carnuntum = große Römerstadt in Niederösterreich`,
    rf: `
+ Die Römer bauten Straßen durch das ganze Reich.
+ Viele Wörter im Deutschen kommen aus dem Lateinischen, zum Beispiel Fenster und Mauer.
+ In Carnuntum gab es eine Gladiatorenschule.
+ Manche Sklaven wurden freigelassen.
+ Arme Römer wohnten in hohen Mietshäusern.
- Alle Römer lebten in großen Villen. => Die meisten lebten eng in Mietshäusern.
- Sklaven bekamen einen guten Lohn. => Sklaven gehörten ihrem Herrn und hatten keine Rechte.
- Gladiatoren waren immer freiwillige Sportler. => Die meisten Gladiatoren waren Sklaven, Gefangene oder Verurteilte.
- Die Römer kamen nie nach Österreich. => Hier gab es die Provinzen Noricum, Rätien und Pannonien.
- In der Republik regierte ein König. => In der Republik regierten zwei Konsuln, für je ein Jahr gewählt.`,
    folge: [{ t: 'Aufstieg Roms', w: 'LEGION', s: `
753 v. Chr.: Gründung der Stadt (Sage)
Um 509 v. Chr.: Der letzte König wird vertrieben.
Um 270 v. Chr.: Rom beherrscht Italien.
218 v. Chr.: Hannibal zieht mit Elefanten über die Alpen.
146 v. Chr.: Karthago wird zerstört.
Um 15 v. Chr.: Noricum kommt zum Römischen Reich.` }, { t: 'Ein Tag in Rom', w: 'THERME', s: `
Aufstehen bei Sonnenaufgang, Brot mit Honig
Am Vormittag Schule oder Arbeit
Zu Mittag ein kleiner Imbiss
Am Nachmittag geht man in die Bäder.
Am Abend das große Essen, Reiche liegen dabei.
Bei Dunkelheit: Öllampen löschen, schlafen` }],
    sort: [{ t: 'Reich, arm oder Sklave?', g: ['reiche Familie', 'arme Familie', 'Sklavin oder Sklave'], k: `
Domus mit Garten|1
Hauslehrer für die Kinder|1
Festmahl im Liegen|1
Toga mit Purpurstreifen|1
Mietwohnung im 5. Stock|2
Getreide vom Staat|2
Angst vor Bränden|2
Arbeit als Tagelöhner|2
kann verkauft werden|3
Arbeit im Bergwerk|3
trägt manchmal ein Halsband|3
bekommt keinen Lohn|3` }, { t: 'Von den Römern oder jünger?', g: ['schon bei den Römern', 'erst viel später'], k: `
Fußbodenheizung|1
Wasserleitung|1
Beton|1
Mietshaus|1
warmes Essen am Straßenstand|1
Buchdruck|2
Dampfmaschine|2
Erdäpfel|2
Papiergeld|2` }],
    wer: `
Eine Wölfin gab mir Milch. => Romulus
Ich zog mit Elefanten über die Alpen. => Hannibal
Ich fasse 50 000 Zuschauer und stehe heute noch. => Kolosseum
Ich war Gladiator und führte die Sklaven in die Freiheit. => Spartacus
Ich trage Wasser auf hohen Bögen in die Stadt. => Aquädukt
Ich marschiere 30 Kilometer am Tag mit 30 Kilo Gepäck. => Legionär`,
    weg: `
Atrium, Triclinium, Peristyl, *Garage => Eine Garage gab es im römischen Haus nicht.
Tiber, Donau, Rhein, *Amazonas => Der Amazonas liegt in Südamerika, die anderen flossen im Römischen Reich.
Carnuntum, Vindobona, Iuvavum, *Karthago => Karthago lag in Nordafrika, die anderen in Österreich.
Jupiter, Mars, Venus, *Zeus => Zeus ist der griechische Name.`,
    denk: `
Warum wuchs das Römische Reich so schnell? => gut ausgebildetes Heer, Straßen, kluge Verträge mit Besiegten, Reichtum durch Beute und Sklaven
Warum war die Sklaverei ein großes Unrecht? => Menschen wurden wie Dinge gekauft und verkauft. Sie hatten keine Freiheit, keine Rechte und konnten bestraft werden, wie der Herr wollte.
Gibt es heute noch Sklaverei? => Sie ist überall verboten. Trotzdem werden Millionen Menschen zur Arbeit gezwungen oder verkauft, zum Beispiel in Minen, auf Feldern oder in Haushalten.
Was meinte ein Dichter mit „Brot und Spiele“? => Die Herrscher gaben dem Volk Getreide und Unterhaltung, damit es zufrieden war und keine Fragen stellte.`,
    geheim: `
WER RETTETE DIE ZWILLINGE => eine Wölfin
WIE HIESS DIE PROVINZ => Noricum
WAS SPRACHEN DIE ROEMER => Latein`,
    zeit: `
-753 | 753 v. Chr. = Gründung Roms (Sage)
-509 | um 509 v. Chr. = Rom wird Republik.
-218 | 218 v. Chr. = Hannibal zieht über die Alpen.
-146 | 146 v. Chr. = Karthago wird zerstört.
-73 | 73 v. Chr. = Aufstand des Spartacus
-15 | um 15 v. Chr. = Noricum wird römisch.
80 | 80 n. Chr. = Eröffnung des Kolosseums`,
    bild: [{ t: 'Grundriss eines Domus', svg: () => F.domus(), l: ['Eingang', 'Laden', 'Atrium', 'Regenwasserbecken', 'Schlafzimmer', 'Arbeitszimmer', 'Speisezimmer', 'Garten mit Säulen'], f: `
Woher kam das Wasser im Becken? => vom Regen, das Dach über dem Atrium war offen
Warum gab es zur Straße hin kaum Fenster? => Schutz vor Lärm, Staub und Dieben` }],
    tun: `
T | Zwei Tagebücher | Schreib je drei Sätze: Tochter des Hausherrn und Küchensklavin erzählen vom selben Tag. => gleicher Tag, zwei Sichtweisen ; Unterschied in Arbeit, Essen, Freiheit
Z | Mosaik | Zeichne ein kleines Mosaik aus Quadraten: ein Tier, eine Blume oder ein Muster. => kleine Quadrate ; wenige Farben ; Rahmen aus Muster
S | Eine Römerstadt in Österreich | Name damals; Name heute; Provinz; Lage; Gebäude; Funde => z. B. Carnuntum; Petronell-Carnuntum und Bad Deutsch-Altenburg; Pannonien; an der Donau; Therme, Amphitheater; Heidentor, Mosaike`,
    loes: 'SENAT FORUM TIBER STRASSE'
  });

  UB.vu({
    id: 'vu-caesar', title: 'Cäsar, Kleopatra und das Ende Roms', area: 'vu-mittelmeer', klassen: [2], img: 'MiniHoS_Pose_Selbstbewusst',
    frage: '23 Dolchstiche beendeten sein Leben, aber jeden Sommer schreiben wir seinen Namen in den Kalender. **Wer war Cäsar, und warum ging Rom unter?**',
    kann: ['Du kannst Cäsars Aufstieg und Tod erzählen.', 'Du kannst erklären, welche Rolle Kleopatra und Augustus spielten.', 'Du kannst Gründe für den Untergang des Weströmischen Reiches nennen.'],
    einstieg: 'Was haben „Kaiser“, „Zar“ und der Monat Juli gemeinsam? Sie kommen alle von einem einzigen Mann.',
    mehr: 'Hörspiel der Verschwörer aufnehmen ; Geheimschrift nach Cäsar: jeden Buchstaben um drei verschieben ; Asterix: Was stimmt, was ist erfunden?',
    info: `
Cäsar :: Feldherr und Politiker (**100–44 v. Chr.**). Er eroberte **Gallien** (Frankreich) und schrieb selbst darüber.
Über den Rubikon :: **49 v. Chr.** zog er mit seinem Heer nach Rom: „Der Würfel ist gefallen.“ Er gewann den Bürgerkrieg und wurde **Diktator auf Lebenszeit**.
Kleopatra :: Letzte **Pharaonin** Ägyptens, klug, sprach viele Sprachen. Sie verbündete sich mit Cäsar, um ihre Macht zu sichern, später mit **Marcus Antonius**.
Die Iden des März :: Am **15. März 44 v. Chr.** ermordeten Senatoren Cäsar. Sie hatten Angst, er werde König. Unter ihnen war **Brutus**.
Augustus :: Cäsars Großneffe **Octavian** siegte über Antonius und Kleopatra. **27 v. Chr.** wurde er als Augustus der erste **Kaiser**. Es begann eine lange Friedenszeit.
Das Christentum :: Zuerst verfolgt, **313** von Kaiser **Konstantin** erlaubt, **380** Staatsreligion
Teilung 395 :: **Weströmisches Reich** (Rom) und **Oströmisches Reich** (Konstantinopel, bis 1453)
Untergang :: Zu großes Reich, teure Kriege, Streit um den Thron, Krankheiten, Angriffe in der **Völkerwanderung**. **476** wurde der letzte Kaiser im Westen abgesetzt.`,
    satz: `
Cäsar eroberte [Gallien], das heutige Frankreich.
Als er den Fluss [Rubikon] überschritt, begann ein Bürgerkrieg.
Danach wurde er [Diktator] auf Lebenszeit.
Kleopatra war die letzte Pharaonin von [Ägypten].
Am 15. [März] 44 v. Chr. wurde Cäsar ermordet.
Einer der Mörder hieß [Brutus].
Der erste römische Kaiser war [Augustus].
Kaiser [Konstantin] erlaubte im Jahr 313 das Christentum.
Im Jahr [395] wurde das Reich geteilt.
Die Hauptstadt des Ostreiches war [Konstantinopel].
In der [Völkerwanderung] zogen viele Stämme durch Europa.
Das Weströmische Reich endete im Jahr [476].`,
    wort: `
Cäsar = Feldherr und Diktator, ermordet 44 v. Chr.
Kleopatra = letzte Herrscherin aus der Familie der Ptolemäer
Augustus = erster Kaiser Roms
Brutus = einer der Mörder an den Iden des März
Gallien = heutiges Frankreich
Rubikon = Fluss, den kein Feldherr mit Heer überschreiten durfte
Diktator = Alleinherrscher
Bürgerkrieg = Krieg zwischen Menschen desselben Landes
Konstantin = Kaiser, der das Christentum erlaubte
Limes = befestigte Grenze des Römischen Reiches
Germanen = Völker nördlich des Limes
Hunnen = Reitervolk aus Asien
Alexandria = Hafenstadt mit berühmter Bibliothek
Konstantinopel = heute Istanbul`,
    rf: `
+ Der Monat Juli ist nach Julius Cäsar benannt.
+ Kleopatra sprach mehrere Sprachen.
+ Das Wort Kaiser kommt von Cäsar.
+ Das Oströmische Reich bestand noch fast 1 000 Jahre länger.
+ Nach dem Ende Roms lebten Latein und Straßen weiter.
- Cäsar war der erste Kaiser Roms. => Der erste Kaiser war Augustus.
- Kleopatra war eine Römerin. => Kleopatra war Herrscherin von Ägypten, ihre Familie stammte aus Makedonien.
- Cäsar starb in einer Schlacht. => Cäsar wurde von Senatoren ermordet.
- Das Römische Reich ging an einem einzigen Tag unter. => Der Untergang dauerte viele Jahrzehnte und hatte mehrere Gründe.
- Die Christen durften in Rom immer frei beten. => Die Christen wurden lange verfolgt, erst 313 wurde das Christentum erlaubt.`,
    folge: [{ t: 'Cäsars Leben', w: 'DOLCHE', s: `
100 v. Chr.: Geburt in Rom
58 v. Chr.: Er beginnt, Gallien zu erobern.
49 v. Chr.: Er überschreitet den Rubikon.
48 v. Chr.: In Ägypten trifft er Kleopatra.
44 v. Chr., Februar: Diktator auf Lebenszeit
44 v. Chr., 15. März: Ermordung im Senat` }, { t: 'Rom geht zu Ende', w: 'LIMES', s: `
313: Das Christentum wird erlaubt.
375: Die Hunnen kommen, die Völkerwanderung beginnt.
395: Das Reich wird geteilt.
410: Westgoten plündern Rom.
476: Der letzte Kaiser im Westen wird abgesetzt.` }],
    sort: [{ t: 'Wer war es?', g: ['Cäsar', 'Kleopatra', 'Augustus'], k: `
eroberte Gallien|1
überschritt den Rubikon|1
wurde im Senat ermordet|1
Der Juli heißt nach ihm|1
regierte in Alexandria|2
war Pharaonin|2
verbündete sich mit Antonius|2
sprach viele Sprachen|2
war der erste Kaiser|3
hieß früher Octavian|3
brachte eine lange Friedenszeit|3` }, { t: 'Grund für den Untergang oder nicht?', g: ['Grund', 'kein Grund'], k: `
Das Reich war zu groß.|1
Streit um den Thron|1
teure Kriege|1
Angriffe von Germanen und Hunnen|1
Seuchen|1
ein Vulkanausbruch in Rom|2
Erfindung des Buchdrucks|2
Angriff der Wikinger|2
Verbot der Toga|2` }],
    wer: `
„Ich kam, sah und siegte.“ => Cäsar
Ich ließ mich in einem Teppich zu Cäsar tragen, so die Sage. => Kleopatra
Cäsar vertraute mir, und ich hielt einen Dolch in der Hand. => Brutus
Ich gab dem Monat August meinen Namen. => Augustus
Ich ließ die Christen in Frieden beten. => Konstantin
Wir kamen auf schnellen Pferden aus dem Osten. => Hunnen`,
    weg: `
Cäsar, Augustus, Konstantin, *Alexander => Alexander war König von Makedonien und lebte früher.
Gallien, Ägypten, Noricum, *China => China gehörte nie zum Römischen Reich.
313, 395, 476, *1492 => 1492 kam Kolumbus nach Amerika.
Brutus, Cassius, Senatoren, *Kleopatra => Kleopatra gehörte nicht zu Cäsars Mördern.`,
    denk: `
Warum ermordeten die Senatoren Cäsar? => Er hatte zu viel Macht. Sie fürchteten um die Republik und um ihren eigenen Einfluss.
Haben die Mörder ihr Ziel erreicht? => Nein. Es folgte wieder Bürgerkrieg, und danach regierten Kaiser. Die Republik kam nicht zurück.
In vielen Filmen geht es nur um Kleopatras Schönheit. Warum ist das ungerecht? => Sie war eine kluge Politikerin, sprach viele Sprachen und führte ein reiches Land. Vieles schrieben ihre Gegner.
Was ist von den Römern bis heute geblieben? => Sprache (Latein), Straßen, Recht, Kalender, Bauwerke, Städte, Wein in Österreich`,
    geheim: `
WAS SAGTE CAESAR AM RUBIKON => Der Würfel ist gefallen.
WER WAR DER ERSTE KAISER => Augustus
WANN ENDETE WESTROM => 476`,
    zeit: `
-58 | 58 v. Chr. = Cäsar beginnt den Krieg in Gallien.
-49 | 49 v. Chr. = Cäsar überschreitet den Rubikon.
-44 | 44 v. Chr. = Cäsar wird ermordet.
-30 | 30 v. Chr. = Tod Kleopatras, Ägypten wird römisch.
-27 | 27 v. Chr. = Augustus wird Kaiser.
313 | 313 = Das Christentum wird erlaubt.
395 | 395 = Teilung des Reiches
476 | 476 = Ende des Weströmischen Reiches`,
    tun: `
T | Schlagzeile am 16. März | Schreib einen Zeitungsbericht über Cäsars Tod. Lass einen Senator und einen Bäcker zu Wort kommen. => Wer, was, wann, wo, warum ; zwei verschiedene Meinungen
I | Interview mit Kleopatra | Stell ihr vier Fragen und erfinde passende Antworten. => Warum haben Sie sich mit Cäsar verbündet? ; Wie viele Sprachen sprechen Sie? ; Was denken die Römer über Sie? ; Wovor haben Sie Angst?
D | Der Mord an Cäsar war richtig. | Er war ein Alleinherrscher; die Republik sollte gerettet werden; es gab keine andere Möglichkeit, ihn abzusetzen => Mord ist keine Lösung; er brachte neuen Krieg; viele im Volk mochten Cäsar`,
    loes: 'KAISER DOLCH LIMES MACHT'
  });
})();
