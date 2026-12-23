/* VU 4. Klasse – Epoche 1: Mensch und Gesundheit */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-herz', title: 'Herz und Blutkreislauf', area: 'vu-gesundheit', klassen: [4], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Dein Herz schlägt heute rund 100 000 Mal, ohne dass du daran denkst. **Was transportiert es, und wohin?**',
    kann: ['Du kannst den Aufbau des Herzens beschreiben.', 'Du kannst Lungen- und Körperkreislauf erklären.', 'Du kennst die Bestandteile des Blutes und weißt, was das Herz gesund hält.'],
    einstieg: 'Eine Minute lang die Faust 70-mal öffnen und schließen. Wie fühlt sich das an? Das Herz macht das ein Leben lang.',
    mehr: 'Schweineherz vom Fleischhauer präparieren (freiwillig) ; Erste Hilfe: Herzdruckmassage üben ; Blutspenden: Interview mit dem Roten Kreuz',
    info: `
Das Herz :: Ein faustgroßer **Hohlmuskel**. Er pumpt etwa **5 Liter** Blut pro Minute, beim Sport viel mehr.
Vier Räume :: Rechte und linke Hälfte, getrennt durch die **Herzscheidewand**. Jede Hälfte hat **Vorhof** und **Kammer**. **Herzklappen** wirken wie Ventile.
Lungenkreislauf :: Rechte Kammer → **Lunge** → linker Vorhof. Das Blut gibt **CO₂** ab und nimmt **Sauerstoff** auf.
Körperkreislauf :: Linke Kammer → **Aorta** → Körper → rechter Vorhof. Das Blut bringt Sauerstoff und Nährstoffe zu den Zellen.
Gefäße :: **Arterien** führen vom Herzen weg, **Venen** zum Herzen hin. Dazwischen liegen haarfeine **Kapillaren**.
Das Blut :: **Rote Blutkörperchen** (Sauerstoff), **weiße** (Abwehr), **Blutplättchen** (Gerinnung), flüssiges **Blutplasma**
Blutgruppen :: **A, B, AB, 0**, dazu Rhesus positiv oder negativ. Wichtig bei einer Blutspende
Gesund bleiben :: Bewegung, nicht rauchen, wenig Stress, ausgewogen essen. Notfall Herzinfarkt: starke Schmerzen in der Brust, **144** rufen`,
    satz: `
Das Herz ist ein [Hohlmuskel].
Die rechte und die linke Hälfte trennt die [Herzscheidewand].
Jede Herzhälfte hat einen Vorhof und eine [Kammer].
Die [Herzklappen] verhindern, dass Blut zurückfließt.
Die rechte Kammer pumpt das Blut in die [Lunge].
Dort nimmt es [Sauerstoff] auf.
Die linke Kammer pumpt das Blut in die [Aorta].
Gefäße, die vom Herzen wegführen, heißen [Arterien].
Gefäße, die zum Herzen führen, heißen [Venen].
Sauerstoff wird von den [roten] Blutkörperchen transportiert.
Die [Blutplättchen] helfen, wenn eine Wunde blutet.
Vor einer Bluttransfusion muss man die [Blutgruppe] kennen.`,
    wort: `
Aorta = größte Schlagader des Körpers
Arterie = führt Blut vom Herzen weg
Vene = führt Blut zum Herzen zurück
Kapillare = haarfeines Blutgefäß
Vorhof = Hier sammelt sich das Blut, bevor es in die Kammer fließt
Kammer = pumpt das Blut in Lunge oder Körper
Herzklappe = Ventil, das den Rückfluss verhindert
Puls = Druckwelle, die man am Handgelenk spürt
Blutplasma = flüssiger Teil des Blutes
Hämoglobin = roter Farbstoff, der Sauerstoff bindet
Blutdruck = Kraft, mit der das Blut gegen die Gefäßwand drückt
Herzinfarkt = Ein Teil des Herzmuskels bekommt kein Blut mehr
Defibrillator = Gerät, das mit einem Stromstoß Leben retten kann
Blutspende = Man gibt etwa einen halben Liter für Kranke`,
    rf: `
+ Die linke Herzkammer hat die dickere Muskelwand.
+ Blut in der Lungenarterie ist sauerstoffarm.
+ Venen haben Klappen, damit das Blut nicht absackt.
+ Einen Defibrillator darf auch ein Laie benützen.
+ Rote Blutkörperchen werden im Knochenmark gebildet.
- Alle Arterien führen sauerstoffreiches Blut. => Arterien führen vom Herzen weg. Die Lungenarterie führt sauerstoffarmes Blut.
- Das Blut in den Venen ist blau. => Venenblut ist dunkelrot, es schimmert nur bläulich durch die Haut.
- Das Herz ruht in der Nacht. => Das Herz schlägt immer, im Schlaf aber langsamer.
- Weiße Blutkörperchen transportieren Sauerstoff. => Weiße Blutkörperchen dienen der Abwehr, rote transportieren Sauerstoff.
- Bei einem Herzstillstand soll man nichts tun, bis die Rettung kommt. => Sofort 144 rufen, fest in der Mitte des Brustkorbs drücken und einen Defibrillator holen lassen.`,
    folge: [{ t: 'Der Weg eines Blutkörperchens', w: 'ADERN', s: `
Es kommt sauerstoffarm aus dem Körper in den rechten Vorhof.
Die rechte Kammer pumpt es zur Lunge.
Dort gibt es CO₂ ab und nimmt Sauerstoff auf.
Es fließt in die linke Herzhälfte.
Die linke Kammer pumpt es durch die Aorta in den Körper.` }, { t: 'Leben retten', w: 'HELFEN', s: `
Schau, ob die Person reagiert, sprich sie laut an.
Prüfe die Atmung.
Ruf 144 oder lass jemanden anrufen.
Drück 100- bis 120-mal pro Minute fest auf die Brust.
Schalte den Defibrillator ein und folge den Anweisungen.
Hör erst auf, wenn die Rettung übernimmt.` }],
    sort: [{ t: 'Rechte oder linke Herzhälfte?', g: ['rechte Hälfte', 'linke Hälfte'], k: `
sauerstoffarmes Blut|1
pumpt zur Lunge|1
Blut kommt aus dem Körper|1
Hohlvene mündet hier|1
sauerstoffreiches Blut|2
pumpt in den Körper|2
dickere Wand|2
Aorta beginnt hier|2` }, { t: 'Welcher Bestandteil des Blutes?', g: ['rote Blutkörperchen', 'weiße Blutkörperchen', 'Blutplättchen'], k: `
bringen Sauerstoff|1
enthalten Hämoglobin|1
geben dem Blut die Farbe|1
häufigste Zellen im Blut|1
jagen Bakterien|2
bilden Antikörper|2
bei Entzündung vermehrt|2
stoppen die Blutung|3
machen eine Kruste|3
helfen beim Gerinnen|3` }],
    wer: `
Ich bin so groß wie deine Faust und mache nie Pause. => Herz
Ich bin die dickste Leitung im Körper. => Aorta
Ich bin dünner als ein Haar, bei mir wechselt der Sauerstoff zur Zelle. => Kapillare
Ich sorge dafür, dass es nur in eine Richtung geht. => Herzklappe
Ich mache aus einer Wunde eine Kruste. => Blutplättchen
Ich hänge in Schulen und Bahnhöfen und spreche mit dir. => Defibrillator`,
    weg: `
Aorta, Vene, Kapillare, *Nerv => Der Nerv leitet Signale und kein Blut.
Vorhof, Kammer, Klappe, *Niere => Die Niere gehört nicht zum Herzen.
A, B, AB, *C => Eine Blutgruppe C gibt es nicht.
Rauchen, Dauerstress, Bewegungsmangel, *Schlaf => Schlaf schützt das Herz, die anderen schaden ihm.`,
    denk: `
Warum ist die Wand der linken Herzkammer dicker als die der rechten? => Sie muss das Blut durch den ganzen Körper pumpen, die rechte nur bis zur nahen Lunge.
Warum schlägt das Herz beim Laufen schneller? => Die Muskeln brauchen mehr Sauerstoff und Nährstoffe und müssen mehr CO₂ loswerden.
Warum spürt man den Puls an Arterien und nicht an Venen? => In den Arterien steht das Blut unter hohem Druck und kommt stoßweise. In den Venen fließt es gleichmäßig.
Warum ist Blutspenden so wichtig? => Blut kann man nicht künstlich herstellen. Es wird bei Unfällen, Operationen und Krankheiten gebraucht und hält nur einige Wochen.`,
    geheim: `
WOHIN PUMPT DIE RECHTE KAMMER => zur Lunge
WAS TRANSPORTIERT SAUERSTOFF => die roten Blutkörperchen
WAS HAELT DAS HERZ GESUND => z. B. Bewegung und nicht rauchen`,
    daten: [{ t: 'Puls in verschiedenen Situationen', i: 'Schläge pro Minute eines 14-Jährigen (Beispiel).', h: () => F.saeulen({ d: [['Schlaf', 55], ['Sitzen', 75], ['Gehen', 95], ['Laufen', 160], ['Sprint', 190]], max: 200, step: 40, val: true, y: 'Schläge' }), q: `
Um wie viel ist der Puls beim Laufen höher als im Sitzen? => um 85 Schläge
Wie oft schlägt das Herz im Schlaf in 8 Stunden? => 55 · 60 · 8 = 26 400-mal
Bei jedem Schlag pumpt das Herz etwa 70 ml. Wie viel ist das im Sitzen pro Minute? => 75 · 70 ml = 5 250 ml, also gut 5 Liter
Ausdauersportler haben oft einen niedrigen Ruhepuls. Warum? => Ihr Herz ist kräftiger und pumpt pro Schlag mehr Blut.` }],
    bild: [{ t: 'Der Aufbau des Herzens', i: 'Achtung: Das Bild zeigt das Herz von vorne. Rechts und links sind vertauscht.', svg: () => F.herz(), l: ['rechter Vorhof', 'rechte Kammer', 'linker Vorhof', 'linke Kammer', 'Hohlvene', 'Aorta', 'Lungenarterie', 'Lungenvene', 'Herzscheidewand'], f: `
In welchen Räumen ist sauerstoffarmes Blut? => im rechten Vorhof und in der rechten Kammer
Welches Gefäß führt in den ganzen Körper? => die Aorta` }, { t: 'Der doppelte Kreislauf', svg: () => F.blutkreis(), l: ['Lungenarterie', 'Lungenvene', 'Aorta (Körperarterie)', 'Körpervene'], f: `
Welche Nummern führen sauerstoffreiches Blut? => 2 und 3
Wo wird CO₂ abgegeben? => in der Lunge` }],
    tun: `
F | Stethoskop selbst gebaut | 2 Trichter, 50 cm Schlauch | Steck auf jedes Ende des Schlauches einen Trichter. ; Halte einen auf die Brust, einen ans Ohr. ; Hör vor und nach 20 Kniebeugen. => Man hört zwei Töne: „bum-bum“. Das sind die Herzklappen beim Schließen. Nach Bewegung schlägt das Herz schneller und lauter.
S | Das Herz in Zahlen | Größe; Gewicht; Schläge pro Tag; Blutmenge pro Minute; Länge aller Blutgefäße; Das schadet ihm; Das tut ihm gut => faustgroß; etwa 300 Gramm; rund 100 000; etwa 5 Liter; rund 100 000 Kilometer; Rauchen, Dauerstress; Bewegung, Schlaf
T | Reise eines roten Blutkörperchens | Erzähle in der Ich-Form eine Runde durch den Körper. => Herzhälften in richtiger Reihenfolge ; Lunge: CO₂ hinaus, Sauerstoff hinein ; enge Kapillaren im Muskel`,
    loes: 'HERZ LUNGE ARTERIE PULS'
  });

  UB.vu({
    id: 'vu-atmung', title: 'Atmung und Organsysteme', area: 'vu-gesundheit', klassen: [4], img: 'MiniHoS_Ruhe_Atmen',
    frage: 'Ausgebreitet wären deine Lungenbläschen so groß wie eine ganze Wohnung. **Wie passt das in deine Brust, und wozu?**',
    kann: ['Du kannst die Atmungsorgane benennen und den Weg der Luft beschreiben.', 'Du kannst den Gasaustausch in den Lungenbläschen erklären.', 'Du kannst zeigen, wie die Organsysteme zusammenarbeiten.'],
    einstieg: 'Luft anhalten und Zeit stoppen (im Sitzen, ohne Wettkampf). Warum hält das niemand lange aus?',
    mehr: 'Lungenmodell aus Flasche und Ballons bauen ; Atemübungen vor der Schularbeit ; Rauchen und Dampfen: Was passiert in der Lunge?',
    info: `
Der Weg der Luft :: **Nase** (wärmt, reinigt, befeuchtet) → Rachen → **Kehlkopf** → **Luftröhre** → **Bronchien** → **Lungenbläschen**
Einatmen :: Das **Zwerchfell** zieht sich zusammen und senkt sich. Der Brustraum wird größer, Luft strömt ein.
Ausatmen :: Das Zwerchfell entspannt sich und hebt sich. Der Brustraum wird kleiner, Luft strömt hinaus.
Gasaustausch :: In rund **300 Millionen Lungenbläschen** geht **Sauerstoff** ins Blut und **CO₂** aus dem Blut in die Luft.
Zahlen :: In Ruhe **12 bis 16 Atemzüge** pro Minute, je etwa ein **halber Liter**. Eingeatmete Luft: 21 % Sauerstoff, ausgeatmete: rund 17 %
Zellatmung :: In den Zellen werden Zucker und Sauerstoff zu **Energie**, CO₂ und Wasser.
Organsysteme :: Verdauung (Nährstoffe), Atmung (Sauerstoff), Kreislauf (Transport), Ausscheidung mit **Nieren** (Abfall), Nerven und Hormone (Steuerung). Nur **gemeinsam** funktionieren sie.
Schäden :: **Rauchen und Dampfen** reizen die Bronchien und zerstören Lungenbläschen. **Asthma**: Die Bronchien verengen sich.`,
    satz: `
In der [Nase] wird die Luft gewärmt und gereinigt.
Die [Luftröhre] teilt sich in zwei Bronchien.
An den Enden der feinsten Bronchien sitzen die [Lungenbläschen].
Dort nimmt das Blut [Sauerstoff] auf.
Das Abfallgas [CO₂] wird ausgeatmet.
Der wichtigste Atemmuskel ist das [Zwerchfell].
Beim Einatmen wird der Brustraum [größer].
In den Zellen entsteht aus Zucker und Sauerstoff [Energie].
Die [Nieren] filtern Abfallstoffe aus dem Blut.
Bei [Asthma] verengen sich die Bronchien.
Mehrere Organe, die zusammenarbeiten, bilden ein [Organsystem].
Ausgeatmete Luft enthält noch etwa [17] Prozent Sauerstoff.`,
    wort: `
Luftröhre = Rohr mit Knorpelspangen vom Kehlkopf zur Lunge
Bronchien = Äste der Luftröhre
Kehlkopf = Hier sitzen die Stimmbänder
Zwerchfell = Muskelplatte zwischen Brust und Bauch
Lungenbläschen = winzige Säckchen für den Gasaustausch
Gasaustausch = Sauerstoff hinein, CO₂ hinaus
Kehldeckel = verschließt beim Schlucken die Luftröhre
Asthma = Krankheit, bei der die Bronchien eng werden
Niere = filtert das Blut und bildet Harn
Harnblase = sammelt den Harn
Rippen = schützen Herz und Lunge
Schleimhaut = hält Staub und Keime fest
Zellatmung = Gewinnung von Energie in der Zelle
Schluckauf = Zucken des Zwerchfells`,
    rf: `
+ Durch die Nase zu atmen ist gesünder als durch den Mund.
+ Die Lunge selbst hat keine Muskeln zum Atmen.
+ Auch die ausgeatmete Luft enthält noch Sauerstoff.
+ Die Nieren filtern das Blut viele Male am Tag.
+ E-Zigaretten können die Lunge schädigen.
- Beim Ausatmen kommt nur CO₂ heraus. => Ausgeatmete Luft enthält vor allem Stickstoff, dazu etwa 17 % Sauerstoff und 4 % CO₂.
- Beim Einatmen hebt sich das Zwerchfell. => Beim Einatmen senkt sich das Zwerchfell.
- Der Gasaustausch findet in der Luftröhre statt. => Der Gasaustausch findet in den Lungenbläschen statt.
- Speiseröhre und Luftröhre sind dasselbe. => Es sind zwei Röhren, der Kehldeckel trennt die Wege.
- Die Organe arbeiten unabhängig voneinander. => Die Organsysteme arbeiten eng zusammen.`,
    folge: [{ t: 'Ein Atemzug', w: 'LUFTIG', s: `
Das Zwerchfell zieht sich zusammen.
Luft strömt durch die Nase.
Sie kommt durch Rachen und Kehlkopf in die Luftröhre.
Die Bronchien verteilen sie.
In den Lungenbläschen geht Sauerstoff ins Blut.
Das Zwerchfell entspannt sich, CO₂ wird ausgeatmet.` }],
    sort: [{ t: 'Welches Organsystem?', g: ['Atmung', 'Verdauung', 'Kreislauf'], k: `
Luftröhre|1
Bronchien|1
Zwerchfell|1
Kehlkopf|1
Magen|2
Dünndarm|2
Leber|2
Bauchspeicheldrüse|2
Herz|3
Aorta|3
Venen|3
Blut|3` }, { t: 'Einatmen oder Ausatmen?', g: ['Einatmen', 'Ausatmen'], k: `
Zwerchfell senkt sich|1
Brustraum wird größer|1
Rippen heben sich|1
Luft strömt ein|1
Zwerchfell hebt sich|2
Brustraum wird kleiner|2
Rippen senken sich|2
Luft mit mehr CO₂|2` }],
    wer: `
Ich bin ein Muskel, und wenn ich zucke, hast du Schluckauf. => Zwerchfell
Bei mir sitzen die Stimmbänder. => Kehlkopf
Wir sind 300 Millionen und winzig klein. => Lungenbläschen
Ich bin die Falltür zwischen Essen und Luft. => Kehldeckel
Wir sind zwei Bohnen und waschen dein Blut. => Nieren
Ich heize und putze die Luft. => Nase`,
    weg: `
Nase, Rachen, Luftröhre, *Speiseröhre => Durch die Speiseröhre geht das Essen, nicht die Luft.
Niere, Harnleiter, Blase, *Lunge => Die Lunge gehört zum Atmungssystem.
Zigarette, Vape, Wasserpfeife, *Asthmaspray => Der Asthmaspray hilft beim Atmen, die anderen schaden der Lunge.
Sauerstoff, Stickstoff, CO₂, *Zucker => Zucker ist kein Gas.`,
    denk: `
Warum hat die Lunge so viele kleine Bläschen statt eines großen Sackes? => Viele kleine Bläschen haben zusammen eine riesige Oberfläche. So kann in kurzer Zeit viel Sauerstoff ins Blut.
Welche Organsysteme arbeiten zusammen, wenn du eine Runde läufst? => Nerven steuern Muskeln, Atmung liefert Sauerstoff, Kreislauf transportiert, Verdauung hat Zucker geliefert, Haut kühlt.
Warum soll man bei Panik langsam ausatmen? => Zu schnelles Atmen macht schwindlig. Langsames Ausatmen beruhigt den Herzschlag und die Nerven.
Warum ist es in einem Klassenzimmer nach einer Stunde stickig? => Der CO₂-Gehalt steigt durch das Ausatmen. Man wird müde und unkonzentriert, Lüften hilft.`,
    geheim: `
WO GEHT SAUERSTOFF INS BLUT => in den Lungenbläschen
WER FILTERT DAS BLUT => die Nieren
WAS ATMEN WIR AUS => Luft mit mehr CO₂`,
    daten: [{ t: 'Was ist in der Luft?', i: 'Anteile in Prozent, gerundet.', h: () => T(['Gas', 'eingeatmete Luft', 'ausgeatmete Luft'], [['Stickstoff', '78', '78'], ['Sauerstoff', '21', '17'], ['CO₂', '0,04', '4'], ['andere (z. B. Argon)', '1', '1']], 'even'), q: `
Welches Gas verändert sich beim Atmen nicht? => Stickstoff
Um wie viele Prozentpunkte sinkt der Sauerstoff? => um 4
Etwa wie oft so viel CO₂ ist in der ausgeatmeten Luft? => rund 100-mal so viel
Warum kann man mit der eigenen Atemluft jemanden beatmen? => Es sind noch etwa 17 % Sauerstoff darin.` }],
    bild: [{ t: 'Die Atmungsorgane', svg: () => F.atmung(), l: ['Nase', 'Kehlkopf', 'Luftröhre', 'Bronchien', 'Lunge', 'Lungenbläschen', 'Zwerchfell'], f: `
Wo findet der Gasaustausch statt? => in den Lungenbläschen
Welcher Muskel trennt Brust und Bauch? => das Zwerchfell` }],
    tun: `
F | Lungenmodell | Plastikflasche ohne Boden, 2 Luftballons, Trinkhalm, Klebeband | Steck einen Ballon an den Halm und führe ihn in den Flaschenhals, dicht abkleben. ; Spanne den halben zweiten Ballon über den offenen Boden. ; Zieh am unteren Ballon und lass los. => Zieht man unten (Zwerchfell), bläht sich der Ballon in der Flasche (Lunge) auf. Der Raum wird größer, Luft strömt ein.
S | Ein Organsystem | Name; Organe; Aufgabe; Arbeitet zusammen mit; Eine Krankheit; So bleibt es gesund => z. B. Ausscheidung; Nieren, Harnleiter, Blase; filtert Abfall aus dem Blut; Kreislauf; Nierensteine; genug trinken
C | Sauerstoff auf Reisen | Zeichne in vier Bildern den Weg eines Sauerstoffteilchens von der Nase bis zum Wadenmuskel. => Nase ; Lungenbläschen ; rotes Blutkörperchen und Herz ; Muskelzelle`,
    loes: 'LUNGE NASE ATEM NIERE'
  });

  UB.vu({
    id: 'vu-nerven', title: 'Gehirn und Nervensystem', area: 'vu-gesundheit', klassen: [4], img: 'MiniHoS_Gesicht_Nachdenken-Idee',
    frage: 'Du liest diesen Satz, kratzt dich am Kopf und denkst an die Jause. **Wer macht das alles gleichzeitig?**',
    kann: ['Du kannst die Teile des Gehirns und ihre Aufgaben nennen.', 'Du kannst erklären, wie Nervenzellen Signale weiterleiten.', 'Du kannst Reflexe beschreiben und Tipps fürs Lernen ableiten.'],
    einstieg: 'Lineal fallen lassen und fangen: Wie viele Zentimeter brauchst du? Und wenn jemand gleichzeitig mit dir redet?',
    mehr: 'Lernplan nach dem Vergessen: heute, morgen, nächste Woche ; Fahrradhelm-Test mit einem Ei ; Optische Täuschungen',
    info: `
Das Gehirn :: Wiegt rund **1,4 Kilogramm**, hat etwa **86 Milliarden** Nervenzellen und verbraucht ein Fünftel unserer Energie.
Großhirn :: Denken, Sprache, Gedächtnis, Bewusstsein. Zwei Hälften, verbunden durch den **Balken**
Kleinhirn und Hirnstamm :: Das **Kleinhirn** steuert Bewegung und Gleichgewicht. Der **Hirnstamm** steuert Atmung, Herzschlag und Schlaf.
Rückenmark :: Liegt geschützt in der **Wirbelsäule**. Verbindung zwischen Gehirn und Körper
Nervenzelle :: **Dendriten** empfangen, der **Zellkörper** verarbeitet, das **Axon** leitet weiter, bis zu 120 Meter pro Sekunde. An der **Synapse** springt das Signal mit Botenstoffen über.
Reflex :: Blitzschnelle Reaktion über das **Rückenmark**, ohne nachzudenken, z. B. Hand weg von der heißen Platte
Lernen :: Beim Üben werden **Verbindungen stärker**. Im **Schlaf** festigt das Gehirn, was du gelernt hast. Pausen und Bewegung helfen.
Schutz :: **Helm** tragen! Alkohol und Drogen stören die Botenstoffe. Zeichen für einen **Schlaganfall**: hängender Mundwinkel, schwacher Arm, undeutliche Sprache: **144**`,
    satz: `
Denken und Sprache steuert das [Großhirn].
Für das Gleichgewicht sorgt das [Kleinhirn].
Atmung und Herzschlag regelt der [Hirnstamm].
Das [Rückenmark] liegt in der Wirbelsäule.
Nervenzellen empfangen Signale mit ihren [Dendriten].
Das lange Kabel der Nervenzelle heißt [Axon].
Die Verbindungsstelle zwischen zwei Nervenzellen heißt [Synapse].
Eine schnelle Reaktion ohne Nachdenken ist ein [Reflex].
Im [Schlaf] festigt das Gehirn das Gelernte.
Durch [Üben] werden Verbindungen im Gehirn stärker.
Beim Radfahren schützt ein [Helm] das Gehirn.
Das Gehirn braucht viel [Sauerstoff] und Zucker.`,
    wort: `
Großhirn = größter Teil des Gehirns, zuständig fürs Denken
Kleinhirn = steuert Bewegung und Gleichgewicht
Rückenmark = Nervenstrang in der Wirbelsäule
Synapse = Kontaktstelle zwischen Nervenzellen
Axon = langer Fortsatz, der Signale weiterleitet
Dendrit = kurzer Fortsatz, der Signale empfängt
Reflex = blitzschnelle Reaktion ohne Nachdenken
Balken = verbindet die zwei Hälften des Großhirns
Hormondrüse = Die Hypophyse im Gehirn ist so eine
Gedächtnis = Speicher für Erinnerungen
Schlaganfall = Ein Teil des Gehirns bekommt kein Blut
Epilepsie = Krankheit, bei der Nervenzellen plötzlich gleichzeitig feuern
Vegetativ = So heißt das Nervensystem, das von allein arbeitet
Botenstoff = überträgt das Signal von Zelle zu Zelle`,
    rf: `
+ Das Gehirn arbeitet auch im Schlaf.
+ Ein Reflex läuft über das Rückenmark.
+ Das Gehirn selbst spürt keinen Schmerz.
+ Verteiltes Lernen hilft mehr als alles am letzten Abend.
+ Handy neben dem Heft lenkt ab, auch wenn es stumm ist.
- Wir benützen nur zehn Prozent unseres Gehirns. => Wir benützen das ganze Gehirn, nur nicht alle Teile gleichzeitig.
- Mit Multitasking lernt man schneller. => Das Gehirn springt hin und her, man lernt langsamer und macht mehr Fehler.
- Das Kleinhirn ist nur bei Kindern vorhanden. => Jeder Mensch hat ein Kleinhirn, es steuert die Bewegungen.
- Nervenzellen berühren sich direkt. => Zwischen ihnen ist ein winziger Spalt, Botenstoffe überbrücken ihn.
- Ein Glas Alkohol hat keine Wirkung auf das Gehirn. => Alkohol verlangsamt Reaktionen und schadet besonders dem jungen Gehirn.`,
    folge: [{ t: 'Hand auf der heißen Herdplatte', w: 'REFLEX', s: `
Die Haut meldet Hitze und Schmerz.
Ein Nerv leitet das Signal zum Rückenmark.
Das Rückenmark schaltet sofort um.
Ein Befehl läuft zum Armmuskel.
Der Muskel zieht die Hand zurück.
Erst jetzt meldet das Gehirn: Aua!` }],
    sort: [{ t: 'Wer steuert das?', g: ['Großhirn', 'Kleinhirn', 'Hirnstamm'], k: `
Vokabel lernen|1
eine Entscheidung treffen|1
sprechen|1
sich an Oma erinnern|1
Rad fahren im Gleichgewicht|2
flüssige Bewegungen|2
auf einem Bein stehen|2
Atmung im Schlaf|3
Herzschlag|3
Schluckreflex|3
Schlaf und Wachsein|3` }, { t: 'Hilft es beim Lernen?', g: ['hilft', 'hilft nicht'], k: `
kurze Pausen|1
genug Schlaf|1
Stoff jemandem erklären|1
nach einem Tag wiederholen|1
frische Luft|1
Handy am Tisch|2
Lernen bis Mitternacht|2
nur durchlesen|2
Musik mit Text laut|2` }],
    wer: `
Ich wiege wenig, aber brauche ein Fünftel deiner Energie. => Gehirn
Ohne mich fällst du vom Fahrrad. => Kleinhirn
Ich bin schneller als dein Denken. => Reflex
Ich bin ein winziger Spalt, über den Botenstoffe springen. => Synapse
Ich wohne in der Wirbelsäule. => Rückenmark
Ich sorge dafür, dass du im Schlaf weiteratmest. => Hirnstamm`,
    weg: `
Großhirn, Kleinhirn, Hirnstamm, *Kniescheibe => Die Kniescheibe ist ein Knochen.
Axon, Dendrit, Synapse, *Arterie => Die Arterie ist ein Blutgefäß.
Lidschluss, Kniesehnenreflex, Husten, *Rechnen => Rechnen ist kein Reflex, man muss nachdenken.
Schlaf, Pausen, Bewegung, *Alkohol => Alkohol schadet dem Gehirn.`,
    denk: `
Warum ist es gut, dass Reflexe nicht über das Großhirn laufen? => Der Weg ist kürzer. Man reagiert schneller und wird weniger verletzt.
Wie würdest du nach diesem Kapitel für eine LZK lernen? => früh beginnen, in kleinen Teilen, wiederholen, sich abfragen lassen, Pausen, genug schlafen, Handy weg
Warum kann ein Mensch nach einem Schlaganfall oft neu sprechen lernen? => Das Gehirn kann umlernen. Andere Bereiche übernehmen durch Üben Aufgaben.
Warum dürfen Jugendliche keinen Alkohol trinken, obwohl sie fast erwachsen sind? => Das Gehirn entwickelt sich bis etwa 25. Alkohol kann diese Entwicklung stören und macht schneller abhängig.`,
    geheim: `
WAS SCHUETZT DAS GEHIRN => der Schädel und ein Helm
WANN FESTIGT SICH GELERNTES => im Schlaf
WER IST SCHNELLER ALS DAS DENKEN => der Reflex`,
    daten: [{ t: 'Wie viel bleibt hängen?', i: 'So viele von 20 gelernten Wörtern wusste eine Klasse nach einer Woche (Beispiel).', h: () => F.saeulen({ d: [['1-mal|gelernt', 5], ['1-mal, 3 Stunden|lang', 8], ['3-mal|wiederholt', 15], ['3-mal und|erklärt', 18]], max: 20, step: 5, val: true, y: 'Wörter' }), q: `
Mit welcher Methode wusste die Klasse am meisten? => dreimal wiederholt und jemandem erklärt
Wie viele Wörter mehr bringt dreimaliges Wiederholen statt einmaligem Lernen? => 10 Wörter
Was lernst du daraus für die nächste LZK? => früh beginnen, öfter kurz wiederholen und den Stoff erklären` }],
    bild: [{ t: 'Das Gehirn von der Seite', svg: () => F.gehirn(), l: ['Großhirn', 'Kleinhirn', 'Hirnstamm', 'Rückenmark', 'Zwischenhirn', 'Hypophyse (Hirnanhangsdrüse)'], f: `
Welcher Teil ist am größten? => das Großhirn
Welcher Teil steuert die Atmung? => der Hirnstamm` }, { t: 'Eine Nervenzelle', svg: () => F.nervenzelle(), l: ['Zellkörper', 'Zellkern', 'Dendrit', 'Axon', 'Synapse'], f: `
In welche Richtung läuft das Signal? => vom Zellkörper über das Axon zur Synapse
Wie überwindet das Signal den Spalt? => mit Botenstoffen` }],
    tun: `
F | Reaktionstest | Lineal (30 cm), Partnerin oder Partner | Eine Person hält das Lineal, die andere hält zwei Finger bei 0 cm bereit. ; Lineal ohne Vorwarnung fallen lassen, fangen, ablesen. ; Fünf Versuche, dann noch einmal mit einer Rechenaufgabe nebenbei. => Meist fängt man bei 15 bis 20 cm. Mit Ablenkung dauert es länger. Darum ist das Handy im Straßenverkehr so gefährlich.
S | Mein Lernplan | Fach und Thema; Tag 1; Tag 2; Tag 4; Tag 7; So prüfe ich mich; Meine Pause => z. B. VU, Nervensystem; Infoblatt lesen, Karten schreiben; Karten wiederholen; Blatt 5 lösen; alles erklären; Üben am Bildschirm; 10 Minuten hinausgehen
C | Kampf um die Aufmerksamkeit | Zeichne in vier Bildern, was im Gehirn passiert, wenn beim Lernen das Handy vibriert. => Konzentration ; Vibration, Signal ; Gedankenfaden reißt ; Neustart dauert Minuten`,
    loes: 'GEHIRN NERVEN DENKEN HELM'
  });

  UB.vu({
    id: 'vu-naehrstoffe', title: 'Nährstoffe chemisch betrachtet', area: 'vu-gesundheit', klassen: [4], img: 'MiniHoS_Forschen_Prisma',
    frage: 'Zucker, Öl und Schweinsschnitzel bestehen fast aus denselben Atomen. **Warum sind sie dann so verschieden?**',
    kann: ['Du kannst den chemischen Aufbau von Kohlenhydraten, Fetten und Eiweißen beschreiben.', 'Du kannst Nachweise für Stärke, Fett und Eiweiß durchführen.', 'Du kannst erklären, wofür der Körper die Nährstoffe braucht und wie Alkohol entsteht.'],
    einstieg: 'Milch, Zitronensaft und ein Glas: Was passiert beim Mischen? Vermutung aufschreiben, dann ausprobieren.',
    mehr: 'Molekülmodelle aus Knetmasse und Zahnstochern ; Joghurt selbst machen ; Ei kochen, braten, in Essig legen: Eiweiß verändert sich',
    info: `
Drei Atome :: **Kohlenstoff (C), Wasserstoff (H), Sauerstoff (O)** stecken in allen drei Nährstoffen. Eiweiß enthält dazu **Stickstoff (N)**.
Einfache Zucker :: **Traubenzucker (Glucose)** C₆H₁₂O₆. Er geht rasch ins Blut.
Doppelzucker und Vielfachzucker :: Haushaltszucker besteht aus **zwei** Teilen. **Stärke** und **Cellulose** sind lange Ketten aus Traubenzucker.
Fette :: **Glycerin + drei Fettsäuren**. **Gesättigt**: meist fest (Butter). **Ungesättigt**: meist flüssig (Raps-, Olivenöl)
Eiweiße (Proteine) :: Ketten aus **20 verschiedenen Aminosäuren**. Die Reihenfolge entscheidet, was entsteht: Muskel, Haar, Enzym
Denaturieren :: **Hitze oder Säure** zerstört die Form der Eiweiße. Darum wird das Ei fest und die Milch gerinnt.
Alkohol :: **Hefepilze** machen aus Zucker **Ethanol (C₂H₅OH) und CO₂**. Das heißt Gärung. Alkohol ist ein **Zellgift**.
Nachweise :: **Stärke**: Jod wird blauschwarz. **Fett**: Fettfleck am Papier. **Eiweiß**: gerinnt mit Hitze oder Säure`,
    satz: `
Alle Nährstoffe enthalten Kohlenstoff, Wasserstoff und [Sauerstoff].
Eiweiß enthält zusätzlich [Stickstoff].
Traubenzucker nennt man auch [Glucose].
Stärke ist eine lange Kette aus [Traubenzucker].
Ein Fett besteht aus Glycerin und drei [Fettsäuren].
Ungesättigte Fette sind bei Zimmertemperatur meist [flüssig].
Eiweiße bestehen aus [Aminosäuren].
Es gibt [20] verschiedene Bausteine für Eiweiße.
Durch Hitze wird Eiweiß [fest].
Stärke färbt sich mit [Jod] blauschwarz.
Aus Zucker machen Hefepilze [Alkohol] und CO₂.
Dieser Vorgang heißt [Gärung].`,
    wort: `
Glucose = Fachwort für Traubenzucker
Stärke = Vielfachzucker in Erdäpfeln und Getreide
Cellulose = Vielfachzucker, daraus bestehen Zellwände
Glycerin = Baustein jedes Fettes
Fettsäure = drei davon hängen am Glycerin
Protein = anderes Wort für Eiweiß
Aminosäure = Baustein der Eiweiße
Enzym = Eiweiß, das Reaktionen im Körper beschleunigt
Gärung = Hefepilze machen aus Zucker Alkohol
Ethanol = chemischer Name für Trinkalkohol
Molekül = Teilchen aus mehreren Atomen
Kohlenstoff = Element mit dem Zeichen C
Stickstoff = Element mit dem Zeichen N, steckt in Eiweiß
Nachweis = Versuch, der zeigt, ob ein Stoff enthalten ist`,
    rf: `
+ Traubenzucker geht schneller ins Blut als Stärke.
+ Enzyme sind Eiweiße.
+ Unser Körper kann Cellulose nicht verdauen.
+ Fett liefert pro Gramm mehr als doppelt so viel Energie wie Zucker.
+ Beim Brotbacken entsteht CO₂, das den Teig lockert.
- Stärke schmeckt sofort süß. => Stärke schmeckt nicht süß, erst der Speichel zerlegt sie in süßen Zucker.
- Alle Fette sind fest. => Öle sind flüssige Fette.
- Ein gekochtes Ei wird beim Abkühlen wieder flüssig. => Das Eiweiß ist denaturiert, das lässt sich nicht rückgängig machen.
- Fett enthält Stickstoff. => Stickstoff ist in Eiweiß enthalten, nicht in Fett.
- Alkohol ist ein harmloser Nährstoff. => Alkohol ist ein Zellgift.`,
    folge: [{ t: 'Stärkenachweis im Erdapfel', w: 'STÄRKE', s: `
Schneide eine Scheibe von einem rohen Erdapfel ab.
Leg sie in eine Petrischale.
Zieh Schutzbrille und Handschuhe an.
Gib einen Tropfen Jodlösung darauf.
Beobachte: Die Stelle wird blauschwarz.
Schreib das Ergebnis ins Protokoll.` }],
    sort: [{ t: 'Kohlenhydrat, Fett oder Eiweiß?', g: ['Kohlenhydrat', 'Fett', 'Eiweiß'], k: `
Glucose|1
Stärke|1
Cellulose|1
Haushaltszucker|1
Glycerin|2
Fettsäure|2
Rapsöl|2
Butter|2
Aminosäure|3
Enzym|3
enthält Stickstoff|3
Muskelfaser|3` }, { t: 'Gesättigt oder ungesättigt?', g: ['viele gesättigte Fettsäuren', 'viele ungesättigte Fettsäuren'], k: `
Butter|1
Kokosfett|1
Schmalz|1
Speck|1
Olivenöl|2
Rapsöl|2
Kernöl|2
Leinöl|2` }],
    wer: `
Ich habe die Formel C₆H₁₂O₆. => Traubenzucker (Glucose)
Ich bin eine Kette aus 20 verschiedenen Bausteinen. => Eiweiß (Protein)
Mit Jod werde ich blauschwarz. => Stärke
Ich bestehe aus Glycerin und drei langen Schwänzen. => Fett
Ich mache aus Zucker Alkohol und lasse Teig aufgehen. => Hefe
Ich gebe Holz und Papier Halt, aber du kannst mich nicht verdauen. => Cellulose`,
    weg: `
Glucose, Stärke, Cellulose, *Glycerin => Glycerin ist ein Baustein der Fette, die anderen sind Kohlenhydrate.
C, H, O, *Fe => Fe ist Eisen und kein Grundbaustein der Nährstoffe.
kochen, braten, Säure dazugeben, *kühlen => Kühlen denaturiert Eiweiß nicht.
Enzym, Haar, Muskel, *Öl => Öl ist Fett, die anderen bestehen aus Eiweiß.`,
    denk: `
Warum bekommt man von Traubenzucker schnell Energie, von Vollkornbrot aber länger? => Traubenzucker geht direkt ins Blut. Stärke im Vollkornbrot muss erst langsam zerlegt werden.
Warum können Kühe Gras verdauen und wir nicht? => Kühe haben Bakterien im Magen, die Cellulose zerlegen. Uns fehlen die passenden Enzyme.
Warum ist hohes Fieber gefährlich? => Bei sehr hoher Temperatur verlieren Eiweiße und Enzyme ihre Form. Dann arbeitet der Körper nicht mehr richtig.
Warum löst sich Öl nicht in Wasser, mit Spülmittel aber schon? => Fett und Wasser stoßen einander ab. Spülmittel hat eine Seite, die Fett mag, und eine, die Wasser mag.`,
    geheim: `
WORAUS BESTEHT EIWEISS => aus Aminosäuren
WAS MACHT HEFE AUS ZUCKER => Alkohol und CO₂
WOMIT WEIST MAN STAERKE NACH => mit Jod`,
    daten: [{ t: 'Drei Nährstoffe im Vergleich', h: () => T(['', 'Kohlenhydrate', 'Fette', 'Eiweiße'], [['Elemente', 'C, H, O', 'C, H, O', 'C, H, O, N'], ['Bausteine', 'Traubenzucker', 'Glycerin und Fettsäuren', 'Aminosäuren'], ['Aufgabe', 'schnelle Energie', 'Energiespeicher, Schutz', 'Aufbau, Enzyme'], ['Nachweis', 'Jod (Stärke)', 'Fettfleck', 'gerinnt mit Säure']], 'even'), q: `
Welches Element kommt nur in Eiweißen vor? => Stickstoff (N)
Wie heißen die Bausteine der Fette? => Glycerin und Fettsäuren
Du gibst Essig in Milch, und sie flockt aus. Welchen Nährstoff hast du nachgewiesen? => Eiweiß
Ein Papier zeigt einen durchscheinenden Fleck, der nicht trocknet. Was war im Lebensmittel? => Fett` }],
    tun: `
F | Topfen selbst gemacht | 250 ml Milch, 2 Esslöffel Zitronensaft, Topf, Sieb, Tuch | Erwärme die Milch lauwarm. ; Rühr den Zitronensaft ein und warte 10 Minuten. ; Gieß alles durch ein Tuch. => Die Säure lässt das Milcheiweiß gerinnen. Im Tuch bleibt Topfen, durch rinnt die gelbliche Molke.
F | Gärung im Ballon | 2 Flaschen, 2 Ballons, Germ, Zucker, warmes Wasser | Flasche A: Germ, Wasser, Zucker. Flasche B: Germ, Wasser ohne Zucker. ; Ballons darüberstülpen. ; Nach einer Stunde vergleichen. => Nur Ballon A bläst sich deutlich auf. Die Hefe braucht Zucker, um CO₂ und Alkohol zu bilden.
S | Ein Stoff im Steckbrief | Name; Formel oder Bausteine; Gruppe; Vorkommen; Aufgabe im Körper; Nachweis => z. B. Glucose; C₆H₁₂O₆; Einfachzucker; Obst, Honig; schnelle Energie; Teststreifen`,
    loes: 'ENZYM FETT GLUCOSE MOLEKÜL'
  });

  UB.vu({
    id: 'vu-schwanger', title: 'Liebe, Verhütung, Schwangerschaft, Geburt', area: 'vu-gesundheit', klassen: [4], img: 'MiniHoS_Erklaeren_Diagramm', ernst: true,
    frage: 'Am Anfang bist du kleiner als der Punkt am Ende dieses Satzes. **Wie wird daraus in neun Monaten ein Mensch?**',
    kann: ['Du kannst Zyklus, Befruchtung und Entwicklung im Mutterleib beschreiben.', 'Du kennst Verhütungsmethoden und kannst dich vor Krankheiten schützen.', 'Du kannst erklären, was zu einer guten Beziehung gehört und wo es Hilfe gibt.'],
    einstieg: 'Drei Zettel ohne Namen: Was gehört zu einer guten Beziehung? Was geht gar nicht? Sammeln und ordnen.',
    mehr: 'Hebamme oder Beratungsstelle in die Klasse einladen ; HPV-Impfung: Informationen vom Gesundheitsministerium ; Interview mit den eigenen Eltern: Wie war das, als ich auf die Welt kam?',
    info: `
Beziehung :: **Respekt, Vertrauen, Ehrlichkeit**. Alles, was zwei tun, wollen **beide**. Niemand darf überreden oder drängen. Liebe gibt es zwischen Mann und Frau, Frau und Frau, Mann und Mann.
Der Zyklus :: Etwa **28 Tage**, bei Jugendlichen oft unregelmäßig. In der Mitte reift eine Eizelle: **Eisprung**. Ohne Befruchtung folgt die Regelblutung.
Befruchtung :: Eine **Samenzelle** verschmilzt im **Eileiter** mit der **Eizelle**. Der Keim nistet sich in der **Gebärmutter** ein.
Schwangerschaft :: Rund **40 Wochen**. **Embryo** (bis zur 10. Woche), dann **Fötus**. Über **Plazenta** und **Nabelschnur** bekommt das Kind Sauerstoff und Nahrung.
Geburt :: **Wehen** öffnen den Muttermund, Presswehen bringen das Kind zur Welt. Hebammen helfen. Manchmal ist ein **Kaiserschnitt** nötig.
Verhütung :: **Kondom** (schützt auch vor Krankheiten), **Pille**, Spirale, Hormonring. „Aufpassen“ ist **keine** sichere Methode. Notfall: **Pille danach** möglichst rasch aus der Apotheke
Krankheiten :: **HIV, Chlamydien, HPV** und andere werden beim Sex übertragen. Kondome schützen. Gegen HPV gibt es eine **kostenlose Impfung** für Jugendliche.
Hilfe :: Frauenärztin, First-Love-Ambulanz, Beratungsstellen, **Rat auf Draht 147**. Gespräche sind vertraulich.`,
    satz: `
In einer guten Beziehung achten beide auf [Respekt].
Der weibliche Zyklus dauert im Durchschnitt [28] Tage.
Wenn eine Eizelle reif ist, kommt es zum [Eisprung].
Die Befruchtung findet im [Eileiter] statt.
Das Kind wächst in der [Gebärmutter] heran.
Es bekommt Nahrung und Sauerstoff durch die [Nabelschnur].
Eine Schwangerschaft dauert rund [40] Wochen.
Die Geburt beginnt mit den [Wehen].
Bei der Geburt hilft eine [Hebamme].
Das [Kondom] schützt vor Schwangerschaft und vor Krankheiten.
Die [Pille] schützt nicht vor ansteckenden Krankheiten.
Gegen HPV gibt es eine [Impfung].`,
    wort: `
Zyklus = Zeit vom ersten Tag der Regel bis zur nächsten
Eisprung = Eine reife Eizelle verlässt den Eierstock
Eileiter = verbindet Eierstock und Gebärmutter
Embryo = Kind im Bauch bis zur 10. Schwangerschaftswoche
Fötus = Kind im Bauch ab der 11. Schwangerschaftswoche
Plazenta = Mutterkuchen, versorgt das Kind
Nabelschnur = Verbindung zwischen Kind und Mutterkuchen
Wehen = Zusammenziehen der Gebärmutter vor der Geburt
Hebamme = Fachfrau für Schwangerschaft und Geburt
Kondom = Verhütungsmittel aus Latex für den Mann
Verhütung = Maßnahmen gegen eine ungewollte Schwangerschaft
Zwillinge = zwei Kinder in einer Schwangerschaft
Chlamydien = Bakterien, die unfruchtbar machen können
Zustimmung = Beide sagen frei und klar Ja`,
    rf: `
+ Das Kondom schützt vor vielen Geschlechtskrankheiten.
+ Alkohol und Rauchen in der Schwangerschaft schaden dem Kind.
+ Jeder darf jederzeit Nein sagen, auch wenn vorher Ja gesagt wurde.
+ Eineiige Zwillinge entstehen aus einer einzigen Eizelle.
+ Beratungsstellen helfen Jugendlichen vertraulich.
- Beim ersten Mal kann man nicht schwanger werden. => Auch beim ersten Mal ist eine Schwangerschaft möglich.
- Verhütung ist allein Sache des Mädchens. => Beide sind verantwortlich.
- Die Pille schützt vor HIV. => Nur das Kondom schützt vor HIV und anderen Krankheiten.
- Wenn jemand schweigt, ist er oder sie einverstanden. => Nur ein klares, freies Ja ist eine Zustimmung.
- Aids bekommt man durch Händeschütteln. => HIV wird durch Blut und beim ungeschützten Sex übertragen, nicht im Alltag.`,
    folge: [{ t: 'Neun Monate', w: 'GEBURT', s: `
Eizelle und Samenzelle verschmelzen.
Der Keim nistet sich in der Gebärmutter ein.
4. Woche nach der Befruchtung: Das Herz beginnt zu schlagen.
12. Woche: Alle Organe sind angelegt.
20. Woche: Die Mutter spürt die Bewegungen.
40. Woche: Das Kind kommt auf die Welt.` }],
    sort: [{ t: 'Verhütung im Überblick', g: ['mit Hormonen', 'ohne Hormone', 'keine sichere Verhütung'], k: `
Pille|1
Hormonring|1
Hormonspirale|1
Hormonpflaster|1
Kondom|2
Kupferspirale|2
Diaphragma|2
„Aufpassen“|3
Tage zählen ohne Schulung|3
Hoffen|3` }, { t: 'Gute Beziehung oder Warnzeichen?', g: ['gute Beziehung', 'Warnzeichen'], k: `
Beide dürfen Nein sagen|1
Man kann über alles reden|1
Zeit für Freunde ist okay|1
Streit ohne Drohungen|1
kontrolliert das Handy|2
„Wenn du mich liebst, dann …“|2
macht dich vor anderen schlecht|2
will Fotos und droht|2` }],
    wer: `
Ich komme jeden Monat, wenn keine Befruchtung stattfindet. => Regelblutung
Ich versorge das Kind neun Monate lang. => Plazenta mit Nabelschnur
Ich helfe Kindern auf die Welt. => Hebamme
Ich bin dünn, aus Latex und schütze doppelt. => Kondom
Ich bin frei, klar und jederzeit widerrufbar. => Zustimmung`,
    weg: `
Kondom, Pille, Spirale, *Hoffen => Hoffen ist keine Verhütung.
Eierstock, Eileiter, Gebärmutter, *Hoden => Die Hoden gehören zu den männlichen Geschlechtsorganen.
Respekt, Vertrauen, Ehrlichkeit, *Kontrolle => Kontrolle ist ein Warnzeichen.
HIV, Chlamydien, HPV, *Schnupfen => Schnupfen ist keine Geschlechtskrankheit.`,
    denk: `
Warum sollen Schwangere keinen Alkohol trinken und nicht rauchen? => Die Gifte gelangen über die Nabelschnur zum Kind. Es kann zu klein bleiben oder bleibende Schäden haben.
Eine Freundin sagt: „Er will, aber ich bin nicht sicher.“ Was rätst du ihr? => Unsicher heißt Nein. Sie muss nichts tun. Wer sie mag, wartet. Mit einer Vertrauensperson oder 147 reden.
Warum sollen beide über Verhütung reden, bevor etwas passiert? => Beide tragen die Folgen. So kann man in Ruhe entscheiden und ist nicht überrumpelt.
Welche Hilfe gibt es, wenn eine Jugendliche ungeplant schwanger ist? => Ärztin, Schwangerenberatung (vertraulich, kostenlos), Eltern oder andere Vertrauenspersonen, Schulärztin, 147`,
    geheim: `
WAS SCHUETZT DOPPELT => das Kondom
WIE LANGE DAUERT ES => rund 40 Wochen
WAS HEISST SCHWEIGEN => nicht Ja`,
    daten: [{ t: 'So wächst das Kind', i: 'Durchschnittliche Größe in Zentimetern.', h: () => F.saeulen({ d: [['8. Woche', 2], ['12. Woche', 6], ['20. Woche', 25], ['30. Woche', 40], ['40. Woche', 51]], max: 60, step: 10, val: true, y: 'cm' }), q: `
Wie groß ist das Kind in der 20. Woche ungefähr? => etwa 25 cm
Um wie viel wächst es von der 20. bis zur 40. Woche? => um etwa 26 cm
Was ist in der 12. Woche schon fertig angelegt? => alle Organe
Warum sind Vorsorgeuntersuchungen wichtig (in Österreich der Eltern-Kind-Pass)? => Probleme bei Mutter und Kind werden früh erkannt und können behandelt werden.` }],
    tun: `
S | Verhütungsmittel im Vergleich | Name; So wirkt es; Vorteile; Nachteile; Schützt vor Krankheiten?; Das bekommt man bei => z. B. Kondom; Samenzellen gelangen nicht in die Scheide; überall erhältlich, keine Hormone; kann reißen, richtige Anwendung nötig; ja; Drogerie, Apotheke, Supermarkt
T | Antwort an Lena | Lena (14) schreibt an eine Zeitung: „Mein Freund wird sauer, wenn ich Nein sage.“ Schreib ihr eine Antwort. => Sie hat recht, Nein ist erlaubt ; Druck ist ein Warnzeichen ; konkrete Hilfe nennen
I | Fragen an eine Hebamme | Überlege vier Fragen für einen Besuch in der Klasse. => Wie viele Geburten haben Sie begleitet? ; Was hilft gegen die Schmerzen? ; Was macht der Partner? ; Was war Ihr schönster Moment?`,
    loes: 'RESPEKT LEBEN SCHUTZ'
  });

  UB.vu({
    id: 'vu-sucht', title: 'Sucht und Vorbeugung', area: 'vu-gesundheit', klassen: [4], img: 'MiniHoS_Geste_Stopp', ernst: true,
    frage: 'Niemand nimmt sich vor, süchtig zu werden. **Wie wird aus „nur einmal“ ein Zwang?**',
    kann: ['Du kannst erklären, was Sucht ist und wie sie entsteht.', 'Du kennst die Wirkung und die Risiken von Nikotin, Alkohol und anderen Drogen.', 'Du kannst Nein sagen und weißt, wo es Hilfe gibt.'],
    einstieg: 'Linie im Raum: „Kann süchtig machen“ von 0 bis 10. Begriffe ziehen (Handy, Snus, Kaffee, Glücksspiel, Sport) und sich aufstellen.',
    mehr: 'VIVID (Fachstelle für Suchtprävention in Graz) einladen ; Eine Woche ohne Social Media: Protokoll ; Rollenspiel: zehn Arten, Nein zu sagen',
    info: `
Was ist Sucht? :: Man **muss** etwas immer wieder tun oder nehmen, obwohl es schadet. Sucht ist eine **Krankheit**, keine Schwäche.
Zeichen :: **Zwang**, Verlust der Kontrolle, immer mehr davon, **Entzug** (Zittern, Unruhe), andere Dinge werden unwichtig
Mit und ohne Stoff :: **Stoffe**: Nikotin, Alkohol, Medikamente, illegale Drogen. **Verhalten**: Glücksspiel, Gaming, Social Media, Kaufen
Im Gehirn :: Drogen lösen viel **Dopamin** aus, den Botenstoff für Belohnung. Das Gehirn gewöhnt sich daran und verlangt nach mehr. Das **junge Gehirn** ist besonders gefährdet.
Nikotin :: Zigaretten, **Snus, Nikotinbeutel, Vapes** machen sehr schnell abhängig. Rauchen verursacht Krebs, Herzinfarkt und Lungenkrankheiten. Alles mit Nikotin ist erst **ab 18** erlaubt.
Alkohol :: Schadet Leber, Herz, Gehirn. In Österreich: unter **16 nichts**, Bier und Wein ab 16, **Schnaps ab 18**. Bewusstlos? Stabile Seitenlage und **144**
Illegale Drogen :: Cannabis, Kokain, Ecstasy, Opioide. Niemand weiß, **was wirklich drin ist**. Gefahr für Psyche, Körper und Zukunft, oft schon beim ersten Mal
Schutz und Hilfe :: Gute Freunde, Hobbys, reden, **Nein sagen**. **VIVID** Graz, Schulpsychologie, **Rat auf Draht 147**, Rauchfrei-Telefon 0800 810 013`,
    satz: `
Sucht ist eine [Krankheit].
Wenn jemand aufhört und zittert oder unruhig ist, nennt man das [Entzug].
Glücksspiel ist eine Sucht ohne [Stoff].
Im Gehirn lösen Drogen den Botenstoff [Dopamin] aus.
In Zigaretten, Snus und Vapes steckt meist [Nikotin].
Alkohol schadet vor allem der [Leber].
Unter 16 Jahren ist in Österreich jeder [Alkohol] verboten.
Hochprozentigen Alkohol darf man erst ab [18] trinken.
Besonders gefährdet ist das [Gehirn] von Jugendlichen.
Bei illegalen Drogen weiß niemand, was wirklich [drin] ist.
Eine bewusstlose Person bringt man in die stabile [Seitenlage].
Wer Hilfe sucht, zeigt [Stärke].`,
    wort: `
Sucht = Krankheit, bei der man die Kontrolle verliert
Entzug = Beschwerden, wenn der Stoff fehlt
Nikotin = Nervengift aus der Tabakpflanze
Dopamin = Botenstoff für Belohnung im Gehirn
Rückfall = Nach einer Pause beginnt man wieder
Vorbeugung = Maßnahmen, damit etwas gar nicht erst passiert
Leberzirrhose = schwere Krankheit durch zu viel Alkohol
Cannabis = Droge aus der Hanfpflanze
Snus = Tabakbeutel, den man unter die Lippe legt
Gruppendruck = Andere drängen dich mitzumachen
Therapie = Behandlung mit Fachleuten
Dealer = Person, die illegal Drogen verkauft
Promille = Maß für den Alkohol im Blut
Glücksspiel = Einsatz von Geld, bei dem fast immer die Bank gewinnt`,
    rf: `
+ Sucht kann jeden treffen, egal ob arm oder reich.
+ Nikotinbeutel machen genauso abhängig wie Zigaretten.
+ Auch Medikamente können süchtig machen.
+ Alkohol wirkt bei Jugendlichen stärker als bei Erwachsenen.
+ Mit Hilfe schaffen viele den Ausstieg.
- Wer süchtig ist, hat einfach keinen Willen. => Sucht ist eine Krankheit, sie verändert das Gehirn.
- Vapes enthalten nur harmlosen Wasserdampf. => Der Dampf enthält oft Nikotin und schädliche Stoffe.
- Kaffee und kalte Duschen machen schnell wieder nüchtern. => Nur die Zeit hilft, die Leber baut Alkohol langsam ab.
- Einmal probieren kann nie gefährlich sein. => Schon ein einziges Mal kann eine Vergiftung oder schwere Angst auslösen.
- Freunde lässt man in Ruhe, wenn sie zu viel nehmen. => Freunde schauen hin, reden an und holen Hilfe.`,
    folge: [{ t: 'Der Weg in die Sucht', w: 'ZWANG', s: `
Neugier oder Gruppendruck: das erste Mal
Man greift immer öfter danach, zum Beispiel bei Stress.
Es wird zur Gewohnheit, man braucht mehr.
Ohne geht es einem schlecht.
Alles dreht sich darum, Freunde und Schule leiden.` }, { t: 'Notfall: Jemand ist bewusstlos', w: 'RETTEN', s: `
Bleib da und sprich die Person laut an.
Prüfe, ob sie atmet.
Ruf 144 an und sag ehrlich, was genommen wurde.
Atmet sie, dreh sie in die stabile Seitenlage.
Halte sie warm und beobachte die Atmung.
Warte, bis die Rettung da ist.` }],
    sort: [{ t: 'Sucht mit oder ohne Stoff?', g: ['mit Stoff', 'ohne Stoff (Verhalten)'], k: `
Nikotin|1
Alkohol|1
Schlaftabletten|1
Cannabis|1
Kokain|1
Glücksspiel|2
Gaming|2
Social Media|2
Kaufen|2` }, { t: 'Schutz oder Risiko?', g: ['schützt', 'erhöht das Risiko'], k: `
Menschen, denen du vertraust|1
Sport oder Musik mit anderen|1
Nein sagen können|1
Probleme besprechen|1
Langeweile jeden Abend|2
Freunde, die drängen|2
Drogen als Trost|2
niemandem davon erzählen|2` }],
    wer: `
Ich bin der Botenstoff für Belohnung. => Dopamin
Ich stecke in Snus und Vapes und mache rasch abhängig. => Nikotin
Ich komme, wenn der Stoff fehlt. => Entzug
Ich sage: „Sei nicht feig, alle tun es!“ => Gruppendruck
Ich höre zu und verrate nichts. => Beratungsstelle`,
    weg: `
Zigarette, Snus, Nikotinbeutel, *Kaugummi ohne Zusatz => Der Kaugummi enthält kein Nikotin.
Zwang, Entzug, Kontrollverlust, *Durst => Durst ist normal und kein Zeichen von Sucht.
VIVID, Rat auf Draht, Schulärztin, *Dealer => Der Dealer verdient an der Sucht.
Leber, Gehirn, Herz, *Fingernagel => Der Fingernagel wird durch Alkohol nicht geschädigt.`,
    denk: `
Warum sind Jugendliche stärker gefährdet als Erwachsene? => Ihr Gehirn ist noch im Umbau. Der Teil für Belohnung ist schon stark, der für Kontrolle noch nicht fertig.
Dein Freund braucht jeden Tag Snus. Wie sprichst du ihn an? => unter vier Augen, ruhig, ohne Vorwurf: „Ich mache mir Sorgen.“ Hilfe anbieten und nicht mitmachen.
Glücksspiel-Apps schenken am Anfang Guthaben. Warum? => Man soll gewinnen und Lust bekommen. Danach verliert man fast immer eigenes Geld.
Warum trinken manche Erwachsene Alkohol, obwohl er schädlich ist? => Er ist erlaubt, gehört zu vielen Festen und wird beworben. Trotzdem ist er ein Zellgift und macht viele abhängig.`,
    geheim: `
WAS IST SUCHT => eine Krankheit
WER HILFT OHNE NAMEN => z. B. Rat auf Draht 147
WAS DARF ICH SAGEN => Nein`,
    daten: [{ t: 'Rauchen kostet', i: 'Eine Packung kostet etwa 7 Euro. So viel gibt jemand aus, der jeden Tag eine Packung raucht.', h: () => F.saeulen({ d: [['1 Woche', 49], ['1 Monat', 210], ['3 Monate', 630], ['1 Jahr', 2555]], max: 3000, step: 500, val: true, y: 'Euro' }), q: `
Wie viel kostet Rauchen in einem Jahr? => 2 555 Euro
Wie viel ist das in zehn Jahren? => 25 550 Euro
Was könntest du dir um das Geld eines Jahres leisten? => z. B. ein gutes Fahrrad, einen Führerschein, eine Reise
Das Geld ist nicht der größte Schaden. Was ist noch schlimmer? => Krankheiten wie Krebs, Herzinfarkt und Lungenschäden, früherer Tod` }],
    tun: `
T | Zehn Arten, Nein zu sagen | Schreib eine Szene auf einer Party: Jemand drängt dich. Zeig drei verschiedene Antworten. => klar: „Nein, danke.“ ; witzig oder mit Ausrede ; gehen und Freunde mitnehmen
D | Das Handy gehört in der Schule verboten. | weniger Ablenkung; mehr Gespräche in der Pause; Schutz vor Sucht => man muss den Umgang lernen; nützlich im Unterricht; im Notfall erreichbar
S | Meine Schutzliste | Das macht mir Freude; Das hilft mir bei Stress; Mit diesen Menschen kann ich reden; So sage ich Nein; Diese Nummer weiß ich auswendig => eigene Angabe; z. B. laufen, Musik; eigene Angabe; laut und klar; 147`,
    loes: 'STARK FREI HILFE'
  });
})();
