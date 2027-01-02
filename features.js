/* Herobit - FEATURE LOGIC module. Pure data + functions, no DOM, ES5.
 * Global: var FEAT.
 *
 * AMBIGUITIES / DECISIONS
 *  - NOTHING mutates its input. Even apply* functions and recordDay return NEW state copies
 *    ({state,...} for applyAchievements/applyFocusSession/applyJournalXp). UI must swap in the copy.
 *  - All "date keys" are LOCAL 'YYYY-MM-DD'. Week = Monday..Sunday (local).
 *  - Journal XP: pure journalXp() returns {xp:10,stat:'mind'} if that day has at least one entry
 *    with >=20 chars (trimmed) AND the day is not in state.journalXpDays. Using applyJournalXp()
 *    (adds XP, writes journalXpDays[date]=true, adds log line) prevents double award even if
 *    entries are deleted/re-added. If the first entry is short and a later one is long, the long one earns it.
 *  - Focus XP: floor(minutes) XP, x1.25 (rounded) when minutes>=45, daily cap 120 across all focus.
 *    todaySessionsMinutes may be a number (minutes, no bonus assumed) or an array of minutes
 *    (each gets its own bonus). Sessions <1 min give 0.
 *  - Focus session stored as {t,minutes,stat,label,xp}; "t" = END time (ms) of the session.
 *  - remaining(): pausedMs = TOTAL paused time so far, incl. a pause still running (caller adds now-pausedAt).
 *    Or use the timer* helpers which do that bookkeeping.
 *  - Achievements: counts the log can't give (log holds 60 rows) are ESTIMATED from state:
 *    completions = max(ctx.totalCompleted, state.totalCompleted, sum(history dailiesDone) /
 *    daily quests with lastDone, + non-daily quests with lastDone/done). Prefer passing ctx.totalCompleted.
 *    Streak = max(quest.streak, state.bestStreak, ctx.bestStreak). XP awarded also bumps the stat (and state.xp).
 *    Awarding XP may raise level; call check again next tick with fresh ctx (we do not loop).
 *  - Analytics weekStats: dailyDone from state.history (missing day = 0). xpPerDay from state.log
 *    (positive amounts only; log is capped at 60 so old weeks may be partial). completionPct uses only days
 *    that have history (done/total). bestDay = index 0..6 (null when nothing done).
 *  - overall(state, nowKey?) definitions (last 30 days ending nowKey):
 *      discipline = sum(dailiesDone)/sum(dailiesTotal) over history days, %.
 *      habits     = % of daily/weekly/monthly quests with streak>=3.
 *      mindset    = days with a journal entry OR focus session, out of a 20-day target (cap 100).
 *      health     = body XP share of all skill XP; 25% share = 100 (share*4, cap 100).
 *  - Roadmap unlocks (level AND best streak): S2 L5+7d, S3 L15+21d, S4 L40+60d. pct = progress toward next
 *    stage measured from the current stage's thresholds (avg of level and streak fractions); stage 4 -> level/99.
 *  - Chest: weekly goals done = quests kind 'weekly' with lastDone === weekMondayKey (OR the snapshot in
 *    state.weekly[weekKey] written by recordDay, so past weeks stay provable after rollover; best of both).
 *    Daily-full day = history[day].dailiesTotal>0 && dailiesDone>=dailiesTotal; missing history = not full.
 *    eligible = can be opened NOW (false once opened). Needs >=1 weekly, all done, >=5 full days.
 *    Days after todayKey are ignored. Unopened chests of past weeks stay eligible (no expiry).
 *  - recordDay(state, dateKey) derives counts from quests' lastDone===dateKey: call it for TODAY only,
 *    after every daily/weekly toggle.
 *
 * STATE FIELDS ADDED (all optional): journal, journalXpDays, focus.sessions, savedQuotes, achievements,
 *   history, weekly, chests, bestStreak, totalCompleted.
 */
