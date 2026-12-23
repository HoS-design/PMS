/* VU 1. Klasse – Leben und Wirtschaften (Epoche 2) und Epoche 3: Wo und wie Menschen und Tiere leben */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-geld', title: 'Mit Geld umgehen', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Mathe_Taschenrechner',
    frage: 'Du bekommst 20 Euro Taschengeld, und am Zehnten ist nichts mehr da. **Wohin ist das Geld verschwunden?**',
    kann: ['Du kannst Einnahmen und Ausgaben aufschreiben und vergleichen.', 'Du kannst erklären, wie Schulden entstehen und wie man spart.', 'Du weißt, worauf du beim Einkaufen im Internet achten musst.'],
    einstieg: 'Drei Umschläge mit „muss sein“, „wäre schön“, „brauche ich nicht“: Begriffe wie Miete, Handyhülle, Brot zuordnen und diskutieren.',
    mehr: 'Einen Monat lang ein Taschengeld-Heft führen ; Preise vergleichen: Markenware und Eigenmarke ; Besuch bei der Bank',
    info: `
Wozu Geld? :: Früher tauschte man **Ware gegen Ware**. Mit Geld kann man leichter kaufen, sparen und Preise vergleichen.
Einnahmen und Ausgaben :: **Einnahmen** kommen herein (Lohn, Taschengeld), **Ausgaben** gehen hinaus (Miete, Essen, Handy).
Fixe Kosten :: Sie kommen **jeden Monat** gleich: Miete, Strom, Versicherung, Handyvertrag. **Variable Kosten** ändern sich: Kleidung, Kino.
Brauchen oder wollen? :: **Bedürfnisse** sind zum Leben nötig: Essen, Wohnen, Kleidung. **Wünsche** sind schön, aber nicht nötig.
Sparen :: Wer regelmäßig etwas zur Seite legt, hat etwas für **Notfälle** und größere Wünsche.
Schulden :: Wer mehr ausgibt, als er hat, macht **Schulden**. Für einen Kredit zahlt man zusätzlich **Zinsen**.
Online einkaufen :: Seriöse Seiten nennen **Name und Adresse** (Impressum). Vorsicht bei sehr billigen Angeboten. Meistens kann man in der EU **14 Tage** lang zurücktreten.
Kostenfallen :: **In-App-Käufe**, Abos, die sich verlängern, „nur noch heute“. Kinder brauchen für Käufe das **Okay der Eltern**.`,
    satz: `
Geld, das du bekommst, nennt man [Einnahmen].
Geld, das du ausgibst, nennt man [Ausgaben].
Miete und Strom sind [fixe] Kosten.
Wer mehr ausgibt, als er hat, macht [Schulden].
Für einen Kredit bezahlt man zusätzlich [Zinsen].
Essen und Wohnen sind [Bedürfnisse].
Ein neues Computerspiel ist ein [Wunsch].
Für größere Anschaffungen kann man [sparen].
Eine seriöse Website hat ein [Impressum].
Bei Online-Käufen in der EU kann man meistens [14] Tage lang zurücktreten.
Käufe in Spielen am Handy heißen [In-App-Käufe].
Mit einem [Haushaltsbuch] behält man den Überblick.`,
    wort: `
Einnahmen = Geld, das hereinkommt
Ausgaben = Geld, das hinausgeht
Taschengeld = kleiner Betrag, den Kinder regelmäßig bekommen
Lohn = Geld für geleistete Arbeit
Schulden = Geld, das man jemandem zurückzahlen muss
Kredit = geliehenes Geld von der Bank
Zinsen = Preis, den man für geliehenes Geld zahlt
Sparen = Geld zur Seite legen
Konto = hier verwaltet die Bank dein Geld
Miete = Geld, das man jeden Monat für die Wohnung zahlt
Bedürfnis = etwas, das man zum Leben braucht
Impressum = Angabe auf der Website, wer dahintersteht
Abo = Vertrag, bei dem man immer wieder zahlt
Rabatt = Preisnachlass
Rechnung = zeigt, was man gekauft hat und bezahlen muss`,
    rf: `
+ Miete und Strom sind fixe Kosten.
+ Für einen Kredit muss man Zinsen zahlen.
+ In einem Haushaltsbuch schreibt man Einnahmen und Ausgaben auf.
+ Essen ist ein Bedürfnis.
+ Auch kostenlose Apps können Geld kosten, wenn man darin einkauft.
+ Ein Preisvergleich hilft beim Sparen.
- Schulden muss man nicht zurückzahlen. => Schulden muss man zurückzahlen, meistens mit Zinsen.
- Ein sehr billiges Angebot im Internet ist immer gut. => Sehr billige Angebote können ein Betrug sein. Man muss die Website prüfen.
- Kinder dürfen im Internet alles ohne Erlaubnis kaufen. => Kinder brauchen für Käufe die Zustimmung der Eltern.
- Ein Abo zahlt man nur ein einziges Mal. => Ein Abo zahlt man regelmäßig, bis man es kündigt.
- Die neuesten Markenschuhe sind ein Bedürfnis. => Die neuesten Markenschuhe sind ein Wunsch. Schuhe an sich sind ein Bedürfnis.`,
    folge: [{ t: 'So sparst du für einen Wunsch', w: 'SPAREN', s: `
Schreib auf, was du dir wünschst und was es kostet.
Schreib einen Monat lang alle Ausgaben auf.
Such Ausgaben, auf die du verzichten kannst.
Leg jeden Monat gleich am Anfang einen Betrag weg.
Vergleiche die Preise in mehreren Geschäften.
Kauf erst, wenn du genug gespart hast.` }, { t: 'Sicher online einkaufen', w: 'KAUFE', s: `
Frag deine Eltern, ob du bestellen darfst.
Prüfe die Website: Gibt es ein Impressum mit Adresse?
Vergleiche den Preis und die Versandkosten.
Bezahle sicher, zum Beispiel auf Rechnung.
Heb die Bestätigung auf, bis alles passt.` }],
    sort: [{ t: 'Bedürfnis oder Wunsch?', g: ['Bedürfnis', 'Wunsch'], k: `
Trinkwasser|1
Wohnung|1
warme Jacke|1
Brot|1
Medikamente|1
Spielkonsole|2
Kinobesuch|2
Markenkappe|2
Süßigkeiten|2
Handyhülle mit Glitzer|2` }, { t: 'Fixe oder variable Kosten?', g: ['fixe Kosten', 'variable Kosten'], k: `
Miete|1
Handyvertrag|1
Versicherung|1
Internet|1
Streaming-Abo|1
Kleidung|2
Eis essen|2
Geschenke|2
Kino|2
Ausflug|2` }],
    wer: `
Mich zahlt man jeden Monat für die Wohnung. => Miete
Ich mache geliehenes Geld teurer. => Zinsen
Du bekommst mich für deine Arbeit. => Lohn
Ich laufe weiter, bis du mich kündigst. => Abo
Auf mir steht, was du bezahlen musst. => Rechnung
Ich verrate, wer hinter einer Website steckt. => Impressum`,
    weg: `
Miete, Strom, Versicherung, *Kinobesuch => Der Kinobesuch gehört nicht zu den fixen Kosten.
Lohn, Taschengeld, Geburtstagsgeld, *Miete => Die Miete ist eine Ausgabe, die anderen sind Einnahmen.
Brot, Wasser, Kleidung, *Computerspiel => Das Computerspiel ist ein Wunsch, die anderen sind Bedürfnisse.
Sparbuch, Sparschwein, Konto, *Kredit => Ein Kredit ist geliehenes Geld, mit den anderen kann man sparen.`,
    denk: `
Warum stehen an der Kassa oft Süßigkeiten? => Beim Warten greifen viele Menschen spontan zu. So verkauft das Geschäft mehr.
Dein Freund will sich 30 Euro ausborgen. Worauf achtest du? => Kann ich es mir leisten? Wann bekomme ich es zurück? Am besten schreibt man es auf.
„Jetzt kaufen, später zahlen“: Warum ist das gefährlich? => Man verliert leicht den Überblick. Die Raten kommen jeden Monat, und es entstehen Schulden und Zinsen.
Ein Spiel ist gratis, aber man kann Münzen kaufen. Wie verdient die Firma Geld? => Viele Spieler kaufen kleine Beträge, um schneller weiterzukommen. Zusammen ist das sehr viel Geld.`,
    geheim: `
WAS KOSTET GELIEHENES GELD => Zinsen
WAS ZAHLT MAN FUER DIE WOHNUNG => Miete
WAS BEKOMMT MAN FUER ARBEIT => Lohn`,
    daten: [{ t: 'Das Haushaltsbuch von Lena', i: 'Das ist Lenas Mai. Rechne und beantworte die Fragen.', h: () => T(['Datum', 'Was?', 'Einnahme', 'Ausgabe'], [['1. 5.', 'Taschengeld', '20 €', '–'], ['3. 5.', 'Eis', '–', '3 €'], ['8. 5.', 'Zeitschrift', '–', '4 €'], ['12. 5.', 'Geld von Oma', '10 €', '–'], ['15. 5.', 'Kino', '–', '9 €'], ['22. 5.', 'Geschenk für Mia', '–', '6 €']]), q: `
Wie viel hat Lena insgesamt eingenommen? => 30 € (20 € + 10 €)
Wie viel hat sie ausgegeben? => 22 € (3 € + 4 € + 9 € + 6 €)
Wie viel bleibt am Monatsende übrig? => 8 €
Lena spart auf ein Buch um 24 €. Wie viele Monate braucht sie, wenn immer 8 € übrig bleiben? => 3 Monate
Auf welche Ausgabe könnte sie am leichtesten verzichten? Begründe. => eigene Antwort, z. B. Eis oder Zeitschrift, weil sie nicht nötig sind` }],
    tun: `
S | Mein Taschengeld-Plan | So viel bekomme ich im Monat; Das gebe ich fix aus; Das gebe ich manchmal aus; So viel möchte ich sparen; Dafür spare ich; So lange dauert es => eigene Angabe; z. B. Handy; z. B. Jause, Kino; eigene Angabe; eigener Wunsch; Preis geteilt durch Sparbetrag
C | In der Kostenfalle | Zeichne einen Comic: Jemand tappt in eine Kostenfalle im Handyspiel oder im Internet. Wie geht es gut aus? => Lockangebot ; Klick ohne Nachdenken ; Rechnung kommt ; mit Eltern reden, kündigen, Sperre einrichten
D | Kinder sollen Taschengeld nur für gute Noten bekommen. | es spornt zum Lernen an; Leistung wird belohnt => Kinder sollen den Umgang mit Geld lernen, egal mit welchen Noten; Lernen soll man für sich selbst; Schwächere wären doppelt bestraft`,
    loes: 'SPAREN KONTO EURO KREDIT'
  });

  UB.vu({
    id: 'vu-recycling', title: 'Müll trennen und Recycling', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Lob_Checkliste',
    frage: 'Aus alten Plastikflaschen kann ein Pullover werden. **Wie bekommt Müll ein zweites Leben?**',
    kann: ['Du kannst Abfall richtig trennen.', 'Du kannst erklären, was Recycling ist.', 'Du kennst Möglichkeiten, Müll zu vermeiden.'],
    einstieg: 'Den Papierkorb der Klasse auf Zeitungspapier ausleeren: Was gehört hier gar nicht hinein?',
    mehr: 'Eine Woche lang Müll der Klasse wiegen ; aus Abfall etwas Neues basteln (Upcycling) ; Besuch im Altstoffsammelzentrum',
    info: `
Müll vermeiden :: Der beste Müll ist der, der **gar nicht entsteht**: Trinkflasche, Jausenbox, reparieren, ausborgen.
Richtig trennen :: **Papier, Glas** (weiß und bunt getrennt), **Verpackungen aus Plastik und Metall**, **Bioabfall**, Restmüll
Gelber Sack, gelbe Tonne :: Seit 2025 kommen in ganz Österreich **Plastik- und Metallverpackungen** zusammen hinein.
Pfand :: Für Einweg-Plastikflaschen und Dosen zahlt man seit 2025 **25 Cent Pfand**. Man bekommt es beim Zurückbringen wieder.
Recycling :: Aus Abfall werden neue **Rohstoffe**: aus Altpapier neues Papier, aus Altglas neue Flaschen, aus Altmetall neuer Stahl.
Warum lohnt es sich? :: Recycling spart **Energie, Wasser und Rohstoffe**. Glas und Metall kann man fast beliebig oft wiederverwerten.
Problemstoffe :: **Batterien, Farben, Medikamente, Elektrogeräte** gehören nie in den Restmüll. Sie enthalten Giftstoffe und können brennen.
Müll in der Natur :: Eine Plastikflasche braucht **Hunderte Jahre**, bis sie zerfällt. Tiere verletzen sich oder fressen Plastikteile.`,
    satz: `
Alte Zeitungen gehören zum [Altpapier].
Weißes und buntes [Glas] sammelt man getrennt.
Plastikverpackungen gehören in den Gelben [Sack].
Apfelreste kommen in den [Biomüll].
Leere Batterien sind ein [Problemstoff].
Aus Abfall neue Rohstoffe zu machen heißt [Recycling].
Auf Einwegflaschen und Dosen gibt es 25 Cent [Pfand].
Am besten ist es, Müll zu [vermeiden].
Eine eigene [Trinkflasche] spart viel Plastik.
Recycling spart Rohstoffe und [Energie].
Eine Plastikflasche braucht in der Natur Hunderte [Jahre], bis sie zerfällt.
Aus Altglas werden neue [Flaschen].`,
    wort: `
Recycling = aus Abfall werden neue Rohstoffe
Rohstoff = Material aus der Natur, z. B. Holz, Erdöl, Erz
Altpapier = Zeitungen, Hefte und Kartons
Altglas = leere Flaschen und Gläser
Biomüll = Obstreste, Gemüseschalen, Laub
Restmüll = alles, was man nicht wiederverwerten kann
Pfand = Geld, das man beim Zurückbringen wiederbekommt
Mehrweg = Flaschen, die gewaschen und neu gefüllt werden
Einweg = wird nur ein einziges Mal benützt
Problemstoff = gefährlicher Abfall wie Batterien und Farben
Kompost = Erde, die aus Pflanzenresten entsteht
Mikroplastik = winzige Kunststoffteilchen im Wasser und im Boden
Upcycling = aus alten Dingen etwas Schönes, Neues machen
Deponie = Ort, an dem Abfall gelagert wird
Verpackung = Hülle, in der wir Waren kaufen`,
    rf: `
+ Der beste Müll ist der, der gar nicht entsteht.
+ Batterien sind Problemstoffe.
+ Aus Altglas kann man neue Flaschen machen.
+ Weißglas und Buntglas werden getrennt gesammelt.
+ Im Biomüll entsteht Kompost.
+ Mehrwegflaschen werden gewaschen und neu gefüllt.
- Alte Handys gehören in den Restmüll. => Alte Handys gibt man beim Händler oder im Altstoffsammelzentrum ab.
- Eine Plastikflasche ist nach einem Jahr verrottet. => Eine Plastikflasche braucht Hunderte Jahre, bis sie zerfällt.
- Fettige Pizzakartons gehören zum Altpapier. => Stark verschmutzte Pizzakartons gehören in den Restmüll.
- Medikamente soll man in die Toilette werfen. => Alte Medikamente bringt man zur Problemstoffsammlung oder in die Apotheke.
- Recycling verbraucht mehr Rohstoffe als neue Herstellung. => Recycling spart Rohstoffe und Energie.`,
    folge: [{ t: 'Aus Altpapier wird neues Papier', w: 'PAPIER', s: `
Du wirfst die Zeitung in die Altpapiertonne.
Die Müllabfuhr bringt das Papier in die Papierfabrik.
Dort wird es in Wasser zu Brei aufgelöst.
Druckfarbe und Klammern werden entfernt.
Der Brei wird auf ein Sieb gestrichen und getrocknet.
Das neue Papier wird zu Heften geschnitten.` }, { t: 'Der Weg einer Pfandflasche', w: 'DOSEN', s: `
Du kaufst eine Flasche und zahlst 25 Cent Pfand.
Du trinkst sie aus und zerdrückst sie nicht.
Du gibst sie im Geschäft am Automaten zurück.
Du bekommst 25 Cent zurück.
Aus dem Kunststoff wird eine neue Flasche.` }],
    sort: [{ t: 'Wohin gehört es?', g: ['Altpapier', 'Gelber Sack', 'Biomüll', 'Problemstoffe'], k: `
Zeitung|1
altes Heft|1
Karton|1
Prospekt|1
Joghurtbecher|2
Konservendose|2
Plastikfolie|2
Shampooflasche|2
Apfelbutzen|3
Eierschalen|3
Kaffeesud|3
Laub|3
Batterie|4
Lackdose mit Farbe|4
alte Medikamente|4
Energiesparlampe|4` }],
    wer: `
Aus mir wird Erde für den Garten. => Biomüll
Ich bin klein, voller Energie und giftig. Wirf mich nie in den Restmüll! => Batterie
Aus mir werden neue Hefte. => Altpapier
Mich bekommst du zurück, wenn du die Flasche bringst. => Pfand
Ich werde gewaschen und wieder gefüllt. => Mehrwegflasche
Ich bin so klein, dass du mich nicht siehst, und schwimme im Meer. => Mikroplastik`,
    weg: `
Zeitung, Karton, Heft, *Joghurtbecher => Der Joghurtbecher ist eine Plastikverpackung, die anderen sind Altpapier.
Apfelbutzen, Laub, Eierschale, *Plastiksackerl => Ein Plastiksackerl verrottet nicht im Biomüll.
Batterie, Farbe, Medikament, *Glasflasche => Die Glasflasche ist kein Problemstoff.
Trinkflasche, Jausenbox, Stofftasche, *Alufolie => Alufolie wird nur einmal verwendet, die anderen immer wieder.`,
    denk: `
Warum ist Vermeiden besser als Recyceln? => Auch Recycling braucht Energie, Transport und Wasser. Was nicht entsteht, muss man nicht verarbeiten.
Warum gibt es Pfand auf Flaschen und Dosen? => So bringen mehr Menschen sie zurück. Weniger landet in der Natur, und man kann das Material wiederverwenden.
Was könnte eure Klasse tun, damit weniger Müll entsteht? => z. B. Jausenboxen, Trinkflaschen, beidseitig schreiben, Trennkübel mit Beschriftung
Warum ist Plastik im Meer gefährlich, auch wenn wir weit weg wohnen? => Flüsse tragen Müll ins Meer. Tiere fressen ihn, und Mikroplastik kommt über die Nahrung zu uns zurück.`,
    geheim: `
WAS WIRD AUS ALTGLAS => neue Flaschen (neues Glas)
WOHIN GEHOERT DIE BATTERIE => zu den Problemstoffen
WIE VIEL CENT PFAND GIBT ES => 25 Cent`,
    daten: [{ t: 'Wie lange bleibt Müll in der Natur?', i: 'Die Zahlen sind Schätzungen. Sie hängen von Wetter und Boden ab.', h: () => T(['Müll', 'ungefähre Dauer'], [['Papiertaschentuch', 'einige Wochen bis Monate'], ['Bananenschale', '1 bis 3 Jahre'], ['Kaugummi', 'etwa 5 Jahre'], ['Getränkedose', 'etwa 200 Jahre'], ['Plastikflasche', 'etwa 450 Jahre'], ['Glasflasche', 'mehrere tausend Jahre']]), q: `
Was verschwindet am schnellsten? => das Papiertaschentuch
Wie lange bleibt eine Getränkedose ungefähr liegen? => etwa 200 Jahre
Was bleibt am längsten liegen? => die Glasflasche
Warum soll man auch eine Bananenschale nicht am Berg wegwerfen? => Sie braucht dort Jahre, bis sie verrottet, und gehört nicht in diese Natur.
Stell dir vor, jemand hätte vor 450 Jahren eine Plastikflasche weggeworfen. Was wäre heute? => Sie würde erst jetzt zerfallen.` }],
    tun: `
F | Papier selbst machen | Altpapier, Wasser, Schüssel, Pürierstab, Sieb, Tücher | Reiß Altpapier klein und weiche es über Nacht in Wasser ein. ; Püriere alles zu Brei. ; Tauche das Sieb flach ein, hebe es heraus, lass es abtropfen und drücke das Blatt auf ein Tuch. => Papier besteht aus Pflanzenfasern. Im Wasser lösen sie sich voneinander, beim Trocknen verhaken sie sich wieder.
Z | Unser Trennplakat | Zeichne ein Plakat für den Müll in eurer Klasse: Welche Behälter gibt es, was kommt hinein, was nicht? => klare Bilder, wenig Text ; mindestens drei Behälter ; Problemstoffe extra
T | Ich war eine Flasche | Erzähle das Leben einer Plastikflasche: vom Regal bis zum neuen Pullover. => Ich-Form ; Kauf, Pfand, Automat, Fabrik ; Schluss: neues Produkt`,
    loes: 'ABFALL PLASTIK TONNE UMWELT'
  });

  UB.vu({
    id: 'vu-orient', title: 'Städte im Orient und in Europa', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'Schmale Gassen, ein lauter Markt unter Dächern, der Ruf vom Minarett: **Wie lebt man in einer orientalischen Stadt?**',
    kann: ['Du kannst die Teile einer orientalischen Altstadt nennen.', 'Du kannst Städte im Orient und in Europa vergleichen.', 'Du kannst erklären, wie Klima und Religion eine Stadt prägen.'],
    einstieg: 'Zwei Luftbilder ohne Beschriftung zeigen, zum Beispiel die Altstadt von Fès und die Altstadt von Graz: Was ist gleich, was anders?',
    mehr: 'Minztee und Datteln kosten ; Muster aus Kreis und Stern zeichnen ; eine Familie aus der Klasse erzählt aus ihrer Heimatstadt',
    info: `
Was ist der Orient? :: So nennt man vor allem **Nordafrika und Westasien** („Morgenland“). Die Länder sind sehr verschieden. Viele Menschen dort sind Muslime.
Klima :: Oft ist es **heiß und trocken**. Schmale Gassen und dicke Mauern spenden Schatten.
Medina :: So heißt die **Altstadt**. Sie hat eine Mauer mit Toren und viele **Sackgassen**.
Moschee :: Das Gotteshaus der Muslime steht in der Mitte. Vom Turm, dem **Minarett**, wird zum Gebet gerufen.
Souk oder Basar :: Der **Markt**, oft überdacht. Jedes Handwerk hat seine eigene Gasse: Gewürze, Leder, Metall, Stoffe.
Innenhofhaus :: Außen sieht man kaum Fenster. Drinnen liegt ein **kühler Innenhof**, oft mit Brunnen. So ist die Familie ungestört.
Europäische Altstadt :: In der Mitte: **Hauptplatz, Rathaus, Kirche**. Die Fenster zeigen zur Straße.
Neustadt :: Rund um die Altstadt sehen moderne Viertel überall ähnlich aus: **breite Straßen, Hochhäuser, Einkaufszentren**.`,
    satz: `
Die Altstadt einer orientalischen Stadt heißt [Medina].
Der überdachte Markt heißt [Souk].
Das Gotteshaus der Muslime ist die [Moschee].
Der Turm der Moschee heißt [Minarett].
Viele Häuser haben einen kühlen [Innenhof].
Schmale Gassen spenden [Schatten].
In der Medina gibt es viele [Sackgassen].
In einer europäischen Altstadt steht das [Rathaus] am Hauptplatz.
Das Klima im Orient ist oft heiß und [trocken].
Um die Altstadt lag früher eine [Mauer].
In der modernen [Neustadt] gibt es breite Straßen und Hochhäuser.
Im Souk hat jedes [Handwerk] seine eigene Gasse.`,
    wort: `
Orient = Nordafrika und Westasien
Medina = Altstadt im Orient
Moschee = Gotteshaus der Muslime
Minarett = Turm, von dem zum Gebet gerufen wird
Souk = Markt mit vielen kleinen Läden
Basar = anderes Wort für den orientalischen Markt
Innenhof = kühler Platz in der Mitte des Hauses
Sackgasse = Weg, der vor einem Haus endet
Stadtmauer = schützte früher die Stadt
Neustadt = moderner Teil mit breiten Straßen
Islam = Religion der Muslime
Handwerker = stellt Waren mit den Händen her
Rathaus = Sitz des Bürgermeisters
Oase = Ort in der Wüste, an dem es Wasser gibt
Dattel = süße Frucht einer Palme`,
    rf: `
+ In orientalischen Altstädten gibt es viele schmale Gassen.
+ Der Souk ist ein Markt.
+ Innenhöfe halten das Haus kühl.
+ Im Orient gibt es auch moderne Städte mit Hochhäusern.
+ In einer Moschee zieht man die Schuhe aus.
+ In europäischen Altstädten steht oft eine Kirche in der Mitte.
- Alle Länder im Orient sind gleich. => Die Länder im Orient sind sehr verschieden.
- Die Altstadt im Orient heißt Minarett. => Die Altstadt heißt Medina. Das Minarett ist der Turm der Moschee.
- Die Fenster orientalischer Häuser zeigen immer zur Straße. => Bei traditionellen Häusern öffnen sich die Räume zum Innenhof.
- Breite Straßen machen eine heiße Stadt kühler. => Schmale Gassen machen eine heiße Stadt kühler, weil sie Schatten geben.
- Im Orient leben nur Menschen einer Religion. => Im Orient leben neben Muslimen auch Christen, Juden und andere.`,
    folge: [{ t: 'Ein Weg durch die Medina', w: 'BASAR', s: `
Du gehst durch das Tor in der Stadtmauer.
Du kommst in den lauten Souk mit seinen Läden.
In der Mitte stehst du vor der großen Moschee.
Du biegst in eine stille Sackgasse ein.
Hinter einer Tür liegt ein kühler Innenhof.` }],
    sort: [{ t: 'Orientalische oder europäische Altstadt?', g: ['orientalische Altstadt', 'europäische Altstadt'], k: `
Moschee|1
Souk|1
Innenhofhaus|1
viele Sackgassen|1
Minarett|1
Rathaus|2
Hauptplatz|2
Kirche mit Glockenturm|2
Fenster zur Straße|2
Schanigarten|2` }],
    wer: `
Von mir aus wird fünfmal am Tag zum Gebet gerufen. => Minarett
Bei mir riecht es nach Gewürzen und Leder. => Souk
Ich bin die Altstadt und habe viele Tore. => Medina
Ich bin kühl, oft mit Brunnen, und von außen nicht zu sehen. => Innenhof
Ich ende vor einer Haustür. => Sackgasse
Ich bin süß und wachse auf einer Palme. => Dattel`,
    weg: `
Moschee, Souk, Medina, *Rathausplatz => Der Rathausplatz gehört zur europäischen Stadt.
Kairo, Marrakesch, Istanbul, *Salzburg => Salzburg liegt in Österreich.
Gewürze, Leder, Teppiche, *Schneeschuhe => Schneeschuhe braucht man in heißen Ländern nicht.
schmale Gassen, dicke Mauern, Innenhof, *große Glasfassade => Hinter großen Glasflächen wird es in der Hitze sehr heiß.`,
    denk: `
Warum haben alte Häuser im Orient außen so wenige Fenster? => So bleibt die Hitze draußen und die Familie ist ungestört. Licht kommt vom Innenhof.
Was haben eine Medina und die Altstadt von Graz gemeinsam? => enge Gassen, alte Häuser, früher eine Stadtmauer, Märkte und ein Gotteshaus in der Mitte
Warum gibt es viele Sackgassen? => Sie führen nur zu wenigen Häusern. So ist es ruhig und Fremde kommen selten vorbei.
Städte werden sich weltweit ähnlicher. Woran liegt das? => Moderne Baustoffe, Autos und dieselben Geschäfte findet man heute überall.`,
    geheim: `
WIE HEISST DER MARKT => Souk (Basar)
WAS IST EINE MEDINA => die Altstadt
WO IST ES IM HAUS KUEHL => im Innenhof`,
    bild: [{ t: 'Plan einer orientalischen Altstadt', svg: () => F.medina(), l: ['Moschee', 'Souk', 'Stadtmauer', 'Stadttor', 'Sackgasse', 'Innenhofhaus', 'Neustadt'], f: `
Was liegt genau in der Mitte der Altstadt? => die Moschee
Woran erkennst du die Neustadt? => an den geraden, breiten Straßen` }],
    tun: `
Z | Mein Innenhofhaus | Zeichne ein Innenhofhaus von oben: Räume rundherum, in der Mitte der Hof. Beschrifte fünf Räume oder Dinge. => Hof in der Mitte, Brunnen, Bäume ; Räume öffnen sich zum Hof ; nur eine Tür nach außen
T | Im Souk | Du gehst durch einen Souk. Beschreibe, was du siehst, hörst, riechst und schmeckst. Am Ende kaufst du etwas. => alle Sinne ; mindestens drei Handwerke oder Waren ; kurzes Gespräch beim Handeln
S | Zwei Städte im Vergleich | Stadt im Orient; Stadt in Europa; Was steht in der Mitte?; Wo wird eingekauft?; Wie sehen die Häuser aus?; Wo würde ich lieber wohnen? => z. B. Marrakesch; z. B. Graz; Moschee und Hauptplatz mit Rathaus; Souk und Geschäftsstraße; Innenhof und Fenster zur Straße; eigene Meinung mit Grund`,
    loes: 'MARKT BASAR MEDINA GASSE'
  });

  UB.vu({
    id: 'vu-afrika', title: 'Arbeitswelten: Beispiel Afrika', area: 'vu-mensch', klassen: [1], img: 'MiniHoS_Forschen_Globus',
    frage: 'Deine Schokolade beginnt auf einem Baum in Westafrika. **Wer verdient daran, und wer nicht?**',
    kann: ['Du kannst Beispiele für Arbeit in Afrika nennen.', 'Du kannst den Weg des Kakaos beschreiben.', 'Du kannst erklären, was fairer Handel bedeutet.'],
    einstieg: 'Eine Tafel Schokolade in 16 Stücke teilen: Wie viele Stücke bekommt wohl die Kakaobäuerin? (ungefähr eines)',
    mehr: 'Weltladen besuchen oder Produkte mit Siegel im Supermarkt suchen ; Weg der Jeans oder des Handys verfolgen ; Schokolade blind verkosten',
    info: `
Ein riesiger Kontinent :: Afrika hat **54 Länder**, große Städte, Wüsten, Regenwälder und Savannen. Es gibt nicht „die“ Arbeit in Afrika.
Landwirtschaft :: Viele Familien bauen an, was sie selbst essen: **Hirse, Mais, Maniok, Bohnen**. Was übrig bleibt, wird am Markt verkauft.
Produkte für die Welt :: **Kakao, Kaffee, Tee, Baumwolle, Blumen**. Die meisten Kakaobohnen kommen aus der **Elfenbeinküste und Ghana**.
Bodenschätze :: Gold, Diamanten, Kupfer, Erdöl und **Kobalt** (für Handy-Akkus). Die Arbeit in Minen ist oft gefährlich.
In der Stadt :: In Städten wie **Lagos, Nairobi oder Kairo** arbeiten Menschen in Büros, Geschäften, Fabriken und in der Computerbranche.
Mit dem Handy bezahlen :: In Kenia bezahlen seit 2007 Millionen Menschen mit **M-Pesa**, auch ohne Bankkonto.
Kinderarbeit :: Manche Familien sind so arm, dass Kinder mitarbeiten müssen und **nicht in die Schule** gehen können.
Fairer Handel :: Die Bauern bekommen einen **Mindestpreis**, Kinderarbeit ist verboten. Man erkennt solche Waren am **Siegel**.`,
    satz: `
In Afrika gibt es [54] Länder.
Viele Familien leben von der [Landwirtschaft].
Aus Kakaobohnen macht man [Schokolade].
Viel Kakao kommt aus Ghana und der [Elfenbeinküste].
Kobalt braucht man für Akkus in [Handys].
Lagos und Nairobi sind große [Städte].
In Kenia bezahlen viele Menschen mit dem [Handy].
Wenn Kinder arbeiten müssen, können sie oft nicht in die [Schule] gehen.
Fairer Handel garantiert einen [Mindestpreis].
Faire Waren erkennst du am [Siegel].
Baumwolle verarbeitet man zu [Kleidung].`,
    wort: `
Kakao = Frucht, aus deren Bohnen man Schokolade macht
Plantage = große Fläche, auf der nur eine Pflanze wächst
Baumwolle = Pflanze, aus der man Stoffe herstellt
Hirse = Getreide, das auch in trockenen Gebieten wächst
Maniok = Knolle, die wie Erdäpfel gegessen wird
Kobalt = Metall für Akkus in Handys und E-Autos
Mine = Bergwerk
Markt = Ort, an dem Bauern ihre Ernte verkaufen
Kinderarbeit = Buben und Mädchen müssen arbeiten statt zu lernen
Siegel = Zeichen auf der Ware, z. B. für fairen Handel
Export = Verkauf von Waren in andere Länder
Import = Einkauf von Waren aus anderen Ländern
Savanne = Grasland mit einzelnen Bäumen
Nairobi = Hauptstadt von Kenia
Lagos = Riesenstadt in Nigeria`,
    rf: `
+ Afrika ist ein Kontinent mit 54 Ländern.
+ Aus Ghana kommt viel Kakao.
+ In Afrika gibt es moderne Großstädte.
+ Bei fairem Handel bekommen Bauern einen Mindestpreis.
+ Kobalt aus Afrika steckt in vielen Handy-Akkus.
- Alle Menschen in Afrika leben in Hütten. => In Afrika gibt es Dörfer, aber auch große Städte mit Hochhäusern.
- Afrika ist ein Land. => Afrika ist ein Kontinent.
- Die Kakaobauern bekommen das meiste Geld für die Schokolade. => Die Kakaobauern bekommen nur einen kleinen Teil des Preises.
- Kakao wächst bei uns in der Steiermark. => Kakao wächst nur in den Tropen, zum Beispiel in Westafrika.
- Bei fairem Handel ist Kinderarbeit erlaubt. => Bei fairem Handel ist ausbeuterische Kinderarbeit verboten.`,
    folge: [{ t: 'Vom Baum zur Schokolade', w: 'KAKAOS', s: `
Bauern schlagen die reifen Früchte vom Baum.
Sie holen die Bohnen heraus und lassen sie gären.
Die Bohnen trocknen in der Sonne.
In Säcken fahren sie mit dem Schiff nach Europa.
In der Fabrik werden sie geröstet und gemahlen.
Mit Zucker und Milch entsteht Schokolade.` }],
    sort: [{ t: 'Welche Arbeit ist das?', g: ['Landwirtschaft', 'Bergbau', 'Arbeit in der Stadt'], k: `
Kakao ernten|1
Hirse anbauen|1
Rinder hüten|1
Baumwolle pflücken|1
Gold suchen|2
Kobalt abbauen|2
Diamanten waschen|2
Kupfer fördern|2
im Büro programmieren|3
Bus fahren|3
im Spital arbeiten|3
im Hotel kochen|3` }],
    wer: `
Meine Bohnen landen in deiner Schokolade. => Kakao
Ich bin weiß und weich, aus mir macht man T-Shirts. => Baumwolle
Ich zeige dir, dass eine Ware fair gehandelt ist. => Siegel
Ich bin ein Metall in deinem Handy-Akku. => Kobalt
Ich bin eine Riesenstadt in Nigeria. => Lagos
Auf mir wächst nur eine einzige Pflanzenart. => Plantage`,
    weg: `
Kakao, Kaffee, Tee, *Kartoffelchips => Kartoffelchips sind ein fertiges Produkt aus der Fabrik.
Kenia, Ghana, Ägypten, *Brasilien => Brasilien liegt in Südamerika.
Gold, Kobalt, Kupfer, *Baumwolle => Baumwolle ist eine Pflanze, die anderen sind Bodenschätze.
Hirse, Mais, Maniok, *Schokolade => Schokolade wächst nicht auf dem Feld.`,
    denk: `
Eine Tafel Schokolade kostet 1 Euro. Warum bekommt die Kakaobäuerin nur wenige Cent? => Händler, Transport, Fabrik, Werbung, Supermarkt und Steuern bekommen auch einen Teil. Bauern haben wenig Macht beim Preis.
Warum müssen in manchen Ländern Kinder arbeiten? => Die Familien sind sehr arm, die Eltern verdienen zu wenig, die Schule ist weit weg oder kostet Geld.
Was kannst du selbst tun? => z. B. faire Produkte kaufen, Handy lange benützen und reparieren, sich informieren und darüber reden
Warum ist es falsch zu sagen: „In Afrika sind alle arm“? => Afrika hat 54 sehr verschiedene Länder. Es gibt arme und reiche Menschen, Dörfer, Großstädte und moderne Firmen.`,
    geheim: `
WAS WIRD AUS KAKAOBOHNEN => Schokolade
WIE VIELE LAENDER HAT AFRIKA => 54
WAS STECKT IM HANDYAKKU => zum Beispiel Kobalt`,
    daten: [{ t: 'Wer bekommt wie viel von 1 Euro Schokolade?', i: 'Die Zahlen sind gerundet und ändern sich von Jahr zu Jahr.', h: () => F.saeulen({ d: [['Kakaobauern', 7], ['Handel, Mühle,|Steuern', 14], ['Schokoladen-|firma', 35], ['Supermarkt', 44]], max: 50, step: 10, val: true, y: 'Cent' }), q: `
Wer bekommt am meisten? => der Supermarkt (44 Cent)
Wie viel bekommen die Kakaobauern? => ungefähr 7 Cent
Wie viel bekommen Schokoladenfirma und Supermarkt zusammen? => 79 Cent
Die Kakaobauern sollen doppelt so viel bekommen. Wie teuer wäre die Tafel, wenn sonst alles gleich bleibt? => 1,07 Euro` }],
    tun: `
S | Woher kommt das? | Produkt aus dem Supermarkt; Herkunftsland; Kontinent; Weg nach Österreich; Siegel vorhanden?; Preis => z. B. Bananen; z. B. Ecuador; Südamerika; Schiff, Lkw; z. B. Fairtrade; eigene Angabe
D | Wir sollen nur noch faire Schokolade kaufen. | Bauern verdienen mehr; keine ausbeuterische Kinderarbeit; oft besser für die Umwelt => sie ist teurer; es gibt sie nicht überall; Siegel sind manchmal schwer zu verstehen
T | Ein Tag im Leben von Ama | Ama ist zwölf und lebt in Ghana auf einer Kakaofarm. Am Vormittag geht sie zur Schule, am Nachmittag hilft sie. Erzähle ihren Tag. => Schule und Arbeit kommen vor ; Kakaofrüchte, Bohnen, Trocknen ; Wünsche für die Zukunft`,
    loes: 'KAKAO ARBEIT HANDEL MARKT'
  });

  UB.vu({
    id: 'vu-wirbeltiere', title: 'Die fünf Wirbeltierklassen', area: 'vu-leben', klassen: [1], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Wal, Spatz, Frosch, Eidechse, Forelle: So verschieden, und doch haben alle **etwas gemeinsam**. Was?',
    kann: ['Du kennst die fünf Klassen der Wirbeltiere.', 'Du kannst Tiere nach ihren Merkmalen richtig zuordnen.', 'Du kannst erklären, wie Tiere an ihren Lebensraum angepasst sind.'],
    einstieg: 'Tierbilder auf dem Boden verteilen und ohne Regeln ordnen lassen: Welche Gruppen findet ihr?',
    mehr: 'Tierpark Herberstein ; Federn unter der Lupe ; Quartett mit Tieren aus der Region basteln',
    info: `
Gemeinsam :: Alle Wirbeltiere haben ein **Skelett mit Wirbelsäule** im Körper.
Fische :: Leben im Wasser, atmen mit **Kiemen**, haben Schuppen und Flossen. Beispiele: Forelle, Karpfen, Hai
Lurche (Amphibien) :: Feuchte, nackte Haut. Die Larven leben **im Wasser** mit Kiemen, die erwachsenen Tiere atmen mit **Lunge und Haut**. Frosch, Molch, Salamander
Kriechtiere (Reptilien) :: Trockene Haut mit **Hornschuppen**, legen Eier mit weicher Schale. Eidechse, Schlange, Schildkröte
Vögel :: **Federn, Flügel, Schnabel**, legen Eier mit Kalkschale. Leichte, zum Teil hohle Knochen. Amsel, Adler, Pinguin
Säugetiere :: **Fell oder Haare**, bringen lebende Junge zur Welt und **säugen** sie mit Milch. Hund, Wal, Fledermaus, Mensch
Gleichwarm oder wechselwarm? :: Vögel und Säugetiere halten ihre Temperatur **gleich warm**. Fische, Lurche und Kriechtiere sind **wechselwarm**.
Angepasst :: Fische sind **stromlinienförmig**, Maulwürfe haben Grabschaufeln, Eisbären ein dichtes Fell.`,
    satz: `
Alle Wirbeltiere haben eine [Wirbelsäule].
Fische atmen mit [Kiemen].
Die Haut der Lurche ist feucht und [nackt].
Kriechtiere haben eine trockene Haut mit [Hornschuppen].
Vögel haben [Federn] und einen Schnabel.
Säugetiere ernähren ihre Jungen mit [Milch].
Der Wal ist ein [Säugetier].
Aus Froschlaich schlüpfen [Kaulquappen].
Vögel und Säugetiere sind [gleichwarm].
Die Körpertemperatur [wechselwarmer] Tiere hängt von der Umgebung ab.
Der Körper der Fische ist [stromlinienförmig].
Der Maulwurf gräbt mit seinen [Grabschaufeln].`,
    wort: `
Wirbeltier = Tier mit einer Wirbelsäule
Fisch = atmet mit Kiemen und hat Flossen
Lurch = Tier mit feuchter Haut, z. B. Frosch und Salamander
Reptil = anderes Wort für Kriechtier, z. B. Eidechse
Vogel = hat Federn, Flügel und einen Schnabel
Säugetier = bringt lebende Junge zur Welt und gibt ihnen Milch
Kiemen = Organ, mit dem man unter Wasser atmet
Kaulquappe = Larve des Frosches
Federn = halten warm und helfen beim Fliegen
Schuppen = bedecken die Haut der Fische
Winterschlaf = So überstehen Igel und Siebenschläfer die kalte Zeit
Zugvogel = fliegt im Herbst in den Süden
Lunge = Organ, mit dem Säugetiere und Vögel atmen
Laich = Eier von Fischen und Fröschen
Revier = Gebiet, das ein Tier verteidigt`,
    rf: `
+ Der Wal ist ein Säugetier.
+ Alle Vögel legen Eier.
+ Schlangen haben eine trockene Haut.
+ Die Fledermaus ist kein Vogel.
+ Frösche atmen auch durch die Haut.
+ Vögel haben leichte Knochen.
- Der Pinguin ist ein Fisch. => Der Pinguin ist ein Vogel.
- Alle Tiere mit Flügeln sind Vögel. => Auch Fledermäuse und viele Insekten haben Flügel.
- Der Delfin atmet mit Kiemen. => Der Delfin atmet mit der Lunge und muss auftauchen.
- Der Regenwurm ist ein Wirbeltier. => Der Regenwurm hat keine Wirbelsäule, er ist ein wirbelloses Tier.
- Die Haut der Schlange ist nass und schleimig. => Die Haut der Schlange ist trocken und mit Hornschuppen bedeckt.
- Kaulquappen atmen von Anfang an mit der Lunge. => Kaulquappen atmen zuerst mit Kiemen.`,
    folge: [{ t: 'Vom Ei zum Frosch', w: 'FRÖSCHE', s: `
Das Weibchen legt den Laich ins Wasser.
Aus den Eiern schlüpfen Kaulquappen mit Kiemen.
Die Kaulquappen fressen Algen und wachsen.
Zuerst wachsen die Hinterbeine.
Dann wachsen die Vorderbeine.
Der Schwanz bildet sich zurück, die Lunge entsteht.
Der junge Frosch geht an Land.` }, { t: 'Vom Ei zum Vogel', w: 'AMSEL', s: `
Das Weibchen legt Eier ins Nest.
Die Eltern brüten und halten die Eier warm.
Die Jungen schlüpfen nackt und blind.
Die Eltern füttern sie mit Würmern und Insekten.
Die Jungen haben Federn und verlassen das Nest.` }],
    sort: [{ t: 'Zu welcher Klasse gehört das Tier?', g: ['Säugetier', 'Vogel', 'Kriechtier', 'Lurch'], k: `
Fledermaus|1
Wal|1
Igel|1
Mensch|1
Pinguin|2
Amsel|2
Strauß|2
Adler|2
Eidechse|3
Ringelnatter|3
Schildkröte|3
Krokodil|3
Laubfrosch|4
Feuersalamander|4
Bergmolch|4
Erdkröte|4` }, { t: 'Gleichwarm oder wechselwarm?', g: ['gleichwarm', 'wechselwarm'], k: `
Hund|1
Amsel|1
Mensch|1
Pinguin|1
Eisbär|1
Forelle|2
Eidechse|2
Frosch|2
Schlange|2
Karpfen|2` }],
    wer: `
Ich lebe im Meer, atme aber mit der Lunge und säuge mein Junges. => Wal
Ich habe Federn, kann aber nicht fliegen, dafür super schwimmen. => Pinguin
Ich trage mein Haus auf dem Rücken und bin ein Kriechtier. => Schildkröte
Ich bin schwarz-gelb und mag es feucht. => Feuersalamander
Ich fliege in der Nacht und bin ein Säugetier. => Fledermaus
Früher hatte ich einen Schwanz und Kiemen. => Frosch
Ich atme mit Kiemen und habe Schuppen. => Fisch`,
    weg: `
Amsel, Adler, Pinguin, *Fledermaus => Die Fledermaus ist ein Säugetier, die anderen sind Vögel.
Forelle, Karpfen, Hai, *Delfin => Der Delfin ist ein Säugetier, die anderen sind Fische.
Frosch, Molch, Salamander, *Eidechse => Die Eidechse ist ein Kriechtier, die anderen sind Lurche.
Hund, Igel, Wal, *Regenwurm => Der Regenwurm hat keine Wirbelsäule.`,
    denk: `
Warum liegen Eidechsen gern in der Sonne? => Sie sind wechselwarm. Erst wenn sie aufgewärmt sind, können sie sich schnell bewegen.
Der Wal lebt im Wasser. Warum ist er kein Fisch? => Er atmet mit der Lunge, ist gleichwarm, bringt lebende Junge zur Welt und säugt sie.
Wie ist ein Vogel an das Fliegen angepasst? => Flügel, Federn, leichte hohle Knochen, kräftige Brustmuskeln, stromlinienförmiger Körper
Warum müssen Lurche in der Nähe von Wasser leben? => Ihre Haut darf nicht austrocknen, und sie legen ihre Eier ins Wasser.`,
    geheim: `
WOMIT ATMEN FISCHE => mit Kiemen
WAS WIRD AUS DER KAULQUAPPE => ein Frosch
WELCHES TIER HAT FEDERN => ein Vogel`,
    bild: [{ t: 'Ein Fisch von außen', svg: F.fisch, l: ['Rückenflosse', 'Schwanzflosse', 'Kiemendeckel', 'Seitenlinienorgan', 'Brustflosse', 'Bauchflosse'], f: `
Womit treibt sich der Fisch an? => vor allem mit der Schwanzflosse
Wozu dient das Seitenlinienorgan? => Damit spürt der Fisch Strömungen und Bewegungen im Wasser.` }],
    tun: `
S | Mein Wirbeltier | Name; Klasse; Körperbedeckung; Lebensraum; Nahrung; Fortpflanzung; Besondere Anpassung => z. B. Biber; Säugetier; Fell; Fluss und Ufer; Rinde, Zweige, Pflanzen; lebende Junge, werden gesäugt; Schwimmhäute, breiter Schwanz
F | Wer gleitet am besten? | Knetmasse, Schnur, Badewanne oder großer Behälter, Stoppuhr | Forme aus gleich viel Knete eine Kugel, einen Würfel und eine Fischform. ; Ziehe jede Form an der Schnur gleich weit durchs Wasser. ; Vergleiche, was am leichtesten geht. => Die Fischform ist stromlinienförmig. Das Wasser strömt leicht vorbei und bremst wenig.
C | Vom Ei zum Frosch | Zeichne die Entwicklung des Frosches in vier Bildern und schreib zu jedem Bild einen Satz. => Laich ; Kaulquappe mit Kiemen ; Beine wachsen ; Frosch an Land`,
    loes: 'FROSCH VOGEL WIRBEL TIERE'
  });

  UB.vu({
    id: 'vu-nutztiere', title: 'Haus- und Nutztiere', area: 'vu-leben', klassen: [1], img: 'MiniHoS_Lesen_Buch-Stehend',
    frage: 'Auf jedem Ei steht ein Code. Er verrät, **wie die Henne lebt**. Kannst du ihn lesen?',
    kann: ['Du kannst Haustiere und Nutztiere unterscheiden.', 'Du kannst den Code auf dem Ei erklären.', 'Du kannst Haltungsformen vergleichen und deine Meinung begründen.'],
    einstieg: 'Eierschachtel mitbringen: Codes ablesen und auf der Karte nachsehen, woher die Eier kommen.',
    mehr: 'Bauernhof besuchen ; Eier und Preise im Supermarkt vergleichen ; Interview mit einer Tierärztin oder einem Bauern',
    info: `
Haustier oder Nutztier? :: **Haustiere** leben zur Freude bei uns: Hund, Katze. **Nutztiere** hält man, weil sie etwas liefern: Rind, Schwein, Huhn.
Vom Wildtier zum Haustier :: Der **Hund** stammt vom Wolf ab, das **Schwein** vom Wildschwein, das **Rind** vom Auerochsen.
Was liefern sie? :: Rind: **Milch, Fleisch, Leder**. Schwein: Fleisch. Schaf: **Wolle**, Milch. Huhn: **Eier**, Fleisch. Biene: Honig
Vier Haltungsformen bei Hennen :: **0 = Bio, 1 = Freiland, 2 = Boden, 3 = Käfig**. In Österreich sind Käfige verboten.
Der Code auf dem Ei :: Zum Beispiel **2-AT-1234567**: Haltung, Land, Nummer des Betriebs
Bio-Haltung :: Mehr Platz, Auslauf ins Freie, Bio-Futter, weniger Tiere. Bio-Produkte sind meistens **teurer**.
Das brauchen alle Tiere :: **Futter, Wasser, Platz, Bewegung, Artgenossen, Pflege**. Das Tierschutzgesetz verbietet Tierquälerei.
Verantwortung :: Ein Haustier braucht jeden Tag Zeit, auch im Urlaub. Ein Hund kann **15 Jahre** alt werden.`,
    satz: `
Der Hund stammt vom [Wolf] ab.
Tiere, die Milch, Fleisch oder Eier liefern, heißen [Nutztiere].
Vom Schaf bekommen wir [Wolle].
Die Ziffer 0 auf dem Ei bedeutet [Bio].
Die Abkürzung AT steht für [Österreich].
Bei der [Freilandhaltung] können die Hennen ins Freie.
Käfige für Legehennen sind in Österreich [verboten].
Das Hausschwein stammt vom [Wildschwein] ab.
Aus der Milch macht man Butter und [Käse].
Bienen liefern uns [Honig].
Jedes Tier braucht Futter, Wasser und genug [Platz].
Tierquälerei verbietet das [Tierschutzgesetz].`,
    wort: `
Haustier = lebt zur Freude bei den Menschen
Nutztier = Tier, das uns z. B. Milch, Eier oder Fleisch liefert
Wolf = Vorfahre aller Hunde
Auerochse = ausgestorbener Vorfahre des Rindes
Kalb = junges Rind
Ferkel = junges Schwein
Küken = junges Huhn
Freiland = Haltung mit Auslauf auf der Wiese
Bodenhaltung = Hennen leben in einem Stall ohne Auslauf ins Freie
Bio = Haltung mit viel Platz, Auslauf und Bio-Futter
Stall = Gebäude für Tiere am Bauernhof
Wolle = liefert uns das Schaf
Wiederkäuer = Tiere wie das Rind, die ihr Futter zweimal kauen
Tierheim = nimmt Tiere auf, die niemand mehr haben will
Züchter = wählt Tiere für den Nachwuchs aus`,
    rf: `
+ Alle Hunderassen stammen vom Wolf ab.
+ Die Ziffer 1 auf dem Ei bedeutet Freilandhaltung.
+ Rinder sind Wiederkäuer.
+ Ein Hund kann 15 Jahre alt werden.
+ Hühner scharren gern im Boden.
- Ein Ei mit der Ziffer 3 kommt aus Biohaltung. => Die Ziffer 3 bedeutet Käfighaltung, Bio hat die Ziffer 0.
- AT auf dem Ei bedeutet „Alte Tiere“. => AT bedeutet Österreich (Austria).
- Kaninchen leben am liebsten allein. => Kaninchen brauchen Artgenossen.
- In Österreich leben viele Legehennen in Käfigen. => Käfige für Legehennen sind in Österreich verboten.
- Ein Haustier macht nur am Wochenende Arbeit. => Ein Haustier braucht jeden Tag Pflege.`,
    folge: [{ t: 'Von der Kuh zum Käse', w: 'KÄSELAIB', s: `
Die Kuh frisst Gras und Heu.
Die Kuh wird gemolken.
Ein Tankwagen bringt die Milch in die Molkerei.
Die Milch wird geprüft und erhitzt.
Lab lässt die Milch dick werden.
Die Masse wird geschnitten und gepresst.
Der Käse liegt im Salzbad.
Der Käse reift wochenlang im Keller.` }, { t: 'Bevor ein Haustier kommt', w: 'KATZE', s: `
Alle in der Familie überlegen: Wollen wir das wirklich?
Jemand prüft: Gibt es Allergien, erlaubt es der Vermieter?
Ihr rechnet aus, was Futter und Tierarzt kosten.
Ihr besucht ein Tierheim oder einen guten Züchter.
Das Tier zieht ein, und jeder übernimmt eine Aufgabe.` }],
    sort: [{ t: 'Haustier oder Nutztier?', g: ['meistens Haustier', 'meistens Nutztier'], k: `
Katze|1
Meerschweinchen|1
Wellensittich|1
Hamster|1
Hund|1
Schwein|2
Rind|2
Huhn|2
Schaf|2
Honigbiene|2` }, { t: 'Welches Tier liefert was?', g: ['Rind', 'Schaf', 'Huhn'], k: `
Kuhmilch|1
Rindsleder|1
Butter|1
Rindfleisch|1
Wolle|2
Schafkäse|2
Lammfleisch|2
Wollpullover|2
Eier|3
Eierspeise|3
Hühnerfleisch|3
Daunen für Polster|3` }],
    wer: `
Ich bin der Vorfahre aller Hunde. => Wolf
Ich kaue mein Futter zweimal. => Rind
Mein Kleid wird im Frühling geschoren. => Schaf
Ich bin das Junge vom Schwein. => Ferkel
Ich nehme Tiere auf, die niemand mehr haben will. => Tierheim
Ich bin klein, gelb und gerade geschlüpft. => Küken`,
    weg: `
Kalb, Ferkel, Küken, *Schaf => Das Schaf ist ein erwachsenes Tier, die anderen sind Jungtiere.
Milch, Butter, Käse, *Honig => Honig kommt von den Bienen, die anderen aus Milch.
Bio, Freiland, Boden, *Aquarium => Das Aquarium ist keine Haltungsform für Hennen.
Hund, Katze, Hamster, *Schwein => Das Schwein ist meistens ein Nutztier.`,
    denk: `
Bio-Eier kosten mehr. Warum? => Die Hennen haben mehr Platz und Auslauf, bekommen Bio-Futter, es gibt weniger Tiere im Stall und mehr Arbeit.
Warum ist ein Hund als Geburtstagsüberraschung keine gute Idee? => Ein Hund braucht viele Jahre lang täglich Zeit, Geld und Pflege. Die ganze Familie muss das vorher wollen.
Was brauchen Hühner, um sich wohlzufühlen? => Platz, Sitzstangen, Nester, Einstreu zum Scharren, Sand zum Baden, Artgenossen
Auf Nudeln und Keksen steht meistens nicht, woher die Eier kommen. Findest du das richtig? => Eigene Meinung mit Begründung, z. B.: Nein, Käuferinnen und Käufer sollen wissen, wie die Hennen leben.`,
    geheim: `
WAS BEDEUTET DIE NULL AUF DEM EI => Bio
VON WEM KOMMT DIE WOLLE => vom Schaf
WER IST DAS JUNGE VOM RIND => das Kalb`,
    bild: [{ t: 'Der Code auf dem Ei', svg: F.ei, l: ['Haltungsform', 'Herkunftsland', 'Nummer des Betriebs'], f: `
Wie lebt die Henne, die dieses Ei gelegt hat? => in Bodenhaltung (Ziffer 2)
Aus welchem Land kommt das Ei? => aus Österreich (AT)` }],
    daten: [{ t: 'Legehennen im Vergleich', i: 'So viel Platz schreibt das Gesetz mindestens vor.', h: () => T(['', 'Boden (2)', 'Freiland (1)', 'Bio (0)'], [['Hennen auf 1 m² im Stall', 'höchstens 9', 'höchstens 9', 'höchstens 6'], ['Auslauf ins Freie', 'nein', 'ja', 'ja'], ['Bio-Futter', 'nein', 'nein', 'ja']], 'even'), q: `
Bei welcher Haltung haben die Hennen am meisten Platz im Stall? => bei Bio
Welche Hennen können ins Freie? => Freiland- und Bio-Hennen
Was ist der Unterschied zwischen Freiland und Bio? => Bio-Hennen haben mehr Platz im Stall und bekommen Bio-Futter.
Wie viele Hennen dürfen bei Bodenhaltung in einem 100 m² großen Stall leben? => höchstens 900` }],
    tun: `
S | Mein Traum-Haustier | Tier; Das braucht es jeden Tag; Kosten (Futter, Tierarzt); Wie alt wird es?; Wer kümmert sich in den Ferien?; Passt es zu uns? => z. B. Meerschweinchen; Heu, Wasser, Frischfutter, Artgenossen; eigene Schätzung; etwa 6 bis 8 Jahre; eigene Antwort; ehrliche Begründung
I | Am Bauernhof | Du besuchst einen Bauernhof. Überlege vier Fragen an die Bäuerin oder den Bauern und mögliche Antworten. => Wie viele Tiere leben hier? ; Wann stehen Sie auf? ; Was fressen die Tiere? ; Was würden Sie gern ändern?
D | In der Schulküche soll es nur noch Bio-Fleisch geben, dafür seltener. | Tiere haben es besser; besser für die Umwelt; weniger Fleisch ist gesund => es ist teurer; manche wollen täglich Fleisch; es gibt nicht immer genug Ware`,
    loes: 'HENNE STALL RINDER WOLLE'
  });
})();
