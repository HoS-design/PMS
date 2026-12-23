/* VU 1. Klasse – Epoche 2: Menschwerdung */
(function () {
  const F = UB.F, COL = ['#f6d9c6', '#fdf3cf', '#e2f0dc', '#dfe9f7', '#eadff2'];

  UB.vu({
    id: 'vu-zeit', title: 'Zeitrechnung und Epochen', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Planen_Uhr',
    frage: 'Wann war „vor Christus“? Und warum gehört das Jahr 1492 ins **15. Jahrhundert**?',
    kann: ['Du kannst „vor Christus“ und „nach Christus“ erklären.', 'Du kannst ein Jahr dem richtigen Jahrhundert zuordnen.', 'Du kennst die Epochen der Geschichte in der richtigen Reihenfolge.'],
    einstieg: 'Eigene Lebenslinie zeichnen: Geburt, Kindergarten, Volksschule, heute. Dann die Lebenslinie der Oma darunterlegen.',
    mehr: 'Zeitstrahl aus einer Papierrolle durch das ganze Klassenzimmer ; Jahreszahlen an alten Gebäuden im Ort suchen ; Kalender anderer Kulturen vergleichen',
    info: `
Unsere Zeitrechnung :: Wir zählen die Jahre ab der **Geburt Christi**. Davor heißt **v. Chr.**, danach **n. Chr.**
Rückwärts zählen :: Vor Christus wird **rückwärts** gezählt: 500 v. Chr. ist früher als 100 v. Chr. Ein Jahr null gibt es nicht.
Jahrzehnt, Jahrhundert, Jahrtausend :: 10 Jahre, **100 Jahre**, 1 000 Jahre
Das Jahrhundert finden :: Streich die letzten zwei Ziffern weg und rechne **plus 1**: 1492 → 14 + 1 = **15. Jahrhundert**.
Urgeschichte :: Von den ersten Menschen bis zur Erfindung der **Schrift** (um 3000 v. Chr.). Beispiel: Ötzi
Altertum (Antike) :: Etwa 3000 v. Chr. bis 500 n. Chr. Beispiele: **Ägypten, Griechenland, Rom**
Mittelalter :: Etwa 500 bis 1500. Beispiele: **Ritter, Burgen, Klöster**
Neuzeit und Zeitgeschichte :: Ab etwa 1500: Entdeckungen, Erfindungen. Ab **1918** spricht man oft von Zeitgeschichte.`,
    satz: `
Wir zählen die Jahre ab der Geburt [Christi].
Die Abkürzung v. Chr. bedeutet [vor] Christus.
Hundert Jahre nennt man ein [Jahrhundert].
Zehn Jahre sind ein [Jahrzehnt].
Vor Christus zählt man die Jahre [rückwärts].
Das Jahr 1492 liegt im [15.] Jahrhundert.
Wir leben im [21.] Jahrhundert.
Die Urgeschichte endet mit der Erfindung der [Schrift].
Ägypten, Griechenland und Rom gehören zum [Altertum].
Ritter und Burgen gehören zum [Mittelalter].
Nach dem Mittelalter beginnt die [Neuzeit].
Ein langer Abschnitt der Geschichte heißt [Epoche].`,
    wort: `
Epoche = langer Abschnitt der Geschichte
Urgeschichte = Zeit vor der Erfindung der Schrift
Altertum = Zeit der Ägypter, Griechen und Römer
Mittelalter = Zeit der Ritter und Burgen, etwa 500 bis 1500
Neuzeit = Zeit ab etwa 1500, mit vielen Entdeckungen
Zeitgeschichte = Zeit ab 1918 bis heute
Jahrzehnt = zehn Jahre
Jahrhundert = hundert Jahre
Jahrtausend = tausend Jahre
Zeitstrahl = Linie, auf der Ereignisse der Reihe nach stehen
Schrift = Erfindung, mit der das Altertum beginnt
Kalender = teilt das Jahr in Monate, Wochen und Tage
Christus = Ab seiner Geburt zählen wir die Jahre
Generation = Kinder, Eltern und Großeltern sind je eine davon`,
    rf: `
+ 500 v. Chr. ist früher als 100 v. Chr.
+ Ein Jahrhundert hat 100 Jahre.
+ Die Urgeschichte dauerte viel länger als alle anderen Epochen zusammen.
+ Das Jahr 1809 liegt im 19. Jahrhundert.
+ Im Mittelalter gab es Ritter.
+ Andere Kulturen haben eigene Kalender.
- Das Jahr 1492 liegt im 14. Jahrhundert. => Das Jahr 1492 liegt im 15. Jahrhundert.
- Das Jahr 300 v. Chr. ist später als das Jahr 100 v. Chr. => Das Jahr 300 v. Chr. ist früher als das Jahr 100 v. Chr.
- Das Altertum kommt nach dem Mittelalter. => Das Altertum kommt vor dem Mittelalter.
- Ein Jahrzehnt dauert 100 Jahre. => Ein Jahrzehnt dauert 10 Jahre.
- Die Römer lebten in der Neuzeit. => Die Römer lebten im Altertum.
- Die Urgeschichte beginnt mit der Erfindung der Schrift. => Die Urgeschichte endet mit der Erfindung der Schrift.`,
    folge: [{ t: 'Die Epochen der Geschichte', w: 'EPOCHE', s: `
Urgeschichte: Menschen jagen und sammeln.
Jungsteinzeit: Menschen werden Bauern und bleiben an einem Ort.
Altertum: In Ägypten werden Pyramiden gebaut.
Mittelalter: Ritter leben auf Burgen.
Neuzeit: Kolumbus segelt nach Amerika.
Zeitgeschichte: Die Republik Österreich entsteht.` }, { t: 'Von früher zu später', w: 'JAHRE', s: `
3000 v. Chr.
500 v. Chr.
44 v. Chr.
476 n. Chr.
1918 n. Chr.` }],
    sort: [{ t: 'Zu welcher Epoche gehört es?', g: ['Urgeschichte', 'Altertum', 'Mittelalter', 'Neuzeit'], k: `
Ötzi|1
Höhlenmalerei|1
Mammutjäger|1
Faustkeil|1
Pyramiden|2
Cäsar|2
Olympische Spiele in Griechenland|2
Kleopatra|2
Ritter|3
Burg|3
Mönche schreiben Bücher ab|3
Turnier|3
Kolumbus|4
Dampfmaschine|4
Handy|4
Eisenbahn|4` }, { t: 'Welches Jahrhundert?', g: ['15. Jahrhundert', '19. Jahrhundert', '20. Jahrhundert'], k: `
1492|1
1450|1
1420|1
1477|1
1809|2
1848|2
1859|2
1899|2
1918|3
1955|3
1969|3
1991|3` }],
    wer: `
In mir gab es Ritter und Burgen. => Mittelalter
Ich habe hundert Jahre. => Jahrhundert
In mir lebten Cäsar und Kleopatra. => Altertum
Ich ende, als die Menschen zu schreiben beginnen. => Urgeschichte
Auf mir stehen die Ereignisse der Reihe nach. => Zeitstrahl
Ich habe zwölf Monate und hänge an der Wand. => Kalender`,
    weg: `
Altertum, Mittelalter, Neuzeit, *Winter => Der Winter ist eine Jahreszeit, keine Epoche.
Jahrzehnt, Jahrhundert, Jahrtausend, *Stunde => Die Stunde ist viel kürzer und wird nicht in Jahren gemessen.
Ritter, Burg, Turnier, *Pyramide => Die Pyramide gehört zum Altertum, die anderen zum Mittelalter.
1805, 1848, 1899, *1914 => 1914 liegt im 20. Jahrhundert, die anderen im 19.`,
    denk: `
Warum endet die Urgeschichte in Ägypten früher als bei uns? => In Ägypten wurde schon um 3000 v. Chr. geschrieben. Bei uns begann das Schreiben erst mit den Römern.
Wie viele Jahre liegen zwischen 50 v. Chr. und 50 n. Chr.? Erkläre, warum das schwierig ist. => 99 Jahre, weil es kein Jahr null gibt. Meistens rechnet man vereinfacht mit 100.
Warum teilen wir die Geschichte in Epochen ein? => So behält man leichter den Überblick. In jeder Epoche haben die Menschen ähnlich gelebt.
Eine Epoche beginnt nie an einem einzigen Tag. Warum? => Veränderungen brauchen Zeit und passieren nicht überall gleichzeitig.`,
    geheim: `
WAS KOMMT NACH DEM MITTELALTER => die Neuzeit
WIE LANGE DAUERT EIN JAHRZEHNT => zehn Jahre
WOMIT ENDET DIE URGESCHICHTE => mit der Erfindung der Schrift`,
    zeit: `
-3300 | um 3300 v. Chr. = Ötzi lebt in den Alpen.
-2550 | um 2550 v. Chr. = Die Cheops-Pyramide wird gebaut.
-44 | 44 v. Chr. = Cäsar wird ermordet.
476 | 476 = Das Weströmische Reich endet.
1492 | 1492 = Kolumbus erreicht Amerika.
1918 | 1918 = Die Republik Österreich entsteht.
1969 | 1969 = Der erste Mensch betritt den Mond.`,
    bild: [{ t: 'Der Zeitstrahl der Epochen', svg: F.epochen, l: ['Urgeschichte', 'Altertum', 'Mittelalter', 'Neuzeit', 'Zeitgeschichte'], f: `
Welche Epoche dauerte am längsten? => die Urgeschichte (über zwei Millionen Jahre)
In welcher Epoche leben wir? => in der Zeitgeschichte (sie gehört zur Neuzeit)` }],
    tun: `
S | Meine Familie im Zeitstrahl | Mein Geburtsjahr; Geburtsjahr eines Elternteils; Geburtsjahr eines Großelternteils; Jahrhundert, in dem Oma oder Opa geboren ist; Das gab es bei ihrer Geburt noch nicht => eigene Angabe; eigene Angabe; eigene Angabe; 20. Jahrhundert; z. B. Handy, Internet
T | Eine Nacht in einer anderen Epoche | Du wachst in einer anderen Epoche auf. Beschreibe, was du siehst, und lass die anderen raten, wo du bist. => mindestens vier Hinweise, die zur Epoche passen ; keine Dinge, die es damals nicht gab
Z | Mein Zeitstrahl | Zeichne einen Zeitstrahl von 3000 v. Chr. bis heute. Trag sechs Ereignisse mit kleinen Bildern ein. => gleiche Abstände für gleiche Zeit ; v. Chr. links, heute rechts ; Epochen in verschiedenen Farben`,
    loes: 'EPOCHE KALENDER SCHRIFT'
  });

  UB.vu({
    id: 'vu-evolution', title: 'Evolution und Charles Darwin', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Stammt der Mensch vom Affen ab? Fast jeder sagt Ja. **Aber stimmt das wirklich?**',
    kann: ['Du kannst erklären, was Charles Darwin herausgefunden hat.', 'Du kannst natürliche und künstliche Selektion unterscheiden.', 'Du kennst wichtige Schritte der Entwicklung des Menschen.'],
    einstieg: 'Schnabel-Spiel: Mit Pinzette, Löffel und Wäscheklammer Körner aufheben. Welcher „Schnabel“ passt zu welchem Futter?',
    mehr: 'Schnabel-Spiel mit Strichliste und Diagramm ; Hunderassen vergleichen: alle stammen vom Wolf ab ; Stammbaum der eigenen Klasse nach Merkmalen',
    info: `
Was ist Evolution? :: Lebewesen **verändern sich** über sehr viele Generationen. So entstehen neue Arten.
Charles Darwin :: Der englische Naturforscher (1809–1882) reiste fünf Jahre mit dem Schiff **Beagle** um die Welt.
Die Finken :: Auf den **Galápagos-Inseln** gibt es Finken mit verschiedenen Schnäbeln. Jeder Schnabel passt zum Futter der Vögel.
Natürliche Selektion :: Wer **besser angepasst** ist, überlebt eher und hat mehr Nachkommen. Die Natur „wählt aus“.
Künstliche Selektion :: Der **Mensch wählt** aus, welche Tiere oder Pflanzen sich vermehren. So sind alle Hunderassen aus dem Wolf entstanden.
Mensch und Affe :: Wir stammen **nicht vom Schimpansen** ab. Wir haben **gemeinsame Vorfahren**, die vor sechs bis sieben Millionen Jahren lebten.
Der Weg zum Menschen :: Zuerst der **aufrechte Gang**, dann Werkzeuge, Feuer, Sprache. Alles begann in **Afrika**.
Der moderne Mensch :: **Homo sapiens** lebt seit etwa 300 000 Jahren. Der **Neandertaler** lebte in Europa und starb vor etwa 40 000 Jahren aus.`,
    satz: `
Die langsame Veränderung der Lebewesen heißt [Evolution].
Charles [Darwin] war ein englischer Naturforscher.
Sein Schiff hieß [Beagle].
Auf den Galápagos-Inseln beobachtete er [Finken].
Ihre [Schnäbel] passen genau zum Futter.
Wer gut an die Umwelt [angepasst] ist, überlebt eher.
Hunde stammen vom [Wolf] ab.
Mensch und Schimpanse haben gemeinsame [Vorfahren].
Die ersten Menschen lebten in [Afrika].
Ein wichtiger Schritt war der aufrechte [Gang].
Der moderne Mensch heißt Homo [sapiens].
Vor etwa 40 000 Jahren starb der [Neandertaler] aus.`,
    wort: `
Evolution = langsame Veränderung der Lebewesen über viele Generationen
Darwin = Naturforscher, der die Entstehung der Arten erklärte
Beagle = Schiff, mit dem Darwin um die Welt reiste
Finken = Vögel auf den Galápagos-Inseln mit verschiedenen Schnäbeln
Anpassung = Merkmal, das beim Überleben in der Umwelt hilft
Selektion = Auslese, entweder durch die Natur oder durch den Menschen
Züchtung = Der Mensch wählt aus, welche Tiere Nachwuchs bekommen
Vorfahre = Lebewesen, von dem spätere abstammen
Art = Gruppe von Lebewesen, die miteinander Nachwuchs haben können
Mutation = kleine zufällige Veränderung im Erbgut
Stammbaum = Zeichnung, die Verwandtschaft zeigt
Neandertaler = Mensch der Eiszeit in Europa, heute ausgestorben
Lucy = berühmtes, über drei Millionen Jahre altes Skelett aus Äthiopien
Fossil = versteinerter Beweis für früheres Leben`,
    rf: `
+ Alle Hunderassen stammen vom Wolf ab.
+ Die ersten Menschen lebten in Afrika.
+ Mensch und Schimpanse haben gemeinsame Vorfahren.
+ Evolution dauert sehr viele Generationen.
+ Fossilien helfen, die Entwicklung der Lebewesen zu verstehen.
+ Neandertaler und moderne Menschen lebten eine Zeit lang gleichzeitig.
- Der Mensch stammt vom Schimpansen ab. => Mensch und Schimpanse haben gemeinsame Vorfahren.
- Ein Tier kann sich in einer Woche an eine neue Umwelt anpassen. => Anpassung durch Evolution dauert sehr viele Generationen.
- Darwin reiste mit dem Schiff Santa María. => Darwin reiste mit dem Schiff Beagle.
- Bei der natürlichen Selektion entscheidet der Mensch. => Bei der natürlichen Selektion überlebt, wer besser an die Umwelt angepasst ist.
- Menschen haben gegen Dinosaurier gekämpft. => Als es Menschen gab, waren die großen Dinosaurier schon lange ausgestorben.
- Der Homo sapiens entstand in Amerika. => Der Homo sapiens entstand in Afrika.`,
    folge: [{ t: 'Warum haben Giraffen einen langen Hals?', w: 'FUTTER', s: `
Vorfahren der Giraffe hatten verschieden lange Hälse.
In der Trockenzeit gibt es unten kaum noch Blätter.
Tiere mit längerem Hals kommen an die hohen Blätter.
Sie überleben eher und bekommen mehr Junge.
Die Jungen erben den langen Hals.
Nach vielen Generationen haben alle einen langen Hals.` }, { t: 'Der Weg zum modernen Menschen', w: 'LUCYS', s: `
Vormenschen wie Lucy gehen aufrecht.
Der Homo habilis stellt einfache Steinwerkzeuge her.
Der Homo erectus nützt das Feuer und verlässt Afrika.
Der Homo sapiens entsteht in Afrika.
Der Homo sapiens besiedelt die ganze Erde.` }],
    sort: [{ t: 'Wer wählt aus: die Natur oder der Mensch?', g: ['natürliche Selektion', 'künstliche Selektion'], k: `
Eisbär im weißen Fell|1
Kaktus speichert Wasser|1
Finken mit passendem Schnabel|1
Stabheuschrecke als Zweig getarnt|1
schnelle Gazellen überleben|1
Dackel|2
Kuh mit sehr viel Milch|2
kernlose Weintrauben|2
große Maiskolben|2
Rennpferd|2` }],
    wer: `
Ich reiste fünf Jahre um die Welt und schrieb ein berühmtes Buch über die Arten. => Darwin
Ich bin der Vorfahre aller Hunde. => Wolf
Ich lebte in der Eiszeit in Europa und bin ausgestorben. => Neandertaler
Ich bin ein über drei Millionen Jahre altes Skelett. => Lucy
Wir haben verschiedene Schnäbel und leben auf Galápagos. => Finken
Ich bin der moderne Mensch. => Homo sapiens`,
    weg: `
Dackel, Pudel, Schäferhund, *Wolf => Der Wolf ist die wilde Stammform, die anderen sind Züchtungen.
Lucy, Neandertaler, Homo erectus, *Dinosaurier => Dinosaurier gehören nicht zu unseren menschlichen Verwandten.
Schimpanse, Gorilla, Orang-Utan, *Lemming => Der Lemming ist ein Nagetier, die anderen sind Menschenaffen.
Feuer, Sprache, Werkzeug, *Flosse => Eine Flosse hat bei der Entwicklung des Menschen keine Rolle gespielt.`,
    denk: `
Jemand sagt: „Der Mensch stammt vom Affen ab.“ Was antwortest du? => Das ist ungenau. Mensch und Menschenaffen haben gemeinsame Vorfahren. Beide haben sich seither weiterentwickelt.
Warum war der aufrechte Gang so wichtig? => Die Hände wurden frei. Man konnte tragen, Werkzeuge benützen und weiter sehen.
Warum sind helle Birkenspanner (Falter) in rußigen Industriegebieten selten geworden? => Auf dunklen Stämmen wurden helle Falter leichter gefressen. Dunkle Falter überlebten und vermehrten sich.
Was unterscheidet Züchtung von Evolution in der Natur? => Bei der Züchtung wählt der Mensch nach seinen Wünschen. In der Natur überlebt, wer besser angepasst ist.`,
    geheim: `
WIE HIESS DARWINS SCHIFF => Beagle
VON WEM STAMMT DER HUND AB => vom Wolf
WO LEBTEN DIE ERSTEN MENSCHEN => in Afrika`,
    zeit: `
-3200000 | vor 3,2 Mio. J. = Lucy geht aufrecht durch Afrika.
-2000000 | vor ca. 2 Mio. J. = Homo habilis macht Steinwerkzeuge.
-300000 | vor 300 000 J. = Homo sapiens entsteht.
-40000 | vor 40 000 J. = Die Neandertaler sterben aus.
1831 | 1831 = Darwin reist mit der Beagle ab.
1859 | 1859 = Darwins Buch über die Arten erscheint.`,
    bild: [{ t: 'Unsere nächsten Verwandten', i: 'Der Stammbaum zeigt: Je später sich zwei Äste trennen, desto näher sind die Lebewesen verwandt. Nummer 5 sind wir.', svg: F.menschenaffen, l: ['Gibbon', 'Orang-Utan', 'Gorilla', 'Schimpanse', 'Mensch'], f: `
Wer ist unser nächster Verwandter? Woran erkennst du das? => Der Schimpanse. Unsere Äste trennen sich als letzte.
Stammt der Mensch vom Gorilla ab? => Nein. Mensch und Gorilla haben einen gemeinsamen Vorfahren.` }],
    tun: `
F | Das Schnabel-Spiel | Pinzette, Löffel, Wäscheklammer, Reis, Nüsse, Gummiringe, Becher | Jede Person nimmt einen „Schnabel“. ; Sammelt 30 Sekunden lang Futter in den Becher. ; Zählt und wechselt dann das Futter. => Jeder „Schnabel“ passt zu einem anderen Futter. Auf Galápagos überlebten die Finken, deren Schnabel zum Futter auf ihrer Insel passte.
I | Gespräch mit Charles Darwin | Du triffst Darwin nach seiner Reise. Schreib vier Fragen und mögliche Antworten auf. => Wohin sind Sie gereist? ; Was ist Ihnen bei den Finken aufgefallen? ; Warum haben Sie so lange gewartet, bis Sie Ihr Buch schrieben? ; Warum waren manche Menschen empört?
C | Vom Wolf zum Hund | Zeichne in vier Bildern, wie aus dem Wolf der Hund wurde. => Wölfe kommen in die Nähe der Menschen ; zutrauliche Tiere bekommen Futter ; Menschen wählen zahme Tiere aus ; verschiedene Rassen entstehen`,
    loes: 'DARWIN MENSCH AFRIKA FINKEN'
  });

  UB.vu({
    id: 'vu-steinzeit', title: 'Steinzeit und Ötzi', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: '1991 finden Wanderer im Eis einen Toten. Er ist über **5 000 Jahre alt**. Wer war dieser Mann, und wie hat er gelebt?',
    kann: ['Du kannst Altsteinzeit und Jungsteinzeit vergleichen.', 'Du kannst erklären, was wir durch Ötzi über das Leben damals wissen.', 'Du kannst beschreiben, wie Menschen mit Feuer und Werkzeugen lebten.'],
    einstieg: 'Bild von Ötzis Ausrüstung zeigen: Wofür brauchte er jedes Ding? Was würdest du heute auf eine Bergtour mitnehmen?',
    mehr: 'Höhlenmalerei mit Kohle und Erdfarben auf Packpapier ; Speckstein bearbeiten ; Lehrausgang: Keltendorf am Kulm oder Archäologiemuseum Schloss Eggenberg',
    info: `
Altsteinzeit :: Menschen waren **Jäger und Sammler**. Sie zogen den Tieren nach und lebten in Zelten, Hütten und unter Felsdächern.
Feuer :: Es gab **Wärme und Licht**, schützte vor Tieren und machte Fleisch weich und haltbar.
Höhlenmalerei :: Vor über 30 000 Jahren malten Menschen **Tiere an Felswände**. Aus dieser Zeit stammt auch die **Venus von Willendorf** aus Niederösterreich.
Jungsteinzeit :: Menschen wurden **sesshaft**: Sie bauten Häuser, säten Getreide und hielten Tiere. Sie erfanden Töpfe und den Webstuhl.
Der Mann aus dem Eis :: Ötzi wurde **1991** in den Ötztaler Alpen gefunden. Er lebte vor rund **5 300 Jahren** und wurde etwa 45 Jahre alt.
Ötzis Ausrüstung :: **Kupferbeil, Bogen, Pfeile, Feuersteindolch**, Fellmütze, Schuhe mit Heu gefüllt
Wie starb er? :: In seiner Schulter steckt eine **Pfeilspitze**. Jemand hat ihn von hinten getroffen.
Was Forscher wissen :: Sie fanden heraus, was er zuletzt aß (Steinbock, Hirsch, Getreide), und dass er **über 60 Tätowierungen** hatte.`,
    satz: `
In der Altsteinzeit lebten die Menschen als Jäger und [Sammler].
Das [Feuer] gab Wärme und Licht.
An Höhlenwände malten sie [Tiere].
In der Jungsteinzeit wurden die Menschen [sesshaft].
Sie wurden Bauern und hielten [Haustiere].
Aus Ton machten sie [Gefäße].
Ötzi wurde im Jahr [1991] gefunden.
Er lag in den Ötztaler [Alpen] im Eis.
Seine wertvollste Waffe war ein Beil aus [Kupfer].
In seiner Schulter steckte eine [Pfeilspitze].
Heute liegt Ötzi im Museum in [Bozen].
Die Venus von [Willendorf] ist eine kleine Figur aus der Altsteinzeit.`,
    wort: `
Altsteinzeit = Zeit der Jäger und Sammler
Jungsteinzeit = Zeit, in der Menschen Bauern wurden
Sammler = suchten Beeren, Nüsse, Pilze und Wurzeln
Nomaden = Menschen, die von Ort zu Ort ziehen
sesshaft = dauerhaft an einem Ort wohnen
Faustkeil = einfaches Werkzeug aus Stein
Feuerstein = harter Stein für Klingen und zum Funkenschlagen
Speer = lange Waffe für die Jagd
Höhlenmalerei = Bilder von Tieren an Felswänden
Kupfer = rötliches Metall, aus dem Ötzis Beil war
Gletscher = Eismasse im Gebirge, darin blieb Ötzi erhalten
Mumie = Toter, dessen Körper erhalten geblieben ist
Bozen = Stadt in Südtirol, hier liegt Ötzi im Museum
Köcher = Tasche für Pfeile
Webstuhl = Gerät, mit dem man Stoffe herstellt`,
    rf: `
+ In der Altsteinzeit zogen die Menschen den Tieren nach.
+ Ötzi trug Schuhe, die mit Heu gefüllt waren.
+ In der Jungsteinzeit bauten die Menschen Getreide an.
+ Die Venus von Willendorf wurde in Österreich gefunden.
+ Ötzi hatte Tätowierungen.
+ Mammuts wurden in der Altsteinzeit gejagt.
- In der Steinzeit lebten die Menschen immer in Höhlen. => Die Menschen lebten auch in Zelten, Hütten und unter Felsdächern.
- Ötzi ist vor 500 Jahren gestorben. => Ötzi ist vor rund 5 300 Jahren gestorben.
- Ötzis Beil war aus Eisen. => Ötzis Beil war aus Kupfer.
- In der Altsteinzeit gab es schon Bauernhöfe. => Bauern gab es erst in der Jungsteinzeit.
- Ötzi ist friedlich eingeschlafen. => Ötzi wurde von einem Pfeil in die Schulter getroffen.
- Steinzeitmenschen aßen nur Fleisch. => Sie aßen auch Beeren, Nüsse, Wurzeln, Pilze und Fische.`,
    folge: [{ t: 'Vom Fund zum Museum: Ötzi', w: 'BERGE', s: `
Zwei Wanderer entdecken einen Toten im Eis.
Man hält ihn zuerst für einen verunglückten Bergsteiger.
Forscher untersuchen das Beil: Der Mann ist sehr alt.
Im Labor werden Knochen, Magen und Kleidung untersucht.
Heute liegt er in einer Kühlkammer im Museum.` }, { t: 'Vom Sammler zum Bauern', w: 'KORNFELD', s: `
Menschen ziehen umher und sammeln wilde Körner.
Körner fallen bei den Hütten auf den Boden.
Im nächsten Jahr wächst dort Getreide.
Die Menschen säen absichtlich Körner aus.
Sie bleiben, um das Feld zu bewachen.
Sie bauen feste Häuser.
Sie halten Schafe, Ziegen und Rinder.
Es entstehen die ersten Dörfer.` }],
    sort: [{ t: 'Altsteinzeit oder Jungsteinzeit?', g: ['Altsteinzeit', 'Jungsteinzeit'], k: `
Mammutjagd|1
Faustkeil|1
Zelt aus Fellen|1
Höhlenmalerei|1
den Tieren nachziehen|1
Getreidefeld|2
Haustiere|2
feste Häuser|2
Tongefäße|2
Webstuhl|2` }],
    wer: `
Ich bin aus Stein, liege gut in der Hand und kann fast alles. => Faustkeil
Man hat mich 1991 im Eis gefunden. => Ötzi
Ich bin nur elf Zentimeter groß und komme aus Niederösterreich. => Venus von Willendorf
Ich mache warm, hell und schrecke Tiere ab. => Feuer
Ich habe lange Stoßzähne und ein dickes Fell. => Mammut
In mir stecken Ötzis Pfeile. => Köcher
Wir ziehen umher und haben kein festes Haus. => Nomaden`,
    weg: `
Speer, Bogen, Faustkeil, *Pflug => Den Pflug gab es erst bei den Bauern, die anderen gehören zur Jagd.
Mammut, Wollnashorn, Höhlenbär, *Huhn => Das Huhn ist kein Tier der Eiszeit in Europa.
Beeren, Nüsse, Wurzeln, *Pommes => Pommes gibt es erst, seit die Kartoffel aus Amerika kam.
Kupferbeil, Bogen, Dolch, *Schwert => Ein Schwert hatte Ötzi nicht, das gab es damals noch nicht.`,
    denk: `
Warum hat sich das Leben durch die Landwirtschaft so stark verändert? => Man musste nicht mehr umherziehen, konnte Vorräte anlegen und größere Dörfer bauen. Es gab neue Berufe.
Woher wissen wir so viel über Ötzi? => Das Eis hat Körper, Kleidung und Werkzeug erhalten. Im Labor konnte man sogar seinen Mageninhalt untersuchen.
War das Leben der Bauern leichter als das der Jäger? => Sie hatten Vorräte und feste Häuser. Dafür mussten sie sehr viel arbeiten, und eine schlechte Ernte bedeutete Hunger.
Ötzis Beil war sehr wertvoll. Was könnte das über ihn verraten? => Vielleicht war er ein wichtiger oder wohlhabender Mann. Sicher wissen wir es nicht.`,
    geheim: `
WORAUS WAR OETZIS BEIL => aus Kupfer
WO LIEGT OETZI HEUTE => in Bozen (im Museum)
WAS JAGTEN DIE MENSCHEN => zum Beispiel Mammuts`,
    zeit: `
-2500000 | vor ca. 2,5 Mio. J. = Menschen machen Werkzeuge aus Stein.
-30000 | vor ca. 30 000 J. = Die Venus von Willendorf entsteht.
-5500 | um 5500 v. Chr. = Die ersten Bauern leben in Österreich.
-3300 | um 3300 v. Chr. = Ötzi lebt.
1908 | 1908 = Die Venus von Willendorf wird gefunden.
1991 | 1991 = Ötzi wird gefunden.`,
    bild: [{ t: 'Ötzis Ausrüstung', svg: F.oetzi, l: ['Kupferbeil', 'Bogen', 'Köcher mit Pfeilen', 'Dolch', 'Fellmütze', 'Schuh'], f: `
Warum war das Beil besonders wertvoll? => Es war aus Kupfer. Metall war damals sehr selten.
Womit waren die Schuhe gefüllt und warum? => mit Heu, damit die Füße warm und trocken blieben` }],
    tun: `
Z | Höhlenmalerei | Stell dir vor, der Rahmen ist eine Höhlenwand. Zeichne eine Jagdszene mit wenigen Strichen, wie die Menschen der Steinzeit. => Tiere von der Seite, einfache Linien ; Farben: Schwarz, Rot, Braun, Gelb ; Menschen als Strichfiguren
T | Ötzis letzter Tag | Schreib aus der Sicht von Ötzi: Warum ist er in den Bergen unterwegs? Wer verfolgt ihn? Was hat er bei sich? => Ich-Form ; Ausrüstung kommt vor ; Ende passt zu den Funden: Pfeil in der Schulter
F | Malen wie in der Steinzeit | Holzkohle, Erde, Ziegelstaub, Ei oder Öl, Packpapier | Zerreibe Kohle, Erde und Ziegel zu Pulver. ; Mische jedes Pulver mit etwas Ei oder Öl. ; Male mit den Fingern ein Tier. => Das Bindemittel (früher Fett oder Eiweiß) klebt die Farbteilchen fest. Darum sind viele Höhlenbilder bis heute zu sehen.`,
    loes: 'FEUER STEIN HÖHLE JAGD'
  });

  UB.vu({
    id: 'vu-kelten', title: 'Hallstatt und die Kelten', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Pose_Selbstbewusst',
    frage: 'Ein kleiner Ort in Oberösterreich hat einer ganzen Epoche den Namen gegeben. **Was war in Hallstatt so wertvoll?**',
    kann: ['Du kannst erklären, warum Salz die Hallstätter reich machte.', 'Du kannst beschreiben, wie die Kelten lebten.', 'Du kennst wichtige Funde aus Bronze- und Eisenzeit in Österreich.'],
    einstieg: 'Ein Stück Speck oder Käse und Salz mitbringen: Wie hat man Essen ohne Kühlschrank haltbar gemacht?',
    mehr: 'Lehrausgang: Keltendorf am Kulm, Kultwagen von Strettweg im Archäologiemuseum Schloss Eggenberg ; Keltisches Muster entwerfen ; Hirsebrei kochen',
    info: `
Bronze und Eisen :: Nach der Steinzeit lernten die Menschen, **Metall** zu verarbeiten: zuerst Kupfer, dann **Bronze** (Kupfer und Zinn), später **Eisen**.
Hallstatt :: In Hallstatt baute man schon in der Bronzezeit **Salz** im Berg ab. Mit Salz kann man Fleisch haltbar machen. Es war so wertvoll wie Gold.
Hallstattzeit :: Etwa **800 bis 450 v. Chr.** Ein Gräberfeld mit über tausend Gräbern zeigt, wie reich manche Menschen waren.
Der Salzberg als Schatz :: Das Salz hat alles erhalten: **Tragsäcke, Kleidung, Seile**, sogar eine Holzstiege, die über 3 000 Jahre alt ist.
Die Kelten :: Ab etwa 450 v. Chr. lebten in Österreich **keltische Stämme**. Sie waren gute Schmiede, Bauern und Händler.
Druiden :: Die **Druiden** waren Priester, Lehrer und Richter der Kelten. Sie schrieben ihr Wissen nicht auf.
Noricum :: So hieß das keltische **Königreich** in den Ostalpen. Sein Eisen war bei den Römern berühmt. Um 15 v. Chr. kam es zu Rom.
Kultwagen von Strettweg :: Ein kleiner Bronzewagen aus der Steiermark, rund **2 600 Jahre** alt. Man fand ihn in einem Grab bei Judenburg.`,
    satz: `
Bronze ist eine Mischung aus Kupfer und [Zinn].
In Hallstatt baute man [Salz] im Berg ab.
Mit Salz konnte man Fleisch [haltbar] machen.
Die Hallstattzeit gehört zur [Eisenzeit].
Im Salzberg blieben sogar [Kleider] erhalten.
Ab etwa 450 v. Chr. lebten in Österreich die [Kelten].
Ihre Priester hießen [Druiden].
Das keltische Königreich in den Ostalpen hieß [Noricum].
Bei den Römern war sein [Eisen] berühmt.
Der Kultwagen von [Strettweg] wurde in der Steiermark gefunden.
Er besteht aus [Bronze].
Um 15 v. Chr. kam Noricum zum Reich der [Römer].`,
    wort: `
Bronze = Metall aus Kupfer und Zinn
Eisen = hartes Metall für Schwerter und Pflüge
Salz = machte Hallstatt reich, damit hält Fleisch länger
Hallstatt = Ort in Oberösterreich, nach dem eine Zeit benannt ist
Kelten = Volk aus vielen Stämmen, lebte in Mitteleuropa
Druide = Priester, Lehrer und Richter der Kelten
Noricum = Königreich in den Ostalpen
Schmied = Handwerker, der Metall bearbeitet
Bergwerk = Stollen, in denen man Salz oder Erz abbaut
Kultwagen = kleiner Bronzewagen aus einem Grab in Strettweg
Hügelgrab = Grab unter einem aufgeschütteten Hügel
Stamm = Gruppe von Familien mit einem Anführer
Hirse = Getreide, aus dem man Brei kochte
Handel = Tausch oder Verkauf von Waren`,
    rf: `
+ Salz war früher sehr wertvoll.
+ Bronze besteht aus Kupfer und Zinn.
+ Die Druiden waren Priester der Kelten.
+ Der Kultwagen von Strettweg stammt aus der Steiermark.
+ Im Salzberg blieb sogar Kleidung erhalten.
+ Die Kelten waren gute Schmiede.
- Hallstatt liegt in Kärnten. => Hallstatt liegt in Oberösterreich.
- Die Kelten hatten einen Kaiser in Wien. => Die Kelten lebten in vielen Stämmen mit eigenen Anführern.
- Die Druiden schrieben alles in Bücher. => Die Druiden gaben ihr Wissen nur mündlich weiter.
- Eisen kannte man schon vor der Bronze. => Zuerst verwendete man Bronze, dann Eisen.
- Der Kultwagen ist so groß wie ein Auto. => Der Kultwagen ist klein, man kann ihn auf einen Tisch stellen.
- In Hallstatt baute man vor allem Gold ab. => In Hallstatt baute man Salz ab.`,
    folge: [{ t: 'Vom Berg zum Tisch: Salz aus Hallstatt', w: 'SALZE', s: `
Bergleute hacken im Stollen Salz aus dem Fels.
Sie tragen es in Säcken aus Fell ins Freie.
Händler bringen das Salz über die Alpen.
Sie tauschen es gegen Schmuck, Bernstein und Wein.
Familien reiben damit Fleisch ein, damit es hält.` }, { t: 'Die Metalle der Reihe nach', w: 'METALL', s: `
Werkzeuge aus Stein
erste Beile aus Kupfer
Kupfer wird mit Zinn gemischt: Bronze
Schwerter und Pflüge aus Eisen
Die Römer kaufen Eisen aus Noricum.
Heute: Stahl für Brücken und Autos` }],
    sort: [{ t: 'Bronzezeit und Hallstattzeit oder Kelten?', g: ['Salzbergbau in Hallstatt', 'Leben der Kelten'], k: `
Tragsack aus Fell|1
Holzstiege im Berg|1
Stollen|1
Kienspan als Licht|1
Gräberfeld|1
Druide|2
Stamm mit Anführer|2
Noricum|2
Goldmünzen prägen|2
Dorf auf dem Berg|2` }],
    wer: `
Ich bin weiß und machte ein ganzes Dorf reich. => Salz
Ich bin Priester und Lehrer, aber ich schreibe nichts auf. => Druide
Ich bin klein, aus Bronze und habe vier Räder. => Kultwagen
Ich war ein Königreich in den Ostalpen. => Noricum
Mit Hammer und Feuer mache ich Schwerter. => Schmied
Ich bin eine Mischung aus Kupfer und Zinn. => Bronze`,
    weg: `
Kupfer, Bronze, Eisen, *Salz => Salz ist kein Metall.
Druide, Schmied, Händler, *Ritter => Ritter gab es erst im Mittelalter.
Hallstatt, Strettweg, Dürrnberg, *Willendorf => Willendorf gehört zur Altsteinzeit, die anderen zur Eisenzeit.
Stollen, Tragsack, Kienspan, *Pyramide => Die Pyramide gehört nach Ägypten, die anderen in den Salzberg.`,
    denk: `
Warum war Salz so wertvoll wie Gold? => Ohne Kühlschrank konnte man Fleisch und Fisch nur mit Salz lange aufbewahren. Salz gab es aber nur an wenigen Orten.
Warum wissen wir über die Kelten so wenig aus eigenen Texten? => Die Druiden schrieben ihr Wissen nicht auf. Vieles wissen wir von Funden oder von den Römern.
Warum sind Funde aus dem Salzberg etwas Besonderes? => Salz schützt vor dem Verfaulen. Darum blieben Holz, Leder und Stoffe erhalten, die sonst längst zerfallen wären.
Welche Vorteile hatte Eisen gegenüber Bronze? => Eisen ist härter und kam häufiger vor. Man konnte bessere Werkzeuge und Pflüge machen.`,
    geheim: `
WAS MACHTE HALLSTATT REICH => Salz
WIE HIESSEN DIE PRIESTER DER KELTEN => Druiden
WORAUS BESTEHT DER KULTWAGEN => aus Bronze`,
    zeit: `
-2200 | um 2200 v. Chr. = Die Bronzezeit beginnt.
-1300 | um 1300 v. Chr. = In Hallstatt wird Salz abgebaut.
-800 | um 800 v. Chr. = Die Hallstattzeit beginnt.
-600 | um 600 v. Chr. = Der Kultwagen kommt ins Grab.
-450 | um 450 v. Chr. = Keltische Zeit in Österreich.
-15 | um 15 v. Chr. = Noricum kommt zu Rom.`,
    tun: `
Z | Keltisches Muster | Kelten liebten verschlungene Linien und Spiralen. Entwirf ein Muster für einen Schild oder ein Schmuckstück. => Kreise und Spiralen ; gleichmäßig wiederholt ; Farben wie Bronze, Rot, Blau
F | Haltbar durch Salz | 2 Apfelscheiben oder Gurkenscheiben, Salz, 2 Teller | Bestreue eine Scheibe dick mit Salz. ; Lass beide Scheiben drei Tage liegen. ; Vergleiche Aussehen und Geruch (nicht essen!). => Salz entzieht der Scheibe das Wasser. Bakterien und Schimmel können kaum wachsen, darum bleibt sie länger haltbar.
T | Ein Tag im Salzberg | Du bist ein Kind in Hallstatt vor 3 000 Jahren und hilfst im Bergwerk. Erzähle von deinem Tag. => dunkler Stollen, Licht vom Kienspan ; Tragsack, Stiege, Salz ; Essen: Brei aus Hirse, Gerste und Bohnen`,
    loes: 'SALZ KELTEN EISEN BRONZE'
  });

  UB.vu({
    id: 'vu-aegypten', title: 'Das alte Ägypten', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Forschen_Fernglas',
    frage: 'Mitten in der Wüste entstand vor 5 000 Jahren ein mächtiges Reich. **Wie war das ohne Regen möglich?**',
    kann: ['Du kannst erklären, warum der Nil für Ägypten lebenswichtig war.', 'Du kannst die Gesellschaft im alten Ägypten beschreiben.', 'Du kannst Merkmale einer Hochkultur nennen.'],
    einstieg: 'Satellitenbild von Ägypten zeigen: ein grünes Band in der Wüste. Was seht ihr, was vermutet ihr?',
    mehr: 'Namen in Hieroglyphen schreiben ; Pyramide aus Karton bauen ; Ägyptische Sammlung im Kunsthistorischen Museum Wien (auch online)',
    info: `
Der Nil :: Jedes Jahr trat der **Nil** über die Ufer und brachte fruchtbaren **Schlamm** auf die Felder. Ohne ihn gäbe es nur Wüste.
Der Pharao :: Er war König und galt als **Sohn der Götter**. Es gab auch Frauen auf dem Thron, zum Beispiel **Hatschepsut** und **Kleopatra**.
Die Gesellschaft :: Ganz oben der Pharao, dann hohe Beamte und Priester, Schreiber, Handwerker, ganz unten die vielen **Bauern**.
Hieroglyphen :: Die Schrift der Ägypter besteht aus **Bildzeichen**. Geschrieben wurde auf Stein und auf **Papyrus**. 1822 gelang Champollion die Entzifferung.
Pyramiden :: Sie sind **Gräber der Pharaonen**. Die größte ist die Cheops-Pyramide in Gizeh, gebaut um 2550 v. Chr.
Mumien :: Die Ägypter glaubten an ein **Leben nach dem Tod**. Darum machten sie den Körper haltbar. Das dauerte etwa 70 Tage.
Götter :: Sie verehrten viele Götter: **Re** (Sonne), **Osiris** (Totenreich), **Anubis** mit dem Schakalkopf
Was ist eine Hochkultur? :: **Schrift, Städte, Gesetze, Beamte**, große Bauwerke, Arbeitsteilung. Andere frühe Hochkulturen: Mesopotamien, China, später Maya und Inka`,
    satz: `
Der wichtigste Fluss Ägyptens ist der [Nil].
Bei der Überschwemmung brachte er fruchtbaren [Schlamm].
Der König von Ägypten hieß [Pharao].
Die meisten Menschen waren [Bauern].
Die Bildzeichen der Ägypter heißen [Hieroglyphen].
Geschrieben wurde auf Stein und auf [Papyrus].
Pyramiden waren [Gräber] der Pharaonen.
Die größte Pyramide steht in [Gizeh].
Die Ägypter glaubten an ein Leben nach dem [Tod].
Einen haltbar gemachten Toten nennt man [Mumie].
Der Gott mit dem Schakalkopf heißt [Anubis].
Die letzte Königin Ägyptens war [Kleopatra].`,
    wort: `
Nil = Fluss, ohne den es Ägypten nicht gäbe
Pharao = König im alten Ägypten
Pyramide = riesiges Grab aus Stein
Hieroglyphen = Schrift aus Bildzeichen
Papyrus = Schreibmaterial aus einer Wasserpflanze
Mumie = haltbar gemachter toter Körper
Schreiber = Beamter, der alles aufzeichnete
Sphinx = Figur mit Löwenkörper und Menschenkopf
Anubis = Gott mit dem Kopf eines Schakals
Osiris = Gott des Totenreichs
Oase = grüner Ort mit Wasser in der Wüste
Kleopatra = letzte Königin von Ägypten
Hatschepsut = Frau, die als Pharao regierte
Sarkophag = verzierter Sarg aus Stein oder Holz
Hochkultur = Gesellschaft mit Schrift, Städten und Beamten`,
    rf: `
+ Die Pyramiden waren Gräber für Pharaonen.
+ Auch Frauen konnten in Ägypten Pharao werden.
+ Schreiber waren angesehene Leute.
+ Der Nil machte die Felder fruchtbar.
+ Katzen waren in Ägypten sehr geschätzt.
+ Papyrus wird aus einer Pflanze hergestellt.
- In Ägypten regnete es jeden Tag. => In Ägypten regnet es fast nie. Das Wasser kam vom Nil.
- Hieroglyphen sind ein Tanz. => Hieroglyphen sind die Bildzeichen der ägyptischen Schrift.
- Die meisten Ägypter waren Priester. => Die meisten Ägypter waren Bauern.
- Die Ägypter glaubten nur an einen Gott. => Die Ägypter verehrten viele Götter.
- Eine Mumie entstand an einem Tag. => Eine Mumie herzustellen dauerte etwa 70 Tage.
- Die Cheops-Pyramide steht in Griechenland. => Die Cheops-Pyramide steht in Gizeh in Ägypten.`,
    folge: [{ t: 'So wurde eine Mumie gemacht', w: 'ANUBIS', s: `
Der Körper wird gewaschen.
Das Gehirn und die inneren Organe werden entfernt.
Der Körper liegt 40 Tage in Salz und trocknet aus.
Er wird mit Öl eingerieben und gefüllt.
Er wird mit langen Leinenbinden umwickelt.
Die Mumie kommt in den Sarkophag.` }, { t: 'Ein Jahr am Nil', w: 'ERNTE', s: `
Im Sommer steigt das Wasser des Nils.
Die Felder werden überschwemmt.
Das Wasser geht zurück, der Schlamm bleibt liegen.
Die Bauern pflügen und säen.
Im Frühling wird das Getreide geerntet.` }],
    sort: [{ t: 'Wer macht was?', g: ['Pharao', 'Schreiber', 'Bauer'], k: `
regiert das Land|1
gilt als Sohn der Götter|1
befiehlt den Bau der Pyramide|1
führt das Heer an|1
zählt die Säcke Getreide|2
schreibt auf Papyrus|2
berechnet die Steuern|2
kann Hieroglyphen lesen|2
pflügt das Feld|3
erntet das Korn|3
gräbt Kanäle|3
hilft beim Bau der Pyramide|3` }],
    wer: `
Ohne mich wäre Ägypten nur Wüste. => Nil
Ich trage eine Doppelkrone und regiere das Land. => Pharao
Ich habe einen Löwenkörper und einen Menschenkopf. => Sphinx
Ich bin eingewickelt und über 3 000 Jahre alt. => Mumie
Ich bin aus Stein, dreieckig von der Seite und ein Grab. => Pyramide
Aus mir macht man ein Schreibblatt. => Papyrus
Ich war die letzte Königin und kannte Cäsar. => Kleopatra`,
    weg: `
Anubis, Osiris, Re, *Cäsar => Cäsar war ein römischer Feldherr, die anderen sind ägyptische Götter.
Pyramide, Sphinx, Tempel, *Ritterburg => Die Ritterburg gehört ins Mittelalter.
Schrift, Städte, Beamte, *Internet => Das Internet ist kein Merkmal früher Hochkulturen.
Papyrus, Hieroglyphen, Schreiber, *Mumie => Die Mumie hat nichts mit der Schrift zu tun.`,
    denk: `
Der Geschichtsschreiber Herodot nannte Ägypten „ein Geschenk des Nils“. Was meinte er? => Der Nil brachte Wasser und fruchtbaren Schlamm. Ohne ihn hätte es keine Ernten, keine Städte und keine Hochkultur gegeben.
Warum waren Schreiber so angesehen? => Nur wenige konnten lesen und schreiben. Der Pharao brauchte sie für Steuern, Gesetze und Bauwerke.
Warum bekamen Tote Essen, Schmuck und Möbel mit ins Grab? => Die Ägypter glaubten, dass man all das nach dem Tod weiter braucht.
Kleopatra und Hatschepsut regierten als Frauen. Warum war das besonders? => Meistens regierten Männer. Ägyptische Frauen hatten aber mehr Rechte als Frauen in vielen anderen alten Kulturen.`,
    geheim: `
WER REGIERTE IN AEGYPTEN => der Pharao
WORAUF SCHRIEB MAN => auf Papyrus (und Stein)
WAS BRACHTE DER NIL => fruchtbaren Schlamm`,
    zeit: `
-3000 | um 3000 v. Chr. = Ägypten wird ein gemeinsames Reich.
-2550 | um 2550 v. Chr. = Die Cheops-Pyramide wird gebaut.
-1470 | um 1470 v. Chr. = Hatschepsut regiert.
-1325 | um 1325 v. Chr. = Tutanchamun stirbt.
-30 | 30 v. Chr. = Kleopatra stirbt, Ägypten wird römisch.
1822 | 1822 = Hieroglyphen werden entziffert.
1922 | 1922 = Das Grab des Tutanchamun wird entdeckt.`,
    bild: [{ t: 'Die Gesellschaft im alten Ägypten', svg: () => F.pyramide(5, COL), l: ['Pharao', 'hohe Beamte und Priester', 'Schreiber', 'Handwerker und Händler', 'Bauern'], f: `
Welche Gruppe war am größten? => die Bauern
Warum zeichnet man die Gesellschaft als Pyramide? => Oben sind wenige Mächtige, unten sehr viele Menschen mit wenig Macht.` }],
    tun: `
T | Tagebuch eines Schreibers | Du bist Schreiber beim Bau der Cheops-Pyramide. Schreib einen Tagebucheintrag: Was hast du heute gezählt, gesehen, geschrieben? => Papyrus, Hieroglyphen, Getreide, Steinblöcke kommen vor ; Hitze, Nil, viele Arbeiter
C | Von der Überschwemmung zur Ernte | Zeichne in vier Bildern, was ein Bauer am Nil in einem Jahr macht. => Überschwemmung ; Schlamm bleibt liegen ; pflügen und säen ; ernten, Abgabe an den Schreiber
S | Eine frühe Hochkultur (zum Beispiel Mesopotamien, China, Maya, Inka) | Name; Land heute; Fluss oder Lage; Schrift; Bauwerke; Was wir ihr verdanken => z. B. Mesopotamien; Irak; Euphrat und Tigris; Keilschrift; Stufentempel (Zikkurat); z. B. Rad, Kalender, Gesetze`,
    loes: 'PHARAO WÜSTE TEMPEL MUMIE'
  });

  UB.vu({
    id: 'vu-skelett', title: 'Skelett, Muskeln und Gelenke', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Jubeln_Sprung',
    frage: 'Ohne Knochen wärst du ein Häufchen auf dem Boden. Ohne Muskeln könntest du dich nicht bewegen. **Wie arbeiten beide zusammen?**',
    kann: ['Du kannst wichtige Knochen benennen.', 'Du kannst erklären, wie Muskeln und Gelenke zusammenarbeiten.', 'Du weißt, wie du deinen Rücken gesund hältst.'],
    einstieg: 'Unterarm mit einem Lineal „schienen“: Versuche, ohne Ellbogen zu essen. Wozu brauchen wir Gelenke?',
    mehr: 'Schultaschen wiegen: höchstens etwa ein Zehntel des Körpergewichts ; Handmodell aus Karton und Schnur bauen ; Rückenübungen mit dem Sportunterricht verbinden',
    info: `
Das Skelett :: Ein erwachsener Mensch hat etwa **206 Knochen**. Babys haben mehr, viele wachsen später zusammen.
Aufgaben :: Das Skelett **stützt** den Körper, **schützt** die Organe und macht mit den Muskeln **Bewegung** möglich.
Wirbelsäule :: Sie besteht aus vielen **Wirbeln** und ist wie ein doppeltes S gebogen. **Bandscheiben** dämpfen Stöße.
Gelenke :: Sie verbinden Knochen beweglich. **Kugelgelenk**: Schulter, Hüfte. **Scharniergelenk**: Ellbogen, Knie. **Sattelgelenk**: Daumen
Muskeln :: Wir haben über **600 Muskeln**. Ein Muskel kann nur **ziehen**, nicht drücken. Darum arbeiten Muskeln paarweise.
Beuger und Strecker :: Der **Bizeps** beugt den Arm, der **Trizeps** streckt ihn. Zieht der eine sich zusammen, wird der andere gedehnt.
Sehnen und Bänder :: **Sehnen** verbinden Muskeln mit Knochen, **Bänder** halten Gelenke zusammen.
Gesunder Rücken :: Aufrecht sitzen, oft bewegen, Lasten **aus den Knien** heben, Schultasche mit beiden Trägern`,
    satz: `
Ein erwachsener Mensch hat etwa [206] Knochen.
Das Gehirn wird vom [Schädel] geschützt.
Herz und Lunge liegen geschützt hinter den [Rippen].
Die Wirbelsäule besteht aus vielen [Wirbeln].
Zwischen den Wirbeln liegen die [Bandscheiben].
Bewegliche Verbindungen zwischen Knochen heißen [Gelenke].
Die Schulter hat ein [Kugelgelenk].
Im Knie ist ein [Scharniergelenk].
Der Bizeps [beugt] den Arm.
Der [Trizeps] streckt den Arm.
Muskeln sind durch [Sehnen] mit den Knochen verbunden.
Schwere Lasten hebt man aus den [Knien].`,
    wort: `
Skelett = alle Knochen des Körpers zusammen
Schädel = schützt das Gehirn
Rippen = schützen Herz und Lunge
Wirbelsäule = stützt den Körper und schützt das Rückenmark
Bandscheibe = Polster zwischen zwei Wirbeln
Becken = verbindet die Wirbelsäule mit den Beinen
Gelenk = bewegliche Verbindung zwischen Knochen
Kugelgelenk = in Schulter und Hüfte, in alle Richtungen beweglich
Scharniergelenk = bewegt sich wie eine Tür, z. B. im Knie
Bizeps = Muskel, der den Arm beugt
Trizeps = Muskel, der den Arm streckt
Sehne = verbindet Muskel und Knochen
Knorpel = glatte Schicht, die Knochen im Gelenk schützt
Elle = Unterarmknochen auf der Seite des kleinen Fingers
Speiche = Unterarmknochen auf der Daumenseite`,
    rf: `
+ Muskeln können nur ziehen, nicht drücken.
+ Babys haben mehr Knochen als Erwachsene.
+ Der Oberschenkelknochen ist der längste Knochen.
+ Im Ohr liegt der kleinste Knochen.
+ Bewegung macht Knochen und Muskeln stärker.
+ Das Hüftgelenk ist ein Kugelgelenk.
- Der Ellbogen ist ein Kugelgelenk. => Der Ellbogen ist (vor allem) ein Scharniergelenk.
- Knochen sind tot wie Stein. => Knochen leben, sie wachsen und können nach einem Bruch wieder heilen.
- Schwere Dinge hebt man am besten mit rundem Rücken. => Schwere Dinge hebt man mit geradem Rücken aus den Knien.
- Sehnen verbinden Knochen mit der Haut. => Sehnen verbinden Muskeln mit Knochen.
- Der Trizeps beugt den Arm. => Der Trizeps streckt den Arm, der Bizeps beugt ihn.
- Die Rippen schützen das Gehirn. => Die Rippen schützen Herz und Lunge.`,
    folge: [{ t: 'So beugst du den Arm', w: 'MUSKEL', s: `
Du willst den Arm beugen, das Gehirn schickt einen Befehl.
Der Befehl läuft durch die Nerven zum Bizeps.
Der Bizeps zieht sich zusammen und wird dick.
Die Sehne zieht am Unterarm.
Das Ellbogengelenk bewegt sich.
Der Trizeps wird dabei gedehnt.` }, { t: 'So heilt ein gebrochener Knochen', w: 'GIPSE', s: `
Der Knochen bricht, es bildet sich ein Bluterguss.
Die Ärztin legt einen Gips an.
Weiches Gewebe verbindet die Bruchstellen.
Kalk lagert sich ein, die Stelle wird fest.
Der Gips kommt weg, die Muskeln werden trainiert.` }],
    sort: [{ t: 'Welches Gelenk?', g: ['Kugelgelenk', 'Scharniergelenk'], k: `
Schulter|1
Hüfte|1
dreht in alle Richtungen|1
Arm kreisen|1
Knie|2
Ellbogen|2
bewegt sich wie eine Tür|2
Fingergelenk (Mitte)|2` }, { t: 'Knochen, Muskel oder Gelenk?', g: ['Knochen', 'Muskel', 'Gelenk'], k: `
Elle|1
Schienbein|1
Schlüsselbein|1
Rippe|1
Bizeps|2
Trizeps|2
Herz|2
Wadenmuskel|2
Knie|3
Ellbogen|3
Schulter|3
Hüfte|3` }],
    wer: `
Ich bin der längste Knochen in deinem Körper. => Oberschenkelknochen
Ich schütze dein Gehirn wie ein Helm. => Schädel
Ich beuge deinen Arm und werde dabei dick. => Bizeps
Ich bin ein Polster zwischen zwei Wirbeln. => Bandscheibe
Ich lasse deine Schulter in alle Richtungen kreisen. => Kugelgelenk
Wir sind zwölf Paare und schützen Herz und Lunge. => Rippen
Ich verbinde Muskel und Knochen. => Sehne`,
    weg: `
Elle, Speiche, Oberarmknochen, *Schienbein => Das Schienbein ist im Bein, die anderen sind im Arm.
Bizeps, Trizeps, Wadenmuskel, *Rippe => Die Rippe ist ein Knochen, die anderen sind Muskeln.
Knie, Hüfte, Ellbogen, *Wirbel => Der Wirbel ist ein Knochen, die anderen sind Gelenke.
stützen, schützen, bewegen, *verdauen => Verdauen ist keine Aufgabe des Skeletts.`,
    denk: `
Warum brauchen wir für den Arm zwei Muskeln? => Ein Muskel kann nur ziehen. Der Bizeps beugt den Arm, zum Strecken braucht es den Trizeps als Gegenspieler.
Warum ist die Wirbelsäule nicht gerade wie ein Stock? => Durch die S-Form und die Bandscheiben federt sie Stöße ab, zum Beispiel beim Springen.
Du trägst deine Schultasche nur auf einer Schulter. Was ist daran schlecht? => Der Rücken wird einseitig belastet, die Wirbelsäule verkrümmt sich. Besser sind beide Träger.
Astronauten verlieren im Weltall Muskeln und Knochenmasse. Warum? => In der Schwerelosigkeit werden sie kaum belastet. Was nicht gebraucht wird, baut der Körper ab.`,
    geheim: `
WAS SCHUETZT DAS GEHIRN => der Schädel
WELCHER MUSKEL BEUGT DEN ARM => der Bizeps
WO IST EIN KUGELGELENK => in Schulter und Hüfte`,
    bild: [{ t: 'Das Skelett', svg: F.skelett, l: ['Schädel', 'Rippen', 'Wirbelsäule', 'Oberarmknochen', 'Elle und Speiche', 'Becken', 'Oberschenkelknochen', 'Kniescheibe', 'Schienbein und Wadenbein'], f: `
Welche Knochen schützen wichtige Organe? => Schädel (Gehirn), Rippen (Herz, Lunge), Wirbelsäule (Rückenmark)
Wo sind im Unterarm zwei Knochen? Wozu? => Elle und Speiche. So können wir die Hand drehen.` }, { t: 'So bewegt sich der Arm', svg: F.arm, l: ['Bizeps (Beuger)', 'Trizeps (Strecker)', 'Ellbogengelenk', 'Unterarm', 'Sehne'], f: `
Was macht der Trizeps, wenn der Bizeps sich zusammenzieht? => Er wird gedehnt.
Welcher Muskel arbeitet, wenn du den Arm streckst? => der Trizeps` }],
    tun: `
F | Spüre deine Muskeln | dein Arm, ein schweres Buch, Maßband | Halte das Buch mit gebeugtem Arm und taste Bizeps und Trizeps. ; Drücke dann mit der Hand von oben auf den Tisch und taste noch einmal. ; Miss den Oberarm locker und angespannt. => Beim Beugen wird der Bizeps hart und dick, beim Drücken nach unten der Trizeps. Angespannte Muskeln sind kürzer und dicker.
C | Richtig heben und tragen | Zeichne vier Bilder: zweimal falsch, zweimal richtig. Es geht um Heben, Tragen, Sitzen und die Schultasche. => falsch: runder Rücken, eine Schulter ; richtig: aus den Knien, Rücken gerade, beide Träger
T | Ein Tag ohne Gelenke | Du wachst auf und hast keine Gelenke mehr. Erzähle von deinem Morgen. => Aufstehen, Anziehen, Zähneputzen, Frühstück ; mindestens vier Gelenke werden genannt`,
    loes: 'KNOCHEN MUSKEL GELENK'
  });
})();
