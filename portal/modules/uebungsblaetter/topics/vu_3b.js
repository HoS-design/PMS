/* VU 3. Klasse – Epoche 2: Aufbruch in die neuen Zeiten */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-entdecker', title: 'Entdeckungen, Erfindungen, Renaissance', area: 'vu-neuzeit', klassen: [3], img: 'MiniHoS_Forschen_Fernrohr',
    frage: 'Kolumbus glaubte bis zu seinem Tod, er sei in Indien gewesen. **Wie kann man einen ganzen Kontinent verwechseln?**',
    kann: ['Du kannst erklären, warum die Europäer neue Seewege suchten.', 'Du kennst wichtige Entdecker und ihre Reisen.', 'Du kannst beschreiben, was sich durch Renaissance und Erfindungen veränderte.'],
    einstieg: 'Pfeffer, Zimt und Muskat riechen lassen: Warum waren diese Gewürze einmal fast so wertvoll wie Gold?',
    mehr: 'App „Aufbruch über die Meere“ auf der Startseite: Routen auf der Karte verfolgen ; Buchstaben aus Kartoffeln schnitzen und drucken ; Museum für Geschichte in Graz',
    info: `
Warum neue Wege? :: Gewürze und Seide aus Asien waren teuer. Seit **1453** kontrollierten die **Osmanen** wichtige Handelswege.
Bartolomeu Dias :: **1488** umsegelte er als erster Europäer die Südspitze **Afrikas**, das Kap der Guten Hoffnung.
Christoph Kolumbus :: Er wollte im Westen nach Indien. Am **12. Oktober 1492** erreichte er eine Insel der Bahamas: **Amerika**.
Vasco da Gama :: **1498** kam er um Afrika herum nach **Indien**. Portugal wurde durch den Gewürzhandel reich.
Magellan und Elcano :: **1519 bis 1522** gelang die erste Weltumsegelung. Von rund 240 Männern kamen nur 18 mit dem letzten Schiff zurück.
Folgen für Amerika :: Europäer eroberten die Reiche der **Azteken und Inka**. Millionen Menschen starben durch **Krankheiten**, Gewalt und Zwangsarbeit.
Renaissance und Humanismus :: „Wiedergeburt“ der Antike: Der **Mensch** steht im Mittelpunkt. Beginn in **Florenz**. Künstler: Leonardo da Vinci, Michelangelo
Erfindungen :: Um **1450** druckte **Gutenberg** mit beweglichen Buchstaben. Kompass und Karten wurden besser. **Kopernikus**: Die Erde kreist um die Sonne.`,
    satz: `
Seit 1453 kontrollierten die [Osmanen] wichtige Handelswege.
Die Europäer suchten deshalb einen Seeweg nach [Indien].
Dias umsegelte 1488 die Südspitze von [Afrika].
Kolumbus erreichte im Jahr [1492] Amerika.
Seine drei Schiffe hießen Santa María, Pinta und [Niña].
Vasco da [Gama] fand 1498 den Seeweg nach Indien.
Die erste Weltumsegelung begann unter Ferdinand [Magellan].
Das Reich der [Azteken] lag im heutigen Mexiko.
Das Wort Renaissance bedeutet [Wiedergeburt].
Den Buchdruck mit beweglichen Buchstaben erfand Johannes [Gutenberg].
Nach [Kopernikus] kreist die Erde um die Sonne.
Leonardo da [Vinci] war Maler, Forscher und Erfinder.
Viele Ureinwohner Amerikas starben an eingeschleppten [Krankheiten].`,
    wort: `
Kolumbus = erreichte 1492 im Auftrag Spaniens Amerika
Magellan = begann 1519 die erste Weltumsegelung
Gutenberg = erfand den Druck mit beweglichen Buchstaben
Kopernikus = Astronom, für den die Sonne in der Mitte steht
Leonardo = Maler der Mona Lisa und Erfinder
Renaissance = „Wiedergeburt“ der Antike in Kunst und Wissenschaft
Humanismus = Lehre, die den einzelnen Menschen und Bildung wichtig nimmt
Karavelle = schnelles, wendiges Segelschiff der Entdecker
Kompass = zeigt auf See die Himmelsrichtung
Gewürze = waren begehrte Waren aus Asien, z. B. Pfeffer und Zimt
Kolonie = Gebiet, das von einem fremden Staat beherrscht wird
Inka = Volk mit einem großen Reich in den Anden
Azteken = Volk mit einer prächtigen Hauptstadt im heutigen Mexiko
Skorbut = Krankheit der Seeleute durch Mangel an Vitamin C
Florenz = Stadt in Italien, in der die Renaissance begann`,
    rf: `
+ Kolumbus wollte eigentlich nach Indien.
+ Vasco da Gama segelte um Afrika herum.
+ Mit dem Buchdruck wurden Bücher billiger.
+ Viele Ureinwohner Amerikas starben an Krankheiten aus Europa.
+ Die Renaissance begann in Italien.
- Kolumbus wusste sofort, dass er einen neuen Kontinent gefunden hatte. => Kolumbus glaubte, er sei in Indien.
- Amerika war vor Kolumbus unbewohnt. => In Amerika lebten schon Millionen Menschen, zum Beispiel Azteken und Inka.
- Magellan kam gesund nach Spanien zurück. => Magellan wurde 1521 auf den Philippinen getötet. Elcano beendete die Reise.
- Gutenberg erfand den Kompass. => Gutenberg erfand den Buchdruck mit beweglichen Buchstaben.
- Kopernikus sagte: Die Sonne kreist um die Erde. => Kopernikus sagte: Die Erde kreist um die Sonne.
- Kolumbus segelte für Portugal. => Kolumbus segelte für Spanien.`,
    folge: [{ t: 'Die großen Entdeckungsreisen', w: 'SEEWEG', s: `
1453: Die Osmanen erobern Konstantinopel.
1488: Dias umsegelt die Südspitze Afrikas.
1492: Kolumbus landet auf den Bahamas.
1498: Vasco da Gama erreicht Indien.
1507: Auf einer Karte steht zum ersten Mal „America“.
1522: Ein Schiff Magellans hat die Erde umrundet.` }, { t: 'So druckte Gutenberg', w: 'DRUCK', s: `
Einzelne Buchstaben werden aus Metall gegossen.
Der Setzer reiht sie zu Zeilen und Seiten.
Die Druckform wird mit Farbe eingestrichen.
Ein feuchtes Blatt wird aufgelegt und gepresst.
Die Buchstaben werden für die nächste Seite neu geordnet.` }],
    sort: [{ t: 'Entdecker, Künstler oder Forscher?', g: ['Entdecker', 'Künstler', 'Forscher und Erfinder'], k: `
Kolumbus|1
Vasco da Gama|1
Magellan|1
Dias|1
Michelangelo|2
Raffael|2
Botticelli|2
Dürer|2
Gutenberg|3
Kopernikus|3
Galilei|3
Peter Henlein (Taschenuhr)|3` }, { t: 'Aus Amerika oder schon in Europa?', g: ['kam aus Amerika', 'gab es in Europa schon'], k: `
Mais|1
Erdäpfel|1
Tomaten|1
Kakao|1
Truthahn|1
Pferde|2
Weizen|2
Rinder|2
Äpfel|2
Pocken (Krankheit)|2` }],
    wer: `
Ich suchte Indien und fand Amerika. => Kolumbus
Ich malte die Mona Lisa. => Leonardo da Vinci
Durch mich wurden Bücher billig. => Gutenberg
Ich segelte 1498 um Afrika nach Indien. => Vasco da Gama
Ich sagte: Die Sonne steht in der Mitte. => Kopernikus
Meine Reise ging um die ganze Welt, aber ich kam nicht heim. => Magellan`,
    weg: `
Santa María, Pinta, Niña, *Titanic => Die Titanic fuhr erst 1912.
Dias, da Gama, Kolumbus, *Gutenberg => Gutenberg war Erfinder, die anderen waren Seefahrer.
Pfeffer, Zimt, Muskat, *Erdäpfel => Erdäpfel kamen aus Amerika und sind kein Gewürz.
Leonardo, Michelangelo, Raffael, *Magellan => Magellan war Seefahrer, die anderen waren Künstler.`,
    denk: `
Hat Kolumbus Amerika „entdeckt“? => Für die Europäer war es neu. Aber dort lebten schon seit Tausenden Jahren Menschen, und um das Jahr 1000 waren Wikinger da.
Was änderte sich durch den Buchdruck? => Bücher wurden billiger, mehr Menschen lernten lesen, neue Ideen verbreiteten sich schnell, zum Beispiel die von Luther.
Wer gewann, wer verlor durch die Entdeckungen? => Gewinner: Spanien, Portugal, Kaufleute. Verlierer: die Ureinwohner Amerikas und versklavte Menschen aus Afrika.
Warum gilt um 1500 als Beginn der Neuzeit? => Neue Kontinente, neue Erfindungen, neues Weltbild und die Reformation veränderten das Leben stark.`,
    geheim: `
WOHIN WOLLTE KOLUMBUS => nach Indien
WER ERFAND DEN BUCHDRUCK => Gutenberg
WAS BEDEUTET RENAISSANCE => Wiedergeburt`,
    zeit: `
1450 | um 1450 = Gutenberg druckt mit beweglichen Buchstaben.
1453 | 1453 = Die Osmanen erobern Konstantinopel.
1488 | 1488 = Dias umsegelt die Südspitze Afrikas.
1492 | 1492 = Kolumbus erreicht Amerika.
1498 | 1498 = Vasco da Gama erreicht Indien.
1522 | 1522 = Die erste Weltumsegelung ist geschafft.
1543 | 1543 = Das Buch von Kopernikus erscheint.`,
    bild: [{ t: 'Wer segelte welche Route?', svg: () => F.routen(), l: ['Dias', 'Kolumbus', 'Vasco da Gama', 'Magellan'], f: `
Welche Route führt um die ganze Erde? => die Route von Magellan (beendet von Elcano)
Welche zwei Seefahrer fuhren um Afrika nach Osten? => Dias (bis zur Südspitze) und Vasco da Gama (bis Indien)` }],
    tun: `
T | Logbuch der Santa María | Du bist Schiffsjunge bei Kolumbus. Schreib drei kurze Einträge: Abfahrt, nach vier Wochen auf See, Land in Sicht. => Datum: 3. August, September, 12. Oktober 1492 ; Hunger, Angst, Streit ; Begegnung mit den Bewohnern der Insel
D | Der 12. Oktober soll ein Feiertag sein. | wichtiger Tag der Weltgeschichte; Mut der Seefahrer; Austausch zwischen den Kontinenten => Beginn von Eroberung und Versklavung; Millionen Ureinwohner starben; Gedenktag statt Feiertag wäre passender
S | Ein Entdecker oder Erfinder | Name; Lebenszeit; Land; Ziel oder Idee; Das ist gelungen; Folgen; Meine Meinung => z. B. Kolumbus; 1451 bis 1506; geboren in Genua, segelte für Spanien; Seeweg nach Indien im Westen; erreichte Amerika; Eroberung Amerikas, neue Pflanzen; eigene Meinung`,
    loes: 'SCHIFF KARTE SEEWEG BUCHDRUCK'
  });

  UB.vu({
    id: 'vu-reformation', title: 'Reformation und Dreißigjähriger Krieg', area: 'vu-neuzeit', klassen: [3], img: 'MiniHoS_Lesen_Buch-Rot',
    frage: 'Ein Mönch schreibt 95 Sätze, und danach ist Europa nicht mehr dasselbe. **Was regte Martin Luther so auf?**',
    kann: ['Du kannst erklären, was Luther kritisierte.', 'Du kannst die Folgen der Reformation beschreiben.', 'Du kannst Ursachen, Verlauf und Folgen des Dreißigjährigen Krieges nennen.'],
    einstieg: 'Einen selbst gebastelten „Ablassbrief“ verkaufen wollen: „Um 5 Euro ist deine schlechteste Tat vergeben.“ Was sagt die Klasse dazu?',
    mehr: 'Evangelische und katholische Kirche im Ort vergleichen ; Bertha-von-Suttner-Zitate zum Frieden ; Landeszeughaus Graz: Rüstungen und Waffen dieser Zeit',
    info: `
Die Kirche in der Krise :: Viele Bischöfe lebten im Luxus. Mit **Ablassbriefen** konnte man sich angeblich von Sündenstrafen freikaufen.
Martin Luther :: Der Mönch veröffentlichte **1517** in Wittenberg **95 Thesen** gegen den Ablasshandel.
Worms 1521 :: Luther sollte vor Kaiser Karl V. widerrufen. Er weigerte sich und wurde für **vogelfrei** erklärt.
Die Bibel auf Deutsch :: Auf der **Wartburg** übersetzte er das Neue Testament. Durch den **Buchdruck** verbreitete es sich rasch.
Folgen :: Die Christen spalteten sich in **Katholiken und Protestanten** (Evangelische).
Augsburger Religionsfriede 1555 :: Der **Fürst bestimmte** die Religion seiner Untertanen. Wer das nicht wollte, durfte auswandern.
Gegenreformation :: Die Habsburger machten Österreich wieder **katholisch**. Viele Evangelische mussten fort oder lebten ihren Glauben heimlich.
Dreißigjähriger Krieg (1618–1648) :: Beginn: **Prager Fenstersturz**. Es ging um Religion und Macht. Ganze Landstriche wurden verwüstet. Ende: **Westfälischer Friede**`,
    satz: `
Mit [Ablassbriefen] konnte man sich angeblich von Sündenstrafen freikaufen.
Luther veröffentlichte im Jahr [1517] seine Thesen.
Es waren [95] Thesen.
Auf der [Wartburg] übersetzte er das Neue Testament ins Deutsche.
Durch den [Buchdruck] verbreiteten sich seine Ideen schnell.
Die Anhänger Luthers nennt man [Protestanten].
Nach dem Religionsfrieden von 1555 bestimmte der [Fürst] die Religion.
Die Habsburger blieben [katholisch].
Der Dreißigjährige Krieg begann mit dem Prager [Fenstersturz].
Er dauerte von 1618 bis [1648].
Er endete mit dem Westfälischen [Frieden].
In vielen Gebieten starb ein großer Teil der [Bevölkerung].`,
    wort: `
Reformation = Erneuerung der Kirche, die zur Spaltung führte
Ablass = Erlass von Sündenstrafen, oft gegen Geld
These = Behauptung, über die man diskutieren soll
Luther = Mönch, der die Kirche erneuern wollte
Wartburg = Hier wurde das Neue Testament ins Deutsche übersetzt
Protestant = evangelischer Christ
Katholik = Christ, der den Papst als Oberhaupt anerkennt
Gegenreformation = Versuch, Evangelische wieder katholisch zu machen
Fenstersturz = Tat in Prag, mit der 1618 der Krieg begann
Söldner = Soldat, der für Geld kämpft
Friede = Ende eines Krieges
vogelfrei = ohne Schutz durch das Gesetz
Toleranz = Man lässt andere Meinungen und Religionen gelten
Ökumene = Bemühen der christlichen Kirchen um Gemeinsamkeit`,
    rf: `
+ Luther war gegen den Verkauf von Ablassbriefen.
+ Luther übersetzte die Bibel ins Deutsche.
+ Der Buchdruck half bei der Verbreitung der Reformation.
+ Der Dreißigjährige Krieg begann in Prag.
+ Viele Menschen starben durch Hunger und Seuchen.
- Luther wollte von Anfang an eine neue Kirche gründen. => Luther wollte zuerst die bestehende Kirche erneuern.
- Nach 1555 konnte jeder seine Religion frei wählen. => Der Fürst bestimmte die Religion seiner Untertanen.
- Im Dreißigjährigen Krieg ging es nur um Religion. => Es ging auch um Macht und Land.
- Die Habsburger wurden evangelisch. => Die Habsburger blieben katholisch.
- Der Krieg endete mit dem Prager Fenstersturz. => Mit dem Prager Fenstersturz begann der Krieg, er endete mit dem Westfälischen Frieden.`,
    folge: [{ t: 'Von den Thesen zum Frieden', w: 'LUTHER', s: `
1517: Luther veröffentlicht 95 Thesen.
1521: Luther widerruft in Worms nicht.
1534: Die ganze Bibel erscheint auf Deutsch.
1555: Augsburger Religionsfriede
1618: Prager Fenstersturz, der Krieg beginnt.
1648: Westfälischer Friede` }],
    sort: [{ t: 'Katholisch oder evangelisch?', g: ['katholisch', 'evangelisch'], k: `
Papst ist Oberhaupt|1
Heiligenverehrung|1
sieben Sakramente|1
Priester heiraten nicht|1
Beichte beim Priester|1
Pfarrerinnen erlaubt|2
zwei Sakramente|2
Pfarrer dürfen heiraten|2
kein Papst|2
Luther als Reformator|2` }, { t: 'Ursache oder Folge des Dreißigjährigen Krieges?', g: ['Ursache', 'Folge'], k: `
Streit um die Religion|1
Kampf um Macht|1
Prager Fenstersturz|1
Angst der Protestanten|1
zerstörte Dörfer|2
Hunger und Seuchen|2
Westfälischer Friede|2
Millionen Tote|2` }],
    wer: `
Ich schrieb 95 Thesen. => Martin Luther
Wer mich kaufte, glaubte, seine Sünden seien vergeben. => Ablassbrief
Auf mir wurde das Neue Testament übersetzt. => Wartburg
Ich kämpfe für den, der mir am meisten zahlt. => Söldner
Ich begann aus einem Fenster und dauerte 30 Jahre. => Dreißigjähriger Krieg
Ich bestimmte ab 1555 über die Religion meiner Untertanen. => Fürst`,
    weg: `
1517, 1555, 1618, *1789 => 1789 begann die Französische Revolution.
Luther, Calvin, Zwingli, *Karl V. => Karl V. war katholischer Kaiser, die anderen waren Reformatoren.
Ablass, Luxus der Bischöfe, Ämterkauf, *Buchdruck => Der Buchdruck war kein Missstand der Kirche.
Hunger, Seuchen, Plünderung, *Wohlstand => Der Krieg brachte keinen Wohlstand.`,
    denk: `
Warum hatten Luthers Ideen so schnell Erfolg? => Viele waren unzufrieden mit der Kirche, der Buchdruck verbreitete die Texte, und manche Fürsten unterstützten ihn, auch aus eigenem Interesse.
Was wäre passiert, wenn Luther in Worms widerrufen hätte? => Vielleicht wäre er freigekommen, aber die Kritik an der Kirche hätte es weiter gegeben. Sicher kann man das nicht wissen.
Warum dauerte der Krieg so lange? => Immer mehr Länder mischten sich ein, zum Beispiel Schweden und Frankreich. Söldner lebten vom Krieg, und niemand konnte klar siegen.
Heute gibt es in Österreich Religionsfreiheit. Warum ist das wichtig? => Jeder darf selbst entscheiden, woran er glaubt. So müssen Menschen nicht mehr wegen ihrer Religion fliehen oder kämpfen.`,
    geheim: `
WIE VIELE THESEN SCHRIEB LUTHER => 95
WO BEGANN DER KRIEG => in Prag
WAS KONNTE MAN KAUFEN => Ablassbriefe`,
    zeit: `
1517 | 1517 = Luther veröffentlicht seine 95 Thesen.
1521 | 1521 = Luther steht in Worms vor dem Kaiser.
1555 | 1555 = Augsburger Religionsfriede
1618 | 1618 = Prager Fenstersturz
1632 | 1632 = König Gustav Adolf von Schweden fällt in der Schlacht.
1648 | 1648 = Westfälischer Friede`,
    tun: `
T | Flugblatt aus dem Jahr 1517 | Schreib ein Flugblatt für oder gegen Luther. Es soll die Leute überzeugen. => auffällige Überschrift ; zwei bis drei Gründe ; klare Aufforderung
C | Vom Ablassbrief zur Bibel | Erzähle in vier Bildern Luthers Geschichte. => Ablasshändler ; Thesen ; Worms: Er widerruft nicht ; Wartburg: Er übersetzt
I | Eine Bäuerin im Krieg | Es ist 1640. Interviewe eine Bäuerin: Was hat sie erlebt? Was wünscht sie sich? => Wer hat Ihr Dorf überfallen? ; Was haben Sie noch zu essen? ; Wissen Sie, worum es in diesem Krieg geht? ; Was muss geschehen, damit Friede wird?`,
    loes: 'LUTHER BIBEL FRIEDE KIRCHE'
  });

  UB.vu({
    id: 'vu-absolutismus', title: 'Der Absolutismus: Ludwig XIV.', area: 'vu-neuzeit', klassen: [3], img: 'MiniHoS_Pose_Selbstbewusst',
    frage: 'Sein Aufstehen am Morgen war eine Show mit über hundert Zuschauern. **Warum ließ sich ein König beim Anziehen zuschauen?**',
    kann: ['Du kannst erklären, was Absolutismus bedeutet.', 'Du kannst beschreiben, wie Ludwig XIV. seine Macht sicherte.', 'Du kannst den Merkantilismus und die drei Stände erklären.'],
    einstieg: 'Bild von Ludwig XIV. (Hyacinthe Rigaud) genau betrachten: Was will der König mit Kleidung, Haltung und Hintergrund zeigen?',
    mehr: 'Virtueller Rundgang durch Schloss Versailles ; Vergleich mit Schloss Eggenberg oder Schönbrunn ; Barocke Tänze ausprobieren',
    info: `
Absolutismus :: Der König hat die **ganze Macht**: Er macht Gesetze, regiert und richtet. Er steht über den Gesetzen und glaubt, seine Macht kommt **von Gott**.
Ludwig XIV. :: Der „**Sonnenkönig**“ regierte Frankreich von **1643 bis 1715**, länger als jeder andere König in Europa. Ab 1661 regierte er allein.
Schloss Versailles :: Rund **2 000 Räume**, riesiger Garten. Tausende Adelige lebten dort. So konnte der König sie **überwachen**.
Hofzeremoniell :: Aufstehen, Essen, Schlafengehen: Alles hatte **genaue Regeln**. Dabei sein zu dürfen war eine Ehre.
Säulen der Macht :: **Stehendes Heer**, treue **Beamte**, Steuern, Kirche, Polizei
Merkantilismus :: Minister **Colbert**: viel **exportieren**, wenig importieren, Manufakturen gründen, Zölle auf fremde Waren. So kommt Geld ins Land.
Drei Stände :: **1. Stand** Geistliche, **2. Stand** Adel, **3. Stand** Bürger und Bauern (rund 98 %). Nur der dritte Stand zahlte fast alle Steuern.
Die Kehrseite :: Kriege und Luxus kosteten ungeheuer viel. Das Volk **hungerte**, der Staat hatte Schulden.`,
    satz: `
Im Absolutismus hatte der [König] die ganze Macht.
Ludwig XIV. nannte man auch den [Sonnenkönig].
Sein prächtiges Schloss steht in [Versailles].
Dort konnte er die [Adeligen] überwachen.
Der König glaubte, seine Macht komme von [Gott].
Ein Heer, das auch im Frieden bezahlt wird, heißt [stehendes] Heer.
Die Wirtschaftsform des Absolutismus heißt [Merkantilismus].
Frankreich wollte viele Waren [exportieren].
In einer [Manufaktur] arbeiteten viele Handwerker arbeitsteilig zusammen.
Fast alle Steuern zahlte der [dritte] Stand.
Zum ersten Stand gehörten die [Geistlichen].
Kriege und Luxus brachten dem Staat hohe [Schulden].`,
    wort: `
Absolutismus = Der Herrscher hat die gesamte Macht im Staat
Versailles = Schloss des Sonnenkönigs bei Paris
Zeremoniell = genaue Regeln für das Leben am Hof
Merkantilismus = viel verkaufen, wenig einkaufen, Geld ins Land bringen
Manufaktur = Betrieb, in dem Handwerker arbeitsteilig von Hand arbeiten
Zoll = Abgabe auf Waren aus dem Ausland
Export = Verkauf von Waren in andere Länder
Import = Einkauf von Waren aus anderen Ländern
Beamter = arbeitet für den Staat, z. B. als Steuereintreiber
Colbert = Finanzminister von Ludwig XIV.
Stand = gesellschaftliche Gruppe, in die man geboren wird
Steuer = Geld, das man dem Staat zahlen muss
Perücke = künstliches Haar, bei Hof in Mode
Barock = prunkvoller Kunststil dieser Zeit
Heer = alle Soldaten eines Landes`,
    rf: `
+ Ludwig XIV. regierte über 70 Jahre lang.
+ Der dritte Stand zahlte fast alle Steuern.
+ In Versailles gab es strenge Regeln für den Tagesablauf.
+ Fremde Waren wurden mit Zöllen teurer gemacht.
+ Kriege machten Frankreich arm.
- Im Absolutismus durfte das Volk den König wählen. => Im Absolutismus wurde der König nicht gewählt, er erbte den Thron.
- Der Adel zahlte die höchsten Steuern. => Der Adel zahlte kaum Steuern, der dritte Stand fast alle.
- Ludwig XIV. war der König von England. => Ludwig XIV. war der König von Frankreich.
- Beim Merkantilismus soll man möglichst viel einkaufen. => Beim Merkantilismus soll man möglichst viel verkaufen und wenig einkaufen.
- Die meisten Franzosen lebten im Luxus. => Die meisten Franzosen waren arm und hungerten oft.`,
    folge: [{ t: 'So sollte Geld ins Land kommen', w: 'HANDEL', s: `
Rohstoffe wie Wolle kommen billig aus den Kolonien.
Manufakturen machen daraus teure Stoffe.
Straßen und Kanäle bringen die Waren zum Hafen.
Die Waren werden ins Ausland verkauft.
Auf fremde Waren wird hoher Zoll verlangt.
Die Staatskasse füllt sich, für Heer und Schloss.` }],
    sort: [{ t: 'Welcher Stand?', g: ['1. Stand', '2. Stand', '3. Stand'], k: `
Bischof|1
Mönch|1
Pfarrer|1
Kardinal|1
Herzogin|2
Graf|2
Schlossherr|2
Hofdame|2
Bäuerin|3
Kaufmann|3
Handwerker|3
Arzt|3` }, { t: 'Macht oder Kehrseite?', g: ['zeigt die Macht des Königs', 'zeigt die Kehrseite'], k: `
Schloss Versailles|1
großes Heer|1
Feste mit Feuerwerk|1
Beamte im ganzen Land|1
Hungersnöte|2
hohe Steuern für Bauern|2
Staatsschulden|2
verlorene Kriege|2` }],
    wer: `
Man nennt mich Sonnenkönig. => Ludwig XIV.
Ich fülle dem König die Staatskasse. => Colbert
Bei mir arbeiten viele Handwerker Hand in Hand. => Manufaktur
Ich habe 2 000 Räume und einen riesigen Garten. => Versailles
Ich mache fremde Waren teurer. => Zoll
Wir sind 98 von 100 und zahlen fast alles. => dritter Stand`,
    weg: `
Heer, Beamte, Steuern, *Wahlen => Wahlen gab es im Absolutismus nicht.
Export, Zoll, Manufaktur, *Taschengeld => Taschengeld gehört nicht zum Merkantilismus.
Bischof, Mönch, Nonne, *Bauer => Der Bauer gehört zum dritten Stand, die anderen zum ersten.
Versailles, Schönbrunn, Eggenberg, *Riegersburg => Die Riegersburg ist eine Burg, die anderen sind Schlösser.`,
    denk: `
Warum holte Ludwig XIV. die Adeligen nach Versailles? => So konnte er sie beobachten. Sie waren mit Festen beschäftigt und planten keinen Aufstand.
„Der Staat bin ich“: Was bedeutet dieser Satz, den man Ludwig XIV. nachsagt? => Der König und der Staat sind dasselbe. Niemand darf mitbestimmen. (Ob er es wirklich gesagt hat, ist nicht bewiesen.)
Was ist heute in Österreich anders? => Die Macht ist auf Parlament, Regierung und Gerichte aufgeteilt. Alle dürfen wählen, und das Gesetz gilt für alle.
Warum war das System auf Dauer gefährlich für den König? => Schulden, Hunger und Ungerechtigkeit wuchsen. Rund 75 Jahre nach seinem Tod kam es zur Revolution.`,
    geheim: `
WIE NANNTE MAN LUDWIG => Sonnenkönig
WER ZAHLTE DIE STEUERN => der dritte Stand
WO LEBTE DER HOF => in Versailles`,
    daten: [{ t: 'Die drei Stände in Zahlen', i: 'So viele von 1 000 Menschen gehörten in Frankreich um 1780 ungefähr zu jedem Stand.', h: () => F.saeulen({ d: [['1. Stand|Geistliche', 5], ['2. Stand|Adel', 15], ['3. Stand|Bürger, Bauern', 980]], max: 1000, step: 200, val: true, y: 'von 1 000' }), q: `
Wie viele von 1 000 Menschen gehörten zum dritten Stand? => 980
Wie viele gehörten zu den ersten zwei Ständen zusammen? => 20
Welcher Stand zahlte fast alle Steuern? => der dritte Stand
Erkläre mit den Zahlen, warum viele Menschen unzufrieden waren. => 980 von 1 000 mussten für alle zahlen, hatten aber nichts mitzureden. Die 20 Bevorzugten zahlten fast nichts.` }],
    zeit: `
1638 | 1638 = Ludwig wird geboren.
1643 | 1643 = Mit vier Jahren wird er König.
1661 | 1661 = Er regiert allein.
1682 | 1682 = Der Hof zieht nach Versailles.
1715 | 1715 = Ludwig XIV. stirbt.
1789 | 1789 = Die Französische Revolution beginnt.`,
    tun: `
T | Ein Morgen beim Sonnenkönig | Du bist Kammerdiener in Versailles. Beschreibe, wie der König aufsteht. Was denkst du dabei heimlich? => Zeremoniell, Zuschauer, Perücke, kostbare Kleidung ; heimliche Gedanken über Luxus und Hunger
Z | Der König als Plakat | Gestalte ein Plakat, mit dem Ludwig XIV. seine Macht zeigen könnte. Schreib darunter, was das Volk dazu sagen würde. => Symbole: Sonne, Krone, Mantel, Schwert ; Gegenmeinung des Volkes
I | Gespräch am Brunnen | Eine Hofdame trifft eine Bäuerin. Schreib ihr Gespräch als Interview. => Was essen Sie heute? ; Wie viel Steuer zahlen Sie? ; Was halten Sie vom König? ; Was würden Sie ändern?`,
    loes: 'KÖNIG SONNE SCHLOSS MACHT'
  });

  UB.vu({
    id: 'vu-revolution', title: 'Aufklärung und Französische Revolution', area: 'vu-neuzeit', klassen: [3], img: 'MiniHoS_Jubeln_HoS',
    frage: '1789 stürmen die Menschen in Paris ein Gefängnis. Vier Jahre später ist der König tot. **Was wollten sie, und was wurde daraus?**',
    kann: ['Du kannst die Ideen der Aufklärung und die Gewaltenteilung erklären.', 'Du kannst Ursachen und Verlauf der Französischen Revolution beschreiben.', 'Du kannst sagen, was von der Revolution bis heute geblieben ist.'],
    einstieg: 'Eine Woche lang (oder eine Stunde) bestimmt nur eine Person alle Klassenregeln. Wie fühlt sich das an? Was wäre gerechter?',
    mehr: 'Die eigene Klassenverfassung schreiben ; Kinderrechte mit den Menschenrechten von 1789 vergleichen ; Olympe de Gouges: Rechte der Frau',
    info: `
Aufklärung :: Denker im 18. Jahrhundert sagten: **Benütze deinen Verstand!** Alle Menschen haben von Geburt an Rechte.
Gewaltenteilung :: **Montesquieu**: Die Macht wird geteilt: **Parlament** (Gesetze), **Regierung** (Ausführung), **Gerichte** (Rechtsprechung). So kontrollieren sie einander.
Ursachen 1789 :: **Schulden**, Hunger nach schlechten Ernten, hohe Steuern für den dritten Stand, Ideen der Aufklärung
14. Juli 1789 :: Das Volk stürmt die **Bastille**, ein Gefängnis in Paris. Heute ist das der Nationalfeiertag Frankreichs.
Menschenrechte :: August 1789: „**Freiheit, Gleichheit, Brüderlichkeit**“. Der Adel verliert seine Vorrechte.
Ende des Königs :: **1792** wird Frankreich Republik. **1793** werden Ludwig XVI. und Marie Antoinette hingerichtet. Sie war eine Tochter Maria Theresias.
Schreckensherrschaft :: Unter **Robespierre** sterben Tausende durch die **Guillotine**, auch Unschuldige.
Was blieb :: **Menschenrechte, Verfassung, Wahlen**, Gleichheit vor dem Gesetz, das metrische System (Meter, Kilogramm)`,
    satz: `
Die Aufklärer sagten: Benütze deinen [Verstand].
Montesquieu forderte die Teilung der [Macht].
Das Parlament beschließt die [Gesetze].
Am 14. Juli 1789 stürmte das Volk die [Bastille].
Das Motto der Revolution war: Freiheit, Gleichheit, [Brüderlichkeit].
Frankreich hatte hohe [Schulden].
Nach schlechten Ernten war das [Brot] sehr teuer.
Im Jahr 1792 wurde Frankreich eine [Republik].
König Ludwig XVI. wurde 1793 [hingerichtet].
Seine Frau Marie [Antoinette] stammte aus Österreich.
Unter [Robespierre] begann die Schreckensherrschaft.
Mit der [Guillotine] wurden Tausende getötet.`,
    wort: `
Aufklärung = Bewegung, die Vernunft und Bildung fordert
Revolution = plötzlicher, oft gewaltsamer Umsturz
Bastille = Gefängnis in Paris, das 1789 gestürmt wurde
Republik = Staat ohne König, das Volk wählt die Vertreter
Verfassung = Grundgesetz eines Staates
Menschenrechte = Rechte, die jeder von Geburt an hat
Gewaltenteilung = Macht wird auf drei Stellen verteilt
Parlament = beschließt die Gesetze
Privileg = Vorrecht, das nur wenige haben
Guillotine = Gerät für Hinrichtungen
Robespierre = Anführer der Schreckensherrschaft
Jakobiner = radikale Gruppe in der Revolution
Montesquieu = Aufklärer, von ihm stammt die Idee der geteilten Macht
Bürger = Mitglied eines Staates mit Rechten und Pflichten`,
    rf: `
+ Der 14. Juli ist der Nationalfeiertag Frankreichs.
+ Marie Antoinette war eine Tochter Maria Theresias.
+ Die Gewaltenteilung soll verhindern, dass einer zu viel Macht hat.
+ In der Schreckensherrschaft starben auch Unschuldige.
+ Die Erklärung der Menschenrechte stammt aus dem Jahr 1789.
- Die Revolution begann, weil das Volk zu wenig Arbeit am Hof hatte. => Die Revolution begann wegen Hunger, Schulden, hoher Steuern und Ungerechtigkeit.
- Die Aufklärer wollten, dass alle dem König blind gehorchen. => Die Aufklärer wollten, dass die Menschen selbst denken.
- In einer Republik regiert ein König. => In einer Republik gibt es keinen König, das Volk wählt seine Vertreter.
- Die Gerichte beschließen die Gesetze. => Das Parlament beschließt die Gesetze, die Gerichte sprechen Recht.
- 1789 bekamen auch Frauen das Wahlrecht. => Frauen durften nicht wählen. Olympe de Gouges, die das forderte, wurde hingerichtet.`,
    folge: [{ t: 'Der Verlauf der Revolution', w: 'BÜRGER', s: `
Mai 1789: Der König ruft die drei Stände zusammen.
Juni 1789: Der dritte Stand erklärt sich zur Nationalversammlung.
14. Juli 1789: Sturm auf die Bastille
August 1789: Erklärung der Menschenrechte
1792: Frankreich wird Republik.
1793: Hinrichtung des Königs, Schreckensherrschaft` }],
    sort: [{ t: 'Wer macht was im Staat?', g: ['Parlament', 'Regierung', 'Gericht'], k: `
Gesetze beschließen|1
Nationalrat|1
Abgeordnete|1
über das Budget abstimmen|1
Gesetze ausführen|2
Bundeskanzler|2
Ministerin|2
Schulen verwalten|2
Urteile sprechen|3
Richterin|3
Streit entscheiden|3
Strafen festlegen|3` }, { t: 'Ursache oder Ergebnis?', g: ['Ursache der Revolution', 'Ergebnis der Revolution'], k: `
Hunger|1
Staatsschulden|1
Steuern nur für den dritten Stand|1
Luxus am Hof|1
Menschenrechte|2
Republik|2
Ende der Vorrechte|2
Meter und Kilogramm|2` }],
    wer: `
Ich war ein Gefängnis und wurde am 14. Juli gestürmt. => Bastille
Ich kam aus Wien und starb unter der Guillotine. => Marie Antoinette
Ich wollte die Macht auf drei Stellen aufteilen. => Montesquieu
Ich regierte mit Angst und Schrecken. => Robespierre
Ich bin das wichtigste Gesetz eines Staates. => Verfassung
Ich habe keinen König. => Republik`,
    weg: `
Freiheit, Gleichheit, Brüderlichkeit, *Gehorsam => Gehorsam gehört nicht zum Motto der Revolution.
Parlament, Regierung, Gericht, *Schloss => Das Schloss ist keine Staatsgewalt.
Voltaire, Rousseau, Montesquieu, *Ludwig XIV. => Ludwig XIV. war ein absolutistischer König, die anderen waren Aufklärer.
Hunger, Schulden, hohe Steuern, *Wahlrecht => Das Wahlrecht war ein Ziel, keine Ursache.`,
    denk: `
Warum ist es gefährlich, wenn eine Person die ganze Macht hat? => Niemand kann sie kontrollieren oder absetzen. Sie kann ungerechte Gesetze machen und Gegner einsperren.
Die Revolution wollte Freiheit und endete in der Schreckensherrschaft. Wie konnte das passieren? => Aus Angst vor Feinden verfolgte die Regierung alle, die anders dachten. Der Zweck sollte die Mittel heiligen.
Welche Ideen von 1789 gelten heute in Österreich? => Menschenrechte, Gleichheit vor dem Gesetz, Gewaltenteilung, Wahlen, Meinungsfreiheit
Galten die Menschenrechte 1789 wirklich für alle Menschen? => Nein. Frauen, Arme und Sklaven in den Kolonien waren zunächst ausgeschlossen.`,
    geheim: `
WAS STUERMTE DAS VOLK => die Bastille
WER BESCHLIESST GESETZE => das Parlament
WAS HAT EINE REPUBLIK NICHT => einen König`,
    zeit: `
1748 | 1748 = Montesquieu schreibt über die Gewaltenteilung.
1789 | 1789 = Sturm auf die Bastille
1791 | 1791 = Frankreich bekommt eine Verfassung.
1792 | 1792 = Frankreich wird Republik.
1793 | 1793 = Ludwig XVI. wird hingerichtet.
1794 | 1794 = Robespierre stirbt, der Schrecken endet.
1799 | 1799 = Napoleon übernimmt die Macht.`,
    bild: [{ t: 'Die Gewaltenteilung', i: 'Wie heißen die drei Gewalten mit dem Fachwort?', svg: () => F.gewalten(), l: ['Legislative', 'Exekutive', 'Judikative'], f: `
Was könnte passieren, wenn die Regierung auch die Richter bestimmt und ihnen Urteile vorschreibt? => Sie könnte Gegner einsperren lassen. Niemand würde die Regierung kontrollieren.
Zu welcher Gewalt gehört die Polizei? => zur Exekutive` }],
    tun: `
T | Zeitung vom 15. Juli 1789 | Schreib den Leitartikel einer Pariser Zeitung über den Sturm auf die Bastille. => Was ist passiert? Warum? ; Stimmung auf der Straße ; Was könnte jetzt kommen?
D | Mit Gewalt darf man ein ungerechtes System stürzen. | friedliche Mittel halfen nicht; Unterdrückung ist selbst Gewalt; es brachte Rechte für viele => Gewalt trifft Unschuldige; sie führt zu neuer Gewalt; es gibt friedliche Wege wie Streik und Protest
S | Unsere Klassenverfassung | Drei Rechte für alle; Drei Pflichten für alle; Wer beschließt Regeln?; Wer passt auf, dass sie gelten?; Wer entscheidet bei Streit? => z. B. ausreden dürfen, sicher sein, mitbestimmen; z. B. zuhören, helfen, Regeln einhalten; z. B. Klassenrat; z. B. Klassensprecher; z. B. Streitschlichter`,
    loes: 'FREIHEIT BÜRGER RECHTE PARIS'
  });

  UB.vu({
    id: 'vu-napoleon', title: 'Napoleon und der Wiener Kongress', area: 'vu-neuzeit', klassen: [3], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'Vom unbekannten Offizier zum Herrscher über halb Europa, und dann allein auf einer Insel: **Wie kam Napoleon so weit, und warum fiel er?**',
    kann: ['Du kannst Napoleons Aufstieg und Fall beschreiben.', 'Du kennst seine Reformen und seine Kriege.', 'Du kannst erklären, was am Wiener Kongress beschlossen wurde.'],
    einstieg: 'Schlagwörter raten lassen: Insel – Offizier – Kaiser – Schnee – Insel. Wer könnte das sein?',
    mehr: 'Grazer Schloßberg: Was hat Napoleon mit Uhrturm und Glockenturm zu tun? ; Schach mit napoleonischen Figuren ; Karte Europas vor und nach 1815 vergleichen',
    info: `
Aufstieg :: Napoleon Bonaparte, **1769 auf Korsika** geboren, wurde durch militärische Siege berühmt. **1799** übernahm er die Macht in Frankreich.
Kaiser :: **1804** krönte er sich in Paris selbst zum **Kaiser der Franzosen**.
Reformen :: Der **Code civil** (Gesetzbuch): gleiche Rechte für alle Männer, Schutz des Eigentums. Dazu Schulen, Straßen, einheitliche Maße.
Kriege :: Er besiegte Österreich und Preußen, z. B. **1805 bei Austerlitz**. Nur England konnte er nicht bezwingen (Trafalgar 1805).
Österreich 1809 :: **Aspern**: Napoleons erste große Niederlage. Dann Sieg bei Wagram. In Tirol kämpfte **Andreas Hofer**. Graz musste die Schloßbergfestung schleifen.
Russland 1812 :: Rund **600 000 Soldaten** zogen los. Kälte, Hunger und Krankheiten vernichteten das Heer.
Der Fall :: **1813** Niederlage bei Leipzig, Verbannung auf die Insel **Elba**. 1815 Rückkehr und endgültige Niederlage bei **Waterloo**. Tod **1821** auf St. Helena.
Wiener Kongress (1814/15) :: Unter Fürst **Metternich** ordneten die Herrscher Europa neu: Die alte Ordnung sollte zurückkehren (**Restauration**).`,
    satz: `
Napoleon wurde auf der Insel [Korsika] geboren.
Im Jahr 1804 krönte er sich selbst zum [Kaiser].
Sein Gesetzbuch heißt [Code civil].
1805 siegte er bei [Austerlitz].
In Tirol kämpfte Andreas [Hofer] gegen Napoleon.
1809 verlor Napoleon die Schlacht bei [Aspern].
Der Feldzug nach [Russland] wurde zur Katastrophe.
Zuerst wurde Napoleon auf die Insel [Elba] verbannt.
Seine letzte Schlacht verlor er bei [Waterloo].
Er starb auf der Insel St. [Helena].
Der Wiener Kongress wurde von Fürst [Metternich] geleitet.
Die alte Ordnung sollte zurückkehren. Das nennt man [Restauration].`,
    wort: `
Napoleon = Kaiser der Franzosen ab 1804
Korsika = Mittelmeerinsel, auf der Bonaparte geboren wurde
Elba = Insel der ersten Verbannung
Waterloo = Ort der letzten Niederlage im Jahr 1815
Austerlitz = Ort des großen Sieges von 1805
Aspern = Ort bei Wien, Niederlage der Franzosen 1809
Hofer = Anführer des Tiroler Aufstandes von 1809
Metternich = Außenminister, leitete den Wiener Kongress
Kongress = Treffen, bei dem Staaten verhandeln
Restauration = Rückkehr zur alten Ordnung
Zensur = Der Staat kontrolliert, was gedruckt werden darf
Verbannung = Strafe: Man muss das Land verlassen
Feldzug = längerer Krieg in einem fremden Gebiet
Biedermeier = Zeit nach 1815, in der man sich ins Private zurückzog`,
    rf: `
+ Napoleon krönte sich selbst zum Kaiser.
+ Der Code civil beeinflusste viele Gesetzbücher in Europa.
+ Aus Russland kam nur ein kleiner Teil des Heeres zurück.
+ Am Wiener Kongress wurde auch viel getanzt.
+ Die Grazer zahlten Geld, damit Uhrturm und Glockenturm stehen blieben.
- Napoleon wurde in Paris geboren. => Napoleon wurde auf Korsika geboren.
- Napoleon eroberte England. => England konnte er nie erobern, er verlor 1805 die Seeschlacht bei Trafalgar.
- Andreas Hofer war ein General Napoleons. => Andreas Hofer führte die Tiroler gegen Napoleon und die Bayern.
- Beim Wiener Kongress wurde die Demokratie eingeführt. => Beim Wiener Kongress kehrte man zur alten Ordnung mit Königen und Kaisern zurück.
- Napoleon starb in der Schlacht bei Waterloo. => Napoleon starb 1821 in der Verbannung auf St. Helena.`,
    folge: [{ t: 'Aufstieg und Fall', w: 'KRIEGER', s: `
1769: Geburt auf Korsika
1799: Er übernimmt in Frankreich die Macht.
1804: Kaiser der Franzosen
1805: Sieg bei Austerlitz
1812: Katastrophe in Russland
1814: Verbannung auf die Insel Elba
1815: Niederlage bei Waterloo` }],
    sort: [{ t: 'Reform oder Krieg?', g: ['Reform', 'Krieg'], k: `
Code civil|1
neue Schulen|1
einheitliche Maße|1
Straßenbau|1
Austerlitz|2
Russlandfeldzug|2
Leipzig|2
Waterloo|2` }, { t: 'Sieg oder Niederlage für Napoleon?', g: ['Sieg', 'Niederlage'], k: `
Austerlitz 1805|1
Jena und Auerstedt 1806|1
Wagram 1809|1
Marengo 1800|1
Trafalgar 1805|2
Aspern 1809|2
Leipzig 1813|2
Waterloo 1815|2` }],
    wer: `
Ich setzte mir selbst die Krone auf. => Napoleon
Ich war Wirt in Tirol und führte den Aufstand an. => Andreas Hofer
Ich leitete den Kongress in Wien. => Metternich
Auf mir wurde Napoleon geboren. => Korsika
Ich bin das Ende von Napoleons Herrschaft. => Waterloo
Ich besiegte das riesige Heer mit Kälte und Weite. => Russland`,
    weg: `
Elba, Korsika, St. Helena, *Waterloo => Waterloo ist ein Ort in Belgien, die anderen sind Inseln.
Austerlitz, Wagram, Aspern, *Versailles => Versailles ist ein Schloss, die anderen sind Schlachtorte.
Metternich, Zar Alexander, Kaiser Franz, *Ludwig XIV. => Ludwig XIV. lebte hundert Jahre früher.
Zensur, Polizei, Restauration, *Pressefreiheit => Pressefreiheit gab es nach 1815 gerade nicht.`,
    denk: `
Napoleon: Held oder Tyrann? Nenne für beides Gründe. => Held: Gleichheit vor dem Gesetz, Ordnung, Schulen. Tyrann: Alleinherrscher, Zensur, Kriege mit Millionen Toten.
Warum scheiterte der Feldzug in Russland? => Riesige Entfernungen, kein Nachschub, Hunger, Kälte, Krankheiten. Die Russen zogen sich zurück und verbrannten Vorräte.
Warum waren viele Menschen vom Wiener Kongress enttäuscht? => Sie hofften auf Freiheit und Mitbestimmung. Stattdessen kamen Zensur, Spitzel und die alten Herrscher zurück.
Was hatte der Kongress Gutes? => Zwischen den großen Mächten gab es lange keinen großen Krieg. Man verhandelte, statt zu kämpfen.`,
    geheim: `
WO WURDE NAPOLEON GEBOREN => auf Korsika
WER LEITETE DEN KONGRESS => Metternich
WO VERLOR ER DIE LETZTE SCHLACHT => bei Waterloo`,
    zeit: `
1799 | 1799 = Napoleon übernimmt die Macht.
1804 | 1804 = Er krönt sich zum Kaiser.
1805 | 1805 = Sieg bei Austerlitz
1809 | 1809 = Aspern, Wagram und Tiroler Aufstand
1812 | 1812 = Feldzug nach Russland
1815 | 1815 = Waterloo und Ende des Wiener Kongresses
1821 | 1821 = Napoleon stirbt auf St. Helena.`,
    tun: `
S | Napoleon Bonaparte | Geboren; Beruf am Anfang; Größter Erfolg; Wichtigste Reform; Größter Fehler; Gestorben; Mein Urteil => 1769 auf Korsika; Offizier; z. B. Kaiser, Sieg bei Austerlitz; Code civil; Russlandfeldzug; 1821 auf St. Helena; eigene Meinung mit Grund
T | Brief aus Russland | Du bist Soldat in Napoleons Armee im November 1812. Schreib einen Brief nach Hause. => Kälte, Hunger, tote Pferde, Heimweh ; Zweifel an Napoleon ; Ich-Form
D | Napoleon hat Europa mehr genützt als geschadet. | Code civil; Ende vieler Vorrechte; Schulen, Straßen, Maße => Millionen Tote; Alleinherrschaft und Zensur; Plünderung der besetzten Länder`,
    loes: 'KAISER ARMEE INSEL KRONE'
  });

  UB.vu({
    id: 'vu-nordamerika', title: 'Nordamerika und die USA', area: 'vu-neuzeit', klassen: [3], img: 'MiniHoS_Forschen_Globus',
    frage: '1776 waren die USA dreizehn kleine Kolonien am Atlantik. **Wie wurden sie zur Supermacht?**',
    kann: ['Du findest wichtige Landschaften, Flüsse und Städte Nordamerikas auf der Karte.', 'Du kannst erzählen, wie die USA entstanden.', 'Du kannst erklären, warum die USA zur Wirtschaftsmacht wurden.'],
    einstieg: 'Gegenstände im Raum suchen, die mit den USA zu tun haben (Jeans, Handy-Marke, Kaugummi, Musik): Warum sind sie überall?',
    mehr: 'Reiseroute durch die USA planen (Kosten, Kilometer, Zeitzonen) ; Rede von Martin Luther King anhören ; Leben der First Nations heute',
    info: `
Drei große Länder :: **Kanada** (Fläche: zweitgrößtes Land der Erde), **USA**, **Mexiko**
Landschaften :: Im Westen die **Rocky Mountains**, in der Mitte die **Great Plains** (Ebenen), im Osten die Appalachen
Gewässer :: Die fünf **Großen Seen**, der **Mississippi** mit dem Missouri, die Niagarafälle
USA :: **50 Bundesstaaten**, Hauptstadt **Washington, D.C.** Größte Stadt: **New York**. An der Westküste: Los Angeles, San Francisco
Ureinwohner :: Viele Völker lebten hier schon seit Jahrtausenden. Siedler vertrieben sie in **Reservate**.
Unabhängigkeit :: Dreizehn englische Kolonien erklärten sich am **4. Juli 1776** für unabhängig. Erster Präsident: **George Washington**
Sklaverei und Bürgerkrieg :: Menschen aus Afrika wurden als **Sklaven** verkauft. Nach dem Bürgerkrieg (**1861–1865**) wurde die Sklaverei verboten. Präsident: **Abraham Lincoln**
Wirtschaftsmacht :: Viel Land, **Bodenschätze**, Eisenbahn, Einwanderer, Erfindungen, große Firmen. Heute z. B. das **Silicon Valley**`,
    satz: `
Die Hauptstadt der USA ist [Washington].
Die USA haben [50] Bundesstaaten.
Das Hochgebirge im Westen heißt [Rocky] Mountains.
Der größte Fluss der USA ist der [Mississippi].
Zwischen den USA und Kanada liegen die Großen [Seen].
Im Süden grenzen die USA an [Mexiko].
Am 4. Juli [1776] erklärten sich die Kolonien für unabhängig.
Der erste Präsident hieß George Washington, im Bürgerkrieg regierte Abraham [Lincoln].
Nach dem Bürgerkrieg wurde die [Sklaverei] verboten.
Viele Ureinwohner mussten in [Reservate] ziehen.
Im Silicon [Valley] sitzen viele Computerfirmen.
Die größte Stadt der USA ist [New York].`,
    wort: `
Washington = Hauptstadt der USA und Name des ersten Präsidenten
Mississippi = großer Fluss, mündet in den Golf von Mexiko
Prärie = weites Grasland in der Mitte Nordamerikas
Kanada = Nachbarland der USA im Norden
Mexiko = Nachbarland der USA im Süden
Kolonie = Gebiet, das von einem anderen Land beherrscht wird
Lincoln = Präsident im Bürgerkrieg, gegen die Sklaverei
Sklave = unfreier Mensch, der wie eine Ware verkauft wurde
Reservat = Gebiet, in das Ureinwohner ziehen mussten
Einwanderer = Mensch, der in ein neues Land zieht, um dort zu leben
Cowboy = Reiter, der Rinderherden treibt
Tornado = zerstörerischer Wirbelsturm im mittleren Westen
Bundesstaat = Teil der USA mit eigener Regierung, z. B. Texas
Wolkenkratzer = sehr hohes Haus in der Großstadt`,
    rf: `
+ Kanada ist flächenmäßig größer als die USA.
+ Alaska gehört zu den USA.
+ Die USA feiern am 4. Juli ihren Nationalfeiertag.
+ In Nordamerika lebten schon vor den Europäern viele Völker.
+ Die Eisenbahn half beim Aufstieg der USA.
- Die Hauptstadt der USA ist New York. => Die Hauptstadt der USA ist Washington, D.C.
- Die USA bestehen aus 13 Bundesstaaten. => Die USA bestehen aus 50 Bundesstaaten. Am Anfang waren es 13.
- Die Rocky Mountains liegen im Osten. => Die Rocky Mountains liegen im Westen, die Appalachen im Osten.
- Die Sklaverei gab es in den USA nie. => Bis 1865 gab es in den USA Sklaverei.
- Die Siedler teilten das Land gerecht mit den Ureinwohnern. => Die Ureinwohner wurden vertrieben und in Reservate gezwungen.`,
    folge: [{ t: 'Von der Kolonie zur Supermacht', w: 'AMERIKA', s: `
Um 1600: Europäer gründen Kolonien an der Ostküste.
1776: Dreizehn Kolonien werden unabhängig.
Um 1850: Siedler ziehen nach Westen, Goldrausch.
1861–1865: Bürgerkrieg, Ende der Sklaverei
1869: Eine Eisenbahn verbindet Osten und Westen.
Um 1900: Die USA haben die stärkste Industrie der Welt.
Nach 1945: Die USA sind Supermacht.` }],
    sort: [{ t: 'Berg, Gewässer oder Stadt?', g: ['Gebirge', 'Fluss oder See', 'Stadt'], k: `
Rocky Mountains|1
Appalachen|1
Sierra Nevada|1
Kaskadengebirge|1
Mississippi|2
Missouri|2
Colorado (Fluss)|2
Eriesee|2
Chicago|3
Los Angeles|3
Toronto|3
New York|3` }, { t: 'USA, Kanada oder Mexiko?', g: ['USA', 'Kanada', 'Mexiko'], k: `
Washington, D.C.|1
Texas|1
Florida|1
Hollywood|1
Ottawa|2
Ahornblatt|2
Vancouver|2
Québec|2
Tacos|3
Azteken|3
Cancún|3
Mexiko-Stadt|3` }],
    wer: `
Ich bin der Fluss, auf dem Tom Sawyer Abenteuer erlebte. => Mississippi
Ich führte die USA im Bürgerkrieg und beendete die Sklaverei. => Abraham Lincoln
Ich war der erste Präsident. => George Washington
Auf meiner Fahne ist ein rotes Ahornblatt. => Kanada
Ich stehe im Hafen von New York und halte eine Fackel. => Freiheitsstatue
Ich treibe Rinder über die Prärie. => Cowboy`,
    weg: `
Texas, Kalifornien, Florida, *Toronto => Toronto ist eine Stadt in Kanada, die anderen sind US-Bundesstaaten.
Erie, Huron, Michigan, *Mississippi => Der Mississippi ist ein Fluss, die anderen gehören zu den Großen Seen.
Washington, Lincoln, Roosevelt, *Kolumbus => Kolumbus war kein Präsident der USA.
Cherokee, Sioux, Navajo, *Azteken => Die Azteken lebten in Mexiko, die anderen in den heutigen USA.`,
    denk: `
Warum wurden die USA so schnell reich? => viel fruchtbares Land, Kohle, Öl und Eisen, Millionen Einwanderer, Eisenbahnen, Erfindungen, aber auch Sklavenarbeit und Vertreibung der Ureinwohner
In der Unabhängigkeitserklärung steht: Alle Menschen sind gleich. Stimmte das 1776? => Nein. Sklaven, Ureinwohner und Frauen hatten nicht dieselben Rechte.
Warum gibt es in den USA so viele verschiedene Kulturen? => Menschen aus allen Kontinenten wanderten ein, freiwillig oder als Sklaven, und brachten Sprache, Essen und Musik mit.
Was hatte die Eisenbahn von Küste zu Küste für Folgen? => Waren und Menschen kamen schneller ans Ziel, neue Städte entstanden. Für die Ureinwohner bedeutete sie den Verlust von Land und Büffeln.`,
    geheim: `
WIE HEISST DIE HAUPTSTADT => Washington, D.C.
WER BEENDETE DIE SKLAVEREI => Abraham Lincoln
WAS LIEGT IM WESTEN => z. B. die Rocky Mountains`,
    zeit: `
1607 | 1607 = Die erste dauerhafte englische Siedlung entsteht.
1776 | 1776 = Unabhängigkeitserklärung
1861 | 1861 = Der Bürgerkrieg beginnt.
1865 | 1865 = Die Sklaverei wird verboten.
1869 | 1869 = Eisenbahn von Küste zu Küste
1920 | 1920 = Frauen dürfen in den ganzen USA wählen.
1964 | 1964 = Rassentrennung wird gesetzlich verboten.`,
    bild: [{ t: 'Karte von Nordamerika', svg: () => F.nordamerika(), l: ['Kanada', 'USA', 'Mexiko', 'Rocky Mountains', 'Große Seen', 'Mississippi', 'Washington, D.C.', 'New York', 'Los Angeles'], f: `
An welchem Ozean liegt Los Angeles? => am Pazifik
Welche Länder grenzen an die USA? => Kanada und Mexiko` }],
    tun: `
S | Ein Bundesstaat der USA | Name; Hauptstadt; Lage; Landschaft; Wirtschaft; Sehenswürdigkeit; Ein Fest oder Essen => z. B. Kalifornien; Sacramento; Westküste, Pazifik; Küste, Gebirge, Wüste; Computer, Film, Obst und Gemüse; Golden Gate Bridge; eigene Recherche
T | Ankunft in New York | Du kommst 1905 mit dem Schiff aus Österreich in New York an. Schreib einen Brief nach Hause. => Überfahrt, Freiheitsstatue, Ellis Island ; Hoffnung und Angst ; Arbeit, Wohnung, Sprache
D | Die USA sind ein Land der unbegrenzten Möglichkeiten. | viele wurden mit eigener Arbeit reich; Freiheit und viele Erfindungen; Einwanderer konnten neu anfangen => große Unterschiede zwischen Arm und Reich; Benachteiligung von Schwarzen und Ureinwohnern; Krankheit kann sehr teuer werden`,
    loes: 'AMERIKA STAATEN FREIHEIT'
  });

  UB.vu({
    id: 'vu-neuewelt', title: 'Südamerika und Pflanzen aus der Neuen Welt', area: 'vu-neuzeit', klassen: [3], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Pizza ohne Tomaten, Kino ohne Popcorn, kein Schnitzel mit Erdäpfelsalat: **So sah die Welt vor 1492 aus.**',
    kann: ['Du kennst Pflanzen, die aus Amerika zu uns kamen.', 'Du kannst die Familie der Nachtschattengewächse beschreiben.', 'Du kannst Südamerika mit Anden, Amazonas und wichtigen Ländern beschreiben.'],
    einstieg: 'Einkaufskorb: Tomate, Paprika, Mais, Schokolade, Apfel, Karotte. Welche Dinge hätte Leopold der Babenberger gekannt?',
    mehr: 'Erdäpfel in Kübeln anbauen ; Rezept aus Peru oder Mexiko kochen ; Stärke mit Jod nachweisen',
    info: `
Neu in Europa :: Aus Amerika kamen **Erdäpfel, Tomaten, Paprika, Mais, Kakao, Kürbis, Fisolen, Vanille, Tabak** und der Truthahn.
Nachtschattengewächse :: **Erdäpfel, Tomate, Paprika, Melanzani, Tabak**, auch die giftige Tollkirsche. Fünf verwachsene Blütenblätter, viele Teile sind **giftig**.
Achtung, Solanin! :: Grüne Stellen und Keime der Erdäpfel enthalten das Gift **Solanin**. Großzügig wegschneiden!
Der Erdapfel :: Die Knolle ist **keine Wurzel und keine Frucht**, sondern ein verdickter Teil des Stängels unter der Erde. Sie speichert **Stärke**.
Gegen den Hunger :: Erst im **18. Jahrhundert** wurden Erdäpfel bei uns wichtig. Sie ernährten auf kleinem Feld viele Menschen.
Südamerika :: **Anden** (längstes Gebirge der Erde über Wasser), **Amazonas** (wasserreichster Fluss), größter tropischer **Regenwald**
Länder und Sprachen :: Größtes Land: **Brasilien** (Portugiesisch). In den meisten anderen Ländern spricht man **Spanisch**.
Die Inka :: Ihr Reich lag in den Anden. Sie bauten Terrassen, Straßen und die Stadt **Machu Picchu**. 1533 wurde ihr Reich von den Spaniern erobert.`,
    satz: `
Erdäpfel, Tomaten und Mais kamen aus [Amerika].
Tomate und Paprika sind [Nachtschattengewächse].
Grüne Erdäpfel enthalten das Gift [Solanin].
Der Erdapfel speichert in seiner Knolle [Stärke].
Das längste Gebirge der Erde sind die [Anden].
Durch den Regenwald fließt der [Amazonas].
Das größte Land Südamerikas ist [Brasilien].
Dort spricht man [Portugiesisch].
In den meisten anderen Ländern Südamerikas spricht man [Spanisch].
Aus Kakaobohnen macht man [Schokolade].
Das Volk der [Inka] baute die Stadt Machu Picchu.
Aus [Mais] macht man Popcorn und Polenta.`,
    wort: `
Erdapfel = Knolle, die Stärke speichert, auch Kartoffel genannt
Tomate = rote Frucht, in Ostösterreich auch Paradeiser
Paprika = Gemüse in Rot, Gelb und Grün, manche Sorten sind scharf
Mais = Getreide mit gelben Kolben
Kakao = Aus den Bohnen dieses Baumes macht man Schokolade
Solanin = Gift in grünen Stellen und Keimen
Stärke = Nährstoff, aus dem die Knolle vor allem besteht
Tollkirsche = sehr giftige Verwandte der Tomate
Anden = Hochgebirge an der Westküste Südamerikas
Amazonas = wasserreichster Fluss der Erde
Brasilien = größtes Land Südamerikas
Lama = Lasttier in den Bergen Perus
Terrassen = Stufen am Hang, auf denen man Felder anlegt
Vanille = Gewürz aus der Schote einer Orchidee`,
    rf: `
+ Vor 1492 gab es in Europa keine Tomaten.
+ Die Tollkirsche ist ein Nachtschattengewächs.
+ In Brasilien spricht man Portugiesisch.
+ Erdäpfel halfen gegen Hungersnöte.
+ Der Truthahn kommt aus Amerika.
- Der Erdapfel ist eine Wurzel. => Der Erdapfel ist ein verdickter Teil des Stängels (Sprossknolle).
- Grüne Erdäpfel sind besonders gesund. => Grüne Erdäpfel enthalten das Gift Solanin.
- Die Anden liegen in Afrika. => Die Anden liegen in Südamerika.
- Pferde kamen aus Amerika nach Europa. => Pferde brachten die Europäer nach Amerika.
- Alle Teile der Tomatenpflanze kann man essen. => Man isst nur die reifen Früchte, Blätter und Stängel sind giftig.`,
    folge: [{ t: 'Vom Erdapfel zum Erdapfel', w: 'KNOLLE', s: `
Im April kommt eine Knolle mit Keimen in die Erde.
Aus den Keimen wachsen Stängel und Blätter.
Die Pflanze blüht weiß oder violett.
Unter der Erde bilden sich neue Knollen.
Das Kraut wird gelb und stirbt ab.
Im Herbst werden die neuen Knollen geerntet.` }],
    sort: [{ t: 'Nachtschattengewächs oder nicht?', g: ['Nachtschattengewächs', 'andere Pflanzenfamilie'], k: `
Tomate|1
Paprika|1
Erdapfel|1
Tabak|1
Melanzani|1
Mais|2
Kürbis|2
Karotte|2
Kakao|2
Weizen|2` }, { t: 'Was isst man davon?', g: ['Frucht', 'Knolle oder Wurzel', 'Samen'], k: `
Tomate|1
Paprika|1
Kürbisfleisch|1
Melanzani|1
Erdapfel|2
Süßkartoffel|2
Topinambur|2
Maniok|2
Mais|3
Bohne|3
Kakao|3
Kürbiskern|3` }],
    wer: `
Ohne mich gäbe es weder Popcorn noch Polenta. => Mais
Ich bin rot, saftig und in Wien nennt man mich Paradeiser. => Tomate
Ich bin schwarz, glänzend und tödlich giftig. => Tollkirsche
Ich trage Lasten durch die Anden und kann spucken. => Lama
Durch mich fließt mehr Wasser als durch jeden anderen Fluss. => Amazonas
Wir bauten Machu Picchu. => Inka`,
    weg: `
Tomate, Paprika, Erdapfel, *Karotte => Die Karotte gab es in Europa schon, und sie ist kein Nachtschattengewächs.
Brasilien, Peru, Chile, *Mexiko => Mexiko liegt in Nordamerika.
Anden, Amazonas, Regenwald, *Sahara => Die Sahara liegt in Afrika.
Pommes, Chips, Püree, *Polenta => Polenta macht man aus Mais, die anderen aus Erdäpfeln.`,
    denk: `
Warum wollten viele Bauern anfangs keine Erdäpfel anbauen? => Sie kannten sie nicht. Manche aßen die giftigen Früchte und wurden krank. Außerdem stehen sie nicht in der Bibel.
Welche typischen Gerichte aus Österreich, Italien und Ungarn gäbe es ohne Amerika nicht? => z. B. Erdäpfelsalat, Kürbiskernöl, Pizza mit Tomaten, Polenta, Gulasch mit Paprika
Warum kann man in den Anden auf 3 000 Meter Höhe noch Felder haben, in den Alpen aber nicht? => Die Anden liegen näher am Äquator, dort ist es wärmer. Die Inka bauten außerdem Terrassen.
Der Austausch ging in beide Richtungen. Was brachten die Europäer nach Amerika? => Pferde, Rinder, Weizen, Kaffee, Zuckerrohr, aber auch tödliche Krankheiten wie die Pocken`,
    geheim: `
WAS IST IN GRUENEN ERDAEPFELN => das Gift Solanin
WORAUS MACHT MAN POPCORN => aus Mais
WO LEBTEN DIE INKA => in den Anden (Peru)`,
    daten: [{ t: 'Wie viel Stärke steckt darin?', i: 'Ungefährer Anteil an Stärke in 100 Gramm.', h: () => F.saeulen({ d: [['Mais (Korn)', 65], ['Weizen', 60], ['Erdapfel', 15], ['Banane (reif)', 5], ['Tomate', 0]], max: 70, step: 10, val: true, y: 'Gramm' }), q: `
Welches Lebensmittel enthält am meisten Stärke? => Mais (Korn)
Wie viel Stärke steckt in 200 Gramm Erdäpfeln? => etwa 30 Gramm
Welches Lebensmittel enthält keine Stärke? => die Tomate
Warum haben Getreidekörner mehr Stärke als Erdäpfel, wenn man gleich viel abwiegt? => Körner sind trocken. Erdäpfel bestehen zum größten Teil aus Wasser.` }],
    tun: `
F | Stärke nachweisen | Jodlösung (Lehrkraft), Erdapfel, Brot, Apfel, Mais, Teller | Leg kleine Stücke auf den Teller. ; Die Lehrkraft gibt je einen Tropfen Jod darauf. ; Beobachte die Farbe (nichts davon essen!). => Wo Stärke ist, färbt sich das Jod blauschwarz: bei Erdapfel, Brot und Mais. Beim reifen Apfel passiert wenig.
S | Eine Pflanze aus Amerika | Name; Familie; Ursprung; Welchen Teil isst man?; Giftige Teile?; Mein Lieblingsgericht => z. B. Paprika; Nachtschattengewächse; Mittel- und Südamerika; Frucht; Blätter und Stängel; z. B. gefüllte Paprika
T | Streit am Marktplatz 1770 | Ein Verwalter will die Bauern überreden, Erdäpfel anzubauen. Schreib das Gespräch. => Gründe dafür: viel Ernte, gegen Hunger ; Zweifel: unbekannt, giftig, hässlich ; Schluss: Einigung oder List`,
    loes: 'TOMATE ERNTE PFLANZE ANDEN'
  });
})();
