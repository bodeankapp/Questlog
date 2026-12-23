/* Dungeon visuals: the floating tower with a travelling light, and per-dungeon arena backdrops. */
var DUNGEON = (function () {
  var CX = 150, TIERS = 8;
  function tierW(t) { return 112 - t * 12; }
  function tierB(t) { return 336 - t * 34; }
  function wAt(y) {
    if (y >= 336) return 112;
    if (y <= 68) return Math.max(4, (y - 22) / 46 * 14);
    return tierW(Math.min(TIERS - 1, Math.floor((336 - y) / 34)));
  }
  /* position of the light after k bosses are beaten (0 = dock, 9 = summit). Zig-zags across the face. */
  function node(k) {
    var y = 350 - k * (310 / 9), x = CX;
    if (k > 0 && k < 9) x = CX + (k % 2 ? -1 : 1) * wAt(y) * (0.5 + (k % 3) * 0.08);
    return { x: +x.toFixed(1), y: +y.toFixed(1) };
  }
  function curve(pts) {
    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + (p1.x + (p2.x - p0.x) / 6).toFixed(1) + ' ' + (p1.y + (p2.y - p0.y) / 6).toFixed(1) + ' ' + (p2.x - (p3.x - p1.x) / 6).toFixed(1) + ' ' + (p2.y - (p3.y - p1.y) / 6).toFixed(1) + ' ' + p2.x + ' ' + p2.y;
    }
    return d;
  }
  function cloud(x, y, s, o) {
    return '<g opacity="' + o + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="0" rx="46" ry="13" fill="#fff"/><ellipse cx="-22" cy="-8" rx="24" ry="14" fill="#fff"/><ellipse cx="14" cy="-12" rx="28" ry="16" fill="#fff"/><ellipse cx="34" cy="-3" rx="20" ry="10" fill="#e6f1ff"/></g>';
  }

  /* opts: {done: bosses beaten (0-9), from: position index to start the light animation at, crop: visible height} */
  function tower(opts) {
    var done = Math.max(0, Math.min(9, opts.done | 0)), from = opts.from == null ? done : Math.max(0, Math.min(9, opts.from | 0)), s = '', i, t;
    s += '<defs><linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12337f"/><stop offset=".55" stop-color="#3f7ad0"/><stop offset="1" stop-color="#cfe8ff"/></linearGradient>' +
      '<linearGradient id="tbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a1c2a"/><stop offset=".45" stop-color="#3b4058"/><stop offset=".62" stop-color="#232638"/><stop offset="1" stop-color="#0d0e17"/></linearGradient>' +
      '<linearGradient id="trock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4c5c"/><stop offset="1" stop-color="#14151f"/></linearGradient>' +
      '<linearGradient id="tray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".0"/><stop offset="1" stop-color="#ffe9a8" stop-opacity=".38"/></linearGradient>' +
      '<radialGradient id="tsun" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="tshd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7aa8ff" stop-opacity=".16"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="tcry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeaff"/><stop offset="1" stop-color="#3a7ad0"/></linearGradient>' +
      '<radialGradient id="tlight"><stop offset="0" stop-color="#fffbe0" stop-opacity="1"/><stop offset=".25" stop-color="#ffd86a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>';
    s += '<rect width="300" height="440" fill="url(#tsky)"/><ellipse cx="150" cy="150" rx="190" ry="210" fill="url(#tsun)"/>';
    /* god rays from the summit */
    s += '<g fill="url(#tray)" opacity=".55">' + [[-70, 30], [-34, 18], [30, 18], [64, 30], [104, 46]].map(function (r) { return '<path d="M150 24 L' + (150 + r[0] * 5.6) + ' 440 L' + (150 + (r[0] + r[1]) * 5.6) + ' 440Z"/>'; }).join('') + '</g>';
    s += '<g fill="#fff" opacity=".75">' + [[30, 30, 1.2], [250, 22, 1.4], [200, 58, 1], [70, 80, 1.1], [270, 110, 1], [20, 140, 1.2], [110, 16, .9], [180, 30, 1.2], [40, 88, .8], [286, 60, 1]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; }).join('') + '</g>';
    s += '<circle cx="46" cy="52" r="15" fill="#f4f1de" opacity=".9"/><circle cx="41" cy="48" r="13" fill="#12337f" opacity=".5"/><circle cx="46" cy="52" r="26" fill="#f4f1de" opacity=".1"/>';
    s += cloud(50, 120, .7, .55) + cloud(262, 170, .6, .5) + cloud(30, 250, .8, .6);
    /* small distant islets with glints */
    s += '<g fill="#23263a"><path d="M232 78 h34 q-6 12 -17 16 q-11 -4 -17 -16z"/><path d="M14 196 h26 q-5 9 -13 12 q-8 -3 -13 -12z"/><path d="M110 120 h16 q-3 7 -8 9 q-5 -2 -8 -9z" opacity=".7"/></g><g fill="#7ad0ff"><path d="M244 72 l3 6 l3 -6 l-3 -3z M22 190 l2 5 l3 -5 l-2 -3z" opacity=".9"/></g>';
    /* floating rock with crystals */
    s += '<path d="M38 338 Q48 372 80 396 L96 414 L124 408 L150 440 L176 410 L206 416 L222 396 Q252 372 262 338Z" fill="url(#trock)" stroke="#0a0a12" stroke-width="1.5"/>';
    s += '<path d="M38 338 Q48 372 80 396 L96 414 L124 408 L150 440 L176 410 L206 416 L222 396 Q252 372 262 338Z" fill="url(#tshd)"/>';
    s += '<path d="M70 352 Q100 372 150 380M230 352 Q200 372 160 384M96 372 Q130 398 150 420M120 360 L108 392M186 362 L196 396" stroke="#0a0a12" stroke-opacity=".5" fill="none"/>';
    s += '<g fill="url(#tcry)" stroke="#0a0a12" stroke-width=".8">' + [[70, 380, 7, 20, -14], [196, 400, 6, 18, 16], [126, 398, 5, 14, -6], [170, 398, 5, 12, 8]].map(function (c) { return '<path d="M' + (c[0] - c[2]) + ' ' + c[1] + ' L' + c[0] + ' ' + (c[1] - c[3]) + ' L' + (c[0] + c[2]) + ' ' + c[1] + 'Z" transform="rotate(' + c[4] + ' ' + c[0] + ' ' + c[1] + ')"/>'; }).join('') + '</g>';
    s += '<g fill="#7ad0ff" opacity=".25">' + [[70, 372], [196, 392]].map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="14"/>'; }).join('') + '</g>';
    s += '<path d="M108 392 v18 M192 396 v22" stroke="#6b7090" stroke-width="1.4" stroke-dasharray="3 2"/><circle cx="108" cy="414" r="3" fill="none" stroke="#6b7090"/>';
    s += '<ellipse cx="150" cy="338" rx="116" ry="14" fill="#2c2f44" stroke="#c9a84a" stroke-opacity=".6"/><ellipse cx="150" cy="337" rx="104" ry="10" fill="none" stroke="#ffd27a" stroke-opacity=".3"/>';
    /* grass tufts and lanterns on the rim */
    s += '<g fill="#3e5a46">' + [[44, 340], [66, 346], [236, 346], [258, 340]].map(function (g) { return '<path d="M' + g[0] + ' ' + g[1] + ' l3 -9 l3 9 l3 -7 l2 7z"/>'; }).join('') + '</g>';
    /* spire */
    s += '<path d="M134 68 L150 20 L166 68Z" fill="url(#tbody)" stroke="#c9a84a" stroke-opacity=".7"/><path d="M150 20 L166 68 L150 68Z" fill="#000" opacity=".3"/><line x1="150" y1="20" x2="150" y2="6" stroke="#c9a84a" stroke-width="1.6"/><path d="M150 6 l14 4 l-14 4z" fill="#ff4d6d"/><circle cx="150" cy="6" r="3" fill="#ffd86a"/><circle cx="150" cy="6" r="11" fill="url(#tlight)"/>';
    s += '<path d="M142 56 v-10 q3 -5 6 0 v10z" fill="#ffd27a"/>';
    /* tiers, top to bottom so lower ledges overlap */
    for (t = TIERS - 1; t >= 0; t--) {
      var yb = tierB(t), yt = yb - 30, w = tierW(t), wt = w - 5;
      s += '<path d="M' + (CX - w) + ' ' + yb + ' L' + (CX - wt) + ' ' + yt + ' L' + (CX + wt) + ' ' + yt + ' L' + (CX + w) + ' ' + yb + 'Z" fill="url(#tbody)" stroke="#0a0a12" stroke-width="1"/>';
      s += '<path d="M' + (CX - w) + ' ' + yb + ' L' + (CX - wt) + ' ' + yt + ' L' + (CX + wt) + ' ' + yt + ' L' + (CX + w) + ' ' + yb + 'Z" fill="url(#tshd)"/>';
      /* stone courses */
      s += '<path d="M' + (CX - w + 3) + ' ' + (yb - 10) + ' L' + (CX + w - 3) + ' ' + (yb - 10) + 'M' + (CX - wt) + ' ' + (yt + 4) + ' L' + (CX + wt) + ' ' + (yt + 4) + '" stroke="#000" stroke-opacity=".25"/>';
      /* battlements on top */
      var nb = Math.max(3, Math.round(wt / 7));
      for (i = 0; i < nb; i++) { var bx = CX - wt + 2 + i * ((2 * wt - 8) / Math.max(1, nb - 1)); s += '<rect x="' + bx.toFixed(1) + '" y="' + (yt - 4) + '" width="4.4" height="5" fill="#2c3048" stroke="#0a0a12" stroke-width=".6"/>'; }
      s += '<ellipse cx="150" cy="' + yb + '" rx="' + (w + 7) + '" ry="6.5" fill="#2e3248" stroke="#c9a84a" stroke-opacity=".75"/>';
      s += '<path d="M' + (CX - w - 4) + ' ' + (yb + 2) + ' Q' + CX + ' ' + (yb + 11) + ' ' + (CX + w + 4) + ' ' + (yb + 2) + '" stroke="#ffd27a" stroke-opacity=".7" stroke-width="1.2" fill="none"/>';
      var n = Math.max(3, Math.round(w / 12));
      for (i = 0; i < n; i++) {
        var wx = CX - wt + 8 + i * ((2 * wt - 16) / Math.max(1, n - 1)), on = ((i * 7 + t * 3) % 5) !== 0;
        if (on) s += '<ellipse cx="' + wx.toFixed(1) + '" cy="' + (yt + 14) + '" rx="6.5" ry="9" fill="#ffb347" opacity=".22"/>';
        s += '<path d="M' + (wx - 2) + ' ' + (yt + 19) + ' v-7 q2 -5 4 0 v7z" fill="' + (on ? '#ffd27a' : '#3a3d52') + '"' + (on ? ' opacity=".95"' : '') + '/>';
      }
      if (t % 2 === 1) {
        s += '<line x1="' + (CX - w - 10) + '" y1="' + (yb - 22) + '" x2="' + (CX - w - 10) + '" y2="' + (yb + 14) + '" stroke="#555a74" stroke-width="2"/><line x1="' + (CX + w + 10) + '" y1="' + (yb - 22) + '" x2="' + (CX + w + 10) + '" y2="' + (yb + 14) + '" stroke="#555a74" stroke-width="2"/>';
        s += '<circle cx="' + (CX - w - 10) + '" cy="' + (yb - 24) + '" r="3" fill="#ffb347"/><circle cx="' + (CX - w - 10) + '" cy="' + (yb - 24) + '" r="9" fill="#ffb347" opacity=".25"/><circle cx="' + (CX + w + 10) + '" cy="' + (yb - 24) + '" r="3" fill="#ffb347"/><circle cx="' + (CX + w + 10) + '" cy="' + (yb - 24) + '" r="9" fill="#ffb347" opacity=".25"/>';
      } else {
        s += '<path d="M' + (CX - w + 14) + ' ' + (yb - 2) + ' v14 l4 -4 l4 4 v-14z" fill="#7a1f3a" stroke="#0a0a12" stroke-width=".6"/><path d="M' + (CX + w - 26) + ' ' + (yb - 2) + ' v14 l4 -4 l4 4 v-14z" fill="#7a1f3a" stroke="#0a0a12" stroke-width=".6"/>';
      }
    }
    /* route */
    var pts = [], k;
    for (k = 0; k <= 9; k++) pts.push(node(k));
    s += '<path d="' + curve(pts) + '" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>';
    if (done > 0) s += '<path d="' + curve(pts.slice(0, done + 1)) + '" fill="none" stroke="#ffd86a" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>';
    for (k = 1; k <= 9; k++) {
      var p = pts[k], cl = k <= done, nx = k === done + 1;
      s += '<g><circle cx="' + p.x + '" cy="' + p.y + '" r="' + (nx ? 8 : 6.5) + '" fill="' + (cl ? '#ffd86a' : '#10121c') + '" stroke="' + (cl ? '#fff3b0' : nx ? '#ffd86a' : '#8d93b4') + '" stroke-width="1.6"/>' +
        '<text x="' + p.x + '" y="' + (p.y + 3) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="' + (cl ? '#2a1c00' : '#cfd4f0') + '" font-family="sans-serif">' + k + '</text>' +
        (nx ? '<circle cx="' + p.x + '" cy="' + p.y + '" r="8" fill="none" stroke="#ffd86a" opacity=".8"><animate attributeName="r" values="8;17;8" dur="2.2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0;.8" dur="2.2s" repeatCount="indefinite"/></circle>' : '') + '</g>';
    }
    /* the light */
    var a = pts[from], b = pts[done];
    s += '<g id="beacon" data-x="' + b.x + '" data-y="' + b.y + '" style="transform:translate(' + a.x + 'px,' + a.y + 'px);transition:transform 2.2s cubic-bezier(.45,0,.2,1)">' +
      '<circle r="46" fill="url(#tlight)"><animate attributeName="r" values="40;52;40" dur="3s" repeatCount="indefinite"/></circle>' +
      '<path d="M0 -26 L3 -3 L26 0 L3 3 L0 26 L-3 3 L-26 0 L-3 -3Z" fill="#fffbe0" opacity=".9"/><circle r="5" fill="#fff"/></g>';
    s += cloud(80, 392, 1.1, .85) + cloud(220, 404, 1.2, .9) + cloud(150, 430, 1.5, .95) + cloud(-6, 340, 1, .6) + cloud(306, 352, 1, .6);
    /* crop: show only that much of the height, following the light up the tower */
    var top = opts.crop ? Math.round(Math.max(0, Math.min(440 - opts.crop, node(done).y - opts.crop * .62))) : 0;
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ' + top + ' 300 ' + (opts.crop || 440) + '" preserveAspectRatio="xMidY' + (opts.crop ? 'Mid' : 'Min') + ' slice" role="img" aria-label="The tower: ' + done + ' of 9 floors cleared">' + s + '</svg>';
  }

  /* ---- arena backdrop: a glowing runic corridor (perspective), later pixelated on a small canvas ---- */
  var PAL = [
    ['#7aa2ff', '#ffb36b', '#0b1030'], ['#ff7a3d', '#ffd36b', '#1c0b06'], ['#b36bff', '#6bffd0', '#120a22'],
    ['#e0b45c', '#7ad0ff', '#171007'], ['#bfe6ff', '#9b8cff', '#070d18'], ['#ff4d6d', '#ffb36b', '#180509'],
    ['#ff5a1f', '#ffd36b', '#170805'], ['#2fd0c0', '#ffd36b', '#041416'], ['#ff5c7a', '#c9c9d6', '#0b0b10']
  ];
  function rng(seed) { var x = seed * 9301 + 49297; return function () { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
  function backdrop(i) {
    var pal = PAL[i] || PAL[0], acc = pal[0], warm = pal[1], dark = pal[2], r = rng(i + 3), s = '', d, k;
    var VX = 150, VY = 168, SD = [1, .64, .4, .25, .15, .09];
    s += '<defs><linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset=".4" stop-color="' + dark + '"/><stop offset="1" stop-color="#000"/></linearGradient>' +
      '<radialGradient id="gp" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="' + acc + '" stop-opacity=".95"/><stop offset="1" stop-color="' + acc + '" stop-opacity=".25"/></radialGradient>' +
      '<linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + acc + '" stop-opacity=".95"/><stop offset="1" stop-color="' + acc + '" stop-opacity=".35"/></linearGradient>' +
      '<linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + acc + '" stop-opacity=".3"/><stop offset="1" stop-color="' + acc + '" stop-opacity="0"/></linearGradient><radialGradient id="gx" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>' +
      '<radialGradient id="gh" cx=".5" cy=".42" r=".4"><stop offset="0" stop-color="' + acc + '" stop-opacity=".7"/><stop offset="1" stop-color="' + acc + '" stop-opacity="0"/></radialGradient></defs>';
    s += '<rect width="300" height="420" fill="url(#gv)"/>';
    /* far glow at the end of the corridor */
    s += '<ellipse cx="' + VX + '" cy="' + VY + '" rx="90" ry="110" fill="url(#gh)"/>';
    /* walls with glowing arch windows, left and right */
    [-1, 1].forEach(function (side) {
      for (d = 0; d < SD.length - 1; d++) {
        var x0 = VX + side * 150 * SD[d], x1 = VX + side * 150 * SD[d + 1], t0 = VY - 168 * SD[d], t1 = VY - 168 * SD[d + 1], b0 = VY + 140 * SD[d], b1 = VY + 140 * SD[d + 1];
        s += '<polygon points="' + x0 + ',' + t0 + ' ' + x1 + ',' + t1 + ' ' + x1 + ',' + b1 + ' ' + x0 + ',' + b0 + '" fill="#08080e" stroke="#000" stroke-width="1"/>';
        /* glowing panel inset */
        var ix0 = x0 + (x1 - x0) * .16, ix1 = x0 + (x1 - x0) * .84, h0 = t0 + (b0 - t0) * .24, h1 = t1 + (b1 - t1) * .24, g0 = b0 - (b0 - t0) * .08, g1 = b1 - (b1 - t1) * .08;
        var ty0 = t0 + (b0 - t0) * .06, ty1 = t1 + (b1 - t1) * .06;
        s += '<path d="M' + ix0 + ' ' + g0 + ' L' + ix0 + ' ' + h0 + ' Q' + ((ix0 + ix1) / 2) + ' ' + (ty0 - (h0 - ty0) * .1) + ' ' + ix1 + ' ' + h1 + ' L' + ix1 + ' ' + g1 + 'Z" fill="url(#gw)" stroke="' + acc + '" stroke-width="1.2"/>';
        /* glyph strokes in the panel */
        for (k = 0; k < 4; k++) {
          var gy = h0 + (g0 - h0) * (.2 + k * .2), gy1 = h1 + (g1 - h1) * (.2 + k * .2), gx = ix0 + (ix1 - ix0) * (.2 + r() * .3);
          s += '<line x1="' + gx + '" y1="' + gy + '" x2="' + (ix0 + (ix1 - ix0) * (.55 + r() * .3)) + '" y2="' + (gy + (gy1 - gy) * .5) + '" stroke="#fff" stroke-opacity=".55" stroke-width="' + (1.4 * SD[d] + .4) + '"/>';
        }
        /* pillar */
        s += '<polygon points="' + (x0 - side * 5 * SD[d]) + ',' + t0 + ' ' + (x0 + side * 9 * SD[d]) + ',' + t0 + ' ' + (x0 + side * 9 * SD[d]) + ',' + b0 + ' ' + (x0 - side * 5 * SD[d]) + ',' + b0 + '" fill="#1b1b25" stroke="#000"/>';
      }
    });
    /* vaulted ceiling ribs */
    s += '<g stroke="#000" stroke-width="2" fill="none" opacity=".8">' + SD.map(function (sd) { return '<path d="M' + (VX - 150 * sd) + ' ' + (VY - 40 * sd) + ' Q' + VX + ' ' + (VY - 220 * sd) + ' ' + (VX + 150 * sd) + ' ' + (VY - 40 * sd) + '"/>'; }).join('') + '</g>';
    /* floor */
    s += '<polygon points="0,420 300,420 ' + (VX + 150 * SD[1]) + ',' + (VY + 62) + ' ' + (VX - 150 * SD[1]) + ',' + (VY + 62) + '" fill="#0a0a0f"/>';
    /* winding glowing path */
    var path = [], rows = 16, left = '', right = '';
    for (k = 0; k <= rows; k++) {
      var tt = k / rows, y = VY + 8 + Math.pow(tt, 1.7) * (420 - VY - 8), wd = 6 + Math.pow(tt, 1.6) * 150, cx = VX + Math.sin(tt * 5 + i) * (10 + tt * 52) * (1 - tt * .2);
      path.push([cx, y, wd]);
    }
    s += '<polygon points="' + path.map(function (p) { return (p[0] - p[2] / 2).toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + ' ' + path.slice().reverse().map(function (p) { return (p[0] + p[2] / 2).toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="url(#gp)"/>';
    /* cracked tiles */
    s += '<g stroke="#fff" stroke-opacity=".5" fill="none">' + path.slice(1).map(function (p, n) { var q = path[n], c = (n % 2 ? .2 : -.25); return '<path d="M' + (q[0] - q[2] * .5).toFixed(1) + ' ' + q[1].toFixed(1) + ' L' + (p[0] + p[2] * c).toFixed(1) + ' ' + p[1].toFixed(1) + ' L' + (q[0] + q[2] * .5).toFixed(1) + ' ' + q[1].toFixed(1) + '" stroke-width="' + (.4 + n * .08).toFixed(2) + '"/>'; }).join('') + '</g>';
    /* floor runes in a warm colour, bigger toward the viewer */
    for (k = 3; k < rows; k += 3) {
      var p = path[k], sz = 4 + k * 1.5, off = (r() - .5) * p[2] * .4;
      s += '<g transform="translate(' + (p[0] + off).toFixed(1) + ' ' + p[1].toFixed(1) + ') scale(1 ' + (.45).toFixed(2) + ')" fill="none" stroke="' + warm + '" stroke-width="' + (1 + k * .08).toFixed(2) + '" opacity=".9"><rect x="' + (-sz) + '" y="' + (-sz) + '" width="' + (sz * 2) + '" height="' + (sz * 2) + '"/><path d="M' + (-sz) + ' ' + (-sz * .2) + ' h' + (sz * 2) + 'M' + (sz * .2) + ' ' + (-sz) + ' v' + (sz * 2) + 'M' + (-sz * .6) + ' ' + (sz * .6) + ' l' + (sz * 1.2) + ' ' + (-sz * 1.2) + '"/></g>';
    }
    /* foreground rubble and skulls */
    var rub = [[0, 420, 0, 330, 60, 352, 96, 420], [300, 420, 300, 336, 246, 360, 214, 420], [0, 300, 38, 292, 60, 330, 0, 352], [300, 300, 262, 290, 240, 326, 300, 350]];
    rub.forEach(function (q, n) { s += '<polygon points="' + q.join(',') + '" fill="#15151d" stroke="' + acc + '" stroke-opacity=".25"/>'; });
    [[40, 372, 15], [262, 384, 13], [226, 336, 9]].forEach(function (p) { s += '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><ellipse rx="' + p[2] + '" ry="' + (p[2] * .85) + '" fill="#cfcab8"/><ellipse cx="' + (-p[2] * .38) + '" cy="' + (-p[2] * .1) + '" rx="' + (p[2] * .24) + '" ry="' + (p[2] * .28) + '" fill="#08080c"/><ellipse cx="' + (p[2] * .38) + '" cy="' + (-p[2] * .1) + '" rx="' + (p[2] * .24) + '" ry="' + (p[2] * .28) + '" fill="#08080c"/><rect x="' + (-p[2] * .4) + '" y="' + (p[2] * .45) + '" width="' + (p[2] * .8) + '" height="' + (p[2] * .35) + '" fill="#bdb8a4"/></g>'; });
    /* light shafts falling through the vaults */
    s += '<g fill="url(#gs)">' + [[52, 38, -30], [118, 30, -10], [196, 34, 14], [252, 40, 36]].map(function (q) { return '<polygon points="' + q[0] + ',0 ' + (q[0] + q[1]) + ',0 ' + (q[0] + q[1] + q[2] * 1.6 + 30) + ',300 ' + (q[0] + q[2] * 1.6 - 10) + ',300"/>'; }).join('') + '</g>';
    /* braziers by the near pillars */
    [[34, 300], [268, 304], [98, 226], [204, 226]].forEach(function (b, n) { var z = n < 2 ? 1 : .6; s += '<rect x="' + (b[0] - 7 * z) + '" y="' + b[1] + '" width="' + 14 * z + '" height="' + 10 * z + '" fill="#1b1b25" stroke="#000"/><circle cx="' + b[0] + '" cy="' + (b[1] - 4 * z) + '" r="' + 22 * z + '" fill="' + warm + '" opacity=".22"/><path d="M' + (b[0] - 6 * z) + ' ' + b[1] + ' Q' + (b[0] - 7 * z) + ' ' + (b[1] - 12 * z) + ' ' + b[0] + ' ' + (b[1] - 22 * z) + ' Q' + (b[0] + 7 * z) + ' ' + (b[1] - 12 * z) + ' ' + (b[0] + 6 * z) + ' ' + b[1] + 'Z" fill="' + warm + '"/><path d="M' + (b[0] - 3 * z) + ' ' + b[1] + ' Q' + b[0] + ' ' + (b[1] - 12 * z) + ' ' + (b[0] + 3 * z) + ' ' + b[1] + 'Z" fill="#fff" opacity=".85"/>'; });
    /* hanging chains and drifting motes */
    s += '<g stroke="#3a3a48" stroke-width="2" stroke-dasharray="3 2" fill="none"><path d="M78 0 V62M226 0 V70M150 0 V30"/></g>';
    for (k = 0; k < 14; k++) s += '<circle cx="' + (r() * 300).toFixed(0) + '" cy="' + (60 + r() * 300).toFixed(0) + '" r="' + (1 + r() * 1.6).toFixed(1) + '" fill="' + (k % 3 ? acc : warm) + '" opacity=".7"/>';
    /* vignette */
    s += '<rect width="300" height="420" fill="url(#gx)"/>';
    /* mist at the horizon */
    s += '<rect y="' + (VY - 30) + '" width="300" height="90" fill="' + acc + '" opacity=".12"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420">' + s + '</svg>';
  }
  /* Draw the vector backdrop into a tiny canvas; CSS scales it up with hard pixels. */
  function paint(canvas, i) {
    if (!canvas || !canvas.getContext) return;
    var img = new Image(), W = 120, H = 168;
    canvas.width = W; canvas.height = H;
    img.onload = function () { var c = canvas.getContext('2d'); c.imageSmoothingEnabled = false; c.drawImage(img, 0, 0, W, H); };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(backdrop(i));
  }

  return { node: node, tower: tower, backdrop: backdrop, paint: paint, PAL: PAL };
})();
