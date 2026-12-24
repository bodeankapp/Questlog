/* BATTLE: animated auto-battle playback inside the boss arena. ES5, no deps.
   BATTLE.play(arenaEl, frames, {win, bossName, speed, pet: {name, vox}, big: 0..2, onDone}) -> {skip, destroy}
   Sounds (app-sound.js) and buzz (app-juice.js) are optional: without them it plays silently. */
var BATTLE = (function () {
  function fn(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function el(cls, txt, par) { var e = document.createElement('div'); e.className = cls; if (txt != null) e.textContent = txt; if (par) par.appendChild(e); return e; }
  function pct(a, b) { return Math.max(0, Math.min(100, b > 0 ? a / b * 100 : 0)); }

  function play(arena, frames, opts) {
    opts = opts || {};
    frames = frames || [];
    var reduced = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    var speed = (opts.speed > 0 ? opts.speed : 1) * (reduced ? 1.8 : 1) * (frames.length > 18 ? 1.3 : 1);
    var ROUND = 900 / speed;
    var timers = [], anims = [], fx = [], done = false, finished = false, skipped = false, destroyed = false;
    var hid = [], idx = 0, phase2 = false, enrageShown = false;
    var boss = arena.querySelector('.a-boss'), hero = arena.querySelector('.a-hero');
    var pet = opts.pet ? arena.querySelector('.a-pet') : null, extra = [], snds = [], fast = speed >= 1.25, big = opts.big | 0;
    /* less = may be left out: on a fast fight only every other round has it */
    function sfx(name, o, less) { if (typeof SND === 'undefined' || (less && fast && idx % 2)) return; o = o || {}; o.v = idx * 3 + (name.length % 5); var h = SND.play(name, o); if (h) snds.push(h); }
    function buzz(p) { if (typeof jBuzz === 'function') jBuzz(p); }
    if (typeof SND !== 'undefined') SND.warm();
    var last = frames[frames.length - 1] || { r: 0, heroHp: 1, heroMax: 1, bossHp: 0, bossMax: 1, shield: 0, end: 'boss' };
    var first = frames[0] || last;
    var bossMax = first.bossMax || 1, heroMax = first.heroMax || 1;
    var shieldMax = (first.shield || 0) + (first.hAbsorbed || 0);
    var victory = last.end === 'boss' && opts.win !== false;
    var cur = { b: bossMax, h: heroMax };

    ['.a-act', '.a-name'].forEach(function (s) { var n = arena.querySelector(s); if (n) { hid.push([n, n.style.visibility]); n.style.visibility = 'hidden'; } });
    arena.classList.add('fx'); document.body.classList.add('infight'); /* toasts wait: the XP of a win would give away the ending */
    if (reduced) arena.classList.add('fx-rm');

    // overlay DOM
    var L = el('bt-layer');
    var top = el('bt-top', null, L), nm = el('bt-name', opts.bossName || '', top), hpn = el('bt-hpn', '', top);
    var bb = el('bt-bar bt-boss', null, L), bTrail = el('bt-trail', null, bb), bFill = el('bt-fill', null, bb), bSh = el('bt-shield', null, L);
    var rl = el('bt-round', 'Round 1', L);
    var hb = el('bt-bar bt-hero', null, L), hTrail = el('bt-trail', null, hb), hFill = el('bt-fill', null, hb);
    var hpl = el('bt-hpn bt-hpl', '', L);
    var hint = el('bt-hint', 'Tap to skip', L);
    var vig = el('bt-vig', null, L);
    arena.appendChild(L);

    function setBars(b, h, sh) {
      cur.b = b; cur.h = h;
      bFill.style.width = bTrail.style.width = pct(b, bossMax) + '%';
      hFill.style.width = hTrail.style.width = pct(h, heroMax) + '%';
      hpn.textContent = fn(Math.max(0, Math.round(b))) + ' / ' + fn(bossMax);
      hpl.textContent = fn(Math.max(0, Math.round(h))) + ' / ' + fn(heroMax);
      if (sh != null) { bSh.style.opacity = sh > 0 ? 1 : 0; bSh.firstChild || el('bt-sfill', null, bSh); bSh.firstChild.style.width = pct(sh, shieldMax || bossMax) + '%'; }
      hFill.classList.toggle('low', pct(h, heroMax) < 30);
    }
    setBars(bossMax, heroMax, first.shield ? first.shield + first.hAbsorbed : 0);
    // fix: shield starts full (first frame's shield is after round 1)
    function anim(node, kf, o) {
      if (reduced || !node || !node.animate) return null;
      try { var a = node.animate(kf, o); anims.push(a); return a; } catch (e) { return null; }
    }
    function at(fn, ms) { var t = setTimeout(function () { if (!destroyed && !done) { if (!arena.isConnected) return finish(); fn(); } }, ms); timers.push(t); }
    function anchor(n, dx, dy) { // position relative to arena
      var a = arena.getBoundingClientRect(), r = n ? n.getBoundingClientRect() : a;
      return { x: r.left - a.left + r.width / 2 + (dx || 0), y: r.top - a.top + (n === boss ? r.height * 0.3 : 0) + (dy || 0) };
    }
    function pop(cls, txt, node, dx, dy) {
      var p = anchor(node, dx, dy), e = el('bt-pop ' + cls, txt, L);
      var hw = e.offsetWidth * .58 + 4; /* a big number never runs off the side */
      e.style.left = Math.max(hw, Math.min(arena.clientWidth - hw, p.x)) + 'px'; e.style.top = p.y + 'px';
      var a = anim(e, [{ transform: 'translate(-50%,0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-10px) scale(1.15)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-46px) scale(1)', opacity: 0 }], { duration: 950 / speed * 1.1, easing: 'ease-out', fill: 'forwards' });
      fx.push(e);
      var t = setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, a ? 1100 / speed * 1.1 : 900 / speed);
      timers.push(t); return e;
    }
    function banner(txt, cls, ms) {
      var b = el('bt-banner ' + cls, txt, L);
      anim(b, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(1.8)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .18 }, { opacity: 1, offset: .75 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1)' }], { duration: ms / speed, fill: 'forwards' });
      if (reduced) { b.style.opacity = 1; timers.push(setTimeout(function () { b.style.opacity = 0; }, ms / speed)); }
      return b;
    }
    function flash(color, ms, op) {
      var f = el('bt-flash', null, L); f.style.background = color;
      var a = anim(f, [{ opacity: op || .55 }, { opacity: 0 }], { duration: ms / speed, fill: 'forwards' });
      timers.push(setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, ms / speed + 50));
      if (!a) f.style.opacity = .3;
    }
    function shake(px) {
      anim(arena, [{ translate: '0 0' }, { translate: px + 'px ' + (-px / 2) + 'px' }, { translate: (-px) + 'px ' + (px / 2) + 'px' }, { translate: (px / 2) + 'px 0' }, { translate: '0 0' }], { duration: 320 / speed, easing: 'ease-out' });
    }
    function hitFlash(n) {
      anim(n, [{ filter: 'brightness(4) saturate(0)' }, { filter: 'brightness(1.6)', offset: .5 }, { filter: 'none' }], { duration: 260 / speed });
    }
    function lunge(n, x, y, s) {
      anim(n, [{ translate: '0 0', scale: 1 }, { translate: x + 'px ' + y + 'px', scale: s, offset: .4 }, { translate: x + 'px ' + y + 'px', scale: s, offset: .5 }, { translate: '0 0', scale: 1 }], { duration: ROUND * .45, easing: 'ease-in-out' });
    }
    function recoil(n, x, y) {
      anim(n, [{ translate: '0 0' }, { translate: x + 'px ' + y + 'px', offset: .25 }, { translate: (-x / 3) + 'px 0', offset: .6 }, { translate: '0 0' }], { duration: 380 / speed, easing: 'ease-out' });
    }
    function burst(n) {
      if (reduced) return;
      var p = anchor(n, 0, n ? n.getBoundingClientRect().height / 2 : 150);
      for (var i = 0; i < 22; i++) {
        var e = el('bt-spark' + (i % 3 ? '' : ' w'), null, L), ang = Math.random() * 6.283, d = 50 + Math.random() * 110;
        e.style.left = p.x + 'px'; e.style.top = p.y + 'px';
        anim(e, [{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + Math.cos(ang) * d + 'px,' + (Math.sin(ang) * d - 30) + 'px) scale(.2)', opacity: 0 }], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
      }
    }

    /* the boss breaks: the last blow freezes everything, light runs through the cracks, then it falls to pieces along those same cracks */
    function kill() {
      if (finished) return; finished = true;
      var img = boss && boss.querySelector('img'), FR = reduced ? 0 : 240 + big * 50, B = reduced ? 160 : 880 + big * 170, END = B + (reduced ? 500 : 1050 + big * 150);
      [].forEach.call(L.querySelectorAll('.bt-banner,.bt-pop.hdmg,.bt-pop.hcrit,.bt-pop.heal'), function (n) { n.remove(); });
      setBars(0, last.heroHp, 0); hint.style.opacity = 0; rl.style.opacity = 0;
      snds.forEach(function (h) { SND.stop(h, 25); }); snds = []; sfx('kill', { big: big, B: B, freeze: FR });
      buzz(typeof jPat === 'function' && !reduced ? jPat([[0, 55], [FR + 60, 8], [FR + 180, 10], [FR + 300, 12], [FR + 400, 14], [B - 180, 18], [B, 150 + big * 60], [B + 230, 35], [B + 330, 20]]) : 60);
      if (reduced || !img || !boss.animate) { if (boss) { boss.style.transition = 'opacity .4s'; boss.style.opacity = 0; } timers.push(setTimeout(finish, END)); return; }
      /* hitstop: whatever moves holds still */
      arena.classList.add('fx-stop');
      anims.forEach(function (a) { try { if (a.playState === 'running') a.pause(); } catch (e) {} });
      timers.push(setTimeout(function () { anims.forEach(function (a) { try { if (a.playState === 'paused') a.play(); } catch (e) {} }); }, FR));
      var src = img.getAttribute('src'), geo = 'position:absolute;width:' + img.offsetWidth + 'px;height:' + img.offsetHeight + 'px;left:' + img.offsetLeft + 'px;top:' + img.offsetTop + 'px;', NX = 4, NY = 6, V = [], x, y, i;
      for (y = 0; y <= NY; y++) for (x = 0; x <= NX; x++) V.push([(x + (x && x < NX ? Math.random() * .7 - .35 : 0)) / NX * 100, (y + (y && y < NY ? Math.random() * .7 - .35 : 0)) / NY * 100]);
      var id = function (x, y) { return V[y * (NX + 1) + x]; }, P = function (p) { return p[0].toFixed(1) + '% ' + p[1].toFixed(1) + '%'; };
      /* the light: white silhouette and three waves of cracks, cut out by the boss itself */
      var li = document.createElement('div'); li.className = 'bt-crk'; li.style.cssText = geo + '-webkit-mask:url(' + src + ') 0 0/100% 100% no-repeat;mask:url(' + src + ') 0 0/100% 100% no-repeat';
      var paths = ['', '', ''];
      for (y = 0; y <= NY; y++) for (x = 0; x <= NX; x++) [[1, 0], [0, 1]].forEach(function (d) { var X = x + d[0], Y = y + d[1]; if (X > NX || Y > NY || (d[0] && (!y || y === NY)) || (d[1] && (!x || x === NX))) return;
        var a = id(x, y), b = id(X, Y), m = [(a[0] + b[0]) / 2 + (Math.random() * 6 - 3), (a[1] + b[1]) / 2 + (Math.random() * 4 - 2)], w = Math.min(2, Math.floor(Math.hypot((a[0] + b[0]) / 2 - 50, ((a[1] + b[1]) / 2 - 42) * .8) / 17)); paths[w] += 'M' + a.map(f1) + 'L' + m.map(f1) + 'L' + b.map(f1); });
      function f1(v) { return v.toFixed(1); }
      li.innerHTML = paths.map(function (d) { return '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="g" d="' + d + '"/><path class="w" d="' + d + '"/></svg>'; }).join('') + '<i></i>';
      boss.appendChild(li); extra.push(li);
      [].forEach.call(li.querySelectorAll('svg'), function (s, i) { var t0 = FR + (B - FR) * [.02, .3, .58][i]; anim(s, [{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: .7, offset: .75 }, { opacity: 1 }], { duration: 170, delay: t0, fill: 'both' }); });
      anim(li.querySelector('i'), [{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: .95 }], { duration: B - FR, delay: FR, fill: 'both', easing: 'ease-in' });
      var kf = [{ translate: '0 0' }]; for (i = 1; i < 16; i++) { var am = i * .45; kf.push({ translate: (i % 2 ? am : -am) + 'px ' + (i % 3 ? 0 : -am * .5) + 'px' }); } kf.push({ translate: '0 0' });
      anim(boss, kf, { duration: B - FR, delay: FR });
      timers.push(setTimeout(function () {
        img.style.visibility = 'hidden'; li.style.display = 'none'; arena.classList.add('fx-dead');
        for (y = 0; y < NY; y++) for (x = 0; x < NX; x++) { var q = [id(x, y), id(x + 1, y), id(x + 1, y + 1), id(x, y + 1)], s = document.createElement('div'), cx = (q[0][0] + q[2][0]) / 2 - 50, cy = (q[0][1] + q[2][1]) / 2, dx = cx * (1.5 + Math.random()) + (Math.random() * 40 - 20), up = -30 - (100 - cy) * .7 - Math.random() * 50, dn = (100 - cy) / 100 * img.offsetHeight * .92, rt = (Math.random() * 2 - 1) * 260;
          s.className = 'bt-shard'; s.style.cssText = geo + 'background:url(' + src + ') 0 0/100% 100% no-repeat;clip-path:polygon(' + q.map(P).join(',') + ');transform-origin:' + P([(q[0][0] + q[2][0]) / 2, cy]);
          boss.appendChild(s); extra.push(s);
          anim(s, [{ transform: 'none', opacity: 1, filter: 'brightness(2.6)', easing: 'cubic-bezier(.1,.7,.5,1)' }, { transform: 'translate(' + dx * .6 + 'px,' + up + 'px) rotate(' + rt * .4 + 'deg)', opacity: 1, filter: 'brightness(1.2)', offset: .34, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'translate(' + dx + 'px,' + dn + 'px) rotate(' + rt + 'deg) scale(.9)', opacity: 1, offset: .74, filter: 'brightness(.9)' }, { transform: 'translate(' + dx * 1.06 + 'px,' + dn + 'px) rotate(' + rt * 1.03 + 'deg) scale(.5)', opacity: 0, filter: 'brightness(1.6)' }], { duration: 950 + Math.random() * 200, fill: 'forwards' }); }
        flash('#fff', 260 * speed, .95); shake(10 + big * 4); burst(boss); var p = anchor(boss, 0, boss.getBoundingClientRect().height * .25);
        for (i = 0; i < 2 + (big ? 1 : 0); i++) { var r = el('bt-wave', null, L); r.style.left = p.x + 'px'; r.style.top = p.y + 'px'; anim(r, [{ transform: 'translate(-50%,-50%) scale(.1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(' + (1.1 + i * .4) + ')', opacity: 0 }], { duration: 560 + i * 140, delay: i * 90, easing: 'cubic-bezier(.1,.7,.4,1)', fill: 'both' }); }
        /* the winners jump */
        [[hero, -26, 260], [pet, -34, 380]].forEach(function (h) { if (h[0]) anim(h[0], [{ translate: '0 0', scale: '1' }, { translate: '0 ' + h[1] + 'px', scale: '1.04', offset: .45 }, { translate: '0 0', scale: '1' }], { duration: 420, delay: h[2], iterations: 2, easing: 'ease-out' }); });
      }, B));
      timers.push(setTimeout(finish, END));
    }

    function finale(quick) {
      if (victory && !quick) return kill();
      if (finished) return; finished = true;
      var fr = last;
      setBars(victory ? 0 : fr.heroHp, victory ? 0 : fr.heroHp, 0);
      if (victory) {
        setBars(0, fr.heroHp, 0);
        if (boss) boss.style.opacity = 0;
      } else {
        setBars(fr.bossHp, 0, fr.shield);
        anim(hero, [{ opacity: .95 }, { translate: '-6px 14px', rotate: '-80deg', opacity: .45, filter: 'grayscale(1) brightness(.6)' }], { duration: 800 / speed, fill: 'forwards', easing: 'ease-in' });
        if (reduced && hero) { hero.style.filter = 'grayscale(1) brightness(.6)'; hero.style.opacity = .5; }
        banner('DEFEAT', 'lose', 1700);
      }
      hint.style.opacity = 0;
      timers.push(setTimeout(finish, quick ? 0 : 900 / (reduced ? 1.5 : 1)));
      if (quick) finish();
    }
    function finish() {
      if (done) return; done = true;
      timers.forEach(clearTimeout); timers = [];
      if (opts.onDone) { try { opts.onDone(); } catch (e) { if (window.console) console.error(e); } }
    }

    /* the companion crouches, leaps in a bow, lands on the boss exactly when its number appears, and hops back */
    function petJump(f, dead) {
      var p = pet.getBoundingClientRect(), b = boss.getBoundingClientRect(), x = b.left + b.width * .42 - p.left - p.width / 2, y = b.top + b.height * .52 - p.top - p.height / 2, T = ROUND * .72, h = .24 / .72 * .92 + .06;
      sfx('fpet', { at: ROUND * .28, vox: opts.pet.vox }, true);
      anim(pet, [{ translate: '0 0', scale: '1 1', rotate: '0deg' }, { translate: '-6px 3px', scale: '1.12 .84', rotate: '-6deg', offset: .1, easing: 'ease-out' }, { translate: x * .55 + 'px ' + (y - 34) + 'px', scale: '.96 1.1', rotate: '10deg', offset: .28, easing: 'ease-in' }, { translate: x + 'px ' + y + 'px', scale: '1.16 .9', rotate: '18deg', offset: .39, easing: 'ease-out' }, { translate: x * .5 + 'px ' + (y - 24) + 'px', scale: '1', rotate: '-8deg', offset: .66, easing: 'ease-in' }, { translate: '0 0', scale: '1.1 .88', rotate: '0deg', offset: .9 }, { translate: '0 0', scale: '1 1', rotate: '0deg' }], { duration: T, fill: 'none' });
      var tr = pet.querySelector('i'); if (tr) anim(tr, [{ opacity: 0 }, { opacity: .95, offset: .28 }, { opacity: 1, offset: .4 }, { opacity: 0, offset: .7 }, { opacity: 0 }], { duration: T });
    }
    function petPop(f) {
      var e = pop('pet', fn(f.pDealt), boss, -34, boss ? boss.getBoundingClientRect().height * .34 : 60); if (e && opts.pet) e.style.color = opts.pet.col;
      if (reduced || !pet) return; var p = anchor(boss, -34, boss.getBoundingClientRect().height * .28);
      for (var i = 0; i < 6; i++) { var s = el('bt-spark', null, L), a = i / 6 * 6.283 + .4; s.style.left = p.x + 'px'; s.style.top = p.y + 'px'; if (opts.pet) { s.style.background = opts.pet.col; s.style.boxShadow = '0 0 6px ' + opts.pet.col; } fx.push(s);
        anim(s, [{ transform: 'none', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * 34 + 'px,' + Math.sin(a) * 34 + 'px) scale(.3)', opacity: 0 }], { duration: 330 / speed, fill: 'forwards' }); }
    }

    function round() {
      var f = frames[idx];
      if (!f) return finale();
      var prev = idx ? frames[idx - 1] : { bossHp: bossMax, heroHp: heroMax };
      var D = ROUND;
      rl.textContent = 'Round ' + f.r;
      if ((f.enraged || f.enrageNow) && !enrageShown) {
        enrageShown = true; banner('ENRAGED!', 'rage', 1300); flash('#ff1f2f', 500); sfx('frage'); buzz([30, 30, 60]);
        vig.style.opacity = 1; arena.classList.add('fx-enraged');
        anim(boss, [{ scale: 1 }, { scale: 1.035 }, { scale: 1 }], { duration: 550, iterations: Infinity });
        shake(5);
      }
      // hero attack
      lunge(hero, 100, -70, 1.1);
      var petHit = f.pDealt > 0 && pet, dead = f.end === 'boss';
      if (petHit) at(function () { petJump(f, dead); }, D * .2);
      at(function () {
        var hitHp = Math.max(dead && !f.pDealt ? 0 : 1, prev.bossHp - f.hDealt);
        if (f.pDealt > 0) at(function () { petPop(f); setBars(dead ? 0 : Math.max(0, prev.bossHp - f.hDealt - f.pDealt), cur.h, f.shield); if (dead) kill(); }, D * .24);
        if (dead && !f.pDealt) hitHp = 0;
        if (f.hDealt > 0) { if (!dead || f.pDealt) sfx(f.hCrit ? 'fcrit' : 'fhit'); if (f.hCrit) buzz(20); } else if (f.hAbsorbed > 0) sfx('fblock'); else sfx('fmiss');
        if (f.hDealt > 0) {
          hitFlash(boss); recoil(boss, f.hCrit ? 14 : 8, 0);
          pop(f.hCrit ? 'crit' : 'dmg', (f.hCrit ? 'CRIT ' : '') + fn(f.hDealt), boss, 0, 10);
          if (f.hCrit) { shake(7); flash('#ffd24a', 260); }
        } else if (f.hAbsorbed > 0) { pop('blk', 'BLOCKED', boss, 0, 10); anim(boss, [{ translate: '0 0' }, { translate: '4px 0' }, { translate: '0 0' }], { duration: 200 }); }
        else if (f.hMiss > 0) { pop('miss', 'MISS', boss, 0, 10); anim(boss, [{ translate: '0 0' }, { translate: '-26px 0', offset: .3 }, { translate: '0 0' }], { duration: 300 }); }
        else pop('dmg', '0', boss, 0, 10);
        if (f.hDealt > 0 && f.hAbsorbed > 0) pop('blk small', 'blocked ' + fn(f.hAbsorbed), boss, 48, 40);
        setBars(hitHp, cur.h, f.shield);
        if (f.phase && f.end !== 'boss') { banner('NEW PHASE', 'p2', 1300); flash('#ffffff', 300); sfx('fphase'); buzz([20, 30, 40]); }
        if (dead && !f.pDealt) kill();
      }, D * .24);
      if (dead) return;
      // boss retaliation
      at(function () { lunge(boss, -60, 70, 1.12); }, D * .42);
      at(function () {
        var mid = Math.max(0, f.heroHp - (f.healed || 0));
        if (f.bTaken > 0) {
          sfx('fhurt', { crit: f.bCrit }, !f.bCrit); if (f.bCrit) buzz(34);
          hitFlash(hero); recoil(hero, -16, 8);
          pop(f.bCrit ? 'hcrit' : 'hdmg', (f.bCrit ? 'CRIT ' : '') + '-' + fn(f.bTaken), hero, 0, -4);
          if (f.bCrit) { shake(8); flash('#ff3040', 240); } else shake(2.5);
        }
        setBars(cur.b, mid, f.shield);
        if (f.drain > 0 || f.regen) { var heal = Math.max(0, f.bossHp - Math.max(0, prev.bossHp - f.hDealt)); if (f.drain > 0 && heal > 0) pop('heal small', '+' + fn(heal), boss, -60, 40); else if (f.regen && heal > 0) pop('heal small', '+' + fn(heal), boss, -60, 40); }
        setBars(f.bossHp, mid, f.shield);
        if (f.end === 'hero') at(function () { setBars(f.bossHp, 0, f.shield); finale(); }, D * .35);
      }, D * .62);
      if (f.potion === 'heal') {
        at(function () {
          sfx('fpotion'); flash('#33e07a', 450); pop('heal', '+' + f.healed, hero, 0, -4);
          var tg = el('bt-tag', 'Health potion', L); timers.push(setTimeout(function () { if (tg.parentNode) tg.parentNode.removeChild(tg); }, 1300 / speed));
          setBars(cur.b, f.heroHp, f.shield);
        }, D * .8);
      }
      if (f.end === 'hero') return;
      idx++;
      at(round, D);
    }

    function skip() {
      if (done || skipped) return; skipped = true;
      timers.forEach(clearTimeout); timers = [];
      anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); anims = [];
      if (last.enraged && !enrageShown) { vig.style.opacity = 1; arena.classList.add('fx-enraged'); }
      rl.textContent = 'Round ' + last.r;
      Array.prototype.forEach.call(L.querySelectorAll('.bt-pop,.bt-banner,.bt-flash,.bt-tag'), function (n) { n.parentNode.removeChild(n); });
      snds.forEach(function (h) { SND.stop(h, 60); }); extra.forEach(function (n) { n.remove(); });
      finished = false; finale(true);
    }
    function destroy() {
      if (destroyed) return; destroyed = true; document.body.classList.remove('infight');
      timers.forEach(clearTimeout); timers = [];
      anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); anims = [];
      if (L.parentNode) L.parentNode.removeChild(L);
      hid.forEach(function (h) { h[0].style.visibility = h[1] || ''; });
      extra.forEach(function (n) { n.remove(); }); var bi = boss && boss.querySelector('img'); if (bi) bi.style.visibility = '';
      [boss, hero].forEach(function (n) { if (n) { n.style.opacity = ''; n.style.filter = ''; n.style.transition = ''; } });
      arena.classList.remove('fx', 'fx-rm', 'fx-enraged', 'fx-stop', 'fx-dead');
      finish();
    }
    L.addEventListener('click', skip);
    if (!frames.length) { finished = false; timers.push(setTimeout(function () { finale(); }, 50)); }
    else at(round, 350 / speed);
    return { skip: skip, destroy: destroy };
  }
  return { play: play };
})();
if (typeof module !== 'undefined' && module.exports) { module.exports = BATTLE; }
