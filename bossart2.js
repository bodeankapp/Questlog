/* Original 2D illustrations for the minor bosses and the Echoes (inline SVG, viewBox 300x420).
   BOSSART2.draw(boss) returns an SVG string. Every minor boss has its own design built from its theme. */
var BOSSART2 = (function () {
  var D1 = '#2a2a3c', D2 = '#14141f', INK = '#04040a';

  function hue(h) { return 'hsl(' + h + ',85%,62%)'; }
  function wrap(uid, acc, body) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" role="img" aria-hidden="true"><defs>' +
      '<radialGradient id="' + uid + 'g"><stop offset="0" stop-color="' + acc + '" stop-opacity=".55"/><stop offset="1" stop-color="' + acc + '" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + uid + 'd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46465f"/><stop offset=".55" stop-color="' + D1 + '"/><stop offset="1" stop-color="' + D2 + '"/></linearGradient>' +
      '<linearGradient id="' + uid + 'l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + acc + '" stop-opacity=".95"/><stop offset="1" stop-color="' + acc + '" stop-opacity=".45"/></linearGradient>' +
      '</defs><ellipse cx="150" cy="392" rx="96" ry="12" fill="#000" opacity=".35"/><circle cx="150" cy="230" r="150" fill="url(#' + uid + 'g)" opacity=".7"/>' + body + '</svg>';
  }
  function mk(uid, acc) {
    var K = {};
    K.lit = function (tag, at, extra) { return '<' + tag + ' ' + at + ' fill="url(#' + uid + 'd)" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"' + (extra || '') + '/><' + tag + ' ' + at + ' fill="none" stroke="' + acc + '" stroke-opacity=".28" stroke-width="1.2"/>'; };
    K.path = function (d, extra) { return K.lit('path', 'd="' + d + '"', extra); };
    K.rect = function (x, y, w, h, r) { return K.lit('rect', 'x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '"'); };
    K.ell = function (x, y, rx, ry) { return K.lit('ellipse', 'cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"'); };
    K.glow = function (d, w) { return '<path d="' + d + '" fill="none" stroke="' + acc + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; };
    K.tube = function (d, w) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 4) + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#25253a" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="' + acc + '" stroke-opacity=".3" stroke-width="' + Math.max(1.5, w / 6) + '" stroke-linecap="round" transform="translate(-' + (w / 4) + ',-' + (w / 4) + ')"/>'; };
    K.eye = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 2.2) + '" fill="url(#' + uid + 'g)"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + acc + '"/><circle cx="' + (x - r * .25) + '" cy="' + (y - r * .3) + '" r="' + (r * .42) + '" fill="#fff"/>'; };
    K.slit = function (x, y, w, rot) { return '<g transform="rotate(' + (rot || 0) + ' ' + x + ' ' + y + ')"><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w * 2.4) + '" ry="' + (w * 1.3) + '" fill="' + acc + '" opacity=".28"/><path d="M' + (x - w * 1.6) + ' ' + y + 'Q' + x + ' ' + (y - w * 1.2) + ' ' + (x + w * 1.6) + ' ' + y + 'Q' + x + ' ' + (y + w * .8) + ' ' + (x - w * 1.6) + ' ' + y + 'Z" fill="' + acc + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w * .35) + '" ry="' + (w * .7) + '" fill="#06060c"/></g>'; };
    K.teeth = function (x, y, w, n, h, up) { var s = '<path d="M' + x + ' ' + y + 'L' + (x + w) + ' ' + y + 'L' + (x + w) + ' ' + (y + h * 1.1) + 'L' + x + ' ' + (y + h * 1.1) + 'Z" fill="#05050a"/>', k, tw = w / n; for (k = 0; k < n; k++) s += '<path d="M' + (x + k * tw) + ' ' + y + 'L' + (x + k * tw + tw / 2) + ' ' + (y + h) + 'L' + (x + (k + 1) * tw) + ' ' + y + 'Z" fill="#e9e9f5"/>'; if (up) for (k = 0; k < n; k++) s += '<path d="M' + (x + k * tw) + ' ' + (y + h * 1.1) + 'L' + (x + k * tw + tw / 2) + ' ' + (y + h * .2) + 'L' + (x + (k + 1) * tw) + ' ' + (y + h * 1.1) + 'Z" fill="#e9e9f5"/>'; return s; };
    K.acc = function (tag, at, o) { return '<' + tag + ' ' + at + ' fill="url(#' + uid + 'l)" stroke="' + INK + '" stroke-width="1.6"' + (o ? ' opacity="' + o + '"' : '') + '/>'; };
    K.dots = function (arr, r) { var s = '', k; for (k = 0; k < arr.length; k++) s += '<circle cx="' + arr[k][0] + '" cy="' + arr[k][1] + '" r="' + (arr[k][2] || r || 3) + '" fill="' + acc + '" opacity=".85"/>'; return s; };
    K.horn = function (x, y, dx, dy) { return K.path('M' + x + ' ' + y + 'Q' + (x + dx * .2) + ' ' + (y + dy * .6) + ' ' + (x + dx) + ' ' + (y + dy) + 'Q' + (x + dx * .8) + ' ' + (y + dy * .3) + ' ' + (x + dx * .45) + ' ' + y + 'Z'); };
    K.txt = function (x, y, s, size, col) { return '<text x="' + x + '" y="' + y + '" font-family="system-ui,sans-serif" font-weight="800" font-size="' + size + '" text-anchor="middle" fill="' + (col || acc) + '">' + s + '</text>'; };
    return K;
  }

  /* ---------- the designs ---------- */
  var BASE = [
    /* 0 Sock Drawer Gremlin */ function (K) {
      return K.tube('M120 200Q80 150 100 110Q110 90 90 70', 16) + K.tube('M180 200Q220 140 200 100Q195 80 215 60', 16) + K.tube('M150 195Q150 140 140 110', 14) +
        K.acc('rect', 'x="72" y="62" width="34" height="14" rx="5"', 1) + K.acc('rect', 'x="198" y="52" width="34" height="14" rx="5"', 1) + K.acc('rect', 'x="124" y="102" width="32" height="13" rx="5"', 1) +
        K.rect(70, 190, 160, 130, 12) + K.rect(78, 200, 144, 16, 5) + '<rect x="84" y="206" width="132" height="5" fill="#000" opacity=".6"/>' + K.rect(124, 262, 52, 12, 5) +
        K.eye(112, 240, 8) + K.eye(188, 240, 8) + K.teeth(100, 292, 100, 8, 12) + K.rect(60, 318, 180, 14, 4);
    },
    /* 1 The Unmade Bed */ function (K) {
      return K.rect(40, 290, 220, 40, 6) + K.path('M50 300Q40 220 100 205Q150 190 210 205Q265 225 255 300Z') + K.path('M70 296Q110 250 150 262Q190 270 235 296') +
        K.path('M52 205Q40 160 70 150Q100 150 105 195Z') + K.path('M248 205Q260 160 230 150Q200 150 195 195Z') + K.glow('M70 175Q80 160 92 170', 2) +
        K.eye(120, 248, 9) + K.eye(180, 248, 9) + K.teeth(124, 270, 52, 6, 9) + K.rect(30, 330, 18, 50, 3) + K.rect(252, 330, 18, 50, 3);
    },
    /* 2 Cold Coffee Elemental */ function (K) {
      return K.glow('M110 150Q95 120 118 95Q135 75 118 50', 4) + K.glow('M150 150Q135 115 158 90Q175 68 158 38', 4) + K.glow('M190 150Q178 122 198 100Q212 80 198 60', 3) +
        K.path('M70 170L230 170L215 330Q214 345 198 345L102 345Q86 345 85 330Z') + K.path('M228 200Q282 200 282 250Q282 300 222 300', '') + '<path d="M222 300Q258 292 258 252Q258 222 228 222" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="150" cy="170" rx="80" ry="14" fill="#07070d" stroke="' + INK + '" stroke-width="2"/><ellipse cx="150" cy="172" rx="70" ry="9" fill="' + '#4a2e1c' + '"/>' +
        K.eye(120, 245, 9) + K.eye(180, 245, 9) + '<path d="M118 292Q150 276 182 292" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + K.dots([[100, 210, 3], [200, 215, 2.5], [150, 330, 2]], 3);
    },
    /* 3 Notification Swarm */ function (K) {
      var bell = function (x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-22 14Q-22 -22 0 -26Q22 -22 22 14L30 24L-30 24Z" fill="url(#' + K.u + 'd)" stroke="' + INK + '" stroke-width="2.5"/><circle cx="0" cy="32" r="6" fill="' + K.a + '"/><circle cx="16" cy="-18" r="9" fill="' + K.a + '"/><text x="16" y="-14" font-size="11" font-family="system-ui" font-weight="800" text-anchor="middle" fill="#fff">9</text></g>'; };
      return bell(70, 120, .8) + bell(235, 110, .9) + bell(60, 260, .7) + bell(245, 260, .75) + bell(105, 345, .6) + bell(205, 350, .65) +
        K.path('M70 250Q70 130 150 120Q230 130 230 250L248 290L52 290Z') + K.eye(120, 210, 10) + K.eye(180, 210, 10) + K.teeth(115, 245, 70, 8, 12) + '<circle cx="150" cy="308" r="12" fill="' + K.a + '"/>' + '<circle cx="205" cy="136" r="17" fill="' + K.a + '"/>' + K.txt(205, 143, '99+', 14, '#fff');
    },
    /* 4 The Tab Horde */ function (K) {
      var win = function (x, y, w, h, eyes) { return K.rect(x, y, w, h, 6) + '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="' + (w - 4) + '" height="14" rx="4" fill="url(#' + K.u + 'l)"/>' + (eyes ? K.eye(x + w * .3, y + h * .55, 6) + K.eye(x + w * .7, y + h * .55, 6) : ''); };
      return win(40, 120, 100, 80, false) + win(165, 100, 100, 80, false) + win(25, 250, 90, 70, true) + win(185, 245, 90, 75, true) + win(85, 160, 130, 130, true) +
        K.teeth(110, 262, 80, 8, 11) + '<circle cx="82" cy="170" r="3" fill="#ff5f56"/><circle cx="94" cy="170" r="3" fill="#ffbd2e"/><circle cx="106" cy="170" r="3" fill="#27c93f"/>' + K.dots([[54, 130, 2], [180, 110, 2]], 2) + K.txt(150, 345, '70 TABS', 18);
    },
    /* 5 Skipped Workout Specter */ function (K) {
      return K.path('M90 330Q60 200 100 130Q150 80 200 130Q240 200 210 330Q190 305 170 335Q150 305 130 335Q110 305 90 330Z') + K.eye(125, 190, 10) + K.eye(175, 190, 10) + '<ellipse cx="150" cy="235" rx="14" ry="20" fill="#05050a"/>' +
        K.tube('M215 250Q250 240 262 210', 18) + K.rect(250, 190, 14, 50, 3) + K.rect(238, 200, 10, 30, 3) + K.rect(266, 200, 10, 30, 3) + K.rect(232, 212, 52, 7, 2) +
        K.tube('M85 250Q55 270 50 300', 16) + K.rect(20, 290, 60, 44, 10) + K.glow('M32 305H68M32 318H58', 2.5) + K.dots([[110, 120, 2], [200, 110, 2]], 2);
    },
    /* 6 Snack Imp */ function (K) {
      return K.tube('M200 320Q270 330 262 270Q258 245 240 255', 12) + K.path('M240 255L262 232L246 270Z') + K.horn(115, 120, -30, -50) + K.horn(185, 120, 30, -50) +
        K.ell(150, 215, 62, 80) + K.ell(150, 150, 48, 44) + K.tube('M100 200Q70 240 98 268', 14) + K.tube('M200 200Q230 232 205 262', 14) + K.tube('M122 290L112 340', 16) + K.tube('M178 290L188 340', 16) +
        '<circle cx="150" cy="268" r="36" fill="url(#' + 'L' + ')" />' + K.eye(130, 145, 7) + K.eye(170, 145, 7) + K.teeth(128, 168, 44, 6, 9) +
        '<circle cx="150" cy="272" r="26" fill="' + K.a + '" stroke="' + INK + '" stroke-width="3"/><circle cx="150" cy="272" r="9" fill="#07070d"/>' + K.dots([[135, 262, 2], [165, 262, 2], [150, 252, 2], [160, 286, 2]], 2) + '<circle cx="150" cy="272" r="26" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>';
    },
    /* 7 The Inbox Maw */ function (K) {
      return K.path('M40 160L150 250L260 160L260 330L40 330Z') + K.path('M40 160L150 60L260 160L150 235Z') + K.path('M60 250L240 250L226 316L74 316Z', '') +
        '<path d="M58 258L242 258L228 322L72 322Z" fill="#05050a"/>' + K.teeth(74, 258, 152, 11, 22, true) + K.eye(112, 168, 9) + K.eye(188, 168, 9) +
        '<rect x="95" y="100" width="110" height="64" rx="4" fill="#e9e9f5" stroke="' + INK + '" stroke-width="2" transform="rotate(-6 150 130)"/>' + K.glow('M110 120H190M110 132H175M110 144H182', 3) +
        '<circle cx="250" cy="106" r="22" fill="' + K.a + '"/>' + K.txt(250, 114, '9999', 13, '#fff');
    },
    /* 8 Excuse Fox */ function (K) {
      var bub = function (x, y, w, t) { return '<path d="M' + x + ' ' + y + 'h' + w + 'a10 10 0 0 1 10 10v18a10 10 0 0 1-10 10h-' + (w - 14) + 'l-10 12v-12h-' + 4 + 'a10 10 0 0 1-10-10v-18a10 10 0 0 1 10-10z" fill="url(#' + K.u + 'd)" stroke="' + INK + '" stroke-width="2"/>' + K.txt(x + w / 2 + 4, y + 26, t, 12, K.a); };
      return bub(26, 70, 80, 'BUT...') + bub(190, 56, 84, 'LATER') + K.tube('M215 330Q290 330 280 260Q272 230 250 244', 26) + K.path('M250 244Q280 232 276 262Q262 252 250 244Z') +
        K.path('M85 150L105 78L140 120Z') + K.path('M215 150L195 78L160 120Z') + K.path('M70 190Q70 120 150 118Q230 120 230 190Q230 235 150 275Q70 235 70 190Z') + K.path('M108 215Q150 250 192 215Q175 262 150 275Q125 262 108 215Z') +
        K.slit(120, 180, 8, -10) + K.slit(180, 180, 8, 10) + '<ellipse cx="150" cy="248" rx="9" ry="6" fill="#05050a"/>' + K.path('M100 290Q150 275 200 290L215 395L85 395Z') + K.glow('M118 330L140 385M182 330L160 385', 2.5);
    },
    /* 9 Clutter Colossus */ function (K) {
      return K.rect(95, 300, 110, 80, 4) + K.rect(40, 330, 70, 50, 4) + K.rect(195, 320, 70, 60, 4) + K.rect(70, 230, 160, 80, 4) + K.rect(112, 150, 76, 90, 4) + K.rect(125, 80, 50, 70, 4) +
        K.rect(18, 200, 60, 40, 4) + K.rect(222, 190, 62, 46, 4) + K.tube('M82 250Q50 250 48 235', 16) + K.tube('M218 250Q250 245 252 232', 16) +
        K.eye(140, 108, 7) + K.eye(162, 108, 7) + K.teeth(136, 126, 28, 5, 8) + K.eye(120, 190, 7) + K.eye(180, 190, 7) + K.glow('M70 240H230M60 270H240M112 175H188', 2) + K.dots([[100, 310, 2], [160, 345, 2], [230, 340, 2]], 2) + K.glow('M104 304L126 380', 2);
    },
    /* 10 The Late Fee */ function (K) {
      return K.path('M70 90L230 90L230 330L206 312L182 332L158 312L134 332L110 312L70 332Z') + K.glow('M96 120H204M96 146H190M96 172H204M96 198H170', 3) + K.rect(96, 220, 108, 40, 6) +
        K.txt(150, 250, '$ DUE', 22, '#fff') + '<circle cx="150" cy="300" r="14" fill="' + K.a + '"/>' + K.eye(120, 120, 0.01) +
        '<circle cx="230" cy="90" r="50" fill="url(#' + K.u + 'd)" stroke="' + INK + '" stroke-width="3"/><circle cx="230" cy="90" r="40" fill="#0a0a12"/><path d="M230 90V62M230 90L250 100" stroke="' + K.a + '" stroke-width="4" stroke-linecap="round"/>' +
        K.eye(120, 275, 7) + K.eye(180, 275, 7) + K.teeth(124, 290, 52, 8, 10);
    },
    /* 11 Streak Breaker */ function (K) {
      var link = function (x, y, r, w) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><rect x="-26" y="-14" width="52" height="28" rx="14" fill="none" stroke="' + INK + '" stroke-width="' + (w + 4) + '"/><rect x="-26" y="-14" width="52" height="28" rx="14" fill="none" stroke="#2b2b42" stroke-width="' + w + '"/><rect x="-26" y="-14" width="52" height="28" rx="14" fill="none" stroke="' + K.a + '" stroke-opacity=".35" stroke-width="2"/></g>'; };
      return link(80, 340, -10, 9) + link(110, 300, 70, 9) + link(100, 255, 10, 9) + K.glow('M118 250L134 222L120 200L146 176', 3) + link(210, 150, 20, 9) + link(220, 110, 85, 9) + link(205, 70, 5, 9) +
        K.path('M120 200Q100 110 150 105Q200 110 180 200Q180 150 150 150Q120 150 120 200Z') + K.eye(135, 130, 7) + K.eye(165, 130, 7) + K.dots([[146, 176, 4], [120, 200, 4], [134, 222, 3]], 3);
    },
    /* 12 Midnight Scroller */ function (K) {
      return '<circle cx="225" cy="85" r="44" fill="' + K.a + '" opacity=".9"/><circle cx="245" cy="72" r="40" fill="#0b0b15"/>' + K.dots([[60, 70, 2], [100, 110, 2], [40, 160, 2.5], [250, 150, 2]], 2) +
        K.rect(80, 130, 140, 240, 22) + '<rect x="90" y="150" width="120" height="196" rx="12" fill="#06060d"/>' + '<rect x="96" y="156" width="108" height="184" rx="8" fill="' + K.a + '" opacity=".16"/>' +
        K.eye(125, 215, 11) + K.eye(175, 215, 11) + K.teeth(118, 262, 64, 8, 12) + K.glow('M105 300H195M105 316H170', 3) + K.tube('M82 250Q40 250 38 290', 14) + K.tube('M218 250Q262 250 264 290', 14) + K.dots([[108, 175, 3], [192, 175, 3]], 3);
    },
    /* 13 The Sunday Dread */ function (K) {
      return K.rect(70, 170, 160, 190, 10) + '<rect x="70" y="170" width="160" height="42" rx="10" fill="url(#' + 'x' + ')"/>' + K.acc('rect', 'x="70" y="170" width="160" height="40" rx="10"', 1) + K.txt(150, 199, 'SUN', 22, '#07070d') + K.txt(150, 300, '18', 80, '#cfcfe0') +
        K.eye(112, 240, 7) + K.eye(188, 240, 7) + '<path d="M60 150Q30 100 80 90Q90 50 140 70Q170 30 215 70Q270 70 255 125Q282 150 240 165Z" fill="url(#' + 'U' + ')" stroke="' + INK + '" stroke-width="2.5"/>' +
        K.glow('M130 150L120 190L140 186L128 220', 3) + K.glow('M190 150L180 176L196 172', 2.5) + K.teeth(124, 330, 52, 6, 10);
    },
    /* 14 Comparison Crow */ function (K) {
      var bub = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + K.u + 'd)" stroke="' + INK + '" stroke-width="2"/><path d="M' + (x - r * .5) + ' ' + y + 'L' + (x - r * .1) + ' ' + (y + r * .4) + 'L' + (x + r * .5) + ' ' + (y - r * .35) + '" fill="none" stroke="' + K.a + '" stroke-width="3" stroke-linecap="round"/>'; };
      return bub(52, 110, 24) + bub(250, 90, 20) + bub(36, 230, 18) + bub(266, 220, 24) + K.path('M80 320Q60 220 120 180Q150 150 180 175Q250 190 238 270Q230 330 180 348L160 392L140 348Q100 345 80 320Z') +
        K.path('M45 250Q30 200 70 190L96 260Z') + K.path('M120 180Q112 120 152 108Q192 112 188 168Z') + K.path('M186 130L246 144L188 160Z') +
        K.eye(150, 138, 7) + K.eye(130, 154, 4) + K.eye(170, 156, 4) + K.eye(120, 230, 4) + K.eye(160, 250, 4) + K.eye(200, 235, 4) + K.glow('M122 130L108 118M178 128L194 112', 2.5);
    },
    /* 15 The Half-Finished Draft */ function (K) {
      return K.rect(60, 110, 130, 190, 6) + '<g transform="rotate(8 150 230)">' + K.rect(84, 80, 130, 200, 6) + '</g>' + '<g transform="rotate(-6 150 240)">' + K.rect(88, 130, 130, 210, 6) + K.glow('M108 160H198M108 182H180M108 204H190M108 226H150', 3) + '</g>' +
        '<path d="M150 250l30-28 34 8-4 40-36 10z" fill="#05050a"/>' + K.eye(135, 290, 8) + K.eye(176, 290, 8) + K.teeth(138, 310, 38, 6, 9) + K.glow('M104 260q20-16 40 0t40 0', 3) +
        K.tube('M215 340Q270 300 262 232', 8) + K.path('M262 232L275 190L284 236Z') + '<path d="M234 330q-30 10-40 30" stroke="' + K.a + '" stroke-width="3" fill="none"/>';
    },
    /* 16 Mirror Doubter */ function (K) {
      return '<ellipse cx="150" cy="210" rx="94" ry="150" fill="url(#' + 'U' + ')"/>' + K.ell(150, 210, 94, 150) + '<ellipse cx="150" cy="210" rx="78" ry="134" fill="#0c0c18" stroke="' + K.a + '" stroke-opacity=".5" stroke-width="2"/>' +
        '<ellipse cx="150" cy="210" rx="78" ry="134" fill="url(#' + 'U' + 'g)" opacity=".35"/>' + K.glow('M150 90L136 150L170 190L140 250L166 320', 3) + K.glow('M136 150L96 170M170 190L214 200M140 250L98 280', 2) +
        K.txt(150, 215, '?', 78, K.a) + K.slit(115, 160, 8, -8) + K.slit(185, 160, 8, 8) + K.rect(130, 352, 40, 36, 6) + K.rect(100, 384, 100, 12, 4);
    },
    /* 17 Resolution Reaper */ function (K) {
      return K.tube('M235 80L215 350', 10) + K.path('M232 84Q285 70 270 135Q250 110 226 112Z') + K.path('M80 340Q60 200 110 130Q150 90 190 130Q240 200 220 340Q190 320 150 345Q110 320 80 340Z') +
        '<path d="M112 140Q150 100 188 140Q196 190 150 200Q104 190 112 140Z" fill="#05050a"/>' + K.eye(133, 160, 7) + K.eye(167, 160, 7) + K.rect(108, 235, 64, 56, 5) + '<rect x="108" y="235" width="64" height="16" rx="5" fill="url(#' + 'x' + ')"/>' + K.acc('rect', 'x="108" y="235" width="64" height="16" rx="5"', 1) + K.txt(140, 281, 'JAN 1', 14, '#cfcfe0') + K.tube('M112 270Q100 250 112 236', 10);
    },
    /* 18 Analysis Paralysis */ function (K) {
      return K.tube('M150 140V330', 10) + K.tube('M60 130H240', 8) + K.path('M30 130Q60 190 90 130Z') + K.path('M210 130Q240 190 270 130Z') + K.rect(110, 330, 80, 16, 4) + K.rect(100, 346, 100, 14, 4) +
        K.ell(150, 110, 44, 46) + K.slit(134, 102, 7, 0) + K.slit(166, 102, 7, 0) + '<g stroke="' + K.a + '" stroke-width="3" fill="none"><path d="M60 258c0-26 40-26 40 0s-40 26-40 0M105 258c0-18 28-18 28 0"/><path d="M200 258c0-26 40-26 40 0s-40 26-40 0M168 258c0-18 28-18 28 0"/></g>' +
        K.tube('M150 190Q100 210 70 250', 9) + K.tube('M150 190Q200 210 230 250', 9) + K.tube('M150 200Q110 240 120 290', 9) + K.tube('M150 200Q190 240 180 290', 9) + K.dots([[60, 100, 3], [240, 100, 3], [150, 50, 3]], 3);
    },
    /* 19 The Habit Loop */ function (K) {
      var arr = function (r, a0, a1) { var x0 = 150 + r * Math.cos(a0), y0 = 215 + r * Math.sin(a0), x1 = 150 + r * Math.cos(a1), y1 = 215 + r * Math.sin(a1); return '<path d="M' + x0 + ' ' + y0 + 'A' + r + ' ' + r + ' 0 0 1 ' + x1 + ' ' + y1 + '" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M' + x0 + ' ' + y0 + 'A' + r + ' ' + r + ' 0 0 1 ' + x1 + ' ' + y1 + '" fill="none" stroke="#2a2a40" stroke-width="24" stroke-linecap="round"/><path d="M' + x0 + ' ' + y0 + 'A' + r + ' ' + r + ' 0 0 1 ' + x1 + ' ' + y1 + '" fill="none" stroke="' + K.a + '" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>'; };
      var tri = function (a, col) { var x = 150 + 110 * Math.cos(a), y = 215 + 110 * Math.sin(a), d = a + Math.PI / 2; return '<path d="M' + (x + 24 * Math.cos(d)) + ' ' + (y + 24 * Math.sin(d)) + 'L' + (x - 24 * Math.cos(d)) + ' ' + (y - 24 * Math.sin(d)) + 'L' + (x + 26 * Math.cos(a)) + ' ' + (y + 26 * Math.sin(a)) + 'Z" fill="' + K.a + '" stroke="' + INK + '" stroke-width="2"/>'; };
      return arr(110, -1.2, 0.8) + arr(110, 1.1, 3.0) + arr(110, 3.3, 5.0) + tri(0.9, 1) + tri(3.1, 1) + tri(5.1, 1) +
        K.ell(150, 215, 54, 58) + K.eye(130, 205, 8) + K.eye(170, 205, 8) + '<path d="M128 240Q150 256 172 240" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + K.txt(150, 100, 'CUE', 14) + K.txt(250, 280, 'DO', 14) + K.txt(52, 280, 'PAY', 14);
    },
    /* 20 Overcommitment Octopus */ function (K) {
      var clock = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="#0b0b15" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="16" fill="none" stroke="' + K.a + '" stroke-width="2"/><path d="M' + x + ' ' + y + 'V' + (y - 11) + 'M' + x + ' ' + y + 'L' + (x + 8) + ' ' + (y + 4) + '" stroke="' + K.a + '" stroke-width="3" stroke-linecap="round"/>'; };
      return K.tube('M110 240Q50 250 44 310Q40 350 70 350', 16) + K.tube('M130 250Q90 310 100 360', 16) + K.tube('M170 250Q210 310 200 360', 16) + K.tube('M190 240Q250 250 256 310Q260 350 230 350', 16) +
        K.tube('M118 200Q60 190 50 130', 14) + K.tube('M182 200Q240 190 250 130', 14) + clock(50, 120) + clock(250, 120) + clock(70, 350) + clock(230, 350) + clock(100, 372) + clock(200, 372) +
        K.ell(150, 170, 70, 80) + K.eye(124, 175, 10) + K.eye(176, 175, 10) + K.teeth(126, 205, 48, 6, 10) + K.glow('M104 124Q150 100 196 124', 3);
    },
    /* 21 The People Pleaser */ function (K) {
      var hand = function (x, y, r) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M-14 20L-14 -6Q-14 -20 -6 -20Q2 -20 2 -6L2 -26Q2 -36 10 -34Q16 -32 16 -22L16 20Q16 40 -2 40Q-14 40 -14 20Z" fill="url(#' + K.u + 'd)" stroke="' + INK + '" stroke-width="2.5"/></g>'; };
      return hand(48, 150, -20) + hand(252, 150, 20) + hand(36, 250, -35) + hand(264, 250, 35) + hand(70, 330, -10) + hand(230, 330, 10) +
        K.path('M70 200Q70 110 150 100Q230 110 230 200Q230 290 150 330Q70 290 70 200Z') + K.eye(118, 180, 9) + K.eye(182, 180, 9) + '<path d="M100 235Q150 290 200 235" fill="#05050a" stroke="' + INK + '" stroke-width="3"/>' + K.teeth(108, 240, 84, 12, 12) +
        K.glow('M96 150Q118 138 138 150M162 150Q182 138 204 150', 3) + K.dots([[85, 215, 5], [215, 215, 5]], 5);
    },
    /* 22 Impostor Mask */ function (K) {
      return K.path('M60 190Q60 110 130 100Q190 96 210 150Q250 190 230 270Q205 335 140 340Q70 335 60 190Z') + '<path d="M150 100Q215 130 215 215Q210 300 140 340Q250 330 262 235Q270 150 205 112Z" fill="url(#' + 'U' + ')" opacity=".25"/>' +
        K.slit(108, 195, 9, 0) + '<path d="M96 175Q108 160 124 172" fill="none" stroke="' + K.a + '" stroke-width="3"/>' + '<path d="M172 190h30M187 175v30" stroke="' + K.a + '" stroke-width="5" stroke-linecap="round"/>' +
        K.glow('M92 270Q130 300 170 268', 4) + '<path d="M175 100Q210 160 190 220Q250 205 262 140Q240 95 175 100Z" fill="url(#' + 'U' + 'l)" stroke="' + INK + '" stroke-width="2"/>' + K.txt(150, 385, 'WHO ARE YOU?', 16) + K.horn(110, 108, -22, -40) + K.dots([[70, 230, 3], [225, 270, 3]], 3);
    },
    /* 23 Shiny Object Magpie */ function (K) {
      return '<path d="M205 330L250 380L200 372L160 392Z" fill="' + K.a + '" opacity=".25"/>' + K.path('M85 330Q60 230 110 180Q150 150 190 175Q240 190 232 260Q222 320 170 345L160 392L142 348Q108 345 85 330Z') + K.path('M60 235Q35 200 62 170L108 235Z') + K.path('M60 250L20 290L70 285Z') +
        K.path('M112 180Q104 126 148 114Q192 120 188 172Z') + K.path('M184 138L250 150L186 162Z') + K.eye(150, 146, 8) + K.glow('M200 210Q222 240 208 270', 3) +
        '<path d="M232 290l18-24 18 24-18 36z" fill="' + K.a + '" stroke="' + INK + '" stroke-width="2.5"/><path d="M232 290h36M243 290l7 36M257 290l-7 36" stroke="#fff" stroke-opacity=".5" stroke-width="1.5" fill="none"/>' + K.dots([[250, 240, 3], [280, 270, 2], [220, 250, 2]], 2) + K.eye(124, 240, 4) + K.eye(160, 262, 4);
    },
    /* 24 The Old Grudge */ function (K) {
      return K.tube('M150 360V260', 34) + K.path('M60 260L90 200L210 200L240 260Z') + K.path('M70 200Q40 130 100 120L100 200Z') + K.path('M30 120L100 100L100 130L40 150Z') +
        K.path('M70 160L230 160L222 200L78 200Z') + K.path('M100 130L210 120Q250 150 222 200L100 200Z') + '<path d="M118 160Q170 120 215 160" fill="none" stroke="' + K.a + '" stroke-opacity=".4" stroke-width="2"/>' +
        K.eye(140, 175, 7) + K.eye(184, 175, 7) + K.teeth(138, 190, 56, 7, 9) + '<path d="M96 262L92 340M150 262V330M204 262L208 340" stroke="' + K.a + '" stroke-opacity=".4" stroke-width="2"/>' + K.dots([[130, 100, 2], [200, 90, 2]], 2) + K.txt(150, 390, '2019', 16);
    },
    /* 25 Rumination Wheel */ function (K) {
      var sp = '', k, a; for (k = 0; k < 8; k++) { a = k * Math.PI / 4; sp += '<path d="M150 215L' + (150 + 104 * Math.cos(a)) + ' ' + (215 + 104 * Math.sin(a)) + '" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M150 215L' + (150 + 104 * Math.cos(a)) + ' ' + (215 + 104 * Math.sin(a)) + '" stroke="#2a2a40" stroke-width="8" stroke-linecap="round"/>'; }
      return '<circle cx="150" cy="215" r="118" fill="none" stroke="' + INK + '" stroke-width="22"/><circle cx="150" cy="215" r="118" fill="none" stroke="#2a2a40" stroke-width="16"/><circle cx="150" cy="215" r="118" fill="none" stroke="' + K.a + '" stroke-opacity=".5" stroke-width="2" stroke-dasharray="8 10"/>' + sp +
        K.ell(150, 215, 46, 50) + K.eye(132, 208, 8) + K.eye(168, 208, 8) + '<path d="M130 238Q150 228 170 238" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' + '<path d="M252 130A116 116 0 0 1 262 170" fill="none" stroke="' + K.a + '" stroke-width="4" marker-end="none"/><path d="M270 176l-18 4 6-18z" fill="' + K.a + '"/>' +
        K.rect(110, 350, 80, 30, 6);
    },
    /* 26 The Last Straw */ function (K) {
      var s = '', k; for (k = 0; k < 14; k++) s += '<path d="M' + (82 + k * 9) + ' 330L' + (96 + k * 7) + ' 120" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M' + (82 + k * 9) + ' 330L' + (96 + k * 7) + ' 120" stroke="' + (k % 2 ? '#3a3a52' : '#4b4b66') + '" stroke-width="6" stroke-linecap="round"/>';
      return K.path('M40 340Q50 250 150 215Q250 250 260 340Z') + s + K.tube('M60 330Q150 300 240 330', 12) + K.eye(128, 270, 9) + K.eye(172, 270, 9) + K.teeth(130, 296, 40, 6, 9) +
        '<path d="M148 70L156 20L162 74L220 160L206 166L152 92L96 166L84 156Z" fill="' + K.a + '" stroke="' + INK + '" stroke-width="2.5"/>' + K.glow('M138 230L150 210L162 232', 3) + K.dots([[110, 150, 2], [200, 140, 2]], 2);
    }
  ];

  /* Beyond minors: ghostly versions of everyday troubles */
  var BEYOND = [
    /* 0 Missed Call */ function (K) {
      return K.path('M92 250Q60 180 100 150L132 170L150 214L124 232Q140 262 172 272L192 244L228 258L240 296Q222 344 160 338Q112 318 92 250Z') + K.glow('M200 110Q246 130 250 178M196 80Q268 108 274 190M204 140Q230 154 232 178', 4) +
        K.eye(150, 130, 8) + '<circle cx="150" cy="130" r="40" fill="none" stroke="' + K.a + '" stroke-opacity=".3" stroke-width="2"/>' + K.txt(150, 392, 'MISSED', 18) + K.dots([[60, 300, 3], [250, 320, 3]], 3);
    },
    /* 1 Unsent Draft */ function (K) {
      return K.path('M50 150L150 90L250 150L250 330L50 330Z') + K.path('M50 150L150 240L250 150L250 330L50 330Z') + K.path('M50 330L150 240L250 330Z') + '<circle cx="150" cy="200" r="30" fill="' + K.a + '" stroke="' + INK + '" stroke-width="3"/>' + K.txt(150, 210, 'X', 28, '#07070d') +
        K.eye(100, 268, 8) + K.eye(200, 268, 8) + K.glow('M100 110L130 60L170 64', 3) + K.dots([[90, 80, 2], [210, 90, 2]], 2);
    },
    /* 2 Old Excuse */ function (K) {
      return K.path('M85 150L105 78L140 120Z') + K.path('M215 150L195 78L160 120Z') + K.path('M70 190Q70 120 150 118Q230 120 230 190Q230 235 150 275L150 400L100 380Q60 330 70 190Z') + K.slit(120, 180, 8, -10) + K.slit(180, 180, 8, 10) +
        '<path d="M70 300Q130 330 150 400L100 395Z" fill="url(#' + 'x' + ')" opacity="0"/>' + K.glow('M215 170Q250 120 215 90', 3) + K.txt(52, 60, 'BUT', 15) + K.txt(250, 70, 'WELL', 15) + K.txt(40, 330, 'LATER', 15);
    },
    /* 3 Dropped Streak */ function (K) {
      return K.path('M150 60Q220 140 200 200Q250 180 240 260Q230 340 150 350Q70 340 60 260Q50 180 100 200Q80 140 150 60Z') + '<path d="M150 150Q190 210 168 252Q198 244 190 290Q180 326 150 326Q120 326 110 290Q104 244 132 252Q110 210 150 150Z" fill="' + K.a + '" opacity=".55"/>' +
        K.glow('M120 200L142 238L120 270L150 308', 3) + K.eye(130, 255, 6) + K.eye(170, 255, 6) + K.dots([[80, 120, 3], [225, 110, 2], [250, 170, 2]], 3) + K.txt(150, 385, '0 DAYS', 18);
    },
    /* 4 Heavy Inbox */ function (K) {
      return K.path('M20 340L110 160L150 220L196 120L290 340Z') + K.path('M60 340L120 220L150 262L196 180L250 340Z') + '<rect x="100" y="100" width="100" height="64" rx="4" fill="#e9e9f5" stroke="' + INK + '" stroke-width="2" transform="rotate(8 150 130)"/>' + K.glow('M116 120H184M116 134H170', 3) +
        K.eye(120, 270, 9) + K.eye(180, 270, 9) + K.teeth(124, 296, 52, 8, 10) + K.dots([[60, 300, 3], [240, 300, 3], [150, 330, 3]], 3) + K.txt(150, 395, '48,213', 16);
    },
    /* 5 Comparison */ function (K) {
      var s = '', k, p = [[70, 150], [230, 140], [50, 240], [250, 250], [110, 90], [200, 80], [150, 330]]; for (k = 0; k < p.length; k++) s += K.eye(p[k][0], p[k][1], 7);
      return K.path('M50 340Q30 220 100 150Q150 90 200 150Q270 220 250 340Q200 310 150 345Q100 310 50 340Z') + s + K.eye(150, 215, 14) + '<ellipse cx="150" cy="215" rx="36" ry="24" fill="none" stroke="' + K.a + '" stroke-opacity=".4" stroke-width="2"/>';
    },
    /* 6 Late Night */ function (K) {
      return '<circle cx="150" cy="190" r="110" fill="url(#' + 'x' + ')" opacity="0"/>' + K.ell(150, 190, 100, 100) + '<circle cx="150" cy="190" r="84" fill="#0a0a14" stroke="' + K.a + '" stroke-width="3"/>' + '<path d="M150 190V126M150 190L190 214" stroke="' + K.a + '" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="190" r="8" fill="' + K.a + '"/>' +
        '<path d="M232 90Q270 110 262 156Q276 124 244 90Z" fill="' + K.a + '"/><circle cx="262" cy="70" r="26" fill="' + K.a + '" opacity=".85"/><circle cx="274" cy="62" r="24" fill="#0b0b15"/>' + K.tube('M80 270Q60 330 40 345', 14) + K.tube('M220 270Q240 330 260 345', 14) + K.txt(150, 262, '2 AM', 20) + K.eye(122, 160, 4) + K.eye(178, 160, 4) + K.dots([[90, 90, 2], [210, 70, 2]], 2);
    },
    /* 7 Safe Choice */ function (K) {
      return K.rect(70, 70, 160, 290, 10) + K.rect(86, 86, 128, 258, 6) + '<rect x="96" y="96" width="108" height="238" rx="4" fill="#07070d"/>' + K.glow('M96 96V334M204 96V334', 2) +
        K.rect(122, 210, 56, 52, 8) + '<path d="M132 210V190Q150 168 168 190V210" fill="none" stroke="' + INK + '" stroke-width="12" stroke-linecap="round"/><path d="M132 210V190Q150 168 168 190V210" fill="none" stroke="#3a3a52" stroke-width="7" stroke-linecap="round"/>' + '<circle cx="150" cy="232" r="7" fill="' + K.a + '"/>' +
        K.eye(120, 150, 8) + K.eye(180, 150, 8) + K.teeth(122, 290, 56, 8, 10) + K.dots([[190, 245, 4]], 4) + K.txt(150, 395, 'SAFE', 16);
    },
    /* 8 Quiet Quit */ function (K) {
      return K.rect(90, 190, 120, 24, 6) + K.path('M100 214L84 332L102 332L114 214Z') + K.path('M200 214L216 332L198 332L186 214Z') + K.path('M110 190L100 100Q150 80 200 100L190 190Z') + K.rect(80, 318, 140, 14, 4) +
        '<path d="M126 322L110 392M174 322L190 392" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M126 322L110 392M174 322L190 392" stroke="#2a2a40" stroke-width="6" stroke-linecap="round"/>' + K.glow('M118 150H182M122 130H178', 2) +
        '<path d="M70 70Q100 20 150 60Q200 20 230 70" fill="none" stroke="' + K.a + '" stroke-width="3" stroke-dasharray="3 7"/>' + K.eye(150, 250, 10) + K.dots([[70, 150, 3], [230, 150, 3]], 3);
    },
    /* 9 Last Doubt */ function (K) {
      return '<circle cx="150" cy="240" r="120" fill="url(#' + 'x' + ')" opacity="0"/><circle cx="150" cy="215" r="52" fill="' + K.a + '" opacity=".25"/>' + K.ell(150, 215, 36, 40) + K.eye(138, 208, 6) + K.eye(162, 208, 6) + '<path d="M138 232Q150 226 162 232" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
        K.glow('M60 150Q100 120 118 180M240 150Q200 120 182 180M54 280Q100 300 114 250M246 280Q200 300 186 250', 3) + K.txt(150, 80, '?', 60) + K.dots([[90, 90, 2], [210, 100, 2], [60, 220, 2.5], [240, 230, 2.5]], 2) + K.txt(150, 380, 'are you sure?', 16, '#cfcfe0');
    }
  ];

  /* Echoes: the big bosses, drawn as ghost images that flicker out of the void */
  function echo(art, uid, acc) {
    var inner = (typeof BOSSART !== 'undefined' && BOSSART.draw) ? BOSSART.draw(art).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '') : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 420" role="img" aria-hidden="true"><defs>' +
      '<filter id="' + uid + 'a"><feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.9  0 0 0 0 1  0 0 0 0.9 0"/></filter>' +
      '<filter id="' + uid + 'b"><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.2  0 0 0 0 0.8  0 0 0 0.9 0"/></filter>' +
      '<filter id="' + uid + 'c"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope=".5" intercept=".02"/><feFuncG type="linear" slope=".5" intercept=".02"/><feFuncB type="linear" slope=".7" intercept=".1"/></feComponentTransfer></filter>' +
      '<radialGradient id="' + uid + 'h"><stop offset=".6" stop-color="' + acc + '" stop-opacity="0"/><stop offset="1" stop-color="' + acc + '" stop-opacity=".55"/></radialGradient></defs>' +
      '<circle cx="150" cy="215" r="170" fill="url(#' + uid + 'h)"/><circle cx="150" cy="215" r="150" fill="none" stroke="' + acc + '" stroke-width="2" stroke-dasharray="4 9" opacity=".7"/>' +
      '<g filter="url(#' + uid + 'a)" transform="translate(-9 0)" opacity=".55">' + inner + '</g><g filter="url(#' + uid + 'b)" transform="translate(9 0)" opacity=".55">' + inner + '</g><g filter="url(#' + uid + 'c)">' + inner + '</g>' +
      '<g fill="' + acc + '" opacity=".8"><rect x="0" y="120" width="140" height="5"/><rect x="170" y="210" width="130" height="4"/><rect x="40" y="300" width="120" height="6"/><rect x="190" y="70" width="110" height="3"/></g>' +
      '<path d="M150 6L158 34L186 40L158 46L150 74L142 46L114 40L142 34Z" fill="' + acc + '"/></svg>';
  }

  function draw(b, idx) {
    var h = (b.hue != null ? b.hue : 0), acc, uid = 'q' + (idx || 0) + 'x', K, fn;
    if (b.tier === 'echo') { acc = hue(280 + (b.art || 0) * 8); return echo(b.art || 0, uid, acc); }
    acc = hue(((b.minorIx || 0) * 47 + 18) % 360);
    K = mk(uid, acc); K.u = uid; K.a = acc;
    fn = b.beyond ? BEYOND[b.minorIx % BEYOND.length] : BASE[b.minorIx % BASE.length];
    var svg = wrap(uid, acc, fn(K));
    return svg.replace(/url\(#x\)/g, 'url(#' + uid + 'l)').replace(/url\(#U\)/g, 'url(#' + uid + 'l)').replace(/url\(#Ug\)/g, 'url(#' + uid + 'g)').replace(/url\(#Ul\)/g, 'url(#' + uid + 'l)').replace(/url\(#L\)/g, 'url(#' + uid + 'l)');
  }
  return { draw: draw, count: BASE.length + BEYOND.length };
})();
