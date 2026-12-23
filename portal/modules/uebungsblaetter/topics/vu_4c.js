/* VU 4. Klasse – Epoche 2: Europa seit 1945, Zusammenleben, Atomphysik */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-nachkrieg', title: 'Österreich nach 1945: Besatzung und Staatsvertrag', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Jubeln_Sprung',
    frage: 'Zehn Jahre lang brauchte man in Österreich einen Ausweis, um von Graz nach Wien zu fahren. **Warum, und wie wurde das Land wieder frei?**',
    kann: ['Du kannst die Lage in Österreich nach dem Krieg beschreiben.', 'Du kennst die vier Besatzungszonen.', 'Du kannst erklären, was Staatsvertrag und Neutralität bedeuten.'],
    einstieg: 'Tagesration 1945 auf den Tisch legen: ein Stück Brot, ein Löffel Erbsen, etwas Fett. Reicht das für einen Schultag?',
    mehr: 'Rezepte aus der Notzeit nachkochen ; Rosinenbomber und Care-Pakete ; Interview: Kindheit in den 1950er-Jahren',
    info: `
Stunde null? :: **1945**: Zerstörte Häuser, Hunger, Kälte, Flüchtlinge, Schwarzmarkt. Viele Väter sind tot oder in Gefangenschaft.
Zweite Republik :: Am **27. April 1945** erklärt sich Österreich für unabhängig. **Karl Renner** bildet eine Regierung. Im November wird frei gewählt.
Vier Besatzungsmächte :: **USA, Großbritannien, Frankreich, Sowjetunion**. Die Steiermark gehört ab Juli 1945 zur **britischen** Zone. Wien wird gemeinsam verwaltet („Vier im Jeep“).
Trümmerfrauen und Wiederaufbau :: Alle helfen beim Aufräumen. Kaprun, Stephansdom und Staatsoper werden zu Symbolen.
Marshallplan :: Ab **1948** hilft die USA mit rund **einer Milliarde Dollar**: Lebensmittel, Maschinen, Kredite.
Staatsvertrag :: **15. Mai 1955**, Schloss **Belvedere**. Außenminister **Leopold Figl**: „Österreich ist frei!“ Die Besatzung zieht ab.
Neutralität :: **26. Oktober 1955**: Kein Militärbündnis, keine fremden Truppen. Darum ist der 26. Oktober unser **Nationalfeiertag**.
Umgang mit der Schuld :: Lange sah sich Österreich nur als Opfer. Erst **1991** sprach Kanzler Vranitzky offen über die **Mitschuld** vieler Österreicher.`,
    satz: `
Nach dem Krieg war Österreich in vier [Besatzungszonen] geteilt.
Die Steiermark gehörte zur [britischen] Zone.
Der erste Kanzler der Zweiten Republik war Karl [Renner].
Auf dem [Schwarzmarkt] tauschte man Schmuck gegen Essen.
Die Hilfe der USA hieß [Marshallplan].
Frauen, die den Schutt wegräumten, nannte man [Trümmerfrauen].
Der Staatsvertrag wurde am 15. Mai [1955] unterzeichnet.
Das geschah im Schloss [Belvedere] in Wien.
Leopold [Figl] rief: „Österreich ist frei!“
Am 26. Oktober 1955 beschloss das Parlament die [Neutralität].
Darum ist der 26. Oktober unser [Nationalfeiertag].
Ein neutraler Staat gehört keinem [Militärbündnis] an.`,
    wort: `
Besatzung = fremde Soldaten kontrollieren ein Land
Staatsvertrag = machte Österreich 1955 wieder frei
Neutralität = kein Militärbündnis und keine fremden Stützpunkte
Marshallplan = Wirtschaftshilfe der USA für Europa
Schwarzmarkt = verbotener Handel mit knappen Waren
Belvedere = Schloss, in dem 1955 unterschrieben wurde
Figl = Außenminister, rief vom Balkon in die Menge
Renner = Kanzler von 1918 und 1945, später Bundespräsident
Kalorien = Davon bekam man 1945 viel zu wenig
Balkon = Von hier zeigte Figl den Vertrag der Menge
Entnazifizierung = Nationalsozialisten sollten aus Ämtern entfernt werden
Kaprun = berühmtes Kraftwerk in den Hohen Tauern
Zone = Teil des Landes unter einer Besatzungsmacht
Identitätskarte = Ausweis in vier Sprachen für die Fahrt durch das Land
Sozialpartner = Vertreter von Arbeitern und Wirtschaft, die verhandeln
Gastarbeiter = Menschen, die ab den 1960er-Jahren zum Arbeiten kamen`,
    rf: `
+ Wien war wie Berlin in Sektoren geteilt.
+ Die Steiermark war von 1945 bis 1955 britisch besetzt.
+ In Kaprun mussten im Krieg Zwangsarbeiter arbeiten.
+ Österreich ist seit 1955 Mitglied der UNO.
+ Der Marshallplan half beim Wiederaufbau.
- Österreich wurde 1945 sofort frei. => Österreich war zehn Jahre lang besetzt.
- Der Nationalfeiertag erinnert an den Staatsvertrag vom 15. Mai. => Er erinnert an den Beschluss der Neutralität am 26. Oktober 1955.
- Die Besatzungsmächte waren USA, Italien, Japan und China. => Es waren USA, Großbritannien, Frankreich und die Sowjetunion.
- Neutralität bedeutet, dass Österreich kein Bundesheer haben darf. => Österreich muss seine Neutralität selbst verteidigen und hat ein Bundesheer.
- Nach 1945 sprach man überall offen über die NS-Verbrechen. => Viele schwiegen jahrzehntelang.`,
    folge: [{ t: 'Der Weg in die Freiheit', w: 'BALKON', s: `
April 1945: Österreich erklärt sich für unabhängig.
Juli 1945: Das Land wird in vier Zonen geteilt.
1948: Die Hilfe durch den Marshallplan beginnt.
April 1955: Eine österreichische Delegation verhandelt in Moskau.
15. Mai 1955: Der Staatsvertrag wird im Belvedere unterzeichnet.
26. Oktober 1955: Das Parlament beschließt die Neutralität.` }],
    sort: [{ t: 'Not oder Neubeginn?', g: ['Not nach dem Krieg', 'Neubeginn'], k: `
Lebensmittelkarten|1
zerstörte Häuser|1
Schwarzmarkt|1
Suche nach Vermissten|1
freie Wahlen|2
Marshallplan|2
Kraftwerk Kaprun|2
Wiedereröffnung der Staatsoper|2
Staatsvertrag|2` }, { t: 'Welche Besatzungsmacht?', g: ['Großbritannien', 'Sowjetunion', 'USA'], k: `
Steiermark|1
Kärnten|1
Osttirol|1
Niederösterreich|2
Burgenland|2
Mühlviertel|2
Salzburg|3
Oberösterreich südlich der Donau|3
Marshallplan|3` }],
    wer: `
„Österreich ist frei!“ => Leopold Figl
Ich räumte mit bloßen Händen Ziegel aus dem Schutt. => Trümmerfrau
Ich gründete zweimal die Republik mit: 1918 und 1945. => Karl Renner
Bei mir bekam man alles, aber zu Wucherpreisen. => Schwarzmarkt
In meinem Marmorsaal wurde unterschrieben. => Schloss Belvedere
Ich liefere Strom aus den Hohen Tauern und wurde zum Symbol. => Kaprun`,
    weg: `
USA, Großbritannien, Frankreich, *Schweiz => Die Schweiz war keine Besatzungsmacht.
Figl, Raab, Renner, *Napoleon => Napoleon lebte viel früher.
Staatsvertrag, Neutralität, Abzug der Soldaten, *Anschluss => Der Anschluss war 1938.
Ziegel, Schutt, Trümmer, *Computer => Computer gab es im Wiederaufbau noch nicht.`,
    denk: `
Warum dauerte es zehn Jahre bis zum Staatsvertrag? => Die Sieger waren im Kalten Krieg zerstritten. Erst nach Stalins Tod (1953) und mit dem Versprechen der Neutralität stimmte die Sowjetunion zu.
Welche Vorteile und Nachteile hat die Neutralität heute? => Vorteile: keine Teilnahme an Kriegen, Ort für Verhandlungen (UNO in Wien). Nachteile: kein Schutz durch ein Bündnis, Streit, wie man bei Angriffen auf andere hilft.
Warum sah sich Österreich lange nur als „erstes Opfer“ Hitlers? => Das half bei den Verhandlungen und ersparte unangenehme Fragen nach der eigenen Schuld.
Warum half die USA mit dem Marshallplan? => aus Menschlichkeit, aber auch als Markt für eigene Waren und damit die Länder nicht kommunistisch wurden`,
    geheim: `
WAS RIEF FIGL => Österreich ist frei!
WER BESETZTE DIE STEIERMARK => die Briten (Großbritannien)
WAS FEIERN WIR IM OKTOBER => die Neutralität`,
    zeit: `
1945 | 1945 = Kriegsende, Beginn der Zweiten Republik
1948 | 1948 = Der Marshallplan beginnt.
1955 | 1955 = Staatsvertrag und Neutralität
1956 | 1956 = Flüchtlinge aus Ungarn kommen nach Österreich.
1978 | 1978 = Volksabstimmung gegen das Atomkraftwerk Zwentendorf
1989 | 1989 = Der Eiserne Vorhang fällt.
1995 | 1995 = Österreich tritt der EU bei.`,
    daten: [{ t: 'Was kostete ein Kilo Brot 1947?', i: 'Vereinfachtes Rechenbeispiel. Eine Arbeiterin verdient darin 200 Schilling im Monat.', h: () => T(['Ware', 'offizieller Preis', 'Schwarzmarkt'], [['1 kg Brot', '1 Schilling', '15 Schilling'], ['1 kg Zucker', '2 Schilling', '80 Schilling'], ['1 kg Butter', '10 Schilling', '150 Schilling']]), q: `
Wie viel mal so teuer war Brot auf dem Schwarzmarkt? => 15-mal
Wie viele Kilo Butter bekam man auf dem Schwarzmarkt um einen Monatslohn? => nicht einmal eineinhalb Kilo (200 : 150)
Warum kauften die Menschen trotzdem dort? => Mit den Lebensmittelkarten bekam man zu wenig, die Geschäfte waren leer.` }],
    tun: `
T | Radiobericht vom 15. Mai 1955 | Du stehst mit dem Mikrofon vor dem Belvedere. Berichte live. => Menschenmenge, Jubel, Balkon ; Was bedeutet der Vertrag? ; Stimme eines Kindes
I | Kindheit in den Fünfzigern | Befrage Großeltern oder Nachbarn. => Was habt ihr gegessen? ; Womit habt ihr gespielt? ; Wer hatte einen Fernseher oder ein Auto? ; Was war besser, was schwerer als heute?
D | Österreich soll neutral bleiben. | hat sich lange bewährt; Vermittler zwischen Staaten; keine Kriege => kein Schutz durch andere; EU-Partner brauchen Hilfe; die Welt hat sich verändert`,
    loes: 'FREIHEIT VERTRAG WIEN'
  });

  UB.vu({
    id: 'vu-kalterkrieg', title: 'Der Kalte Krieg', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Forschen_Fernglas',
    frage: 'Dreizehn Tage lang hing 1962 das Leben von Millionen am Verhalten von zwei Männern. **Warum nennt man einen Krieg „kalt“?**',
    kann: ['Du kannst erklären, wie der Kalte Krieg entstand.', 'Du kannst Ost und West vergleichen und wichtige Krisen nennen.', 'Du kannst beschreiben, wie er endete.'],
    einstieg: 'Klasse mit Klebeband teilen: Niemand darf auf die andere Seite, auch nicht zur besten Freundin. Wie fühlt sich das nach zehn Minuten an?',
    mehr: 'Film: Ballonflucht aus der DDR ; Grünes Band: vom Todesstreifen zum Naturparadies ; Zeitzeugin: Wie war das 1989 an der Grenze?',
    info: `
Zwei Supermächte :: Nach 1945 werden aus Verbündeten Gegner: **USA** (Demokratie, Marktwirtschaft) und **Sowjetunion** (Kommunismus, eine Partei).
Kalter Krieg :: **1947 bis 1989/91**: Drohung, Wettrüsten, Spionage, Propaganda, aber **kein direkter Krieg** zwischen den Supermächten
Militärbündnisse :: **NATO** (1949) im Westen, **Warschauer Pakt** (1955) im Osten
Der Eiserne Vorhang :: Grenze mit Stacheldraht, Wachtürmen und Minen quer durch Europa, auch an Österreichs Grenze zu Tschechien, der Slowakei und Ungarn
Deutschland und Berlin :: **BRD** und **DDR**. **1948/49** Berliner Luftbrücke. **13. August 1961**: Bau der **Berliner Mauer**
Krisen und Stellvertreterkriege :: Korea (1950–53), Ungarn 1956, **Kubakrise 1962**, Vietnam, Prager Frühling 1968, Afghanistan
Wettlauf ins All :: **Sputnik 1957**, Juri **Gagarin 1961**, **Mondlandung 1969** (USA)
Das Ende :: **Gorbatschow** will Reformen. **Juni 1989**: Der Grenzzaun Österreich–Ungarn wird durchgeschnitten. **9. November 1989**: Die Mauer fällt. **1991** löst sich die Sowjetunion auf.`,
    satz: `
Die zwei Supermächte waren die USA und die [Sowjetunion].
Das westliche Militärbündnis heißt [NATO].
Das östliche Bündnis hieß [Warschauer] Pakt.
Die Grenze quer durch Europa nannte man Eiserner [Vorhang].
Deutschland war geteilt in BRD und [DDR].
Im August 1961 wurde die Berliner [Mauer] gebaut.
Im Jahr 1962 brachte die [Kubakrise] die Welt an den Rand eines Atomkrieges.
Der erste Mensch im Weltall war Juri [Gagarin].
Im Jahr 1969 landeten Amerikaner auf dem [Mond].
Der sowjetische Politiker, der Reformen wollte, hieß [Gorbatschow].
Am 9. November [1989] fiel die Mauer in Berlin.
Die Sowjetunion löste sich im Jahr [1991] auf.`,
    wort: `
Supermacht = Staat mit riesigem Einfluss auf die ganze Welt
NATO = Militärbündnis des Westens, gegründet 1949
Sowjetunion = kommunistischer Staat unter der Führung Moskaus
Mauer = trennte Berlin von 1961 bis 1989
Wettrüsten = Beide Seiten bauen immer mehr Waffen
Spionage = heimliches Ausforschen des Gegners
Kubakrise = Streit um Raketen auf einer Insel, 1962
Sputnik = erster Satellit im Weltall
Gagarin = erster Mensch im Weltall
Luftbrücke = versorgte Westberlin fast ein Jahr lang
Propaganda = einseitige Beeinflussung der Menschen
Abrüstung = Waffen werden vernichtet
Todesstreifen = bewachtes Gebiet an der Grenze
Stasi = Geheimdienst der DDR, bespitzelte die eigenen Bürger`,
    rf: `
+ Österreich lag direkt am Eisernen Vorhang.
+ Viele Ungarn flohen 1956 nach Österreich.
+ Die Mondlandung war auch ein Wettkampf der Supermächte.
+ In der DDR bespitzelte die Stasi die eigenen Bürger.
+ 1989 wurde der Grenzzaun zwischen Österreich und Ungarn abgebaut.
- Im Kalten Krieg gab es weltweit keine Kriege. => Es gab Stellvertreterkriege, zum Beispiel in Korea und Vietnam.
- Die Berliner Mauer wurde gleich 1945 gebaut. => Die Mauer wurde 1961 gebaut.
- Die Mauer sollte Westdeutsche fernhalten. => Sie sollte verhindern, dass Menschen aus der DDR flüchten.
- Österreich gehörte zum Warschauer Pakt. => Österreich ist seit 1955 neutral.
- Der erste Mensch im Weltall war Amerikaner. => Es war der Russe Juri Gagarin, der erste Mensch am Mond war Amerikaner.`,
    folge: [{ t: 'Vom Vorhang zur Freiheit', w: 'GRENZEN', s: `
1949: Die NATO wird gegründet.
1955: Der Warschauer Pakt entsteht.
1961: In Berlin wird die Mauer gebaut.
1962: Kubakrise
1985: Gorbatschow kommt an die Macht.
1989: Die Berliner Mauer fällt.
1991: Die Sowjetunion löst sich auf.` }, { t: 'Dreizehn Tage im Oktober 1962', w: 'KRISE', s: `
Die Sowjetunion bringt heimlich Raketen nach Kuba.
Ein amerikanisches Flugzeug fotografiert sie.
Präsident Kennedy lässt die Insel mit Schiffen absperren.
Die Welt hat Angst vor einem Atomkrieg.
Beide Seiten geben nach: Die Raketen werden abgezogen.` }],
    sort: [{ t: 'West oder Ost?', g: ['Westen', 'Osten'], k: `
USA|1
NATO|1
Marktwirtschaft|1
mehrere Parteien|1
BRD|1
Sowjetunion|2
Warschauer Pakt|2
Planwirtschaft|2
nur eine Partei an der Macht|2
DDR|2` }, { t: 'NATO, Warschauer Pakt oder neutral (1960)?', g: ['NATO', 'Warschauer Pakt', 'in keinem Bündnis'], k: `
Italien|1
Großbritannien|1
BRD|1
Polen|2
Ungarn|2
Tschechoslowakei|2
Österreich|3
Schweiz|3
Jugoslawien|3
Schweden|3` }],
    wer: `
Ich umkreiste 1957 die Erde und machte „piep“. => Sputnik
Ich war 28 Jahre lang mitten in Berlin. => Berliner Mauer
Ich wollte die Sowjetunion erneuern und ließ die Völker gehen. => Gorbatschow
Ich war Präsident der USA in der Kubakrise. => John F. Kennedy
Ich sah als erster Mensch die Erde von oben. => Juri Gagarin
Ich brachte Westberlin Mehl, Kohle und Schokolade aus der Luft. => Luftbrücke`,
    weg: `
Kubakrise, Mauerbau, Luftbrücke, *Mondkalender => Der Mondkalender hat nichts mit dem Kalten Krieg zu tun.
Polen, Ungarn, Bulgarien, *Spanien => Spanien gehörte nicht zum Ostblock.
Rakete, U-Boot, Panzer, *Friedensvertrag => Ein Friedensvertrag ist keine Waffe.
Kennedy, Chruschtschow, Gorbatschow, *Franz Joseph => Kaiser Franz Joseph starb schon 1916.`,
    denk: `
Warum führten die Supermächte keinen direkten Krieg? => Beide hatten Atomwaffen. Ein Krieg hätte beide Länder vernichtet („Gleichgewicht des Schreckens“).
Warum wollte die DDR verhindern, dass ihre Bürger ausreisen? => Bis 1961 waren schon Millionen geflohen, vor allem junge und gut ausgebildete. Dem Staat fehlten Arbeitskräfte.
Welche Rolle spielte die Grenze zwischen Österreich und Ungarn 1989? => Der Zaun wurde abgebaut. Hunderte DDR-Bürger flohen beim „Paneuropäischen Picknick“ nach Österreich. Das beschleunigte den Fall der Mauer.
Heute ist der ehemalige Todesstreifen ein „Grünes Band“. Was lernen wir daraus? => Wo Menschen lange nicht hinkonnten, erholte sich die Natur. Aus einer Grenze kann etwas Verbindendes werden.`,
    geheim: `
WAS FIEL IN BERLIN => die Mauer
WO LAGEN DIE RAKETEN => auf Kuba
WER WAR ZUERST IM ALL => Juri Gagarin`,
    zeit: `
1947 | 1947 = Der Kalte Krieg beginnt.
1949 | 1949 = NATO, BRD und DDR werden gegründet.
1956 | 1956 = Aufstand in Ungarn
1961 | 1961 = Bau der Berliner Mauer
1962 | 1962 = Kubakrise
1969 | 1969 = Mondlandung
1989 | 1989 = Fall der Berliner Mauer
1991 | 1991 = Ende der Sowjetunion`,
    bild: [{ t: 'Das geteilte Europa', i: 'Blau: Staaten der NATO, Rot: Ostblock, Weiß: in keinem der beiden Bündnisse. Die Karte zeigt die heutigen Grenzen, die Tschechoslowakei und Jugoslawien gibt es nicht mehr.', svg: () => F.vorhang(), l: ['Berlin', 'BRD', 'Polen', 'Sowjetunion', 'Österreich', 'Frankreich', 'Jugoslawien'], f: `
Zwischen welchen zwei Bündnissen lag Österreich? => zwischen NATO und Warschauer Pakt
Westberlin lag mitten in der DDR. Welches Problem entstand dadurch? => Es konnte leicht abgesperrt werden, darum die Luftbrücke 1948/49.` }],
    tun: `
T | Brief über die Mauer | Zwei Freundinnen werden 1961 durch die Mauer getrennt. Schreib den Brief der einen, den die Stasi mitlesen könnte. => Gefühle und Alltag ; versteckte Hinweise ; Hoffnung auf ein Wiedersehen
S | Eine Krise des Kalten Krieges | Name; Jahr; Ort; Gegner; Ablauf; Ausgang => z. B. Ungarnaufstand; 1956; Budapest; Ungarn gegen die Sowjetunion; Volk fordert Freiheit, Panzer kommen; niedergeschlagen, rund 180 000 fliehen nach Österreich
Z | Das Grüne Band | Zeichne dieselbe Grenzlandschaft zweimal: 1980 und heute. => 1980: Zaun, Wachturm, Stacheldraht ; heute: Wiese, Radweg, seltene Tiere`,
    loes: 'MAUER FRIEDE GRENZE BERLIN'
  });

  UB.vu({
    id: 'vu-eu', title: 'Europäische Union und Vereinte Nationen', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Geste_Willkommen',
    frage: 'Vor drei Generationen schossen sie aufeinander, heute teilen sie sich eine Währung. **Wie wurden aus Feinden Partner?**',
    kann: ['Du kannst erzählen, wie die EU entstand.', 'Du kennst die wichtigsten Einrichtungen der EU und ihre Aufgaben.', 'Du kannst Ziele der UNO nennen und Vor- und Nachteile der EU abwägen.'],
    einstieg: 'Jackentaschen-Check: Euromünzen aus welchem Land? Made in …? Roaming? Wo steckt die EU in deinem Alltag?',
    mehr: 'EU-Parlament spielen: über ein Gesetz verhandeln ; 9. Mai: Europatag in der Schule ; Erasmus+: Schülerinnen und Schüler erzählen',
    info: `
Die Idee :: Nach zwei Weltkriegen: Wer **zusammen wirtschaftet**, führt keinen Krieg. **1951**: Gemeinschaft für Kohle und Stahl mit **sechs** Staaten
Wachstum :: **1957** EWG, **1992/93** Europäische Union (Maastricht), **1995** Beitritt **Österreichs**, 2004 zehn neue Länder. **2020** verlässt Großbritannien die EU (**Brexit**).
Heute :: **27 Staaten**, rund **450 Millionen** Menschen. **Euro** in 21 Ländern (seit 2026 auch in Bulgarien). Bargeld seit 2002
Vier Freiheiten :: Freier Verkehr von **Personen, Waren, Dienstleistungen, Kapital**. Im **Schengen-Raum** gibt es normalerweise keine Passkontrollen.
Wer macht was? :: **Kommission** (schlägt Gesetze vor), **Parlament** (von uns gewählt) und **Rat** (Minister der Länder) beschließen sie, **Gerichtshof** wacht darüber.
Vorteile :: Frieden, großer Markt, Reisen, Studieren im Ausland, gemeinsamer Umweltschutz
Kritik :: Viel Bürokratie, lange Entscheidungen, Streit über Geld, Asyl und Klima
Die UNO :: Seit **1945**, **193 Staaten**. Ziele: Frieden, Menschenrechte, Hilfe. Sitz in **New York**, auch in **Wien**. Unterorganisationen: **UNICEF** (Kinder), **WHO** (Gesundheit)`,
    satz: `
Am Anfang der EU stand die Gemeinschaft für Kohle und [Stahl].
Sie wurde von [sechs] Staaten gegründet.
Österreich ist seit [1995] Mitglied der EU.
Im Jahr 2020 trat [Großbritannien] aus.
Heute hat die EU [27] Mitgliedstaaten.
Die gemeinsame Währung heißt [Euro].
Im [Schengen]-Raum kann man meist ohne Passkontrolle reisen.
Gesetze werden von der Europäischen [Kommission] vorgeschlagen.
Das Europäische [Parlament] wird von den Bürgern gewählt.
Die Vereinten Nationen nennt man kurz [UNO].
Ihr Hauptsitz ist in New [York].
Um Kinder in Not kümmert sich [UNICEF].`,
    wort: `
Euro = gemeinsame Währung in 21 Ländern
Brexit = Austritt Großbritanniens aus der EU
Schengen = Vertrag über Reisen ohne Grenzkontrollen
Kommission = schlägt neue Gesetze der EU vor
Binnenmarkt = Waren können ohne Zoll verkauft werden
Straßburg = Sitz des Europäischen Parlaments
Brüssel = Hier arbeiten Kommission und Rat
Maastricht = Ort des Vertrages, mit dem die EU entstand
UNICEF = Kinderhilfswerk der Vereinten Nationen
Blauhelme = Friedenstruppen der UNO
Vetorecht = Eine Stimme kann einen Beschluss verhindern
Erasmus = Programm für Lernen und Studieren im Ausland
Beitritt = Aufnahme eines neuen Mitglieds
Kompromiss = Einigung, bei der alle nachgeben`,
    rf: `
+ Das Europäische Parlament wird alle fünf Jahre gewählt.
+ Die Schweiz und Norwegen sind nicht in der EU.
+ In Österreich darf man ab 16 auch bei der EU-Wahl wählen.
+ Die UNO hat einen Sitz in Wien.
+ Handygespräche in anderen EU-Ländern kosten meist nicht mehr als zu Hause.
- Die EU wurde gegründet, um Krieg gegen Amerika zu führen. => Die EU entstand, um den Frieden in Europa zu sichern.
- Alle EU-Länder haben den Euro. => 21 von 27 Ländern haben den Euro, zum Beispiel Schweden und Polen nicht.
- Die UNO besteht nur aus europäischen Staaten. => Zur UNO gehören 193 Staaten aus aller Welt.
- Die Kommission wird direkt vom Volk gewählt. => Direkt gewählt wird das Parlament. Die Kommission wird vorgeschlagen und vom Parlament bestätigt.
- Österreich war Gründungsmitglied der EU. => Österreich trat erst 1995 bei.`,
    folge: [{ t: 'So wächst die Union', w: 'EUROPAS', s: `
1951: Sechs Staaten gründen die Gemeinschaft für Kohle und Stahl.
1957: Die Wirtschaftsgemeinschaft (EWG) entsteht.
1992: Der Vertrag von Maastricht wird unterzeichnet.
1995: Österreich, Schweden und Finnland treten bei.
2002: Euro-Münzen und Euro-Scheine kommen.
2004: Zehn neue Länder werden aufgenommen.
2020: Großbritannien verlässt die Union.` }, { t: 'Wie ein EU-Gesetz entsteht', w: 'RECHT', s: `
Die Kommission schlägt ein Gesetz vor.
Das Parlament berät und ändert den Text.
Der Rat der Minister verhandelt mit.
Beide stimmen zu.
Die Mitgliedstaaten müssen es umsetzen.` }],
    sort: [{ t: 'In der EU oder nicht?', g: ['Mitglied der EU', 'nicht in der EU'], k: `
Österreich|1
Slowenien|1
Spanien|1
Schweden|1
Polen|1
Schweiz|2
Norwegen|2
Serbien|2
Türkei|2
Großbritannien|2` }, { t: 'EU oder UNO?', g: ['EU', 'UNO'], k: `
27 Staaten|1
Euro|1
Schengen|1
Kommission in Brüssel|1
193 Staaten|2
Blauhelme|2
UNICEF|2
Sicherheitsrat|2` }],
    wer: `
Ich passe in 21 Ländern in dieselbe Geldbörse. => Euro
Ich habe zwölf goldene Sterne auf blauem Grund. => Europafahne
Ich ging 2020 und fahre auf der linken Straßenseite. => Großbritannien
Wir tragen blaue Helme und sollen Frieden sichern. => Blauhelme (UNO-Soldaten)
Ich kümmere mich weltweit um Kinder. => UNICEF
Mich wählst du ab 16 alle fünf Jahre. => Europäisches Parlament`,
    weg: `
Frankreich, Italien, Belgien, *Österreich => Österreich war 1951 nicht dabei, die anderen waren Gründerstaaten.
Kommission, Parlament, Rat, *Bundesheer => Das Bundesheer gehört zu Österreich.
UNICEF, WHO, UNESCO, *FIFA => Die FIFA ist der Weltfußballverband.
Euro, Schilling, Krone, *Schengen => Schengen ist keine Währung.`,
    denk: `
Warum begann die Zusammenarbeit mit Kohle und Stahl? => Daraus baut man Waffen. Wer sie gemeinsam verwaltet, kann nicht heimlich aufrüsten.
Welche Vorteile hat die EU für dich persönlich? => Reisen ohne Kontrollen, gleiche Währung, Lernen im Ausland, sichere Produkte, Roaming ohne hohe Kosten
Warum dauern Entscheidungen in der EU so lange? => 27 Länder mit verschiedenen Interessen und 24 Sprachen müssen sich einigen.
Im UNO-Sicherheitsrat haben fünf Staaten ein Vetorecht. Welches Problem entsteht? => USA, Russland, China, Frankreich und Großbritannien können Beschlüsse verhindern, auch wenn sie selbst betroffen sind.`,
    geheim: `
WAS BRACHTE DEN FRIEDEN => die Zusammenarbeit
WANN KAM OESTERREICH DAZU => 1995
WER HILFT KINDERN WELTWEIT => UNICEF`,
    zeit: `
1945 | 1945 = Gründung der UNO
1951 | 1951 = Gemeinschaft für Kohle und Stahl
1957 | 1957 = Verträge von Rom
1995 | 1995 = Österreich tritt der EU bei.
2002 | 2002 = Euro als Bargeld
2004 | 2004 = Zehn neue Mitglieder
2020 | 2020 = Brexit
2026 | 2026 = Bulgarien führt den Euro ein.`,
    daten: [{ t: 'Fünf große EU-Länder und Österreich', i: 'Einwohner in Millionen, gerundet.', h: () => F.saeulen({ d: [['Deutsch-|land', 84], ['Frank-|reich', 69], ['Italien', 59], ['Spanien', 49], ['Polen', 37], ['Öster-|reich', 9]], max: 100, step: 20, val: true, y: 'Mio.' }), q: `
Welches EU-Land hat die meisten Einwohner? => Deutschland
Wie viel mal so viele Einwohner hat Deutschland ungefähr wie Österreich? => rund neunmal so viele
Im EU-Parlament hat Deutschland 96 Sitze, Österreich 20. Hat Österreich im Vergleich viel oder wenig? => viel: Deutschland hat neunmal so viele Einwohner, aber nur knapp fünfmal so viele Sitze
Warum bekommen kleine Länder mehr Sitze, als ihnen nach der Einwohnerzahl zustehen würde? => Sonst könnten wenige große Länder alles allein bestimmen.` }],
    tun: `
S | Ein EU-Land | Name; Hauptstadt; Beitritt; Währung; Sprache; Typisches Produkt; Ein Streitthema => z. B. Kroatien; Zagreb; 2013; Euro (seit 2023); Kroatisch; Olivenöl, Urlaub; sehr viele Touristen
D | Österreich soll in der EU bleiben. | Frieden und Zusammenarbeit; großer Markt, Arbeitsplätze; freies Reisen und Lernen => Entscheidungen fallen weit weg; kostet Geld; viele Vorschriften
T | Mein Vorschlag für ein EU-Gesetz | Schreib ein Gesetz, das alle 27 Länder einhalten müssen, und begründe es in fünf Sätzen. => klarer Titel ; eine Regel ; Begründung ; Was passiert, wenn man sich nicht daran hält?`,
    loes: 'EUROPA STERNE EINHEIT'
  });

  UB.vu({
    id: 'vu-naturraum', title: 'Europas Landschaften und Klima', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Forschen_Globus',
    frage: 'In Bergen regnet es an 240 Tagen, in Südspanien wächst fast eine Wüste. **Wie kann ein so kleiner Kontinent so verschieden sein?**',
    kann: ['Du findest wichtige Gebirge, Flüsse und Tiefländer Europas auf der Karte.', 'Du kannst die Klimazonen Europas und ihre Pflanzen beschreiben.', 'Du kannst Zusammenhänge zwischen Natur und Leben der Menschen erklären.'],
    einstieg: 'Reisekoffer packen: Drei Gruppen fahren im Jänner nach Lappland, Irland und Malta. Was kommt mit?',
    mehr: 'Reiseprospekt für einen Naturraum ; Wetter in fünf Hauptstädten eine Woche lang vergleichen ; Golfstrom-Experiment mit gefärbtem Wasser',
    info: `
Grenzen :: Atlantik, Nordmeer, Mittelmeer. Im Osten gelten **Uralgebirge und Uralfluss** als Grenze zu Asien.
Gebirge :: **Alpen** (Mont Blanc, 4 806 m), **Pyrenäen, Karpaten, Apennin, Skandinavisches Gebirge**, Dinarisches Gebirge. Hoch, jung und gefaltet, nur Skandinavien ist alt und abgeschliffen.
Tiefländer :: **Norddeutsches und Polnisches Tiefland**, **Osteuropäisches Tiefland** (riesig, bis zum Ural), **Ungarisches Tiefland** (Puszta)
Flüsse :: **Wolga** (3 530 km, längster), **Donau** (2 850 km, zehn Länder), Rhein, Elbe, Weichsel, Seine, Rhône, Themse
Ozeanisches Klima (Westen) :: Milde Winter, kühle Sommer, viel Regen. Der **Golfstrom** heizt.
Kontinentales Klima (Osten) :: **Kalte Winter, heiße Sommer**, wenig Regen
Mittelmeerklima und Kälte :: Süden: trockene, heiße Sommer. Ganz im Norden: **Tundra** und **Taiga** (Nadelwald), Mitternachtssonne
Österreich :: Liegt im **Übergang**: Im Westen feucht, im Osten trocken und warm, im Gebirge rau`,
    satz: `
Im Osten endet Europa am [Ural].
Der höchste Berg der Alpen ist der Mont [Blanc].
Zwischen Frankreich und Spanien liegen die [Pyrenäen].
Der längste Fluss Europas ist die [Wolga].
Die [Donau] fließt durch zehn Länder.
Der [Golfstrom] bringt warmes Wasser nach Westeuropa.
Im Westen sind die Winter [mild].
Im Osten sind die Winter kalt und die Sommer [heiß].
Der Nadelwald im Norden heißt [Taiga].
Nördlich davon, wo keine Bäume wachsen, liegt die [Tundra].
Das Gebirge in Italien heißt [Apennin].
Die Karpaten liegen zum großen Teil in [Rumänien].`,
    wort: `
Ural = Gebirge an der Grenze zu Asien
Pyrenäen = Gebirge zwischen Frankreich und Spanien
Karpaten = Gebirgsbogen in Osteuropa
Apennin = Gebirge, das sich durch ganz Italien zieht
Wolga = längster Fluss Europas
Fjord = schmaler Meeresarm zwischen steilen Bergen in Norwegen
Tundra = kalte Landschaft ohne Bäume
Taiga = großer Nadelwald im Norden
Puszta = Steppe in Ungarn
Golfstrom = warme Meeresströmung im Atlantik
Delta = verzweigte Mündung eines Flusses
Geysir = heiße Springquelle auf Island
Steppe = weites Grasland mit wenig Regen
Halbinsel = Italien und Skandinavien sind Beispiele dafür`,
    rf: `
+ Die Donau mündet ins Schwarze Meer.
+ Norwegens Häfen bleiben dank des Golfstroms meist eisfrei.
+ Island liegt auf der Grenze zweier Erdplatten.
+ Fjorde wurden von Gletschern ausgeschürft.
+ Europa ist der zweitkleinste Kontinent.
- Die Donau ist der längste Fluss Europas. => Der längste Fluss Europas ist die Wolga.
- Im Osten Europas sind die Winter mild. => Im Osten ist das Klima kontinental, die Winter sind kalt.
- Die Alpen sind das älteste Gebirge Europas. => Die Alpen sind ein junges Gebirge, das Skandinavische Gebirge ist viel älter.
- In der Tundra wachsen hohe Laubwälder. => In der Tundra wachsen nur Moose, Flechten und niedrige Sträucher.
- Am Atlantik regnet es sehr wenig. => Am Atlantik regnet es viel, denn die Wolken kommen vom Meer.`,
    folge: [{ t: 'Von Norden nach Süden', w: 'NATUR', s: `
Tundra mit Moos und Rentieren
Taiga mit Fichten und Birken
Mischwald und Felder
Hochgebirge der Alpen
Hartlaubwälder am Mittelmeer` }, { t: 'Die Donau, von der Quelle zur Mündung', w: 'SCHIFF', s: `
Sie entspringt im Schwarzwald in Deutschland.
Sie fließt durch die Wachau und durch Wien.
Bei Bratislava erreicht sie die Slowakei.
In Budapest trennt sie Buda und Pest.
Am Eisernen Tor bricht sie durch die Berge.
In Rumänien mündet sie mit einem Delta ins Meer.` }],
    sort: [{ t: 'Gebirge, Fluss oder Meer?', g: ['Gebirge', 'Fluss', 'Meer'], k: `
Karpaten|1
Pyrenäen|1
Apennin|1
Ural|1
Wolga|2
Rhein|2
Seine|2
Weichsel|2
Ostsee|3
Adria|3
Schwarzes Meer|3
Nordsee|3` }, { t: 'Ozeanisch oder kontinental?', g: ['ozeanisches Klima', 'kontinentales Klima'], k: `
Irland|1
milde Winter|1
viel Regen|1
Einfluss des Golfstroms|1
Ukraine|2
sehr kalte Winter|2
heiße Sommer|2
weit weg vom Meer|2` }],
    wer: `
Ich bin 3 530 Kilometer lang und fließe durch Russland. => Wolga
Ich bin die Heizung Westeuropas. => Golfstrom
Ich fließe durch vier Hauptstädte. => Donau
Ich spucke heißes Wasser in die Luft. => Geysir
Ich bin ein Meeresarm mit steilen Wänden in Norwegen. => Fjord
Ich bin die Grenze zwischen Europa und Asien. => Ural`,
    weg: `
Alpen, Pyrenäen, Karpaten, *Anden => Die Anden liegen in Südamerika.
Wolga, Donau, Rhein, *Nil => Der Nil fließt in Afrika.
Tundra, Taiga, Steppe, *Fjord => Der Fjord ist ein Meeresarm, die anderen sind Vegetationszonen.
Wien, Bratislava, Budapest, *Prag => Prag liegt an der Moldau, die anderen an der Donau.`,
    denk: `
Warum ist es in Bergen (Norwegen) im Jänner wärmer als in Moskau, obwohl Bergen weiter nördlich liegt? => Der Golfstrom wärmt die Küste. Moskau liegt weit weg vom Meer, dort ist das Klima kontinental.
Warum entstanden viele große Städte an Flüssen? => Trinkwasser, Transport mit Schiffen, Fische, Energie für Mühlen, Schutz
Was könnte passieren, wenn der Golfstrom schwächer wird? => Westeuropa würde kühler, Stürme und Regen würden sich verändern, Landwirtschaft und Fischerei wären betroffen.
Die Alpen trennen und verbinden zugleich. Erkläre. => Sie trennen Klima, Sprachen und Wege. Pässe, Tunnel und gemeinsamer Tourismus verbinden die Länder.`,
    geheim: `
WAS HEIZT WESTEUROPA => der Golfstrom
WO ENDET EUROPA IM OSTEN => am Ural
WELCHER FLUSS IST DER LAENGSTE => die Wolga`,
    bild: [{ t: 'Gebirge, Flüsse und Meere', svg: () => F.naturraum(), l: ['Alpen', 'Pyrenäen', 'Karpaten', 'Skandinavisches Gebirge', 'Apennin', 'Osteuropäisches Tiefland', 'Wolga', 'Mittelmeer', 'Atlantik', 'Donau', 'Polnisches Tiefland'], f: `
Welches Gebirge bildet einen Bogen durch Rumänien? => die Karpaten
In welches Meer mündet die Donau? => ins Schwarze Meer` }],
    daten: [{ t: 'Zwei Städte, zwei Klimatypen', h: () => T(['', 'Dublin (Irland)', 'Kiew (Ukraine)'], [['Jänner', '5 °C', '−3 °C'], ['Juli', '16 °C', '21 °C'], ['Niederschlag im Jahr', '750 mm', '620 mm'], ['Entfernung zum Atlantik', 'direkt am Meer', 'über 2 000 km']], 'even'), q: `
Wie groß ist der Unterschied zwischen Jänner und Juli in Dublin? => 11 °C
Wie groß ist er in Kiew? => 24 °C
Welche Stadt hat ozeanisches, welche kontinentales Klima? => Dublin ozeanisch, Kiew kontinental
Erkläre den Unterschied. => Das Meer speichert Wärme und gleicht aus. Land erwärmt sich schnell und kühlt schnell ab.` }],
    tun: `
S | Ein Naturraum Europas | Name; Lage; Landschaft; Klima; Pflanzen und Tiere; So leben die Menschen; Gefahr für die Natur => z. B. Lappland; Norden Skandinaviens; Tundra und Taiga; lange, kalte Winter; Rentier, Birke, Moos; Rentierzucht, Tourismus, Bergbau; Erwärmung
F | Meer gegen Land | 2 Becher, Wasser, Sand, Thermometer, Lampe | Füll einen Becher mit Wasser, einen mit trockenem Sand. ; Stell beide 15 Minuten unter die Lampe und miss. ; Lampe aus, nach 15 Minuten wieder messen. => Sand wird schneller warm und schneller kalt. Wasser verändert sich langsam. So wirkt das Meer als Ausgleich.
Z | Europa als Tier | Zeichne die Umrisse Europas so um, dass ein Tier oder eine Figur entsteht, und trag drei Gebirge und drei Flüsse ein. => Skandinavien und Italien erkennbar ; sechs richtige Eintragungen`,
    loes: 'DONAU FJORD TUNDRA KLIMA'
  });

  UB.vu({
    id: 'vu-zusammenleben', title: 'Fremd sein, Vorurteile, Konflikte lösen', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Geste_Winken', ernst: true, werT: 'Wer oder was ist gemeint?',
    frage: 'Jeder Mensch ist Ausländer, fast überall auf der Welt. **Ab wann gehört man dazu?**',
    kann: ['Du kannst Gründe für Flucht und Migration nennen.', 'Du kannst erklären, wie Vorurteile entstehen, und sie erkennen.', 'Du kennst Schritte, um Konflikte ohne Gewalt zu lösen.'],
    einstieg: 'Alle erhalten eine Karte mit fremden Begrüßungsregeln. Wer die Regeln nicht kennt, macht Fehler. Wie fühlt sich das an?',
    mehr: 'Frühstück der Kulturen ; Peer-Mediation an der Schule kennenlernen ; ZARA: Beratung bei Rassismus',
    info: `
Migration :: Menschen ziehen für **Arbeit, Liebe, Studium oder Sicherheit** in ein anderes Land. Bei mehr als **jedem Vierten** in Österreich sind beide Eltern im Ausland geboren.
Flucht :: Flüchtlinge verlassen ihr Land wegen **Krieg oder Verfolgung**. Die **Genfer Flüchtlingskonvention** (1951) schützt sie.
Push und Pull :: **Push**: Krieg, Armut, Verfolgung, Dürre. **Pull**: Sicherheit, Arbeit, Bildung, Familie
Vorurteil :: Ein **Urteil ohne Prüfung** über eine ganze Gruppe: „Die sind alle so.“ Es entsteht aus Angst, Hörensagen und zu wenig Kontakt.
Rassismus und Diskriminierung :: Menschen werden wegen Herkunft, Hautfarbe, Religion, Behinderung oder Liebe **schlechter behandelt**. Das ist **verboten**.
Integration :: Beide Seiten bewegen sich aufeinander zu: **Sprache lernen**, Regeln achten, Chancen geben, Freundschaften schließen
Konflikte lösen :: **Ich-Botschaft** statt Vorwurf: „Ich ärgere mich, wenn …, weil … Ich wünsche mir …“ **Mediation**: Eine neutrale Person vermittelt.
Goldene Regel :: „Behandle andere so, wie du selbst behandelt werden willst.“ Es gibt sie in **fast allen Religionen und Kulturen**.`,
    satz: `
Wenn Menschen in ein anderes Land ziehen, nennt man das [Migration].
Flüchtlinge verlassen ihr Land wegen Krieg oder [Verfolgung].
Ihren Schutz regelt die [Genfer] Flüchtlingskonvention.
Ein Urteil ohne Prüfung heißt [Vorurteil].
Wer jemanden wegen der Hautfarbe schlechter behandelt, handelt [rassistisch].
Diskriminierung ist in Österreich [verboten].
Bei der Integration müssen sich [beide] Seiten bemühen.
Die gemeinsame [Sprache] hilft beim Zusammenleben.
Statt Vorwürfe zu machen, sagt man eine [Ich-Botschaft].
Bei der [Mediation] hilft eine neutrale Person.
Wer für andere eintritt, zeigt [Zivilcourage].
Die [Goldene] Regel gibt es in fast allen Religionen.`,
    wort: `
Migration = Wechsel des Wohnortes in ein anderes Land
Flüchtling = Mensch, der wegen Krieg oder Verfolgung weg muss
Asyl = Schutz in einem anderen Land
Vorurteil = Meinung über eine Gruppe, ohne sie zu kennen
Toleranz = andere gelten lassen
Integration = gegenseitiges Zusammenwachsen
Minderheit = kleinere Gruppe in einem Staat
Mediation = Vermittlung durch eine neutrale Person
Mobbing = Jemand wird über längere Zeit gequält
Zivilcourage = Mut, sich für andere einzusetzen
Sündenbock = Einer wird für alles verantwortlich gemacht
Diskriminierung = ungerechte Benachteiligung
Menschenwürde = Wert, den jeder Mensch von Geburt an hat
Klischee = vereinfachtes, immer gleiches Bild von einer Gruppe`,
    rf: `
+ Auch viele Österreicher sind früher ausgewandert.
+ Vorurteile können auch positiv klingen und trotzdem falsch sein.
+ Slowenen und Kroaten sind anerkannte Volksgruppen in Österreich.
+ Zuhören ist der erste Schritt, um einen Streit zu lösen.
+ Kinder haben überall auf der Welt Rechte.
- Alle Menschen aus einem Land sind gleich. => Jeder Mensch ist einzigartig, in jedem Land gibt es verschiedene Menschen.
- Flüchtlinge verlassen ihre Heimat aus Abenteuerlust. => Sie fliehen vor Krieg, Gewalt oder Verfolgung.
- Integration bedeutet, dass man seine Herkunft vergessen muss. => Man lernt Neues dazu und darf die eigene Kultur behalten, solange die Gesetze gelten.
- Bei Mobbing soll man sich nicht einmischen. => Man soll Hilfe holen und zeigen, dass man auf der Seite des Betroffenen steht.
- Wer lauter schreit, hat recht. => Argumente zählen, nicht die Lautstärke.`,
    folge: [{ t: 'Schritte einer Mediation', w: 'EINIGE', s: `
Die Regeln werden erklärt: ausreden lassen, keine Beschimpfungen.
Jede Seite erzählt, was passiert ist.
Jede Seite sagt, wie sie sich dabei fühlt.
Gemeinsam werden Lösungen gesammelt.
Beide wählen eine Lösung, die für alle passt.
Die Abmachung wird aufgeschrieben und unterschrieben.` }],
    sort: [{ t: 'Push oder Pull?', g: ['Push: drängt weg', 'Pull: zieht an'], k: `
Krieg|1
Verfolgung|1
Dürre und Hunger|1
keine Arbeit|1
Sicherheit|2
gute Schulen|2
Familie lebt schon dort|2
freie Arbeitsplätze|2` }, { t: 'Vorwurf oder Ich-Botschaft?', g: ['Vorwurf', 'Ich-Botschaft'], k: `
Du bist immer zu spät!|1
Nie hörst du zu!|1
Typisch, ihr seid alle so!|1
Du machst mich wahnsinnig!|1
Ich warte ungern allein.|2
Ich bin traurig, wenn du lachst.|2
Ich wünsche mir, dass du fragst.|2
Mir ist es zu laut.|2` }],
    wer: `
ein Urteil über eine Gruppe, die man gar nicht kennt => Vorurteil
Person, die im Streit vermittelt und niemandem recht gibt => Mediatorin oder Mediator
Vertrag von 1951, der Flüchtlinge schützt => Genfer Flüchtlingskonvention
Mut, im Bus aufzustehen, wenn jemand beschimpft wird => Zivilcourage
Mensch oder Gruppe, der man die Schuld an allem gibt => Sündenbock
Wert, den jeder Mensch hat, egal woher er kommt => Menschenwürde`,
    weg: `
Krieg, Hunger, Verfolgung, *Urlaub => Urlaub ist kein Grund für Flucht.
zuhören, nachfragen, Kompromiss, *zuschlagen => Gewalt löst keinen Konflikt.
Hautfarbe, Religion, Herkunft, *Fairness => Fairness ist kein Grund für Diskriminierung.
Slowenen, Kroaten, Roma, *Wikinger => Die Wikinger sind keine Volksgruppe im heutigen Österreich.`,
    denk: `
Eine Schulkollegin bekommt keine Einladung, weil „ihre Familie anders ist“. Was kannst du tun? => mit den Einladenden reden, sie selbst einladen, zu ihr stehen, bei Bedarf eine Lehrkraft einbeziehen
Warum glauben Menschen Vorurteile auch dann, wenn sie Gegenbeispiele kennen? => Man merkt sich, was zur eigenen Meinung passt, und nennt das andere eine Ausnahme.
Formuliere eine Ich-Botschaft: Dein Bruder nimmt ständig dein Ladekabel. => z. B. Ich ärgere mich, wenn mein Kabel fehlt, weil mein Handy dann leer ist. Ich wünsche mir, dass du vorher fragst.
Was müssen Zugewanderte leisten, was die Menschen, die schon da sind? => Zugewanderte: Sprache, Gesetze achten, Kontakte suchen. Andere: offen sein, helfen, gleiche Chancen geben.`,
    daten: [{ t: 'Eine Klasse, viele Sprachen', i: 'Welche Sprachen sprechen 22 Schülerinnen und Schüler zu Hause? (Beispiel, Mehrfachnennung möglich)', h: () => F.saeulen({ d: [['Deutsch', 20], ['Kroatisch', 3], ['Rumä-|nisch', 2], ['Ungarisch', 2], ['Türkisch', 2], ['Arabisch', 1], ['Englisch', 1]], max: 20, step: 5, val: true, y: 'Kinder' }), q: `
Wie viele Sprachen kommen vor? => 7
Zähle alle Nennungen zusammen. Warum sind es mehr als 22? => 31. Viele Kinder sprechen zu Hause mehr als eine Sprache.
Welche Vorteile hat es, zwei Sprachen zu können? => andere Kulturen verstehen, leichter weitere Sprachen lernen, bessere Berufschancen, dolmetschen
Mach eine Umfrage: Wie viele Sprachen gibt es in deiner Klasse? => eigenes Ergebnis` }],
    zeit: `
1951 | 1951 = Genfer Flüchtlingskonvention
1956 | 1956 = Rund 180 000 Menschen fliehen aus Ungarn nach Österreich.
1968 | 1968 = Flüchtlinge aus der Tschechoslowakei
1992 | 1992 = Rund 90 000 Menschen fliehen vor dem Krieg in Bosnien zu uns.
2015 | 2015 = Viele Menschen fliehen aus Syrien und Afghanistan.
2022 | 2022 = Millionen Menschen fliehen aus der Ukraine.`,
    tun: `
T | Neu in der Klasse | Stell dir vor, du kommst morgen in eine Schule, deren Sprache du nicht verstehst. Beschreibe deinen ersten Tag und was dir hilft. => Gefühle ; konkrete Situationen ; eine Person, die hilft
I | Interview: Mein Weg nach Österreich | Befrage jemanden, der zugewandert ist (nur wenn die Person das möchte). => Was hat Sie am meisten überrascht? ; Was war am Anfang schwer? ; Wer hat Ihnen geholfen? ; Was vermissen Sie?
S | Konflikt-Protokoll | Wer streitet?; Worum geht es?; Sicht A; Sicht B; Mögliche Lösungen; Abmachung => eigener Fall; z. B. Sitzplatz im Bus; will beim Freund sitzen; war zuerst da; abwechseln, Plätze tauschen; ab morgen wird abgewechselt`,
    loes: 'RESPEKT MUT TOLERANZ'
  });

  UB.vu({
    id: 'vu-atom', title: 'Atomphysik: Kernspaltung und Strahlung', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Forschen_Prisma',
    frage: 'Wäre ein Atom so groß wie ein Fußballstadion, wäre sein Kern eine Erbse am Anstoßpunkt. **Woher kommt dann die gewaltige Kraft?**',
    kann: ['Du kannst den Aufbau eines Atoms beschreiben.', 'Du kannst Kernspaltung und Kettenreaktion erklären und den Aufbau eines Kernkraftwerks beschreiben.', 'Du kennst Strahlungsarten und kannst Nutzen und Gefahren abwägen.'],
    einstieg: 'Dominosteine so aufstellen, dass jeder zwei weitere umwirft: Wie schnell fallen alle? Und wenn man einzelne herausnimmt?',
    mehr: 'Nebelkammer (Video): Strahlung sichtbar machen ; Zwentendorf virtuell besichtigen ; Marie Curie: zwei Nobelpreise',
    info: `
Das Atom :: **Kern** aus **Protonen** (+) und **Neutronen** (neutral). In der Hülle bewegen sich **Elektronen** (−).
Kernspaltung :: Ein **Neutron** trifft einen Kern von **Uran-235**. Er zerfällt in zwei kleinere Kerne, dabei werden **Energie** und zwei bis drei neue Neutronen frei.
Kettenreaktion :: Die neuen Neutronen spalten weitere Kerne. **Gebremst** im Kraftwerk, **ungebremst** in der Bombe
Kernkraftwerk :: Hitze → Wasserdampf → **Turbine** → **Generator** → Strom. **Steuerstäbe** fangen Neutronen ein und bremsen.
Strahlung :: **Alpha** (stoppt Papier), **Beta** (stoppt Aluminium), **Gamma** (braucht dickes Blei oder Beton). Unsichtbar, kann Zellen schädigen
Halbwertszeit :: Zeit, in der die **Hälfte** der Kerne zerfällt: Jod-131 **8 Tage**, Cäsium-137 **30 Jahre**, Plutonium-239 **24 000 Jahre**
Unfälle und Waffen :: **Hiroshima und Nagasaki 1945**, **Tschernobyl 1986**, **Fukushima 2011**. Auch über Österreich regnete 1986 Cäsium.
Nutzen und Streit :: Strom fast ohne CO₂, Medizin (Krebs, Röntgen). Aber: Unfallgefahr, **Atommüll** strahlt Jahrtausende. Österreich hat **kein** Atomkraftwerk in Betrieb.`,
    satz: `
Der Atomkern besteht aus Protonen und [Neutronen].
In der Hülle bewegen sich [Elektronen].
Für die Kernspaltung verwendet man meist [Uran].
Trifft ein Neutron den Kern, wird er [gespalten].
Spalten die neuen Neutronen weitere Kerne, entsteht eine [Kettenreaktion].
Im Reaktor bremsen [Steuerstäbe] die Reaktion.
Der Dampf treibt eine [Turbine] an.
Alphastrahlung wird schon durch ein Blatt [Papier] gestoppt.
Am durchdringendsten ist die [Gammastrahlung].
Die Zeit, in der die Hälfte zerfällt, heißt [Halbwertszeit].
Der Reaktorunfall in der Ukraine 1986 geschah in [Tschernobyl].
Ein ungelöstes Problem ist der [Atommüll].`,
    wort: `
Proton = positives Teilchen im Kern
Neutron = Teilchen im Kern ohne Ladung
Elektron = negatives Teilchen in der Hülle
Uran = schweres Metall, Brennstoff im Reaktor
Kernspaltung = Ein schwerer Kern zerfällt in zwei kleinere
Kettenreaktion = Jede Spaltung löst weitere aus
Reaktor = Hier werden Kerne gebremst gespalten
Steuerstab = fängt Neutronen ein
Halbwertszeit = Nach dieser Zeit ist die Hälfte zerfallen
Radioaktiv = So nennt man Stoffe, die Strahlung aussenden
Geigerzähler = misst Strahlung und knackt
Isotop = Atom desselben Elements mit anderer Zahl von Neutronen
Kühlturm = gibt Wasserdampf ab
Endlager = Ort, an dem Atommüll sicher bleiben soll`,
    rf: `
+ Auch in der Natur gibt es radioaktive Strahlung.
+ In der Medizin heilt Strahlung manche Krebserkrankungen.
+ Aus dem Kühlturm kommt nur Wasserdampf.
+ Marie Curie erhielt zwei Nobelpreise.
+ Gegen Gammastrahlung hilft dicker Beton oder Blei.
- Atome sind unteilbar. => Atome kann man spalten, der Name (griechisch: unteilbar) stimmt nicht mehr.
- Radioaktive Strahlung kann man riechen. => Man kann sie nicht sehen, riechen oder spüren, nur messen.
- In Österreich läuft ein Atomkraftwerk in Zwentendorf. => Zwentendorf wurde gebaut, ging aber nie in Betrieb.
- Nach zwei Halbwertszeiten ist nichts mehr da. => Nach zwei Halbwertszeiten ist noch ein Viertel da.
- Im Kernkraftwerk wird Uran wie Kohle verbrannt. => Uran wird nicht verbrannt, sondern gespalten.`,
    folge: [{ t: 'So kommt Strom aus Uran', w: 'ENERGIE', s: `
Ein Neutron trifft einen Urankern.
Der Kern spaltet sich, Hitze entsteht.
Neue Neutronen spalten weitere Kerne.
Die Hitze macht aus Wasser Dampf.
Der Dampf dreht die Turbine.
Die Turbine treibt den Generator an.
Strom fließt ins Netz.` }],
    sort: [{ t: 'Alpha, Beta oder Gamma?', g: ['Alpha', 'Beta', 'Gamma'], k: `
stoppt an einem Blatt Papier|1
schwere, langsame Teilchen|1
Heliumkerne|1
schnelle Elektronen|2
wird von Aluminium gestoppt|2
fliegt einige Meter in der Luft|2
elektromagnetische Welle|3
durchdringt den Körper|3
braucht Blei oder Beton|3` }, { t: 'Argument für oder gegen Kernkraft?', g: ['dafür', 'dagegen'], k: `
kaum CO₂ beim Betrieb|1
liefert Tag und Nacht Strom|1
viel Energie aus wenig Brennstoff|1
Atommüll strahlt sehr lange|2
Gefahr schwerer Unfälle|2
Bau ist sehr teuer|2
Material für Waffen|2` }],
    wer: `
Ich bin positiv und sitze im Kern. => Proton
Ich habe keine Ladung und spalte Kerne. => Neutron
Ich knacke, wenn es strahlt. => Geigerzähler
Ich entdeckte Radium und Polonium. => Marie Curie
Ich bin seit 1986 eine Geisterstadt neben dem Reaktor. => Prypjat bei Tschernobyl
Ich wurde gebaut, aber nie eingeschaltet. => Zwentendorf`,
    weg: `
Proton, Neutron, Elektron, *Molekül => Ein Molekül besteht aus mehreren Atomen, die anderen sind Teile des Atoms.
Alpha, Beta, Gamma, *Omega => Omegastrahlung gibt es nicht.
Tschernobyl, Fukushima, Three Mile Island, *Kaprun => Kaprun ist ein Wasserkraftwerk.
Blei, Beton, Abstand, *Sonnencreme => Sonnencreme schützt nicht vor radioaktiver Strahlung.`,
    denk: `
Was ist der Unterschied zwischen einem Kernkraftwerk und einer Atombombe? => Im Kraftwerk wird die Kettenreaktion durch Steuerstäbe gebremst. In der Bombe läuft sie ungebremst in Sekundenbruchteilen ab.
Von 80 Gramm Jod-131 ist nach 8 Tagen die Hälfte da. Wie viel ist nach 24 Tagen übrig? => 80 → 40 → 20 → 10 Gramm
Frankreich setzt auf Kernkraft, Österreich nicht. Warum entscheiden Staaten so verschieden? => Geschichte (Volksabstimmung 1978), Wasserkraft in Österreich, Klimaschutz, Angst vor Unfällen, Kosten, Unabhängigkeit
Warum mussten 1986 in Österreich Kinder im Haus bleiben und durfte man keinen Salat essen? => Der Regen brachte radioaktives Jod und Cäsium aus Tschernobyl auf Böden und Pflanzen.`,
    geheim: `
WAS TRIFFT DEN URANKERN => ein Neutron
WAS STRAHLT JAHRTAUSENDE => der Atommüll
WAS BREMST IM REAKTOR => die Steuerstäbe`,
    daten: [{ t: 'Halbwertszeit von Jod-131', i: 'So viel ist von 80 Gramm nach einigen Tagen noch übrig.', h: () => F.saeulen({ d: [['Beginn', 80], ['8 Tage', 40], ['16 Tage', 20], ['24 Tage', 10], ['32 Tage', 5]], max: 80, step: 20, val: true, y: 'Gramm' }), q: `
Wie lang ist die Halbwertszeit von Jod-131? => 8 Tage
Wie viel ist nach 16 Tagen noch da? => 20 Gramm, ein Viertel
Cäsium-137 hat eine Halbwertszeit von 30 Jahren. Welcher Anteil vom Jahr 1986 ist im Jahr 2046 noch da? => ein Viertel (60 Jahre sind zwei Halbwertszeiten)
Warum ist Plutonium im Atommüll ein so großes Problem? => Nach 24 000 Jahren ist erst die Hälfte zerfallen. Niemand kann so lange für Sicherheit sorgen.` }],
    bild: [{ t: 'Der Aufbau eines Atoms', svg: () => F.atom(), l: ['Proton', 'Neutron', 'Elektron', 'Atomhülle'], f: `
Zähle die Elektronen. Wie viele Protonen muss das neutrale Atom haben? => gleich viele: sechs (Kohlenstoff)
Wo sitzt fast die ganze Masse des Atoms? => im Kern` }, { t: 'Das Kernkraftwerk', svg: () => F.akw(), l: ['Reaktor', 'Steuerstäbe', 'Dampferzeuger', 'Turbine', 'Generator', 'Kondensator', 'Kühlturm'], f: `
Welcher Teil bremst die Kettenreaktion? => die Steuerstäbe
Welche Teile gibt es auch in einem Wasserkraftwerk? => Turbine und Generator` }],
    tun: `
F | Kettenreaktion mit Dominosteinen | rund 30 Dominosteine, Lineal | Stell eine Reihe auf, in der jeder Stein zwei weitere umwirft. ; Stoß an und stopp die Zeit. ; Stell noch einmal auf und halte an einer Stelle das Lineal dazwischen. => Ohne Hindernis fallen immer mehr Steine gleichzeitig (Bombe). Das Lineal stoppt die Reaktion wie ein Steuerstab.
F | Halbwertszeit mit Münzen | 32 Münzen oder Plättchen, Becher | Schüttle alle und wirf sie. ; Nimm alle weg, die „Zahl“ zeigen („zerfallen“), und zähle den Rest. ; Wiederhole, bis keine mehr da ist, und zeichne ein Diagramm. => Bei jedem Wurf bleibt etwa die Hälfte: 32, 16, 8, 4 … Man weiß nie, welche Münze zerfällt, aber ungefähr wie viele.
D | Kernkraft hilft gegen den Klimawandel. | kaum CO₂; liefert immer Strom; braucht wenig Platz => Atommüll; Unfallgefahr; Bau dauert zu lange und ist teuer`,
    loes: 'ATOM KERN STROM URAN'
  });
})();
