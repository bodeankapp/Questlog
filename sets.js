/* FULL SETS: one set of six for each of the nine big bosses. The boss's own mythic (or its Beyond version) is the crown piece; the other five are legendary pieces with fixed names.
   A piece has the stats of any other legendary of its level (loot.js). This file: the pieces, the small bonus for 2 and 4 worn, the big one for all 6, and where they drop. Needs loot.js first. No DOM.
   HOW THEY ARE WON: six pieces, six different ways, w = which slot is which (app-hunt.js):
     hunt = the crown, from the boss     find = a chest     grow, duel, riddle, path = things he does himself, 10 to 14 days each, two at a time
   find: a Legendary out of a daily, weekly or monthly chest is that piece while a set he has reached misses it, so it is as rare as a Legendary (loot.js),
         and never more than ODDS.days daily chests without one. After that a Legendary is just gear again.
   A piece comes LAG levels under yours and never grows by itself. Legendary shards lift it, and those come from breaking good gear (app-hunt.js), so chests stay worth opening. */
var SETS = (function () {
  'use strict';
  var SL = ['weapon', 'helm', 'chest', 'legs', 'boots', 'trinket'];
  var ODDS = { days: 30 }, LAG = 8;
  /* pieces: slot: [name, four perks, line]. bonus: [2 pieces, 4 pieces] = [stat, amount], full: the power of all six, with its own name and its own mix, no two sets alike. Percent for atk def hp, points for crit and luck. They add up */
  var LIST = [
    { id: 'snooze', name: 'Dawnbreaker', crown: 'weapon', w: { trinket: 'grow', helm: 'riddle', chest: 'duel', legs: 'path', boots: 'find' }, color: '#ff9a48', line: 'The sun came up. So did you.', bonus: [['atk', 2], ['hp', 3]], full: { name: 'First Light', give: [['atk', 10]] }, p: {
      helm: ['Rise and Shine Helm', ['early_riser', 'sunlight', 'journaling', 'clutch_focus'], 'It rings once. That is enough.'],
      chest: ['Breastplate of Easy Mornings', ['early_riser', 'eight_hours', 'sleep_hygiene', 'sunlight'], 'Warm, but not as warm as the bed. That is the point.'],
      legs: ['First Light Greaves', ['momentum', 'stretching', 'daily_walk', 'no_zero_day'], 'One leg out of bed. Then the other.'],
      boots: ['Out of Bed Boots', ['early_riser', 'momentum', 'daily_walk', 'timeboxing'], 'The floor was cold. You went anyway.'],
      trinket: ['Firebird Charm of First Light', ['early_riser', 'pomodoro', 'clutch_focus', 'showing_up'], 'It is up before you. Every single morning.'] } },
    { id: 'drake', name: 'Deadline Drake', crown: 'helm', w: { trinket: 'grow', weapon: 'path', chest: 'duel', legs: 'riddle', boots: 'find' }, color: '#e2502a', line: 'Finished early. Breathes fire.', bonus: [['def', 3], ['atk', 2]], full: { name: 'Dragon Scales', give: [['def', 12]] }, p: {
      weapon: ['Duefang, the Early Axe', ['hard_first', 'eat_the_frog', 'deep_work', 'ship_it'], 'It only bites on time.'],
      chest: ['Scale Mail of Right Now', ['routine_armor', 'boundaries', 'cold_shower', 'hydration'], 'Tomorrow could not get through it.'],
      legs: ['Greaves of Get It Done', ['say_no', 'routine_armor', 'momentum', 'rest_day'], 'They do not know the word later.'],
      boots: ['Boots With Claws', ['timeboxing', 'momentum', 'cold_shower', 'say_no'], 'Good grip on a slippery week.'],
      trinket: ['The Early Egg', ['one_percent', 'serendipity', 'eureka', 'clean_desk'], 'It hatches when you hand it in on time.'] } },
    { id: 'hydra', name: 'Quiet Feed', crown: 'trinket', w: { helm: 'riddle', weapon: 'path', chest: 'grow', legs: 'duel', boots: 'find' }, color: '#2fb58a', line: 'Deep in the woods. Not one bar of signal.', bonus: [['crit', 1], ['atk', 3]], full: { name: 'Dead Silence', give: [['crit', 6]] }, p: {
      weapon: ['Scythe of Silence', ['deep_work', 'flow_state', 'clutch_focus', 'risk_taker'], 'One swing and every notification stops.'],
      helm: ['Hood of Deep Focus', ['digital_detox', 'pattern_spotter', 'clutch_focus', 'boundaries'], 'Nobody pings a forest.'],
      chest: ['Breastplate of One Tab', ['digital_detox', 'clean_desk', 'boundaries', 'checklist_zen'], 'All the other tabs are closed. It is lovely.'],
      legs: ['No Scroll Greaves', ['digital_detox', 'say_no', 'stretching', 'momentum'], 'The only thing going down is the sun.'],
      boots: ['Offline Boots', ['digital_detox', 'daily_walk', 'fortune_favors', 'momentum'], 'They walk so softly that nobody gets a ping.'] } },
    { id: 'golem', name: 'Open Door', crown: 'chest', w: { trinket: 'riddle', weapon: 'duel', helm: 'grow', legs: 'path', boots: 'find' }, color: '#4fc9b8', line: 'Solid as a rock. Goes out anyway.', bonus: [['hp', 3], ['def', 3]], full: { name: 'Living Stone', give: [['hp', 12]] }, p: {
      weapon: ['The Big Knock Hammer', ['iron_will', 'cold_shower', 'hard_first', 'risk_taker'], 'Knock first. It is polite, and very loud.'],
      helm: ['Helm of the First Step', ['open_door', 'boundaries', 'gratitude', 'beginners_luck'], 'You look out of an open door all day.'],
      legs: ['Greaves of New Ground', ['routine_armor', 'daily_walk', 'open_door', 'stretching'], 'Heavy, until you start walking.'],
      boots: ['Doorstep Boots', ['open_door', 'daily_walk', 'beginners_luck', 'momentum'], 'You always stand on the good side of the door.'],
      trinket: ['Key to Somewhere New', ['open_door', 'eureka', 'network', 'beginners_luck'], 'It fits every door you have been avoiding.'] } },
    { id: 'wraith', name: 'Good Enough', crown: 'weapon', w: { trinket: 'grow', helm: 'duel', chest: 'riddle', legs: 'path', boots: 'find' }, color: '#d04a4a', line: 'Broken, mended, already behind you.', bonus: [['atk', 2], ['crit', 1]], full: { name: 'One Clean Cut', give: [['atk', 7], ['crit', 3]] }, p: {
      helm: ['Helm of Nobody Is Perfect', ['pattern_spotter', 'journaling', 'clutch_focus', 'gratitude'], 'A piece of the brim is missing. It still keeps the rain out.'],
      chest: ['Breastplate of Beautiful Cracks', ['gratitude', 'rest_day', 'clean_desk', 'no_zero_day'], 'Every crack is where some gold got in.'],
      legs: ['Greaves of the Rough Draft', ['one_percent', 'momentum', 'stretching', 'say_no'], 'One piece is missing. Nobody noticed.'],
      boots: ['Boots of Out the Door', ['momentum', 'showing_up', 'pomodoro', 'one_percent'], 'They left before they were finished. Nobody heard them go.'],
      trinket: ['The Mended Mask', ['ship_it', 'gratitude', 'eureka', 'compound'], 'It broke once. Now it is scarier.'] } },
    { id: 'critic', name: 'Kind Words', crown: 'legs', w: { trinket: 'path', weapon: 'riddle', helm: 'duel', chest: 'grow', boots: 'find' }, color: '#ee7f8c', line: 'Talks to you like a friend.', bonus: [['hp', 3], ['luck', 1]], full: { name: 'Kind Heart', give: [['hp', 7], ['luck', 4]] }, p: {
      weapon: ['Kind Regards, the Bow', ['deep_work', 'ship_it', 'flow_state', 'gratitude'], 'The arrow is a letter. It always lands gently.'],
      helm: ['Crown of Second Chances', ['gratitude', 'journaling', 'open_door', 'clutch_focus'], 'It opens a little more every time you try again.'],
      chest: ['Breastplate of a Soft Heart', ['gratitude', 'boundaries', 'journaling', 'eight_hours'], 'Soft heart, hard porcelain.'],
      boots: ['Boots of Well Done', ['showing_up', 'daily_walk', 'gratitude', 'momentum'], 'Every step is a small pat on the back.'],
      trinket: ['Letter to Myself', ['gratitude', 'serendipity', 'showing_up', 'eureka'], 'Dear me. You are doing fine.'] } },
    { id: 'behemoth', name: 'Long Rest', crown: 'boots', w: { trinket: 'grow', helm: 'riddle', chest: 'path', weapon: 'duel', legs: 'find' }, color: '#8fae48', line: 'Cooled down. Growing flowers.', bonus: [['hp', 3], ['def', 3]], full: { name: 'Deep Rest', give: [['hp', 7], ['def', 7]] }, p: {
      weapon: ['Power Nap, the Mace', ['iron_will', 'eat_the_frog', 'momentum', 'gratitude'], 'One hit and everything is quiet for twenty minutes.'],
      helm: ['Crown of Cooling Down', ['eight_hours', 'digital_detox', 'gratitude', 'sunlight'], 'The fire is out. The kettle is on.'],
      chest: ['Breastplate of a Day Off', ['rest_day', 'eight_hours', 'boundaries', 'hydration'], 'Doing nothing, very thoroughly.'],
      legs: ['Greaves of Slow Steps', ['rest_day', 'stretching', 'daily_walk', 'sleep_hygiene'], 'Slow is a speed too.'],
      trinket: ['Pocket Volcano, Fast Asleep', ['eight_hours', 'serendipity', 'sunlight', 'gratitude'], 'Shh.'] } },
    { id: 'sunk', name: 'Open Water', crown: 'trinket', w: { weapon: 'riddle', helm: 'duel', chest: 'path', legs: 'grow', boots: 'find' }, color: '#38a8d0', line: 'Let go of the anchor. Kept the hat.', bonus: [['luck', 1], ['atk', 3]], full: { name: 'Treasure Tide', give: [['luck', 5], ['crit', 3]] }, p: {
      weapon: ['Low Tide, the Spear', ['risk_taker', 'ship_it', 'flow_state', 'cold_shower'], 'The water leaves. You stay.'],
      helm: ['Helm of Coming Up for Air', ['clutch_focus', 'hydration', 'open_door', 'network'], 'The window is open. Breathe.'],
      chest: ['Breastplate of Letting Go', ['boundaries', 'hydration', 'open_door', 'gratitude'], 'It is lighter than it looks, now.'],
      legs: ['Greaves of the Shallow End', ['say_no', 'hydration', 'momentum', 'stretching'], 'You can always stand up here.'],
      boots: ['Boots of a Clean Break', ['fortune_favors', 'momentum', 'cold_shower', 'hydration'], 'Made of lead. Strangely easy to leave with.'] } },
    { id: 'oldself', name: 'Event Horizon', crown: 'weapon', w: { chest: 'grow', helm: 'riddle', legs: 'duel', trinket: 'path', boots: 'find' }, color: '#ff9f45', line: 'Everything you were, pulled into one.', bonus: [['atk', 2], ['def', 3]], full: { name: 'Gravity', give: [['atk', 8], ['def', 8], ['hp', 8], ['crit', 3], ['luck', 3]] }, p: {
      helm: ['Mask of the Broken Star', ['showing_up', 'pattern_spotter', 'journaling', 'compound'], 'Half of it held. The other half let the universe in.'],
      chest: ['Heart of a Dying Star', ['no_zero_day', 'routine_armor', 'gratitude', 'one_percent'], 'It opened down the middle, and there was a star in it.'],
      legs: ['Greaves of the Long Orbit', ['showing_up', 'momentum', 'routine_armor', 'daily_walk'], 'Round and round, a little further every day.'],
      boots: ['Boots That Bend the Ground', ['momentum', 'timeboxing', 'showing_up', 'one_percent'], 'The floor does its best.'],
      trinket: ['The Tesseract', ['compound', 'eureka', 'flow_peak', 'showing_up'], 'Every day you kept going, folded into one box.'] } }
  ];
  function get(id) { for (var i = 0; i < LIST.length; i++) { if (LIST[i].id === id) { return LIST[i]; } } return null; }
  function index(id) { for (var i = 0; i < LIST.length; i++) { if (LIST[i].id === id) { return i; } } return -1; }
  /* which set an item belongs to: a set piece, or the mythic of that boss (m_ or e_) */
  function of(r) { if (!r) { return ''; } if (r.set) { return get(r.set) ? r.set : ''; } var m = /^[me]_([a-z]+)$/.exec(r.mythic || ''); return m && get(m[1]) ? m[1] : ''; }
  function make(id, slot, level, rng) { var d = get(id), p = d && d.p[slot]; if (!p) { return null; }
    return LOOT.makeUnique({ slot: slot, name: p[0], perks: p[1], flavour: p[2], minLevel: 1, set: id }, level, rng || Math.random); }
  /* the level of a piece for a hero of this level */
  function level(l) { return Math.max(1, (l | 0) - LAG); }
  /* pieces of set id among refs (equipped and stored): {slot: true}. The crown slot counts for either mythic */
  function have(id, refs) { var o = {}, d = get(id); (refs || []).forEach(function (r) { if (r && of(r) === id) { o[r.set ? r.slot : d.crown] = true; } }); return o; }
  function missing(id, refs) { var h = have(id, refs), d = get(id); return SL.filter(function (s) { return s !== d.crown && !h[s]; }); }
  function worn(eq) { var n = {}, k; for (k in eq) { var id = of(eq[k]); if (id) { n[id] = (n[id] || 0) + 1; } } return n; }
  /* what the worn pieces give together: {atk,def,hp: percent, crit,luck: points} */
  function bonus(eq) { var n = worn(eq), o = { atk: 0, def: 0, hp: 0, crit: 0, luck: 0 }, id; for (id in n) { get(id).bonus.forEach(function (b, i) { if (n[id] >= (i + 1) * 2) { o[b[0]] += b[1]; } }); if (n[id] >= 6) { get(id).full.give.forEach(function (b) { o[b[0]] += b[1]; }); } } return o; }
  return { SLOTS: SL, LIST: LIST, ODDS: ODDS, LAG: LAG, level: level, get: get, index: index, of: of, make: make, have: have, missing: missing, worn: worn, bonus: bonus };
}());
if (typeof module !== 'undefined' && module.exports) { module.exports = SETS; }
