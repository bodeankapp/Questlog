/* Herobit - LOOT + CHEST system. Plain ES5, no DOM, no modules.
 *
 * ODDS FORMULA (percent), t = (level-1)/98:
 *   base[r]  = L1[r] + (L99[r]-L1[r]) * t            L1  = 60, 28, 9.5, 2.3, 0.2
 *                                                    L99 = 30, 32, 24, 10, 4   (both sum to 100)
 *   weight[r]= base[r] * (1 + luck * G[r])           G = 0, .01, .03, .06, .10 per luck point (luck clamped 0-30)
 *   odds[r]  = 100 * weight[r] / sum(weight)
 * PITY: if pity.chestsSinceRare >= 5 and the roll is below rare, it is re-rolled among
 *   rare/ultra/legendary with their odds renormalised. Caller increments / resets the counter.
 *
 * STAT BUDGET: P = LF(ilvl) * RM[rarity];  LF = 1 + 3*(ilvl-1)/98 (1.0 .. 4.0)
 *   RM = 0.62, 0.97, 1.5, 2.33, 3.6 (about x1.5 per tier so a fully upgraded piece stays below the next tier). atk/def/hp are x10.  Slot base stats * P * (0.9..1.1) + perks.
 *   Perk value = UNIT[stat] * mag * LF * (0.9..1.1)  (perks do NOT scale with rarity, only count).
 */
