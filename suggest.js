/* Herobit - QUEST SUGGESTION ENGINE. Plain ES5, no DOM, no network. Global: var SUGGEST.
 * Reuses FEAT date helpers when FEAT is loaded (falls back to local copies). Never mutates input.
 * DECISIONS: see suggest-notes.md. Deterministic: seeded by local date key, no Math.random.
 */
var SUGGEST = (function () {
  'use strict';
  var S = {}, DAY = 86400000, SK = ['body', 'mind', 'craft', 'career', 'spirit'];
  var HAVE = (typeof FEAT !== 'undefined' && FEAT && FEAT.dateKey) ? FEAT : null;

  /* ---------- helpers ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function arr(x) { return Object.prototype.toString.call(x) === '[object Array]' ? x : []; }
  function dk(ms) { if (HAVE) return HAVE.dateKey(ms); var d = new Date(ms); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function pk(k) { if (HAVE) return HAVE.parseKey(k); var p = String(k).split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0); }
  function addD(k, n) { if (HAVE) return HAVE.addDays(k, n); var d = pk(k); d.setDate(d.getDate() + n); return dk(d.getTime()); }
  function diffD(a, b) { return Math.round((pk(a).getTime() - pk(b).getTime()) / DAY); }
  function clone(o) { return JSON.parse(JSON.stringify(o || {})); }
  function hash(s) { var h = 5381, i; s = String(s); for (i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function short(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function ldDate(q) { return /^\d{4}-\d{2}-\d{2}$/.test(String(q.lastDone || '')) ? q.lastDone : null; }
  function isRec(q) { return q.kind === 'daily' || q.kind === 'weekly' || q.kind === 'monthly'; }
  function activeRec(state) { return arr(state.quests).filter(function (q) { return q && isRec(q) && !q.done; }); }
  // streak only counts while still alive (daily: done within 2 days; weekly: within 14); unknown lastDone formats keep the raw streak
  function effStreak(q, today) {
    var s = +q.streak || 0, ld = ldDate(q);
    if (!s || !ld) return s;
    if (q.kind === 'daily' && diffD(today, ld) > ((q.days && q.days.length && q.days.length < 7) ? 8 : 2)) return 0;
    if (q.kind === 'weekly' && diffD(today, ld) > 14) return 0;
    return s;
  }

  /* ---------- interest keywords (English + Dutch) ---------- */
  var TAGS = [
    ['fitness', /\b(gym|workouts?|walk\w*|stretch\w*|runs?|running|jog\w*|sport\w*|sporten|train(ing|en)|cardio|swim\w*|zwem\w*|fiets\w*|cycl\w*|hardlop\w*|wandel\w*|yoga|steps|stappen|hik(e|ing)|exercise|beweg\w*)\b/],
    ['running', /\b(runs?|running|jog\w*|hardlop\w*|5k|10k|marathon)\b/],
    ['strength', /\b(push-?ups?|pull-?ups?|squats?|deadlifts?|strength|kracht\w*|lift\w*|bench|plank|opdrukken)\b/],
    ['mobility', /\b(stretch\w*|mobility|yoga|foam|flexib\w*|pilates)\b/],
    ['sleep', /\b(sleep\w*|slapen|slaap|bedtime|nap)\b/],
    ['nutrition', /\b(eat\w*|diet|nutrition|protein|water|sugar|suiker|eten|voeding|vegetables|groente|calor\w*|fasting)\b/],
    ['cooking', /\b(cook\w*|recipes?|recept\w*|koken|meal ?prep|bak(e|ing)|bakken)\b/],
    ['reading', /\b(read|reading|reads|books?|pages?|chapters?|lezen|boek\w*|bladzijd\w*|hoofdstuk\w*|novel|audiobook)\b/],
    ['learning', /\b(study|studies|studying|studeren|bestuderen|course\w*|learn\w*|lessons?|leren|cursus|les|class(es)?|tutorials?|certificat\w*|exams?|tentamen)\b/],
    ['language', /\b(language\w*|spanish|french|german|italian|japanese|korean|chinese|dutch|english|portuguese|arabic|duolingo|vocab\w*|taal|talen|engels|spaans|duits|frans|nederlands|woordjes)\b/],
    ['coding', /\b(cod(e|ing|er)|programm\w*|python|javascript|typescript|html|css|react|github|git|algorithms?|leetcode|software|developer|programmeren)\b/],
    ['math', /\b(math\w*|algebra|calculus|statistic\w*|geometry|wiskunde|rekenen|sommen)\b/],
    ['chess', /\b(chess|schaken|schaak|puzzles?)\b/],
    ['music', /\b(guitar|gitaar|piano|keyboard|music|muziek|songs?|songwriting|drum\w*|sing\w*|zang|zingen|bass|violin|viool|ukulele|chords?|scales?|instrument|riff|lied\w*)\b/],
    ['guitar', /\b(guitar|gitaar|chords?|riff|ukulele|fingerstyle)\b/],
    ['piano', /\b(piano|keyboard)\b/],
    ['drawing', /\b(draw\w*|sketch\w*|paint\w*|illustrat\w*|teken\w*|schilder\w*)\b/],
    ['writing', /\b(writ\w*|blog\w*|stor(y|ies)|schrijv\w*|essays?|poems?|poetry|newsletter)\b/],
    ['photography', /\b(photo\w*|foto\w*|camera|lightroom)\b/],
    ['creating', /\b(video\w*|youtube|edit\w*|content|podcast|stream\w*|film\w*|vlog|shorts|thumbnails?|upload\w*|montage)\b/],
    ['mindfulness', /\b(meditat\w*|mediteren|journal\w*|gratitude|grateful|dankbaar\w*|dagboek|mindful\w*|breath\w*|ademhaling|reflect\w*|reflectie)\b/],
    ['faith', /\b(pray\w*|prayer|bible|bijbel|church|kerk|faith|gebed|bidden|devotion\w*|worship|scripture|psalm\w*|geloof)\b/],
    ['money', /\b(budget\w*|invest\w*|sav(e|es|ing|ings)|stocks?|etf|geld|sparen|beleggen|debt|schuld|financ\w*|money|expenses?|income|pension|pensioen|uitgaven|salary)\b/],
    ['career', /\b(promotion|work(?!out)\w*|career|network\w*|linkedin|carri\w*|werk\w*|sollicit\w*|cv|portfolio|clients?|business|job|manager|meetings?|office|kantoor|ondernem\w*|freelanc\w*)\b/],
    ['social', /\b(friends?|friendship|calls?|family|date night|partner|wife|husband|kids?|child\w*|vriend\w*|bel|bellen|familie|gezin|kinderen|dochter|zoon|parents?|ouders|neighbou?rs?|kindness)\b/],
    ['home', /\b(clean\w*|declutter\w*|tidy\w*|laundry|organi[sz]\w*|opruim\w*|schoonmak\w*|huis|house|dishes|garden\w*|tuin|chores?|admin|paperwork)\b/],
    ['speaking', /\b(speech\w*|speaking|presentations?|toastmasters?|spreken|pitch\w*)\b/]
  ];
  S.TAG_LIST = TAGS.map(function (t) { return t[0]; });
  function matchTags(text) {
    var out = [], t = String(text || '').toLowerCase(), i;
    for (i = 0; i < TAGS.length; i++) if (TAGS[i][1].test(t)) out.push(TAGS[i][0]);
    return out;
  }
  S.matchTags = matchTags;
  function qText(q) { return String(q.title || '') + ' ' + arr(q.subs).map(function (s) { return s && s.title || ''; }).join(' '); }

  /* ---------- LIBRARY ---------- */
  var LIB = [];
  function R(id, title, kind, stat, effort, tags, needs, why, after, min) {
    LIB.push({ id: id, title: title, kind: kind, stat: stat, effort: effort,
      tags: tags.split(','), needs: needs ? needs.split(',') : [], after: after || null, minStreak: min || (after ? 14 : 0), why: why });
  }
  function B(id, title, author, pages, stat, needs, why) {
    LIB.push({ id: 'book_' + id, title: 'Read ' + title + ' by ' + author + ': ' + pages + ' pages a day', kind: 'daily', stat: stat,
      effort: pages <= 10 ? 1 : 2, tags: ['reading', 'book'], needs: needs.split(','), after: null, minStreak: 0, why: why });
  }
  /* body */
  R('walk20', 'Take a 20-minute walk outside', 'daily', 'body', 1, 'fitness', '', 'A daily walk is the easiest base for energy, sleep and mood.');
  R('steps', 'Reach 8,000 steps', 'daily', 'body', 2, 'fitness', '', 'Steps are an easy number to beat day after day.');
  R('pushups', 'Do 20 push-ups, split into sets', 'daily', 'body', 1, 'strength', '', 'Bodyweight strength needs no gym and takes five minutes.');
  R('stretch10', 'Stretch or do mobility work for 10 minutes', 'daily', 'body', 1, 'mobility', '', 'Mobility keeps you injury-free and pairs with any other habit.');
  R('sleeptime', 'Go to bed at a fixed time every night', 'daily', 'body', 2, 'sleep', '', 'Steady sleep lifts every other habit you track.');
  R('noscreen', 'No screens for the last 30 minutes before bed', 'daily', 'body', 1, 'sleep', '', 'Late screens cost you deep sleep.');
  R('daylight', 'Get 10 minutes of daylight within an hour of waking', 'daily', 'body', 1, 'sleep', '', 'Morning light sets your body clock for better sleep.');
  R('water', 'Drink 2 litres of water', 'daily', 'body', 1, 'nutrition', '', 'Hydration is a cheap win for focus and energy.');
  R('veggies', 'Eat vegetables with two meals', 'daily', 'body', 1, 'nutrition', '', 'One simple rule beats a strict diet.');
  R('sugar', 'Go a week without sugary drinks and snacks', 'weekly', 'body', 3, 'nutrition', '', 'A one-week reset shows how much sugar drives cravings.');
  R('mealprep', 'Meal prep on Sunday for the whole week', 'weekly', 'body', 2, 'cooking', '', 'Prepared meals make the healthy choice the easy one.');
  R('checkup', 'Book a health check-up and a dentist visit', 'yearly', 'body', 2, 'health', '', 'Prevention is the cheapest part of staying healthy.');
  R('couch5k', 'Follow a couch-to-5K plan: 3 runs this week', 'weekly', 'body', 3, 'running', '', 'Run-walk intervals build cardio without burning you out.');
  R('run3', 'Run or jog 3 times a week', 'weekly', 'body', 3, 'running', 'fitness', 'You already train, and running adds cardio to it.');
  R('run5k', 'Run your first 5K', 'main', 'body', 3, 'running', 'running', 'Your runs deserve a concrete goal to aim at.');
  R('halfm', 'Train for a half marathon', 'main', 'body', 5, 'running', '', 'A long-term goal gives a strong running streak a purpose.', 'running', 21);
  R('longhike', 'Do one long hike or bike ride (2+ hours) each week', 'weekly', 'body', 2, 'fitness', 'fitness', 'A long easy session builds endurance and clears the head.');
  R('lifts', 'Log your lifts and add a rep or weight each week', 'weekly', 'body', 2, 'strength', 'fitness', 'Tracking progressive overload turns gym time into visible progress.');
  R('plank', 'Hold a plank and add 5 seconds every few days', 'daily', 'body', 1, 'strength', 'fitness', 'A two-minute core finisher fits after any session.');
  R('pullup', 'Work toward your first pull-up', 'weekly', 'body', 3, 'strength', 'strength', 'A clear milestone makes strength training concrete.');
  R('swim', 'Swim or cycle once a week for variety', 'weekly', 'body', 2, 'fitness', 'fitness', 'Low-impact cardio lets your joints recover.');
  R('yogaclass', 'Join a weekly yoga or mobility class', 'weekly', 'body', 2, 'mobility', 'fitness', 'Guided mobility work complements your training.');
  R('coldshower', 'End each shower with 30 seconds of cold water', 'daily', 'body', 2, 'coldshower', '', 'A tiny daily dose of discomfort trains willpower.');
  /* reading (non-book) */
  R('read10', 'Read 10 pages a day', 'daily', 'mind', 1, 'reading', '', 'Ten pages a day adds up to roughly a book a month.');
  R('longread', 'Read one long-form article instead of scrolling', 'daily', 'mind', 1, 'reading', '', 'Swapping scrolling for reading trains deeper attention.');
  R('finishbook', 'Finish one book this month', 'monthly', 'mind', 3, 'reading', 'reading', 'A monthly goal turns your pages into finished books.');
  R('readnote', 'Write a 3-sentence summary after each reading session', 'daily', 'mind', 1, 'reading', '', 'Summarising makes you remember far more of what you read.', 'reading', 21);
  R('bookclub', 'Join or start a book club that meets monthly', 'monthly', 'spirit', 2, 'reading', '', 'Discussing books deepens them and adds social time.', 'reading', 21);
  R('library', 'Visit the library and borrow a book outside your usual genre', 'monthly', 'mind', 1, 'reading', 'reading', 'Variety keeps a long reading habit fresh.');
  R('audiobook', 'Listen to an audiobook while walking or commuting', 'daily', 'mind', 1, 'reading', 'fitness,reading', 'Audiobooks turn dead time into reading time.');
  /* learning */
  R('lang10', 'Practise a new language for 10 minutes a day', 'daily', 'mind', 1, 'language', '', 'Short daily sessions beat long weekly ones for languages.');
  R('words5', 'Learn 5 new words a day and review yesterday\'s words', 'daily', 'mind', 1, 'language', 'language', 'Spaced review makes vocabulary stick.');
  R('langtalk', 'Hold a 15-minute conversation in your target language each week', 'weekly', 'mind', 2, 'language', 'language', 'Speaking is where vocabulary becomes a skill.');
  R('langmedia', 'Watch one show or video in your target language without subtitles', 'weekly', 'mind', 1, 'language', 'language', 'Listening practice trains your ear for real speed.');
  R('langtest', 'Take an official language proficiency test', 'yearly', 'mind', 3, 'language', '', 'A test turns a long streak into a measurable milestone.', 'language', 30);
  R('code30', 'Code for 30 minutes a day', 'daily', 'craft', 2, 'coding', '', 'Daily practice is how programming skills stick.');
  R('codekata', 'Solve one coding exercise a day', 'daily', 'craft', 1, 'coding', 'coding', 'Small exercises sharpen the basics between bigger projects.');
  R('shipproj', 'Build and ship a small project this month', 'monthly', 'craft', 3, 'coding', 'coding', 'Finishing something real teaches more than tutorials.');
  R('oss', 'Make one contribution to an open-source project', 'monthly', 'craft', 3, 'coding', '', 'Real code review from strangers speeds up growth.', 'coding', 21);
  R('tests', 'Write tests for your latest project', 'weekly', 'craft', 2, 'coding', 'coding', 'Tests make your code safer to change.');
  R('math3', 'Solve 3 math problems a day (for example on Khan Academy)', 'daily', 'mind', 1, 'math', '', 'Tiny daily reps keep your reasoning sharp.');
  R('statscourse', 'Work through an online statistics or math course', 'monthly', 'mind', 3, 'math', 'math,learning', 'A structured course builds on your study habit.');
  R('chessnext', 'Solve 5 chess puzzles a day', 'daily', 'mind', 1, 'chess', '', 'Chess trains the same patient pattern thinking as practising an instrument.', 'music', 14);
  R('chessgame', 'Play one slow game a week and review it afterwards', 'weekly', 'mind', 2, 'chess', 'chess', 'Reviewing your games is where the learning happens.');
  R('chessopen', 'Study one classic chess opening each week', 'weekly', 'mind', 2, 'chess', 'chess', 'Openings give your games a solid start.');
  R('course', 'Finish one online course this quarter', 'main', 'mind', 5, 'learning', 'learning', 'A defined course gives your study habit a finish line.');
  R('learn20', 'Study something new for 20 minutes a day', 'daily', 'mind', 1, 'learning', '', 'A daily learning slot compounds faster than cramming.');
  R('flash', 'Make flashcards for what you learn and review them daily', 'daily', 'mind', 1, 'learning', 'learning', 'Spaced review locks in what you study.');
  R('teach', 'Explain what you learned to someone else once a week', 'weekly', 'mind', 2, 'learning', 'learning', 'Teaching reveals the gaps in your knowledge.');
  /* craft: music, art, writing, photo, creating */
  R('music15', 'Practise an instrument for 15 minutes a day', 'daily', 'craft', 1, 'music', '', 'Short daily practice builds real skill and calms the mind.');
  R('guitarsong', 'Learn a full song on guitar from start to finish', 'monthly', 'craft', 3, 'guitar,music', '', 'A whole song ties your chords, rhythm and stamina together.', 'guitar', 14);
  R('guitarrec', 'Record yourself playing once a week and listen back', 'weekly', 'craft', 2, 'guitar,music', '', 'Hearing yourself shows progress that daily practice hides.', 'guitar', 14);
  R('theory', 'Study music theory for 10 minutes a day: scales and chords', 'daily', 'craft', 1, 'music,theory', '', 'Theory explains why the things you already play sound the way they do.', 'music', 14);
  R('metronome', 'Practise with a metronome and raise the tempo 2 bpm a week', 'daily', 'craft', 1, 'guitar,music', 'guitar', 'Steady timing is the quickest way to sound better.');
  R('songwrite', 'Write a short song or riff of your own', 'monthly', 'craft', 3, 'songwriting,music', '', 'Creating your own music is the natural next step after learning others.', 'music', 21);
  R('perform', 'Play for one person: a friend or family member', 'monthly', 'craft', 2, 'music,social', '', 'Performing, even for one listener, makes practice feel real.', 'music', 21);
  R('sheet', 'Learn to read sheet music for 10 minutes a day', 'daily', 'craft', 1, 'music,theory', 'music', 'Reading music opens a huge library of songs.');
  R('piano15', 'Practise piano for 15 minutes a day', 'daily', 'craft', 1, 'piano,music', '', 'Piano is a friendly way to see how music fits together.');
  R('sketch10', 'Sketch for 10 minutes a day', 'daily', 'craft', 1, 'drawing', '', 'Drawing every day trains your eye faster than occasional sessions.');
  R('drawchal', 'Complete a 30-day drawing challenge', 'monthly', 'craft', 3, 'drawing', 'drawing', 'A prompt list removes the blank-page problem.');
  R('portrait', 'Draw one portrait or still life a week', 'weekly', 'craft', 2, 'drawing', 'drawing', 'Longer pieces teach what quick sketches cannot.');
  R('sketchwalk', 'Take a notebook outdoors and sketch what you see', 'weekly', 'craft', 1, 'drawing', 'drawing', 'Drawing from life sharpens observation.');
  R('write200', 'Write 200 words a day', 'daily', 'craft', 2, 'writing', '', 'A small word count keeps writing a habit instead of a mood.');
  R('shortstory', 'Write and finish a short story this month', 'monthly', 'craft', 3, 'writing', 'writing', 'Finishing a story teaches structure like nothing else.');
  R('blog', 'Publish one blog post or essay each month', 'monthly', 'craft', 2, 'writing', 'writing,creating', 'Publishing makes you write to be understood.');
  R('photo1', 'Take one intentional photo a day', 'daily', 'craft', 1, 'photography', '', 'One careful photo a day trains composition.');
  R('manual', 'Learn manual exposure: aperture, shutter speed and ISO', 'weekly', 'craft', 2, 'photography', 'photography', 'Manual control is the step from snapshots to photographs.');
  R('photowalk', 'Go on a weekly photo walk with a single theme', 'weekly', 'craft', 1, 'photography', 'photography', 'A theme keeps you looking instead of wandering.');
  R('edit1', 'Edit one short video each week', 'weekly', 'craft', 2, 'creating', '', 'Weekly editing reps make you faster and sharper.');
  R('grading', 'Learn colour grading basics with one tutorial a week', 'weekly', 'craft', 2, 'creating', 'creating', 'Grading is a cheap way to make footage look professional.');
  R('postweek', 'Publish one piece of content every week', 'weekly', 'craft', 2, 'creating', 'creating', 'A steady publishing rhythm beats occasional big pushes.');
  R('storyboard', 'Plan your next piece on paper before you make it', 'weekly', 'craft', 1, 'creating', 'creating', 'Planning saves hours of rework.');
  R('sharework', 'Share your work publicly once a month', 'monthly', 'craft', 2, 'creating', 'creating,music,drawing,writing,photography', 'Feedback from real people is how craft improves.');
  R('master', 'Analyse one piece by a master of your craft each week', 'weekly', 'craft', 1, 'creative', 'music,drawing,writing,creating,photography', 'Studying the best teaches taste as well as technique.');
  R('creatchal', 'Start a 30-day creative challenge', 'monthly', 'craft', 3, 'creative', 'music,drawing,writing,creating,photography', 'A time-boxed challenge breaks plateaus.');
  R('creative20', 'Make something creative for 20 minutes', 'daily', 'craft', 1, 'creative', '', 'Regular making keeps your creativity alive.');
  R('ideas', 'Capture 3 ideas in a notebook every day', 'daily', 'craft', 1, 'creative', '', 'Idea capture trains you to notice ideas in the first place.');
  R('speak2', 'Record a 2-minute talk on any topic each week', 'weekly', 'career', 2, 'speaking', '', 'Watching yourself back is the fastest way to improve speaking.');
  R('toast', 'Visit a Toastmasters club meeting', 'monthly', 'career', 2, 'speaking', '', 'A friendly club gives you a safe place to practise speaking.');
  R('talk', 'Give a talk or presentation at work or in your community', 'main', 'career', 3, 'speaking', 'career,speaking', 'A real audience is the best test of your speaking skills.');
  /* mindfulness & spirit */
  R('med5', 'Meditate for 5 minutes each morning', 'daily', 'spirit', 1, 'mindfulness', '', 'Five minutes is small enough to keep, and it helps the rest of the day.');
  R('med15', 'Extend your meditation to 15 minutes', 'daily', 'spirit', 2, 'mindfulness', '', 'A steady practice is ready for more depth.', 'mindfulness', 14);
  R('gratitude', 'Write 3 gratitude lines every evening', 'daily', 'spirit', 1, 'gratitude', '', 'Noticing good things trains a more positive baseline.');
  R('journal5', 'Journal for 5 minutes: one win, one lesson', 'daily', 'mind', 1, 'journaling', '', 'Writing things down shows patterns you would otherwise miss.');
  R('detox', 'Keep one hour a day completely phone-free', 'daily', 'mind', 2, 'detox', '', 'A phone-free hour gives your attention back.');
  R('detoxsun', 'Stay offline on Sunday mornings', 'weekly', 'mind', 2, 'detox', '', 'A weekly offline stretch resets your focus.');
  R('breath', 'Practise box breathing for 2 minutes when stressed', 'daily', 'spirit', 1, 'breathwork', '', 'Slow breathing calms your nervous system within minutes.');
  R('weeklyrev', 'Do a 15-minute weekly review: what went well, what to change', 'weekly', 'mind', 2, 'reflection', '', 'A short review turns a busy week into lessons.');
  R('monthrev', 'Review your month: goals, habits and lessons', 'monthly', 'mind', 2, 'reflection', '', 'A monthly look back keeps your habits aimed at your goals.');
  R('silentwalk', 'Take a weekly walk without headphones or phone', 'weekly', 'spirit', 1, 'mindfulness', '', 'Silence gives your mind room to settle.');
  R('bodyscan', 'Do a 5-minute body scan before sleep', 'daily', 'spirit', 1, 'mindfulness', 'sleep,mindfulness', 'It is an easy way to wind down at night.');
  R('retreat', 'Plan a quiet day of reflection once a year', 'yearly', 'spirit', 2, 'reflection', '', 'A long quiet day deepens a steady practice.', 'mindfulness', 30);
  /* career */
  R('deep1', 'Block one hour of deep work on your most important task', 'daily', 'career', 2, 'career', '', 'One protected hour moves your career more than scattered busyness.');
  R('jobskill', 'Spend 30 minutes a day on a skill your job rewards', 'daily', 'career', 2, 'career', '', 'Steady skill building compounds into promotions.');
  R('plan3', 'Plan tomorrow\'s three priorities each evening', 'daily', 'career', 1, 'planning', '', 'Three clear priorities beat a long to-do list.');
  R('network', 'Message one person in your field each week', 'weekly', 'career', 2, 'networking', '', 'Careers grow through people; small regular contact adds up.');
  R('mentor', 'Ask a mentor for a 30-minute conversation', 'monthly', 'career', 3, 'mentorship', 'career', 'A mentor can shorten years of trial and error.');
  R('mentoring', 'Offer to mentor or help a junior colleague', 'monthly', 'career', 2, 'mentorship', '', 'Teaching others cements your own expertise.', 'career', 21);
  R('cvupdate', 'Update your CV and LinkedIn profile', 'yearly', 'career', 2, 'career', 'career', 'A current CV lets you grab opportunities quickly.');
  R('brag', 'Write down your wins in a brag document each Friday', 'weekly', 'career', 1, 'career', 'career', 'A win log makes reviews and raises much easier.');
  R('feedback', 'Ask your manager for feedback', 'monthly', 'career', 2, 'career', 'career', 'Honest feedback is the quickest route to improving.');
  R('promo', 'Plan the next step toward a promotion or raise', 'main', 'career', 3, 'promotion', 'career', 'A written plan turns ambition into actions.');
  R('portfolio', 'Add one finished piece to your portfolio', 'monthly', 'career', 3, 'portfolio', 'creating,coding,writing,drawing,photography,career', 'A portfolio shows your skills better than a CV does.');
  R('cert', 'Earn a certification in your field', 'main', 'career', 5, 'certification', 'learning,career', 'A certificate gives your study habit an official finish.');
  R('sideinc', 'Start a small side-income experiment', 'main', 'career', 5, 'sideincome', 'money,career,creating,coding', 'A small experiment teaches you about demand with little risk.');
  /* money */
  R('budget', 'Review your budget for 15 minutes every Sunday', 'weekly', 'career', 1, 'money', '', 'A weekly look keeps small leaks from growing.');
  R('track', 'Track every expense for one month', 'monthly', 'career', 2, 'money', '', 'You cannot improve spending you cannot see.');
  R('invest15', 'Study investing for 15 minutes a day: index funds and risk', 'daily', 'career', 1, 'money', '', 'Basic knowledge protects you from expensive mistakes.');
  R('nospend', 'Have one no-spend day every week', 'weekly', 'career', 2, 'money', 'money', 'A no-spend day builds the habit of choosing deliberately.');
  R('autosave', 'Set up an automatic transfer to savings on payday', 'monthly', 'career', 1, 'money', 'money', 'Automation removes willpower from saving.');
  R('emergency', 'Build an emergency fund of 3 months of expenses', 'main', 'career', 5, 'money', 'money', 'A buffer turns surprises into inconveniences.');
  R('subs', 'Cancel one subscription you do not use', 'side', 'career', 1, 'money', 'money', 'A quick win that frees money every month.');
  R('debt', 'Pay a little extra on your debt every month', 'monthly', 'career', 3, 'money', 'money', 'Extra payments cut interest and time.');
  R('annualfin', 'Do a yearly review of your finances and goals', 'yearly', 'career', 2, 'money', 'money', 'A yearly check keeps your plan matched to your life.');
  /* relationships */
  R('callfriend', 'Call or message a friend you have not spoken to in a while', 'weekly', 'spirit', 1, 'social', '', 'Friendships fade without small regular contact.');
  R('datenight', 'Plan a date night with your partner', 'weekly', 'spirit', 2, 'social', '', 'Protected time together keeps a relationship close.');
  R('famtime', 'Spend 30 minutes of screen-free family time', 'daily', 'spirit', 2, 'social', '', 'Undivided attention is the thing family remembers.');
  R('kind', 'Do one deliberate act of kindness', 'daily', 'spirit', 1, 'kindness', '', 'Kindness lifts your mood as much as theirs.');
  R('thanks', 'Write a thank-you note to someone who helped you', 'monthly', 'spirit', 1, 'kindness', '', 'Few things cost less and mean more.');
  R('host', 'Host a dinner for friends or neighbours', 'monthly', 'spirit', 3, 'social', 'social', 'Hosting turns good intentions into real togetherness.');
  R('deepq', 'Ask one real question in a conversation each day', 'daily', 'spirit', 1, 'social', '', 'Curious questions deepen relationships.');
  R('volunteer', 'Volunteer for two hours', 'monthly', 'spirit', 3, 'service', '', 'Helping others gives perspective and purpose.');
  R('playkid', 'Play or read with your child for 15 minutes', 'daily', 'spirit', 1, 'family', '', 'Short, regular attention builds a strong bond.');
  R('daytrip', 'Plan a day trip with people you love', 'monthly', 'spirit', 2, 'social', '', 'Shared experiences make the best memories.');
  /* home & admin */
  R('declutter', 'Declutter one drawer or shelf for 10 minutes a day', 'daily', 'mind', 1, 'home', '', 'A calmer space makes a calmer head.');
  R('tidy', 'Tidy up for 10 minutes before bed', 'daily', 'mind', 1, 'home', '', 'A reset each night makes mornings easier.');
  R('newrecipe', 'Cook a new recipe once a week', 'weekly', 'craft', 2, 'cooking', '', 'Cooking is a practical skill that is fun to level up.');
  R('planmeals', 'Plan the week\'s dinners on Sunday', 'weekly', 'craft', 1, 'cooking', '', 'A plan saves money, time and takeaway.');
  R('inbox', 'Clear your inbox to zero once a week', 'weekly', 'career', 1, 'admin', '', 'An empty inbox lowers background stress.');
  R('paperwork', 'Sort paperwork and files for 30 minutes', 'monthly', 'career', 2, 'admin', '', 'Tidy admin prevents expensive surprises.');
  R('fixit', 'Fix one thing around the house you have been postponing', 'monthly', 'mind', 2, 'home', '', 'Finishing small chores frees mental space.');
  R('digiclean', 'Clean up photos and files on your devices', 'monthly', 'mind', 1, 'admin', '', 'Organised files save time later.');
  /* faith, purpose, reflection */
  R('values', 'Write your top 5 personal values and review them monthly', 'main', 'spirit', 2, 'values', '', 'Clear values make hard choices easier.');
  R('quiet10', 'Take 10 quiet minutes for reflection, prayer or a meaningful text', 'daily', 'spirit', 1, 'faith', '', 'A quiet daily anchor grounds the rest of your day.');
  R('wisdom', 'Read one short passage from a wisdom text each day', 'daily', 'spirit', 1, 'faith', '', 'A short daily passage gives you something to think about.');
  R('mission', 'Write a personal mission statement', 'main', 'spirit', 3, 'purpose', '', 'A sentence about what you are for guides your decisions.');
  R('future', 'Write a letter to your future self each year', 'yearly', 'spirit', 1, 'purpose', '', 'It shows how far you have come.');
  R('goals3', 'Set three big goals for the year and break them down', 'yearly', 'career', 3, 'purpose', '', 'Few, clear goals beat a long wish list.');
  R('serve', 'Do one act of service for a neighbour or your community', 'monthly', 'spirit', 2, 'service', '', 'Service connects you to something bigger.');
  R('forgive', 'Write down what you need to forgive, and let it go', 'monthly', 'spirit', 2, 'reflection', '', 'Carrying grudges is heavy; writing helps you put them down.');
  R('valweek', 'Each Sunday ask: did my week match my values?', 'weekly', 'spirit', 1, 'values', '', 'A weekly check keeps your actions aligned with what matters.');
  /* books (real, with real authors) */
  B('atomic', 'Atomic Habits', 'James Clear', 10, 'mind', 'reading,mindfulness', 'It is a practical system for habits that stick.');
  B('deepwork', 'Deep Work', 'Cal Newport', 10, 'career', 'reading,career,coding', 'It teaches how to focus without distraction.');
  B('frankl', 'Man\'s Search for Meaning', 'Viktor E. Frankl', 10, 'spirit', 'reading,mindfulness,faith', 'A short classic about finding purpose in hard times.');
  B('meditations', 'Meditations', 'Marcus Aurelius', 8, 'spirit', 'reading,mindfulness', 'Stoic notes on calm and duty, in small daily bites.');
  B('psymoney', 'The Psychology of Money', 'Morgan Housel', 10, 'career', 'reading,money', 'It explains why behaviour matters more than math with money.');
  B('intinvestor', 'The Intelligent Investor', 'Benjamin Graham', 12, 'career', 'reading,money', 'The classic on patient, rational investing.');
  B('richdad', 'Rich Dad Poor Dad', 'Robert T. Kiyosaki', 10, 'career', 'reading,money', 'An easy read that starts conversations about money.');
  B('babylon', 'The Richest Man in Babylon', 'George S. Clason', 10, 'career', 'reading,money', 'Short parables on saving and building wealth.');
  B('kahneman', 'Thinking, Fast and Slow', 'Daniel Kahneman', 12, 'mind', 'reading,learning', 'It reveals how your own thinking can mislead you.');
  B('carnegie', 'How to Win Friends and Influence People', 'Dale Carnegie', 10, 'spirit', 'reading,social,career', 'Timeless advice on dealing with people.');
  B('covey', 'The 7 Habits of Highly Effective People', 'Stephen R. Covey', 12, 'career', 'reading,career', 'A framework for priorities and principles.');
  B('goggins', 'Can\'t Hurt Me', 'David Goggins', 12, 'body', 'reading,fitness', 'A hard-driving story about mental toughness.');
  B('dweck', 'Mindset', 'Carol S. Dweck', 10, 'mind', 'reading,learning', 'It shows how believing you can grow changes results.');
  B('grit', 'Grit', 'Angela Duckworth', 10, 'mind', 'reading,learning', 'Research on why persistence beats talent.');
  B('alchemist', 'The Alchemist', 'Paulo Coelho', 15, 'spirit', 'reading', 'A short fable about following your own path.');
  B('1984', '1984', 'George Orwell', 15, 'mind', 'reading', 'A fiction classic that still sharpens how you see the world.');
  B('mockingbird', 'To Kill a Mockingbird', 'Harper Lee', 15, 'mind', 'reading', 'A modern classic about empathy and justice.');
  B('gatsby', 'The Great Gatsby', 'F. Scott Fitzgerald', 15, 'mind', 'reading', 'A short novel that rewards slow reading.');
  B('sapiens', 'Sapiens', 'Yuval Noah Harari', 12, 'mind', 'reading,learning', 'A sweeping history of humankind.');
  B('nowbook', 'The Power of Now', 'Eckhart Tolle', 10, 'spirit', 'reading,mindfulness', 'It pairs well with a mindfulness practice.');
  B('seneca', 'Letters from a Stoic', 'Seneca', 8, 'spirit', 'reading,mindfulness', 'Short letters with practical wisdom on time and character.');
  B('obstacle', 'The Obstacle Is the Way', 'Ryan Holiday', 10, 'spirit', 'reading,mindfulness,career', 'Stoic ideas turned into everyday resilience.');
  B('essentialism', 'Essentialism', 'Greg McKeown', 10, 'career', 'reading,career', 'It helps you focus on the few things that matter.');
  B('waroffart', 'The War of Art', 'Steven Pressfield', 10, 'craft', 'reading,creating,writing,music,drawing', 'It tackles the resistance every creator meets.');
  B('ikigai', 'Ikigai', 'Héctor García and Francesc Miralles', 10, 'spirit', 'reading,mindfulness', 'A gentle look at purpose and a long, happy life.');
  B('whywesleep', 'Why We Sleep', 'Matthew Walker', 12, 'body', 'reading,sleep', 'It makes the case for protecting your sleep.');
  B('borntorun', 'Born to Run', 'Christopher McDougall', 15, 'body', 'reading,running,fitness', 'A gripping story that makes you want to run.');
  B('artlearning', 'The Art of Learning', 'Josh Waitzkin', 12, 'mind', 'reading,chess,learning,music', 'A chess prodigy on how to learn anything deeply.');
  B('stealartist', 'Steal Like an Artist', 'Austin Kleon', 10, 'craft', 'reading,creating,drawing,writing,music', 'A short, punchy guide to creative work.');
  B('mere', 'Mere Christianity', 'C. S. Lewis', 10, 'spirit', 'reading,faith', 'A clear, thoughtful classic on belief.');
  B('hobbit', 'The Hobbit', 'J. R. R. Tolkien', 15, 'mind', 'reading', 'A fun adventure to keep a reading habit light.');
  B('dune', 'Dune', 'Frank Herbert', 15, 'mind', 'reading', 'A rich science-fiction epic for steady readers.');
  B('crime', 'Crime and Punishment', 'Fyodor Dostoevsky', 15, 'mind', 'reading', 'A deep novel about conscience and guilt.');
  B('zero', 'Zero to One', 'Peter Thiel with Blake Masters', 12, 'career', 'reading,career,money', 'Ideas on building something new.');
  B('lean', 'The Lean Startup', 'Eric Ries', 12, 'career', 'reading,career,money', 'A method for testing ideas cheaply.');
  B('ultra', 'Ultralearning', 'Scott H. Young', 12, 'mind', 'reading,learning,language,coding', 'Aggressive, practical strategies for learning fast.');
  B('burkeman', 'Four Thousand Weeks', 'Oliver Burkeman', 10, 'spirit', 'reading,mindfulness,career', 'A realistic view of time management.');
  B('voss', 'Never Split the Difference', 'Chris Voss', 12, 'career', 'reading,career,social', 'Negotiation tactics from a former FBI negotiator.');
  B('pragmatic', 'The Pragmatic Programmer', 'Andrew Hunt and David Thomas', 12, 'craft', 'reading,coding', 'Classic craft advice for developers.');
  B('cleancode', 'Clean Code', 'Robert C. Martin', 12, 'craft', 'reading,coding', 'It teaches how to write readable code.');
  B('artofwar', 'The Art of War', 'Sun Tzu', 8, 'mind', 'reading', 'A short classic on strategy.');
  S.LIBRARY = LIB;

  /* ---------- fuzzy matching ---------- */
  var STOP = {}; ('a an the and for with per day days daily week weekly month monthly year yearly each every your you one two three new min mins minute minutes hour hours read pages page practise practice learn get take make start finish do on in to of at by from this that my it is are be once twice times time before after about into over more less than then also just have has' ).split(' ').forEach(function (w) { STOP[w] = 1; });
  function toks(s) {
    var out = [], seen = {}, w = String(s || '').toLowerCase().replace(/[^a-z0-9À-ſ ]+/g, ' ').split(/\s+/), i, t;
    for (i = 0; i < w.length; i++) {
      t = w[i];
      if (t.length < 3 || STOP[t] || /^\d+$/.test(t)) continue;
      if (t.length > 4) t = t.replace(/(ing|ed|es|s)$/, '');
      if (!seen[t]) { seen[t] = 1; out.push(t); }
    }
    return out;
  }
  function similar(a, b) { // token lists
    var n = 0, i;
    for (i = 0; i < a.length; i++) if (b.indexOf(a[i]) >= 0) n++;
    if (n >= 2) return true;
    return n >= 1 && a.length <= 3 && n / a.length >= 0.6;
  }
  S._similar = function (titleA, titleB) { return similar(toks(titleA), toks(titleB)) || similar(toks(titleB), toks(titleA)); };
  function sameAsExisting(tpl, qs) {
    var a = toks(tpl.title), i;
    for (i = 0; i < qs.length; i++) if (similar(a, toks(qs[i].title))) return true;
    return false;
  }
  S._dupes = function (title, state) { return sameAsExisting({ title: title }, arr(state && state.quests).filter(Boolean)); };

  /* ---------- 1. INTERESTS ---------- */
  S.interests = function (state, nowMs) {
    state = state || {};
    var now = nowMs == null ? Date.now() : nowMs, today = dk(now), acc = {}, logAcc = {};
    function add(o, tag, w) { o[tag] = (o[tag] || 0) + w; }
    arr(state.quests).forEach(function (q) {
      if (!q) return;
      var es = effStreak(q, today), ld = ldDate(q), age = +q.created ? (now - q.created) / DAY : 30, rec, cons, w;
      if (q.done) rec = (+q.doneAt && now - q.doneAt < 60 * DAY) ? 0.8 : 0.4;
      else if (ld) { var since = diffD(today, ld); rec = since <= 14 ? 1 : since <= 45 ? 0.6 : 0.3; }
      else rec = age <= 30 ? 0.7 : 0.3;
      cons = q.done ? 1.5 : 1 + Math.min(es, 60) / 15;
      w = rec * cons;
      matchTags(q.title).forEach(function (t) { add(acc, t, w); });
      arr(q.subs).forEach(function (s) { if (s) matchTags(s.title).forEach(function (t) { add(acc, t, s.done ? 0.45 : 0.3); }); });
    });
    arr(state.journal).forEach(function (e) {
      if (!e || !e.date) return;
      var recent = diffD(today, e.date) <= 30;
      matchTags(arr(e.tags).join(' ')).forEach(function (t) { add(acc, t, recent ? 0.3 : 0.15); });
    });
    arr(state.focus && state.focus.sessions).forEach(function (s) {
      if (!s) return;
      matchTags(s.label).forEach(function (t) { add(acc, t, Math.min((+s.minutes || 0) / 30, 2) * 0.4); });
    });
    arr(state.log).forEach(function (e) { if (e) matchTags(e.text).forEach(function (t) { add(logAcc, t, 0.1); }); });
    Object.keys(logAcc).forEach(function (t) { add(acc, t, Math.min(logAcc[t], 1.5)); });
    return Object.keys(acc).map(function (t) { return { tag: t, weight: r2(acc[t]) }; })
      .sort(function (a, b) { return b.weight - a.weight || (a.tag < b.tag ? -1 : 1); });
  };

  /* ---------- 2. ANALYZE ---------- */
  function completion14(state, nowMs) {
    var today = dk(nowMs), hist = (state && state.history) || {}, d = 0, t = 0, days = 0, i, k, h;
    for (i = 1; i <= 14; i++) {
      k = addD(today, -i); h = hist[k];
      if (h && +h.dailiesTotal > 0) { d += Math.min(+h.dailiesDone || 0, +h.dailiesTotal); t += +h.dailiesTotal; days++; }
    }
    return { pct: t ? d / t : null, days: days };
  }
  S.analyze = function (state, nowMs) {
    state = state || {};
    var now = nowMs == null ? Date.now() : nowMs, today = dk(now), rec = activeRec(state), comp = completion14(state, now);
    function cp(q) { var o = {}, k; for (k in q) if (q.hasOwnProperty(k)) o[k] = q[k]; return o; }
    var strongest = rec.filter(function (q) { return effStreak(q, today) >= 3; })
      .sort(function (a, b) { return effStreak(b, today) - effStreak(a, today); }).slice(0, 3)
      .map(function (q) { return { quest: cp(q), reason: 'streak of ' + effStreak(q, today) + (q.kind === 'daily' ? ' days' : ' periods') + ' in a row' }; });
    var struggling = [];
    rec.forEach(function (q) {
      var age = +q.created ? Math.floor((now - q.created) / DAY) : 99, ld = ldDate(q), since = ld ? diffD(today, ld) : null, lim = q.kind === 'daily' ? ((q.days && q.days.length && q.days.length < 7) ? 10 : 4) : q.kind === 'weekly' ? 14 : 40, why = null;
      if (age < 5 && q.kind === 'daily') return;
      if (since === null && !q.lastDone && age >= (q.kind === 'daily' ? 5 : lim)) why = 'never completed yet in ' + age + ' days';
      else if (since !== null && since >= lim) why = 'not done for ' + since + ' days' + ((+q.streak || 0) > 0 ? ' (streak lapsed)' : '');
      if (why) struggling.push({ quest: cp(q), reason: why, _s: since === null ? age : since });
    });
    struggling.sort(function (a, b) { return b._s - a._s; });
    struggling = struggling.slice(0, 3).map(function (x) { return { quest: x.quest, reason: x.reason }; });
    var tot = 0, bal = {}, neglected = [];
    SK.forEach(function (s) { tot += Math.max(0, +(state.stats && state.stats[s]) || 0); });
    SK.forEach(function (s) {
      var v = Math.max(0, +(state.stats && state.stats[s]) || 0);
      bal[s] = tot ? r2(v / tot) : 0;
      if (tot > 300 && v / tot < 0.08) neglected.push(s);
    });
    var kings = arr(state.quests).filter(function (q) { return q && !q.done && effStreak(q, today) >= 7; }).map(cp);
    var ready, over = false;
    if (comp.days >= 3) { ready = comp.pct >= 0.7; over = comp.pct < 0.4 && rec.length >= 6; }
    else ready = rec.length < 4; // too little history: room to grow only while the list is short
    return { strongest: strongest, struggling: struggling, skillBalance: bal, neglected: neglected, streakKings: kings,
      readyForMore: ready, overloaded: over, completion14: comp.pct === null ? null : r2(comp.pct), historyDays: comp.days,
      activeRecurring: rec.length, totalXp: tot };
  };

  /* ---------- 3. SUGGEST ---------- */
  var STAT_LABEL = { body: 'Body', mind: 'Mind', craft: 'Craft', career: 'Career', spirit: 'Spirit' };
  function render(tpl, mode, ctx) {
    var habit = ctx.habit ? short(ctx.habit.title, 36) : '', s = ctx.streak || 0, why = tpl.why, pre = '';
    if (why.indexOf('{') >= 0) return why.replace(/\{habit\}/g, habit).replace(/\{streak\}/g, s);
    if (mode === 'after') pre = 'Your "' + habit + '" streak is ' + s + ' days, so time for a new challenge. ';
    else if (mode === 'needs' && habit) pre = 'You already have "' + habit + '" going' + (s >= 14 ? ' (' + s + ' days in a row)' : '') + '. ';
    else if (mode === 'starter') pre = ctx.neglected ? 'Your ' + STAT_LABEL[tpl.stat] + ' skill is lagging behind the others. ' : 'You have no ' + tpl.tags[0] + ' quest yet. ';
    return pre + why;
  }
  S.suggest = function (state, nowMs, max) {
    state = state || {};
    var now = nowMs == null ? Date.now() : nowMs, today = dk(now), N = max == null ? 5 : Math.max(0, Math.floor(max));
    var an = S.analyze(state, now), ints = S.interests(state, now), maxW = ints.length ? ints[0].weight || 1 : 1;
    var rel = {}; ints.forEach(function (i) { rel[i.tag] = i.weight / maxW; });
    var quests = arr(state.quests).filter(function (q) { return q && typeof q === 'object'; });
    var info = quests.map(function (q) { return { q: q, tags: matchTags(qText(q)), es: effStreak(q, today) }; });
    var blocked = {}; arr(state.dismissedSuggestions).concat(arr(state.acceptedSuggestions)).forEach(function (id) { blocked[id] = 1; });
    var easyOnly = !an.readyForMore, note = null;
    if (an.overloaded) { N = Math.min(N, 2); easyOnly = true;
      note = 'Simplify first: you have ' + an.activeRecurring + ' active recurring quests and finished only ' + Math.round(an.completion14 * 100) + '% of your dailies over the last 14 days. Consider pausing or merging one or two before adding anything. Nothing is changed automatically.'; }
    else if (easyOnly) N = Math.min(N, 2);
    var seed = hash(today), cands = [];
    function best(tags, needActive) { // best related quest by streak
      var b = null;
      info.forEach(function (x) {
        if (needActive && x.q.done) return;
        if (!tags.some(function (t) { return x.tags.indexOf(t) >= 0; })) return;
        if (!b || x.es > b.es || (x.es === b.es && !x.q.done && b.q.done)) b = x;
      });
      return b;
    }
    LIB.forEach(function (tpl) {
      if (blocked[tpl.id] || (easyOnly && tpl.effort !== 1)) return;
      if (sameAsExisting(tpl, quests)) return;
      var mode, score, b, r = 0, jit = hash(tpl.id + today + seed) % 7, neg = an.neglected.indexOf(tpl.stat) >= 0, ctx = { neglected: neg };
      if (tpl.after) {
        b = best([tpl.after], true);
        if (!b || b.es < tpl.minStreak) return;
        mode = 'after'; ctx.habit = b.q; ctx.streak = b.es;
        score = 90 + Math.min(b.es, 60) / 3;
      } else if (tpl.needs.length) {
        tpl.needs.forEach(function (n) { if ((rel[n] || 0) > r) r = rel[n]; });
        if (r <= 0) return;
        b = best(tpl.needs, false); mode = 'needs'; if (b) { ctx.habit = b.q; ctx.streak = b.es; }
        score = 25 + 35 * r + (b && b.es >= 14 ? 10 : 0);
      } else {
        if ((rel[tpl.tags[0]] || 0) > 0) return;
        mode = 'starter'; score = 12 - tpl.effort * 2 + (an.totalXp > 0 && (an.skillBalance[tpl.stat] || 0) < 0.15 ? 8 : 0);
      }
      if (neg) score += mode === 'starter' ? 25 : 12;
      score += jit;
      cands.push({ tpl: tpl, mode: mode, ctx: ctx, score: score, ttok: toks(tpl.title) });
    });
    cands.sort(function (a, b) { return b.score - a.score || (a.tpl.id < b.tpl.id ? -1 : 1); });
    var picks = [], tagN = {};
    function ok(c) {
      var t = c.tpl.tags[0], i;
      if ((tagN[t] || 0) >= 2) return false;
      for (i = 0; i < picks.length; i++) if (similar(c.ttok, picks[i].ttok) || similar(picks[i].ttok, c.ttok)) return false;
      return true;
    }
    function take(c) { picks.push(c); tagN[c.tpl.tags[0]] = (tagN[c.tpl.tags[0]] || 0) + 1; }
    var i;
    if (N > 0 && an.neglected.length) { // balance: reserve one slot for a neglected skill
      for (i = 0; i < cands.length; i++) if (an.neglected.indexOf(cands[i].tpl.stat) >= 0 && ok(cands[i])) { take(cands[i]); break; }
    }
    for (i = 0; i < cands.length && picks.length < N; i++) if (picks.indexOf(cands[i]) < 0 && ok(cands[i])) take(cands[i]);
    picks.sort(function (a, b) { return b.score - a.score || (a.tpl.id < b.tpl.id ? -1 : 1); });
    var out = picks.map(function (c) {
      var o = { id: c.tpl.id, title: c.tpl.title, kind: c.tpl.kind, stat: c.tpl.stat, effort: c.tpl.effort, why: render(c.tpl, c.mode, c.ctx), tag: c.tpl.tags[0] };
      if (note) o.note = note;
      return o;
    });
    if (note) out.note = note;
    return out;
  };

  /* the whole library that is not on his list yet, for the road (app-road.js). A follow-up needs its habit first */
  S.ideas = function (state) {
    var qs = arr(state.quests).filter(Boolean), have = {}, no = {};
    qs.forEach(function (q) { matchTags(qText(q)).forEach(function (t) { have[t] = 1; }); });
    arr(state.dismissedSuggestions).concat(arr(state.acceptedSuggestions)).forEach(function (id) { no[id] = 1; });
    return LIB.filter(function (t) { return !no[t.id] && (!t.after || have[t.after]) && (!t.needs.length || t.needs.some(function (n) { return have[n]; })) && !sameAsExisting(t, qs); })
      .map(function (t) { return { id: t.id, title: t.title, kind: t.kind, stat: t.stat, effort: t.effort, tags: t.tags.slice(), why: t.why, book: t.id.indexOf('book_') === 0 }; });
  };

  /* ---------- 4. DISMISS / ACCEPT ---------- */
  function mark(state, id, field) {
    var st = clone(state);
    st[field] = arr(st[field]);
    if (st[field].indexOf(id) < 0) st[field].push(id);
    return st;
  }
  S.dismiss = function (state, id) { return mark(state, id, 'dismissedSuggestions'); };
  S.accept = function (state, id) { return mark(state, id, 'acceptedSuggestions'); };

  /* ---------- 5. REPORT ---------- */
  S.report = function (state, nowMs) {
    state = state || {};
    var now = nowMs == null ? Date.now() : nowMs, today = dk(now), an = S.analyze(state, now), L = [], tot = an.totalXp;
    var ints = S.interests(state, now).slice(0, 8), rec = arr(state.quests).filter(function (q) { return q && !q.done; });
    L.push('HEROBIT PROGRESS REPORT (' + today + ')');
    L.push('Total XP: ' + (+state.xp || 0) + (state.level ? ' | Level ' + state.level : '') + ' | Skill XP total: ' + tot);
    L.push('Skills (xp, share): ' + SK.map(function (s) { return s + ' ' + (+(state.stats && state.stats[s]) || 0) + ' (' + Math.round(an.skillBalance[s] * 100) + '%)'; }).join(', '));
    if (an.neglected.length) L.push('Neglected skills (<8% of XP): ' + an.neglected.join(', '));
    L.push('Active quests (' + rec.length + '):');
    rec.slice(0, 12).forEach(function (q) { L.push('- [' + (q.kind || '?') + '/' + (q.stat || '?') + '] ' + short(q.title, 50) + ' | streak ' + effStreak(q, today)); });
    if (rec.length > 12) L.push('- ... and ' + (rec.length - 12) + ' more');
    L.push('Last 14 days dailies completion: ' + (an.completion14 === null ? 'no data' : Math.round(an.completion14 * 100) + '% over ' + an.historyDays + ' days with data') +
      ' | ready for more: ' + (an.readyForMore ? 'yes' : 'no') + ' | overloaded: ' + (an.overloaded ? 'yes' : 'no'));
    L.push('Strongest: ' + (an.strongest.length ? an.strongest.map(function (x) { return short(x.quest.title, 30) + ' (' + x.reason + ')'; }).join('; ') : 'none yet'));
    L.push('Struggling: ' + (an.struggling.length ? an.struggling.map(function (x) { return short(x.quest.title, 30) + ' (' + x.reason + ')'; }).join('; ') : 'none'));
    if (an.streakKings.length) L.push('Streaks of 7+ days: ' + an.streakKings.map(function (q) { return short(q.title, 24) + ' ' + effStreak(q, today); }).join(', '));
    L.push('Interests detected: ' + (ints.length ? ints.map(function (i) { return i.tag + ' ' + i.weight; }).join(', ') : 'none yet'));
    var je = arr(state.journal).filter(function (e) { return e && e.date && diffD(today, e.date) <= 30 && diffD(today, e.date) >= 0; }), ms = 0, mc = 0, tg = {};
    je.forEach(function (e) { if (+e.mood >= 1) { ms += +e.mood; mc++; } arr(e.tags).forEach(function (t) { t = String(t).replace(/^#/, ''); tg[t] = (tg[t] || 0) + 1; }); });
    var tt = Object.keys(tg).sort(function (a, b) { return tg[b] - tg[a] || (a < b ? -1 : 1); }).slice(0, 5).map(function (t) { return t + ' x' + tg[t]; });
    L.push('Journal (last 30 days): ' + je.length + ' entries, mood avg ' + (mc ? r2(ms / mc) + '/5' : 'n/a') + (tt.length ? ', tags: ' + tt.join(', ') : ''));
    var fm = 0, fs = arr(state.focus && state.focus.sessions); fs.forEach(function (s) { fm +=(s && +s.minutes) || 0; });
    L.push('Focus sessions: ' + fs.length + ' (' + Math.round(fm) + ' min total)');
    var sg = S.suggest(state, now, 5);
    L.push('Current suggestions: ' + (sg.length ? sg.map(function (x) { return x.title; }).join(' | ') : 'none'));
    if (sg.note) L.push('Note: ' + sg.note);
    L.push('Please act as my coach: what patterns do you see, what should I add, drop or change, and why?');
    return L.slice(0, 40).join('\n');
  };

  return S;
})();
if (typeof module !== 'undefined' && module.exports) module.exports = SUGGEST;
