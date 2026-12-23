/* VU 2. Klasse – Epoche 1: Ich und mein Körper */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-verdauung', title: 'Der Weg der Nahrung', area: 'vu-koerper', klassen: [2], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Ein Bissen Brot ist etwa einen ganzen Tag lang in dir unterwegs. **Was passiert auf den vielen Metern?**',
    kann: ['Du kannst die Verdauungsorgane benennen und zeigen.', 'Du kannst den Weg der Nahrung in der richtigen Reihenfolge beschreiben.', 'Du kannst erklären, was jedes Organ macht.'],
    einstieg: 'Jede und jeder kaut ein Stück Brot zwei Minuten lang. Was verändert sich im Mund? Es schmeckt süß: Warum?',
    mehr: 'Den Darm mit einem Seil von 6 Metern im Raum auflegen ; Verdauung nachstellen: Strumpfhose, Brot, Orangensaft ; Ausstellungstipp: Kindermuseum Frida & freD in Graz',
    info: `
Mund :: Die **Zähne** zerkleinern. **Speichel** macht den Bissen gleitfähig und beginnt, Stärke in Zucker zu zerlegen.
Speiseröhre :: Muskeln schieben den Bissen in den Magen. Das klappt sogar im **Handstand**.
Magen :: **Magensäure** tötet viele Keime und zerlegt Eiweiß. Die Nahrung wird zu Brei und bleibt einige Stunden.
Leber und Galle :: Die **Leber** erzeugt Gallensaft, die **Gallenblase** speichert ihn. Er hilft beim Zerteilen von **Fett**.
Bauchspeicheldrüse :: Sie liefert Verdauungssäfte und das Hormon **Insulin**.
Dünndarm :: Mehrere Meter lang. Hier gelangen die **Nährstoffe** durch die **Darmzotten** ins Blut.
Dickdarm :: Er entzieht dem Brei **Wasser**. Milliarden nützliche **Bakterien** helfen mit.
Enddarm :: Der Rest wird als **Kot** gespeichert und auf dem WC ausgeschieden.`,
    satz: `
Die Verdauung beginnt schon im [Mund].
Der [Speichel] macht den Bissen gleitfähig.
Durch die [Speiseröhre] kommt die Nahrung in den Magen.
Im [Magen] wird die Nahrung mit Säure vermischt.
Die [Leber] erzeugt den Gallensaft.
Gallensaft hilft beim Verdauen von [Fett].
Das längste Verdauungsorgan ist der [Dünndarm].
Durch die [Darmzotten] gelangen Nährstoffe ins Blut.
Das [Blut] bringt die Nährstoffe zu allen Zellen.
Der [Dickdarm] entzieht dem Brei Wasser.
Im Darm leben nützliche [Bakterien].
Was der Körper nicht braucht, wird als [Kot] ausgeschieden.`,
    wort: `
Speichel = Flüssigkeit im Mund, beginnt mit der Verdauung
Magen = mischt den Brei mit Säure
Leber = größte Drüse, sie reinigt auch das Blut
Dünndarm = Hier gelangen die Nährstoffe ins Blut
Dickdarm = entzieht dem Brei das Wasser
Zotten = winzige Falten an der Darmwand
Galle = Saft, der Fett in kleine Tröpfchen zerteilt
Zähne = beißen, reißen und zermahlen das Essen
Zunge = schiebt den Bissen und schmeckt
Insulin = Hormon, das den Zucker im Blut regelt
Enzym = Stoff, der Nahrung in kleine Teile zerlegt
Nährstoffe = Teile der Nahrung, die der Körper nützt
Blinddarm = Anfang des Dickdarms, mit kleinem Wurmfortsatz
After = Ausgang des Darms`,
    rf: `
+ Die Verdauung beginnt im Mund.
+ Der Dünndarm ist länger als der Dickdarm.
+ Im Magen ist Säure.
+ Im Darm leben nützliche Bakterien.
+ Auch im Liegen kommt das Essen in den Magen.
- Das Essen rutscht nur durch die Schwerkraft in den Magen. => Muskeln der Speiseröhre schieben das Essen in den Magen.
- Die Nährstoffe gelangen im Dickdarm ins Blut. => Die Nährstoffe gelangen vor allem im Dünndarm ins Blut.
- Die Leber gehört zum Atmungssystem. => Die Leber gehört zu den Verdauungsorganen.
- Alle Bakterien machen krank. => Viele Bakterien im Darm sind nützlich.
- Kauen ist unwichtig, der Magen macht alles allein. => Gut gekautes Essen kann der Körper leichter verdauen.`,
    folge: [{ t: 'Der Weg des Apfels', w: 'BISSEN', s: `
Mund: Die Zähne zerkleinern den Apfel.
Speiseröhre: Muskeln schieben den Bissen weiter.
Magen: Säure und Saft machen Brei daraus.
Dünndarm: Die Nährstoffe gehen ins Blut.
Dickdarm: Dem Brei wird Wasser entzogen.
Enddarm: Der Rest wird gespeichert und ausgeschieden.` }],
    sort: [{ t: 'Welches Organ arbeitet hier?', g: ['Mund', 'Magen', 'Darm'], k: `
Zähne|1
Speichel|1
Zunge|1
Kauen|1
Säure|2
saurer Speisebrei|2
Knurren vor Hunger|2
Zotten|3
Milliarden Bakterien|3
Nährstoffe gehen ins Blut|3
Wasser wird entzogen|3` }, { t: 'Gut oder schlecht für die Verdauung?', g: ['tut gut', 'tut nicht gut'], k: `
langsam kauen|1
viel Wasser trinken|1
Gemüse und Vollkorn|1
Bewegung|1
hastig schlingen|2
Stress beim Essen|2
kaum trinken|2
den ganzen Tag sitzen|2` }],
    wer: `
Ich bin sauer, aber nicht böse. => Magen
Ich bin mehrere Meter lang und liege in Schlingen. => Dünndarm
Ich erzeuge Gallensaft und reinige das Blut. => Leber
Wir sind weiß, hart und zermahlen alles. => Zähne
Ich bin der Lift vom Mund zum Magen. => Speiseröhre
Wir sind winzig klein und wohnen zu Milliarden im Dickdarm. => Darmbakterien`,
    weg: `
Magen, Dünndarm, Dickdarm, *Lunge => Die Lunge gehört zur Atmung.
Schneidezahn, Eckzahn, Backenzahn, *Reißverschluss => Ein Reißverschluss ist kein Zahn, auch wenn er Zähne hat.
Speichel, Galle, Magensaft, *Tränen => Tränen helfen nicht bei der Verdauung.
Leber, Gallenblase, Bauchspeicheldrüse, *Herz => Das Herz pumpt Blut und ist kein Verdauungsorgan.`,
    denk: `
Warum schmeckt Brot süß, wenn man es lange kaut? => Der Speichel zerlegt die Stärke im Brot in Zucker.
Warum hat der Dünndarm so viele Falten und Zotten? => Dadurch ist die Oberfläche viel größer. Es können mehr Nährstoffe ins Blut gelangen.
Warum soll man beim Essen nicht reden und lachen? => Der Bissen kann in die Luftröhre kommen. Dann muss man husten und kann sich verschlucken.
Warum bekommt man bei Durchfall schnell Durst? => Der Dickdarm entzieht dem Brei zu wenig Wasser. Der Körper verliert viel Flüssigkeit und muss trinken.`,
    geheim: `
WO BEGINNT DIE VERDAUUNG => im Mund
WAS IST IM MAGEN => Säure (Magensaft)
WAS MACHT DER DICKDARM => Er entzieht dem Brei Wasser.`,
    bild: [{ t: 'Die Verdauungsorgane', svg: () => F.verdauung(), l: ['Mund', 'Speiseröhre', 'Magen', 'Leber', 'Gallenblase', 'Bauchspeicheldrüse', 'Dünndarm', 'Dickdarm', 'Enddarm'], f: `
In welchem Organ gelangen die Nährstoffe ins Blut? => im Dünndarm
Durch welche Organe geht die Nahrung nicht durch, obwohl sie mithelfen? => Leber, Gallenblase, Bauchspeicheldrüse` }],
    tun: `
F | Süßes Brot | 1 Stück Weißbrot, Uhr | Kau das Brot, ohne zu schlucken. ; Achte nach 10 Sekunden auf den Geschmack. ; Kau zwei Minuten weiter und vergleiche. => Das Brot schmeckt nach einiger Zeit süßlich. Speichel zerlegt Stärke in Zucker.
C | Reise eines Apfelstücks | Zeichne vier Bilder: Ein Apfelstück fährt durch deinen Körper und erzählt, was es erlebt. => Mund mit Zähnen und Speichel ; Rutsche Speiseröhre ; Säurebad im Magen ; lange Tour im Darm
S | Ein Verdauungsorgan | Name; Lage im Körper; Größe oder Länge; Aufgabe; Was passiert, wenn es krank ist?; Das tut ihm gut => z. B. Magen; links oben im Bauch; fasst etwa 1,5 Liter; mischt Brei mit Säure; Bauchweh, Übelkeit; langsam essen, wenig Stress`,
    loes: 'MAGEN DARM LEBER ZÄHNE'
  });

  UB.vu({
    id: 'vu-ernaehrung', title: 'Gut essen: Nährstoffe und Ernährung', area: 'vu-koerper', klassen: [2, 4], img: 'MiniHoS_Lob_Checkliste',
    frage: 'Dein Körper ist eine Baustelle, die niemals zusperrt. **Welche Baustoffe und welche Energie liefert dein Essen?**',
    kann: ['Du kennst die Nährstoffe und weißt, wofür der Körper sie braucht.', 'Du kannst abwechslungsreiche Mahlzeiten zusammenstellen.', 'Du kannst Angaben auf Verpackungen lesen und vergleichen.'],
    einstieg: 'Alle bringen eine leere Verpackung mit. Was steht auf der Zutatenliste an erster Stelle? Was überrascht euch?',
    mehr: 'Gemeinsame Klassenjause mit Lebensmitteln aus der Region ; Lebensmittel und ihre Reise auf der Karte ; Rezepte aus den Familien sammeln',
    info: `
Kohlenhydrate :: Geben **Energie** für Muskeln und Gehirn. In Brot, Nudeln, Reis, Erdäpfeln, Obst. Vollkorn hält länger satt.
Eiweiß :: **Baustoff** für Muskeln, Haut und Haare. In Hülsenfrüchten, Milchprodukten, Eiern, Fisch, Fleisch, Nüssen
Fett :: Energiespeicher, schützt Organe, hilft bei der Aufnahme von **Vitaminen**. In Ölen, Nüssen, Butter
Vitamine und Mineralstoffe :: Halten gesund, der Körper braucht nur **kleine Mengen**. In Obst, Gemüse, Vollkorn. **Kalzium** für Knochen, **Eisen** fürs Blut
Ballaststoffe :: Halten den **Darm** in Schwung. In Vollkorn, Gemüse, Hülsenfrüchten
Wasser :: Der Körper besteht zu mehr als der **Hälfte** aus Wasser. Trinken ist wichtig, am besten **Wasser** oder ungesüßter Tee.
Bunt gemischt :: Es gibt keine guten und bösen Lebensmittel. Wichtig ist die **Abwechslung**: viel Pflanzliches, von allem etwas, mit Genuss.
Auf der Packung :: Die Zutat, von der **am meisten** drin ist, steht zuerst. Angaben gelten meist für **100 g**.`,
    satz: `
Kohlenhydrate geben dem Körper [Energie].
Muskeln werden aus [Eiweiß] aufgebaut.
Viele Vitamine können wir nur mit [Fett] aufnehmen.
Für feste Knochen braucht der Körper [Kalzium].
In Obst und Gemüse stecken viele [Vitamine].
Ballaststoffe halten den [Darm] in Schwung.
Der beste Durstlöscher ist [Wasser].
Brot, Nudeln und Reis enthalten viel [Stärke].
Linsen, Bohnen und Erbsen sind [Hülsenfrüchte].
Auf der Packung steht die Zutat mit der größten Menge an [erster] Stelle.
Wer Lebensmittel aus der [Region] kauft, spart lange Transportwege.
Am besten ist eine [abwechslungsreiche] Ernährung.`,
    wort: `
Eiweiß = Baustoff für Muskeln und Haut
Fett = Energiespeicher, steckt in Öl und Nüssen
Vitamine = Stoffe in Obst und Gemüse, die gesund halten
Kalzium = Mineralstoff für Knochen und Zähne
Eisen = Mineralstoff, wichtig für das Blut
Vollkorn = Mehl aus dem ganzen Korn mit Schale
Ballaststoffe = unverdauliche Fasern, gut für den Darm
Zucker = süßes Kohlenhydrat
Stärke = steckt in Brot, Nudeln und Erdäpfeln
Vegetarier = isst kein Fleisch und keinen Fisch
Vegan = ganz ohne tierische Produkte
Allergie = Der Körper reagiert stark auf einen harmlosen Stoff
Saison = Zeit, in der Obst und Gemüse bei uns reif sind
Zutatenliste = steht auf der Verpackung`,
    rf: `
+ Das Gehirn braucht Kohlenhydrate.
+ Auch Pflanzen enthalten Eiweiß, zum Beispiel Linsen.
+ Der Körper braucht auch Fett.
+ Tiefgekühltes Gemüse enthält viele Vitamine.
+ In Limonade steckt oft viel Zucker.
- Fett ist immer schlecht. => Der Körper braucht Fett, zum Beispiel für die Aufnahme von Vitaminen.
- Eiweiß gibt es nur in Fleisch. => Eiweiß gibt es auch in Hülsenfrüchten, Nüssen, Eiern und Milchprodukten.
- Die Zutat, die zuerst auf der Packung steht, ist am wenigsten enthalten. => Die Zutat, die zuerst steht, ist am meisten enthalten.
- Wer Sport macht, soll möglichst wenig trinken. => Wer schwitzt, verliert Wasser und muss mehr trinken.
- Man soll nur ein einziges gesundes Lebensmittel essen. => Kein Lebensmittel enthält alles. Wichtig ist Abwechslung.`,
    folge: [{ t: 'Vom Korn zum Brot', w: 'SEMMEL', s: `
Der Bauer sät im Herbst Weizen.
Im Sommer erntet der Mähdrescher das Korn.
Die Mühle mahlt das Korn zu Mehl.
Mehl, Wasser, Salz und Germ werden geknetet.
Der Teig rastet und geht auf.
Im Ofen wird daraus knuspriges Gebäck.` }],
    sort: [{ t: 'Welcher Nährstoff steckt vor allem drin?', g: ['Kohlenhydrate', 'Eiweiß', 'Fett'], k: `
Nudeln|1
Reis|1
Brot|1
Erdäpfel|1
Topfen|2
Linsen|2
Fisch|2
Eiklar|2
Olivenöl|3
Butter|3
Kernöl|3
Walnüsse|3` }, { t: 'Aus der Region oder weit gereist?', g: ['wächst bei uns', 'kommt von weit her'], k: `
Apfel|1
Kürbis|1
Erdapfel|1
Karotte|1
Käferbohne|1
Banane|2
Ananas|2
Kakao|2
Kaffee|2
Avocado|2` }],
    wer: `
Ich baue deine Muskeln auf. => Eiweiß
Ich bin der beste Durstlöscher der Welt. => Wasser
Ich bin grün, steirisch und komme aus Kürbiskernen. => Kernöl
Ich mache Knochen und Zähne fest. => Kalzium
Ich bin klein, rund und braun und stecke voller Eiweiß. => Linse
Uns braucht der Körper nur in winzigen Mengen, aber jeden Tag. => Vitamine`,
    weg: `
Linsen, Bohnen, Erbsen, *Reis => Reis ist ein Getreide, die anderen sind Hülsenfrüchte.
Apfel, Birne, Zwetschke, *Banane => Die Banane wächst nicht in Österreich.
Butter, Öl, Nüsse, *Wasser => Wasser enthält kein Fett.
Topfen, Joghurt, Käse, *Ei => Das Ei ist kein Milchprodukt.`,
    denk: `
Warum halten Vollkornbrot und Haferflocken länger satt als eine Semmel? => Sie enthalten mehr Ballaststoffe. Der Körper verdaut sie langsamer, und die Energie kommt nach und nach.
Warum ist es gut, Obst und Gemüse der Saison zu kaufen? => kurzer Transport, frisch, oft billiger, Unterstützung der Bauern in der Region
Welche Gründe gibt es, manche Speisen nicht zu essen? => z. B. Allergien, Religion, Tierschutz, Klima, Geschmack. Alle Gründe verdienen Respekt.
In Österreich landet viel Essen im Müll. Was kann deine Familie dagegen tun? => Einkaufsliste schreiben, Reste verkochen, richtig lagern, das Datum richtig verstehen: „Mindestens haltbar bis“ heißt nicht „danach giftig“.`,
    geheim: `
WAS BAUT MUSKELN AUF => Eiweiß
WAS STEHT ZUERST AUF DER PACKUNG => die Zutat, von der am meisten drin ist
WAS LOESCHT DEN DURST => Wasser`,
    daten: [{ t: 'Zwei Getränke im Vergleich', i: 'So viel Zucker ist ungefähr in einem Glas (250 ml) enthalten. Ein Stück Würfelzucker wiegt etwa 4 Gramm.', h: () => F.saeulen({ d: [['Wasser', 0], ['Tee ohne|Zucker', 0], ['Saft 1:3|gespritzt', 6], ['Eistee', 18], ['Cola', 26]], max: 30, step: 5, val: true, y: 'Gramm' }), q: `
Welche Getränke enthalten keinen Zucker? => Wasser und Tee ohne Zucker
Wie viele Stück Würfelzucker sind etwa in einem Glas Cola? => 26 : 4 = 6,5, also etwa 6 bis 7 Stück
Wie viel Gramm mehr sind in Cola als in Eistee? => 8 Gramm
Welches Getränk nimmst du zum Sport mit? Warum? => Wasser oder verdünnten Saft: löscht den Durst und liefert höchstens wenig Zucker` }],
    tun: `
F | Wo ist Fett drin? | Butterbrotpapier, Nuss, Käse, Apfel, Karotte, Chips | Zeichne für jedes Lebensmittel einen Kreis auf das Papier. ; Drück oder reib das Lebensmittel hinein. ; Lass alles trocknen und halte das Papier ins Licht. => Bei Nuss, Käse und Chips bleibt ein durchscheinender Fleck: Fett. Bei Apfel und Karotte war es nur Wasser, der Fleck trocknet.
Z | Meine bunte Jause | Zeichne eine Jausenbox mit möglichst vielen Farben und beschrifte sie. => mindestens vier verschiedene Lebensmittel ; Getränk ; etwas aus der Region
S | Lebensmittel unter der Lupe | Name; Hauptzutat; Herkunftsland; Haupt-Nährstoff; Verpackung aus; Haltbar bis; Schmeckt mir, weil => z. B. Müsliriegel; Haferflocken; Österreich; Kohlenhydrate; Plastik und Karton; Datum auf der Packung; eigene Meinung`,
    loes: 'BROT KÄFERBOHNE APFEL'
  });

  UB.vu({
    id: 'vu-sinne', title: 'Die Sinnesorgane', area: 'vu-koerper', klassen: [2], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Du siehst eigentlich nicht mit den Augen und hörst nicht mit den Ohren. **Womit denn dann?**',
    kann: ['Du kennst die fünf Sinne und ihre Organe.', 'Du kannst Auge und Ohr beschriften und ihre Arbeit erklären.', 'Du weißt, wie du Augen, Ohren und Haut schützt.'],
    einstieg: 'Fühlsack, Riechdosen, Geräuschrätsel: Drei Stationen, ein Sinn fehlt immer. Welcher Sinn hilft am meisten?',
    mehr: 'Optische Täuschungen ausprobieren ; Blindenschrift: den eigenen Namen in Braille punkten ; Lautstärke in der Klasse mit einer App messen',
    info: `
Fünf Sinne :: **Sehen** (Auge), **Hören** (Ohr), **Riechen** (Nase), **Schmecken** (Zunge), **Tasten** (Haut). Dazu der **Gleichgewichtssinn** im Innenohr
Das Gehirn :: Sinnesorgane nehmen **Reize** auf. **Nerven** leiten sie ins Gehirn. Erst dort entsteht das Bild oder der Ton.
Das Auge :: Licht fällt durch **Hornhaut** und **Pupille**. Die **Linse** macht das Bild scharf. Auf der **Netzhaut** entsteht es, und zwar verkehrt.
Hell und dunkel :: Bei viel Licht wird die Pupille **klein**, im Dunkeln **groß**. Stäbchen sehen hell und dunkel, Zapfen sehen Farben.
Das Ohr :: Schall bringt das **Trommelfell** zum Schwingen. **Hammer, Amboss, Steigbügel** leiten weiter zur **Schnecke**.
Nase und Zunge :: Die Zunge erkennt **süß, sauer, salzig, bitter, umami** (würzig). Den Rest erledigt die **Nase**.
Die Haut :: Größtes Organ. Sie spürt **Druck, Schmerz, Wärme, Kälte**, schützt und kühlt durch **Schweiß**.
Schutz :: Sonnenbrille, Pausen vom Bildschirm, Musik **leiser** drehen, Sonnencreme`,
    satz: `
Sinnesorgane nehmen [Reize] aus der Umwelt auf.
Die Nerven leiten sie zum [Gehirn].
Das Licht fällt durch die [Pupille] ins Auge.
Die [Linse] macht das Bild scharf.
Auf der [Netzhaut] entsteht ein verkehrtes Bild.
Im Dunkeln wird die Pupille [groß].
Schall bringt das [Trommelfell] zum Schwingen.
Die Gehörknöchelchen heißen Hammer, Amboss und [Steigbügel].
In der [Schnecke] werden Töne zu Nervensignalen.
Unser größtes Sinnesorgan ist die [Haut].
Die Zunge erkennt süß, sauer, salzig, [bitter] und umami.
Wenn die [Nase] verstopft ist, schmeckt das Essen fad.
Zu laute Musik schadet dem [Gehör].`,
    wort: `
Pupille = schwarze Öffnung im Auge
Netzhaut = Hier entsteht das Bild im Auge
Linse = macht das Bild scharf
Hornhaut = durchsichtiger Schutz vorne am Auge
Iris = farbiger Ring im Auge, auch Regenbogenhaut
Sehnerv = leitet das Bild zum Gehirn
Trommelfell = dünne Haut, die durch Schall schwingt
Schnecke = Organ im Innenohr, das aus Schall Signale macht
Amboss = mittleres der drei Gehörknöchelchen
Reiz = Licht, Ton, Geruch oder Berührung
Nerven = Leitungen zum Gehirn
Schweiß = kühlt die Haut
Braille = Schrift aus Punkten zum Tasten
Gleichgewicht = Dieser Sinn sitzt im Innenohr`,
    rf: `
+ Das Bild auf der Netzhaut steht auf dem Kopf.
+ Im hellen Licht wird die Pupille klein.
+ Der Gleichgewichtssinn sitzt im Innenohr.
+ Zum Schmecken brauchen wir auch die Nase.
+ Hörschäden durch Lärm sind meist nicht mehr zu heilen.
- Die Pupille ist ein schwarzer Punkt aus Farbe. => Die Pupille ist eine Öffnung, durch die Licht ins Auge fällt.
- Mit den Ohren nehmen wir nur Töne wahr. => Im Ohr sitzt auch der Gleichgewichtssinn.
- Der kleinste Knochen des Menschen ist im Finger. => Der kleinste Knochen ist der Steigbügel im Ohr.
- Wattestäbchen sind ideal zum Reinigen des Gehörgangs. => Wattestäbchen schieben das Ohrenschmalz hinein und können das Trommelfell verletzen.
- Die Haut spürt nur Schmerz. => Die Haut spürt Druck, Schmerz, Wärme und Kälte.`,
    folge: [{ t: 'So hörst du die Pausenglocke', w: 'SCHALL', s: `
Die Glocke läutet, die Luft schwingt.
Die Ohrmuschel fängt den Schall ein.
Er läuft durch den Gehörgang.
Das Trommelfell schwingt mit.
Hammer, Amboss und Steigbügel geben die Schwingung weiter.
Die Schnecke schickt Signale zum Gehirn.` }, { t: 'So siehst du ein Bild', w: 'BLICK', s: `
Licht fällt auf einen Apfel und wird zurückgeworfen.
Es geht durch die Hornhaut und die Pupille.
Die Linse bündelt das Licht.
Auf der Netzhaut entsteht ein verkehrtes Bild.
Das Gehirn dreht es um und erkennt: ein Apfel!` }],
    sort: [{ t: 'Auge, Ohr oder Haut?', g: ['Auge', 'Ohr', 'Haut'], k: `
Netzhaut|1
Pupille|1
Linse|1
Iris|1
Trommelfell|2
Schnecke|2
Hammer und Amboss|2
Gehörgang|2
Schweißdrüse|3
Tastkörperchen|3
Unterhautfett|3
Pore|3` }, { t: 'Schützt oder schadet es?', g: ['schützt', 'schadet'], k: `
Sonnenbrille mit UV-Schutz|1
Pausen vom Bildschirm|1
Gehörschutz bei Lärm|1
Sonnencreme|1
in die Sonne schauen|2
Musik auf voller Lautstärke|2
Silvesterböller neben dem Ohr|2
Sonnenbrand|2` }],
    wer: `
Ich bin dein größtes Organ und werde manchmal rot. => Haut
Ich bin der kleinste Knochen in deinem Körper. => Steigbügel
Ich bin ein Loch und werde im Dunkeln größer. => Pupille
Ich sehe aus wie ein Tier mit Haus und wohne im Ohr. => Schnecke
Bei Schnupfen streike ich, und alles schmeckt fad. => Nase
Bei mir kommen alle Signale an. => Gehirn`,
    weg: `
süß, sauer, bitter, *laut => „Laut“ hört man, die anderen Wörter beschreiben den Geschmack.
Hammer, Amboss, Steigbügel, *Säge => Die Säge ist kein Gehörknöchelchen.
Hornhaut, Netzhaut, Linse, *Trommelfell => Das Trommelfell gehört zum Ohr.
Druck, Wärme, Schmerz, *Farbe => Farben sieht man mit dem Auge.`,
    denk: `
Warum haben wir zwei Augen und zwei Ohren? => Mit zwei Augen können wir Entfernungen schätzen, mit zwei Ohren erkennen wir, woher ein Geräusch kommt.
Warum wird dir schwindlig, wenn du dich schnell drehst und dann stehen bleibst? => Die Flüssigkeit im Gleichgewichtsorgan bewegt sich noch weiter. Das Gehirn glaubt, du drehst dich noch.
Welche Hilfen gibt es für Menschen, die nicht sehen oder nicht hören können? => Blindenstock, Blindenhund, Brailleschrift, Vorlesefunktion, Hörgerät, Gebärdensprache, Untertitel
Warum ist Schmerz nützlich? => Schmerz warnt uns vor Gefahr. Ohne ihn würden wir Verletzungen nicht bemerken.`,
    geheim: `
WO ENTSTEHT DAS BILD => auf der Netzhaut (und im Gehirn)
WAS SCHUETZT DIE OHREN => leise Musik, Gehörschutz
WIE HEISST DIE PUNKTSCHRIFT => Braille (Blindenschrift)`,
    daten: [{ t: 'Wie laut ist das?', i: 'Lautstärke in Dezibel (dB), ungefähre Werte. Ab etwa 85 dB wird Lärm auf Dauer gefährlich.', h: () => F.saeulen({ d: [['Flüstern', 30], ['Gespräch', 60], ['Klasse in|der Pause', 80], ['Kopfhörer|voll auf', 100], ['Konzert', 110]], max: 120, step: 20, val: true, y: 'Dezibel' }), q: `
Wie laut ist ein normales Gespräch? => etwa 60 dB
Welche Lautstärken im Diagramm schaden auf Dauer dem Gehör? => Kopfhörer auf voller Lautstärke und Konzert
Was kannst du bei einem Konzert für deine Ohren tun? => Ohrstöpsel tragen, Abstand zu den Lautsprechern, Pausen machen` }],
    bild: [{ t: 'Das Auge von der Seite', svg: () => F.auge(), l: ['Hornhaut', 'Pupille', 'Iris', 'Linse', 'Glaskörper', 'Netzhaut', 'Sehnerv'], f: `
Welcher Teil ist farbig? => die Iris (Regenbogenhaut)
Durch welche Öffnung kommt das Licht? => durch die Pupille` }, { t: 'Das Ohr', svg: () => F.ohr(), l: ['Ohrmuschel', 'Gehörgang', 'Trommelfell', 'Gehörknöchelchen', 'Schnecke', 'Hörnerv'], f: `
Wo sitzt der Gleichgewichtssinn? => in den Bogengängen über der Schnecke (Innenohr)
Welcher Teil fängt den Schall ein? => die Ohrmuschel` }, { t: 'Die Haut im Querschnitt', svg: () => F.haut(), l: ['Oberhaut', 'Lederhaut', 'Unterhaut', 'Haar', 'Schweißdrüse', 'Tastkörperchen', 'Blutgefäß'], f: `
In welcher Schicht liegen die Fettzellen? => in der Unterhaut
Welcher Teil hilft beim Kühlen? => die Schweißdrüse` }],
    tun: `
F | Der blinde Fleck | dieses Blatt, Bleistift | Zeichne ein Kreuz und 8 cm rechts davon einen dicken Punkt. ; Halte das linke Auge zu und schau mit dem rechten auf das Kreuz. ; Geh langsam näher heran. => Bei etwa 25 bis 30 cm Abstand verschwindet der Punkt. Sein Bild fällt auf die Stelle, an der der Sehnerv das Auge verlässt. Dort gibt es keine Sehzellen.
F | Schmecken mit zugehaltener Nase | kleine Stücke Apfel, Karotte, roher Kohlrabi, Augenbinde | Verbinde dir die Augen und halte die Nase zu. ; Lass dir ein Stück geben und rate. ; Wiederhole es mit offener Nase. => Ohne Nase erkennt man vieles nicht. Der Geruch gehört zum Geschmack dazu.
T | Ein Tag ohne Augen | Stell dir vor, du siehst einen Tag lang nichts. Beschreibe deinen Schulweg nur mit Hören, Riechen, Tasten. => mindestens drei Sinne kommen vor ; Hindernisse und Hilfen ; Ich-Form`,
    loes: 'PUPILLE GEHÖR HAUT NASE'
  });

  UB.vu({
    id: 'vu-gesundheit', title: 'Gesundheit, Krankheit und Stress', area: 'vu-koerper', klassen: [2], img: 'MiniHoS_Lob_Daumen-Hoch',
    frage: 'In dir kämpft Tag und Nacht eine unsichtbare Armee. **Gegen wen, und wie kannst du ihr helfen?**',
    kann: ['Du kannst erklären, wie Viren und Bakterien krank machen und wie sich der Körper wehrt.', 'Du kannst Tipps nennen, die gesund halten.', 'Du kennst Anzeichen von Stress und weißt, was dagegen hilft.'],
    einstieg: 'Glitzer oder Kreide auf eine Hand geben, dann einmal durch die Klasse Hände schütteln: So reisen Keime.',
    mehr: 'Erste-Hilfe-Kurs mit dem Roten Kreuz ; Klassenliste: Was tut mir gut? ; Entspannungsreise am Beginn der Stunde',
    info: `
Viren und Bakterien :: **Viren** (Schnupfen, Grippe) sind winzig und brauchen fremde Zellen. **Bakterien** sind Lebewesen aus einer Zelle, manche machen krank.
Das Immunsystem :: **Weiße Blutkörperchen** erkennen Eindringlinge und bekämpfen sie mit **Antikörpern**. Fieber hilft dabei.
Impfung :: Der Körper lernt einen Erreger **ungefährlich** kennen und merkt ihn sich. Beim nächsten Mal ist er schneller.
Antibiotika :: Wirken nur gegen **Bakterien**, nicht gegen Viren. Nur nach Anweisung der Ärztin oder des Arztes nehmen.
Gesund bleiben :: **Hände waschen**, genug Schlaf (9 bis 11 Stunden für Kinder), Bewegung, Trinken, Freunde
Stress :: Der Körper stellt auf **Alarm**: Herzklopfen, schneller Atem. Kurz ist das nützlich, **auf Dauer** macht es krank.
Was hilft :: Reden, Bewegung, **tief atmen**, Pausen, Musik, Handy weglegen, gut planen
Hilfe holen :: Vertrauensperson, Beratungslehrerin, Schulärztin, **Rat auf Draht 147** (kostenlos, rund um die Uhr). Notruf: **144** (Rettung), 112 (Europa)`,
    satz: `
Ein Schnupfen wird meistens durch [Viren] ausgelöst.
Die weißen [Blutkörperchen] bekämpfen Eindringlinge.
Bei einer Impfung lernt der Körper den [Erreger] kennen.
Antibiotika wirken nur gegen [Bakterien].
Gegen viele Krankheiten hilft gründliches [Händewaschen].
Kinder brauchen viel [Schlaf].
Bei Stress schlägt das [Herz] schneller.
Dauernder Stress macht [krank].
Tief [atmen] hilft, ruhiger zu werden.
Die Telefonnummer von Rat auf Draht ist [147].
Die Rettung erreicht man unter der Nummer [144].
Der europäische Notruf hat die Nummer [112].`,
    wort: `
Virus = winziger Erreger, der fremde Zellen braucht
Bakterium = Lebewesen aus einer einzigen Zelle
Immunsystem = Abwehr des Körpers
Fieber = erhöhte Temperatur, hilft bei der Abwehr
Impfung = Schutz, bei dem der Körper vorbereitet wird
Antikörper = Waffe der Abwehr gegen Eindringlinge
Ansteckung = Übertragung einer Krankheit
Hygiene = Sauberkeit, die vor Krankheiten schützt
Stress = Alarmzustand von Körper und Geist
Entspannung = tut nach einem anstrengenden Tag gut
Allergie = Das Immunsystem reagiert auf harmlose Stoffe
Symptom = Krankheitszeichen, z. B. Husten
Apotheke = Hier bekommt man Medikamente
Notruf = 144 für die Rettung, 122 Feuerwehr, 133 Polizei`,
    rf: `
+ Husten und Niesen verbreiten Viren.
+ Fieber hilft dem Körper beim Kampf gegen Erreger.
+ Ein bisschen Stress vor einer Schularbeit kann nützlich sein.
+ Bewegung hilft gegen Stress.
+ Rat auf Draht ist kostenlos.
- Antibiotika helfen gegen jeden Schnupfen. => Schnupfen kommt meist von Viren. Antibiotika wirken nur gegen Bakterien.
- Nur schwache Menschen haben Stress. => Alle Menschen haben manchmal Stress. Darüber zu reden ist klug.
- Hände waschen dauert zwei Sekunden. => Man soll etwa 20 bis 30 Sekunden lang mit Seife waschen.
- Wer krank ist, soll besonders viel Sport machen. => Wer krank ist, braucht Ruhe.
- Ein Handy im Bett hilft beim Einschlafen. => Licht und Nachrichten halten wach. Das Handy bleibt besser draußen.`,
    folge: [{ t: 'So wehrt sich dein Körper', w: 'ABWEHR', s: `
Jemand niest, Viren fliegen durch die Luft.
Du atmest die Viren ein.
Sie dringen in Zellen ein und vermehren sich.
Weiße Blutkörperchen erkennen die Viren.
Antikörper machen die Viren unschädlich.
Der Körper merkt sich den Erreger fürs nächste Mal.` }, { t: 'Verletzung im Schulhof', w: 'HILFE', s: `
Bleib ruhig und schau: Gibt es Gefahr?
Sprich die verletzte Person an.
Hol eine Lehrkraft oder andere Erwachsene.
Wenn nötig, wähle 144 und beantworte die Fragen.
Bleib bei der Person, bis Hilfe da ist.` }],
    sort: [{ t: 'Viren oder Bakterien?', g: ['Viren', 'Bakterien'], k: `
Grippe|1
Schnupfen|1
Masern|1
Feuchtblattern|1
kein eigenes Leben ohne Zelle|1
Karies|2
Scharlach|2
Antibiotika wirken|2
Joghurt entsteht durch sie|2
eitrige Wunde|2` }, { t: 'Hilft es gegen Stress?', g: ['hilft', 'hilft nicht'], k: `
mit jemandem reden|1
spazieren gehen|1
tief atmen|1
genug schlafen|1
Lernplan machen|1
alles in sich hineinfressen|2
bis Mitternacht spielen|2
alles auf den letzten Tag schieben|2
drei Dinge gleichzeitig tun|2` }],
    wer: `
Ich bin kein Lebewesen, aber ich brauche deine Zellen. => Virus
Ich patrouilliere im Blut und jage Eindringlinge. => weißes Blutkörperchen
Bei mir steigt die Temperatur, damit die Abwehr besser arbeitet. => Fieber
Ich bin ein Piks und eine Übungsstunde für die Abwehr. => Impfung
Ich lasse dein Herz klopfen, wenn die Schularbeit beginnt. => Stress
Bei mir kannst du anrufen, Tag und Nacht, ohne deinen Namen zu sagen. => Rat auf Draht`,
    weg: `
144, 122, 133, *911 => 911 ist der Notruf in den USA.
Husten, Fieber, Schnupfen, *Hunger => Hunger ist kein Krankheitszeichen, sondern ganz normal.
Schlaf, Bewegung, Freunde, *Dauerlärm => Dauerlärm macht Stress.
Masern, Grippe, Mumps, *Beinbruch => Ein Beinbruch ist eine Verletzung und nicht ansteckend.`,
    denk: `
Warum bekommt man manche Krankheiten nur einmal? => Der Körper merkt sich den Erreger. Kommt er wieder, sind sofort Antikörper da.
Warum ist kurzer Stress gut, langer aber schlecht? => Kurz macht er wach und schnell. Dauert er zu lange, kann sich der Körper nicht erholen: Kopfweh, Bauchweh, schlechter Schlaf.
Woran merkst du, dass eine Freundin oder ein Freund Stress hat? Was kannst du tun? => z. B. gereizt, müde, zurückgezogen. Zuhören, etwas gemeinsam machen, zu einer Vertrauensperson begleiten.
Warum soll man Antibiotika genau nach Anweisung nehmen? => Sonst überleben einige Bakterien und können widerstandsfähig werden. Dann wirkt das Medikament nicht mehr.`,
    geheim: `
WER HILFT TAG UND NACHT => Rat auf Draht, Telefon 147
WOGEGEN HELFEN ANTIBIOTIKA => gegen Bakterien
WAS HILFT GEGEN STRESS => z. B. reden, Bewegung, atmen, schlafen`,
    daten: [{ t: 'Mein Puls', i: 'Puls von Mia (12 Jahre) in Schlägen pro Minute.', h: () => F.saeulen({ d: [['im Liegen', 72], ['im Sitzen', 80], ['vor dem|Referat', 110], ['nach dem|Laufen', 150], ['5 Minuten|später', 90]], max: 160, step: 20, val: true, y: 'Schläge' }), q: `
Wann ist Mias Puls am niedrigsten? => im Liegen (72)
Um wie viel ist der Puls vor dem Referat höher als im Sitzen? => um 30 Schläge
Warum steigt der Puls vor dem Referat, obwohl Mia sich nicht bewegt? => Sie hat Stress. Der Körper macht sich bereit.
Wie viele Schläge sind das im Liegen in einer Viertelminute? => 72 : 4 = 18` }],
    tun: `
F | Puls messen | Uhr mit Sekundenzeiger | Such am Handgelenk den Puls und zähle 15 Sekunden lang. Rechne mal 4. ; Mach 30 Kniebeugen und miss wieder. ; Miss nach drei Minuten noch einmal. => Nach den Kniebeugen ist der Puls deutlich höher, weil die Muskeln mehr Sauerstoff brauchen. Dann sinkt er wieder.
S | Mein Anti-Stress-Plan | Das stresst mich; Daran merke ich es; Das hilft mir sofort; Das hilft mir auf Dauer; Mit dieser Person kann ich reden => z. B. zu viele Termine; Bauchweh; tief atmen; Lernplan, genug Schlaf; z. B. Mama, Freundin, Vertrauenslehrkraft
C | Angriff der Schnupfenviren | Zeichne in vier Bildern, wie deine Abwehr einen Schnupfen besiegt. => Viren kommen an ; Alarm der weißen Blutkörperchen ; Kampf mit Antikörpern ; Die Abwehr merkt sich den Gegner`,
    loes: 'SCHLAF BEWEGUNG RUHE IMPFUNG'
  });

  UB.vu({
    id: 'vu-pubertaet', title: 'Pubertät: Aus Kindern werden Erwachsene', area: 'vu-koerper', klassen: [2], img: 'MiniHoS_Erklaeren_Idee-Gluehbirne', ernst: true,
    frage: 'Stimme, Haut, Laune, Freunde: Plötzlich ist vieles anders. **Was passiert da, und ist das normal?**',
    kann: ['Du kannst beschreiben, wie sich Körper und Gefühle in der Pubertät verändern.', 'Du weißt, was Hormone und Regelblutung sind.', 'Du kennst dein Recht, Nein zu sagen, und weißt, wo du Hilfe bekommst.'],
    einstieg: 'Anonyme Fragenbox: Alle schreiben eine Frage oder „keine Frage“ auf einen Zettel. Vorher Regeln ausmachen: Niemand wird ausgelacht, niemand muss etwas erzählen.',
    mehr: 'Schulärztin oder Schularzt einladen ; Getrennte Fragerunde für Mädchen und Buben anbieten ; Plakat: Unsere Regeln für einen respektvollen Umgang',
    info: `
Was ist die Pubertät? :: Die Zeit, in der aus Kindern **Erwachsene** werden. Sie beginnt bei allen **unterschiedlich**, meist zwischen 8 und 14 Jahren, und dauert einige Jahre.
Hormone :: **Botenstoffe** im Blut geben den Startschuss. Wichtig sind **Östrogen** und **Testosteron**.
Bei allen :: Wachstumsschub, Haare unter den Achseln und im Genitalbereich, mehr **Schweiß**, manchmal **Pickel**
Bei Mädchen :: Die Brust wächst, die Hüften werden breiter. Die **Regelblutung** (Menstruation) beginnt. Das ist ein Zeichen von Gesundheit.
Bei Buben :: Die Stimme wird tiefer (**Stimmbruch**), Bartwuchs beginnt, die Schultern werden breiter. Der Körper beginnt, Samenzellen zu bilden.
Gefühle :: Das **Gehirn** wird umgebaut. Launen, Streit, Verliebtsein und der Wunsch nach mehr Freiheit gehören dazu.
Mein Körper gehört mir :: Niemand darf dich gegen deinen Willen berühren oder Fotos von dir verlangen. **Nein heißt Nein.**
Hilfe :: Eltern, Vertrauenslehrkraft, Schulärztin, **Rat auf Draht 147** (kostenlos, anonym)`,
    satz: `
In der Pubertät werden aus Kindern [Erwachsene].
Den Startschuss geben [Hormone].
Sie beginnt bei jedem Menschen zu einem anderen [Zeitpunkt].
Bei Buben wird die Stimme tiefer, das nennt man [Stimmbruch].
Bei Mädchen beginnt die [Regelblutung].
Durch Hormone kann die Haut unrein werden, es entstehen [Pickel].
Weil man mehr schwitzt, wird die [Körperpflege] wichtiger.
Auch das [Gehirn] verändert sich in dieser Zeit.
Launen und starke [Gefühle] gehören dazu.
Mein Körper gehört [mir].
Wenn mir etwas unangenehm ist, darf ich [Nein] sagen.
Bei Fragen und Sorgen hilft Rat auf Draht unter der Nummer [147].`,
    wort: `
Pubertät = Zeit zwischen Kindheit und Erwachsensein
Hormone = Botenstoffe, die im Blut unterwegs sind
Stimmbruch = Die Stimme wird tiefer und kippt manchmal
Regelblutung = Blutung etwa einmal im Monat, Zeichen eines gesunden Zyklus
Gebärmutter = Organ, in dem ein Baby heranwachsen kann
Akne = viele entzündete Pickel
Schweiß = kühlt den Körper, riecht nach einiger Zeit
Respekt = Achtung vor anderen und vor mir selbst
Grenze = Punkt, ab dem mir etwas unangenehm ist
Vertrauen = Gefühl, dass ich mich auf jemanden verlassen kann
Gefühle = Freude, Wut, Trauer, Verliebtheit
Zyklus = Zeit von einer Regel bis zur nächsten
Östrogen = wichtiges weibliches Geschlechtshormon
Testosteron = wichtiges männliches Geschlechtshormon`,
    rf: `
+ Die Pubertät beginnt nicht bei allen im gleichen Alter.
+ Die Regelblutung ist etwas ganz Normales.
+ In der Pubertät schwitzt man mehr.
+ Auch das Gehirn verändert sich.
+ Ich darf Nein sagen, auch zu Erwachsenen und Freunden.
- Wer später in die Pubertät kommt, ist krank. => Der Beginn ist sehr unterschiedlich. Früher oder später ist beides normal.
- Während der Regel darf man keinen Sport machen. => Sport ist möglich, solange man sich wohl fühlt. Oft hilft Bewegung sogar.
- Pickel bekommt nur, wer sich nicht wäscht. => Pickel entstehen vor allem durch Hormone. Zu viel Waschen reizt die Haut.
- Alle müssen jetzt verliebt sein. => Manche verlieben sich früh, manche spät oder gar nicht. Alles ist in Ordnung.
- Wenn jemand ein peinliches Foto will, muss ich es schicken. => Niemand darf das verlangen. Ich sage Nein und hole Hilfe.`,
    folge: [{ t: 'Pickel richtig behandeln', w: 'PFLEGE', s: `
Wasch dir zuerst die Hände.
Reinige das Gesicht mild mit lauwarmem Wasser.
Tupfe die Haut mit einem sauberen Tuch trocken.
Trag eine leichte Creme auf.
Drück nicht an den Pickeln herum.
Wenn es schlimm wird, geh zur Hautärztin.` }],
    sort: [{ t: 'Was verändert sich bei wem?', g: ['nur bei Mädchen', 'nur bei Buben', 'bei allen'], k: `
Regelblutung|1
Die Brust wächst|1
breitere Hüften|1
Stimme wird viel tiefer|2
Bart beginnt zu wachsen|2
Samenzellen werden gebildet|2
Wachstumsschub|3
Pickel|3
mehr Schweiß|3
starke Gefühle|3
Haare unter den Achseln|3` }, { t: 'Respektvoll oder nicht?', g: ['respektvoll', 'nicht respektvoll'], k: `
Ein Nein sofort akzeptieren|1
Zuhören ohne zu lachen|1
Fragen, bevor man umarmt|1
Geheimnisse nicht weitersagen|1
Über den Körper lästern|2
Fotos ohne Erlaubnis posten|2
Zu Mutproben drängen|2
Wegen Pickeln auslachen|2` }],
    wer: `
Wir sind Botenstoffe und geben den Startschuss. => Hormone
Ich mache aus einer hohen Stimme eine tiefe. => Stimmbruch
Ich komme ungefähr einmal im Monat. => Regelblutung
Ich bin ein kleines Wort und eine klare Grenze. => Nein
Bei mir hebt immer jemand ab, auch in der Nacht. => Rat auf Draht`,
    weg: `
Wachstum, Pickel, Stimmbruch, *Milchzähne => Die Milchzähne fallen schon viel früher aus.
Seife, Deo, frische Wäsche, *Parfum statt Dusche => Parfum ersetzt das Waschen nicht.
Eltern, Schulärztin, Rat auf Draht, *Unbekannte im Chat => Unbekannten im Internet soll man nichts Persönliches erzählen.
Respekt, Vertrauen, Zuhören, *Erpressung => Erpressung ist strafbar und gehört in keine Freundschaft.`,
    denk: `
Warum streiten Jugendliche und Eltern in dieser Zeit öfter? => Jugendliche wollen mehr selbst entscheiden. Eltern machen sich Sorgen. Beide müssen neue Regeln finden.
Ein Freund wird wegen seiner Stimme ausgelacht. Was kannst du tun? => Nicht mitlachen, „Hör auf“ sagen, dem Freund zeigen, dass man zu ihm hält, bei Bedarf eine Lehrkraft holen.
Was machst du, wenn dich im Internet jemand nach Fotos fragt? => Nichts schicken, Chat sichern (Screenshot vom Text), Person blockieren, mit einer Vertrauensperson reden, Rat auf Draht 147.
Warum vergleichen sich viele mit Bildern im Internet, und was ist das Problem dabei? => Viele Bilder sind bearbeitet oder mit Filter gemacht. Echte Körper sind verschieden. Der Vergleich ist unfair und macht unzufrieden.`,
    geheim: `
WEM GEHOERT MEIN KOERPER => mir
WAS HEISST NEIN => Nein
WER GIBT DEN STARTSCHUSS => die Hormone`,
    daten: [{ t: 'Fragen aus der Fragenbox', h: () => T(['Frage', 'Antwort'], [['Bin ich normal, wenn ich noch klein bin?', 'Ja. Der Wachstumsschub kommt bei jedem zu einer anderen Zeit.'], ['Tut die Regel weh?', 'Manchmal zieht es im Bauch. Wärme und Bewegung helfen. Bei starken Schmerzen zur Ärztin gehen.'], ['Warum kippt meine Stimme?', 'Der Kehlkopf wächst. Nach einigen Monaten ist es vorbei.'], ['Warum bin ich so schnell wütend?', 'Hormone und der Umbau im Gehirn spielen zusammen. Es wird wieder ruhiger.']]), q: `
Warum sind Kinder in der 2. Klasse so verschieden groß? => Der Wachstumsschub beginnt bei jedem zu einer anderen Zeit.
Was wächst beim Stimmbruch? => der Kehlkopf
Was hilft bei leichten Regelschmerzen? => Wärme und Bewegung
Schreib einem Kind, das sich Sorgen macht, zwei beruhigende Sätze. => z. B. Jeder Körper hat seinen eigenen Zeitplan. Du bist normal, und du kannst mit jemandem darüber reden.` }],
    tun: `
T | Brief an mein älteres Ich | Schreib einen Brief an dich selbst in fünf Jahren. Was ist dir jetzt wichtig? Was wünschst du dir? => persönlicher Brief, wird nicht vorgelesen und nicht beurteilt
S | Meine Grenzen | Das mag ich; Das mag ich nicht; So sage ich Nein; Mit dieser Person kann ich reden; Diese Nummer merke ich mir => eigene Angabe; eigene Angabe; laut und klar; z. B. Eltern, Vertrauenslehrkraft; 147 (Rat auf Draht)
D | In der Schule soll es nur getrennte Aufklärungsstunden geben. | manche trauen sich dann eher zu fragen; weniger Kichern; eigene Themen => alle sollen alles wissen; man lernt, einander zu verstehen; Freundschaften sind gemischt`,
    loes: 'RESPEKT MUT VERTRAUEN'
  });

  UB.vu({
    id: 'vu-einkauf', title: 'Einkaufen und Werbung', area: 'vu-koerper', klassen: [2], img: 'MiniHoS_Erklaeren_Tafel-Idee',
    frage: 'Milch steht hinten, Süßes an der Kassa, und der Turnschuh aus dem Video gehört plötzlich auf deine Wunschliste. **Zufall?**',
    kann: ['Du kannst Tricks der Werbung und im Supermarkt erkennen.', 'Du kannst Preise vergleichen und klug einkaufen.', 'Du weißt, worauf du beim Einkaufen im Internet achten musst.'],
    einstieg: 'Zehn Werbesprüche ohne Marke vorlesen: Wer erkennt die Marke? Warum merken wir uns das so gut?',
    mehr: 'Supermarkt-Rallye: Was steht in Augenhöhe, was unten? ; Eigenen Werbespot drehen ; Werbung in Videos zählen',
    info: `
Bedürfnis oder Wunsch? :: Essen, Kleidung, Wohnen **brauchen** wir. Vieles andere **wünschen** wir uns nur.
Ziel der Werbung :: Du sollst **aufmerksam** werden, dir den Namen merken und **kaufen**.
Tricks :: Stars und Influencer, lustige Sprüche, Musik, „**nur heute**“, Sammelpunkte, schöne Menschen, Versprechen
Im Supermarkt :: **Teures in Augenhöhe**, Billiges unten. Milch ganz hinten, Süßes an der Kassa. Ruhige Musik, damit man länger bleibt.
Preis vergleichen :: Achte auf den **Grundpreis** (Preis pro Kilo oder Liter). Die große Packung ist nicht immer billiger.
Internet :: Bequem und oft günstig, aber: Versand, Rücksendungen, **falsche Shops**, Daten. Vor dem Kauf Eltern fragen.
Rechte :: Ware kaputt? **Gewährleistung** (2 Jahre). Bei Online-Käufen meist **14 Tage Rücktritt**. Rechnung aufheben!
Geheime Werbung :: In Videos muss **„Werbung“ oder „Anzeige“** stehen, wenn jemand dafür bezahlt wird. **In-App-Käufe** kosten echtes Geld.`,
    satz: `
Die Werbung will, dass wir etwas [kaufen].
Essen und Kleidung [brauchen] wir wirklich.
Im Supermarkt liegen teure Waren oft in [Augenhöhe].
An der Kassa liegen gerne [Süßigkeiten].
Den Preis pro Kilo oder Liter nennt man [Grundpreis].
Eine [Einkaufsliste] schützt vor unnötigen Käufen.
Bezahlte Werbung in Videos muss [gekennzeichnet] sein.
Beim Online-Kauf hat man meist [14] Tage Zeit für den Rücktritt.
Die [Rechnung] soll man aufheben.
Ein Shop ohne Impressum kann ein [Betrug] sein.
In-App-Käufe kosten echtes [Geld].
Wer gebraucht kauft, schont die [Umwelt].`,
    wort: `
Werbung = soll zum Kaufen bringen
Slogan = kurzer Werbespruch, den man sich merkt
Marke = Name eines Produkts, den viele kennen
Influencer = Person, die im Internet Produkte zeigt
Grundpreis = Preis für ein Kilo oder einen Liter
Rabatt = Preisnachlass
Rechnung = Beweis für den Kauf
Impressum = zeigt, wer hinter einer Webseite steht
Gewährleistung = Recht auf Reparatur oder Ersatz bei Mängeln
Kunde = Person, die etwas kauft
Angebot = Ware zum günstigen Preis
Qualität = Güte einer Ware
Passwort = schützt das Konto im Online-Shop
Konsum = Kaufen und Verbrauchen`,
    rf: `
+ Billige Produkte stehen oft ganz unten im Regal.
+ Ruhige Musik im Geschäft soll uns länger dort halten.
+ Influencer bekommen oft Geld für ihre Empfehlungen.
+ Große Packungen sind nicht immer günstiger.
+ Mit einer Einkaufsliste kauft man überlegter ein.
- Werbung sagt immer die ganze Wahrheit. => Werbung zeigt nur die guten Seiten und übertreibt gerne.
- „Nur noch 2 Stück!“ stimmt immer. => Das ist oft ein Trick, damit man schnell kauft.
- Online-Shops sind alle sicher. => Es gibt gefälschte Shops. Impressum, Bewertungen und Bezahlart prüfen.
- In-App-Käufe sind nur Spielgeld. => Sie kosten echtes Geld.
- Die Rechnung kann man sofort wegwerfen. => Die Rechnung braucht man, wenn die Ware kaputt ist.`,
    folge: [{ t: 'Klug online einkaufen', w: 'BESTELLEN', s: `
Überlege: Brauche ich das wirklich?
Vergleiche Preise in mehreren Shops.
Prüfe Impressum und Bewertungen.
Rechne die Versandkosten dazu.
Frag deine Eltern um Erlaubnis.
Wähle eine sichere Bezahlart.
Speichere die Bestätigung.
Prüfe die Ware, wenn sie ankommt.
Schick sie zurück, wenn etwas nicht passt.` }],
    sort: [{ t: 'Brauche ich es oder wünsche ich es mir?', g: ['brauchen', 'wünschen'], k: `
Trinkwasser|1
Winterjacke|1
Brot|1
Wohnung|1
Medikament bei Krankheit|1
neues Handy, altes geht noch|2
Energydrink|2
Markenschuhe|2
Skin im Computerspiel|2
Sammelkarten|2` }, { t: 'Geschäft im Ort oder Internet?', g: ['Vorteil im Geschäft', 'Vorteil im Internet'], k: `
sofort mitnehmen|1
anprobieren|1
persönliche Beratung|1
Arbeitsplätze im Ort|1
rund um die Uhr offen|2
Preise schnell vergleichen|2
riesige Auswahl|2
Lieferung nach Hause|2` }],
    wer: `
Ich bin kurz, reime mich oft und gehe dir nicht aus dem Kopf. => Slogan
Ich stehe klein am Regal und verrate den Preis pro Kilo. => Grundpreis
Ich halte im Video ein Produkt in die Kamera und verdiene daran. => Influencer
Mich brauchst du, wenn das neue Gerät kaputt ist. => Rechnung
Ich bin aus Papier und schütze vor unnötigen Käufen. => Einkaufsliste
Ich stehe ganz unten auf der Webseite und zeige, wer dahintersteckt. => Impressum`,
    weg: `
Slogan, Logo, Werbespot, *Kassazettel => Der Kassazettel ist keine Werbung, sondern ein Beweis für den Kauf.
Wohnen, Essen, Kleidung, *Spielkonsole => Die Spielkonsole ist ein Wunsch, die anderen sind Grundbedürfnisse.
Impressum, Bewertungen, sichere Bezahlung, *Countdown-Uhr => Die Countdown-Uhr macht nur Druck, die anderen zeigen, ob ein Shop seriös ist.
Flohmarkt, Tausch, Reparatur, *Wegwerfen => Wegwerfen schont die Umwelt nicht.`,
    denk: `
Warum steht die Milch im Supermarkt meistens ganz hinten? => Fast alle brauchen Milch. Auf dem Weg dorthin kommt man an vielen anderen Waren vorbei und kauft mehr.
Ein Influencer lobt ein Getränk. Wie kannst du prüfen, ob er es wirklich gut findet? => Steht „Werbung“ oder „Anzeige“ dabei? Was sagen andere Quellen? Was steht auf der Zutatenliste?
Warum verlangen manche Spiele „Juwelen“ statt Euro? => Man verliert den Überblick, wie viel echtes Geld man ausgibt.
Ein T-Shirt kostet 3 Euro. Wer zahlt den wahren Preis? => Arbeiterinnen mit sehr niedrigem Lohn und die Umwelt (Wasser, Gift, Transport).`,
    geheim: `
WAS WILL DIE WERBUNG => dass wir kaufen
WAS STEHT IN AUGENHOEHE => oft die teuren Waren
WAS HEBT MAN AUF => die Rechnung`,
    daten: [{ t: 'Welche Packung ist günstiger?', h: () => T(['Saft', 'Inhalt', 'Preis', 'Preis für 1 Liter'], [['Packung A', '0,5 Liter', '1,20 €', '?'], ['Packung B', '1 Liter', '1,90 €', '?'], ['Packung C (Aktion!)', '2 Liter', '4,20 €', '?']]), q: `
Wie viel kostet 1 Liter bei Packung A? => 2,40 €
Wie viel kostet 1 Liter bei Packung C? => 2,10 €
Welche Packung ist am günstigsten? => Packung B (1,90 € pro Liter)
Was sagst du zum Wort „Aktion“ bei Packung C? => Es ist ein Trick: Die Packung wirkt günstig, ist es aber nicht.` }],
    zeit: `
1950 | um 1950 = Die meisten kaufen beim Greißler im Ort ein.
1976 | 1976 = Die Shopping City Süd bei Wien öffnet.
1995 | 1995 = Amazon verkauft im Internet sein erstes Buch.
2002 | 2002 = Der Euro kommt als Bargeld.
2007 | 2007 = Das erste iPhone, bald kauft man mit dem Handy ein.`,
    tun: `
Z | Werbeplakat für ein verrücktes Produkt | Erfinde ein Produkt, das niemand braucht (zum Beispiel Socken für Schnecken), und mach dafür Werbung. => Slogan ; auffälliges Bild ; mindestens zwei Werbetricks
S | Werbung unter der Lupe | Produkt; Slogan; Wer soll es kaufen?; Welche Tricks?; Was wird nicht gesagt?; Würde ich es kaufen? => z. B. Energydrink; eigener Fund; Jugendliche; Sportler, laute Musik; viel Zucker und Koffein; eigene Meinung
D | Werbung für Kinder soll verboten werden. | Kinder erkennen Tricks schwer; weniger Streit in der Familie; weniger ungesunde Wünsche => Kinder müssen lernen, damit umzugehen; Werbung finanziert Sendungen; Eltern sind verantwortlich`,
    loes: 'SLOGAN KASSA PREIS KUNDE'
  });
})();
