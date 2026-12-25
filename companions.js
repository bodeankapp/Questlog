/* Herobit companions + armor skins. ES5, no DOM. Global: var COMP. */
var COMP = (function () {
  var n = 0;
  var A = 'var(--hero-accent,#f2b83d)', CL = 'var(--hero-cloth,#1a1d26)', C2 = 'var(--hero-cloth-2,#2a3040)',
    MT = 'var(--hero-metal,#9aa6b5)', SK = 'var(--hero-skin-shadow,#0b0d12)', BG = 'var(--hero-bg-glow,rgba(242,184,61,.25))';

  var LIST = [
    { id: 'chick', boost: { xp: 3 }, name: 'Ember Chick', kind: 'animal', title: 'First Spark', desc: 'A tiny glowing chick that hatched the day your quest began.', unlockAt: 0, oldAt: 0 },
    { id: 'fox', boost: { gold: 4 }, name: 'Ashtail Fox', kind: 'animal', title: 'The Quick Shadow', desc: 'A clever fox whose tail tip burns like a lit fuse.', unlockAt: 5, oldAt: 3 },
    { id: 'wolf', boost: { atk: 2 }, name: 'Moonhowl Wolf', kind: 'animal', title: 'Pack of One', desc: 'A lone wolf that howls whenever you keep your streak alive.', unlockAt: 10, oldAt: 6 },
    { id: 'owl', boost: { shop: 5 }, name: 'Lantern Owl', kind: 'animal', title: 'Watcher of Night', desc: 'A silent owl whose eyes light the way through late hours.', unlockAt: 14, oldAt: 9 },
    { id: 'hound', boost: { def: 6 }, name: 'Shade Hound', kind: 'monster', title: 'Hunter of Doubt', desc: 'A hound of living shadow that devours every excuse.', unlockAt: 19, oldAt: 12 },
    { id: 'lion', boost: { crit: 3 }, name: 'Sunmane Lion', kind: 'animal', title: 'Crowned Courage', desc: 'A proud lion with a mane of drifting golden embers.', unlockAt: 24, oldAt: 15 },
    { id: 'golem', boost: { hp: 6 }, name: 'Crystal Golem', kind: 'monster', title: 'Unmoving Resolve', desc: 'A hulking guardian whose core hums with stored discipline.', unlockAt: 30, oldAt: 19 },
    { id: 'griffin', boost: { spd: 8 }, name: 'Skyreach Griffin', kind: 'animal', title: 'Wings of Ambition', desc: 'Eagle and lion in one, soaring above every setback.', unlockAt: 37, oldAt: 23 },
    { id: 'serpent', boost: { xp: 6 }, name: 'Storm Serpent', kind: 'monster', title: 'Coil of Thunder', desc: 'A serpent of lightning that coils tighter with each streak.', unlockAt: 43, oldAt: 27 },
    { id: 'phoenix', boost: { heal: 20 }, name: 'Dawn Phoenix', kind: 'animal', title: 'Reborn in Flame', desc: 'Rises from every missed day brighter than before.', unlockAt: 51, oldAt: 32 },
    { id: 'dragon', boost: { gold: 10 }, name: 'Aurum Dragon', kind: 'monster', title: 'Hoard of Habits', desc: 'An ancient dragon guarding a hoard built one day at a time.', unlockAt: 60, oldAt: 38 },
    { id: 'kraken', boost: { xp: 6, gold: 8, atk: 5, def: 5, hp: 5 }, name: 'Void Kraken', kind: 'monster', title: 'Devourer of Limits', desc: 'A haloed leviathan from beyond the map, bound only to you.', unlockAt: 70, oldAt: 44 },
    /* the bosses of the month, once beaten (app-season.js). They never unlock by achievements */
    { id: 's-jan', sea: 'January', boost: { def: 5, hp: 3 }, name: 'Little Cold Feet', kind: 'animal', title: 'Slow and Sure', desc: 'A small mammoth with very big, very cold feet.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-feb', sea: 'February', boost: { gold: 8 }, name: 'Small Reel', kind: 'animal', title: 'Eyes on Your Own Road', desc: 'A small peacock who stopped looking at the others.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-mar', sea: 'March', boost: { spd: 8 }, name: 'Little Thunder', kind: 'animal', title: 'Friend in All Weather', desc: 'A lamb with a thundercloud for a coat.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-apr', sea: 'April', boost: { crit: 3, shop: 3 }, name: 'Honest Trick', kind: 'animal', title: 'The Long Way Round', desc: 'A two-tailed fox who gave up cheating.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-may', sea: 'May', boost: { xp: 5 }, name: 'Little Garden', kind: 'animal', title: 'Keeper of Small Things', desc: 'A tortoise with a tidy garden on its back.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-jun', sea: 'June', boost: { atk: 4, heal: 10 }, name: 'Sun Cub', kind: 'animal', title: 'Up Before the Sun', desc: 'A small stone lion that is always warm.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-jul', sea: 'July', boost: { xp: 4, spd: 4 }, name: 'Little Hum', kind: 'animal', title: 'One Thing at a Time', desc: 'A round little bee who finishes one flower before the next.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-aug', sea: 'August', boost: { def: 8 }, name: 'Little Shell', kind: 'animal', title: 'Never Alone', desc: 'A small crab who opened the door of his castle.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-sep', sea: 'September', boost: { crit: 4 }, name: 'Paper Plan', kind: 'animal', title: 'Started Anyway', desc: 'A folded paper crane who flies with a crooked wing.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-oct', sea: 'October', boost: { atk: 4, crit: 2 }, name: 'Little Encore', kind: 'animal', title: 'Loudest in the Room', desc: 'A small bat who learned to like the light.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-nov', sea: 'November', boost: { hp: 8 }, name: 'Patches', kind: 'animal', title: 'Out of Bed Anyway', desc: 'A bear cub wearing the last piece of the blanket.', unlockAt: 1e9, oldAt: 1e9 },
    { id: 's-dec', sea: 'December', boost: { xp: 6, gold: 4 }, name: 'Right Now', kind: 'animal', title: 'No Better Day', desc: 'A young reindeer whose clock only says: now.', unlockAt: 1e9, oldAt: 1e9 }
  ];
  for (var i = 0; i < LIST.length; i++) LIST[i].hint = LIST[i].sea ? 'Beat the boss of ' + LIST[i].sea : LIST[i].unlockAt ? 'Earn ' + LIST[i].unlockAt + ' achievements' : 'Starter companion';

  var CSS = '§.o{stroke:' + MT + ';stroke-opacity:.6;stroke-width:1;stroke-linejoin:round}' +
    '§.k{fill:' + SK + '}§.c{fill:' + CL + '}§.d{fill:' + C2 + '}§.m{fill:' + MT + '}§.a{fill:' + A + '}' +
    '§.l{fill:none;stroke:' + A + ';stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}' +
    '§.h{fill:none;stroke:' + MT + ';stroke-width:1;opacity:.5;stroke-linecap:round}' +
    '§.x{fill:none;stroke:' + SK + ';stroke-width:1;opacity:.55;stroke-linecap:round}' +
    '§.br{animation:cq-br 4.2s ease-in-out infinite}§.sw{animation:cq-sw 3.6s ease-in-out infinite}' +
    '§.fl{animation:cq-fl 2.8s ease-in-out infinite}§.fr{animation:cq-fr 2.8s ease-in-out infinite}' +
    '§.pu{animation:cq-pu 3s ease-in-out infinite}§.em{animation:cq-em 1.3s ease-in-out infinite}' +
    '§.fz{animation:cq-fz 4s ease-in-out infinite}§.bk{animation:cq-bk 6s infinite}' +
    '@keyframes cq-br{50%{transform:scale(1.012,1.035)}}@keyframes cq-sw{50%{transform:rotate(6deg)}}' +
    '@keyframes cq-fl{50%{transform:rotate(9deg)}}@keyframes cq-fr{50%{transform:rotate(-9deg)}}' +
    '@keyframes cq-pu{50%{opacity:.4}}@keyframes cq-em{50%{opacity:.55;transform:translateY(-2px) scale(1.07)}}' +
    '@keyframes cq-fz{50%{transform:translateY(-4px)}}@keyframes cq-bk{94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}' +
    '@media (prefers-reduced-motion:reduce){§*{animation:none!important}}';

  function mane(cx, cy, ro, ri, k) {
    var d = '', j, a, r, m = k * 2;
    for (j = 0; j < m; j++) {
      a = j / m * 6.2832; r = j % 2 ? ri : ro;
      d += (j ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1);
    }
    return d + 'Z';
  }

  function art(id, u) {
    var G = 'fill="url(#' + u + 'g)"';
    function B(d, x) { return '<path class="o" ' + G + ' d="' + d + '"' + (x || '') + '/>'; }
    function P(d, c, x) { return '<path class="' + c + '" d="' + d + '"' + (x || '') + '/>'; }
    function O(o, d, x) { return '<g class="' + o[0] + '" style="transform-origin:' + o[1] + 'px ' + o[2] + 'px' + (o[3] ? ';animation-delay:-' + o[3] + 's' : '') + '">' + d + '</g>'; }
    function E(x, y, r) { return '<circle class="a" cx="' + x + '" cy="' + y + '" r="' + (r * 2.2) + '" filter="url(#' + u + 'f)" opacity=".8"/><circle class="a" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; }
    function T(d, w) { return '<path d="' + d + '" fill="none" stroke="' + MT + '" stroke-opacity=".6" stroke-width="' + (w + 1.8) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="url(#' + u + 'g)" stroke-width="' + w + '" stroke-linecap="round"/>'; }
    var s = '';
    switch (id) {
      case 'chick':
        s = O(['sw', 36, 76], B('M36 74L22 64L30 72L18 74L32 80Z')) +
          P('M54 90V101M70 90V101M50 101H58M66 101H74', 'l', ' stroke-width="1.8"') +
          O(['br', 60, 96], B('M32 82C26 62 38 46 58 44C60 32 72 26 82 29C94 31 98 43 94 52C100 70 90 92 62 94C48 95 36 92 32 82Z') +
            B('M44 68C54 60 70 64 70 78C62 84 48 80 44 68Z') + P('M50 70C58 68 64 72 66 78', 'l', ' opacity=".7"') +
            P('M78 29L75 19M84 29L88 20M71 31L66 23', 'l') + P('M94 44L108 50L94 56Z', 'a') + P('M94 50H103', 'x') +
            '<g class="bk" style="transform-origin:86px 41px">' + E(86, 41, 2.6) + '</g>' + P('M64 88C74 90 82 86 86 80', 'h'));
        break;
      case 'fox':
        s = O(['sw', 40, 68], B('M40 72C16 82 2 62 8 40C12 28 22 24 30 30C22 44 34 54 46 62Z') + P('M8 40C12 28 22 24 30 30C22 34 14 36 8 40Z', 'a', ' opacity=".9"') + P('M16 62C28 68 36 66 44 64', 'x')) +
          O(['br', 60, 100], B('M38 78L34 100L44 100L52 82Z') + B('M82 78L84 100L93 100L88 76Z') +
            B('M32 66C40 54 68 52 84 58L90 76C72 86 48 84 38 80Z') + B('M44 80L42 100L52 100L58 84Z') + B('M70 80L72 100L80 100L80 80Z') +
            P('M82 62C86 70 92 70 98 66C94 60 88 58 82 58Z', 'm', ' opacity=".7"') +
            B('M84 48L84 30L94 42ZM94 42L104 30L104 48Z') + B('M80 52C84 44 100 42 106 50L118 60L106 65C98 67 86 66 82 62Z') +
            P('M86 40L88 34M100 40L102 34', 'l', ' stroke-width="1"') + P('M106 55L116 60', 'x') + '<circle class="k" cx="116" cy="59.500" r="2.200"/>' +
            '<g class="bk" style="transform-origin:98px 52px">' + E(98, 52, 2.2) + '</g>' + P('M40 68C54 60 72 60 82 62', 'h'));
        break;
      case 'wolf':
        s = O(['sw', 34, 64], B('M34 62C18 64 10 82 14 98C22 90 30 82 40 74Z')) +
          O(['br', 60, 100], B('M34 76L30 100L40 100L50 80Z') + B('M78 78L80 100L90 100L86 76Z') +
            B('M30 62C40 48 70 46 84 54L88 80C70 86 46 86 34 80Z') + B('M44 80L42 100L52 100L58 84Z') + B('M68 80L70 100L80 100L78 80Z') +
            B('M62 56C74 54 80 46 82 40L100 40C100 52 94 62 82 68L64 68Z') + P('M80 58L72 56L80 52L76 46L84 48L84 42L92 44', 'h') +
            '<g transform="translate(2 12)">' + B('M88 24L86 8L98 16Z') + B('M88 34C86 24 90 16 98 14L114 6L118 12L108 22C104 30 98 38 94 40Z') +
            B('M106 22L119 19L112 30L106 28Z') + '<path class="m" d="M109 24L111 28L113 23ZM114 21L115 25L118 20Z"/>' +
            '<g class="bk" style="transform-origin:98px 20px">' + E(98, 20, 2) + '</g></g>' + P('M34 66C48 56 66 54 82 58', 'h') + P('M60 64V78', 'l', ' opacity=".5"'));
        break;
      case 'owl':
        s = '<path d="M16 98H104" stroke="' + MT + '" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="M96 98L106 90" stroke="' + MT + '" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
          O(['br', 60, 98], B('M60 20C42 20 32 44 34 66C36 88 46 97 60 97C74 97 84 88 86 66C88 44 78 20 60 20Z') +
            B('M38 30L33 10L52 23ZM82 30L87 10L68 23Z') +
            B('M36 48C26 68 36 90 50 94C46 76 46 62 44 50Z') + B('M84 48C94 68 84 90 70 94C74 76 74 62 76 50Z') +
            '<circle class="k" cx="49" cy="44" r="13" opacity=".7"/><circle class="k" cx="71" cy="44" r="13" opacity=".7"/>' +
            '<circle class="h" cx="49" cy="44" r="13"/><circle class="h" cx="71" cy="44" r="13"/>' +
            '<g class="bk" style="transform-origin:60px 44px">' + E(49, 44, 6.500) + E(71, 44, 6.500) + '<circle class="k" cx="50" cy="44" r="2.600"/><circle class="k" cx="70" cy="44" r="2.600"/></g>' +
            P('M60 50L55 58L60 66L65 58Z', 'm') + P('M50 74L60 80L70 74M48 82L60 88L72 82', 'l', ' opacity=".6"') +
            P('M50 97V102M56 97V102M64 97V102M70 97V102', 'l', ' stroke-width="1.5"'));
        break;
      case 'hound':
        s = '<g class="pu"><path class="a" d="M20 70C8 66 6 56 10 50C14 58 22 62 30 64Z" opacity=".35"/><path class="a" d="M26 90C14 94 10 100 4 100C14 98 22 94 32 86Z" opacity=".3"/></g>' +
          O(['sw', 36, 66], B('M38 66C24 62 14 50 6 44C12 56 20 70 40 76Z') + P('M6 44C16 50 24 54 32 56', 'l', ' opacity=".8"')) +
          O(['br', 60, 96], B('M36 76L28 98L38 94L48 80Z') + B('M84 76L90 98L98 92L90 72Z') +
            B('M32 68C38 52 62 52 82 58L88 74C70 84 48 82 38 78Z') + B('M46 80L42 98L50 96L58 82Z') + B('M70 80L72 98L80 96L82 80Z') +
            P('M40 60L36 46L48 56L48 42L58 54L62 40L68 54L76 44L78 58', 'c', ' stroke="' + MT + '" stroke-opacity=".6"') +
            B('M80 58L92 50L100 56L116 60L110 66L100 70L114 76L98 76L90 74C86 70 82 64 80 58Z') +
            B('M86 52L84 40L94 50Z') + P('M104 66L106 70L108 66L110 70', 'm') +
            '<g class="bk" style="transform-origin:97px 56px">' + E(97, 56, 2.400) + '</g>' + P('M44 66C54 62 68 62 80 64', 'l', ' opacity=".6"') +
            P('M46 86C52 80 64 80 74 86', 'l', ' opacity=".35"'));
        break;
      case 'lion':
        s = O(['sw', 32, 68], B('M32 70C16 70 10 56 16 42L21 44C16 56 22 64 34 64Z') + B('M18 44C10 40 12 30 20 28C26 34 25 42 21 46Z')) +
          O(['br', 56, 100], B('M32 76L28 100L40 100L46 82Z') + B('M72 80L74 100L86 100L82 78Z') +
            B('M30 66C36 54 62 52 80 58L82 84C66 88 44 88 34 84Z') + B('M44 82L44 100L56 100L58 84Z') + B('M62 84L64 100L76 100L76 82Z') +
            P('M42 94H52M62 94H72', 'x') +
            B(mane(88, 50, 28, 21, 11)) + P(mane(88, 50, 21, 16, 11), 'l', ' opacity=".55"') +
            B('M76 44C78 36 94 34 102 40L112 52L110 62C100 66 88 64 80 58Z') + '<circle class="d o" cx="79" cy="40" r="5"/>' +
            P('M104 56L110 60', 'x') + '<circle class="k" cx="111" cy="55" r="2.600"/>' +
            '<g class="bk" style="transform-origin:97px 49px">' + E(97, 49, 2.200) + '</g>' + P('M96 62C102 66 108 64 110 62', 'h'));
        break;
      case 'golem':
        s = '<g class="fz" style="animation-duration:5s">' + P('M20 40L26 24L32 40L26 48Z', 'a', ' opacity=".5"') + P('M96 50L104 32L108 52Z', 'a', ' opacity=".45"') + '</g>' +
          O(['br', 60, 100], B('M40 78L36 100L56 100L56 78Z') + B('M64 78L64 100L84 100L80 78Z') +
            B('M22 56L40 40L82 40L100 56L106 92L90 98L84 70L36 70L30 98L14 92Z') +
            B('M36 40L40 18L52 30L64 12L74 30L84 20L84 40Z') +
            B('M46 38L50 26L70 26L74 38L70 46L50 46Z') + P('M54 36H66', 'l', ' stroke-width="2.200"') +
            P('M56 40H64', 'a', ' opacity=".6"') +
            P('M18 56L22 40L34 50ZM100 56L96 40L86 50Z', 'a', ' opacity=".5"') +
            '<g class="pu"><path class="a" d="M60 50L69 60L60 72L51 60Z"/><path class="a" d="M60 50L69 60L60 72L51 60Z" filter="url(#' + u + 'f)" opacity=".8"/></g>' +
            P('M40 40L44 70M80 40L76 70M30 98L36 70M90 98L84 70', 'x') + P('M42 78H54M66 78H78', 'h'));
        break;
      case 'griffin':
        s = O(['fl', 62, 60], B('M62 60C56 36 40 18 12 14C20 22 22 28 24 32C18 30 14 30 6 32C18 38 24 42 28 46C22 46 18 48 12 52C30 58 44 62 62 66Z') + P('M24 32C34 36 44 46 58 58M28 46C38 50 48 56 60 62', 'x') + P('M12 14C34 24 48 40 60 62', 'l', ' opacity=".6"')) +
          O(['sw', 40, 74], B('M42 74C26 76 22 64 28 52L32 54C28 64 32 70 44 68Z') + B('M28 52C20 50 22 42 28 40C34 44 34 50 31 54Z')) +
          O(['br', 60, 100], B('M44 78L42 100L54 100L56 82Z') + B('M78 78L84 100L72 100L72 80Z') +
            B('M40 66C46 56 74 54 88 62L86 82C70 88 50 86 44 82Z') + B('M60 82L62 100L72 100L72 84Z') +
            P('M84 98L90 100M80 98L84 101', 'm') + P('M42 98H52', 'x') +
            B('M78 64C78 50 84 42 90 38L104 40L102 52C98 62 90 70 86 72Z') +
            B('M88 38C88 28 98 26 104 32L112 38L106 46C100 50 92 50 88 46Z') +
            B('M90 34L84 24L96 30Z') + P('M104 32C114 34 118 42 112 48L108 42Z', 'a') +
            '<g class="bk" style="transform-origin:98px 36px">' + E(98, 36, 2) + '</g>' + P('M82 64C86 72 92 72 98 62', 'h'));
        break;
      case 'serpent':
        s = '<g class="pu"><path class="l" d="M16 28L30 20L26 30L40 20" opacity=".8"/><path class="l" d="M92 14L100 4L98 14L108 8" opacity=".7"/></g>' +
          O(['br', 60, 100], T('M26 96C6 90 10 74 34 72C58 70 90 72 88 54C86 38 58 42 62 28C64 18 76 18 82 22', 12) +
            P('M26 96C6 90 10 74 34 72C58 70 90 72 88 54C86 38 58 42 62 28C64 18 76 18 82 22', 'l', ' stroke-dasharray="1.500 5" stroke-width="2"') +
            B('M76 24C78 14 92 12 102 18L112 22L104 28L98 30C90 32 80 32 76 24Z') +
            B('M80 16L74 6L88 12ZM92 14L96 4L100 16Z') +
            P('M102 28L106 34L102 30', 'a') + '<g class="bk" style="transform-origin:94px 22px">' + E(94, 22, 2.200) + '</g>' + P('M112 22L118 20', 'l', ' stroke-width="1"'));
        break;
      case 'phoenix':
        s = O(['fl', 58, 60], B('M58 60C44 40 24 28 4 30C10 36 12 40 14 44C8 42 4 44 0 46C10 52 18 54 24 56C18 58 14 60 10 64C28 68 44 66 58 64Z') + P('M14 44C26 46 44 54 56 62', 'x') + '<path ' + 'fill="url(#' + u + 'a)" d="M4 30C24 28 44 40 58 60L40 62C30 50 18 38 4 30Z" opacity=".9"/>') +
          O(['fr', 66, 56], B('M66 56C74 36 94 24 116 24C110 32 108 36 106 40C112 38 116 40 118 42C110 48 104 50 98 52C104 54 108 58 110 62C94 64 76 62 66 60Z') + '<path fill="url(#' + u + 'a)" d="M116 24C96 24 78 36 66 56L84 56C92 44 102 32 116 24Z" opacity=".9"/>') +
          '<g class="em" style="transform-origin:50px 74px">' + '<path fill="url(#' + u + 'a)" d="M52 72C44 88 34 98 20 112C34 106 46 102 56 88Z"/><path fill="url(#' + u + 'a)" d="M56 74C58 92 54 104 46 118C58 108 64 96 62 76Z"/><path fill="url(#' + u + 'a)" d="M62 72C72 86 80 96 96 108C84 100 72 96 66 84Z" opacity=".8"/></g>' +
          '<g transform="translate(-14 -13) scale(1.2)">' + O(['br', 60, 66], B('M44 62C48 52 70 50 76 60C82 56 90 56 94 60L104 64L94 68C88 72 80 70 76 68C70 78 50 78 44 62Z') + B('M76 58C76 46 84 40 92 44L100 52L94 60Z') + P('M80 44C76 34 82 28 78 22M86 42C86 32 94 28 92 20', 'l') +
            P('M96 48L106 54L96 56Z', 'a') + '<g class="bk" style="transform-origin:88px 49px">' + E(88, 49, 2) + '</g>' + P('M50 66C58 70 68 68 74 64', 'l', ' opacity=".7"')) + '</g>';
        break;
      case 'dragon':
        s = O(['sw', 40, 82], B('M40 84C20 88 6 78 8 62C10 52 20 50 24 58C20 64 28 72 44 72Z') + B('M8 62L2 52L14 54Z')) +
          O(['fl', 62, 60], B('M60 60L38 8C46 18 52 20 58 18C62 26 70 30 78 28C82 36 90 38 98 36L74 66Z') + P('M60 60L50 20M60 60L66 26M62 62L82 32', 'x') + P('M38 8L60 60', 'l', ' opacity=".6"')) +
          O(['br', 60, 100], B('M42 84L38 100L56 100L58 86Z') + B('M72 86L74 100L90 100L86 80Z') +
            B('M36 86C34 68 48 58 66 58C80 60 90 70 88 86C80 92 52 92 36 86Z') +
            B('M62 66C76 60 72 46 76 34L96 28C100 46 96 62 86 72Z') +
            P('M70 62L66 52L76 56L74 44L82 52L84 40L88 52L92 42', 'a', ' opacity=".85"') +
            B('M80 32C82 20 98 18 108 24L116 28L108 35L102 36C94 38 84 38 80 32Z') +
            B('M86 24L74 12L90 20ZM92 22L88 8L98 20Z') + P('M104 36L110 38', 'x') +
            '<g class="bk" style="transform-origin:98px 26px">' + E(98, 26, 2.200) + '</g>' +
            '<g class="em" style="transform-origin:112px 34px"><path class="a" d="M112 29C120 30 121 36 115 40C116 36 113 35 112 37Z" opacity=".9"/></g>' + P('M52 76C60 82 74 82 82 76', 'l', ' opacity=".5"'));
        break;
      default: // kraken
        s = '<g transform="translate(11 9) scale(.82)"><g class="fz"><circle class="l pu" cx="60" cy="40" r="38" style="stroke-width:1.2;opacity:.6"/><circle class="l" cx="60" cy="40" r="43" stroke-dasharray="2 7" opacity=".6"/>' +
          P('M60 -5l3 5-3 5-3-5z', 'a') + P('M17 40l3 5-3 5-3-5z', 'a') + P('M103 40l3 5-3 5-3-5z', 'a') +
          O(['br', 60, 52], T('M40 56C30 70 40 78 28 90C24 96 14 94 12 86', 6) + T('M50 60C46 76 54 84 46 96C44 102 34 104 32 98', 6) + T('M60 62C60 78 66 88 60 102C60 108 54 112 50 108', 6) +
            T('M70 60C74 76 66 84 74 96C76 102 86 104 88 98', 6) + T('M80 56C90 70 80 78 92 90C96 96 106 94 108 86', 6) + T('M34 52C20 56 14 66 6 66', 5) + T('M86 52C100 56 106 66 114 66', 5) +
            B('M26 56C22 24 38 6 60 6C82 6 98 24 94 56C84 62 36 62 26 56Z') + P('M30 40C40 30 80 30 90 40', 'h') +
            P('M60 8V30M44 12C42 22 42 32 44 42M76 12C78 22 78 32 76 42', 'x') + P('M60 14L66 22L60 30L54 22Z', 'a', ' opacity=".9"') +
            '<g class="bk" style="transform-origin:60px 44px">' + E(44, 44, 4) + E(76, 44, 4) + '<path class="k" d="M44 40V48M76 40V48" stroke="#000" stroke-width="1.600"/></g>' +
            '<circle class="a pu" cx="22" cy="86" r="1.500"/><circle class="a pu" cx="98" cy="86" r="1.500"/>') + '</g></g>';
    }
    return s;
  }

  function render(id, o) {
    var c = null, k;
    for (k = 0; k < LIST.length; k++) if (LIST[k].id === id) c = LIST[k];
    if (!c) c = LIST[0];
    var u = 'cq' + (++n);
    var head = '<svg xmlns="http://www.w3.org/2000/svg" id="' + u + '" viewBox="0 0 120 120" role="img" aria-label="' + c.name + '"><style>' +
      CSS.replace(/§/g, '#' + u + ' ') + '</style>';
    var defs = '<defs><radialGradient id="' + u + 'b" cx=".5" cy=".55" r=".5"><stop offset="0" style="stop-color:' + BG + '"/><stop offset="1" style="stop-color:' + BG + ';stop-opacity:0"/></radialGradient>' +
      '<linearGradient id="' + u + 'g" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" style="stop-color:' + C2 + '"/><stop offset="1" style="stop-color:' + CL + '"/></linearGradient>' +
      '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + A + '"/><stop offset="1" style="stop-color:' + A + ';stop-opacity:.15"/></linearGradient>' +
      '<filter id="' + u + 'f" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.500"/></filter></defs>';
    var cy = id === 'kraken' ? 52 : id === 'phoenix' ? 66 : 70;
    return head + defs + '<ellipse cx="60" cy="' + cy + '" rx="58" ry="54" fill="url(#' + u + 'b)"/>' +
      (id === 'kraken' || id === 'phoenix' ? '' : '<ellipse class="k" cx="60" cy="102" rx="38" ry="4.500" opacity=".55"/><ellipse class="a pu" cx="60" cy="102" rx="30" ry="2.500" opacity=".35"/>') +
      art(c.id, u) + '</svg>';
  }

  function unlocked(cnt) {
    var r = [], j; cnt = +cnt || 0;
    for (j = 0; j < LIST.length; j++) if (LIST[j].unlockAt <= cnt) r.push(LIST[j].id);
    return r;
  }

  function sk(id, name, at, hint, d, l) {
    var K = ['--hero-accent', '--hero-cloth', '--hero-cloth-2', '--hero-metal', '--hero-bg-glow'], o = { id: id, name: name, unlockAt: at, hint: hint, dark: {}, light: {} }, j;
    for (j = 0; j < 5; j++) { o.dark[K[j]] = d[j]; o.light[K[j]] = l[j]; }
    return o;
  }
  var SKINS = [
    sk('gold', 'Wanderer Gold', 0, 'Default armor', ['#f2b83d', '#1a1d26', '#2a3040', '#9aa6b5', 'rgba(242,184,61,.25)'], ['#6a58e6', '#23263a', '#3b4160', '#7d89a8', 'rgba(106,88,230,.22)']),
    sk('crimson', 'Crimson Vow', 2, 'Earn 2 achievements', ['#ff5a64', '#2a1519', '#442129', '#c4a0a6', 'rgba(255,90,100,.26)'], ['#c9253a', '#3a1d25', '#5a2a36', '#a07680', 'rgba(201,37,58,.2)']),
    sk('emerald', 'Emerald Ranger', 5, 'Earn 5 achievements', ['#3ddc97', '#122620', '#1e3f35', '#98b8ac', 'rgba(61,220,151,.24)'], ['#0d8f5b', '#1c3a30', '#2c5a4a', '#6f9a89', 'rgba(13,143,91,.2)']),
    sk('frost', 'Frostbound', 8, 'Earn 8 achievements', ['#6fd3ff', '#16222f', '#26405a', '#b4cde0', 'rgba(111,211,255,.26)'], ['#1a78bd', '#1f3349', '#34567a', '#7c9ab8', 'rgba(26,120,189,.2)']),
    sk('void', 'Voidwalker', 12, 'Earn 12 achievements', ['#c07dff', '#1c1230', '#32205a', '#a898c8', 'rgba(176,104,240,.3)'], ['#7a2fd0', '#2a1b48', '#46307a', '#8a78b0', 'rgba(122,47,208,.22)']),
    sk('ember', 'Emberforged', 18, 'Earn 18 achievements', ['#ff8a3d', '#2a1a12', '#48301f', '#c2a68e', 'rgba(255,138,61,.28)'], ['#d4560a', '#3c2616', '#5f3d24', '#a58468', 'rgba(212,86,10,.2)']),
    sk('solar', 'Solar Regalia', 26, 'Earn 26 achievements', ['#ffe08a', '#4a4330', '#7a6f4e', '#f6edcf', 'rgba(255,224,138,.32)'], ['#c98a00', '#5a4e2c', '#82744a', '#b5a26a', 'rgba(201,138,0,.24)']),
    sk('obsidian', 'Obsidian King', 36, 'Earn 36 achievements', ['#eef1f8', '#14151a', '#343944', '#8a92a3', 'rgba(238,241,248,.2)'], ['#20232c', '#1b1d24', '#3c414e', '#6b7385', 'rgba(32,35,44,.16)'])
  ];
  function skinVars(id, theme) {
    var s = SKINS[0], j, o = {}, src, k;
    for (j = 0; j < SKINS.length; j++) if (SKINS[j].id === id) s = SKINS[j];
    src = theme === 'light' ? s.light : s.dark;
    for (k in src) if (src.hasOwnProperty(k)) o[k] = src[k];
    return o;
  }
  function oldUnlocked(cnt) { // companions you had under the earlier, easier unlock counts (kept for players who already had them)
    var r = [], j; cnt = +cnt || 0;
    for (j = 0; j < LIST.length; j++) if (LIST[j].oldAt <= cnt) r.push(LIST[j].id);
    return r;
  }
  function unlockedSkins(cnt) {
    var r = [], j; cnt = +cnt || 0;
    for (j = 0; j < SKINS.length; j++) if (SKINS[j].unlockAt <= cnt) r.push(SKINS[j].id);
    return r;
  }

  var BN = { xp: ['XP', '%'], gold: ['gold', '%'], atk: ['attack', '%'], def: ['defence', '%'], hp: ['health', '%'], spd: ['speed', '%'], crit: ['crit chance', ' pts'] };
  var BO = ['xp', 'gold', 'atk', 'def', 'hp', 'spd', 'crit', 'shop', 'heal'];
  function boostOf(id) {
    var j, o = {}, k;
    for (j = 0; j < LIST.length; j++) if (LIST[j].id === id) for (k in LIST[j].boost) if (LIST[j].boost.hasOwnProperty(k)) o[k] = LIST[j].boost[k];
    return o;
  }
  function boostParts(b) {
    var r = [], j, k;
    for (j = 0; j < BO.length; j++) {
      k = BO[j]; if (!b[k]) continue;
      if (k === 'shop') r.push('Shard shop ' + b[k] + '% cheaper');
      else if (k === 'heal') r.push('Health potion heals ' + (30 + b[k]) + '% instead of 30%');
      else r.push('+' + b[k] + BN[k][1] + ' ' + BN[k][0]);
    }
    return r;
  }
  return { oldUnlocked: oldUnlocked, boostOf: boostOf, boostParts: boostParts, LIST: LIST, SKINS: SKINS, render: render, unlocked: unlocked, skinVars: skinVars, unlockedSkins: unlockedSkins };
})();
if (typeof module !== 'undefined') module.exports = COMP;