var LOOT = (function () {
  'use strict';

  var SLOTS = ['weapon', 'helm', 'chest', 'legs', 'boots', 'trinket'];
  var STATS = ['atk', 'spd', 'def', 'hp', 'crit', 'luck'];
  /* NAMES: since the end of 2026 the player reads the rarest grade, id 'mythic', as Legendary, and the second, id 'legendary', as Mythic. Only the words changed, never the ids: saves, files, colours and
     odds hang on those. An id is never shown: always the label here (rlabel in app-rewards.js), and the shards through TIERN. In comments the ids are meant. tests/names-swapped.test.js watches this */
  var RARITIES = [
    { id: 'common',    label: 'Common',    color: '#7d8590', perks: 0 },
    { id: 'uncommon',  label: 'Uncommon',  color: '#1f9d4d', perks: 1 },
    { id: 'rare',      label: 'Rare',      color: '#2b7de9', perks: 2 },
    { id: 'ultra',     label: 'Ultra',     color: '#9b59d0', perks: 3 },
    { id: 'legendary', label: 'Mythic',    color: '#ff5c7a', perks: 4 },
    { id: 'mythic',    label: 'Legendary', color: '#e07b00', perks: 5 }
  ];
  var RARITY_COLOR = {};
  var i;
  for (i = 0; i < RARITIES.length; i++) { RARITY_COLOR[RARITIES[i].id] = RARITIES[i].color; }

  // Chest odds in percent [common, uncommon, rare, epic, legendary]. They step up every 10 levels (band 0 = lv 1-10 ... band 9 = lv 91-99).
  var ODDS_L1 = [45, 30, 17, 7, 1];
  var ODDS_L99 = [15, 25, 30, 25, 5];
  var DAILY_L1 = [58, 29, 9.5, 3, 0.5];
  var DAILY_L99 = [26, 30, 27, 14, 3];
  var LUCK_GAIN = [0, 0.01, 0.03, 0.06, 0.10];
  var RARITY_MULT = [0.62, 0.97, 1.5, 2.33, 3.6, 4.2];
  var NUMX = { atk: 10, def: 10, hp: 10 }; // attack, defence and health are shown 10x bigger
  var PITY_THRESHOLD = 3;
  var MAX_SPD_ITEM = 0.4;
  var CAP_CRIT = 60, CAP_LUCK = 30;
  var UNIT = { atk: 2.4, spd: 0.012, def: 1.6, hp: 6.4, crit: 0.56, luck: 0.48 };

  var counter = 0;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function rint(rng, n) { return Math.floor(rng() * n); }
  function pick(arr, rng) { return arr[rint(rng, arr.length)]; }
  function rarityIndex(id) {
    var k;
    for (k = 0; k < RARITIES.length; k++) { if (RARITIES[k].id === id) { return k; } }
    return -1;
  }
  function levelFactor(ilvl) { return Math.exp(0.0265 * (ilvl - 1)); } // x1.0 at level 1 up to about x13.4 at level 99
  function zeroStats() { return { atk: 0, spd: 0, def: 0, hp: 0, crit: 0, luck: 0 }; }
  function normLevel(l) {
    l = Math.floor(Number(l));
    if (!isFinite(l)) { l = 1; }
    return clamp(l, 1, 149);
  }

  // ---------------------------------------------------------------- perks
  var ALL = SLOTS.slice();
  var W = ['weapon'];
  var AR = ['helm', 'chest', 'legs', 'boots'];
  var WT = ['weapon', 'trinket'];
  var ART = AR.concat(['trinket']);
  var PERKS = [];
  var PERK_BY_ID = {};
  function perk(id, name, stat, mag, slots, desc) {
    var p = { id: id, name: name, stat: stat, mag: mag, slots: slots, desc: desc };
    PERKS.push(p);
    PERK_BY_ID[id] = p;
  }
  // attack
  perk('early_riser', 'Early Riser', 'atk', 0.9, ALL, 'Up before the alarm; the first blow of the day hits hardest.');
  perk('deep_work', 'Deep Work', 'atk', 1.1, WT, 'Ninety unbroken minutes, no notifications, all damage.');
  perk('no_zero_day', 'No Zero Days', 'atk', 0.8, ALL, 'Even a tiny action today keeps the sword sharp.');
  perk('cold_shower', 'Cold Shower', 'atk', 0.9, ALL, 'Discomfort chosen on purpose becomes power.');
  perk('iron_will', 'Iron Will', 'atk', 1.2, W, 'You said you would. So you did.');
  perk('one_percent', 'One Percent Better', 'atk', 0.7, ALL, 'Tiny gains, quietly stacking.');
  perk('eat_the_frog', 'Eat the Frog', 'atk', 1.0, WT, 'Hardest task first; everything after feels lighter.');
  perk('hard_first', 'Hard Things First', 'atk', 1.3, W, 'Strike the biggest problem while the morning is fresh.');
  // speed
  perk('pomodoro', 'Pomodoro Tempo', 'spd', 1.0, ['weapon', 'trinket', 'boots'], 'Twenty-five minutes on, five off, forever in rhythm.');
  perk('flow_state', 'Flow State', 'spd', 1.3, WT, 'Time melts away and your hands keep moving.');
  perk('momentum', 'Momentum', 'spd', 0.9, ALL, 'A body in motion stays in motion.');
  perk('batching', 'Task Batching', 'spd', 0.8, WT, 'Similar chores in one sweep, no context switching.');
  perk('checklist_zen', 'Checklist Zen', 'spd', 0.7, ALL, 'Every tick is a tiny hit of speed.');
  perk('timeboxing', 'Timeboxing', 'spd', 1.0, ['weapon', 'trinket', 'boots'], 'A deadline of your own making sharpens everything.');
  // defence
  perk('boundaries', 'Healthy Boundaries', 'def', 1.2, ART, 'A polite no is the strongest shield.');
  perk('say_no', 'Saying No', 'def', 1.0, AR, 'Protect the time that protects you.');
  perk('digital_detox', 'Digital Detox', 'def', 0.9, ART, 'The scroll cannot reach you here.');
  perk('meal_prep', 'Meal Prep Sunday', 'def', 0.8, AR, 'Future-you is already fed and armoured.');
  perk('sleep_hygiene', 'Sleep Hygiene', 'def', 1.1, AR, 'Dark room, cool air, no screens: damage reduced.');
  perk('routine_armor', 'Routine Armor', 'def', 1.2, AR, 'Plates of repeated habit deflect chaos.');
  perk('clean_desk', 'Clean Desk', 'def', 0.8, ALL, 'An orderly space, an orderly mind.');
  perk('journaling', 'Morning Pages', 'def', 0.9, ALL, 'Thoughts on paper cannot ambush you later.');
  // health
  perk('hydration', 'Hydration', 'hp', 1.0, ART, 'Eight glasses and a calmer heart.');
  perk('eight_hours', 'Eight Hours', 'hp', 1.4, ART, 'A full night restores more than any potion.');
  perk('daily_walk', 'Daily Walk', 'hp', 1.0, ALL, 'Ten thousand small steps toward a sturdier body.');
  perk('stretching', 'Stretch Routine', 'hp', 0.9, AR, 'Loose muscles, long life.');
  perk('vitamin_streak', 'Vitamin Streak', 'hp', 0.8, ALL, 'Boring, daily, and quietly effective.');
  perk('gratitude', 'Gratitude Log', 'hp', 1.0, ALL, 'Three good things a day keep the spirit up.');
  perk('sunlight', 'Morning Sunlight', 'hp', 1.1, ART, 'Light in the eyes before the phone in the hand.');
  perk('rest_day', 'Planned Rest Day', 'hp', 1.3, AR, 'Recovery is part of the training plan.');
  // critical
  perk('eureka', 'Eureka', 'crit', 1.2, WT, 'Sometimes the idea lands all at once.');
  perk('risk_taker', 'Calculated Risk', 'crit', 1.0, WT, 'Fortune favours the prepared gambler.');
  perk('clutch_focus', 'Clutch Focus', 'crit', 1.1, ['weapon', 'helm', 'trinket'], 'When the deadline looms, you lock in.');
  perk('ship_it', 'Ship It', 'crit', 1.3, WT, 'Done beats perfect, and hits harder.');
  perk('flow_peak', 'Peak Performance', 'crit', 1.4, WT, 'The rare hour where everything clicks.');
  perk('pattern_spotter', 'Pattern Spotter', 'crit', 0.9, ['helm', 'trinket'], 'You saw the weak point three steps ago.');
  // luck
  perk('serendipity', 'Serendipity', 'luck', 1.0, ALL, 'Chance favours the person who keeps showing up.');
  perk('compound', 'Compound Interest', 'luck', 1.2, ALL, 'Small deposits, startling returns.');
  perk('network', 'Network Effect', 'luck', 0.9, ['trinket', 'helm'], 'Good people open good doors.');
  perk('open_door', 'Open Door', 'luck', 0.8, ALL, 'You said yes, and opportunity walked in.');
  perk('fortune_favors', 'Fortune Favors', 'luck', 1.3, ['trinket', 'boots'], 'The bold and the consistent both get lucky.');
  perk('beginners_luck', "Beginner's Luck", 'luck', 0.9, ALL, 'Starting is half of everything.');
  perk('showing_up', 'Showing Up', 'luck', 1.1, ALL, 'Eighty percent of luck is just being there.');

  function rawPerkValue(p, lf, rng) {
    return UNIT[p.stat] * p.mag * lf * (0.9 + 0.2 * rng()) * (NUMX[p.stat] || 1);
  }
  function roundStat(stat, v) {
    if (stat === 'spd') { return Math.max(0.01, r2(v)); }
    if (stat === 'crit' || stat === 'luck') { return Math.max(0.1, r1(v)); }
    return Math.max(1, Math.round(v));
  }
  function makePerk(p, lf, rng) {
    return { id: p.id, name: p.name, desc: p.desc, stat: p.stat, value: roundStat(p.stat, rawPerkValue(p, lf, rng)) };
  }
  function pickPerks(slot, n, lf, rng) {
    var cand = [], out = [], k, j;
    for (k = 0; k < PERKS.length; k++) {
      if (PERKS[k].slots.indexOf(slot) >= 0) { cand.push(PERKS[k]); }
    }
    for (j = 0; j < n && cand.length; j++) {
      k = rint(rng, cand.length);
      out.push(makePerk(cand[k], lf, rng));
      cand.splice(k, 1);
    }
    return out;
  }

  // ---------------------------------------------------------------- names
  var BASES = {
    weapon: ['Pen', 'Planner Blade', 'Stopwatch Saber', 'Habit Hammer', 'Checklist Spear', 'Focus Dagger', 'Discipline Blade', 'Routine Axe', 'Alarm Mace', 'Journal Rapier', 'Streak Staff', 'Kettlebell Flail', 'Highlighter Lance', 'Metronome Wand', 'Timer Bow', 'Bullet-Journal Katana'],
    helm: ['Morning Cap', 'Focus Hood', 'Noise-Cancelling Helm', 'Sweatband', 'Thinking Cap', 'Reading Visor', 'Headband', 'Crown', 'Beanie', 'Circlet', 'Cowl', 'Coif', 'Sunhat', 'Hard Hat', 'Blinders', 'Study Helm'],
    chest: ['Hoodie', 'Breastplate', 'Tunic', 'Vest', 'Cuirass', 'Robe', 'Jersey', 'Gi', 'Brigandine', 'Apron', 'Poncho', 'Jacket', 'Hauberk', 'Sweater', 'Tabard', 'Lab Coat'],
    legs: ['Greaves', 'Joggers', 'Cargo Pants', 'Leggings', 'Cuisses', 'Shorts', 'Kilt', 'Chaps', 'Trousers', 'Tights', 'Breeches', 'Slacks', 'Leg Wraps', 'Track Pants', 'Tassets', 'Gym Shorts'],
    boots: ['Sneakers', 'Runners', 'Boots', 'Sandals', 'Treads', 'Cleats', 'Trail Shoes', 'Sabatons', 'Slippers', 'Clogs', 'Hiking Boots', 'Spikes', 'Moccasins', 'Striders', 'Loafers', 'Walkers'],
    trinket: ['Amulet', 'Pocket Watch', 'Ring', 'Talisman', 'Coin', 'Compass', 'Hourglass', 'Medal', 'Keychain', 'Charm', 'Token', 'Pendant', 'Bookmark', 'Wristband', 'Orb', 'Sigil']
  };
  var ADJ = [
    ['Worn', 'Plain', 'Dusty', 'Frayed', 'Wooden', 'Cotton', 'Tin', 'Basic', 'Faded', 'Secondhand'],
    ['Steady', 'Polished', 'Waxed', 'Copper', 'Tidy', 'Reliable', 'Sturdy', 'Brisk', 'Dependable', 'Oiled'],
    ['Disciplined', 'Silver', 'Focused', 'Tempered', 'Punctual', 'Relentless', 'Honed', 'Resolute', 'Steel', 'Diligent'],
    ['Mithril', 'Obsidian', 'Gilded', 'Radiant', 'Unbreakable', 'Zenith', 'Crystalline', 'Masterwork', 'Stoic', 'Sunforged'],
    ['Forgotten', 'Mythic', 'Timeless', 'Ancestral', 'Eternal', 'Heirloom', 'Fabled', 'Immortal'],
    ['Transcendent', 'Primordial', 'Sovereign', 'Apex', 'Ascended', 'Paramount', 'Celestial', 'Undying']
  ];
  var OF_THE = ['Early Bird', 'Long Streak', 'Quiet Mind', 'Steady Hand', 'Dawn', 'Habit Loop', 'Deep Focus', 'Daily Grind', 'Patient Monk', 'Calm Lake', 'Third Alarm', 'Open Calendar', 'Clear Desk', 'Unbroken Chain', 'Slow Burn', 'Small Wins', 'Morning Sun', 'Hundredth Day', 'Inbox Zero', 'Lone Wolf of Focus', 'Sunday Reset', 'Morning Routine', 'Finished Task', 'Tireless Tortoise'];
  var GENERIC_FLAV = [
    'Nobody remembers who forged it. Everybody remembers the streak.',
    'It weighs nothing, and carries a hundred mornings.',
    'Made from days you showed up when you did not feel like it.',
    'Quietly, it keeps score of every promise you kept.',
    'The legend is simple: do it again tomorrow.'
  ];

  function procName(slot, ri, rng) {
    var n = pick(ADJ[ri], rng) + ' ' + pick(BASES[slot], rng);
    if (ri > 0) { n += ' of the ' + pick(OF_THE, rng); }
    return n;
  }

  // ---------------------------------------------------------------- legendaries
  var LEGENDARIES = [
    { id: 'unbroken_chain', slot: 'trinket', minLevel: 1, name: 'The Unbroken Chain', perks: ['no_zero_day', 'serendipity', 'compound', 'showing_up'], flavour: 'Day 1. Day 2. Day 3. Do not be the one who breaks it.' },
    { id: 'snooze_slayer', slot: 'weapon', minLevel: 1, name: 'Snooze-Slayer', perks: ['early_riser', 'momentum', 'eat_the_frog', 'clutch_focus'], flavour: 'It cuts through the warm covers and the little voice that says five more minutes.' },
    { id: 'deep_work_crown', slot: 'helm', minLevel: 8, name: 'Crown of the Deep Work', perks: ['journaling', 'clutch_focus', 'pattern_spotter', 'digital_detox'], flavour: 'Worn by those whose phone is in another room.' },
    { id: 'last_mile', slot: 'boots', minLevel: 12, name: 'Sneakers of the Last Mile', perks: ['daily_walk', 'momentum', 'showing_up', 'hydration'], flavour: 'Most quit at the second mile. These start at the last.' },
    { id: 'quiet_mornings', slot: 'chest', minLevel: 18, name: 'Hoodie of Quiet Mornings', perks: ['sleep_hygiene', 'eight_hours', 'sunlight', 'boundaries'], flavour: 'Soft, warm, and impossible to rush out of bed in. Do it anyway.' },
    { id: 'eternal_checklist', slot: 'weapon', minLevel: 24, name: 'The Eternal Checklist', perks: ['checklist_zen', 'no_zero_day', 'ship_it', 'flow_state'], flavour: 'Every item ticked, a new one appears. That is the point.' },
    { id: 'hundred_reps', slot: 'legs', minLevel: 30, name: 'Greaves of the Hundred Reps', perks: ['routine_armor', 'stretching', 'rest_day', 'say_no'], flavour: 'Rep ninety-nine is for the body. Rep one hundred is for the soul.' },
    { id: 'compound_hourglass', slot: 'trinket', minLevel: 36, name: 'Hourglass of Compound Interest', perks: ['compound', 'one_percent', 'serendipity', 'fortune_favors'], flavour: 'The sand falls slowly, then all at once.' },
    { id: 'no_phone_hood', slot: 'helm', minLevel: 45, name: "Monk's Hood of No Phone", perks: ['digital_detox', 'clutch_focus', 'pattern_spotter', 'clean_desk'], flavour: 'In its silence, you finally hear yourself think.' },
    { id: 'frog_eater', slot: 'weapon', minLevel: 52, name: 'Frog-Eater, the Hardest Thing First', perks: ['eat_the_frog', 'hard_first', 'iron_will', 'risk_taker'], flavour: 'Swallow it whole and the rest of the day is easy.' },
    { id: 'sabbath_cuirass', slot: 'chest', minLevel: 60, name: 'Cuirass of the Sabbath Rest', perks: ['rest_day', 'gratitude', 'vitamin_streak', 'journaling'], flavour: 'Even the strongest warrior lays down the sword one day a week.' },
    { id: 'true_north', slot: 'trinket', minLevel: 70, name: 'Compass of the True North Habit', perks: ['open_door', 'network', 'beginners_luck', 'eureka'], flavour: 'It points not to where you are, but to who you are becoming.' },
    { id: 'ten_thousand', slot: 'boots', minLevel: 80, name: 'Boots of the Ten Thousand Hours', perks: ['timeboxing', 'momentum', 'daily_walk', 'cold_shower'], flavour: 'Every scuff is a lesson. Every lesson is a step.' },
    { id: 'reckoning', slot: 'weapon', minLevel: 90, name: 'The Reckoning of Day One Hundred', perks: ['deep_work', 'iron_will', 'flow_peak', 'ship_it'], flavour: 'Forged on the day you finally believed the person in the mirror.' }
  ];

  // ---------------------------------------------------------------- stats
  var BASE = {
    weapon: [{ stat: 'atk', v: 8 }, { stat: 'spd', v: 0.02 }],
    helm: [{ stat: 'def', v: 3 }, { stat: 'hp', v: 12 }],
    chest: [{ stat: 'def', v: 5 }, { stat: 'hp', v: 22 }],
    legs: [{ stat: 'def', v: 4 }, { stat: 'hp', v: 16 }],
    boots: [{ stat: 'def', v: 2 }, { stat: 'hp', v: 10 }]
  };
  var TRINKET_POOL = [
    { stat: 'crit', v: 1.0, w: 3 }, { stat: 'luck', v: 0.8, w: 3 },
    { stat: 'atk', v: 3, w: 1 }, { stat: 'hp', v: 10, w: 1 },
    { stat: 'spd', v: 0.012, w: 1 }, { stat: 'def', v: 2, w: 1 }
  ];

  function baseStats(slot, ri, ilvl, rng) {
    var s = zeroStats();
    var P = levelFactor(ilvl) * RARITY_MULT[ri];
    var list, k, pool, total, r, acc, chosen, n;
    if (slot === 'trinket') {
      pool = TRINKET_POOL.slice();
      list = [];
      for (n = 0; n < 2; n++) {
        total = 0;
        for (k = 0; k < pool.length; k++) { total += pool[k].w; }
        r = rng() * total; acc = 0; chosen = pool.length - 1;
        for (k = 0; k < pool.length; k++) {
          acc += pool[k].w;
          if (r < acc) { chosen = k; break; }
        }
        list.push(pool[chosen]);
        pool.splice(chosen, 1);
      }
    } else {
      list = BASE[slot];
    }
    for (k = 0; k < list.length; k++) {
      s[list[k].stat] += list[k].v * P * (0.9 + 0.2 * rng()) * (NUMX[list[k].stat] || 1);
    }
    return s;
  }

  function finalize(s) {
    var o = zeroStats();
    o.atk = Math.max(0, Math.round(s.atk));
    o.def = Math.max(0, Math.round(s.def));
    o.hp = Math.max(0, Math.round(s.hp));
    o.spd = clamp(r2(s.spd), 0, MAX_SPD_ITEM);
    o.crit = Math.max(0, r1(s.crit));
    o.luck = Math.max(0, r1(s.luck));
    return o;
  }

  function newId(rng) {
    counter += 1;
    return 'it' + counter.toString(36) + Math.floor(rng() * 1679616).toString(36);
  }

  function assemble(slot, ri, ilvl, name, perks, flavour, rng, extra) {
    var s = baseStats(slot, ri, ilvl, rng), k;
    for (k = 0; k < perks.length; k++) { s[perks[k].stat] += perks[k].value; }
    var item = {
      id: newId(rng), num: 3, slot: slot, rarity: RARITIES[ri].id, name: name, ilvl: ilvl,
      stats: finalize(s), perks: perks, flavour: flavour || ''
    };
    if (extra) { for (k in extra) { if (extra.hasOwnProperty(k)) { item[k] = extra[k]; } } }
    return item;
  }

  // how often the second highest rank is one of the named items; the rest are all kinds of gear
  var NAMED = 0.35;
  function uniquesFor(slot, ilvl) {
    var out = [], k;
    for (k = 0; k < LEGENDARIES.length; k++) {
      if (LEGENDARIES[k].minLevel <= ilvl && (!slot || LEGENDARIES[k].slot === slot)) { out.push(LEGENDARIES[k]); }
    }
    return out;
  }

  function buildUnique(def, ilvl, rng) {
    var lf = levelFactor(ilvl), perks = [], k;
    for (k = 0; k < def.perks.length; k++) { perks.push(makePerk(PERK_BY_ID[def.perks[k]], lf, rng)); }
    return assemble(def.slot, 4, ilvl, def.name, perks, def.flavour, rng, def.set ? { unique: true, minLevel: 1, set: def.set } : { unique: true, minLevel: def.minLevel });
  }

  function makeItem(slot, rarity, ilvl, rng) {
    rng = rng || Math.random;
    ilvl = normLevel(ilvl);
    if (SLOTS.indexOf(slot) < 0) { slot = pick(SLOTS, rng); }
    var ri = rarityIndex(rarity);
    if (ri < 0) { ri = 0; }
    if (ri === 4) {
      var pool = uniquesFor(slot, ilvl);
      if (pool.length && rng() < NAMED) { return buildUnique(pick(pool, rng), ilvl, rng); }
      // All the other kinds can be this rare too. No hand-written legendary for this slot at this level: procedural legendary.
    }
    var perks = pickPerks(slot, RARITIES[ri].perks, levelFactor(ilvl), rng);
    var flav = ri >= 4 ? pick(GENERIC_FLAV, rng) : '';
    return assemble(slot, ri, ilvl, procName(slot, ri, rng), perks, flav, rng, ri === 4 ? { unique: false, minLevel: 1 } : null);
  }

  // ---------------------------------------------------------------- odds + chest
  function odds(level, luck, mods) {
    level = normLevel(level);
    luck = clamp(Number(luck) || 0, 0, 30);
    var t = Math.min(9, Math.floor((level - 1) / 10)) / 9, w = [], sum = 0, k, daily = mods === 'daily', a = daily ? DAILY_L1 : ODDS_L1, b = daily ? DAILY_L99 : ODDS_L99;
    for (k = 0; k < 5; k++) {
      w[k] = (a[k] + (b[k] - a[k]) * t) * (1 + luck * LUCK_GAIN[k]) * (mods && !daily ? mods[k] : 1);
      sum += w[k];
    }
    for (k = 0; k < 5; k++) { w[k] = 100 * w[k] / sum; }
    return w;
  }

  function rollRarityIndex(level, luck, rng, pity, mods) {
    var o = odds(level, luck, mods), r = rng() * 100, acc = 0, k, tot;
    for (k = 0; k < 5; k++) { acc += o[k]; if (r < acc) { break; } }
    if (k > 4) { k = 4; }
    if (pity && pity.chestsSinceRare >= (pity.need || PITY_THRESHOLD) && k < 2) {
      tot = o[2] + o[3] + o[4];
      r = rng() * tot;
      k = r < o[2] ? 2 : (r < o[2] + o[3] ? 3 : 4);
    }
    return k;
  }

  // Mythic chance in percent: steps up every 10 levels, like the other rarities. A mythic only comes from chests this way (bosses give theirs on the first win).
  var MYTHIC_L1 = 0.1, MYTHIC_L99 = 1.0, MYTHIC_DAILY_L1 = 0.05, MYTHIC_DAILY_L99 = 0.4;
  var MONTHLY_MODS = [0, 0, 0, 1, 1]; MONTHLY_MODS.monthly = true; // monthly chest: no uncommon or rare, only ultra (82%), legendary (15%) and mythic (3%)
  MONTHLY_MODS.odds = { mythic: 3, legendary: 15 };
  var MYTHIC_FROM = 13; // the first mythic is the one of the first big boss (level 13, about a week in); before that no chest can give one away
  function mythicOdds(level, luck, mods) {
    level = normLevel(level); if (level < MYTHIC_FROM) return 0; luck = clamp(Number(luck) || 0, 0, 30);
    var t = Math.min(9, Math.floor((level - 1) / 10)) / 9, d = mods === 'daily', a = d ? MYTHIC_DAILY_L1 : MYTHIC_L1, b = d ? MYTHIC_DAILY_L99 : MYTHIC_L99;
    return (a + (b - a) * t) * (1 + luck * 0.1);
  }
  function rollChest(playerLevel, luckPercent, rng, pity, mods) {
    rng = rng || Math.random;
    var level = normLevel(playerLevel);
    var ri;
    if (mods && mods.monthly) {
      var r = rng() * 100;
      if (r < mods.odds.mythic && level >= MYTHIC_FROM) { return makeItem(pick(SLOTS, rng), 'mythic', level, rng); }
      ri = r < mods.odds.mythic + mods.odds.legendary ? 4 : 3;
    } else {
      if (!(pity && pity.need === 1) && rng() * 100 < mythicOdds(level, luckPercent, mods)) { return makeItem(pick(SLOTS, rng), 'mythic', level, rng); }
      ri = rollRarityIndex(level, luckPercent, rng, pity, mods);
    }
    return makeItem(pick(SLOTS, rng), RARITIES[ri].id, level, rng);
  }

  // ---------------------------------------------------------------- helpers
  function totalStats(equipped) {
    var t = zeroStats(), k, j, it;
    equipped = equipped || {};
    for (k = 0; k < SLOTS.length; k++) {
      it = equipped[SLOTS[k]];
      if (!it || !it.stats) { continue; }
      for (j = 0; j < STATS.length; j++) { t[STATS[j]] += Number(it.stats[STATS[j]]) || 0; }
    }
    t.atk = Math.round(t.atk); t.def = Math.round(t.def); t.hp = Math.round(t.hp);
    t.spd = r2(Math.max(0, t.spd));
    t.crit = clamp(r1(t.crit), 0, CAP_CRIT);
    t.luck = clamp(r1(t.luck), 0, CAP_LUCK);
    return t;
  }

  function itemScore(item) {
    if (!item || !item.stats) { return 0; }
    var s = item.stats;
    return r1((s.atk + s.def * 1.2 + s.hp * 0.15) / 10 + s.spd * 100 + s.crit * 2 + s.luck * 1.5); // atk/def/hp are 10x, so score keeps its old scale
  }

  // compare(current, candidate): candidate minus current (positive = upgrade). Either may be null.
  function compare(a, b) {
    var d = {}, k, sa = (a && a.stats) || zeroStats(), sb = (b && b.stats) || zeroStats();
    for (k = 0; k < STATS.length; k++) { d[STATS[k]] = STATS[k] === 'atk' || STATS[k] === 'def' || STATS[k] === 'hp' ? sb[STATS[k]] - sa[STATS[k]] : (STATS[k] === 'spd' ? r2(sb.spd - sa.spd) : r1(sb[STATS[k]] - sa[STATS[k]])); }
    d.score = r1(itemScore(b) - itemScore(a));
    return d;
  }

  function fmtStat(stat, v) {
    if (stat === 'spd') { return '+' + (Math.round(v * 1000) / 10) + '% SPD'; }
    if (stat === 'crit') { return '+' + v.toFixed(1) + '% CRIT'; }
    if (stat === 'luck') { return '+' + v.toFixed(1) + '% LUCK'; }
    return '+' + v + ' ' + stat.toUpperCase();
  }

  function describe(item) {
    if (!item) { return '(empty)'; }
    var lines = [], parts = [], k, ri = rarityIndex(item.rarity);
    lines.push(item.name + '  [' + (ri >= 0 ? RARITIES[ri].label : item.rarity) + ']');
    lines.push(item.slot.charAt(0).toUpperCase() + item.slot.slice(1) + ' - ilvl ' + item.ilvl);
    for (k = 0; k < STATS.length; k++) { if (item.stats[STATS[k]]) { parts.push(fmtStat(STATS[k], item.stats[STATS[k]])); } }
    lines.push(parts.join('  '));
    for (k = 0; k < item.perks.length; k++) {
      lines.push('* ' + item.perks[k].name + ' ' + fmtStat(item.perks[k].stat, item.perks[k].value) + ' - ' + item.perks[k].desc);
    }
    if (item.flavour) { lines.push('"' + item.flavour + '"'); }
    return lines.join('\n');
  }

  return {
    SLOTS: SLOTS, STATS: STATS, RARITIES: RARITIES, RARITY_COLOR: RARITY_COLOR,
    PERKS: PERKS, LEGENDARIES: LEGENDARIES, PITY_THRESHOLD: PITY_THRESHOLD,
    WEEKLY_MODS: [0, 0.7, 1.3, 1.5, 1.6], MONTHLY_MODS: MONTHLY_MODS, MINOR_MID: [0, 0, 1, 1.4, 1.7], MINOR_HIGH: [0, 0, 0.9, 1.5, 2.2], MINOR_MODS: [0, 0, 1, 1, 1], BOSS_MODS: [0, 0, 0.8, 1.4, 2.2], odds: odds, rollChest: rollChest, rollRarityIndex: rollRarityIndex, makeItem: makeItem, makeUnique: buildUnique, totalStats: totalStats,
    itemScore: itemScore, compare: compare, describe: describe,
    levelFactor: levelFactor, mythicOdds: mythicOdds, BASES: BASES
  };
}());
if (typeof module !== 'undefined' && module.exports) { module.exports = LOOT; }
