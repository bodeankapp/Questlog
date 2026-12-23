/* Life Questlog gear icons: one line icon per kind of item (24x24, drawn with strokes), picked from the item's
   name and slot, so a Habit Hammer looks like a hammer and Trail Shoes look like sneakers. ES5, no DOM.
   Global: GEARICON.path(item or slot) returns SVG path data; GEARICON.svg(item, extraClass) returns an <svg>. */
var GEARICON = (function () {
  var P = {
    sword: 'M20 4l-9.5 9.5M20 4h-3.5L8.3 12.2M20 4v3.5l-8.2 8.2M6.5 11.5l6 6M8.6 15.4L4 20',
    dagger: 'M18 6l-6.2 6.2M18 6h-2.4l-5 5M18 6v2.4l-5 5M8.5 10.5l5 5M10.2 13.8L6 18',
    hammer: 'M4.5 7.5l5-4.5 3.5 3.5-5 4.5zM10.5 8.5L20.5 18.5 19 20 9 10',
    mace: 'M9.5 9.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0zM8.5 12l11 8.5M6 2.5v2M2 6.5h2M9.6 3.4L8.2 4.8M2.6 3.4L4 4.8',
    kettlebell: 'M9 9.5V8a3 3 0 0 1 6 0v1.5M6.5 15a5.5 5.5 0 1 0 11 0 5.5 5.5 0 0 0-11 0zM10 15h4',
    axe: 'M6.5 21L16 7M13.5 3.5c3.5-.5 7 2.5 7 6.5l-5.2-.8-2.6-2.6z',
    spear: 'M4 20L17.5 6.5M17.5 6.5L21 3l-1 4.5zM14.5 4.5L21 3l-1.5 6.5M7 15l2 2',
    staff: 'M6 21L16.5 7M16.5 7a3 3 0 1 0 2.2-4.6M14 9.5l2 1.5',
    wand: 'M4 20L14.5 9.5M17.5 3l.9 2.6L21 6.5l-2.6.9-.9 2.6-.9-2.6L14 6.5l2.6-.9z',
    bow: 'M6 3c7 2.5 11 8.5 10 18M6 3l10 18M3 13h13M13.5 10.5L16 13l-2.5 2.5',
    pen: 'M15.5 3.5l5 5L9 20H4v-5zM13 6l5 5',
    cap: 'M4.5 15a7.5 7.5 0 0 1 15 0zM3 15h12.5c1.5 0 3 .7 3.5 2H3zM12 7.5V6',
    hat: 'M2 16.5c3.5 2 16.5 2 20 0M6.5 16a5.5 5.5 0 0 1 11 0M7 13.5h10',
    hood: 'M4 20.5C4 11 7.5 3.5 12 3.5s8 7.5 8 17M8.2 20.5c0-5 1.7-8.5 3.8-8.5s3.8 3.5 3.8 8.5',
    helm: 'M5 15.5a7 7 0 0 1 14 0v4H5zM8 15.5h8M12 8.5v4',
    visor: 'M3 11.5h18v3.5H3zM6 11.5V9a6 6 0 0 1 12 0v2.5',
    band: 'M3 12c0-2 4-3.5 9-3.5s9 1.5 9 3.5-4 3.5-9 3.5S3 14 3 12zM9 9v6.3M15 9v6.3',
    crown: 'M3.5 18.5h17M4.5 18.5L3 7.5l5 4 4-6.5 4 6.5 5-4-1.5 11',
    beanie: 'M5 15.5a7 7 0 0 1 14 0M4 15.5h16v3.5H4zM12 6.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
    tee: 'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2 3-4 3S9 6 8 4z',
    hoodie: 'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3M8 4c0 2.5 1.8 4.5 4 4.5S16 6.5 16 4zM10.5 14h3',
    jacket: 'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 1.5-2 2.5-4 2.5S9 5.5 8 4zM12 6.5V20',
    jersey: 'M8 4L4 7l2 4 2-1v10h8V10l2 1 2-4-4-3c-1 2-2 3-4 3S9 6 8 4zM11 12.5h2v4',
    armor: 'M6 4h12l2 4-2 2v8l-6 3-6-3v-8L4 8zM12 7v13.5M6 11.5h12',
    robe: 'M9 3h6l5 5-3 2 2 11H5l2-11-3-2zM12 3v18M9.5 12h5',
    vest: 'M8 3L5 6v15h5l2-3 2 3h5V6l-3-3-4 5z',
    pants: 'M7 3h10l1 18h-5l-1-10-1 10H6z',
    shorts: 'M6 4h12l1 10h-5l-2-4-2 4H5z',
    greaves: 'M7 3h10l1 18h-5l-1-10-1 10H6zM6.6 9h4.6M12.8 9h4.6M6.3 14.5h4.3M13.4 14.5h4.3',
    tights: 'M8 3h8l.5 18h-3.6L12 10.5 11.1 21H7.5z',
    sneaker: 'M3 16l1-5.5 4 1.2 3-3.2 5 4.2 5 1.3v3H3zM3 19h18M9 12.5l1.5 1.5',
    cleats: 'M3 15l1-5.5 4 1.2 3-3.2 5 4.2 5 1.3v2H3zM5 17.5v2.5M9.5 17.5v2.5M14 17.5v2.5M18.5 17.5v2.5',
    boot: 'M8 3h6v9l6 3v4H6v-5l2-1zM6 17h14',
    slipper: 'M3 17.5c0-3 3-5 7-5h4c4 0 7 2 7 5zM8 12.5l1.5-3.5h5l1.5 3.5',
    amulet: 'M7 3c0 6 2 8 5 8s5-2 5-8M12 11v2M12 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    ring: 'M6 15a6 6 0 1 0 12 0 6 6 0 0 0-12 0zM9 3h6l-3 6z',
    watch: 'M5.5 14.5a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0zM12 8V5.5M10 3h4M12 11v3.5l2 1.5',
    coin: 'M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0zM12 7v10M14.5 9.5c0-1-1-1.5-2.5-1.5s-2.5.6-2.5 1.7c0 2.6 5 1.4 5 4.1 0 1-1 1.7-2.5 1.7s-2.5-.5-2.5-1.5',
    medal: 'M8 3l2 7M16 3l-2 7M7 15a5 5 0 1 0 10 0 5 5 0 0 0-10 0zM12 12.5l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z',
    compass: 'M3 12a9 9 0 1 0 18 0 9 9 0 0 0-18 0zM15.5 8.5l-2 5.5-5 1.5 2-5.5z',
    hourglass: 'M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9',
    key: 'M3.5 15a4 4 0 1 0 8 0 4 4 0 0 0-8 0zM10.5 12.5L20 3M17 6l2.5 2.5M14.5 8.5l2 2',
    bookmark: 'M6 3h12v18l-6-4-6 4z',
    wristband: 'M5 10a7 3.5 0 1 0 14 0 7 3.5 0 1 0-14 0zM5 10v4a7 3.5 0 0 0 14 0v-4',
    orb: 'M5 11a7 7 0 1 0 14 0 7 7 0 0 0-14 0zM8 21h8M9 8.5a3.5 3.5 0 0 1 3-1.7',
    sigil: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 8l3 2v4l-3 2-3-2v-4z'
  };
  // first matching rule wins; tested on the lower-case item name within its slot
  var RULES = {
    weapon: [[/katana|blade|saber|sabre|rapier|sword/, 'sword'], [/dagger|knife/, 'dagger'], [/hammer/, 'hammer'], [/mace|morningstar/, 'mace'],
      [/flail|kettlebell/, 'kettlebell'], [/\baxe/, 'axe'], [/spear|lance|pike/, 'spear'], [/staff/, 'staff'], [/wand|scepter/, 'wand'], [/\bbow\b/, 'bow'], [/\bpen\b|quill/, 'pen']],
    helm: [[/crown|tiara/, 'crown'], [/beanie/, 'beanie'], [/sunhat|hard hat|\bhat\b/, 'hat'], [/\bcap\b/, 'cap'], [/hood|cowl|coif/, 'hood'], [/visor|blinders|goggles/, 'visor'],
      [/band|circlet/, 'band'], [/helm|helmet/, 'helm']],
    chest: [[/hoodie|sweater|pullover/, 'hoodie'], [/breastplate|heartstone|cuirass|brigandine|hauberk|mail|plate/, 'armor'], [/robe|\bgi\b|tunic|tabard|lab coat|apron|poncho|cloak/, 'robe'],
      [/vest/, 'vest'], [/jacket|coat/, 'jacket'], [/jersey/, 'jersey']],
    legs: [[/shorts|kilt/, 'shorts'], [/greaves|cuisses|tassets|chaps|wraps/, 'greaves'], [/leggings|tights/, 'tights']],
    boots: [[/cleats|spikes/, 'cleats'], [/sneaker|runner|trail shoe|strider|walker|shoe/, 'sneaker'], [/sandal|slipper|clog|moccasin|loafer/, 'slipper'], [/boot|sabaton|tread/, 'boot']],
    trinket: [[/\bring\b/, 'ring'], [/watch/, 'watch'], [/medal/, 'medal'], [/coin|token/, 'coin'], [/compass/, 'compass'], [/hourglass/, 'hourglass'], [/key/, 'key'],
      [/bookmark/, 'bookmark'], [/wristband|bracelet/, 'wristband'], [/\borb\b/, 'orb'], [/sigil|rune/, 'sigil']]
  };
  var DEF = { weapon: 'sword', helm: 'helm', chest: 'tee', legs: 'pants', boots: 'boot', trinket: 'amulet' };
  function kind(item) {
    var slot = typeof item === 'string' ? item : item && item.slot, name = (item && item.name || '').toLowerCase(), r = RULES[slot] || [], i;
    for (i = 0; i < r.length; i++) if (r[i][0].test(name)) return r[i][1];
    return DEF[slot] || 'amulet';
  }
  /* every kind an item in this slot can have (hero3d/dev/icons.mjs uses it to report what is still missing) */
  function kindsOf(slot) { var o = [DEF[slot]]; (RULES[slot] || []).forEach(function (r) { if (o.indexOf(r[1]) < 0) o.push(r[1]); }); return o; }
  function path(item) { return P[kind(item)]; }
  function svg(item, cls) {
    return '<svg class="gico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path(item) + '"/></svg>';
  }
  return { kind: kind, path: path, svg: svg, kindsOf: kindsOf, KINDS: Object.keys(P) };
})();
