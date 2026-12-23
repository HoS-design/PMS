/* VU 4. Klasse – Epoche 2: Europa, 19. Jahrhundert bis 1945 */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-industrie', title: 'Industrielle Revolution und Soziale Frage', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Erklaeren_Idee-Gluehbirne',
    frage: 'Eine Maschine ersetzte hundert Hände. Und trotzdem mussten Achtjährige zwölf Stunden arbeiten. **Fortschritt für wen?**',
    kann: ['Du kannst erklären, wie die Industrielle Revolution begann.', 'Du kannst die Lage der Arbeiterfamilien beschreiben.', 'Du kennst Lösungsversuche für die Soziale Frage und kannst Kapitalismus und Kommunismus vergleichen.'],
    einstieg: 'Papierflieger-Fabrik: Zuerst faltet jede und jeder allein, dann am Fließband. Stückzahl, Qualität und Stimmung vergleichen.',
    mehr: 'Dampfmaschine im Technischen Museum (Video) ; Kinderarbeit heute: Wo gibt es sie? ; Zeitleiste der Erfindungen im Schulhaus',
    info: `
Beginn in England :: Um **1770**: Kohle, Eisen, Kapital, Kolonien, viele Arbeitskräfte. **James Watt** verbesserte **1769** die **Dampfmaschine**.
Neue Maschinen :: Spinnmaschine, mechanischer Webstuhl, **Lokomotive**. Aus Handarbeit wird **Fabrikarbeit**. In Österreich vor allem Raum Wien, Böhmen, Vorarlberg, Steiermark
Verkehr :: 1837 fährt die erste **Dampfeisenbahn** Österreichs bei Wien. **1854** wird die **Semmeringbahn** eröffnet.
Leben der Arbeiter :: **12 bis 16 Stunden** Arbeit, niedrige Löhne, **Kinderarbeit**, Unfälle ohne Hilfe. Feuchte, überfüllte Wohnungen. **Bettgeher** mieteten nur ein Bett für ein paar Stunden.
Die Soziale Frage :: Wie kann man die **Not der Arbeiter** beseitigen?
Lösungsversuche :: **Gewerkschaften**, Streiks, Parteien (Victor Adler gründet 1888/89 die Sozialdemokratische Partei), Kirche, einzelne Unternehmer, **Gesetze** (Kinderarbeit, Kranken- und Unfallversicherung)
Karl Marx :: **1848** „Kommunistisches Manifest“: Die Fabriken sollen **allen** gehören, keine Klassen mehr.
Kapitalismus oder Kommunismus :: **Kapitalismus**: Privateigentum, Wettbewerb, Gewinn. **Kommunismus**: Gemeineigentum, Staat plant. Österreich heute: **soziale Marktwirtschaft**`,
    satz: `
Die Industrielle Revolution begann in [England].
James Watt verbesserte die [Dampfmaschine].
Statt in der Werkstatt arbeiteten viele Menschen nun in der [Fabrik].
Wichtigster Brennstoff war die [Kohle].
Die [Semmeringbahn] war eine der ersten Gebirgsbahnen der Welt.
Auch [Kinder] mussten in Fabriken und Bergwerken arbeiten.
Wer nur ein Bett für einige Stunden mietete, war ein [Bettgeher].
Die Not der Arbeiter nannte man die Soziale [Frage].
Arbeiter schlossen sich in [Gewerkschaften] zusammen.
Wenn alle die Arbeit niederlegen, ist das ein [Streik].
Karl [Marx] wollte, dass die Fabriken allen gehören.
Im [Kapitalismus] gibt es Privateigentum und Wettbewerb.`,
    wort: `
Dampfmaschine = wandelt Hitze in Bewegung um
Fabrik = großes Gebäude, in dem Maschinen Waren erzeugen
Arbeiterin = verdiente meist noch weniger als die Männer
Gewerkschaft = Verein, der für die Rechte der Arbeitenden kämpft
Streik = Alle legen die Arbeit nieder
Bettgeher = mietete nur einen Schlafplatz für ein paar Stunden
Kapital = Geld, das man in Betriebe steckt
Kommunismus = Lehre, nach der alles allen gehören soll
Proletariat = besitzlose Menschen, die von ihrem Lohn leben
Lokomotive = zieht Wagen auf Schienen
Webstuhl = Gerät zur Herstellung von Stoffen
Landflucht = Viele zogen vom Dorf in die Stadt
Versicherung = hilft bei Krankheit oder Unfall
Unternehmer = Besitzer eines Betriebes`,
    rf: `
+ Die ersten Fabriken stellten vor allem Stoffe her.
+ Durch die Eisenbahn wurden Waren schneller und billiger transportiert.
+ Kinder waren billige Arbeitskräfte.
+ Frauen verdienten für dieselbe Arbeit weniger.
+ Der 8-Stunden-Tag wurde in Österreich nach dem Ersten Weltkrieg Gesetz.
- Die Industrielle Revolution begann in Österreich. => Sie begann in England.
- Arbeiter hatten von Anfang an Urlaub und eine Krankenversicherung. => Das wurde erst Schritt für Schritt erkämpft.
- Karl Marx war Besitzer einer großen Fabrik. => Karl Marx war Philosoph und kritisierte die Fabrikbesitzer.
- Durch Maschinen ging es sofort allen besser. => Viele Handwerker verloren ihre Arbeit, Arbeiterfamilien lebten in Not.
- Ein Streik bedeutet, dass doppelt so viel gearbeitet wird. => Bei einem Streik wird nicht gearbeitet.`,
    folge: [{ t: 'So arbeitet die Dampfmaschine', w: 'KESSEL', s: `
Kohle verbrennt und erhitzt das Wasser.
Das Wasser wird zu Dampf.
Der Dampf strömt in den Zylinder.
Er drückt den Kolben weg.
Eine Stange überträgt die Bewegung.
Das Schwungrad dreht sich und treibt Maschinen an.` }, { t: 'Vom Dorf in die Fabrik', w: 'STREIK', s: `
Ein Weber verkauft Stoff, den er zu Hause herstellt.
Maschinen weben schneller und billiger.
Er findet keine Käufer mehr.
Die Familie zieht in die Stadt.
Alle arbeiten für wenig Lohn in der Fabrik.
Gemeinsam fordern sie bessere Arbeitszeiten.` }],
    sort: [{ t: 'Ursache oder Folge der Industrialisierung?', g: ['Ursache', 'Folge'], k: `
Dampfmaschine|1
Kohle und Eisen|1
reiche Kaufleute mit Kapital|1
Bevölkerung wächst|1
Städte wachsen schnell|2
Kinderarbeit|2
rauchende Schornsteine|2
Gewerkschaften entstehen|2
billigere Kleidung|2` }, { t: 'Kapitalismus oder Kommunismus?', g: ['Kapitalismus', 'Kommunismus'], k: `
Privateigentum|1
Wettbewerb|1
Gewinn für den Besitzer|1
Angebot und Nachfrage|1
Fabriken gehören allen|2
Der Staat plant|2
keine Klassen mehr|2
Idee von Karl Marx|2` }],
    wer: `
Ohne mich drehte sich in der Fabrik kein Rad. => Dampfmaschine
Ich habe nur für acht Stunden ein Bett, dann kommt der Nächste. => Bettgeher
Ich schrieb: Proletarier aller Länder, vereinigt euch! => Karl Marx
Ich gründete in Österreich die Partei der Arbeiter. => Victor Adler
Gemeinsam sind wir stark und verhandeln über Löhne. => Gewerkschaft
Ich fahre seit 1854 über Viadukte durch die Berge. => Semmeringbahn`,
    weg: `
Kohle, Eisen, Dampf, *Internet => Das Internet gehört in das späte 20. Jahrhundert.
Watt, Stephenson, Benz, *Mozart => Mozart war Komponist, die anderen waren Techniker.
Streik, Gewerkschaft, Partei, *Bettgeher => Bettgeher zeigen die Not, die anderen sind Lösungsversuche.
Kinderarbeit, Unfälle, Hungerlohn, *Urlaub => Urlaub gab es für Arbeiter lange nicht.`,
    denk: `
Warum stellten Fabrikbesitzer gerne Kinder ein? => Sie bekamen sehr wenig Lohn, konnten mit kleinen Händen zwischen Maschinen greifen und wehrten sich kaum.
Warum begann die Industrialisierung in England und nicht in Österreich? => England hatte Kohle, Eisen, Häfen, Kolonien, Kapital und viel Freiheit für Unternehmer. Österreich hatte Zölle, wenig Kapital und viele Verbote.
Welche Rechte von heute haben Arbeiterinnen und Arbeiter damals erkämpft? => 8-Stunden-Tag, Urlaub, Krankenstand, Versicherung, Verbot der Kinderarbeit, Pension
Manche sagen, wir erleben heute wieder eine Revolution durch künstliche Intelligenz. Was ist ähnlich? => Maschinen übernehmen Arbeit, manche Berufe verschwinden, neue entstehen, der Gewinn ist ungleich verteilt, man braucht neue Regeln.`,
    geheim: `
WO BEGANN DIE REVOLUTION => in England
WER VERBESSERTE DIE DAMPFMASCHINE => James Watt
WAS TUT MAN BEIM STREIK => Man legt die Arbeit nieder.`,
    zeit: `
1769 | 1769 = James Watt verbessert die Dampfmaschine.
1825 | 1825 = Erste öffentliche Dampfeisenbahn in England
1837 | 1837 = Erste Dampfeisenbahn in Österreich
1848 | 1848 = Kommunistisches Manifest, Revolution in Wien
1854 | 1854 = Semmeringbahn
1885 | 1885 = Fabrikarbeit für Kinder unter 14 wird verboten.
1888 | 1888 = Pflicht zur Krankenversicherung für Arbeiter
1919 | 1919 = 8-Stunden-Tag in Österreich`,
    bild: [{ t: 'Die Dampfmaschine', svg: () => F.dampf(), l: ['Kessel', 'Feuer', 'Dampfrohr', 'Zylinder', 'Kolben', 'Schwungrad'], f: `
Welcher Teil wird vom Dampf hin- und hergeschoben? => der Kolben
Wozu braucht man das Schwungrad? => Es macht aus Hin und Her eine Drehung und läuft gleichmäßig weiter.` }],
    daten: [{ t: 'Einnahmen und Ausgaben einer Arbeiterfamilie', i: 'Beispiel, eine Woche um 1880, Beträge in Gulden.', h: () => T(['Einnahmen', 'Gulden', 'Ausgaben', 'Gulden'], [['Vater', '7', 'Essen', '7'], ['Mutter', '3', 'Miete', '3'], ['Kind (12 Jahre)', '1', 'Heizung, Licht', '1'], ['zusammen', '11', 'zusammen', '11']]), q: `
Wie viel Geld bleibt der Familie am Ende der Woche? => nichts
Der Vater verletzt sich und verdient nichts. Wie viel fehlt? => 7 Gulden pro Woche
Warum konnten diese Familien nicht auf den Lohn der Kinder verzichten? => Ohne diesen Lohn hätte es für Miete, Heizung oder Essen nicht gereicht.` }],
    tun: `
T | Brief aus der Fabrik | Du bist 12 Jahre alt und arbeitest um 1870 in einer Spinnerei. Schreib deiner Großmutter im Dorf. => Arbeitszeit, Lärm, Staub ; Müdigkeit, wenig Lohn ; ein Wunsch
D | Kinderarbeit soll weltweit sofort verboten werden. | Kinder brauchen Schule; Arbeit macht krank; Erwachsene bekämen höhere Löhne => manche Familien brauchen das Geld; ohne Hilfe arbeiten Kinder heimlich weiter; Hilfe im Haushalt ist etwas anderes
S | Eine Erfindung | Name; Erfinder oder Erfinderin; Jahr; Land; So funktioniert es; Das hat sich dadurch verändert => z. B. Telefon; Alexander Graham Bell; 1876; USA; wandelt Sprache in Stromsignale um; Menschen können über weite Strecken sprechen`,
    loes: 'FABRIK KOHLE DAMPF ARBEITER'
  });

  UB.vu({
    id: 'vu-imperialismus', title: 'Imperialismus, Kolonien, Nationalismus', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Forschen_Globus', werT: 'Wer oder was ist gemeint?',
    frage: 'Schau dir die Grenzen in Afrika an: Manche sind schnurgerade. **Wer hat sie mit dem Lineal gezogen?**',
    kann: ['Du kannst erklären, was Imperialismus und Nationalismus bedeuten.', 'Du kannst Gründe und Folgen der Kolonialherrschaft nennen.', 'Du kannst erklären, wie die Bündnisse vor 1914 entstanden.'],
    einstieg: 'Eine Tafel Schokolade wird von drei Kindern unter sich aufgeteilt. Das Kind, dem sie gehört, wird nicht gefragt. Was sagt die Klasse?',
    mehr: 'Raubkunst in Museen: Benin-Bronzen ; Schokolade und fairer Handel ; Weltkarte: Wo spricht man warum Französisch, Englisch, Portugiesisch?',
    info: `
Imperialismus :: Zeit von etwa **1880 bis 1914**. Europäische Staaten, die USA und Japan wollen **Weltreiche** errichten.
Gründe :: **Rohstoffe** (Kautschuk, Gold, Baumwolle), **Absatzmärkte**, Macht und Ansehen, dazu der falsche Glaube, „überlegen“ zu sein: **Rassismus**
Aufteilung Afrikas :: **1884/85** Konferenz in **Berlin**. Europäer teilen Afrika auf. Kein einziger Afrikaner durfte mitreden.
Die größten Reiche :: **Großbritannien** (ein Viertel der Erde, mit Indien) und **Frankreich**. Dazu Belgien, Deutschland, Portugal, Italien
Gewalt :: Im **Kongo** starben unter König Leopold II. von Belgien Millionen. In Deutsch-Südwestafrika (Namibia) ermordeten deutsche Truppen Zehntausende **Herero und Nama**.
Nationalismus :: Übertriebener **Stolz auf das eigene Volk**, andere werden abgewertet. **1871** entsteht das Deutsche Reich, Italien wird geeint.
Bündnisse vor 1914 :: **Dreibund**: Deutschland, Österreich-Ungarn, Italien. **Entente**: Frankreich, Großbritannien, Russland. Alle rüsten auf.
Folgen bis heute :: Willkürliche Grenzen, Konflikte, Armut, europäische Sprachen in Afrika. Die meisten Kolonien wurden nach **1945** unabhängig.`,
    satz: `
Viele Staaten wollten Weltreiche errichten, das nennt man [Imperialismus].
In den Kolonien suchten sie billige [Rohstoffe].
Auf der Konferenz in [Berlin] wurde Afrika aufgeteilt.
Die größte Kolonialmacht war [Großbritannien].
Die wichtigste britische Kolonie war [Indien].
Der Glaube, Menschen anderer Herkunft seien weniger wert, heißt [Rassismus].
Übertriebener Stolz auf das eigene Volk heißt [Nationalismus].
Im Jahr 1871 entstand das Deutsche [Reich].
Zum Dreibund gehörten Deutschland, Österreich-Ungarn und [Italien].
Frankreich, Großbritannien und [Russland] bildeten die Entente.
Viele Grenzen in [Afrika] wurden ohne Rücksicht auf die Völker gezogen.
Die meisten Kolonien wurden erst nach dem Zweiten Weltkrieg [unabhängig].`,
    wort: `
Kolonie = Gebiet, das von einem fremden Staat beherrscht wird
Imperialismus = Streben nach einem Weltreich
Rassismus = Menschen werden wegen ihrer Herkunft abgewertet
Rohstoffe = Kautschuk, Gold, Baumwolle und Erz
Mutterland = Staat, der eine Kolonie besitzt
Bündnis = Staaten versprechen einander Hilfe
Entente = Bündnis von Frankreich, Großbritannien und Russland
Dreibund = Bündnis von Deutschland, Österreich-Ungarn und Italien
Aufrüstung = Staaten kaufen immer mehr Waffen
Nation = Menschen mit gemeinsamer Sprache, Geschichte oder gemeinsamem Staat
Kautschuk = Rohstoff für Gummi aus dem Kongo
Völkermord = Eine ganze Volksgruppe soll ausgelöscht werden
Unabhängigkeit = Ein Land regiert sich selbst
Bismarck = erster Kanzler des Deutschen Reiches`,
    rf: `
+ Bei der Berliner Konferenz war kein Afrikaner eingeladen.
+ Äthiopien konnte sich gegen Italien wehren.
+ Österreich-Ungarn hatte keine Kolonien in Afrika.
+ In vielen Ländern Afrikas ist heute noch Englisch oder Französisch Amtssprache.
+ Das Wettrüsten vergrößerte die Kriegsgefahr.
- Die Kolonialherren kamen vor allem, um zu helfen. => Sie kamen vor allem wegen Rohstoffen, Macht und Gewinn.
- Die Völker Afrikas leisteten keinen Widerstand. => Es gab viele Aufstände, zum Beispiel der Herero und Nama.
- Alle Kolonien wurden 1918 frei. => Die meisten wurden erst nach 1945 unabhängig.
- Nationalismus bedeutet, dass man andere Völker gleich achtet. => Nationalismus stellt das eigene Volk über andere.
- Die Entente bestand aus Deutschland und Österreich-Ungarn. => Die Entente bestand aus Frankreich, Großbritannien und Russland.`,
    folge: [{ t: 'Der Weg in den großen Krieg', w: 'EUROPA', s: `
1871: Das Deutsche Reich entsteht.
1882: Der Dreibund wird geschlossen.
1884/85: Afrika wird in Berlin aufgeteilt.
1907: Die Entente ist komplett.
1908: Österreich-Ungarn nimmt sich Bosnien.
1914: Attentat von Sarajevo` }],
    sort: [{ t: 'Dreibund oder Entente?', g: ['Dreibund', 'Entente'], k: `
Deutsches Reich|1
Österreich-Ungarn|1
Italien|1
Kaiser Wilhelm II.|1
Frankreich|2
Großbritannien|2
Russland|2
Zar Nikolaus II.|2` }, { t: 'Grund oder Folge der Kolonialherrschaft?', g: ['Grund', 'Folge'], k: `
Gier nach Rohstoffen|1
Macht und Ansehen|1
neue Märkte für Fabriken|1
Rassismus|1
gerade Grenzen|2
Sprachen der Europäer|2
Armut und Abhängigkeit|2
geraubte Kunst in Museen|2` }],
    wer: `
Hier wurde 1884/85 über Afrika entschieden, ohne Afrikaner. => Berlin
Er machte den Kongo zu seinem Privatbesitz. => König Leopold II. von Belgien
Dieses Land nannte man das „Juwel“ im britischen Weltreich. => Indien
Er befreite Indien ohne Gewalt. => Mahatma Gandhi
Er war der erste Kanzler des Deutschen Reiches. => Otto von Bismarck
Diese Völker im heutigen Namibia wurden Opfer eines Völkermordes. => Herero und Nama`,
    weg: `
Kautschuk, Gold, Baumwolle, *Freundschaft => Die Kolonialmächte wollten Rohstoffe.
Großbritannien, Frankreich, Belgien, *Schweiz => Die Schweiz besaß keine Kolonien.
Dreibund, Entente, Wettrüsten, *Friedensnobelpreis => Der Friedensnobelpreis fördert den Frieden, die anderen erhöhten die Spannung.
Ghana, Kenia, Kongo, *Norwegen => Norwegen liegt in Europa, die anderen waren Kolonien in Afrika.`,
    denk: `
Warum gibt es in Afrika so viele gerade Grenzen, und welches Problem entstand dadurch? => Europäer zogen sie auf der Karte. Völker wurden getrennt oder verfeindete Gruppen zusammengezwungen. Das führt bis heute zu Konflikten.
Sollen europäische Museen geraubte Kunst zurückgeben? => Dafür: Sie wurde gestohlen und gehört zur Geschichte dieser Länder. Dagegen wird oft gesagt: Sie sei hier sicher und für viele zugänglich. Eigene Meinung.
Warum machten Bündnisse den Frieden nicht sicherer, sondern gefährdeten ihn? => Wenn zwei Staaten Krieg begannen, wurden alle Verbündeten hineingezogen.
Was ist der Unterschied zwischen Heimatliebe und Nationalismus? => Heimatliebe: Ich mag mein Land. Nationalismus: Mein Land ist besser als andere, und andere sind weniger wert.`,
    geheim: `
WAS SUCHTE MAN IN DEN KOLONIEN => Rohstoffe, Märkte, Macht
WER FEHLTE IN BERLIN => die Afrikaner
WIE HIESS DAS BUENDNIS MIT ITALIEN => Dreibund`,
    daten: [{ t: 'Weltreiche um 1914', i: 'Fläche der Kolonien in Millionen Quadratkilometern, gerundet.', h: () => F.saeulen({ d: [['Großbritannien', 33], ['Frankreich', 11], ['Deutschland', 3], ['Belgien', 2], ['Portugal', 2], ['Italien', 2]], max: 35, step: 5, val: true, y: 'Mio. km²' }), q: `
Welches Land hatte das größte Kolonialreich? => Großbritannien
Etwa wie viel mal so groß war es wie das französische? => dreimal
Österreich ist 0,084 Millionen km² groß. Wie oft passt es ungefähr in den Kolonialbesitz Belgiens? => etwa 24-mal
Warum war Deutschland unzufrieden? => Es kam spät und bekam weniger Kolonien. Es verlangte einen „Platz an der Sonne“.` }],
    zeit: `
1869 | 1869 = Der Suezkanal verkürzt den Weg nach Indien.
1871 | 1871 = Gründung des Deutschen Reiches
1882 | 1882 = Dreibund
1885 | 1885 = Ende der Berliner Konferenz
1904 | 1904 = Aufstand und Völkermord in Deutsch-Südwestafrika
1908 | 1908 = Österreich-Ungarn annektiert Bosnien.
1947 | 1947 = Indien wird unabhängig.
1960 | 1960 = 17 Länder Afrikas werden unabhängig.`,
    tun: `
S | Ein Land mit kolonialer Vergangenheit | Name; Kolonialmacht; Rohstoffe; Unabhängig seit; Amtssprache; Spuren heute => z. B. Ghana; Großbritannien; Gold, Kakao; 1957; Englisch; Festungen an der Küste, Handel mit Kakao
T | Rede in Berlin | Stell dir vor, ein König aus Westafrika hätte 1884 doch sprechen dürfen. Schreib seine Rede. => „Unser Land gehört uns.“ ; Fragen an die Mächtigen ; Forderungen
D | Europa soll früheren Kolonien Schadenersatz zahlen. | großes Unrecht; Reichtum kam von dort; Folgen spürt man noch => Täter leben nicht mehr; Berechnung schwierig; besser fair handeln und zusammenarbeiten`,
    loes: 'KOLONIE AFRIKA MACHT GRENZE'
  });

  UB.vu({
    id: 'vu-ersterkrieg', title: 'Der Erste Weltkrieg und seine Folgen', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Lesen_Buch-Rot', ernst: true, werT: 'Wer oder was ist gemeint?',
    frage: 'Im August 1914 jubelten viele: „Zu Weihnachten sind wir wieder zu Hause!“ **Warum dauerte der Krieg vier Jahre, und wer hat ihn gewonnen?**',
    kann: ['Du kannst Ursachen und Anlass des Ersten Weltkrieges unterscheiden.', 'Du kannst den Verlauf und das Leiden der Menschen beschreiben.', 'Du kannst die Friedensverträge und ihre Folgen für Österreich erklären.'],
    einstieg: 'Namen auf dem Kriegerdenkmal im Ort lesen: Wie alt waren die Gefallenen? Wie viele Familien traf es?',
    mehr: 'Kriegerdenkmal in der Gemeinde fotografieren und Namen erforschen ; Feldpostbriefe lesen ; Weihnachtsfrieden 1914',
    info: `
Ursachen :: **Nationalismus, Imperialismus, Wettrüsten, Bündnisse**, Streit auf dem Balkan
Anlass :: **28. Juni 1914**: In **Sarajevo** ermordet Gavrilo Princip den Thronfolger **Franz Ferdinand** und seine Frau Sophie. Am 28. Juli erklärt Österreich-Ungarn **Serbien** den Krieg.
Gegner :: **Mittelmächte**: Deutschland, Österreich-Ungarn, Osmanisches Reich, Bulgarien. **Entente**: Frankreich, Großbritannien, Russland, ab 1915 **Italien**, ab 1917 die **USA**
Stellungskrieg :: Im Westen (**Verdun**) und am **Isonzo** lagen Soldaten jahrelang in Schützengräben. Neue Waffen: **Giftgas, Maschinengewehre, Panzer, Flugzeuge, U-Boote**
Heimatfront :: Hunger, **Lebensmittelkarten**, Steckrüben statt Brot. **Frauen** arbeiten in Fabriken und Straßenbahnen.
1917 und 1918 :: USA treten ein, **Revolution in Russland**. Im **November 1918** Waffenstillstand. Rund **17 Millionen Tote**
Republik :: Kaiser **Karl I.** verzichtet auf die Regierung. Am **12. November 1918** wird die **Republik** ausgerufen. Frauen dürfen wählen.
Friedensverträge :: **Versailles** (Deutschland): Alleinschuld, hohe Zahlungen. **Saint-Germain** (Österreich): **Südtirol** an Italien, Untersteiermark an Jugoslawien, **Anschlussverbot**`,
    satz: `
Der Anlass für den Krieg war das Attentat von [Sarajevo].
Dort wurde der Thronfolger Franz [Ferdinand] ermordet.
Österreich-Ungarn erklärte [Serbien] den Krieg.
Deutschland und Österreich-Ungarn nannte man die [Mittelmächte].
An der Westfront lagen die Soldaten jahrelang in [Schützengräben].
Zum ersten Mal wurde [Giftgas] als Waffe eingesetzt.
Ab 1915 kämpfte auch [Italien] gegen Österreich-Ungarn.
Im Jahr 1917 traten die [USA] in den Krieg ein.
In der Heimat gab es Essen nur mit [Lebensmittelkarten].
Der letzte Kaiser Österreichs hieß [Karl] I.
Am 12. November 1918 wurde die [Republik] ausgerufen.
Durch den Vertrag von Saint-Germain kam [Südtirol] zu Italien.`,
    wort: `
Attentat = Mordanschlag, zum Beispiel jener von Sarajevo
Mittelmächte = Deutschland, Österreich-Ungarn und ihre Verbündeten
Entente = Frankreich, Großbritannien, Russland und ihre Verbündeten
Schützengraben = ausgehobene Stellung, in der Soldaten lebten
Isonzo = Fluss, an dem zwölf Schlachten stattfanden
Verdun = Ort einer der blutigsten Schlachten im Westen
Giftgas = Waffe, die Lunge und Augen verätzt
Heimatfront = Belastung der Menschen zu Hause durch den Krieg
Waffenstillstand = Die Kämpfe werden eingestellt
Reparationen = Zahlungen des Verlierers für Kriegsschäden
Republik = Staatsform ohne Kaiser und König
Ultimatum = letzte Forderung mit einer Frist
Anschlussverbot = Österreich durfte sich nicht mit Deutschland vereinen
Invalide = Mensch, der durch den Krieg dauerhaft verletzt ist`,
    rf: `
+ Der Krieg dauerte von 1914 bis 1918.
+ Zu Weihnachten 1914 verbrüderten sich an manchen Stellen Soldaten beider Seiten.
+ Viele Frauen übernahmen im Krieg Männerberufe.
+ In den Alpen kämpften Soldaten auch auf Gletschern.
+ Seit 1918 dürfen in Österreich Frauen wählen.
- Das Attentat war die einzige Ursache des Krieges. => Das Attentat war der Anlass. Ursachen waren Nationalismus, Bündnisse, Wettrüsten und Machtstreben.
- Österreich-Ungarn und Italien kämpften bis zum Schluss gemeinsam. => Italien wechselte 1915 auf die Seite der Entente.
- Österreich blieb nach dem Krieg so groß wie vorher. => Die Monarchie zerfiel, Österreich wurde ein kleiner Staat.
- Der Vertrag von Versailles brachte dauerhaften Frieden. => Viele fühlten sich gedemütigt. Das half später den Nationalsozialisten.
- Es starben nur Soldaten. => Es starben auch Millionen Zivilisten, vor allem durch Hunger und Krankheiten.`,
    folge: [{ t: 'Vom Attentat zur Republik', w: 'FRIEDEN', s: `
28. Juni 1914: Attentat von Sarajevo
28. Juli 1914: Österreich-Ungarn erklärt Serbien den Krieg.
Mai 1915: Italien tritt gegen Österreich-Ungarn in den Krieg ein.
1916: Schlacht um Verdun, Tod Kaiser Franz Josephs
April 1917: Die USA treten in den Krieg ein.
November 1918: Waffenstillstand, Österreich wird Republik.
September 1919: Vertrag von Saint-Germain` }],
    sort: [{ t: 'Mittelmächte oder Entente?', g: ['Mittelmächte', 'Entente'], k: `
Deutsches Reich|1
Österreich-Ungarn|1
Osmanisches Reich|1
Bulgarien|1
Frankreich|2
Großbritannien|2
Russland|2
Serbien|2` }, { t: 'Ursache oder Folge?', g: ['Ursache', 'Folge'], k: `
Nationalismus|1
Wettrüsten|1
Streit um Kolonien|1
Bündnisse|1
Millionen Tote und Verletzte|2
Ende der Monarchie|2
neue Staaten in Europa|2
Hunger und Armut|2
Frauenwahlrecht in Österreich|2` }],
    wer: `
Thronfolger, der in Sarajevo ermordet wurde => Franz Ferdinand
Fluss, an dem Österreicher und Italiener in zwölf Schlachten kämpften => Isonzo
letzter Kaiser von Österreich => Karl I.
österreichische Friedenskämpferin, sie schrieb „Die Waffen nieder!“ => Bertha von Suttner
Vertrag, der die Grenzen Österreichs festlegte => Vertrag von Saint-Germain
Staat, der 1915 die Seiten wechselte => Italien`,
    weg: `
Verdun, Isonzo, Gallipoli, *Stalingrad => Stalingrad war eine Schlacht im Zweiten Weltkrieg.
Giftgas, Panzer, U-Boot, *Atombombe => Die Atombombe gab es erst 1945.
Versailles, Saint-Germain, Trianon, *Maastricht => Maastricht ist ein Vertrag der EU von 1992.
Nationalismus, Bündnisse, Wettrüsten, *Weltwirtschaftskrise => Die Weltwirtschaftskrise kam erst 1929.`,
    denk: `
Was ist der Unterschied zwischen Ursache und Anlass? => Ursachen wirken lange und im Hintergrund (Nationalismus, Bündnisse). Der Anlass ist der Auslöser (Attentat).
Warum jubelten 1914 viele Menschen, und warum hörte der Jubel bald auf? => Sie glaubten an einen kurzen, siegreichen Krieg und an die Propaganda. Dann kamen Todesnachrichten, Verletzte und Hunger.
War der Vertrag von Saint-Germain gerecht? Nenne zwei Sichtweisen. => Aus Sicht der Sieger: Strafe für den Kriegsbeginn, eigene Staaten für die Völker. Aus Sicht vieler Österreicher: Deutschsprachige Gebiete gingen ohne Abstimmung verloren.
Warum sind Soldatenbriefe eine wichtige Quelle, und warum muss man vorsichtig sein? => Sie zeigen Gefühle und Alltag. Aber sie wurden zensiert, und viele wollten ihre Familie nicht beunruhigen.`,
    daten: [{ t: 'Die Menschen hinter den Zahlen', i: 'Gefallene Soldaten, ungefähre Zahlen in Tausend.', h: () => F.saeulen({ d: [['Deutsches|Reich', 2000], ['Russland', 1800], ['Frankreich', 1400], ['Österreich-|Ungarn', 1200], ['Groß-|britannien', 900], ['Italien', 600]], max: 2000, step: 500, val: true, y: 'in Tausend' }), q: `
Wie viele Soldaten aus Österreich-Ungarn sind ungefähr gefallen? => etwa 1,2 Millionen
Vergleiche diese Zahl mit der Einwohnerzahl der Steiermark (rund 1,27 Millionen). => Es starben fast so viele Soldaten, wie heute Menschen in der Steiermark leben.
Welche Menschen fehlen in dieser Statistik? => Zivilisten, die durch Hunger, Krankheit und Gewalt starben, und Verletzte
Hat jemand diesen Krieg wirklich gewonnen? Begründe. => Auch die Siegerstaaten hatten Millionen Tote, Schulden und zerstörte Gebiete.` }],
    zeit: `
1914 | 1914 = Attentat und Kriegsbeginn
1915 | 1915 = Italien tritt in den Krieg ein.
1916 | 1916 = Schlacht um Verdun
1917 | 1917 = Kriegseintritt der USA, Revolution in Russland
1918 | 1918 = Kriegsende, Ausrufung der Republik
1919 | 1919 = Verträge von Versailles und Saint-Germain`,
    tun: `
S | Bertha von Suttner | Geboren; Herkunft; Buch; Ziel; Auszeichnung; Gestorben; Das könnte sie heute sagen => 1843 in Prag; Adelsfamilie; „Die Waffen nieder!“ (1889); Frieden und Abrüstung; Friedensnobelpreis 1905 als erste Frau; 21. Juni 1914, eine Woche vor dem Attentat; eigene Idee
T | Text für eine Gedenktafel | Am Kriegerdenkmal soll eine neue Tafel stehen, die zum Frieden mahnt. Schreib den Text (höchstens 60 Wörter). => an wen man erinnert ; was der Krieg angerichtet hat ; Auftrag an uns heute
D | Kriegerdenkmäler sind heute noch wichtig. | erinnern an echte Menschen; mahnen zum Frieden; gehören zur Geschichte des Ortes => stellen Soldaten oft als Helden dar; vergessen zivile Opfer; brauchen eine Erklärung`,
    loes: 'FRIEDE REPUBLIK HOFFNUNG'
  });

  UB.vu({
    id: 'vu-zwischenkrieg', title: 'Österreich zwischen den Kriegen', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Lesen_Buch-Stehend', werT: 'Wer oder was ist gemeint?',
    frage: '1922 kostete ein Laib Brot in Österreich Tausende Kronen. Zwölf Jahre später schossen Österreicher aufeinander. **Wie zerbricht eine junge Demokratie?**',
    kann: ['Du kannst die Probleme der Ersten Republik beschreiben.', 'Du kannst Ursachen und Folgen der Weltwirtschaftskrise erklären.', 'Du kannst erklären, wie die Demokratie in Österreich 1933/34 endete.'],
    einstieg: 'Ein Bündel Spielgeld mit vielen Nullen: Was bekommst du heute dafür, was morgen? So fühlt sich Inflation an.',
    mehr: 'Gemeindebauten des „Roten Wien“ (Karl-Marx-Hof) ; Goldene Zwanziger: Charleston, Radio, Kino ; Haus der Geschichte Österreich (online)',
    info: `
Der Staat, den keiner wollte :: 1918: kleines Land, **Hunger**, Arbeitslosigkeit. Viele glaubten nicht, dass Österreich allein überleben kann.
Inflation :: Geld verliert schnell an Wert. **1922** hilft eine Anleihe des Völkerbundes, **1925** kommt der **Schilling**.
Zwei Lager :: **Christlichsoziale** (Bürger, Bauern, Kirche) und **Sozialdemokraten** (Arbeiter, „Rotes Wien“ mit Gemeindebauten). Beide haben bewaffnete Verbände: **Heimwehr** und **Schutzbund**.
15. Juli 1927 :: Nach dem Urteil von **Schattendorf** brennt der **Justizpalast**. Die Polizei schießt, **89** Menschen sterben.
Weltwirtschaftskrise :: **Oktober 1929**: Börsenkrach in **New York**. Banken und Fabriken schließen. In Österreich ist 1933 rund **jeder Vierte arbeitslos**.
Ende der Demokratie :: **März 1933**: Kanzler **Engelbert Dollfuß** schaltet das Parlament aus und regiert als Diktator.
Februar 1934 :: **Bürgerkrieg** zwischen Schutzbund und Regierung, mehrere Hundert Tote. Danach: **Ständestaat**, nur mehr eine Partei erlaubt. Im Juli ermorden Nationalsozialisten Dollfuß.
Anschluss :: Kanzler **Schuschnigg** gibt unter Druck auf. Am **12. März 1938** marschieren deutsche Truppen ein.`,
    satz: `
Nach 1918 litten viele Menschen in Österreich [Hunger].
Wenn das Geld rasch an Wert verliert, nennt man das [Inflation].
Im Jahr 1925 bekam Österreich eine neue Währung, den [Schilling].
Die Sozialdemokraten bauten in Wien viele [Gemeindebauten].
Der bewaffnete Verband der Sozialdemokraten hieß [Schutzbund].
Die [Heimwehr] stand auf der Seite der Christlichsozialen.
Im Juli 1927 brannte in Wien der [Justizpalast].
Die Weltwirtschaftskrise begann in New York an der [Börse].
Viele Menschen verloren ihre [Arbeit].
Im März 1933 schaltete Kanzler [Dollfuß] das Parlament aus.
Im Februar 1934 kam es zum [Bürgerkrieg].
Im März 1938 marschierten [deutsche] Truppen in Österreich ein.`,
    wort: `
Inflation = Das Geld verliert an Wert
Schilling = Währung Österreichs von 1925 bis 2001, mit Unterbrechung
Börse = Hier werden Aktien gehandelt
Aktie = Anteil an einer Firma
Schutzbund = bewaffneter Verband der Sozialdemokraten
Heimwehr = bewaffneter Verband der Rechten und Bauern
Gemeindebau = günstige Wohnungen, von der Stadt Wien errichtet
Ausgesteuert = So hießen Arbeitslose, die keine Unterstützung mehr bekamen
Diktator = Alleinherrscher ohne Parlament
Bürgerkrieg = Kampf zwischen Menschen desselben Landes
Ständestaat = Diktatur in Österreich von 1934 bis 1938
Völkerbund = Vorläufer der UNO
Anschluss = Österreich wurde 1938 Teil des Deutschen Reiches
Parlament = wurde 1933 ausgeschaltet`,
    rf: `
+ In der Ersten Republik hatten Parteien bewaffnete Verbände.
+ Im „Roten Wien“ entstanden über 60 000 Gemeindewohnungen.
+ Die Weltwirtschaftskrise begann in den USA.
+ Dollfuß regierte ab März 1933 ohne Parlament.
+ Kanzler Dollfuß wurde von Nationalsozialisten ermordet.
- Nach 1918 ging es Österreich sofort gut. => Es gab Hunger, Kälte und Arbeitslosigkeit.
- Der Ständestaat war eine Demokratie. => Der Ständestaat war eine Diktatur, andere Parteien waren verboten.
- Die Krise von 1929 betraf nur Amerika. => Sie betraf die ganze Welt, auch Österreich.
- Im Februar 1934 kämpfte Österreich gegen Italien. => Im Februar 1934 kämpften Österreicher gegen Österreicher.
- Arbeitslose bekamen damals unbegrenzt Geld vom Staat. => Nach einiger Zeit wurden sie „ausgesteuert“ und bekamen nichts mehr.`,
    folge: [{ t: 'Von der Republik zum Anschluss', w: 'DIKTATUR', s: `
1918: Österreich wird Republik.
1922: Höhepunkt der Inflation
1925: Der Schilling wird eingeführt.
1927: Der Justizpalast brennt.
1929: Börsenkrach in New York
1933: Dollfuß schaltet das Parlament aus.
Februar 1934: Bürgerkrieg
März 1938: Deutsche Truppen marschieren ein.` }, { t: 'Wie eine Krise um die Welt geht', w: 'KRISE', s: `
In New York stürzen die Kurse der Aktien ab.
Banken verlieren Geld und fordern Kredite zurück.
Firmen gehen pleite, viele werden arbeitslos.
Die Menschen kaufen weniger, noch mehr Firmen schließen.
Verzweifelte Menschen wählen radikale Parteien.` }],
    sort: [{ t: 'Christlichsoziale oder Sozialdemokraten?', g: ['Christlichsoziale Seite', 'Sozialdemokratische Seite'], k: `
Heimwehr|1
viele Bauern|1
Kirche|1
Engelbert Dollfuß|1
Schutzbund|2
Arbeiterinnen und Arbeiter|2
Rotes Wien|2
Karl-Marx-Hof|2` }, { t: 'Demokratie oder Diktatur?', g: ['Demokratie (1920)', 'Diktatur (1934)'], k: `
mehrere Parteien|1
Parlament arbeitet|1
freie Wahlen|1
Zeitungen dürfen kritisieren|1
nur eine Partei erlaubt|2
keine Wahlen|2
Gegner im Anhaltelager|2
Zensur|2` }],
    wer: `
Bundeskanzler, der 1933 das Parlament ausschaltete => Engelbert Dollfuß
Gebäude in Wien, das 1927 brannte => Justizpalast
Stadt, in der die Weltwirtschaftskrise begann => New York
berühmter Gemeindebau, 1934 beschossen => Karl-Marx-Hof
Bundeskanzler beim Anschluss 1938 => Kurt Schuschnigg
Währung ab 1925 => Schilling`,
    weg: `
Hunger, Arbeitslosigkeit, Inflation, *Wohlstand => Wohlstand gab es nach 1918 kaum.
1927, 1933, 1934, *1955 => 1955 bekam Österreich den Staatsvertrag.
Schutzbund, Heimwehr, Putsch, *Nationalpark => Ein Nationalpark hat nichts mit den Kämpfen zu tun.
Zensur, Verhaftung, Einheitspartei, *geheime Wahl => Geheime Wahlen gehören zur Demokratie.`,
    denk: `
Warum wählten in der Krise viele Menschen radikale Parteien? => Sie waren arbeitslos und verzweifelt. Radikale versprachen einfache Lösungen und nannten Schuldige.
Warum ist es gefährlich, wenn Parteien eigene bewaffnete Gruppen haben? => Streit wird mit Gewalt statt mit Worten gelöst. Der Staat verliert die Kontrolle.
Was hätte die Politiker 1933 von einer Diktatur abhalten können? => Kompromisse zwischen den Lagern, starke Gerichte, Protest vieler Bürger, Achtung der Verfassung
Woran erkennt man, dass eine Demokratie in Gefahr ist? => Medien werden bedroht, Gerichte beeinflusst, Gegner beschimpft, Minderheiten zu Sündenböcken gemacht, Wahlergebnisse nicht anerkannt.`,
    geheim: `
WAS STUERZTE IN NEW YORK AB => die Aktienkurse
WAS KAM IM FEBRUAR => der Bürgerkrieg
WAS WURDE AUSGESCHALTET => das Parlament`,
    daten: [{ t: 'Arbeitslosigkeit in Österreich', i: 'So viele von 100 Arbeitenden waren ungefähr ohne Arbeit.', h: () => F.saeulen({ d: [['1928', 8], ['1930', 11], ['1932', 22], ['1933', 26], ['1936', 24], ['heute', 7]], max: 30, step: 5, val: true, y: 'von 100' }), q: `
In welchem Jahr war die Arbeitslosigkeit am höchsten? => 1933
Um wie viel ist sie von 1928 bis 1933 gestiegen? => um 18 von 100
Welches Ereignis erklärt den Anstieg nach 1929? => der Börsenkrach und die Weltwirtschaftskrise
Was bedeutet hohe Arbeitslosigkeit für eine Demokratie? => Viele verlieren das Vertrauen in die Politik und hören auf radikale Parteien.` }],
    zeit: `
1918 | 1918 = Ausrufung der Republik
1922 | 1922 = Inflation, Hilfe des Völkerbundes
1925 | 1925 = Einführung des Schillings
1927 | 1927 = Brand des Justizpalastes
1929 | 1929 = Börsenkrach in New York
1933 | 1933 = Ende des Parlaments
1934 | 1934 = Bürgerkrieg, Mord an Dollfuß
1938 | 1938 = „Anschluss“ an das Deutsche Reich`,
    tun: `
T | Zwei Zeitungen, ein Ereignis | Schreib zwei kurze Berichte über den Februar 1934: einen aus Sicht der Regierung, einen aus Sicht des Schutzbundes. => gleiche Fakten, andere Wörter ; Gefühle und Schuldzuweisung ; Was ist belegt?
I | Fragen an den Urgroßvater | Welche vier Fragen würdest du jemandem stellen, der 1932 arbeitslos war? => Wovon haben Sie gelebt? ; Wie haben die Nachbarn geholfen? ; Wem gaben Sie die Schuld? ; Was wünschten Sie sich?
S | Rotes Wien | Zeitraum; Wer regierte?; Gemeindebauten; Gesundheit; Bildung; Bezahlt durch; Berühmter Bau => 1919 bis 1934; Sozialdemokraten; über 60 000 Wohnungen; Bäder, Mütterberatung; Büchereien, Schulreform; Steuern auf Luxus und Wohnbau; Karl-Marx-Hof`,
    loes: 'SCHILLING REPUBLIK KRISE'
  });

  UB.vu({
    id: 'vu-ns', title: 'Nationalsozialismus und Holocaust', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Lesen_Buch-Rot', ernst: true, still: true, werT: 'Wer oder was ist gemeint?',
    frage: 'Es begann nicht mit Lagern. Es begann mit Worten, Verboten und Wegschauen. **Wie konnte das geschehen?**',
    kann: ['Du kannst erklären, wie Hitler an die Macht kam und wie die Diktatur funktionierte.', 'Du kannst die Verfolgung der Juden und anderer Gruppen beschreiben.', 'Du kennst Beispiele für Widerstand und kannst sagen, was das mit uns heute zu tun hat.'],
    einstieg: 'Stolpersteine: Fotos aus Graz zeigen. Name, Geburtsjahr, Todesort. Was erfahren wir, was fragen wir uns?',
    mehr: 'Stolpersteine in Graz besuchen ; Gedenkstätte Mauthausen: Besuch gut vorbereiten ; Zeitzeugen-Interviews auf erinnern.at',
    info: `
Aufstieg :: Not, Angst und Hass nach 1918. Die **NSDAP** mit **Adolf Hitler** verspricht Arbeit und nennt Schuldige. Am **30. Jänner 1933** wird Hitler Reichskanzler.
Diktatur :: Parteien und Gewerkschaften verboten, **Gestapo**, Zensur, **Propaganda** (Goebbels). Die Jugend muss in **HJ** und **BDM**.
Ideologie :: **Rassismus und Antisemitismus** (Judenhass). Menschen werden in „wertvoll“ und „minderwertig“ eingeteilt. Das ist **falsch und menschenverachtend**.
Österreich 1938 :: „**Anschluss**“: Viele jubeln am Heldenplatz. Gleichzeitig werden Zehntausende verhaftet, Juden auf der Straße gedemütigt.
Schritt für Schritt :: 1933 Boykott, 1935 **Nürnberger Gesetze**, **9./10. November 1938 Novemberpogrom**, ab 1941 gelber Stern, Deportationen, Massenerschießungen
Holocaust (Shoah) :: Die Nationalsozialisten ermordeten rund **sechs Millionen Juden**, viele in Vernichtungslagern wie **Auschwitz**. In Österreich: KZ **Mauthausen** mit vielen Außenlagern
Weitere Opfer :: **Roma und Sinti**, Menschen mit Behinderung, politische Gegner, Homosexuelle, Zeugen Jehovas, Kriegsgefangene
Widerstand :: **Weiße Rose** (Sophie und Hans Scholl), Franz Jägerstätter, Partisanen, Menschen, die Verfolgte **versteckten**. Es gab immer eine Wahl.`,
    satz: `
Am 30. Jänner [1933] wurde Hitler Reichskanzler.
Seine Partei hieß [NSDAP].
Alle anderen [Parteien] wurden verboten.
Die Geheime Staatspolizei nannte man [Gestapo].
Den Hass auf Juden nennt man [Antisemitismus].
Im März 1938 kam es zum sogenannten [Anschluss] Österreichs.
In der Nacht vom 9. auf den 10. November 1938 brannten die [Synagogen].
Die Ermordung der europäischen Juden nennt man [Holocaust] oder Shoah.
Rund [sechs] Millionen Juden wurden ermordet.
Das größte Konzentrationslager in Österreich war [Mauthausen].
Auch Roma und [Sinti] wurden verfolgt und ermordet.
Sophie Scholl gehörte zur Widerstandsgruppe Weiße [Rose].`,
    wort: `
Propaganda = Beeinflussung der Menschen durch Bilder, Reden und Lügen
Gestapo = Geheime Staatspolizei der Nationalsozialisten
Antisemitismus = Hass auf Juden
Synagoge = Gebetshaus der Juden
Pogrom = gewaltsame Ausschreitungen gegen eine Gruppe
Deportation = Menschen werden zwangsweise verschleppt
Ghetto = abgeriegeltes Viertel, in das Juden gezwungen wurden
Shoah = hebräisches Wort für die Ermordung der europäischen Juden
Widerstand = Menschen wehren sich gegen das Unrecht
Mitläufer = macht mit, ohne überzeugt zu sein
Emigration = Flucht oder Auswanderung in ein anderes Land
Stolperstein = Gedenkstein aus Messing vor dem letzten Wohnhaus
Zivilcourage = Mut, für andere einzutreten
Zeitzeugin = Frau, die etwas selbst erlebt hat und davon erzählt`,
    rf: `
+ Auch viele Österreicher waren Täter.
+ Menschen mit Behinderung wurden in Schloss Hartheim ermordet.
+ In Mauthausen und seinen Außenlagern starben mindestens 90 000 Menschen.
+ Anne Frank versteckte sich mit ihrer Familie in Amsterdam.
+ Wer Juden versteckte, riskierte sein Leben.
- Österreich war nur Opfer der Nationalsozialisten. => Österreich wurde besetzt, aber viele Österreicher jubelten, machten mit und profitierten.
- Die Verfolgung begann erst mit den Lagern. => Sie begann mit Beschimpfungen, Boykott, Verboten und Gesetzen.
- Niemand konnte etwas wissen. => Viele sahen, wie Nachbarn gedemütigt, beraubt und abgeholt wurden.
- Es gab keinen Widerstand. => Es gab Widerstand, zum Beispiel durch die Weiße Rose, Partisanen und mutige Einzelne.
- Der Holocaust ist lange her und geht uns nichts an. => Er mahnt uns, Hass, Ausgrenzung und Gewalt früh entgegenzutreten.`,
    folge: [{ t: 'Verfolgung, Schritt für Schritt', w: 'ERINNERN', s: `
1933: Boykott jüdischer Geschäfte in Deutschland
1935: Die Nürnberger Gesetze nehmen Juden ihre Rechte.
März 1938: In Österreich werden Juden öffentlich gedemütigt.
November 1938: Synagogen brennen, Geschäfte werden zerstört.
Herbst 1939: Mit dem Krieg beginnt der Terror in Polen.
1941: Juden müssen einen gelben Stern tragen, Massenerschießungen beginnen.
1942: In Vernichtungslagern werden Millionen ermordet.
1945: Die Überlebenden werden befreit.` }],
    sort: [{ t: 'Mitmachen, wegschauen oder helfen?', g: ['mitmachen', 'wegschauen', 'helfen oder widerstehen'], k: `
Nachbarn verraten|1
Hetzlieder mitsingen|1
geraubte Möbel billig kaufen|1
„Das geht mich nichts an“|2
Vorhang zuziehen|2
schweigen, obwohl man es weiß|2
Verfolgte verstecken|3
Flugblätter verteilen|3
Essen heimlich zustecken|3
den Kriegsdienst verweigern|3` }, { t: 'Demokratie oder NS-Diktatur?', g: ['Demokratie heute', 'NS-Diktatur'], k: `
Menschenwürde für alle|1
freie Presse|1
unabhängige Gerichte|1
mehrere Parteien|1
Gestapo|2
eine einzige Partei|2
Propaganda und Zensur|2
Verfolgung von Minderheiten|2` }],
    wer: `
Studentin aus München, wegen Flugblättern 1943 hingerichtet => Sophie Scholl
Mädchen, das in Amsterdam ein Tagebuch schrieb => Anne Frank
Bauer aus Oberösterreich, der den Kriegsdienst für Hitler verweigerte => Franz Jägerstätter
größtes Konzentrationslager in Österreich => Mauthausen
Geheimpolizei der Nationalsozialisten => Gestapo
Ort des größten Vernichtungslagers, im besetzten Polen => Auschwitz`,
    weg: `
Sophie Scholl, Franz Jägerstätter, Hans Scholl, *Joseph Goebbels => Goebbels war Propagandaminister, die anderen leisteten Widerstand.
Mauthausen, Auschwitz, Dachau, *Versailles => Versailles ist ein Schloss, die anderen waren Lager.
Boykott, Nürnberger Gesetze, Novemberpogrom, *Staatsvertrag => Der Staatsvertrag von 1955 brachte Österreich die Freiheit.
Menschenwürde, Freiheit, Gleichheit, *Gleichschaltung => Gleichschaltung bedeutet, dass alle dasselbe denken und tun müssen.`,
    denk: `
Warum machten so viele Menschen mit oder schauten weg? => Propaganda, eigener Vorteil, Hass, Gehorsam, Angst vor Strafe, Gleichgültigkeit
Was bedeutet der Satz „Es begann mit Worten“? => Zuerst wurden Menschen beschimpft und zu Sündenböcken gemacht. Wer das oft hört, findet später auch Verbote und Gewalt normal.
Warum gibt es in Österreich ein Verbotsgesetz gegen nationalsozialistische Betätigung? => Damit sich die Verbrechen nie wiederholen, die Opfer geachtet werden und niemand sie leugnen oder verherrlichen darf.
In deiner Klassengruppe schickt jemand einen judenfeindlichen „Witz“. Was tust du? => nicht weiterleiten, klar widersprechen, sichern und einer Lehrkraft melden. Schweigen wirkt wie Zustimmung.`,
    daten: [{ t: 'Juden in Österreich', i: 'Ungefähre Zahlen.', h: () => T(['', 'Menschen'], [['lebten vor März 1938 in Österreich', 'über 200 000'], ['konnten fliehen', 'mehr als 130 000'], ['wurden ermordet', 'mehr als 66 000'], ['überlebten in Österreich', 'etwa 6 000']]), q: `
Wie viele österreichische Juden wurden ermordet? => mehr als 66 000
Warum konnten nicht alle fliehen? => Es fehlte Geld, Länder nahmen kaum Flüchtlinge auf, der Krieg schloss die Grenzen.
Was mussten Flüchtende zurücklassen? => Wohnung, Beruf, Besitz, Freunde und oft Familie
Hinter jeder Zahl steht ein Mensch. Wie kann man an ihn erinnern? => Namen nennen, Stolpersteine, Lebensgeschichten lesen, Gedenkorte besuchen` }],
    zeit: `
1933 | 1933 = Hitler wird Reichskanzler.
1935 | 1935 = Nürnberger Gesetze
1938 | 1938 = „Anschluss“ und Novemberpogrom
1941 | 1941 = Beginn der Massenmorde an Juden
1943 | 1943 = Hinrichtung der Geschwister Scholl
1945 | 1945 = Befreiung der Lager Auschwitz und Mauthausen`,
    tun: `
S | Ein Mensch im Widerstand oder auf der Flucht | Name; Geboren; Beruf oder Schule; Das hat er oder sie getan; Folgen; Ort des Gedenkens; Das beeindruckt mich => z. B. Sophie Scholl; 1921; Studentin; Flugblätter gegen Hitler; 1943 hingerichtet; Universität München; eigene Gedanken
I | Fragen an eine Zeitzeugin | Bereite vier achtsame Fragen für ein Gespräch vor. => Wie sah Ihr Leben vorher aus? ; Wer hat Ihnen geholfen? ; Wie ging es nach 1945 weiter? ; Was wünschen Sie sich von uns?
T | Rede zum 5. Mai | Am 5. Mai ist der Gedenktag gegen Gewalt und Rassismus (Befreiung von Mauthausen 1945). Schreib eine kurze Rede für die Schule. => woran wir erinnern ; warum es wichtig ist ; was wir heute tun können`,
    loes: 'WÜRDE MUT ERINNERN'
  });

  UB.vu({
    id: 'vu-zweiterkrieg', title: 'Der Zweite Weltkrieg', area: 'vu-europa', klassen: [4], img: 'MiniHoS_Lesen_Buch-Stehend', ernst: true, werT: 'Wer oder was ist gemeint?',
    frage: 'Der verheerendste Krieg der Geschichte begann mit einer Lüge. **Wie wurde aus dem Angriff auf ein Land ein Weltkrieg?**',
    kann: ['Du kannst Ursachen und Beginn des Zweiten Weltkrieges erklären.', 'Du kannst wichtige Stationen des Krieges ordnen.', 'Du kannst die Folgen für Menschen, Städte und Staaten beschreiben.'],
    einstieg: 'Foto einer zerbombten Straße (z. B. Graz 1945) und dieselbe Stelle heute nebeneinander: Was erzählt das Bild?',
    mehr: 'Familiengeschichte: Gibt es Fotos oder Dokumente? ; Lager Liebenau in Graz: Was geschah dort 1945? ; Friedenspark Hiroshima und Origami-Kraniche',
    info: `
Der Weg in den Krieg :: Hitler will „Lebensraum“ erobern. **1938** Österreich und das Sudetenland, **1939** der Rest Tschechiens. Andere Staaten geben nach.
Hitler-Stalin-Pakt :: **August 1939**: Deutschland und die Sowjetunion teilen Osteuropa heimlich auf.
Beginn :: **1. September 1939**: Überfall auf **Polen**, vorbereitet mit einer Lüge. Großbritannien und Frankreich erklären den Krieg.
Blitzkriege :: 1940/41 werden Dänemark, Norwegen, die Niederlande, Belgien, **Frankreich**, Jugoslawien, Griechenland besetzt.
Wende :: **Juni 1941** Angriff auf die **Sowjetunion**, Dezember 1941 **Pearl Harbor**, die **USA** treten ein. **1943 Stalingrad**: Niederlage der Wehrmacht
Bomben und Vertreibung :: Städte auf beiden Seiten zerstört. Auf Graz fallen Bomben. Millionen sind auf der **Flucht**.
Das Ende :: **6. Juni 1944** Landung in der **Normandie**. **8. Mai 1945** Kapitulation Deutschlands. **6. und 9. August 1945** Atombomben auf **Hiroshima und Nagasaki**
Folgen :: Mehr als **60 Millionen Tote**, die meisten Zivilisten. Besetzte Länder, Teilung Europas. **1945** wird die **UNO** gegründet. Nürnberger Prozesse`,
    satz: `
Der Zweite Weltkrieg begann am 1. September [1939].
Deutsche Truppen überfielen [Polen].
Kurz davor hatten Hitler und [Stalin] einen Pakt geschlossen.
Im Juni 1941 griff Deutschland die [Sowjetunion] an.
Japan bombardierte den amerikanischen Hafen Pearl [Harbor].
Danach traten die [USA] in den Krieg ein.
Die Schlacht um [Stalingrad] war ein Wendepunkt.
Am 6. Juni 1944 landeten die Alliierten in der [Normandie].
Am 8. Mai [1945] war der Krieg in Europa zu Ende.
Auf Hiroshima und Nagasaki fielen [Atombomben].
Es starben mehr als [60] Millionen Menschen.
Nach dem Krieg wurde die [UNO] gegründet, um Frieden zu sichern.`,
    wort: `
Wehrmacht = Heer des nationalsozialistischen Deutschland
Alliierte = Verbündete gegen Deutschland, Italien und Japan
Achsenmächte = Deutschland, Italien und Japan
Kapitulation = Ein Staat gibt auf und legt die Waffen nieder
Stalingrad = Stadt an der Wolga, Wendepunkt im Winter 1942/43
Normandie = Küste in Frankreich, Landung am 6. Juni 1944
Luftschutzkeller = Zuflucht bei Bombenangriffen
Zwangsarbeit = Menschen mussten unter Druck ohne Rechte arbeiten
Partisanen = Kämpfer im besetzten Gebiet
Verdunkelung = Fenster mussten nachts abgedeckt sein
Vertreibung = Menschen werden aus ihrer Heimat gezwungen
Kriegsgefangene = Soldaten in der Hand des Gegners
Nürnberg = Hier standen führende Täter vor Gericht
Hiroshima = erste Stadt, die von einer Atombombe zerstört wurde`,
    rf: `
+ Die meisten Toten des Krieges waren Zivilisten.
+ Rund 247 000 österreichische Soldaten der Wehrmacht kamen ums Leben.
+ Die Sowjetunion hatte die meisten Opfer.
+ Auch Graz wurde bombardiert.
+ In der Steiermark mussten Tausende Menschen Zwangsarbeit leisten.
- Der Krieg begann, weil Polen Deutschland angriff. => Deutschland überfiel Polen. Der angebliche Angriff war eine Lüge.
- Die USA waren von Anfang an im Krieg. => Die USA traten im Dezember 1941 ein.
- Der Krieg endete überall am selben Tag. => In Europa endete er am 8. Mai, in Japan im September 1945.
- Österreich kämpfte 1939 als eigener Staat. => Österreich gab es nicht mehr, Österreicher mussten in der Wehrmacht dienen.
- Nach dem Krieg wurden keine Täter bestraft. => In Nürnberg und anderswo gab es Prozesse. Viele Täter kamen aber davon.`,
    folge: [{ t: 'Stationen des Krieges', w: 'BEFREIT', s: `
September 1939: Überfall auf Polen
Juni 1940: Frankreich wird besetzt.
Juni 1941: Angriff auf die Sowjetunion
Dezember 1941: Pearl Harbor, die USA treten ein.
Februar 1943: Niederlage der Wehrmacht in Stalingrad
Juni 1944: Landung der Alliierten in der Normandie
Mai 1945: Kapitulation Deutschlands` }],
    sort: [{ t: 'Achsenmächte oder Alliierte?', g: ['Achsenmächte', 'Alliierte'], k: `
Deutschland|1
Italien (bis 1943)|1
Japan|1
Großbritannien|2
USA|2
Sowjetunion (ab 1941)|2
Frankreich|2` }, { t: 'Ursache oder Folge des Krieges?', g: ['Ursache', 'Folge'], k: `
Hitlers Wunsch nach „Lebensraum“|1
Rassenwahn|1
Aufrüstung|1
Nachgeben anderer Staaten|1
über 60 Millionen Tote|2
zerstörte Städte|2
Millionen Flüchtlinge|2
Gründung der UNO|2
Teilung Deutschlands|2` }],
    wer: `
Land, mit dessen Überfall der Krieg begann => Polen
Stadt an der Wolga, in der sich der Krieg wendete => Stalingrad
britischer Premierminister im Krieg => Winston Churchill
japanische Stadt, auf die am 6. August 1945 die Atombombe fiel => Hiroshima
Küste, an der am 6. Juni 1944 die Alliierten landeten => Normandie
Organisation, die 1945 den Frieden sichern sollte => UNO`,
    weg: `
Churchill, Roosevelt, Stalin, *Mussolini => Mussolini war mit Hitler verbündet, die anderen waren Alliierte.
1939, 1941, 1945, *1914 => 1914 begann der Erste Weltkrieg.
Stalingrad, Normandie, Pearl Harbor, *Verdun => Verdun war eine Schlacht im Ersten Weltkrieg.
Hunger, Bomben, Flucht, *Wiederaufbau => Der Wiederaufbau begann nach dem Krieg.`,
    denk: `
Warum ließen Großbritannien und Frankreich Hitler 1938 zunächst gewähren? => Sie wollten einen neuen Krieg vermeiden und glaubten seinen Versprechen. Das nennt man Beschwichtigungspolitik.
Der 8. Mai: Niederlage oder Befreiung? => Militärisch eine Niederlage. Für die Verfolgten und für die Demokratie eine Befreiung. Heute sprechen wir vom Tag der Befreiung.
Die Atombomben auf Japan sind bis heute umstritten. Nenne ein Argument von jeder Seite. => Die einen sagen: Sie beendeten den Krieg schneller. Die anderen: Hunderttausende Zivilisten starben, das war nicht zu rechtfertigen.
Was hat dieser Krieg mit deiner Familie oder deiner Gemeinde zu tun? => z. B. Namen am Denkmal, zerstörte Häuser, Flucht, Zwangsarbeiter auf Höfen, Erzählungen der Urgroßeltern`,
    daten: [{ t: 'Kriegstote nach Ländern', i: 'Ungefähre Zahlen in Millionen, Soldaten und Zivilisten.', h: () => F.saeulen({ d: [['Sowjet-|union', 27], ['China', 14], ['Deutsch-|land', 6.5], ['Polen', 6], ['Japan', 3], ['Groß-|britannien', 0.5], ['USA', 0.4]], max: 30, step: 5, val: true, y: 'Millionen' }), q: `
Welches Land hatte die meisten Toten? => die Sowjetunion (etwa 27 Millionen)
Polen hatte vor dem Krieg etwa 35 Millionen Einwohner. Ungefähr der wievielte Teil starb? => rund ein Sechstel
Warum starben so viele Zivilisten? => Bomben, Hunger, Massenmorde, Vertreibung, Lager
Die Zahlen sind geschätzt. Warum weiß man es nicht genau? => Akten wurden zerstört, viele Tote nie gezählt, Grenzen verändert.` }],
    zeit: `
1939 | 1939 = Überfall auf Polen
1941 | 1941 = Angriff auf die Sowjetunion, Pearl Harbor
1943 | 1943 = Niederlage in Stalingrad
1944 | 1944 = Landung in der Normandie
1945 | 1945 = Kriegsende in Europa und Asien
1946 | 1946 = Urteile in Nürnberg`,
    tun: `
I | Gespräch in der Familie | Frag Großeltern oder Nachbarn, was in ihrer Familie über den Krieg erzählt wurde. Schreib Fragen und Antworten auf. => Woran erinnerten sich Ihre Eltern? ; Gab es Fotos oder Briefe? ; Worüber wurde nicht gesprochen? ; Was sollen wir daraus lernen?
S | Meine Region im Krieg | Ort; Bomben oder Kämpfe; Zwangsarbeit oder Lager; Opfer; Denkmal; Quelle => z. B. Graz; mehr als 50 Angriffe; Lager Liebenau; fast 2 000 Bombentote; Gedenktafel; Stadtmuseum, Internetseite mit Impressum
T | Brief an die UNO | Schreib einen kurzen Brief: Was sollen Staaten tun, damit so ein Krieg nie wieder kommt? => zwei konkrete Vorschläge ; Begründung aus der Geschichte ; höfliche Form`,
    loes: 'FRIEDEN FREIHEIT NEUBEGINN'
  });
})();