var FEAT = (function () {
  'use strict';
  var F = {};

  /* ---------- helpers ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function keyOfDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dateKey(ms) { return keyOfDate(new Date(ms)); }
  function parseKey(k) { var p = String(k).split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0); }
  function addDays(k, n) { var d = parseKey(k); d.setDate(d.getDate() + n); return keyOfDate(d); }
  function mondayOf(k) { var d = parseKey(k); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return keyOfDate(d); }
  function dayNum(k) { var d = parseKey(k); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
  function clone(o) { return JSON.parse(JSON.stringify(o || {})); }
  function arr(x) { return Object.prototype.toString.call(x) === '[object Array]' ? x : []; }
  function weekDays(m) { var o = [], i; for (i = 0; i < 7; i++) o.push(addDays(m, i)); return o; }
  function nowKeyDefault() { return dateKey(Date.now()); }
  function levelOf(ctx) { return (ctx && ctx.level) || 1; }
  F.dateKey = dateKey; F.addDays = addDays; F.mondayOf = mondayOf; F.parseKey = parseKey;

  function addXp(st, amount, stat, text, now) {
    st.xp = (st.xp || 0) + amount;
    st.stats = st.stats || {};
    st.stats[stat] = (st.stats[stat] || 0) + amount;
    st.log = arr(st.log);
    st.log.unshift({ t: now, text: text, amount: amount, stat: stat, m: (typeof BOSS !== 'undefined' && BOSS.xm) ? BOSS.xm(BOSS.levelFor(st.xp || 0, 149)) : 1 });
    if (st.log.length > 60) st.log.length = 60;
  }

  /* ---------- 1. JOURNAL ---------- */
  F.JOURNAL_PROMPTS = [
    'What is one thing you did today that your future self will thank you for?',
    'Which moment today made you feel most alive?',
    'What drained your energy today, and how could you protect it tomorrow?',
    'Name three small things you are grateful for right now.',
    'What did you avoid today, and what is it asking of you?',
    'Describe a win from today, however small.',
    'What is one belief that is holding you back?',
    'Who made your day better, and have you told them?',
    'What would a perfect ordinary day look like for you?',
    'What lesson did a recent mistake teach you?',
    'What are you proud of from this week?',
    'If you could change one habit tomorrow, which would it be and why?',
    'What does your body need more of right now?',
    'What is something you are looking forward to?',
    'Write about a challenge you handled better than you would have a year ago.',
    'What do you want to remember about today in ten years?',
    'Which task, if finished, would make everything else easier?',
    'What are you tolerating that you should stop tolerating?',
    'How did you take care of yourself today?',
    'What is a fear you could take one tiny step toward?',
    'What would you do today if nobody were watching?',
    'Describe the kind of person you are becoming.',
    'What is distracting you most, and what is underneath it?',
    'Which relationship deserves more of your attention?',
    'What did you learn today?',
    'What is one thing you can let go of?',
    'When did you feel calm today, and what helped?',
    'What are your top three priorities for tomorrow?',
    'What does success look like for you this month?',
    'Write a note of encouragement to yourself.',
    'What is something you have been postponing, and what is the smallest first step?',
    'What brought you joy that cost nothing?',
    'How do you want to feel at the end of this week?',
    'What strength did you use today?',
    'Where did you say yes when you meant no?',
    'What do you need to forgive yourself for?',
    'What conversation are you avoiding?',
    'Describe a place where you feel at peace.',
    'What would you tell a friend in your exact situation?',
    'What is one promise you will keep to yourself tomorrow?'
  ];
  F.journalPrompt = function (dk) {
    var n = F.JOURNAL_PROMPTS.length, i = ((dayNum(dk) % n) + n) % n;
    return F.JOURNAL_PROMPTS[i];
  };
  function cleanTags(t) {
    var out = [], i, s;
    t = arr(t);
    for (i = 0; i < t.length; i++) { s = String(t[i]).replace(/^#/, '').trim(); if (s && out.indexOf(s) < 0) out.push(s); }
    return out;
  }
  function clampMood(m) { m = Math.round(+m); if (!(m >= 1)) m = 3; return m > 5 ? 5 : m; }
  F.journalAdd = function (state, text, mood, tags, now) {
    var st = clone(state), t = now == null ? Date.now() : now, n;
    st.journal = arr(st.journal);
    n = st.journal.length;
    var id = 'j' + t + '_' + n;
    while (st.journal.some(function (e) { return e.id === id; })) { n++; id = 'j' + t + '_' + n; }
    st.journal.push({ id: id, date: dateKey(t), t: t, text: String(text || '').trim(), mood: clampMood(mood), tags: cleanTags(tags) });
    return st;
  };
  F.journalEdit = function (state, id, patch) {
    var st = clone(state), i;
    patch = patch || {};
    arr(st.journal).forEach(function (e) {
      if (e.id !== id) return;
      if (patch.text != null) e.text = String(patch.text).trim();
      if (patch.mood != null) e.mood = clampMood(patch.mood);
      if (patch.tags != null) e.tags = cleanTags(patch.tags);
    });
    return st;
  };
  F.journalDelete = function (state, id) {
    var st = clone(state);
    st.journal = arr(st.journal).filter(function (e) { return e.id !== id; });
    return st;
  };
  F.journalOn = function (state, dk) {
    return arr(state && state.journal).filter(function (e) { return e.date === dk; })
      .sort(function (a, b) { return a.t - b.t; });
  };
  F.journalXp = function (state, dk) {
    if (state && state.journalXpDays && state.journalXpDays[dk]) return null;
    var es = F.journalOn(state, dk), i;
    for (i = 0; i < es.length; i++) if (String(es[i].text || '').trim().length >= 20) return { xp: 10, stat: 'mind' };
    return null;
  };
  F.applyJournalXp = function (state, dk, now) {
    var st = clone(state), aw = F.journalXp(state, dk);
    if (!aw) return { state: st, award: null };
    st.journalXpDays = st.journalXpDays || {};
    st.journalXpDays[dk] = true;
    addXp(st, aw.xp, aw.stat, 'Journal entry', now == null ? Date.now() : now);
    return { state: st, award: aw };
  };
  // -> {current, best, todayDone}; today without entry does not break a streak that ended yesterday
  F.journalStreak = function (state, nowKey) {
    var set = {}, keys = [], cur = 0, k, i, best = 0, run = 0;
    arr(state && state.journal).forEach(function (e) { if (!set[e.date]) { set[e.date] = 1; keys.push(e.date); } });
    nowKey = nowKey || nowKeyDefault();
    k = set[nowKey] ? nowKey : addDays(nowKey, -1);
    while (set[k]) { cur++; k = addDays(k, -1); }
    keys.sort();
    for (i = 0; i < keys.length; i++) {
      run = (i > 0 && dayNum(keys[i]) - dayNum(keys[i - 1]) === 1) ? run + 1 : 1;
      if (run > best) best = run;
    }
    return { current: cur, best: best, todayDone: !!set[nowKey] };
  };
  // -> {count, avg|null, perDay:[7 avg|null], best:dayIdx|null, topTags:[{tag,n}]}
  F.weekMoodSummary = function (state, mondayKey) {
    var days = weekDays(mondayKey), sums = [0, 0, 0, 0, 0, 0, 0], cnt = [0, 0, 0, 0, 0, 0, 0], tags = {}, total = 0, n = 0, i;
    arr(state && state.journal).forEach(function (e) {
      var ix = days.indexOf(e.date);
      if (ix < 0) return;
      sums[ix] += e.mood; cnt[ix]++; total += e.mood; n++;
      arr(e.tags).forEach(function (t) { tags[t] = (tags[t] || 0) + 1; });
    });
    var per = [], best = null;
    for (i = 0; i < 7; i++) {
      per.push(cnt[i] ? Math.round(sums[i] / cnt[i] * 10) / 10 : null);
      if (per[i] !== null && (best === null || per[i] > per[best])) best = i;
    }
    var top = Object.keys(tags).map(function (t) { return { tag: t, n: tags[t] }; })
      .sort(function (a, b) { return b.n - a.n || (a.tag < b.tag ? -1 : 1); }).slice(0, 3);
    return { count: n, avg: n ? Math.round(total / n * 10) / 10 : null, perDay: per, best: best, topTags: top };
  };

  /* ---------- 2. FOCUS ---------- */
  F.focusConfig = [
    { id: 'pomodoro', work: 25, rest: 5 },
    { id: 'deep', work: 50, rest: 10 },
    { id: 'sprint', work: 15, rest: 3 }
  ];
  F.FOCUS_DAILY_CAP = 120;
  function oneFocusXp(min) {
    min = Math.floor(+min || 0);
    if (min < 1) return 0;
    return min >= 45 ? Math.round(min * 1.25) : min;
  }
  F.focusXp = function (minutes, stat, todaySessionsMinutes) {
    var prior = 0, raw = oneFocusXp(minutes), left, xp;
    if (typeof todaySessionsMinutes === 'number') prior = Math.floor(todaySessionsMinutes);
    else arr(todaySessionsMinutes).forEach(function (m) { prior += oneFocusXp(m); });
    left = Math.max(0, F.FOCUS_DAILY_CAP - prior);
    xp = Math.min(raw, left);
    return { xp: xp, capped: xp < raw || (left === 0 && raw > 0), raw: raw, stat: stat || 'mind', remainingToday: left - xp };
  };
  F.focusTotals = function (state, nowMs) {
    var now = nowMs == null ? Date.now() : nowMs, today = dateKey(now), mon = mondayOf(today), end = addDays(mon, 6);
    var tot = 0, td = 0, wk = 0, ss = arr(state && state.focus && state.focus.sessions);
    ss.forEach(function (s) {
      var m = +s.minutes || 0, k = dateKey(s.t);
      tot += m; if (k === today) td += m; if (k >= mon && k <= end) wk += m;
    });
    return { totalMinutes: tot, todayMinutes: td, weekMinutes: wk, sessions: ss.length };
  };
  F.focusTodayMinutesList = function (state, nowMs) {
    var today = dateKey(nowMs == null ? Date.now() : nowMs);
    return arr(state && state.focus && state.focus.sessions).filter(function (s) { return dateKey(s.t) === today; })
      .map(function (s) { return s.minutes; });
  };
  F.applyFocusSession = function (state, session, now) {
    var st = clone(state), t = now == null ? Date.now() : now, prior = F.focusTodayMinutesList(state, t);
    var r = F.focusXp(session.minutes, session.stat, prior), stat = session.stat || 'mind';
    st.focus = st.focus || {}; st.focus.sessions = arr(st.focus.sessions);
    st.focus.sessions.push({ t: t, minutes: session.minutes, stat: stat, label: session.label || '', xp: r.xp });
    if (r.xp > 0) addXp(st, r.xp, stat, 'Focus: ' + (session.label || session.minutes + ' min'), t);
    return { state: st, xp: r.xp, capped: r.capped };
  };
  // ms left. Timestamp based: unaffected by sleeping/throttled ticks.
  F.remaining = function (startMs, minutes, nowMs, pausedMs) {
    var total = minutes * 60000, end = startMs + total + (pausedMs || 0), r = end - nowMs;
    if (r < 0) r = 0; if (r > total) r = total;
    return r;
  };
  F.timerStart = function (now, minutes) { return { start: now, minutes: minutes, paused: 0, pausedAt: null }; };
  F.timerPause = function (t, now) { var o = clone(t); if (o.pausedAt == null) o.pausedAt = now; return o; };
  F.timerResume = function (t, now) { var o = clone(t); if (o.pausedAt != null) { o.paused += Math.max(0, now - o.pausedAt); o.pausedAt = null; } return o; };
  F.timerRemaining = function (t, now) {
    var extra = t.pausedAt != null ? Math.max(0, now - t.pausedAt) : 0;
    return F.remaining(t.start, t.minutes, now, (t.paused || 0) + extra);
  };
  F.fmtClock = function (ms) { var s = Math.ceil(ms / 1000), m = Math.floor(s / 60); return pad(m) + ':' + pad(s % 60); };

  /* ---------- 3. QUOTES ---------- */
  (function () {
    /* [text, who, where from] grouped by category: people, anime, movies, books */
    var src = {
      people: [
        ['Light weight, baby!', 'Ronnie Coleman', 'Ronnie Coleman: The King'],
        ['The last three or four reps is what makes the muscle grow.', 'Arnold Schwarzenegger', 'Pumping Iron'],
        ['You miss 100% of the shots you don\'t take.', 'Wayne Gretzky'],
        ['Everything negative, pressure and challenges, is all an opportunity for me to rise.', 'Kobe Bryant'],
        ['I\'ve failed over and over and over again in my life. And that is why I succeed.', 'Michael Jordan'],
        ['I can accept failure, everyone fails at something. But I can\'t accept not trying.', 'Michael Jordan'],
        ['Everybody has a plan until they get punched in the mouth.', 'Mike Tyson'],
        ['Perfection is not attainable, but if we chase perfection we can catch excellence.', 'Vince Lombardi'],
        ['I hated every minute of it, but I said: suffer now, and live the rest of your life as a champion.', 'Muhammad Ali', 'Newsweek, 1978'],
        ['Hard work beats talent when talent doesn\'t work hard.', 'Tim Notke'],
        ['We must all suffer one of two things: the pain of discipline or the pain of regret or disappointment.', 'Jim Rohn'],
        ['Discipline is the bridge between goals and accomplishment.', 'Jim Rohn'],
        ['Stay hard.', 'David Goggins'],
        ['I don\'t stop when I\'m tired. I stop when I\'m done.', 'David Goggins'],
        ['Discipline equals freedom.', 'Jocko Willink', 'Discipline Equals Freedom'],
        ['The only way to do great work is to love what you do.', 'Steve Jobs', 'Stanford, 2005'],
        ['The credit belongs to the man who is actually in the arena.', 'Theodore Roosevelt', 'Citizenship in a Republic'],
        ['Do nothing which is of no use.', 'Miyamoto Musashi', 'Dokkodo'],
        ['Do not regret what you have done.', 'Miyamoto Musashi', 'Dokkodo'],
        ['Victorious warriors win first and then go to war, while defeated warriors go to war first and then seek to win.', 'Sun Tzu', 'The Art of War'],
        ['Waste no more time arguing what a good man should be. Be one.', 'Marcus Aurelius', 'Meditations'],
        ['The impediment to action advances action. What stands in the way becomes the way.', 'Marcus Aurelius', 'Meditations'],
        ['We suffer more often in imagination than in reality.', 'Seneca', 'Letters to Lucilius'],
        ['It is not that we have a short time to live, but that we waste much of it.', 'Seneca', 'On the Shortness of Life'],
        ['First say to yourself what you would be; and then do what you have to do.', 'Epictetus', 'Discourses'],
        ['He who has a why to live can bear almost any how.', 'Friedrich Nietzsche', 'Twilight of the Idols'],
        ['A journey of a thousand miles begins with a single step.', 'Lao Tzu', 'Tao Te Ching'],
        ['We are what we repeatedly do. Excellence, then, is not an act, but a habit.', 'Will Durant', 'The Story of Philosophy']
      ],
      anime: [
        ['I\'m not gonna run away, I never go back on my word! That\'s my nindo: my ninja way!', 'Naruto Uzumaki', 'Naruto'],
        ['Hard work is worthless for those that don\'t believe in themselves.', 'Naruto Uzumaki', 'Naruto'],
        ['If you don\'t take risks, you can\'t create a future!', 'Monkey D. Luffy', 'One Piece'],
        ['Scars on the back are a swordsman\'s shame.', 'Roronoa Zoro', 'One Piece'],
        ['The power comes in response to a need, not a desire. You have to create that need.', 'Goku', 'Dragon Ball Z (English dub)'],
        ['If you win, you live. If you lose, you die. If you don\'t fight, you can\'t win!', 'Eren Yeager', 'Attack on Titan'],
        ['The only thing we\'re allowed to do is to believe that we won\'t regret the choice we made.', 'Levi Ackerman', 'Attack on Titan'],
        ['People who can\'t throw something important away can never hope to change anything.', 'Armin Arlert', 'Attack on Titan'],
        ['A lesson without pain is meaningless. That\'s because no one can gain without sacrificing something.', 'Edward Elric', 'Fullmetal Alchemist: Brotherhood'],
        ['Set your heart ablaze.', 'Kyojuro Rengoku', 'Demon Slayer'],
        ['If you give up, the game is over at that moment.', 'Mitsuyoshi Anzai', 'Slam Dunk'],
        ['Go beyond! Plus Ultra!', 'All Might', 'My Hero Academia'],
        ['Arise.', 'Sung Jinwoo', 'Solo Leveling']
      ],
      movies: [
        ['Do or do not. There is no try.', 'Yoda', 'The Empire Strikes Back'],
        ['What we do in life echoes in eternity.', 'Maximus', 'Gladiator'],
        ['Strength and honor.', 'Maximus', 'Gladiator'],
        ['It ain\'t about how hard you hit. It\'s about how hard you can get hit and keep moving forward. That\'s how winning is done!', 'Rocky Balboa', 'Rocky Balboa'],
        ['And why do we fall, Bruce? So we can learn to pick ourselves up.', 'Thomas Wayne', 'Batman Begins'],
        ['It\'s not who I am underneath, but what I do that defines me.', 'Bruce Wayne', 'Batman Begins'],
        ['All we have to decide is what to do with the time that is given to us.', 'Gandalf', 'The Lord of the Rings'],
        ['Even the smallest person can change the course of the future.', 'Galadriel', 'The Lord of the Rings'],
        ['It\'s only after we\'ve lost everything that we\'re free to do anything.', 'Tyler Durden', 'Fight Club'],
        ['There are no two words in the English language more harmful than "good job".', 'Terence Fletcher', 'Whiplash'],
        ['Every man dies. Not every man really lives.', 'William Wallace', 'Braveheart'],
        ['You find out life\'s this game of inches.', 'Tony D\'Amato', 'Any Given Sunday'],
        ['There is a difference between knowing the path and walking the path.', 'Morpheus', 'The Matrix'],
        ['I must not fear. Fear is the mind-killer.', 'Paul Atreides', 'Dune'],
        ['It is our choices, Harry, that show what we truly are, far more than our abilities.', 'Dumbledore', 'Harry Potter and the Chamber of Secrets'],
        ['You got a dream, you gotta protect it.', 'Chris Gardner', 'The Pursuit of Happyness'],
        ['With great power comes great responsibility.', 'Uncle Ben', 'Spider-Man']
      ],
      books: [
        ['You do not rise to the level of your goals. You fall to the level of your systems.', 'James Clear', 'Atomic Habits'],
        ['Every action you take is a vote for the type of person you wish to become.', 'James Clear', 'Atomic Habits'],
        ['When we are no longer able to change a situation, we are challenged to change ourselves.', 'Viktor Frankl', 'Man\'s Search for Meaning'],
        ['Whatever the mind of man can conceive and believe, it can achieve.', 'Napoleon Hill', 'Think and Grow Rich'],
        ['Becoming is better than being.', 'Carol Dweck', 'Mindset'],
        ['It\'s not the writing part that\'s hard. What\'s hard is sitting down to write.', 'Steven Pressfield', 'The War of Art'],
        ['When you want something, all the universe conspires in helping you to achieve it.', 'Paulo Coelho', 'The Alchemist']
      ]
    };
    /* Our own one-liners about the ideas in Atomic Habits, not lines from the book. They come every other day and point to the book itself. */
    src.habits = [
        ['Start so small that skipping it feels sillier than doing it.', 'An idea from James Clear', 'Atomic Habits'],
        ['You do not need more willpower. You need the book on your pillow.', 'An idea from James Clear', 'Atomic Habits'],
        ['Put the good thing in your way and the bad thing in a drawer.', 'An idea from James Clear', 'Atomic Habits'],
        ['Every tick says: this is who I am now.', 'An idea from James Clear', 'Atomic Habits'],
        ['Do not ask what you want to have. Ask who you want to be, then act like him once today.', 'An idea from James Clear', 'Atomic Habits'],
        ['Two minutes still counts. Two minutes is how it starts.', 'An idea from James Clear', 'Atomic Habits'],
        ['The first weeks look like nothing. So does a seed.', 'An idea from James Clear', 'Atomic Habits'],
        ['Hang the new habit on an old one. After the coffee, one page.', 'An idea from James Clear', 'Atomic Habits'],
        ['A bad day is allowed. Two in a row is the start of a different habit.', 'An idea from James Clear', 'Atomic Habits'],
        ['Your room decides more than your mood does. Set it up tonight.', 'An idea from James Clear', 'Atomic Habits'],
        ['Small and daily beats big and someday.', 'An idea from James Clear', 'Atomic Habits'],
        ['Make it easy to begin. Continuing takes care of itself.', 'An idea from James Clear', 'Atomic Habits'],
        ['Goals point the way. What you do on a boring Tuesday gets you there.', 'An idea from James Clear', 'Atomic Habits'],
        ['You repeat what felt good. So let the end feel good.', 'An idea from James Clear', 'Atomic Habits'],
        ['Count the days you showed up, not the days you were perfect.', 'An idea from James Clear', 'Atomic Habits'],
        ['If it takes twenty steps to start, take away nineteen.', 'An idea from James Clear', 'Atomic Habits'],
        ['Want to run? Sleep next to your shoes.', 'An idea from James Clear', 'Atomic Habits'],
        ['Friends are contagious. Sit with the ones who already do it.', 'An idea from James Clear', 'Atomic Habits'],
        ['Decide when and where, and half the work is done.', 'An idea from James Clear', 'Atomic Habits'],
        ['Nobody sees the hundred small days behind one big one.', 'An idea from James Clear', 'Atomic Habits'],
        ['Pair the thing you should do with the thing you love to do.', 'An idea from James Clear', 'Atomic Habits'],
        ['Boredom is the real boss. Beat him by showing up anyway.', 'An idea from James Clear', 'Atomic Habits'],
        ['The habit you can do on your worst day is the right size.', 'An idea from James Clear', 'Atomic Habits'],
        ['A little better, again and again, is a different life in a year.', 'An idea from James Clear', 'Atomic Habits'],
        ['Break the chain of a bad habit at the first link: do not let it begin.', 'An idea from James Clear', 'Atomic Habits'],
        ['If you cannot see it, you will not crave it. Hide the phone.', 'An idea from James Clear', 'Atomic Habits'],
        ['Do it badly, but do it. You cannot improve what does not exist.', 'An idea from James Clear', 'Atomic Habits'],
        ['You are not lazy. Your start is too far away.', 'An idea from James Clear', 'Atomic Habits'],
        ['First make it normal. Then make it more.', 'An idea from James Clear', 'Atomic Habits'],
        ['What you do most often, you become without noticing.', 'An idea from James Clear', 'Atomic Habits'],
        ['Results arrive late. Keep the lights on for them.', 'An idea from James Clear', 'Atomic Habits'],
        ['Do not break the promise. Shrink it.', 'An idea from James Clear', 'Atomic Habits'],
        ['Tonight you can already make tomorrow morning easier.', 'An idea from James Clear', 'Atomic Habits'],
        ['Say it out loud: I am someone who does not skip.', 'An idea from James Clear', 'Atomic Habits'],
        ['Change the path, not the person, and the person follows.', 'An idea from James Clear', 'Atomic Habits'],
        ['One good choice makes the next one cheaper.', 'An idea from James Clear', 'Atomic Habits'],
        ['Track it. What you can see growing, you will water.', 'An idea from James Clear', 'Atomic Habits'],
        ['A missed day is a stone on the road, not the end of it.', 'An idea from James Clear', 'Atomic Habits'],
        ['Make the good choice the lazy choice.', 'An idea from James Clear', 'Atomic Habits'],
        ['You are always one small thing away from being back on track.', 'An idea from James Clear', 'Atomic Habits']
    ];
    var out = [], n = 0;
    ['people', 'anime', 'movies', 'books', 'habits'].forEach(function (c) {
      src[c].forEach(function (t) { n++; out.push({ id: 'k' + (n < 10 ? '0' + n : n), text: t[0], by: t[1], from: t[2] || '', cat: c }); });
    });
    F.QUOTES = out;
  })();
  F.quoteOfDay = function (dk) {
    var d = dayNum(dk), hb = ((d % 2) + 2) % 2 === 0, l = F.QUOTES.filter(function (q) { return (q.cat === 'habits') === hb; }), n = l.length, i = Math.floor(d / 2);
    return l[((i % n) + n) % n];
  };
  F.toggleSaveQuote = function (state, id) {
    var st = clone(state), i;
    st.savedQuotes = arr(st.savedQuotes);
    i = st.savedQuotes.indexOf(id);
    if (i >= 0) st.savedQuotes.splice(i, 1); else if (F.QUOTES.some(function (q) { return q.id === id; })) st.savedQuotes.push(id);
    return st;
  };

  /* ---------- metrics shared by achievements / analytics ---------- */
  function questsOf(state, kinds) {
    return arr(state && state.quests).filter(function (q) { return !kinds || kinds.indexOf(q.kind) >= 0; });
  }
  function metrics(state, ctx) {
    ctx = ctx || {}; state = state || {};
    var hist = state.history || {}, hDone = 0, full = 0, dk;
    for (dk in hist) if (hist.hasOwnProperty(dk)) {
      hDone += hist[dk].dailiesDone || 0;
      if (hist[dk].dailiesTotal > 0 && hist[dk].dailiesDone >= hist[dk].dailiesTotal) full++;
    }
    var dailiesLd = questsOf(state, ['daily']).filter(function (q) { return q.lastDone; }).length;
    var other = questsOf(state, ['weekly', 'monthly', 'yearly', 'main', 'side']).filter(function (q) { return q.done || q.lastDone; }).length;
    var est = Math.max(hDone, dailiesLd) + other;
    var comp = Math.max(ctx.totalCompleted || 0, state.totalCompleted || 0, est);
    var bs = Math.max(ctx.bestStreak || 0, state.bestStreak || 0);
    questsOf(state, ['daily']).forEach(function (q) { if ((q.streak || 0) > bs) bs = q.streak; }); /* days: three weeks in a row is no 3-day streak */
    var sessions = arr(state.focus && state.focus.sessions), fm = 0, longest = 0;
    sessions.forEach(function (s) { fm += +s.minutes || 0; if (s.minutes > longest) longest = +s.minutes; });
    var sl = ctx.skillLevels || {}, maxSkill = 0, minSkill = 999, cnt = 0, k;
    ['body', 'mind', 'craft', 'career', 'spirit'].forEach(function (s) {
      var v = sl[s] || 0; if (v > maxSkill) maxSkill = v; if (v < minSkill) minSkill = v; cnt++;
    });
    for (k in sl) if (sl.hasOwnProperty(k) && sl[k] > maxSkill) maxSkill = sl[k];
    var subs = 0;
    questsOf(state).forEach(function (q) { arr(q.subs).forEach(function (s) { if (s.done) subs++; }); });
    arr(state.projects).forEach(function (p) { arr(p.tasks).forEach(function (k) { if (k.done) subs++; arr(k.subs).forEach(function (s) { if (s.done) subs++; }); }); });
    var stx = state.stats || {}, statsUsed = 0;
    ['body', 'mind', 'craft', 'career', 'spirit'].forEach(function (s) { if ((stx[s] || 0) > 0) statsUsed++; });
    var advs = arr(state.adv && state.adv.done).length;
    var weeklies = questsOf(state, ['weekly']), wk = mondayOf(nowKeyDefault());
    var wkDone = weeklies.filter(function (q) { return q.lastDone === wk; }).length;
    return {
      comp: comp, bestStreak: bs, fullDays: full, journal: arr(state.journal).length,
      focusMin: fm, longestFocus: longest, level: levelOf(ctx), maxSkill: maxSkill, minSkill: minSkill,
      chests: Math.max(ctx.chestsOpened || 0, Object.keys(state.chests || {}).filter(function (w) { return state.chests[w].opened; }).length),
      bosses: ctx.bossesDefeated || 0, legendary: !!ctx.legendaryFound, saved: arr(state.savedQuotes).length,
      subs: subs, statsUsed: statsUsed, mainDone: advs > 0 || questsOf(state, ['main']).some(function (q) { return q.done; }), advs: advs,
      weeklyEver: weeklies.some(function (q) { return q.lastDone; }),
      weekCleared: weeklies.length > 1 && wkDone === weeklies.length,
      jStreak: F.journalStreak(state).best
    };
  }
  F._metrics = metrics;

  /* ---------- 4. ACHIEVEMENTS ---------- */
  /* What one pays goes by how hard it is (tier 1 to 6): a part of the level you are on, and gold that grows with your level. So it never replaces
     doing habits: one achievement is half a level at most. sh = [basic, ultra, legendary] shards, only for a few about gear, bosses and sets. */
  F.ACH_PAY = [null, [0.08, 10], [0.13, 25], [0.19, 50], [0.26, 100], [0.36, 200], [0.50, 400]];
  F.ACH_BATCH = 0.75; /* several at the same moment (an old save that meets new ones) never pay more than this part of a level together */
  function A(id, name, desc, icon, tier, stat, fn, sh) { return { id: id, name: name, desc: desc, icon: icon, tier: tier, stat: stat, test: fn, sh: sh }; }
  F.ACHIEVEMENTS = [
    A('first_quest', 'First Blood', 'Tick off your first habit, goal or quest.', 'sword', 1, 'spirit', function (s, c) { return metrics(s, c).comp >= 1; }),
    A('quests_10', 'Apprentice', 'Tick off 10 habits, goals or quests in total.', 'scroll', 1, 'career', function (s, c) { return metrics(s, c).comp >= 10; }),
    A('quests_50', 'Adventurer', 'Tick off 50 habits, goals or quests in total.', 'scroll', 2, 'career', function (s, c) { return metrics(s, c).comp >= 50; }),
    A('quests_100', 'Veteran', 'Tick off 100 habits, goals or quests in total.', 'shield', 3, 'career', function (s, c) { return metrics(s, c).comp >= 100; }),
    A('quests_500', 'Warlord', 'Tick off 500 habits, goals or quests in total.', 'crown', 5, 'career', function (s, c) { return metrics(s, c).comp >= 500; }),
    A('quests_250', 'Quest Machine', 'Tick off 250 habits, goals or quests in total.', 'shield', 4, 'career', function (s, c) { return metrics(s, c).comp >= 250; }),
    A('quests_1000', 'Living Legend', 'Tick off 1,000 habits, goals or quests in total.', 'crown', 6, 'career', function (s, c) { return metrics(s, c).comp >= 1000; }),
    A('streak_3', 'Spark', 'Reach a 3-day streak on a habit.', 'flame', 1, 'spirit', function (s, c) { return metrics(s, c).bestStreak >= 3; }),
    A('streak_7', 'Burning Week', 'Reach a 7-day streak on a habit.', 'flame', 2, 'spirit', function (s, c) { return metrics(s, c).bestStreak >= 7; }),
    A('streak_30', 'Unbroken Month', 'Reach a 30-day streak on a habit.', 'flame', 4, 'spirit', function (s, c) { return metrics(s, c).bestStreak >= 30; }),
    A('streak_100', 'Century Flame', 'Reach a 100-day streak on a habit.', 'flame', 5, 'spirit', function (s, c) { return metrics(s, c).bestStreak >= 100; }),
    A('streak_365', 'Eternal Flame', 'Reach a 365-day streak on a habit.', 'crown', 6, 'spirit', function (s, c) { return metrics(s, c).bestStreak >= 365; }),
    A('perfect_day', 'Clean Sweep', 'Finish all your daily habits on one day.', 'star', 1, 'spirit', function (s, c) { return metrics(s, c).fullDays >= 1; }),
    A('perfect_days_7', 'Seven Sweeps', 'Finish all your daily habits on 7 days (they do not need to be in a row).', 'star', 2, 'spirit', function (s, c) { return metrics(s, c).fullDays >= 7; }),
    A('perfect_days_30', 'Thirty Sweeps', 'Finish all your daily habits on 30 days (they do not need to be in a row).', 'star', 4, 'spirit', function (s, c) { return metrics(s, c).fullDays >= 30; }),
    A('first_weekly', 'Weekly Warrior', 'Finish a weekly goal.', 'banner', 1, 'spirit', function (s, c) { return metrics(s, c).weeklyEver; }),
    A('week_cleared', 'Week Cleared', 'Finish all your weekly goals in one week, 2 or more.', 'banner', 2, 'spirit', function (s, c) { return metrics(s, c).weekCleared; }),
    A('chests_1', 'Treasure Hunter', 'Open your first chest.', 'chest', 1, 'spirit', function (s, c) { return metrics(s, c).chests >= 1; }),
    A('chests_5', 'Loot Goblin', 'Open 5 chests.', 'chest', 1, 'spirit', function (s, c) { return metrics(s, c).chests >= 5; }),
    A('chests_25', 'Dragon Hoard', 'Open 25 chests.', 'chest', 2, 'spirit', function (s, c) { return metrics(s, c).chests >= 25; }),
    A('journal_1', 'Dear Diary', 'Write your first journal entry.', 'book', 1, 'mind', function (s, c) { return metrics(s, c).journal >= 1; }),
    A('journal_10', 'Chronicler', 'Write 10 journal entries.', 'book', 2, 'mind', function (s, c) { return metrics(s, c).journal >= 10; }),
    A('journal_25', 'Storyteller', 'Write 25 journal entries.', 'book', 3, 'mind', function (s, c) { return metrics(s, c).journal >= 25; }),
    A('journal_50', 'Archivist', 'Write 50 journal entries.', 'book', 4, 'mind', function (s, c) { return metrics(s, c).journal >= 50; }),
    A('journal_streak_7', 'Reflective Week', 'Journal 7 days in a row.', 'quill', 2, 'mind', function (s, c) { return metrics(s, c).jStreak >= 7; }),
    A('level_5', 'Rising Hero', 'Reach level 5.', 'medal', 1, 'spirit', function (s, c) { return metrics(s, c).level >= 5; }),
    A('level_10', 'Seasoned Hero', 'Reach level 10.', 'medal', 1, 'spirit', function (s, c) { return metrics(s, c).level >= 10; }),
    A('level_25', 'Champion', 'Reach level 25.', 'medal', 2, 'spirit', function (s, c) { return metrics(s, c).level >= 25; }),
    A('level_50', 'Mythic', 'Reach level 50.', 'crown', 3, 'spirit', function (s, c) { return metrics(s, c).level >= 50; }),
    A('level_75', 'Legend', 'Reach level 75.', 'crown', 4, 'spirit', function (s, c) { return metrics(s, c).level >= 75; }),
    A('level_99', 'Ascended', 'Reach level 99.', 'crown', 5, 'spirit', function (s, c) { return metrics(s, c).level >= 99; }),
    A('skill_10', 'Skilled', 'Get any skill to level 10.', 'gem', 1, 'spirit', function (s, c) { return metrics(s, c).maxSkill >= 10; }),
    A('skill_25', 'Expert', 'Get any skill to level 25.', 'gem', 2, 'spirit', function (s, c) { return metrics(s, c).maxSkill >= 25; }),
    A('skill_50', 'Master', 'Get any skill to level 50.', 'gem', 3, 'spirit', function (s, c) { return metrics(s, c).maxSkill >= 50; }),
    A('all_skills_10', 'Well Rounded', 'Get all five skills to level 10.', 'gem', 2, 'spirit', function (s, c) { return metrics(s, c).minSkill >= 10; }),
    A('boss_1', 'Giant Slayer', 'Defeat your first boss.', 'skull', 1, 'spirit', function (s, c) { return metrics(s, c).bosses >= 1; }),
    A('boss_3', 'Boss Hunter', 'Defeat 5 different bosses.', 'skull', 1, 'spirit', function (s, c) { return metrics(s, c).bosses >= 5; }),
    A('boss_5', 'Dungeon Crawler', 'Defeat 15 different bosses.', 'skull', 3, 'spirit', function (s, c) { return metrics(s, c).bosses >= 15; }, [0, 3, 0]),
    A('boss_9', 'Bane of Titans', 'Defeat 36 different bosses.', 'skull', 5, 'spirit', function (s, c) { return metrics(s, c).bosses >= 36; }, [0, 0, 2]),
    A('legendary', 'Mythic Find', 'Discover a mythic item.', 'relic', 2, 'spirit', function (s, c) { return metrics(s, c).legendary; }),
    A('quote_saver', 'Wise Words', 'Save 5 quotes.', 'quote', 1, 'mind', function (s, c) { return metrics(s, c).saved >= 5; }),
    A('well_rounded', 'All Trades', 'Earn XP in all five skills.', 'compass', 1, 'spirit', function (s, c) { return metrics(s, c).statsUsed >= 5; }),
    A('main_event', 'Main Event', 'Finish your first big quest.', 'sword', 3, 'career', function (s, c) { return metrics(s, c).mainDone; }),
    A('quest_5', 'Tale Teller', 'Finish 5 big quests.', 'scroll', 4, 'spirit', function (s, c) { return metrics(s, c).advs >= 5; }, [0, 0, 1]),
    A('book_1', 'Last Page', 'Finish a quest about a book.', 'book', 3, 'mind', function (s, c) { return !!(c && c.book); }),
    A('gear_break', 'Spare Parts', 'Break a piece of gear into shards.', 'gem', 1, 'craft', function (s) { return !!s.gearBrk; }, [10, 0, 0]),
    A('gear_level', 'Grown Together', 'Raise a piece of gear to your own level with shards.', 'gem', 2, 'craft', function (s) { return !!s.gearTop; }, [0, 2, 0]),
    A('taskmaster', 'Taskmaster', 'Tick off 10 steps or project tasks.', 'checklist', 1, 'craft', function (s, c) { return metrics(s, c).subs >= 10; }),
    A('steps_50', 'Step by Step', 'Tick off 50 steps or project tasks.', 'checklist', 2, 'craft', function (s, c) { return metrics(s, c).subs >= 50; })
  ];
  /* Streak achievements: log-in days, perfect days and weeks in a row, then perfect months and years in total. Counters read ctx.streaks[cat].best. */
  F.STREAKCATS = [
    { id: 'login', label: 'Daily log-in', unit: 'day', steps: [1, 7, 30, 60, 90, 180, 365, 630, 1000], tier: [1, 1, 2, 3, 3, 4, 5, 6, 6], text: 'Open the app {n} {u} in a row.', one: 'Open the app.', names: ['Checked In', 'Regular', 'Devoted', 'Committed', 'Season Pass', 'Half-Year Hero', 'Year at the Gate', 'Long Haul', 'Thousand Mornings'] },
    { id: 'pday', label: 'Perfect days', unit: 'day', steps: [1, 7, 30, 60, 90, 180, 365, 630, 1000], tier: [1, 3, 4, 5, 5, 6, 6, 6, 6], text: 'Have {n} perfect {u} in a row.', one: 'Have a perfect day: all your daily habits done (3 or more due).', names: ['Flawless Day', 'Seven Flawless', 'Flawless Month', 'Two Flawless Months', 'Flawless Quarter', 'Flawless Half-Year', 'Flawless Year', 'Unbroken Discipline', 'Thousand Flawless'] },
    { id: 'pweek', label: 'Perfect weeks', unit: 'week', steps: [1, 2, 4, 8, 12, 24, 36, 52, 78, 104], tier: [2, 3, 4, 4, 5, 5, 6, 6, 6, 6], text: 'Have {n} perfect {u} in a row.', one: 'Have a perfect week: 5 perfect days.', names: ['Perfect Week', 'Two in a Row', 'Month of Weeks', 'Eight Weeks Strong', 'Quarter of Steel', 'Half-Year of Steel', 'Thirty-Six Weeks', 'Year of Steel', 'Seventy-Eight Weeks', 'Two Years of Steel'] },
    { id: 'pmonth', label: 'Perfect months', unit: 'month', steps: [1, 2, 4, 8, 12, 18, 24], tier: [4, 4, 5, 5, 6, 6, 6], text: 'Earn {n} perfect {u} in total.', one: 'Have a perfect month: 3 perfect weeks.', names: ['Perfect Month', 'Two Perfect Months', 'Perfect Season', 'Eight Perfect Months', 'Twelve Perfect Months', 'Eighteen Perfect Months', 'Two Dozen Months'] },
    { id: 'pyear', label: 'Perfect years', unit: 'year', steps: [1, 2, 3, 4, 5], tier: [6, 6, 6, 6, 6], text: 'Earn {n} perfect {u} in total.', one: 'Have a perfect year: 12 perfect months. They add up and never reset.', names: ['Perfect Year', 'Two Perfect Years', 'Three Perfect Years', 'Four Perfect Years', 'Five Perfect Years'] }
  ];
  F.STREAKCATS.forEach(function (cat) {
    cat.steps.forEach(function (n, i) {
      var a = A('sk_' + cat.id + '_' + n, cat.names[i], n === 1 ? cat.one : cat.text.replace('{n}', n).replace('{u}', cat.unit + 's'), 'flame', cat.tier[i], 'spirit', function (s, c) { return !!(c && c.streaks && c.streaks[cat.id] && c.streaks[cat.id].best >= n); });
      a.cat = cat.id; a.target = n; F.ACHIEVEMENTS.push(a);
    });
  });

  /* Progress toward each achievement: id -> [what is counted, goal, unit]. Yes/no achievements have none. */
  var PROG = {
    first_quest: ['comp', 1], quests_10: ['comp', 10], quests_50: ['comp', 50], quests_100: ['comp', 100], quests_500: ['comp', 500],
    streak_3: ['bestStreak', 3], streak_7: ['bestStreak', 7], streak_30: ['bestStreak', 30], streak_100: ['bestStreak', 100], streak_365: ['bestStreak', 365],
    perfect_day: ['fullDays', 1], perfect_days_7: ['fullDays', 7], perfect_days_30: ['fullDays', 30],
    chests_1: ['chests', 1], chests_5: ['chests', 5], chests_25: ['chests', 25],
    journal_1: ['journal', 1], journal_10: ['journal', 10], journal_50: ['journal', 50], journal_streak_7: ['jStreak', 7],
    quests_250: ['comp', 250], quests_1000: ['comp', 1000], journal_25: ['journal', 25], steps_50: ['subs', 50],
    level_5: ['level', 5], level_10: ['level', 10], level_25: ['level', 25], level_50: ['level', 50], level_75: ['level', 75], level_99: ['level', 99],
    skill_10: ['maxSkill', 10], skill_25: ['maxSkill', 25], skill_50: ['maxSkill', 50], all_skills_10: ['minSkill', 10],
    boss_1: ['bosses', 1], boss_3: ['bosses', 5], boss_5: ['bosses', 15], boss_9: ['bosses', 36],
    quote_saver: ['saved', 5], quest_5: ['advs', 5], well_rounded: ['statsUsed', 5], taskmaster: ['subs', 10]
  };
  /* id -> { cur, goal, pct, text } for every achievement that counts something */
  F.achProgressAll = function (state, ctx) {
    var m = metrics(state, ctx), out = {};
    F.ACHIEVEMENTS.forEach(function (a) {
      var cur, goal, u = '';
      if (a.prog) { cur = +a.prog(ctx || {}) || 0; goal = a.target; }
      else if (a.cat) { cur = (ctx && ctx.streaks && ctx.streaks[a.cat] && ctx.streaks[a.cat].best) || 0; goal = a.target; }
      else if (PROG[a.id]) { cur = +m[PROG[a.id][0]] || 0; goal = PROG[a.id][1]; u = PROG[a.id][2] || ''; }
      else return;
      if (cur < 0) cur = 0;
      var shown = Math.min(cur, goal), text = u === 'h' ? (Math.floor(shown / 6) / 10) + ' / ' + (goal / 60) + ' hours' : u === 'min' ? shown + ' / ' + goal + ' min' : shown + ' / ' + goal;
      out[a.id] = { cur: cur, goal: goal, pct: Math.min(100, Math.round(100 * cur / goal)), text: text };
    });
    return out;
  };

  F.checkAchievements = function (state, ctx) {
    var have = (state && state.achievements) || {}, out = [];
    F.ACHIEVEMENTS.forEach(function (a) {
      if (have[a.id]) return;
      try { if (a.test(state || {}, ctx || {})) out.push(a.id); } catch (e) { /* ignore */ }
    });
    return out;
  };
  /* The achievements everybody gets on the first day pay gold, not levels: the first habit brings level 2 and finishing the first day level 3. */
  F.DAY_ONE = { first_quest: [2, 10], chests_1: [0, 25], sk_login_1: [0, 10], perfect_day: [0, 20], sk_pday_1: [0, 15], boss_1: [5, 40], well_rounded: [10, 40] };
  F.ACHIEVEMENTS.forEach(function (a) { var d = F.DAY_ONE[a.id]; if (d) a.day1 = d; });
  /* what an achievement pays now -> { xp, gold, sh }. ctx.need = XP of the level you are on, ctx.lf = how much gold has grown */
  F.achWorth = function (a, ctx) {
    if (a.day1) return { xp: a.day1[0], gold: a.day1[1], sh: [0, 0, 0] };
    var p = F.ACH_PAY[a.tier] || F.ACH_PAY[1];
    return { xp: Math.max(1, Math.floor(p[0] * ((ctx && ctx.need) || 12))), gold: Math.round(p[1] * ((ctx && ctx.lf) || 1)), sh: a.sh || [0, 0, 0] };
  };

  F.applyAchievements = function (state, ctx, now) {
    var ids = F.checkAchievements(state, ctx), st = clone(state), t = now == null ? Date.now() : now, ne = [];
    st.achievements = st.achievements || {};
    var l = ids.map(function (id) { var a = F.ACHIEVEMENTS.filter(function (x) { return x.id === id; })[0]; return { a: a, w: F.achWorth(a, ctx) }; }),
      sum = l.reduce(function (n, x) { return n + (x.a.day1 ? 0 : x.w.xp); }, 0), top = F.ACH_BATCH * ((ctx && ctx.need) || 12), k = l.length > 1 && sum > top ? top / sum : 1;
    l.forEach(function (x) {
      var a = x.a, w = x.w, f = a.day1 ? 1 : k, xp = f < 1 ? Math.floor(w.xp * f) : w.xp, gold = Math.round(w.gold * f);
      st.achievements[a.id] = t;
      addXp(st, xp, a.stat, 'Achievement: ' + a.name, t);
      if (gold) st.gold = (+st.gold || 0) + gold;
      ['shards', 'shards2', 'shards3'].forEach(function (s, i) { if (w.sh[i]) st[s] = (+st[s] || 0) + w.sh[i]; });
      ne.push({ id: a.id, name: a.name, xp: xp, gold: gold, sh: w.sh, stat: a.stat });
    });
    return { state: st, newlyEarned: ne };
  };

  /* ---------- 5. ANALYTICS ---------- */
  F.weekStats = function (state, mondayKey) {
    var days = weekDays(mondayKey), hist = (state && state.history) || {}, done = [], tot = [], xp = [0, 0, 0, 0, 0, 0, 0];
    var sd = 0, st = 0, best = null, i;
    days.forEach(function (d, ix) {
      var h = hist[d] || {}; done.push(h.dailiesDone || 0); tot.push(h.dailiesTotal || 0);
      if (h.dailiesTotal) { sd += h.dailiesDone || 0; st += h.dailiesTotal; }
      if (done[ix] > 0 && (best === null || done[ix] > done[best])) best = ix;
    });
    arr(state && state.log).forEach(function (e) {
      var ix = days.indexOf(dateKey(e.t));
      if (ix >= 0 && e.amount > 0) xp[ix] += e.amount;
    });
    return { days: days, dailyDone: done, dailyTotal: tot, xpPerDay: xp, completionPct: st ? Math.round(sd / st * 100) : 0, bestDay: best };
  };
  F.overall = function (state, nowKey) {
    state = state || {}; nowKey = nowKey || nowKeyDefault();
    var days = [], i, hist = state.history || {}, d = 0, t = 0, active = {}, n = 0;
    for (i = 0; i < 30; i++) days.push(addDays(nowKey, -i));
    days.forEach(function (k) { var h = hist[k]; if (h && h.dailiesTotal) { d += h.dailiesDone || 0; t += h.dailiesTotal; } });
    arr(state.journal).forEach(function (e) { if (days.indexOf(e.date) >= 0) active[e.date] = 1; });
    arr(state.focus && state.focus.sessions).forEach(function (s) { var k = dateKey(s.t); if (days.indexOf(k) >= 0) active[k] = 1; });
    for (i in active) if (active.hasOwnProperty(i)) n++;
    var hq = questsOf(state, ['daily', 'weekly', 'monthly']), good = hq.filter(function (q) { return (q.streak || 0) >= 3; }).length;
    var stx = state.stats || {}, sum = 0;
    ['body', 'mind', 'craft', 'career', 'spirit'].forEach(function (s) { sum += stx[s] || 0; });
    var share = sum ? (stx.body || 0) / sum : 0;
    function cl(x) { return Math.max(0, Math.min(100, Math.round(x))); }
    return {
      discipline: cl(t ? d / t * 100 : 0),
      habits: cl(hq.length ? good / hq.length * 100 : 0),
      mindset: cl(n / 20 * 100),
      health: cl(share * 400)
    };
  };

  /* ---------- 6. ROADMAP ---------- */
  F.ROADMAP = [
    { stage: 1, name: 'Discipline Foundation', level: 1, streak: 0, desc: 'Build the daily habit of showing up.' },
    { stage: 2, name: 'Consistency Builder', level: 5, streak: 7, desc: 'Make your habits stick.' },
    { stage: 3, name: 'Mindset Upgrade', level: 15, streak: 21, desc: 'Train focus, reflection, and resilience.' },
    { stage: 4, name: 'Legacy Creator', level: 40, streak: 60, desc: 'Build something that outlasts you.' }
  ];
  F.missionProgress = function (state, ctx) {
    var lv = levelOf(ctx), bs = metrics(state, ctx).bestStreak, stage = 1, i, R = F.ROADMAP;
    for (i = 0; i < R.length; i++) if (lv >= R[i].level && bs >= R[i].streak) stage = R[i].stage;
    function cl(x) { return Math.max(0, Math.min(100, Math.round(x))); }
    if (stage === 4) {
      return { stage: 4, pct: cl(lv / 99 * 100), next: lv >= 99 ? 'Legacy complete. You reached level 99.' : 'Reach level 99 to complete Legacy Creator.' };
    }
    var cur = R[stage - 1], nx = R[stage];
    var fl = (lv - cur.level) / (nx.level - cur.level), fs = (bs - cur.streak) / (nx.streak - cur.streak);
    fl = Math.max(0, Math.min(1, fl)); fs = Math.max(0, Math.min(1, fs));
    return { stage: stage, pct: cl((fl + fs) / 2 * 100), next: 'Reach level ' + nx.level + ' and a ' + nx.streak + '-day streak to unlock ' + nx.name + '.' };
  };

  /* ---------- 7. CHEST ---------- */
  function frozenOn(q, dk) { var z = q && q.fz; if (!z || !z.length) return false; for (var i = 0; i < z.length; i++) { if (dk >= z[i].f && dk <= z[i].t) return true; } return false; }
  F.frozenOn = frozenOn;
  function onDay(q, dk) { if (frozenOn(q, dk)) return false; var d = q && q.days; if (!d || !d.length || d.length >= 7) return true; return d.indexOf(parseKey(dk).getDay()) >= 0; }
  F.onDay = onDay;
  var MIN_PERFECT = 3;
  F.MIN_PERFECT = MIN_PERFECT;
  F.recordDay = function (state, dk) {
    var st = clone(state), dq = questsOf(st, ['daily']).filter(function (q) { return onDay(q, dk) || q.lastDone === dk; }), wq = questsOf(st, ['weekly']), mon = mondayOf(dk);
    st.history = st.history || {}; st.weekly = st.weekly || {};
    st.history[dk] = { dailiesDone: dq.filter(function (q) { return q.lastDone === dk; }).length, dailiesTotal: dq.length };
    st.weekly[mon] = { done: wq.filter(function (q) { return q.lastDone === mon; }).length, total: wq.length };
    return st;
  };
  var DAY_CHEST_MIN = 3, DAY_CHEST_PCT = 1;
  F.DAY_CHEST_MIN = DAY_CHEST_MIN; F.DAY_CHEST_PCT = DAY_CHEST_PCT;
  // state.dayEarn[day] = how many habits earned that day's chest. The ticks of the day itself are counted, so a habit added,
  // retired or deleted afterwards does not take an earned chest away; unticking below the goal does.
  F.dayEarned = function (state, dk) {
    var g = state && state.dayEarn && +state.dayEarn[dk], n = 0;
    if (!g) return false;
    (state.activity || []).forEach(function (a) { if (a.d === dk && a.k === 'habit') n++; });
    return n >= g;
  };
  // Unopened day chests of past days: at least 3 dailies due and all of them done (looks back 7 days), or earned and still waiting.
  F.dayChests = function (state, todayKey) {
    var hist = (state && state.history) || {}, opened = (state && state.dayChests) || {}, out = [], i, dk, h;
    for (i = 1; i <= 7; i++) {
      dk = addDays(todayKey, -i); h = hist[dk];
      if (h && h.dailiesTotal >= DAY_CHEST_MIN && h.dailiesDone / h.dailiesTotal >= DAY_CHEST_PCT && !opened[dk]) { out.push(dk); }
    }
    Object.keys((state && state.dayEarn) || {}).sort().reverse().forEach(function (d) { if (d < todayKey && !opened[d] && out.indexOf(d) < 0 && F.dayEarned(state, d)) out.push(d); });
    return out;
  };
  F.openDayMark = function (state, dk, ts) { var st = clone(state); st.dayChests = st.dayChests || {}; st.dayChests[dk] = ts || Date.now(); return st; };
  F.chestStatus = function (state, weekMondayKey, todayKey) {
    state = state || {};
    var days = weekDays(weekMondayKey), hist = state.history || {}, full = 0;
    days.forEach(function (d) {
      if (todayKey && d > todayKey) return;
      var h = hist[d];
      if ((h && h.dailiesTotal >= MIN_PERFECT && h.dailiesDone >= h.dailiesTotal) || (state.perfFix && state.perfFix[d])) full++;
    });
    var wq = questsOf(state, ['weekly']), liveDone = wq.filter(function (q) { return q.lastDone === weekMondayKey; }).length;
    var snap = (state.weekly && state.weekly[weekMondayKey]) || null;
    var total = wq.length, done = liveDone;
    if (snap) { done = Math.max(liveDone, snap.done || 0); total = Math.max(wq.length, snap.total || 0); if (done > total) total = done; }
    var opened = !!(state.chests && state.chests[weekMondayKey] && state.chests[weekMondayKey].opened);
    var allWeekly = total >= 1 && done === total, ok = allWeekly && full >= 5;
    var reason;
    if (opened) reason = 'Chest already opened this week.';
    else if (total < 1) reason = 'Add at least one weekly goal.';
    else if (!allWeekly) reason = 'Finish all weekly goals (' + done + '/' + total + ').';
    else if (full < 5) reason = 'Fully complete at least ' + MIN_PERFECT + ' dailies on ' + (5 - full) + ' more day' + (5 - full === 1 ? '' : 's') + ' (' + full + '/5).';
    else reason = 'Ready to open!';
    return { eligible: ok && !opened, opened: opened, weekliesDone: done, weekliesTotal: total, dailyDaysFull: full, reason: reason };
  };
  F.openChestMark = function (state, weekKey, now) {
    var st = clone(state);
    st.chests = st.chests || {};
    if (!st.chests[weekKey] || !st.chests[weekKey].opened) st.chests[weekKey] = { opened: true, t: now == null ? Date.now() : now };
    return st;
  };

  return F;
})();
if (typeof module !== 'undefined' && module.exports) module.exports = FEAT;
