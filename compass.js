/* Herobit: the brain behind the Compass. No DOM, never changes the save, no network: nothing about a person ever leaves the phone for this.
   COMPASS.read(state, env) -> {ready, name, traits, course, ...}
     traits   what is true about how HE works, each with the numbers behind it. Only things that can be counted: no guesses about character or health
     course   how this week compares with his own normal (never with other people): lv 0 on course, 1 drifting, 2 off course, and the likely reason
   env = {today, add(day,n), wd(day) 0..6, gap(a,b), due(q,day), habits: his running daily habits, keptOf(q,n)} */
var COMPASS = (function () {
  'use strict';
  var C = {}, WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  C.BASE = 28; C.NOW = 7; C.MIN = 10;
  function arr(x) { return Array.isArray(x) ? x : []; }
  function va(l) { var m = avg(l); return l.length > 1 ? l.reduce(function (a, b) { return a + (b - m) * (b - m); }, 0) / (l.length - 1) : 0; }
  /* is this difference more than chance? */
  function real(a, b, k) { return Math.abs(avg(a) - avg(b)) > k * Math.sqrt(va(a) / a.length + va(b) / b.length + 0.0009); }
  function pc(x) { return Math.round(x * 100) + '%'; }
  function avg(l) { return l.length ? l.reduce(function (a, b) { return a + b; }, 0) / l.length : 0; }
  /* share of the day's habits that got done, for the last n days before today. A day the app stayed closed counts as nothing done */
  C.rates = function (state, env, n) {
    var h = state.history || {}, A = arr(state.activity), first = '', out = [], tot = 0, i, d, e;
    A.forEach(function (x) { if (x && x.d && x.k === 'habit' && (!first || x.d < first)) first = x.d; });
    if (!first) return out;
    for (i = n; i >= 1; i--) { d = env.add(env.today, -i); if (d < first) continue; e = h[d]; if (e && e.dailiesTotal > 0) tot = e.dailiesTotal;
      if (state.sfzDays && state.sfzDays[d] === 'vac') continue;
      if (e && !e.dailiesTotal) continue; if (!e && !tot) continue; out.push({ d: d, r: e ? Math.min(1, e.dailiesDone / e.dailiesTotal) : 0, wd: env.wd(d) }); }
    return out;
  };
  C.hour = function (h) { h = ((Math.round(h) % 24) + 24) % 24; return h === 0 ? 'midnight' : h === 12 ? 'noon' : h < 12 ? h + ' in the morning' : h < 18 ? (h - 12) + ' in the afternoon' : (h - 12) + ' in the evening'; };
  C.read = function (state, env) {
    var from = env.add(env.today, -100), A = arr(state.activity).filter(function (e) { return e && e.d > from && e.k === 'habit'; }), late = env.add(env.today, -43), R = C.rates(state, env, 56), o = { traits: [], ready: false, days: R.length }, T = o.traits, byDay = {}, i, k;
    A.forEach(function (e) { (byDay[e.d] = byDay[e.d] || {})[e.key] = e; });
    /* the hour he really does it. Filled-in entries (no XP) have no real time */
    var hrs = [], slot = []; for (i = 0; i < 24; i++) slot.push(0);
    A.forEach(function (e) { if (e.xp > 0 && e.d > late) { var H = new Date(e.t).getHours(); slot[H]++; hrs.push(H); } });
    if (hrs.length >= 12) { var best = 0, bs = -1; for (i = 5; i < 23; i++) { var s3 = slot[i] + slot[i + 1] * 0.98 + (slot[i + 2] || 0) * 0.96; if (s3 > bs) { bs = s3; best = i; } }
      var sh = (slot[best] + slot[best + 1] + (slot[best + 2] || 0)) / hrs.length; o.peak = best;
      if (sh >= 0.4) T.push({ k: 'hour', t: 'Your best hours start around ' + C.hour(best), p: pc(sh) + ' of your habits get done in those three hours' }); hrs.sort(function (a, b) { return a - b; }); o.mid = hrs[hrs.length >> 1]; }
    /* the day that slips and the day that never does */
    var W = [[], [], [], [], [], [], []]; R.forEach(function (x) { W[x.wd].push(x.r); });
    var all = avg(R.map(function (x) { return x.r; })), lo = -1, hi = -1; for (i = 0; i < 7; i++) if (W[i].length >= 4) { if (lo < 0 || avg(W[i]) < avg(W[lo])) lo = i; if (hi < 0 || avg(W[i]) > avg(W[hi])) hi = i; }
    var rest = function (i) { var o = []; W.forEach(function (l, j) { if (j !== i) o = o.concat(l); }); return o; };
    if (lo >= 0 && all - avg(W[lo]) >= 0.18 && real(W[lo], rest(lo), 2.5)) { o.weak = lo; T.push({ k: 'weak', t: WD[lo] + ' is your hard day', p: pc(avg(W[lo])) + ' done, against ' + pc(all) + ' on a normal day' }); }
    if (hi >= 0 && avg(W[hi]) - all >= 0.15 && real(W[hi], rest(hi), 3.6)) { o.strong = hi; T.push({ k: 'strong', t: WD[hi] + ' is your strongest day', p: pc(avg(W[hi])) + ' done on average' }); }
    /* the habit that pulls the others along: how the rest goes with it and without it */
    var key = null, wkOf = {}, M = {}; R.forEach(function (x, i) { var k = Math.floor((R.length - 1 - i) / 7); wkOf[x.d] = k; (M[k] = M[k] || []).push(x.r); }); /* a bad week pulls everything down: compare inside the same week */
    env.habits.forEach(function (q) { var w = [], n = [], wr = [], nr = [], id = 'q' + q.id; R.forEach(function (x) { if (!env.due(q, x.d)) return; var D = byDay[x.d]; if (!D) return; var on = !!D[id], c = 0, m = 0; env.habits.forEach(function (z) { if (z !== q && env.due(z, x.d) && env.age(z, x.d)) { m++; if (D['q' + z.id]) c++; } }); if (m) { (on ? w : n).push(c / m); (on ? wr : nr).push(c / m - avg(M[wkOf[x.d]])); } });
      if (w.length >= 5 && n.length >= 5) { var g = avg(wr) - avg(nr); if (g >= 0.2 && real(wr, nr, 3) && (!key || g > key.g)) key = { q: q, g: g, w: avg(w), n: avg(n) }; } });
    if (key) { o.key = key.q; T.push({ k: 'key', t: '"' + key.q.title + '" pulls the rest along', p: 'With it you do ' + pc(key.w) + ' of your other habits, without it ' + pc(key.n) }); }
    /* what he starts with after a gap */
    var ds = Object.keys(byDay).sort(), back = {}, bn = 0; ds.forEach(function (d, j) { if (j && env.gap(ds[j - 1], d) >= 3) { var f = Object.keys(byDay[d]).map(function (x) { return byDay[d][x]; }).sort(function (a, b) { return a.t - b.t; })[0]; bn++; back[f.key] = (back[f.key] || 0) + 1; } });
    k = Object.keys(back).sort(function (a, b) { return back[b] - back[a]; })[0]; env.habits.forEach(function (q) { if (k === 'q' + q.id) o.back = q; });
    if (o.back && bn >= 2 && back[k] >= 2) T.push({ k: 'back', t: '"' + o.back.title + '" is your way back', p: 'You came back ' + bn + ' times after a break, ' + back[k] + ' times with this one' });
    /* mood next to doing: only when there is enough to compare */
    var up = [], dn = []; arr(state.journal).forEach(function (j) { if (!j || !j.mood || env.gap(j.date, env.today) > 70) return; var n = Object.keys(byDay[j.date] || {}).length, r = R.filter(function (x) { return x.d === j.date; })[0]; if (r) (r.r >= 0.6 ? up : dn).push(+j.mood); });
    if (up.length >= 4 && dn.length >= 4 && avg(up) - avg(dn) >= 0.5) T.push({ k: 'mood', t: 'Good days and done habits go together', p: 'You rate days with most habits done ' + avg(up).toFixed(1) + ' of 5, the others ' + avg(dn).toFixed(1) });
    /* rhythm: steady or in bursts */
    var wk = []; for (i = 0; i + 7 <= R.length; i += 7) wk.push(avg(R.slice(R.length - i - 7, R.length - i).map(function (x) { return x.r; })));
    var we = avg(W[0].concat(W[6])), wd = avg(W[1].concat(W[2], W[3], W[4], W[5])), m = avg(wk), sd = Math.sqrt(avg(wk.map(function (x) { return (x - m) * (x - m); }))), style = '';
    if (R.length >= 21) { style = wd - we >= 0.22 ? 'Weekday Warrior' : we - wd >= 0.22 ? 'Weekend Warrior' : sd >= 0.2 ? 'Sprinter' : m >= 0.6 ? 'Keeper' : 'Explorer';
      if (style === 'Sprinter') T.push({ k: 'style', t: 'You work in bursts', p: 'Your weeks go from ' + pc(Math.min.apply(null, wk)) + ' to ' + pc(Math.max.apply(null, wk)) }); else if (style === 'Keeper') T.push({ k: 'style', t: 'You are steady', p: 'Week after week around ' + pc(m) });
      else if (/W/.test(style)) T.push({ k: 'style', t: style === 'Weekday Warrior' ? 'Weekdays carry you' : 'Weekends are your time', p: pc(wd) + ' on weekdays, ' + pc(we) + ' in the weekend' }); }
    if (style) o.name = (/^W/.test(style) ? '' : o.mid == null ? '' : o.mid < 11 ? 'Morning ' : o.mid < 17 ? 'Daytime ' : 'Evening ') + style;
    o.ready = R.length >= C.MIN;
    /* ---------- the course ---------- */
    var now = R.slice(-C.NOW), bs2 = R.slice(-(C.NOW + C.BASE), -C.NOW), b = avg(bs2.map(function (x) { return x.r; })), n2 = avg(now.map(function (x) { return x.r; })), lastD = ds[ds.length - 1] || '', c = o.course = { lv: 0, now: n2, base: b, away: 0, why: '' };
    c.away = lastD ? Math.max(0, env.gap(lastD, env.today) - 1) : 0;
    c.gap = c.away; for (i = ds.length - 1; i > 0 && env.gap(ds[i], env.today) <= 6; i--) c.gap = Math.max(c.gap, env.gap(ds[i - 1], ds[i]) - 1); /* a break he just came back from */
    if (bs2.length >= 7 && b >= 0.25) { if (c.away >= 3 || n2 < b * 0.5) c.lv = 2; else if (n2 < b * 0.75) c.lv = 1; }
    if (c.lv && !c.away && now.length >= 3 && avg(now.slice(-2).map(function (x) { return x.r; })) >= b * 0.9) c.lv = 0; /* already coming back by himself: leave him alone */
    if (c.lv) c.why = C.why(state, env, o);
    var J = arr(state.journal).filter(function (j) { return j && j.mood && env.gap(j.date, env.today) <= 14; }); J = J.slice(-6); o.heavy = J.length >= 4 && avg(J.map(function (j) { return +j.mood; })) <= 1.8;
    return o;
  };
  /* the likely reason, from the numbers. He gets asked; this only decides which answer comes first */
  C.why = function (state, env, o) {
    var add = env.habits.filter(function (q) { var a = env.ageDays(q); return a <= 21; }).length, J = arr(state.journal).filter(function (j) { return j && j.mood; }).slice(-3), miss = env.habits.map(function (q) { var k = env.kept(q, 7); return k.due - k.ok; }), tot = miss.reduce(function (a, b) { return a + b; }, 0), i;
    if (J.length === 3 && avg(J.map(function (j) { return +j.mood; })) <= 2.2 && env.gap(J[0].date, env.today) <= 14) return 'energy';
    if (add >= 2 && env.habits.length >= 5) return 'busy';
    for (i = 0; i < miss.length; i++) if (miss.length >= 3 && miss[i] >= 4 && miss[i] > tot * 0.5) return 'fun';
    if (env.habits.length >= 7) return 'busy';
    if (o.course.gap >= 3) return 'forgot';
    return 'busy';
  };
  C.WD = WD; C.pc = pc; C.avg = avg;
  return C;
})();
if (typeof module !== 'undefined' && module.exports) module.exports = COMPASS;
