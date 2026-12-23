/* Englisch – „About you“: kurze Aufgaben zum freien Schreiben für Blätter mit viel Platz.
   Zeile: Frage oder Satzanfang => Beispielantwort (die Antworten der SuS sind verschieden). */
(function () {
  const add = (id, lvs, title, instr, n, src) => {
    const t = UB.topics.find(x => x.id === id); if (!t) return;
    const pool = 'plus_' + title.toLowerCase().replace(/[^a-z]+/g, '') + '_' + lvs.join('');
    t.pools[pool] = src.trim().split('\n').map(l => l.trim()).filter(Boolean).map(l => { const [q, a] = l.split(' => '); return q + ' => ' + (instr.includes('about you') || instr.includes('your own') ? 'e.g. ' : '') + a; }).join('\n');
    lvs.forEach((l, i) => { if (t.levels[l]) t.levels[l].tasks.push({ type: 'pair', pool, n: Array.isArray(n) ? n[i] : n, title, instr, nocards: true }); });
  };
  const YOU = 'Answer in full sentences. Write about you.';
  const FIN = 'Finish the sentences. Write about you.';

  add('e-be', [2], 'About you', YOU, 3, `
How old are you? => I'm twelve years old.
Are you tired today? => No, I'm not tired today.
Is your best friend in your class? => Yes, she is in my class.
Are your parents at home now? => No, they aren't at home now.
What colour are your eyes? => My eyes are brown.
Where are you from? => I'm from Austria.
Is your schoolbag heavy? => Yes, it's very heavy.
Are you good at maths? => No, I'm not very good at maths.
What's your favourite subject? => My favourite subject is art.
Is it cold today? => Yes, it is very cold today.
Who is your English teacher? => My English teacher is Mrs Gruber.
Are your friends funny? => Yes, they are very funny.`);
  add('e-progressive', [3], 'About you', YOU, 2, `
What are you doing right now? => I'm doing an English exercise right now.
What do you usually do after school? => I usually meet my friends after school.
What is your teacher doing at the moment? => He is helping a student at the moment.
What do you do every weekend? => I play football every weekend.
What are you wearing today? => I'm wearing jeans and a blue pullover today.
What does your best friend do in his or her free time? => She plays the guitar in her free time.
Which book are you reading at the moment? => I'm reading a detective story at the moment.
What do you never eat? => I never eat mushrooms.
Who are you sitting next to right now? => I'm sitting next to Sara right now.
How do you usually get to school? => I usually go to school by bus.
What is the weather like? Is it raining? => No, it isn't raining. The sun is shining.
What do you do before you go to bed? => I read a book before I go to bed.`);
  add('e-questions', [1, 3], 'Ask your partner', 'Write the question.', [2, 2], `
You want to know your partner's favourite food. => What's your favourite food?
You want to know your partner's birthday. => When is your birthday?
You want to know where your partner lives. => Where do you live?
You want to know if your partner has got a pet. => Have you got a pet?
You want to know what time your partner gets up. => What time do you get up?
You want to know how your partner gets to school. => How do you get to school?
You want to know if your partner can swim. => Can you swim?
You want to know your partner's favourite film. => What's your favourite film?
You want to know how many brothers and sisters your partner has got. => How many brothers and sisters have you got?
You want to know what your partner does at the weekend. => What do you do at the weekend?
You want to know who your partner's best friend is. => Who is your best friend?
You want to know why your partner is sad. => Why are you sad?`);
  add('e-prepositions', [1, 2], 'About you', YOU, [3, 2], `
When is your birthday? => My birthday is in May.
Where is your schoolbag? => My schoolbag is under my desk.
What time do you get up on Mondays? => I get up at half past six.
Where do you do your homework? => I do my homework in the kitchen.
Who sits next to you? => Paul sits next to me.
When do you see your grandparents? => I see my grandparents on Sundays.
How do you get to school? => I get to school by bus.
What is on your desk? => There is a book and a pencil case on my desk.
Where is your school? => It's opposite the church.
What do you do in the evening? => I read or watch TV in the evening.
When do your summer holidays start? => They start in July.
What is in your pencil case? => There are two pens in my pencil case.`);
  add('e-modals', [2], 'About you', YOU, 3, `
What do you have to do at home? => I have to tidy my room.
What don't you have to do at the weekend? => I don't have to get up early.
What mustn't you do in the classroom? => We mustn't eat in the classroom.
What does your teacher have to do every day? => She has to check our homework.
What must you wear when you ride a bike? => I must wear a helmet.
What mustn't you do in a library? => You mustn't shout in a library.
Which jobs do your parents have to do at home? => They have to cook and wash the clothes.
What don't you have to buy? => I don't have to buy my school books.
What time do you have to get up on school days? => I have to get up at half past six.
What mustn't you do at the swimming pool? => You mustn't run at the swimming pool.
What do you have to take to school every day? => I have to take my books and my lunch.
What does your best friend have to do at home? => He has to feed the dog.`);
  add('e-pastsimple', [2], 'About you', YOU, 2, `
What did you do last weekend? => I visited my grandparents last weekend.
What did you have for breakfast this morning? => I had bread and cheese.
What did you watch on TV or online yesterday? => I watched a funny film yesterday.
Where did you go in your last holidays? => I went to Croatia in my last holidays.
What time did you go to bed yesterday? => I went to bed at nine o'clock.
What didn't you like when you were little? => I didn't like tomatoes.
Who did you talk to yesterday? => I talked to my best friend.
What did you get for your last birthday? => I got a new bike.
How did you get to school today? => I came to school by bus.
What did you learn yesterday? => I learned ten new words.
What did you buy last week? => I bought a comic.
What did you do after school yesterday? => I played football with my brother.`);
  add('e-pastprogressive', [1, 2], 'About you', YOU, [2, 3], `
What were you doing at seven o'clock this morning? => I was having breakfast.
What were you doing at eight o'clock yesterday evening? => I was watching a film.
What were your parents doing when you got up? => They were drinking coffee.
What was your teacher doing when you came into the classroom? => She was cleaning the board.
What were you doing when the last lesson started? => I was talking to my friend.
What were you doing yesterday at four o'clock? => I was doing my homework.
What was the weather like yesterday? Was it raining? => No, the sun was shining.
What were your friends doing in the last break? => They were playing table tennis.
Who were you sitting next to in the last lesson? => I was sitting next to Emma.
What were you thinking about five minutes ago? => I was thinking about lunch.
What was your family doing last Sunday afternoon? => We were walking in the forest.
What were you wearing yesterday? => I was wearing a red T-shirt.`);
  add('e-future', [2], 'The future', 'Write what you think. Use will or won\'t and write your own ideas.', 3, `
What will the weather be like tomorrow? => I think it will rain tomorrow.
How will people travel in 50 years? => I think people will travel in electric cars.
Will there be schools in 100 years? => Yes, but students will learn with robots.
What will you do when you are 18? => I think I will buy a car.
Where will you live in 20 years? => Perhaps I will live in another country.
What won't people use in 50 years? => I think people won't use money.
What job will you have? => Perhaps I will be a cook.
Will people live on the moon one day? => No, I think they won't live on the moon.
What will you eat for dinner today? => I think I will eat pizza.
Will you be famous one day? => No, I don't think I will be famous.
What will your best friend be one day? => I think she will be a doctor.
What will cars be like in 30 years? => They will drive without a driver.`);
  add('e-presentperfect', [1, 2], 'About you', YOU, [3, 3], `
Have you ever been to London? => No, I've never been to London.
Have you ever eaten snails? => No, I've never eaten snails.
What have you already done today? => I've already had breakfast.
What haven't you done yet today? => I haven't done my homework yet.
How long have you known your best friend? => I've known him for five years.
Which countries have you visited? => I've visited Italy and Croatia.
Have you ever broken an arm or a leg? => Yes, I've broken my arm.
How long have you had your schoolbag? => I've had it for two years.
Have you ever met a famous person? => Yes, I've met a famous skier.
How long have you lived in your house or flat? => I've lived there since 2018.
Have you ever slept in a tent? => Yes, I've slept in a tent many times.
Which film have you just seen? => I've just seen a film about dinosaurs.`);
  add('e-pastperfect', [1, 2], 'Your turn', FIN, [2, 2], `
After I had done my homework, … => After I had done my homework, I met my friends.
I was tired because … => I was tired because I had gone to bed late.
When I arrived at school, … => When I arrived at school, the lesson had already started.
Before I went to bed, … => Before I went to bed, I had packed my schoolbag.
I was happy because … => I was happy because I had got a good mark.
After we had eaten dinner, … => After we had eaten dinner, we watched a film.
I couldn't open the door because … => I couldn't open the door because I had forgotten my key.
When we got to the station, … => When we got to the station, the train had already left.
I didn't have any money because … => I didn't have any money because I had bought a game.
After the match had finished, … => After the match had finished, we went home.
My mum was angry because … => My mum was angry because I hadn't tidied my room.
By the time I got up, … => By the time I got up, my sister had eaten all the pancakes.`);
  add('e-relative', [1], 'Explain the words.', 'Finish the sentences.', 5, `
A dentist is a person who … => A dentist is a person who looks after your teeth.
An umbrella is a thing which … => An umbrella is a thing which keeps you dry.
A library is a place where … => A library is a place where you can borrow books.
A vegetarian is a person who … => A vegetarian is a person who doesn't eat meat.
A key is a thing which … => A key is a thing which opens a door.
A swimming pool is a place where … => A swimming pool is a place where you can swim.
A pilot is a person who … => A pilot is a person who flies a plane.
A fridge is a machine which … => A fridge is a machine which keeps food cold.
A hospital is a place where … => A hospital is a place where doctors help sick people.
A tourist is a person who … => A tourist is a person who visits other places.
A dictionary is a book which … => A dictionary is a book which explains words.
A bakery is a shop where … => A bakery is a shop where you can buy bread.
A firefighter is a person who … => A firefighter is a person who puts out fires.
A helmet is a thing which … => A helmet is a thing which protects your head.
A cinema is a place where … => A cinema is a place where you can watch films.
A farmer is a person who … => A farmer is a person who grows food or keeps animals.
A calculator is a thing which … => A calculator is a thing which helps you with maths.
An airport is a place where … => An airport is a place where planes take off and land.
A vet is a person who … => A vet is a person who helps sick animals.
A passport is a document which … => A passport is a document which you need for travelling.
A neighbour is a person who … => A neighbour is a person who lives next to you.
A torch is a thing which … => A torch is a thing which gives you light in the dark.
A campsite is a place where … => A campsite is a place where you can sleep in a tent.
A referee is a person who … => A referee is a person who watches the rules in a match.`);
  const IF1 = `
If it rains at the weekend, … => If it rains at the weekend, I'll stay at home.
If I get a good mark in English, … => If I get a good mark in English, my parents will be happy.
If I'm late for school, … => If I'm late for school, my teacher will be angry.
I will help you if … => I will help you if you ask me.
If my friend calls me tonight, … => If my friend calls me tonight, we'll talk about the match.
If I don't do my homework, … => If I don't do my homework, I'll get into trouble.
I won't go out if … => I won't go out if it's too cold.
If the bus doesn't come, … => If the bus doesn't come, I'll walk home.
If I find a wallet in the street, … => If I find a wallet in the street, I'll take it to the police.
My mum will be happy if … => My mum will be happy if I tidy my room.
If I get some money for my birthday, … => If I get some money for my birthday, I'll buy a game.
If it's sunny tomorrow, … => If it's sunny tomorrow, we'll go swimming.`;
  add('e-conditionals', [1], 'Finish the sentences.', FIN, 3, IF1);
  add('e-cond12', [1], 'Finish the sentences.', FIN, 2, IF1);
  add('e-cond12', [3], 'What would you do?', FIN, 3, `
If I won a lot of money, … => If I won a lot of money, I would travel around the world.
If I could fly, … => If I could fly, I would visit my friend in London.
If I were a teacher, … => If I were a teacher, I wouldn't give any homework.
If I had a time machine, … => If I had a time machine, I would travel to the year 3000.
If I lived by the sea, … => If I lived by the sea, I would go swimming every day.
If I met my favourite star, … => If I met my favourite star, I would take a photo.
If I were invisible for a day, … => If I were invisible for a day, I would play tricks on my brother.
If there was no internet, … => If there was no internet, I would read more books.
If I had a dog, … => If I had a dog, I would take it for a walk every day.
If I were older, … => If I were older, I would drive a car.
If I could speak ten languages, … => If I could speak ten languages, I would work as a tour guide.
If I found a treasure, … => If I found a treasure, I would share it with my family.`);
  const QUIZ1 = `
Where is Portuguese spoken? => It is spoken in Portugal and Brazil.
What is chocolate made from? => It is made from cocoa beans.
What is bread made from? => It is made from flour and water.
Where are oranges grown? => They are grown in warm countries like Spain.
Where is German spoken? => It is spoken in Austria, Germany and Switzerland.
What is cheese made from? => It is made from milk.
What is paper made from? => It is usually made from wood.
Where are pandas found? => They are found in China.
Which sport is played at Wimbledon? => Tennis is played at Wimbledon.
What is wine made from? => It is made from grapes.
Where are kangaroos found? => They are found in Australia.
What is glass made from? => It is made from sand.
In which country is the Eiffel Tower visited by millions of people? => It is visited in France.
What are tyres made of? => They are made of rubber.
Where are the dishes washed in your home? => They are washed in the dishwasher.
What is honey made by? => It is made by bees.
What is butter made from? => It is made from milk (cream).
Where is English spoken? => It is spoken in Britain, the USA, Australia and many other countries.
What are most jeans made of? => They are made of cotton.
Where is rice grown? => It is grown in countries like China and India.`;
  const QUIZ2 = `
Who was the Mona Lisa painted by? => It was painted by Leonardo da Vinci.
When was the Eiffel Tower opened? => It was opened in 1889.
Who were the Harry Potter books written by? => They were written by J. K. Rowling.
Who was 'Romeo and Juliet' written by? => It was written by William Shakespeare.
Where were the first modern Olympic Games held? => They were held in Athens.
Who was penicillin discovered by? => It was discovered by Alexander Fleming.
Who was the telephone invented by? => It was invented by Alexander Graham Bell.
Who was 'The Magic Flute' composed by? => It was composed by Wolfgang Amadeus Mozart.
Who were the pyramids of Giza built by? => They were built by the Egyptians.
When was the Berlin Wall built? => It was built in 1961.
Where was pizza invented? => It was invented in Italy.
Who was the 'Sunflowers' picture painted by? => It was painted by Vincent van Gogh.`;
  add('e-passive', [1], 'Quiz time', 'Answer in the passive.', 3, QUIZ1);
  add('e-passive3', [1], 'Quiz time', 'Answer in the passive.', 5, QUIZ1);
  add('e-passive3', [2], 'Quiz time', 'Answer in the passive.', 2, QUIZ2);
  add('e-gerund', [1, 2], 'About you', YOU, [2, 2], `
What do you enjoy doing in your free time? => I enjoy playing volleyball.
What do you want to learn? => I want to learn to play the drums.
What are you good at? => I'm good at drawing.
What do you hate doing at home? => I hate cleaning the bathroom.
What would you like to do next summer? => I'd like to go to the seaside.
What are you afraid of doing? => I'm afraid of speaking in front of the class.
Where do you hope to travel one day? => I hope to travel to New York one day.
What did you forget to do last week? => I forgot to do my maths homework.
What do you look forward to doing at the weekend? => I look forward to sleeping late.
What do you need to buy? => I need to buy a new pencil.
What are you interested in learning? => I'm interested in learning Spanish.
What do you often promise to do? => I often promise to help my mum.`);
  add('e-permission', [1, 2, 3], 'About you', YOU, [2, 2, 3], `
Are you allowed to use your phone at school? => No, I'm not allowed to use my phone at school.
What are you allowed to do at the weekend? => I'm allowed to stay up late at the weekend.
What aren't you allowed to do at home? => I'm not allowed to eat in my room.
Do your parents let you stay at a friend's house? => Yes, they let me stay at my friend's house.
What does your teacher let you do? => She lets us listen to music sometimes.
What could you do when you were six? => I could ride a bike when I was six.
What weren't you allowed to do when you were little? => I wasn't allowed to watch horror films.
What will you be able to do in five years? => I'll be able to drive a car in five years.
What have you never been able to do? => I've never been able to stand on my hands.
What will you be allowed to do when you are 18? => I'll be allowed to vote when I'm 18.
Who lets you use their computer? => My brother lets me use his computer.
What are you able to do better than your friends? => I'm able to swim faster than my friends.`);
  add('e-ppcont', [1, 3], 'About you', YOU, [2, 3], `
How long have you been learning English? => I've been learning English for six years.
How long have you been going to this school? => I've been going to this school since September 2024.
What have you been doing for the last ten minutes? => I've been doing exercises.
How long have you been living in your town? => I've been living here for ten years.
How long has your teacher been teaching you? => She has been teaching us since last year.
Have you been sleeping well lately? => Yes, I've been sleeping well lately.
How long have you been playing your favourite sport? => I've been playing football for four years.
What have you been reading lately? => I've been reading a fantasy book.
How long have you been sitting here? => I've been sitting here for half an hour.
What has your best friend been doing lately? => He has been training a lot.
What music have you been listening to lately? => I've been listening to pop music.
How long have you been using your phone? => I've been using it for two years.`);
  add('e-phrases', [1, 2], 'React!', 'What do you answer? Write your own answer.', [3, 2], `
Your friend says: "I've lost my dog." => Oh no! I'm so sorry. Can I help you?
Your friend says: "I got a one in maths!" => Well done! That's great!
A tourist asks: "Is there a bank near here?" => Yes, there's one opposite the church.
Your friend asks: "Would you like to come to my party?" => Yes, I'd love to. Thank you!
A waiter asks: "What would you like to drink?" => I'd like an apple juice, please.
Someone says: "Thank you very much!" => You're welcome!
Your friend says: "I don't feel well." => Oh dear! Do you want to sit down?
Your teacher asks: "Why are you late?" => I'm sorry, I missed the bus.
A shop assistant asks: "Can I help you?" => Yes, please. I'm looking for a T-shirt.
Your friend asks: "What about going swimming?" => Good idea! When shall we meet?
Someone says: "Have a nice weekend!" => Thanks, you too!
Your friend says: "It's my birthday today." => Happy birthday!`);
  add('e-linking', [2], 'Finish the sentences.', FIN, 2, `
When I get home from school, … => When I get home from school, I have something to eat.
Although I was tired, … => Although I was tired, I finished my homework.
I was late because … => I was late because the bus didn't come.
Before I go to bed, … => Before I go to bed, I brush my teeth.
If I have enough time, … => If I have enough time, I'll meet my friends.
After we had lunch, … => After we had lunch, we played cards.
I like English, but … => I like English, but I don't like the tests.
First I get up, then … => First I get up, then I have breakfast.
While I was doing my homework, … => While I was doing my homework, my brother was watching TV.
I stayed at home, so … => I stayed at home, so I could finish my book.
Although it was raining, … => Although it was raining, we played football outside.
I'm happy when … => I'm happy when the sun shines.`);
  add('e-wordformation', [4], 'Your own sentences', 'Use the word in your own sentence.', 3, `
helpful => My teacher is very helpful.
careless => I made a careless mistake in the test.
friendship => Friendship is important to me.
unbelievable => The end of the film was unbelievable.
invitation => Thank you for the invitation to your party.
dangerous => It is dangerous to swim here.
decision => It was a difficult decision.
unhealthy => Too many sweets are unhealthy.
improvement => My new bike is a big improvement.
comfortable => This chair isn't very comfortable.
happiness => Money doesn't always bring happiness.
successful => She is a successful singer.`);
  add('e-revision3', [1], 'About you', YOU, 3, `
What do you usually do on Saturdays? => I usually play football on Saturdays.
What did you do last Saturday? => I went to the cinema last Saturday.
What time do you usually get up? => I usually get up at half past six.
What time did you get up this morning? => I got up at seven o'clock this morning.
What do you often eat for lunch? => I often eat pasta for lunch.
What did you eat yesterday? => I ate a pizza yesterday.
How do you get to school? => I go to school by bus.
How did you get to school when you were eight? => I walked to school.
What does your best friend like? => He likes computer games.
What did you like when you were little? => I liked building sandcastles.
Where do you spend your holidays? => I spend my holidays at the lake.
Where did you spend your last holidays? => I spent my last holidays in Italy.`);
})();
