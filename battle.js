/* BATTLE: animated auto-battle playback inside the boss arena. ES5, no deps.
   BATTLE.play(arenaEl, frames, {win, bossName, speed, onDone}) -> {skip, destroy} */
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
    var last = frames[frames.length - 1] || { r: 0, heroHp: 1, heroMax: 1, bossHp: 0, bossMax: 1, shield: 0, end: 'boss' };
    var first = frames[0] || last;
    var bossMax = first.bossMax || 1, heroMax = first.heroMax || 1;
    var shieldMax = (first.shield || 0) + (first.hAbsorbed || 0);
    var victory = last.end === 'boss' && opts.win !== false;
    var cur = { b: bossMax, h: heroMax };

    ['.a-act', '.a-name'].forEach(function (s) { var n = arena.querySelector(s); if (n) { hid.push([n, n.style.visibility]); n.style.visibility = 'hidden'; } });
    arena.classList.add('fx');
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
      e.style.left = p.x + 'px'; e.style.top = p.y + 'px';
      var a = anim(e, [{ transform: 'translate(-50%,0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-10px) scale(1.15)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-46px) scale(1)', opacity: 0 }], { duration: 950 / speed * 1.1, easing: 'ease-out', fill: 'forwards' });
      fx.push(e);
      var t = setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, a ? 1100 / speed * 1.1 : 900 / speed);
      timers.push(t);
    }
    function banner(txt, cls, ms) {
      var b = el('bt-banner ' + cls, txt, L);
      anim(b, [{ opacity: 0, transform: 'translate(-50%,-50%) scale(1.8)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: .18 }, { opacity: 1, offset: .75 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1)' }], { duration: ms / speed, fill: 'forwards' });
      if (reduced) { b.style.opacity = 1; timers.push(setTimeout(function () { b.style.opacity = 0; }, ms / speed)); }
      return b;
    }
    function flash(color, ms) {
      var f = el('bt-flash', null, L); f.style.background = color;
      var a = anim(f, [{ opacity: .55 }, { opacity: 0 }], { duration: ms / speed, fill: 'forwards' });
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

    function finale(quick) {
      if (finished) return; finished = true;
      var fr = last;
      setBars(victory ? 0 : fr.heroHp, victory ? 0 : fr.heroHp, 0);
      if (victory) {
        setBars(0, fr.heroHp, 0);
        burst(boss);
        anim(boss, [{ opacity: 1, filter: 'brightness(3)' }, { opacity: 0, filter: 'blur(6px) brightness(2)', scale: '1.15' }], { duration: 900 / speed, fill: 'forwards' });
        if (reduced || !boss || !boss.animate) { if (boss) boss.style.opacity = 0; }
        banner('VICTORY', 'win', 1700);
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

    function round() {
      var f = frames[idx];
      if (!f) return finale();
      var prev = idx ? frames[idx - 1] : { bossHp: bossMax, heroHp: heroMax };
      var D = ROUND;
      rl.textContent = 'Round ' + f.r;
      if ((f.enraged || f.enrageNow) && !enrageShown) {
        enrageShown = true; banner('ENRAGED!', 'rage', 1300); flash('#ff1f2f', 500);
        vig.style.opacity = 1; arena.classList.add('fx-enraged');
        anim(boss, [{ scale: 1 }, { scale: 1.035 }, { scale: 1 }], { duration: 550, iterations: Infinity });
        shake(5);
      }
      // hero attack
      lunge(hero, 100, -70, 1.1);
      at(function () {
        var hitHp = Math.max(0, prev.bossHp - f.hDealt - (f.pDealt || 0));
        if (f.pDealt > 0) at(function () { pop('pet', (opts.petName || 'Companion') + ' ' + fn(f.pDealt), boss, -10, -34); }, D * .16);
        if (f.end === 'boss') hitHp = 0;
        if (f.hDealt > 0) {
          hitFlash(boss); recoil(boss, f.hCrit ? 14 : 8, 0);
          pop(f.hCrit ? 'crit' : 'dmg', (f.hCrit ? 'CRIT ' : '') + fn(f.hDealt), boss, 0, 10);
          if (f.hCrit) { shake(7); flash('#ffd24a', 260); }
        } else if (f.hAbsorbed > 0) { pop('blk', 'BLOCKED', boss, 0, 10); anim(boss, [{ translate: '0 0' }, { translate: '4px 0' }, { translate: '0 0' }], { duration: 200 }); }
        else if (f.hMiss > 0) { pop('miss', 'MISS', boss, 0, 10); anim(boss, [{ translate: '0 0' }, { translate: '-26px 0', offset: .3 }, { translate: '0 0' }], { duration: 300 }); }
        else pop('dmg', '0', boss, 0, 10);
        if (f.hDealt > 0 && f.hAbsorbed > 0) pop('blk small', 'blocked ' + fn(f.hAbsorbed), boss, 48, 40);
        setBars(hitHp, cur.h, f.shield);
        if (f.phase && f.end !== 'boss') { banner('NEW PHASE', 'p2', 1300); flash('#ffffff', 300); }
      }, D * .24);
      if (f.end === 'boss') { at(function () { finale(); }, D * .6); return; }
      // boss retaliation
      at(function () { lunge(boss, -60, 70, 1.12); }, D * .42);
      at(function () {
        var mid = Math.max(0, f.heroHp - (f.healed || 0));
        if (f.bTaken > 0) {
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
          flash('#33e07a', 450); pop('heal', '+' + f.healed, hero, 0, -4);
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
      finished = false; finale(true);
    }
    function destroy() {
      if (destroyed) return; destroyed = true;
      timers.forEach(clearTimeout); timers = [];
      anims.forEach(function (a) { try { a.cancel(); } catch (e) {} }); anims = [];
      if (L.parentNode) L.parentNode.removeChild(L);
      hid.forEach(function (h) { h[0].style.visibility = h[1] || ''; });
      [boss, hero].forEach(function (n) { if (n) { n.style.opacity = ''; n.style.filter = ''; } });
      arena.classList.remove('fx', 'fx-rm', 'fx-enraged');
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
