/* Englisch – neue Themen für die 3. und 4. Klasse:
   Mixed tenses, Phrasal verbs, Word fields 3/4 (environment, media, jobs, health, travel, feelings). */
(function () {
  const E = { fach: 'englisch', lang: 'en' };
  const def = (o) => UB.simple(Object.assign({}, E, o));

  // ================================================================ Mixed tenses
  def({
    id: 'e-tenses', area: 'e-grammar', title: 'Mixed tenses', klassen: [3, 4], img: 'MiniHoS_Planen_Kalender',
    merk: '<b>Zuerst die Zeit klären, dann die Form bilden.</b> <b>Present simple</b> (every day, usually): She works. <b>Present progressive</b> (now, at the moment): She is working. <b>Past simple</b> (yesterday, ago, last …): She worked / went. <b>Past progressive</b> (while, when …): She was working when I came. <b>Present perfect</b> (since, already, yet, ever): She has worked. <b>Past perfect</b> (vor einem anderen Ereignis in der Vergangenheit): She had worked before I came. <b>Future</b>: Plan = going to, spontan oder Vermutung = will.',
    pools: {
      signal: `every day|PS
usually|PS
on Mondays|PS
once a week|PS
twice a year|PS
every summer|PS
sometimes|PS
at the moment|PC
right now|PC
Look!|PC
Listen!|PC
Be quiet!|PC
yesterday|PA
last week|PA
two days ago|PA
in 2019|PA
last night|PA
when I was five|PA
a year ago|PA
yesterday evening|PA
since 2020|PP
since Monday|PP
already|PP
not … yet|PP
so far|PP
ever|PP`,
      which: `My brother **plays** the drums in a band.|PS
Water **boils** at 100 degrees.|PS
We usually **have** lunch at one o'clock.|PS
Emma **doesn't like** horror films.|PS
Our bus **leaves** at 7:15 every morning.|PS
Look, it **is snowing**!|PC
I can't talk now. I **am doing** my homework.|PC
Why **are** you **laughing**?|PC
Be quiet, the baby **is sleeping**.|PC
Dad **is cooking** at the moment.|PC
We **went** to Rome last summer.|PA
**Did** you **see** the match yesterday?|PA
My phone **broke** two days ago.|PA
She **didn't call** me last night.|PA
They **moved** to Graz in 2021.|PA
I **have** never **been** to London.|PP
**Have** you **finished** your homework yet?|PP
We **have lived** here since 2018.|PP
Tom **has** just **lost** his keys.|PP
She **has** already **seen** this film.|PP`,
      choose1: `I usually {walk|am walking} to school, but today I {am taking|take} the bus.
Look! Two dogs {are playing|play} in our garden.
Last year we {spent|spend} a week in Croatia.
My sister {works|is working} in a bank. She likes her job.
Shh! I {am trying|try} to read.
We {had|have} a maths test yesterday.
Tim often {forgets|is forgetting} his PE clothes.
What {are you doing|do you do} right now?
{Did you watch|Do you watch} the film last night?
My grandma {doesn't have|isn't having} a computer.
It {was|is} very cold last night.
Mia can't come to the phone. She {is having|has} a shower.
How often {do you go|are you going} swimming?
We {bought|buy} a new car two weeks ago.
Every Friday they {play|are playing} volleyball in the gym.
Listen! Somebody {is singing|sings} in the bathroom.
I {didn't eat|don't eat} breakfast this morning, so I was hungry at school.
The sun {rises|is rising} in the east.`,
      ppps: `I [have never eaten:never / eat] sushi. What is it like?
We [visited:visit] the zoo last Sunday.
[Have you ever been:you / ever / be] to Italy?
She [broke:break] her arm two weeks ago.
Tom [has lived:live] in this house since 2015.
I [have already done:already / do] my homework. Can I go out now?
When [did you buy:you / buy] this jacket?
They [haven't arrived:not arrive] yet.
My parents [met:meet] in 2004.
Look! Somebody [has broken:break] the window.
We [didn't have:not have] any homework yesterday.
He [has been:be] ill since Monday.
I [lost:lose] my wallet last Friday.
[Have you finished:you / finish] the book yet?
Our teacher [has just left:just / leave]. You can see her car over there.
Mozart [wrote:write] more than 600 pieces of music.
I [haven't seen:not see] Lisa since the holidays.
The match [started:start] ten minutes ago.`,
      pastprog: `I [was sleeping:sleep] when the alarm [rang:ring].
While we [were waiting:wait] for the bus, it [started:start] to rain.
She [was cooking:cook] when she [cut:cut] her finger.
What [were you doing:you / do] at eight o'clock last night?
They [were playing:play] football when Tom [fell:fall] over.
While Dad [was driving:drive], his phone [rang:ring].
We [saw:see] a deer while we [were walking:walk] through the forest.
When I [came:come] home, my sister [was watching:watch] a film.
He [lost:lose] his phone while he [was running:run].
The sun [was shining:shine] when we [left:leave] the house.
I [was having:have] a shower when somebody [knocked:knock] at the door.
The students [were talking:talk] when the teacher [came:come] in.`,
      fut: `Look at those clouds! It {is going to|will} rain.
The phone is ringing. – OK, I {will|am going to} answer it.
I have already bought the tickets. We {are going to|will} see a musical.
I think Austria {will|is going to} win the match.
Mum has bought paint. She {is going to|will} paint the kitchen.
This bag is so heavy! – Wait, I {will|am going to} help you.
We have a plan for the summer: We {are going to|will} travel to Ireland.
It's cold in here. – I {will|am going to} close the window.
Be careful! You {are going to|will} fall!
Maybe people {will|are going to} live on Mars one day.
Tim has saved money. He {is going to|will} buy a new bike.
I'm sure you {will|are going to} like this book.`,
      story: `Last Saturday Ben and I [went:go] to the lake. While we [were swimming:swim], somebody [stole:steal] our bikes! Since then we [have walked:walk] to school every day.
Emma [loves:love] animals. She [has had:have] a rabbit since she was six. At the moment she [is feeding:feed] it. Last week it [ran:run] away, but she found it.
My cousin [lives:live] in Dublin. We [visited:visit] him last Easter. While we [were walking:walk] by the sea, we [saw:see] three dolphins. I will never forget it!
Look at Leo! He [is wearing:wear] a cast. He [broke:break] his leg last week when he [was skiing:ski]. He [hasn't been:not be] at school since then.
I usually [get:get] up at half past six, but yesterday I [didn't hear:not hear] the alarm. When I woke up, my mum [was having:have] breakfast. I [ran:run] to the bus stop, but the bus was gone.
Our band [has played:play] together since 2023. We [practise:practise] every Friday. Two weeks ago we [gave:give] our first concert. While we [were playing:play], the lights went out!`,
      pperf: `When we arrived at the cinema, the film [had already started:already / start].
She couldn't get in because she [had lost:lose] her key.
After he [had finished:finish] his homework, he went out.
I was nervous because I [had never flown:never / fly] before.
The garden was wet because it [had rained:rain] all night.
When the police came, the thief [had disappeared:disappear].
After they [had eaten:eat] dinner, they played cards.
Tom didn't want to see the film because he [had seen:see] it twice.
By the time we got home, the ice cream [had melted:melt].
She was tired because she [had slept:sleep] badly.
He failed the test because he [hadn't studied:not study].
We were late because the bus [hadn't come:not come].`,
      error: `I am knowing the answer. => I know the answer.
She live in Vienna since 2015. => She has lived in Vienna since 2015.
We have gone to Italy last summer. => We went to Italy last summer.
What do you do at the moment? => What are you doing at the moment?
He didn't went to school yesterday. => He didn't go to school yesterday.
I have seen this film last week. => I saw this film last week.
Look! It rains. => Look! It is raining.
Did you ever been to London? => Have you ever been to London?
While I had a shower, the phone rang. => While I was having a shower, the phone rang.
My mum is working in a hospital every day. => My mum works in a hospital every day.
When did you bought this phone? => When did you buy this phone?
I will to help you. => I will help you.
They are friends since 2019. => They have been friends since 2019.
He don't like coffee. => He doesn't like coffee.
Yesterday I meet my friends. => Yesterday I met my friends.
We was waiting for you. => We were waiting for you.
She has went home. => She has gone home.
Does he plays the guitar? => Does he play the guitar?`,
      about: `What do you usually do after school? => e.g. I usually have lunch and then I do my homework.
What are you wearing today? => e.g. I am wearing jeans and a blue jumper.
What did you do last weekend? => e.g. I played football and visited my grandparents.
Have you ever been to another country? => e.g. Yes, I have. I have been to Italy.
What are you going to do next summer? => e.g. I am going to visit my cousin in Germany.
What were you doing at seven o'clock yesterday evening? => e.g. I was having dinner with my family.
How long have you known your best friend? => e.g. I have known my best friend since 2020.
What do you think you will do in ten years? => e.g. I think I will work with animals.
When did you get your first mobile phone? => e.g. I got my first phone when I was ten.
What is your teacher doing right now? => e.g. My teacher is helping another student.
What had you already learned before you started school? => e.g. I had already learned to ride a bike.
What have you already done today? => e.g. I have already had breakfast and written a test.`,
      asks: `Tom went to the dentist. → Where … ? => Where did Tom go?
She has lived here since 2019. → How long … ? => How long has she lived here?
They are waiting for the bus. → What … ? => What are they waiting for?
He gets up at six o'clock. → When … ? => When does he get up?
I was watching TV at nine. → What … at nine? => What were you doing at nine?
We are going to fly to Spain. → Where … ? => Where are you going to fly (to)?
She bought a bike. → What … ? => What did she buy?
The shop opens at nine. → What time … ? => What time does the shop open?
He has been to London twice. → How often … ? => How often has he been to London?
They will arrive tomorrow. → When … ? => When will they arrive?
I am reading a comic. → What … ? => What are you reading?
Mia found the key. → Who … ? => Who found the key?`
    },
    levels: {
      1: {
        ichkann: ['Du erkennst Signalwörter.', 'Du erkennst die Zeitform.', 'Du wählst zwischen present und past.'],
        tasks: [
          { type: 'sort', pool: 'signal', cover: true, keys: ['PS', 'PC', 'PA', 'PP'], n: 12, opts: [['PS', 'present simple'], ['PC', 'present progressive'], ['PA', 'past simple'], ['PP', 'present perfect']], title: 'Signal words', instr: 'Write the signal words in the correct column.' },
          { type: 'choice', pool: 'which', cover: true, keys: ['PS', 'PC', 'PA', 'PP'], n: 6, opts: [['PS', 'pres. simple'], ['PC', 'pres. progr.'], ['PA', 'past simple'], ['PP', 'pres. perfect']], title: 'Which tense is it?', instr: 'Look at the bold words and tick.' },
          { type: 'gap', pool: 'choose1', n: 7, title: 'Choose the correct form.', instr: 'Circle the correct form.' }
        ]
      },
      2: {
        ichkann: ['Du unterscheidest present perfect und past simple.', 'Du unterscheidest past progressive und past simple.'],
        tasks: [
          { type: 'gap', pool: 'ppps', n: 9, title: 'Present perfect or past simple?', instr: 'Fill in the correct form.' },
          { type: 'gap', pool: 'pastprog', n: 6, title: 'Past progressive or past simple?', instr: 'One action was in progress when another one happened.' },
          { type: 'gap', pool: 'fut', n: 6, title: 'will or going to?', instr: 'Circle the correct form.' }
        ]
      },
      3: {
        ichkann: ['Du verwendest in einer Geschichte die passende Zeit.', 'Du findest Fehler bei den Zeitformen.', 'Du antwortest in der richtigen Zeit.'],
        tasks: [
          { type: 'gap', pool: 'story', n: 2, nocards: true, title: 'Four tenses in one story', instr: 'Fill in the correct form of the verbs.' },
          { type: 'error', pool: 'error', n: 6, title: 'Find the mistake', instr: 'There is one mistake in each sentence. Write the correct sentence.' },
          { type: 'pair', pool: 'about', n: 4, nocards: true, title: 'About you', instr: 'Answer in full sentences. Use the same tense as in the question.' }
        ]
      },
      4: {
        ichkann: ['Du verwendest das past perfect.', 'Du stellst Fragen in allen Zeiten.', 'Du verbesserst Fehler.'],
        tasks: [
          { type: 'gap', pool: 'pperf', n: 6, title: 'What had happened before?', instr: 'Fill in the past perfect.' },
          { type: 'pair', pool: 'asks', n: 6, nocards: true, title: 'Ask for the missing information', instr: 'Write the question. Keep the tense.' },
          { type: 'error', pool: 'error', n: 5, title: 'Find the mistake', instr: 'Write the correct sentence.' }
        ]
      }
    }
  });

  // ================================================================ Phrasal verbs
  def({
    id: 'e-phrasal', area: 'e-words', title: 'Phrasal verbs', klassen: [3, 4], img: 'MiniHoS_Forschen_Magnet',
    merk: '<b>Phrasal verb</b> = Verb + kleines Wort (on, off, up, out …). Zusammen haben sie oft eine <b>neue Bedeutung</b>: give = geben, give up = aufgeben. Lerne sie wie eigene Vokabeln, am besten im Satz. <b>Wortstellung:</b> Viele kann man trennen: Turn on the light. / Turn the light on. Mit einem Pronomen (it, them) <b>muss</b> man trennen: Turn <b>it</b> on. Nicht trennbar sind z. B. look for, look after, run out of: I am looking for it.',
    pools: {
      de1: `aufstehen (aus dem Bett) => get up
aufwachen => wake up
einschalten => turn on
ausschalten => turn off
anziehen (eine Jacke) => put on
ausziehen (die Schuhe) => take off
suchen => look for
sich hinsetzen => sit down
aufstehen (vom Sessel) => stand up
zurückkommen => come back
ausgehen, fortgehen => go out
sich beeilen => hurry up
aufheben (vom Boden) => pick up
lauter drehen => turn up
leiser drehen => turn down
weggehen => go away`,
      gap1: `It's cold outside. [Put on] your jacket!
Please [take off] your shoes before you come in.
It's dark in here. Can you [turn on] the light?
Don't forget to [turn off] the TV before you go to bed.
I usually [get up] at half past six.
What are you doing? – I'm [looking for] my glasses. I can't find them.
[Hurry up]! The bus leaves in two minutes.
Please [sit down] and open your books.
Can you [pick up] the pencil? It's on the floor.
The music is too loud. Please [turn down] the radio.
We often [go out] on Friday evenings.
I'm going to the shop, but I'll [come back] in ten minutes.
[Wake up]! It's already nine o'clock.
Everybody has to [stand up] when they sing the song.`,
      part1: `Put {on|up|off} your hat. It's sunny.
Turn {off|up|for} your phone. The lesson is starting.
I am looking {for|on|off} my keys. Where are they?
Hurry {up|on|down}! We are late.
Take {off|on|up} your wet jacket.
What time do you get {up|on|out}?
Come {back|up|for} soon! We'll miss you.
Turn {on|for|down} the computer, please. I need the internet.
Please sit {down|on|off}.
Pick {up|on|off} your rubbish!
Let's go {out|on|down} tonight and see a film.
I can't hear the song. Turn it {up|off|down}, please.`,
      de2: `aufgeben => give up
sich kümmern um => look after
sich freuen auf => look forward to
herausfinden => find out
ausfüllen (ein Formular) => fill in
wegwerfen => throw away
aufwachsen => grow up
aufschreiben => write down
anprobieren => try on
einsteigen (in den Bus) => get on
aussteigen (aus dem Bus) => get off
eine Panne haben => break down
kein … mehr haben => run out of
sich verstehen mit => get on with
nachschlagen => look up
einchecken => check in
weitermachen => go on
aufräumen => tidy up`,
      gap2: `Don't [give up]! You can do it.
Can you [look after] our cat while we are on holiday?
I'm really [looking forward to] the summer holidays.
Please [fill in] this form with your name and address.
Don't [throw away] the bottle. You can use it again.
My grandfather [grew up] on a farm.
These jeans look great. Can I [try on] size 32?
Our car [broke down] on the motorway, so we had to wait for help.
We have [run out of] milk. Can you buy some?
I don't know this word. Let's [look up] the meaning.
You have to [get off] the bus at the next stop.
The detective wants to [find out] who stole the painting.
[Write down] the homework, or you'll forget it.
I [get on with] my sister very well. We never fight.
Your room is a mess. Please [tidy up]!`,
      mean2: `to stop trying => give up
to take care of somebody => look after
to discover something => find out
to become an adult => grow up
to put something in the bin => throw away
to have no more of something => run out of
to stop working (a car or a machine) => break down
to put on clothes to see if they fit => try on
to leave a bus or train => get off
to be happy about something in the future => look forward to
to be good friends with somebody => get on with
to search for a word in a dictionary => look up
to continue => go on
to complete a form => fill in
to try to find something => look for
to clean and put things in order => tidy up`,
      pron: `Turn on the light. => Turn it on.
Put on your shoes. => Put them on.
Take off your cap. => Take it off.
Write down the words. => Write them down.
Pick up the paper. => Pick it up.
Throw away these old magazines. => Throw them away.
Fill in the form. => Fill it in.
Turn off the computer. => Turn it off.
Look up the word. => Look it up.
Try on these trousers. => Try them on.
Turn down the music. => Turn it down.
Give back the books. => Give them back.
Wake up your brother. => Wake him up.
Pick up your sister at the station. => Pick her up at the station.
Look for the keys. => Look for them.
Look after your little brother. => Look after him.`,
      odd3: `Can you look {after|for|up} my dog this weekend? I'm away.
Look {up|after|for} the word in the dictionary.
What are you looking {for|after|up}? – My phone. I've lost it.
I'm looking {forward to|after|up} your party on Saturday.
She got {up|off|on} at six because the train left at seven.
We got {off|up|out of} the train at Salzburg station.
I get {on|off|up} well with my classmates.
The plane took {off|on|up} at 10:45.
He took {off|up|out of} his jacket because it was hot.
Please turn {down|on|up} the volume. The baby is sleeping.
It's too dark to read. Turn {on|down|off} the lamp.
They gave {up|back|on} after two hours because the puzzle was too hard.
Please give {back|up|on} my book. I need it.
My old bike broke {down|up|off} on the way home.`,
      dialog: `Mum: It's seven o'clock. [Wake up]! – Tim: I'm so tired. – Mum: [Get up] and [put on] your clothes. [Hurry up], the bus won't wait!
Lea: Can I [try on] this jumper? – Assistant: Of course. The changing rooms are over there. – Lea: It's too small. I'll [take] it [off] again. – Assistant: Shall I [look for] a bigger size?
Ben: Our car [broke down] yesterday. – Zoe: Oh no! What happened? – Ben: We [ran out of] petrol. My dad didn't [give up] and walked three kilometres to get some. – Zoe: I hope you [got back] home safely.
Ella: What's the meaning of "volcano"? – Max: I don't know. Let's [look] it [up]. – Ella: Good idea. I'll [write] it [down] in my exercise book. – Max: Then we can [go on] with the text.`,
      formal: `The teacher **postponed** the test. (put off) => The teacher put off the test.
We must **continue** with our work. (go on) => We must go on with our work.
She **raised** three children alone. (bring up) => She brought up three children alone.
The firefighters **extinguished** the fire. (put out) => The firefighters put out the fire.
He **refused** the job. (turn down) => He turned down the job.
They **cancelled** the match because of the rain. (call off) => They called off the match because of the rain.
I **met** an old friend **by chance**. (run into) => I ran into an old friend.
She has **stopped** smoking. (give up) => She has given up smoking.
We need to **discover** the truth. (find out) => We need to find out the truth.
He **invented** a funny excuse. (make up) => He made up a funny excuse.
Please **return** the book next week. (bring back) => Please bring back the book next week.
Could you **complete** this form? (fill in) => Could you fill in this form?
The plane **left the ground** at noon. (take off) => The plane took off at noon.
I can't **tolerate** this noise. (put up with) => I can't put up with this noise.`,
      err4: `Turn on it, please. => Turn it on, please.
I look forward to see you. => I look forward to seeing you.
Can you look my dog after? => Can you look after my dog?
I'm searching after my keys. => I'm looking for my keys.
She gave up to play tennis. => She gave up playing tennis.
The plane took up at noon. => The plane took off at noon.
Take off them before you come in. => Take them off before you come in.
He grew on in a small village. => He grew up in a small village.
I stand up at six every morning. (aus dem Bett) => I get up at six every morning.
We have run out from milk. => We have run out of milk.
Put your jacket off. It's hot. => Take your jacket off. It's hot.
Pick up it, please. => Pick it up, please.`,
      own: `get up / hurry up => e.g. I got up late, so I had to hurry up.
look for / find out => e.g. I looked for my phone and found out that my brother had it.
turn off / go out => e.g. Turn off the lights before you go out.
give up / look forward to => e.g. Don't give up! You can look forward to the holidays.
try on / take off => e.g. She tried on a dress and took it off again.
throw away / look after => e.g. If you look after your things, you don't have to throw them away.
break down / get off => e.g. The bus broke down and we had to get off.
grow up / get on with => e.g. I grew up with my cousins and I get on with them very well.`
    },
    levels: {
      1: {
        ichkann: ['Du kennst einfache phrasal verbs.', 'Du setzt sie in Sätze ein.'],
        tasks: [
          { type: 'pair', pool: 'de1', n: 10, inline: true, two: true, head: 'Deutsch', col: 'English', title: 'What\'s it in English?', instr: 'Write the phrasal verb.' },
          { type: 'gap', pool: 'gap1', n: 7, wordbox: true, title: 'Everyday life', instr: 'Fill in the phrasal verbs from the box.' },
          { type: 'gap', pool: 'part1', n: 8, title: 'on, off, up, down …?', instr: 'Circle the correct word.' }
        ]
      },
      2: {
        ichkann: ['Du kennst weitere phrasal verbs.', 'Du verstehst ihre Bedeutung auf Englisch.'],
        tasks: [
          { type: 'pair', pool: 'de2', n: 8, inline: true, two: true, head: 'Deutsch', col: 'English', title: 'What\'s it in English?', instr: 'Write the phrasal verb.' },
          { type: 'gap', pool: 'gap2', n: 7, wordbox: true, title: 'In a sentence', instr: 'Fill in the phrasal verbs from the box.' },
          { type: 'pair', pool: 'mean2', n: 7, inline: true, head: 'Meaning', col: 'Phrasal verb', title: 'What does it mean?', instr: 'Write the phrasal verb that fits the meaning.' }
        ]
      },
      3: {
        ichkann: ['Du kennst die Wortstellung mit it und them.', 'Du unterscheidest ähnliche phrasal verbs.'],
        tasks: [
          { type: 'pair', pool: 'pron', n: 8, inline: true, head: 'Sentence', col: 'With a pronoun (it, them, him, her)', title: 'Turn it on!', instr: 'Replace the noun with a pronoun. Be careful with the word order.' },
          { type: 'gap', pool: 'odd3', n: 8, title: 'look, get, take, turn, give …', instr: 'Circle the correct word.' },
          { type: 'gap', pool: 'dialog', n: 1, wordbox: true, nocards: true, title: 'A dialogue', instr: 'Fill in the words from the box.' }
        ]
      },
      4: {
        ichkann: ['Du ersetzt Verben durch phrasal verbs.', 'Du findest typische Fehler.', 'Du verwendest phrasal verbs in eigenen Sätzen.'],
        tasks: [
          { type: 'pair', pool: 'formal', n: 6, nocards: true, title: 'Say it with a phrasal verb', instr: 'Rewrite the sentence. Replace the bold words with the phrasal verb. Keep the tense.' },
          { type: 'error', pool: 'err4', n: 5, title: 'Find the mistake', instr: 'Write the correct sentence.' },
          { type: 'pair', pool: 'own', n: 3, nocards: true, title: 'Your sentences', instr: 'Write one sentence with both phrasal verbs.' }
        ]
      }
    }
  });

  // ================================================================ Word fields 3/4
  def({
    id: 'e-vocab34', area: 'e-words', title: 'Word fields: environment, media, jobs, health', klassen: [3, 4], img: 'MiniHoS_Forschen_Globus',
    merk: '<b>So bleiben Wörter im Kopf:</b> Lerne sie in Wortfeldern (environment, media, jobs, health, travel), in <b>festen Verbindungen</b> (make a decision, do sport, take a photo) und mit einer <b>englischen Erklärung</b> (a surgeon is a doctor who does operations). <b>So erklärst du ein Wort:</b> It is a person who … / It is a place where … / It is a thing that you use to …',
    pools: {
      envmedia: `die Umwelt => environment
der Müll => rubbish / litter
die Verschmutzung => pollution
wiederverwerten => recycle
der Regenwald => rainforest
das Klima => climate
die Energie => energy
schützen => protect
sparen => save
verschwenden => waste
das Plastiksackerl => plastic bag
die Dürre => drought
die Überschwemmung => flood
aussterben => become extinct
die Nachricht => message
die Nachrichten (Zeitung, TV) => news
das Passwort => password
herunterladen => download
hochladen => upload
der Bildschirm => screen
die Zeitung => newspaper
die Werbung => advertising
suchen (im Internet) => search
teilen => share
löschen => delete
das Netzwerk => network
der Kopfhörer => headphones
gefälscht => fake`,
      jobhealth: `der Koch / die Köchin => cook / chef
der Friseur / die Friseurin => hairdresser
der Mechaniker / die Mechanikerin => mechanic
der Tischler / die Tischlerin => carpenter
der Elektriker / die Elektrikerin => electrician
die Krankenpflegerin / der Krankenpfleger => nurse
der Rechtsanwalt / die Rechtsanwältin => lawyer
die Lehre => apprenticeship
das Gehalt => salary
das Vorstellungsgespräch => job interview
sich bewerben => apply
der Chef / die Chefin => boss
die Fabrik => factory
die Erfahrung => experience
die Kopfschmerzen => headache
das Fieber => fever
der Husten => cough
die Verletzung => injury
das Medikament => medicine
gesund => healthy
krank => ill / sick
die Apotheke => pharmacy / chemist's
der Zahnarzt / die Zahnärztin => dentist
sich entspannen => relax
der Schlaf => sleep
die Untersuchung => check-up
die Tablette => pill / tablet
die Rettung (Fahrzeug) => ambulance`,
      sort: `pollution|E
rubbish|E
rainforest|E
climate change|E
recycling|E
drought|E
flood|E
password|M
headline|M
screen|M
news|M
website|M
blog|M
keyboard|M
salary|J
apprenticeship|J
interview|J
employer|J
boss|J
part-time work|J
career|J
fever|H
injury|H
headache|H
pharmacy|H
medicine|H
cough|H
patient|H`,
      gapE: `We should [recycle] paper and glass.
Cars and factories cause air [pollution].
Don't [waste] water! Turn off the tap.
Many animals live in the [rainforest].
You can [save] energy if you turn off the lights.
After three days of heavy rain there was a [flood] in the village.
Never tell anybody your [password].
Don't believe everything you read. It could be [fake] news.
She wants to [apply] for a job in a hotel.
After school my cousin did an [apprenticeship] as a mechanic.
He wore a suit to the job [interview].
I have a sore throat and a [cough].
You can buy medicine at a [pharmacy].
The [ambulance] took the injured man to hospital.
Can you [download] the app on your phone?
You shouldn't [share] photos of other people without asking.`,
      defs: `a person who cuts your hair => hairdresser
a person who repairs cars => mechanic
a person who looks after sick people in hospital => nurse
a person who makes things from wood => carpenter
a person who writes articles for a newspaper => journalist
a person who looks after your teeth => dentist
a place where you can buy medicine => pharmacy
a place where many things are made with machines => factory
a secret word that you need to log in => password
the money you get every month for your work => salary
a long time without rain => drought
the title of a newspaper article => headline
to use something again and make something new from it => recycle
to take something off your computer or phone => delete
a car that takes ill people to hospital => ambulance
a meeting where a boss asks you questions before you get a job => job interview`,
      colloc: `{make|do} a mistake
{do|make} your homework
{take|make} a photo
{have|make} a shower
{make|do} a decision
{do|make} sport
{take|do} medicine
{have|make} a headache
{do|make} research on the internet
{make|do} friends
{give|make} a presentation
{take|make} a break
{make|do} a phone call
{do|make} an apprenticeship
{have|do} an accident
{make|do} money
{take|do} part in a competition
{do|make} the washing-up`,
      collocGap: `I [made] a mistake in the test yesterday.
Have you [done] your homework yet?
She [took] a lot of photos on holiday.
We should [take] a break. I'm tired.
He is [doing] an apprenticeship as a cook.
It's difficult to [make] a decision.
My brother [does] sport every day.
On the first day of school I [made] two new friends.
Tomorrow I have to [give|make] a presentation about sharks.
You have to [take] this medicine twice a day.
She [had] an accident on her bike last week.
They [took] part in a competition last month.`,
      odd: `bus – train – ticket – plane => ticket
nurse – doctor – dentist – pilot => pilot
rubbish – waste – litter – forest => forest
fever – cough – headache – healthy => healthy
newspaper – magazine – keyboard – book => keyboard
flood – drought – storm – climb => climb
salary – wage – money – hammer => hammer
upload – download – delete – paper => paper
angry – nervous – worried – luggage => luggage
passport – suitcase – boarding pass – homework => homework
carpenter – mechanic – electrician – factory => factory
recycle – reuse – protect – destroy => destroy`,
      fam: `pollute (noun) => pollution
invent (noun) => invention / inventor
protect (noun) => protection
advertise (noun) => advertisement / advertising
employ (person) => employer / employee
inform (noun) => information
injure (noun) => injury
danger (adjective) => dangerous
health (adjective) => healthy
environment (adjective) => environmental
decide (noun) => decision
communicate (noun) => communication
electric (person) => electrician
science (person) => scientist
sick (noun) => sickness
success (adjective) => successful`,
      explain: `a password => e.g. It is a secret word that you need to log in.
a hairdresser => e.g. It is a person who cuts people's hair.
a hospital => e.g. It is a place where doctors and nurses look after ill people.
headphones => e.g. It is a thing that you use to listen to music.
pollution => e.g. It is when air, water or land gets dirty.
a journalist => e.g. It is a person who writes articles for newspapers or websites.
a recycling bin => e.g. It is a thing that you use to collect paper, glass or plastic.
an apprentice => e.g. It is a young person who learns a job in a company.
a pharmacy => e.g. It is a place where you can buy medicine.
an ambulance => e.g. It is a vehicle that takes people to hospital.
an airport => e.g. It is a place where planes take off and land.
a volunteer => e.g. It is a person who helps without getting money.`,
      cloze: `**Clean-up day:** Last Friday our class collected [rubbish] in the park. We found bottles, cans and [plastic] bags. Our teacher said that we should [protect] nature and [recycle] more. Now there is a new bin in front of our [school].
**My dream job:** I would like to be a [nurse] because I like helping people. First I need good [marks] in school. Then I will have to [apply] for a place at a nursing school. The [salary] is not the most important thing for me. I want a job that makes me [happy].
**Too much screen time:** Many teenagers look at a [screen] for more than four hours a day. They write [messages], play games and [share] photos. Doctors say that too little [sleep] is bad for your [health].
**At the doctor's:** Yesterday I had a [fever] of 39 degrees and a bad [cough]. The doctor gave me some [medicine]. I had to stay in [bed] for three days. Now I feel much [better].
**Fake or true?** You can find a lot of [information] on the internet, but not everything is true. Always [check] who wrote the text. Look for the same story on another [website]. Don't [believe] every headline, and think before you [share] something.
**Hot summer:** The [climate] is changing. Last summer it didn't rain for weeks and we had a [drought]. The river was almost [empty] and farmers had big problems. Everybody can help to [save] water: take a [shower] instead of a bath.`
    },
    levels: {
      1: {
        ichkann: ['Du kennst Wörter zu Umwelt, Medien, Beruf und Gesundheit.', 'Du ordnest Wörter nach Themen.'],
        tasks: [
          { type: 'pair', pool: 'envmedia', n: 10, inline: true, two: true, head: 'Deutsch', col: 'English', title: 'Environment and media', instr: 'Write the English word.' },
          { type: 'pair', pool: 'jobhealth', n: 10, inline: true, two: true, head: 'Deutsch', col: 'English', title: 'Jobs and health', instr: 'Write the English word.' },
          { type: 'sort', pool: 'sort', cover: true, keys: ['E', 'M', 'J', 'H'], n: 12, opts: [['E', 'environment'], ['M', 'media'], ['J', 'jobs'], ['H', 'health']], title: 'Word fields', instr: 'Write the words in the correct column.' }
        ]
      },
      2: {
        ichkann: ['Du setzt Wörter passend in Sätze ein.', 'Du verstehst Worterklärungen auf Englisch.'],
        tasks: [
          { type: 'gap', pool: 'gapE', n: 8, wordbox: true, title: 'Fill in the words.', instr: 'Use the words from the box.' },
          { type: 'pair', pool: 'defs', n: 8, inline: true, head: 'Meaning', col: 'Word', title: 'What is it?', instr: 'Write the word.' },
          { type: 'pair', pool: 'odd', n: 5, inline: true, nocards: true, head: 'Words', col: 'Odd one out', title: 'Odd one out', instr: 'Which word doesn\'t fit? Write it down.' }
        ]
      },
      3: {
        ichkann: ['Du kennst feste Verbindungen mit make, do, take und have.', 'Du bildest Wortfamilien.'],
        tasks: [
          { type: 'gap', pool: 'colloc', n: 12, cols2: true, title: 'make, do, take or have?', instr: 'Circle the correct verb.' },
          { type: 'gap', pool: 'collocGap', n: 6, title: 'In a sentence', instr: 'Fill in make, do, take, have or give in the correct form.' },
          { type: 'pair', pool: 'fam', n: 8, inline: true, two: true, head: 'Word', col: 'Word family', title: 'Word families', instr: 'Write the noun, the adjective or the person.' }
        ]
      },
      4: {
        ichkann: ['Du ergänzt einen Text mit passenden Wörtern.', 'Du erklärst Wörter auf Englisch.'],
        tasks: [
          { type: 'gap', pool: 'cloze', n: 2, wordbox: true, nocards: true, title: 'Two short texts', instr: 'Fill in the words from the box.' },
          { type: 'pair', pool: 'explain', n: 5, nocards: true, title: 'Explain the word in English', instr: 'Use: a person who … / a place where … / a thing that …' },
          { type: 'pair', pool: 'fam', n: 6, inline: true, two: true, head: 'Word', col: 'Word family', title: 'Word families', instr: 'Write the noun, the adjective or the person.' }
        ]
      }
    }
  });
})();
