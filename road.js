/* Herobit: the brain behind the Quests page. No DOM, never changes the save. Works on the phone alone: nothing he writes is sent anywhere.
   ROAD.likes(state)     what he is into, learned from his habits, goals, finished quests and everything he ticked, also things deleted since
   ROAD.grow(title,dir)  the same habit one step harder (1) or easier (-1), or '' when there is no sensible step
   ROAD.kept(q,state,n)  how well a habit was kept over the last n days (today does not count)
   ROAD.STAGES           nine stretches from level 1 to 99, each with three marks. What he did before counts too
   Based on: goals that adapt to what somebody really does beat fixed ones, and goals that are too hard get dropped. So a habit only grows once it is proven. */
var ROAD = (function () {
  'use strict';
  var R = {}, S = typeof SUGGEST !== 'undefined' ? SUGGEST : null;
  function arr(x) { return Array.isArray(x) ? x : []; }
  function tags(t) { return S ? S.matchTags(t) : []; }

  /* ---------- one step harder or easier ---------- */
  var L = {
    min: [2, 3, 5, 7, 10, 15, 20, 25, 30, 40, 45, 60], pages: [1, 2, 5, 10, 15, 20, 25, 30, 40, 50], words: [50, 100, 150, 200, 300, 400, 500, 750, 1000],
    reps: [3, 5, 8, 10, 12, 15, 20, 25, 30, 40, 50], sec: [10, 15, 20, 30, 45, 60, 75, 90, 120], km: [1, 2, 3, 4, 5, 6, 8, 10],
    steps: [2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000, 12000], few: [1, 2, 3, 4, 5, 7, 10, 12, 15, 20]
  };
  var UNIT = [
    ['min', /^(min|mins|minute|minutes|minuut|minuten)\b/i], ['pages', /^(pages?|pagina'?s?|bladzijde[ns]?|blz)\b/i], ['steps', /^(steps|stappen)\b/i], ['km', /^(km|kilometers?)\b/i], ['sec', /^(sec|secs|seconds?|seconden?)\b/i],
    ['reps', /^(push-?ups?|sit-?ups?|squats?|pull-?ups?|burpees|lunges|crunches|opdrukken|reps)\b/i], ['words', /^(words|woorden)(?! a day and)\b/i],
    ['few', /^(new words|nieuwe woorden|puzzles?|puzzels?|chess puzzles?|ideas?|problems?|math problems?|exercises?|chapters?|hoofdstuk(ken)?|sentences?|zinnen|gratitude lines|good things)\b/i]
  ];
  /* never pushed: food, weight, fasting, sleep, cold, medicine. More is not better there */
  R.NEVER = /calor|kcal|weight|gewicht|afvallen|\bkg\b|kilo\b|fast(ing)?\b|vasten|diet|dieet|sugar|suiker|sleep|slaap|slapen|bed\b|cold|koud|pill|medic|vitamin|alcohol|smok|rook/i;
  /* chores and small rituals are done when they are done: they stop growing at 15 */
  R.SMALL = /tidy|clean|clutter|opruim|schoonmak|inbox|admin|paperwork|budget|plan\b|plannen|daylight|outside within|breath|adem|review|dishes|laundry|journal|dagboek|diary|gratitude|grateful|dankbaar/i;
  R.read = function (title) {
    var t = String(title || ''), re = /(\d{1,3}(?:[.,]\d{3})+|\d+)(\s*-?\s*)/g, m, i, n, rest;
    while ((m = re.exec(t))) {
      if (/[:.\d]$/.test(t.slice(0, m.index)) || /^[:.]\d/.test(t.slice(m.index + m[1].length))) continue;
      rest = t.slice(m.index + m[0].length); n = +m[1].replace(/[.,]/g, '');
      for (i = 0; i < UNIT.length; i++) if (UNIT[i][1].test(rest)) {
        if (UNIT[i][0] === 'words' && n < 50) return { u: 'few', n: n, at: m.index, len: m[1].length };
        return { u: UNIT[i][0], n: n, at: m.index, len: m[1].length };
      }
    }
    return null;
  };
  R.grow = function (title, dir) {
    var t = String(title || ''), r = R.read(t), l, i, v = 0; if (!r || (dir > 0 && R.NEVER.test(t))) return '';
    l = L[r.u];
    if (dir > 0) { for (i = 0; i < l.length; i++) if (l[i] > r.n) { v = l[i]; break; } }
    else for (i = l.length - 1; i >= 0; i--) if (l[i] < r.n && (l[i] <= r.n * 0.67 || !i)) { v = l[i]; break; }
    if (!v || (dir > 0 && r.u !== 'steps' && v > 15 && R.SMALL.test(t)) || (dir > 0 && /daylight/i.test(t))) return '';
    var s = v >= 1000 && /[.,]/.test(t.substr(r.at, r.len)) ? String(v).replace(/(\d)(\d{3})$/, '$1' + t.substr(r.at, r.len).replace(/\d/g, '').charAt(0) + '$2') : String(v);
    return t.slice(0, r.at) + s + t.slice(r.at + r.len);
  };
  R.num = function (title) { var r = R.read(title); return r ? r.n : 0; };

  /* ---------- how well a habit is kept. env = {today, add(key,n), due(q,key), first(q)} ---------- */
  R.days = function (state) { var o = {}; arr(state.activity).forEach(function (e) { if (e && e.key && e.d && (e.k === 'habit' || e.k === 'goal')) (o[e.key] = o[e.key] || {})[e.d] = 1; }); return o; };
  R.kept = function (q, did, n, env) {
    var d = env.today, from = env.first(q), i, due = 0, ok = 0, my = did['q' + q.id] || {}, age = 0;
    for (i = 1; i <= n; i++) { d = env.add(d, -1); if (d < from) break; age++; if (my[d]) { due++; ok++; } else if (env.due(q, d)) due++; }
    return { due: due, ok: ok, days: age, r: due ? ok / due : 0 };
  };

  /* ---------- what he is into ---------- */
  R.bookTags = function (b) { return tags(b.t + ' ' + String(b.k || '').replace(/\|/g, ' ')); };
  var WIDE = { fitness: 0.45, nutrition: 0.45, learning: 0.45, career: 0.75, mindfulness: 0.85 }; /* wide subjects say less than "running" or "guitar" */
  R.likes = function (state, nowMs, book) {
    var a = {}, why = {}, no = (state.road && state.road.no) || {}, area = {}, by = {}, max = 0, out = [], adv = state.adv || {};
    function add(text, w, extra) { tags(text + (extra ? ' ' + extra : '')).forEach(function (t) { a[t] = (a[t] || 0) + w; if (!why[t] || w > why[t].w) why[t] = { w: w, t: String(text).slice(0, 60) }; }); }
    function bp(id) { return arr(book).filter(function (b) { return b.id === id; })[0]; }
    function qst(c, w) { var b = c && bp(c.bp); if (c && c.t) { add(c.t, w, b ? String(b.k).replace(/\|/g, ' ') : ''); if (c.a) area[c.a] = (area[c.a] || 0) + w; } }
    /* everything he really did, also habits that are gone: this is the memory. Half as strong after two months */
    arr(state.activity).forEach(function (e) { if (!e || !e.title || !e.d || e.k === 'event') return; var k = e.title, age = (nowMs - new Date(e.d + 'T12:00:00').getTime()) / 864e5; by[k] = (by[k] || 0) + Math.pow(0.5, Math.max(0, age) / 60); });
    Object.keys(by).forEach(function (t) { add(t.replace(/^Habit mastered: /, ''), Math.min(5, Math.sqrt(by[t]) * 1.1)); });
    /* what he set for himself says more than what he only ticks */
    arr(state.quests).forEach(function (q) { if (!q || q.aq) return; add(q.title, q.kind === 'main' ? 3 : q.kind === 'side' ? 1 : q.sp && q.sp === q.title ? 0.4 : 1.6); arr(q.subs).forEach(function (s) { if (s) add(s.title, 0.4); }); });
    arr(state.projects).forEach(function (p) { if (p) add(p.title, 2.2); }); arr(state.mastered).forEach(function (m) { if (m) add(m.title, 3); });
    qst(adv.cur, 3); arr(adv.more).forEach(function (c) { qst(c, 3); }); arr(adv.done).forEach(function (c) { qst(c, 3.5); }); arr(adv.shelf).forEach(function (c) { qst(c, 0.8); });
    arr(state.onbAnswers && state.onbAnswers.area).forEach(function (k) { area[k] = (area[k] || 0) + 1.5; });
    /* posters he scrolled past and ideas he waved away count against it */
    Object.keys(adv.pass || {}).forEach(function (id) { var b = bp(id); if (b) R.bookTags(b).forEach(function (t) { if (a[t]) a[t] -= 0.35 * Math.min(4, adv.pass[id]); }); });
    Object.keys(a).forEach(function (t) { if (WIDE[t]) a[t] *= WIDE[t]; if (no[t]) delete a[t]; else if (a[t] > max) max = a[t]; });
    Object.keys(a).forEach(function (t) { if (a[t] >= 1) out.push({ tag: t, w: Math.round(100 * a[t] / max) / 100, why: why[t].t }); });
    out.sort(function (x, y) { return y.w - x.w || (x.tag < y.tag ? -1 : 1); });
    return { list: out, w: function (t) { for (var i = 0; i < out.length; i++) if (out[i].tag === t) return out[i].w; return 0; }, area: area };
  };
  /* how well a quest from the book fits: {s: 0..1, why: his own words that point at it} */
  R.fit = function (b, likes) { var s = 0, y = '', g = '', n = 0; R.bookTags(b).forEach(function (t) { var i, w, l = likes.list; for (i = 0; i < l.length; i++) if (l[i].tag === t) { n++; w = l[i].w; if (w > s) { s = w; y = l[i].why; g = t; } } }); return { s: Math.min(1, s + (n > 1 ? 0.08 : 0)), why: y, tag: g }; };

  /* ---------- the road: [level, name, line, marks]. A mark: [text, how many, what to count, the button that helps] ---------- */
  R.STAGES = [
    [1, 'First steps', 'Nobody starts strong. You just start.', [['Do 3 habits in one day', 3, 'dayMax'], ['Show up on 3 days', 3, 'active'], ['Keep one habit 5 times', 5, 'best']]],
    [8, 'Finding a rhythm', 'Doing it gets easier than skipping it.', [['Keep one habit 14 times', 14, 'best'], ['Have 3 perfect days', 3, 'perfect'], ['Tie a habit to a moment of your day', 1, 'anchor', 'anchor']]],
    [16, 'A little more', 'What was hard last month is normal now.', [['Make one habit harder', 1, 'grown', 'grow'], ['Start a big quest', 1, 'started', 'quest'], ['Show up on 21 days', 21, 'active']]],
    [26, 'More than one thing', 'You are more than your best habit.', [['Finish a big quest', 1, 'quests', 'quest'], ['Grow 3 skills in one week', 3, 'skills', 'area'], ['Keep one habit 30 times', 30, 'best']]],
    [36, 'When it gets hard', 'Everybody stops. You come back.', [['Come back after missed days', 1, 'back'], ['Look back in your journal 5 times', 5, 'journal', 'journal'], ['Make habits harder, 3 times in all', 3, 'grown', 'grow']]],
    [48, 'The long road', 'Slow is fine. Stopping is not needed.', [['Finish a quest of 6 weeks or more', 1, 'longq', 'quest'], ['Keep one habit 66 times', 66, 'best'], ['Show up on 100 days', 100, 'active']]],
    [60, 'Your own path', 'Nobody picks your goals for you now.', [['Finish a goal you wrote yourself', 1, 'own', 'own'], ['Grow 4 skills in one week', 4, 'skills', 'area'], ['Three habits, 50 times each', 3, 'fifty']]],
    [74, 'For somebody else', 'The strongest ones carry others too.', [['Do something for your people 20 times', 20, 'people', 'people'], ['Finish 5 big quests', 5, 'quests', 'quest'], ['Show up on 200 days', 200, 'active']]],
    [88, 'Who you became', 'Look back at day one. Hardly the same person.', [['Show up on 300 days', 300, 'active'], ['Finish 8 big quests', 8, 'quests', 'quest'], ['Three habits, 100 times each', 3, 'hundred']]]
  ];
  R.STARTS = R.STAGES.map(function (s) { return s[0]; });
  /* all the numbers the marks count, from what the save already holds */
  R.count = function (state, env) {
    var o = { best: 0, bestT: '', dayMax: 0, active: 0, skills: 0, people: 0, back: 0, fifty: 0, hundred: 0 }, per = {}, key = {}, nm = {}, wk = {}, days, i, A = arr(state.activity), a = state.adv || {}, rd = state.road || {}, done = arr(a.done);
    A.forEach(function (e) { if (!e || !e.d) return; (per[e.d] = per[e.d] || {})[e.key || e.title] = e.k; if (e.k === 'habit') { key[e.key] = (key[e.key] || 0) + 1; nm[e.key] = e.title; }
      if (e.k !== 'event') { var w = env.monday(e.d); String(e.st || '').split(',').forEach(function (s) { if (s) (wk[w] = wk[w] || {})[s] = 1; }); }
      if (/\b(friends?|family|kids?|child\w*|son|daughter|wife|husband|partner|parents?|mom|dad|mother|father|kindness|kind|volunteer\w*|help|someone|neighbou?rs?|together|people|vriend\w*|familie|gezin|kinderen|zoon|dochter|vrouw|ouders|samen|iemand)\b/i.test(e.title || '')) o.people++; });
    days = Object.keys(per).sort(); o.active = days.length;
    days.forEach(function (d, k) { var n = 0, x; for (x in per[d]) if (per[d][x] === 'habit') n++; if (n > o.dayMax) o.dayMax = n; if (k && env.gap(days[k - 1], d) >= 3) o.back++; });
    for (i in key) { if (!i) continue; if (key[i] > o.best) { o.best = key[i]; o.bestT = nm[i]; } if (key[i] >= 50) o.fifty++; if (key[i] >= 100) o.hundred++; }
    arr(state.mastered).forEach(function (m) { if (m && (m.done | 0) > o.best) { o.best = m.done | 0; o.bestT = m.title; } });
    for (i in wk) o.skills = Math.max(o.skills, Object.keys(wk[i]).length);
    o.perfect = env.perfect(); o.journal = arr(state.journal).length; o.grown = rd.up | 0; o.anchor = arr(state.quests).filter(function (q) { return q && q.kind === 'daily' && !q.aq && q.anchor; }).length;
    o.started = done.length + (a.cur ? 1 : 0) + arr(a.more).length + arr(a.shelf).length; o.quests = done.length;
    o.longq = done.filter(function (d) { return d.w >= 6 || (d.st && d.end && env.gap(d.st, d.end) >= 38); }).length; o.own = done.filter(function (d) { return !d.bp; }).length + arr(state.quests).filter(function (q) { return q && q.kind === 'main' && q.done && !q.adv; }).length;
    return o;
  };
  R.stage = function (i, c) { return R.STAGES[i][3].map(function (m) { var n = Math.min(m[1], c[m[2]] | 0); return { t: m[0], n: n, of: m[1], k: m[2], act: m[3] || '', ok: n >= m[1] }; }); };
  return R;
})();
if (typeof module !== 'undefined' && module.exports) module.exports = ROAD;
