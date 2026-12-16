/* Original 2D boss illustrations (inline SVG, viewBox 300x420). Each BOSSART.draw(i) returns an SVG string. */
var BOSSART = (function () {
  var ACC = ['#7aa2ff', '#ff7a3d', '#b36bff', '#e0b45c', '#cfe8ff', '#ff4d6d', '#ff5a1f', '#2fd0c0', '#ff5c7a'];
  var SUB = ['#27325f', '#5a2410', '#3a1f66', '#5a4420', '#2a3f55', '#4a1020', '#3a1408', '#0d3a3a', '#3a1a24'];

  function defs(i) {
    var a = ACC[i];
    return '<defs><radialGradient id="b' + i + 'g"><stop offset="0" stop-color="' + a + '" stop-opacity=".6"/><stop offset="1" stop-color="' + a + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="b' + i + 'd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34344a"/><stop offset=".55" stop-color="#16161f"/><stop offset="1" stop-color="#07070c"/></linearGradient>' +
      '<linearGradient id="b' + i + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + SUB[i] + '"/><stop offset="1" stop-color="#08080d"/></linearGradient>' +
      '<linearGradient id="b' + i + 'r" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + a + '" stop-opacity=".9"/><stop offset=".5" stop-color="' + a + '" stop-opacity="0"/></linearGradient></defs>';
  }
  function glow(i, x, y, r, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#b' + i + 'g)"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  function eye(i, x, y, w, h, rot) {
    var a = ACC[i];
    return '<g transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w * 1.9) + '" ry="' + (h * 2.4) + '" fill="url(#b' + i + 'g)"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + w + '" ry="' + h + '" fill="' + a + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w * .55) + '" ry="' + (h * .45) + '" fill="#fff"/></g>';
  }
  function wrap(i, body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" role="img" aria-hidden="true">' + defs(i) + body + '</svg>'; }
  function rim(i, o) { return 'fill="url(#b' + i + 'd)" stroke="' + ACC[i] + '" stroke-opacity="' + (o || .55) + '" stroke-width="1.6" stroke-linejoin="round"'; }

  var D = [];

  /* 0 The Snooze Button: armoured alarm-clock tyrant under a blanket cape */
  D[0] = function () {
    var i = 0, a = ACC[0], s = '';
    s += glow(i, 150, 240, 170);
    s += '<path d="M62 175 Q22 300 46 398 L254 398 Q282 300 238 175 Z" fill="url(#b0s)" stroke="' + a + '" stroke-opacity=".5" stroke-width="1.6"/>';
    s += '<path d="M70 210 Q90 300 78 396M230 210 Q210 300 222 396M150 240 L150 396" stroke="#000" stroke-opacity=".3" fill="none" stroke-width="3"/>';
    s += '<rect x="96" y="338" width="30" height="58" rx="12" ' + rim(i) + '/><rect x="174" y="338" width="30" height="58" rx="12" ' + rim(i) + '/>';
    s += '<circle cx="104" cy="136" r="40" ' + rim(i, .8) + ' transform="rotate(-16 104 136)"/><circle cx="196" cy="136" r="40" ' + rim(i, .8) + ' transform="rotate(16 196 136)"/>';
    s += '<path d="M78 126 Q104 100 130 122M170 122 Q196 100 222 126" stroke="' + a + '" stroke-width="3" fill="none" opacity=".8"/>';
    s += '<line x1="150" y1="92" x2="150" y2="124" stroke="#9aa" stroke-width="6"/><circle cx="150" cy="88" r="10" fill="' + a + '"/>';
    s += '<circle cx="150" cy="238" r="96" ' + rim(i, .9) + '/><circle cx="150" cy="238" r="80" fill="#0b0b14" stroke="#000" stroke-width="2"/>';
    s += '<ellipse cx="150" cy="156" rx="50" ry="24" fill="' + a + '"/><ellipse cx="136" cy="148" rx="24" ry="8" fill="#fff" opacity=".45"/>';
    s += '<g stroke="' + a + '" stroke-width="2" opacity=".7">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (k) { var t = k * Math.PI / 6; return '<line x1="' + (150 + Math.sin(t) * 68).toFixed(1) + '" y1="' + (238 - Math.cos(t) * 68).toFixed(1) + '" x2="' + (150 + Math.sin(t) * 76).toFixed(1) + '" y2="' + (238 - Math.cos(t) * 76).toFixed(1) + '"/>'; }).join('') + '</g>';
    s += '<ellipse cx="118" cy="232" rx="24" ry="18" fill="#dfe8ff"/><ellipse cx="182" cy="232" rx="24" ry="18" fill="#dfe8ff"/>';
    s += '<path d="M90 214 Q118 206 142 224 L142 238 L94 238 Z" fill="#12121c"/><path d="M158 224 Q182 206 210 214 L206 238 L158 238 Z" fill="#12121c"/>';
    s += '<circle cx="124" cy="240" r="7" fill="' + a + '"/><circle cx="176" cy="240" r="7" fill="' + a + '"/>';
    s += '<path d="M112 280 Q150 306 190 276" stroke="' + a + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    s += '<line x1="150" y1="238" x2="150" y2="196" stroke="' + a + '" stroke-width="5" stroke-linecap="round"/><line x1="150" y1="238" x2="178" y2="250" stroke="' + a + '" stroke-width="5" stroke-linecap="round"/>';
    s += '<rect x="30" y="228" width="44" height="30" rx="14" ' + rim(i) + ' transform="rotate(-24 52 243)"/><rect x="226" y="228" width="44" height="30" rx="14" ' + rim(i) + ' transform="rotate(24 248 243)"/>';
    return wrap(i, s);
  };

  /* 1 Procrastination Drake: heavy wyrm on a hoard of unfinished scrolls */
  D[1] = function () {
    var i = 1, a = ACC[1], s = '';
    s += glow(i, 160, 200, 180);
    s += '<path d="M60 250 L8 150 L120 210Z M236 250 L292 140 L180 205Z" fill="url(#b1s)" stroke="' + a + '" stroke-opacity=".6" stroke-width="1.6"/>';
    s += '<path d="M60 250 L40 190M236 250 L262 185" stroke="' + a + '" stroke-opacity=".5" stroke-width="2"/>';
    s += '<path d="M70 382 C-10 320 40 250 120 262 C210 276 230 210 170 160" stroke="url(#b1d)" stroke-width="74" fill="none" stroke-linecap="round"/>';
    s += '<path d="M70 382 C-10 320 40 250 120 262 C210 276 230 210 170 160" stroke="' + a + '" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(-30 0)"/>';
    s += '<path d="M72 366 C20 322 52 270 118 280 C200 292 214 232 170 176" stroke="#2a1812" stroke-width="22" fill="none" stroke-linecap="round" opacity=".7"/>';
    s += '<path d="M128 140 L132 80 L152 112 L176 70 L186 118 L236 118 L262 152 L222 176 L186 176 L168 190Z" ' + rim(i, .9) + '/>';
    s += '<path d="M134 82 L116 40 L152 74Z M176 72 L196 30 L192 82Z" fill="#0a0a10" stroke="' + a + '" stroke-opacity=".8"/>';
    s += eye(i, 196, 138, 8, 4, 14);
    s += '<path d="M232 150 L260 154 L240 164Z" fill="#fff" opacity=".85"/>';
    s += '<circle cx="262" cy="136" r="9" fill="#555" opacity=".5"/><circle cx="274" cy="112" r="14" fill="#555" opacity=".35"/><circle cx="268" cy="80" r="20" fill="#555" opacity=".22"/>';
    s += '<ellipse cx="150" cy="394" rx="140" ry="22" fill="#1b1008"/>';
    s += [[40, 380, -20], [86, 386, 10], [140, 392, -8], [196, 388, 18], [250, 380, -14], [112, 372, 30], [220, 370, -30]].map(function (p) { return '<rect x="' + p[0] + '" y="' + p[1] + '" width="46" height="12" rx="6" fill="#d8c9a0" stroke="#6a5a30" transform="rotate(' + p[2] + ' ' + (p[0] + 23) + ' ' + (p[1] + 6) + ')"/>'; }).join('');
    s += '<path d="M140 150 Q150 170 168 176" stroke="' + a + '" stroke-width="5" fill="none" opacity=".9"/>';
    return wrap(i, s);
  };

  /* 2 Doomscroll Hydra: five necks ending in glowing screens */
  D[2] = function () {
    var i = 2, a = ACC[2], s = '', heads = [[46, 160, -30], [96, 84, -14], [150, 52, 0], [204, 88, 14], [254, 164, 30]];
    s += glow(i, 150, 230, 180);
    heads.forEach(function (h, k) {
      var cx = 150 + (k - 2) * 26, d = 'M' + cx + ' 372 C' + (cx + (k - 2) * 60) + ' 320 ' + (h[0] - (k - 2) * 50) + ' 260 ' + h[0] + ' ' + (h[1] + 30);
      s += '<path d="' + d + '" stroke="url(#b2d)" stroke-width="34" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + a + '" stroke-opacity=".4" stroke-width="2" fill="none" stroke-dasharray="3 7"/>';
    });
    s += '<ellipse cx="150" cy="384" rx="124" ry="38" ' + rim(i, .6) + '/>';
    s += '<path d="M40 380 Q80 330 130 380M170 380 Q220 330 262 380" stroke="' + a + '" stroke-width="3" fill="none" opacity=".7"/>';
    heads.forEach(function (h) {
      s += '<g transform="rotate(' + h[2] + ' ' + h[0] + ' ' + h[1] + ')"><rect x="' + (h[0] - 24) + '" y="' + (h[1] - 30) + '" width="48" height="62" rx="14" ' + rim(i, .9) + '/><rect x="' + (h[0] - 17) + '" y="' + (h[1] - 22) + '" width="34" height="34" rx="6" fill="' + a + '" opacity=".9"/>' +
        '<circle cx="' + h[0] + '" cy="' + (h[1] - 5) + '" r="9" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="' + h[0] + '" cy="' + (h[1] - 5) + '" r="3" fill="#fff"/>' +
        '<path d="M' + (h[0] - 12) + ' ' + (h[1] + 22) + 'L' + h[0] + ' ' + (h[1] + 46) + 'L' + (h[0] + 12) + ' ' + (h[1] + 22) + '" fill="#fff" opacity=".85"/></g>';
    });
    return wrap(i, s);
  };

  /* 3 Comfort Zone Golem: quilted stone cushion giant */
  D[3] = function () {
    var i = 3, a = ACC[3], s = '';
    s += glow(i, 150, 240, 170);
    s += '<rect x="86" y="316" width="52" height="80" rx="10" ' + rim(i) + '/><rect x="162" y="316" width="52" height="80" rx="10" ' + rim(i) + '/>';
    s += '<path d="M66 170 L234 170 L252 330 L48 330Z" ' + rim(i, .8) + '/>';
    s += '<rect x="14" y="170" width="62" height="116" rx="18" ' + rim(i, .8) + '/><rect x="224" y="170" width="62" height="116" rx="18" ' + rim(i, .8) + '/>';
    s += '<rect x="8" y="276" width="70" height="60" rx="22" ' + rim(i) + '/><rect x="222" y="276" width="70" height="60" rx="22" ' + rim(i) + '/>';
    s += '<g stroke="' + a + '" stroke-opacity=".55" stroke-width="2" stroke-dasharray="4 4" fill="none">' + [110, 150, 190].map(function (x) { return '<line x1="' + x + '" y1="176" x2="' + (x + (x - 150) * .35) + '" y2="326"/>'; }).join('') + [214, 258, 302].map(function (y) { return '<line x1="62" y1="' + y + '" x2="238" y2="' + y + '"/>'; }).join('') + '</g>';
    s += [[110, 214], [150, 214], [190, 214], [110, 258], [150, 258], [190, 258]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + a + '" opacity=".85"/>'; }).join('');
    s += '<path d="M150 190 L140 236 L156 262 L146 314" stroke="' + a + '" stroke-width="3" fill="none"/><path d="M150 236 L176 226" stroke="' + a + '" stroke-width="2" fill="none"/>';
    s += '<rect x="104" y="84" width="92" height="90" rx="16" ' + rim(i, .9) + '/><rect x="96" y="72" width="108" height="26" rx="12" fill="url(#b3s)" stroke="' + a + '" stroke-opacity=".6"/>';
    s += '<path d="M118 130 L142 134M182 130 L158 134" stroke="#000" stroke-width="4"/>' + eye(i, 128, 138, 11, 5, 0) + eye(i, 172, 138, 11, 5, 0);
    s += '<path d="M126 162 Q150 170 174 160" stroke="' + a + '" stroke-width="3" fill="none" opacity=".8"/>';
    return wrap(i, s);
  };

  /* 4 Perfectionism Wraith: tall hooded wraith inside perfect rings */
  D[4] = function () {
    var i = 4, a = ACC[4], s = '';
    s += glow(i, 150, 200, 170);
    s += '<g fill="none" stroke="' + a + '" stroke-opacity=".5" stroke-width="1.4"><circle cx="150" cy="200" r="150"/><circle cx="150" cy="200" r="118" stroke-dasharray="2 6"/><circle cx="150" cy="200" r="86" stroke-opacity=".3"/></g>';
    s += '<path d="M150 30 C96 40 84 110 92 150 C70 220 60 330 40 398 L74 372 L96 400 L122 366 L150 404 L178 366 L204 400 L226 372 L260 398 C240 330 230 220 208 150 C216 110 204 40 150 30Z" fill="url(#b4d)" stroke="' + a + '" stroke-opacity=".7" stroke-width="1.6"/>';
    s += '<path d="M150 40 C118 50 110 100 116 138 L184 138 C190 100 182 50 150 40Z" fill="#05050a"/>';
    s += '<path d="M122 94 Q150 74 178 94 L172 150 Q150 170 128 150Z" fill="#eef6ff" stroke="' + a + '"/>';
    s += '<path d="M130 112 L146 120 L130 128Z M170 112 L154 120 L170 128Z" fill="#05050a"/><path d="M150 124 L150 152" stroke="#05050a" stroke-width="2"/><path d="M138 148 Q150 154 162 148" stroke="#05050a" stroke-width="2" fill="none"/>';
    s += eye(i, 138, 120, 3, 2.2, 0) + eye(i, 162, 120, 3, 2.2, 0);
    s += '<path d="M94 170 C50 200 36 260 24 330 M206 170 C250 200 264 260 276 330" stroke="url(#b4d)" stroke-width="16" fill="none" stroke-linecap="round"/>';
    s += '<path d="M24 330 l-8 28 M24 330 l4 30 M24 330 l14 24 M276 330 l8 28 M276 330 l-4 30 M276 330 l-14 24" stroke="' + a + '" stroke-width="3" stroke-linecap="round"/>';
    s += [[60, 120, 22], [248, 100, 18], [40, 230, 14], [268, 250, 20]].map(function (p) { return '<path d="M' + p[0] + ' ' + (p[1] - p[2]) + ' L' + (p[0] + p[2] * .9) + ' ' + (p[1] + p[2] * .7) + ' L' + (p[0] - p[2] * .9) + ' ' + (p[1] + p[2] * .7) + 'Z" fill="none" stroke="' + a + '" stroke-width="1.6"/>'; }).join('');
    return wrap(i, s);
  };

  /* 5 The Inner Critic: tall shadow with a split jaw and cutting word-shards */
  D[5] = function () {
    var i = 5, a = ACC[5], s = '';
    s += glow(i, 150, 190, 170);
    s += '<path d="M150 18 C108 24 92 70 98 112 C70 160 64 260 44 398 L120 372 L150 404 L184 372 L258 398 C238 260 230 160 202 112 C208 70 192 24 150 18Z" fill="url(#b5d)" stroke="' + a + '" stroke-opacity=".6" stroke-width="1.6"/>';
    s += '<path d="M150 30 C120 40 112 84 118 118 L182 118 C188 84 180 40 150 30Z" fill="#050508"/>';
    s += eye(i, 134, 84, 7, 3.4, 14) + eye(i, 166, 84, 7, 3.4, -14);
    s += '<path d="M112 122 L188 122 L180 176 L150 160 L120 176Z" fill="#0c0306" stroke="' + a + '" stroke-width="1.6"/>';
    s += '<path d="M118 124 L124 146 L130 124 L138 150 L146 124 L154 152 L162 124 L170 148 L178 124 L184 142" fill="#fff"/>';
    s += '<path d="M120 174 L128 154 L136 174 L146 158 L154 176 L164 158 L172 174 L180 156" fill="#fff" opacity=".9"/>';
    s += '<path d="M100 150 C40 160 20 230 14 300 M200 150 C260 160 280 230 286 300" stroke="url(#b5d)" stroke-width="20" fill="none" stroke-linecap="round"/>';
    s += '<path d="M14 300 l-10 36 M14 300 l8 40 M14 300 l22 30 M286 300 l10 36 M286 300 l-8 40 M286 300 l-22 30" stroke="' + a + '" stroke-width="3.5" stroke-linecap="round"/>';
    s += [[52, 60, -16, 46], [240, 64, 12, 52], [34, 196, 10, 40], [266, 190, -10, 44]].map(function (p) { return '<g transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"><path d="M' + (p[0] - p[3] / 2) + ' ' + (p[1] - 14) + ' h' + p[3] + ' v22 h-12 l-10 12 l1 -12 h-' + (p[3] - 0) + 'z" fill="#14060a" stroke="' + a + '" stroke-width="1.6"/><path d="M' + (p[0] - p[3] / 2 + 6) + ' ' + (p[1] - 4) + ' h' + (p[3] - 12) + 'M' + (p[0] - p[3] / 2 + 6) + ' ' + (p[1] + 3) + ' h' + (p[3] - 22) + '" stroke="' + a + '" stroke-width="2"/></g>'; }).join('');
    return wrap(i, s);
  };

  /* 6 Burnout Behemoth: cracked charcoal giant, ember core */
  D[6] = function () {
    var i = 6, a = ACC[6], s = '';
    s += glow(i, 150, 250, 190);
    s += '<path d="M80 330 L70 400 L128 400 L132 330Z M170 330 L172 400 L230 400 L220 330Z" ' + rim(i) + '/>';
    s += '<path d="M60 150 L240 150 L270 260 L226 340 L74 340 L30 260Z" ' + rim(i, .8) + '/>';
    s += '<path d="M60 160 L2 250 L14 330 L60 300Z M240 160 L298 250 L286 330 L240 300Z" ' + rim(i, .8) + '/>';
    s += '<path d="M108 112 L108 160 L192 160 L192 112 Q150 90 108 112Z" ' + rim(i, .9) + '/>';
    s += '<path d="M112 108 L78 60 L102 116Z M188 108 L222 60 L198 116Z" fill="#0b0b10" stroke="' + a + '" stroke-opacity=".8"/>';
    s += eye(i, 134, 134, 8, 3, 12) + eye(i, 166, 134, 8, 3, -12);
    s += '<path d="M120 150 L180 150" stroke="' + a + '" stroke-width="3" opacity=".8"/>';
    s += '<path d="M150 190 L132 230 L158 260 L136 310M96 210 L120 240 L100 288M206 200 L176 250 L214 290M46 250 L24 290M254 250 L276 292" stroke="' + a + '" stroke-width="3.4" fill="none" stroke-linejoin="round"/>';
    s += '<ellipse cx="150" cy="248" rx="34" ry="44" fill="' + a + '" opacity=".75"/><ellipse cx="150" cy="248" rx="18" ry="26" fill="#ffd9a0"/>';
    s += '<g fill="' + a + '">' + [[40, 120, 3], [74, 60, 2.4], [232, 84, 3], [262, 140, 2.2], [20, 200, 2.6], [282, 210, 2.8], [150, 50, 2.4], [200, 30, 2], [100, 24, 2.2]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; }).join('') + '</g>';
    return wrap(i, s);
  };

  /* 7 The Sunk-Cost Leviathan: serpent rising from black water, anchor on a chain */
  D[7] = function () {
    var i = 7, a = ACC[7], s = '';
    s += glow(i, 150, 220, 180);
    s += '<path d="M40 400 C0 320 100 300 110 240 C122 170 40 160 90 90 C120 50 190 60 196 104" stroke="url(#b7d)" stroke-width="62" fill="none" stroke-linecap="round"/>';
    s += '<path d="M44 392 C4 320 100 296 114 238 C128 170 46 162 94 92" stroke="' + a + '" stroke-opacity=".4" stroke-width="3" fill="none" transform="translate(16 4)"/>';
    s += '<path d="M146 74 L168 28 L184 64 L224 48 L218 90 L262 110 L214 128 L196 150 L170 138Z" ' + rim(i, .9) + '/>';
    s += '<path d="M214 128 L252 122 L214 140Z" fill="#fff" opacity=".8"/><path d="M170 30 L160 8 L186 28Z M146 76 L116 56 L140 92Z" fill="#06060a" stroke="' + a + '" stroke-opacity=".8"/>';
    s += eye(i, 192, 96, 8, 4, 18);
    s += '<path d="M120 160 C150 150 190 170 220 230" stroke="#9aa4aa" stroke-width="4" stroke-dasharray="9 5" fill="none"/>';
    s += '<g transform="translate(220 232)"><path d="M0 0 L0 80" stroke="#8d969c" stroke-width="7"/><path d="M-24 62 C-26 94 22 94 24 62" stroke="#8d969c" stroke-width="7" fill="none"/><path d="M-14 22 h28" stroke="#8d969c" stroke-width="7"/><circle cx="0" cy="-4" r="9" fill="none" stroke="#8d969c" stroke-width="5"/></g>';
    s += '<path d="M0 360 Q40 340 80 360 T160 360 T240 360 T300 358 L300 420 L0 420Z" fill="#05181a" stroke="' + a + '" stroke-opacity=".5"/><path d="M0 384 Q40 368 80 384 T160 384 T240 384 T300 382" stroke="' + a + '" stroke-opacity=".35" fill="none"/>';
    s += '<g fill="none" stroke="' + a + '" stroke-opacity=".7">' + [[60, 330, 6], [90, 300, 4], [250, 336, 5], [270, 300, 3]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; }).join('') + '</g>';
    s += [[40, 270], [260, 380], [30, 350]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="#c9a84a" stroke="#6a5a20"/>'; }).join('');
    return wrap(i, s);
  };

  /* 8 Mediocrity, the Old Self: hooded figure with a cracked-mirror face, afterimages */
  D[8] = function () {
    var i = 8, a = ACC[8], s = '', fig = function (dx, o) {
      return '<g transform="translate(' + dx + ' 0)" opacity="' + o + '"><path d="M150 40 C108 46 94 96 100 132 C74 160 64 270 56 400 L244 400 C236 270 226 160 200 132 C206 96 192 46 150 40Z" ' + rim(i, .7) + '/></g>';
    };
    s += glow(i, 150, 220, 180);
    s += fig(-34, .22) + fig(34, .22) + fig(0, 1);
    s += '<path d="M150 52 C120 58 110 96 114 128 L186 128 C190 96 180 58 150 52Z" fill="#06060a"/>';
    s += '<path d="M122 80 Q150 62 178 80 L172 136 Q150 154 128 136Z" fill="#dfe3ea" stroke="' + a + '" stroke-width="1.6"/>';
    s += '<path d="M150 66 L142 98 L158 112 L146 146M132 84 L150 100 L176 92M128 124 L152 116 L170 134" stroke="#2a2a38" stroke-width="1.6" fill="none"/>';
    s += '<path d="M122 80 Q150 62 178 80 L172 136 L150 100Z" fill="#fff" opacity=".35"/>';
    s += eye(i, 138, 104, 3.4, 2.4, 0) + eye(i, 163, 106, 3.4, 2.4, 0);
    s += '<path d="M100 152 L200 152 L206 214 L94 214Z" fill="#10101a" stroke="' + a + '" stroke-opacity=".5"/><path d="M110 214 L110 260 L190 260 L190 214" fill="#0a0a12" stroke="' + a + '" stroke-opacity=".4"/>';
    s += '<path d="M104 160 C70 210 66 290 74 330 M196 160 C230 210 234 290 226 330" stroke="url(#b8d)" stroke-width="22" fill="none" stroke-linecap="round"/>';
    s += '<path d="M74 330 C70 370 96 372 96 340M226 330 C230 370 204 372 204 340" stroke="' + a + '" stroke-width="3" fill="none"/>';
    s += '<g stroke="#8d8d9a" stroke-width="4" fill="none" stroke-dasharray="7 4"><path d="M66 200 C30 240 40 300 78 340"/><path d="M234 200 C270 240 260 300 222 340"/></g>';
    return wrap(i, s);
  };

  return { ACC: ACC, draw: function (i) { return D[i] ? D[i]() : ''; } };
})();
