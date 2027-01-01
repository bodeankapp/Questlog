/* BATTLE: animated auto-battle playback inside the boss arena. ES5, no deps.
   BATTLE.play(arenaEl, frames, {win, bossName, speed, pet: {name, vox}, big: 0..2, from, raid, onDone}) -> {skip, destroy}
   from = the health he starts with when that is not full; raid = a few blows in a longer fight: it may end with both still standing (app-season.js)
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
    var ROUND = 900 / speed, FAST = frames.length > 12;
    var timers = [], anims = [], fx = [], done = false, finished = false, skipped = false, destroyed = false;
    var hid = [], idx = 0, phase2 = false, enrageShown = false;
    var boss = arena.querySelector('.a-boss'), hero = arena.querySelector('.a-hero');
    var cam = arena.querySelector('.a-cam') || arena, HE = null, BO = null, sd = (opts.seed | 0) * 7 + 3; /* HE, BO: the living hero and boss (app-arena.js); null = only their pictures */
    if (opts.live && !reduced) { try { HE = arHero(hero); BO = arBoss(boss); } catch (e) {} }
    var style = HE ? HE.style : 'slash', far = style === 'cast' || style === 'shoot';
    /* every boss has his own voice: the big ones low */
    var VP = (opts.big ? .84 : 1.02) + (sd % 5) * .035;
    var pet = opts.pet ? arena.querySelector('.a-pet') : null, extra = [], snds = [], fast = speed >= 1.25, big = opts.big | 0;
    /* less = may be left out: on a fast fight only every other round has it */
    function sfx(name, o, less) { if (typeof SND === 'undefined' || (less && fast && idx % 2)) return; o = o || {}; o.v = idx * 3 + (name.length % 5); if (!o.w) o.w = style; o.p = VP; var h = SND.play(name, o); if (h) snds.push(h); }
    function buzz(p) { if (typeof jBuzz === 'function') jBuzz(p); }
    if (typeof SND !== 'undefined') SND.warm();
    var last = frames[frames.length - 1] || { r: 0, heroHp: 1, heroMax: 1, bossHp: 0, bossMax: 1, shield: 0, end: 'boss' };
    var first = frames[0] || last;
    var bossMax = first.bossMax || 1, heroMax = first.heroMax || 1;
    var shieldMax = (first.shield || 0) + (first.hAbsorbed || 0);
    var victory = last.end === 'boss' && opts.win !== false;
    var B0 = opts.from > 0 ? Math.min(bossMax, opts.from) : bossMax, cur = { b: B0, h: heroMax };

    ['.a-act', '.a-name'].forEach(function (s) { var n = arena.querySelector(s); if (n) { hid.push([n, n.style.visibility]); n.style.visibility = 'hidden'; } });
    arena.classList.add('fx'); if (BO || HE) arena.classList.add('lv'); document.body.classList.add('infight'); /* toasts wait: the XP of a win would give away the ending */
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
    if (!reduced) for (var em = 0; em < 9; em++) { var ee = el('bt-em', null, L); ee.style.cssText = 'left:' + (4 + em * 11 + Math.random() * 6) + '%;animation-duration:' + (3.4 + Math.random() * 3).toFixed(1) + 's;animation-delay:-' + (Math.random() * 6).toFixed(1) + 's'; }

    function setBars(b, h, sh) {
      cur.b = b; cur.h = h;
      bFill.style.width = bTrail.style.width = pct(b, bossMax) + '%';
      hFill.style.width = hTrail.style.width = pct(h, heroMax) + '%';
      hpn.textContent = fn(Math.max(0, Math.round(b))) + ' / ' + fn(bossMax);
      hpl.textContent = fn(Math.max(0, Math.round(h))) + ' / ' + fn(heroMax);
      if (sh != null) { bSh.style.opacity = sh > 0 ? 1 : 0; bSh.firstChild || el('bt-sfill', null, bSh); bSh.firstChild.style.width = pct(sh, shieldMax || bossMax) + '%'; }
      hFill.classList.toggle('low', pct(h, heroMax) < 30);
    }
    setBars(B0, heroMax, first.shield ? first.shield + first.hAbsorbed : 0);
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
      anim(cam, [{ translate: '0 0' }, { translate: px + 'px ' + (-px / 2) + 'px' }, { translate: (-px) + 'px ' + (px / 2) + 'px' }, { translate: (px / 2) + 'px 0' }, { translate: '0 0' }], { duration: 320 / speed, easing: 'ease-out' });
    }
    function hitFlash(n) {
      if (n === boss && BO && BO.on()) return BO.flash(.55);
      anim(n, [{ filter: 'brightness(4) saturate(0)' }, { filter: 'brightness(1.6)', offset: .5 }, { filter: 'none' }], { duration: 260 / speed });
    }
    /* ---- bodies, camera and light ---- */
    function box(n) { var a = arena.getBoundingClientRect(), r = n.getBoundingClientRect(); return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height }; }
    function act(n, ms, c) { return HE ? HE.act(n, ms, c) : false; }
    /* everything holds its breath for a moment when a blow lands */
    function stop(ms) {
      if (reduced) return; ms /= speed; if (HE) HE.hold(ms); if (BO) BO.hold(ms);
      var l = anims.filter(function (a) { try { return a.playState === 'running' && a.effect && (a.effect.target === hero || a.effect.target === boss || a.effect.target === pet); } catch (e) { return false; } });
      l.forEach(function (a) { a.pause(); }); timers.push(setTimeout(function () { l.forEach(function (a) { try { if (a.playState === 'paused') a.play(); } catch (e) {} }); }, ms));
    }
    /* the camera leans in on n */
    function zoom(n, k, ms, peak) {
      var b = box(n); cam.style.transformOrigin = (b.x + b.w / 2) + 'px ' + (b.y + b.h * .5) + 'px';
      anim(cam, [{ scale: 1, easing: 'cubic-bezier(.3,0,.2,1)' }, { scale: k, offset: peak || .3 }, { scale: k, offset: Math.min(.9, (peak || .3) + .2), easing: 'ease-in-out' }, { scale: 1 }], { duration: ms });
    }
    function bit(cls, x, y, kf, o, css) { if (reduced) return null; var e = el(cls, null, L); e.style.left = x + 'px'; e.style.top = y + 'px'; if (css) for (var k in css) e.style[k] = css[k]; o.fill = o.fill || 'both'; anim(e, kf, o); fx.push(e); timers.push(setTimeout(function () { e.remove(); }, (o.delay || 0) + o.duration + 30)); return e; }
    /* sparks that fly on in the direction of the blow */
    function sparks(x, y, n, ang, col, d) { for (var i = 0; i < n; i++) { var a = ang + (Math.random() - .5) * 1.9, r = d * (.4 + Math.random() * .8); bit('bt-dash', x, y, [{ transform: 'rotate(' + a + 'rad) translateX(6px) scaleX(.5)', opacity: 1 }, { transform: 'rotate(' + a + 'rad) translateX(' + r * .8 + 'px) scaleX(1.5)', opacity: 1, offset: .4 }, { transform: 'rotate(' + a + 'rad) translateX(' + r + 'px) scaleX(.1)', opacity: 0 }], { duration: (260 + Math.random() * 220) / speed, easing: 'cubic-bezier(.1,.8,.4,1)' }, { background: i % 3 ? col : '#fff', boxShadow: '0 0 7px ' + col }); } }
    function star(x, y, size, col) { bit('bt-star', x, y, [{ transform: 'translate(-50%,-50%) scale(.2) rotate(0deg)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1) rotate(24deg)', opacity: 1, offset: .35 }, { transform: 'translate(-50%,-50%) scale(1.15) rotate(34deg)', opacity: 0 }], { duration: 240 / speed, easing: 'ease-out' }, { width: size + 'px', height: size + 'px', color: col }); }
    function dust(x, y, n, w) { for (var i = 0; i < n; i++) { var d = (i % 2 ? 1 : -1) * (12 + Math.random() * w); bit('bt-dust', x, y, [{ transform: 'translate(-50%,-50%) scale(.3)', opacity: .55 }, { transform: 'translate(calc(-50% + ' + d + 'px),calc(-50% - ' + (6 + Math.random() * 16) + 'px)) scale(1.3)', opacity: 0 }], { duration: (380 + Math.random() * 260) / speed, easing: 'ease-out' }); } }
    function ring(x, y, w, col) { bit('bt-ring', x, y, [{ transform: 'translate(-50%,-50%) scale(.1)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 460 / speed, easing: 'cubic-bezier(.1,.7,.4,1)' }, { width: w + 'px', height: w * .3 + 'px', borderColor: col }); }
    /* something that flies: gathers at a, hits b after ms */
    function bolt(a, b, col, size, wait, ms, arrow) {
      var an = Math.atan2(b.y - a.y, b.x - a.x); if (arrow) return bit('bt-arrow', a.x, a.y, [{ transform: 'rotate(' + an + 'rad)', opacity: 1 }, { transform: 'translate(' + (b.x - a.x) + 'px,' + (b.y - a.y) + 'px) rotate(' + an + 'rad)', opacity: 1 }], { duration: ms, delay: wait, easing: 'linear', fill: 'forwards' }, { opacity: 0 });
      bit('bt-orb', a.x, a.y, [{ transform: 'translate(-50%,-50%) scale(.1)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: wait / (wait + ms) || .01, easing: 'ease-in' }, { transform: 'translate(calc(-50% + ' + (b.x - a.x) + 'px),calc(-50% + ' + (b.y - a.y) + 'px)) scale(1.15)', opacity: 1 }], { duration: wait + ms }, { width: size + 'px', height: size + 'px', color: col });
      for (var i = 1; i < 6; i++) bit('bt-orb', a.x, a.y, [{ transform: 'translate(-50%,-50%) scale(.5)', opacity: 0 }, { opacity: .55, offset: .15 }, { transform: 'translate(calc(-50% + ' + (b.x - a.x) + 'px),calc(-50% + ' + (b.y - a.y) + 'px)) scale(' + (.75 - i * .1) + ')', opacity: 0 }], { duration: ms + 30, delay: wait + i * 22, easing: 'ease-in' }, { width: size + 'px', height: size + 'px', color: col });
    }
    function claws(b) { for (var i = 0; i < 3; i++) bit('bt-claw', b.x + b.w * (.22 + i * .26), b.y + b.h * .5, [{ transform: 'translate(-50%,-50%) rotate(24deg) scaleY(0)', opacity: 1 }, { transform: 'translate(-50%,-50%) rotate(24deg) scaleY(1)', opacity: 1, offset: .4 }, { transform: 'translate(-50%,-50%) rotate(24deg) scaleY(1.1) scaleX(.2)', opacity: 0 }], { duration: 330 / speed, delay: i * 28 / speed, easing: 'ease-out' }, { height: b.h * .8 + 'px' }); }
    /* he runs up to the boss, or takes one step when he fights from afar; hit = the moment of the blow, t = the whole time */
    function charge(hit, t, leap) {
      var h = box(hero), b = box(boss), x = far ? (style === 'shoot' ? -12 : 14) : Math.max(40, b.x + b.w * (HE ? .20 : .30) - h.x - h.w * .5), y = far ? -4 : -h.h * .10, p = hit / t;
      anim(hero, [{ translate: '0 0', scale: 1, easing: 'cubic-bezier(.5,0,.6,1)' }].concat(leap && !far ? [{ translate: x * .6 + 'px ' + (y - h.h * .5) + 'px', scale: 1.04, offset: p * .72, easing: 'cubic-bezier(.6,0,1,.6)' }] : [], [{ translate: x + 'px ' + y + 'px', scale: 1, offset: p * .96 }, { translate: x + 6 + 'px ' + y + 'px', scale: 1, offset: Math.min(.8, p + .16), easing: 'cubic-bezier(.3,0,.3,1)' }, { translate: '0 0', scale: 1 }]), { duration: t });
      if (!far) { dust(h.x + h.w * .45, h.y + h.h * .97, 4, 26); at(function () { dust(h.x + h.w * .5 + x, h.y + h.h * .97 + y, 3, 22); }, hit * .95); }
    }
    function recoil(n, x, y) {
      if (n === boss && BO && BO.on()) { BO.kick(x * .16, -x * .13, x * .05); anim(n, [{ translate: '0 0' }, { translate: x * 1.2 + 'px 0', offset: .2 }, { translate: '0 0' }], { duration: 460 / speed, easing: 'ease-out' }); return; }
      anim(n, [{ translate: '0 0' }, { translate: x + 'px ' + y + 'px', offset: .25 }, { translate: (-x / 3) + 'px 0', offset: .6 }, { translate: '0 0' }], { duration: 380 / speed, easing: 'ease-out' });
    }
    /* THE BOSS STRIKES. Four ways; every boss knows two of them. First he winds up so you see it coming, the blow lands after `hit` ms */
    function bossMove(kind, hit, crit) {
      var b = box(boss), h = box(hero), dx = (h.x + h.w * .5) - (b.x + b.w * .5), acc = opts.acc || '#ff7a5a', T = hit / .52, bend = function (l, s, t) { if (BO) at(function () { BO.aim(l, s); }, t); };
      bend(.09, .93, 0); at(function () { if (BO) { BO.aim(-.17, 1.05); BO.kick(-1.1, .8, .4); } }, hit * .78); bend(0, 1, hit * 1.35);
      if (kind === 'slam') {
        anim(boss, [{ translate: '0 0', scale: 1 }, { translate: '10px 6px', scale: '1.05 .94', offset: .16, easing: 'cubic-bezier(.2,.8,.4,1)' }, { translate: dx * .32 + 'px ' + (-b.h * .20) + 'px', scale: '.98 1.05', offset: .38, easing: 'cubic-bezier(.7,0,1,.7)' }, { translate: dx * .42 + 'px 18px', scale: '1.12 .92', offset: .52 }, { translate: dx * .42 + 'px 14px', scale: 1.06, offset: .64, easing: 'ease-in-out' }, { translate: '0 0', scale: 1 }], { duration: T });
        at(function () { var q = box(hero); sfx('fslam'); ring(q.x + q.w * .7, q.y + q.h * .96, arena.clientWidth * .95, acc); ring(q.x + q.w * .7, q.y + q.h * .96, arena.clientWidth * .6, '#fff'); dust(q.x + q.w * .8, q.y + q.h * .96, 10, 90); shake(crit ? 11 : 7); }, hit);
      } else if (kind === 'bolt') {
        anim(boss, [{ translate: '0 0', scale: 1 }, { translate: '10px -4px', scale: 1.03, offset: .36 }, { translate: '-14px 6px', scale: 1.05, offset: .46 }, { translate: '0 0', scale: 1 }], { duration: T });
        sfx('fbolt', { at: hit }); bolt({ x: b.x + b.w * .36, y: b.y + b.h * .36 }, { x: h.x + h.w * .5, y: h.y + h.h * .5 }, acc, crit ? 64 : 46, hit * .7, hit * .3);
      } else {
        var c = kind === 'claw', k = c ? .5 : .62; sfx('flunge', { at: hit });
        anim(boss, [{ translate: '0 0', scale: 1 }, { translate: '20px -8px', scale: .97, offset: .3, easing: 'cubic-bezier(.7,0,.9,.5)' }, { translate: dx * k + 'px ' + (c ? 18 : 26) + 'px', scale: c ? 1.08 : 1.14, offset: .52 }, { translate: dx * k + 'px ' + (c ? 18 : 26) + 'px', scale: c ? 1.06 : 1.1, offset: .6, easing: 'ease-in-out' }, { translate: '0 0', scale: 1 }], { duration: T });
        if (c) at(function () { sfx('fclaw'); claws(box(hero)); }, hit * .94); else at(function () { dust(b.x + b.w * .5 + dx * k, b.y + b.h, 5, 50); }, hit);
      }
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

    function at0(f, ms) { timers.push(setTimeout(function () { if (!destroyed) f(); }, ms)); }
    /* the boss breaks: the last blow freezes everything, light runs through the cracks, then it falls to pieces along those same cracks */
    function kill() {
      if (finished) return; finished = true; if (BO) BO.off(); zoom(boss, 1.07, 1500, .2);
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
        if (HE) at0(function () { HE.act('win', 620); }, 120);
        [[hero, -26, 260], [pet, -34, 380]].forEach(function (h) { if (h[0]) anim(h[0], [{ translate: '0 0', scale: '1' }, { translate: '0 ' + h[1] + 'px', scale: '1.04', offset: .45 }, { translate: '0 0', scale: '1' }], { duration: 420, delay: h[2], iterations: 2, easing: 'ease-out' }); });
      }, B));
      timers.push(setTimeout(finish, END));
    }

    function finale(quick) {
      if (victory && !quick) return kill();
      if (finished) return; finished = true;
      var fr = last;
      if (opts.raid && !victory) { /* both still stand: he staggers, the hero lifts his weapon */
        setBars(fr.bossHp, fr.heroHp, 0); hint.style.opacity = 0;
        if (!quick) { banner('-' + fn(B0 - fr.bossHp), 'p2', 1300); if (BO) { BO.kick(1.6, -1.2, 1.2); } act('win', 1100); sfx('fphase'); shake(4); }
        timers.push(setTimeout(finish, quick ? 0 : 1350)); if (quick) finish(); return;
      }
      setBars(victory ? 0 : fr.heroHp, victory ? 0 : fr.heroHp, 0);
      if (victory) {
        setBars(0, fr.heroHp, 0);
        if (boss) boss.style.opacity = 0;
      } else {
        setBars(fr.bossHp, 0, fr.shield);
        if (HE && !quick) { act('fall', 900); at0(function () { sfx('ffall'); }, 330); anim(hero, [{ translate: '0 0', filter: 'none' }, { translate: '-14px 0', filter: 'none', offset: .3 }, { translate: '-14px 0', filter: 'grayscale(.8) brightness(.6)' }], { duration: 1100 / speed, fill: 'forwards' }); at0(function () { var q = box(hero); dust(q.x + q.w * .5, q.y + q.h * .97, 6, 40); }, 520); }
        else anim(hero, [{ opacity: .95 }, { translate: '-6px 14px', rotate: '-80deg', opacity: .45, filter: 'grayscale(1) brightness(.6)' }], { duration: 800 / speed, fill: 'forwards', easing: 'ease-in' });
        if (reduced && hero) { hero.style.filter = 'grayscale(1) brightness(.6)'; hero.style.opacity = .5; }
        banner('DEFEAT', 'lose', 1700);
      }
      hint.style.opacity = 0;
      timers.push(setTimeout(finish, quick ? 0 : (HE ? 1300 : 900) / (reduced ? 1.5 : 1)));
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
      if (!BO && opts.live && !reduced) { BO = arBoss(boss); if (BO) arena.classList.add('lv'); } /* his picture came in late */
      var prev = idx ? frames[idx - 1] : { bossHp: B0, heroHp: heroMax };
      var petHit = f.pDealt > 0 && pet, dead = f.end === 'boss', heavy = f.hCrit || f.bCrit || f.phase || f.end || f.enrageNow;
      /* rhythm: the first blows, the big ones and the end get their time, the ones in between are a flurry */
      var D = (reduced ? 900 : dead ? 1500 : heavy ? 1220 : idx < 2 || !FAST ? 1120 : 840) / speed; ROUND = D;
      rl.textContent = 'Round ' + f.r;
      if ((f.enraged || f.enrageNow) && !enrageShown) {
        enrageShown = true; banner('ENRAGED!', 'rage', 1300); flash('#ff1f2f', 500); sfx('frage'); buzz([30, 30, 60]);
        vig.style.opacity = 1; arena.classList.add('fx-enraged'); if (BO) { BO.rage(); BO.kick(0, 1.4, .9); }
        else anim(boss, [{ scale: 1 }, { scale: 1.035 }, { scale: 1 }], { duration: 550, iterations: Infinity });
        shake(5);
      }
      /* ---- the hero ---- */
      var HIT = D * .33, LEN = D * .55, two = HE && style === 'slash' && !heavy && !petHit && f.hDealt > 9 && f.hAbsorbed <= 0 && idx % 3 === 1, mv = style === 'slash' ? (f.hCrit || dead ? 'smash' : idx % 2 ? 'back' : 'slash') : style, col = f.hCrit || dead ? '#ffc23d' : opts.trail || '#bfe3ff', fly = Math.min(HIT * .4, 130);
      charge(HIT, D * (two ? .74 : .66), dead || f.hCrit);
      if (two) { HIT = D * .27; act('slash', D * .36, col); if (HE) { at(function () { act('back', D * .36, col); }, D * .27); } }
      else { if (!far) act('dash', D * .16); if (style === 'shoot') LEN = (HIT - fly) / .42; at(function () { act(mv, LEN, col); }, far ? Math.max(0, HIT - fly - LEN * .42) : D * .10); }
      if (dead && !petHit) zoom(boss, 1.16, D * 1.4, .24);
      if (!far) sfx('fdash', {}, true);
      sfx('fswing', { w: two ? 'slash' : mv === 'smash' && style === 'slash' ? 'slash' : mv, at: far ? HIT - fly : HIT, big: f.hCrit || dead });
      if (two) at(function () { sfx('fswing', { w: 'back', at: D * .36 * .42 }); }, D * .27);
      function where() { var b = box(boss); return { x: b.x + b.w * .40, y: b.y + b.h * .52 }; }
      if (far) { var hb = box(hero), w0 = where(); bolt({ x: hb.x + hb.w * (style === 'cast' ? .95 : .90), y: hb.y + hb.h * (style === 'cast' ? .02 : .24) }, w0, col, 34, style === 'cast' ? HIT - fly : HIT - fly, fly, style === 'shoot'); }
      function blow(n, first) { /* what you see and feel when it lands */
        var p = where(), up = mv === 'back' && !first; hitFlash(boss); recoil(boss, f.hCrit || dead ? 18 : 9, 0); stop(f.hCrit || dead ? 110 : 45); star(p.x, p.y, f.hCrit ? 190 : 110, f.hCrit ? '#ffd24a' : '#fff'); sparks(p.x, p.y, f.hCrit || dead ? 18 : 9, up ? -.9 : style === 'smash' ? -1.2 : .2, f.hCrit ? '#ffb02e' : opts.acc || '#ffd9a0', f.hCrit ? 170 : 110);
        pop(f.hCrit ? 'crit' : 'dmg', (f.hCrit ? 'CRIT ' : '') + fn(n), boss, first ? -26 : two ? 24 : 0, first ? 24 : 10);
        if (f.hCrit) { shake(9); flash('#ffd24a', 260, .3); if (!dead) zoom(boss, 1.09, 620 / speed, .12); } else shake(2);
      }
      if (petHit) at(function () { petJump(f, dead); }, D * .2);
      var part = two ? Math.round(f.hDealt * .45) : 0;
      if (two) at(function () { sfx('fhit', { soft: 1 }); buzz(10); blow(part, true); setBars(Math.max(1, prev.bossHp - part), cur.h, f.shield); }, HIT);
      at(function () {
        var hitHp = Math.max(dead && !f.pDealt ? 0 : 1, prev.bossHp - f.hDealt);
        if (f.pDealt > 0) at(function () { petPop(f); if (BO) BO.kick(.8, -.6, .3); setBars(dead ? 0 : Math.max(0, prev.bossHp - f.hDealt - f.pDealt), cur.h, f.shield); if (dead) kill(); }, D * .15);
        if (dead && !f.pDealt) hitHp = 0;
        if (f.hDealt > 0) { if (!dead || f.pDealt) sfx(f.hCrit ? 'fcrit' : 'fhit'); buzz(f.hCrit ? [28, 20, 40] : 14); } else if (f.hAbsorbed > 0) sfx('fblock'); else sfx('fmiss');
        var p = where();
        if (f.hDealt > 0) blow(f.hDealt - part);
        else if (f.hAbsorbed > 0) { pop('blk', 'BLOCKED', boss, 0, 10); star(p.x, p.y, 120, '#7fd8ff'); sparks(p.x, p.y, 10, 3.1, '#7fd8ff', 90); bit('bt-aegis', p.x, p.y, [{ transform: 'translate(-50%,-50%) scale(.8)', opacity: .9 }, { transform: 'translate(-50%,-50%) scale(1.08)', opacity: 0 }], { duration: 420 / speed, easing: 'ease-out' }); stop(50); if (BO) BO.kick(.3, -.2, 0); }
        else if (f.hMiss > 0) { pop('miss', 'MISS', boss, 0, 10); if (BO) { BO.kick(2.4, -.5, 0); } anim(boss, [{ translate: '0 0' }, { translate: '34px 0', offset: .3 }, { translate: '0 0' }], { duration: 420 / speed, easing: 'ease-out' }); }
        else pop('dmg', '0', boss, 0, 10);
        if (f.hDealt > 0 && f.hAbsorbed > 0) pop('blk small', 'blocked ' + fn(f.hAbsorbed), boss, 48, 40);
        setBars(hitHp, cur.h, f.shield);
        if (f.phase && f.end !== 'boss') { banner('NEW PHASE', 'p2', 1300); flash('#ffffff', 300); sfx('fphase'); buzz([20, 30, 40]); if (BO) BO.kick(0, 1.6, 1.2); var g = box(boss); ring(g.x + g.w / 2, g.y + g.h * .97, arena.clientWidth * 1.1, opts.acc || '#fff'); shake(6); }
        if (dead && !f.pDealt) kill();
      }, two ? D * .27 + D * .36 * .42 : HIT);
      if (dead) return;
      /* ---- the boss ---- */
      var KINDS = ['charge', 'slam', 'claw', 'bolt'], a1 = sd % 4, a2 = (a1 + 1 + (sd >> 2) % 3) % 4, kind = KINDS[f.bCrit || f.end === 'hero' ? (a1 === 1 || a2 === 1 ? 1 : a1) : idx % 2 ? a2 : a1], start = D * (two ? .50 : .46), land = D * .76, big = f.bCrit || f.end === 'hero' || f.bTaken > heroMax * .10;
      at(function () { bossMove(kind, land - start, f.bCrit); if (f.bCrit) sfx('froar'); }, start);
      if (HE && !big) at(function () { act(f.bTaken > 0 ? 'block' : 'dodge', D * .5); }, land - D * .13);
      at(function () {
        var mid = Math.max(0, f.heroHp - (f.healed || 0)), h = box(hero), hx = h.x + h.w * .55, hy = h.y + h.h * .42;
        if (f.bTaken > 0) {
          sfx(big || !HE ? 'fhurt' : 'fguard', { crit: f.bCrit }); if (f.bCrit) buzz(34);
          if (big || !HE) { if (f.end !== 'hero') act('hurt', D * .5); hitFlash(hero); star(hx, hy, f.bCrit ? 170 : 110, '#ff6a5a'); sparks(hx, hy, f.bCrit ? 16 : 8, 2.7, '#ff7a5a', 100); recoil(hero, f.bCrit ? -30 : -18, f.bCrit ? 4 : 0); dust(h.x + h.w * .4, h.y + h.h * .97, 4, 34); stop(f.bCrit ? 90 : 40); }
          else { star(hx + h.w * .14, hy, 84, '#ffe6b0'); sparks(hx + h.w * .14, hy, 10, -.6, '#ffd98a', 80); recoil(hero, -11, 0); stop(30); }
          pop(f.bCrit ? 'hcrit' : 'hdmg', (f.bCrit ? 'CRIT ' : '') + '-' + fn(f.bTaken), hero, 0, -4);
          if (f.bCrit) { shake(10); flash('#ff3040', 240, .32); } else if (kind !== 'slam') shake(3);
        } else anim(hero, [{ translate: '0 0' }, { translate: '-22px 0', offset: .3 }, { translate: '0 0' }], { duration: 420 / speed, easing: 'ease-out' });
        setBars(cur.b, mid, f.shield);
        if (f.drain > 0 || f.regen) { var heal = Math.max(0, f.bossHp - Math.max(0, prev.bossHp - f.hDealt)); if (f.drain > 0 && heal > 0) pop('heal small', '+' + fn(heal), boss, -60, 40); else if (f.regen && heal > 0) pop('heal small', '+' + fn(heal), boss, -60, 40); }
        setBars(f.bossHp, mid, f.shield);
        if (f.end === 'hero') at(function () { setBars(f.bossHp, 0, f.shield); finale(); }, D * .16);
      }, land);
      if (f.potion === 'heal') {
        at(function () {
          sfx('fpotion'); flash('#33e07a', 450); pop('heal', '+' + f.healed, hero, 0, -4); var h = box(hero); sparks(h.x + h.w * .5, h.y + h.h * .8, 12, -1.57, '#4dff94', 120);
          var tg = el('bt-tag', 'Health potion', L); timers.push(setTimeout(function () { if (tg.parentNode) tg.parentNode.removeChild(tg); }, 1300 / speed));
          setBars(cur.b, f.heroHp, f.shield);
        }, D * .92);
      }
      if (f.end === 'hero') return;
      idx++;
      at(round, D);
    }
    /* before the first blow: the boss rears up and roars, the hero raises his guard */
    function intro() {
      if (!BO && !HE) return at(round, 350 / speed);
      at(function () {
        sfx('froar', { long: 1 }); buzz([18, 30, 40]); if (BO) { BO.aim(.05, 1.09); BO.kick(0, 1.2, 1.6); at(function () { BO.aim(-.10, 1.04); BO.kick(-.6, 0, -1.8); }, 260); at(function () { BO.aim(0, 1); }, 620); }
        var b = box(boss); zoom(boss, 1.10, 1000, .3); at(function () { for (var i = 0; i < 3; i++) bit('bt-roar', b.x + b.w * .42, b.y + b.h * .26, [{ transform: 'translate(-50%,-50%) scale(.1)', opacity: .8 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }], { duration: 560, delay: i * 110, easing: 'cubic-bezier(.1,.6,.4,1)' }); shake(5); act('block', 620); }, 240);
      }, 120);
      at(round, 1050);
    }

    function skip() {
      if (done || skipped) return; skipped = true;
      timers.forEach(clearTimeout); timers = [];
      anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); anims = [];
      if (BO) BO.off(); if (HE && victory) HE.act('win', 1);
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
      if (HE) HE.destroy(); if (BO) BO.off(); HE = BO = null; cam.style.transformOrigin = '';
      if (L.parentNode) L.parentNode.removeChild(L);
      hid.forEach(function (h) { h[0].style.visibility = h[1] || ''; });
      extra.forEach(function (n) { n.remove(); }); var bi = boss && boss.querySelector('img'); if (bi) bi.style.visibility = '';
      [boss, hero].forEach(function (n) { if (n) { n.style.opacity = ''; n.style.filter = ''; n.style.transition = ''; } });
      arena.classList.remove('fx', 'fx-rm', 'fx-enraged', 'fx-stop', 'fx-dead', 'lv');
      finish();
    }
    L.addEventListener('click', skip);
    if (!frames.length) { finished = false; timers.push(setTimeout(function () { finale(); }, 50)); }
    else intro();
    return { skip: skip, destroy: destroy };
  }
  return { play: play };
})();
if (typeof module !== 'undefined' && module.exports) { module.exports = BATTLE; }
