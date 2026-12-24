/* Life Questlog: the quest book. One blueprint per big goal; app-quests.js turns one into a journey with chapters and weekly steps.
   id, t title, a area, bg the world on its poster, w lengths in weeks (first good default = dw), d [fewest, most] days a week, dd the usual number,
   hard 1 = training: keeps rest days between steps, k words that match habits he already has, win the title he earns, fin the very last step,
   s stages in rising order: [name, [step, minutes], ...]. In one week the steps of a stage take turns; short journeys skip stages, long ones stay longer.
   b small extras that help while the quest runs. No calories, no crash plans, no promises. */
'use strict';
var QUESTBOOK=[
 /* body */
 {id:'run5',t:'Run 5 km',a:'body',bg:'dawn',w:[10,12,16],dw:10,d:[2,4],dd:3,hard:1,k:'run|walk|jog|cardio',win:'5K Runner',fin:'Run your 5 km',s:[
  ['Lace up',['Walk, with a few 1 minute jogs',20],['Walk briskly',25]],['Find your pace',['Jog 2 minutes, walk 2, repeat',22],['Easy walk and a good stretch',25]],
  ['Longer legs',['Jog 5 minutes, walk 2, repeat',26],['Easy jog, slow enough to talk',20]],['Steady engine',['Jog 12 minutes, walk 2, jog again',30],['Easy jog, slow enough to talk',22]],['The big loop',['Jog without stopping, nice and slow',30],['Short easy jog',20]]],
  b:['Put your running shoes by the door','Pick a route you like','Make a running playlist']},
 {id:'strong',t:'Get strong at home',a:'body',bg:'fallen',w:[4,8,12,16],dw:8,d:[2,4],dd:3,hard:1,k:'gym|push|strength|train|workout|lift',win:'Iron Will',fin:'Full workout, your best one yet',s:[
  ['Learn the moves',['Squats, wall push-ups and a plank',15],['Glute bridges, rows with a bag, stretch',15]],['Build the base',['3 rounds: squats, push-ups, plank',20],['3 rounds: lunges, rows, bridges',20]],
  ['Add a round',['4 rounds: squats, push-ups, plank',25],['4 rounds: lunges, rows, side plank',25]],['Stronger than before',['4 slow rounds, upper body first',30],['4 slow rounds, legs first',30]]],
  b:['Clear a training corner at home','Write down today\'s push-up count','Lay out your training clothes']},
 {id:'train12',t:'Train 12 times this month',a:'body',bg:'ember',w:[4],dw:4,d:[3,3],dd:3,hard:1,k:'gym|train|workout|sport|run|swim',win:'The Relentless',fin:'Training number twelve',s:[
  ['Show up',['Train your way, keep it easy',30],['Train your way',30]],['Find the rhythm',['Train your way',40],['Train your way, focus on form',40]]],
  b:['Pack your sports bag','Plan your next training slot','Ask a friend to join once']},
 {id:'walks',t:'Walk your way out',a:'body',bg:'valley',w:[3,4,8,12],dw:4,d:[3,6],dd:5,k:'walk|steps|move|dog',win:'Trailfinder',fin:'The long walk, somewhere new',s:[
  ['Around the block',['Walk outside',15]],['A little further',['Walk outside',20],['Walk a street you never take',20]],['Find green',['Walk outside',30],['Walk in a park or the woods',30]],['Long roads',['Walk outside',35],['Walk and leave the phone in your pocket',40]]],
  b:['Find a new walking route','Take one photo on your next walk','Invite someone for a walk']},
 {id:'sleep',t:'Sleep like a hero',a:'body',bg:'dusk',w:[3,4,6,8],dw:4,d:[4,7],dd:5,k:'sleep|bed|wake|screen',win:'Dreamkeeper',fin:'Lights out on time, one last time',s:[
  ['Pick a bedtime',['Lights out at your set time',0],['Set an alarm to start winding down',2]],['Screens down',['No screens for the last 30 minutes',0],['Read or stretch before bed',10]],
  ['Calm evenings',['Same bedtime, phone out of the bedroom',0],['Write down tomorrow, then let it go',5]],['Steady nights',['Same bedtime and same wake-up time',0],['Dim the lights an hour before bed',0]]],
  b:['Charge the phone outside the bedroom','Freshen up your bed','Skip coffee after lunch today']},
 {id:'flex',t:'Touch your toes',a:'body',bg:'terrace',w:[4,6,8,12],dw:6,d:[3,5],dd:4,k:'stretch|yoga|mobility',win:'The Limber',fin:'Touch your toes, or get closer than ever',s:[
  ['Loosen up',['Gentle stretch: calves and hips',8],['Gentle stretch: back and shoulders',8]],['Breathe into it',['Hamstring stretches, never into pain',10],['Hips and lower back',10]],['Bend further',['Full stretch routine',12],['Slow yoga session',15]],['Fluid',['Full stretch routine',15],['Slow yoga session',20]]],
  b:['Take a photo of how far you reach','Stretch while the kettle boils','Find a yoga video you like']},
 {id:'cook',t:'Cook ten new dishes',a:'body',bg:'pier',w:[3,5,8],dw:5,d:[2,3],dd:2,k:'cook|meal|food|eat|vegetable',win:'Campfire Chef',fin:'Cook your favourite for someone',s:[
  ['Easy wins',['Cook a new dish, 5 ingredients',30],['Pick a recipe and get the groceries',15]],['More green',['Cook a new dish full of vegetables',40],['Pick a recipe and get the groceries',15]],['Bold flavours',['Cook something from another country',45],['Pick a recipe and get the groceries',15]],['Signature dish',['Cook your best dish again, better',45],['Pick a recipe and get the groceries',15]]],
  b:['Ask someone for their best recipe','Sharpen a kitchen knife','Buy one spice you never used']},
 /* mind */
 {id:'book1',t:'Read one full book',a:'mind',bg:'whisperwood',w:[2,3,4,6],dw:3,d:[3,7],dd:5,k:'read|book|page',win:'Page Turner',fin:'Read the last pages',s:[
  ['Open the book',['Read your book',15]],['Lost in it',['Read your book',20]],['The final stretch',['Read your book',25]]],
  b:['Put your book on your pillow','Tell someone what your book is about','Find a cosy reading spot']},
 {id:'book3',t:'Read three books',a:'mind',bg:'temple-ivy',w:[8,12,16],dw:12,d:[3,7],dd:5,k:'read|book|page',win:'The Well-Read',fin:'Finish book three',s:[
  ['Book one, first half',['Read book one',15]],['Book one, the end',['Read book one',20]],['Book two',['Read book two',20]],['Halfway hero',['Read on in book two',25]],['Book three',['Read book three',25]]],
  b:['Pick your next book already','Write down one line you loved','Visit the library']},
 {id:'lang',t:'Speak a new language',a:'mind',bg:'blossom',w:[8,12,16,26],dw:12,d:[3,6],dd:5,k:'language|duolingo|spanish|french|german|english|words',win:'Tongue of Many',fin:'Have a 5 minute chat in your new language',s:[
  ['Hello, world',['Learn 10 new words',10],['Say greetings out loud',10]],['Small talk',['Learn 10 new words',10],['Practise short sentences out loud',15]],['Open ears',['Listen to a slow podcast or song',15],['Learn words and sentences',15]],
  ['First stories',['Read a children\'s story or short text',15],['Write 5 sentences about your day',15]],['Real talk',['Talk to yourself or someone for 5 minutes',10],['Watch something in the language',20]]],
  b:['Stick 5 word notes around the house','Switch one app to your new language','Find a song in your new language']},
 {id:'chess',t:'Learn to play chess',a:'mind',bg:'hall',w:[4,6,8,12],dw:6,d:[2,5],dd:3,k:'chess|puzzle|game',win:'Kingslayer',fin:'Win one, or lose one you are proud of',s:[
  ['Meet the pieces',['Learn how the pieces move',15],['Play a slow game',20]],['Spot the tricks',['Solve 5 easy puzzles',15],['Play a slow game',20]],['Plan ahead',['Learn one simple opening',20],['Play and look back at one mistake',25]],['Finish strong',['Practise king and rook endings',15],['Play and look back at one mistake',25]]],
  b:['Challenge a friend to a game','Watch one famous game','Set up a real board on the table']},
 {id:'course',t:'Finish an online course',a:'mind',bg:'temple-crystal',w:[4,6,8,12],dw:6,d:[2,5],dd:3,k:'study|course|learn',win:'The Scholar',fin:'Finish the last lesson',s:[
  ['Sign up',['Follow one lesson',30],['Sum up the lesson in 5 lines',10]],['Get going',['Follow one lesson',30],['Do the exercise',25]],['Dig in',['Follow one lesson',35],['Use what you learned on something real',30]],['Bring it home',['Follow one lesson',35],['Repeat the hardest part',25]]],
  b:['Explain one lesson to someone','Clean up your study spot','Write down why you started']},
 {id:'focus',t:'Take back your attention',a:'mind',bg:'temple-sky',w:[2,3,4,6],dw:4,d:[3,6],dd:5,k:'phone|screen|focus|social',win:'The Unshaken',fin:'A whole evening without your phone',s:[
  ['Notice it',['25 minutes on one thing, phone away',25],['Turn off notifications for one app',5]],['Draw a line',['25 minutes on one thing, phone away',25],['No phone at the table',0]],['Deep water',['45 minutes on one thing, phone away',45],['No phone in the first half hour',0]]],
  b:['Delete one app you do not miss','Turn your phone screen grey for a day','Put a book where your phone usually lies']},
 /* craft */
 {id:'guitar',t:'Play your first songs on guitar',a:'craft',bg:'ocean',w:[8,12,16,26],dw:12,d:[3,6],dd:4,k:'guitar|music|instrument|piano',win:'The Bard',fin:'Play a whole song for someone',s:[
  ['First sounds',['Practise two chords, slowly',15],['Tune up and strum along to a beat',10]],['Clean changes',['Switch between three chords',15],['Practise a simple strum pattern',15]],['One song',['Practise the verse of your song',20],['Practise the chorus of your song',20]],
  ['Keep the beat',['Play your song with the recording',20],['Learn a new chord and use it',15]],['Campfire ready',['Practise a second song',25],['Play your first song from start to end',15]]],
  b:['Leave the guitar out of its case','Change or clean your strings','Pick the song you want to play']},
 {id:'draw',t:'Fill a sketchbook',a:'craft',bg:'skytemple',w:[3,4,8,12],dw:4,d:[3,6],dd:4,k:'draw|sketch|paint|art',win:'Inkhand',fin:'Draw page one again and compare',s:[
  ['Wobbly lines',['Draw one thing on your table',10],['Fill a page with simple shapes',10]],['Look closer',['Draw your hand or a shoe',15],['Draw light and shadow',15]],['Out in the world',['Sketch something outside',20],['Draw from a photo you like',20]],['Your style',['Draw a scene from your head',25],['Finish one drawing properly',30]]],
  b:['Put a pen and paper in your bag','Look at one artist you admire','Hang up one of your drawings']},
 {id:'side',t:'Launch a side project',a:'craft',bg:'forge',w:[6,8,12,16],dw:8,d:[2,5],dd:3,k:'project|build|code|side',win:'The Maker',fin:'Show it to the world',s:[
  ['One small idea',['Write down what it does, and for who',20],['Sketch the smallest version',30]],['First build',['Build one small piece',45],['Tidy up and pick the next piece',15]],['Make it work',['Build one small piece',45],['Fix the thing that bugs you most',30]],['Real people',['Show it to one person and take notes',20],['Fix what they stumbled on',45]],['Launch',['Polish one part',45],['Write a short text about it',25]]],
  b:['Tell one person about your idea','Block one evening for your project','Cut one feature you do not need']},
 {id:'tidy',t:'Declutter your home',a:'craft',bg:'temple-path',w:[3,4,6,8],dw:4,d:[2,5],dd:3,k:'clean|tidy|home|house|declutter',win:'Lord of Order',fin:'The last box leaves the house',s:[
  ['Easy corners',['Clear one drawer',15],['Fill one bag to give away',15]],['Closets',['Sort one shelf of clothes',25],['Bring a bag to charity or the store',20]],['The hard rooms',['Clear one cupboard',30],['Sort one pile of papers',20]],['Keep it clear',['Give every loose thing a home',25],['Reset one room in 15 minutes',15]]],
  b:['Take a before photo','Sell one thing you never use','Put a give-away box by the door']},
 {id:'story',t:'Write a short story',a:'craft',bg:'gravewatch',w:[3,4,6,8],dw:4,d:[3,6],dd:4,k:'write|journal|blog|story',win:'Storyweaver',fin:'Let someone read your story',s:[
  ['What if',['Write down 5 story ideas',10],['Describe your main character',15]],['Rough draft',['Write 150 words, no fixing',20]],['The middle',['Write 200 words, no fixing',25],['Write down what goes wrong next',10]],['Polish',['Read it out loud and fix one page',25],['Cut what is boring',20]]],
  b:['Write down something funny you overheard','Read one very short story','Pick a name for your hero']},
 {id:'photo',t:'Take twelve photos you love',a:'craft',bg:'moonlake',w:[4,6,8,12],dw:6,d:[2,4],dd:2,k:'photo|camera',win:'Lightcatcher',fin:'Print your favourite',s:[
  ['See the light',['Photo walk: only light and shadow',20],['Pick your best photo of the week',10]],['Closer',['Photograph something tiny',15],['Pick and edit your best photo',15]],['People',['Take a portrait of someone you like',20],['Pick and edit your best photo',15]],['Tell a story',['Three photos that tell one story',25],['Pick and edit your best photo',15]]],
  b:['Clean your camera lens','Look at one photo you love and ask why','Go out when the sun is low']},
 /* career */
 {id:'save',t:'Build a safety buffer',a:'career',bg:'goldcave',w:[4,8,12,26],dw:12,d:[1,3],dd:2,k:'money|save|budget|finance',win:'Keeper of Gold',fin:'Count your buffer and celebrate',s:[
  ['Follow the money',['Write down what you spent this week',10],['Look at last month, no judging',15]],['Plug a leak',['Cancel or shrink one cost',15],['Move a small amount to savings',5]],['On autopilot',['Check your automatic saving',5],['Compare one bill with a cheaper one',20]],['Steady pile',['Move a small amount to savings',5],['Plan next week\'s big costs',10]]],
  b:['Give your savings a name','Have one no-spend day','Sell something you never use']},
 {id:'cv',t:'Get ready for your next job',a:'career',bg:'frostspire',w:[3,4,6,8],dw:4,d:[2,5],dd:3,k:'job|cv|apply|career|work',win:'Gatecrasher',fin:'Send one you are proud of',s:[
  ['Take stock',['List your best work moments',20],['Look up 3 jobs that sound good',20]],['Sharpen the blade',['Rewrite one part of your CV',30],['Ask someone for honest feedback',10]],['Step forward',['Write a short letter for one job',30],['Reach out to one person in the field',15]],['Practise the talk',['Answer 3 interview questions out loud',20],['Send or improve one application',30]]],
  b:['Update your profile photo','Write down 3 things colleagues thank you for','Iron your interview shirt']},
 {id:'skill',t:'Level up a work skill',a:'career',bg:'crystal',w:[4,6,8,12],dw:6,d:[2,5],dd:3,k:'work|learn|skill|study',win:'The Specialist',fin:'Show what you learned at work',s:[
  ['Choose your weapon',['Learn the basics of your skill',25],['Write down where you want to use it',10]],['Daily practice',['Practise on something small',25],['Watch or read how a pro does it',20]],['Real work',['Use it on a real task',30],['Ask for feedback on one thing',10]],['Mastery begins',['Use it on something harder',40],['Teach a colleague one trick',15]]],
  b:['Ask a pro one question','Save one good example','Block an hour for practice']},
 {id:'network',t:'Meet ten new people',a:'career',bg:'temple-night',w:[4,6,8,12],dw:8,d:[1,3],dd:2,k:'network|people|contact',win:'Friend of Many',fin:'Bring two people together',s:[
  ['Old friends first',['Message someone you lost touch with',10],['List 5 people you would like to know',10]],['Say hello',['Start one chat with someone new',10],['Ask someone about their work',15]],['Coffee',['Plan a coffee or a call',15],['Send a thank-you message',5]],['Give back',['Help someone with something small',15],['Join one meetup or group',60]]],
  b:['Give someone a real compliment','Remember one name today','Reply to that old message']},
 {id:'inbox',t:'Get your paperwork in order',a:'career',bg:'rust',w:[2,3,4,6],dw:3,d:[2,4],dd:3,k:'admin|paper|mail|inbox',win:'Paper Slayer',fin:'Clear the very last pile',s:[
  ['The pile',['Sort papers into keep and toss',20],['Empty the first part of your inbox',20]],['The system',['Make one folder per subject',20],['Unsubscribe from 5 mailings',10]],['Stay ahead',['Deal with one thing you put off',25],['Weekly inbox sweep',15]]],
  b:['Unsubscribe from one mailing','Change one weak password','Put important dates in your calendar']},
 /* spirit */
 {id:'medit',t:'Find ten quiet minutes',a:'spirit',bg:'stars',w:[3,4,6,8],dw:4,d:[4,7],dd:5,k:'meditat|breath|calm|quiet',win:'The Still One',fin:'Sit for ten quiet minutes',s:[
  ['Just breathe',['Sit still and count your breath',3]],['Come back',['Sit still, and gently start again',5],['Slow breathing before a busy moment',3]],['Deeper',['Sit in silence',7],['Walk slowly without a goal',10]],['Quiet mind',['Sit in silence',10]]],
  b:['Make a quiet corner at home','Take 5 slow breaths right now','Watch the sky for two minutes']},
 {id:'pray',t:'Pray every day',a:'spirit',bg:'aurora',w:[3,4,8,12],dw:4,d:[4,7],dd:7,k:'pray|bible|church|faith|god|quran',win:'The Faithful',fin:'A long prayer of thanks',s:[
  ['A small start',['A short prayer, same time each day',5]],['Give thanks',['Pray, and name 3 things you are thankful for',5]],['For others',['Pray for someone by name',7],['Read a short passage and pray',10]],['A quiet place',['Pray in silence and listen',10],['Read a short passage and pray',10]]],
  b:['Tell someone you prayed for them','Write down one prayer','Find a quiet spot for tomorrow']},
 {id:'thanks',t:'Write 30 good things',a:'spirit',bg:'amethyst',w:[2,3,4,6],dw:3,d:[4,7],dd:5,k:'gratitude|journal|thank|diary',win:'Lightkeeper',fin:'Read them all back',s:[
  ['Small things',['Write down 2 good things from today',5]],['Look closer',['Write down 2 good things, and why',5],['Thank someone out loud',2]],['Pass it on',['Write down 2 good things, and why',5],['Send someone a kind message',5]]],
  b:['Thank someone who does not expect it','Look back at an old photo','Leave a kind note at home']},
 {id:'family',t:'More time with your people',a:'spirit',bg:'forest',w:[3,4,8,12],dw:4,d:[2,4],dd:3,k:'family|kid|friend|partner|wife|husband|play',win:'Heart of the Hearth',fin:'A whole day out together',s:[
  ['Phones away',['Eat together without phones',30],['Ask a real question and just listen',10]],['Play',['Play a game together',30],['Do a chore together',20]],['Make memories',['Go outside together',45],['Look at old photos together',20]],['Traditions',['Do your new weekly thing',45],['Cook together',45]]],
  b:['Hide a small note for someone','Call someone you miss','Plan one thing for the weekend']}
];
/* steps for a goal he writes himself: per area, in rising order; %t is his title */
var QB_OWN={
 body:[['Start easy',['%t: an easy session',15],['Walk or stretch',15]],['Find the rhythm',['%t: normal session',20],['Walk or stretch',20]],['Build up',['%t: a bit more than last week',25],['Easy recovery session',20]],['Strong finish',['%t: your best session',30],['Easy recovery session',20]]],
 mind:[['Get curious',['%t: learn one new thing',15],['Write down what you want to know',10]],['Go deeper',['%t: study',20],['Sum it up in 5 lines',10]],['Use it',['%t: study',25],['Practise what you learned',20]],['Make it yours',['%t: study the hard part',30],['Explain it to someone',10]]],
 craft:[['First tries',['%t: practise the basics',15],['Get your things ready',10]],['Practice',['%t: practise',25],['Fix one thing that bugs you',20]],['Real work',['%t: make one piece',35],['Look at how a pro does it',15]],['Finish it',['%t: polish',35],['Show it to someone',10]]],
 career:[['Make a map',['%t: write down the next step',15],['Look up what you need',20]],['Small moves',['%t: do one small task',25],['Ask someone for advice',10]],['Push on',['%t: do one bigger task',40],['Look back and plan the week',10]],['Seal it',['%t: finish one open end',40],['Share your progress',10]]],
 spirit:[['Begin small',['%t: a few quiet minutes',5],['Write down why this matters',5]],['Come back',['%t: make time for it',10],['Write down one good moment',5]],['Share it',['%t: make time for it',15],['Do something kind',10]],['Part of you',['%t: make time for it',20],['Look back at how far you came',10]]]};
