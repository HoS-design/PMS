/* VU 3. Klasse – Epoche 1: Leben im Mittelalter (nach der Jahresplanung 7. Schulstufe) */
(function () {
  const F = UB.F, COL = ['#f6d9c6', '#fdf3cf', '#e2f0dc', '#dfe9f7'];

  UB.vu({
    id: 'vu-franken', title: 'Völkerwanderung und Frankenreich', area: 'vu-mittelalter', klassen: [3], img: 'MiniHoS_Lesen_Buch-Burg',
    frage: 'Rom war die mächtigste Stadt der Welt, und dann war das Reich weg. **Wie zerfällt ein Weltreich, und wer kommt danach?**',
    kann: ['Du kannst Gründe für den Untergang des Weströmischen Reiches nennen.', 'Du kannst erklären, was die Völkerwanderung war.', 'Du kannst beschreiben, wie Karl der Große sein Reich regierte.'],
    einstieg: 'Karte des Römischen Reiches zeigen und mit Zeitungsschlagzeilen aus dem Jahr 476 spielen: Was hätte darin gestanden?',
    mehr: 'Karte: Wohin zogen Goten, Vandalen, Langobarden? ; Karolingische Minuskel nachschreiben ; Referat zum Byzantinischen Reich',
    info: `
Das Reich wird geteilt :: 395 wurde das Römische Reich in **Westrom** und **Ostrom** geteilt. Es war zu groß, um es von einem Ort zu regieren.
Warum ging Westrom unter? :: Angriffe an den Grenzen, **teure Armee**, hohe Steuern, viele Kaiser in kurzer Zeit. **476** wurde der letzte Kaiser abgesetzt.
Die Hunnen :: Ab etwa **375** kam das Reitervolk aus Asien nach Europa. Viele germanische Stämme flohen vor ihm.
Völkerwanderung :: **Goten, Vandalen, Langobarden, Franken** zogen mit Familien, Tieren und Wagen durch Europa und gründeten neue Reiche.
Byzanz :: Ostrom mit der Hauptstadt **Konstantinopel** (heute Istanbul) bestand noch fast tausend Jahre, bis **1453**.
Die Germanen :: Sie lebten in Stämmen und Dörfern, in großen Holzhäusern mit Menschen und Tieren unter **einem Dach**.
Das Frankenreich :: König **Chlodwig** wurde um 500 Christ. Unter **Karl dem Großen** wurde das Reich zur stärksten Macht in Europa.
Karl der Große :: Am **25. Dezember 800** krönte ihn der Papst in Rom zum Kaiser. Er reiste von **Pfalz zu Pfalz** und förderte Schulen und Schrift.`,
    satz: `
Im Jahr 395 wurde das Römische Reich [geteilt].
Das Reitervolk aus Asien hieß [Hunnen].
Viele germanische Stämme suchten neue Gebiete. Das nennt man [Völkerwanderung].
Der letzte weströmische Kaiser wurde im Jahr [476] abgesetzt.
Die Hauptstadt des Oströmischen Reiches war [Konstantinopel].
Diese Stadt heißt heute [Istanbul].
Der fränkische König [Chlodwig] ließ sich taufen.
Karl der Große wurde im Jahr [800] zum Kaiser gekrönt.
Gekrönt wurde er vom [Papst] in Rom.
Karl reiste mit seinem Hof von [Pfalz] zu Pfalz.
Er förderte [Schulen] und eine gut lesbare Schrift.
Das Mittelalter dauerte ungefähr von 500 bis [1500].`,
    wort: `
Völkerwanderung = Zeit, in der viele Stämme durch Europa zogen
Hunnen = Reitervolk aus Asien
Germanen = viele Stämme in Nord- und Mitteleuropa
Goten = germanisches Volk, das 410 Rom eroberte
Franken = germanisches Volk, unter Karl die stärkste Macht in Europa
Byzanz = anderer Name für das Oströmische Reich
Konstantinopel = Hauptstadt des Oströmischen Reiches
Pfalz = Königshof, auf dem der Herrscher eine Zeit lang wohnte
Karl = mächtigster Herrscher der Franken, Kaiser ab 800
Papst = Oberhaupt der katholischen Kirche
Kaiser = höchster weltlicher Herrscher
Stamm = Gruppe von Familien mit gemeinsamer Sprache und Anführer
Limes = befestigte Grenze des Römischen Reiches
Taufe = Mit ihr wird man Christ
Graf = verwaltete für den König ein Gebiet`,
    rf: `
+ Das Oströmische Reich bestand fast tausend Jahre länger als Westrom.
+ Karl der Große reiste ständig durch sein Reich.
+ Die Hunnen waren gefürchtete Reiter.
+ Bei der Völkerwanderung zogen ganze Familien mit.
+ Karl der Große ließ Schulen gründen.
- Das Weströmische Reich endete im Jahr 1492. => Das Weströmische Reich endete im Jahr 476.
- Karl der Große wurde in Wien gekrönt. => Karl der Große wurde in Rom gekrönt.
- Die Germanen waren ein einziges Volk mit einem König. => Die Germanen bestanden aus vielen verschiedenen Stämmen.
- Konstantinopel liegt in Frankreich. => Konstantinopel ist das heutige Istanbul in der Türkei.
- Karl regierte immer von derselben Burg aus. => Karl reiste von Pfalz zu Pfalz, sein Lieblingsort war Aachen.`,
    folge: [{ t: 'Vom Römischen Reich zum Frankenreich', w: 'KAISER', s: `
375: Die Hunnen dringen nach Europa vor.
395: Das Römische Reich wird in Ost und West geteilt.
410: Die Goten plündern Rom.
476: Der letzte weströmische Kaiser wird abgesetzt.
Um 500: Der Frankenkönig Chlodwig wird Christ.
800: Karl der Große wird zum Kaiser gekrönt.` }],
    sort: [{ t: 'Zu wem gehört es?', g: ['Römer', 'Germanen', 'Karl der Große'], k: `
Limes|1
Legionen|1
Kaiser in Rom|1
Straßen aus Stein|1
Langhaus aus Holz|2
viele Stämme|2
Thing (Versammlung)|2
Goten und Vandalen|2
Pfalz in Aachen|3
Krönung im Jahr 800|3
Grafen verwalten das Reich|3
neue, klare Schrift|3` }],
    wer: `
Ich wurde zu Weihnachten 800 Kaiser. => Karl der Große
Wir kamen auf Pferden aus Asien. => Hunnen
Ich war Hauptstadt von Ostrom, heute heiße ich Istanbul. => Konstantinopel
Ich war eine Mauer oder ein Wall an der Grenze Roms. => Limes
Ich bin ein Königshof, aber der König bleibt nie lange. => Pfalz
Wir eroberten im Jahr 410 Rom. => Goten`,
    weg: `
Goten, Vandalen, Langobarden, *Hunnen => Die Hunnen kamen aus Asien, die anderen waren germanische Stämme.
375, 395, 476, *1492 => 1492 erreichte Kolumbus Amerika, die anderen gehören zum Ende Roms.
Pfalz, Graf, Kaiserkrönung, *Pharao => Der Pharao regierte in Ägypten.
Steuern, Angriffe, schwache Kaiser, *Fernsehen => Das Fernsehen gab es noch nicht.`,
    denk: `
Warum konnte Rom sein großes Reich am Ende nicht mehr schützen? => Die Grenzen waren lang, die Armee war teuer, die Steuern hoch. Kaiser wechselten oft, und viele Völker drängten ins Reich.
Warum wohnte Karl nicht immer am selben Ort? => So konnte er überall selbst regieren, Recht sprechen und sich zeigen. Außerdem war an einem Ort nicht genug Essen für den ganzen Hof.
Karl der Große heißt „Vater Europas“. Warum? => Er vereinte große Teile West- und Mitteleuropas und förderte gemeinsame Schrift, Schulen und Religion. Er führte aber auch viele grausame Kriege.
Auch heute ziehen Menschen in andere Länder. Was ist gleich, was anders als damals? => Gleich: Flucht vor Krieg und Not, Suche nach einem besseren Leben. Anders: Es gibt Staaten, Grenzen und Gesetze zum Schutz von Flüchtlingen.`,
    geheim: `
WER KROENTE KARL ZUM KAISER => der Papst
WANN ENDETE WESTROM => 476
WOHER KAMEN DIE HUNNEN => aus Asien`,
    zeit: `
375 | um 375 = Die Hunnen kommen nach Europa.
395 | 395 = Das Römische Reich wird geteilt.
476 | 476 = Westrom geht unter.
500 | um 500 = Chlodwig lässt sich taufen.
800 | 800 = Karl der Große wird Kaiser.
1453 | 1453 = Konstantinopel wird erobert.`,
    tun: `
T | Schlagzeile aus dem Jahr 476 | Schreib einen Zeitungsbericht: „Letzter Kaiser abgesetzt!“ Erkläre deinen Leserinnen und Lesern, wie es so weit kam. => Wer, was, wann, wo, warum ; mindestens drei Gründe für den Untergang ; Zitat eines Römers oder Goten
I | Karl der Große im Interview | Du triffst Karl in Aachen. Stell vier Fragen und schreib seine Antworten auf. => Warum reisen Sie so viel? ; Wer hilft Ihnen beim Regieren? ; Warum sind Ihnen Schulen wichtig? ; Warum führen Sie Krieg gegen die Sachsen?
S | Karl der Große | Volk; Kaiser seit; gekrönt von; Lieblingspfalz; Helfer im Reich; Das förderte er; Das sehe ich kritisch => Franken; 800; Papst Leo III.; Aachen; Grafen; Schulen, Klöster, Schrift; z. B. Kriege, Zwangstaufen der Sachsen`,
    loes: 'KAISER KÖNIG FRANKEN REICH'
  });

  UB.vu({
    id: 'vu-mittelalter', title: 'Gesellschaft und Landleben im Mittelalter', area: 'vu-mittelalter', klassen: [3], img: 'MiniHoS_Spielen_Theatermaske',
    frage: 'Neun von zehn Menschen im Mittelalter waren weder Ritter noch König, sondern **Bauern**. Wie sah ihr Leben aus?',
    kann: ['Du kannst die Ständeordnung und das Lehenswesen erklären.', 'Du kannst das Leben der Bauern beschreiben.', 'Du kannst die Dreifelderwirtschaft erklären und Getreidesorten nennen.'],
    einstieg: 'Rollenkarten austeilen (1 König, 2 Adelige, 2 Geistliche, 20 Bauern) und 100 „Brote“ verteilen lassen. Wie fühlt sich das an?',
    mehr: 'Getreidesorten in Gläsern bestimmen ; mittelalterlichen Eintopf kochen ; Österreichisches Freilichtmuseum Stübing',
    info: `
Drei Stände :: **Geistliche** (beten), **Adel** (schützt und kämpft), **Bauern und Bürger** (arbeiten). In seinen Stand wurde man **hineingeboren**.
Lehenswesen :: Der König „verlieh“ Land (**Lehen**) an Adelige. Dafür schworen sie ihm **Treue** und halfen im Krieg. Sie hießen **Vasallen**.
Unfreie Bauern :: Viele Bauern waren **Leibeigene** eines Grundherrn. Ohne seine Erlaubnis durften sie weder wegziehen noch heiraten.
Zehent und Robot :: Ein Zehntel der Ernte ging an die Kirche (**Zehent**). Dazu kam unbezahlte Arbeit für den Herrn (**Robot** oder Frondienst).
Dreifelderwirtschaft :: Ein Feld mit **Wintergetreide**, eines mit **Sommergetreide**, eines ruht als **Brache**. Jedes Jahr wird gewechselt.
Getreide :: **Roggen, Weizen, Gerste, Hafer, Dinkel, Hirse**. Aus Roggen machte man Brot, aus Gerste Bier und Suppe, Hafer bekamen die Pferde.
Der Alltag :: Ein Raum mit **offenem Feuer**, Strohsack statt Bett, Brei, Brot, Kraut. Kinder arbeiteten mit. Fleisch gab es selten.
Neue Technik :: Der **eiserne Räderpflug** und das Kummet für Pferde machten die Ernten besser.`,
    satz: `
Im Mittelalter war die Gesellschaft in drei [Stände] geteilt.
Die Geistlichen sollten für alle [beten].
Der König verlieh Land. Dieses Land hieß [Lehen].
Wer ein Lehen bekam, war ein [Vasall] und schwor Treue.
Die meisten Menschen waren [Bauern].
Unfreie Bauern nennt man [Leibeigene].
Ein Zehntel der Ernte war der [Zehent].
Die unbezahlte Arbeit für den Herrn hieß [Robot].
Bei der Dreifelderwirtschaft ruht ein Feld als [Brache].
Aus [Roggen] machte man dunkles Brot.
Der eiserne [Pflug] grub den Boden tiefer um.
Gekocht wurde über dem offenen [Feuer].`,
    wort: `
Stand = gesellschaftliche Gruppe, in die man hineingeboren wurde
Lehen = Land, das der König an Adelige verlieh
Vasall = Adeliger, der seinem Herrn Treue schwor
Adel = Könige, Fürsten, Grafen und Ritter
Leibeigener = Bauer, der seinem Grundherrn gehörte
Grundherr = Besitzer des Landes, auf dem Bauern arbeiteten
Zehent = zehnter Teil der Ernte als Abgabe
Robot = unbezahlte Arbeit für den Herrn
Brache = Feld, das ein Jahr lang ruht
Roggen = Getreide für dunkles Brot
Gerste = Getreide für Suppe und Bier
Hafer = Getreide, das Pferde gern fressen
Pflug = Gerät zum Umgraben des Ackers
Hungersnot = Zeit, in der viele Menschen nichts zu essen haben
Fron = anderes Wort für Robot`,
    rf: `
+ Die meisten Menschen im Mittelalter waren Bauern.
+ In seinen Stand wurde man hineingeboren.
+ Vasallen mussten ihrem Herrn im Krieg helfen.
+ Bei der Dreifelderwirtschaft kann sich der Boden erholen.
+ Bauernkinder mussten früh mitarbeiten.
- Bauern konnten jederzeit in ein anderes Dorf ziehen. => Leibeigene durften nur mit Erlaubnis des Grundherrn wegziehen.
- Der Zehent war ein Fest nach der Ernte. => Der Zehent war eine Abgabe: ein Zehntel der Ernte.
- Bei der Dreifelderwirtschaft wächst auf allen drei Feldern Weizen. => Auf einem Feld wächst Wintergetreide, auf einem Sommergetreide, eines liegt brach.
- Bauern aßen jeden Tag Fleisch. => Bauern aßen vor allem Brei, Brot und Gemüse. Fleisch gab es selten.
- Erdäpfel waren das wichtigste Essen im Mittelalter. => Erdäpfel gab es noch nicht, sie kamen erst später aus Amerika.`,
    folge: [{ t: 'Wie ein Lehen vergeben wird', w: 'LEHEN', s: `
Der König besitzt das ganze Land.
Ein Graf kniet vor dem König nieder.
Der Graf schwört Treue und Hilfe im Krieg.
Der König gibt ihm Land als Lehen.
Der Graf gibt einen Teil an Ritter weiter.` }, { t: 'Das Bauernjahr', w: 'ERNTE', s: `
Im Frühling wird gepflügt und das Sommergetreide gesät.
Im Juni wird das Heu gemacht.
Im Juli und August wird das Getreide geschnitten.
Im Herbst wird das Wintergetreide gesät.
Im Winter wird gedroschen, gesponnen und repariert.` }],
    sort: [{ t: 'Welcher Stand?', g: ['Geistliche', 'Adel', 'Bauern'], k: `
Bischof|1
Mönch|1
Nonne|1
liest die Messe|1
Graf|2
Ritter|2
lebt auf der Burg|2
geht auf die Jagd|2
zahlt den Zehent|3
leistet Robot|3
pflügt das Feld|3
lebt in der Holzhütte|3` }, { t: 'Gab es das schon im Mittelalter in Europa?', g: ['ja', 'nein'], k: `
Roggenbrot|1
Kraut|1
Honig|1
Hirsebrei|1
Käse|1
Erdäpfel|2
Tomaten|2
Schokolade|2
Mais|2
Kürbis aus Amerika|2` }],
    wer: `
Ich ruhe mich ein Jahr aus, dann wächst wieder Getreide auf mir. => Brache
Ich habe dem König Treue geschworen. => Vasall
Ich darf ohne Erlaubnis nicht einmal heiraten. => Leibeigener
Ich bin der zehnte Teil der Ernte. => Zehent
Aus mir wird dunkles Brot. => Roggen
Ich ziehe Furchen in den Acker. => Pflug`,
    weg: `
Roggen, Gerste, Hafer, *Erdäpfel => Erdäpfel sind kein Getreide und kamen erst später aus Amerika.
Graf, Herzog, Ritter, *Mönch => Der Mönch gehört zu den Geistlichen, die anderen zum Adel.
Zehent, Robot, Abgaben, *Lohn => Lohn bekommt man, die anderen musste man leisten.
Wintergetreide, Sommergetreide, Brache, *Glashaus => Ein Glashaus gab es in der Dreifelderwirtschaft nicht.`,
    denk: `
Warum ließen sich die Bauern das alles gefallen? => Sie brauchten Schutz und Land. Die Herren hatten Waffen, und die Kirche lehrte, dass Gott die Ordnung so gewollt hat. Manchmal gab es aber Aufstände.
Warum brachte die Dreifelderwirtschaft bessere Ernten? => Nur noch ein Drittel statt der Hälfte lag brach. Der Boden erholte sich, und bei Missernte auf einem Feld blieb das andere.
Heute kann man seinen Beruf frei wählen. Was hätte ein Bauernkind im Mittelalter dazu gesagt? => Es hätte sich das kaum vorstellen können: Der Stand war durch die Geburt bestimmt, nur über die Kirche konnte man aufsteigen.
Was hatte der König davon, Land herzugeben? => Er bekam treue Helfer, Soldaten und Verwalter für sein großes Reich, ohne sie mit Geld bezahlen zu müssen.`,
    geheim: `
WER GAB DEM GRAFEN DAS LEHEN => der König
WAS IST EIN FELD OHNE SAAT => eine Brache
WIE VIEL WAR DER ZEHENT => ein Zehntel der Ernte`,
    bild: [{ t: 'Die Lehenspyramide', svg: () => F.pyramide(4, COL), l: ['König', 'Kronvasallen (Herzöge, Bischöfe)', 'Untervasallen (Ritter, Äbte)', 'Bauern'], f: `
Welche Gruppe war am größten und hatte am wenigsten Macht? => die Bauern
Was bekamen die Vasallen, was mussten sie geben? => Sie bekamen Land und Schutz und gaben Treue und Hilfe im Krieg.` }, { t: 'Die Dreifelderwirtschaft', svg: () => F.dreifelder(), l: ['Wintergetreide', 'Sommergetreide', 'Brache', 'Dorf', 'Wald', 'Weide'], f: `
Was geschieht im nächsten Jahr mit der Brache? => Dort wird Wintergetreide gesät.
Wozu brauchte das Dorf den Wald? => für Brennholz, Bauholz, Beeren und als Futter für die Schweine` }],
    tun: `
T | Brief eines Leibeigenen | Du bist ein leibeigener Bauer. Ein Mönch schreibt für dich einen Brief an den Grundherrn. Bitte um weniger Abgaben und erkläre warum. => höfliche Anrede ; Zehent, Robot, schlechte Ernte ; konkrete Bitte
C | Ein Tag im Dorf | Zeichne in vier Bildern den Tag eines Bauernkindes im Mittelalter. => früh aufstehen, Tiere füttern ; Arbeit am Feld ; Brei aus einer Schüssel ; Schlafen auf Stroh neben den Tieren
F | Getreide-Detektive | Körner von Weizen, Roggen, Gerste, Hafer, Dinkel, Lupe | Schau jedes Korn mit der Lupe an: Farbe, Form, Größe. ; Zeichne es und beschreibe es mit einem Satz. ; Zerreibe ein paar Körner zwischen zwei Steinen. => Weizen ist rundlich und hellbraun, Roggen länglich und graugrün, Hafer schmal mit Spelzen. Beim Mahlen von Hand merkt man, wie anstrengend Mehl war.`,
    loes: 'KÖNIG BAUER RITTER ACKER'
  });

  UB.vu({
    id: 'vu-burg', title: 'Ritter und Burgen', area: 'vu-mittelalter', klassen: [3], img: 'MiniHoS_Lesen_Buch-Burg',
    frage: 'Kalt, finster, zugig und ein Klo über dem Burggraben: **War das Leben auf der Burg wirklich so toll wie im Film?**',
    kann: ['Du kannst die Teile einer Burg benennen und ihren Zweck erklären.', 'Du kannst die Ausbildung zum Ritter beschreiben.', 'Du kannst Film und Wirklichkeit vergleichen.'],
    einstieg: 'Ein Bild aus einem Ritterfilm zeigen: Was glaubt ihr sofort, was bezweifelt ihr? Liste an der Tafel, am Ende der Stunde überprüfen.',
    mehr: 'Riegersburg oder Burg Oberkapfenberg besuchen ; Modell einer Burg bauen (Praxisteil) ; eigenes Wappen gestalten',
    info: `
Wozu eine Burg? :: **Schutz, Wohnort und Zentrum der Macht.** Von hier aus verwaltete der Burgherr das Land.
Wo stand sie? :: Auf einem Berg (**Höhenburg**) oder von Wasser umgeben (**Wasserburg**).
Schutz :: **Ringmauer, Burgtor, Zugbrücke, Burggraben, Pechnase.** Durch Schießscharten konnte man Pfeile abschießen.
Bergfried :: Der höchste Turm. Hier wohnte niemand, er war **letzte Zuflucht**, Ausguck und Lager.
Palas :: Das Wohnhaus mit dem **Rittersaal**. Beheizt war oft nur ein Raum, die **Kemenate**.
Der Weg zum Ritter :: Mit **7 Page**, mit **14 Knappe**, mit etwa **21 Ritter** (Schwertleite oder Ritterschlag)
Rüstung und Turnier :: Kettenhemd, Helm, Schild mit **Wappen**, Schwert, Lanze. Im **Turnier** übten die Ritter und wollten gesehen werden.
Das Ende :: Mit Kanonen und Armbrust verloren Burgen und Ritter ab dem 15. Jahrhundert ihre Bedeutung. Manche wurden **Raubritter**.`,
    satz: `
Der höchste Turm der Burg heißt [Bergfried].
Im [Palas] wohnte die Familie des Burgherrn.
Ein beheizbarer Raum war die [Kemenate].
Über den Graben führte eine [Zugbrücke].
Rund um die Burg verlief die [Ringmauer].
Mit sieben Jahren wurde ein adeliger Bub [Page].
Mit vierzehn Jahren wurde er [Knappe].
Mit etwa 21 Jahren wurde er zum [Ritter] geschlagen.
Am Schild erkannte man das [Wappen] der Familie.
Im [Turnier] kämpften Ritter gegeneinander.
Kanonen machten die [Burgen] später nutzlos.
Eine Burg, die von Wasser umgeben ist, heißt [Wasserburg].`,
    wort: `
Bergfried = höchster Turm, letzte Zuflucht bei Gefahr
Palas = Wohngebäude mit dem Rittersaal
Kemenate = Raum mit Ofen, oft für die Frauen
Zugbrücke = lässt sich hochziehen, wenn Feinde kommen
Ringmauer = schützt die Burg rundherum
Burggraben = tiefe Rinne vor der Mauer, manchmal mit Wasser
Pechnase = Erker, aus dem man Heißes auf Angreifer schüttete
Verlies = finsterer Kerker im Keller des Turms
Page = adeliger Bub ab sieben Jahren in Ausbildung
Knappe = Helfer eines Ritters ab vierzehn Jahren
Wappen = Zeichen einer adeligen Familie
Turnier = Kampfspiel zu Pferd oder zu Fuß
Lanze = lange Stoßwaffe des Reiters
Rüstung = schützt den Kämpfer im Gefecht
Minnesang = Lieder über die Liebe zu einer adeligen Dame`,
    rf: `
+ Der Bergfried war kein gemütlicher Wohnturm.
+ Ein Knappe half dem Ritter beim Anlegen der Rüstung.
+ Nur wenige Räume einer Burg waren beheizt.
+ An den Wappen erkannte man die Ritter auch mit geschlossenem Helm.
+ Die Ausbildung zum Ritter dauerte viele Jahre.
- Jeder Bauer konnte leicht Ritter werden. => Ritter wurden fast nur Söhne von Adeligen.
- Der Page war schon 21 Jahre alt. => Ein Page war etwa 7 bis 14 Jahre alt.
- Burgen standen immer im flachen Land ohne Schutz. => Burgen standen meistens auf Bergen oder waren von Wasser umgeben.
- Der Palas war das Gefängnis der Burg. => Der Palas war das Wohngebäude. Das Gefängnis hieß Verlies.
- Ritter trugen jeden Tag eine schwere Plattenrüstung. => Eine Rüstung trug man nur im Kampf und beim Turnier.`,
    folge: [{ t: 'Der Weg zum Ritter', w: 'WAPPEN', s: `
Ein adeliger Bub wächst auf der Burg der Eltern auf.
Mit sieben kommt er als Page auf eine fremde Burg.
Er lernt reiten, schwimmen und gutes Benehmen.
Mit vierzehn wird er Knappe eines Ritters.
Er zieht mit ihm in den Kampf und übt mit Waffen.
Mit etwa 21 wird er feierlich zum Ritter gemacht.` }, { t: 'Feinde vor der Burg!', w: 'ALARM', s: `
Der Wächter sieht vom Bergfried aus Reiter.
Er bläst ins Horn, die Bauern flüchten in die Burg.
Die Zugbrücke wird hochgezogen.
Von der Mauer wird mit Pfeilen geschossen.
Fällt die Mauer, flüchten alle in den Bergfried.` }],
    sort: [{ t: 'Schutz oder Wohnen?', g: ['zum Schutz', 'zum Wohnen und Leben'], k: `
Ringmauer|1
Zugbrücke|1
Schießscharte|1
Pechnase|1
Burggraben|1
Kemenate|2
Rittersaal|2
Küche|2
Kapelle|2
Brunnen|2` }, { t: 'Page, Knappe oder Ritter?', g: ['Page', 'Knappe', 'Ritter'], k: `
bedient bei Tisch|1
ist sieben Jahre alt|1
lernt gutes Benehmen|1
übt mit Holzwaffen|1
hilft beim Anziehen der Rüstung|2
pflegt Pferd und Waffen|2
ist vierzehn Jahre alt|2
kämpft neben seinem Herrn|2
führt ein eigenes Wappen|3
bekommt ein Lehen|3
kämpft im Turnier|3
schwört, Schwache zu schützen|3` }],
    wer: `
Bei Gefahr bin ich die letzte Rettung. => Bergfried
Ich bin sieben und lerne auf einer fremden Burg. => Page
Man kann mich hochziehen, dann kommt keiner mehr herein. => Zugbrücke
Ich bin der wärmste Raum der ganzen Burg. => Kemenate
Bei mir sitzt man im Finstern und will nur hinaus. => Verlies
Ich zeige, zu welcher Familie der Ritter gehört. => Wappen`,
    weg: `
Page, Knappe, Ritter, *Mönch => Der Mönch lebt im Kloster, die anderen sind Stufen der Ritterausbildung.
Schwert, Lanze, Schild, *Pistole => Pistolen gab es bei den Rittern noch nicht.
Bergfried, Palas, Ringmauer, *Rathaus => Das Rathaus steht in der Stadt.
Helm, Kettenhemd, Schild, *Krone => Die Krone schützt nicht im Kampf.`,
    denk: `
Warum standen viele Burgen auf steilen Bergen? => Man sah Feinde früh, sie kamen schwer hinauf, und die Burg zeigte allen die Macht des Herrn.
Im Film ist das Burgleben gemütlich. Was stimmt daran nicht? => Es war kalt, finster und zugig. Fenster hatten selten Glas, es roch schlecht, und es gab kein fließendes Wasser.
Warum verloren die Ritter ihre Bedeutung? => Armbrüste und Feuerwaffen durchschlugen Rüstungen, Kanonen zerstörten Mauern. Heere mit bezahlten Soldaten wurden wichtiger.
Was meinen wir heute, wenn jemand „ritterlich“ ist? => Er ist höflich, hilfsbereit, fair und schützt Schwächere. Das war das Ideal der Ritter, nicht immer die Wirklichkeit.`,
    geheim: `
WIE HEISST DER HOECHSTE TURM => Bergfried
WAS KOMMT NACH DEM PAGEN => der Knappe
WO WAR ES IN DER BURG WARM => in der Kemenate`,
    bild: [{ t: 'Die Teile einer Burg', svg: () => F.burg(), l: ['Bergfried', 'Palas', 'Ringmauer', 'Burgtor', 'Zugbrücke', 'Burggraben', 'Kapelle', 'Brunnen'], f: `
Welche Teile schützen vor Angreifern? => Ringmauer, Burgtor, Zugbrücke, Burggraben, Bergfried
Warum war der Brunnen bei einer Belagerung so wichtig? => Ohne Wasser musste die Burg nach wenigen Tagen aufgeben.` }],
    tun: `
Z | Mein Wappen | Gestalte ein Wappen für dich oder deine Familie. Es soll aus wenigen Farben und einem Tier oder Gegenstand bestehen. => Schildform ; zwei bis drei kräftige Farben ; Symbol passt zu dir
T | Tagebuch eines Pagen | Du bist acht und seit drei Wochen auf einer fremden Burg. Schreib einen Tagebucheintrag. => Heimweh, Kälte, Tischdienst ; Reiten, Benehmen, Üben ; Palas, Bergfried, Küche kommen vor
D | Das Leben auf der Burg war besser als das Leben im Dorf. | sicherer; mehr zu essen; Feste und Turniere; keine Feldarbeit => kalt und zugig; oft Krieg; strenge Regeln, wenig Freiheit für Frauen`,
    loes: 'RITTER TURM SCHILD MAUER'
  });

  UB.vu({
    id: 'vu-mastadt', title: 'Die Stadt im Mittelalter und die Pest', area: 'vu-mittelalter', klassen: [2, 3], img: 'MiniHoS_Geste_Willkommen',
    frage: '„Stadtluft macht frei!“ Warum wollten so viele Bauern in die Stadt, obwohl es dort **stank, eng war und die Pest kam**?',
    kann: ['Du kannst erklären, wie Städte entstanden und wer dort lebte.', 'Du kannst beschreiben, was eine Zunft war.', 'Du kannst Ursachen und Folgen der Pest nennen.'],
    einstieg: 'Heutige Familiennamen sammeln, die aus Berufen kommen (Schmied, Weber, Müller, Wagner): Was haben diese Leute gemacht?',
    mehr: 'Spaziergang durch die Grazer Altstadt: Gassennamen und Handwerk ; Zunftzeichen entwerfen ; Pestsäulen in der Umgebung suchen',
    info: `
Wo entstanden Städte? :: An **Burgen, Klöstern, Flüssen, Brücken und Handelswegen**. Wichtig war das **Marktrecht**.
Schutz und Freiheit :: Eine **Stadtmauer** mit Toren schützte die Bewohner. Wer **ein Jahr und einen Tag** in der Stadt lebte, war oft frei.
Wer lebte dort? :: **Patrizier** (reiche Kaufleute), **Handwerker**, **Gesellen und Mägde**, **Arme und Bettler**. Juden mussten oft in eigenen Gassen wohnen.
Zünfte :: Handwerker eines Berufs schlossen sich zusammen. Die **Zunft** bestimmte Preise, Qualität und wer Meister werden durfte.
Lehrling, Geselle, Meister :: Nach der Lehre ging der Geselle auf **Wanderschaft**. Mit dem **Meisterstück** wurde er Meister.
Alltag :: Enge Gassen, Holzhäuser, **Abfall auf der Straße**, Ratten, Brandgefahr. Wasser holte man vom Brunnen.
Die Pest :: Zwischen **1347 und 1352** starb etwa **ein Drittel** der Menschen in Europa. Flöhe von Ratten übertrugen die Krankheit.
Sündenböcke :: Man kannte die Ursache nicht und gab **Juden** die Schuld. Viele wurden vertrieben oder ermordet, obwohl sie nichts dafür konnten.`,
    satz: `
Eine mittelalterliche Stadt war von einer [Stadtmauer] umgeben.
Auf dem [Marktplatz] wurden Waren verkauft.
Reiche Kaufleute hießen [Patrizier].
Handwerker desselben Berufs gehörten zu einer [Zunft].
Nach der Lehrzeit wurde man [Geselle].
Wer ein Meisterstück machte, konnte [Meister] werden.
Bauern sagten: „[Stadtluft] macht frei.“
Viele Städte lagen an Flüssen und [Handelswegen].
Um 1350 starb rund ein Drittel der Menschen an der [Pest].
Die Krankheit wurde durch [Flöhe] von Ratten übertragen.
Zu Unrecht gab man oft den [Juden] die Schuld.
Feuer war gefährlich, weil viele Häuser aus [Holz] waren.`,
    wort: `
Zunft = Zusammenschluss von Handwerkern eines Berufs
Patrizier = reicher Bürger, der in der Stadt mitbestimmte
Geselle = Handwerker nach der Lehre
Meister = darf eine eigene Werkstatt führen
Lehrling = lernt ein Handwerk
Marktrecht = Erlaubnis, Waren zu verkaufen
Rathaus = hier traf sich der Stadtrat
Stadtmauer = schützte die Bürger vor Feinden
Pranger = Pfahl, an dem Verurteilte öffentlich gezeigt wurden
Pest = tödliche Seuche, auch „Schwarzer Tod“ genannt
Seuche = Krankheit, die sich schnell unter vielen Menschen ausbreitet
Quarantäne = Kranke oder Verdächtige müssen getrennt bleiben
Bader = behandelte Zähne und Wunden und führte die Badestube
Kaufmann = handelte mit Waren aus fernen Ländern
Nachtwächter = passte im Dunkeln auf Feuer und Diebe auf`,
    rf: `
+ Städte entstanden oft an Flüssen und Handelswegen.
+ Die Zunft bestimmte, wer Meister werden durfte.
+ An der Pest starb etwa ein Drittel der Menschen in Europa.
+ Der Abfall landete oft auf der Straße.
+ Ein Geselle ging auf Wanderschaft.
- Die Pest wurde durch schlechtes Wetter ausgelöst. => Die Pest wurde durch Bakterien ausgelöst, die Flöhe von Ratten übertrugen.
- In der Stadt waren alle Menschen gleich reich. => Es gab große Unterschiede zwischen reichen Patriziern und armen Leuten.
- Jeder durfte einfach eine Werkstatt aufmachen. => Nur Meister der Zunft durften eine Werkstatt führen.
- Die Juden waren an der Pest schuld. => Die Juden waren unschuldig. Man machte sie zu Sündenböcken.
- Mittelalterliche Städte hatten breite, saubere Straßen. => Die Gassen waren eng, dunkel und schmutzig.`,
    folge: [{ t: 'Vom Lehrling zum Meister', w: 'MEISTER', s: `
Mit etwa zwölf Jahren zieht ein Bub zum Meister.
Er lernt mehrere Jahre lang das Handwerk.
Die Zunft spricht ihn frei, er ist Geselle.
Er wandert jahrelang von Stadt zu Stadt.
Er fertigt sein Meisterstück an.
Die Meister der Zunft prüfen es.
Er darf eine eigene Werkstatt eröffnen.` }, { t: 'So kam die Pest nach Europa', w: 'FLÖHE', s: `
Handelsschiffe bringen Ratten aus dem Osten mit.
Flöhe auf den Ratten tragen Pestbakterien in sich.
Die Flöhe beißen Menschen in den Hafenstädten.
Die Seuche breitet sich über Handelswege aus.
In wenigen Jahren stirbt ein Drittel der Menschen.` }],
    sort: [{ t: 'Wer gehört zu welcher Gruppe?', g: ['Oberschicht', 'Mittelschicht', 'Unterschicht'], k: `
Patrizier|1
Großkaufmann|1
Mitglied im Stadtrat|1
Bankbesitzer|1
Schmiedemeister|2
Bäckermeisterin mit Laden|2
Goldschmied|2
Wirt|2
Bettler|3
Tagelöhner|3
Magd|3
Henker|3` }, { t: 'Vorteile und Nachteile der Stadt', g: ['Vorteil', 'Nachteil'], k: `
Schutz durch die Mauer|1
persönliche Freiheit|1
Markt mit vielen Waren|1
viele Berufe|1
Gestank und Abfall|2
Brandgefahr|2
Seuchen|2
Enge|2` }],
    wer: `
Ich rufe in der Nacht die Stunden aus. => Nachtwächter
Ohne mich darf kein Handwerker Meister werden. => Zunft
Ich ziehe von Stadt zu Stadt und lerne dazu. => Geselle
Ich ziehe Zähne und schneide Haare. => Bader
Ich wohne am Hauptplatz und handle mit teuren Stoffen. => Patrizier
Man nennt mich auch den Schwarzen Tod. => Pest`,
    weg: `
Lehrling, Geselle, Meister, *Knappe => Der Knappe gehört zur Ausbildung der Ritter.
Schmied, Bäcker, Weber, *Programmierer => Programmierer gab es im Mittelalter nicht.
Rathaus, Marktplatz, Stadttor, *Bergfried => Der Bergfried gehört zur Burg.
Ratten, Flöhe, Schmutz, *Juden => Die Juden hatten mit der Ursache der Pest nichts zu tun.`,
    denk: `
Was bedeutet der Satz „Stadtluft macht frei“? => Ein leibeigener Bauer, der ein Jahr und einen Tag in der Stadt lebte, ohne zurückgeholt zu werden, war frei.
Warum suchten die Menschen Schuldige für die Pest? => Sie hatten große Angst und kannten die Ursache nicht. Es war leichter, einer Minderheit die Schuld zu geben. Das ist ungerecht und gefährlich.
Welche Vorteile und Nachteile hatte die Zunft? => Vorteile: Qualität, faire Preise, Hilfe für Kranke und Witwen. Nachteile: Andere durften das Handwerk nicht ausüben, neue Ideen hatten es schwer.
Was tun wir heute bei einer Seuche anders als im Mittelalter? => Wir kennen Bakterien und Viren, haben Medikamente, Impfungen, Hygiene und Spitäler. Gleich geblieben ist der Abstand zu Kranken.`,
    geheim: `
WER BRACHTE DIE PEST => Flöhe von Ratten
WAS MACHT FREI => Stadtluft
WAS KOMMT NACH DEM LEHRLING => der Geselle`,
    bild: [{ t: 'Plan einer mittelalterlichen Stadt', svg: () => F.mastadt(), l: ['Stadtmauer', 'Stadttor', 'Marktplatz', 'Rathaus', 'Kirche', 'Handwerkergasse', 'Fluss', 'Burg'], f: `
Warum liegt der Markt in der Mitte? => So hatten es alle gleich weit. Hier kreuzten sich die wichtigsten Straßen.
Welche Vorteile brachte der Fluss? => Trinkwasser, Transport, Mühlen, Schutz, leider auch Abwasser` }],
    tun: `
T | Rundgang mit dem Nachtwächter | Du bist Nachtwächter. Führe eine Gruppe durch die Stadt und erzähle, was man sieht, hört und riecht. => Stadttor, Markt, Handwerkergasse, Kirche ; Gefahren: Feuer, Diebe, Pest ; altertümliche Anrede
Z | Zunftzeichen | Viele Menschen konnten nicht lesen. Zeichne drei Zunftzeichen für Berufe von damals und eines für einen Beruf von heute. => einfaches Bild, sofort erkennbar ; z. B. Brezel, Hufeisen, Schere, Computermaus
I | Der Bader erzählt | Interviewe einen Bader zur Zeit der Pest. Was weiß er, was vermutet er falsch? => Woran erkennt man die Pest? ; Was tut man dagegen? ; Wer ist angeblich schuld? ; Haben Sie selbst Angst?`,
    loes: 'STADT MARKT ZUNFT BÜRGER'
  });

  UB.vu({
    id: 'vu-kloster', title: 'Klöster im Mittelalter', area: 'vu-mittelalter', klassen: [3], img: 'MiniHoS_Schreiben_Stift-Heft',
    frage: 'Ohne Mönche und Nonnen wüssten wir kaum etwas über die Antike. **Was passierte hinter den Klostermauern?**',
    kann: ['Du kannst erklären, warum Klöster so wichtig waren.', 'Du kannst den Tagesablauf im Kloster beschreiben.', 'Du kannst die Räume eines Klosters benennen.'],
    einstieg: 'Eine Zeile Text mit Feder und Tinte in Schönschrift abschreiben: Wie lange dauert das für ein ganzes Buch?',
    mehr: 'Stift Rein (ältestes bestehendes Zisterzienserkloster der Welt) oder Stift Admont mit seiner Bibliothek besuchen ; verzierten Anfangsbuchstaben malen ; Kräutergarten anlegen',
    info: `
Leben nach Regeln :: Mönche und Nonnen gelobten **Armut, Ehelosigkeit und Gehorsam**. Viele lebten nach der Regel des heiligen **Benedikt**.
Ora et labora :: Das heißt **„Bete und arbeite“**. Siebenmal am Tag und einmal in der Nacht trafen sie sich zum Gebet.
Skriptorium :: In der **Schreibstube** schrieben Mönche Bücher mit der Hand ab. So blieb das Wissen der Antike erhalten.
Schule und Medizin :: Klöster hatten **Schulen**, Bibliotheken, Kräutergärten und pflegten Kranke. **Hildegard von Bingen** schrieb über Heilpflanzen.
Landwirtschaft :: Mönche rodeten Wälder, legten Sümpfe trocken, züchteten Obst, brauten Bier und bauten **Wein** an.
Kreuzgang :: Ein überdachter Gang rund um einen Innenhof. Er verband **Kirche, Speisesaal und Schlafsaal**.
Hilfe für Arme :: An der Klosterpforte bekamen **Arme und Reisende** Essen und ein Bett.
Klöster in der Steiermark :: **Admont** (gegründet 1074), **Rein** (1129), **Vorau** (1163). Sie bestehen bis heute.`,
    satz: `
Der Leiter eines Klosters heißt [Abt].
„Ora et labora“ bedeutet: Bete und [arbeite].
Viele Klöster lebten nach der Regel des heiligen [Benedikt].
In der Schreibstube schrieben Mönche [Bücher] ab.
Die Schreibstube nennt man auch [Skriptorium].
Der überdachte Gang um den Innenhof heißt [Kreuzgang].
Im Garten wuchsen [Heilkräuter] für die Kranken.
Mönche und Nonnen gelobten Armut, Ehelosigkeit und [Gehorsam].
Geschrieben wurde auf [Pergament] aus Tierhaut.
Klöster hatten oft die einzige [Schule] der Umgebung.
Das Stift [Admont] hat eine berühmte Bibliothek.
Hildegard von [Bingen] schrieb über Heilpflanzen.`,
    wort: `
Kloster = Gebäude, in dem Mönche oder Nonnen zusammenleben
Abt = Leiter eines Männerklosters
Äbtissin = Leiterin eines Frauenklosters
Nonne = Frau, die im Orden lebt
Mönch = Mann, der im Orden lebt
Skriptorium = Schreibstube
Pergament = Schreibmaterial aus Tierhaut
Kreuzgang = überdachter Weg rund um den Innenhof
Refektorium = Speisesaal
Dormitorium = Schlafsaal
Benedikt = Heiliger, der eine berühmte Regel schrieb
Orden = Gemeinschaft mit einer gemeinsamen Regel
Bibliothek = Raum voller Bücher
Novize = Neuling auf Probe
Feder = Schreibwerkzeug aus dem Gänseflügel`,
    rf: `
+ Mönche schrieben Bücher mit der Hand ab.
+ Klöster kümmerten sich um Kranke und Arme.
+ In Klöstern gab es auch Schulen.
+ Das Stift Admont liegt in der Steiermark.
+ Pergament ist aus Tierhaut.
- „Ora et labora“ heißt „Iss und schlaf“. => „Ora et labora“ heißt „Bete und arbeite“.
- Mönche durften viele Reichtümer besitzen. => Mönche gelobten Armut und durften nichts Eigenes besitzen.
- Im Refektorium wurde geschlafen. => Im Refektorium wurde gegessen, geschlafen wurde im Dormitorium.
- Ein Buch abzuschreiben dauerte einen Nachmittag. => Ein Buch abzuschreiben dauerte Monate oder sogar Jahre.
- Nur Männer konnten ins Kloster gehen. => Es gab auch Klöster für Frauen, dort leitete eine Äbtissin.`,
    folge: [{ t: 'So entstand ein Buch', w: 'FEDERN', s: `
Tierhäute werden gereinigt und gespannt: Pergament.
Das Pergament wird zugeschnitten und mit Linien versehen.
Der Schreiber spitzt die Feder und mischt die Tinte.
Er schreibt den Text Zeile für Zeile ab.
Ein Maler verziert die Anfangsbuchstaben.
Der Buchbinder näht die Seiten zusammen.` }, { t: 'Ein Tag im Kloster', w: 'GEBET', s: `
Um zwei Uhr früh: Nachtgebet in der Kirche.
Am Morgen: Messe und Versammlung im Kapitelsaal.
Am Vormittag: Arbeit in Garten und Schreibstube.
Zu Mittag: schweigend essen, einer liest vor.
Bei Sonnenuntergang: Abendgebet, dann Schlafsaal.` }],
    sort: [{ t: 'Welcher Raum?', g: ['Skriptorium', 'Refektorium', 'Kräutergarten'], k: `
Feder und Tinte|1
Pergament|1
Bücher abschreiben|1
Buchstaben verzieren|1
Suppe essen|2
schweigen und zuhören|2
Brot und Wein|2
lange Tische|2
Salbei|3
Kamille|3
Medizin herstellen|3
gießen und jäten|3` }],
    wer: `
Ich leite ein Kloster für Männer. => Abt
Aus meiner Haut wird ein Buch, ich heiße dann so. => Pergament
Bei mir wird gegessen und geschwiegen. => Refektorium
Ich schrieb im 12. Jahrhundert über Heilpflanzen. => Hildegard von Bingen
Ich bin neu und noch auf Probe hier. => Novize
Um mich herum liegen Kirche, Speisesaal und Schlafsaal. => Kreuzgang`,
    weg: `
Abt, Mönch, Novize, *Knappe => Der Knappe gehört zur Ritterausbildung.
Armut, Gehorsam, Ehelosigkeit, *Reichtum => Reichtum war den Mönchen verboten.
Feder, Tinte, Pergament, *Druckmaschine => Den Buchdruck gab es erst ab etwa 1450.
Admont, Rein, Vorau, *Riegersburg => Die Riegersburg ist eine Burg, die anderen sind Klöster.`,
    denk: `
Warum waren Klöster im Mittelalter so wichtig? => Sie waren Schule, Bibliothek, Spital, Gasthaus und Bauernhof zugleich. Dort konnte man lesen und schreiben.
Warum gingen auch Kinder von Adeligen ins Kloster? => Sie bekamen eine Ausbildung und waren versorgt. Nur ein Sohn erbte die Burg. Frauen konnten dort lernen und leiten.
Was wäre verloren, wenn Mönche keine Bücher abgeschrieben hätten? => Viele Texte der Griechen und Römer über Medizin, Technik und Geschichte.
Könntest du nach der Regel „Bete und arbeite“ leben? Was fiele dir leicht, was schwer? => Eigene Antwort mit Begründung, z. B. fester Tagesablauf, Gemeinschaft, aber wenig Schlaf und Schweigen.`,
    geheim: `
WAS BEDEUTET ORA ET LABORA => Bete und arbeite
WER LEITET DAS KLOSTER => der Abt (die Äbtissin)
WORAUF SCHRIEB MAN => auf Pergament`,
    bild: [{ t: 'Plan eines Klosters', svg: () => F.kloster(), l: ['Kirche', 'Kreuzgang', 'Speisesaal (Refektorium)', 'Schlafsaal (Dormitorium)', 'Schreibstube (Skriptorium)', 'Kräutergarten', 'Gästehaus', 'Wirtschaftshof'], f: `
Warum liegt der Schlafsaal gleich neben der Kirche? => Die Mönche mussten mitten in der Nacht zum Gebet.
Wozu diente das Gästehaus? => Dort bekamen Arme und Reisende Essen und ein Bett.` }],
    tun: `
Z | Prachtbuchstabe | Gestalte den ersten Buchstaben deines Namens wie ein Mönch: groß, mit Ranken, Tieren und viel Farbe. => Buchstabe ist gut lesbar ; Ranken, Tiere oder Muster ; Rot, Blau, Gold
T | Mein erster Tag als Novizin oder Novize | Erzähle von deinem ersten Tag im Kloster: vom Wecken um zwei Uhr früh bis zum Schlafengehen. => Tagesablauf stimmt ; drei Räume kommen vor ; Gefühle
F | Schreiben mit der Feder | Gänsefeder oder Schreibfeder, Tinte, Löschpapier, kurzer Text | Schreib einen Satz in deiner schönsten Schrift mit der Feder ab. ; Miss, wie lange du brauchst. ; Rechne: Wie lange dauert ein Buch mit 300 Seiten zu 30 Zeilen? => Die Feder muss man ständig eintauchen, Fehler lassen sich kaum löschen. Für ein Buch brauchte man Monate.`,
    loes: 'KLOSTER GEBET FEDER NONNE'
  });

  UB.vu({
    id: 'vu-babenberger', title: 'Wie Österreich entstand', area: 'vu-mittelalter', klassen: [3], img: 'MiniHoS_Pose_Selbstbewusst',
    frage: 'Auf einem Stück Pergament aus dem Jahr 996 steht zum ersten Mal **„Ostarrîchi“**. Wie wurde aus diesem kleinen Gebiet Österreich?',
    kann: ['Du kannst erklären, was das Jahr 996 für Österreich bedeutet.', 'Du kennst wichtige Babenberger und Habsburger des Mittelalters.', 'Du kannst die wichtigsten Schritte auf einer Zeitleiste ordnen.'],
    einstieg: 'Österreichs Namen in anderen Sprachen sammeln (Austria, Autriche, Rakousko): Was könnte „Ostarrîchi“ bedeuten?',
    mehr: 'Ostarrîchi-Urkunde im Internet ansehen ; Legende vom rot-weiß-roten Schild nacherzählen und prüfen ; Stammbaum der Babenberger',
    info: `
Karl der Große :: Er richtete an den Grenzen **Marken** ein. Das waren Gebiete zum Schutz des Reiches, auch an der Donau.
976: Die Babenberger :: Kaiser Otto II. gab **Leopold** aus der Familie der Babenberger die Mark an der Donau.
996: Ostarrîchi :: In einer Urkunde kommt zum ersten Mal der Name **Ostarrîchi** vor: Gebiet im Osten. Es lag rund um **Neuhofen an der Ybbs**.
1156: Herzogtum :: Österreich wurde ein eigenes **Herzogtum** (Privilegium minus). Heinrich II. „Jasomirgott“ machte **Wien** zur Residenz.
1192: Steiermark :: Die **Steiermark** kam zu den Babenbergern. Grundlage war ein Vertrag, die **Georgenberger Handfeste** von 1186.
Richard Löwenherz :: Herzog Leopold V. nahm den englischen König gefangen. Mit dem **Lösegeld** baute er Stadtmauern und Wiener Neustadt.
1246 und 1278 :: Der letzte Babenberger fiel in der Schlacht. König Ottokar von Böhmen übernahm das Land, bis ihn **Rudolf von Habsburg** 1278 besiegte.
Ab 1282: Habsburger :: Rudolf gab seinen Söhnen Österreich und die Steiermark. Die **Habsburger** herrschten bis **1918**.`,
    satz: `
Der Name [Ostarrîchi] steht zum ersten Mal in einer Urkunde aus dem Jahr 996.
Ab 976 regierten die [Babenberger] an der Donau.
Im Jahr 1156 wurde Österreich ein eigenes [Herzogtum].
Heinrich Jasomirgott machte [Wien] zu seiner Residenz.
1192 kam die [Steiermark] zu den Babenbergern.
Leopold V. nahm den englischen König Richard [Löwenherz] gefangen.
Mit dem [Lösegeld] wurden Stadtmauern gebaut.
Ein Grenzgebiet zum Schutz des Reiches hieß [Mark].
König [Ottokar] von Böhmen regierte einige Jahre in Österreich.
Er wurde 1278 von Rudolf von [Habsburg] besiegt.
Die Habsburger herrschten bis zum Jahr [1918].`,
    wort: `
Ostarrîchi = ältester bekannter Name für Österreich
Babenberger = Familie, die ab 976 an der Donau regierte
Habsburger = Familie, die bis 1918 in Österreich herrschte
Mark = Grenzgebiet zum Schutz des Reiches
Markgraf = verwaltete ein Grenzgebiet
Herzog = hoher Adeliger, steht über dem Grafen
Urkunde = wichtiges Schriftstück mit Siegel
Residenz = Stadt, in der ein Herrscher wohnt
Leopold = Name vieler Babenberger, einer ist Landespatron
Löwenherz = Beiname des englischen Königs Richard
Lösegeld = Geld, das man für die Freilassung bezahlt
Ottokar = König von Böhmen, verlor 1278 die Schlacht
Handfeste = Vertrag, durch den die Steiermark zu Österreich kam
Kreuzzug = Kriegszug von Christen ins Heilige Land`,
    rf: `
+ Das Wort Ostarrîchi steht in einer Urkunde aus dem Jahr 996.
+ Die Steiermark kam 1192 zu den Babenbergern.
+ Mit dem Lösegeld für Richard Löwenherz wurde Wiener Neustadt gebaut.
+ Die Habsburger regierten über 600 Jahre lang.
+ 1156 wurde Österreich ein Herzogtum.
- Ostarrîchi war so groß wie Österreich heute. => Ostarrîchi war nur ein kleines Gebiet um Neuhofen an der Ybbs.
- Die Babenberger kamen nach den Habsburgern. => Die Babenberger regierten vor den Habsburgern.
- Rudolf von Habsburg verlor 1278 gegen Ottokar. => Rudolf von Habsburg besiegte 1278 König Ottokar.
- Richard Löwenherz war Herzog von Österreich. => Richard Löwenherz war König von England.
- Graz war die erste Residenz der Herzöge von Österreich. => Heinrich Jasomirgott machte Wien zur Residenz.`,
    folge: [{ t: 'Österreich wird größer', w: 'HERZOG', s: `
976: Leopold von Babenberg wird Markgraf.
996: Eine Urkunde nennt das Gebiet Ostarrîchi.
1156: Österreich wird Herzogtum.
1192: Die Steiermark kommt dazu.
1246: Der letzte Babenberger stirbt.
1278: Rudolf von Habsburg besiegt Ottokar.` }],
    sort: [{ t: 'Babenberger oder Habsburger?', g: ['Babenberger', 'Habsburger'], k: `
976 bis 1246|1
Leopold III., der Heilige|1
Heinrich Jasomirgott|1
Gefangennahme von Löwenherz|1
Herzogtum 1156|1
ab 1282|2
Rudolf I.|2
Maria Theresia|2
Franz Joseph|2
bis 1918|2` }],
    wer: `
Auf mir steht zum ersten Mal der Name Ostarrîchi. => Urkunde
Ich war König von England und saß in Dürnstein gefangen. => Richard Löwenherz
Wir regierten fast 270 Jahre lang an der Donau. => Babenberger
Ich machte Wien zu meiner Residenz. => Heinrich Jasomirgott
Ich war König von Böhmen und fiel 1278 in der Schlacht. => Ottokar
Meine Familie herrschte bis 1918. => Rudolf von Habsburg`,
    weg: `
976, 996, 1156, *1955 => 1955 unterschrieb man den Staatsvertrag, die anderen gehören ins Mittelalter.
Leopold, Heinrich, Friedrich, *Napoleon => Napoleon war Kaiser der Franzosen.
Herzog, Markgraf, König, *Bundeskanzler => Einen Bundeskanzler gibt es erst seit der Republik.
Urkunde, Siegel, Pergament, *E-Mail => E-Mails gab es im Mittelalter nicht.`,
    denk: `
Warum feierte Österreich 1996 „1000 Jahre Österreich“? => 996 wurde der Name Ostarrîchi zum ersten Mal in einer Urkunde erwähnt. Das Land selbst war damals noch viel kleiner.
Warum brauchte das Reich Marken an der Grenze? => Sie sollten Angriffe abwehren, zum Beispiel von den Ungarn. Der Markgraf hatte deshalb mehr Rechte und Soldaten.
War es richtig, Richard Löwenherz gefangen zu nehmen? Was hätte er gesagt, was Leopold? => Leopold: Er hat mich beim Kreuzzug beleidigt. Richard: Kreuzfahrer stehen unter dem Schutz der Kirche. Der Papst strafte Leopold dafür.
Der Sage nach entstand die rot-weiß-rote Fahne durch ein blutiges Gewand. Warum ist das keine sichere Quelle? => Die Geschichte wurde erst viel später aufgeschrieben. Es ist eine Sage, dafür gibt es keinen Beweis.`,
    geheim: `
WANN WURDE OSTARRICHI ERWAEHNT => 996
WER REGIERTE NACH DEN BABENBERGERN => (Ottokar, dann) die Habsburger
WO SASS LOEWENHERZ GEFANGEN => in Dürnstein`,
    zeit: `
976 | 976 = Die Babenberger bekommen die Mark an der Donau.
996 | 996 = Ostarrîchi wird zum ersten Mal genannt.
1156 | 1156 = Österreich wird Herzogtum.
1192 | 1192 = Die Steiermark kommt zu den Babenbergern.
1278 | 1278 = Rudolf besiegt Ottokar.
1282 | 1282 = Die Habsburger bekommen Österreich.
1918 | 1918 = Die Herrschaft der Habsburger endet.`,
    tun: `
C | Richard Löwenherz in Gefangenschaft | Erzähle in vier Bildern: Streit beim Kreuzzug, Gefangennahme bei Wien, Haft in Dürnstein, Lösegeld. => Reihenfolge stimmt ; Kleidung und Burg passen zur Zeit ; kurze Sprechblasen
T | Die Urkunde spricht | Du bist die Urkunde von 996. Erzähle: Wer hat dich geschrieben, was steht auf dir, warum bist du heute berühmt? => Kaiser Otto III. schenkt Land an den Bischof von Freising ; Name Ostarrîchi ; heute im Archiv in München
S | Ein Babenberger | Name; Regierungszeit; Beiname; Das hat er getan; Erinnerung heute => z. B. Leopold III.; 1095 bis 1136; der Heilige; gründete Klosterneuburg; Landespatron von Wien und Niederösterreich, 15. November`,
    loes: 'HERZOG WIEN BURG KÖNIG'
  });
})();
