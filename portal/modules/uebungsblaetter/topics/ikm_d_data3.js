/* iKM PLUS Deutsch – weitere Texte für mehr Abwechslung (je zwei pro Textsorte). Alle Texte eigens für diese Blätter geschrieben.
   Format wie in ikm_d_data1.js; Gedichte haben v: [[Vers, …] je Strophe]. */
(function () {
  const D = UB.IKMD = UB.IKMD || [];
  const TF = 'Kreuze bei jeder Aussage an, ob sie laut Text richtig oder falsch ist.';
  const TFG = 'Kreuze bei jeder Aussage an, ob sie zum Gedicht passt (richtig) oder nicht (falsch).';
  const RS = 'Welches Reimschema hat das Gedicht?';
  const RSO = ['Kreuzreim (abab)', 'Paarreim (aabb)', 'umarmender Reim (abba)', 'Das Gedicht reimt sich nicht.'];
  const rs = (k) => ['mc', 3, RS, RSO[k]].concat(RSO.filter((_, i) => i !== k));
  D.push(
    // ================================================================== Stufe 1: Sachtexte
    { k: 'sach', t: 'Vom Laufrad zum Fahrrad', src: 'Sachtext',
      p: ['Fahrräder gibt es heute fast überall. Doch das erste Zweirad hatte weder Pedale noch Kette. Im Jahr 1817 stellte der Deutsche Karl Drais seine „Laufmaschine“ vor. Man saß auf einem Holzrahmen zwischen zwei Rädern und stieß sich mit den Füßen vom Boden ab – ähnlich wie kleine Kinder heute auf einem Laufrad.',
        'Um 1860 kamen in Frankreich Pedale dazu. Sie waren direkt am Vorderrad befestigt. Mit jeder Umdrehung der Pedale drehte sich das Rad genau einmal. Wer schneller fahren wollte, brauchte deshalb ein größeres Vorderrad.',
        'So entstand das Hochrad. Sein Vorderrad war oft weit über einen Meter hoch, das Hinterrad dagegen winzig. Hochräder waren schnell, aber gefährlich: Bremste man plötzlich oder fuhr gegen einen Stein, stürzte man kopfüber nach vorne.',
        'Um 1885 wurde in England das „Sicherheitsfahrrad“ gebaut. Es hatte zwei gleich große Räder, und eine Kette trieb das Hinterrad an. Bald darauf kamen Reifen mit Luft dazu, die das Fahren viel bequemer machten. Im Grunde sehen unsere Fahrräder bis heute so aus.'],
      items: [
        ['mc', 1, 'Wann stellte Karl Drais seine Laufmaschine vor?', 'im Jahr 1817', 'im Jahr 1860', 'im Jahr 1885', 'im Jahr 1917'],
        ['mc', 1, 'Wie bewegte man die Laufmaschine vorwärts?', 'Man stieß sich mit den Füßen vom Boden ab.', 'Man trat in die Pedale.', 'Eine Kette trieb das Hinterrad an.', 'Ein kleiner Motor half mit.'],
        ['tf', 2, TF, [['Die ersten Pedale waren am Hinterrad befestigt.', false], ['Beim Hochrad war das Vorderrad viel größer als das Hinterrad.', true], ['Mit dem Hochrad konnte man leicht nach vorne stürzen.', true], ['Das Sicherheitsfahrrad hatte noch keine Kette.', false]]],
        ['mc', 2, 'Warum bekamen Fahrräder mit Pedalen am Vorderrad bald ein riesiges Vorderrad?', 'Ein größeres Rad kommt bei einer Pedalumdrehung weiter.', 'Große Räder waren damals billiger.', 'Man konnte so leichter auf- und absteigen.', 'Große Räder schützten vor Stürzen.'],
        ['mc', 3, 'Welche Absicht hat dieser Text vor allem?', 'Er informiert darüber, wie sich das Fahrrad entwickelt hat.', 'Er wirbt für ein neues Fahrrad.', 'Er erklärt, wie man ein Fahrrad repariert.', 'Er erzählt von einem Radunfall.'],
        ['order', 3, 'In welcher Reihenfolge wurde das erfunden? Nummeriere von 1 bis 4.', ['die Laufmaschine ohne Pedale', 'Pedale am Vorderrad', 'das Hochrad', 'das Sicherheitsfahrrad mit Kette'], 'Erfindung'],
        ['open', 4, 'Der Text nennt das Fahrrad von 1885 „Sicherheitsfahrrad“. Warum passt dieser Name? Begründe mit dem Text.', 'Es war viel sicherer als das gefährliche Hochrad: Die beiden Räder waren gleich groß, deshalb stürzte man nicht so leicht kopfüber nach vorne (Absatz 3 und 4).', 3]
      ] },
    { k: 'sach', t: 'Wie entsteht ein Regenbogen?', src: 'Sachtext',
      p: ['Nach einem Regenschauer zeigt sich manchmal ein bunter Bogen am Himmel. Ein Regenbogen entsteht, wenn gleichzeitig die Sonne scheint und Regentropfen in der Luft sind. Wer ihn sehen will, muss die Sonne im Rücken haben und in Richtung des Regens schauen.',
        'Das Sonnenlicht sieht weiß aus, besteht aber aus vielen Farben. Trifft es auf einen Regentropfen, wird es beim Eintreten abgelenkt, an der Rückseite des Tropfens gespiegelt und beim Austreten noch einmal abgelenkt. Dabei wird jede Farbe ein bisschen anders abgelenkt. So wird das weiße Licht in seine Farben zerlegt.',
        'Die Farben stehen immer in derselben Reihenfolge: außen Rot, dann Orange, Gelb, Grün, Blau und innen Violett. Manchmal sieht man über dem Regenbogen einen zweiten, blasseren Bogen. Bei diesem Nebenregenbogen ist die Reihenfolge der Farben genau umgekehrt.',
        'Am besten sieht man Regenbögen am Morgen oder am späten Nachmittag, wenn die Sonne tief steht. Zu Mittag steht die Sonne im Sommer meist zu hoch. Übrigens kann man einen Regenbogen nie erreichen: Geht man auf ihn zu, wandert er mit.'],
      items: [
        ['mc', 1, 'Was braucht man, damit ein Regenbogen entsteht?', 'Sonnenschein und Regentropfen gleichzeitig', 'Wind und Wolken', 'Regen in der Nacht', 'Schnee und Nebel'],
        ['mc', 1, 'Welche Farbe ist beim Regenbogen ganz außen?', 'Rot', 'Violett', 'Grün', 'Gelb'],
        ['tf', 2, TF, [['Um einen Regenbogen zu sehen, muss man in die Sonne schauen.', false], ['Weißes Licht besteht aus vielen Farben.', true], ['Beim Nebenregenbogen ist die Reihenfolge der Farben umgekehrt.', true], ['Im Sommer sieht man zu Mittag die meisten Regenbögen.', false]]],
        ['mc', 2, 'Was bedeutet es, dass der Regenbogen „mitwandert“?', 'Man sieht ihn immer von seinem eigenen Platz aus – er bleibt gleich weit weg.', 'Der Wind bläst ihn weiter.', 'Er verschwindet, sobald es zu regnen aufhört.', 'Er wird kleiner, wenn man näher kommt.'],
        ['mc', 3, 'Welche Absicht hat dieser Text vor allem?', 'Er erklärt, wie ein Regenbogen entsteht.', 'Er erzählt eine Sage über den Regenbogen.', 'Er warnt vor Gewittern.', 'Er beschreibt ein Bild mit einem Regenbogen.'],
        ['match', 3, 'Welche Überschrift passt zu welchem Absatz? Schreib den Buchstaben dazu. Eine Überschrift bleibt übrig.', [['Absatz 1', 'Sonne im Rücken, Regen vor dir'], ['Absatz 2', 'Licht wird zerlegt'], ['Absatz 3', 'Immer dieselbe Reihenfolge'], ['Absatz 4', 'Die beste Zeit zum Beobachten']], 'Regenbögen aus Eis', ['Absatz', 'Buchstabe']],
        ['open', 4, 'Du möchtest am späten Nachmittag einen Regenbogen fotografieren. Die Sonne scheint von Westen, im Osten regnet es. In welche Richtung musst du schauen? Begründe mit dem Text.', 'Nach Osten: Man muss die Sonne im Rücken haben und in Richtung des Regens schauen (Absatz 1). Der späte Nachmittag passt gut, weil die Sonne dann tief steht (Absatz 4).', 3]
      ] },

    // ================================================================== Stufe 2: Erzähltexte
    { k: 'erz', t: 'Oma und die Sprachnachricht', src: 'Erzähltext',
      p: ['Seit Oma ein neues Handy hatte, rief sie Mia fast jeden Tag an. „Mia, das Ding macht schon wieder, was es will!“ Einmal hatte sie aus Versehen den Flugmodus eingeschaltet, einmal war die Schrift plötzlich riesig. Mia half am Telefon, so gut es ging, aber manchmal verdrehte sie dabei die Augen.',
        'In den Semesterferien fuhr Mia zu Oma nach Leoben. Schon beim Frühstück lag das Handy zwischen Marmelade und Kaffeetasse. „Heute zeigst du mir die Sprachnachrichten“, sagte Oma. „Meine Freundin Gerti schickt mir dauernd welche, und ich kann nie antworten.“',
        'Mia erklärte: Mikrofon gedrückt halten, sprechen, loslassen. Oma drückte zu kurz. Dann ließ sie zu früh los. Beim dritten Versuch nahm sie zwei Minuten lang auf, wie sie dem Kater sein Futter hinstellte. Mia biss sich auf die Lippe, um nicht zu lachen. „Nochmal“, sagte Oma nur. „Ich bin ja nicht aus Zucker.“',
        'Am Abend klappte es. Gerti antwortete sofort, und Oma strahlte wie ein Kind. Dann wurde sie still. „Weißt du“, sagte sie, „ich ruf dich oft an, weil ich allein nicht mehr mitkomme. Aber ich ruf dich auch an, weil ich dann deine Stimme hör.“',
        'Wieder zu Hause, bekam Mia am nächsten Morgen ihre erste Sprachnachricht von Oma. Sie dauerte vier Sekunden: „Gut angekommen? Bussi!“ Mia hörte sie sich dreimal an.'],
      items: [
        ['mc', 1, 'Wo wohnt Mias Oma?', 'in Leoben', 'in Graz', 'in Wien', 'bei Mia'],
        ['mc', 1, 'Warum will Oma lernen, wie Sprachnachrichten gehen?', 'Ihre Freundin Gerti schickt ihr welche, und sie kann nicht antworten.', 'Sie will nicht mehr telefonieren.', 'Sie braucht es für ihre Arbeit.', 'Mia hat es ihr vorgeschlagen.'],
        ['tf', 2, TF, [['Oma schafft es schon beim ersten Versuch.', false], ['Beim dritten Versuch nimmt Oma aus Versehen etwas anderes auf.', true], ['Mia lacht Oma laut aus.', false], ['Oma ruft Mia auch an, weil sie gern ihre Stimme hört.', true]]],
        ['mc', 2, 'Was zeigt Omas Satz „Ich bin ja nicht aus Zucker“?', 'Sie gibt nicht auf, auch wenn es nicht gleich klappt.', 'Sie mag keine Süßigkeiten.', 'Sie ist beleidigt.', 'Sie möchte lieber eine Pause machen.'],
        ['mc', 3, 'Was ist das Hauptthema der Geschichte?', 'Eine Enkelin und ihre Oma kommen sich beim Lernen näher.', 'wie man ein Handy repariert', 'ein Streit zwischen Oma und Gerti', 'ein Kater, der Handys nicht mag'],
        ['order', 3, 'In welcher Reihenfolge passiert das in der Geschichte? Nummeriere von 1 bis 4.', ['Oma ruft wegen des Flugmodus an.', 'Mia fährt in den Semesterferien nach Leoben.', 'Oma nimmt aus Versehen zwei Minuten lang etwas auf.', 'Mia bekommt eine Sprachnachricht von Oma.']],
        ['open', 4, 'Am Ende hört sich Mia die kurze Nachricht dreimal an. Warum wohl? Begründe mit dem Text.', 'Die Nachricht bedeutet ihr viel: Oma hat es allein geschafft. Und Mia weiß jetzt, dass Oma sie auch anruft, weil sie ihre Stimme hören will (Absatz 4) – nun freut sich Mia genauso über Omas Stimme.', 3]
      ] },
    { k: 'erz', t: 'Die neue Brille', src: 'Erzähltext',
      p: ['Seit Wochen sah Ben die Tafel nur noch verschwommen. Er kniff die Augen zusammen und schrieb bei Lukas ab, ohne dass jemand etwas merkte. Erst als er beim Fußballtraining zweimal den falschen Mitspieler anspielte, schickte ihn seine Mutter zur Augenärztin.',
        'Jetzt saß er beim Optiker und schaute in den Spiegel. Die Brille hatte einen dunkelblauen Rahmen. „Steht dir super“, sagte die Verkäuferin. Ben fand, dass er aussah wie eine Eule. Am liebsten hätte er die Brille gleich in der Schultasche versteckt.',
        'Am Montag stand er lange vor der Klassentür. Dann setzte er die Brille auf und ging hinein. Es war still. Da rief Jakob von hinten: „Hey, Professor!“ Ein paar lachten. Ben setzte sich und starrte auf seinen Tisch.',
        'Dann schaute er zur Tafel. Jeder Buchstabe war scharf. Er konnte sogar die kleine Zeichnung erkennen, die Frau Novak immer neben das Datum malte. Heute war es ein Schneemann mit Brille. Ben musste grinsen.',
        'In der Pause kam Lukas zu ihm. „Endlich musst du nicht mehr bei mir abschreiben“, sagte er. Ben boxte ihn gegen die Schulter. Beim Training am Nachmittag kam jeder Pass an. Niemand sagte „Professor“. Und wenn, dann wäre es ihm egal gewesen.'],
      items: [
        ['mc', 1, 'Welche Farbe hat der Rahmen von Bens Brille?', 'dunkelblau', 'schwarz', 'rot', 'grün'],
        ['mc', 1, 'Was hat Frau Novak heute neben das Datum gezeichnet?', 'einen Schneemann mit Brille', 'eine Eule', 'einen Fußball', 'eine Sonne'],
        ['tf', 2, TF, [['Ben sieht die Tafel schon seit Wochen schlecht.', true], ['Ben gefällt sich mit der Brille zuerst gar nicht.', true], ['Jakob lobt Bens neue Brille.', false], ['Ben trägt die Brille in der Schule nicht.', false]]],
        ['mc', 2, 'Warum schreibt Ben bei Lukas ab?', 'Er kann die Tafel nicht gut lesen.', 'Er ist zu faul, um selbst zu schreiben.', 'Lukas hat es ihm angeboten.', 'Er hat sein Heft vergessen.'],
        ['mc', 2, 'Was bedeutet der letzte Satz „Und wenn, dann wäre es ihm egal gewesen“?', 'Ben ist jetzt mit seiner Brille zufrieden und lässt sich nicht mehr ärgern.', 'Ben ist es egal, ob er gut sieht.', 'Ben will mit Jakob nicht mehr reden.', 'Ben hört beim Training nicht zu.'],
        ['mc', 3, 'Wie verändern sich Bens Gefühle in der Geschichte?', 'von unsicher und verlegen zu zufrieden', 'von fröhlich zu traurig', 'von wütend zu ängstlich', 'Sie bleiben die ganze Zeit gleich.'],
        ['open', 4, 'Lukas sagt: „Endlich musst du nicht mehr bei mir abschreiben.“ Ist das eher ein Scherz oder eine Gemeinheit? Begründe mit dem Text.', 'Eher ein freundlicher Scherz: Lukas kommt von sich aus zu Ben, und Ben boxt ihn nur spielerisch gegen die Schulter. Andere Meinungen zählen, wenn sie mit dem Text begründet sind.', 3]
      ] },

    // ================================================================== Stufe 3: Gedichte
    { k: 'ged', t: 'Erster Schnee', src: 'Gedicht',
      v: [['Heut früh war alles weiß verschneit,', 'die Straße leer, kein Mensch in Sicht.', 'Die Stadt war still, und weit und breit', 'nur Weiß und Weiß im Morgenlicht.'],
        ['Dann flog die Tür auf, Mütze, Schal,', 'und raus in diesen weichen Traum!', 'Ich warf mich hin – mit einem Mal', 'ein Schneeengel beim Apfelbaum.'],
        ['Am Nachmittag kam Regen schon,', 'der Engel schmolz, der Hof war grau.', 'Doch tief in mir, da blieb davon', 'ein Stück vom Morgen, weiß und blau.']],
      items: [
        rs(0),
        ['mc', 1, 'Was macht das lyrische Ich im Schnee?', 'einen Schneeengel', 'einen Schneemann', 'eine Schneeballschlacht', 'eine Schlittenfahrt'],
        ['mc', 1, 'Was passiert am Nachmittag?', 'Es regnet, und der Schnee schmilzt.', 'Es schneit noch mehr.', 'Die Sonne scheint warm.', 'Es wird dunkel und kalt.'],
        ['tf', 2, TFG, [['Am Morgen ist es draußen sehr still.', true], ['Das lyrische Ich bleibt lieber im warmen Bett.', false], ['Am Abend liegt der Schnee noch genauso da wie am Morgen.', false], ['Die Erinnerung an den Morgen bleibt.', true]]],
        ['mc', 2, 'Was ist mit „in diesen weichen Traum“ gemeint?', 'der frische Schnee, der fast unwirklich schön ist', 'ein Traum in der Nacht', 'ein weiches Bett', 'ein Film im Fernsehen'],
        ['mc', 3, 'Wie ist das Gedicht aufgebaut?', 'Morgen – Spielen im Schnee – Nachmittag mit Regen', 'Jede Strophe beschreibt eine andere Jahreszeit.', 'Es besteht aus Fragen und Antworten.', 'Es erzählt von einem Streit.'],
        ['open', 4, 'Am Ende ist der Schnee weg. Ist das Gedicht trotzdem eher fröhlich oder eher traurig? Begründe mit einem Vers.', 'Beide Meinungen sind möglich, wenn sie mit einem Vers begründet sind: eher fröhlich, weil „ein Stück vom Morgen“ im lyrischen Ich bleibt; eher traurig, weil „der Engel schmolz, der Hof war grau“.', 3]
      ] },
    { k: 'ged', t: 'Busfahrt', src: 'Gedicht',
      v: [['Sieben Uhr zwölf.', 'Die Scheibe ist beschlagen,', 'jemand hat ein Herz hineingemalt,', 'es tropft langsam nach unten.'],
        ['Neben mir ein Mann mit Aktentasche,', 'vor mir zwei, die flüstern und lachen,', 'hinten einer mit Kopfhörern,', 'die Augen zu, irgendwo anders.'],
        ['Wir alle fahren in dieselbe Richtung', 'und kennen uns nicht.', 'Bei der Schule steige ich aus.', 'Das Herz an der Scheibe fährt weiter.']],
      items: [
        rs(3),
        ['mc', 1, 'Um wie viel Uhr spielt das Gedicht?', 'um sieben Uhr zwölf', 'um zwölf Uhr sieben', 'um sieben Uhr', 'am Abend'],
        ['mc', 1, 'Was hat jemand auf die Scheibe gemalt?', 'ein Herz', 'einen Stern', 'ein Gesicht', 'einen Namen'],
        ['tf', 2, TFG, [['Das lyrische Ich kennt die anderen Fahrgäste gut.', false], ['Im Bus fahren verschiedene Menschen mit.', true], ['Das lyrische Ich steigt bei der Schule aus.', true], ['Der Mann mit der Aktentasche flüstert mit dem lyrischen Ich.', false]]],
        ['mc', 2, 'Was bedeutet „die Augen zu, irgendwo anders“?', 'Er ist in Gedanken woanders, zum Beispiel bei seiner Musik.', 'Er ist an einem anderen Ort ausgestiegen.', 'Er sitzt in einem anderen Bus.', 'Er sucht einen freien Platz.'],
        ['mc', 3, 'Worum geht es in dem Gedicht vor allem?', 'um Menschen, die ein Stück gemeinsam fahren und doch Fremde bleiben', 'um einen Unfall mit dem Bus', 'um eine Freundschaft, die im Bus beginnt', 'um einen Bus, der zu spät kommt'],
        ['open', 4, 'Das Gedicht endet mit dem Vers „Das Herz an der Scheibe fährt weiter.“ Was könnte damit gemeint sein? Begründe.', 'Zum Beispiel: Das lyrische Ich steigt aus, aber das Herz, das ein Fremder gemalt hat, fährt mit den anderen weiter. Man erfährt nie, wer es gemalt hat – kleine schöne Dinge im Alltag ziehen vorbei. Die Deutung muss mit dem Gedicht begründet sein.', 3]
      ] },

    // ================================================================== Stufe 3: Sachtexte
    { k: 'sach3', t: 'Warum wir vergessen', src: 'Sachtext',
      p: ['Gestern noch gelernt, heute schon weg – das kennt fast jede und jeder. Dass wir vergessen, ist aber kein Fehler unseres Gehirns. Jeden Tag strömen so viele Eindrücke auf uns ein, dass wir unmöglich alles behalten könnten. Das Gehirn muss also aussortieren.',
        'Schon vor über hundert Jahren untersuchte der deutsche Forscher Hermann Ebbinghaus das Vergessen. Er lernte sinnlose Silben wie „DAX“ oder „BOK“ auswendig und prüfte, wie viel er nach einiger Zeit noch wusste. Das Ergebnis: Das meiste vergaß er schon in den ersten Stunden und Tagen, danach ging das Vergessen viel langsamer weiter. Man spricht deshalb von der Vergessenskurve.',
        'Was hilft gegen das Vergessen? Am wichtigsten ist das Wiederholen – und zwar nicht alles auf einmal am Abend vor der Schularbeit, sondern mehrmals mit Abständen: am selben Tag, am nächsten Tag, nach einigen Tagen. Mit jeder Wiederholung bleibt das Wissen länger im Gedächtnis.',
        'Auch Schlaf spielt eine wichtige Rolle. Während wir schlafen, verarbeitet das Gehirn, was wir tagsüber erlebt und gelernt haben, und speichert Wichtiges dauerhaft ab. Wer die Nacht vor einer Prüfung durchlernt, schadet sich deshalb oft mehr, als er sich nützt.',
        'Schließlich merken wir uns Dinge leichter, wenn sie uns interessieren oder wenn wir sie mit etwas verbinden, das wir schon kennen. Eine selbst ausgedachte Eselsbrücke, ein Lernplakat oder das Erklären für eine andere Person helfen dabei mehr als bloßes Durchlesen.'],
      items: [
        ['mc', 1, 'Womit untersuchte Hermann Ebbinghaus das Vergessen?', 'mit sinnlosen Silben, die er auswendig lernte', 'mit Bildern von Gesichtern', 'mit langen Gedichten', 'mit Tests an Schulkindern'],
        ['mc', 1, 'Was macht das Gehirn laut Text im Schlaf?', 'Es verarbeitet das Gelernte und speichert Wichtiges ab.', 'Es löscht alles, was man am Tag gelernt hat.', 'Es ruht sich vollständig aus und arbeitet nicht.', 'Es lernt von selbst neue Vokabeln.'],
        ['tf', 2, TF, [['Vergessen ist ein Fehler des Gehirns.', false], ['Laut der Vergessenskurve vergisst man am Anfang am meisten.', true], ['Am besten wiederholt man alles am Abend vor der Schularbeit auf einmal.', false], ['Eine Eselsbrücke kann beim Merken helfen.', true]]],
        ['mc', 2, 'Warum muss das Gehirn „aussortieren“?', 'Es strömen zu viele Eindrücke auf uns ein, um alles zu behalten.', 'Es wird im Alter kleiner.', 'Es merkt sich nur sinnlose Silben.', 'Es braucht nachts Platz zum Schlafen.'],
        ['order', 3, 'In welcher Reihenfolge kommen diese Inhalte im Text vor? Nummeriere von 1 bis 4.', ['Warum wir überhaupt vergessen', 'Ein Versuch zum Vergessen', 'Wiederholen mit Abständen', 'Die Rolle des Schlafs'], 'Inhalt'],
        ['mc', 3, 'Für wen ist dieser Text vor allem geschrieben?', 'für Schülerinnen und Schüler, die besser lernen wollen', 'für Ärztinnen und Ärzte', 'für Menschen, die nicht schlafen können', 'für Forscher, die Silben untersuchen'],
        ['open', 4, 'Lara schreibt am Freitag eine Schularbeit. Sie will erst am Donnerstag lernen, dafür bis Mitternacht. Welchen Rat gibst du ihr? Begründe mit zwei Stellen aus dem Text.', 'Sie sollte früher anfangen und mehrmals mit Abständen wiederholen (Absatz 3) und vor der Schularbeit genug schlafen, weil das Gehirn im Schlaf das Gelernte speichert (Absatz 4). Auch Eselsbrücken oder das Erklären für andere helfen (Absatz 5).', 3]
      ] },
    { k: 'sach3', t: 'Sommerzeit, Winterzeit – wie lange noch?', src: 'Sachtext',
      p: ['Zweimal im Jahr werden in Österreich die Uhren umgestellt. Am letzten Sonntag im März stellt man sie um eine Stunde vor – dann beginnt die Sommerzeit. Am letzten Sonntag im Oktober wird die Uhr wieder um eine Stunde zurückgestellt. Die sogenannte Winterzeit ist eigentlich die normale Zeit; man nennt sie deshalb auch Normalzeit.',
        'In Österreich gibt es die Zeitumstellung seit 1980. Die Idee dahinter: Wenn es im Sommer abends länger hell ist, braucht man weniger elektrisches Licht und spart Energie. Außerdem bleibt nach der Arbeit oder der Schule mehr Zeit im Hellen, zum Beispiel für Sport oder ein Eis im Freien.',
        'Ob wirklich Energie gespart wird, ist allerdings umstritten. Zwar braucht man abends weniger Licht, dafür wird an kühlen Morgen mehr geheizt. Studien kommen deshalb zu dem Ergebnis, dass die Einsparung sehr gering ist.',
        'Viele Menschen ärgern sich außerdem über die Umstellung. Vor allem im Frühling fühlen sich manche tagelang müde, als hätten sie einen kleinen Jetlag. Auch Tiere merken die Umstellung: Kühe wollen weiterhin zur gewohnten Zeit gemolken werden.',
        'Im Jahr 2018 fragte die Europäische Kommission die Menschen in der EU in einer Online-Umfrage nach ihrer Meinung. Über vier Millionen machten mit, die große Mehrheit war gegen die Zeitumstellung. 2019 stimmte auch das Europäische Parlament für ein Ende. Doch die Staaten konnten sich nicht einigen, ob dann für immer die Sommerzeit oder die Normalzeit gelten soll. Deshalb wird weiter umgestellt.'],
      items: [
        ['mc', 1, 'Wann beginnt die Sommerzeit?', 'am letzten Sonntag im März', 'am ersten Sonntag im März', 'am letzten Sonntag im April', 'am 21. Juni'],
        ['mc', 1, 'Seit wann gibt es die Zeitumstellung in Österreich?', 'seit 1980', 'seit 2018', 'seit 2019', 'seit 1950'],
        ['tf', 2, TF, [['Zu Beginn der Sommerzeit wird die Uhr eine Stunde vorgestellt.', true], ['Studien zeigen, dass durch die Zeitumstellung sehr viel Energie gespart wird.', false], ['Bei der Umfrage der EU war die Mehrheit gegen die Zeitumstellung.', true], ['Seit 2019 werden die Uhren in der EU nicht mehr umgestellt.', false]]],
        ['mc', 2, 'Warum wird trotz der Abstimmung im Europäischen Parlament weiter umgestellt?', 'Die Staaten sind sich nicht einig, welche Zeit dann für immer gelten soll.', 'Die Umfrage war ungültig.', 'Österreich ist nicht in der EU.', 'Die Kühe brauchen die Umstellung.'],
        ['match', 3, 'Welches Thema passt zu welchem Absatz? Schreib den Buchstaben dazu. Ein Thema bleibt übrig.', [['Absatz 1', 'Wann die Uhren umgestellt werden'], ['Absatz 2', 'Warum es die Sommerzeit gibt'], ['Absatz 3', 'Zweifel am Energiesparen'], ['Absatz 4', 'Folgen für Menschen und Tiere']], 'Wie eine Uhr funktioniert', ['Absatz', 'Buchstabe']],
        ['mc', 3, 'Wie ist der Text aufgebaut?', 'Information – Gründe dafür – Gründe dagegen – aktueller Stand', 'Einleitung – Höhepunkt – Schluss einer Geschichte', 'Frage – Antwort – neue Frage', 'eine Liste mit Tipps'],
        ['open', 4, 'Soll die Zeitumstellung abgeschafft werden? Schreib deine Meinung und begründe sie mit mindestens einem Argument aus dem Text.', 'Eigene Meinung. Ein Argument aus dem Text, z. B. dafür: Es wird kaum Energie gespart, und Menschen und Tiere leiden unter der Umstellung (Absatz 3 und 4). Dagegen: Im Sommer ist es abends länger hell, etwa für Sport (Absatz 2).', 3]
      ] },

    // ================================================================== Stufe 4: Kurzgeschichten
    { k: 'kg', t: 'Späne', src: 'Kurzgeschichte',
      p: ['Eigentlich wollte Tarik bei seinem Cousin in der Handyreparatur schnuppern. Aber dort war kein Platz mehr frei, und so stand er am Montag um sieben Uhr früh in der Tischlerei Gruber, drei Straßen von der Schule entfernt. Es roch nach Holz und Leim. Eine Maschine kreischte so laut, dass er zusammenzuckte.',
        '„Du bist der Schnupperer?“ Meister Gruber, ein großer Mann mit Sägespänen im Bart, drückte ihm einen Besen in die Hand. „Dann fang einmal da hinten an.“ Tarik kehrte. Am Nachmittag kehrte er wieder. Am Abend schrieb er seinem Cousin: „Drei Tage Besen. Rette mich.“',
        'Am Dienstag durfte er Bretter schleifen. Stundenlang, immer in Richtung der Maserung, wie der Meister es ihm gezeigt hatte. Seine Arme brannten. Als Gruber vorbeikam, fuhr er mit dem Daumen über das Holz und sagte nur: „Passt.“ Tarik merkte, dass er grinste.',
        'Am letzten Tag lag ein kleines Stück Nussholz auf seiner Werkbank. „Mach was draus“, sagte Gruber. „Was denn?“ – „Das musst du wissen.“ Tarik überlegte lange. Dann zeichnete er eine Handyhalterung, sägte, feilte und schliff, bis die Kanten glatt wie Seife waren. Er vergaß die Mittagspause.',
        'Beim Abschied gab ihm Gruber eine Visitenkarte. „Falls du einmal ein Praktikum willst.“ Zu Hause stellte Tarik sein Handy in die Halterung. Sein Cousin schrieb: „Und? Überlebt?“ Tarik schaute lange auf das helle Holz. Dann tippte er: „Erzähl ich dir. Dauert länger.“'],
      items: [
        ['mc', 1, 'Warum schnuppert Tarik in der Tischlerei?', 'In der Handyreparatur seines Cousins war kein Platz mehr frei.', 'Er wollte schon immer Tischler werden.', 'Seine Lehrerin hat die Tischlerei ausgesucht.', 'Die Tischlerei gehört seinem Onkel.'],
        ['mc', 1, 'Was baut Tarik am letzten Tag?', 'eine Handyhalterung', 'ein Vogelhaus', 'einen kleinen Tisch', 'eine Schachtel'],
        ['tf', 2, TF, [['Am ersten Tag muss Tarik vor allem kehren.', true], ['Meister Gruber lobt Tarik mit vielen Worten.', false], ['Tarik vergisst am letzten Tag die Mittagspause.', true], ['Tarik beschließt am Ende, eine Lehre als Tischler zu machen.', false]]],
        ['mc', 2, 'Warum grinst Tarik, als Gruber „Passt.“ sagt?', 'Er freut sich, dass seine Arbeit anerkannt wird.', 'Er findet Grubers Bart lustig.', 'Er ist froh, dass der Tag vorbei ist.', 'Er will Gruber auslachen.'],
        ['mc', 2, 'Was zeigt es, dass Tarik die Mittagspause vergisst?', 'Die Arbeit macht ihm so viel Freude, dass er die Zeit vergisst.', 'Er hat keinen Hunger, weil er viel gefrühstückt hat.', 'Gruber hat ihm die Pause verboten.', 'Er hat seine Uhr zu Hause gelassen.'],
        ['mc', 3, 'Welche Entwicklung macht Tarik in der Geschichte durch?', 'Aus Langeweile wird echtes Interesse an der Arbeit mit Holz.', 'Er wird immer wütender auf seinen Cousin.', 'Er verliert die Lust an der Schule.', 'Er streitet sich mit dem Meister.'],
        ['open', 4, 'Am Ende schreibt Tarik: „Erzähl ich dir. Dauert länger.“ Vergleiche diese Nachricht mit seiner Nachricht vom ersten Abend. Was hat sich verändert? Begründe.', 'Am ersten Abend war er genervt („Drei Tage Besen. Rette mich.“). Am Ende hat er so viel erlebt und ist so begeistert, dass es nicht in eine kurze Nachricht passt. Die Arbeit in der Tischlerei ist ihm wichtig geworden.', 3]
      ] },
    { k: 'kg', t: 'Das Freundschaftsband', src: 'Kurzgeschichte',
      p: ['Lena klebte den letzten Karton zu und schrieb mit dickem Filzstift darauf: „Zimmer Lena – Kram“. Ihr Zimmer sah fremd aus ohne Poster und ohne Bücher, nur mit hellen Flecken an der Wand, wo die Bilder gehangen hatten. Morgen um acht kam der Umzugswagen. Morgen Abend würde sie in Innsbruck schlafen.',
        'Unter dem Bett fand sie noch etwas: ein Freundschaftsband, rot und grün, ausgefranst. Selma und sie hatten in der zweiten Klasse Volksschule zwei solche Bänder geknüpft, eins für jede. Selmas Band war längst gerissen. Lenas Band lag seit Jahren hier im Staub.',
        'Es läutete. Selma stand vor der Tür, die Hände in den Jackentaschen. „Ich wollte nur …“, begann sie und brach ab. Seit Lena von dem Umzug erzählt hatte, hatten sie kaum mehr miteinander geredet. Selma hatte gesagt, es sei ihr egal. Lena hatte gesagt, ihr auch.',
        'Sie setzten sich auf die Treppe vor dem Haus. Eine Weile sagte niemand etwas. Ein Bus fuhr vorbei, dann noch einer. „Innsbruck ist eh nicht so weit“, sagte Selma schließlich. „Fünf Stunden mit dem Zug“, sagte Lena. „Ich hab nachgeschaut“, sagte Selma. „Vier Stunden fünfzig.“',
        'Lena lachte, zum ersten Mal seit Tagen. Dann zog sie das alte Band aus der Hosentasche und legte es Selma ums Handgelenk. Eigentlich war es viel zu klein geworden. Sie knoteten es trotzdem zu, ganz knapp. „Hält eh nicht“, sagte Selma. „Dann knüpfen wir in den Ferien ein neues“, sagte Lena.'],
      items: [
        ['mc', 1, 'Wohin zieht Lena?', 'nach Innsbruck', 'nach Graz', 'nach Wien', 'nach Salzburg'],
        ['mc', 1, 'Wann haben Lena und Selma die Freundschaftsbänder geknüpft?', 'in der zweiten Klasse Volksschule', 'im letzten Sommer', 'am Tag vor dem Umzug', 'in der ersten Klasse Mittelschule'],
        ['tf', 2, TF, [['Selmas Freundschaftsband ist schon lange gerissen.', true], ['Seit Lena vom Umzug erzählt hat, haben die beiden viel miteinander geredet.', false], ['Selma hat nachgeschaut, wie lange der Zug nach Innsbruck braucht.', true], ['Lena packt das alte Band in einen Umzugskarton.', false]]],
        ['mc', 2, 'Warum haben Selma und Lena gesagt, der Umzug sei ihnen „egal“?', 'Sie wollten nicht zeigen, wie traurig sie sind.', 'Sie hatten sich wegen etwas anderem gestritten.', 'Der Umzug war ihnen wirklich nicht wichtig.', 'Sie freuen sich beide auf Innsbruck.'],
        ['mc', 2, 'Was zeigt es, dass Selma die Zugfahrt nachgeschaut hat?', 'Sie will Lena auch nach dem Umzug besuchen.', 'Sie fährt gern mit dem Zug.', 'Sie will Lena beim Rechnen verbessern.', 'Sie zieht selbst bald weg.'],
        ['mc', 3, 'Welche Bedeutung hat das Freundschaftsband in der Geschichte?', 'Es steht für die Freundschaft, die trotz der Entfernung weitergehen soll.', 'Es ist ein teures Schmuckstück.', 'Es zeigt, dass Lena gern bastelt.', 'Es erinnert an einen Streit.'],
        ['open', 4, 'Selma sagt: „Hält eh nicht.“ Lena antwortet: „Dann knüpfen wir in den Ferien ein neues.“ Was meint Lena damit? Begründe mit dem Text.', 'Lena meint nicht nur das Band: Sie verspricht, dass sie sich in den Ferien wiedersehen und die Freundschaft weitergeht. Ein neues Band zu knüpfen heißt, die Freundschaft zu erneuern, auch wenn sie jetzt weit auseinander wohnen.', 3]
      ] }
  );
})();
