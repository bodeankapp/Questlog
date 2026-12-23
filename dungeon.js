/* Dungeon art: the tower you climb, floor by floor, and the arena. The rooms themselves are the pictures in lairs/; the tower around them is
   drawn here as flat, faceted shapes with the light worked out per facet, so it matches the low-poly hero. Each scene is one SVG picture (a data address), drawn when it is needed. */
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
  /* the sky outside: a dying red at the gate, then storm, then the cold dark of the top. f = height, 0 to 1 */
  var SKY = [[0, '#4b3340'], [.06, '#3a3146'], [.2, '#2e3350'], [.45, '#262d49'], [.7, '#1c1e3c'], [.86, '#181334'], [1, '#141338']];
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
  function flame(x, y, z, k) { var a = k ? '#1f9a94' : '#f2701d', b = k ? '#5fe6d2' : '#ffb02e', c = k ? '#e2fff6' : '#fff0b8'; return P([x - 6 * z, y, x - 7 * z, y - 8 * z, x - 2 * z, y - 13 * z, x, y - 23 * z, x + 4 * z, y - 12 * z, x + 7 * z, y - 7 * z, x + 5 * z, y], a) + P([x - 4 * z, y, x - 4 * z, y - 7 * z, x + 1 * z, y - 16 * z, x + 4 * z, y - 6 * z, x + 3 * z, y], b) + P([x - 2 * z, y, x - 1.5 * z, y - 5 * z, x + .5 * z, y - 9 * z, x + 2 * z, y - 4 * z, x + 1.5 * z, y], c); }
  function torch(K, x, y, z, on) { return (on ? halo('hw', x, y - 10 * z, 62 * z) : '') + K.p([x - 2.5 * z, y + 4 * z, x + 2.5 * z, y + 4 * z, x + 1.5 * z, y + 24 * z, x - 1.5 * z, y + 24 * z], '#6b4426') + K.p([x - 7 * z, y - 2 * z, x + 7 * z, y - 2 * z, x + 4 * z, y + 6 * z, x - 4 * z, y + 6 * z], '#7d7f8c', 1.1) + K.p([x, y - 2 * z, x + 7 * z, y - 2 * z, x + 4 * z, y + 6 * z, x, y + 6 * z], '#50525e') + (on ? flame(x, y - 2 * z, z) : ''); }
  function gem(x, y, w, h, c, tilt) { var t = tilt || 0, l = hex(mix(c, '#ffffff', .45)), d = hex(mix(c, '#101030', .45)); return P([x - w, y, x - w * .8 + t * .6, y - h * .7, x + t, y - h, x, y], l) + P([x, y, x + t, y - h, x + w * .8 + t * .6, y - h * .62, x + w, y], d) + P([x - w * .35, y, x - w * .2 + t * .6, y - h * .6, x + t, y - h, x + w * .3, y], c); }
  /* a hanging cloth with the key on it when it belongs to a big boss */
  function banner(K, x, y, w, h, c, key) {
    var m = x + w / 2, s = K.p([x - 3, y - 3, x + w + 3, y - 3, x + w + 3, y + 1, x - 3, y + 1], '#c79a4c', 1.1);
    s += K.p([x, y, m, y, m, y + h * .5, x, y + h * .42], c, 1.12) + K.p([m, y, x + w, y, x + w, y + h * .42, m, y + h * .5], c, .94) + K.p([x, y + h * .42, m, y + h * .5, m, y + h * .82, x, y + h], c) + K.p([m, y + h * .5, x + w, y + h * .42, x + w, y + h, m, y + h * .82], c, .8);
    if (key) { var g = key === 2 ? '#ffd873' : '#c9a45c', yy = y + h * .3; s += '<g fill="none" stroke="' + g + '" stroke-width="2.6"><path d="M' + (m - 4.5) + ' ' + yy + 'l4.500-5 4.500 5-4.500 5z"/><path d="M' + m + ' ' + (yy + 5) + 'v15M' + m + ' ' + (yy + 13) + 'h5M' + m + ' ' + (yy + 19) + 'h5"/></g>'; }
    return s;
  }
  /* the edge of a floor from x0 to x1 at height y: ice, or a metal strip */
  function edge(K, z, x0, x1, y, r, on) {
    var s = '', x, h, w;
    if (z.n === 'ice') { s += K.p([x0 - 2, y + 2, x0 + 2, y - 5, x1 - 2, y - 5, x1 + 2, y + 2], '#b9cbd8', 1); for (x = x0 + 4; x < x1 - 8; x += w) { w = 7 + r() * 11; h = 4 + r() * 15; s += K.p([x, y, x + w * .5, y, x + w * .45, y + h], '#a9c4d8') + K.p([x + w * .5, y, x + w, y, x + w * .45, y + h], '#5f86a6'); } }
    else s += K.p([x0, y - 1.500, x1, y - 1.500, x1, y + 2.500, x0, y + 2.500], z.t, 1.1, 0);
    return s;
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

  /* ---- sizes. A lair picture is 400 wide and 360 high in these units, with its floor line at 286 (lairs/, 800x720) ---- */
  var H = { floor: 274, big: 348, base: 250, door: 400, cap: 190, isle: 332, bigIsle: 412 }, SLAB = { floor: 38, big: 50 };
  /* how high the feet stand above the lower edge of a floor; hero, ladder and boss are places from the left */
  var GEO = { foot: { floor: 60, big: 74, isle: 118, bigIsle: 138 }, line: 286, hero: 62, ladder: 34, boss: 226 };
  function skull(K, a, b, k, c) { c = c || '#a89f8c'; return K.p([a - 11 * k, b - 9 * k, a - 7 * k, b - 19 * k, a, b - 21 * k, a + 1 * k, b, a - 5 * k, b, a - 6 * k, b - 4 * k], c, 1.05) + K.p([a, b - 21 * k, a + 6 * k, b - 20 * k, a + 11 * k, b - 10 * k, a + 6 * k, b - 4 * k, a + 5 * k, b, a + 1 * k, b], c, .74) + P([a - 7 * k, b - 11 * k, a - 1.500 * k, b - 9 * k, a - 3 * k, b - 5 * k, a - 6 * k, b - 6 * k], '#0c0810') + P([a + 1.500 * k, b - 9 * k, a + 7 * k, b - 11 * k, a + 6 * k, b - 6 * k, a + 3 * k, b - 5 * k], '#0c0810'); }
  function chain(K, x, y0, y1, w) { return '<path d="M' + n1(x) + ' ' + n1(y0) + 'V' + n1(y1) + '" stroke="' + K.lit('#5d5f6b', x, y0, 0) + '" stroke-width="' + w + '" stroke-dasharray="' + w * 1.700 + ' ' + n1(w * .7) + '" fill="none"/>'; }

  /* ---- what stands in front of the lair and makes it one tower: broken outer walls, the torn ceiling and the heavy slab under it.
     o: {k: floor number, of, big, side, zone, st: 'done'|'now'|'locked', acc, by: Beyond} ---- */
  function frame(o) {
    var h = o.by ? (o.big ? H.bigIsle : H.isle) : o.big ? H.big : H.floor, z = Z[Math.max(0, o.zone)], on = o.st !== 'locked', K = Kit(o.k * 17 + (o.by ? 400 : 5), on ? [.62, .58, .66] : [.36, .37, .5], []), r = K.r, f = o.k / o.of, s = '', i, x, y, w,
      st = mix(z.s, '#2b2632', .62), wl = mix(z.w, '#231f2b', .66), fe = '#4a4a55', sl = o.by ? 0 : o.big ? SLAB.big : SLAB.floor, y0 = h - sl;
    s += '<defs><linearGradient id="a"><stop offset="0" stop-color="#05030a" stop-opacity=".5"/><stop offset="1" stop-color="#05030a" stop-opacity="0"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05030a" stop-opacity=".6"/><stop offset="1" stop-color="#05030a" stop-opacity="0"/></linearGradient>' + glow('hw', '#ffb04a', .85) + '</defs>';
    if (o.by) {
      /* Beyond: the lair floats on a torn rock over the void */
      y = h - (o.big ? 92 : 78); var n = 10, R = [[204, 0], [178, 20], [104, 42], [20, 72]], j; s += '<rect y="' + (y + 8) + '" width="400" height="' + (h - y) + '" fill="#160d3e"/>' + stars(r, 0, y + 24, 400, h - y - 24, 16);
      for (j = 0; j < 3; j++) for (i = 0; i < n; i++) { var u = function (q, t) { return 200 - R[q][0] + 2 * R[q][0] * t; }, v = function (q, t) { return y + R[q][1] + ((t * n + q) % 2) * 8; }; s += K.q(u(j, i / n), v(j, i / n), u(j, (i + 1) / n), v(j, (i + 1) / n), u(j + 1, (i + 1) / n), v(j + 1, (i + 1) / n), u(j + 1, i / n), v(j + 1, i / n), '#4e3f6e', 1.15 - Math.abs(i / n - .4) * .7 - j * .16); }
      s += gem(48, y + 24, 7, -26, '#a870ff', -4) + gem(356, y + 26, 6, -20, '#a870ff', 5) + gem(118, y + 40, 5, -16, '#c79aff', 0) + gem(284, y + 44, 6, -22, '#a870ff', 2);
      return svg(400, h, s);
    }
    /* only a gentle dark edge: the lair must show */
    s += '<rect width="40" height="' + y0 + '" fill="url(#a)"/><rect x="-400" width="40" height="' + y0 + '" fill="url(#a)" transform="scale(-1 1)"/><rect width="400" height="36" fill="url(#b)"/>';
    /* broken outer walls, with the sky behind them */
    [0, 1].forEach(function (d) { var X = function (q) { return d ? 400 - q : q; }, sk = hex(sky(f)); s += P([X(0), 0, X(9), 0, X(9), y0, X(0), y0], sk);
      if (f > .55) s += stars(r, d ? 392 : 1, 0, 7, y0, 5, .8);
      for (y = 0; y < y0;) { var bh = 17 + r() * 13, a = r() < .16 ? 9 : 3 + r() * 5, b = 13 + r() * 13 + (r() < .2 ? 7 : 0); if (y + bh > y0) bh = y0 - y; if (r() > .09) s += K.q(X(a), y + .8, X(b), y + 1 + r() * 4, X(b - r() * 5), y + bh - .8, X(a + r() * 2), y + bh - .8, wl, 1 + (r() - .5) * .3) + K.p([X(b), y + 2, X(b - 3), y + 2, X(b - 5), y + bh - 1, X(b - 3), y + bh - 1], wl, 1.35); y += bh; } });
    /* a torn ceiling: teeth of stone and chains with hooks */
    for (x = 12; x < 388; x += w) { w = 14 + r() * 26; y = 5 + r() * r() * 26 + (Math.abs(x - 200) > 120 ? 6 : 0); s += K.p([x, 0, x + w * .5, 0, x + w * (.3 + r() * .3), y], wl, .8) + K.p([x + w * .5, 0, x + w, 0, x + w * .45, y], wl, .5); }
    [40 + r() * 34, 296 + r() * 30].forEach(function (c, q) { if (r() < .3) return; var l = 26 + r() * (o.big ? 74 : 46); s += chain(K, c, 0, l, 3.4) + '<path d="M' + n1(c) + ' ' + n1(l) + 'v7q0 7-6 6-4-1-4-5" stroke="' + K.lit(fe, c, l, 0) + '" stroke-width="3" fill="none"/>'; });
    /* the slab: great blocks with a broken upper edge, held together by iron */
    s += P([3, y0 + 3, 397, y0 + 3, 397, h, 3, h], K.lit(mix(st, '#000000', .6), 200, h, 0));
    for (x = 0; x < 400; x += w) { w = Math.min(400 - x, 46 + r() * 44); if (400 - x - w < 26) w = 400 - x; var t1 = y0 - 1 + r() * 5, t2 = y0 - 1 + r() * 5, m = x + w * (.3 + r() * .4), t = 1 + (r() - .5) * .22;
      s += K.p([x + 1, t1, m, y0 - 3 + r() * 6, x + w - 1, t2, x + w - 1, t2 + 6, x + 1, t1 + 6], st, 1.6) + K.q(x + 1, t1 + 5, x + w - 1, t2 + 5, x + w - 1, h - 3, x + 1, h - 3 - r() * 3, st, t) + K.p([x + 1, h - 9, x + w - 1, h - 9, x + w - 3, h - 1, x + 3, h - 1], st, .5);
      if (r() < .75) { var c0 = x + 8 + r() * (w - 16); s += '<path d="M' + n1(c0) + ' ' + n1(y0 + 3) + 'l' + n1(r() * 10 - 5) + ' ' + n1(sl * .3) + ' ' + n1(r() * 14 - 7) + ' ' + n1(sl * .25) + ' ' + n1(r() * 8 - 4) + ' ' + n1(sl * .3) + '" stroke="#07050b" stroke-width="2.200" fill="none"/>'; } }
    if (z.n === 'ice') s += edge(K, z, 6, 394, y0 + 4, r, on);
    [30, 124, 276, 370].forEach(function (a, q) { var W = o.big ? 13 : 9; s += K.q(a - W, y0 - 2, a + W, y0 - 2, a + W, h - 2, a - W, h - 2, fe, q % 2 ? .9 : 1.1) + K.p([a - W, y0 - 2, a - W + 2.500, y0 - 2, a - W + 2.500, h - 2, a - W, h - 2], fe, 1.6); [7, sl - 9].forEach(function (b) { s += K.p([a - 3, y0 + b, a, y0 + b - 3, a + 3, y0 + b, a, y0 + b + 3], '#8a8790', 1.2); }); });
    /* spikes that point outwards; the big ones carry the heads of those who came before */
    [[0, 1], [400, -1]].forEach(function (c) { s += K.p([c[0], y0 + 10, c[0] + c[1] * 14, y0 + 3, c[0] + c[1] * 14, y0 + 17], fe, 1.2); });
    if (o.big) [77, 323].forEach(function (a) { s += K.p([a - 2, y0 - 6, a + 2, y0 - 6, a + 3, y0 + 12, a - 3, y0 + 12], fe, 1.2) + skull(K, a, y0 + 26, 1.250) + K.p([a - 12, y0 + 11, a - 23, y0 + 3, a - 21, y0 - 8, a - 8, y0 + 5], '#7d7263') + K.p([a + 12, y0 + 11, a + 23, y0 + 3, a + 21, y0 - 8, a + 8, y0 + 5], '#7d7263', .7); });
    return svg(400, h, s);
  }
  /* the way up: an iron chain ladder. It falls down when the boss is beaten */
  function ladder() {
    var K = Kit(3, [.8, .7, .62], []), s = '', i; s += chain(K, 7, 0, 340, 4) + chain(K, 33, 0, 340, 4);
    for (i = 0; i < 20; i++) { var y = 10 + i * 17, t = (i * 7 % 5) - 2; s += K.p([3, y + t, 37, y - t, 37, y - t + 3, 3, y + t + 3], '#b08050', 1.25) + K.p([3, y + t + 3, 37, y - t + 3, 37, y - t + 6, 3, y + t + 6], '#7a5230', .8); }
    return svg(40, 340, s);
  }
  /* a bare cave for a boss whose picture is missing. 400x360 like the pictures in lairs/ */
  function cave(zone, seed, acc) {
    var z = Z[Math.max(0, zone)], a = col(acc), K = Kit(seed * 5 + 2, [.24, .22, .3], [{ x: 214, y: 190, r: 74, c: rgb(a).map(function (v) { return v / 210; }), k: .9 }]), r = K.r, s = '<defs>' + glow('hb', a, .5) + '</defs>', i, x, w, rock = mix(z.w, '#2a2430', .5);
    s += K.tri(0, 0, 400, 270, 38, rock, .5) + halo('hb', 214, 180, 170, 130);
    for (i = 0; i < 9; i++) { x = i * 50 - 10 + r() * 20; w = 18 + r() * 22; var l = 30 + r() * 60 + Math.abs(i - 4) * 16; s += K.p([x, 0, x + w, 0, x + w * .5, l], rock, .7) + K.p([x + w, 0, x + w * 2, 0, x + w * .5, l], rock, .4); }
    s += K.tri(0, 262, 400, 360, 30, mix(z.s, '#2a2430', .45), .4);
    [[48, 280, 1.2], [70, 288, .9], [348, 282, 1.3], [326, 292, .9], [366, 296, 1]].forEach(function (q) { s += skull(K, q[0], q[1], q[2]); });
    return svg(400, 360, s + chain(K, 96, 0, 120, 4) + chain(K, 318, 0, 90, 4));
  }
  /* a dead tree: a bent trunk and bare arms. d = the side it leans to */
  function deadTree(K, x, y, q, d) {
    var s = '', c = '#3a2f36', arm = function (x0, y0, x1, y1, w) { s += K.p([x + d * x0 * q - w, y + y0 * q, x + d * x0 * q + w, y + y0 * q, x + d * x1 * q, y + y1 * q], c, .8 + K.r() * .5); };
    s += K.p([x - 10 * q, y + 3, x + 11 * q, y + 3, x + 5 * q + d * 4 * q, y - 44 * q, x - 4 * q + d * 4 * q, y - 44 * q], c, 1.1) + K.p([x + 2 * q, y + 3, x + 11 * q, y + 3, x + 5 * q + d * 4 * q, y - 44 * q, x + d * 4 * q, y - 44 * q], c, .6);
    arm(4, -40, 16, -112, 4.500 * q); arm(4, -42, -26, -84, 3.600 * q); arm(8, -62, 40, -92, 3 * q); arm(-12, -62, -34, -58, 2 * q); arm(22, -76, 28, -112, 1.900 * q); arm(-18, -74, -14, -104, 1.800 * q); arm(11, -86, -4, -118, 1.900 * q); arm(4, -26, 32, -44, 2.500 * q);
    return s;
  }
  /* the head of someone who came before, on a spike */
  function spike(K, x, y, h, k, tilt) { return K.p([x - 2.500, y, x + 2.500, y, x + tilt + 1.500, y - h, x + tilt - 1.500, y - h], '#4b3a35', 1.2) + skull(K, x + tilt, y - h + 9 * k, k) + K.p([x + tilt - 1.500, y - h - 10 * k, x + tilt + 1.500, y - h - 10 * k, x + tilt, y - h - 21 * k], '#8d8f9a', 1.2); }
  /* the foot of the tower: the gate, open like a mouth, with a cold light inside */
  function base() {
    var h = H.base, z = Z[0], COLD = [.35, .95, .98], K = Kit(5, [.4, .38, .5], [{ x: 200, y: 120, r: 62, c: COLD, k: 1 }, { x: 200, y: 215, r: 60, c: COLD, k: .4 }]), r = K.r, s = '<defs>' + glow('hw', '#46e0d0', .7) + glow('hr', '#8a2c38', .6) + '</defs>', i, gy = 158, X;
    s += '<rect width="400" height="' + h + '" fill="' + hex(sky(0)) + '"/>' + halo('hr', 0, 120, 120, 90) + halo('hr', 400, 120, 120, 90);
    [[-6, 92, 34], [16, 60, 26], [406, 100, 36], [384, 64, 28]].forEach(function (m) { s += K.p([m[0] - m[2], gy + 6, m[0] - 6, gy - m[1], m[0] + 2, gy + 6], '#3b2f42', 1.2) + K.p([m[0] + 2, gy + 6, m[0] - 6, gy - m[1], m[0] + m[2], gy + 6], '#3b2f42', .7); });
    s += K.wall(18, 0, 382, gy, 46, 28, mix(z.w, '#322b3a', .6), function (x, y) { return Math.abs(x - 200) < 44 && y > 60; }) + K.p([18, 30, 18, gy + 8, -8, gy + 8], '#3a3340') + K.p([382, 30, 382, gy + 8, 408, gy + 8], '#3a3340', .7);
    s += P([18, 0, 382, 0, 382, 16, 18, 10], '#05030a', .5);
    for (i = 0; i < 5; i++) { X = 40 + r() * 320; if (Math.abs(X - 200) < 80) continue; var Y = 20 + r() * 70; s += '<path d="M' + n1(X) + ' ' + n1(Y) + 'l' + n1(r() * 16 - 8) + ' 22 ' + n1(r() * 16 - 8) + ' 18 ' + n1(r() * 10 - 5) + ' 26" stroke="#07050b" stroke-width="2.400" fill="none"/>'; }
    /* inside: steps that go up into a cold light */
    s += P(archPts(200, 84, 46, 46, gy + 4, 10), '#0b2c33') + halo('hw', 200, 96, 60, 66);
    for (i = 0; i < 6; i++) s += P([156 + i * 6, gy + 4 - i * 13, 244 - i * 6, gy + 4 - i * 13, 244 - i * 6, gy - 9 - i * 13, 156 + i * 6, gy - 9 - i * 13], hex(mix('#0d2a33', '#2f8f90', i * .17))) + P([156 + i * 6, gy - 9 - i * 13, 244 - i * 6, gy - 9 - i * 13, 242 - i * 6, gy - 5 - i * 13, 158 + i * 6, gy - 5 - i * 13], hex(mix('#2b7a80', '#c8fff2', i * .17)));
    /* teeth above and below, and iron doors torn open */
    for (i = -3; i <= 3; i++) { X = 200 + i * 12; Y = 84 - Math.sqrt(2116 - i * i * 144); s += K.p([X - 6, Y - 2, X, Y - 2, X, Y + 32 - Math.abs(i) * 3], '#b9ae98', 1.1) + K.p([X, Y - 2, X + 6, Y - 2, X, Y + 32 - Math.abs(i) * 3], '#b9ae98', .6); }
    [-1, 1].forEach(function (d) { s += K.q(200 + d * 46, 78, 200 + d * 78, 64, 200 + d * 82, gy + 12, 200 + d * 46, gy + 5, '#3f3f4b', 1.1) + [92, 118, 144].map(function (y) { return K.p([200 + d * 46, y, 200 + d * 80, y - 4, 200 + d * 80, y + 2, 200 + d * 46, y + 5], '#62626f', 1.1); }).join(''); [100, 128].forEach(function (y) { s += K.p([200 + d * 62 - 4, y + 4, 200 + d * 62 + 4, y + 4, 200 + d * 58, y - 13], '#85858f', 1.1); }); });
    s += archRing(K, 200, 84, 46, 46, 84, 18, '#6a6270', 9) + skull(K, 200, 42, 2.100) + K.p([178, 24, 156, 6, 160, -6, 188, 12], '#8f836f') + K.p([222, 24, 244, 6, 240, -6, 212, 12], '#8f836f', .7) + P([193, 24, 197, 26, 195, 30, 191, 29], '#7dffec', 1) + P([207, 26, 212, 23, 210, 29, 205, 30], '#7dffec', 1);
    [-1, 1].forEach(function (d) { X = 200 + d * 112; s += halo('hw', X, 82, 50) + K.p([X - 3, 94, X + 3, 94, X + 2, 124, X - 2, 124], '#4a4a55') + K.p([X - 11, 84, X + 11, 84, X + 6, 96, X - 6, 96], '#5d5d69', 1.2) + flame(X, 84, 1.250, 1) + banner(K, 200 + d * 152 - 15, 26, 30, 84, '#5a1620'); });
    /* dead ground, a trodden path, and those who came before */
    s += K.tri(-4, gy, 404, h, 32, '#413c44', .45);
    var pw = [46, 54, 68, 88, 114]; for (i = 0; i < 4; i++) s += K.q(200 - pw[i], gy + 4 + i * 23, 200 + pw[i], gy + 4 + i * 23, 200 + pw[i + 1], gy + 27 + i * 23, 200 - pw[i + 1], gy + 27 + i * 23, '#6d6168', 1.1 - i * .08) + K.p([200 - pw[i] * .5, gy + 8 + i * 23, 200 + pw[i] * .1, gy + 7 + i * 23, 200 - pw[i] * .1, gy + 20 + i * 23, 200 - pw[i] * .6, gy + 18 + i * 23], '#4f454e');
    s += deadTree(K, 26, 182, 1.150, 1) + deadTree(K, 378, 186, 1.200, -1) + deadTree(K, 72, 174, .6, -1);
    s += spike(K, 122, 186, 44, 1.050, -3) + spike(K, 282, 188, 50, 1.150, 4) + spike(K, 98, 206, 62, 1.300, 3) + spike(K, 312, 210, 58, 1.300, -4) + skull(K, 148, 212, 1) + skull(K, 262, 226, 1.200) + skull(K, 350, 216, .9);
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
  /* a boss's own colour, calmed down with the light of its part of the tower */
  function tone(acc, zone) { return hex(mix(mix(col(acc), zone < 0 ? '#b070ff' : Z[zone].g, .55), '#ffb060', .18)); }
  return { tone: tone, H: H, GEO: GEO, frame: frame, ladder: ladder, cave: cave, base: base, door: door, cap: cap };
})();
