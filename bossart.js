/* Original 2D boss illustrations (inline SVG, viewBox 300x420). Each BOSSART.draw(i) returns an SVG string. */
var BOSSART = (function () {
  var ACC = ['#7aa2ff', '#ff7a3d', '#b36bff', '#e0b45c', '#cfe8ff', '#ff4d6d', '#ff5a1f', '#2fd0c0', '#ff5c7a'];
  var SUB = ['#27325f', '#5a2410', '#3a1f66', '#5a4420', '#2a3f55', '#4a1020', '#3a1408', '#0d3a3a', '#3a1a24'];

  function defs(i) {
    var a = ACC[i];
    return '<defs><radialGradient id="b' + i + 'g"><stop offset="0" stop-color="' + a + '" stop-opacity=".6"/><stop offset="1" stop-color="' + a + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="b' + i + 'd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c3c58"/><stop offset=".5" stop-color="#1a1a26"/><stop offset="1" stop-color="#07070c"/></linearGradient>' +
      '<linearGradient id="b' + i + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + SUB[i] + '"/><stop offset="1" stop-color="#08080d"/></linearGradient>' +
      '<linearGradient id="b' + i + 'r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + a + '" stop-opacity=".95"/><stop offset=".4" stop-color="' + a + '" stop-opacity=".12"/><stop offset=".8" stop-color="' + a + '" stop-opacity=".05"/><stop offset="1" stop-color="' + a + '" stop-opacity=".4"/></linearGradient>' +
      '<linearGradient id="b' + i + 'h" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset=".4" stop-color="#000" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient></defs>';
  }
  function glow(i, x, y, r, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#b' + i + 'g)"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  /* almond-shaped glowing eye */
  function eye(i, x, y, w, h, rot) {
    var a = ACC[i];
    return '<g transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w * 2.1) + '" ry="' + (h * 3) + '" fill="url(#b' + i + 'g)"/><path d="M' + (x - w) + ' ' + y + ' Q' + x + ' ' + (y - h * 1.9) + ' ' + (x + w) + ' ' + y + ' Q' + x + ' ' + (y + h * 1.5) + ' ' + (x - w) + ' ' + y + 'Z" fill="' + a + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w * .5) + '" ry="' + (h * .5) + '" fill="#fff"/></g>';
  }
  function wrap(i, body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" role="img" aria-hidden="true">' + defs(i) + body + '</svg>'; }
  /* lit shape: dark base, side shading and a left rim light */
  function sh(i, tag, at, o, fill) {
    return '<' + tag + ' ' + at + ' fill="' + (fill || 'url(#b' + i + 'd)') + '" stroke="#04040a" stroke-width="1.6" stroke-linejoin="round"/><' + tag + ' ' + at + ' fill="url(#b' + i + 'h)" stroke="url(#b' + i + 'r)" stroke-width="1.8" stroke-linejoin="round" stroke-opacity="' + (o || 1) + '"/>';
  }
  function P(i, d, o, fill) { return sh(i, 'path', 'd="' + d + '"', o, fill); }
  /* shaded tube along a curve */
  function T(i, d, w, ox, oy) {
    return '<path d="' + d + '" stroke="#04040a" stroke-width="' + (w + 3) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#1c1c2a" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#34344e" stroke-width="' + (w * .45).toFixed(1) + '" fill="none" stroke-linecap="round" opacity=".8" transform="translate(' + (ox || 0) * .35 + ' ' + (oy || 0) * .35 + ')"/><path d="' + d + '" stroke="' + ACC[i] + '" stroke-opacity=".6" stroke-width="1.5" fill="none" stroke-linecap="round" transform="translate(' + (ox || 0) + ' ' + (oy || 0) + ')"/>';
  }
  function sparks(i, arr) {
    return arr.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] * 2.6) + '" fill="' + ACC[i] + '" opacity=".18"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + (p[3] || ACC[i]) + '"/>'; }).join('');
  }
  function ground(cx, cy, rx, o) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .1) + '" fill="#000" opacity="' + (o || .55) + '"/>'; }
  function tri(x, y, w, h, ang, fill) { return '<path d="M' + (x - w / 2) + ' ' + y + ' L' + x + ' ' + (y - h) + ' L' + (x + w / 2) + ' ' + y + 'Z" fill="' + fill + '" transform="rotate(' + ang + ' ' + x + ' ' + y + ')"/>'; }

  var D = [];

  /* 0 The Snooze Button: armoured alarm-clock tyrant, blanket cape, giant snooze-button mace */
  D[0] = function () {
    var i = 0, a = ACC[0], s = '', k;
    s += glow(i, 150, 230, 190) + ground(150, 400, 120);
    s += P(i, 'M70 168 Q10 290 26 402 L56 382 L78 404 L104 386 L130 405 L172 405 L198 386 L226 404 L248 382 L278 402 Q294 290 232 168Z', .5, 'url(#b0s)');
    s += '<path d="M76 210 Q92 300 82 392M224 210 Q214 300 222 392M150 250 L152 396M116 230 Q108 320 118 398" stroke="#000" stroke-opacity=".35" fill="none" stroke-width="3"/>';
    s += P(i, 'M98 340 L136 340 L140 388 Q142 402 126 402 L90 402 Q84 390 98 384Z') + P(i, 'M164 340 L202 340 Q216 384 216 392 Q216 402 206 402 L172 402 Q160 402 162 388Z');
    s += '<path d="M92 372 L134 372M168 372 L210 372" stroke="' + a + '" stroke-opacity=".5" stroke-width="2"/>';
    /* bells and hammer */
    function bell(x, y, rot, sc) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + sc + ')">' + P(i, 'M-38 34 Q-42 -28 0 -38 Q42 -28 38 34 Q0 46 -38 34Z', .9) +
        '<path d="M-26 22 Q-28 -14 -2 -26" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="0" cy="-40" r="6" fill="' + a + '"/></g>';
    }
    s += '<path d="M150 170 L150 100" stroke="#8c92b0" stroke-width="6"/><circle cx="150" cy="92" r="11" fill="' + a + '"/><circle cx="146" cy="88" r="4" fill="#fff" opacity=".7"/>';
    s += bell(92, 134, -26, 1) + bell(208, 126, 20, 1.12);
    s += '<path d="M214 100 L206 126 L222 138 L210 160" stroke="#000" stroke-width="2.4" fill="none"/>';
    /* clock body, tilted */
    s += '<g transform="rotate(-5 150 240)">';
    for (k = 0; k < 10; k++) { var t = k * Math.PI / 5 + .3; s += tri(150 + Math.sin(t) * 98, 240 - Math.cos(t) * 98, 14, 24, k * 36 + 17, '#1b1c2a'); }
    s += sh(i, 'circle', 'cx="150" cy="240" r="96"', .95) + '<circle cx="150" cy="240" r="82" fill="#090a14" stroke="#000" stroke-width="2"/><circle cx="150" cy="240" r="80" fill="url(#b0g)"/>';
    s += '<g stroke="' + a + '" opacity=".85">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (k) { var t = k * Math.PI / 6, q = k % 3 === 0; return '<line x1="' + (150 + Math.sin(t) * (q ? 62 : 68)).toFixed(1) + '" y1="' + (240 - Math.cos(t) * (q ? 62 : 68)).toFixed(1) + '" x2="' + (150 + Math.sin(t) * 77).toFixed(1) + '" y2="' + (240 - Math.cos(t) * 77).toFixed(1) + '" stroke-width="' + (q ? 5 : 2.4) + '"/>'; }).join('') + '</g>';
    /* heavy-lidded eye (left), wide awake eye (right) */
    s += '<ellipse cx="116" cy="232" rx="23" ry="17" fill="#e4ebff"/><circle cx="122" cy="238" r="8" fill="#1a1a40"/><path d="M90 228 Q116 206 142 230 L142 214 L90 212Z" fill="#0a0a14"/><path d="M90 229 Q116 210 142 231" stroke="' + a + '" stroke-width="3" fill="none"/><path d="M96 244 Q116 250 138 244" stroke="#000" stroke-opacity=".4" stroke-width="3" fill="none"/>';
    s += '<ellipse cx="186" cy="228" rx="24" ry="21" fill="#fff4f0"/><ellipse cx="184" cy="230" rx="7" ry="14" fill="' + a + '"/><ellipse cx="184" cy="230" rx="2.4" ry="9" fill="#05050a"/><path d="M156 206 L212 220 L212 206Z" fill="#0a0a14"/><path d="M156 206 L212 220" stroke="' + a + '" stroke-width="3"/>';
    s += '<path d="M106 280 Q150 332 196 270 Q150 286 106 280Z" fill="#12050a" stroke="' + a + '" stroke-width="2.4"/><path d="M118 282 L124 294 L130 284 M136 286 L142 298 L148 287 M170 284 L176 292 L182 280" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M132 306 Q150 296 170 304" stroke="' + a + '" stroke-width="5" fill="none" opacity=".8"/>';
    s += '<path d="M150 246 L140 176 L150 160 L160 176Z" fill="' + a + '" stroke="#05050a"/><path d="M150 246 L190 268 L186 276 L148 256Z" fill="' + a + '" stroke="#05050a"/><circle cx="150" cy="246" r="9" fill="#dfe8ff" stroke="#05050a" stroke-width="2"/>';
    s += '</g>';
    /* arms */
    s += T(i, 'M60 252 Q30 290 40 322', 26, -9, 0) + sh(i, 'ellipse', 'cx="40" cy="336" rx="24" ry="20"', .8) + '<path d="M28 332 l8 8 M40 328 l8 10" stroke="#000" stroke-opacity=".6" stroke-width="2"/>';
    s += sh(i, 'ellipse', 'cx="64" cy="238" rx="30" ry="22"', .8) + sh(i, 'ellipse', 'cx="238" cy="232" rx="32" ry="24"', .8);
    s += T(i, 'M244 240 Q280 226 266 192', 24, -8, 0);
    s += '<path d="M268 192 L258 92" stroke="#04040a" stroke-width="13" stroke-linecap="round"/><path d="M268 192 L258 92" stroke="#6a708e" stroke-width="9" stroke-linecap="round"/><path d="M265 192 L255 92" stroke="#c9d1f0" stroke-width="2" opacity=".6"/>';
    s += sh(i, 'circle', 'cx="266" cy="196" r="18"', .8) + P(i, 'M240 108 L284 108 L280 100 L244 100Z', .6);
    s += '<ellipse cx="258" cy="72" rx="32" ry="26" fill="' + a + '" stroke="#04040a" stroke-width="2"/><ellipse cx="258" cy="72" rx="32" ry="26" fill="url(#b0h)"/><ellipse cx="248" cy="62" rx="15" ry="8" fill="#fff" opacity=".6" transform="rotate(-20 278 62)"/><circle cx="258" cy="72" r="38" fill="url(#b0g)"/>';
    /* floating Z marks */
    s += '<g stroke="' + a + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"><path d="M22 84 h20 l-20 22 h20"/><path d="M50 52 h14 l-14 16 h14" opacity=".7"/><path d="M72 28 h10 l-10 11 h10" opacity=".5"/></g>';
    s += sparks(i, [[30, 160, 2], [270, 290, 2.4], [20, 270, 1.8], [124, 24, 1.6]]);
    return wrap(i, s);
  };

  /* 1 Procrastination Drake: wyrm rearing over a hoard of unfinished scrolls, smoke not flame */
  D[1] = function () {
    var i = 1, a = ACC[1], s = '', k;
    s += glow(i, 170, 190, 200);
    /* wings */
    s += P(i, 'M122 244 L34 130 L4 54 Q40 92 38 126 Q66 124 54 164 Q84 166 72 202 Q100 200 98 230Z', .7, 'url(#b1s)');
    s += '<path d="M122 244 L34 130 L4 54 M34 130 Q62 150 54 164 M34 130 Q84 170 72 202 M34 130 Q104 200 98 230" stroke="' + a + '" stroke-opacity=".7" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    s += P(i, 'M190 262 L262 172 L298 118 Q276 154 280 182 Q256 184 254 214 Q232 208 228 250Z', .6, 'url(#b1s)') + '<path d="M190 262 L262 172 L298 118 M262 172 Q276 190 254 214" stroke="' + a + '" stroke-opacity=".6" stroke-width="2" fill="none"/>';
    /* tail */
    s += T(i, 'M80 380 C120 410 220 408 268 376 C292 358 288 330 262 340', 26, 0, -8) + P(i, 'M250 346 L290 318 L282 352 L296 362 L262 366Z', .8);
    /* torso and neck */
    s += T(i, 'M62 384 C16 336 70 296 126 312 C170 324 196 290 174 252', 74, -22, -10);
    s += '<path d="M60 372 C26 338 70 308 122 322" stroke="#caa070" stroke-opacity=".28" stroke-width="12" fill="none" stroke-dasharray="3 5" stroke-linecap="round"/>';
    s += T(i, 'M176 266 C140 224 146 164 194 128', 46, -17, 0);
    s += '<path d="M190 268 C158 224 162 170 206 138" stroke="#caa070" stroke-opacity=".4" stroke-width="9" fill="none" stroke-dasharray="3 4" stroke-linecap="round"/>';
    s += [[160, 228, -30], [158, 196, -50], [170, 160, -60], [186, 132, -70]].map(function (p) { return tri(p[0] - 14, p[1], 10, 16, p[2], '#0a0a10'); }).join('');
    /* head: upper jaw, lower jaw, horns */
    s += P(i, 'M184 150 L214 148 L250 140 L274 152 L240 164 L206 160Z', .8);
    s += '<path d="M222 150 l4 9 l5 -9 M238 146 l4 10 l5 -10 M254 144 l4 9 l4 -8" stroke="#f4ecd8" stroke-width="2.4" fill="none" stroke-linejoin="round"/>';
    s += P(i, 'M170 124 L178 92 L208 74 L248 84 L286 106 L274 124 L242 122 L206 130 L182 134Z', .95);
    s += '<path d="M226 124 l3 11 l5 -11 M244 123 l4 10 l5 -10 M262 120 l3 8 l5 -8" stroke="#f4ecd8" stroke-width="2.4" fill="none" stroke-linejoin="round"/>';
    s += P(i, 'M178 96 Q148 64 112 66 Q148 74 166 112Z', .8) + P(i, 'M200 80 Q186 44 148 26 Q176 52 190 90Z', .8);
    s += '<path d="M206 112 L222 96" stroke="#000" stroke-width="3"/><path d="M200 92 Q214 84 232 96" stroke="#000" stroke-width="5" fill="none" stroke-linecap="round"/>' + eye(i, 218, 100, 8, 3.6, 12);
    s += '<path d="M232 104 L240 108" stroke="#000" stroke-width="3"/>';
    s += '<circle cx="290" cy="104" r="7" fill="#99a" opacity=".4"/><circle cx="300" cy="78" r="11" fill="#99a" opacity=".3"/><circle cx="292" cy="44" r="16" fill="#99a" opacity=".2"/><circle cx="274" cy="14" r="20" fill="#99a" opacity=".12"/>';
    /* hoard */
    s += '<path d="M0 420 L0 392 Q50 366 110 380 Q160 362 210 378 Q262 366 300 392 L300 420Z" fill="#1d1109"/>';
    s += [[6, 384, -16], [48, 378, 12], [92, 388, -6], [136, 376, 22], [172, 390, -14], [216, 380, 10], [258, 386, -24], [28, 398, 6], [116, 398, 18], [196, 402, -4], [240, 400, 14], [70, 400, -20]].map(function (p) { return '<g transform="rotate(' + p[2] + ' ' + (p[0] + 25) + ' ' + (p[1] + 7) + ')"><rect x="' + p[0] + '" y="' + p[1] + '" width="50" height="14" rx="7" fill="#dccfa2" stroke="#5a4a28"/><rect x="' + p[0] + '" y="' + p[1] + '" width="50" height="14" rx="7" fill="url(#b1h)"/><path d="M' + (p[0] + 10) + ' ' + (p[1] + 5) + ' h22 M' + (p[0] + 10) + ' ' + (p[1] + 9) + ' h14" stroke="#7a6838" stroke-width="1.4"/><rect x="' + (p[0] + 40) + '" y="' + p[1] + '" width="5" height="14" fill="' + a + '"/></g>'; }).join('');
    s += sparks(i, [[40, 372, 3, '#ffd36b'], [150, 366, 3, '#ffd36b'], [232, 370, 3, '#ffd36b'], [100, 392, 2.4, '#ffd36b']]);
    s += '<path d="M70 356 q8 -26 24 -34 M92 360 q10 -20 28 -22" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    return wrap(i, s);
  };

  /* 2 Doomscroll Hydra: five necks, five different feeds */
  D[2] = function () {
    var i = 2, a = ACC[2], s = '';
    var necks = ['M66 370 C20 330 70 250 42 190', 'M112 366 C70 300 130 240 92 116', 'M158 366 C176 290 120 200 158 96', 'M204 366 C250 300 190 230 218 138', 'M246 372 C300 340 250 280 268 230'];
    var heads = [[44, 160, -28, .85, 0], [92, 82, -10, 1, 1], [158, 58, 2, 1.28, 2], [218, 112, 14, .92, 3], [268, 204, 34, .76, 4]];
    function head(h) {
      var t = h[4], x = '<g transform="translate(' + h[0] + ' ' + h[1] + ') rotate(' + h[2] + ') scale(' + h[3] + ')">';
      x += '<path d="M-20 -34 Q-30 -52 -22 -62 M20 -34 Q30 -52 22 -62" stroke="#0a0a10" stroke-width="4" fill="none" stroke-linecap="round"/>';
      x += sh(i, 'rect', 'x="-25" y="-34" width="50" height="66" rx="13"', .95);
      x += '<rect x="-18" y="-26" width="36" height="42" rx="6" fill="' + a + '"/><rect x="-18" y="-26" width="36" height="42" rx="6" fill="url(#b2h)"/>';
      if (t === 0) x += '<path d="M-12 -12 l9 5 M12 -12 l-9 5" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="-8" cy="-6" r="2.4" fill="#fff"/><circle cx="8" cy="-6" r="2.4" fill="#fff"/><path d="M-9 8 Q0 2 9 8" stroke="#fff" stroke-width="2.4" fill="none"/>';
      if (t === 1) x += '<g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M-9 -16 l9 7 l9 -7"/><path d="M-9 -6 l9 7 l9 -7" opacity=".7"/><path d="M-9 4 l9 7 l9 -7" opacity=".4"/></g>';
      if (t === 2) x += '<circle cx="0" cy="-5" r="12" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="0" cy="-5" r="7" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><circle cx="0" cy="-5" r="3" fill="#fff"/><path d="M-14 8 h28" stroke="#fff" stroke-width="2" opacity=".6"/>';
      if (t === 3) x += '<path d="M-10 -14 l8 6 M10 -14 l-8 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M4 -26 L-2 -8 L6 -2 L-4 16" stroke="#05050a" stroke-width="2" fill="none"/><path d="M-12 6 Q0 -2 12 6" stroke="#fff" stroke-width="2.4" fill="none"/>';
      if (t === 4) x += [[-16, -26], [-6, -26], [4, -20], [-14, -8], [0, -4], [10, -12], [-8, 8], [6, 6], [-16, 2]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="8" height="6" fill="#fff" opacity=".6"/>'; }).join('');
      x += '<path d="M-23 -4 L-15 -4 L-23 8Z" fill="#fff" opacity=".18"/>';
      x += '<path d="M-21 32 L-14 52 L-7 34 L0 56 L7 34 L14 52 L21 32Z" fill="#f2efff" stroke="#05050a"/>';
      x += '<circle cx="22" cy="-32" r="6" fill="#ff4d6d" stroke="#05050a"/><circle cx="-30" cy="-6" r="2.6" fill="' + a + '"/>';
      return x + '</g>';
    }
    s += glow(i, 150, 230, 190);
    s += '<path d="M10 404 C14 340 80 322 150 336 C220 322 286 340 290 404Z" fill="#0d0a18" stroke="' + a + '" stroke-opacity=".5"/>';
    [0, 4, 1, 3, 2].forEach(function (n) { s += T(i, necks[n], n === 2 ? 40 : 30, -10, 0) + '<path d="' + necks[n] + '" stroke="' + a + '" stroke-opacity=".5" stroke-width="2" fill="none" stroke-dasharray="2 9" transform="translate(6 0)"/>'; });
    s += '<path d="M0 392 Q60 340 130 372 Q170 330 220 368 Q270 330 300 380 L300 420 L0 420Z" fill="#0a0716" stroke="' + a + '" stroke-opacity=".6" stroke-width="1.6"/>';
    s += '<path d="M20 392 Q60 372 100 392M180 396 Q230 366 280 396" stroke="' + a + '" stroke-opacity=".6" stroke-width="3" fill="none"/>';
    [0, 4, 1, 3, 2].forEach(function (n) { s += head(heads[n]); });
    s += '<g stroke="' + a + '" stroke-opacity=".5" stroke-width="2" stroke-dasharray="2 6" fill="none"><path d="M24 30 v36 M276 50 v40 M18 250 v50 M286 120 v30"/></g>';
    s += sparks(i, [[24, 110, 2], [280, 86, 2.4], [112, 20, 1.8], [190, 20, 2], [20, 300, 2.2], [284, 300, 1.8]]);
    return wrap(i, s);
  };

  /* 3 Comfort Zone Golem: quilted stone cushion giant, slouched and sleepy, slamming a fist */
  D[3] = function () {
    var i = 3, a = ACC[3], s = '', k, tor = 'M66 178 Q150 148 240 172 L262 336 Q150 358 40 334Z';
    s += glow(i, 150, 230, 190) + ground(150, 400, 130);
    s += P(i, 'M80 328 h62 l6 56 q2 18 -14 18 h-52 q-16 0 -14 -18z') + P(i, 'M160 328 h62 l12 50 q4 24 -14 24 h-56 q-12 0 -10 -16z');
    s += '<path d="M76 372 L146 372M164 372 L230 372" stroke="' + a + '" stroke-opacity=".5" stroke-width="2"/>';
    /* raised right arm */
    s += P(i, 'M238 196 L284 170 L294 112 L238 104 L222 168Z', .8) + sh(i, 'ellipse', 'cx="266" cy="84" rx="40" ry="34"', .9) + '<path d="M246 76 q4 -16 4 -2 M262 72 q4 -18 4 -2 M278 76 q4 -16 4 -2 M250 92 h32" stroke="#000" stroke-opacity=".6" stroke-width="3" fill="none"/>';
    s += P(i, tor, .9);
    s += '<clipPath id="b3c"><path d="' + tor + '"/></clipPath><g clip-path="url(#b3c)" stroke="' + a + '" stroke-opacity=".4" stroke-width="2" fill="none">';
    for (k = -6; k < 12; k++) s += '<path d="M' + (k * 34) + ' 150 L' + (k * 34 + 220) + ' 380M' + (k * 34 + 220) + ' 150 L' + (k * 34) + ' 380"/>';
    s += '</g>';
    s += [[102, 214], [150, 214], [198, 214], [76, 262], [126, 262], [176, 262], [226, 262], [102, 310], [150, 310], [198, 310]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#1a1308" stroke="' + a + '" stroke-opacity=".8" stroke-width="1.6"/><circle cx="' + (p[0] - 1.5) + '" cy="' + (p[1] - 1.5) + '" r="2" fill="' + a + '"/>'; }).join('');
    /* torn seam leaking stuffing */
    s += '<path d="M168 196 L152 232 L170 262 L150 300 L160 330" stroke="' + a + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/><path d="M168 196 L152 232 L170 262 L150 300" stroke="#fff3c8" stroke-width="1.2" fill="none" opacity=".7"/>';
    s += '<g fill="#f3ead0" opacity=".85"><path d="M170 260 q22 -8 24 -26 q-14 6 -24 20z"/><path d="M152 290 q-24 -2 -30 -22 q16 0 30 16z"/><path d="M158 322 q-18 6 -26 22 q16 -2 26 -14z" opacity=".7"/></g>';
    /* shoulders, hanging fist */
    s += sh(i, 'ellipse', 'cx="52" cy="196" rx="46" ry="38"', .9) + sh(i, 'ellipse', 'cx="250" cy="190" rx="40" ry="34"', .8);
    s += P(i, 'M16 206 L78 214 L66 300 L8 296Z', .8) + sh(i, 'ellipse', 'cx="40" cy="334" rx="46" ry="40"', .95) + '<path d="M16 316 q6 22 0 42 M40 304 q4 28 0 56 M64 312 q6 22 2 44" stroke="#000" stroke-opacity=".65" stroke-width="3" fill="none"/>';
    /* head sunk between shoulders */
    s += P(i, 'M104 94 L196 92 Q206 130 200 176 L98 178 Q92 132 104 94Z', .95);
    s += P(i, 'M98 98 Q104 62 150 58 Q196 62 204 98 Q150 80 98 98Z', .8, 'url(#b3s)');
    s += '<path d="M110 62 q-6 -14 4 -22 q2 10 8 16M176 58 q10 -12 18 -6 q-8 4 -12 14" fill="none" stroke="#6a8a3a" stroke-width="3.4" stroke-linecap="round"/>';
    s += '<path d="M110 122 L146 132 M194 118 L158 132" stroke="#000" stroke-width="6" stroke-linecap="round"/>';
    s += '<path d="M116 138 Q128 126 142 138Z" fill="#0b0904"/>' + eye(i, 130, 139, 11, 4, 0) + '<path d="M156 138 Q172 128 188 140" stroke="' + a + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M130 164 Q154 158 178 168" stroke="' + a + '" stroke-width="3" fill="none" opacity=".8"/><path d="M128 162 v6 M178 164 v7" stroke="#000" stroke-width="3"/>';
    s += '<g fill="#8a7448" opacity=".8"><path d="M20 380 l10 -6 l4 10z M270 376 l12 -4 l-2 12z M96 40 l8 -6 l2 10z" opacity=".8"/></g>';
    s += sparks(i, [[300, 140, 2.4], [20, 150, 2], [226, 30, 2.2], [150, 26, 1.8]]);
    return wrap(i, s);
  };

  /* 4 Perfectionism Wraith: tall hooded wraith, perfect mask with one flaw, a giant compass staff */
  D[4] = function () {
    var i = 4, a = ACC[4], s = '', k, sp = [];
    for (k = 0; k <= 70; k++) { var t = k / 70 * 3.2 * Math.PI - 1.2, r = 6 * Math.pow(1.618, (t + 1.2) * 2 / Math.PI); sp.push((150 + Math.cos(t) * r).toFixed(1) + ' ' + (210 + Math.sin(t) * r).toFixed(1)); }
    s += glow(i, 150, 200, 180);
    s += '<g fill="none" stroke="' + a + '" stroke-opacity=".4" stroke-width="1.4"><circle cx="150" cy="210" r="146"/><circle cx="150" cy="210" r="116" stroke-dasharray="2 7"/><path d="M150 64 V356 M4 210 H296" stroke-opacity=".18"/></g>';
    s += '<path d="M' + sp.join(' L') + '" fill="none" stroke="' + a + '" stroke-opacity=".6" stroke-width="2"/>'.replace('M', 'M');
    /* trailing cloak wisps (asymmetric) */
    s += '<path d="M104 150 C50 200 20 300 -6 400 L60 380 L40 330 L96 400 Z" fill="url(#b4d)" opacity=".5"/><path d="M96 300 C56 330 40 380 30 410 L120 380Z" fill="url(#b4d)" opacity=".4"/>';
    s += '<path d="M156 30 C100 36 84 108 94 150 C72 220 64 330 48 400 L78 376 L98 404 L124 368 L150 408 L176 368 L202 402 L226 374 L250 400 C238 330 226 230 208 150 C220 108 206 36 156 30Z" fill="url(#b4d)" stroke="' + a + '" stroke-opacity=".7" stroke-width="1.6"/>';
    s += '<path d="M156 30 C100 36 84 108 94 150 C72 220 64 330 48 400 L78 376 L98 404 L124 368 L150 408 L176 368 L202 402 L226 374 L250 400 C238 330 226 230 208 150 C220 108 206 36 156 30Z" fill="url(#b4h)"/>';
    s += '<path d="M104 200 Q124 260 116 330M190 200 Q174 270 190 340M150 180 V360" stroke="#000" stroke-opacity=".35" stroke-width="3" fill="none"/>';
    s += '<path d="M154 40 C118 52 110 100 116 140 L190 140 C194 100 186 52 154 40Z" fill="#04040a"/>';
    s += '<path d="M120 92 Q152 70 184 92 L178 148 Q152 172 126 148Z" fill="#f2f8ff" stroke="' + a + '" stroke-width="1.6"/><path d="M120 92 Q152 70 184 92 L178 148 Q152 172 126 148Z" fill="url(#b4h)"/>';
    s += '<path d="M130 116 L147 122 L130 130Z M174 116 L157 122 L174 130Z" fill="#04040a"/>' + eye(i, 138, 122, 3.2, 2.2, 0) + eye(i, 166, 122, 3.2, 2.2, 0);
    s += '<path d="M152 128 V150 M142 152 Q152 157 162 152" stroke="#04040a" stroke-width="1.8" fill="none"/><path d="M176 98 L164 118 L170 132 L160 150" stroke="#5a6a86" stroke-width="1.4" fill="none"/>';
    /* compass staff in the right hand */
    s += '<path d="M268 150 L240 398M268 150 L292 388" stroke="#04040a" stroke-width="9" stroke-linecap="round"/><path d="M268 150 L240 398M268 150 L292 388" stroke="#9fb6cc" stroke-width="5" stroke-linecap="round"/><path d="M266 150 L238 398" stroke="#fff" stroke-width="1.4" opacity=".7"/><path d="M247 330 Q268 346 286 330" stroke="' + a + '" stroke-width="2" fill="none"/>';
    s += '<path d="M240 398 l-2 14 l6 -12z M292 388 l2 14 l-8 -10z" fill="#e8f4ff"/><circle cx="268" cy="146" r="9" fill="' + a + '" stroke="#04040a" stroke-width="2"/><circle cx="268" cy="146" r="15" fill="url(#b4g)"/>';
    s += T(i, 'M206 170 C250 190 272 176 270 158', 15, -5, 0) + '<path d="M262 156 l-8 -14 M268 154 l-2 -18 M274 156 l6 -16" stroke="' + a + '" stroke-width="2.6" stroke-linecap="round"/>';
    /* left hand with floating sacred geometry */
    s += T(i, 'M96 174 C54 196 36 230 50 262', 16, 0, -3) + '<path d="M50 262 l-12 14 M50 262 l-2 18 M50 262 l10 14 M50 262 l-18 6" stroke="' + a + '" stroke-width="2.6" stroke-linecap="round" fill="none"/>';
    s += '<g fill="none" stroke="' + a + '" stroke-width="1.8"><circle cx="46" cy="212" r="28" stroke-opacity=".9"/><path d="M46 188 L67 224 L25 224Z" stroke-opacity=".9"/><circle cx="46" cy="212" r="12" stroke-opacity=".6"/></g><circle cx="46" cy="212" r="38" fill="url(#b4g)"/>';
    s += '<path d="M30 150 l6 -8 l5 9 l-4 4z" fill="' + a + '" opacity=".8"/><path d="M62 160 l5 3 l-3 6z" fill="' + a + '" opacity=".6"/>';
    s += '<g fill="none" stroke="' + a + '" stroke-width="1.6" stroke-opacity=".7"><path d="M250 60 l20 34 h-40z"/><path d="M42 80 l16 28 h-32z" stroke-opacity=".5"/></g>';
    s += sparks(i, [[20, 330, 2], [284, 260, 2.4], [210, 40, 1.8], [80, 40, 1.8]]);
    return wrap(i, s);
  };

  /* 5 The Inner Critic: a looming shadow with a split jaw, one accusing finger and blade-like word-shards */
  D[5] = function () {
    var i = 5, a = ACC[5], s = '', k;
    s += glow(i, 150, 180, 190) + '<circle cx="150" cy="170" r="150" fill="#000" opacity=".25"/>';
    /* smoke at base */
    s += '<path d="M-10 410 C20 360 70 392 90 372 C120 350 150 392 190 368 C230 350 260 390 310 360 L310 420 L-10 420Z" fill="#0a0306" opacity=".9"/>';
    s += '<path d="M168 8 C112 10 90 60 98 108 C68 144 44 210 28 330 L8 404 L92 382 L128 408 L170 384 L214 410 L296 392 C276 280 256 160 208 108 C220 56 206 22 168 8Z" fill="url(#b5d)" stroke="' + a + '" stroke-opacity=".7" stroke-width="1.8"/>';
    s += '<path d="M168 8 C112 10 90 60 98 108 C68 144 44 210 28 330 L8 404 L92 382 L128 408 L170 384 L214 410 L296 392 C276 280 256 160 208 108 C220 56 206 22 168 8Z" fill="url(#b5h)"/>';
    s += '<path d="M160 30 C124 38 112 80 116 112 L196 112 C202 78 190 38 160 30Z" fill="#030206"/>';
    /* many eyes */
    s += eye(i, 132, 78, 9, 4.2, 18) + eye(i, 176, 80, 9, 4.2, -18) + eye(i, 154, 54, 3, 1.8, 0) + eye(i, 138, 100, 2.6, 1.6, 10) + eye(i, 172, 102, 2.6, 1.6, -10);
    s += '<path d="M118 66 L146 78M200 68 L170 80" stroke="#000" stroke-width="4" stroke-linecap="round"/>';
    /* split jaw */
    s += '<path d="M102 112 Q154 138 206 108 L216 170 Q154 230 90 170Z" fill="url(#b5g)" opacity=".8"/><path d="M102 112 Q154 138 206 108 L216 170 Q154 230 90 170Z" fill="#14030a" stroke="' + a + '" stroke-width="1.8"/>';
    s += '<path d="M154 126 V210" stroke="#000" stroke-width="3"/>';
    for (k = 0; k < 9; k++) { var x = 108 + k * 11, y = 118 + Math.sin(k / 8 * Math.PI) * 12; s += '<path d="M' + x + ' ' + y + ' L' + (x + 5.5) + ' ' + (y + 22 - (k % 2) * 6) + ' L' + (x + 11) + ' ' + y + 'Z" fill="#f6eef0" stroke="#14030a"/>'; }
    for (k = 0; k < 8; k++) { var x2 = 100 + k * 13, y2 = 176 - Math.sin(k / 7 * Math.PI) * 14 + 8; s += '<path d="M' + x2 + ' ' + (y2 + 4) + ' L' + (x2 + 6.5) + ' ' + (y2 - 16 + (k % 2) * 6) + ' L' + (x2 + 13) + ' ' + (y2 + 4) + 'Z" fill="#e8dde0" stroke="#14030a"/>'; }
    s += '<path d="M150 190 q4 18 -2 34 M146 196 q-2 14 2 22" stroke="' + a + '" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>';
    /* raised left arm, gripping a shard blade */
    s += T(i, 'M98 150 C40 170 20 120 36 66', 24, -8, 0) + '<path d="M36 66 l-12 -16 M36 66 l-2 -20 M36 66 l12 -16" stroke="' + a + '" stroke-width="3.4" stroke-linecap="round"/>';
    /* accusing right arm and finger */
    s += T(i, 'M208 150 C272 190 268 270 196 312', 26, -9, 0) + sh(i, 'ellipse', 'cx="190" cy="314" rx="24" ry="18"', .8);
    s += '<path d="M176 304 L110 384 L104 396 L128 380 L186 322Z" fill="#0a0408" stroke="' + a + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M104 396 L118 372" stroke="' + a + '" stroke-width="3"/>';
    s += '<path d="M206 318 q16 4 20 16 M204 326 q14 8 14 22" stroke="' + a + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
    /* shards */
    function shard(x, y, rot, w, h) { return '<g transform="rotate(' + rot + ' ' + x + ' ' + y + ')"><path d="M' + (x - w / 2) + ' ' + (y - h / 2) + ' h' + w + ' l-4 ' + h + ' l-' + (w / 2 - 4) + ' 12 l-' + (w / 2 - 6) + ' -12Z" fill="#160509" stroke="' + a + '" stroke-width="1.8" stroke-linejoin="round"/><path d="M' + (x - w / 2 + 6) + ' ' + (y - h / 2 + 7) + ' h' + (w - 12) + 'M' + (x - w / 2 + 6) + ' ' + (y - h / 2 + 14) + ' h' + (w - 24) + 'M' + (x - w / 2 + 6) + ' ' + (y - h / 2 + 21) + ' h' + (w - 18) + '" stroke="' + a + '" stroke-width="2" opacity=".75"/></g>'; }
    s += shard(54, 40, -166, 46, 22) + shard(252, 52, 200, 52, 22) + shard(20, 196, -192, 40, 20) + shard(278, 170, 168, 44, 22) + shard(236, 12, 180, 30, 14);
    s += sparks(i, [[270, 240, 2], [24, 270, 2.2], [120, 12, 1.8], [288, 110, 2]]);
    return wrap(i, s);
  };

  /* 6 Burnout Behemoth: hunched cracked charcoal giant, one fist grounded, one arm burnt away, a dying furnace core */
  D[6] = function () {
    var i = 6, a = ACC[6], s = '', k;
    s += glow(i, 150, 250, 200) + ground(150, 404, 140);
    /* smoke */
    s += '<g fill="#6a6a74"><circle cx="110" cy="64" r="14" opacity=".3"/><circle cx="120" cy="34" r="20" opacity=".22"/><circle cx="108" cy="2" r="26" opacity=".14"/><circle cx="254" cy="150" r="12" opacity=".26"/><circle cx="268" cy="118" r="17" opacity=".18"/></g>';
    /* legs */
    s += P(i, 'M82 330 L70 404 L132 404 L136 330Z') + P(i, 'M170 330 L168 404 L236 404 L224 330Z');
    s += '<path d="M96 350 L110 372 L100 394M196 350 L186 378 L206 396" stroke="' + a + '" stroke-width="2.6" fill="none"/>';
    /* broken right arm stump with falling embers */
    s += P(i, 'M236 168 L284 196 L290 250 L252 268 L232 230Z', .8);
    s += '<path d="M290 250 L270 276 L252 268 L284 242Z" fill="#ffd9a0"/><path d="M290 250 L270 276 L252 268" stroke="' + a + '" stroke-width="3" fill="none"/>';
    s += sparks(i, [[274, 292, 3], [262, 316, 2.4], [282, 340, 2], [256, 360, 2.2], [270, 384, 1.6]]);
    /* torso */
    s += P(i, 'M64 156 L238 148 L270 244 L230 342 L72 348 L32 262Z', .9);
    s += '<path d="M84 190 L112 180 L108 210Z M190 176 L220 184 L204 210Z M66 270 L90 262 L82 292Z" fill="#0a0a10" stroke="' + a + '" stroke-opacity=".4"/>';
    /* huge grounded left arm and fist */
    s += P(i, 'M64 166 L8 214 L-2 312 L56 340 L86 280Z', .85) + P(i, 'M-4 316 L70 310 L92 352 L84 398 L-4 404Z', .95);
    s += '<path d="M20 330 L26 372M46 326 L50 376M68 332 L66 380" stroke="#000" stroke-width="3"/><path d="M8 250 L32 280 L14 306M36 190 L50 236" stroke="' + a + '" stroke-width="3" fill="none"/>';
    /* head: hunched forward, horn broken */
    s += P(i, 'M84 104 L152 96 L172 146 L98 170 L72 132Z', .95);
    s += P(i, 'M90 108 L52 36 L98 98Z', .8) + P(i, 'M150 100 L164 64 L172 104Z', .7);
    s += '<path d="M170 64 l6 -10 l2 12 M164 66 l-6 -8" stroke="' + a + '" stroke-width="2" fill="none"/>';
    s += '<path d="M104 128 q10 -8 22 0 q-10 8 -22 0z" fill="#000"/><path d="M104 120 L128 128" stroke="#000" stroke-width="5" stroke-linecap="round"/>' + eye(i, 146, 128, 9, 4, 14) + '<path d="M130 120 L158 114" stroke="#000" stroke-width="5" stroke-linecap="round"/>';
    s += '<path d="M104 152 L162 146" stroke="#000" stroke-width="4"/><path d="M112 150 l4 6 l5 -7 l5 6 l5 -7 l5 6 l5 -7 l5 6 l5 -7" stroke="' + a + '" stroke-width="2" fill="none" stroke-linejoin="round"/>';
    s += '<path d="M97 168 L92 196 M118 164 L116 182" stroke="' + a + '" stroke-width="2.4" stroke-linecap="round"/>';
    /* furnace core, nearly spent */
    s += '<path d="M128 206 h50 q12 40 -4 80 h-42 q-16 -40 -4 -80z" fill="#07070a" stroke="#3a3a46" stroke-width="3"/><ellipse cx="152" cy="256" rx="26" ry="32" fill="' + a + '" opacity=".8"/><ellipse cx="152" cy="262" rx="15" ry="19" fill="#ffd9a0"/><ellipse cx="152" cy="266" rx="7" ry="9" fill="#fff"/>';
    s += '<path d="M128 224 h50M130 250 h46M132 276 h42" stroke="#000" stroke-width="3" opacity=".6"/><circle cx="152" cy="256" r="60" fill="url(#b6g)"/>';
    s += '<path d="M178 206 L214 196 L206 244 L232 270 L220 310M130 290 L112 322 L130 346M80 230 L100 214" stroke="' + a + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>';
    s += '<path d="M100 346 q-2 20 4 28 M206 346 q4 22 -2 30" stroke="' + a + '" stroke-width="3" fill="none" opacity=".8"/>';
    s += '<g fill="#8a8a96" opacity=".5">' + [[40, 90], [200, 40], [270, 70], [20, 150], [230, 10], [284, 300]].map(function (p) { return '<path d="M' + p[0] + ' ' + p[1] + ' l6 -3 l2 6 l-6 3z"/>'; }).join('') + '</g>';
    s += sparks(i, [[40, 120, 2.6], [74, 60, 2], [232, 84, 2.8], [262, 136, 2], [20, 200, 2.4], [150, 40, 2], [200, 20, 1.8], [100, 20, 1.8]]);
    return wrap(i, s);
  };

  /* 7 The Sunk-Cost Leviathan: lure-eyed serpent chained to the anchor of everything it has already paid */
  D[7] = function () {
    var i = 7, a = ACC[7], s = '', k;
    s += glow(i, 140, 210, 200);
    s += '<g fill="none" stroke="' + a + '" stroke-opacity=".15" stroke-width="10"><path d="M20 0 V300M120 0 V260M250 0 V280" transform="skewX(-6)"/></g>';
    /* far coil */
    s += T(i, 'M-20 394 C0 326 76 322 108 400', 44, -12, 0);
    /* main body */
    s += T(i, 'M296 416 C306 340 204 346 212 276 C222 206 108 220 84 148', 66, -22, -8);
    s += '<path d="M290 400 C296 350 220 352 226 286 C234 226 130 232 108 168" stroke="#7ad0c8" stroke-opacity=".18" stroke-width="22" fill="none" stroke-dasharray="3 5"/>';
    s += [[212, 224, -50], [186, 214, -40], [150, 196, -30], [118, 184, -22], [196, 300, 20], [240, 330, 40]].map(function (p) { return tri(p[0], p[1], 14, 26, p[2], '#06161a'); }).join('');
    /* chain from neck to anchor */
    s += '<path d="M104 178 C170 196 260 190 240 262" stroke="#04080a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M104 178 C170 196 260 190 240 262" stroke="#aab4ba" stroke-width="6" fill="none" stroke-dasharray="9 4"/>';
    /* head */
    s += P(i, 'M46 124 L64 84 L108 60 L164 76 L204 108 L170 112 L120 104 L74 132Z', .95);
    s += P(i, 'M64 136 L120 114 L176 124 L206 148 L154 160 L96 166Z', .8);
    s += '<path d="M104 62 L96 28 L122 54 L132 20 L142 62 L168 38 L164 78" fill="#06161a" stroke="' + a + '" stroke-opacity=".7"/>';
    s += '<path d="M128 108 l4 12 l6 -12 M146 110 l4 12 l6 -12 M164 112 l3 10 l6 -10 M84 128 l5 -12 l5 12 M102 126 l5 -12 l5 12 M122 126 l5 -12 l5 12 M142 126 l5 -12 l5 12" stroke="#e8f2f0" stroke-width="2.6" fill="none" stroke-linejoin="round"/>';
    s += '<path d="M62 104 L78 92 M82 118 L96 108" stroke="#000" stroke-width="3"/>' + eye(i, 92, 92, 10, 5, -12);
    s += '<path d="M108 66 C60 20 16 40 30 96" stroke="#0a1a1e" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M108 66 C60 20 16 40 30 96" stroke="' + a + '" stroke-opacity=".5" stroke-width="1.4" fill="none"/>';
    s += '<circle cx="30" cy="106" r="22" fill="#ffd36b" opacity=".25"/><circle cx="30" cy="106" r="12" fill="#c9a84a" stroke="#fff3b0" stroke-width="2"/><path d="M30 99 v14M25 106 h10" stroke="#6a5a20" stroke-width="2"/>';
    s += '<path d="M74 150 q-6 8 -2 16M90 152 q-6 8 -2 16M106 154 q-6 8 -2 16" stroke="' + a + '" stroke-width="2" fill="none" opacity=".7"/>';
    /* anchor */
    s += '<g transform="translate(240 262) rotate(14)"><g stroke="#04080a" stroke-width="11" fill="none" stroke-linecap="round"><circle cx="0" cy="8" r="9"/><path d="M0 18 V110M-20 36 H20M-40 88 C-38 126 36 126 40 88"/></g><g stroke="#8b979e" stroke-width="7" fill="none" stroke-linecap="round"><circle cx="0" cy="8" r="9"/><path d="M0 18 V110M-20 36 H20M-40 88 C-38 126 36 126 40 88"/></g><path d="M-3 22 V104M-36 92 C-32 118 -14 124 -6 124" stroke="#fff" stroke-width="1.6" fill="none" opacity=".55"/><path d="M-40 88 l-12 -8 l14 -4z M40 88 l12 -8 l-14 -4z" fill="#8b979e" stroke="#04080a"/></g>';
    /* black water */
    s += '<path d="M0 372 Q40 350 80 372 T160 372 T240 372 T300 368 L300 420 L0 420Z" fill="#04161a" opacity=".92"/><path d="M0 372 Q40 350 80 372 T160 372 T240 372 T300 368" stroke="' + a + '" stroke-opacity=".7" stroke-width="2" fill="none"/><path d="M0 392 Q40 376 80 392 T160 392 T240 392 T300 390" stroke="' + a + '" stroke-opacity=".3" fill="none"/>';
    s += '<ellipse cx="270" cy="372" rx="40" ry="7" fill="none" stroke="' + a + '" stroke-opacity=".6"/><ellipse cx="270" cy="372" rx="24" ry="4" fill="none" stroke="#fff" stroke-opacity=".4"/><ellipse cx="62" cy="378" rx="30" ry="5" fill="none" stroke="' + a + '" stroke-opacity=".5"/>';
    s += '<g fill="none" stroke="' + a + '" stroke-opacity=".7">' + [[50, 330, 6], [84, 300, 4], [20, 296, 3], [262, 336, 5], [284, 300, 3], [230, 340, 4]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; }).join('') + '</g>';
    s += [[24, 276, 9], [270, 400, 9], [36, 398, 8], [176, 404, 7], [128, 392, 6]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#c9a84a" stroke="#6a5a20" stroke-width="1.6"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] * .55) + '" fill="none" stroke="#6a5a20"/>'; }).join('');
    return wrap(i, s);
  };

  /* 8 Mediocrity, the Old Self: a slumped, hollow figure with a shattered-mirror face, haunted by the hero it might have been */
  D[8] = function () {
    var i = 8, a = ACC[8], s = '', body = 'M136 116 C96 124 80 168 86 204 C54 252 36 330 26 404 L254 404 C250 340 236 276 212 226 C222 170 196 122 164 114Z';
    s += glow(i, 150, 220, 190);
    /* the hero it could have been */
    s += '<path d="M222 56 C206 56 200 80 212 92 C196 100 184 124 190 190 L182 296 L204 296 L212 214 L224 296 L246 296 L240 190 C250 130 244 104 232 92 C244 80 238 56 222 56Z" fill="#f1dfa0" fill-opacity=".1" stroke="#f1dfa0" stroke-opacity=".45" stroke-width="2.2" stroke-dasharray="6 5" stroke-linejoin="round"/>';
    s += '<path d="M250 110 L284 20 M276 52 L292 56 M284 20 L288 6" stroke="#f1dfa0" stroke-opacity=".6" stroke-width="3" stroke-linecap="round" stroke-dasharray="6 5"/><path d="M190 110 C160 130 170 210 196 250 L196 130Z" fill="#f1dfa0" fill-opacity=".08" stroke="#f1dfa0" stroke-opacity=".35" stroke-dasharray="6 5"/>';
    s += '<circle cx="222" cy="80" r="46" fill="#f1dfa0" opacity=".09"/>';
    /* afterimages */
    s += '<path d="' + body + '" transform="translate(-30 4)" fill="none" stroke="' + a + '" stroke-opacity=".3" stroke-width="1.4"/><path d="' + body + '" transform="translate(28 -4)" fill="none" stroke="' + a + '" stroke-opacity=".25" stroke-width="1.4" stroke-dasharray="4 6"/>';
    /* cloak */
    s += '<path d="M26 404 L36 380 L52 402 L70 378 L88 404 L116 384 L150 406 L186 384 L214 404 L234 378 L250 402 L262 380 L254 404Z" fill="#0b0b12"/>';
    s += P(i, body, .8);
    s += '<path d="M96 240 Q90 320 70 398M150 250 L146 396M200 250 Q214 320 232 396" stroke="#000" stroke-opacity=".4" stroke-width="3" fill="none"/>';
    s += '<path d="M84 206 C70 224 60 262 54 300M212 226 C226 256 234 290 238 330" stroke="#5a5a6a" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 6" fill="none"/>';
    /* arms: empty open hand, rusted broken blade */
    s += T(i, 'M92 224 C60 262 50 300 60 332', 24, -6, 0) + '<path d="M60 332 l-14 -18 M60 332 l-4 -22 M60 332 l8 -20 M60 332 l18 -14 M54 340 l-12 -2" stroke="' + a + '" stroke-opacity=".8" stroke-width="3" stroke-linecap="round" fill="none"/>';
    s += T(i, 'M204 232 C236 262 238 300 230 336', 22, -5, 0) + sh(i, 'ellipse', 'cx="230" cy="342" rx="12" ry="10"', .8);
    s += '<path d="M224 346 L236 346 L240 396 L232 412 L226 398Z" fill="#6b5a4a" stroke="#04040a" stroke-width="1.6"/><path d="M236 350 L238 392" stroke="#caa" stroke-opacity=".4" stroke-width="1.4"/><path d="M214 340 h32" stroke="#4a3a30" stroke-width="5" stroke-linecap="round"/>';
    /* hood and mirror face, head hung low and to the left */
    s += '<path d="M138 46 C92 52 80 108 90 150 L204 150 C214 104 192 50 138 46Z" fill="url(#b8d)" stroke="' + a + '" stroke-opacity=".7" stroke-width="1.6"/><path d="M138 46 C92 52 80 108 90 150 L204 150 C214 104 192 50 138 46Z" fill="url(#b8h)"/>';
    s += '<path d="M138 62 C112 70 106 104 112 140 L190 140 C194 100 176 66 138 62Z" fill="#05050a"/>';
    var sh0 = [['M114 84 L146 72 L140 104 L118 110Z', '#e3e7ee', .95], ['M146 72 L176 90 L160 110 L140 104Z', '#aab2c4', .95], ['M118 110 L140 104 L150 136 L122 134Z', '#8d96ab', .95], ['M160 110 L178 100 L176 134 L152 138Z', '#d0d6e2', .95]];
    s += sh0.map(function (p) { return '<path d="' + p[0] + '" fill="' + p[1] + '" stroke="#05050a" stroke-width="1.6" stroke-linejoin="round"/>'; }).join('');
    s += '<path d="M146 72 L176 90 L160 110Z" fill="#fff" opacity=".3"/><path d="M150 138 L178 134 L170 152 L146 146Z" fill="#05050a" stroke="' + a + '" stroke-opacity=".6"/>';
    s += eye(i, 130, 108, 4.2, 2.6, -6) + '<circle cx="164" cy="98" r="2.4" fill="#5a6070"/><path d="M150 100 L146 120" stroke="#2a2a38" stroke-width="1.4"/>';
    s += '<path d="M114 84 L124 70 L146 72" stroke="' + a + '" stroke-width="1.6" fill="none" opacity=".8"/><path d="M180 100 l8 -4 l-2 10z M108 120 l-8 6 l10 2z" fill="#aab2c4" opacity=".7"/>';
    s += sparks(i, [[40, 150, 1.8, '#c9c9d6'], [276, 270, 2, '#c9c9d6'], [20, 330, 1.6, '#c9c9d6'], [100, 24, 1.8, '#f1dfa0']]);
    return wrap(i, s);
  };

  return { ACC: ACC, draw: function (i) { return D[i] ? D[i]() : ''; } };
})();
