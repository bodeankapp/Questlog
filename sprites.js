/* Life Questlog: item pictures for gear, and pixel-art chests.
   SPRITE.forItem(item) gives the picture of the item in the style of the 3D hero: icons3d/<slot>-<kind>-<rarity 0..5>.webp,
   rendered from the same models by hero3d/dev/icons.mjs; a mythic has its own picture, icons3d/<mythic id>.webp. SPRITE.img(item, cls) draws it; when that file is missing it falls
   back to the old pixel sprite (sprites/*.png, cut from Dean's gear sheet) and then to the GEARICON line icon.
   SPRITE.chest(kind, opts) draws chest-wood / chest-iron / chest-gold for ITEMART.svg. ES5. */
'use strict';
var SPRITE = (function () {
  var R = ['common', 'uncommon', 'rare', 'ultra', 'legendary', 'mythic'];
  /* per rarity (common..mythic) the sprites to pick from; the item id picks one when there are several.
     swords: 1 steel, 2 ice, 3 fire, 4 violet, 5 thorn, 6 frost, 7 gold winged, 8 blood, 9 jade, 10 amethyst, 11 gold, 12 void
     armor: 1 iron, 2 blue mantle, 3 red demon, 4 leaf, 5 purple mantle, 6 bone, 7 gold winged, 8 void
     helm: 1 steel, 2 crown, 3 demon, 4 laurel, 5 wizard hat, 6 horned skull, 7 horned violet
     legs / boots: 1 leather, 2 iron, 3 gold-trimmed steel, 4 violet with glowing gems, 5 ivory and gold (winged boots), 6 obsidian in flames
     hammer: 1 iron, 2 gold-trimmed steel with gem, 3 ivory and gold, 4 obsidian in flames */
  var SETS = {
    sword: [['sword-1'], ['sword-5'], ['sword-2', 'sword-6'], ['sword-4', 'sword-10', 'sword-9'], ['sword-7', 'sword-11', 'sword-3'], ['sword-12', 'sword-8']],
    armor: [['armor-1'], ['armor-4'], ['armor-2'], ['armor-5', 'armor-8'], ['armor-7'], ['armor-6', 'armor-3']],
    helm: [['helm-1'], ['helm-1'], ['helm-3'], ['helm-7'], ['helm-6'], ['helm-6', 'helm-3']],
    crown: [['helm-2']], band: [['helm-4']], hat: [['helm-5']],
    ring: [['ring-3'], ['ring-3'], ['ring-1'], ['ring-1'], ['ring-2'], ['ring-2']],
    amulet: [['amulet-3'], ['amulet-3'], ['amulet-1'], ['amulet-2'], ['charm-1', 'charm-2'], ['charm-1', 'charm-2']],
    charm: [['charm-2', 'charm-1']],
    legs: [['legs-1'], ['legs-2'], ['legs-3'], ['legs-4'], ['legs-5'], ['legs-6']],
    boots: [['boots-1'], ['boots-2'], ['boots-3'], ['boots-4'], ['boots-5'], ['boots-6']],
    hammer: [['hammer-1'], ['hammer-1'], ['hammer-2'], ['hammer-2'], ['hammer-3'], ['hammer-4']]
  };
  /* old sprites: GEARICON kind -> set; kinds not listed have none, except on legendary/mythic items (see DEF) */
  var KIND = {
    weapon: { sword: 'sword', dagger: 'sword', hammer: 'hammer' },
    chest: { armor: 'armor', robe: 'armor', vest: 'armor', jacket: 'armor' },
    helm: { helm: 'helm', visor: 'helm', crown: 'crown', band: 'band', hat: 'hat', hood: 'hat' },
    trinket: { ring: 'ring', amulet: 'amulet', orb: 'charm', sigil: 'charm' },
    legs: { pants: 'legs', greaves: 'legs', tights: 'legs' },
    boots: { boot: 'boots', sneaker: 'boots', cleats: 'boots' }
  };
  var DEF = { chest: 'armor', helm: 'helm', trinket: 'amulet', legs: 'legs', boots: 'boots' };
  function hash(s) { var h = 0; s = String(s || ''); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function kindOf(it) { return typeof GEARICON !== 'undefined' ? GEARICON.kind(it) : ''; }
  function rar(it) { return Math.max(0, R.indexOf(it.rarity)); }
  var MISS = {}; // pictures that failed to load since the app opened: not asked for again
  /* the old pixel sprite, or null when none fits */
  function old(it) {
    if (!it || !it.slot || !KIND[it.slot]) return null;
    var r = rar(it), set = KIND[it.slot][kindOf(it)];
    if (!set && r >= 4) set = DEF[it.slot];
    if (!set) return null;
    var S = SETS[set], opts = S[Math.min(r, S.length - 1)], f = 'sprites/' + opts[hash(it.id || it.name) % opts.length] + '.png';
    return MISS[f] ? null : f;
  }
  /* the mythics that have their own picture */
  var OWN = /^[me]_(snooze|drake|hydra|golem|wraith|critic|behemoth|sunk|oldself)$/;
  function forItem(it) {
    if (!it || !it.slot || !KIND[it.slot]) return null;
    var m = OWN.test(it.mythic || '') ? 'icons3d/' + it.mythic + '.webp' : it.set ? 'icons3d/s_' + it.set + '_' + it.slot + '.webp' : ''; /* the pieces of a full set have their own picture too */
    if (m && !MISS[m]) return m;
    var f = 'icons3d/' + it.slot + '-' + kindOf(it) + '-' + rar(it) + '.webp';
    return MISS[f] ? old(it) : f;
  }
  function q(s) { return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  function cl(f, cls) { return 'spr' + (/^icons3d/.test(f) ? ' spr-3d' : '') + (/\/sword-/.test(f) ? ' spr-sword' : '') + (cls ? ' ' + cls : ''); }
  function img(it, cls) { var f = forItem(it), o = old(it);
    return f ? '<img class="' + cl(f, cls) + '" src="' + f + '" alt="" aria-hidden="true" decoding="async" data-c="' + q(cls) + '" data-s="' + q(it.slot) + '" data-n="' + q(it.name) + '"' + (o && o !== f ? ' data-o="' + o + '"' : '') + ' onerror="SPRITE.miss(this)">' : ''; }
  /* a picture did not load: the old sprite, then the line icon */
  function miss(e) { var f = e.getAttribute('src'), o = e.getAttribute('data-o'), c = e.getAttribute('data-c') || ''; MISS[f] = 1;
    if (o && !MISS[o]) { e.removeAttribute('data-o'); e.className = cl(o, c); e.src = o; return; }
    e.onerror = null; if (typeof GEARICON === 'undefined' || !e.parentNode) { e.style.visibility = 'hidden'; return; }
    e.outerHTML = GEARICON.svg({ slot: e.getAttribute('data-s'), name: e.getAttribute('data-n') }, c.replace('spr-', 'gi-')); }
  /* 3D chests, rendered by hero3d/dev/chests.mjs; the old pixel chest stands in when a picture is missing */
  var CHEST = { 'chest-wood': 'wood', 'chest-iron': 'iron', 'chest-gold': 'gold', 'chest-boss': 'legend', 'chest-void': 'mythic' }, OLDC = { wood: 1, iron: 2, gold: 3, legend: 7, mythic: 8 };
  function chest(kind, o) { o = o || {}; var f = CHEST[kind]; if (!f) return ''; var sz = o.size || 40;
    return '<span class="ia ia-spr ia-' + kind + (o.open ? ' ia-open' : '') + (o.cls ? ' ' + o.cls : '') + '" style="width:' + sz + 'px;height:' + sz + 'px"' + (o.label ? ' role="img" aria-label="' + String(o.label).replace(/"/g, '&quot;') + '"' : ' aria-hidden="true"') + '><img src="icons3d/coffer-' + f + '-s' + (o.open ? 'o' : '') + '.webp" alt="" decoding="async" onerror="this.onerror=null;this.src=\'sprites/chest-' + OLDC[f] + '.png\'"></span>'; }
  return { forItem: forItem, img: img, miss: miss, chest: chest };
})();
