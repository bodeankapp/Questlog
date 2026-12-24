/* Herobit: original painted-style item art (chests, potions, gold, showcase weapons) as inline SVG.
   ITEMART.svg(kind, {size, open, label}) returns an SVG string wrapped in <span class="ia">.
   Kinds: chest-wood, chest-iron, chest-gold (opts.open for the open version), potion-heal, potion-power,
   potion-green, coin, coins, gold-pile, sword, axe, dagger. Loaded before app code; callers check typeof ITEMART. */
var ITEMART = (function () {
  'use strict';
  var n = 0, OL = '#2a1a12';
  function uid() { n += 1; return 'ia' + n + '_'; }
  function lg(id, c1, c2, vert) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (vert ? 0 : 1) + '" y2="' + (vert ? 1 : 0) + '"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>'; }
  function rg(id, c1, c2) { return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></radialGradient>'; }
  function star(x, y, r, fill) { return '<path d="M' + x + ' ' + (y - r) + 'Q' + (x + r * .18) + ' ' + (y - r * .18) + ' ' + (x + r) + ' ' + y + 'Q' + (x + r * .18) + ' ' + (y + r * .18) + ' ' + x + ' ' + (y + r) + 'Q' + (x - r * .18) + ' ' + (y + r * .18) + ' ' + (x - r) + ' ' + y + 'Q' + (x - r * .18) + ' ' + (y - r * .18) + ' ' + x + ' ' + (y - r) + 'Z" fill="' + (fill || '#fff') + '"/>'; }
  function coin(x, y, rx, ry, g) { return '<ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="' + rx + '" ry="' + ry + '" fill="#9a6410" stroke="' + OL + '" stroke-width="1.2"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + g + ')" stroke="' + OL + '" stroke-width="1.2"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (rx * .62) + '" ry="' + (ry * .6) + '" fill="none" stroke="#a86a12" stroke-width=".9" opacity=".8"/>'; }
  function gem(x, y, s, c1, c2) { return '<path d="M' + (x - s) + ' ' + y + 'L' + (x - s * .55) + ' ' + (y - s * .7) + 'H' + (x + s * .55) + 'L' + (x + s) + ' ' + y + 'L' + x + ' ' + (y + s * 1.1) + 'Z" fill="' + c1 + '" stroke="' + OL + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M' + (x - s) + ' ' + y + 'H' + (x + s) + 'M' + (x - s * .55) + ' ' + (y - s * .7) + 'L' + (x - s * .2) + ' ' + y + 'L' + x + ' ' + (y + s * 1.1) + 'L' + (x + s * .2) + ' ' + y + 'L' + (x + s * .55) + ' ' + (y - s * .7) + '" fill="none" stroke="' + c2 + '" stroke-width=".8" opacity=".9"/><path d="M' + (x - s * .5) + ' ' + (y - s * .45) + 'L' + (x - s * .15) + ' ' + (y - s * .45) + '" stroke="#fff" stroke-width="1.1" stroke-linecap="round" opacity=".85"/>'; }

  var CH = {
    wood: { body: ['#c27a45', '#7b4322'], lid: ['#d08a52', '#8e4f28'], metal: ['#e1e3ea', '#8a8e9b'], plank: '#5b2f16' },
    iron: { body: ['#3f86e0', '#1d4a92'], lid: ['#5a9cf0', '#2457a8'], metal: ['#f4f6fb', '#9aa4ba'], plank: '#163a74' },
    gold: { body: ['#d6453a', '#8f1f1f'], lid: ['#e2584a', '#9e2420'], metal: ['#ffe07a', '#c4861a'], plank: '#2b2f5a' }
  };
  function chest(kind, open) {
    var p = CH[kind] || CH.wood, u = uid(), d = '<defs>' + lg(u + 'b', p.body[0], p.body[1], true) + lg(u + 'l', p.lid[0], p.lid[1], true) + lg(u + 'm', p.metal[0], p.metal[1], true) +
      lg(u + 'g', '#ffe9a0', '#e0a227', true) + lg(u + 'in', '#3a2216', '#1a0d07', true) + '</defs>', s = '';
    s += '<ellipse cx="32" cy="58.5" rx="25" ry="3.6" fill="#000" opacity=".22"/>';
    if (open) {
      s += '<path d="M9 29L13 9Q32 2 51 9L55 29Z" fill="url(#' + u + 'l)" stroke="' + OL + '" stroke-width="2.4" stroke-linejoin="round"/>';
      s += '<path d="M13.5 26L16.5 12Q32 7 47.5 12L50.5 26Z" fill="url(#' + u + 'in)" opacity=".85"/>';
      s += '<path d="M9 29L13 9" stroke="url(#' + u + 'm)" stroke-width="4"/><path d="M55 29L51 9" stroke="url(#' + u + 'm)" stroke-width="4"/>';
      s += '<path d="M8 31Q14 17 24 21Q32 14 40 20Q50 16 56 31Z" fill="url(#' + u + 'g)" stroke="' + OL + '" stroke-width="2"/>';
      s += coin(18, 24, 4, 2, u + 'g') + coin(30, 19.5, 4.4, 2.2, u + 'g') + coin(44, 22, 4, 2, u + 'g') + coin(36, 26, 3.6, 1.8, u + 'g');
      s += gem(25, 23.5, 3.4, '#e8404f', '#ff9aa4') + gem(48, 26, 3, '#3cc6e8', '#b6f2ff') + gem(39, 17.5, 2.6, '#41d27a', '#b8ffd2');
    } else {
      s += '<path d="M8 31V22Q8 11.5 32 11.5Q56 11.5 56 22V31Z" fill="url(#' + u + 'l)" stroke="' + OL + '" stroke-width="2.4" stroke-linejoin="round"/>';
      s += '<path d="M9.5 22.5Q32 17.5 54.5 22.5" fill="none" stroke="' + p.plank + '" stroke-width="1.4" opacity=".55"/>';
      s += '<path d="M14 17.5Q32 13.5 50 17.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/>';
      s += '<path d="M13.5 30V16.5Q16 14.4 19.5 13.6V30Z" fill="url(#' + u + 'm)" stroke="' + OL + '" stroke-width="1.6"/><path d="M50.5 30V16.5Q48 14.4 44.5 13.6V30Z" fill="url(#' + u + 'm)" stroke="' + OL + '" stroke-width="1.6"/>';
    }
    s += '<rect x="8" y="29" width="48" height="25" rx="3" fill="url(#' + u + 'b)" stroke="' + OL + '" stroke-width="2.4"/>';
    s += '<path d="M9.5 38H54.5M9.5 46H54.5" stroke="' + p.plank + '" stroke-width="1.4" opacity=".55"/>';
    s += '<rect x="13.5" y="30" width="6" height="23" fill="url(#' + u + 'm)" stroke="' + OL + '" stroke-width="1.6"/><rect x="44.5" y="30" width="6" height="23" fill="url(#' + u + 'm)" stroke="' + OL + '" stroke-width="1.6"/>';
    s += '<rect x="6" y="27.5" width="52" height="5" rx="1.6" fill="url(#' + u + 'm)" stroke="' + OL + '" stroke-width="2"/>';
    s += '<circle cx="16.5" cy="44" r="1" fill="' + OL + '" opacity=".6"/><circle cx="47.5" cy="44" r="1" fill="' + OL + '" opacity=".6"/>';
    if (!open) s += '<path d="M26.5 30H37.5V40Q37.5 43 32 44.5Q26.5 43 26.5 40Z" fill="url(#' + u + 'm)" stroke="' + OL + '" stroke-width="1.8"/><circle cx="32" cy="35.2" r="1.9" fill="' + OL + '"/><path d="M31.2 36H32.8L33.2 40H30.8Z" fill="' + OL + '"/>';
    else {
      s += coin(14, 57.5, 3.4, 1.7, u + 'g') + coin(50, 58, 3.6, 1.8, u + 'g') + coin(21, 59.2, 2.8, 1.4, u + 'g');
      s += star(53, 13, 3.2) + star(10, 17, 2.4) + star(33, 6.5, 2.2, '#fff6c8');
    }
    s += '<path d="M10.5 31.5V51" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".28"/>';
    return '<svg viewBox="0 0 64 64">' + d + s + '</svg>';
  }

  var POT = {
    heal: ['#ff6b6b', '#a3141d', '#ffb3b3'],
    power: ['#8f7bff', '#3a2a9e', '#cfc4ff'],
    green: ['#5fe08a', '#117a3c', '#c8ffd9']
  };
  function potion(kind) {
    var c = POT[kind] || POT.heal, u = uid();
    var d = '<defs>' + lg(u + 'q', c[0], c[1], true) + rg(u + 'gl', 'rgba(255,255,255,.55)', 'rgba(220,235,255,.12)') + lg(u + 'c', '#c88a55', '#7a4a24', true) +
      '<clipPath id="' + u + 'k"><circle cx="32" cy="40" r="17"/></clipPath></defs>', s = '';
    s += '<ellipse cx="32" cy="59.5" rx="15" ry="2.8" fill="#000" opacity=".22"/>';
    s += '<rect x="26.5" y="14" width="11" height="10" rx="1.5" fill="rgba(220,235,255,.35)" stroke="' + OL + '" stroke-width="2.2"/>';
    s += '<circle cx="32" cy="40" r="18" fill="rgba(225,240,255,.22)" stroke="' + OL + '" stroke-width="2.4"/>';
    s += '<g clip-path="url(#' + u + 'k)"><path d="M10 37Q18 33 26 37T42 36T56 36V62H10Z" fill="url(#' + u + 'q)"/>' +
      '<path d="M16 46Q24 40 30 46T44 44" fill="none" stroke="' + c[2] + '" stroke-width="2" stroke-linecap="round" opacity=".75"/>' +
      '<circle cx="24" cy="50" r="1.6" fill="' + c[2] + '" opacity=".8"/><circle cx="38" cy="52" r="1.1" fill="' + c[2] + '" opacity=".8"/><circle cx="33" cy="48" r=".9" fill="#fff" opacity=".8"/></g>';
    s += '<circle cx="32" cy="40" r="18" fill="url(#' + u + 'gl)" opacity=".55"/>';
    s += '<path d="M21 30Q24 26 29 25" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".75"/><circle cx="20" cy="34.5" r="1.4" fill="#fff" opacity=".7"/>';
    s += '<path d="M25.5 24.5Q32 27 38.5 24.5" fill="none" stroke="#8a5a2b" stroke-width="2.2" stroke-linecap="round"/>';
    s += '<rect x="25" y="6.5" width="14" height="9" rx="2.5" fill="url(#' + u + 'c)" stroke="' + OL + '" stroke-width="2.2"/><path d="M27.5 9H36.5" stroke="#e2b07c" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>';
    return '<svg viewBox="0 0 64 64">' + d + s + '</svg>';
  }

  function gold(kind) {
    var u = uid(), d = '<defs>' + lg(u + 'g', '#ffe9a0', '#e0a227', true) + rg(u + 'r', '#fff3c2', '#d99a1f') + '</defs>', s = '';
    if (kind === 'coin') {
      s += '<circle cx="32" cy="34" r="26" fill="#9a6410" stroke="' + OL + '" stroke-width="3"/><circle cx="32" cy="31" r="26" fill="url(#' + u + 'r)" stroke="' + OL + '" stroke-width="3"/>' +
        '<circle cx="32" cy="31" r="18" fill="none" stroke="#b67812" stroke-width="2.4"/>' +
        '<path d="M32 19L35.4 27.2L44 28L37.4 33.6L39.6 42L32 37.4L24.4 42L26.6 33.6L20 28L28.6 27.2Z" fill="#f6c94a" stroke="#a8670f" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M16 22Q22 12 34 11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>';
      return '<svg viewBox="0 0 64 64">' + d + s + '</svg>';
    }
    s += '<ellipse cx="32" cy="58.5" rx="' + (kind === 'coins' ? 20 : 27) + '" ry="3.4" fill="#000" opacity=".22"/>';
    if (kind === 'coins') {
      [[22, 54], [22, 49], [22, 44], [22, 39], [40, 55], [40, 50]].forEach(function (c) { s += coin(c[0], c[1], 10, 4, u + 'g'); });
      s += '<circle cx="44" cy="35" r="11" fill="#9a6410" stroke="' + OL + '" stroke-width="2"/><circle cx="43" cy="34" r="11" fill="url(#' + u + 'r)" stroke="' + OL + '" stroke-width="2"/><circle cx="43" cy="34" r="7" fill="none" stroke="#b67812" stroke-width="1.6"/><path d="M37 29Q40 25 45 25" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>';
      s += star(14, 30, 3) + star(54, 22, 2.4);
    } else {
      s += '<path d="M5 57Q10 36 22 33Q32 22 42 32Q55 36 59 57Z" fill="url(#' + u + 'g)" stroke="' + OL + '" stroke-width="2.4" stroke-linejoin="round"/>';
      [[16, 48], [26, 42], [38, 44], [48, 50], [31, 33], [20, 55], [44, 56], [36, 52]].forEach(function (c) { s += coin(c[0], c[1], 5, 2.4, u + 'g'); });
      s += gem(28, 52, 3.6, '#e8404f', '#ff9aa4') + gem(42, 37, 3, '#3cc6e8', '#b6f2ff');
      s += star(52, 30, 3.2) + star(12, 38, 2.4) + star(33, 22, 2.6, '#fff6c8');
    }
    return '<svg viewBox="0 0 64 64">' + d + s + '</svg>';
  }

  function weapon(kind) {
    var u = uid(), d = '<defs>' + lg(u + 's', '#f2f6ff', '#8b97b4') + lg(u + 'g', '#ffe07a', '#b97812', true) + lg(u + 'w', '#a9683a', '#5c3218') + lg(u + 'v', '#c7b6ff', '#6a3fd6', true) + '</defs>', s = '';
    if (kind === 'sword') {
      s += '<path d="M32 3L37 11V40H27V11Z" fill="url(#' + u + 's)" stroke="' + OL + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 7V38" stroke="#6d7894" stroke-width="1.6"/><path d="M29 12V37" stroke="#fff" stroke-width="1.4" opacity=".7"/>';
      s += '<path d="M16 40Q24 37 32 41Q40 37 48 40L46 45Q39 43 32 46Q25 43 18 45Z" fill="url(#' + u + 'g)" stroke="' + OL + '" stroke-width="2.2" stroke-linejoin="round"/>' + gem(32, 42, 2.8, '#e8404f', '#ff9aa4');
      s += '<rect x="29" y="46" width="6" height="11" rx="1.5" fill="url(#' + u + 'w)" stroke="' + OL + '" stroke-width="2"/><path d="M29.5 49L34.5 51M29.5 53L34.5 55" stroke="#3b1f0e" stroke-width="1.2"/>';
      s += '<circle cx="32" cy="59.5" r="3.4" fill="url(#' + u + 'g)" stroke="' + OL + '" stroke-width="2"/>';
    } else if (kind === 'axe') {
      s += '<path d="M30 6H34V60H30Z" fill="url(#' + u + 'w)" stroke="' + OL + '" stroke-width="2.2"/><path d="M30.5 40L33.5 42M30.5 46L33.5 48M30.5 52L33.5 54" stroke="#3b1f0e" stroke-width="1.2"/>';
      s += '<path d="M34 12Q50 6 56 14Q54 24 58 32Q48 30 34 26Z" fill="url(#' + u + 's)" stroke="' + OL + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M53 14Q51.5 23 55 30" fill="none" stroke="#fff" stroke-width="1.6" opacity=".7"/>';
      s += '<path d="M30 14Q18 10 12 16Q14 22 11 29Q20 27 30 24Z" fill="url(#' + u + 's)" stroke="' + OL + '" stroke-width="2.2" stroke-linejoin="round"/>';
      s += '<rect x="27.5" y="11" width="9" height="16" rx="2" fill="url(#' + u + 'g)" stroke="' + OL + '" stroke-width="2"/>' + gem(32, 18, 2.6, '#3cc6e8', '#b6f2ff');
      s += '<path d="M32 2L35 7H29Z" fill="url(#' + u + 'g)" stroke="' + OL + '" stroke-width="1.8" stroke-linejoin="round"/>';
    } else {
      s += '<path d="M32 8Q41 20 36 37H28Q26 22 32 8Z" fill="url(#' + u + 'v)" stroke="' + OL + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M32 12Q37 22 34 35" fill="none" stroke="#f1ecff" stroke-width="1.6" opacity=".8"/>';
      s += '<path d="M21 37H43Q42 41 32 41Q22 41 21 37Z" fill="url(#' + u + 'g)" stroke="' + OL + '" stroke-width="2.2" stroke-linejoin="round"/>';
      s += '<rect x="29" y="41" width="6" height="12" rx="1.5" fill="url(#' + u + 'w)" stroke="' + OL + '" stroke-width="2"/><path d="M29.5 44L34.5 46M29.5 48L34.5 50" stroke="#3b1f0e" stroke-width="1.2"/>' + gem(32, 56, 3, '#a879ff', '#e7d9ff');
      s += star(44, 14, 2.6, '#e9ddff') + star(22, 22, 2, '#e9ddff');
    }
    return '<svg viewBox="0 0 64 64">' + d + s + '</svg>';
  }

  function raw(kind, o) {
    if (/^chest-/.test(kind)) return chest(kind.slice(6), !!o.open);
    if (/^potion-/.test(kind)) return potion(kind.slice(7));
    if (kind === 'coin' || kind === 'coins' || kind === 'gold-pile') return gold(kind);
    if (kind === 'sword' || kind === 'axe' || kind === 'dagger') return weapon(kind);
    return '';
  }
  function svg(kind, opts) {
    if (/^chest-/.test(kind) && typeof SPRITE !== 'undefined') { var sp = SPRITE.chest(kind, opts); if (sp) return sp; } // pixel-art chest sprites
    var o = opts || {}, sz = o.size || 40, inner = raw(kind, o);
    if (!inner) return '';
    return '<span class="ia ia-' + kind + (o.open ? ' ia-open' : '') + (o.cls ? ' ' + o.cls : '') + '" style="width:' + sz + 'px;height:' + sz + 'px"' + (o.label ? ' role="img" aria-label="' + String(o.label).replace(/"/g, '&quot;') + '"' : ' aria-hidden="true"') + '>' + inner + '</span>';
  }
  /* which chest art fits which chest */
  function chestKind(act, bossKind) {
    if (bossKind === 'guard') return 'chest-boss';
    if (act === 'open-mchest' || bossKind === 'boss' || bossKind === 'major') return 'chest-gold';
    if (act === 'open-chest' || bossKind === 'echo') return 'chest-iron';
    return 'chest-wood';
  }
  return { svg: svg, chestKind: chestKind, KINDS: ['chest-wood', 'chest-iron', 'chest-gold', 'potion-heal', 'potion-power', 'potion-green', 'coin', 'coins', 'gold-pile', 'sword', 'axe', 'dagger'] };
})();
