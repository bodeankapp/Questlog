/* Herobit - level curve, bosses, fight sim. Plain ES5, no DOM. Global: BOSS */
var BOSS = (function () {
  var FORM_SPREAD = 0.14; // each fight the boss is between 14% weaker and 14% stronger
  var HEAL_PCT = 0.3; // a health potion restores 30% of max HP, once per fight
  var MAX_LEVEL = 149, BASE_MAX = 99, MAX_ROUNDS = 45; // levels 100 to 149 are Beyond, unlocked by the key and the door
  var SKILL_FACTOR = 0.5;              // skill curve needs half the XP

  /* XP to go from level L to L+1. Levels 1 to 10 fly by (12, 15, ... 36); from there each level costs about 5.5% more than the
     one before, until a level costs 1,500 (from level 77). 60,000 XP to level 99. Picked from 38 simulated curve and limit
     settings with 12,000 players each: a casual player keeps levelling, a steady player needs about a year, all-Epic no shortcut. */
  function stepXp(L) { return L < 10 ? 9 + 3 * L : Math.min(1500, Math.round(40 * Math.exp(0.05341489 * (L - 9)))); }
  function oldCum(L) { var x = L - 1; return 49 * x + x * (x + 1) / 2; } // the curve before v160, used to carry levels over
  var CUM = [0, 0];
  (function () { for (var L = 2; L <= MAX_LEVEL + 1; L++) CUM[L] = CUM[L - 1] + stepXp(L - 1); })();
  /* The other way round: what a device that still runs an older version should see (same level, same bar). */
  function backXp(xp, f) {
    f = f || 1; xp = Math.max(0, +xp || 0) / f;
    var L = searchLevel(xp, 1), p = Math.min(1, (xp - CUM[L]) / (CUM[L + 1] - CUM[L]));
    return Math.floor((oldCum(L) + p * (oldCum(L + 1) - oldCum(L))) * f * 100) / 100;
  }
  /* Saves from before v160: the XP that gives the same level and the same progress bar on the new curve (f = 0.5 for skills). */
  function carryXp(xp, f) {
    xp = Math.max(0, +xp || 0) / (f || 1);
    var L = 1; while (L < MAX_LEVEL && oldCum(L + 1) <= xp) L++;
    var part = Math.min(1, (xp - oldCum(L)) / (oldCum(L + 1) - oldCum(L)));
    return Math.ceil((CUM[L] + part * (CUM[L + 1] - CUM[L])) * (f || 1) * 100) / 100;
  }

  function clampL(L) { L = Math.floor(L); return L < 1 ? 1 : (L > MAX_LEVEL + 1 ? MAX_LEVEL + 1 : L); }
  function cumXp(L) { return CUM[clampL(L)]; }
  function searchLevel(xp, f) {
    var lo = 1, hi = MAX_LEVEL;
    xp = xp || 0;
    while (lo < hi) {
      var mid = (lo + hi + 1) >> 1;
      if (CUM[mid] * f <= xp) lo = mid; else hi = mid - 1;
    }
    return lo;
  }
  function levelFor(xp, cap) { return Math.min(cap || MAX_LEVEL, searchLevel(xp, 1)); }
  function skillLevelFor(xp, cap) { return Math.min(cap || MAX_LEVEL, searchLevel(xp, SKILL_FACTOR)); }
  function progress(xp, cap) {
    xp = Math.max(0, xp || 0);
    var top = cap || MAX_LEVEL, L = levelFor(xp, top);
    if (L >= top) return { L: top, into: Math.max(0, xp - CUM[top]), need: 0, pct: 100 };
    var into = xp - CUM[L], need = CUM[L + 1] - CUM[L];
    return { L: L, into: into, need: need, pct: Math.min(100, Math.floor(100 * into / need)) };
  }

  function baseStats(level) {
    var x = Math.max(0, Math.min(MAX_LEVEL, level || 1) - 1);
    return { atk: Math.round((10 + 1.0 * x) * 100) / 10, spd: 0, def: Math.round((3 + 0.6 * x) * 100) / 10,
             hp: Math.round((100 + 6 * x) * 10), crit: 5, luck: 0 };
  }

  // ---- bosses (stats tuned by simulation, see boss-notes.md) ----
  var BOSSES = [
    { id: 'snooze', name: 'The Snooze Button', title: 'Warden of the Warm Blanket', recLevel: 13,
      lore: 'A squat plastic tyrant that whispers "five more minutes" until the day is gone.',
      hp: 280, atk: 18.4, def: 15.1, spd: 0, crit: 5, enrageRound: 14, weakness: 'body',
      mechanics: [{ name: 'Five More Minutes', type: 'dodge', value: 0.12, desc: 'Vanishes under the covers: 12% of your attacks miss.' }],
      reward: { xp: 30, gold: 100, extraChest: false } },
    { id: 'drake', name: 'Procrastination Drake', title: 'Wyrm of Tomorrow', recLevel: 20,
      lore: 'It breathes smoke that smells like "later". Every hoard it guards is unfinished work.',
      hp: 370, atk: 26.8, def: 22.7, spd: 0, crit: 5, enrageRound: 14, weakness: 'craft',
      mechanics: [{ name: 'Deadline Flames', type: 'bleed', value: 0.25, desc: 'Its hits set you ablaze: burn for 25% of its attack for 3 rounds.' },
                  { name: 'Panic Rage', type: 'enrage', value: 0.4, desc: 'Late in the fight its attack surges by 40%.' }],
      reward: { xp: 50, gold: 250, extraChest: false } },
    { id: 'hydra', name: 'The Doomscroll Hydra', title: 'Many Heads, One Feed', recLevel: 27,
      lore: 'Cut one head and two new ones scroll into view. Nobody remembers fighting it for hours.',
      hp: 447, atk: 36.5, def: 31.4, spd: 0, crit: 5, enrageRound: 16, weakness: 'mind',
      mechanics: [{ name: 'Endless Feed', type: 'regen', value: 0.012, desc: 'Heads regrow: heals 1.2% max HP every round.' }],
      reward: { xp: 80, gold: 500, extraChest: true } },
    { id: 'golem', name: 'Comfort Zone Golem', title: 'Cushion of Stone', recLevel: 35,
      lore: 'Warm, padded, and immovable. It never attacks hard; it just makes leaving seem pointless.',
      hp: 661, atk: 48.9, def: 42.9, spd: 0, crit: 5, enrageRound: 18, weakness: 'career',
      mechanics: [{ name: 'Cosy Padding', type: 'shield', value: 0.25, desc: 'Starts with a shield worth 25% of its HP.' },
                  { name: 'Heavy Slumber', type: 'thorns', value: 0.1, desc: 'Reflects 10% of damage you deal back at you.' }],
      reward: { xp: 110, gold: 900, extraChest: false } },
    { id: 'wraith', name: 'Perfectionism Wraith', title: 'Never Quite Ready', recLevel: 45,
      lore: 'It shrieks that nothing is good enough, and slips away from any blow not flawlessly aimed.',
      hp: 890, atk: 64, def: 56.8, spd: 0.1, crit: 5, enrageRound: 18, weakness: 'craft',
      mechanics: [{ name: 'Flawless or Nothing', type: 'dodge', value: 0.15, desc: '15% of your attacks miss.' },
                  { name: 'Harsh Critique', type: 'lifesteal', value: 0.2, desc: 'Heals for 20% of the damage it deals.' }],
      reward: { xp: 150, gold: 1500, extraChest: true } },
    { id: 'critic', name: 'The Inner Critic', title: 'Voice in the Back Seat', recLevel: 55,
      lore: 'Every swing you make, it narrates what is wrong with it. The words cut deeper than the claws.',
      hp: 1040, atk: 80.8, def: 72.8, spd: 0.1, crit: 5, enrageRound: 18, weakness: 'spirit',
      mechanics: [{ name: 'Wound of Doubt', type: 'bleed', value: 0.2, desc: 'Its hits fester: bleed for 20% of its attack for 3 rounds.' },
                  { name: 'Feast on Failure', type: 'lifesteal', value: 0.25, desc: 'Heals for 25% of the damage it deals.' }],
      reward: { xp: 200, gold: 2500, extraChest: false } },
    { id: 'burnout', name: 'Burnout Behemoth', title: 'Ash of a Thousand Hustles', recLevel: 68,
      lore: 'Smoldering, enormous, and furious at anyone who still has energy left.',
      hp: 1614, atk: 98.3, def: 89.6, spd: 0, crit: 5, enrageRound: 14, weakness: 'body',
      mechanics: [{ name: 'Overheat', type: 'enrage', value: 0.6, desc: 'Early rage: attack surges by 60% from its enrage round.' },
                  { name: 'Smoldering Hide', type: 'thorns', value: 0.15, desc: 'Reflects 15% of damage you deal back at you.' }],
      reward: { xp: 260, gold: 4000, extraChest: true } },
    { id: 'sunk', name: 'The Sunk-Cost Leviathan', title: 'Drowner of Good Decisions', recLevel: 80,
      lore: 'It drags you down with everything you already spent. "You cannot quit now," it gurgles.',
      hp: 2082, atk: 114.9, def: 105.9, spd: 0, crit: 5, enrageRound: 18, weakness: 'career',
      mechanics: [{ name: 'Barnacle Armor', type: 'shield', value: 0.2, desc: 'Starts with a shield worth 20% of its HP.' },
                  { name: 'Undertow', type: 'pierce', value: 0.3, desc: 'Ignores 30% of your defence.' }],
      reward: { xp: 330, gold: 6000, extraChest: false } },
    { id: 'oldself', name: 'Mediocrity, the Old Self', title: 'Who You Used To Be', recLevel: 92,
      lore: 'It wears your face from last year, and it knows every excuse you ever made.',
      hp: 2309, atk: 132, def: 122.9, spd: 0.1, crit: 5, enrageRound: 20, weakness: 'spirit',
      mechanics: [{ name: 'Familiar Habits', type: 'regen', value: 0.01, desc: 'Heals 1% max HP every round.' },
                  { name: 'Know Thy Weakness', type: 'pierce', value: 0.25, desc: 'Ignores 25% of your defence.' }],
      reward: { xp: 450, gold: 12000, extraChest: true } }
  ];
  // attack, defence and health are shown 10x bigger (hero and bosses together, so fights are unchanged)
  var BSCALE = [0.9, 1, 1.24, 1.19, 1.33, 1.73, 2.6, 2.15, 2.7]; // starting shape only; final numbers come from STAT (calibrated by simulation)
  BOSSES.forEach(function (bb, bi) { var f = BSCALE[bi] || 1; bb.atk = Math.round(bb.atk * 10 * f * 10) / 10; bb.def = Math.round(bb.def * 10 * f * 10) / 10; bb.hp = Math.round(bb.hp * 10 * f); bb.art = bi; bb.tier = 'major'; });

  // two-phase and duo fights for the big bosses (phase: at this share of total HP it changes form; duo: a partner fights at its side and goes down first)
  var FORMS = {
    2: { phases: [{ at: 0.5, atk: 1.25, heal: 0.05, line: 'A new head rises and screams!' }] },
    3: { phases: [{ at: 0.4, atk: 1.15, def: 1.25, line: 'The cushions harden into stone!' }] },
    4: { duo: { name: 'Its Reflection', share: 0.3, atk: 0.45, def: 0.8, spd: 0 } },
    5: { phases: [{ at: 0.6, atk: 1.15, line: 'The whispers become a chorus!' }, { at: 0.3, atk: 1.25, line: 'Every voice speaks at once!' }] },
    6: { phases: [{ at: 0.5, atk: 1.5, spd: 0.1, line: 'MELTDOWN! It burns hotter and faster!' }] },
    7: { duo: { name: 'The Anchor', share: 0.3, atk: 0.5, def: 1.0, spd: 0 }, phases: [{ at: 0.4, atk: 1.3, line: 'The deep water churns!' }] },
    8: { phases: [{ at: 0.66, atk: 1.2, line: 'It remembers every excuse!' }, { at: 0.33, atk: 1.35, def: 1.2, line: 'It becomes who you almost stayed!' }] }
  };
  Object.keys(FORMS).forEach(function (k) { var f = FORMS[k], bb = BOSSES[k]; if (f.phases) bb.phases = f.phases; if (f.duo) bb.duo = f.duo; });

  // ---- Beyond: nine echoes behind the door, for levels 100 to 149 ----
  var ECHO = [
    { n: 'Echo of the Snooze Button', t: 'It Woke Up Louder', l: 'The alarm rings in a room with no bed. Five more minutes became five more years.', rec: 102 },
    { n: 'Echo of Procrastination', t: 'Wyrm of the Day After Tomorrow', l: 'It learned that tomorrow never ends, and it grew fat on that.', rec: 108 },
    { n: 'Echo of the Doomscroll', t: 'Hydra of the Endless Feed', l: 'Every head shows a different screen, and none of them ever scrolls to the end.', rec: 115 },
    { n: 'Echo of the Comfort Zone', t: 'Golem of the Warm Room', l: 'It rebuilt the room around you while you were busy being comfortable.', rec: 122 },
    { n: 'Echo of Perfectionism', t: 'Wraith of the Last Edit', l: 'It has been finishing the same page since before you started.', rec: 129 },
    { n: 'Echo of the Inner Critic', t: 'The Voice Behind the Voice', l: 'It stopped shouting. Now it only sighs, and somehow that hurts more.', rec: 135 },
    { n: 'Echo of Burnout', t: 'Behemoth of the Empty Tank', l: 'It never stops and never rests, and it expects the same of you.', rec: 141 },
    { n: 'Echo of Sunk Cost', t: 'Leviathan of the Heavy Anchor', l: 'The deeper it sinks, the harder it holds on. It is very proud of how long it has held on.', rec: 146 },
    { n: 'Mediocrity Unbound', t: 'The Last Echo', l: 'Not your old self. Every self you could have stayed, all at once.', rec: 149 }
  ];
  ECHO.forEach(function (e, k) {
    var c = JSON.parse(JSON.stringify(BOSSES[k]));
    c.id = 'echo' + (k + 1); c.name = e.n; c.title = e.t; c.lore = e.l; c.recLevel = e.rec; c.beyond = true; c.key = 'ECHO ' + (k + 1); c.rank = 'Beyond ' + (k + 1); c.tier = 'echo'; c.art = k; c.acc = 'hsl(' + (280 + k * 8) + ',85%,62%)';
    BOSSES.push(c);
  });

  // ---- minor bosses: one about every 3 levels between the big ones ----
  // [name, title, lore]; the big bosses keep the key pieces, trophies and mythics.
  var MINOR_BASE = [
    ['Sock Drawer Gremlin', 'Keeper of Lost Plans', 'It hoards the one thing you needed this morning.'],
    ['The Unmade Bed', 'Heap of Small Defeats', 'Every day it starts with a quiet loss, and every day it asks for a rematch.'],
    ['Cold Coffee Elemental', 'Brewed Yesterday, Furious Today', 'It was hot once. It has not forgiven you.'],
    ['Notification Swarm', 'A Thousand Tiny Pings', 'Each one is nothing. Together they eat the whole afternoon.'],
    ['The Tab Horde', 'Seventy Tabs Open', 'Somewhere in there is the one thing you were looking for.'],
    ['Skipped Workout Specter', 'Ghost of the Gym Bag', 'It haunts the bag by the door and sighs when you walk past.'],
    ['Snack Imp', 'Thief of the Healthy Plate', 'It giggles in the cupboard at 3 PM.'],
    ['The Inbox Maw', '9,999 Unread', 'It grows every time you look away.'],
    ['Excuse Fox', 'Seven Reasons, All Wrong', 'Its excuses are clever. That is what makes it dangerous.'],
    ['Clutter Colossus', 'Pile of Someday', 'Everything in it was going to be sorted next week.'],
    ['The Late Fee', 'Collector of Missed Deadlines', 'It never forgets a date you forgot.'],
    ['Streak Breaker', 'Dropped the Chain', 'It sits at the end of every long run and waits for one bad day.'],
    ['Midnight Scroller', 'Wakes at 2 AM', 'It feeds on one more video and a very short night.'],
    ['The Sunday Dread', 'Monday Shadow', 'It arrives early and stays late.'],
    ['Comparison Crow', 'Eyes on Other Lives', 'It shows you everyone else\'s highlight reel and calls it the truth.'],
    ['The Half-Finished Draft', 'Eleven Open Chapters', 'Every page whispers that it was almost done.'],
    ['Mirror Doubter', 'Reflection of Maybe', 'It stares back and asks if you are sure.'],
    ['Resolution Reaper', 'January Graveyard', 'It collects every promise made on the first of the year.'],
    ['Analysis Paralysis', 'Weigher of Every Option', 'It will compare every choice until the choice expires.'],
    ['The Habit Loop', 'Cue, Craving, Repeat', 'It runs in circles, and so do you.'],
    ['Overcommitment Octopus', 'Eight Yeses, Zero Time', 'Every arm holds a promise you made to someone else.'],
    ['The People Pleaser', 'Smile of a Thousand Favours', 'It agrees to everything and resents it by evening.'],
    ['Impostor Mask', 'You Do Not Belong Here', 'It says it kindly, which makes it worse.'],
    ['Shiny Object Magpie', 'Next Idea, Never This One', 'It steals focus and leaves glitter.'],
    ['The Old Grudge', 'Heavy Argument', 'You carry it. It does not carry you.'],
    ['Rumination Wheel', 'Round and Round', 'It replays the same moment until it is worn smooth.'],
    ['The Last Straw', 'One More Thing', 'It weighs nothing, and it breaks everything.']
  ];
  var MINOR_BEYOND = [
    ['Echo of the Missed Call', 'Ringing in an Empty Room', 'You meant to call back. It never stopped ringing.'],
    ['Echo of the Unsent Draft', 'Words That Stayed Behind', 'It holds everything you almost said.'],
    ['Echo of the Old Excuse', 'Reasons That Never Expire', 'It has been recycled so often that it has a voice of its own.'],
    ['Echo of the Dropped Streak', 'Chain of a Thousand Days', 'It remembers the day you let go, and the days after.'],
    ['Echo of the Heavy Inbox', 'A Mountain of Maybe', 'It will take as long as you let it.'],
    ['Echo of the Comparison', 'Shadow of Other Lives', 'It grows taller the more you look at it.'],
    ['Echo of the Late Night', 'Hours You Cannot Return', 'It is quiet, and very patient.'],
    ['Echo of the Safe Choice', 'Door You Never Opened', 'It looks like peace. It is a cage.'],
    ['Echo of the Quiet Quit', 'Gone Without Leaving', 'It drained the day long before you noticed.'],
    ['Echo of the Last Doubt', 'The Final Whisper', 'It is small, and it is the loudest thing in the room.']
  ];
  function gapInserts(anchors) {
    var out = [], i, a, b, n, k;
    for (i = 0; i < anchors.length - 1; i++) {
      a = anchors[i]; b = anchors[i + 1]; n = Math.ceil((b - a) / 3);
      for (k = 1; k < n; k++) out.push(Math.round(a + (b - a) * k / n));
    }
    return out;
  }
  /* v216: levels a casual player reaches (measured over 340 simulated players): 13 after a week, 20 after two, 27 after a month.
     So the first big boss, his mythic and with it the sets come after a week, with five small bosses to get there */
  var REC9 = [13, 20, 27, 35, 45, 55, 68, 80, 92];
  var BASE_RECS = [1, 3, 5, 8, 10, 15, 17, 22, 24, 30, 33, 38, 41, 49, 52, 58, 60, 63, 65, 71, 74, 77, 83, 86, 89, 94, 97], BEY_RECS = gapInserts([99, 102, 108, 115, 122, 129, 135, 141, 146, 149]);
  var GOLD_ANCHORS = [[0, 40], [5, 100], [12, 250], [20, 500], [30, 900], [42, 1500], [55, 2500], [68, 4000], [80, 6000], [92, 12000], [102, 18000], [108, 25000], [115, 35000], [122, 50000], [129, 70000], [135, 100000], [141, 140000], [146, 200000], [149, 300000]];
  function goldAt(rec) {
    var i, a, b, t;
    for (i = 0; i < GOLD_ANCHORS.length - 1; i++) {
      a = GOLD_ANCHORS[i]; b = GOLD_ANCHORS[i + 1];
      if (rec <= b[0]) { t = (rec - a[0]) / (b[0] - a[0]); return Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * t); }
    }
    return GOLD_ANCHORS[GOLD_ANCHORS.length - 1][1];
  }
  function addMinors(list, recs, beyond, startN) {
    list.forEach(function (m, k) {
      var rec = recs[k], tpl = 0, j;
      if (rec === undefined) return;
      // template: the next big boss ahead (its mechanics foreshadow it)
      for (j = 0; j < 9; j++) { if (rec <= (beyond ? ECHO[j].rec : REC9[j])) { tpl = j; break; } tpl = 8; }
      var base = BOSSES[tpl + (beyond ? 9 : 0)], c = JSON.parse(JSON.stringify(base)), n = startN + k;
      c.id = (beyond ? 'bm' : 'm') + (k + 1); c.name = m[0]; c.title = m[1]; c.lore = m[2]; c.recLevel = !beyond && k === 0 ? 1 : rec; /* the first boss is for a brand-new hero with starter gear */ c.tier = 'minor'; c.beyond = !!beyond; c.art = tpl; c.minorIx = k; c.acc = 'hsl(' + ((k * 47 + 18) % 360) + ',85%,62%)';
      c.mechanics = c.mechanics.slice(0, rec < 30 ? 1 : 2); delete c.phases; delete c.duo;
      var form = (k % 3 === 2) ? 'phase' : ((k % 4 === 3 && rec >= 25) ? 'duo' : '');
      if (rec < 14) form = '';
      if (form === 'phase') c.phases = [{ at: 0.5, atk: 1.2, line: 'It changes form, and it is angry!' }];
      if (form === 'duo') c.duo = { name: 'Its Little Shadow', share: 0.28, atk: 0.45, def: 0.8, spd: 0 };
      c.form = form;
      BOSSES.push(c);
    });
  }
  addMinors(MINOR_BASE, BASE_RECS, false, 0);
  addMinors(MINOR_BEYOND, BEY_RECS, true, 40);

  /* the guardian of the door on the roof: the last fight before Beyond. Always the last entry: saves keep the numbers of the others. guard = not a floor of its own, he stands before the door */
  BOSSES.push({ id: 'whatif', name: 'The Great What-If', title: 'Warden of the Door', recLevel: 99, tier: 'guard', guard: true, beyond: false, art: 8, acc: '#c4ff3d',
    lore: 'What if it goes wrong? What if you are not ready? It has seen every bad ending, and it has never once seen you try.',
    spd: 0.1, crit: 5, enrageRound: 20, weakness: 'mind',
    mechanics: [{ name: 'A Thousand Bad Endings', type: 'dodge', value: 0.1, desc: 'It saw your move coming: 10% of your attacks miss.' },
                { name: 'Gnawing Worry', type: 'bleed', value: 0.15, desc: 'Its hits stay with you: lose 15% of its attack for 3 rounds.' },
                { name: 'Nine Locks', type: 'shield', value: 0.15, desc: 'Starts with a shield worth 15% of its HP.' }],
    phases: [{ at: 0.66, atk: 1.2, line: '"What if you fail?" The locks behind it start to shake!' }, { at: 0.33, atk: 1.25, def: 1.15, line: '"What if you make it?" Light bursts through the door!' }],
    reward: { xp: 0, gold: 0, extraChest: true } });
  var GUARD = BOSSES.length - 1;
  // order inside the dungeon: by recommended level (the ids above keep saves valid)
  var ORDER = BOSSES.map(function (_, i) { return i; }).sort(function (a, b) { return (BOSSES[a].recLevel - BOSSES[b].recLevel) || (a - b); });
  function costAt(L) { return 49 + L; } // base for boss XP rewards (not the level curve: rewards stayed the same when levels got steeper in v160)

  // rewards in base XP (the app multiplies for display): a minor is worth a fraction of a level, a big boss most of one
  BOSSES.forEach(function (bb, i) {
    var f = bb.guard ? 1.2 : bb.tier === 'major' ? 0.8 : (bb.tier === 'echo' ? 0.5 : (bb.beyond ? 0.25 : 0.3)); // a minor boss is worth 30% of a level, a big boss 80%
    var minorIdx = BOSSES.indexOf(bb);
    bb.reward = { xp: Math.max(3, Math.round(costAt(bb.recLevel) * f)), gold: Math.round(goldAt(bb.recLevel) * (bb.tier === 'minor' ? 0.4 : bb.guard ? 1.5 : 1) / 10) * 10 || 10,
                  extraChest: bb.tier === 'minor' ? (i % 3 === 0) : (bb.reward ? bb.reward.extraChest : false) };
    if (bb.tier === 'minor') { bb.rank = ''; }
  });

  // ---- calibrated stats: [hp, atk, def] per boss index, so a hero on the expected gear wins about 88% at the recommended level ----
  var STAT = [[7949,255.7,193.1],[12551,314.9,319.7],[13575,491.9,503],[18610,697.6,602.9],[33489,1142.7,827.5],[58230,1159.1,1259.4],[82921,1069.7,2329.6],[149600,2881.4,2276.9],[193287,3541.3,3318.3],[275590,6008.9,6111],[412271,5349.1,7490.5],[395677,7878.3,9844.8],[542975,6274.5,9264.1],[682101,12401.8,9696.6],[1058714,9959.1,10976.9],[1315307,363.6,16074.8],[1224142,15773.8,14185.6],[1481786,15090.6,13986.2],[1500,115,58],[3200,119.5,104.9],[3945,149.9,159.9],[4421,223.5,206.2],[4955,252.8,242.4],[6569,325.5,240.8],[6521,430,299.6],[10930,482.5,334.2],[10967,523.9,383],[14621,637.8,468.6],[14370,782.7,554.9],[25861,670.2,697.8],[29721,850.6,762.8],[43690,1137.5,1038.1],[51739,1120.6,1132.1],[58205,1112.5,1695.7],[70337,1117,1735.6],[75393,1062.8,1912.3],[81698,1320.8,2085.1],[91323,2481.4,1777.9],[98242,2574.1,2007],[119752,2944.4,2102.2],[156301,3571.4,2445.4],[172802,3375.5,2751.8],[173675,4030.7,2951.7],[225891,4726.3,3449.9],[264922,4522.3,3713.7],[385198,4893.2,6988.8],[346859,7630.1,8107.3],[348562,7634.7,9116.5],[462095,5864.6,8205.6],[483686,6878.5,8720.9],[618762,9274.3,8622.8],[599242,12023.1,9588.2],[765861,11182.6,10796.4],[1242676,372.2,15693.8],[975967,17408.3,12941.9],[285000,4200,3750]];
  if (STAT.length === BOSSES.length) BOSSES.forEach(function (bb, i) { bb.hp = STAT[i][0]; bb.atk = STAT[i][1]; bb.def = STAT[i][2]; });

  // ---- helpers ----
  function makeRng(seed) { // mulberry32
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : d; }
  function dmg(atk, def) { return Math.max(1, atk * (1 - def / (def + atk * 1.5))); }
  function mech(boss, type) {
    for (var i = 0; i < boss.mechanics.length; i++) if (boss.mechanics[i].type === type) return boss.mechanics[i];
    return null;
  }
  function power(s) {
    s = s || {};
    var atk = num(s.atk, 0), spd = num(s.spd, 0), def = num(s.def, 0), hp = num(s.hp, 0), crit = num(s.crit, 0);
    var off = atk * (1 + spd) * (1 + Math.min(100, crit) / 100);
    var ehp = hp * (1 + def / Math.max(1, atk));
    return Math.round(Math.sqrt(off * ehp) * 10);
  }
  function bossPower(b) { return power({ atk: b.atk, spd: b.spd, def: b.def, hp: b.hp, crit: b.crit }); }
  function r0(v) { return Math.round(v); }

  // Level pressure: more than 2 levels under a boss, every extra level costs 20% of your attack, defence and health (never below 15%).
  function pressure(level, boss) {
    var gap = (boss.recLevel || 0) - (level || boss.recLevel || 0);
    return gap > 2 ? Math.max(0.15, 1 - 0.2 * (gap - 2)) : 1;
  }
  // THE BIG BOSSES COME BACK STRONGER, once: RISE levels higher, strong enough that a hero of that level with matching gear wins about 80%
  var RISE = 10, RISE_K = [1.48, 1.4, 1.36, 1.35, 1.35, 1.37, 1.33, 1.36, 1.34], RISEN = {};
  function risen(i) {
    if (!RISE_K[i]) return null;
    if (!RISEN[i]) { var b = BOSSES[i], c = {}, k; for (k in b) c[k] = b[k]; c.name = 'Ultra ' + b.name.replace(/^The /, ''); c.recLevel = b.recLevel + RISE; c.hp = b.hp * RISE_K[i]; c.atk = b.atk * RISE_K[i]; c.def = b.def * RISE_K[i]; RISEN[i] = c; }
    return RISEN[i];
  }
  function fight(hero, bossIndex, rng, opts) {
    opts = opts || {};
    var boss = (opts.risen && risen(bossIndex)) || BOSSES[bossIndex];
    if (!boss) throw new Error('No such boss: ' + bossIndex);
    rng = rng || Math.random;
    var hs = hero.stats || {}, sk = hero.skillLevels || {};
    var pen = pressure(hero.level, boss); // heroes far below the recommended level are held back, whatever their gear
    var hAtk = num(hs.atk, 1) * pen, hSpd = num(hs.spd, 0), hDef = num(hs.def, 0) * pen, hMax = Math.max(1, num(hs.hp, 1) * pen), hCrit = num(hs.crit, 0);
    var weak = (num(sk[boss.weakness], 0) >= boss.recLevel * 0.5);
    if (weak) hAtk *= 1.1;
    if (opts.power) hAtk *= 1.2;
    var form = 1 + (opts.steady ? 0 : (rng() * 2 - 1) * FORM_SPREAD); // the boss has good and bad days
    var bossHpAll = boss.hp * form, frames = [], healUsed = false, bossMax = bossHpAll;
    function tot() { return Math.max(0, bHp) + Math.max(0, pHp); }
    var duo = boss.duo || null, mainMax = duo ? bossHpAll * (1 - duo.share) : bossHpAll, pMax = duo ? bossHpAll * duo.share : 0, pHp = pMax, pAcc = 0;
    var phases = (boss.phases || []).map(function (p) { return { at: p.at, atk: p.atk || 1, def: p.def || 1, heal: p.heal || 0, spd: p.spd || 0, line: p.line || 'It changes form!', done: false }; });
    var atkMul = form, defMul = 1, spdAdd = 0;
    var bHp = mainMax, bAcc = 0, hAcc = 0, hHp = hMax, shield = 0, bleedLeft = 0, bleedDmg = 0;
    var mDodge = mech(boss, 'dodge'), mBleed = mech(boss, 'bleed'), mLife = mech(boss, 'lifesteal'),
        mRegen = mech(boss, 'regen'), mShield = mech(boss, 'shield'), mPierce = mech(boss, 'pierce'),
        mThorn = mech(boss, 'thorns'), mEnr = mech(boss, 'enrage');
    var enrageBonus = mEnr ? mEnr.value : 0.35;
    if (mShield) shield = mainMax * mShield.value;
    var effHeroDef = hDef * (1 - (mPierce ? mPierce.value : 0));
    var log = [], rounds = 0, MAXLOG = 40;
    function say(s, force) { if (log.length < (force ? MAXLOG : MAXLOG - 2)) log.push(s); }
    if (pen < 1) say('Level pressure: you are ' + (boss.recLevel - hero.level) + ' levels under the recommended level, so your attack, defence and health are cut to ' + r0(pen * 100) + '%.');
    say('A wild ' + boss.name + ' appears! (' + boss.title + ').' + (weak ? ' Your ' + boss.weakness + ' training exploits its weakness (+10% attack).' : ''));
    if (hero.fired) say('You are fired up by what you did today: +' + hero.fired + '% attack.');
    var enraged = false, phaseNow = null;

    if (duo) say(duo.name + ' fights at its side!');
    while (rounds < MAX_ROUNDS && hHp > 0 && (bHp > 0 || pHp > 0)) {
      rounds++;
      var rl = [];
      if (!enraged && rounds >= boss.enrageRound) {
        enraged = true;
        say('Round ' + rounds + ': ' + boss.name + ' ENRAGES! Its attack rises ' + r0(enrageBonus * 100) + '%!');
      }
      // hero acts
      hAcc += 1 + hSpd;
      var hHits = Math.floor(hAcc); hAcc -= hHits;
      var dealt = 0, miss = 0, crits = 0, absorbed = 0;
      for (var i = 0; i < hHits; i++) {
        if (mDodge && pHp <= 0 && rng() < mDodge.value) { miss++; continue; }
        var onPartner = pHp > 0;
        var d = dmg(hAtk, boss.def * (onPartner ? duo.def : defMul)) * (0.8 + 0.4 * rng());
        if (rng() * 100 < hCrit) { d *= 2; crits++; }
        if (onPartner) { pHp -= d; dealt += d; continue; }
        if (shield > 0) { var ab = Math.min(shield, d); shield -= ab; d -= ab; absorbed += ab; }
        bHp -= d; dealt += d;
      }
      var pDealt = 0, pet = hero.pet;
      if (pet && pet.pct > 0 && (bHp > 0 || pHp > 0)) { // your companion strikes too
        var onP = pHp > 0, pd = dmg(hAtk, boss.def * (onP ? duo.def : defMul)) * pet.pct;
        if (onP) pHp -= pd; else { if (shield > 0) { var ab2 = Math.min(shield, pd); shield -= ab2; pd -= ab2; } bHp -= pd; }
        pDealt = pd;
      }
      rl.push('You ' + (dealt > 0 ? 'hit for ' + r0(dealt) + (crits ? ' (CRIT x' + crits + '!)' : '') : (absorbed > 0 ? 'batter its shield for ' + r0(absorbed) : (miss ? 'swing at thin air' : 'barely scratch it'))) + (miss ? ', ' + miss + ' dodged' : ''));
      if (pDealt > 0) rl.push(pet.name + ' strikes for ' + r0(pDealt));
      if (mThorn && dealt > 0) { var th = dealt * mThorn.value; hHp -= th; rl.push('thorns sting you for ' + r0(th)); }
      if (pHp <= 0 && duo && !duo.fell) { duo.fell = true; rl.push(duo.name + ' falls'); }
      for (var pi = 0; pi < phases.length; pi++) {
        var ph = phases[pi];
        if (!ph.done && bHp > 0 && tot() / bossHpAll <= ph.at) {
          ph.done = true; atkMul *= ph.atk; defMul *= ph.def; spdAdd += ph.spd;
          if (ph.heal > 0) { bHp = Math.min(mainMax, bHp + bossHpAll * ph.heal); }
          rl.push(ph.line); phaseNow = ph.line;
        }
      }
      if (bHp <= 0 && pHp <= 0) { say('Round ' + rounds + ': ' + rl.join('; ') + '. ' + boss.name + ' falls!');
        frames.push({ r: rounds, hDealt: r0(dealt), pDealt: r0(pDealt), hCrit: crits > 0, hMiss: miss, hAbsorbed: r0(absorbed), bTaken: 0, bCrit: false, heroHp: Math.max(0, r0(hHp)), heroMax: r0(hMax), bossHp: 0, bossMax: r0(bossMax), shield: 0, enraged: enraged, end: 'boss' });
        break; }
      // boss acts
      var bAtk = boss.atk * atkMul * (enraged ? 1 + enrageBonus : 1);
      bAcc += 1 + num(boss.spd, 0) + spdAdd;
      var bHits = bHp > 0 ? Math.floor(bAcc) : 0; bAcc -= Math.floor(bAcc);
      var taken = 0, bcrits = 0;
      if (pHp > 0) { pAcc += 1 + num(duo.spd, 0); var pHits = Math.floor(pAcc); pAcc -= pHits; for (var q = 0; q < pHits; q++) { var pe = dmg(boss.atk * duo.atk * (enraged ? 1 + enrageBonus : 1), effHeroDef) * (0.8 + 0.4 * rng()); if (rng() * 100 < num(boss.crit, 5)) { pe *= 2; bcrits++; } taken += pe; } }
      for (var j = 0; j < bHits; j++) {
        var e = dmg(bAtk, effHeroDef) * (0.8 + 0.4 * rng());
        if (rng() * 100 < num(boss.crit, 5)) { e *= 2; bcrits++; }
        taken += e;
        if (mBleed) { bleedLeft = 3; bleedDmg = boss.atk * mBleed.value; }
      }
      hHp -= taken;
      rl.push('it hits back for ' + r0(taken) + (bcrits ? ' (CRIT!)' : ''));
      if (mLife && taken > 0) { var lf = Math.min(mainMax - bHp, taken * mLife.value); bHp += lf; rl.push('it drains ' + r0(lf) + ' HP'); }
      if (bleedLeft > 0 && hHp > 0) { hHp -= bleedDmg; bleedLeft--; rl.push('you suffer ' + r0(bleedDmg) + ' from ' + mBleed.name); }
      if (mRegen) { var rg = Math.min(mainMax - bHp, bossHpAll * mRegen.value); bHp += rg; if (rg > 0) rl.push('it regrows ' + r0(rg)); }
      var potion = null, healed = 0;
      if (opts.heal && !healUsed && hHp > 0 && hHp < 0.35 * hMax) { healed = Math.min(hMax - hHp, (HEAL_PCT + (hero.healPct || 0)) * hMax); hHp += healed; healUsed = true; potion = 'heal'; rl.push('you drink a Health potion (+' + r0(healed) + ')'); }
      say('Round ' + rounds + ': ' + rl.join('; ') + '. [You ' + r0(Math.max(0, hHp)) + ' / It ' + r0(tot()) + ']');
      frames.push({ r: rounds, hDealt: r0(dealt), pDealt: r0(pDealt), hCrit: crits > 0, hMiss: miss, hAbsorbed: r0(absorbed), bTaken: r0(taken), bCrit: bcrits > 0, heroHp: Math.max(0, r0(hHp)), heroMax: r0(hMax), bossHp: r0(tot()), bossMax: r0(bossMax), shield: r0(Math.max(0, shield)), phase: phaseNow, partner: duo ? (pHp > 0 ? 1 : 0) : -1, enraged: enraged, enrageNow: enraged && rounds === Math.max(1, boss.enrageRound), potion: potion, healed: r0(healed), drain: mLife ? r0(Math.max(0, Math.min(mainMax, taken * mLife.value))) : 0, regen: mRegen ? 1 : 0, end: hHp <= 0 ? 'hero' : (tot() <= 0 ? 'boss' : null) });
      phaseNow = null;
    }
    var win = tot() <= 0 && hHp > 0;
    if (tot() <= 0 && hHp <= 0) win = false; // mutual KO (thorns/bleed) counts against the hero
    if (win) say('VICTORY after ' + rounds + ' rounds! ' + boss.name + ' crumbles.', true);
    else if (hHp <= 0) say('DEFEAT. You collapse in round ' + rounds + '. Train, gear up, return stronger.', true);
    else say('DEFEAT. After ' + MAX_ROUNDS + ' rounds you are too exhausted to finish it.', true);
    return { win: win, rounds: rounds, heroHpLeft: Math.max(0, r0(hHp)), bossHpLeft: r0(tot()),
             frames: frames, heroMax: r0(hMax), bossMax: r0(bossMax), usedHeal: healUsed, usedPower: !!opts.power, log: log, powerRatio: Math.round(100 * power(hs) / bossPower(boss)) / 100 };
  }

  function winChance(hero, bossIndex, n, opts) {
    n = n || 200;
    var rng = makeRng(12345 + bossIndex * 977), w = 0;
    for (var i = 0; i < n; i++) if (fight(hero, bossIndex, rng, opts).win) w++;
    return w / n;
  }
  function nextBoss(defeated) {
    defeated = defeated || [];
    var flags = {}, i;
    for (i = 0; i < defeated.length; i++) {
      var v = defeated[i];
      if (typeof v === 'boolean') { if (v) flags[i] = true; }
      else if (typeof v === 'number') flags[v] = true;
      else for (var k = 0; k < BOSSES.length; k++) if (BOSSES[k].id === v) flags[k] = true;
    }
    for (i = 0; i < 9; i++) if (!flags[i]) return i;
    return -1;
  }
  function canFightHint(wc) {
    if (wc >= 0.9) return { label: 'Easy', color: '#3fb950' };
    if (wc >= 0.65) return { label: 'Favoured', color: '#8bc34a' };
    if (wc >= 0.35) return { label: 'Even', color: '#e3b341' };
    if (wc >= 0.10) return { label: 'Very risky', color: '#f0883e' };
    return { label: 'Hopeless', color: '#f85149' };
  }

  function xm(L) { return 10 * Math.exp(0.0265 * (Math.max(1, L || 1) - 1)); } // display multiplier: XP numbers grow with level, pacing stays the same
  return { pressure: pressure, ORDER: ORDER, GUARD: GUARD, STAT: STAT, HEAL_PCT: HEAL_PCT, costAt: costAt, xm: xm, MAX_LEVEL: MAX_LEVEL, BASE_MAX: BASE_MAX, MAX_ROUNDS: MAX_ROUNDS, cumXp: cumXp, carryXp: carryXp, backXp: backXp, levelFor: levelFor, progress: progress,
           skillLevelFor: skillLevelFor, baseStats: baseStats, BOSSES: BOSSES, fight: fight, risen: risen, RISE: RISE, power: power,
           winChance: winChance, nextBoss: nextBoss, canFightHint: canFightHint, makeRng: makeRng };
})();
if (typeof module !== 'undefined' && module.exports) { module.exports = BOSS; }
