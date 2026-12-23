/* VU-Leseblätter, 1. Klasse (Teil 2). Alle Texte sind eigens geschrieben. */
(function () {
  'use strict';
  const T = UB.vuLesen;

  T('vu-naturgefahren', {
    t: 'Eine Nase, die Leben rettet', art: 'Interview (erfunden)',
    text: `
Hundeführerin und Hund :: **Schülerzeitung:** Frau Moser, Sie arbeiten bei der Bergrettung. Wer sitzt da neben Ihnen? // **Frau Moser:** Das ist Kira, meine Lawinenhündin. Sie ist fünf Jahre alt. Wenn jemand von einer Lawine verschüttet wird, suchen wir gemeinsam. Kira riecht Menschen, die unter dem Schnee liegen.
Jede Minute zählt :: **Schülerzeitung:** Warum muss es so schnell gehen? // **Frau Moser:** Unter dem Schnee bekommt man kaum Luft. Wer in den ersten zehn bis fünfzehn Minuten gefunden wird, überlebt meistens. Danach sinken die Chancen rasch. Deshalb müssen zuerst die Freunde suchen, die dabei waren. Bis wir mit dem Hubschrauber kommen, vergeht wertvolle Zeit.
[2] Die Ausrüstung :: **Schülerzeitung:** Was braucht man abseits der Piste? // **Frau Moser:** Drei Dinge: ein Suchgerät am Körper, eine lange Stange zum Tasten und eine Schaufel. Das Suchgerät sendet ein Signal. Die anderen können ihre Geräte auf Empfang stellen und dich finden. Aber das hilft nur, wenn alle vorher damit geübt haben.
[3] So lernt ein Lawinenhund :: **Schülerzeitung:** Wie haben Sie Kira das beigebracht? // **Frau Moser:** Mit einem Spiel! Zuerst habe ich mich selbst in einer Schneehöhle versteckt. Fand sie mich, durfte sie mit ihrem Lieblingsspielzeug spielen. Später versteckten sich fremde Menschen, immer tiefer und immer länger. Die Ausbildung dauert ungefähr drei Jahre. Für Kira ist die Suche bis heute kein Einsatz, sondern ein großer Spaß.
Der beste Schutz :: **Schülerzeitung:** Was raten Sie unseren Leserinnen und Lesern? // **Frau Moser:** Lest jeden Tag den Lawinenbericht! Es gibt fünf Warnstufen. Schon bei Stufe 3 passieren viele Unfälle, weil Leute denken, das sei nur die Mitte. Bleibt im Zweifel auf der Piste. Umkehren ist keine Schande. Und wenn etwas passiert: Ruft 140, das ist die Bergrettung.
`,
    hx: 'Kira bekommt eine Medaille',
    kreuz: `
1 Was ist Kiras Aufgabe? => Sie sucht verschüttete Menschen. | Sie bewacht das Haus der Bergrettung. | Sie zieht den Schlitten mit der Ausrüstung. | Sie warnt vor neuen Lawinen.
2 Wer muss nach einer Lawine zuerst suchen? => die Freunde, die dabei waren | die Feuerwehr aus dem nächsten Ort | die Bergrettung mit dem Hubschrauber | die Leute an der Kassa des Schilifts
3 Was macht das Suchgerät? => Es sendet ein Signal. | Es misst die Tiefe des Schnees. | Es ruft die Bergrettung an. | Es wärmt die Hände.
4* Warum sucht Kira so gerne? => Sie bekommt danach ihr Spielzeug. | Sie hat Angst vor Frau Moser. | Sie mag den Hubschrauber. | Sie bekommt sonst kein Futter.
5* Warum passieren bei Stufe 3 so viele Unfälle? => Viele Menschen nehmen die Warnung nicht ernst genug. | Bei Stufe 3 liegt am wenigsten Schnee. | Bei Stufe 3 arbeitet die Bergrettung nicht. | Bei Stufe 4 und 5 gibt es keine Lawinen mehr.
5 Was soll man laut Frau Moser jeden Tag lesen? => den Lawinenbericht | die Schülerzeitung | die Anleitung des Suchgeräts | die Pistenregeln
2* Was bedeutet „Jede Minute zählt“ hier? => Wer schneller gefunden wird, hat bessere Chancen. | Man soll beim Suchen laut mitzählen. | Der Hubschrauber darf nur eine Minute fliegen. | Man muss genau auf die Uhr schauen.
`,
    haupt: `
Was ist das Ziel des Interviews? => Es informiert über Lawinen und zeigt, wie man sich schützt. | Es wirbt für einen Schiurlaub in den Bergen. | Es erklärt, wie man einen Hund kauft. | Es erzählt eine lustige Geschichte über einen Hund.
`,
    rf: `
1 + Kira ist eine Hündin.
1 - Frau Moser arbeitet bei der Polizei.
2 - Unter dem Schnee bekommt man genug Luft.
2 + Die Bergrettung kommt oft mit dem Hubschrauber.
3 + Mit einer langen Stange kann man im Schnee tasten.
4 - Die Ausbildung zum Lawinenhund dauert drei Wochen.
5 + Es gibt fünf Warnstufen.
5 - Die Nummer der Bergrettung ist 122.
? Kira hat schon sieben Menschen gerettet.
? Frau Moser hat noch einen zweiten Hund.
? Das Suchgerät kostet mehr als 200 Euro.
`,
    wort: `
verschüttet = vom Schnee zugedeckt | nass geworden | vor Schnee gewarnt
im Zweifel = wenn man nicht sicher ist | wenn man sehr müde ist | wenn es finster wird
beigebracht = so gezeigt, dass sie es gelernt hat | mit nach Hause genommen | für viel Geld gekauft
`,
    frage: `
1 Wie alt ist Kira? => fünf Jahre
2 In welcher Zeit überleben die meisten, wenn sie gefunden werden? => in den ersten zehn bis fünfzehn Minuten
3 Welche drei Dinge braucht man abseits der Piste? => Suchgerät, lange Stange und Schaufel
5 Welche Nummer hat die Bergrettung? => 140
`,
    warum: `
2 Warum ist es gefährlich, allein abseits der Piste zu fahren? => Wenn man verschüttet wird, ist niemand da, der sofort sucht. Die Bergrettung braucht zu lange.
5 Was meint Frau Moser mit „Umkehren ist keine Schande“? => Man muss sich nicht schämen, wenn man eine Tour abbricht. Sicherheit ist wichtiger als Mut.
3 Warum reicht es nicht, die Ausrüstung nur zu kaufen? => Man muss schnell und richtig damit umgehen können. Das gelingt nur, wenn man vorher übt.
`,
    mein: `
Soll es verboten werden, abseits der Piste zu fahren? => Eine klare Meinung mit Gründen, zum Beispiel Gefahr für Retter und Fahrer oder eigene Verantwortung und gute Ausbildung.
`
  });

  T('vu-zeit', {
    t: 'Zehn Tage, die es nie gab', art: 'Infotext',
    text: `
Einschlafen am 4., aufwachen am 15. :: Stell dir vor, du gehst am 4. Oktober schlafen, und am nächsten Morgen ist der 15. Oktober. Genau das passierte 1582 in Rom. Zehn Tage wurden einfach aus dem Kalender gestrichen. Niemand hat an diesen Tagen Geburtstag gefeiert, denn es hat sie nie gegeben.
Der Fehler im Kalender :: Schuld war ein kleiner Rechenfehler. Der alte Kalender stammte aus der Zeit von Julius Caesar. Er rechnete mit einem Jahr von genau 365 Tagen und 6 Stunden. In Wirklichkeit braucht die Erde für ihre Reise um die Sonne aber etwa 11 Minuten weniger. Elf Minuten sind nicht viel. In über tausend Jahren wurden daraus aber ganze zehn Tage.
[2] Der Frühling kommt zu früh :: Das merkte man am Frühlingsbeginn. Laut Kalender hätte er am 21. März sein sollen. In der Natur war er aber schon am 11. März. Für die Kirche war das ein Problem, denn nach dem Frühlingsbeginn richtet sich das Osterfest. Papst Gregor XIII. ließ deshalb den Kalender verbessern. Nach ihm heißt unser Kalender „gregorianischer Kalender“.
[3] Zwei Kalender in Europa :: Nicht alle machten sofort mit. Viele evangelische Länder wollten sich vom Papst nichts vorschreiben lassen. So konnte es passieren, dass man in einer Stadt den 1. Mai feierte und in der Nachbarstadt schon den 11. Mai. England stellte erst 1752 um, Russland sogar erst 1918. Deshalb fand die russische „Oktoberrevolution“ nach unserem Kalender im November statt.
Der Trick mit dem Schaltjahr :: Damit der Fehler nicht wieder passiert, gibt es eine Regel. Alle vier Jahre hat der Februar 29 Tage. Bei vollen Jahrhunderten fällt der Schalttag aber meistens aus, zum Beispiel 1900 und 2100. Nur wenn man das Jahr durch 400 teilen kann, gibt es ihn doch, wie im Jahr 2000. Unser Kalender geht nun so genau, dass der Fehler erst nach rund 3 000 Jahren einen Tag ausmacht.
`,
    hx: 'Wie man eine Sonnenuhr baut',
    kreuz: `
1 Was geschah 1582 in Rom? => Zehn Tage wurden aus dem Kalender gestrichen. | Der Monat Oktober wurde ganz abgeschafft. | Alle Geburtstage wurden auf einen Tag gelegt. | Das Jahr hatte zehn Tage mehr als sonst.
2 Um wie viel war das Jahr im alten Kalender zu lang? => um etwa 11 Minuten | um etwa 6 Stunden | um 10 Tage | um 1 Stunde
2* Warum fiel der Fehler nicht sofort auf? => Er war in einem einzelnen Jahr winzig klein. | Niemand besaß damals einen Kalender. | Caesar hatte den Fehler geheim gehalten. | Die Sonne wurde damals nicht beobachtet.
3 Nach wem ist unser Kalender benannt? => nach einem Papst | nach einem Kaiser | nach einem Monat | nach einer Stadt
4* Warum machten manche Länder nicht gleich mit? => Sie wollten dem Papst nicht gehorchen. | Sie hatten keine Uhren. | Sie feierten Ostern überhaupt nicht. | Sie hatten den Fehler schon früher behoben.
5 In welchem Jahr gab es einen 29. Februar? => 2000 | 1900 | 2100 | 1582
`,
    haupt: `
Welcher Satz sagt das Wichtigste? => Ein kleiner Fehler im Kalender wurde nach langer Zeit ausgebessert. | In Rom durfte man im Oktober nicht Geburtstag feiern. | Caesar und der Papst stritten über das Osterfest. | Früher waren die Jahre viel kürzer als heute.
`,
    rf: `
1 + Auf den 4. Oktober 1582 folgte in Rom der 15. Oktober.
1 - An den zehn Tagen feierte man in Rom ein großes Fest.
2 + Der alte Kalender stammte aus der Zeit von Julius Caesar.
2 - Die Erde braucht für eine Reise um die Sonne genau 365 Tage.
3 - Der Papst hieß Julius.
4 + In Russland galt der alte Kalender bis 1918.
5 + Meistens gibt es alle vier Jahre ein Schaltjahr.
5 - Im Jahr 2100 hat der Februar 29 Tage.
? In Österreich gab es Streit um den neuen Kalender.
? Caesar wurde im Juli geboren.
? Die Menschen protestierten auf den Straßen von Rom.
`,
    wort: `
gestrichen = weggelassen | bunt angemalt | verlängert
stammte = kam | verschwand | wuchs
richtet sich = hängt davon ab | setzt sich hin | freut sich darauf
`,
    frage: `
1 In welcher Stadt gab es die zehn Tage nicht? => in Rom
2 Wie viele Tage waren aus dem kleinen Fehler geworden? => zehn Tage
3 Welches Fest richtet sich nach dem Frühlingsbeginn? => das Osterfest
4 Wann stellte England um? => 1752
`,
    warum: `
2 Warum wird aus elf Minuten ein großer Fehler? => Der Fehler kommt jedes Jahr wieder dazu. Nach über tausend Jahren sind daraus viele Stunden und schließlich ganze Tage geworden.
4 Warum ist es unpraktisch, wenn Nachbarländer verschiedene Kalender haben? => Man kann schwer Treffen, Märkte oder Verträge ausmachen, weil derselbe Tag ein anderes Datum hat.
`,
    mein: `
Wäre es dir recht, wenn man heute zehn Tage streichen würde? => Eine klare Meinung mit Beispielen, zum Beispiel Geburtstag, Ferien, Schularbeiten.
`
  });

  T('vu-evolution', {
    t: 'Der Schmetterling, der dunkel wurde', art: 'Infotext',
    text: `
Gut versteckt auf der Birke :: In England lebt ein Nachtfalter mit dem Namen Birkenspanner. Früher waren fast alle Birkenspanner hell mit kleinen dunklen Punkten. Tagsüber sitzen sie still auf Baumstämmen. Auf der hellen Rinde und den hellen Flechten sieht man sie kaum. Das ist wichtig, denn Vögel fressen sie gern.
Ruß macht die Bäume schwarz :: Dann kamen die Fabriken. Sie verbrannten viel Kohle, und der Ruß färbte die Bäume dunkel. Auf einmal waren die hellen Falter gut zu sehen. Es gab aber auch einige wenige dunkle Falter. Sie waren durch eine zufällige Veränderung entstanden. Auf den schwarzen Stämmen waren nun sie gut getarnt.
[2] In fünfzig Jahren alles anders :: Im Jahr 1848 beschrieb man in der Stadt Manchester den ersten dunklen Birkenspanner. Nicht einmal fünfzig Jahre später waren dort fast alle Falter dunkel. Kein einziger Falter hatte dabei seine Farbe gewechselt! Die hellen wurden einfach öfter gefressen. Die dunklen überlebten und bekamen dunkle Nachkommen.
[3] Ein Versuch gibt die Antwort :: Lange stritten Forscher, ob wirklich die Vögel schuld sind. Der Biologe Michael Majerus wollte es genau wissen. Sieben Jahre lang setzte er Tausende Falter in seinem Garten aus und schaute zu, was passierte. Das Ergebnis war klar: Auf sauberen Bäumen fraßen die Vögel mehr dunkle als helle Falter. Die Tarnung entscheidet also wirklich über Leben und Tod.
Und wieder zurück :: Seit den 1950er-Jahren gibt es in England strengere Gesetze für saubere Luft. Die Bäume wurden wieder hell. Und siehe da: Auch die hellen Falter wurden wieder mehr. Heute sind dunkle Birkenspanner selten. An diesem kleinen Tier kann man sehen, wie Evolution funktioniert: Wer am besten zur Umwelt passt, hat die meisten Nachkommen.
`,
    hx: 'Wie eine Raupe zum Falter wird',
    kreuz: `
1 Wo sitzen Birkenspanner am Tag? => auf Baumstämmen | in Blüten | unter Steinen | auf Hausdächern
2 Wodurch wurden die Bäume dunkel? => durch Ruß aus den Fabriken | durch eine Krankheit der Birken | durch die Farbe der Falter | durch einen großen Waldbrand
2* Warum hatten es die hellen Falter nun schwer? => Vögel konnten sie leichter entdecken. | Sie fanden keine Blüten mehr. | Der Ruß klebte ihre Flügel zusammen. | Die dunklen Falter vertrieben sie.
3* Was ist die richtige Erklärung für die vielen dunklen Falter? => Mehr dunkle Falter überlebten und bekamen Nachkommen. | Die hellen Falter färbten sich absichtlich um. | Der Ruß färbte die Flügel der Falter schwarz. | Die Menschen setzten dunkle Falter aus.
4 Was machte Michael Majerus? => Er setzte Falter in seinem Garten aus und beobachtete sie. | Er malte helle Falter mit schwarzer Farbe an. | Er zählte die Fabriken in Manchester. | Er fing Vögel und sperrte sie in Käfige.
5 Warum wurden die Bäume wieder hell? => Gesetze sorgten für saubere Luft. | Man hat die Stämme gewaschen. | Man hat neue Birken gepflanzt. | Es gab keine Vögel mehr.
`,
    haupt: `
Was erklärt der Text am Beispiel des Falters? => wie sich eine Tierart an ihre Umwelt anpasst | wie Fabriken in England arbeiten | wie man Falter züchtet und füttert | warum Vögel vom Aussterben bedroht sind
`,
    rf: `
1 + Früher waren die meisten Birkenspanner hell.
1 - Birkenspanner fressen Vögel.
2 + Ein paar dunkle Falter gab es schon vorher.
2 - Auf schwarzen Stämmen sind helle Falter gut getarnt.
3 - Einzelne Falter wechselten ihre Farbe.
4 + Der Versuch dauerte sieben Jahre.
5 + Heute gibt es wieder mehr helle Falter.
5 - Dunkle Birkenspanner sind heute überall häufig.
? Birkenspanner leben nur drei Tage lang.
? In Österreich gibt es keine Birkenspanner.
? Die Falter schmecken den Vögeln bitter.
`,
    wort: `
Ruß = schwarzer Staub, der beim Verbrennen entsteht | eine Farbe zum Malen | eine Krankheit der Bäume
getarnt = schwer zu sehen, weil man wie die Umgebung aussieht | gut geschützt vor Regen | sehr schnell beim Fliegen
Nachkommen = Kinder und Enkel | Freunde | Feinde
`,
    frage: `
1 In welchem Land spielt die Geschichte? => in England
2 Was verbrannten die Fabriken? => Kohle
3 Wann beschrieb man den ersten dunklen Falter in Manchester? => 1848
5 Seit wann gibt es strengere Gesetze für saubere Luft? => seit den 1950er-Jahren
`,
    warum: `
5 Was wäre passiert, wenn die Luft in England schmutzig geblieben wäre? => Die Bäume wären dunkel geblieben. Dann wären auch die meisten Falter weiterhin dunkel.
3 Warum ist der Satz „Die Falter haben sich angepasst“ leicht misszuverstehen? => Es klingt, als hätte sich ein einzelner Falter verändert. In Wirklichkeit überlebten nur die besser getarnten öfter.
`,
    mein: `
Was findest du an diesem Beispiel am erstaunlichsten? => Eine Stelle aus dem Text nennen und den Grund erklären.
`
  });

  T('vu-kelten', {
    t: 'Schatzkammer im Salzberg', art: 'Reportage',
    text: `
Eine Stiege aus Holz :: Tief im Berg über Hallstatt ist es dunkel und kühl. Hier arbeiten Forscherinnen und Forscher aus Wien mit Stirnlampen und kleinen Hämmern. Im Jahr 2003 machten sie einen sensationellen Fund: eine Holzstiege aus der Bronzezeit. Sie ist über 3 000 Jahre alt und so gut erhalten, dass man noch auf ihr gehen könnte.
Salz macht haltbar :: Warum ist das Holz nicht verfault? Das liegt am Salz. Es entzieht allem das Wasser. Bakterien und Pilze können ohne Wasser nicht leben. Deshalb findet man im Berg Dinge, die sonst überall längst verschwunden sind: Schuhe aus Leder, Mützen aus Fell, bunte Stoffe und Tragsäcke für das Salz.
[2] Was gab es zu essen? :: Sogar Essensreste sind erhalten. Die Bergleute aßen oft einen Eintopf aus Gerste, Hirse, Bohnen und Fleisch. Daraus wurde später das Ritschert, das man in Österreich noch heute kocht. In alten Resten entdeckten Forscher vor wenigen Jahren sogar Spuren von Blauschimmelkäse und Bier.
[3] Auch Kinder im Berg :: Kleine Schuhe und winzige Spuren zeigen, dass auch Kinder im Bergwerk arbeiteten. Die Knochen im Gräberfeld erzählen dasselbe: Schon bei Kindern waren die Gelenke abgenützt, weil sie schwere Lasten trugen. Trotzdem waren viele Menschen in Hallstatt wohlhabend. In den Gräbern lagen Schmuck aus Bernstein von der Ostsee und Schwerter mit Griffen aus Elfenbein.
Der Mann im Salz :: Im Jahr 1734 stießen Arbeiter im Berg auf einen toten Mann. Seine Kleidung und seine Haut waren erhalten. Wahrscheinlich war er vor langer Zeit bei einem Unglück verschüttet worden. Damals wusste niemand, wie wertvoll dieser Fund ist. Man begrub ihn auf dem Friedhof. Heute würden Forscher viel dafür geben, ihn untersuchen zu dürfen.
`,
    hx: 'Wie man Salz im Meer gewinnt',
    kreuz: `
1 Was fanden die Forscher 2003? => eine Holzstiege | einen Helm | ein Boot | eine Schatztruhe
2 Warum verfault das Holz im Salzberg nicht? => Das Salz entzieht ihm das Wasser. | Es ist dort zu warm für Bakterien. | Die Forscher haben es lackiert. | Das Holz ist versteinert.
2* Du findest im Garten einen 3 000 Jahre alten Lederschuh. Warum ist das unwahrscheinlich? => Leder verfault in normaler Erde. | Früher gab es keine Schuhe. | Schuhe wurden immer verbrannt. | Leder wurde erst später erfunden.
3 Welches Gericht von heute geht auf das Essen der Bergleute zurück? => das Ritschert | der Kaiserschmarrn | das Gulasch | der Erdäpfelsalat
4* Was zeigt der Bernstein von der Ostsee? => Die Menschen in Hallstatt trieben Handel mit weit entfernten Gegenden. | Die Ostsee reichte vor langer Zeit bis zum Salzberg in Hallstatt. | Kinder sammelten Bernstein im Salzberg. | Die Menschen in Hallstatt waren arm.
5 Was geschah mit dem toten Mann von 1734? => Man begrub ihn auf dem Friedhof. | Man stellte ihn in ein Museum. | Man brachte ihn nach Wien. | Man ließ ihn im Berg liegen.
`,
    haupt: `
Worum geht es im Text vor allem? => um Funde, die das Salz über lange Zeit bewahrt hat | um die Arbeit in einem modernen Bergwerk | um ein Kochbuch aus der Bronzezeit | um einen Unfall von Forschern im Berg
`,
    rf: `
1 + Die Holzstiege stammt aus der Bronzezeit.
1 - Die Forscher arbeiten unter freiem Himmel.
2 + Im Salzberg fand man auch Mützen aus Fell.
2 - Bakterien leben besonders gut im Salz.
3 + In alten Essensresten fand man Spuren von Käse.
4 - Im Bergwerk arbeiteten nur Erwachsene.
5 + Der Mann im Salz hatte noch Haut und Kleidung.
5 - Der Mann im Salz wurde 2003 gefunden.
? Die Holzstiege hat genau 100 Stufen.
? Der Mann im Salz war ein Druide.
? Das Salz wurde auf dem See mit Booten transportiert.
`,
    wort: `
sensationellen = ganz außergewöhnlichen | sehr teuren | ziemlich kleinen
Stirnlampen = Lampen, die man am Kopf trägt | Lampen, die an der Wand hängen | Lampen, die mit Öl brennen
wohlhabend = reich | gesund | fleißig
`,
    frage: `
1 Wie alt ist die Holzstiege ungefähr? => über 3 000 Jahre
2 Was entzieht das Salz allen Dingen? => das Wasser
3 Welche Zutaten hatte der Eintopf? => Gerste, Hirse, Bohnen und Fleisch
5 In welchem Jahr fand man den Mann im Salz? => 1734
`,
    warum: `
5 Warum würde man den Mann im Salz heute nicht einfach begraben? => Man könnte viel von ihm lernen, zum Beispiel über Kleidung, Krankheiten und Essen. Heute kann man solche Funde genau untersuchen.
4 Woran erkennen Forscher, dass Kinder schwer arbeiten mussten? => Man fand kleine Schuhe im Bergwerk, und bei den Kinderskeletten waren die Gelenke abgenützt.
`,
    mein: `
Welcher Fund aus dem Salzberg interessiert dich am meisten? => Einen Fund aus dem Text nennen und sagen, was man daraus lernen kann.
`
  });

  T('vu-aegypten', {
    t: 'Das Grab des jungen Königs', art: 'Infotext',
    text: `
Die letzte Chance :: Seit Jahren suchte der Engländer Howard Carter im Tal der Könige nach einem Grab. Gefunden hatte er fast nichts. Lord Carnarvon, der alles bezahlte, wollte aufhören. Ein einziges Mal durfte Carter noch graben. Da stießen seine Arbeiter am 4. November 1922 auf eine Stufe im Boden. Darunter waren noch mehr Stufen!
„Wunderbare Dinge!“ :: Am Ende der Treppe war eine Tür mit alten Siegeln. Drei Wochen später bohrte Carter ein kleines Loch hinein und hielt eine Kerze davor. „Können Sie etwas sehen?“, fragte Lord Carnarvon. „Ja, wunderbare Dinge!“, antwortete Carter. Überall glänzte Gold. Er hatte das Grab des Pharaos **Tutanchamun** entdeckt.
[2] Tausende Schätze :: In den vier Räumen lagen über 5 000 Gegenstände: Wagen, Betten, Waffen, Spiele, Sandalen und sogar Körbe mit Essen. Der König lag in drei Särgen, die ineinandersteckten. Der innerste war aus reinem Gold. Auf dem Gesicht der Mumie lag die berühmte goldene Maske. Carter brauchte zehn Jahre, bis alles gezeichnet, fotografiert und ausgeräumt war.
[3] Der Fluch des Pharaos? :: Wenige Monate nach der Entdeckung starb Lord Carnarvon. Die Zeitungen schrieben sofort von einem Fluch, der alle trifft, die das Grab stören. Das verkaufte sich gut. In Wahrheit hatte sich ein Insektenstich entzündet, und wirksame Medikamente gab es noch nicht. Die meisten anderen, die beim Öffnen dabei waren, lebten noch viele Jahre. Carter selbst starb erst 1939.
Wer war Tutanchamun? :: Tutanchamun wurde schon als Kind König, mit ungefähr neun Jahren. Er starb mit etwa 18 oder 19. Zu seiner Zeit war er kein besonders wichtiger Pharao. Berühmt ist er nur, weil sein Grab fast unversehrt blieb. Die meisten anderen Königsgräber wurden schon vor langer Zeit ausgeraubt.
`,
    hx: 'So wurde eine Pyramide gebaut',
    kreuz: `
1 Was fanden die Arbeiter am 4. November 1922? => eine Stufe im Boden | eine goldene Maske | eine alte Kerze | einen Brief des Königs
1* Warum war es für Carter so wichtig, gerade jetzt etwas zu finden? => Ohne einen Fund hätte er nicht weitergraben dürfen. | Das Tal der Könige wurde bald vom Nil überflutet. | Andere Forscher waren schon am Ziel. | Der König wartete auf die Schätze.
2 Womit leuchtete Carter in das Grab? => mit einer Kerze | mit einer Taschenlampe | mit einem Spiegel | mit einer Fackel
3 Woraus war der innerste Sarg? => aus Gold | aus Holz | aus Stein | aus Silber
4* Warum schrieben die Zeitungen von einem Fluch? => Unheimliche Geschichten werden gern gekauft und gelesen. | Carter hatte ihnen befohlen, das jeden Tag zu schreiben. | Auf der Maske stand eine Warnung. | Alle Arbeiter waren plötzlich krank.
5 Warum ist Tutanchamun heute so berühmt? => Sein Grab war fast unversehrt. | Er baute die größte Pyramide. | Er regierte länger als alle anderen. | Er gewann viele Kriege.
`,
    haupt: `
Worum geht es in dem Text? => um die Entdeckung eines Königsgrabes | um das tägliche Leben in Ägypten | um den Bau der Pyramiden | um eine erfundene Gruselgeschichte
`,
    rf: `
1 + Lord Carnarvon bezahlte die Suche.
1 - Carter hatte schon am ersten Tag Glück.
2 + Carter schaute durch ein kleines Loch in das Grab.
2 - Das Grab war völlig leer.
3 + Im Grab lagen auch Spiele.
4 - Carter starb kurz nach der Entdeckung.
5 + Tutanchamun wurde schon als Kind König.
5 - Alle Königsgräber blieben bis heute unversehrt.
? Carter sprach fließend Arabisch.
? Tutanchamun hatte einen Hund.
? Die Maske wiegt mehr als 20 Kilogramm.
`,
    wort: `
unversehrt = nicht beschädigt | sehr alt | gut versteckt
Siegeln = Zeichen, die in Ton gedrückt sind und zeigen, dass verschlossen ist | Tieren aus dem Meer | Schlüsseln aus Eisen
Fluch = eine böse Verwünschung | eine lange Reise | ein altes Lied
`,
    frage: `
2 Was antwortete Carter, als er in das Grab schaute? => „Ja, wunderbare Dinge!“
3 Wie viele Gegenstände lagen im Grab? => über 5 000
4 Woran starb Lord Carnarvon wirklich? => an einem entzündeten Insektenstich
5 Wie alt war Tutanchamun, als er König wurde? => ungefähr neun Jahre
`,
    warum: `
5 Warum ist ein Grab, das nicht ausgeraubt wurde, für die Forschung so wertvoll? => Alles liegt noch an seinem Platz. So erfährt man, was man einem König mitgab und wie er lebte.
4 Wie kann man zeigen, dass es keinen Fluch gab? => Die meisten, die dabei waren, lebten noch viele Jahre, auch Carter. Für den Tod von Lord Carnarvon gibt es eine medizinische Erklärung.
`,
    mein: `
War es richtig, das Grab zu öffnen und auszuräumen? => Eine klare Meinung mit Gründen, zum Beispiel: Wir lernen viel. Oder: Ein Grab ist ein Ort der Ruhe.
`
  });

  T('vu-skelett', {
    t: 'Wie ein Knochen wieder heilt', art: 'Interview (erfunden)',
    text: `
Ein Sturz mit Folgen :: Samira aus der 1b ist beim Skaten gestürzt. Ihr Unterarm ist gebrochen. In der Schülerzeitung stellt sie ihrer Ärztin Fragen. // **Samira:** Frau Doktor, warum bricht ein Knochen überhaupt? // **Ärztin:** Knochen sind sehr stabil, aber auch ein bisschen biegsam. Bei einem Sturz auf die Hand kann der Druck zu groß werden. Dann bricht er wie ein Ast.
Ein Blick in den Arm :: **Samira:** Woher wussten Sie, dass er gebrochen ist? // **Ärztin:** Von außen sieht man nur, dass der Arm geschwollen ist. Deshalb haben wir ein Röntgenbild gemacht. Die Strahlen gehen durch Haut und Muskeln leicht hindurch, durch Knochen aber kaum. Darum erscheinen Knochen auf dem Bild weiß. Entdeckt hat die Strahlen Wilhelm Conrad Röntgen im Jahr 1895.
[2] Eine Baustelle im Körper :: **Samira:** Was passiert jetzt in meinem Arm? // **Ärztin:** Dort ist eine richtige Baustelle! Zuerst bildet sich an der Bruchstelle ein weiches Gewebe, eine Art Kleber. Dann lagert der Körper Kalk ein, und die Stelle wird hart. Zum Schluss wird der Knochen wieder in die richtige Form gebracht. Das dauert viele Monate.
[3] Kinder heilen schneller :: **Samira:** Mein Opa hatte seinen Gips viel länger als ich. // **Ärztin:** Das stimmt. Bei Kindern wachsen die Knochen noch, deshalb heilen sie rascher. Ein Unterarm braucht bei dir etwa vier bis sechs Wochen, bei einem älteren Menschen deutlich länger. Kinderknochen sind außerdem biegsamer. Manchmal brechen sie nur auf einer Seite, wie ein grüner Zweig. Wir nennen das „Grünholzbruch“.
Was hilft dem Knochen? :: **Samira:** Kann ich selbst etwas tun? // **Ärztin:** Ja! Halte den Gips trocken und den Arm ruhig. Iss Käse oder Joghurt, darin ist Kalk. Geh viel ins Freie, denn mit Sonnenlicht bildet deine Haut Vitamin D. Und wenn der Gips weg ist: Dein Arm wird dünner sein, weil die Muskeln Pause hatten. Mit Bewegung kommt die Kraft zurück. // **Samira:** Danke! Beim Skaten trage ich jetzt Handschützer.
`,
    hx: 'Samira kauft ein neues Skateboard',
    kreuz: `
1 Wie hat sich Samira verletzt? => beim Skaten | beim Turnen | beim Schifahren | beim Fußball
2 Warum sind Knochen auf dem Röntgenbild weiß? => Die Strahlen kommen kaum durch sie hindurch. | Knochen leuchten im Dunkeln von selbst. | Man malt sie nachher weiß an. | Der Gips färbt das Bild weiß.
2* Warum reicht es nicht, den Arm nur von außen anzuschauen? => Eine Schwellung verrät nicht, ob der Knochen gebrochen ist. | Die Haut ist nach einem Sturz immer schmutzig. | Ein gebrochener Arm sieht immer gerade aus. | Ohne Gips darf man den Arm nicht berühren.
3 Was lagert der Körper an der Bruchstelle ein? => Kalk | Zucker | Fett | Eisen
4* Warum heißt der Bruch „Grünholzbruch“? => Ein frischer Zweig bricht auch oft nur auf einer Seite. | Der Arm wird an der gebrochenen Stelle grün und blau. | Der Gips wird mit Holz verstärkt. | Der Bruch passiert meistens im Wald.
5 Warum ist der Arm nach dem Gips dünner? => Die Muskeln wurden nicht benutzt. | Der Gips hat Haut abgerieben. | Der Knochen ist geschrumpft. | Samira hat zu wenig Käse gegessen.
`,
    haupt: `
Was erfährt man in dem Interview vor allem? => wie ein gebrochener Knochen erkannt wird und heilt | wie man Ärztin wird und wo man das lernen kann | warum Skaten verboten werden soll | wie viele Knochen der Mensch hat
`,
    rf: `
1 + Knochen sind ein bisschen biegsam.
1 - Samira hat sich das Bein gebrochen.
2 + Der Arm war geschwollen.
2 - Röntgen entdeckte die Strahlen im Jahr 1995.
3 - Der Knochen hat schon nach einer Woche wieder seine Form.
4 + Kinderknochen heilen schneller als Knochen älterer Menschen.
5 + Käse und Joghurt enthalten Kalk.
5 - Der Gips darf ruhig nass werden.
? Samira hat bei dem Sturz einen Helm getragen.
? Samiras Gips ist blau.
? Die Ärztin arbeitet in Graz.
`,
    wort: `
geschwollen = dicker geworden | kalt geworden | kürzer geworden
rascher = schneller | schöner | seltener
Gewebe = Material, aus dem Teile des Körpers bestehen | ein Stoff für Kleider | ein Verband aus Papier
`,
    frage: `
1 Welcher Körperteil ist gebrochen? => der Unterarm
2 Wer entdeckte die Röntgenstrahlen? => Wilhelm Conrad Röntgen
4 Wie lange braucht ein gebrochener Unterarm bei Kindern? => etwa vier bis sechs Wochen
5 Was trägt Samira jetzt beim Skaten? => Handschützer
`,
    warum: `
5 Hat Samira aus dem Unfall etwas gelernt? Woran erkennst du das? => Ja. Sie trägt beim Skaten jetzt Handschützer, damit so etwas nicht mehr passiert.
3 Warum sagt die Ärztin, im Arm sei eine Baustelle? => Der Körper repariert den Knochen Schritt für Schritt: zuerst weich, dann hart, dann die richtige Form. Das erinnert an das Bauen.
`,
    mein: `
Sollen beim Skaten Helm und Schützer Pflicht sein? => Eine klare Meinung mit Gründen, zum Beispiel Sicherheit oder eigene Entscheidung.
`
  });

  T('vu-geld', {
    t: 'Taschengeld nur gegen Arbeit?', art: 'Beiträge aus einem Forum (erfunden)',
    text: `
Die Frage von Jonas :: **Jonas, 11:** Hallo! Ich bekomme 20 Euro Taschengeld im Monat, einfach so. Jetzt sagt mein Vater, ab Jänner gibt es Geld nur noch, wenn ich im Haushalt helfe: 1 Euro für den Geschirrspüler, 2 Euro fürs Staubsaugen. Ist das bei euch auch so? Ich finde das unfair!
Dafür: Wer arbeitet, wird bezahlt :: **Leonie, 12:** Bei uns ist das so, und ich finde es super. Erwachsene bekommen ihr Geld auch nicht geschenkt. Seit ich dafür arbeite, überlege ich viel besser, was ich kaufe. Früher war mein Geld nach einer Woche weg. Jetzt spare ich auf ein Fahrrad und habe schon 85 Euro.
Dagegen: Helfen gehört dazu :: **Emre, 13:** Ich sehe das anders. Wir wohnen alle zusammen, also helfen auch alle mit. Meine Mama bekommt fürs Kochen auch kein Geld! Taschengeld ist zum Lernen da. Wenn ich mir einen Blödsinn kaufe, ist es weg, und ich merke mir das. Dafür brauche ich aber jeden Monat gleich viel.
[2] Eine Mutter mischt sich ein :: **Sandra K.:** Ich habe drei Kinder und beides ausprobiert. Mit der Bezahlung gab es nur Streit: Wer hat öfter gesaugt? Warum bekommt die Kleine genauso viel? Irgendwann fragte mein Sohn: „Was zahlst du mir, wenn ich mein Zimmer aufräume?“ Da haben wir wieder aufgehört.
[3] Was sagen Fachleute? :: **Team Jugendberatung:** Viele Fachleute raten: Taschengeld soll regelmäßig, pünktlich und ohne Bedingungen kommen. So lernt ein Kind zu planen. Normale Hilfe im Haushalt gehört für alle dazu. Für besondere Arbeiten, etwa Autowaschen oder Rasenmähen, kann man extra etwas bekommen. Wichtig ist, dass alle vorher gemeinsam darüber reden. Vielleicht setzt du dich mit deinem Vater an einen Tisch, Jonas, und ihr schreibt eure Regeln auf.
`,
    hx: 'Jonas kauft sich ein Handy',
    kreuz: `
1 Wie viel Taschengeld bekommt Jonas jetzt im Monat? => 20 Euro | 1 Euro | 85 Euro | 2 Euro
2 Worauf spart Leonie? => auf ein Fahrrad | auf ein Handy | auf eine Reise | auf einen Hund
2* Was hat sich bei Leonie geändert, seit sie für ihr Geld arbeitet? => Sie geht vorsichtiger mit Geld um. | Sie hat keine Zeit mehr für die Schule. | Sie streitet öfter mit den Eltern. | Sie gibt mehr Geld aus als früher.
3 Wozu ist Taschengeld laut Emre da? => zum Lernen | zum Sparen für später | als Lohn für Arbeit | als Geschenk der Großeltern
4 Warum hat Sandra K. mit der Bezahlung aufgehört? => Es gab zu viel Streit. | Sie hatte kein Geld mehr. | Die Kinder waren zu klein. | Der Vater war dagegen.
5* Welcher Meinung ist das Team Jugendberatung am nächsten? => der Meinung von Emre | der Meinung von Leonie | der Meinung von Jonas' Vater | keiner einzigen
`,
    haupt: `
Worüber wird in den Beiträgen diskutiert? => ob man sich Taschengeld verdienen muss | wie viel ein Fahrrad kosten darf | ob Kinder staubsaugen können | wie man sein Zimmer aufräumt
`,
    rf: `
1 + Für das Staubsaugen soll Jonas 2 Euro bekommen.
1 - Jonas findet die neue Regel gut.
2 + Früher war Leonies Geld nach einer Woche weg.
3 - Emre findet, dass nur die Eltern im Haushalt helfen sollen.
3 + Emre will jeden Monat gleich viel Geld bekommen.
4 - Sandra K. hat nur ein Kind.
5 + Für besondere Arbeiten kann es extra Geld geben.
5 - Fachleute raten, Taschengeld an gute Noten zu binden.
? Emre bekommt 15 Euro Taschengeld.
? Jonas hat eine Schwester.
? Leonie bekommt ihr Geld jeden Freitag.
`,
    wort: `
unfair = ungerecht | lustig | normal
regelmäßig = immer in gleichen Abständen | nur zu Weihnachten | ganz selten
Bedingungen = Dinge, die man vorher erfüllen muss | Münzen und Scheine | freundliche Worte
`,
    frage: `
1 Ab wann soll die neue Regel bei Jonas gelten? => ab Jänner
2 Wie viel hat Leonie schon gespart? => 85 Euro
4 Was fragte der Sohn von Sandra K.? => was sie ihm zahlt, wenn er sein Zimmer aufräumt
5 Wie soll Taschengeld laut den Fachleuten kommen? => regelmäßig, pünktlich und ohne Bedingungen
`,
    warum: `
3 Warum erwähnt Emre, dass seine Mama fürs Kochen kein Geld bekommt? => Er will zeigen, dass jeder in der Familie mithilft, ohne bezahlt zu werden. Das ist sein Grund gegen die Bezahlung.
4 Warum war die Frage des Sohnes für Sandra K. ein Warnzeichen? => Er wollte nur noch helfen, wenn er Geld bekommt, sogar bei seinem eigenen Zimmer.
`,
    mein: `
Wem gibst du recht, Leonie oder Emre? => Eine klare Entscheidung mit mindestens einem Grund aus dem Forum und einem eigenen Beispiel.
Was würdest du Jonas antworten? => Ein Rat, der auf seine Frage eingeht, mit einem Grund.
`
  });

  T('vu-recycling', {
    t: 'Reparieren statt wegwerfen', art: 'Zeitungsbericht (erfunden)',
    text: `
Ein Toaster bekommt eine zweite Chance :: **Lindental.** Samstag, 14 Uhr, im Pfarrsaal riecht es nach Kaffee. Auf langen Tischen liegen Schraubenzieher, Lötkolben und Nähzeug. Frau Berger hat ihren Toaster mitgebracht. „Er ist elf Jahre alt und geht plötzlich nicht mehr“, sagt sie. Zwanzig Minuten später springt das Brot wieder heraus. Alle klatschen.
So funktioniert das Repair-Café :: Einmal im Monat treffen sich hier Leute, die gut reparieren können, mit Leuten, die etwas Kaputtes haben. Man repariert gemeinsam. Das kostet nichts, nur Ersatzteile muss man bezahlen. Eine Spende für den Kuchen ist willkommen. An diesem Samstag kamen 31 Menschen. 22 Geräte liefen am Ende wieder.
[2] Die Idee kommt aus den Niederlanden :: Das erste Repair-Café gab es 2009 in Amsterdam. Eine Journalistin ärgerte sich, dass so viele Dinge im Müll landen, nur weil eine Kleinigkeit kaputt ist. Heute gibt es weltweit Tausende solcher Treffen, auch in vielen Orten in Österreich.
[3] Warum gehen Dinge so schnell kaputt? :: „Früher waren Geräte verschraubt, heute sind sie oft verklebt“, erklärt Herr Novak, der früher Elektriker war. „Dann kommt man nicht hinein, ohne etwas zu zerbrechen.“ Manchmal kostet ein Ersatzteil mehr als ein neues Gerät. Die EU will das ändern: Hersteller mancher Geräte müssen nun jahrelang Ersatzteile anbieten. Beim Handy ist oft nur der Akku schwach.
Auch Kinder helfen mit :: An einem Tisch näht die elfjährige Ida ein Loch in ihrer Jacke zu. Ihre Oma hat es ihr gezeigt. „Jetzt habe ich eine Jacke, die sonst niemand hat“, sagt sie stolz und zeigt auf den bunten Flicken. Das nächste Repair-Café ist am 12. Februar. Gesucht wird noch jemand, der Fahrräder reparieren kann.
`,
    hx: 'Neue Geräte im Sonderangebot',
    kreuz: `
1 Was hat Frau Berger mitgebracht? => einen Toaster | eine Jacke | ein Fahrrad | ein Handy
2 Was muss man im Repair-Café bezahlen? => nur die Ersatzteile | den Eintritt | jede Arbeitsstunde | den Kaffee und den Kuchen
2* Wie viele Geräte konnten an diesem Samstag nicht repariert werden, wenn jeder Gast eines mitbrachte? => 9 | 22 | 31 | 53
3 Warum gründete die Journalistin das erste Repair-Café? => Sie ärgerte sich über den vielen Müll. | Sie wollte Geräte verkaufen. | Sie suchte Arbeit als Elektrikerin. | Ihr Toaster war gestohlen worden.
4* Warum sind verklebte Geräte ein Problem? => Man kann sie kaum öffnen, ohne sie zu beschädigen. | Sie sind schwerer als verschraubte Geräte. | Der Kleber ist teurer als das Gerät. | Sie dürfen nicht verkauft werden.
5* Warum ist Ida stolz auf ihre Jacke? => Sie hat sie selbst repariert, und sie sieht besonders aus. | Sie hat sie bei einem Spiel im Repair-Café gewonnen. | Die Jacke war sehr teuer. | Ihre Oma hat die Jacke gestrickt.
`,
    haupt: `
Welche Absicht hat der Bericht wahrscheinlich? => Er will zeigen, dass Reparieren sinnvoll ist und Spaß macht. | Er will davor warnen, alte Toaster noch zu benutzen. | Er will neue Geräte verkaufen. | Er will sich über den Pfarrsaal beschweren.
`,
    rf: `
1 + Das Treffen findet im Pfarrsaal statt.
1 - Der Toaster von Frau Berger ist ganz neu.
2 + Das Repair-Café gibt es einmal im Monat.
2 - Am Samstag kamen 22 Menschen.
3 + Das erste Repair-Café war in Amsterdam.
4 - Herr Novak war früher Lehrer.
5 + Ida hat einen bunten Flicken auf der Jacke.
5 - Im Repair-Café gibt es genug Leute, die Fahrräder reparieren.
? Der Kuchen wurde von der Bürgermeisterin gebacken.
? Ida möchte später Schneiderin werden.
? Herr Novak hat sein Handy selbst gebaut.
`,
    wort: `
Ersatzteile = neue Teile für die kaputten | Teile, die übrig bleiben | Teile aus Schokolade
Flicken = ein Stück Stoff, das ein Loch zudeckt | ein Knopf aus Metall | eine Tasche mit Reißverschluss
willkommen = Man freut sich darüber. | Man muss sie zahlen. | Sie ist verboten.
`,
    frage: `
1 Wie lange dauerte die Reparatur des Toasters? => zwanzig Minuten
2 Wie viele Geräte liefen am Ende wieder? => 22
3 Wann gab es das erste Repair-Café? => 2009
5 Wann ist das nächste Repair-Café? => am 12. Februar
`,
    warum: `
2 Welche Vorteile hat das Repair-Café für die Umwelt und für die Menschen? => Es gibt weniger Müll und man spart Rohstoffe. Die Menschen sparen Geld, lernen etwas und treffen einander.
4 Warum kaufen viele Menschen lieber ein neues Gerät, als das alte zu reparieren? => Ein Ersatzteil ist oft teuer oder schwer zu bekommen, und viele Geräte lassen sich kaum öffnen.
`,
    mein: `
Würdest du zu einem Repair-Café gehen? Was würdest du mitnehmen? => Eine klare Antwort mit Beispiel und Grund.
`
  });

  T('vu-orient', {
    t: 'Verlaufen in Fès', art: 'Reiseblog (erfunden)',
    text: `
Das Handy hilft hier nicht :: Heute waren wir in der Altstadt von Fès in Marokko. Sie heißt Medina und ist über tausend Jahre alt. Es gibt dort Tausende Gassen, manche sind so schmal, dass ich beide Mauern gleichzeitig berühren konnte. Nach zehn Minuten hatten wir uns verlaufen. Das Handy zeigte uns mitten in einem Haus an.
Achtung, Esel! :: Autos gibt es in der Medina keine, die Gassen sind zu eng. Alles wird mit Eseln, Maultieren und Handkarren gebracht: Cola, Teppiche, sogar ein Kühlschrank! Ruft jemand „Balak!“, musst du schnell zur Seite springen. Das heißt „Achtung!“. Ich habe das Wort heute ungefähr fünfzigmal gehört.
[2] Bunte Becken, strenger Geruch :: Von einer Dachterrasse schauten wir auf die Gerberei hinunter. In runden Steinbecken wird Leder gegerbt und gefärbt, rot, gelb, braun, so wie vor Hunderten Jahren. Die Männer stehen bis zu den Knien in der Farbe. Am Eingang bekam jeder einen Zweig Minze in die Hand. Zuerst wusste ich nicht, warum. Dann kam der Wind aus der falschen Richtung!
[3] Schatten, Ruhe, Wasser :: Ein Junge namens Yassin brachte uns zurück und lud uns zu seiner Familie ein. Von außen war das Haus nur eine graue Mauer mit einer Tür. Innen war ein Hof mit einem Brunnen, bunten Fliesen und einem Orangenbaum. Alle Zimmer öffnen sich zum Hof. Es war still und angenehm kühl, obwohl es draußen über 35 Grad hatte. Yassins Mutter schenkte uns Minztee ein, sehr heiß und sehr süß.
Mein Fazit :: Am Anfang wollte ich nur schnell wieder hinaus. Jetzt würde ich mich am liebsten morgen noch einmal verlaufen. Mein Tipp: Merkt euch eines der großen Stadttore und fragt die Leute. Und handelt auf dem Markt immer mit einem Lächeln! Mama hat für eine Lampe am Ende nur die Hälfte bezahlt.
`,
    hx: 'Unser Hotel hat einen Pool',
    kreuz: `
1 Wie nennt man die Altstadt? => Medina | Balak | Gerberei | Yassin
1* Warum half das Handy nicht weiter? => In den engen Gassen zeigte es den falschen Ort an. | Der Akku war schon nach zehn Minuten ganz leer. | Handys sind in der Altstadt verboten. | Die Familie hatte das Handy verloren.
2 Warum fahren in der Medina keine Autos? => Die Gassen sind zu eng. | Die Esel erschrecken sonst. | Benzin ist dort zu teuer. | Der König hat es verboten.
3* Wozu bekamen die Besucher einen Zweig Minze? => zum Riechen, weil es bei der Gerberei stinkt | zum Kochen für den Tee am Abend | als Eintrittskarte für die Dachterrasse | als Geschenk für die Arbeiter
4 Warum war es im Haus von Yassin angenehm? => Der Hof war still und kühl. | Es gab eine große Klimaanlage. | Alle Fenster waren offen zur Straße. | Das Haus lag außerhalb der Stadt.
5 Was hat Mama auf dem Markt gekauft? => eine Lampe | einen Teppich | eine Ledertasche | Minztee
`,
    haupt: `
Wie verändert sich die Stimmung im Text? => Zuerst ist die Stadt fremd, am Ende gefällt sie dem Kind sehr. | Zuerst ist es lustig, am Ende hat das Kind Angst. | Das Kind ist die ganze Zeit gelangweilt. | Das Kind will von Anfang bis Ende nur nach Hause.
`,
    rf: `
1 + Manche Gassen sind sehr schmal.
1 - Fès liegt in Ägypten.
2 + Mit Eseln werden sogar Kühlschränke transportiert.
2 - „Balak“ bedeutet „Guten Tag“.
3 + In der Gerberei wird Leder gefärbt.
4 - Von außen sieht das Haus sehr prächtig aus.
5 + Das Kind würde gern noch einmal in die Medina gehen.
5 - Auf dem Markt haben alle Waren feste Preise.
? Yassin spricht sehr gut Deutsch.
? Die Familie bleibt zwei Wochen in Marokko.
? In der Medina gibt es mehr als 300 Moscheen.
`,
    wort: `
gleichzeitig = zur selben Zeit | nacheinander | mit Mühe
schmal = nicht breit | nicht hoch | nicht alt
handelt = über den Preis verhandelt | mit den Händen arbeitet | laut schreit
`,
    frage: `
1 Wie alt ist die Medina von Fès? => über tausend Jahre
2 Was heißt „Balak“? => Achtung
4 Was steht im Hof des Hauses? => ein Brunnen und ein Orangenbaum
5 Was soll man sich in der Medina merken? => eines der großen Stadttore
`,
    warum: `
2 Warum passen Esel besser in die Medina als Lieferwagen? => Sie sind schmal genug für die engen Gassen und können auch über Stufen gehen.
4 Warum baut man in heißen Ländern Häuser mit Innenhof? => Die Mauern halten Hitze, Lärm und Blicke ab. Im Hof gibt es Schatten und Wasser, das kühlt.
`,
    mein: `
Würdest du lieber in einer Medina oder in einer modernen Stadt wohnen? => Eine klare Entscheidung mit Gründen aus dem Text.
`
  });
})();
