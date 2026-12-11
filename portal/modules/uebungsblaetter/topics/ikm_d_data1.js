/* iKM PLUS Deutsch – Texte Stufe 1 (Sachtexte) und Stufe 2 (Erzähltexte). Alle Texte eigens für diese Blätter geschrieben.
   Aufgaben: ['mc', SK, Frage, richtig, falsch, falsch, falsch] · ['tf', SK, Auftrag, [[Aussage, true|false] × 4]]
   ['open', SK, Frage, Musterlösung, Zeilen] · ['order', SK, Auftrag, [richtige Reihenfolge], Spaltenkopf] · ['match', SK, Auftrag, [[links, rechts] …], übrig, [Kopf links, Kopf rechts]] */
(function () {
  const D = UB.IKMD = UB.IKMD || [];
  const TF = 'Kreuze bei jeder Aussage an, ob sie laut Text richtig oder falsch ist.';
  D.push(
    // ================================================================== Stufe 1: Sachtexte
    { k: 'sach', t: 'Der Mauersegler – ein Leben in der Luft', src: 'Sachtext',
      p: ['Wenn im Mai schrille Rufe über den Dächern zu hören sind, sind die Mauersegler aus Afrika zurück. Die Vögel mit den sichelförmigen Flügeln sehen ähnlich aus wie Schwalben, sind aber nicht mit ihnen verwandt. Mauersegler sind wahre Flugkünstler: Sie verbringen fast ihr ganzes Leben in der Luft.',
        'In der Luft fressen sie, trinken sie und sammeln sogar Material für ihr Nest. Mit offenem Schnabel fangen sie Mücken, Fliegen und kleine Spinnen, die vom Wind nach oben getragen werden. Forscherinnen und Forscher haben herausgefunden, dass manche Mauersegler bis zu zehn Monate am Stück fliegen, ohne ein einziges Mal zu landen. Sie schlafen sogar im Flug.',
        'Landen müssen Mauersegler nur zum Brüten. Ihre Beine sind sehr kurz, deshalb können sie vom flachen Boden kaum starten. Ihre Nester bauen sie in Spalten und Löchern hoch oben an Gebäuden, zum Beispiel unter Dachziegeln oder in Kirchtürmen. Von dort lassen sie sich einfach fallen und fliegen los.',
        'Werden alte Häuser renoviert, verschwinden oft diese Nistplätze. Viele Gemeinden hängen deshalb spezielle Nistkästen auf. Schon Ende Juli oder im August machen sich die Mauersegler wieder auf den langen Weg nach Afrika.'],
      items: [
        ['mc', 1, 'Wann kommen die Mauersegler aus Afrika zurück?', 'im Mai', 'im März', 'im August', 'im Winter'],
        ['mc', 1, 'Wovon ernähren sich Mauersegler?', 'von kleinen Insekten und Spinnen in der Luft', 'von Samen und Körnern', 'von Würmern am Boden', 'von kleinen Fischen'],
        ['tf', 2, TF, [['Mauersegler sind eng mit Schwalben verwandt.', false], ['Ein Mauersegler kann monatelang fliegen, ohne zu landen.', true], ['Mauersegler starten am liebsten von einer Wiese aus.', false], ['Bei Renovierungen gehen oft Nistplätze verloren.', true]]],
        ['mc', 2, 'Warum bauen Mauersegler ihre Nester hoch oben an Gebäuden?', 'Von dort können sie losfliegen, weil sie vom Boden kaum starten können.', 'Dort ist es im Sommer kühler.', 'Dort oben gibt es die meisten Insekten.', 'Sie wollen in der Nähe von Menschen sein.'],
        ['mc', 3, 'Worum geht es in diesem Text hauptsächlich?', 'um einen Vogel, der fast immer in der Luft ist', 'um den Unterschied zwischen Schwalben und Mauerseglern', 'um die Renovierung von alten Häusern', 'um die Vogelwelt in Afrika'],
        ['match', 3, 'Welche Überschrift passt zu welchem Absatz? Schreib den Buchstaben dazu. Eine Überschrift bleibt übrig.', [['Absatz 1', 'Die Flugkünstler sind zurück'], ['Absatz 2', 'Alles passiert im Flug'], ['Absatz 3', 'Nester hoch oben'], ['Absatz 4', 'Hilfe für die Mauersegler']], 'Mauersegler als Haustiere', ['Absatz', 'Buchstabe']],
        ['open', 4, 'Viele Gemeinden hängen Nistkästen für Mauersegler auf. Ist das sinnvoll? Begründe mit dem Text.', 'Ja: Bei Renovierungen verschwinden die Nistplätze in Spalten und unter Dächern (Absatz 4). Mauersegler können nur hoch oben brüten, weil sie vom Boden kaum starten können (Absatz 3). Nistkästen ersetzen die verlorenen Plätze.', 3]
      ] },
    { k: 'sach', t: 'Lawinen – Gefahr im Schnee', src: 'Sachtext',
      p: ['Jeden Winter gehen in den Alpen tausende Lawinen ab. Eine Lawine ist eine große Menge Schnee, die sich plötzlich löst und einen Hang hinunterrutscht. Sie kann so schnell werden wie ein Auto auf der Autobahn und reißt alles mit, was ihr im Weg steht.',
        'Besonders gefährlich wird es, wenn viel Neuschnee fällt oder starker Wind den Schnee zusammenweht. Dann liegt eine lockere Schicht auf einer harten, alten Schneedecke, und die Schichten halten schlecht zusammen. Auch wenn es schnell wärmer wird, wird der Schnee schwer und nass und kann ins Rutschen kommen.',
        'Damit man die Gefahr einschätzen kann, gibt es den Lawinenwarndienst. Er teilt die Gefahr in fünf Stufen ein: Stufe 1 bedeutet „gering“, Stufe 5 „sehr groß“. Viele Unfälle passieren schon bei Stufe 3 („erheblich“), weil manche Menschen die Gefahr dann noch unterschätzen. Meist werden Lawinen, bei denen Menschen verunglücken, von den Betroffenen selbst ausgelöst.',
        'Wer abseits der Pisten unterwegs ist, braucht deshalb eine Notfallausrüstung: ein Lawinenverschüttetensuchgerät, eine Schaufel und eine Sonde. Noch wichtiger ist aber, sich vorher über den Lawinenlagebericht zu informieren – und im Zweifel umzukehren.'],
      items: [
        ['mc', 1, 'In wie viele Stufen teilt der Lawinenwarndienst die Gefahr ein?', 'in fünf Stufen', 'in drei Stufen', 'in vier Stufen', 'in zehn Stufen'],
        ['mc', 1, 'Was bedeutet Gefahrenstufe 3?', 'erheblich', 'gering', 'sehr groß', 'keine Gefahr'],
        ['tf', 2, TF, [['Viel Neuschnee kann die Lawinengefahr erhöhen.', true], ['Bei Stufe 3 ist die Gefahr so klein, dass nichts passieren kann.', false], ['Die meisten Lawinen mit Verunglückten werden von den Betroffenen selbst ausgelöst.', true], ['Wer eine Notfallausrüstung hat, muss den Lawinenlagebericht nicht lesen.', false]]],
        ['mc', 2, 'Warum passieren viele Unfälle schon bei Stufe 3?', 'Manche Menschen unterschätzen die Gefahr noch.', 'Bei Stufe 3 sind alle Pisten gesperrt.', 'Bei Stufe 3 funktionieren die Suchgeräte nicht.', 'Bei Stufe 3 fällt immer Neuschnee.'],
        ['mc', 3, 'Welche Absicht hat dieser Text vor allem?', 'Er informiert über Lawinen und warnt vor Gefahren.', 'Er erzählt von einem Lawinenunglück.', 'Er wirbt für einen Skiurlaub.', 'Er beschreibt, wie man eine Schaufel benutzt.'],
        ['order', 3, 'In welcher Reihenfolge kommen diese Inhalte im Text vor? Nummeriere von 1 bis 4.', ['Was eine Lawine ist', 'Wann der Schnee ins Rutschen kommt', 'Wie die Gefahr eingeteilt wird', 'Was man abseits der Pisten braucht'], 'Inhalt'],
        ['open', 4, 'Der Text endet mit dem Rat, „im Zweifel umzukehren“. Warum ist dieser Rat wichtig? Begründe mit dem Text.', 'Lawinen mit Verunglückten werden meist von den Menschen selbst ausgelöst (Absatz 3). Auch mit Notfallausrüstung ist eine Verschüttung lebensgefährlich. Wer umkehrt, bringt sich gar nicht erst in Gefahr.', 3]
      ] },
    { k: 'sach', t: 'Der Biber – ein Baumeister kehrt zurück', src: 'Sachtext',
      p: ['Der Biber ist das größte Nagetier Europas. Er kann über einen Meter lang und bis zu 30 Kilogramm schwer werden. Mit seinem breiten, flachen Schwanz, der Kelle, steuert er beim Schwimmen. Bei Gefahr schlägt er damit laut auf das Wasser und warnt so seine Familie.',
        'Im 19. Jahrhundert wurde der Biber in Österreich ausgerottet. Man jagte ihn wegen seines dichten Fells und seines Fleisches. Erst ab den 1970er-Jahren wurden in den Donauauen wieder Biber ausgesetzt. Heute leben in Österreich wieder mehrere tausend Tiere.',
        'Biber sind echte Baumeister. Mit ihren starken Nagezähnen fällen sie Bäume und bauen daraus Dämme. So stauen sie Bäche zu kleinen Teichen auf. Der Eingang zu ihrer Burg liegt unter Wasser, damit Feinde nicht hineinkommen. Die Zähne wachsen ein Leben lang nach; auf der Vorderseite sind sie orange, weil sie Eisen enthalten.',
        'Nicht alle freuen sich über die Rückkehr. Manchmal setzen Biber Felder unter Wasser oder fällen Obstbäume. Für die Natur sind ihre Teiche aber ein Gewinn: Dort finden Fische, Frösche, Libellen und viele Vögel einen Lebensraum.'],
      items: [
        ['mc', 1, 'Wie heißt der breite Schwanz des Bibers?', 'Kelle', 'Flosse', 'Ruder', 'Schaufel'],
        ['mc', 1, 'Warum wurde der Biber früher gejagt?', 'wegen seines Fells und seines Fleisches', 'weil er Felder überflutete', 'weil er Fische fraß', 'weil er Krankheiten übertrug'],
        ['tf', 2, TF, [['In Österreich leben heute wieder Biber.', true], ['Der Eingang zur Biberburg liegt über dem Wasser.', false], ['Die Zähne des Bibers werden mit dem Alter immer kürzer.', false], ['Von den Biberteichen profitieren auch andere Tiere.', true]]],
        ['mc', 2, 'Warum liegt der Eingang zur Biberburg unter Wasser?', 'damit Feinde nicht hineinkommen', 'damit es drinnen warm bleibt', 'damit der Biber leichter Bäume fällen kann', 'damit Fische hineinschwimmen können'],
        ['mc', 3, 'Wie ist der Text aufgebaut?', 'Aussehen – Geschichte in Österreich – Lebensweise – Folgen der Rückkehr', 'Geschichte – Rezepte – Jagd – Aussehen', 'Lebensweise – Ausrottung – Zoo – Aussehen', 'Folgen der Rückkehr – Aussehen – Nahrung – Feinde'],
        ['mc', 3, 'Welche andere Überschrift passt auch gut zum ganzen Text?', 'Zurück in Österreich: der Biber und seine Bauwerke', 'Wie man einen Damm baut', 'Die Fische der Donau', 'Der Biber als Haustier'],
        ['open', 4, 'Ein Bauer sagt: „Der Biber soll wieder verschwinden.“ Nenne einen Grund aus dem Text, der für seine Meinung spricht, und einen, der dagegen spricht.', 'Dafür: Biber setzen Felder unter Wasser und fällen Obstbäume (Absatz 4). Dagegen: Die Biberteiche sind Lebensraum für Fische, Frösche, Libellen und Vögel; außerdem war der Biber in Österreich schon einmal ausgerottet.', 3]
      ] },
    { k: 'sach', t: 'Der Grazer Uhrturm', src: 'Sachtext',
      p: ['Der Uhrturm auf dem Grazer Schloßberg ist das bekannteste Wahrzeichen der Stadt. Man sieht ihn schon von weitem, und fast jedes Foto von Graz zeigt ihn. Der Schloßberg ist ein Hügel mitten in der Stadt. Man kann über Stiegen hinaufgehen oder mit der Schloßbergbahn und einem Lift fahren.',
        'Früher stand auf dem Schloßberg eine große Festung. Im Jahr 1809 besetzten Truppen Napoleons die Stadt. Die Festung selbst wurde nicht erobert, trotzdem musste sie nach einem Friedensvertrag gesprengt werden. Die Grazer Bürgerinnen und Bürger zahlten aber viel Geld, damit der Uhrturm und der Glockenturm stehen bleiben durften.',
        'Das Ziffernblatt hat eine Besonderheit: Der große Zeiger zeigt die Stunden, der kleine die Minuten – also genau umgekehrt wie bei den meisten Uhren. Früher hatte die Uhr nur einen Zeiger für die Stunden. Er sollte von weitem gut zu sehen sein und wurde deshalb groß gemacht. Der Minutenzeiger kam erst später dazu.',
        'Heute ist der Uhrturm vor allem ein Treffpunkt und ein Ausflugsziel. Von der Aussichtsterrasse blickt man über die Dächer der Altstadt bis zu den Bergen rund um Graz.'],
      items: [
        ['mc', 1, 'Wo steht der Uhrturm?', 'auf dem Schloßberg in Graz', 'auf dem Hauptplatz in Graz', 'neben einer Kirche in Wien', 'an der Mur'],
        ['mc', 1, 'Was zeigt der große Zeiger des Uhrturms?', 'die Stunden', 'die Minuten', 'die Sekunden', 'das Datum'],
        ['tf', 2, TF, [['Die Festung auf dem Schloßberg wurde 1809 von Napoleons Truppen erobert.', false], ['Ohne das Geld der Bürgerinnen und Bürger gäbe es den Uhrturm heute wahrscheinlich nicht mehr.', true], ['Der Minutenzeiger ist älter als der Stundenzeiger.', false], ['Man kann den Schloßberg nur zu Fuß erreichen.', false]]],
        ['mc', 2, 'Warum ist der Stundenzeiger so groß?', 'Früher gab es nur diesen Zeiger, und er sollte von weitem zu sehen sein.', 'Weil die Stunden wichtiger sind als die Minuten.', 'Weil Napoleon es so wollte.', 'Weil die Uhr sonst nicht funktioniert.'],
        ['order', 3, 'In welcher Reihenfolge ist das passiert? Nummeriere von 1 bis 4.', ['Auf dem Schloßberg steht eine große Festung.', 'Truppen Napoleons besetzen Graz.', 'Die Festung wird gesprengt.', 'Der Uhrturm ist ein beliebtes Ausflugsziel.']],
        ['mc', 3, 'Wozu wurde der Text vor allem geschrieben?', 'um über ein Wahrzeichen und seine Geschichte zu informieren', 'um für einen Urlaub in Graz zu werben', 'um zu erklären, wie eine Uhr funktioniert', 'um von einem Schulausflug zu erzählen'],
        ['open', 4, 'Die Bürgerinnen und Bürger zahlten viel Geld, damit der Uhrturm stehen bleibt. Warum könnte ihnen der Turm so wichtig gewesen sein? Begründe.', 'Zum Beispiel: Die Uhr zeigte allen Menschen in der Stadt die Zeit an (der große Stundenzeiger war von weitem zu sehen); der Turm war schon damals ein Zeichen der Stadt. Die Begründung sollte sich auf den Text beziehen.', 3]
      ] },
    { k: 'sach', t: 'Energydrinks – mehr als nur Limo?', src: 'Sachtext',
      p: ['Energydrinks sind bei vielen Jugendlichen beliebt. Sie versprechen, wach und fit zu machen – vor Prüfungen, beim Sport oder beim Zocken. Doch was steckt eigentlich in den bunten Dosen?',
        'Der wichtigste Wirkstoff ist Koffein. Eine Dose mit 250 Millilitern enthält etwa 80 Milligramm davon – so viel wie eine Tasse Kaffee. Dazu kommt sehr viel Zucker: In einer Dose stecken rund 27 Gramm, das sind etwa neun Stück Würfelzucker.',
        'Für Kinder und Jugendliche kann das zu viel sein. Fachleute empfehlen, pro Tag höchstens 3 Milligramm Koffein pro Kilogramm Körpergewicht zu sich zu nehmen. Für ein Kind mit 40 Kilogramm sind das 120 Milligramm – schon eineinhalb Dosen reichen dafür. Zu viel Koffein kann Herzklopfen, Nervosität und Schlafprobleme auslösen.',
        'Besonders riskant ist es, beim Sport Energydrinks statt Wasser zu trinken. Der Körper verliert beim Sport viel Flüssigkeit, und das Koffein kann das Herz zusätzlich belasten. Deshalb steht auf den Dosen der Hinweis, dass sie für Kinder nicht empfohlen sind.'],
      items: [
        ['mc', 1, 'Wie viel Koffein enthält eine Dose mit 250 Millilitern ungefähr?', '80 Milligramm', '27 Milligramm', '250 Milligramm', '3 Milligramm'],
        ['mc', 1, 'Wie viel Zucker steckt ungefähr in einer Dose?', 'etwa neun Stück Würfelzucker', 'etwa drei Stück Würfelzucker', 'etwa ein Teelöffel', 'gar kein Zucker'],
        ['tf', 2, TF, [['Eine Dose enthält etwa so viel Koffein wie eine Tasse Kaffee.', true], ['Für ein Kind mit 40 Kilogramm sind zwei Dosen am Tag unbedenklich.', false], ['Zu viel Koffein kann den Schlaf stören.', true], ['Beim Sport sind Energydrinks ein guter Ersatz für Wasser.', false]]],
        ['mc', 2, 'Wie viel Koffein ist laut Empfehlung für eine Person mit 50 Kilogramm pro Tag höchstens in Ordnung?', '150 Milligramm', '50 Milligramm', '80 Milligramm', '250 Milligramm'],
        ['mc', 3, 'Welche Absicht hat der Text?', 'Er informiert über Inhaltsstoffe und Risiken von Energydrinks.', 'Er wirbt für eine neue Energydrink-Marke.', 'Er erzählt von einem Jugendlichen, der krank wurde.', 'Er erklärt, wie man Energydrinks selbst macht.'],
        ['mc', 3, 'Am Ende von Absatz 1 steht eine Frage. Wo wird sie beantwortet?', 'in den Absätzen 2 bis 4', 'gar nicht', 'nur im letzten Satz des Textes', 'in der Überschrift'],
        ['open', 4, 'Sollte der Verkauf von Energydrinks an Kinder unter 14 Jahren verboten werden? Begründe deine Meinung mit mindestens einer Information aus dem Text.', 'Eigene Meinung. Dafür spricht z. B.: Schon eineinhalb Dosen überschreiten die Empfehlung; Koffein kann Herzklopfen und Schlafprobleme auslösen. Dagegen z. B.: Der Hinweis auf der Dose reicht, Eltern sollen entscheiden. Es zählt eine Begründung mit Bezug auf den Text.', 3]
      ] },
    { k: 'sach', t: 'Spinnen – unheimlich nützlich', src: 'Sachtext',
      p: ['Viele Menschen ekeln sich vor Spinnen. Dabei sind die achtbeinigen Tiere sehr nützlich. Spinnen sind übrigens keine Insekten: Insekten haben sechs Beine, Spinnen acht. Außerdem besteht ihr Körper nur aus zwei Teilen, dem Vorderkörper und dem Hinterleib.',
        'Die meisten Spinnen jagen mit einem Netz. Dafür stellen sie Spinnenseide her, die aus Drüsen am Hinterleib kommt. Ein Faden ist dünner als ein Haar, aber im Verhältnis zu seiner Dicke stärker als Stahl. Fliegt ein Insekt ins Netz, spürt die Spinne die Erschütterung und eilt herbei.',
        'Spinnen fressen jedes Jahr riesige Mengen an Fliegen, Mücken und Blattläusen. Ohne sie gäbe es viel mehr dieser lästigen Insekten. In Gärten und auf Feldern sind Spinnen deshalb wichtige Helfer.',
        'In Österreich gibt es rund 1000 Spinnenarten. Für Menschen sind fast alle harmlos, weil ihre Kieferklauen unsere Haut gar nicht durchdringen können. Wer eine Spinne in der Wohnung findet, muss sie also nicht töten: Ein Glas und ein Blatt Papier genügen, um sie nach draußen zu tragen.'],
      items: [
        ['mc', 1, 'Wie viele Beine hat eine Spinne?', 'acht', 'sechs', 'zehn', 'vier'],
        ['mc', 1, 'Woher kommt die Spinnenseide?', 'aus Drüsen am Hinterleib', 'aus dem Maul', 'aus den Beinen', 'von Pflanzen'],
        ['tf', 2, TF, [['Spinnen gehören zu den Insekten.', false], ['Ein Spinnenfaden ist im Verhältnis zu seiner Dicke stärker als Stahl.', true], ['Die Spinne merkt an der Erschütterung, dass etwas im Netz hängt.', true], ['In Österreich sind viele Spinnenarten für Menschen gefährlich.', false]]],
        ['mc', 2, 'Warum sind Spinnen in Gärten wichtige Helfer?', 'Sie fressen viele Blattläuse und andere Insekten.', 'Sie bestäuben die Blüten.', 'Sie lockern den Boden auf.', 'Sie vertreiben Vögel.'],
        ['match', 3, 'Welche Überschrift passt zu welchem Absatz? Schreib den Buchstaben dazu. Eine Überschrift bleibt übrig.', [['Absatz 1', 'Keine Insekten'], ['Absatz 2', 'Fallen aus Seide'], ['Absatz 3', 'Natürliche Schädlingsbekämpfer'], ['Absatz 4', 'Harmlose Mitbewohner']], 'Gefährliche Giftspinnen', ['Absatz', 'Buchstabe']],
        ['mc', 3, 'Was will der Text bei den Leserinnen und Lesern vor allem erreichen?', 'dass sie Spinnen weniger fürchten und sie nicht töten', 'dass sie Spinnen als Haustiere halten', 'dass sie Spinnennetze entfernen', 'dass sie alle Spinnenarten bestimmen können'],
        ['open', 4, 'Passt die Überschrift „Spinnen – unheimlich nützlich“ zum Text? Begründe.', 'Ja: „unheimlich“ erinnert an die Angst und den Ekel vieler Menschen (Absatz 1), „nützlich“ an die vielen Insekten, die Spinnen fressen (Absatz 3). Gleichzeitig bedeutet „unheimlich nützlich“ auch „sehr nützlich“ – ein Wortspiel.', 3]
      ] },

    // ================================================================== Stufe 2: Erzähltexte
    { k: 'erz', t: 'Der Zettel im Spind', src: 'Erzähltext',
      p: ['Als Jonas am Montag seinen Spind öffnete, fiel ein zusammengefalteter Zettel heraus. Er hob ihn auf und las: „Ich weiß, was du am Freitag gemacht hast.“ Keine Unterschrift. Jonas spürte, wie ihm heiß wurde.',
        'Am Freitag hatte er die Chorprobe geschwänzt. Frau Lindner hatte er erzählt, er habe Bauchweh. In Wirklichkeit war er hinter der Turnhalle gewesen – dort, wo seit Tagen eine magere graue Katze herumstrich. Er hatte ihr den Rest seiner Wurstsemmel gebracht und war fast eine Stunde bei ihr geblieben.',
        'Den ganzen Vormittag konnte er sich nicht konzentrieren. Wer hatte ihn gesehen? Lukas und Ben vielleicht, die sich über alles lustig machten? In der großen Pause ging er zu ihnen. „War das euer Zettel?“, fragte er. Die beiden sahen ihn verständnislos an. „Welcher Zettel?“',
        'Nach der letzten Stunde wartete Mira beim Ausgang auf ihn. Sie war erst seit zwei Wochen in der Klasse und hatte noch kaum mit jemandem geredet. „Der Zettel war von mir“, sagte sie leise. „Ich wohne gleich hinter der Turnhalle und hab dich mit der Katze gesehen. Ich wollte fragen, ob ich mitkommen darf. Ich hab Katzenfutter gekauft.“ Sie zog eine Dose aus ihrem Rucksack.',
        'Jonas musste lachen, so erleichtert war er. „Du hättest auch einfach fragen können.“ Mira wurde rot. „Ich weiß. Aber ich hab mich nicht getraut.“ Am nächsten Tag entschuldigte sich Jonas bei Frau Lindner für die Ausrede. Und nach der Schule gingen zwei zur Turnhalle.'],
      items: [
        ['mc', 1, 'Wo findet Jonas den Zettel?', 'in seinem Spind', 'in seiner Schultasche', 'auf seinem Tisch', 'hinter der Turnhalle'],
        ['mc', 1, 'Welche Ausrede hatte Jonas Frau Lindner erzählt?', 'Er habe Bauchweh.', 'Er müsse zum Zahnarzt.', 'Er habe den Bus verpasst.', 'Er habe die Probe vergessen.'],
        ['tf', 2, TF, [['Jonas hat am Freitag etwas gestohlen.', false], ['Lukas und Ben haben den Zettel geschrieben.', false], ['Mira ist erst seit kurzem in der Klasse.', true], ['Am Ende ist Jonas froh, dass der Zettel von Mira war.', true]]],
        ['mc', 2, 'Warum hat Mira einen Zettel geschrieben, statt Jonas direkt zu fragen?', 'Sie hat sich nicht getraut, ihn anzusprechen.', 'Sie wollte Jonas erpressen.', 'Sie wollte ihn bei Frau Lindner verraten.', 'Sie hatte keine Zeit zum Reden.'],
        ['order', 3, 'In welcher Reihenfolge passiert das in der Geschichte? Nummeriere von 1 bis 4.', ['Jonas findet den Zettel.', 'Jonas fragt Lukas und Ben.', 'Mira wartet beim Ausgang auf Jonas.', 'Jonas entschuldigt sich bei Frau Lindner.']],
        ['mc', 3, 'Wie verändern sich Jonas’ Gefühle im Lauf der Geschichte?', 'von Angst zu Erleichterung', 'von Freude zu Wut', 'von Langeweile zu Angst', 'von Ärger zu Traurigkeit'],
        ['open', 4, 'Die Geschichte endet mit dem Satz: „Und nach der Schule gingen zwei zur Turnhalle.“ Was sagt dieser Satz über Jonas und Mira aus? Begründe.', 'Jonas und Mira kümmern sich jetzt gemeinsam um die Katze. Der Satz deutet an, dass eine Freundschaft beginnt: Mira, die noch kaum mit jemandem geredet hat, ist nicht mehr allein – und Jonas auch nicht.', 3]
      ] },
    { k: 'erz', t: 'Stromausfall', src: 'Erzähltext',
      p: ['Es war Dienstagabend, draußen tobte ein Gewitter. Lena lag auf ihrem Bett und schaute Videos, als es plötzlich dunkel wurde. Das WLAN war weg, der Kühlschrank in der Küche verstummte. Nur ihr Handy leuchtete noch: acht Prozent Akku.',
        '„Stromausfall!“, rief ihr kleiner Bruder Felix begeistert aus dem Wohnzimmer. Lena fand das gar nicht lustig. Papa kramte im Kasten unter der Spüle und holte drei Kerzen und eine Taschenlampe hervor. „Das kann dauern“, sagte er. „Das ganze Viertel ist dunkel.“',
        'Weil es nichts anderes zu tun gab, setzten sich alle an den Küchentisch. Mama holte ein altes Kartenspiel. Lena spielte zuerst nur mit, um nicht allein im Dunkeln zu sitzen. Aber dann erzählte Papa, wie er als Jugendlicher bei einem Schikurs eine ganze Nacht in einem Bus festgesteckt war, weil die Straße verschneit war. Lena hatte die Geschichte noch nie gehört. Sie lachte so sehr, dass sie fast vom Sessel fiel.',
        'Nach zwei Stunden ging das Licht wieder an. Der Kühlschrank brummte, der Router blinkte. Felix sprang auf, um den Fernseher einzuschalten. „Noch eine Runde?“, fragte Lena und mischte die Karten. Ihr Handy lag längst leer auf dem Bett. Sie hatte es nicht vermisst.'],
      items: [
        ['mc', 1, 'Was macht Lena, als der Strom ausfällt?', 'Sie schaut auf ihrem Bett Videos.', 'Sie macht Hausübung.', 'Sie spielt Karten.', 'Sie hilft in der Küche.'],
        ['mc', 1, 'Wie lange dauert der Stromausfall?', 'etwa zwei Stunden', 'etwa zehn Minuten', 'die ganze Nacht', 'einen ganzen Tag'],
        ['tf', 2, TF, [['Felix freut sich über den Stromausfall.', true], ['Nur in Lenas Wohnung gibt es keinen Strom.', false], ['Lena kannte Papas Geschichte vom Schikurs schon.', false], ['Am Ende möchte Lena weiterspielen.', true]]],
        ['mc', 2, 'Warum spielt Lena zuerst mit?', 'Sie will nicht allein im Dunkeln sitzen.', 'Sie spielt sehr gern Karten.', 'Ihr Handy ist schon leer.', 'Mama zwingt sie dazu.'],
        ['mc', 3, 'Was ist das Hauptthema der Geschichte?', 'Ohne Strom entdeckt eine Familie gemeinsame Zeit.', 'Gewitter sind gefährlich.', 'Kinder sollen kein Handy haben.', 'Ein Vater erzählt von seinem Schikurs.'],
        ['order', 3, 'In welcher Reihenfolge passiert das in der Geschichte? Nummeriere von 1 bis 4.', ['Das Licht geht aus.', 'Papa holt Kerzen.', 'Papa erzählt vom Schikurs.', 'Lena fragt: „Noch eine Runde?“']],
        ['open', 4, 'Am Schluss heißt es: „Sie hatte es nicht vermisst.“ Was hat sich bei Lena im Lauf des Abends verändert? Begründe mit dem Text.', 'Am Anfang ärgert sich Lena über den Stromausfall und schaut auf ihren Akku. Am Ende hat sie Spaß mit der Familie (sie lacht über Papas Geschichte und will weiterspielen) und denkt gar nicht mehr an ihr Handy.', 3]
      ] },
    { k: 'erz', t: 'Der Hund der Nachbarin', src: 'Erzähltext',
      p: ['„Du musst nur zweimal am Tag mit ihm spazieren gehen und ihm am Abend sein Futter geben“, sagte Frau Kovač und drückte Amir die Leine in die Hand. „Am Sonntag bin ich wieder da.“ Bruno, ihr alter brauner Mischling, wedelte mit dem Schwanz. Amir war stolz, dass die Nachbarin ihm den Hund anvertraute.',
        'Am Samstag ging Amir mit Bruno in den Park. Plötzlich sauste ein Eichhörnchen über den Weg. Bruno riss sich los, die Leine glitt Amir aus der Hand, und schon war der Hund zwischen den Büschen verschwunden.',
        'Amir rannte los. Er rief, pfiff und fragte eine Frau mit Kinderwagen und zwei Jogger. Niemand hatte einen braunen Hund gesehen. Nach einer Stunde setzte er sich auf eine Bank. Ihm war übel. Wie sollte er das Frau Kovač erklären?',
        'Mit hängenden Schultern ging er nach Hause. Und da saß Bruno – vor Frau Kovačs Wohnungstür, die Leine noch am Halsband, und schaute ihn erwartungsvoll an. Amir kniete sich hin und vergrub sein Gesicht in Brunos Fell.',
        'Am Sonntag überlegte Amir lange, ob er etwas sagen sollte. Dann erzählte er Frau Kovač alles. Sie hörte zu und lächelte. „Bruno kennt den Weg nach Hause besser als wir beide“, sagte sie. „Aber dass du es mir erzählt hast, rechne ich dir hoch an. Nächsten Monat fahre ich wieder weg. Hast du Zeit?“'],
      items: [
        ['mc', 1, 'Wie oft soll Amir mit Bruno spazieren gehen?', 'zweimal am Tag', 'einmal am Tag', 'dreimal am Tag', 'nur am Samstag'],
        ['mc', 1, 'Warum reißt sich Bruno los?', 'Er läuft einem Eichhörnchen nach.', 'Er erschrickt vor einem Jogger.', 'Er hört Frau Kovač rufen.', 'Ein anderer Hund bellt ihn an.'],
        ['tf', 2, TF, [['Amir findet Bruno im Park wieder.', false], ['Bruno ist allein nach Hause gelaufen.', true], ['Frau Kovač ist am Ende wütend auf Amir.', false], ['Amir hatte Angst davor, Frau Kovač die Wahrheit zu sagen.', true]]],
        ['mc', 2, 'Warum fragt Frau Kovač am Ende, ob Amir wieder Zeit hat?', 'Sie vertraut ihm, weil er ehrlich war.', 'Bruno mag sonst niemanden.', 'Sie will Amir bestrafen.', 'Amir hat sie darum gebeten.'],
        ['order', 3, 'In welcher Reihenfolge passiert das in der Geschichte? Nummeriere von 1 bis 5.', ['Frau Kovač gibt Amir die Leine.', 'Bruno verschwindet zwischen den Büschen.', 'Amir sitzt verzweifelt auf einer Bank.', 'Amir findet Bruno vor der Tür.', 'Amir erzählt Frau Kovač alles.']],
        ['mc', 3, 'Welche andere Überschrift würde gut zur Geschichte passen?', 'Ehrlich währt am längsten', 'Ein Tag im Zoo', 'Der Hund, der nicht bellen konnte', 'Ärger mit den Joggern'],
        ['open', 4, 'Bruno war ja wieder da. Hätte Amir Frau Kovač nichts erzählen sollen? Begründe deine Meinung.', 'Eigene Meinung mit Begründung, z. B.: Es war richtig, weil Frau Kovač ihm vertraut hat und er ehrlich sein wollte – und sie vertraut ihm danach sogar noch mehr (sie fragt ihn wieder). Wer meint, er hätte schweigen können, muss das begründen.', 3]
      ] },
    { k: 'erz', t: 'Elfmeter', src: 'Erzähltext',
      p: ['Das Finale des Schulturniers stand 2:2, als der Schiedsrichter abpfiff. Elfmeterschießen. Frau Berger, die Trainerin, schaute auf ihre Liste. „Sara, du schießt als Fünfte.“ Sara nickte, aber ihre Knie fühlten sich an wie Pudding.',
        'Nach vier Schüssen stand es 3:3. Die Zuschauer auf der Tribüne wurden still. Sara legte den Ball auf den Punkt und lief an. Sie wollte in die linke Ecke schießen, so wie im Training hundertmal. Doch der Ball flog über die Latte.',
        'Die andere Mannschaft traf danach und jubelte. Sara setzte sich auf den Rasen und zog sich die Kapuze über den Kopf. „Ich hör auf“, murmelte sie, als Frau Berger neben ihr stand. „Wegen mir haben wir verloren.“',
        'Da kam Emma, die Torfrau, und setzte sich daneben. „Wegen dir?“, fragte sie. „Ich hab zwei Tore reingelassen. Und Lea hat in der ersten Halbzeit einen Elfer verschossen. Wir haben zusammen verloren.“ Die anderen Mädchen kamen dazu, eine nach der anderen, bis die ganze Mannschaft im Kreis auf dem Rasen saß.',
        'Am Montag war Sara die Erste beim Training. Sie legte den Ball auf den Elfmeterpunkt und schoss. Linke Ecke. Drin.'],
      items: [
        ['mc', 1, 'Wie stand es, als der Schiedsrichter das Spiel abpfiff?', '2:2', '3:3', '1:0', '4:3'],
        ['mc', 1, 'Wer ist Emma?', 'die Torfrau', 'die Trainerin', 'die Schiedsrichterin', 'Saras Schwester'],
        ['tf', 2, TF, [['Sara schießt den Ball neben das Tor.', false], ['Saras Mannschaft verliert das Finale.', true], ['Lea hat im selben Spiel ebenfalls einen Elfmeter verschossen.', true], ['Sara hört nach dem Turnier mit dem Fußball auf.', false]]],
        ['mc', 2, 'Was bedeutet der Vergleich „ihre Knie fühlten sich an wie Pudding“?', 'Sara ist sehr nervös.', 'Sara hat sich verletzt.', 'Sara ist hungrig.', 'Sara ist sehr müde.'],
        ['mc', 2, 'Was will Emma Sara klarmachen?', 'Eine Mannschaft gewinnt und verliert gemeinsam.', 'Sara soll in Zukunft Torfrau werden.', 'Sara hätte besser zielen müssen.', 'Das Finale war nicht wichtig.'],
        ['mc', 3, 'Was ist das Hauptthema der Geschichte?', 'Zusammenhalt nach einer Niederlage', 'wie man einen Elfmeter richtig schießt', 'ein Streit zwischen zwei Spielerinnen', 'eine unfaire Schiedsrichterin'],
        ['open', 4, 'Die Geschichte endet mit den kurzen Sätzen „Linke Ecke. Drin.“ Warum hat die Autorin wohl diese kurze Form gewählt? Begründe.', 'Die kurzen Sätze wirken schnell und spannend wie der Schuss selbst. Sie zeigen ohne viele Worte, dass Sara es geschafft und wieder Mut gefasst hat – diesmal trifft sie genau die linke Ecke, die sie im Finale verfehlt hat.', 3]
      ] },
    { k: 'erz', t: 'Das Paket', src: 'Erzähltext',
      p: ['Als Hanna am Nachmittag von der Schule heimkam, lag vor der Tür ein Paket. Sie freute sich schon – bis sie den Namen las: „Herbert Wieser, 4. Stock“. Der Paketbote hatte sich im Stockwerk geirrt.',
        'Hanna kannte Herrn Wieser nur vom Sehen: ein alter Mann mit Hut, der im Stiegenhaus kaum grüßte. Ihre Freundinnen nannten ihn „den Grantigen“. Seufzend trug sie das schwere Paket zwei Stockwerke hinauf und läutete.',
        'Es dauerte lange, bis die Tür aufging. Herr Wieser sah sie überrascht an. Als er das Paket sah, leuchteten seine Augen. „Endlich! Darauf warte ich seit drei Wochen.“ Er bat sie herein. Im Wohnzimmer stand ein riesiger Tisch mit einer Modelleisenbahn: Berge, Tunnel und ein kleiner Bahnhof ohne Dach.',
        '„Ich war vierzig Jahre lang Lokführer“, erzählte Herr Wieser, während er vorsichtig eine neue Lokomotive auspackte. „Seit meine Frau gestorben ist, bin ich viel allein. Da baue ich eben.“ Er ließ Hanna die Lok auf die Schienen setzen und den Regler drehen. Der kleine Zug ratterte durch den Tunnel.',
        'Als Hanna nach einer Stunde ging, rief er ihr nach: „Wenn du willst, komm am Samstag wieder. Der Bahnhof braucht noch ein Dach.“ Hanna nickte. Auf dem Weg nach unten dachte sie, dass „der Grantige“ vielleicht gar nicht so grantig war. Vielleicht hatte ihn einfach nur nie jemand gefragt.'],
      items: [
        ['mc', 1, 'Für wen war das Paket?', 'für Herrn Wieser im 4. Stock', 'für Hanna', 'für Hannas Mutter', 'für eine Freundin von Hanna'],
        ['mc', 1, 'Was war Herr Wieser von Beruf?', 'Lokführer', 'Paketbote', 'Busfahrer', 'Bauarbeiter'],
        ['tf', 2, TF, [['Hanna kannte Herrn Wieser vorher gut.', false], ['Herr Wieser hat lange auf das Paket gewartet.', true], ['In dem Paket war eine Lokomotive.', true], ['Herr Wieser lebt mit seiner Frau zusammen.', false]]],
        ['mc', 2, 'Warum nennen Hannas Freundinnen Herrn Wieser „den Grantigen“?', 'Weil er im Stiegenhaus kaum grüßt.', 'Weil er laut Musik hört.', 'Weil er sich ständig über Kinder beschwert.', 'Weil er Hanna einmal angeschrien hat.'],
        ['mc', 3, 'Was ist die wichtigste Aussage der Geschichte?', 'Man sollte Menschen nicht nach dem ersten Eindruck beurteilen.', 'Pakete werden oft falsch zugestellt.', 'Modelleisenbahnen sind ein teures Hobby.', 'Ältere Menschen sind oft unfreundlich.'],
        ['order', 3, 'In welcher Reihenfolge passiert das in der Geschichte? Nummeriere von 1 bis 4.', ['Hanna findet das Paket vor der Tür.', 'Hanna läutet bei Herrn Wieser.', 'Herr Wieser zeigt ihr die Modelleisenbahn.', 'Herr Wieser lädt Hanna für Samstag ein.']],
        ['open', 4, 'Am Schluss denkt Hanna: „Vielleicht hatte ihn einfach nur nie jemand gefragt.“ Was meint sie damit? Begründe mit dem Text.', 'Herr Wieser wirkt unfreundlich, ist aber einsam, seit seine Frau gestorben ist. Als Hanna zu ihm kommt, ist er freundlich und erzählt gern von seiner Zeit als Lokführer. Bisher hat sich einfach niemand für ihn interessiert.', 3]
      ] },
    { k: 'erz', t: 'Der Screenshot', src: 'Erzähltext',
      p: ['Es sollte nur ein Scherz sein. Elias hatte auf der Rückfahrt vom Schikurs ein Foto gemacht: Luca, sein bester Freund, schlief mit offenem Mund an der Busscheibe. Am Abend stellte Elias das Foto in die Klassengruppe und schrieb darunter: „Unser Dornröschen“. Innerhalb von Minuten kamen zwanzig lachende Antworten.',
        'Am nächsten Morgen setzte sich Luca nicht neben ihn, sondern ganz nach hinten, und schaute aus dem Fenster. In der Pause ging Elias zu ihm. „Jetzt sei nicht so empfindlich, war doch lustig“, sagte er. Luca stand auf und ging weg, ohne ein Wort.',
        'Zu Hause war Elias immer noch beleidigt. Da kam seine große Schwester Nora in sein Zimmer und hielt ihm grinsend ihr Handy hin. Darauf war ein Foto von Elias mit sieben Jahren – in einer rosa Ballettstrumpfhose, die er bei einem Faschingsfest getragen hatte. „Soll ich das meinen Freundinnen schicken?“, fragte sie. „Spinnst du?“, schrie Elias. „Lösch das sofort!“ Nora zuckte mit den Schultern. „War doch nur ein Scherz.“',
        'Elias starrte sie an. Dann nahm er sein Handy und löschte das Foto aus der Klassengruppe. Danach schrieb er Luca: „Tut mir leid. Das war nicht lustig.“ Er wartete. Nach zehn Minuten kam eine Antwort: „Okay. Morgen wieder nebeneinander?“',
        'Nora hatte das Ballettfoto übrigens nie verschickt. Ihr war nur eingefallen, dass ihr kleiner Bruder manchmal einen Spiegel braucht.'],
      items: [
        ['mc', 1, 'Wo hat Elias das Foto von Luca gemacht?', 'im Bus auf der Rückfahrt vom Schikurs', 'in der Klasse', 'auf der Piste', 'bei sich zu Hause'],
        ['tf', 2, TF, [['Luca fand das Foto in der Klassengruppe lustig.', false], ['Nora hat das Ballettfoto ihren Freundinnen geschickt.', false], ['Elias löscht das Foto aus der Klassengruppe.', true], ['Elias und Luca vertragen sich am Ende wieder.', true]]],
        ['mc', 2, 'Warum zeigt Nora ihrem Bruder das alte Foto?', 'Er soll spüren, wie sich Luca gefühlt hat.', 'Sie will ihn wirklich blamieren.', 'Sie findet das Foto einfach schön.', 'Sie will mit ihm über den Fasching reden.'],
        ['mc', 2, 'Was bedeutet der letzte Satz: „… dass ihr kleiner Bruder manchmal einen Spiegel braucht“?', 'Elias soll sehen, wie sein eigenes Verhalten bei anderen ankommt.', 'Elias soll öfter in den Spiegel schauen.', 'Nora will Elias einen Spiegel schenken.', 'Elias ist sehr eitel.'],
        ['mc', 3, 'Worum geht es in der Geschichte vor allem?', 'Was man über andere postet, kann sie verletzen.', 'Geschwister streiten immer.', 'Schikurse sind anstrengend.', 'Handys sollten in der Schule verboten sein.'],
        ['order', 3, 'In welcher Reihenfolge passiert das in der Geschichte? Nummeriere von 1 bis 4.', ['Elias stellt das Foto in die Klassengruppe.', 'Luca setzt sich ganz nach hinten.', 'Nora zeigt Elias das Ballettfoto.', 'Elias entschuldigt sich bei Luca.']],
        ['open', 4, 'Elias sagt zu Luca: „War doch lustig.“ Nora sagt später fast dasselbe. Warum ist dieser Satz keine gute Antwort, wenn jemand verletzt ist? Begründe.', 'Ob etwas lustig ist, entscheidet nicht nur, wer den Scherz macht. Luca wurde vor der ganzen Klasse bloßgestellt (zwanzig lachende Antworten). Elias merkt erst, wie sich das anfühlt, als er selbst in diese Lage kommt.', 3]
      ] }
  );
})();
