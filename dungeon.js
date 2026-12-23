/* Dungeon art: the tower you climb, floor by floor, and the arena. Everything is drawn here as flat, faceted shapes with the
   light worked out per facet, so it matches the low-poly hero. Each scene is one SVG picture (a data address), drawn when it is needed. */
var DUNGEON = (function () {
  /* ---- small tools ---- */
  function rng(seed) { var x = (seed * 9301 + 49297) % 233280; return function () { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
  function rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function hex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { a = typeof a === 'string' ? rgb(a) : a; b = typeof b === 'string' ? rgb(b) : b; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  /* hsl(...) or #rrggbb to #rrggbb */
  function col(c) {
    var m = /hsl\((\d+),(\d+)%,(\d+)%\)/.exec(c); if (!m) return c;
    var h = +m[1] / 30, s = +m[2] / 100, l = +m[3] / 100, a = s * Math.min(l, 1 - l);
    return hex([0, 8, 4].map(function (n) { var k = (n + h) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }));
  }
  function n1(v) { return Math.round(v * 10) / 10; }
  /* a filled shape; the thin line in the same colour closes the hairlines between neighbours */
  function P(p, c, o) { var d = '', i; for (i = 0; i < p.length; i += 2) d += (i ? 'L' : 'M') + n1(p[i]) + ' ' + n1(p[i + 1]); return '<path d="' + d + 'Z" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : ' stroke="' + c + '"') + '/>'; }
  function svg(w, h, s) { return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" stroke-width=".7" stroke-linejoin="round">' + s + '</svg>'); }
  function glow(id, c, o) { return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + (o || .8) + '"/><stop offset=".45" stop-color="' + c + '" stop-opacity="' + (o || .8) * .3 + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>'; }
  function halo(id, x, y, r, ry) { return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + r + '" ry="' + (ry || r) + '" fill="url(#' + id + ')"/>'; }

  /* a painter: knows its lights and gives every facet its own shade */
  function Kit(seed, amb, lights) {
    var r = rng(seed), K = { r: r, amb: amb, L: lights || [] };
    K.lit = function (c, x, y, j) {
      c = typeof c === 'string' ? rgb(c) : c; var k = [amb[0], amb[1], amb[2]], q = 1 + (r() - .5) * (j == null ? .2 : j);
      K.L.forEach(function (l) { var dx = x - l.x, dy = y - l.y, f = l.k / (1 + (dx * dx + dy * dy) / (l.r * l.r)); k[0] += l.c[0] * f; k[1] += l.c[1] * f; k[2] += l.c[2] * f; });
      return hex([c[0] * k[0] * q, c[1] * k[1] * q, c[2] * k[2] * q]);
    };
    K.p = function (p, c, m, j) { var x = 0, y = 0, n = p.length / 2, i; for (i = 0; i < p.length; i += 2) { x += p[i]; y += p[i + 1]; } c = m == null || m === 1 ? c : mix(c, m < 1 ? '#000000' : '#ffffff', Math.abs(m - 1)); return P(p, K.lit(c, x / n, y / n, j)); };
    /* four corners as two facets */
    K.q = function (a, b, c, d, e, f, g, h, base, m) { return r() < .5 ? K.p([a, b, c, d, e, f], base, m) + K.p([a, b, e, f, g, h], base, m) : K.p([a, b, c, d, g, h], base, m) + K.p([c, d, e, f, g, h], base, m); };
    /* a box seen from the front with a light top edge and a dark foot */
    K.box = function (x, y, w, h, base, b) { b = b || 3; return K.q(x, y, x + w, y, x + w - b, y + b, x + b, y + b, base, 1.16) + K.q(x + b, y + b, x + w - b, y + b, x + w - b, y + h - b, x + b, y + h - b, base) + K.p([x, y, x + b, y + b, x + b, y + h - b, x, y + h], base, .96) + K.p([x + w, y, x + w - b, y + b, x + w - b, y + h - b, x + w, y + h], base, .78) + K.p([x, y + h, x + b, y + h - b, x + w - b, y + h - b, x + w, y + h], base, .64); };
    /* a surface of loose triangles */
    K.tri = function (x0, y0, x1, y1, st, base, amp) {
      var nx = Math.max(1, Math.round((x1 - x0) / st)), ny = Math.max(1, Math.round((y1 - y0) / st)), g = [], i, j, s = '', dx = (x1 - x0) / nx, dy = (y1 - y0) / ny;
      for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) g.push([x0 + i * dx + (i && i < nx ? (r() - .5) * dx * .7 : 0), y0 + j * dy + (j && j < ny ? (r() - .5) * dy * .7 : 0)]);
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) { var a = g[j * (nx + 1) + i], b = g[j * (nx + 1) + i + 1], c = g[(j + 1) * (nx + 1) + i + 1], d = g[(j + 1) * (nx + 1) + i]; s += K.q(a[0], a[1], b[0], b[1], c[0], c[1], d[0], d[1], base, 1 + (r() - .5) * (amp || .12)); }
      return s;
    };
    /* a wall of big worn stones; skip(x,y) leaves out what is covered anyway */
    K.wall = function (x0, y0, x1, y1, bw, bh, base, skip) {
      var rows = Math.round((y1 - y0) / bh), j, s = '', x; bh = (y1 - y0) / rows;
      s += P([x0, y0, x1, y0, x1, y1, x0, y1], K.lit(mix(base, '#000000', .55), (x0 + x1) / 2, (y0 + y1) / 2, 0));
      for (j = 0; j < rows; j++) for (x = x0 - (j % 2 ? bw * .5 : 0) - r() * 5; x < x1;) {
        var w = bw * (.75 + r() * .5), a = Math.max(x0, x + 1), b = Math.min(x1, x + w - .6), y = y0 + j * bh; x += w; if (b - a < 4) continue;
        if (skip && skip(a, y) && skip(b, y) && skip(a, y + bh) && skip(b, y + bh)) continue;
        var t = 1 + (r() - .5) * .2, mx = a + (b - a) * (.3 + r() * .4), v = function () { return r() * 1.6; }, hh = y + bh - 1.4;
        if (r() < .3) s += K.p([a + v(), y + v(), b - v(), y + v(), mx, y + bh * .6], base, t * 1.08) + K.p([a + v(), y + v(), mx, y + bh * .6, a + v(), hh], base, t) + K.p([b - v(), y + v(), mx, y + bh * .6, b - v(), hh], base, t * .9) + K.p([a, hh, mx, y + bh * .6, b, hh], base, t * .82);
        else s += K.q(a + v(), y + v(), b - v(), y + v(), b - v(), hh - v(), a + v(), hh - v(), base, t);
      }
      return s;
    };
    return K;
  }

  /* ---- the nine parts of the tower, one per big boss: stone, floor, trim, plus what makes the place ---- */
  var Z = [
    { n: 'moss', w: '#6d7060', s: '#8a8468', t: '#a2783c', in: '#3b4536', g: '#a9d66a', cloth: '#4f7a3a' },
    { n: 'forge', w: '#7b4f3c', s: '#6b5248', t: '#d98a35', in: '#45241c', g: '#ff8a3c', cloth: '#a63c22' },
    { n: 'well', w: '#48706a', s: '#5d7f74', t: '#c2a25a', in: '#1f403f', g: '#58e0c8', cloth: '#1f7a78' },
    { n: 'mine', w: '#8a6b42', s: '#9c7d50', t: '#c99a4a', in: '#4a3620', g: '#5fe0e8', cloth: '#b06a22' },
    { n: 'books', w: '#67506a', s: '#8d5d38', t: '#d3a452', in: '#3a2638', g: '#ffc56b', cloth: '#6a3a8a' },
    { n: 'hall', w: '#74404a', s: '#83594e', t: '#e0b050', in: '#40161f', g: '#ff6a78', cloth: '#b3243c' },
    { n: 'ice', w: '#6d8fae', s: '#9dbdd0', t: '#dfe9f2', in: '#2c4a6c', g: '#9fe4ff', cloth: '#3a78b8' },
    { n: 'storm', w: '#4d5c74', s: '#62718a', t: '#6fb0a0', in: '#1f2a40', g: '#b8c8ff', cloth: '#38507e' },
    { n: 'stars', w: '#4f4888', s: '#6e62a6', t: '#f0c45e', in: '#221c4e', g: '#d9a8ff', cloth: '#5a34a0' }
  ];
  /* the sky outside: morning light at the gate, stars at the top. f = height, 0 to 1 */
  var SKY = [[0, '#f6c98a'], [.07, '#bcd9d8'], [.25, '#7db7dc'], [.5, '#4d83c0'], [.68, '#3a5594'], [.82, '#2b2f66'], [1, '#141338']];
  function sky(f) { var i = 1; f = Math.max(0, Math.min(1, f)); while (i < SKY.length - 1 && f > SKY[i][0]) i++; var a = SKY[i - 1], b = SKY[i]; return mix(a[1], b[1], (f - a[0]) / (b[0] - a[0])); }
  function skyRect(f0, f1, w, h) { return '<linearGradient id="sk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + hex(sky(f0)) + '"/><stop offset="1" stop-color="' + hex(sky(f1)) + '"/></linearGradient><rect width="' + w + '" height="' + h + '" fill="url(#sk)"/>'; }
  function stars(r, x, y, w, h, n, o) { var s = '', i; for (i = 0; i < n; i++) { var a = x + r() * w, b = y + r() * h, z = .8 + r() * r() * 3; s += P([a, b - z * 1.5, a + z * .5, b, a, b + z * 1.5, a - z * .5, b], r() < .25 ? '#ffe3a0' : '#e8ecff', n1((o || 1) * (.35 + r() * .65))); } return s; }
  /* a chunky cloud of flat facets */
  function cloud(r, x, y, w, c, o) { var s = '', i, n = 5, dk = hex(mix(c, '#5a6aa8', .35)), md = hex(mix(c, '#8fa0cc', .16)); for (i = 0; i < n; i++) { var cx = x + (i - 2) * w * .2, h = w * (.13 + .15 * (1 - Math.abs(i - 2) / 2.6)) * (.85 + r() * .3), b = w * .17; s += P([cx - b, y, cx - b * .75, y - h * .7, cx, y - h, cx + b * .8, y - h * .65, cx + b, y], c, 1) + P([cx, y - h, cx + b * .8, y - h * .65, cx + b, y, cx + b * .1, y - h * .3], md, 1) + P([cx - b, y, cx + b, y, cx + b * .5, y + w * .05, cx - b * .4, y + w * .06], dk, 1); } return '<g opacity="' + (o || 1) + '">' + s + '</g>'; }

  /* ---- pieces ---- */
  /* the opening of a round arch: jambs from y1 up to sy, then half an oval */
  function archPts(cx, sy, rx, ry, y1, n) { var p = [cx - rx, y1], i; for (i = 0; i <= n; i++) { var a = Math.PI - Math.PI * i / n; p.push(cx + Math.cos(a) * rx, sy - Math.sin(a) * ry); } p.push(cx + rx, y1); return p; }
  /* cut stones around the opening */
  function archRing(K, cx, sy, rx, ry, y1, t, base, n, key) {
    var s = '', i, y, h = (y1 - sy) / Math.max(1, Math.round((y1 - sy) / 24));
    for (y = sy; y < y1 - 2; y += h) [-1, 1].forEach(function (d) { var o = (Math.round((y - sy) / h) % 2) * 3, a = cx + d * rx, b = cx + d * (rx + t + o); s += K.q(Math.min(a, b), y + .8, Math.max(a, b), y + .8, Math.max(a, b), y + h - .8, Math.min(a, b), y + h - .8, base, d < 0 ? 1.1 : .92) + K.p([a, y + .8, a + d * 3, y + .8, a + d * 3, y + h - .8, a, y + h - .8], base, d < 0 ? .6 : 1.25); });
    for (i = 0; i < n; i++) {
      var a0 = Math.PI - Math.PI * (i + .04) / n, a1 = Math.PI - Math.PI * (i + .96) / n, mid = key && i === (n - 1) / 2, T = t + (mid ? 7 : i % 2 ? 0 : 3), f = function (a, k) { return [cx + Math.cos(a) * (rx + k), sy - Math.sin(a) * (ry + k)]; }, A = f(a0, 0), B = f(a0, T), C = f(a1, T), D = f(a1, 0), A2 = f(a0, 4), D2 = f(a1, 4);
      s += K.q(A[0], A[1], B[0], B[1], C[0], C[1], D[0], D[1], mid ? key : base, 1.16 - i / n * .3) + K.p([A[0], A[1], A2[0], A2[1], D2[0], D2[1], D[0], D[1]], mid ? key : base, .62);
    }
    return s;
  }
  function flame(x, y, z) { return P([x - 6 * z, y, x - 7 * z, y - 8 * z, x - 2 * z, y - 13 * z, x, y - 23 * z, x + 4 * z, y - 12 * z, x + 7 * z, y - 7 * z, x + 5 * z, y], '#f2701d') + P([x - 4 * z, y, x - 4 * z, y - 7 * z, x + 1 * z, y - 16 * z, x + 4 * z, y - 6 * z, x + 3 * z, y], '#ffb02e') + P([x - 2 * z, y, x - 1.5 * z, y - 5 * z, x + .5 * z, y - 9 * z, x + 2 * z, y - 4 * z, x + 1.5 * z, y], '#fff0b8'); }
  function torch(K, x, y, z, on) { return (on ? halo('hw', x, y - 10 * z, 62 * z) : '') + K.p([x - 2.5 * z, y + 4 * z, x + 2.5 * z, y + 4 * z, x + 1.5 * z, y + 24 * z, x - 1.5 * z, y + 24 * z], '#6b4426') + K.p([x - 7 * z, y - 2 * z, x + 7 * z, y - 2 * z, x + 4 * z, y + 6 * z, x - 4 * z, y + 6 * z], '#7d7f8c', 1.1) + K.p([x, y - 2 * z, x + 7 * z, y - 2 * z, x + 4 * z, y + 6 * z, x, y + 6 * z], '#50525e') + (on ? flame(x, y - 2 * z, z) : ''); }
  function gem(x, y, w, h, c, tilt) { var t = tilt || 0, l = hex(mix(c, '#ffffff', .45)), d = hex(mix(c, '#101030', .45)); return P([x - w, y, x - w * .8 + t * .6, y - h * .7, x + t, y - h, x, y], l) + P([x, y, x + t, y - h, x + w * .8 + t * .6, y - h * .62, x + w, y], d) + P([x - w * .35, y, x - w * .2 + t * .6, y - h * .6, x + t, y - h, x + w * .3, y], c); }
  /* a hanging cloth with the key on it when it belongs to a big boss */
  function banner(K, x, y, w, h, c, key) {
    var m = x + w / 2, s = K.p([x - 3, y - 3, x + w + 3, y - 3, x + w + 3, y + 1, x - 3, y + 1], '#c79a4c', 1.1);
    s += K.p([x, y, m, y, m, y + h * .5, x, y + h * .42], c, 1.12) + K.p([m, y, x + w, y, x + w, y + h * .42, m, y + h * .5], c, .94) + K.p([x, y + h * .42, m, y + h * .5, m, y + h * .82, x, y + h], c) + K.p([m, y + h * .5, x + w, y + h * .42, x + w, y + h, m, y + h * .82], c, .8);
    if (key) { var g = key === 2 ? '#ffd873' : '#c9a45c', yy = y + h * .3; s += '<g fill="none" stroke="' + g + '" stroke-width="2.6"><path d="M' + (m - 4.5) + ' ' + yy + 'l4.500-5 4.500 5-4.500 5z"/><path d="M' + m + ' ' + (yy + 5) + 'v15M' + m + ' ' + (yy + 13) + 'h5M' + m + ' ' + (yy + 19) + 'h5"/></g>'; }
    return s;
  }
  /* a look outside: small, arched, and it shows how high you are */
  function windowOut(K, x, y, w, h, f, z, r, on) {
    var p = archPts(x, y + w * .5, w * .5, w * .55, y + h, 6), c = hex(sky(f)), s = '<clipPath id="wo"><path d="M' + p.map(n1).join(' ').replace(/(\S+ \S+) /g, '$1L') + 'Z"/></clipPath><g clip-path="url(#wo)">' + P([x - w, y - 9, x + w, y - 9, x + w, y + h, x - w, y + h], hex(mix(c, '#ffffff', .12)));
    if (z.n === 'storm') s += P([x - w, y, x + w, y, x + w, y + h * .5, x - w, y + h * .3], '#39466a') + '<path d="M' + (x + 2) + ' ' + (y - 4) + 'l-7 ' + h * .35 + ' 7 -3-6 ' + h * .4 + '" fill="none" stroke="#fff6c8" stroke-width="2.400"/><path d="M' + (x - w * .4) + ' ' + y + 'l-6 14m14-8l-6 14m16-6l-6 14m2 6l-6 14m-6-20l-6 14" stroke="#a9c0ea" stroke-width="1"/>';
    else if (z.n === 'stars') s += stars(r, x - w * .5, y, w, h, 12) + P([x + 3, y + 10, x + 9, y + 14, x + 9, y + 21, x + 3, y + 25, x + 5, y + 18], '#ffe9b0');
    else s += cloud(r, x - 2, y + h * .72, w * 1.1, '#ffffff', .95) + (z.n === 'ice' ? stars(r, x - w * .5, y, w, h, 16, .9) : '');
    s += P([x - 1.300, y - 9, x + 1.300, y - 9, x + 1.300, y + h, x - 1.300, y + h], K.lit(z.in, x, y, 0)) + '</g>';
    return s + archRing(K, x, y + w * .5, w * .5, w * .55, y + h, 7, z.s, 5) + K.box(x - w * .5 - 10, y + h, w + 20, 7, z.s, 2);
  }
  /* what stands under the stairs, x is its middle, y the ground */
  function prop(K, z, x, y, r, on) {
    var s = '', i, b = K.box;
    if (z.n === 'moss') { s += K.q(x - 17, y - 30, x + 9, y - 30, x + 12, y - 15, x - 20, y - 15, '#8a5a33', 1.05) + K.q(x - 20, y - 15, x + 12, y - 15, x + 9, y, x - 17, y, '#8a5a33', .85) + K.p([x - 19, y - 25, x + 11, y - 25, x + 11.5, y - 21, x - 19.5, y - 21], '#7f858c') + K.p([x - 19, y - 9, x + 11, y - 9, x + 10.500, y - 5, x - 18.500, y - 5], '#7f858c', .8) + K.p([x - 14, y - 34, x + 6, y - 34, x + 9, y - 30, x - 17, y - 30], '#a87442');
      [[18, 14, 1], [27, 9, .7]].forEach(function (m) { s += K.p([x + m[0] - 2, y, x + m[0] + 2, y, x + m[0] + 1.5, y - m[1], x + m[0] - 1.5, y - m[1]], '#e8dcc0') + K.p([x + m[0] - 8 * m[2], y - m[1] + 1, x + m[0], y - m[1] - 8 * m[2], x + m[0] + 8 * m[2], y - m[1] + 1], '#c8472e', 1.1); }); }
    else if (z.n === 'forge') s += b(x - 8, y - 12, 20, 12, '#55423a') + K.p([x - 3, y - 12, x + 7, y - 12, x + 5, y - 19, x - 1, y - 19], '#6f7480') + K.p([x - 26, y - 29, x + 20, y - 29, x + 20, y - 25, x - 14, y - 25], '#aab0bd', 1.2) + K.p([x - 26, y - 29, x - 14, y - 19, x + 16, y - 19, x + 20, y - 25, x - 14, y - 25], '#7c828f') + P([x + 0, y - 33, x + 16, y - 34, x + 17, y - 30, x + 0, y - 29], '#ffb34a') + halo('hw', x + 8, y - 31, 26);
    else if (z.n === 'well') { s += K.box(x - 15, y - 46, 30, 18, '#8f7a50', 4) + K.p([x - 8, y - 40, x + 8, y - 40, x + 6, y - 32, x - 6, y - 32], '#12302f') + P([x - 5, y - 34, x + 5, y - 34, x + 8, y - 4, x - 8, y - 4], '#62d8d0') + P([x - 1, y - 34, x + 3, y - 34, x + 4, y - 4, x - 1, y - 4], '#c6fff4') + P([x - 27, y, x - 14, y - 7, x + 16, y - 7, x + 28, y], '#3fb0ac') + P([x - 10, y - 3, x - 4, y - 6, x + 10, y - 5, x + 12, y - 2], '#b8fff2'); }
    else if (z.n === 'mine') s += halo('hg', x, y - 16, 38) + gem(x - 13, y, 8, 26, '#38b6c8', -5) + gem(x + 14, y, 7, 21, '#38b6c8', 6) + gem(x + 1, y, 10, 40, '#4fd6e4', 2) + gem(x + 24, y, 4, 11, '#4fd6e4', 3);
    else if (z.n === 'books') { [['#a83c34', 34], ['#3f6a9c', 30], ['#c08a34', 36], ['#4c7a4a', 28]].forEach(function (c, k) { var w = c[1], xx = x - w / 2 + (k % 2 ? 3 : -2), yy = y - (k + 1) * 8; s += K.q(xx, yy, xx + w, yy, xx + w, yy + 7.500, xx, yy + 7.500, c[0], 1.1) + K.p([xx + w - 5, yy + 1.500, xx + w, yy + 1.500, xx + w, yy + 6, xx + w - 5, yy + 6], '#efe2c0'); }); s += K.p([x - 3, y - 32, x + 4, y - 32, x + 4, y - 43, x - 3, y - 42], '#f0e4c4', 1.1) + (on ? halo('hw', x, y - 47, 26) + flame(x + .5, y - 42, .5) : ''); }
    else if (z.n === 'hall') s += K.p([x - 17, y, x - 12, y, x - 6, y - 14, x - 10, y - 14], '#b98834') + K.p([x + 17, y, x + 12, y, x + 6, y - 14, x + 10, y - 14], '#8e6526') + K.p([x - 19, y - 8, x - 15, y - 54, x, y - 62, x + 15, y - 54, x + 19, y - 8], '#d8a440', 1.05) + K.p([x - 14, y - 12, x - 11, y - 50, x, y - 56, x + 11, y - 50, x + 14, y - 12], '#8fb0c0') + K.p([x - 14, y - 12, x - 11, y - 50, x + 3, y - 30], '#c8e2ea') + '<path d="M' + (x + 3) + ' ' + (y - 30) + 'l8-20m-8 20l11 12m-11-12l-14 6m14-6l-9-22" stroke="#33242c" stroke-width="1.300"/>';
    else if (z.n === 'ice') s += halo('hg', x, y - 14, 36) + gem(x - 15, y, 7, 22, '#8fd0f0', -6) + gem(x + 3, y, 10, 38, '#a8e2fa', 3) + gem(x + 18, y, 6, 18, '#8fd0f0', 6);
    else if (z.n === 'storm') s += '<g fill="none" stroke="' + K.lit('#a7b3c4', x, y - 20, 0) + '" stroke-width="5"><path d="M' + x + ' ' + (y - 46) + 'v42M' + (x - 11) + ' ' + (y - 38) + 'h22M' + (x - 21) + ' ' + (y - 17) + 'l6 11 15 5 15-5 6-11"/><circle cx="' + x + '" cy="' + (y - 52) + '" r="5" stroke-width="3.600"/></g>' + K.p([x - 27, y - 14, x - 21, y - 24, x - 15, y - 14], '#a7b3c4') + K.p([x + 27, y - 14, x + 21, y - 24, x + 15, y - 14], '#8791a4');
    else s += K.p([x - 3, y - 20, x + 3, y - 20, x + 15, y, x + 9, y], '#b98a3c') + K.p([x - 3, y - 20, x + 3, y - 20, x - 9, y, x - 15, y], '#d8a84c') + K.p([x - 26, y - 21, x - 21, y - 14, x + 22, y - 42, x + 15, y - 53], '#8a7ad0', 1.1) + K.p([x - 21, y - 14, x + 22, y - 42, x + 18.500, y - 47.500, x - 23.500, y - 17.500], '#5d4ea6') + K.p([x + 12, y - 54, x + 21, y - 40, x + 26, y - 43, x + 17, y - 57], '#f0c45e', 1.1);
    return s;
  }
  /* on every second floor: things that fit anywhere, so neighbours do not look the same */
  function prop2(K, z, x, y, v, on) {
    var s = '', i;
    if (v === 0) { s += K.box(x - 22, y - 27, 28, 27, '#9a6a3a', 4) + K.p([x - 18, y - 21, x - 14, y - 23, x + 2, y - 5, x - 2, y - 4], '#6d4726') + K.box(x + 8, y - 18, 19, 18, '#86592f', 3) + K.p([x - 15, y - 29, x - 1, y - 29, x - 3, y - 44, x - 13, y - 44], '#3d3a44') + P([x - 12, y - 31, x - 4, y - 31, x - 5, y - 42, x - 11, y - 42], on ? '#ffc55a' : '#2c3048') + (on ? halo('hw', x - 8, y - 36, 34) : ''); }
    else if (v === 1) [[-15, 0, 1], [9, 0, 1.15], [-3, -15, .95]].forEach(function (q) { var a = x + q[0], b = y + q[1], k = q[2]; s += K.p([a - 11 * k, b - 9 * k, a - 7 * k, b - 19 * k, a + 6 * k, b - 20 * k, a + 11 * k, b - 10 * k, a + 6 * k, b - 4 * k, a + 5 * k, b, a - 5 * k, b, a - 6 * k, b - 4 * k], '#e4dbc4', 1.05) + K.p([a + 1 * k, b - 19 * k, a + 6 * k, b - 20 * k, a + 11 * k, b - 10 * k, a + 6 * k, b - 4 * k, a + 5 * k, b, a + 1 * k, b], '#b9ad94') + P([a - 7 * k, b - 10 * k, a - 2 * k, b - 9 * k, a - 3 * k, b - 5 * k, a - 6 * k, b - 5 * k], '#1c1420') + P([a + 2 * k, b - 9 * k, a + 7 * k, b - 10 * k, a + 6 * k, b - 5 * k, a + 3 * k, b - 5 * k], '#1c1420'); });
    else { [[-14, 13, 32, '#b5683c'], [13, 10, 23, '#8d4f37']].forEach(function (q) { var a = x + q[0], w = q[1], h = q[2]; s += K.p([a - w * .5, y, a - w, y - h * .55, a - w * .4, y - h * .9, a, y - h * .9, a, y], q[3], 1.12) + K.p([a + w * .5, y, a + w, y - h * .55, a + w * .4, y - h * .9, a, y - h * .9, a, y], q[3], .8) + K.p([a - w * .6, y - h * .9, a + w * .6, y - h * .9, a + w * .5, y - h, a - w * .5, y - h], q[3], 1.3); }); for (i = 0; i < 5; i++) s += P([x + 2 + i * 6, y - 1 - i % 2 * 2, x + 5 + i * 6, y - 4 - i % 2 * 2, x + 8 + i * 6, y - 1 - i % 2 * 2, x + 5 + i * 6, y + 1], on ? '#ffd25a' : '#5a5678'); }
    return s;
  }
  /* a round shield with two swords: hangs where the other floors have a window */
  function shield(K, z, x, y) {
    var s = '', i; [-1, 1].forEach(function (d) { s += K.p([x - d * 25, y + 27, x - d * 21, y + 30, x + d * 24, y - 25, x + d * 26, y - 30, x + d * 20, y - 28], '#b9c0cc', d > 0 ? 1.1 : .85) + K.p([x - d * 28, y + 26, x - d * 24, y + 33, x - d * 21, y + 31, x - d * 25, y + 24], z.t); });
    for (i = 0; i < 8; i++) { var a = i * .7854 + .39, b = a + .7854; s += K.p([x, y, x + Math.cos(a) * 20, y + Math.sin(a) * 20, x + Math.cos(b) * 20, y + Math.sin(b) * 20], z.cloth, 1.25 - Math.abs(((i + 6) % 8) - 4) * .13) + K.p([x + Math.cos(a) * 17, y + Math.sin(a) * 17, x + Math.cos(a) * 21, y + Math.sin(a) * 21, x + Math.cos(b) * 21, y + Math.sin(b) * 21, x + Math.cos(b) * 17, y + Math.sin(b) * 17], z.t, 1.1); }
    return s + K.p([x - 6, y, x, y - 7, x + 6, y, x, y + 7], z.t, 1.3);
  }
  /* what grows, hangs or shines on the edge of a floor, from x0 to x1 at height y */
  function edge(K, z, x0, x1, y, r, on) {
    var s = '', x, h, w;
    if (z.n === 'moss' || z.n === 'well') for (x = x0; x < x1 - 8; x += w) { w = 9 + r() * 15; h = r() < .3 ? 0 : 5 + r() * (z.n === 'moss' ? 12 : 7); if (h) s += K.p([x, y - 2.500, x + w, y - 2.500, x + w * .8, y + h * .5, x + w * .45, y + h, x + w * .15, y + h * .45], z.n === 'moss' ? '#7da043' : '#3f8a68', .9 + r() * .3); }
    else if (z.n === 'ice') { s += K.p([x0 - 2, y + 2, x0 + 2, y - 5, x1 - 2, y - 5, x1 + 2, y + 2], '#f2f9ff', 1); for (x = x0 + 4; x < x1 - 8; x += w) { w = 7 + r() * 11; h = 4 + r() * 15; s += K.p([x, y, x + w * .5, y, x + w * .45, y + h], '#e6f6ff') + K.p([x + w * .5, y, x + w, y, x + w * .45, y + h], '#a4d2ec'); } }
    else if (z.n === 'forge') for (x = x0 + 14; x < x1 - 30; x += 50 + r() * 50) { w = 8 + r() * 6; s += '<path d="M' + n1(x) + ' ' + (y + 3) + 'l' + n1(w) + ' 7-5 7 ' + n1(w) + ' 8" fill="none" stroke="' + (on ? '#ff9a3c' : '#a8482a') + '" stroke-width="2.200"/>'; }
    else if (z.n === 'mine') for (x = x0 + 20; x < x1 - 20; x += 60 + r() * 60) s += gem(x, y + 1, 4, 10 + r() * 5, '#4fd6e4', r() * 6 - 3);
    else s += K.p([x0, y - 1.500, x1, y - 1.500, x1, y + 2.500, x0, y + 2.500], z.t, 1.1, 0);
    return s;
  }
  /* what decorates the inside of the boss's room */
  function room(K, z, cx, top, rx, y1, r, on) {
    var s = '', i, x, y;
    if (z.n === 'books') for (y = top + 26; y < y1 - 14; y += 31) { for (x = cx - rx + 2; x < cx + rx - 6;) { var w = 5 + r() * 6, h = 15 + r() * 9; if (r() < .88) s += K.p([x, y + 26 - h, x + w - 1, y + 26 - h, x + w - 1, y + 26, x, y + 26], ['#7e3a34', '#3c5674', '#7c6034', '#46603e', '#5c3f66'][Math.floor(r() * 5)], .85); x += w; } s += K.p([cx - rx, y + 26, cx + rx, y + 26, cx + rx, y + 30, cx - rx, y + 30], '#6a4428'); }
    else if (z.n === 'ice' || z.n === 'mine') for (i = 0; i < 7; i++) { x = cx - rx * .8 + i * rx * .27; s += K.p([x - 7, top - 4, x + 7, top - 4, x + 1, top + 18 + r() * 30 + Math.abs(i - 3) * 7], z.n === 'ice' ? '#8fc0e0' : '#6b5232', 1); }
    else if (z.n === 'forge' || z.n === 'storm') for (i = 0; i < 3; i++) { x = cx - rx * .62 + i * rx * .6; s += '<path d="M' + n1(x) + ' ' + top + 'v' + n1(34 + r() * 36) + '" stroke="' + K.lit('#8a8f9c', x, top + 20, 0) + '" stroke-width="3.400" stroke-dasharray="6 2.500" fill="none"/>'; }
    else if (z.n === 'moss' || z.n === 'well') for (i = 0; i < 5; i++) { x = cx - rx * .8 + i * rx * .4; y = top + 18 + r() * 40 + Math.abs(i - 2) * 9; s += '<path d="M' + n1(x) + ' ' + top + 'q6 ' + n1((y - top) / 2) + ' 0 ' + n1(y - top) + '" stroke="' + K.lit('#5d7a3a', x, y, 0) + '" stroke-width="2.400" fill="none"/>' + K.p([x - 6, y - 10, x + 1, y - 16, x + 2, y - 7], '#7fa348') + K.p([x + 7, y - 2, x, y - 8, x - 1, y + 3], '#6b8f3c'); }
    else if (z.n === 'stars') s += stars(r, cx - rx, top, rx * 2, y1 - top - 40, 34, .9);
    else s += K.p([cx - rx, top - 4, cx - rx * .1, top - 4, cx - rx * .55, top + 34, cx - rx, top + 74], z.cloth, .9) + K.p([cx + rx, top - 4, cx + rx * .1, top - 4, cx + rx * .55, top + 34, cx + rx, top + 74], z.cloth, .72);
    return s;
  }
  /* stairs from the floor (x0,y0) up to (x1,y1); lit ones show the way you came */
  function stairs(K, z, x0, y0, x1, y1, on) {
    var n = Math.round((y0 - y1) / 18), dx = (x1 - x0) / n, dy = (y1 - y0) / n, s = '', i, d = dx < 0 ? -1 : 1, x, y;
    s += K.p([x0, y0, x0 + dx * 1.8, y0, x1 + dx * 1.8, y1, x1 - dx * .6, y1], z.s, .62, .05);
    for (i = 0; i < n; i++) { x = x0 + dx * i; y = y0 + dy * (i + 1);
      s += K.q(x, y, x + dx, y, x + dx, y - dy * 1.15, x, y - dy, z.s, .86) + K.p([x, y - dy, x + dx, y - dy * 1.15, x + dx * 2, y - dy * .5, x + dx * 2, y + 4, x + dx, y + 2], z.s, .66) + K.p([x - d * 3.500, y, x + dx, y, x + dx, y - 5, x - d * .5, y - 5], on ? mix(z.s, '#ffcf6a', .6) : z.s, on ? 1.2 : 1.18);
      if (on) s += P([x - d * 3.500, y, x + dx, y, x + dx, y + 2.200, x - d * 3, y + 2.200], '#ffd873'); }
    var rail = '', c = K.lit(z.t, (x0 + x1) / 2, (y0 + y1) / 2, 0);
    for (i = 0; i <= n; i += 3) { x = x0 + dx * (i + .5); y = y0 + dy * (i + 1) - 5; rail += 'M' + n1(x) + ' ' + n1(y) + 'v-22'; }
    return s + '<path d="' + rail + 'M' + n1(x0 + dx * .5) + ' ' + n1(y0 + dy - 27) + 'L' + n1(x0 + dx * (n + .5)) + ' ' + n1(y0 + dy * (n + 1) - 27) + '" stroke="' + c + '" stroke-width="3" fill="none"/>';
  }
  /* the thick floor: tiles on top, a carved stone edge in front */
  function slab(K, z, x0, x1, y, dt, h, big) {
    var s = '', i, n = Math.round((x1 - x0) / 34), w = (x1 - x0) / n;
    for (i = 0; i < n; i++) { var a = x0 + i * w, b = a + w, q = function (x) { return 200 + (x - 200) * .95; }; s += K.q(q(a), y - dt, q(b) - .8, y - dt, b - .8, y, a, y, z.s, 1.2 + (K.r() - .5) * .16); }
    s += K.p([x0, y, x1, y, x1 + 3, y + 4, x0 - 3, y + 4], z.s, 1.3, .05);
    n = Math.round((x1 - x0) / 52); w = (x1 - x0 + 6) / n;
    for (i = 0; i < n; i++) s += K.box(x0 - 3 + i * w, y + 4, w - .6, h - 9, z.s, 3);
    return s + K.p([x0 + 4, y + h - 5, x1 - 4, y + h - 5, x1 - 10, y + h, x0 + 10, y + h], z.s, .45, .05);
  }
  var WARM = [1.15, .78, .42];
  function litBy(st, z, L) { return st === 'locked' ? [] : L.map(function (l) { return { x: l[0], y: l[1], r: l[2], c: WARM, k: l[3] * (st === 'now' ? 1.15 : .95) }; }); }
  function ambOf(st) { return st === 'locked' ? [.36, .4, .56] : st === 'now' ? [.56, .53, .58] : [.6, .55, .54]; }

  /* ---- one floor. o: {k: floor number, of, big, side: -1 boss left / 1 right, zone, st: 'done'|'now'|'locked', acc, key} ---- */
  var H = { floor: 232, big: 340, base: 250, door: 400, cap: 190, isle: 262, bigIsle: 366 };
  /* where things stand, for a floor with the boss on the left (mirrored for the right): the same numbers place the pictures on top */
  var GEO = { floor: { bx: 126, bw: 184, bh: 168, foot: 42, hero: 240, stair: [366, 214] }, big: { bx: 156, bw: 236, bh: 262, foot: 50, hero: 300, door: 347 } };
  function floor(o) {
    var h = o.big ? H.big : H.floor, g = o.big ? GEO.big : GEO.floor, z = Z[o.zone], on = o.st !== 'locked', done = o.st === 'done', y = h - g.foot, fy = y + 8, ac = col(o.acc || z.g), gc = on ? (o.st === 'now' ? ac : hex(mix(z.g, '#ffcf8a', .5))) : hex(mix(z.g, '#6a80d0', .55));
    var tx = o.big ? 291 : 229, ty = o.big ? 96 : 74, K = Kit(o.k * 7 + 3, ambOf(o.st), litBy(o.st, z, o.big ? [[tx, ty, 90, .9], [22, ty, 60, .5]] : [[tx, ty, 80, .95]])), r = K.r, f = o.k / o.of, s = '', i;
    var rx = o.big ? 116 : 88, ry = o.big ? 104 : 78, top = o.big ? 32 : 20, sy = top + ry, cx = g.bx;
    s += '<defs>' + glow('hw', '#ffb04a', .85) + glow('hg', z.g, .5) + glow('hb', gc, on ? .85 : .5) + '</defs>' + skyRect((o.k - 1) / o.of, f, 400, h);
    if (f > .6) s += stars(r, 0, 0, 26, h, 10, f) + stars(r, 374, 0, 26, h, 10, f);
    if (o.k % 3 === 1 && f < .95) s += cloud(r, 388, h * .6, 60, hex(mix(sky(f), '#ffffff', .75)), .9); if (o.k % 3 === 2 && f < .95) s += cloud(r, 10, h * .4, 60, hex(mix(sky(f), '#ffffff', .75)), .9);
    /* the shaft, a little darker to the sides so it looks round */
    s += K.wall(18, 0, 382, y, 40, 26, z.w, function (px, py) { return Math.abs(px - cx) < rx - 4 && py > sy - Math.sqrt(Math.max(0, 1 - Math.pow((px - cx) / rx, 2))) * ry + 4; });
    s += P([18, 0, 30, 0, 30, h, 18, h], '#0a0818', .34) + P([370, 0, 382, 0, 382, h, 370, h], '#0a0818', .34) + P([18, 0, 382, 0, 382, 12, 18, 6], '#0a0818', .45);
    /* the boss's room */
    var p = archPts(cx, sy, rx, ry, y, 12); s += '<clipPath id="ro"><path d="M' + p.map(n1).join(' ').replace(/(\S+ \S+) /g, '$1L') + 'Z"/></clipPath>';
    var K2 = Kit(o.k * 11 + 1, on ? [.5, .48, .55] : [.34, .38, .56], [{ x: cx, y: h * .55, r: o.big ? 92 : 66, c: rgb(gc).map(function (v) { return v / 190; }), k: on ? 1 : .75 }]);
    s += '<g clip-path="url(#ro)">' + K2.tri(cx - rx, top - 2, cx + rx, y, 27, z.in, .3) + room(K2, z, cx, top, rx, y, r, on) + halo('hb', cx, h * .56, rx * 1.1, h * .46) + '</g>' + archRing(K, cx, sy, rx, ry, y - g.foot * .2, o.big ? 17 : 13, z.s, 11, o.big ? z.t : 0);
    /* the way up */
    if (!o.big) s += (o.k % 3 === 2 ? shield(K, z, 338, 48) : windowOut(K, 338, 16, 32, 44, f, z, r, on)) + stairs(K, z, g.stair[0], y + 4, g.stair[1], -14, done);
    else {
      var d = g.door, dy = y - 104; s += P(archPts(d, dy, 21, 20, y, 8), done ? '#7a4a1c' : '#0c0a16');
      for (i = 0; i < 6; i++) s += P([d - 21, y - i * 17, d + 21, y - i * 17, d + 21, y - i * 17 - 17, d - 21, y - i * 17 - 17], hex(mix(done ? '#ffcf74' : '#3c3a52', '#16121e', i * .14))) + P([d - 21, y - i * 17 - 17, d + 21, y - i * 17 - 17, d + 21, y - i * 17 - 13, d - 21, y - i * 17 - 13], hex(mix(done ? '#fff0b8' : '#57546e', '#16121e', i * .14)));
      if (!done) for (i = -2; i <= 2; i++) s += K.p([d + i * 9 - 1.800, dy - 18, d + i * 9 + 1.800, dy - 18, d + i * 9 + 1.800, y - 2, d + i * 9 - 1.800, y - 2], '#9aa0ae', 1.1); if (!done) for (i = 0; i < 4; i++) s += K.p([d - 21, dy + i * 27, d + 21, dy + i * 27, d + 21, dy + i * 27 + 4, d - 21, dy + i * 27 + 4], '#7f8594');
      s += archRing(K, d, dy, 21, 20, y, 9, z.s, 7, z.t) + (done ? halo('hw', d, y - 50, 56) : '') + torch(K, tx, ty, 1.15, on) + torch(K, 27, ty, .9, on);
      s += banner(K, d - 15, 36, 30, 76, z.cloth, done ? 2 : 1);
    }
    /* the floor itself: a big one is a balcony that sticks out over the edge */
    if (o.big) { [34, 122, 278, 366].forEach(function (x) { s += K.p([x - 10, h - 12, x + 10, h - 12, x + 5, h, x - 5, h], z.s, .7); }); s += slab(K, z, 5, 395, fy, 24, h - fy, 1) + edge(K, z, 6, 394, fy + 2, r, on) + [8, 392].map(function (x) { return K.box(x - 8, fy - 32, 16, 34, z.s, 3) + K.p([x - 10, fy - 32, x + 10, fy - 32, x, fy - 44], z.t, 1.15); }).join(''); }
    else s += slab(K, z, 11, 389, fy, 20, h - fy) + edge(K, z, 12, 388, fy + 2, r, on) + (o.k % 2 ? prop(K, z, 303, fy - 3, r, on) : prop2(K, z, 303, fy - 3, o.k / 2 % 3, on)) + torch(K, tx, ty, .95, on);
    return svg(400, h, o.side > 0 ? '<g transform="matrix(-1 0 0 1 400 0)">' + s + '</g>' : s);
  }
  /* the foot of the tower: gate, path and trees */
  function base() {
    var h = H.base, z = Z[0], K = Kit(5, [.72, .66, .56], [{ x: 200, y: 96, r: 74, c: WARM, k: .8 }, { x: 60, y: 40, r: 160, c: [1, .8, .5], k: .25 }]), r = K.r, s = '<defs>' + glow('hw', '#ffb04a', .85) + '</defs>', i, gy = 158;
    s += '<rect width="400" height="' + h + '" fill="' + hex(sky(0)) + '"/>';
    [[-10, 60, 100, '#a9a487'], [410, 70, 110, '#a9a487'], [30, 30, 60, '#8c9276'], [372, 34, 66, '#8c9276']].forEach(function (m) { s += P([m[0] - m[2], gy, m[0] - 10, gy - m[1], m[0], gy], hex(mix(m[3], '#ffffff', .18))) + P([m[0], gy, m[0] - 10, gy - m[1], m[0] + m[2], gy], m[3]); });
    s += K.wall(18, 0, 382, gy, 44, 27, z.w, function (x, y) { return Math.abs(x - 200) < 40 && y > 60; }) + K.p([18, 40, 18, gy + 8, -4, gy + 8], z.s) + K.p([382, 40, 382, gy + 8, 404, gy + 8], z.s, .7);
    s += P([18, 0, 382, 0, 382, 14, 18, 8], '#0a0818', .4);
    s += P(archPts(200, 84, 44, 44, gy + 4, 10), '#7a4a1c') + halo('hw', 200, 116, 62, 56);
    for (i = 0; i < 5; i++) s += P([158 + i * 5, gy + 4 - i * 13, 242 - i * 5, gy + 4 - i * 13, 242 - i * 5, gy - 9 - i * 13, 158 + i * 5, gy - 9 - i * 13], hex(mix('#ffd98a', '#8a5a2c', i * .2))) + P([158 + i * 5, gy - 9 - i * 13, 242 - i * 5, gy - 9 - i * 13, 240 - i * 5, gy - 5 - i * 13, 160 + i * 5, gy - 5 - i * 13], hex(mix('#fff2c4', '#8a5a2c', i * .18)));
    [-1, 1].forEach(function (d) { for (i = 0; i < 3; i++) s += K.q(200 + d * (44 + i * 9), 74 + i * 2, 200 + d * (53 + i * 9), 72 + i * 3, 200 + d * (53 + i * 9), gy + 6, 200 + d * (44 + i * 9), gy + 5, '#8a5a33', 1.1 - i * .1); s += K.p([200 + d * 44, 96, 200 + d * 71, 98, 200 + d * 71, 104, 200 + d * 44, 102], '#7f858c') + K.p([200 + d * 44, 134, 200 + d * 71, 135, 200 + d * 71, 141, 200 + d * 44, 140], '#7f858c', .8); });
    s += archRing(K, 200, 84, 44, 44, 84, 16, z.s, 9, z.t) + torch(K, 108, 84, 1.2, 1) + torch(K, 292, 84, 1.2, 1) + banner(K, 46, 34, 32, 70, z.cloth) + banner(K, 322, 34, 32, 70, z.cloth);
    /* ground, path, bushes and pines */
    s += K.tri(-4, gy, 404, h, 34, '#7f9a48', .22);
    var pw = [44, 52, 66, 86, 112]; for (i = 0; i < 4; i++) s += K.q(200 - pw[i], gy + 4 + i * 23, 200 + pw[i], gy + 4 + i * 23, 200 + pw[i + 1], gy + 27 + i * 23, 200 - pw[i + 1], gy + 27 + i * 23, '#c9a673', 1.05 - i * .03) + K.p([200 - pw[i] * .5, gy + 8 + i * 23, 200 + pw[i] * .1, gy + 7 + i * 23, 200 - pw[i] * .1, gy + 20 + i * 23, 200 - pw[i] * .6, gy + 18 + i * 23], '#b08d5e');
    [[20, 184, 1.1], [62, 176, .72], [384, 186, 1.15], [340, 176, .75]].forEach(function (t) { var x = t[0], y = t[1], q = t[2]; s += K.p([x - 5 * q, y, x + 5 * q, y, x + 3 * q, y - 18 * q, x - 3 * q, y - 18 * q], '#7a4e2c'); for (i = 0; i < 3; i++) { var w = (32 - i * 8) * q, b = y - (12 + i * 25) * q, tp = b - 38 * q; s += K.p([x - w, b, x, tp, x - 2 * q, b + 5 * q], '#5f8a40', 1.1) + K.p([x - 2 * q, b + 5 * q, x, tp, x + w, b], '#44703a', .9); } });
    [[118, 184, 13], [288, 188, 15], [98, 190, 9]].forEach(function (t) { s += K.p([t[0] - t[2], t[1], t[0] - t[2] * .5, t[1] - t[2] * .9, t[0] + t[2] * .3, t[1] - t[2], t[0], t[1]], '#a5a18e', 1.1) + K.p([t[0], t[1], t[0] + t[2] * .3, t[1] - t[2], t[0] + t[2], t[1]], '#7f7c70'); });
    return svg(400, h, s);
  }
  /* the summit: battlements and the door with its nine locks. n = key pieces, open = the door stands open */
  function door(n, open, st) {
    var h = H.door, z = Z[8], K = Kit(77, st === 'locked' ? [.5, .52, .72] : [.66, .6, .66], [{ x: 200, y: 210, r: 110, c: open ? [.9, .6, 1.3] : WARM, k: open ? .9 : .4 + n * .06 }]), r = K.r, s = '<defs>' + glow('hw', '#ffc25a', .85) + glow('hv', '#b070ff', .95) + '</defs>', i, y = h - 50;
    s += '<linearGradient id="sk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="' + hex(sky(1)) + '"/><stop offset="1" stop-color="#1b1150"/></linearGradient><rect width="400" height="' + h + '" fill="url(#sk)"/>' + stars(r, 0, 0, 400, y, 70);
    s += P([318, 40, 334, 34, 350, 40, 356, 56, 350, 72, 334, 78, 318, 72, 312, 56], '#fff0c4') + P([334, 34, 350, 40, 356, 56, 350, 72, 334, 78, 340, 56], '#e6cf98') + cloud(r, 330, 92, 110, '#6a62b8', .75) + cloud(r, 40, 150, 130, '#5a52a8', .7);
    s += halo(open ? 'hv' : 'hw', 200, 200, 190, 190);
    /* battlements */
    for (i = 0; i < 8; i++) if (i < 2 || i > 5) s += K.box(16 + i * 47, y - 42, 34, 46, z.w, 4) + K.p([14 + i * 47, y - 42, 52 + i * 47, y - 42, 48 + i * 47, y - 50, 18 + i * 47, y - 50], z.s, 1.2);
    s += K.wall(18, y - 14, 382, y, 40, 14, z.w);
    [-1, 1].forEach(function (d) { var x = 200 + d * 112; for (i = 0; i < 6; i++) s += K.q(x - 15, y - 26 - i * 27, x + 15, y - 26 - i * 27, x + 15, y - i * 27, x - 15, y - i * 27, z.s, 1.05 - d * .12); s += K.box(x - 21, y - 14, 42, 16, z.t) + K.box(x - 20, y - 174, 40, 14, z.t) + gem(x, y - 176, 11, 34, open ? '#b070ff' : '#7f78d8', 0); });
    s += K.box(76, y - 4, 248, 12, z.s, 3);
    /* the door leaves, or the light behind them */
    var pts = archPts(200, 206, 78, 96, y - 4, 14);
    s += P(pts, open ? '#7a3fe0' : '#2a2140');
    if (open) { s += '<clipPath id="dr"><path d="M' + pts.map(n1).join(' ').replace(/(\S+ \S+) /g, '$1L') + 'Z"/></clipPath><g clip-path="url(#dr)">'; for (i = 0; i < 26; i++) { var a = i / 26 * 6.283, b = (i + 1) / 26 * 6.283, q = 200; s += P([200, 226, 200 + Math.cos(a) * q, 226 + Math.sin(a) * q, 200 + Math.cos(b) * q, 226 + Math.sin(b) * q], ['#8a4cf0', '#a066ff', '#c08aff', '#7438d8'][i % 4]); } s += halo('hv', 200, 226, 80) + '<ellipse cx="200" cy="226" rx="30" ry="38" fill="#fff" opacity=".9"/>' + stars(r, 130, 120, 140, 220, 24) + '</g>'; }
    else { [-1, 1].forEach(function (d) { for (i = 0; i < 4; i++) { var xa = 200 + d * (2 + i * 18.500), xb = 200 + d * (20 + i * 18.500), yt = function (x) { var u = Math.min(1, Math.abs(x - 200) / 76); return 208 - Math.sqrt(1 - u * u) * 92; }; s += K.q(xa, yt(xa), xb, yt(xb), xb, y - 5, xa, y - 5, '#7a4e36', 1.15 - i * .08); } [250, 312].forEach(function (yy) { s += K.p([200 + d * 3, yy, 200 + d * 74, yy, 200 + d * 62, yy + 5, 200 + d * 74, yy + 10, 200 + d * 3, yy + 10], z.t, d < 0 ? 1.1 : .85); }); });
      s += K.p([200, 190, 226, 218, 200, 246, 174, 218], z.t, 1.2) + K.p([200, 190, 226, 218, 200, 246], z.t, .8) + P([200, 206, 206, 212, 203, 218, 206, 231, 194, 231, 197, 218, 194, 212], n >= 9 ? '#fff3b8' : '#1a1020'); if (n >= 9) s += halo('hw', 200, 218, 60); }
    s += archRing(K, 200, 206, 78, 96, y - 4, 22, z.s, 9);
    /* one light per key piece */
    for (i = 0; i < 9; i++) { var t = Math.PI - Math.PI * (i + .5) / 9, gx = 200 + Math.cos(t) * 90, yy2 = 206 - Math.sin(t) * 108, ok = i < n; if (ok) s += halo('hw', gx, yy2, 20); s += P([gx, yy2 - 8, gx + 7, yy2, gx, yy2 + 8, gx - 7, yy2], ok ? '#ffd45e' : '#1f1a3c') + P([gx, yy2 - 8, gx + 7, yy2, gx, yy2], ok ? '#fff2ba' : '#352d5e'); }
    s += slab(K, z, 5, 395, y + 10, 26, 40, 1) + edge(K, z, 6, 394, y + 12, r, 1);
    return svg(400, h, s);
  }
  /* sky above the door while it is shut: flags and stars */
  function cap() {
    var h = H.cap, r = rng(12), s = '<linearGradient id="sk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1b1150"/><stop offset="1" stop-color="#0d0a2a"/></linearGradient><rect width="400" height="' + h + '" fill="url(#sk)"/>' + stars(r, 0, 0, 400, h, 60);
    return svg(400, h, s + cloud(r, 90, 150, 120, '#4a429a', .6) + cloud(r, 340, 110, 100, '#4a429a', .5));
  }
  /* Beyond: rocks floating over the clouds. o as for floor() */
  function isle(o) {
    var h = o.big ? H.bigIsle : H.isle, on = o.st !== 'locked', cx = o.big ? 170 : 150, w = o.big ? 150 : 118, y = h - (o.big ? 92 : 82), ac = col(o.acc || '#c08aff'), K = Kit(o.k * 13 + 5, on ? [.66, .6, .8] : [.36, .36, .6], on ? [{ x: cx, y: y - 60, r: 100, c: rgb(ac).map(function (v) { return v / 200; }), k: .9 }] : []), r = K.r, i, f = o.k / o.of, c0 = hex(mix('#1b1150', '#2c0f4a', f)), s = '<defs>' + glow('hb', on ? ac : '#6a5ad0', on ? .8 : .5) + glow('hw', '#ffb04a', .85) + '</defs><rect width="400" height="' + h + '" fill="#160d3e"/>' + stars(r, 0, 0, 400, h, 44);
    if (o.k === 1) for (i = 0; i < 6; i++) s += cloud(r, i * 80 - 4, h - 4 + (i % 2) * 6, 130, '#8f84dc', 1);
    s += halo('hb', cx, y - (o.big ? 100 : 74), o.big ? 180 : 150, o.big ? 150 : 120);
    if (o.big) { s += archRing(K, cx, y - 128, 104, 96, y, 18, '#6a5a92', 11).replace(/^/, '<g>') + '</g>'; }
    /* rock below, in three tiers of facets */
    var n = 8, rows = [[w, 0], [w * .82, 22], [w * .46, 48], [w * .1, o.big ? 88 : 78]];
    for (var j = 0; j < 3; j++) for (i = 0; i < n; i++) { var A = rows[j], B = rows[j + 1], u = function (R, t, o2) { return cx - R + 2 * R * t + (t > 0 && t < 1 ? (o2 ? 4 : -4) : 0); }; s += K.q(u(A[0], i / n), y + A[1] + (i % 2) * 3, u(A[0], (i + 1) / n), y + A[1] + ((i + 1) % 2) * 3, u(B[0], (i + 1) / n), y + B[1] + ((i + j) % 2) * 7, u(B[0], i / n), y + B[1] + ((i + 1 + j) % 2) * 7, '#6d5a8c', 1.05 - i / n * .35 - j * .16); }
    for (i = 0; i < n; i++) s += K.q(cx - w * .86 + i * w * 1.72 / n, y - 14, cx - w * .86 + (i + 1) * w * 1.72 / n, y - 14, cx - w + (i + 1) * w * 2 / n, y + 3, cx - w + i * w * 2 / n, y + 3, '#8f7ab4', 1.15);
    s += gem(cx - w * .72, y + 1, 7, 26, '#a870ff', -6) + gem(cx - w * .6, y + 2, 5, 15, '#c79aff', 3) + gem(cx + w * .8, y, 6, 20, '#a870ff', 5) + gem(cx - 6, y + 66, 6, -22, '#a870ff', 2);
    /* stepping stones to the next rock */
    [[318, h - 96, 26], [350, h - 150, 22], [318, h - 200, 19]].concat(o.big ? [[346, h - 256, 17]] : []).forEach(function (q) { s += K.p([q[0] - q[2], q[1], q[0] - q[2] * .7, q[1] - 6, q[0] + q[2] * .7, q[1] - 6, q[0] + q[2], q[1]], '#9d88c2', o.st === 'done' ? 1.3 : 1.1) + K.p([q[0] - q[2], q[1], q[0] + q[2] * .1, q[1], q[0], q[1] + q[2] * .7], '#6d5a8c') + K.p([q[0] + q[2] * .1, q[1], q[0] + q[2], q[1], q[0], q[1] + q[2] * .7], '#6d5a8c', .7); });
    return svg(400, h, o.side > 0 ? '<g transform="matrix(-1 0 0 1 400 0)">' + s + '</g>' : s);
  }

  /* ---- the arena: the same tower room, seen from inside. zone 0-8, or -1 for Beyond ---- */
  function backdrop(zone, acc, seed) {
    var by = zone < 0, z = by ? { n: 'stars', w: '#4a3d78', s: '#75629e', t: '#d9a8ff', in: '#1c1244', g: '#c08aff', cloth: '#5a2a90' } : Z[zone], a = col(acc), W = 400, h = 600, fy = 372, i, j;
    var K = Kit(seed + 9, [.4, .38, .46], [{ x: 62, y: 190, r: 86, c: WARM, k: 1 }, { x: 338, y: 190, r: 86, c: WARM, k: 1 }, { x: 200, y: 470, r: 150, c: WARM, k: .55 }, { x: 236, y: 250, r: 120, c: rgb(a).map(function (v) { return v / 235; }), k: .75 }]), r = K.r, s = '<defs>' + glow('hw', '#ffb04a', .8) + glow('hb', a, .85) + glow('hg', z.g, .5) + '</defs>', cx = 226;
    s += K.wall(0, 0, W, fy, 54, 38, z.w, function (x, y) { return Math.abs(x - cx) < 112 && y > 130; });
    var p = archPts(cx, 196, 122, 128, fy, 14); s += '<clipPath id="ro"><path d="M' + p.map(n1).join(' ').replace(/(\S+ \S+) /g, '$1L') + 'Z"/></clipPath><g clip-path="url(#ro)">' + K.tri(cx - 124, 66, cx + 124, fy, 36, z.in, .3) + room(K, z, cx, 72, 122, fy, r, 1) + halo('hb', cx, 236, 170, 190) + '</g>' + archRing(K, cx, 196, 122, 128, fy, 24, z.s, 13, z.t);
    /* floor tiles running towards you */
    for (j = 0; j < 7; j++) { var y0 = fy + Math.pow(j / 7, 1.500) * (h - fy), y1 = fy + Math.pow((j + 1) / 7, 1.500) * (h - fy), k0 = 1 + (y0 - fy) / 190, k1 = 1 + (y1 - fy) / 190; for (i = -6; i < 6; i++) { var o = (j % 2) * 22, q = function (x, k) { return 200 + (x + o) * k; }, l = q(i * 44, k0); if (l > W + 90 || q(i * 44 + 44, k1) < -90) continue; s += K.q(l + 1, y0 + 1, q(i * 44 + 44, k0) - 1, y0 + 1, q(i * 44 + 44, k1) - 1, y1 - 1, q(i * 44, k1) + 1, y1 - 1, mix(z.s, '#ffffff', .1), 1.12 + (r() - .5) * .2 - j * .03); } }
    s = s.replace('</defs>', '</defs><rect width="400" height="600" fill="' + hex(mix(z.s, '#000000', .72)) + '"/>') + '<ellipse cx="236" cy="430" rx="190" ry="60" fill="url(#hb)" opacity=".7"/>';
    [[0, -1], [400, 1]].forEach(function (c) { var x = c[0], d = c[1]; for (i = 0; i < 9; i++) s += K.q(x - d * 34, i * 48 - 16, x + d * 4, i * 48 - 16, x + d * 4, i * 48 + 31, x - d * 34, i * 48 + 31, z.s, .92 + (i % 2) * .1); s += K.box(d < 0 ? -6 : 356, 384, 50, 22, z.s, 4) + torch(K, x - d * 58, 190, 1.700, 1); });
    s += prop(K, z, 50, 428, r, 1) + edge(K, z, 40, 360, fy, r, 1) + P([0, 545, 400, 545, 400, 600, 0, 600], '#07050f', .35) + P([0, 572, 400, 572, 400, 600, 0, 600], '#07050f', .35);
    return svg(W, h, s);
  }

  /* a boss's own colour, calmed down with the light of its part of the tower */
  function tone(acc, zone) { return hex(mix(mix(col(acc), zone < 0 ? '#b070ff' : Z[zone].g, .55), '#ffb060', .18)); }
  return { tone: tone, H: H, GEO: GEO, floor: floor, base: base, door: door, cap: cap, isle: isle, backdrop: backdrop, zones: Z };
})();
