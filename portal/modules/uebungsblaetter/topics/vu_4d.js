/* VU 4. Klasse – Epoche 3: Boden und Rohstoffe */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-boden', title: 'Lebensraum Boden', area: 'vu-boden', klassen: [4], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'In einer Handvoll Erde leben mehr Lebewesen als Menschen auf der ganzen Welt. **Was tun sie dort, und warum verschwindet der Boden?**',
    kann: ['Du kannst den Aufbau und die Entstehung des Bodens beschreiben.', 'Du kennst Bodentiere und ihre Aufgabe im Kreislauf der Stoffe.', 'Du kannst Ursachen und Folgen der Bodenzerstörung erklären und Lösungen nennen.'],
    einstieg: 'Zwei Unterhosen aus Baumwolle vergraben, eine im Acker, eine im Garten. Nach zwei Monaten ausgraben: Welcher Boden lebt? (oder Fotos zeigen)',
    mehr: 'Bodentiere mit Trichter und Lampe fangen und bestimmen ; Fingerprobe: Sand, Lehm oder Ton? ; Regenwurm-Schaukasten',
    info: `
Was ist Boden? :: Gemisch aus **Mineralien, Humus, Wasser, Luft** und Lebewesen. **Ein Zentimeter** braucht 100 Jahre und mehr.
Entstehung :: Gestein **verwittert** durch Frost, Wasser und Wurzeln. Pflanzenreste werden zu **Humus**.
Schichten (Horizonte) :: **Streu**, **Oberboden** (dunkel, humusreich), **Unterboden** (heller, mineralisch), **Ausgangsgestein**
Bodenarten :: **Sand** (Wasser rinnt durch), **Schluff**, **Ton** (dicht, klebrig). Die Mischung **Lehm** ist besonders fruchtbar.
Bodentiere :: **Regenwurm** (lockert, macht Humus), Assel, Tausendfüßer, Springschwanz, Schnecke, Maulwurf. Dazu **Pilze und Bakterien**
Kreislauf :: Pflanzen wachsen → sterben ab → **Zersetzer** machen daraus **Mineralstoffe** → Pflanzen nehmen sie auf.
Gefahren :: **Versiegelung** (Österreich: rund 6,5 Hektar pro Tag neu beansprucht), **Erosion**, schwere Maschinen, zu viel Dünger und Gifte
Schutz :: **Bio-Landbau** (Kompost, Fruchtfolge, keine künstlichen Gifte), Mulch, Hecken, alte Gebäude nützen statt neu bauen`,
    satz: `
Boden entsteht durch die [Verwitterung] von Gestein.
Die dunkle, fruchtbare Erde heißt [Humus].
Die oberste Schicht mit viel Leben nennt man [Oberboden].
Durch [Sand] rinnt Wasser sehr schnell.
Eine gute Mischung aus Sand, Schluff und Ton heißt [Lehm].
Der [Regenwurm] lockert den Boden und zieht Blätter in die Erde.
Pilze und Bakterien sind [Zersetzer].
Sie machen aus toten Resten wieder [Mineralstoffe].
Wenn Boden unter Asphalt verschwindet, nennt man das [Versiegelung].
Wenn Wind und Wasser den Boden abtragen, heißt das [Erosion].
Im [Bio-Landbau] verzichtet man auf künstliche Gifte.
Eine wechselnde [Fruchtfolge] hält den Boden gesund.`,
    wort: `
Humus = fruchtbare Erde aus zersetzten Resten
Verwitterung = Zerfall von Gestein durch Frost, Wasser und Wurzeln
Lehm = fruchtbare Mischung aus Sand, Schluff und Ton
Regenwurm = gräbt Gänge und düngt mit seinem Kot
Assel = kleines Krebstier, das an Land lebt
Erosion = Wind und Wasser tragen den Boden ab
Kompost = verrottete Garten- und Küchenabfälle
Versiegelung = Boden wird mit Asphalt oder Beton bedeckt
Fruchtfolge = Jedes Jahr wächst etwas anderes am Feld
Mulch = Schicht aus Stroh oder Gras, die den Boden schützt
Gülle = flüssiger Dünger aus dem Stall
Nitrat = Salz aus Dünger, kann ins Grundwasser gelangen
Springschwanz = winziges Bodentier, das hüpfen kann
Klee = Pflanze, die Stickstoff in den Boden bringt`,
    rf: `
+ Ein Teelöffel gesunder Boden enthält Millionen Bakterien.
+ Regenwürmer sind für die Landwirtschaft nützlich.
+ Boden speichert Wasser und schützt vor Hochwasser.
+ Boden speichert auch Kohlenstoff.
+ Asseln sind mit Krebsen verwandt.
- Boden erneuert sich in wenigen Jahren. => Ein Zentimeter Boden braucht 100 Jahre und mehr.
- Je mehr Dünger, desto besser. => Zu viel Dünger schadet Boden, Grundwasser und Gewässern.
- Teilt man einen Regenwurm, leben beide Hälften weiter. => Höchstens der vordere Teil überlebt, oft stirbt der Wurm.
- Durch Asphalt kann Regen gut versickern. => Auf Asphalt rinnt das Wasser ab, Hochwasser wird schlimmer.
- Boden besteht nur aus Steinen und Sand. => Boden enthält auch Humus, Wasser, Luft und Lebewesen.`,
    folge: [{ t: 'Vom Fels zum Boden', w: 'BODEN', s: `
Frost und Wasser sprengen das nackte Gestein.
Flechten und Moose siedeln sich an.
Sie sterben ab, der erste Humus entsteht.
Gräser und Sträucher wachsen, Tiere wandern ein.
Nach Jahrtausenden wächst hier ein Wald auf tiefer Erde.` }, { t: 'Ein Blatt wird zu Erde', w: 'KREIS', s: `
Das Blatt fällt im Herbst zu Boden.
Schnecken und Asseln fressen Löcher hinein.
Der Regenwurm zieht Reste in seine Gänge.
Pilze und Bakterien zersetzen sie fertig.
Wurzeln nehmen die Mineralstoffe auf.` }],
    sort: [{ t: 'Sandboden, Tonboden oder Lehmboden?', g: ['Sand', 'Ton', 'Lehm'], k: `
rinnt durch die Finger|1
Wasser versickert sofort|1
trocknet schnell aus|1
klebt und glänzt|2
Wasser steht lange|2
schwer zu bearbeiten|2
gute Mischung|3
speichert Wasser und Luft|3
besonders fruchtbar|3` }, { t: 'Gut oder schlecht für den Boden?', g: ['schützt den Boden', 'zerstört den Boden'], k: `
Kompost|1
Hecken am Feldrand|1
Fruchtfolge|1
Mulch|1
Wiese statt Parkplatz|1
schwere Maschinen bei Nässe|2
Asphalt|2
jedes Jahr nur Mais|2
zu viel Gülle|2` }],
    wer: `
Ich fresse mich durch die Erde und bin der beste Freund des Bauern. => Regenwurm
Ich habe 14 Beine, bin grau und mit dem Krebs verwandt. => Assel
Ich bin schwarz, blind geschimpft und werfe Hügel auf. => Maulwurf
Ich bin dunkel, krümelig und rieche nach Wald. => Humus
Ich bin eine Decke aus Stroh für das Beet. => Mulch
Ich decke den Boden zu und lasse keinen Tropfen durch. => Asphalt`,
    weg: `
Regenwurm, Assel, Springschwanz, *Biene => Die Honigbiene lebt nicht im Boden.
Sand, Ton, Schluff, *Asphalt => Asphalt ist keine Bodenart, sondern versiegelt den Boden.
Kompost, Mulch, Klee, *Unkrautgift => Gift schadet den Bodentieren.
Frost, Wasser, Wurzeln, *Mondlicht => Mondlicht lässt kein Gestein verwittern.`,
    denk: `
Warum ist versiegelter Boden bei Starkregen gefährlich? => Das Wasser kann nicht versickern. Es rinnt schnell ab, Kanäle laufen über, Hochwasser entsteht.
Ein Bauer baut zehn Jahre nur Mais an. Welche Probleme bekommt er? => Der Boden wird einseitig ausgelaugt, Schädlinge vermehren sich, Regen schwemmt Erde weg, er braucht mehr Dünger und Gift.
Warum lassen manche Biobauern Klee auf dem Feld wachsen? => An den Kleewurzeln leben Bakterien, die Stickstoff aus der Luft binden. Das düngt den Boden natürlich.
Eine Gemeinde will auf einer Wiese ein Einkaufszentrum bauen. Welche Alternative schlägst du vor? => leer stehende Gebäude nützen, in die Höhe bauen, Tiefgarage statt Parkplatz, Dach begrünen`,
    geheim: `
WER MACHT AUS LAUB HUMUS => Bodentiere, Pilze, Bakterien
WIE LANGE DAUERT EIN ZENTIMETER => 100 Jahre und mehr
WAS LAESST KEIN WASSER DURCH => Asphalt und Beton`,
    bild: [{ t: 'Ein Blick in den Boden', svg: () => F.boden(), l: ['Streuschicht', 'Oberboden', 'Unterboden', 'Ausgangsgestein', 'Regenwurm', 'Wurzel'], f: `
In welcher Schicht ist am meisten Leben? => im Oberboden
Woran erkennst du den Oberboden? => Er ist dunkel, weil er viel Humus enthält.` }],
    daten: [{ t: 'Bodenverbrauch in Österreich', i: 'Neu beanspruchte Fläche in Hektar pro Tag (Durchschnitt). Quelle: ÖROK, Dezember 2025.', h: () => F.saeulen({ d: [['2013–2016', 14.7], ['2019–2022', 10.9], ['2022–2025', 6.5], ['Ziel', 2.5]], max: 15, step: 5, val: true, y: 'Hektar' }), q: `
Wie viel Boden wurde 2022 bis 2025 pro Tag neu beansprucht? => 6,5 Hektar
Um wie viel müsste der Wert noch sinken, damit das Ziel erreicht wird? => um 4 Hektar pro Tag
Ein Fußballfeld hat etwa 0,7 Hektar. Wie viele Fußballfelder sind 6,5 Hektar? => rund 9
Wie viele Hektar sind das in einem Jahr? => 6,5 · 365 = rund 2 370 Hektar` }],
    tun: `
F | Welcher Boden hält Wasser? | 3 Trichter mit Filterpapier, 3 Gläser, Sand, Lehm, Gartenerde, Messbecher | Füll jeden Trichter gleich hoch. ; Gieß je 100 ml Wasser darauf. ; Miss nach 10 Minuten, wie viel durchgelaufen ist. => Durch Sand läuft fast alles rasch durch, Lehm lässt wenig durch, Gartenerde hält viel Wasser im Humus fest.
F | Fingerprobe | feuchte Erde vom Schulgarten | Rolle die Erde zwischen den Händen. ; Lässt sich eine Wurst formen? Wie dünn? ; Vergleiche mit einer zweiten Stelle. => Keine Wurst: Sand. Dicke, bröckelnde Wurst: Lehm. Dünne, glänzende Wurst: Ton.
S | Ein Bodentier | Name; Tiergruppe; Zahl der Beine; Nahrung; Aufgabe im Boden; Besonderheit => z. B. Assel; Krebstiere; 14; welkes Laub, Holz; zerkleinert Reste; atmet mit Kiemen, braucht Feuchtigkeit`,
    loes: 'HUMUS ERDE KOMPOST WURZEL'
  });

  UB.vu({
    id: 'vu-erdoel', title: 'Erdöl, Erdgas und Kohle', area: 'vu-boden', klassen: [4], img: 'MiniHoS_Forschen_Magnet',
    frage: 'Dein Kugelschreiber, dein Pullover und die Fahrt mit dem Bus haben einen gemeinsamen Vorfahren. **Er lebte vor Millionen Jahren im Meer. Wer war das?**',
    kann: ['Du kannst erklären, wie Kohle, Erdöl und Erdgas entstanden sind.', 'Du kannst Förderung, Transport und Verarbeitung von Erdöl beschreiben.', 'Du kannst Folgen der Nutzung nennen und Alternativen vorschlagen.'],
    einstieg: 'Eine Schachtel voller Alltagsdinge: Was davon besteht aus Erdöl? (Sackerl, Kerze, Lippenpflege, Fleecejacke, Lego, Bleistift)',
    mehr: 'Einen Tag ohne Erdöl planen ; Raffinerie Schwechat (Video) ; Unterwegs auf der Karte: Persischer Golf bis Triest',
    info: `
Kohle :: Aus **Wäldern und Sümpfen** vor rund 300 Millionen Jahren. Torf → **Braunkohle** → **Steinkohle** → Anthrazit. Mehr Druck, mehr Kohlenstoff
Erdöl und Erdgas :: Aus winzigen **Meereslebewesen** (Plankton). Ohne Luft, unter Druck und Hitze entstand daraus Faulschlamm, dann Öl und Gas.
Suche :: **Künstliche kleine Beben** senden Schallwellen in die Tiefe. Das Echo zeigt **Erdölfallen**: Öl unter einer dichten Schicht
Förderung und Transport :: Bohrturm, Bohrinsel → **Pipeline** oder **Tanker** → Raffinerie. Von **Triest** führt eine Pipeline nach Österreich (Schwechat).
Raffinerie :: **Fraktionierte Destillation**: Erhitzt auf 400 °C, dann nach **Siedepunkten** getrennt: Gas, Benzin, Kerosin, Diesel, Heizöl, Bitumen
Chemie :: **Kohlenwasserstoffe** aus C und H. Kurze Ketten sind Gase (Methan CH₄), mittlere flüssig, lange zäh oder fest.
Produkte :: Treibstoff, **Kunststoffe**, Medikamente, Farben, Kleidung, Asphalt
Probleme :: **CO₂** und Klimawandel, Ölpest, Abhängigkeit von Lieferländern, Kriege um Öl. Es ist **endlich**.`,
    satz: `
Kohle entstand aus uralten [Wäldern].
Erdöl entstand aus winzigen Lebewesen im [Meer].
Erdöl, Erdgas und Kohle nennt man [fossile] Brennstoffe.
Erdöl wird durch Rohre transportiert, die man [Pipelines] nennt.
Große Schiffe für Öl heißen [Tanker].
In der [Raffinerie] wird Erdöl in seine Bestandteile getrennt.
Dort trennt man die Stoffe nach ihrem [Siedepunkt].
Flugzeuge fliegen mit [Kerosin].
Erdöl besteht aus Kohlenstoff und [Wasserstoff].
Das einfachste Gas dieser Gruppe heißt [Methan].
Aus Erdöl macht man auch [Kunststoffe].
Beim Verbrennen entsteht das Treibhausgas [CO₂].`,
    wort: `
Raffinerie = Anlage, in der Erdöl getrennt wird
Pipeline = Rohrleitung für Öl oder Gas
Tanker = Schiff für den Transport von Öl
Benzin = Treibstoff für viele Autos
Kerosin = Treibstoff für Flugzeuge
Diesel = Treibstoff für Lkw und Traktoren
Bitumen = zäher Rest, daraus macht man Asphalt
Methan = einfachster Kohlenwasserstoff, CH₄
Torf = Vorstufe der Kohle, entsteht im Moor
Destillation = Trennen von Flüssigkeiten durch Erhitzen
Fossil = aus Resten uralter Lebewesen entstanden
OPEC = Vereinigung von Ländern, die Erdöl exportieren
Kunststoff = Material für Sackerl, Flaschen und Spielzeug
Bohrinsel = Plattform im Meer`,
    rf: `
+ Auch in Österreich wird ein wenig Erdöl und Erdgas gefördert.
+ Die USA sind der größte Erdölförderer der Welt.
+ Je länger die Kohlenstoffkette, desto zähflüssiger der Stoff.
+ Viele Medikamente werden aus Erdöl hergestellt.
+ Steinkohle enthält mehr Kohlenstoff als Braunkohle.
- Erdöl entstand aus Dinosauriern. => Erdöl entstand vor allem aus winzigen Meereslebewesen.
- Erdöl liegt in der Erde wie ein großer See. => Es steckt in den Poren von Gestein wie Wasser in einem Schwamm.
- Benzin fließt fertig aus dem Bohrloch. => Rohöl muss zuerst in der Raffinerie getrennt werden.
- Erdöl wächst jedes Jahr nach. => Erdöl brauchte Millionen Jahre, es ist nicht erneuerbar.
- Plastik hat mit Erdöl nichts zu tun. => Fast alle Kunststoffe werden aus Erdöl oder Erdgas gemacht.`,
    folge: [{ t: 'So entstand Erdöl', w: 'TANKER', s: `
Plankton lebt im warmen Meer.
Es stirbt und sinkt auf den Grund.
Schlamm und Sand decken es zu, Luft fehlt.
Druck und Hitze steigen über Millionen Jahre.
Aus den Resten werden Öl und Gas.
Sie wandern nach oben, bis eine dichte Schicht sie aufhält.` }, { t: 'Vom Bohrloch zur Tankstelle', w: 'DIESEL', s: `
Schallwellen zeigen, wo Öl liegen könnte.
Ein Bohrturm bohrt in die Tiefe.
Das Rohöl wird gefördert.
Pipeline und Tanker transportieren es.
Die Raffinerie trennt es in Bestandteile.
Tankwagen bringen den Treibstoff zur Tankstelle.` }],
    sort: [{ t: 'Kohle oder Erdöl?', g: ['Kohle', 'Erdöl'], k: `
aus Wäldern und Sümpfen|1
wird im Bergwerk abgebaut|1
fest und schwarz|1
wichtig für den Hochofen|1
aus Meereslebewesen|2
kommt durch die Pipeline|2
flüssig|2
Rohstoff für Plastik|2` }, { t: 'Aus Erdöl oder nicht?', g: ['aus Erdöl', 'nicht aus Erdöl'], k: `
Plastiksackerl|1
Fleecejacke|1
Benzin|1
Asphalt|1
Paraffinkerze|1
Wollsocke|2
Glasflasche|2
Holztisch|2
Baumwoll-Leiberl|2` }],
    wer: `
Ich werde bei 400 Grad geboren und fliege mit dir in den Urlaub. => Kerosin
Ich war ein Wald, bevor es Dinosaurier gab. => Steinkohle
Ich bin der zähe Rest und liege auf jeder Straße. => Bitumen
Ich bin ein Turm, in dem Leichtes oben und Schweres unten ankommt. => Raffinerie
Ich bin über tausend Kilometer lang und innen voller Öl. => Pipeline
Ich habe ein C und vier H. => Methan`,
    weg: `
Benzin, Diesel, Kerosin, *Rapsöl => Rapsöl kommt von einer Pflanze.
Kohle, Erdöl, Erdgas, *Holz => Holz wächst nach, die anderen sind fossil.
Saudi-Arabien, Kuwait, Irak, *Österreich => Österreich exportiert kaum Erdöl.
Methan, Propan, Butan, *Sauerstoff => Sauerstoff ist kein Kohlenwasserstoff.`,
    denk: `
Warum findet man Erdöl heute oft in der Wüste? => Dort war vor Millionen Jahren ein warmes, flaches Meer.
Warum kann ein Tankerunfall für ein Meer jahrzehntelang schlimm sein? => Öl verklebt Federn und Kiemen, vergiftet Tiere, sinkt auf den Grund und wird nur sehr langsam abgebaut.
Warum können Länder mit viel Öl Einfluss auf die Politik nehmen? => Andere sind von ihnen abhängig. Sie können Preise erhöhen oder Lieferungen stoppen.
Erdöl ist zum Verbrennen eigentlich zu schade. Was ist damit gemeint? => Es ist ein wertvoller Rohstoff für Medikamente und langlebige Produkte. Verbrannt ist es für immer weg und schadet dem Klima.`,
    geheim: `
WORAUS ENTSTAND ERDOEL => aus Plankton (Meereslebewesen)
WO WIRD ES GETRENNT => in der Raffinerie
WAS ENTSTEHT BEIM VERBRENNEN => CO₂ (und Wasser)`,
    bild: [{ t: 'Erdölfalle', svg: () => F.falle(), l: ['Bohrturm', 'undurchlässige Schicht', 'Erdgas', 'Erdöl', 'Wasser', 'Gestein'], f: `
Warum liegt das Gas über dem Öl? => Gas ist leichter als Öl, Öl ist leichter als Wasser.
Was wäre, wenn die dichte Schicht fehlte? => Öl und Gas wären bis zur Oberfläche gestiegen und verschwunden.` }, { t: 'Der Destillationsturm', svg: () => F.raffinerie(), l: ['Gase', 'Benzin', 'Kerosin', 'Diesel und Heizöl', 'Schweröl', 'Bitumen'], f: `
Welcher Stoff kommt oben an, welcher unten? => oben Gase, unten Bitumen
Benzin siedet bei niedriger Temperatur. Was sagt das über seine Moleküle? => Sie sind kurz und leicht.` }],
    daten: [{ t: 'Die größten Erdölförderer 2025', i: 'Rohöl in Millionen Barrel pro Tag, gerundet. Ein Barrel sind 159 Liter.', h: () => F.saeulen({ d: [['USA', 13.7], ['Russland', 9.9], ['Saudi-|Arabien', 9.5], ['Kanada', 5], ['Irak', 4.4]], max: 15, step: 5, val: true, y: 'Mio. Barrel' }), q: `
Welches Land förderte am meisten? => die USA
Wie viel fördern Russland und Saudi-Arabien zusammen? => 19,4 Millionen Barrel pro Tag
Diese fünf Länder fördern zusammen etwa die Hälfte. Wie viel wird weltweit ungefähr gefördert? => zusammen 42,5, also weltweit rund 85 Millionen Barrel pro Tag
Welche Folgen hat es, wenn wenige Länder so viel Öl haben? => Abhängigkeit, Preisschwankungen, politische Konflikte` }],
    tun: `
F | Ölfalle im Glas | hohes Glas, Wasser, Speiseöl, Kies | Füll Kies ins Glas und gieß Öl darüber. ; Gieß langsam Wasser dazu. ; Beobachte, wohin das Öl wandert. => Das Öl steigt zwischen den Steinen nach oben, weil es leichter als Wasser ist. In der Erde passiert dasselbe, bis eine dichte Schicht es stoppt.
S | Mein Alltag und das Erdöl | Kleidung; Verpackung; Weg zur Schule; Heizung; Drei Dinge, die ich ersetzen kann; So mache ich es => z. B. Sporthose aus Polyester; Jogurtbecher; Bus mit Diesel; Fernwärme; Sackerl, Trinkflasche, Strohhalm; Stofftasche und Metallflasche verwenden
D | Neue Autos mit Benzin und Diesel sollen verboten werden. | besser fürs Klima; bessere Luft; weniger Abhängigkeit => Elektroautos sind noch teuer; Ladestationen fehlen; manche Betriebe verlieren Arbeit`,
    loes: 'BENZIN KOHLE TANKER METHAN'
  });

  UB.vu({
    id: 'vu-eisen', title: 'Eisen, Stahl und andere Metalle', area: 'vu-boden', klassen: [4], img: 'MiniHoS_Forschen_Magnet',
    frage: 'Der steirische Erzberg sieht aus wie eine riesige Treppe. **Wer hat die Stufen gebaut, und was steckt in deinem Fahrrad von ihm?**',
    kann: ['Du kannst beschreiben, wie aus Eisenerz Stahl wird.', 'Du kennst Eigenschaften und Verwendung wichtiger Metalle.', 'Du kannst Umweltfolgen nennen und erklären, warum Recycling wichtig ist.'],
    einstieg: 'Magnet-Rallye: Welche Gegenstände in der Klasse zieht er an? Sind alle Metalle magnetisch?',
    mehr: 'Abenteuer Erzberg in Eisenerz besuchen ; Handy zerlegen (altes Gerät): Welche Metalle stecken drin? ; Rost-Versuch mit Nägeln',
    info: `
Eisenerz :: Gestein mit Eisen, meist mit **Sauerstoff** verbunden (Fe₂O₃). Größter Erz-Tagebau Mitteleuropas: **Erzberg** in der Steiermark. Große Förderländer: **Australien, Brasilien, China**
Der Hochofen :: Von oben: **Erz, Koks, Kalk** in Schichten. Von unten: **heiße Luft**. Bis **2 000 °C**. Unten fließen flüssiges **Roheisen** und **Schlacke** heraus.
Die Chemie :: Kohlenstoffmonoxid entreißt dem Erz den **Sauerstoff** (Reduktion): Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂
Vom Eisen zum Stahl :: Roheisen ist spröde (zu viel Kohlenstoff). Beim **Linz-Donawitz-Verfahren** (1952, Österreich!) wird **Sauerstoff** aufgeblasen. Ergebnis: **Stahl**, fest und elastisch
Legierungen :: Mischung aus Metallen: **Edelstahl** (mit Chrom, Nickel), **Bronze** (Kupfer + Zinn), **Messing** (Kupfer + Zink)
Aluminium :: Leicht, rostet nicht. Aus **Bauxit** mit sehr viel **Strom** (Elektrolyse). Abfall: giftiger **Rotschlamm** (Unfall in Ungarn 2010)
Weitere Metalle :: **Kupfer** (Kabel), Gold, Silber, Lithium (Akkus), seltene Erden (Handys, Windräder)
Recycling :: Aluminium aus Altmetall braucht nur etwa **5 %** der Energie. Neu: Stahl mit **Wasserstoff und Strom** statt Kohle`,
    satz: `
In der Steiermark wird Eisenerz am [Erzberg] abgebaut.
Eisenerz ist eine Verbindung aus Eisen und [Sauerstoff].
Im [Hochofen] wird daraus Roheisen gewonnen.
Als Brennstoff dient [Koks].
Der leichte Abfall im Hochofen heißt [Schlacke].
Roheisen enthält zu viel [Kohlenstoff] und ist spröde.
Mit reinem Sauerstoff wird daraus [Stahl].
Das Verfahren heißt nach den Städten Linz und [Donawitz].
Eine Mischung aus Metallen nennt man [Legierung].
Bronze besteht aus Kupfer und [Zinn].
Aluminium gewinnt man aus [Bauxit].
Dafür braucht man sehr viel [Strom].`,
    wort: `
Hochofen = Hier wird Eisenerz bei großer Hitze zu Roheisen
Koks = Brennstoff aus Steinkohle
Schlacke = Abfall, der auf dem Roheisen schwimmt
Stahl = Eisen mit wenig Kohlenstoff
Legierung = Mischung aus mehreren Metallen
Bronze = Kupfer mit Zinn
Messing = Kupfer mit Zink
Bauxit = rötliches Erz, aus dem man Aluminium macht
Kupfer = rötliches Metall, leitet Strom sehr gut
Rost = Eisen verbindet sich mit Sauerstoff und Wasser
Erzberg = Stufenberg in der Steiermark
Tagebau = Abbau an der Oberfläche
Lithium = leichtestes Metall, wichtig für Akkus
Recycling = Aus altem Metall wird neues`,
    rf: `
+ Das LD-Verfahren wurde in Österreich entwickelt.
+ Aluminium ist viel leichter als Eisen.
+ Edelstahl rostet nicht so leicht.
+ Metalle kann man fast unbegrenzt oft einschmelzen.
+ Kupfer leitet Strom besser als Eisen.
- Alle Metalle sind magnetisch. => Magnetisch sind vor allem Eisen, Nickel und Kobalt.
- Eisen findet man als fertige Barren in der Erde. => Eisen ist im Erz an Sauerstoff gebunden und muss herausgelöst werden.
- Stahl enthält mehr Kohlenstoff als Roheisen. => Stahl enthält weniger Kohlenstoff.
- Aluminium zu erzeugen braucht kaum Energie. => Die Gewinnung aus Bauxit braucht sehr viel Strom.
- Gold rostet, wenn es nass wird. => Gold rostet nicht, es ist ein Edelmetall.`,
    folge: [{ t: 'Vom Erzberg zum Fahrrad', w: 'METALLE', s: `
Bagger laden gesprengtes Erz auf Lkw.
Das Erz wird zerkleinert und gereinigt.
Der Zug bringt es zum Hochofen.
Dort entsteht flüssiges Roheisen.
Sauerstoff verbrennt den Kohlenstoff: Stahl!
Stahl wird zu Rohren gewalzt.
Aus den Rohren wird ein Rahmen geschweißt.` }],
    sort: [{ t: 'Rein oder Legierung?', g: ['reines Metall', 'Legierung'], k: `
Eisen|1
Kupfer|1
Gold|1
Aluminium|1
Zinn|1
Bronze|2
Messing|2
Edelstahl|2
Stahl|2` }, { t: 'Was kommt in den Hochofen, was heraus?', g: ['hinein', 'heraus'], k: `
Eisenerz|1
Koks|1
Kalk|1
heiße Luft|1
Roheisen|2
Schlacke|2
Gichtgas|2` }],
    wer: `
Ich bin ein Berg in der Steiermark und sehe aus wie eine Stiege. => Erzberg
Ich brenne jahrelang ohne Pause und werde 2 000 Grad heiß. => Hochofen
Ich bin leicht, silbrig und war einmal rote Erde. => Aluminium
Ich stecke in deinem Akku und bin das leichteste Metall. => Lithium
Ich bin rotbraun und fresse alte Fahrräder. => Rost
Ich leite den Strom in deinem Ladekabel. => Kupfer`,
    weg: `
Eisen, Kupfer, Aluminium, *Schwefel => Schwefel ist kein Metall.
Erz, Koks, Kalk, *Zucker => Zucker kommt nicht in den Hochofen.
Bronze, Messing, Edelstahl, *Silber => Silber ist ein reines Metall, die anderen sind Legierungen.
Linz, Donawitz, Leoben, *Podersdorf => Podersdorf am Neusiedler See hat keine Stahlindustrie.`,
    denk: `
Warum stehen Stahlwerke oft an Flüssen, Häfen oder Bahnlinien? => Erz, Kohle und Stahl sind sehr schwer. Der Transport mit Schiff und Bahn ist billiger. Außerdem braucht man Wasser zum Kühlen.
Warum ist Recycling bei Aluminium besonders sinnvoll? => Es spart rund 95 % der Energie, vermeidet Rotschlamm und schont den Regenwald, wo Bauxit abgebaut wird.
Die Stahlindustrie will ohne Kohle arbeiten. Warum ist das für das Klima wichtig? => Im Hochofen entsteht viel CO₂. Mit Wasserstoff aus Ökostrom entsteht statt CO₂ nur Wasser.
In deinem alten Handy liegen Gold, Kupfer und seltene Erden. Was soll damit geschehen? => zur Sammelstelle bringen, damit die Metalle wiederverwendet werden, oder reparieren und weitergeben`,
    geheim: `
WO WIRD ERZ ABGEBAUT => am Erzberg (Steiermark)
WAS MACHT EISEN ZU STAHL => Sauerstoff (weniger Kohlenstoff)
WAS BRAUCHT ALUMINIUM => sehr viel Strom`,
    bild: [{ t: 'Der Hochofen', svg: () => F.hochofen(), l: ['Beschickung mit Erz, Koks, Kalk', 'Heißluft', 'Schmelzzone', 'Schlacke', 'Roheisen', 'Gichtgas'], f: `
Warum fließt die Schlacke höher heraus als das Roheisen? => Schlacke ist leichter und schwimmt oben.
Warum darf ein Hochofen jahrelang nicht ausgehen? => Das flüssige Eisen würde erstarren und den Ofen zerstören.` }],
    daten: [{ t: 'Stahlerzeugung 2025', i: 'In Millionen Tonnen, gerundet. Quelle: World Steel Association. Weltweit waren es rund 1 850.', h: () => F.saeulen({ d: [['China', 961], ['Indien', 165], ['USA', 82], ['Japan', 81]], max: 1000, step: 200, val: true, y: 'Mio. Tonnen' }), q: `
Welcher Staat erzeugte am meisten Stahl? => China
Welcher Anteil der Weltproduktion ist das ungefähr? => gut die Hälfte (961 von 1 850)
Wie viel mal so viel wie Indien erzeugte China? => fast sechsmal so viel
Was bedeutet das für Stahlwerke in Europa? => starker Preisdruck durch billigen Stahl, Betriebe setzen auf besondere Qualität` }],
    zeit: `
-3000 | um 3000 v. Chr. = Bronze wird zu Werkzeug.
-800 | um 800 v. Chr. = Eisenzeit in Hallstatt
712 | 712 = Beginn des Abbaus am Erzberg (Sage)
1709 | 1709 = Erster Hochofen mit Koks in England
1886 | 1886 = Aluminium wird mit Strom gewonnen.
1952 | 1952 = LD-Verfahren in Linz
2010 | 2010 = Rotschlamm-Unfall in Ungarn`,
    tun: `
F | Was lässt Nägel rosten? | 4 Gläser, 4 Eisennägel, Wasser, Salz, Speiseöl | Glas 1: trocken. Glas 2: Nagel halb im Wasser. Glas 3: Salzwasser. Glas 4: Nagel mit Öl eingestrichen, im Wasser. ; Beobachte eine Woche. ; Ordne nach der Stärke des Rostes. => Salzwasser rostet am stärksten, dann Wasser. Trocken und mit Öl geschützt rostet fast nichts. Rost braucht Sauerstoff und Wasser.
S | Ein Metall | Name und Zeichen; Farbe; Eigenschaften; Erz oder Herkunft; Verwendung; Recycling? => z. B. Kupfer, Cu; rötlich; leitet Strom und Wärme, weich; Kupfererz aus Chile; Kabel, Dachrinnen; ja, ohne Verlust
T | Ein Stück Stahl erzählt | Vom Erzberg zum Geländer, Auto oder Kochtopf: Lass den Stahl seine Lebensgeschichte erzählen. => mindestens fünf Stationen ; Hitze im Hochofen ; Ende im Schrott und Neubeginn`,
    loes: 'STAHL KUPFER ERZBERG'
  });

  UB.vu({
    id: 'vu-china', title: 'China', area: 'vu-boden', klassen: [4], img: 'MiniHoS_Forschen_Globus',
    frage: 'Vor fünfzig Jahren fuhr fast jeder mit dem Fahrrad, heute rasen Züge mit 350 km/h durchs Land. **Wie wurde China so schnell zur Weltmacht?**',
    kann: ['Du kannst Chinas Lage und Landschaften beschreiben.', 'Du kannst erklären, wie China zur Wirtschaftsmacht wurde.', 'Du kannst Schattenseiten bei Umwelt und Menschenrechten nennen.'],
    einstieg: 'Schaut unter eure Tische, in Taschen, auf Etiketten: Wie oft steht „Made in China“? Tafelliste.',
    mehr: 'Chinesische Zeichen schreiben: Baum, Wald, Mensch ; Papierschöpfen, eine chinesische Erfindung ; Chinesisches Neujahr und Tierkreiszeichen',
    info: `
Lage und Größe :: Ostasien, **9,6 Millionen km²**, rund **1,4 Milliarden** Menschen. Hauptstadt: **Peking**, größte Stadt: **Shanghai**
Landschaften :: Westen: **Himalaya, Hochland von Tibet, Wüste Gobi**, dünn besiedelt. Osten: fruchtbare Ebenen am **Jangtse** und am **Gelben Fluss**, dort leben über 90 %.
Altes Reich :: Über 3 000 Jahre Schrift. Erfindungen: **Papier, Buchdruck, Kompass, Schießpulver**, Seide, Porzellan. **Große Mauer**
20. Jahrhundert :: 1912 Ende des Kaiserreichs. **1949** gründet **Mao Zedong** die **Volksrepublik**. Hungersnot (1959–61) mit Millionen Toten, Kulturrevolution
Öffnung :: Ab **1978** erlaubt **Deng Xiaoping** private Firmen und ausländisches Geld. China wird zur „**Werkbank der Welt**“.
Heute :: Zweitgrößte Wirtschaft: Handys, **Elektroautos**, Solarzellen, Stahl. Wichtig sind **seltene Erden** und die „Neue Seidenstraße“.
Politik :: Es regiert **nur die Kommunistische Partei**. Internet und Medien werden kontrolliert. **1989** wurden Proteste am **Tiananmen-Platz** blutig niedergeschlagen. Uiguren und Tibeter werden unterdrückt.
Bevölkerung und Umwelt :: Die **Ein-Kind-Politik** (1980–2015) wirkt nach: Das Land **altert**. Größter CO₂-Ausstoß, aber auch größter Ausbau von **Solar- und Windkraft**`,
    satz: `
Die Hauptstadt Chinas heißt [Peking].
In China leben rund 1,4 [Milliarden] Menschen.
Die meisten Menschen wohnen im [Osten] des Landes.
Der längste Fluss Chinas ist der [Jangtse].
Im Westen liegt das Hochland von [Tibet].
Papier und [Kompass] sind chinesische Erfindungen.
Gegen Reitervölker baute man die Große [Mauer].
Die Volksrepublik wurde 1949 von [Mao] Zedong gegründet.
Heute regiert nur eine Partei, die [Kommunistische] Partei.
Seit 1978 öffnete sich China für ausländische [Firmen].
Durch die Ein-Kind-Politik gibt es heute viele [alte] Menschen.
China baut besonders viele Anlagen für Solar- und [Windkraft].`,
    wort: `
Peking = Hauptstadt mit der Verbotenen Stadt
Shanghai = größte Stadt mit riesigem Hafen
Jangtse = längster Fluss Asiens
Himalaya = höchstes Gebirge der Erde
Gobi = kalte Wüste im Norden
Tibet = Hochland mit eigener Kultur und Religion
Seide = feiner Stoff aus dem Faden einer Raupe
Mandarin = wichtigste Sprache Chinas
Porzellan = feines Geschirr, in China erfunden
Zensur = Der Staat kontrolliert Medien und Internet
Smog = dichte, schmutzige Luft über Städten
Wanderarbeiter = ziehen vom Land in die Fabriken der Städte
Terrassen = Felder in Stufen, zum Beispiel für Reis
Monopol = Nur ein Anbieter beherrscht den Markt`,
    rf: `
+ In Nordchina isst man traditionell mehr Weizen, im Süden mehr Reis.
+ Papier wurde in China erfunden.
+ Der größte Hafen der Welt liegt in Shanghai.
+ China fördert und verarbeitet die meisten seltenen Erden.
+ Indien hat heute mehr Einwohner als China.
- In China darf man zwischen vielen Parteien frei wählen. => Es regiert nur die Kommunistische Partei, freie Wahlen gibt es nicht.
- China ist überall gleich dicht besiedelt. => Im Osten leben sehr viele, im Westen sehr wenige Menschen.
- Die Große Mauer sieht man mit freiem Auge vom Mond aus. => Das stimmt nicht, sie ist viel zu schmal.
- Die Ein-Kind-Politik gilt heute noch. => Sie endete 2015, heute wünscht sich der Staat mehr Kinder.
- China erzeugt nur billiges Spielzeug. => China ist führend bei Elektroautos, Akkus, Solarzellen und Schnellzügen.`,
    folge: [{ t: 'Chinas Weg', w: 'DRACHE', s: `
221 v. Chr.: Der erste Kaiser vereint das Land.
Um 105: Papier wird erfunden.
Um 1400: Große Teile der heutigen Mauer entstehen.
1912: Das Kaiserreich endet.
1949: Mao gründet die Volksrepublik.
1978: Das Land öffnet sich für den Handel.` }],
    sort: [{ t: 'Westen oder Osten Chinas?', g: ['Westen', 'Osten'], k: `
Himalaya|1
Hochland von Tibet|1
Wüste und Steppe|1
sehr dünn besiedelt|1
Shanghai|2
Peking|2
Reisfelder in der Ebene|2
viele Fabriken und Häfen|2` }, { t: 'Erfolg oder Schattenseite?', g: ['Erfolg', 'Schattenseite'], k: `
weniger Armut als früher|1
modernes Bahnnetz|1
viele Solaranlagen|1
führend bei Akkus|1
Zensur im Internet|2
Smog in den Städten|2
Unterdrückung der Uiguren|2
harte Arbeit für wenig Lohn|2` }],
    wer: `
Ich bin über 20 000 Kilometer lang und aus Stein. => Große Mauer
Ich fresse Maulbeerblätter und spinne einen kostbaren Faden. => Seidenraupe
Ich esse 14 Stunden am Tag Bambus. => Großer Panda
Ich gründete 1949 die Volksrepublik. => Mao Zedong
Ich bin 6 300 Kilometer lang und werde vom größten Kraftwerk gestaut. => Jangtse
Ich ließ private Firmen zu und öffnete das Land. => Deng Xiaoping`,
    weg: `
Papier, Kompass, Porzellan, *Telefon => Das Telefon wurde nicht in China erfunden.
Peking, Shanghai, Hongkong, *Tokio => Tokio ist die Hauptstadt Japans.
Jangtse, Gelber Fluss, Mekong, *Amazonas => Der Amazonas fließt in Südamerika.
Zensur, Smog, Überwachung, *Pressefreiheit => Pressefreiheit gibt es in China nicht.`,
    denk: `
Warum produzieren viele europäische Firmen in China, und welches Risiko gehen sie ein? => niedrigere Kosten, viele Zulieferer, riesiger Markt. Risiko: Abhängigkeit, lange Transportwege, politischer Streit, kopierte Ideen.
China nennt sich kommunistisch, hat aber viele Milliardäre. Wie passt das zusammen? => Die Wirtschaft funktioniert zum großen Teil kapitalistisch, die Politik wird von einer einzigen Partei bestimmt.
Welche Folgen hat es, wenn ein Land viele alte und wenige junge Menschen hat? => Es fehlen Arbeitskräfte. Wenige Junge müssen für viele Pensionen und Pflege sorgen.
China stößt am meisten CO₂ aus. Ist China allein schuld am Klimawandel? => Nein. Pro Person stoßen andere Länder ähnlich viel oder mehr aus, Europa und die USA begannen viel früher. Vieles wird für uns produziert. Trotzdem muss China viel einsparen.`,
    geheim: `
WAS ERFANDEN DIE CHINESEN => z. B. Papier, Kompass, Porzellan
WO LEBEN DIE MEISTEN => im Osten
WER REGIERT ALLEIN => die Kommunistische Partei`,
    bild: [{ t: 'Karte von China', svg: () => F.china(), l: ['Peking', 'Shanghai', 'Hongkong', 'Gelber Fluss', 'Jangtse', 'Himalaya', 'Wüste Gobi', 'Hochland von Tibet'], f: `
Welche Stadt liegt an der Mündung des Jangtse? => Shanghai
Warum wohnen im Westen so wenige Menschen? => Hochgebirge, Wüste, Kälte und wenig Regen` }],
    daten: [{ t: 'China und Österreich im Vergleich', i: 'Gerundete Werte.', h: () => T(['', 'China', 'Österreich'], [['Fläche', '9 600 000 km²', '84 000 km²'], ['Einwohner', '1 400 Millionen', '9 Millionen'], ['Einwohner pro km²', '146', '110'], ['CO₂ pro Person im Jahr', 'etwa 9 Tonnen', 'etwa 6 Tonnen']], 'even'), q: `
Wie oft passt Österreich ungefähr in China? => etwa 114-mal
Wie viel mal so viele Einwohner hat China? => rund 155-mal so viele
Die Bevölkerungsdichte ist ähnlich. Warum sagt das wenig aus? => In beiden Ländern sind Gebirge fast leer, in China leben fast alle im Osten. Der Durchschnitt täuscht.` }],
    tun: `
T | Ein Tag zu zweit | Ein Mädchen in Shanghai und ein Hirtenjunge in Tibet erzählen von ihrem Schultag. => Hochhaus und Jurte oder Steinhaus ; Schulweg, Essen, Handy ; Unterschiede zwischen Osten und Westen
S | „Made in China“ | Gegenstand; Material; Kosten; Weg nach Österreich; Alternative; Mein Urteil => z. B. Kopfhörer; Kunststoff, Kupfer; 20 Euro; Schiff bis Triest, dann Bahn; Gerät aus Europa oder gebraucht; eigene Meinung
D | Europa soll weniger Waren aus China kaufen. | weniger Abhängigkeit; kürzere Wege; Arbeitsplätze bei uns => Waren würden teurer; China kauft auch bei uns; manches gibt es nur dort`,
    loes: 'PEKING SEIDE DRACHE MAUER'
  });

  UB.vu({
    id: 'vu-russland', title: 'Russland', area: 'vu-boden', klassen: [4], img: 'MiniHoS_Forschen_Globus',
    frage: 'Wenn in Moskau die Schule beginnt, geht man in Wladiwostok schon zum Abendessen. **Wie regiert man ein Land mit elf Zeitzonen?**',
    kann: ['Du kannst Lage, Landschaften und Klima Russlands beschreiben.', 'Du kennst wichtige Abschnitte der russischen Geschichte.', 'Du kannst Rohstoffe, Politik und den Krieg gegen die Ukraine sachlich erklären.'],
    einstieg: 'Fahrplan der Transsibirischen Eisenbahn: 9 288 Kilometer, sieben Tage. Was nimmst du mit?',
    mehr: 'Kyrillische Buchstaben: den eigenen Namen schreiben ; Matrjoschka basteln ; Nachrichten vergleichen: Wie berichten verschiedene Medien?',
    info: `
Lage und Größe :: **17,1 Millionen km²**, größtes Land der Erde, in **Europa und Asien**, **elf Zeitzonen**. Rund 145 Millionen Menschen, die meisten westlich des **Ural**. Hauptstadt: **Moskau**
Landschaften :: Von Nord nach Süd: **Tundra, Taiga** (größter Nadelwald), Mischwald, **Steppe**. **Sibirien** ist kalt und dünn besiedelt.
Gewässer :: **Wolga** (längster Fluss Europas), **Baikalsee** (tiefster See der Welt, 1 642 m), Ob, Jenissei, Lena
Zarenreich :: Bis **1917** herrschen **Zaren**. Peter der Große gründet **1703 St. Petersburg**. Bauern leben lange als Leibeigene.
Sowjetunion :: **1917** Revolution unter **Lenin**. **1922–1991** Sowjetunion. Unter **Stalin** Terror, Lager (Gulag) und Hungersnot mit Millionen Toten. 1941–45 über 20 Millionen Kriegstote
Rohstoffe :: **Erdgas, Erdöl**, Kohle, Gold, Nickel, Holz. Der Export bringt dem Staat den größten Teil seines Geldes.
Politik heute :: **Wladimir Putin** ist seit 2000 an der Macht (Präsident oder Premier). Gegner werden verhaftet, Medien kontrolliert. Freie Wahlen gibt es nicht.
Krieg gegen die Ukraine :: **2014** besetzt Russland die **Krim**. Am **24. Februar 2022** greift es die ganze Ukraine an. Hunderttausende Tote und Verletzte, Millionen auf der Flucht. Die EU antwortet mit **Sanktionen** und Hilfe für die Ukraine.`,
    satz: `
Russland ist das [größte] Land der Erde.
Es liegt in Europa und in [Asien].
Die Hauptstadt heißt [Moskau].
Das Gebirge zwischen den beiden Kontinenten ist der [Ural].
Der riesige, kalte Teil im Osten heißt [Sibirien].
Der tiefste See der Welt ist der [Baikalsee].
Von Moskau bis Wladiwostok fährt die [Transsibirische] Eisenbahn.
Bis 1917 regierten in Russland die [Zaren].
Danach entstand die [Sowjetunion].
Russland exportiert vor allem Erdöl und [Erdgas].
Am 24. Februar [2022] griff Russland die ganze Ukraine an.
Millionen Menschen mussten aus der [Ukraine] flüchten.`,
    wort: `
Moskau = Hauptstadt mit dem Kreml
Kreml = Burg und Sitz des Präsidenten
Sibirien = riesiges, kaltes Gebiet östlich des Ural
Taiga = größter zusammenhängender Nadelwald der Erde
Tundra = baumlose Landschaft im hohen Norden
Permafrost = Boden, der das ganze Jahr gefroren bleibt
Zar = Titel des russischen Kaisers
Lenin = Anführer der Revolution von 1917
Stalin = Diktator der Sowjetunion bis 1953
Gulag = System von Straflagern
Rubel = russische Währung
Sanktionen = Strafmaßnahmen, z. B. ein Handelsverbot
Kyrillisch = Schrift, die in Russland verwendet wird
Krim = Halbinsel der Ukraine, seit 2014 von Russland besetzt`,
    rf: `
+ Drei Viertel der Russen leben im europäischen Teil.
+ Im Winter kann es in Sibirien unter −50 °C kalt werden.
+ Der Baikalsee enthält etwa ein Fünftel des flüssigen Süßwassers an der Erdoberfläche.
+ Die Ukraine war früher Teil der Sowjetunion und ist seit 1991 ein eigener Staat.
+ Viele Russen, die gegen den Krieg protestierten, wurden verhaftet.
- Russland liegt nur in Asien. => Russland liegt in Europa und Asien.
- St. Petersburg ist die Hauptstadt. => Die Hauptstadt ist Moskau.
- Sibirien ist dicht besiedelt. => Sibirien ist riesig und sehr dünn besiedelt.
- Die Krim gehört nach dem Völkerrecht zu Russland. => Nach dem Völkerrecht gehört die Krim zur Ukraine, Russland hält sie besetzt.
- In Russland dürfen alle Medien frei berichten. => Unabhängige Medien wurden verboten oder vertrieben.`,
    folge: [{ t: 'Russlands Geschichte', w: 'SIBIRIEN', s: `
1703: Zar Peter der Große gründet St. Petersburg.
1812: Napoleon scheitert in Russland.
1861: Die Leibeigenschaft endet.
1917: Revolution, Ende der Zarenherrschaft
1922: Gründung der Sowjetunion
1945: Sieg über Hitlerdeutschland
1991: Die Sowjetunion zerfällt.
2022: Russland überfällt die Ukraine.` }],
    sort: [{ t: 'Welche Landschaft?', g: ['Tundra', 'Taiga', 'Steppe'], k: `
Moos und Flechten|1
Rentiere|1
keine Bäume|1
Permafrost bis in große Tiefe|1
Fichten und Lärchen|2
Braunbär und Tiger|2
Holzwirtschaft|2
Grasland|3
Weizenfelder auf Schwarzerde|3
heiße Sommer, wenig Regen|3` }, { t: 'Zarenreich, Sowjetunion oder heute?', g: ['Zarenreich', 'Sowjetunion', 'heute'], k: `
Peter der Große|1
Leibeigene Bauern|1
Winterpalast als Residenz|1
Lenin und Stalin|2
Gulag|2
Gagarin fliegt ins All|2
Präsident Putin|3
Krieg gegen die Ukraine|3
Sanktionen der EU|3` }],
    wer: `
Ich bin 1 642 Meter tief und Heimat einer eigenen Robbe. => Baikalsee
Ich fahre sieben Tage lang durch acht Zeitzonen. => Transsibirische Eisenbahn
In mir steckt eine Puppe, und in der noch eine. => Matrjoschka
Ich flog als erster Mensch ins Weltall. => Juri Gagarin
Ich baute eine neue Hauptstadt am Meer. => Peter der Große
Ich bin die Burg mitten in Moskau. => Kreml`,
    weg: `
Wolga, Lena, Ob, *Rhein => Der Rhein fließt in Mitteleuropa.
Moskau, St. Petersburg, Wladiwostok, *Kiew => Kiew ist die Hauptstadt der Ukraine.
Erdgas, Erdöl, Nickel, *Kaffee => Kaffee wächst nicht in Russland.
Lenin, Stalin, Chruschtschow, *Napoleon => Napoleon war Kaiser der Franzosen.`,
    denk: `
Warum leben in Sibirien so wenige Menschen, obwohl es dort so viele Rohstoffe gibt? => sehr kalte Winter, gefrorener Boden, weite Entfernungen, kaum Straßen, teures Leben
Was passiert, wenn der Permafrost taut? => Häuser und Leitungen sinken ein, Straßen brechen, und das Klimagas Methan wird frei.
Österreich bezog lange fast sein ganzes Gas aus Russland. Was lernen wir aus der Zeit nach 2022? => Abhängigkeit macht erpressbar. Man braucht mehrere Lieferanten, erneuerbare Energie und Speicher.
Im Krieg gibt es viel Propaganda. Wie prüfst du ein Video aus dem Internet? => Wer hat es veröffentlicht? Wann und wo wurde es gemacht? Was berichten andere Quellen? Bilder-Rückwärtssuche, nicht vorschnell teilen.`,
    geheim: `
WAS LIEGT OESTLICH DES URAL => Sibirien
WELCHER SEE IST DER TIEFSTE => der Baikalsee
WAS VERKAUFT RUSSLAND => vor allem Erdöl und Erdgas`,
    bild: [{ t: 'Karte von Russland', svg: () => F.russland(), l: ['Moskau', 'St. Petersburg', 'Ural', 'Sibirien', 'Baikalsee', 'Wolga', 'Wladiwostok', 'Lena'], f: `
Welche Stadt liegt am Pazifik (Japanisches Meer)? => Wladiwostok
Welches Gebirge trennt Europa und Asien? => der Ural` }],
    daten: [{ t: 'Klima in Jakutsk (Sibirien)', i: 'Durchschnittstemperaturen in °C, gerundet.', h: () => T(['Monat', 'Jän', 'Mär', 'Mai', 'Jul', 'Sep', 'Nov'], [['Jakutsk', '−37', '−19', '8', '20', '6', '−27'], ['Graz', '−1', '5', '14', '20', '15', '5']], 'even'), q: `
Wie groß ist der Unterschied zwischen Jänner und Juli in Jakutsk? => 57 °C
In welchem Monat ist es in Graz und Jakutsk gleich warm? => im Juli
Welcher Klimatyp ist das in Jakutsk? => extrem kontinentales Klima
Wie bauen Menschen dort Häuser? => auf Stelzen, damit die Wärme des Hauses den gefrorenen Boden nicht auftaut` }],
    zeit: `
1703 | 1703 = Gründung von St. Petersburg
1812 | 1812 = Napoleons Feldzug
1917 | 1917 = Revolution
1922 | 1922 = Gründung der Sowjetunion
1953 | 1953 = Tod Stalins
1991 | 1991 = Ende der Sowjetunion
2014 | 2014 = Besetzung der Krim
2022 | 2022 = Angriff auf die ganze Ukraine`,
    tun: `
T | Reisetagebuch im Zug | Du fährst mit der Transsibirischen Eisenbahn. Schreib drei Einträge: Moskau, Baikalsee, Wladiwostok. => Landschaft verändert sich ; Zeitzonen ; Menschen im Abteil
S | Faktencheck | Behauptung; Quelle; Datum; Was sagen zwei andere Quellen?; Ergebnis; Darum bin ich sicher oder unsicher => eigene Behauptung aus dem Internet; Kanal oder Webseite; Tag; z. B. ORF und Wikipedia; stimmt, stimmt nicht, unklar; Begründung
S | Eine russische Persönlichkeit | Name; Lebenszeit; Beruf; Das hat er oder sie geleistet; Schwierigkeiten; Meine Meinung => z. B. Andrej Sacharow; 1921 bis 1989; Physiker; trat für Menschenrechte ein, Friedensnobelpreis 1975; wurde verbannt; eigene Meinung`,
    loes: 'MOSKAU TAIGA WOLGA STEPPE'
  });
})();
