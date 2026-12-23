/* VU 2. Klasse – Epoche 3 und 4: Lebensraum Wald, Unterwegs in der Stadt */
(function () {
  const F = UB.F, T = UB.table;

  UB.vu({
    id: 'vu-wald', title: 'Ökosystem Wald', area: 'vu-wald', klassen: [2], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Fast halb Österreich ist von ihm bedeckt, und er arbeitet Tag und Nacht für uns. **Was leistet der Wald?**',
    kann: ['Du kannst die Stockwerke des Waldes beschreiben.', 'Du kannst Nahrungsketten und den Kreislauf der Stoffe erklären.', 'Du kannst sagen, wozu der Wald gut ist und was ihn bedroht.'],
    einstieg: 'Eine Minute mit geschlossenen Augen im Wald (oder zu einer Tonaufnahme): Was hörst, riechst, spürst du?',
    mehr: 'Lehrausgang mit einem Förster oder einer Waldpädagogin ; Laubstreu mit der Becherlupe untersuchen ; Waldbild aus Naturmaterial legen',
    info: `
Wald in Österreich :: Rund **48 %** der Fläche sind Wald. Die **Steiermark** ist das waldreichste Bundesland.
Stockwerke :: **Baumschicht** (Eichhörnchen, Specht), **Strauchschicht** (Reh, Amsel), **Krautschicht** (Hase, Käfer), **Moosschicht** (Frosch, Ameise), **Wurzelschicht** (Maus, Regenwurm)
Lebensgemeinschaft :: **Erzeuger** (Pflanzen), **Verbraucher** (Tiere), **Zersetzer** (Pilze, Bakterien, Bodentiere)
Nahrungskette :: **Eichel → Maus → Fuchs** oder **Blatt → Raupe → Meise → Sperber**. Viele Ketten bilden ein Nahrungsnetz.
Kreislauf :: Laub fällt. Zersetzer machen daraus **Humus** und **Mineralstoffe**. Die Bäume nehmen sie mit den Wurzeln auf.
Vier Aufgaben :: **Holz** liefern, vor Lawinen und Muren **schützen**, Luft und **Wasser** reinigen, **Erholung** bieten
Gefahren :: **Borkenkäfer**, Trockenheit, Stürme, Klimawandel, zu viel Wild, Straßenbau
Verhalten im Wald :: Auf Wegen bleiben, leise sein, **Müll mitnehmen**, kein Feuer, Hunde an die Leine`,
    satz: `
Fast die Hälfte Österreichs ist mit [Wald] bedeckt.
Das waldreichste Bundesland ist die [Steiermark].
Das oberste Stockwerk ist die [Baumschicht].
Farne und Gräser wachsen in der [Krautschicht].
Pflanzen erzeugen ihre Nahrung selbst, man nennt sie [Erzeuger].
Tiere, die andere Lebewesen fressen, heißen [Verbraucher].
Pilze und Bakterien sind [Zersetzer].
Aus altem Laub entsteht [Humus].
Viele Nahrungsketten zusammen ergeben ein [Nahrungsnetz].
Der Bergwald schützt Dörfer vor [Lawinen].
Der [Borkenkäfer] schadet vor allem der Fichte.
Im Sommer ist es im Wald [kühler] als auf der Wiese.`,
    wort: `
Humus = fruchtbare Erde aus zersetzten Pflanzen
Moos = kleine Pflanze, die viel Wasser speichert
Eichhörnchen = Kletterer mit buschigem Schwanz
Specht = Vogel, der Höhlen in Stämme klopft
Fuchs = Raubtier, das Mäuse jagt
Borkenkäfer = Schädling unter der Rinde der Fichte
Zersetzer = Lebewesen, die totes Material abbauen
Erzeuger = Pflanzen, die sich selbst ernähren
Förster = Fachmann, der den Wald pflegt
Schutzwald = hält Lawinen und Steine auf
Mischwald = Laubbäume und Nadelbäume stehen zusammen
Unterholz = Sträucher und junge Bäume
Lichtung = Stelle im Wald ohne Bäume
Totholz = alte Stämme, wichtig für Käfer und Pilze
Rinde = äußere Schutzschicht des Stammes`,
    rf: `
+ Moos speichert viel Wasser.
+ Totes Holz ist ein wichtiger Lebensraum.
+ Der Wald speichert CO₂.
+ Ein Mischwald hält Stürme und Käfer besser aus als ein reiner Fichtenwald.
+ Bodentiere machen aus Laub neue Erde.
- Im Wald gibt es nur ein Stockwerk. => Im Wald gibt es fünf Stockwerke, von den Wurzeln bis zu den Baumkronen.
- Pilze sind Pflanzen und erzeugen ihre Nahrung selbst. => Pilze sind eigene Lebewesen. Sie zersetzen totes Material oder leben mit Bäumen zusammen.
- Laub muss man im Wald wegräumen. => Laub bleibt liegen, daraus entsteht Humus.
- Das Burgenland ist das waldreichste Bundesland. => Die Steiermark ist das waldreichste Bundesland.
- Ein gefundenes Rehkitz soll man streicheln und mitnehmen. => Man lässt es liegen und geht leise weg. Die Mutter ist in der Nähe.`,
    folge: [{ t: 'Vom Blatt zur Erde', w: 'HUMUS', s: `
Im Herbst fällt das Blatt zu Boden.
Springschwänze und Asseln fressen Löcher hinein.
Der Regenwurm zieht Reste in die Erde.
Pilze und Bakterien zersetzen den Rest.
Die Wurzeln nehmen die Mineralstoffe auf.` }, { t: 'So wird aus einer Fläche wieder Wald', w: 'WACHSEN', s: `
Ein Sturm reißt eine Lücke in den Wald.
Gräser und Kräuter wachsen im Licht.
Himbeeren und Holunder folgen.
Birken und Weiden keimen, sie brauchen viel Licht.
Im Halbschatten wachsen Fichten und Buchen.
Die Buchen werden höher als die Birken.
Nach über hundert Jahren steht hoher Wald.` }],
    sort: [{ t: 'Erzeuger, Verbraucher oder Zersetzer?', g: ['Erzeuger', 'Verbraucher', 'Zersetzer'], k: `
Eiche|1
Farn|1
Heidelbeere|1
Moos|1
Fuchs|2
Reh|2
Specht|2
Eichhörnchen|2
Regenwurm|3
Steinpilz|3
Bakterien|3
Assel|3` }, { t: 'In welchem Stockwerk?', g: ['Baumschicht', 'Strauch- und Krautschicht', 'Boden und Wurzeln'], k: `
Spechthöhle|1
Eichhörnchen-Kobel|1
Zapfen am Ast|1
Farn|2
Holunder|2
Rehkitz im Versteck|2
Himbeere|2
Regenwurm|3
Mausloch|3
Fuchsbau|3` }],
    wer: `
Ich klopfe hundertmal am Tag und bekomme kein Kopfweh. => Specht
Ich verstecke Nüsse und finde nicht alle wieder. => Eichhörnchen
Ich bin winzig und fresse Gänge unter die Rinde. => Borkenkäfer
Ich bin weich, grün und sauge Wasser auf wie ein Schwamm. => Moos
Ich entstehe aus altem Laub und dufte nach Erde. => Humus
Ich halte Lawinen auf, ohne mich zu bewegen. => Schutzwald`,
    weg: `
Reh, Fuchs, Dachs, *Delfin => Der Delfin lebt im Meer.
Specht, Eule, Eichelhäher, *Forelle => Die Forelle ist ein Fisch.
Pilz, Assel, Regenwurm, *Eiche => Die Eiche ist ein Erzeuger, die anderen sind Zersetzer.
Holz, Schutz, Erholung, *Erdöl => Erdöl liefert der Wald nicht.`,
    denk: `
Was passiert, wenn es im Wald keine Zersetzer mehr gibt? => Laub und tote Tiere häufen sich an. Dem Boden fehlen Mineralstoffe, die Bäume wachsen schlecht.
Warum ist ein reiner Fichtenwald gefährdet? => Fichten wurzeln flach und brauchen viel Wasser. Bei Trockenheit und Sturm werden sie schwach, und Borkenkäfer vermehren sich.
Es gibt zu viele Rehe im Wald. Was bedeutet das für die Bäume? => Rehe fressen die Knospen junger Bäume. Dann wächst kein neuer Wald nach.
Warum soll man im Wald auch alte, tote Bäume stehen lassen? => Käfer, Pilze, Spechte und Fledermäuse brauchen sie als Nahrung und Wohnung.`,
    geheim: `
WAS ENTSTEHT AUS LAUB => Humus
WER ZERSETZT TOTES HOLZ => Pilze, Bakterien, Bodentiere
WAS SCHUETZT VOR LAWINEN => der Schutzwald (Bergwald)`,
    bild: [{ t: 'Die Stockwerke des Waldes', svg: () => F.waldstock(), l: ['Baumschicht', 'Strauchschicht', 'Krautschicht', 'Moosschicht', 'Wurzelschicht'], f: `
Welches Tier siehst du in der Wurzelschicht? => einen Regenwurm
In welcher Schicht ist es am hellsten? => oben in der Baumschicht` }],
    tun: `
F | Moos als Schwamm | trockenes Moos, Küchenwaage, Schüssel Wasser | Wiege das trockene Moos. ; Leg es fünf Minuten ins Wasser. ; Lass es abtropfen und wiege es wieder. => Moos kann ein Vielfaches seines Gewichts an Wasser aufnehmen. So schützt es vor Hochwasser und hält den Wald feucht.
S | Ein Tier des Waldes | Name; Tiergruppe; Stockwerk; Nahrung; Feinde; Spuren; Besonderheit => z. B. Fuchs; Säugetier; Boden, Bau; Mäuse, Beeren; Luchs, Mensch; schnürt in einer Linie; hört eine Maus unter dem Schnee
T | Ein Baum erzählt | Eine 200 Jahre alte Eiche erzählt, was sie erlebt hat. => Jahreszeiten, Tiere, Menschen früher und heute ; mindestens drei Ereignisse`,
    loes: 'EICHE HUMUS SPECHT FARN'
  });

  UB.vu({
    id: 'vu-baeume', title: 'Bäume und Sträucher erkennen', area: 'vu-wald', klassen: [2], img: 'MiniHoS_Forschen_Lupe-Blatt',
    frage: 'Eine große Buche liefert an einem Sommertag Sauerstoff für mehrere Menschen. **Erkennst du sie, wenn du davorstehst?**',
    kann: ['Du kannst heimische Laub- und Nadelbäume an Blatt oder Nadel erkennen.', 'Du kannst Fichte und Tanne unterscheiden.', 'Du kennst den Aufbau eines Baumes und wichtige Sträucher.'],
    einstieg: 'Blätter und Zweige in Tastsäcken: Beschreibe genau, die anderen raten.',
    mehr: 'Blätter pressen und ein Herbarium anlegen ; Rindenabdruck mit Kohle ; Einen Klassenbaum ein Jahr lang beobachten',
    info: `
Aufbau :: **Wurzel** (hält, nimmt Wasser auf), **Stamm** (leitet Wasser und Zucker), **Krone** mit Ästen und Blättern
Laubbäume :: Werfen im Herbst die Blätter ab, um **Wasser zu sparen**. Eiche, Buche, Ahorn, Linde, Birke, Esche
Nadelbäume :: Behalten die Nadeln im Winter, nur die **Lärche** nicht. Fichte, Tanne, Kiefer (Föhre), Zirbe
Fichte :: Nadeln **spitz**, rund um den Zweig. Zapfen **hängen** und fallen als Ganzes. Merke: „Die Fichte sticht, die Tanne nicht.“
Tanne :: Nadeln **flach, weich**, unten zwei weiße Streifen. Zapfen **stehen** aufrecht und zerfallen am Baum.
Sträucher :: Mehrere Stämme von unten. **Hasel, Holunder, Hagebutte, Schlehe, Weißdorn**. Nahrung und Schutz für Vögel
Früchte :: Eichel, Buchecker, Kastanie, **Ahorn-Propeller**, Lindenfrüchte mit Flugblatt. Wind und Tiere verbreiten sie.
Jahresringe :: Jedes Jahr wächst ein **Ring**. Breit: gutes Jahr, schmal: trockenes Jahr. So kann man das **Alter** zählen.`,
    satz: `
Die [Wurzel] hält den Baum im Boden.
Durch den [Stamm] fließt das Wasser nach oben.
Laubbäume verlieren im [Herbst] ihre Blätter.
Der einzige heimische Nadelbaum, der die Nadeln abwirft, ist die [Lärche].
Die Zapfen der Fichte [hängen] nach unten.
Die Zapfen der Tanne [stehen] aufrecht.
Die Frucht der Eiche heißt [Eichel].
Die Birke erkennt man an der [weißen] Rinde.
Holunder und Hasel sind [Sträucher].
Das Alter eines gefällten Baumes erkennt man an den [Jahresringen].
In den Blättern findet die [Fotosynthese] statt.
Die Früchte des [Ahorns] drehen sich wie Propeller.`,
    wort: `
Eiche = Baum mit gelappten Blättern, seine Früchte mag das Wildschwein
Buche = Baum mit glatter, grauer Rinde
Birke = Baum mit weißer Rinde
Ahorn = Laubbaum mit handförmigen Blättern
Linde = Baum mit herzförmigen Blättern
Fichte = häufigster Baum in Österreich
Tanne = Zapfen stehen wie Kerzen auf dem Ast
Lärche = Nadelbaum, der im Herbst goldgelb wird
Kiefer = Nadelbaum mit langen Nadeln, immer zwei zusammen
Holunder = Strauch mit weißen Blüten und schwarzen Beeren
Hasel = Strauch mit Nüssen, blüht schon im Februar
Hagebutte = rote Frucht der Heckenrose
Zapfen = Darin liegen die Samen der Nadelbäume
Krone = oberster Teil des Baumes
Jahresring = zeigt ein Lebensjahr im Stamm`,
    rf: `
+ Die Fichte ist der häufigste Baum in Österreich.
+ Die Lärche verliert im Winter ihre Nadeln.
+ Laubbäume sparen im Winter Wasser, weil sie keine Blätter haben.
+ Aus Holunderblüten kann man Saft machen.
+ Ein schmaler Jahresring zeigt oft ein trockenes Jahr.
- Tannenzapfen liegen überall am Waldboden. => Tannenzapfen zerfallen am Baum. Am Boden liegen meistens Fichtenzapfen.
- Alle Nadelbäume sind immergrün. => Die Lärche wirft ihre Nadeln ab.
- Ein Strauch hat immer einen dicken Stamm. => Ein Strauch hat mehrere dünne Stämme, die vom Boden weg wachsen.
- Rohe Holunderbeeren sind ein gesunder Snack. => Rohe Holunderbeeren machen Bauchweh, man muss sie kochen.
- Die Buche hat herzförmige Blätter. => Die Linde hat herzförmige Blätter, die Blätter der Buche sind eiförmig.`,
    folge: [{ t: 'Von der Eichel zur Eiche', w: 'EICHEL', s: `
Ein Eichelhäher vergräbt eine Eichel als Vorrat.
Er vergisst sie, im Frühling keimt eine Wurzel.
Ein kleiner Trieb mit zwei Blättern erscheint.
Nach zehn Jahren ist der Baum so groß wie ein Mensch oder größer.
Nach etwa 50 Jahren trägt er die ersten Früchte.
Nach 200 Jahren ist er ein mächtiger Baum.` }],
    sort: [{ t: 'Laubbaum, Nadelbaum oder Strauch?', g: ['Laubbaum', 'Nadelbaum', 'Strauch'], k: `
Eiche|1
Buche|1
Linde|1
Birke|1
Fichte|2
Tanne|2
Lärche|2
Zirbe|2
Holunder|3
Hasel|3
Heckenrose|3
Schlehe|3` }, { t: 'Fichte oder Tanne?', g: ['Fichte', 'Tanne'], k: `
spitze Nadeln|1
Zapfen hängen|1
Zapfen liegen am Boden|1
Nadeln rund um den Zweig|1
rötliche Rinde|1
weiche, flache Nadeln|2
Zapfen stehen|2
zwei weiße Streifen unten|2
graue, glatte Rinde|2` }],
    wer: `
Meine Früchte fliegen wie kleine Hubschrauber. => Ahorn
Ich bin ein Nadelbaum, aber im Winter stehe ich nackt da. => Lärche
Mein Kleid ist weiß mit schwarzen Flecken. => Birke
Aus meinen Blüten macht man Saft, aus meinen Beeren Kompott. => Holunder
Wildschweine lieben meine Früchte. => Eiche
Mein Blatt sieht aus wie ein Herz. => Linde`,
    weg: `
Fichte, Tanne, Kiefer, *Ahorn => Der Ahorn ist ein Laubbaum.
Eichel, Buchecker, Kastanie, *Zapfen => Zapfen wachsen auf Nadelbäumen.
Holunder, Hasel, Schlehe, *Linde => Die Linde ist ein Baum, die anderen sind Sträucher.
Wurzel, Stamm, Krone, *Flosse => Die Flosse gehört zum Fisch.`,
    denk: `
Warum werfen Laubbäume im Herbst die Blätter ab? => Über Blätter verdunstet Wasser. Im gefrorenen Boden bekommt der Baum keinen Nachschub und würde vertrocknen. Außerdem würde Schnee die Äste brechen.
Warum haben Ahornfrüchte Flügel? => Der Wind trägt sie weit weg. So wächst der neue Baum nicht im Schatten der Mutter.
Ein Baumstumpf hat außen drei ganz schmale Ringe. Was könnte passiert sein? => z. B. drei trockene Sommer, Krankheit, Insekten oder zu wenig Licht
Warum soll man Hecken aus heimischen Sträuchern pflanzen statt Thujen? => Sie geben Vögeln, Igeln und Insekten Nahrung und Verstecke. Thujen bieten fast nichts.`,
    geheim: `
WAS STICHT UND WAS NICHT => Die Fichte sticht, die Tanne nicht.
WAS ZEIGT DAS ALTER => die Jahresringe
WAS WIRD IM HERBST GOLDGELB => z. B. die Lärche`,
    daten: [{ t: 'So alt können Bäume werden', i: 'Ungefähres Höchstalter in Jahren.', h: () => F.saeulen({ d: [['Birke', 120], ['Buche', 300], ['Fichte', 400], ['Eiche', 800], ['Linde', 1000]], max: 1000, step: 200, val: true, y: 'Jahre' }), q: `
Welcher Baum kann am ältesten werden? => die Linde
Wie alt kann eine Eiche ungefähr werden? => etwa 800 Jahre
Eine Linde ist heute 1 000 Jahre alt. In welcher Epoche wurde sie gepflanzt? => im Mittelalter
In der Forstwirtschaft wird die Fichte mit etwa 100 Jahren gefällt. Warum nicht später? => Dann ist sie dick genug für Bretter, und ältere Bäume werden öfter krank oder faul.` }],
    bild: [{ t: 'Welcher Baum ist das?', svg: () => F.blaetter(), l: ['Eiche', 'Buche', 'Ahorn', 'Linde', 'Birke', 'Fichte', 'Tanne', 'Lärche', 'Kiefer'], f: `
Welche Nummern sind Laubbäume? => 1 bis 5
Bei welchem Baum stehen die Nadeln in Büscheln? => bei der Lärche (Nummer 8)` }],
    tun: `
F | Ein Baum schwitzt | durchsichtiges Sackerl, Schnur, Zweig mit Blättern (im Sommer) | Stülpe das Sackerl über einen Zweig und binde es zu. ; Warte einen sonnigen Tag. ; Schau hinein. => Im Sackerl sammeln sich Wassertropfen. Die Blätter verdunsten Wasser. Eine große Buche verdunstet an einem heißen Tag einige Hundert Liter.
S | Mein Baum | Name; Standort; Umfang des Stammes; Rinde; Blatt oder Nadel; Früchte; Tiere am Baum => eigene Beobachtung, zum Beispiel: Linde; Schulhof; 1,80 Meter; grau mit Längsrissen; Herzform; Nüsschen mit Flugblatt; Bienen, Meisen
Z | Mein Baum im Jahreskreis | Zeichne denselben Laubbaum im Frühling, Sommer, Herbst und Winter. => Knospen und Blüten ; volles Grün ; bunte Blätter ; kahle Äste`,
    loes: 'BIRKE TANNE LINDE HASEL'
  });

  UB.vu({
    id: 'vu-insekten', title: 'Insekten und Spinnentiere', area: 'vu-wald', klassen: [2], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Ohne sie gäbe es kaum Äpfel, keinen Honig und viel mehr tote Tiere im Wald. **Trotzdem schlagen viele nach ihnen: Warum?**',
    kann: ['Du kannst Insekten und Spinnentiere unterscheiden.', 'Du kannst den Körper eines Insekts beschriften.', 'Du kannst die Verwandlung vom Ei zum erwachsenen Insekt beschreiben.'],
    einstieg: 'Bilder von zehn Krabbeltieren: Zähl die Beine! Zwei Gruppen entstehen von selbst.',
    mehr: 'Insektenhotel bauen ; Ameisenstraße beobachten ; Spinnennetz mit Mehl sichtbar machen und fotografieren',
    info: `
Insekten :: **6 Beine**, 3 Körperteile (**Kopf, Brust, Hinterleib**), Fühler, meistens Flügel. Rund **eine Million** bekannte Arten
Spinnentiere :: **8 Beine**, 2 Körperteile (**Kopfbruststück, Hinterleib**), keine Fühler, keine Flügel. Spinnen, Weberknechte, **Zecken**, Milben, Skorpione
Sinne :: **Facettenaugen** aus vielen kleinen Augen, Fühler zum Riechen und Tasten
Vollständige Verwandlung :: **Ei → Larve → Puppe → erwachsenes Tier**: Schmetterling, Käfer, Biene, Ameise
Unvollständige Verwandlung :: **Ei → Larve → erwachsenes Tier**, ohne Puppe: Heuschrecke, Libelle, Wanze
Ameisen :: Leben in **Staaten** mit Königinnen, Arbeiterinnen, Männchen. Ameisen fressen Schädlinge und verbreiten Samen.
Spinnen :: Bauen Netze aus **Spinnseide**, lähmen Beute mit Gift und **saugen** sie aus. In Österreich sind sie fast alle harmlos.
Zecken :: Saugen Blut und können Krankheiten übertragen: **FSME** (Impfung hilft) und **Borreliose**. Nach dem Spaziergang absuchen!`,
    satz: `
Insekten haben [sechs] Beine.
Spinnen haben [acht] Beine.
Der Körper der Insekten besteht aus Kopf, Brust und [Hinterleib].
Mit den [Fühlern] riechen und tasten Insekten.
Ihre Augen bestehen aus vielen kleinen Teilen und heißen [Facettenaugen].
Aus dem Ei des Schmetterlings schlüpft eine [Raupe].
Die Raupe verwandelt sich in eine [Puppe].
Bei der [Heuschrecke] gibt es keine Puppe.
Ameisen leben in einem [Staat].
Spinnen fangen Beute mit einem [Netz].
Die [Zecke] saugt Blut und gehört zu den Spinnentieren.
Gegen die Krankheit FSME hilft eine [Impfung].`,
    wort: `
Insekt = Tier mit sechs Beinen und drei Körperteilen
Spinne = Tier mit acht Beinen, das Netze baut
Zecke = blutsaugendes Spinnentier
Raupe = Larve des Schmetterlings
Puppe = Ruhestadium bei der Verwandlung
Fühler = Damit riechen und tasten Insekten
Ameise = baut Hügel aus Nadeln
Hirschkäfer = größter Käfer Europas
Libelle = schnelle Jägerin am Wasser
Weberknecht = Spinnentier mit sehr langen, dünnen Beinen
Facettenauge = Auge aus vielen kleinen Einzelaugen
Marienkäfer = frisst Blattläuse, rot mit schwarzen Punkten
Larve = Jungtier, das ganz anders aussieht als die Eltern
Skorpion = Spinnentier mit Giftstachel am Ende`,
    rf: `
+ Der Marienkäfer frisst Blattläuse.
+ Der Schmetterling macht eine vollständige Verwandlung durch.
+ Zecken können gefährliche Krankheiten übertragen.
+ Viele Vögel ernähren sich von Insekten.
+ Die Spinnseide ist sehr reißfest.
- Spinnen sind Insekten. => Spinnen sind Spinnentiere, sie haben acht Beine.
- Insekten sind überflüssig. => Insekten bestäuben Pflanzen, sind Nahrung und beseitigen Aas.
- Zecken fallen von hohen Bäumen herunter. => Zecken sitzen in Gräsern und Büschen und werden abgestreift.
- Die Raupe ist ein eigenes Tier und hat nichts mit dem Schmetterling zu tun. => Die Raupe ist die Larve des Schmetterlings.
- Alle Wespen wollen uns stechen. => Wespen stechen nur, wenn sie sich bedroht fühlen.`,
    folge: [{ t: 'Vom Ei zum Tagpfauenauge', w: 'FALTER', s: `
Das Weibchen legt Eier auf eine Brennnessel.
Kleine schwarze Raupen schlüpfen.
Sie fressen und häuten sich mehrmals.
Die Raupe hängt sich auf und wird zur Puppe.
In der Puppe wird der Körper umgebaut.
Der Schmetterling schlüpft und trocknet die Flügel.` }, { t: 'Eine Kreuzspinne baut ihr Netz', w: 'FADEN', s: `
Der Wind trägt den ersten Faden zu einem Ast.
In der Mitte lässt sie sich hinunter: Ein Y entsteht.
Sie spannt Speichen wie bei einem Rad.
Sie legt eine Spirale mit klebrigen Tropfen.
Sie wartet in der Mitte auf Beute.` }],
    sort: [{ t: 'Insekt oder Spinnentier?', g: ['Insekt', 'Spinnentier'], k: `
Ameise|1
Biene|1
Hirschkäfer|1
Schmetterling|1
Libelle|1
Zecke|2
Kreuzspinne|2
Weberknecht|2
Skorpion|2
Hausstaubmilbe|2` }, { t: 'Mit oder ohne Puppe?', g: ['mit Puppe', 'ohne Puppe'], k: `
Schmetterling|1
Marienkäfer|1
Honigbiene|1
Ameise|1
Fliege|1
Heuschrecke|2
Libelle|2
Wanze|2
Ohrwurm|2` }],
    wer: `
Zuerst krieche und fresse ich, dann hänge ich still, dann fliege ich. => Schmetterling
Ich trage das Zwanzigfache meines Gewichts. => Ameise
Ich bin rot mit Punkten und der Schreck der Blattläuse. => Marienkäfer
Ich sitze im Gras, warte auf dich und trinke Blut. => Zecke
Mein Geweih ist eigentlich ein riesiger Kiefer. => Hirschkäfer
Ich baue mein Haus jeden Tag neu aus Seide. => Kreuzspinne`,
    weg: `
Biene, Käfer, Ameise, *Spinne => Die Spinne hat acht Beine und ist kein Insekt.
Zecke, Milbe, Skorpion, *Wanze => Die Wanze hat sechs Beine und ist ein Insekt.
Ei, Raupe, Puppe, *Küken => Ein Küken schlüpft aus einem Vogelei.
Bestäuben, Aas beseitigen, Schädlinge fressen, *Eier für uns legen => Eier für uns legen die Hühner.`,
    denk: `
Du findest ein Tier mit acht Beinen und ohne Fühler. Was weißt du sicher? => Es ist kein Insekt, sondern ein Spinnentier.
Warum werden Insekten in vielen Ländern weniger? => Gifte, weniger Blumenwiesen, verbaute Flächen, Licht in der Nacht, Klimawandel
Was würde sich ändern, wenn es keine Insekten mehr gäbe? => Viele Pflanzen würden nicht bestäubt, es gäbe weniger Obst. Vögel, Fledermäuse und Fische fänden zu wenig Nahrung.
Wie schützt du dich vor Zecken? => lange Hose, auf Wegen bleiben, Zeckenspray, Körper absuchen, FSME-Impfung, Zecke rasch mit einer Pinzette entfernen`,
    geheim: `
WIE VIELE BEINE HAT EIN INSEKT => sechs
WAS WIRD AUS DER RAUPE => ein Schmetterling
WAS HILFT GEGEN FSME => die Impfung`,
    bild: [{ t: 'Der Körper eines Insekts', svg: () => F.insekt(), l: ['Kopf', 'Brust', 'Hinterleib', 'Fühler', 'Flügel', 'Bein', 'Facettenauge'], f: `
An welchem Körperteil sitzen Beine und Flügel? => an der Brust
Wie viele Beine zählst du? => sechs` }, { t: 'Der Körper einer Spinne', svg: () => F.spinne(), l: ['Kopfbruststück', 'Hinterleib', 'Bein', 'Taster', 'Spinnwarzen'], f: `
Woran erkennst du, dass das kein Insekt ist? => acht Beine, zwei Körperteile, keine Fühler
Wo kommt der Faden heraus? => aus den Spinnwarzen am Hinterleib` }],
    tun: `
F | Ameisen-Restaurant | Karton, Zuckerwasser, Honig, Salzwasser, Käse | Gib je einen Tropfen oder Krümel auf den Karton. ; Leg ihn neben eine Ameisenstraße. ; Zähle nach 10 und 20 Minuten die Ameisen. => Süßes und Eiweiß (Käse) sind beliebt, Salzwasser meistens nicht. Ameisen legen Duftspuren, darum kommen immer mehr.
S | Ein Insekt | Name; Gruppe; Größe; Nahrung; Verwandlung; Nutzen oder Schaden => z. B. Siebenpunkt-Marienkäfer; Käfer; 5 bis 8 Millimeter; Blattläuse; vollständig; hilft im Garten
D | Man sollte alle Gelsen ausrotten. | sie stechen; sie stören den Schlaf; manche übertragen Krankheiten => Vögel, Fledermäuse und Fische fressen sie; Eingriffe haben Folgen; Gift trifft auch Nützlinge`,
    loes: 'AMEISE LIBELLE SPINNE RAUPE'
  });

  UB.vu({
    id: 'vu-pilze', title: 'Frühblüher, Pilze, Moose und Farne', area: 'vu-wald', klassen: [2], img: 'MiniHoS_Forschen_Lupe',
    frage: 'Schneeglöckchen blühen im Schnee, und Pilze wachsen über Nacht. **Wie schaffen sie das?**',
    kann: ['Du kannst erklären, warum Frühblüher so früh blühen.', 'Du kannst den Aufbau eines Pilzes beschreiben.', 'Du kannst Sporenpflanzen und Blütenpflanzen unterscheiden.'],
    einstieg: 'Zwiebel (Küche), Tulpenzwiebel und Erdapfel durchschneiden: Was haben sie gemeinsam?',
    mehr: 'Sporenabdruck eines Champignons machen ; Frühblüher-Spaziergang mit Fotoliste ; Pilzausstellung oder Pilzberatung besuchen',
    info: `
Frühblüher :: **Schneeglöckchen, Krokus, Buschwindröschen, Leberblümchen, Schlüsselblume, Bärlauch**. Sie blühen, bevor die Bäume Blätter haben, denn dann kommt noch **Licht** auf den Waldboden.
Ihre Speicher :: Zucker und Stärke in **Zwiebel** (Schneeglöckchen), **Knolle** (Krokus, Scharbockskraut) oder **Wurzelstock** (Buschwindröschen)
Pilze :: Weder Pflanzen noch Tiere. Kein Blattgrün. Der eigentliche Pilz ist das **Pilzgeflecht (Myzel)** im Boden. Was wir sehen, ist der **Fruchtkörper**.
Pilz und Baum :: Pilzfäden geben dem Baum Wasser und Mineralstoffe, er gibt **Zucker**. Diese Partnerschaft heißt **Mykorrhiza** oder Symbiose.
Vorsicht, giftig! :: **Knollenblätterpilz** (tödlich), Fliegenpilz. Nur sammeln, was man **ganz sicher** kennt! Vergiftungszentrale: **01 406 43 43**
Farne und Moose :: Sie haben keine Blüten und keine Samen, sondern **Sporen**. Dazu gehören auch Schachtelhalm und Bärlapp.
Moose :: Speichern Wasser wie ein **Schwamm** und haben keine echten Wurzeln.
Bärlauch oder Maiglöckchen? :: **Verwechslungsgefahr**: Bärlauch riecht nach Knoblauch, Maiglöckchen sind **giftig**.`,
    satz: `
Frühblüher nützen das [Licht] im Wald, bevor die Bäume Blätter haben.
Das Schneeglöckchen speichert Nährstoffe in einer [Zwiebel].
Der Krokus speichert sie in einer [Knolle].
Pilze haben kein [Blattgrün].
Der größte Teil des Pilzes wächst unter der [Erde].
Das Geflecht aus feinen Fäden heißt [Myzel].
Farne und Moose vermehren sich mit [Sporen].
Der tödlich giftige Pilz heißt [Knollenblätterpilz].
Man darf nur Pilze sammeln, die man ganz [sicher] kennt.
Bärlauch riecht nach [Knoblauch].
Moos hat keine echten [Wurzeln].
Pilz und Baum helfen einander, das nennt man [Symbiose].`,
    wort: `
Krokus = Frühblüher mit Knolle, lila, gelb oder weiß
Bärlauch = Pflanze, die nach Knoblauch riecht
Zwiebel = unterirdischer Speicher aus dicken Blättern
Hut = oberster Teil des Pilzes
Lamellen = dünne Blättchen auf der Unterseite des Hutes
Myzel = Geflecht aus Pilzfäden im Boden
Sporen = winzige Zellen, mit denen sich Farne vermehren
Farn = Pflanze ohne Blüten, junge Blätter sind eingerollt
Steinpilz = beliebter Speisepilz mit braunem Hut
Fliegenpilz = roter, giftiger Pilz mit weißen Punkten
Eierschwammerl = gelber Speisepilz mit Leisten
Hefe = einzelliger Pilz, bei uns auch Germ genannt
Schimmel = Pilz, der auf altem Brot wächst
Symbiose = Zwei Lebewesen nützen einander`,
    rf: `
+ Frühblüher haben unterirdische Speicher.
+ Pilze sind keine Pflanzen.
+ Farne haben keine Blüten.
+ Mit Germ, einem Pilz, macht man Brot.
+ Bärlauch kann man mit giftigen Maiglöckchen verwechseln.
- Schneeglöckchen blühen im Sommer. => Schneeglöckchen blühen schon im Februar oder März.
- Der Fliegenpilz ist ein guter Speisepilz. => Der Fliegenpilz ist giftig.
- Wenn eine Schnecke einen Pilz frisst, können wir ihn auch essen. => Schnecken vertragen auch Pilze, die für uns giftig sind.
- Der ganze Pilz besteht aus Hut und Stiel. => Hut und Stiel sind nur der Fruchtkörper, das Myzel wächst im Boden.
- Moos wächst mit tiefen Wurzeln. => Moos hat keine echten Wurzeln, es nimmt Wasser über die ganze Oberfläche auf.`,
    folge: [{ t: 'Das Jahr des Schneeglöckchens', w: 'WINTER', s: `
Im Februar schiebt sich ein Trieb durch den Schnee.
Die weiße Blüte öffnet sich.
Bienen bestäuben sie, Samen entstehen.
Die Blätter sammeln Licht und füllen den Speicher.
Im Mai wird die Pflanze gelb und verschwindet.
Bis zum nächsten Jahr ruht die Zwiebel in der Erde.` }, { t: 'Wie ein Pilz sich vermehrt', w: 'PILZE', s: `
Unter dem Hut reifen Sporen.
Der Wind trägt sie fort.
Eine Spore keimt im feuchten Boden.
Feine Fäden wachsen zu einem Geflecht.
Nach Regen wächst ein neuer Fruchtkörper.` }],
    sort: [{ t: 'Frühblüher, Pilz oder Sporenpflanze?', g: ['Frühblüher', 'Pilz', 'Sporenpflanze'], k: `
Schneeglöckchen|1
Leberblümchen|1
Buschwindröschen|1
Schlüsselblume|1
Steinpilz|2
Germ|2
Schimmel|2
Fliegenpilz|2
Farn|3
Moos|3
Schachtelhalm|3` }, { t: 'Essbar oder giftig?', g: ['essbar', 'giftig'], k: `
Eierschwammerl|1
Steinpilz|1
Parasol (gut gebraten)|1
Champignon|1
Knollenblätterpilz|2
Fliegenpilz|2
Maiglöckchen|2
Herbstzeitlose|2` }],
    wer: `
Ich trage ein weißes Glöckchen und läute den Frühling ein. => Schneeglöckchen
Ich bin rot mit weißen Punkten und nur zum Anschauen. => Fliegenpilz
Ich lasse den Brotteig wachsen. => Germ (Hefe)
Meine jungen Blätter sind eingerollt wie eine Schnecke. => Farn
Ich rieche nach Knoblauch und wachse im Auwald. => Bärlauch
Ich bin ein Netz aus Fäden und wohne unter der Erde. => Myzel`,
    weg: `
Krokus, Tulpe, Schneeglöckchen, *Sonnenblume => Die Sonnenblume blüht im Sommer.
Steinpilz, Parasol, Eierschwammerl, *Knollenblätterpilz => Der Knollenblätterpilz ist tödlich giftig.
Farn, Moos, Schachtelhalm, *Klee => Klee ist eine Blütenpflanze.
Hut, Stiel, Lamellen, *Blatt => Pilze haben keine Blätter.`,
    denk: `
Warum blühen Frühblüher nicht erst im Juni? => Im Juni ist das Blätterdach geschlossen, und es ist zu dunkel am Waldboden.
Warum sagt man „Pilze schießen aus dem Boden“? => Das Myzel ist schon lange da. Nach Regen pumpt es Wasser in die Fruchtkörper, die über Nacht groß werden.
Warum soll man Pilze nicht einfach umtreten, auch wenn sie giftig sind? => Sie sind wichtig für den Wald: Sie zersetzen Holz, helfen Bäumen und sind Nahrung für Tiere.
Jemand hat vielleicht einen giftigen Pilz gegessen. Was tust du? => sofort Erwachsene holen, Vergiftungszentrale 01 406 43 43 oder 144 anrufen, Pilzreste aufheben, nicht abwarten`,
    geheim: `
WO STECKT DER KRAFTSPEICHER => in Zwiebel, Knolle oder Wurzelstock
WAS HABEN PILZE NICHT => Blattgrün
WONACH RIECHT BAERLAUCH => nach Knoblauch`,
    bild: [{ t: 'Der Aufbau eines Pilzes', svg: () => F.pilz(), l: ['Hut', 'Lamellen', 'Stiel', 'Ring', 'Pilzgeflecht (Myzel)', 'Sporen'], f: `
Welcher Teil ist der eigentliche Pilz und lebt viele Jahre? => das Pilzgeflecht im Boden
Wo entstehen die Sporen? => auf den Lamellen unter dem Hut` }],
    tun: `
F | Sporenbild | frischer Champignon mit offenem Hut, weißes und schwarzes Papier, Glas | Brich den Stiel ab. ; Leg den Hut mit den Lamellen nach unten auf das Papier und stell das Glas darüber. ; Heb am nächsten Tag alles vorsichtig ab. => Ein Muster aus feinem Staub zeigt die Lamellen. Das sind Tausende Sporen.
F | Germ lebt | Germ, Zucker, lauwarmes Wasser, Flasche, Luftballon | Misch Germ, Zucker und Wasser in der Flasche. ; Stülpe den Ballon darüber. ; Stell sie eine Stunde an einen warmen Ort. => Der Ballon bläst sich auf. Die Hefepilze fressen Zucker und geben CO₂ ab. So geht auch der Brotteig auf.
S | Ein Frühblüher | Name; Blütenfarbe; Blütezeit; Speicher; Standort; Geschützt oder giftig? => z. B. Leberblümchen; blauviolett; März; Wurzelstock; Laubwald; leicht giftig, geschützt`,
    loes: 'KROKUS SPOREN FARN MOOS'
  });

  UB.vu({
    id: 'vu-neobiota', title: 'Neue Arten und Tiere in der Stadt', area: 'vu-wald', klassen: [2], img: 'MiniHoS_Forschen_Fernglas',
    frage: 'Der Waschbär kommt aus Amerika, der Fuchs aus dem Wald. Beide durchsuchen heute Mistkübel in der Stadt. **Willkommen oder Problem?**',
    kann: ['Du kannst erklären, was Neobiota und Kulturfolger sind.', 'Du kennst Beispiele und weißt, wie sie zu uns kamen.', 'Du kannst Folgen für die heimische Natur beschreiben.'],
    einstieg: 'Steckbriefe von acht Tieren und Pflanzen: „Schon immer da“ oder „zugewandert“? Stellt euch auf.',
    mehr: 'Ragweed oder Springkraut im Ort suchen (nicht ohne Handschuhe angreifen) ; Stadttiere zählen ; Nistkasten bauen',
    info: `
Neobiota :: Tiere (**Neozoen**), Pflanzen (**Neophyten**) und Pilze, die nach **1492** durch den Menschen in ein neues Gebiet kamen
So kamen sie :: Als **Zierpflanzen**, Haustiere, in Schiffen und Containern, im Saatgut, durch Straßen und Kanäle
Meist harmlos :: Viele bereichern uns: **Erdapfel, Mais, Rosskastanie, Fasan**. Nur wenige sind **invasiv**, das heißt, sie verdrängen andere.
Problempflanzen :: **Drüsiges Springkraut, Staudenknöterich, Riesenbärenklau** (verbrennt die Haut!), **Ragweed** (starke Allergie)
Problemtiere :: **Signalkrebs** (überträgt die Krebspest), Asiatischer Marienkäfer, **Spanische Wegschnecke**, Tigermücke, Waschbär
Kulturfolger :: Heimische Wildtiere, die gerne in der **Nähe des Menschen** leben: Amsel, Fuchs, Steinmarder, Igel, Spatz, Taube, Ratte, Storch
Warum in die Stadt? :: Es ist **wärmer**, es gibt Futter, Verstecke und kaum Jäger.
Was wir tun können :: Keine Tiere und Pflanzen **aussetzen**, Müll gut verschließen, heimische Pflanzen setzen`,
    satz: `
Neobiota sind Arten, die nach dem Jahr [1492] zu uns kamen.
Zugewanderte Pflanzen nennt man [Neophyten].
Zugewanderte Tiere heißen [Neozoen].
Arten, die andere verdrängen, nennt man [invasiv].
Der Saft des [Riesenbärenklaus] verbrennt die Haut.
Viele Menschen sind auf [Ragweed] allergisch.
Der Signalkrebs überträgt die [Krebspest].
Der Waschbär stammt aus [Nordamerika].
Tiere, die dem Menschen in Dörfer und Städte folgen, heißen [Kulturfolger].
Die Amsel war früher ein scheuer [Waldvogel].
In der Stadt ist es [wärmer] als am Land.
Man soll nie Tiere aus dem Aquarium [aussetzen].`,
    wort: `
Neophyt = Pflanze, die nach 1492 zu uns gebracht wurde
Neozoen = Tiere, die durch Menschen zu uns kamen
invasiv = breitet sich stark aus und verdrängt andere
Ragweed = Pflanze, deren Pollen starke Allergien auslöst
Springkraut = rosa Blüten, die Samen schnellen davon
Waschbär = nachtaktives Tier mit schwarzer Maske
Signalkrebs = Krebs aus Amerika, bringt eine Seuche mit
Kulturfolger = Wildtier, das in der Nähe des Menschen lebt
Amsel = schwarzer Vogel mit gelbem Schnabel
Fuchs = schlaues Raubtier, auch in Gärten unterwegs
Marder = beißt gerne Kabel im Auto an
Taube = brütet auf Gebäuden statt auf Felsen
Artenvielfalt = viele verschiedene Lebewesen in einem Gebiet
Fasan = Vogel aus Asien, wurde zum Jagen ausgesetzt`,
    rf: `
+ Auch Erdäpfel und Mais sind Neophyten.
+ Das Springkraut verdrängt am Bach andere Pflanzen.
+ Füchse leben auch in Graz und Wien.
+ Die meisten neuen Arten sind harmlos.
+ Die Kastanie im Park kam aus Südosteuropa zu uns.
- Alle Neobiota sind gefährlich. => Nur wenige sind invasiv, viele sind harmlos oder sogar nützlich.
- Kulturfolger kommen immer aus fernen Ländern. => Kulturfolger sind meist heimische Wildtiere.
- Den Riesenbärenklau kann man ohne Handschuhe pflücken. => Sein Saft verursacht mit Sonnenlicht schwere Verbrennungen.
- Eine Schildkröte im Teich auszusetzen ist tierlieb. => Das ist verboten und schadet den heimischen Tieren.
- Tauben brauchen unbedingt Brot von uns. => Brot macht sie krank. Man soll sie nicht füttern.`,
    folge: [{ t: 'Wie das Springkraut den Bach erobert', w: 'EXOTEN', s: `
Um 1840 kommt es als Gartenblume aus dem Himalaya.
Einige Samen fallen über den Zaun.
Das Wasser trägt sie den Bach entlang.
Jede Pflanze schleudert bis zu 4 000 Samen weg.
Es wächst über zwei Meter hoch und nimmt anderen das Licht.
Im Winter bleibt nackter Boden, den der Bach wegspült.` }],
    sort: [{ t: 'Neu zugewandert oder Kulturfolger?', g: ['neu zugewandert', 'heimischer Kulturfolger'], k: `
Waschbär|1
Signalkrebs|1
Tigermücke|1
Asiatischer Marienkäfer|1
Fasan|1
Amsel|2
Fuchs|2
Igel|2
Steinmarder|2
Mauersegler|2` }, { t: 'Harmlos oder Problem?', g: ['harmlos oder nützlich', 'invasiv oder gefährlich'], k: `
Mais|1
Rosskastanie|1
Tomate|1
Tulpe|1
Riesenbärenklau|2
Ragweed|2
Staudenknöterich|2
Spanische Wegschnecke|2` }],
    wer: `
Ich trage eine schwarze Maske und wasche angeblich mein Essen. => Waschbär
Mein Saft und die Sonne ergeben Brandblasen. => Riesenbärenklau
Meine Samen schießen davon, wenn du mich berührst. => Springkraut
Früher sang ich im Wald, heute auf deiner Antenne. => Amsel
Ich komme in der Nacht und knabbere am Auto. => Marder
Ich bin ein Krebs aus Amerika und bringe eine Seuche mit. => Signalkrebs`,
    weg: `
Amsel, Spatz, Taube, *Steinadler => Der Steinadler lebt in den Bergen und meidet Menschen.
Springkraut, Knöterich, Bärenklau, *Gänseblümchen => Das Gänseblümchen ist heimisch.
Container, Schiff, Gartenhandel, *Regenbogen => Mit dem Regenbogen kommen keine neuen Arten.
Mauerritze, Dachboden, Park, *Gletscher => Der Gletscher ist kein Lebensraum in der Stadt.`,
    denk: `
Warum haben manche neuen Arten bei uns so großen Erfolg? => Hier fehlen ihre natürlichen Feinde und Krankheiten. Außerdem vermehren sie sich schnell und vertragen vieles.
Der Asiatische Marienkäfer wurde gegen Blattläuse eingesetzt. Was lernen wir daraus? => Eingriffe in die Natur können unerwartete Folgen haben: Er verdrängt heimische Marienkäfer.
Soll man alle Waschbären fangen? Nenne ein Argument dafür und eines dagegen. => Dafür: Sie fressen Eier und Amphibien. Dagegen: Es sind Lebewesen, und man bekommt sie kaum noch weg.
Warum leben in Städten oft mehr Tierarten als auf einem riesigen Maisfeld? => In der Stadt gibt es Parks, Gärten, Dächer und Mauern: viele verschiedene Lebensräume. Das Feld bietet nur eine Pflanze.`,
    geheim: `
WAS IST NACH 1492 GEKOMMEN => Neobiota (neue Arten)
WAS LOEST ALLERGIEN AUS => z. B. Ragweed
WER FOLGT DEM MENSCHEN => die Kulturfolger`,
    daten: [{ t: 'Woher kommen sie?', h: () => T(['Art', 'Herkunft', 'Weg zu uns', 'Folge'], [['Drüsiges Springkraut', 'Himalaya', 'Gartenpflanze', 'verdrängt Uferpflanzen'], ['Ragweed', 'Nordamerika', 'Vogelfutter, Saatgut', 'starke Allergie'], ['Signalkrebs', 'Nordamerika', 'für Speisekrebse ausgesetzt', 'Krebspest'], ['Tigermücke', 'Südostasien', 'Autoreifen, Reiseverkehr', 'kann Krankheiten übertragen'], ['Erdapfel', 'Südamerika', 'Schiffe nach 1492', 'wichtiges Nahrungsmittel']]), q: `
Welche zwei Arten stammen aus Nordamerika? => Ragweed und Signalkrebs
Welche Art kam als Gartenpflanze? => das Drüsige Springkraut
Welche Art in der Tabelle ist für uns nützlich? => der Erdapfel
Wie könnte man verhindern, dass Ragweed sich weiter ausbreitet? => Pflanzen vor der Blüte mit Handschuhen ausreißen, Vogelfutter kontrollieren, Funde melden` }],
    tun: `
S | Steckbrief einer neuen Art | Name; Heimat; Weg zu uns; Merkmale; Folgen; Was kann man tun? => z. B. Staudenknöterich; Ostasien; Zierpflanze; wächst 20 cm am Tag; sprengt Asphalt und Mauern; regelmäßig mähen, richtig entsorgen
T | Gespräch im Mistkübel | Ein Waschbär und ein Fuchs treffen sich nachts. Schreib ihr Gespräch. => Woher kommst du? ; Warum lebst du in der Stadt? ; Was denken die Menschen?
D | Waschbären sollen als Haustiere erlaubt sein. | sie sind niedlich; man lernt über Tiere; Zoos schaffen es auch => sie sind Wildtiere und beißen; sie entkommen und schaden der Natur; sie brauchen viel Platz`,
    loes: 'FUCHS AMSEL STADT GARTEN'
  });

  UB.vu({
    id: 'vu-regenwald', title: 'Der tropische Regenwald', area: 'vu-wald', klassen: [2], img: 'MiniHoS_Forschen_Fernglas',
    frage: 'Auf einem einzigen Baum in Peru fand man so viele Ameisenarten wie in ganz Großbritannien. **Warum ist der Regenwald so voll und trotzdem so arm?**',
    kann: ['Du kannst Lage und Klima des tropischen Regenwaldes beschreiben.', 'Du kannst den Stockwerkbau erklären.', 'Du kannst Gründe und Folgen der Abholzung nennen.'],
    einstieg: 'Geräusche des Regenwaldes hören, dazu Schokolade, Banane, Kautschuk (Radiergummi), Zimt zeigen: Was hat das miteinander zu tun?',
    mehr: 'Flaschengarten bauen ; Produkte mit Palmöl im Supermarkt suchen ; Leben der Yanomami oder der Baka',
    info: `
Lage :: Rund um den **Äquator**: **Amazonasbecken** (Südamerika), **Kongobecken** (Afrika), **Südostasien**
Klima :: Das ganze Jahr **25 bis 28 °C**, über 2 000 mm Regen. Keine Jahreszeiten. Fast jeden Nachmittag ein **Gewitter**
Stockwerke :: **Urwaldriesen** (bis 60 m), **Kronendach** (30 bis 40 m, die meisten Tiere), **Strauchschicht**, **Boden** (dunkel, fast windstill)
Vielfalt :: Mehr als die **Hälfte aller Tier- und Pflanzenarten** an Land lebt hier. Faultier, Tukan, Jaguar, Pfeilgiftfrosch
Der arme Boden :: Die Nährstoffe stecken in den **Pflanzen**, nicht im Boden. Humus ist sehr dünn. Nach der Rodung ist der Boden rasch **unfruchtbar**.
Abholzung :: Für **Rinderweiden, Soja, Palmöl**, Holz, Bodenschätze. **2025** verschwanden rund 4,3 Millionen Hektar Urwald: etwa **11 Fußballfelder pro Minute**.
Folgen :: Arten sterben aus, CO₂ wird frei, weniger Regen, Boden wird weggeschwemmt, Völker verlieren ihre Heimat
Was wir tun können :: Weniger Fleisch aus Sojafutter, Holz mit Gütesiegel, Handy länger nützen, **Recyclingpapier**`,
    satz: `
Tropische Regenwälder liegen rund um den [Äquator].
Der größte Regenwald liegt am [Amazonas].
Es ist das ganze Jahr über warm und [feucht].
Am Nachmittag gibt es fast täglich ein [Gewitter].
Die höchsten Bäume heißen [Urwaldriesen].
Die meisten Tiere leben im [Kronendach].
Am Boden kommt nur wenig [Licht] an.
Die Nährstoffe stecken in den Pflanzen, nicht im [Boden].
Große Flächen werden für [Rinderweiden] und Soja gerodet.
In vielen Produkten steckt [Palmöl].
Wenn der Wald brennt, wird viel [CO₂] frei.
Beim Abholzen verlieren viele Tiere ihren [Lebensraum].`,
    wort: `
Äquator = gedachte Linie, teilt die Erde in Nord und Süd
Liane = Kletterpflanze, die an Bäumen hochwächst
Tukan = Vogel mit riesigem, buntem Schnabel
Faultier = bewegt sich langsam und hängt am Baum
Jaguar = gefleckte Raubkatze in Südamerika
Orang-Utan = Menschenaffe auf Borneo und Sumatra
Kautschuk = Saft eines Baumes, daraus macht man Gummi
Palmöl = Fett in Keksen, Seife und Schokolade
Rodung = Wald wird gefällt oder abgebrannt
Orchidee = Blume, die oft hoch oben auf Ästen wächst
Brettwurzel = breite Stützwurzel großer Bäume
Pfeilgiftfrosch = kleiner, bunter und sehr giftiger Frosch
Kakaobaum = wächst im Schatten, seine Bohnen ergeben Schokolade
Artenvielfalt = viele verschiedene Tiere und Pflanzen`,
    rf: `
+ Im tropischen Regenwald gibt es keine Jahreszeiten wie bei uns.
+ Die meisten Tiere leben oben in den Baumkronen.
+ Kakao, Vanille und Kautschuk kommen aus dem Regenwald.
+ Der Boden im Regenwald ist nährstoffarm.
+ Im Regenwald leben auch Menschen.
- Im Regenwald regnet es nur im Winter. => Im Regenwald regnet es das ganze Jahr über.
- Der Boden ist sehr fruchtbar, darum kann man dort ewig Felder anlegen. => Nach wenigen Jahren ist der Boden ausgelaugt.
- Am Waldboden ist es besonders hell. => Am Boden kommen nur etwa 2 von 100 Teilen des Lichts an.
- Der größte Regenwald liegt in Afrika. => Der größte Regenwald liegt in Südamerika am Amazonas.
- Mit unserem Einkauf hat die Abholzung nichts zu tun. => Soja, Palmöl, Rindfleisch und Holz werden auch für Europa produziert.`,
    folge: [{ t: 'Ein Tag im Regenwald', w: 'REGEN', s: `
Am Morgen liegt Nebel über den Bäumen.
Die Sonne steigt, es wird heiß, Wasser verdunstet.
Zu Mittag türmen sich Wolken auf.
Am Nachmittag prasselt ein Gewitter nieder.
Am Abend tropft es, die Nachttiere wachen auf.` }, { t: 'Vom Wald zur Wüste', w: 'RODUNG', s: `
Eine Straße wird in den Wald gebaut.
Bäume werden gefällt, der Rest wird verbrannt.
Die Asche düngt den Boden kurze Zeit.
Zwei bis drei Jahre wächst Soja oder Gras.
Der Regen schwemmt den dünnen Boden weg.
Die Fläche ist unfruchtbar, neuer Wald wird gerodet.` }],
    sort: [{ t: 'Tropischer Regenwald oder Wald bei uns?', g: ['tropischer Regenwald', 'Wald in Österreich'], k: `
Tukan|1
Lianen|1
immer grün, kein Herbst|1
bis 60 Meter hohe Bäume|1
Jaguar|1
Reh|2
Laubfall im Herbst|2
Fichte und Buche|2
Schnee im Winter|2
Specht und Dachs|2` }, { t: 'Grund oder Folge der Abholzung?', g: ['Grund', 'Folge'], k: `
Platz für Rinder|1
Anbau von Soja|1
Palmöl|1
Gold und Eisenerz|1
Verkauf von Tropenholz|1
Arten sterben aus|2
mehr CO₂ in der Luft|2
Boden wird weggeschwemmt|2
weniger Regen|2` }],
    wer: `
Ich komme nur einmal pro Woche vom Baum, um aufs Klo zu gehen. => Faultier
Mein Schnabel ist fast so lang wie mein Körper. => Tukan
Tarzan schwingt an mir durch den Wald. => Liane
Ich bin klein, bunt und giftiger als eine Schlange. => Pfeilgiftfrosch
Ohne mich gäbe es keine Schokolade. => Kakaobaum
Ich stecke in Keksen und Seife, und für mich fallen Wälder. => Palmöl`,
    weg: `
Amazonas, Kongo, Borneo, *Sahara => Die Sahara ist eine Wüste.
Kakao, Vanille, Kautschuk, *Zuckerrübe => Die Zuckerrübe wächst in Österreich.
Tukan, Faultier, Jaguar, *Elch => Der Elch lebt im kühlen Norden.
Soja, Palmöl, Rinderweide, *Schutzgebiet => Ein Schutzgebiet bewahrt den Wald, die anderen zerstören ihn.`,
    denk: `
Warum haben viele Bäume im Regenwald Brettwurzeln? => Der Boden ist dünn, sie können nicht tief wurzeln. Breite Wurzeln stützen die hohen Bäume.
Warum nennt man den Regenwald „Klimaanlage der Erde“? => Er speichert CO₂ und verdunstet viel Wasser. Das kühlt und bringt Regen.
Was hat dein Schnitzel mit dem Regenwald zu tun? => Viele Schweine und Hühner bekommen Futter aus Soja. Ein Teil davon wächst auf früheren Waldflächen in Südamerika.
Ein Bauer in Brasilien rodet Wald, um seine Familie zu ernähren. Ist er schuld? => Er hat oft keine andere Wahl. Verantwortung tragen auch große Firmen, Politik und wir als Käufer.`,
    geheim: `
WO LIEGT DER REGENWALD => rund um den Äquator
WAS WAECHST AUF DEN RODUNGEN => z. B. Soja, Ölpalmen, Gras für Rinder
WO LEBEN DIE MEISTEN TIERE => im Kronendach`,
    daten: [{ t: 'Klimadiagramm von Manaus (Amazonas)', i: 'Rote Linie: Temperatur, blaue Säulen: Niederschlag. Gerundet.', h: () => F.klima({ name: 'Manaus', t0: 10, tr: 40, nm: 360, ns: 60, t: [26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 27], n: [264, 290, 335, 311, 279, 115, 85, 47, 74, 113, 174, 228] }), q: `
Wie groß ist der Unterschied zwischen dem wärmsten und dem kühlsten Monat? => nur etwa 2 °C
In welchem Monat regnet es am meisten? => im März
In Graz fallen im ganzen Jahr rund 840 mm. Wie viele Monate braucht es dafür in Manaus am Jahresanfang? => nicht einmal drei Monate (Jänner bis März: 889 mm)
Warum gibt es dort keinen Winter? => Manaus liegt nahe am Äquator. Die Sonne steht das ganze Jahr hoch.` }],
    bild: [{ t: 'Stockwerke im tropischen Regenwald', svg: () => F.regenwald(), l: ['Urwaldriesen', 'Kronendach', 'Strauchschicht', 'Bodenschicht'], f: `
In welchem Stockwerk leben die meisten Tiere? => im Kronendach
Warum wachsen am Boden so wenige Pflanzen? => Es kommt kaum Licht hinunter.` }],
    tun: `
F | Regenwald im Glas | großes Glas mit Deckel, Kies, Erde, kleine Pflanze (z. B. Efeu), Wasser | Füll Kies und Erde ein und setz die Pflanze. ; Gieß ein wenig und verschließ das Glas. ; Stell es hell, aber nicht in die pralle Sonne, und beobachte eine Woche. => Wasser verdunstet, bildet Tropfen am Glas und „regnet“ wieder herunter. Der Kreislauf funktioniert ohne Gießen.
S | Ein Tier aus dem Regenwald | Name; Kontinent; Stockwerk; Nahrung; Anpassung; Gefährdung => z. B. Orang-Utan; Asien (Borneo, Sumatra); Kronendach; Früchte und Blätter; lange Arme zum Hangeln; vom Aussterben bedroht durch Palmölplantagen
D | Bei uns sollen keine Waren mehr verkauft werden, für die Regenwald gerodet wurde. | Wald bleibt erhalten; Tiere und Völker werden geschützt; besser fürs Klima => manches wird teurer; Menschen dort verlieren Arbeit; schwer zu kontrollieren`,
    loes: 'LIANE TUKAN KAKAO REGEN'
  });

  UB.vu({
    id: 'vu-sektoren', title: 'Wirtschaftssektoren und Berufe im Wandel', area: 'vu-wald', klassen: [2], img: 'MiniHoS_Digital_Laptop',
    frage: 'Vom Baum im Wald bis zum Tisch in deinem Zimmer arbeiten viele Menschen zusammen. **Wer macht was, und welche Berufe wird es bald nicht mehr geben?**',
    kann: ['Du kannst die drei Wirtschaftssektoren erklären und Berufe zuordnen.', 'Du kannst Gewerbe und Industrie unterscheiden.', 'Du kannst beschreiben, wie Technik die Arbeitswelt verändert.'],
    einstieg: 'Berufe-Pantomime. Danach Karten sortieren: Rohstoffe gewinnen, verarbeiten oder verkaufen und helfen?',
    mehr: 'Betriebsbesuch im Ort ; Interview mit Großeltern über ihren ersten Beruf ; Eigene Zukunftsberufe erfinden',
    info: `
Primärer Sektor :: **Rohstoffe gewinnen**: Landwirtschaft, Forstwirtschaft, Fischerei, Bergbau
Sekundärer Sektor :: **Verarbeiten**: Handwerk, Gewerbe, Industrie, Bau
Tertiärer Sektor :: **Dienstleistungen**: Handel, Schule, Gesundheit, Verkehr, Tourismus, Banken
Wandel :: Um 1950 arbeitete in Österreich noch etwa **jeder Dritte** in der Landwirtschaft, heute nur noch etwa **3 von 100**.
Gewerbe oder Industrie? :: **Gewerbe**: kleiner Betrieb, oft Einzelstücke, viel Handarbeit. **Industrie**: große Fabrik, Maschinen, **Massenproduktion**
Neue Technologien :: **Roboter**, Computer, 3D-Druck, **künstliche Intelligenz**. Manche Arbeit fällt weg, neue entsteht.
Produktionskette :: Baum → Sägewerk → Tischlerei → Möbelhaus → Wohnung. Jeder Schritt macht das Produkt **wertvoller**.
Berufe der Zukunft :: Pflege, **Solartechnik**, Mechatronik, Programmieren, Reparieren. Wichtig bleiben Teamarbeit und Lernen.`,
    satz: `
Im primären Sektor gewinnt man [Rohstoffe].
Der Bauer arbeitet im [primären] Sektor.
Im sekundären Sektor werden Rohstoffe [verarbeitet].
Eine Tischlerei gehört zum [sekundären] Sektor.
Handel, Schule und Krankenhaus sind [Dienstleistungen].
Heute arbeiten die meisten Menschen im [tertiären] Sektor.
In der Industrie stellt man große Mengen mit [Maschinen] her.
Im [Gewerbe] entstehen oft Einzelstücke.
In vielen Fabriken schweißen heute [Roboter].
Durch neue Technik fallen Arbeiten weg, und neue [Berufe] entstehen.
Aus Holz macht das Sägewerk [Bretter].
Wer Sonnenenergie nützt, arbeitet in der [Solartechnik].`,
    wort: `
Rohstoff = Material aus der Natur, z. B. Holz oder Erz
Industrie = große Fabriken mit vielen Maschinen
Gewerbe = kleinere Betriebe, z. B. Bäckerei oder Tischlerei
Roboter = Maschine, die Arbeiten selbst ausführt
Handel = Einkauf und Verkauf von Waren
Bergbau = Abbau von Erz, Salz oder Kohle
Lehrling = junger Mensch, der einen Beruf lernt
Sägewerk = macht aus Stämmen Bretter
Fließband = bringt die Teile von Platz zu Platz
Automation = Maschinen übernehmen die Arbeit
Pflege = Hilfe für kranke oder alte Menschen
Export = Verkauf ins Ausland
Homeoffice = Arbeit von zu Hause aus am Computer
Mechatronik = Beruf mit Mechanik, Strom und Computer`,
    rf: `
+ Eine Försterin arbeitet im primären Sektor.
+ Die meisten Menschen in Österreich arbeiten im Dienstleistungssektor.
+ Industrie stellt viele gleiche Produkte her.
+ Früher arbeiteten viel mehr Menschen in der Landwirtschaft als heute.
+ Roboter brauchen Menschen, die sie programmieren und reparieren.
- Der Friseur gehört zum primären Sektor. => Der Friseur ist eine Dienstleistung und gehört zum tertiären Sektor.
- In einem Gewerbebetrieb arbeiten immer Tausende Menschen. => Gewerbebetriebe sind meist klein.
- Neue Technik vernichtet nur Berufe. => Es entstehen auch neue Berufe.
- Im sekundären Sektor werden Haare geschnitten und Kinder unterrichtet. => Im sekundären Sektor werden Rohstoffe verarbeitet.
- Heute gibt es keine Bauern mehr. => Es gibt weniger Bauern, sie erzeugen mit Maschinen aber mehr als früher.`,
    folge: [{ t: 'Vom Baum zum Tisch', w: 'MÖBEL', s: `
Die Forstarbeiterin fällt die Buche.
Der Lkw bringt den Stamm zum Sägewerk.
Dort wird er zu Brettern geschnitten und getrocknet.
Der Tischler hobelt, leimt und schleift.
Im Geschäft wird der Tisch verkauft.` }, { t: 'So entsteht Papier', w: 'PAPIER', s: `
Holz wird zu kleinen Schnitzeln gehackt.
Die Schnitzel werden mit Wasser zu Brei gekocht.
Der Brei wird gewaschen und gebleicht.
Er fließt auf ein Sieb, das Wasser rinnt ab.
Walzen pressen und trocknen die Bahn.
Das Papier wird aufgerollt und geschnitten.` }],
    sort: [{ t: 'Welcher Sektor?', g: ['primär', 'sekundär', 'tertiär'], k: `
Bäuerin|1
Fischer|1
Forstarbeiter|1
Bergmann|1
Tischlerin|2
Bäcker|2
Maurerin|2
Fabrikarbeiter|2
Lehrerin|3
Busfahrer|3
Ärztin|3
Verkäufer|3` }, { t: 'Gewerbe oder Industrie?', g: ['Gewerbe', 'Industrie'], k: `
Schneiderei im Ort|1
Tisch nach Maß|1
drei Beschäftigte|1
viel Handarbeit|1
Fließband|2
tausend gleiche Autos am Tag|2
Schichtbetrieb mit Robotern|2
Verkauf in die ganze Welt|2` }],
    wer: `
Ich stehe um drei Uhr auf, damit du frische Semmeln hast. => Bäckerin oder Bäcker
Ich werde nie müde und schweiße die ganze Nacht. => Roboter
Ich mache aus einem Stamm viele Bretter. => Sägewerk
Ich arbeite im Wald und kenne jeden Baum. => Förster
Ich lerne im Betrieb und in der Berufsschule. => Lehrling
Ich helfe Menschen, die sich nicht selbst waschen können. => Pflegerin oder Pfleger`,
    weg: `
Bauer, Fischer, Förster, *Bankbeamter => Der Bankbeamte gehört zum tertiären Sektor.
Auto, Stahl, Papier, *Haarschnitt => Der Haarschnitt ist eine Dienstleistung und kein Produkt.
Tischler, Schlosser, Bäcker, *Taxifahrer => Der Taxifahrer erbringt eine Dienstleistung.
Holz, Erz, Weizen, *Sessel => Der Sessel ist ein fertiges Produkt, die anderen sind Rohstoffe.`,
    denk: `
Warum arbeiten heute viel weniger Menschen in der Landwirtschaft als 1950? => Traktoren und Maschinen erledigen die Arbeit. Ein Bauer kann viel mehr erzeugen, und Höfe wurden größer.
Welche Berufe kann ein Roboter schwer ersetzen? => Berufe mit Gefühl, Vertrauen und Kreativität: Pflege, Kindergarten, Friseur, Kunst, Reparatur alter Dinge
Ein handgemachter Tisch kostet mehr als einer aus der Fabrik. Warum kaufen ihn manche trotzdem? => gute Qualität, hält lange, passt genau, unterstützt Betriebe in der Region
Früher gab es Laternenanzünder und Telefonistinnen. Welche Berufe könnte es in 30 Jahren nicht mehr geben? => eigene Ideen mit Begründung, z. B. Kassierer durch Selbstbedienungskassen`,
    geheim: `
WAS GEWINNT DER ERSTE SEKTOR => Rohstoffe
WER SCHWEISST OHNE PAUSE => Roboter
WAS IST HANDEL UND SCHULE => Dienstleistung (tertiärer Sektor)`,
    daten: [{ t: 'Arbeit früher und heute', i: 'So viele von 100 Berufstätigen in Österreich (gerundet).', h: () => T(['Sektor', 'um 1950', '2025'], [['primär (Landwirtschaft)', '33', '3'], ['sekundär (Industrie, Gewerbe)', '37', '24'], ['tertiär (Dienstleistung)', '30', '73']], 'even'), q: `
Wie viele von 100 arbeiteten um 1950 in der Landwirtschaft? => 33
Welcher Sektor ist am stärksten gewachsen? => der tertiäre Sektor
Um wie viel ist er gewachsen? => um 43 von 100
Woher bekommen wir trotzdem genug Lebensmittel? => Maschinen, Dünger und bessere Sorten bringen mehr Ertrag. Vieles kommt auch aus dem Ausland.` }],
    tun: `
I | Interview über einen Beruf | Befrage eine erwachsene Person zu ihrer Arbeit und schreib die Antworten auf. => Was machen Sie an einem normalen Tag? ; Was hat sich in Ihrem Beruf verändert? ; Was muss man gut können? ; Was gefällt Ihnen am besten?
S | Mein Traumberuf | Name des Berufs; Sektor; Ausbildung; Das macht man; Das muss man können; Mit diesen Geräten arbeitet man => z. B. Mechatronikerin; sekundär; Lehre, 3,5 Jahre; Maschinen bauen und reparieren; Technik, Mathematik, Geduld; Computer, Messgeräte
Z | Produktionskette | Zeichne den Weg eines Produktes deiner Wahl vom Rohstoff bis zu dir in fünf Bildern mit Pfeilen. => richtige Reihenfolge ; bei jedem Schritt der Sektor (1, 2 oder 3)`,
    loes: 'BERUF HANDWERK FABRIK HOLZ'
  });

  UB.vu({
    id: 'vu-stadtland', title: 'Leben in der Stadt und am Land', area: 'vu-stadt', klassen: [2], img: 'MiniHoS_Unterwegs_Rucksack',
    frage: 'Graz ist im Sommer in der Nacht oft um mehrere Grad wärmer als Dobl. **Was ist in der Stadt noch alles anders?**',
    kann: ['Du kannst Stadt und Land vergleichen.', 'Du kannst die Viertel einer Großstadt und ihre Aufgaben beschreiben.', 'Du kannst Probleme von Ballungsräumen und Lösungen nennen.'],
    einstieg: 'Vier Ecken: Innenstadt, Stadtrand, Dorf, Bauernhof. Wo möchtest du mit 25 wohnen? Warum?',
    mehr: 'Stadtplan-Rallye in Graz ; Eigene Traumstadt auf Packpapier planen ; Temperatur auf Asphalt, Wiese und unter einem Baum messen',
    info: `
Was ist eine Stadt? :: Viele Menschen auf engem Raum, viele **Aufgaben**: Arbeit, Schulen, Spitäler, Verwaltung, Geschäfte, Kultur
Größen :: Großstadt ab **100 000** Einwohnern. In Österreich: Wien (2,04 Mio.), **Graz (307 000)**, Linz, Salzburg, Innsbruck, Klagenfurt
Aufbau :: **City** (Geschäfte, Büros), **Wohnviertel**, **Stadtrand** mit Einfamilienhäusern und Einkaufszentren, **Industrie- und Gewerbegebiet**, **Grünräume**
Ballungsraum :: Stadt und Umland wachsen zusammen, z. B. **Graz mit Graz-Umgebung**. Viele **Pendler**
Leben am Land :: Mehr Platz, Natur, man kennt einander. Aber: weitere Wege, weniger Busse, Ärzte und Geschäfte
Probleme der Stadt :: Verkehr, Lärm, **teure Wohnungen**, Müll, **Hitze** (Asphalt speichert Wärme), schlechte Luft (Feinstaub)
Lösungen :: Öffis, Radwege, **Bäume und begrünte Dächer**, Parks, Begegnungszonen, leistbare Wohnungen
Ökosystem Stadt :: Parks, Friedhöfe, Mauern und Dächer sind Lebensraum für **Mauersegler, Fledermäuse, Füchse, Wildbienen**`,
    satz: `
Eine Großstadt hat mehr als [100 000] Einwohner.
Die zweitgrößte Stadt Österreichs ist [Graz].
In der [City] gibt es viele Geschäfte und Büros.
Fabriken stehen im [Industriegebiet].
Wer täglich zur Arbeit in die Stadt fährt, ist ein [Pendler].
Stadt und Umland zusammen nennt man [Ballungsraum].
Am Land gibt es mehr [Platz] und Ruhe.
In der Stadt gibt es mehr Busse und [Straßenbahnen].
Asphalt und Beton speichern im Sommer die [Hitze].
Bäume geben Schatten und [kühlen] die Luft.
Ein begrüntes [Dach] hält Regenwasser zurück.
In Mauerritzen und Dachböden leben auch [Tiere].`,
    wort: `
City = Zentrum mit Geschäften und Büros
Vorort = Siedlung am Rand der Stadt
Pendler = fährt täglich zur Arbeit oder Schule
Ballungsraum = Stadt mit dicht besiedeltem Umland
Infrastruktur = Straßen, Leitungen, Schulen, Spitäler
Altbau = Haus, das vor vielen Jahrzehnten gebaut wurde
Park = grüne Erholungsfläche in der Stadt
Feinstaub = winzige Teilchen in der Luft, schlecht für die Lunge
Landflucht = Viele Menschen ziehen vom Dorf in die Stadt
Hochhaus = Gebäude mit sehr vielen Stockwerken
Hitzeinsel = Stadtteil, der im Sommer besonders heiß wird
Miete = Geld, das man monatlich für die Wohnung zahlt
Bürgermeister = leitet die Gemeinde
Gemeinde = kleinste Verwaltungseinheit in Österreich`,
    rf: `
+ In Wien leben mehr als zwei Millionen Menschen.
+ In der Stadt ist es im Sommer heißer als am Land.
+ Am Land brauchen viele Familien ein Auto.
+ In der City sind Wohnungen und Geschäfte oft teuer.
+ Auch in der Stadt leben viele Wildtiere.
- Graz ist die größte Stadt Österreichs. => Die größte Stadt ist Wien, Graz ist die zweitgrößte.
- Fabriken stehen meistens mitten in der Altstadt. => Fabriken stehen meistens am Stadtrand im Industriegebiet.
- Am Land fährt alle fünf Minuten ein Bus. => Am Land fährt der Bus viel seltener, darum brauchen viele ein Auto.
- Bäume in der Stadt sind nur Dekoration. => Bäume kühlen, geben Schatten und reinigen die Luft.
- Immer weniger Menschen leben in Städten. => Weltweit leben immer mehr Menschen in Städten, schon mehr als die Hälfte.`,
    folge: [{ t: 'Wie eine Stadt wächst', w: 'STADT', s: `
Ein Dorf entsteht an einer Flussfurt.
Es bekommt Marktrecht und eine Mauer.
Im 19. Jahrhundert kommen Fabriken und die Bahn.
Die Mauer wird abgerissen, neue Viertel entstehen.
Mit dem Auto wächst die Stadt weit ins Umland.` }],
    sort: [{ t: 'Stadt oder Land?', g: ['typisch Stadt', 'typisch Land'], k: `
Straßenbahn|1
Museum und Theater|1
Hochhaus|1
Universität|1
anonyme Nachbarn|1
Kuhweide|2
Traktor auf der Straße|2
großer Garten|2
Bus nur dreimal am Tag|2
jeder kennt jeden|2` }, { t: 'In welchem Viertel?', g: ['City', 'Wohnviertel', 'Industriegebiet'], k: `
Rathaus|1
Kaufhaus|1
Dom|1
Touristen|1
Spielplatz|2
Volksschule|2
Wohnblock|2
Bäcker ums Eck|2
Fabrik|3
Lagerhalle|3
Lkw-Rampe|3` }],
    wer: `
Ich fahre jeden Tag eine Stunde hin und eine Stunde zurück. => Pendler
Bei mir stehen Rathaus, Dom und die teuersten Geschäfte. => City
Ich bin die grüne Lunge der Stadt. => Park
Ich bin winzig, schwebe in der Luft und schade der Lunge. => Feinstaub
Ich schlafe sogar im Fliegen und brüte unter Dächern. => Mauersegler
Ich bin die Stadt mit Uhrturm und Mur. => Graz`,
    weg: `
Graz, Linz, Salzburg, *Dobl => Dobl ist eine kleine Gemeinde, die anderen sind Großstädte.
Park, Friedhof, Dachgarten, *Tiefgarage => Die Tiefgarage ist kein Grünraum.
Lärm, Stau, Hitze, *frische Waldluft => Die Waldluft ist kein Problem der Stadt.
U-Bahn, Straßenbahn, Bus, *Privatauto => Das Privatauto ist kein öffentliches Verkehrsmittel.`,
    denk: `
Warum ziehen viele Familien aus der Stadt nach Graz-Umgebung? => Garten, Ruhe, Platz, oft günstiger. Die Stadt bleibt trotzdem nahe.
Welche Folgen hat das für Straßen und Natur? => mehr Pendler und Stau, Felder werden verbaut, mehr Boden wird versiegelt
Wie könnte man einen heißen Schulhof kühler machen? => Bäume pflanzen, Asphalt aufbrechen, Wiese, Sonnensegel, helle Farben, Wasser
Viele junge Leute verlassen kleine Dörfer. Was fehlt dann im Dorf, und was könnte helfen? => Es fehlen Vereine, Schule, Geschäft. Hilfe: gute Busse, schnelles Internet, Arbeitsplätze, leistbare Wohnungen.`,
    geheim: `
WAS KUEHLT DIE STADT => Bäume, Parks, Wasser
WO STEHEN DIE FABRIKEN => im Industriegebiet am Stadtrand
WER FAEHRT TAEGLICH HIN UND HER => Pendler`,
    daten: [{ t: 'Die sechs Großstädte Österreichs', i: 'Einwohner am 1. Jänner 2026, gerundet. Quelle: Statistik Austria.', h: () => T(['Stadt', 'Einwohner', 'Bundesland'], [['Wien', '2 041 000', 'Wien'], ['Graz', '307 000', 'Steiermark'], ['Linz', '214 000', 'Oberösterreich'], ['Salzburg', '158 000', 'Salzburg'], ['Innsbruck', '133 000', 'Tirol'], ['Klagenfurt', '106 000', 'Kärnten']], 'even'), q: `
Wie viele Einwohner hat Graz? => rund 307 000
Welche Stadt liegt in Oberösterreich? => Linz
Wie viele Menschen leben in Graz und Linz zusammen? => 521 000
Etwa wie oft passt Graz in Wien? => fast 7-mal (2 041 000 : 307 000 ist etwa 6,6)` }],
    bild: [{ t: 'Modell einer Großstadt', svg: () => F.stadt(), l: ['City', 'Wohnviertel', 'Stadtrand', 'Industriegebiet', 'Park', 'Umland', 'Fluss'], f: `
Warum liegt das Industriegebiet am Rand? => mehr Platz, billiger, Lärm und Abgase stören weniger, gute Straßen und Bahn
Wo würdest du ein Krankenhaus bauen? => gut erreichbar für alle, z. B. im Wohnviertel mit Straßenbahn und Platz` }],
    tun: `
Z | Meine Traumstadt | Zeichne einen Plan deiner Stadt mit Legende: Wohnen, Arbeiten, Freizeit, Verkehr, Grün. => Legende mit Farben ; Öffis und Radwege ; kurze Wege
F | Hitze messen | Thermometer, sonniger Tag | Miss die Temperatur auf Asphalt, auf der Wiese und unter einem Baum. ; Trag die Werte in eine Tabelle ein. ; Vergleiche und erkläre. => Asphalt ist oft um 15 °C und mehr heißer als die Wiese. Unter dem Baum ist es durch Schatten und Verdunstung am kühlsten.
D | Am Land lebt es sich besser als in der Stadt. | Natur und Ruhe; mehr Platz; man hilft einander => weite Wege; weniger Angebote; ohne Auto schwierig`,
    loes: 'STADT DORF VERKEHR PARK'
  });

  UB.vu({
    id: 'vu-energie', title: 'Energie für die Zukunft', area: 'vu-stadt', klassen: [2], img: 'MiniHoS_Erklaeren_Idee-Gluehbirne',
    frage: 'Licht an, Handy laden, Tee kochen: Der Strom kommt aus der Steckdose. **Und wie kommt er da hinein?**',
    kann: ['Du kannst erneuerbare und nicht erneuerbare Energie unterscheiden.', 'Du kannst erklären, wie ein Wasserkraftwerk Strom erzeugt.', 'Du kannst Tipps zum Energiesparen geben und begründen.'],
    einstieg: 'Zehn Minuten ohne Strom: Was würde heute in der Schule alles nicht funktionieren? Liste an der Tafel.',
    mehr: 'Energiedetektive: Strommesser in der Klasse ; Solarofen aus Pizzakarton ; Kraftwerk an der Mur besichtigen',
    info: `
Nicht erneuerbar :: **Kohle, Erdöl, Erdgas**: vor Millionen Jahren entstanden, bald verbraucht. Beim Verbrennen entsteht **CO₂**. Dazu Uran für Atomkraftwerke
Erneuerbar :: **Wasser, Wind, Sonne, Biomasse, Erdwärme**. Sie gehen nicht aus und schonen das Klima.
Strom in Österreich :: Gut die **Hälfte** kommt aus **Wasserkraft**. **Sonnenstrom** wächst am schnellsten.
So entsteht Strom :: Wasser, Wind oder Dampf dreht eine **Turbine**. Sie treibt den **Generator** an. Er erzeugt Strom wie ein großer Dynamo.
Speicher :: Sonne und Wind liefern nicht immer. **Pumpspeicherkraftwerke** und Batterien helfen aus.
Zwentendorf :: **1978** stimmten die Österreicher gegen das fertige **Atomkraftwerk**. Es ging nie in Betrieb.
Nachteile gibt es überall :: Wasserkraft verändert Flüsse, Windräder das Landschaftsbild, Solaranlagen brauchen Platz.
Energie sparen :: Am meisten bringt weniger **Heizen** und weniger **Autofahren**. Dazu Geräte ganz ausschalten, LED, Deckel auf den Topf`,
    satz: `
Kohle, Erdöl und Erdgas sind [nicht] erneuerbar.
Beim Verbrennen entsteht das Gas [CO₂].
Wind, Wasser und Sonne sind [erneuerbare] Energien.
Der meiste Strom in Österreich kommt aus [Wasserkraft].
Das fließende Wasser dreht eine [Turbine].
Der [Generator] erzeugt den Strom.
Mit Solarzellen macht man Strom aus [Sonnenlicht].
Holz und Pflanzenreste nennt man [Biomasse].
Das Atomkraftwerk [Zwentendorf] ging nie in Betrieb.
Die meiste Energie im Haushalt braucht man zum [Heizen].
Geräte im Standby brauchen auch [Strom].
Mit einem [Deckel] auf dem Topf kocht das Wasser schneller.`,
    wort: `
Turbine = Rad, das von Wasser, Wind oder Dampf gedreht wird
Generator = wandelt Bewegung in Strom um
Kohle = schwarzer Brennstoff aus uralten Pflanzen
Erdgas = Brennstoff, mit dem viele Häuser geheizt werden
Biomasse = Holz, Mist und Pflanzenreste als Brennstoff
Windrad = macht aus bewegter Luft Strom
Solarzelle = macht aus Licht Strom
Stausee = großer Wasserspeicher hinter einer Mauer
Batterie = Speicher für Strom
Wärmepumpe = holt Heizenergie aus Luft oder Boden
Dämmung = hält die Wärme im Haus
Standby = Gerät ist nicht ganz ausgeschaltet
Dynamo = kleiner Stromerzeuger am Fahrrad
Zwentendorf = Ort des nie eingeschalteten Atomkraftwerks`,
    rf: `
+ Wasser und Wind sind erneuerbare Energien.
+ In Österreich läuft kein Atomkraftwerk.
+ Eine LED braucht viel weniger Strom als eine alte Glühbirne.
+ Solarzellen liefern auch bei Wolken etwas Strom.
+ Erdöl entstand vor Millionen Jahren.
- Strom wird in der Steckdose erzeugt. => Strom wird in Kraftwerken erzeugt und durch Leitungen verteilt.
- Erdgas ist eine erneuerbare Energie. => Erdgas ist nicht erneuerbar.
- Der meiste Strom in Österreich kommt aus Kohle. => Der meiste Strom kommt aus Wasserkraft.
- Am meisten Energie spart man, wenn man das Handy nicht lädt. => Viel mehr spart man beim Heizen, beim Warmwasser und beim Autofahren.
- Windräder liefern jeden Tag gleich viel Strom. => Windräder liefern nur Strom, wenn Wind weht.`,
    folge: [{ t: 'Vom Regen zur Lampe', w: 'STAUSEE', s: `
Regen und Schmelzwasser füllen den Speicher.
Das Wasser schießt durch ein Rohr ins Tal.
Es dreht die Turbine.
Die Turbine treibt den Generator an.
Der Strom fließt durch Hochspannungsleitungen.
Ein Transformator macht ihn für das Haus passend.
Du drückst den Schalter, die Lampe leuchtet.` }],
    sort: [{ t: 'Erneuerbar oder nicht?', g: ['erneuerbar', 'nicht erneuerbar'], k: `
Wind|1
Sonne|1
Wasser|1
Holz und Biogas|1
Erdwärme|1
Kohle|2
Erdöl|2
Erdgas|2
Uran|2` }, { t: 'Spart es Energie?', g: ['spart Energie', 'verschwendet Energie'], k: `
kurz und kräftig lüften|1
Pullover statt 24 Grad|1
Deckel auf den Topf|1
mit dem Rad fahren|1
Geräte ganz ausschalten|1
Fenster dauernd gekippt|2
Licht in leeren Räumen|2
Vollbad jeden Tag|2
Fernseher läuft nebenbei|2` }],
    wer: `
Ich drehe mich hoch oben und liebe stürmische Tage. => Windrad
Ich bin schwarz und war einmal ein Wald. => Kohle
Ich liege am Dach und arbeite nur am Tag. => Solarzelle
Ich wurde gebaut, aber nie eingeschaltet. => Atomkraftwerk Zwentendorf
Ich mache aus Bewegung Strom. => Generator
Ich leuchte hell und brauche ganz wenig Strom. => LED-Lampe`,
    weg: `
Sonne, Wind, Wasser, *Erdöl => Erdöl ist nicht erneuerbar.
Kohle, Erdgas, Benzin, *Biogas => Biogas entsteht aus Mist und Pflanzenresten und ist erneuerbar.
Turbine, Generator, Stromleitung, *Kühlschrank => Der Kühlschrank verbraucht Strom, die anderen erzeugen oder leiten ihn.
LED, Dämmung, Fahrrad, *Heizschwammerl => Das Heizschwammerl verschwendet Energie im Freien.`,
    denk: `
Warum ist Österreich gut für Wasserkraft geeignet? => viele Berge, viel Regen und Schnee, große Flüsse mit Gefälle
Was machen wir, wenn im Winter wenig Sonne scheint und kein Wind weht? => Speicherkraftwerke, Batterien, Biomasse, Strom aus anderen Ländern, sparsam sein
Eine Gemeinde will ein Windrad bauen. Was sagen Befürworter und Gegner? => Dafür: sauberer Strom, Einnahmen, unabhängig. Dagegen: Aussicht, Geräusche, Gefahr für Vögel.
Warum zählt Energiesparen zu den besten „Energiequellen“? => Energie, die man nicht braucht, muss man nicht erzeugen. Das kostet nichts und schadet niemandem.`,
    geheim: `
WAS ERZEUGT DEN STROM => der Generator
WAS GEHT NIE AUS => z. B. Sonne, Wind, Wasser
WOFUER BRAUCHT MAN AM MEISTEN => fürs Heizen`,
    daten: [{ t: 'Woher kam Österreichs Strom 2025?', i: 'Von 100 Teilen des erzeugten Stroms, gerundet.', h: () => F.saeulen({ d: [['Wasser', 52], ['Wärmekraft|(Gas, Holz, Müll)', 23], ['Sonne', 13], ['Wind', 12]], max: 60, step: 10, val: true, y: 'von 100' }), q: `
Woraus kam der meiste Strom? => aus Wasserkraft
Wie viele Teile kamen aus Sonne und Wind zusammen? => 25
Wie viele Teile kamen aus Wasser, Sonne und Wind zusammen? => 77
2025 regnete es wenig. Was bedeutete das für den Strom? => Die Flüsse hatten weniger Wasser. Es gab weniger Wasserkraft, und Gaskraftwerke mussten mehr liefern.` }],
    bild: [{ t: 'Ein Wasserkraftwerk', svg: () => F.wasserkraft(), l: ['Stausee', 'Staumauer', 'Druckrohr', 'Turbine', 'Generator', 'Stromleitung'], f: `
Welcher Teil dreht sich durch das Wasser? => die Turbine
Welcher Teil macht aus der Drehung Strom? => der Generator` }],
    tun: `
F | Schwarz oder weiß? | 2 gleiche Gläser, schwarzes und weißes Papier, Wasser, Thermometer, Sonne oder Lampe | Wickle ein Glas in schwarzes, eines in weißes Papier. ; Füll gleich viel Wasser ein und stell sie in die Sonne. ; Miss nach 30 Minuten. => Im schwarzen Glas ist das Wasser wärmer. Dunkle Flächen nehmen mehr Wärme auf. Darum sind Sonnenkollektoren schwarz.
S | Energiedetektiv zu Hause | So heizen wir; Geräte im Standby; Lampen: LED ja oder nein; Fahrten mit dem Auto pro Woche; Hier verlieren wir Wärme; Drei Vorsätze => eigene Beobachtung, zum Beispiel: Wärmepumpe; Fernseher, Drucker; ja; 12; alte Kellertür; Geräte ausstecken, kürzer duschen, öfter Rad fahren
Z | Das Haus der Zukunft | Zeichne ein Haus, das mehr Energie erzeugt, als es braucht. Beschrifte fünf Ideen. => Solarzellen, Dämmung, Wärmepumpe, Batterie, große Fenster nach Süden`,
    loes: 'STROM WIND SONNE WASSER'
  });
})();
