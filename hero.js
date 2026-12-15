/* Life Questlog hero: procedural SVG wanderer. ES5, no DOM. */
var HERO = (function () {
  var RC = { common: '#9aa3ad', uncommon: '#4fbf7a', rare: '#4a9eff', ultra: '#b068f0', legendary: '#f2a93b' };
  var RI = { common: 0, uncommon: 1, rare: 2, ultra: 3, legendary: 4 };
  var n = 0;
  var A = 'var(--hero-accent,#f2b83d)';
  function rv(id) { return 'var(--rarity-' + id + ',' + RC[id] + ')'; }
  function M(s) { return s + '<g transform="translate(240 0) scale(-1 1)">' + s + '</g>'; }
  function p(d, c, x) { return '<path class="' + c + '" d="' + d + '"' + (x || '') + '/>'; }
  function R(id, body) { return '<g style="--r:' + rv(id) + '">' + body + '</g>'; }
  function tierForLevel(l) { l = +l || 1; return l >= 60 ? 4 : l >= 25 ? 3 : l >= 10 ? 2 : l >= 3 ? 1 : 0; }

  var CSS = '.hc{fill:var(--hero-cloth,#1a1d26)}.hd{fill:var(--hero-cloth-2,#2a3040)}.hm{fill:var(--hero-metal,#9aa6b5)}' +
    '.hk{fill:var(--hero-skin-shadow,#0b0d12)}.ha{fill:' + A + '}' +
    '.hl{fill:none;stroke:' + A + ';stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}' +
    '.ho{stroke:var(--hero-skin-shadow,#0b0d12);stroke-width:1;stroke-linejoin:round}' +
    '.hx{fill:none;stroke:var(--hero-skin-shadow,#0b0d12);stroke-width:1;opacity:.5;stroke-linecap:round}' +
    '.hv{fill:none;stroke:var(--hero-metal,#9aa6b5);stroke-width:1;opacity:.7;stroke-linecap:round}' +
    '.hr{fill:none;stroke:var(--r);stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round}.hf{fill:var(--r)}' +
    '.hp{animation:hq-p 4.5s ease-in-out infinite}.hs{animation:hq-p 3s ease-in-out infinite}' +
    '.hz{animation:hq-f 5s ease-in-out infinite}' +
    '@keyframes hq-p{50%{opacity:.5}}@keyframes hq-f{50%{transform:translateY(-7px)}}' +
    '@media (prefers-reduced-motion:reduce){.hp,.hs,.hz{animation:none}}';

  function render(o) {
    o = o || {};
    var t = Math.max(0, Math.min(4, o.tier | 0)), eq = o.equipped || {}, g = o.glow !== false;
    var u = 'hq' + (++n), s = [], i, k;
    var slots = ['weapon', 'helm', 'chest', 'legs', 'boots', 'trinket'], names = [];
    for (i = 0; i < 6; i++) if (eq[slots[i]] && RC[eq[slots[i]]]) names.push(slots[i] + ' ' + eq[slots[i]]);
    s.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 320" role="img" aria-label="Hooded wanderer hero, tier ' + t +
      (names.length ? ', equipped: ' + names.join(', ') : ', no gear equipped') + '"><style>' + CSS + '</style><defs>' +
      '<radialGradient id="' + u + 'b" cx=".5" cy=".5" r=".5"><stop offset="0" style="stop-color:var(--hero-bg-glow,rgba(242,184,61,.25))"/><stop offset="1" style="stop-color:var(--hero-bg-glow,rgba(242,184,61,.25));stop-opacity:0"/></radialGradient>' +
      '<linearGradient id="' + u + 'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--hero-cloth-2,#2a3040)"/><stop offset="1" style="stop-color:var(--hero-cloth,#1a1d26)"/></linearGradient>' +
      '<linearGradient id="' + u + 'm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--hero-metal,#9aa6b5)"/><stop offset=".55" style="stop-color:var(--hero-cloth-2,#2a3040)"/><stop offset="1" style="stop-color:var(--hero-cloth,#1a1d26)"/></linearGradient>' +
      '<linearGradient id="' + u + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + A + ';stop-opacity:.6"/><stop offset="1" style="stop-color:' + A + ';stop-opacity:0"/></linearGradient>' +
      '<filter id="' + u + 'f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>');
    var MG = 'fill="url(#' + u + 'm)"', CG = 'fill="url(#' + u + 'c)"', BL = 'filter="url(#' + u + 'f)"';

    if (g) s.push('<ellipse cx="120" cy="150" rx="112" ry="146" fill="url(#' + u + 'b)"/>');
    s.push('<ellipse class="hk" cx="120" cy="301" rx="48" ry="6" opacity=".5"/>');

    // tier 4: trailing light + shards
    if (t >= 4) {
      s.push('<g class="hp" opacity=".8" fill="url(#' + u + 't)">' +
        p('M92 104C54 140 34 210 14 296C48 256 78 236 104 206Z', '') + p('M148 104C186 140 206 210 226 296C192 256 162 236 136 206Z', '') +
        p('M110 150C96 200 90 250 96 308C108 270 114 240 120 214C126 240 132 270 144 308C150 250 144 200 130 150Z', '') + '</g>');
      var sh = [[44, 92, 1.2, 0], [198, 78, 1, 1.4], [30, 176, .9, 2.4], [212, 168, 1.3, .8], [58, 36, .8, 3.2], [186, 30, .9, 2]];
      for (i = 0; i < sh.length; i++) s.push('<g transform="translate(' + sh[i][0] + ' ' + sh[i][1] + ') scale(' + sh[i][2] + ')"><g class="hz" style="animation-delay:-' + sh[i][3] + 's"><path class="ha" d="M0-8L4.5 0 0 8-4.5 0Z"/></g></g>');
    }
    // halo
    var hr = [36, 38, 40, 42, 48][t];
    if (g) s.push('<circle class="hl hp" cx="120" cy="62" r="' + hr + '" style="stroke-width:6;opacity:.55" ' + BL + '/>');
    s.push('<g class="hp"><circle class="hl" cx="120" cy="62" r="' + hr + '" style="stroke-width:' + (t > 2 ? 2 : 1.5) + '"/>' +
      (t ? '<circle class="hl" cx="120" cy="62" r="' + (hr - 5) + '" style="stroke-width:.8;opacity:.5"/>' : '') +
      (t > 1 ? '<path class="ha" d="M120 ' + (62 - hr - 5) + 'l3 5-3 5-3-5z"/>' : '') +
      (t > 3 ? '<circle class="hl" cx="120" cy="62" r="' + (hr + 9) + '" style="stroke-width:1;stroke-dasharray:2 7;opacity:.7"/>' : '') + '</g>');

    // legs
    var lg = eq.legs, bt = eq.boots, leg;
    leg = p('M97 190L119 190L117 268L101 268Z', 'hd ho');
    if (lg) leg = '<path ' + MG + ' class="ho" d="M96 190L120 190L118 268L100 268Z"/>' + p('M96 190L120 190L118 268L100 268Z', 'hr') +
      p('M98 226L119 226M99 244L118 244', 'hx') + '<path class="hf" d="M109 228l4 5-4 5-4-5z"/>' +
      (RI[lg] > 1 ? p('M101 200L117 200', 'hr', ' opacity=".8"') : '') + (RI[lg] > 2 ? p('M102 214L116 214', 'hr', ' opacity=".8"') : '');
    s.push(lg ? R(lg, M(leg)) : M(leg));
    var boot;
    if (bt) boot = '<path ' + MG + ' class="ho" d="M97 262L120 262L121 284L124 297L91 297L95 285Z"/>' + p('M97 262L120 262L121 284L124 297L91 297L95 285Z', 'hr') +
      p('M97 270L120 270', 'hr') + p('M93 292L123 292', 'hx') + (RI[bt] > 1 ? '<path class="hf" d="M108 276l4 4-4 4-4-4z"/>' : '') + (RI[bt] > 2 ? p('M95 283L121 283', 'hr', ' opacity=".7"') : '');
    else boot = p('M98 264L119 264L120 285L123 297L92 297L96 285Z', 'hc ho') + p('M99 272L118 276', 'hx');
    s.push(bt ? R(bt, M(boot)) : M(boot));

    // tail & torso
    s.push(p('M92 106L148 106L146 140L141 172L146 194L94 194L99 172L94 140Z', 'hd ho'));
    if (t >= 2) s.push(p('M104 186L136 186L141 252L120 240L99 252Z', 'hc ho') + (t > 2 ? p('M120 190L120 238', 'hl', ' opacity=".6"') : ''));
    if (t >= 3) {
      s.push(p('M95 150L145 150L142 178L98 178Z', 'hd ho') + p('M92 188L148 188L143 214L120 224L97 214Z', 'hd ho') + p('M120 192V220', 'hx'));
      if (t > 3) s.push(p('M92 188L148 188L143 214L120 224L97 214Z', 'hl', ' opacity=".8"'));
    }

    // cloak
    var H = 232;
    if (t < 2) {
      s.push('<path ' + CG + ' class="ho" d="M96 98L144 98C158 100 168 108 170 124L176 190L173 ' + (H - 2) + 'L150 ' + (H - 10) + 'L134 ' + (H + 2) + 'L120 ' + (H - 10) + 'L106 ' + (H + 2) + 'L90 ' + (H - 10) + 'L67 ' + (H - 2) + 'L64 190L70 124C72 108 82 100 96 98Z"/>' +
        p('M120 106V' + (H - 14) + 'M92 132L82 ' + (H - 14) + 'M148 132L158 ' + (H - 14), 'hx'));
      if (t) s.push(p('M173 ' + (H - 2) + 'L150 ' + (H - 10) + 'L134 ' + (H + 2) + 'L120 ' + (H - 10) + 'L106 ' + (H + 2) + 'L90 ' + (H - 10) + 'L67 ' + (H - 2), 'hl', ' opacity=".7"'));
    } else {
      s.push('<path ' + CG + ' class="ho" d="M96 98L144 98C158 100 170 108 172 124L170 154L148 144L120 160L92 144L70 154L68 124C70 108 82 100 96 98Z"/>' + p('M120 106V150M94 120L88 144M146 120L152 144', 'hx') +
        (t > 2 ? p('M170 154L148 144L120 160L92 144L70 154', 'hl', ' opacity=".8"') : ''));
    }
    // sword strap
    if (t) s.push(p('M88 106L97 100L152 168L144 176Z', 'hk', ' opacity=".75"'));
    // sword
    s.push(sword(eq.weapon, t, u, g, BL));
    // chest plate
    var ch = eq.chest;
    if (ch) {
      var c = RI[ch];
      s.push(R(ch, '<path ' + MG + ' class="ho" d="M94 112L146 112L143 150L137 186L103 186L97 150Z"/>' + p('M94 112L146 112L143 150L137 186L103 186L97 150Z', 'hr') +
        p('M120 140V186M98 152L142 152M101 168L139 168', 'hx') + (c > 0 ? p('M97 150L143 150', 'hr', ' opacity=".7"') : '') + (c > 1 ? p('M101 168L139 168', 'hr', ' opacity=".7"') : '') +
        (c > 2 ? '<path class="hf" d="M120 154l5 6-5 6-5-6z"/>' : '')));
    }
    // belt
    if (t) s.push(p('M92 176L148 176L148 187L92 187Z', 'hc ho') + p('M120 175l7 6.5-7 6.5-7-6.5z', 'ha ho') + (t > 3 ? p('M92 181.5H148', 'hl', ' opacity=".6"') : ''));
    // arms
    var arm = p('M70 108L88 104L86 150L83 177L68 177L66 146Z', 'hd ho') + '<circle class="hk" cx="75.500" cy="182" r="5.500"/>';
    if (t) arm += '<path ' + MG + ' class="ho" d="M66 148L86 148L83 174L68 174Z"/>' + p('M66.500 156L85 156', 'hl', ' opacity=".9"');
    s.push(M(arm));
    // pauldrons
    if (t >= 2 || ch) {
      var pd = '<path ' + (ch ? MG : 'class="hd" ') + ' class="ho" d="M62 108C62 92 80 88 95 96L92 120C80 122 66 120 62 108Z"/>';
      pd = ch ? pd + p('M62 108C62 92 80 88 95 96L92 120C80 122 66 120 62 108Z', 'hr') : pd.replace('class="hd"  class="ho"', 'class="hd ho"') + p('M64 104C70 94 82 92 92 97', 'hv');
      if (t > 2) pd += p('M66 116C72 128 84 130 92 124', 'hv') + p('M65 107C72 112 84 112 92 108', 'hl', ' opacity=".8"');
      if (t > 3) pd += '<path class="ha" d="M62 108C62 92 80 88 95 96L93 100C80 94 68 96 65 106Z" opacity=".9"/>';
      s.push(ch ? R(ch, M(pd)) : M(pd));
    }
    // collar + hood
    if (t) s.push(p('M98 96L142 96L150 112L120 120L90 112Z', 'hc ho'));
    var hood = t ? 'M120 26C106 34 92 52 93 74C94 90 100 98 106 103L134 103C140 98 146 90 147 74C148 52 134 34 120 26Z' : 'M120 30C100 30 90 50 92 72C93 88 99 98 105 103L135 103C141 98 148 88 148 72C150 50 140 30 120 30Z';
    s.push('<path ' + CG + ' class="ho" d="' + hood + '"/>' + p('M120 34V100', 'hx') + p('M104 56C100 70 102 86 108 98M136 56C140 70 138 86 132 98', 'hx'));
    if (t) s.push(p('M106 103C100 98 94 90 93 74C92 52 106 34 120 26', 'hl', ' opacity=".6"'));
    s.push(p('M139 52C149 60 150 76 143 90C145 76 144 62 139 52Z', 'hk'));
    var eye = p('M141 69L147 66', 'hl', ' style="stroke-width:' + (t > 3 ? 2.2 : 1.6) + '"');
    s.push(eye);
    // helm
    var hm = eq.helm;
    if (hm) {
      var r = RI[hm], cr = '';
      if (r >= 2) cr += '<path ' + MG + ' class="ho" d="M113 38L120 ' + (r > 3 ? 8 : 16) + 'L127 38Z"/>' + p('M113 38L120 ' + (r > 3 ? 8 : 16) + 'L127 38', 'hr');
      if (r >= 3) cr += M('<path ' + MG + ' class="ho" d="M104 42C95 34 95 22 88 14C103 22 110 30 114 38Z"/>' + p('M104 42C95 34 95 22 88 14C103 22 110 30 114 38', 'hr'));
      if (r >= 4) cr += M('<path ' + MG + ' class="ho" d="M100 50L90 30L108 42Z"/>');
      s.push(R(hm, cr + '<path ' + MG + ' class="ho" d="M93 76C90 50 104 33 120 29C136 33 150 50 147 76L141 64C130 55 110 55 99 64Z"/>' + p('M93 76C90 50 104 33 120 29C136 33 150 50 147 76L141 64C130 55 110 55 99 64Z', 'hr') +
        p('M120 29V56', 'hx') + '<path class="hf" d="M134 58L149 64L148 72L136 67Z"/>' + (r ? p('M99 64C110 55 130 55 141 64', 'hr', ' opacity=".7"') : '')));
    } else if (g) s.push(eye.replace('class="hl"', 'class="hl hs" ' + BL));
    if (!hm && t > 1) s.push(p('M132 56L148 62', 'hv'));
    // emblem
    var em = 'M118 117L131 132L118 147L105 132Z';
    if (g) s.push('<path class="hl hp" d="' + em + '" style="stroke-width:5;opacity:.5" ' + BL + '/>');
    s.push(p(em, 'hl', ' style="stroke-width:1.6"') + '<path class="ha" d="M118 124L125 136H111Z"/>' + (t > 2 ? p('M118 111V153', 'hl', ' opacity=".5"') : ''));
    // trinket
    var tr = eq.trinket;
    if (tr) {
      var z = 1 + RI[tr] * .18;
      s.push(R(tr, '<path class="hx" style="stroke-width:1.2;opacity:.9" d="M149 187L151 199"/><g transform="translate(151 207) scale(' + z + ')"><path class="hf" ' + (g ? '' : '') + ' d="M0-8L6 0 0 8-6 0Z"/><path class="hr" d="M0-8L6 0 0 8-6 0Z" style="stroke:var(--hero-skin-shadow,#0b0d12);stroke-width:1"/>' +
        (RI[tr] > 2 ? '<circle class="hr" r="11" style="stroke-width:1;opacity:.7"/>' : '') + '</g>' + (g && RI[tr] > 1 ? '<circle class="hf" cx="151" cy="207" r="' + (6 + RI[tr]) + '" opacity=".35" ' + BL + '/>' : '')));
    }
    // glowing seams (tier 3+)
    if (t >= 3) {
      var sm = M(p('M78 112L76 146M108 196L108 262M110 156L108 180', 'hl', ' style="stroke-width:1.2"')) + p('M120 156V186', 'hl');
      s.push('<g id="'+u+'s" class="hs">' + sm + '</g>');
      if (g) s.push('<use href="#'+u+'s" ' + BL + ' opacity=".8"/>');
    }
    return s.join('') + '</svg>';
  }

  function sword(w, t, u, g, BL) {
    var T = '<g transform="translate(120 152) rotate(35)">', MG = 'fill="url(#' + u + 'm)"';
    if (w && RC[w]) {
      var r = RI[w], sw = [1.2, 1.5, 1.8, 2.1, 2.5][r];
      var gd = ['M-8-50A8 3 0 0 1 8-50A8 3 0 0 1-8-50Z', 'M-9-53H9V-48H-9Z', 'M-11-50L0-58L11-50L0-44Z',
        'M-14-56Q-7-46 0-50Q7-46 14-56Q7-52 0-54Q-7-52-14-56Z', 'M-17-59L-7-50L0-60L7-50L17-59L11-45L0-50L-11-45Z'][r];
      var bl = 'M-3.200-50H3.200V' + (r > 2 ? 94 : 84) + 'L-3.200 ' + (r > 2 ? 108 : 98) + 'Z';
      var o = '<g style="--r:' + rv(w) + '">';
      if (g && r > 0) o += '<path class="hr" d="' + bl + '" style="stroke-width:' + (sw + 4) + ';opacity:.6" ' + BL + '/>';
      o += '<path class="hm ho" d="' + bl + '"/><path class="hr" d="' + bl + '" style="stroke-width:' + sw + '"/><path d="M0-46V' + (r > 2 ? 100 : 90) + '" stroke="#fff" stroke-width=".8" opacity=".55"/>' +
        '<path class="hk ho" d="M-2.800-50H2.800V-86H-2.800Z"/><path class="hx" d="M-2.800-58L2.800-54M-2.800-66L2.800-62M-2.800-74L2.800-70M-2.800-82L2.800-78" style="opacity:.9;stroke:var(--hero-metal,#9aa6b5)"/>' +
        '<path ' + MG + ' class="ho" d="' + gd + '"/><path class="hr" d="' + gd + '"/><path class="hf ho" d="M0-93l3.500 3.500L0-86-3.500-89.500z"/></g></g>';
      return T + o;
    }
    if (!t) return T + '<g transform="translate(0 6)"><path class="hd ho" d="M-3-30H3V40L0 46L-3 40Z"/><path class="hk ho" d="M-2.600-30H2.600V-52H-2.600Z"/><path class="hm ho" d="M-6-32H6V-28H-6Z"/><path class="hx" d="M-2.600-38L2.600-35M-2.600-45L2.600-42" style="stroke:var(--hero-metal,#9aa6b5)"/></g></g>';
    return T + '<path class="hd ho" d="M-3.500-50H3.500V82L0 90L-3.500 82Z"/>' + (t > 2 ? '<path class="hl" d="M0-44V80" opacity=".7"/>' : '<path class="hv" d="M-1.500-44V80"/>') +
      '<path class="hk ho" d="M-2.800-50H2.800V-88H-2.800Z"/><path class="hx" d="M-2.800-58L2.800-54M-2.800-66L2.800-62M-2.800-74L2.800-70M-2.800-82L2.800-78" style="opacity:.9;stroke:var(--hero-metal,#9aa6b5)"/>' +
      '<ellipse class="hm ho" cy="-51" rx="7.500" ry="2.800"/><path class="hm ho" d="M0-95l3 3.500L0-88-3-91.500z"/></g>';
  }
  return { render: render, tierForLevel: tierForLevel };
})();
if (typeof module !== 'undefined') module.exports = HERO;
