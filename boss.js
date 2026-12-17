/* Life Questlog - level curve, bosses, fight sim. Plain ES5, no DOM. Global: BOSS */
var BOSS = (function () {
  var MAX_LEVEL = 149, BASE_MAX = 99, MAX_ROUNDS = 30; // levels 100 to 149 are Beyond, unlocked by the key and the door
  var C1 = 33.45, C2 = 1.283;          // cumXp(L) = round5(C1*x + C2*x^2), x = L-1. Level 99 = 9,653 XP, level 149 = 18,278 XP
  var SKILL_FACTOR = 0.5;              // skill curve needs half the XP

  var CUM = [0, 0];
  (function () {
    for (var L = 2; L <= MAX_LEVEL + 1; L++) {
      var x = L - 1;
      CUM[L] = 49 * x + x * (x + 1) / 2; // flat curve: 50 XP for level 1 to 2, 51 for the next, and so on (147 for 98 to 99)
    }
  })();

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
    { id: 'snooze', name: 'The Snooze Button', title: 'Warden of the Warm Blanket', recLevel: 5,
      lore: 'A squat plastic tyrant that whispers "five more minutes" until the day is gone.',
      hp: 280, atk: 18.4, def: 15.1, spd: 0, crit: 5, enrageRound: 14, weakness: 'body',
      mechanics: [{ name: 'Five More Minutes', type: 'dodge', value: 0.12, desc: 'Vanishes under the covers: 12% of your attacks miss.' }],
      reward: { xp: 30, gold: 100, extraChest: false } },
    { id: 'drake', name: 'Procrastination Drake', title: 'Wyrm of Tomorrow', recLevel: 12,
      lore: 'It breathes smoke that smells like "later". Every hoard it guards is unfinished work.',
      hp: 370, atk: 26.8, def: 22.7, spd: 0, crit: 5, enrageRound: 14, weakness: 'craft',
      mechanics: [{ name: 'Deadline Flames', type: 'bleed', value: 0.25, desc: 'Its hits set you ablaze: burn for 25% of its attack for 3 rounds.' },
                  { name: 'Panic Rage', type: 'enrage', value: 0.4, desc: 'Late in the fight its attack surges by 40%.' }],
      reward: { xp: 50, gold: 250, extraChest: false } },
    { id: 'hydra', name: 'The Doomscroll Hydra', title: 'Many Heads, One Feed', recLevel: 20,
      lore: 'Cut one head and two new ones scroll into view. Nobody remembers fighting it for hours.',
      hp: 447, atk: 36.5, def: 31.4, spd: 0, crit: 5, enrageRound: 16, weakness: 'mind',
      mechanics: [{ name: 'Endless Feed', type: 'regen', value: 0.03, desc: 'Heads regrow: heals 3% max HP every round.' }],
      reward: { xp: 80, gold: 500, extraChest: true } },
    { id: 'golem', name: 'Comfort Zone Golem', title: 'Cushion of Stone', recLevel: 30,
      lore: 'Warm, padded, and immovable. It never attacks hard; it just makes leaving seem pointless.',
      hp: 661, atk: 48.9, def: 42.9, spd: 0, crit: 5, enrageRound: 18, weakness: 'career',
      mechanics: [{ name: 'Cosy Padding', type: 'shield', value: 0.25, desc: 'Starts with a shield worth 25% of its HP.' },
                  { name: 'Heavy Slumber', type: 'thorns', value: 0.1, desc: 'Reflects 10% of damage you deal back at you.' }],
      reward: { xp: 110, gold: 900, extraChest: false } },
    { id: 'wraith', name: 'Perfectionism Wraith', title: 'Never Quite Ready', recLevel: 42,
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
      mechanics: [{ name: 'Familiar Habits', type: 'regen', value: 0.02, desc: 'Heals 2% max HP every round.' },
                  { name: 'Know Thy Weakness', type: 'pierce', value: 0.25, desc: 'Ignores 25% of your defence.' }],
      reward: { xp: 450, gold: 12000, extraChest: true } }
  ];
  // attack, defence and health are shown 10x bigger (hero and bosses together, so fights are unchanged)
  var BSCALE = [0.9, 1, 1.24, 1.19, 1.33, 1.73, 2.6, 2.15, 2.7]; // tuned against the new rarity steps
  BOSSES.forEach(function (bb, bi) { var f = BSCALE[bi] || 1; bb.atk = Math.round(bb.atk * 10 * f * 10) / 10; bb.def = Math.round(bb.def * 10 * f * 10) / 10; bb.hp = Math.round(bb.hp * 10 * f); });

  // ---- Beyond: nine echoes behind the door, for levels 100 to 149 ----
  var EK = [43.8, 29.3, 24.6, 18.6, 14.6, 11.6, 8.7, 8.2, 6.6]; // stat growth over the originals, tuned by simulation
  var ECHO = [
    { n: 'Echo of the Snooze Button', t: 'It Woke Up Louder', l: 'The alarm rings in a room with no bed. Five more minutes became five more years.', rec: 102, xp: 80, gold: 400 },
    { n: 'Echo of Procrastination', t: 'Wyrm of the Day After Tomorrow', l: 'It learned that tomorrow never ends, and it grew fat on that.', rec: 108, xp: 110, gold: 1000 },
    { n: 'Echo of the Doomscroll', t: 'Hydra of the Endless Feed', l: 'Every head shows a different screen, and none of them ever scrolls to the end.', rec: 115, xp: 140, gold: 2000 },
    { n: 'Echo of the Comfort Zone', t: 'Golem of the Warm Room', l: 'It rebuilt the room around you while you were busy being comfortable.', rec: 122, xp: 170, gold: 3600 },
    { n: 'Echo of Perfectionism', t: 'Wraith of the Last Edit', l: 'It has been finishing the same page since before you started.', rec: 129, xp: 200, gold: 6000 },
    { n: 'Echo of the Inner Critic', t: 'The Voice Behind the Voice', l: 'It stopped shouting. Now it only sighs, and somehow that hurts more.', rec: 135, xp: 230, gold: 10000 },
    { n: 'Echo of Burnout', t: 'Behemoth of the Empty Tank', l: 'It never stops and never rests, and it expects the same of you.', rec: 141, xp: 260, gold: 16000 },
    { n: 'Echo of Sunk Cost', t: 'Leviathan of the Heavy Anchor', l: 'The deeper it sinks, the harder it holds on. It is very proud of how long it has held on.', rec: 146, xp: 290, gold: 24000 },
    { n: 'Mediocrity Unbound', t: 'The Last Echo', l: 'Not your old self. Every self you could have stayed, all at once.', rec: 149, xp: 320, gold: 48000 }
  ];
  ECHO.forEach(function (e, k) {
    var base = BOSSES[k], c = JSON.parse(JSON.stringify(base)), f = EK[k];
    c.id = 'echo' + (k + 1); c.name = e.n; c.title = e.t; c.lore = e.l; c.recLevel = e.rec; c.beyond = true; c.key = 'ECHO ' + (k + 1); c.rank = 'Beyond ' + (k + 1);
    c.hp = Math.round(base.hp * f); c.atk = Math.round(base.atk * f * 10) / 10; c.def = Math.round(base.def * f * 10) / 10;
    c.reward = { xp: e.xp, gold: e.gold, extraChest: k % 2 === 0 };
    BOSSES.push(c);
  });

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

  function fight(hero, bossIndex, rng, opts) {
    opts = opts || {};
    var boss = BOSSES[bossIndex];
    if (!boss) throw new Error('No such boss: ' + bossIndex);
    rng = rng || Math.random;
    var hs = hero.stats || {}, sk = hero.skillLevels || {};
    var hAtk = num(hs.atk, 1), hSpd = num(hs.spd, 0), hDef = num(hs.def, 0), hMax = Math.max(1, num(hs.hp, 1)), hCrit = num(hs.crit, 0);
    var weak = (num(sk[boss.weakness], 0) >= boss.recLevel * 0.5);
    if (weak) hAtk *= 1.1;
    if (opts.power) hAtk *= 1.2;
    var frames = [], healUsed = false, bossMax = boss.hp;
    var bHp = boss.hp, bAcc = 0, hAcc = 0, hHp = hMax, shield = 0, bleedLeft = 0, bleedDmg = 0;
    var mDodge = mech(boss, 'dodge'), mBleed = mech(boss, 'bleed'), mLife = mech(boss, 'lifesteal'),
        mRegen = mech(boss, 'regen'), mShield = mech(boss, 'shield'), mPierce = mech(boss, 'pierce'),
        mThorn = mech(boss, 'thorns'), mEnr = mech(boss, 'enrage');
    var enrageBonus = mEnr ? mEnr.value : 0.35;
    if (mShield) shield = boss.hp * mShield.value;
    var effHeroDef = hDef * (1 - (mPierce ? mPierce.value : 0));
    var log = [], rounds = 0, MAXLOG = 40;
    function say(s, force) { if (log.length < (force ? MAXLOG : MAXLOG - 2)) log.push(s); }
    say('A wild ' + boss.name + ' appears! (' + boss.title + ').' + (weak ? ' Your ' + boss.weakness + ' training exploits its weakness (+10% attack).' : ''));
    var enraged = false;

    while (rounds < MAX_ROUNDS && hHp > 0 && bHp > 0) {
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
        if (mDodge && rng() < mDodge.value) { miss++; continue; }
        var d = dmg(hAtk, boss.def) * (0.8 + 0.4 * rng());
        if (rng() * 100 < hCrit) { d *= 2; crits++; }
        if (shield > 0) { var ab = Math.min(shield, d); shield -= ab; d -= ab; absorbed += ab; }
        bHp -= d; dealt += d;
      }
      rl.push('You ' + (dealt > 0 ? 'hit for ' + r0(dealt) + (crits ? ' (CRIT x' + crits + '!)' : '') : (absorbed > 0 ? 'batter its shield for ' + r0(absorbed) : (miss ? 'swing at thin air' : 'barely scratch it'))) + (miss ? ', ' + miss + ' dodged' : ''));
      if (mThorn && dealt > 0) { var th = dealt * mThorn.value; hHp -= th; rl.push('thorns sting you for ' + r0(th)); }
      if (bHp <= 0) { say('Round ' + rounds + ': ' + rl.join('; ') + '. ' + boss.name + ' falls!');
        frames.push({ r: rounds, hDealt: r0(dealt), hCrit: crits > 0, hMiss: miss, hAbsorbed: r0(absorbed), bTaken: 0, bCrit: false, heroHp: Math.max(0, r0(hHp)), heroMax: r0(hMax), bossHp: 0, bossMax: r0(bossMax), shield: 0, enraged: enraged, end: 'boss' });
        break; }
      // boss acts
      var bAtk = boss.atk * (enraged ? 1 + enrageBonus : 1);
      bAcc += 1 + num(boss.spd, 0);
      var bHits = Math.floor(bAcc); bAcc -= bHits;
      var taken = 0, bcrits = 0;
      for (var j = 0; j < bHits; j++) {
        var e = dmg(bAtk, effHeroDef) * (0.8 + 0.4 * rng());
        if (rng() * 100 < num(boss.crit, 5)) { e *= 2; bcrits++; }
        taken += e;
        if (mBleed) { bleedLeft = 3; bleedDmg = boss.atk * mBleed.value; }
      }
      hHp -= taken;
      rl.push('it hits back for ' + r0(taken) + (bcrits ? ' (CRIT!)' : ''));
      if (mLife && taken > 0) { var lf = Math.min(boss.hp - bHp, taken * mLife.value); bHp += lf; rl.push('it drains ' + r0(lf) + ' HP'); }
      if (bleedLeft > 0 && hHp > 0) { hHp -= bleedDmg; bleedLeft--; rl.push('you suffer ' + r0(bleedDmg) + ' from ' + mBleed.name); }
      if (mRegen) { var rg = Math.min(boss.hp - bHp, boss.hp * mRegen.value); bHp += rg; if (rg > 0) rl.push('it regrows ' + r0(rg)); }
      var potion = null, healed = 0;
      if (opts.heal && !healUsed && hHp > 0 && hHp < 0.35 * hMax) { healed = Math.min(hMax - hHp, 0.5 * hMax); hHp += healed; healUsed = true; potion = 'heal'; rl.push('you drink a Health potion (+' + r0(healed) + ')'); }
      say('Round ' + rounds + ': ' + rl.join('; ') + '. [You ' + r0(Math.max(0, hHp)) + ' / It ' + r0(Math.max(0, bHp)) + ']');
      frames.push({ r: rounds, hDealt: r0(dealt), hCrit: crits > 0, hMiss: miss, hAbsorbed: r0(absorbed), bTaken: r0(taken), bCrit: bcrits > 0, heroHp: Math.max(0, r0(hHp)), heroMax: r0(hMax), bossHp: Math.max(0, r0(bHp)), bossMax: r0(bossMax), shield: r0(Math.max(0, shield)), enraged: enraged, enrageNow: enraged && rounds === Math.max(1, boss.enrageRound), potion: potion, healed: r0(healed), drain: mLife ? r0(Math.max(0, Math.min(boss.hp, taken * mLife.value))) : 0, regen: mRegen ? 1 : 0, end: hHp <= 0 ? 'hero' : (bHp <= 0 ? 'boss' : null) });
    }
    var win = bHp <= 0 && hHp > 0;
    if (bHp <= 0 && hHp <= 0) win = false; // mutual KO (thorns/bleed) counts against the hero
    if (win) say('VICTORY after ' + rounds + ' rounds! ' + boss.name + ' crumbles.', true);
    else if (hHp <= 0) say('DEFEAT. You collapse in round ' + rounds + '. Train, gear up, return stronger.', true);
    else say('DEFEAT. After ' + MAX_ROUNDS + ' rounds you are too exhausted to finish it.', true);
    return { win: win, rounds: rounds, heroHpLeft: Math.max(0, r0(hHp)), bossHpLeft: Math.max(0, r0(bHp)),
             frames: frames, heroMax: r0(hMax), bossMax: r0(bossMax), usedHeal: healUsed, usedPower: !!opts.power, log: log, powerRatio: Math.round(100 * power(hs) / bossPower(boss)) / 100 };
  }

  function winChance(hero, bossIndex, n) {
    n = n || 200;
    var rng = makeRng(12345 + bossIndex * 977), w = 0;
    for (var i = 0; i < n; i++) if (fight(hero, bossIndex, rng).win) w++;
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
  return { xm: xm, MAX_LEVEL: MAX_LEVEL, BASE_MAX: BASE_MAX, EK: EK, MAX_ROUNDS: MAX_ROUNDS, cumXp: cumXp, levelFor: levelFor, progress: progress,
           skillLevelFor: skillLevelFor, baseStats: baseStats, BOSSES: BOSSES, fight: fight, power: power,
           winChance: winChance, nextBoss: nextBoss, canFightHint: canFightHint, makeRng: makeRng };
})();
if (typeof module !== 'undefined' && module.exports) { module.exports = BOSS; }
