/* Herobit: sound. Chests, level-ups and ticks are made on the spot with Web Audio. The fight has its own recorded set (sfx-data.js, made by sound/make.py):
   a blow needs a crack and a deep body, and the soft chain of the melodies takes away exactly those two. Until that set is loaded the old made-on-the-spot sounds play.
   THE MOTIF ("the lid"): four notes, short-LONG-tiny-LOOONG, each leap a bit wider than the last, like a lid that comes loose.
     core    A4  D5  B4  F#5   scale steps 5 1 6 3   leaps +5 -3 +7   lengths 1/2, 3/4, 1/4, long (one beat = 0.4 s)
     answer  E5  A5  F#5 D6    the same shape higher, and home on the 1: only legendary, mythic and the quest finale get it
     level   D5  A5  F#5 D6    the same rhythm, starting where the core wanted to go
   Chests, level-ups and finished quests all use it, so the ear learns it. Rarer = more instruments and a longer tail, never other notes.
   Only an AudioContext, never an <audio> element: that would stop the music of other apps. It starts at the first touch and sleeps again right after a sound.
   One switch in Settings (state.snd === false turns it off). Loaded before app-juice.js. */
'use strict';
var SND=(function(){
  var BEAT=0.4,CORE=[[0,0.5,69],[0.5,0.75,74],[1.25,0.25,71],[1.5,3,78]],ANSWER=[[3,0.5,76],[3.5,0.75,81],[4.25,0.25,78],[4.5,4,86]],LEVEL=[[0,0.5,74],[0.5,0.75,81],[1.25,0.25,78],[1.5,3,86]],
    THEME=CORE.concat([[3,0.5,76],[3.5,0.75,81],[4.25,0.25,78],[4.5,1.5,85],[6,0.5,79],[6.5,0.75,83],[7.25,0.25,81],[7.5,1.4,86],[9,0.6,81],[9.65,0.9,86],[10.6,0.4,83],[11,1.9,90],[13,0.5,88],[13.5,5,86]]),
    THEME_END=13.5*BEAT;
  var hz=function(m){return 440*Math.pow(2,(m-69)/12);};
  /* one kit per context: the shared chain (reverb, gentle limiter) and the noise it is made of */
  function kit(ctx){if(ctx._ql)return ctx._ql;var R=ctx.sampleRate,seed=7,rnd=function(){seed=(seed*16807)%2147483647;return seed/1073741823.5-1;},i,c,
      K={ctx:ctx,mix:ctx.createGain(),send:ctx.createGain()},hp=ctx.createBiquadFilter(),pk=ctx.createBiquadFilter(),lp=ctx.createBiquadFilter(),co=ctx.createDynamicsCompressor(),sh=ctx.createWaveShaper(),out=ctx.createGain(),cv=ctx.createConvolver(),wet=ctx.createGain();
    hp.type='highpass';hp.frequency.value=150;pk.type='peaking';pk.frequency.value=3700;pk.Q.value=0.8;pk.gain.value=-5;lp.type='lowpass';lp.frequency.value=8500;
    co.threshold.value=-15;co.knee.value=10;co.ratio.value=5;co.attack.value=0.004;co.release.value=0.2;
    var W=new Float32Array(1025);for(i=0;i<1025;i++){var x=(i/512-1)*1.6;W[i]=0.86*Math.tanh(x)/Math.tanh(1.6);}sh.curve=W;out.gain.value=0.72;
    var L=Math.round(R*1.7),ir=ctx.createBuffer(2,L,R);for(c=0;c<2;c++){var d=ir.getChannelData(c),y=0;for(i=0;i<L;i++){var u=i/L;y+=(rnd()-y)*(0.55-0.42*u);d[i]=y*Math.pow(1-u,2.6)*(i<R*0.012?i/(R*0.012):1);}}
    cv.buffer=ir;wet.gain.value=0.9;K.mix.connect(hp);K.send.connect(cv);cv.connect(wet);wet.connect(hp);hp.connect(pk);pk.connect(lp);lp.connect(co);co.connect(sh);sh.connect(out);out.connect(ctx.destination);
    /* the fight goes past all of that: full range, only a limiter that holds the peaks */
    var li=ctx.createDynamicsCompressor(),cl=ctx.createWaveShaper(),fo=ctx.createGain(),Z=new Float32Array(1025);K.fx=ctx.createGain();li.threshold.value=-3.5;li.knee.value=2;li.ratio.value=14;li.attack.value=0.003;li.release.value=0.14;for(i=0;i<1025;i++){var z=i/512-1,az=Math.abs(z);Z[i]=az<0.7?z:(z<0?-1:1)*(0.7+0.23*Math.tanh((az-0.7)/0.23));}cl.curve=Z;fo.gain.value=0.92;K.fx.connect(fo);fo.connect(li);li.connect(cl);cl.connect(ctx.destination);
    var N=K.noise=ctx.createBuffer(1,R*2,R),n=N.getChannelData(0);for(i=0;i<n.length;i++)n[i]=rnd();ctx._ql=K;return K;}
  /* a player: everything one sound consists of hangs on its own bus, so it can fade out when the player skips. Notes that lie in the past are left out */
  function player(ctx,gain,reverb){var K=kit(ctx),b=ctx.createGain(),s=ctx.createGain(),d=ctx.createGain(),x=ctx.createGain(),P={ctx:ctx,K:K,bus:b,dry:d,fx:x,fade:[b,d,x],q:[],end:0,t0:0};b.gain.value=d.gain.value=gain;s.gain.value=reverb==null?0.35:reverb;x.connect(K.fx);b.connect(K.mix);d.connect(K.mix);b.connect(s);s.connect(K.send);return P;}
  /* notes are only built shortly before they sound: a phone never carries the whole piece at once */
  var AHEAD=0.45;function soon(f){return function(P,t){if(t>P.ctx.currentTime+AHEAD){var a=arguments,b=P.bus;P.q.push([t,function(){var o=P.bus;P.bus=b;f.apply(null,a);P.bus=o;}]);P.end=Math.max(P.end,t+0.5);}else f.apply(null,arguments);};}
  function pump(P){var n=P.ctx.currentTime+AHEAD;P.q=P.q.filter(function(x){if(x[0]>n)return true;x[1]();return false;});}
  function amp(P,t,a,peak,hold,rel,to){var g=P.ctx.createGain(),q=g.gain;q.setValueAtTime(0,t);q.linearRampToValueAtTime(peak,t+a);if(hold)q.setTargetAtTime(peak*0.72,t+a,hold);q.setTargetAtTime(0,t+a+(hold||0),rel);g.connect(to||P.bus);P.end=Math.max(P.end,t+a+(hold||0)+rel*6);return g;}
  function osc(P,type,f,t,stop,to,det){var o=P.ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(det)o.detune.value=det;o.connect(to);o.start(t);o.stop(stop);return o;}
  function filt(P,type,f,q,to){var x=P.ctx.createBiquadFilter();x.type=type;x.frequency.value=f;x.Q.value=q;x.connect(to);return x;}
  function late(P,t){return t<P.ctx.currentTime-0.03;}
  function hiss(P,t,d,to){var n=P.ctx.createBufferSource();n.buffer=P.K.noise;n.loop=true;n.start(t,(t*0.37)%1.5);n.stop(t+d);n.connect(to);return n;}
  /* ---- instruments: t in seconds, m = midi note, d = length, v = loudness ---- */
  function horn(P,t,m,d,v){if(late(P,t))return;var f=hz(m),g=amp(P,t,0.028,v*0.2,Math.max(0.05,d*0.7),0.09+d*0.1),l=filt(P,'lowpass',700,0.8,g),e=t+d+0.9;l.frequency.setValueAtTime(f*1.3,t);l.frequency.linearRampToValueAtTime(Math.min(3000,f*3.4),t+0.06);l.frequency.setTargetAtTime(Math.min(1900,f*2),t+0.08,0.2);
    [-8,0,7].forEach(function(c){var o=osc(P,'sawtooth',f,t,e,l,c);o.frequency.setValueAtTime(f*0.985,t);o.frequency.linearRampToValueAtTime(f,t+0.035);});osc(P,'triangle',f/2,t,e,l,3);}
  function bell(P,t,m,d,v){if(late(P,t))return;var f=hz(m),g=amp(P,t,0.003,v*0.3,0,d*0.3),e=t+d*1.9,c=osc(P,'sine',f,t,e,g),i=P.ctx.createGain();i.gain.setValueAtTime(f*1.7,t);i.gain.setTargetAtTime(f*0.12,t,0.07);i.connect(c.frequency);osc(P,'sine',f*2,t,e,i,4);
    var h=amp(P,t,0.002,v*0.055,0,0.09);osc(P,'sine',Math.min(f*2.756,3300),t,t+0.7,h);var w=amp(P,t,0.004,v*0.09,0,d*0.42);osc(P,'sine',f,t,e,w,9);}
  function pluck(P,t,m,v){if(late(P,t))return;var f=hz(m),g=amp(P,t,0.003,v*0.34,0,0.13);osc(P,'triangle',f,t,t+0.9,g);var h=amp(P,t,0.002,v*0.1,0,0.035);osc(P,'sine',f*4,t,t+0.3,h);}
  function pad(P,t,ms,d,v,open){if(late(P,t))return;var g=amp(P,t,Math.min(0.12,d*0.3),v*0.05,d*0.8,0.22),l=filt(P,'lowpass',open||1500,0.5,g);ms.forEach(function(m,i){osc(P,'sawtooth',hz(m),t,t+d+1.6,l,-6+i*2);osc(P,'sawtooth',hz(m),t,t+d+1.6,l,7-i*2);});}
  function bass(P,t,m,d,v){if(late(P,t))return;var g=amp(P,t,0.012,v*0.3,d*0.7,0.14),l=filt(P,'lowpass',950,0.9,g);osc(P,'sawtooth',hz(m),t,t+d+1,l,-4);osc(P,'triangle',hz(m)*2,t,t+d+1,l,4);}
  function choir(P,t,ms,d,v){if(late(P,t))return;var g=amp(P,t,0.16,v*0.19,d*0.8,0.35),a=filt(P,'bandpass',760,3,g),b=filt(P,'bandpass',1180,4,g),lf=P.ctx.createGain();lf.gain.value=7;osc(P,'sine',5.2,t,t+d+2.4,lf);var u=P.ctx.createGain();u.connect(a);u.connect(b);ms.slice(-3).forEach(function(m,i){var o=osc(P,'sawtooth',hz(m),t,t+d+2.4,u,i%2?-9:9);lf.connect(o.detune);});}
  function boom(P,t,v){if(late(P,t))return;var g=amp(P,t,0.003,v*0.75,0,0.11),o=osc(P,'sine',230,t,t+0.9,g);o.frequency.exponentialRampToValueAtTime(82,t+0.22);var h=amp(P,t,0.002,v*0.34,0,0.045),k=osc(P,'triangle',390,t,t+0.4,h);k.frequency.exponentialRampToValueAtTime(180,t+0.1);hiss(P,t,0.4,filt(P,'lowpass',900,0.7,amp(P,t,0.002,v*0.4,0,0.05)));}
  /* wood on wood: three short resonances */
  function knock(P,t,v,k){if(late(P,t))return;[430,790,1340].forEach(function(f,i){var g=amp(P,t,0.0015,v*[1.5,0.9,0.4][i],0,0.018-i*0.004);hiss(P,t,0.16,filt(P,'bandpass',f*(k||1),9,g));});var h=amp(P,t,0.002,v*0.22,0,0.022),o=osc(P,'triangle',310*(k||1),t,t+0.2,h);o.frequency.exponentialRampToValueAtTime(190*(k||1),t+0.05);}
  function clink(P,t,v,f){if(late(P,t))return;[1,1.51,2.18].forEach(function(r,i){osc(P,'sine',Math.min(f*r,5200),t,t+0.35,amp(P,t,0.001,v*[0.1,0.07,0.03][i],0,0.03+0.02*i));});}
  /* an old hinge: a grating tone that slides and stutters */
  function creak(P,t,d,f0,f1,v){if(late(P,t))return;var g=amp(P,t,d*0.25,v*0.5,d*0.5,0.03),a=filt(P,'bandpass',f0*2.1,7,g),b=filt(P,'bandpass',f0*3.4,8,g),m=P.ctx.createGain(),o=osc(P,'sawtooth',f0/7,t,t+d+0.2,m),n;m.gain.value=1;o.frequency.linearRampToValueAtTime(f1/6,t+d*0.6);o.frequency.linearRampToValueAtTime(f1/8,t+d);
    m.connect(a);m.connect(b);[a,b].forEach(function(x,i){x.frequency.setValueAtTime(f0*(i?3.4:2.1),t);x.frequency.linearRampToValueAtTime(f1*(i?3.4:2.1),t+d*0.7);});n=P.ctx.createGain();n.gain.value=0.35;hiss(P,t,d+0.1,n);n.connect(a);}
  function whoosh(P,t,d,f0,f1,v){if(late(P,t))return;var g=amp(P,t,d*0.45,v*0.4,0,d*0.2),b=filt(P,'bandpass',f0,0.9,g);b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);hiss(P,t,d*2,b);}
  /* ---- for the arena ---- */
  function thump(P,t,v,f){if(late(P,t))return;var g=amp(P,t,0.002,v*0.6,0,0.05),o=osc(P,'triangle',f*1.9,t,t+0.45,g);o.frequency.exponentialRampToValueAtTime(f*0.8,t+0.09);hiss(P,t,0.2,filt(P,'lowpass',f*6,0.8,amp(P,t,0.001,v*0.5,0,0.024)));}
  function steel(P,t,v,f,d){if(late(P,t))return;[1,1.48,2.31,3.17].forEach(function(r,i){var q=f*r;if(q<3400)osc(P,i?'sine':'triangle',q,t,t+d*6,amp(P,t,0.0015,v*[0.2,0.15,0.11,0.05][i],0,d*(1-i*0.18)));});hiss(P,t,0.1,filt(P,'bandpass',2200,1.2,amp(P,t,0.001,v*0.3,0,0.012)));}
  function growl(P,t,d,f0,f1,v){if(late(P,t))return;var g=amp(P,t,d*0.2,v*0.34,d*0.6,0.09),l=filt(P,'lowpass',420,3,g),m=P.ctx.createGain(),n=P.ctx.createGain();l.frequency.setValueAtTime(320,t);l.frequency.linearRampToValueAtTime(1500,t+d*0.45);l.frequency.linearRampToValueAtTime(400,t+d*1.2);m.gain.value=0.7;m.connect(l);n.gain.value=0.4;osc(P,'sawtooth',27,t,t+d*2,n);n.connect(m.gain);
    [-14,0,12].forEach(function(c){var o=osc(P,'sawtooth',f0,t,t+d*2,m,c);o.frequency.linearRampToValueAtTime(f1,t+d);});}
  /* a small voice: a tone that slides */
  function chirp(P,t,v,f0,f1,d,type){if(late(P,t))return;var g=amp(P,t,0.008,v*0.26,d*0.6,0.025),o=osc(P,type||'triangle',f0,t,t+d+0.25,filt(P,'lowpass',2600,0.8,g));o.frequency.exponentialRampToValueAtTime(f1,t+d);}
  function shimmer(P,t,n,gap,v,base){var S=[0,2,4,7,9,12,14,16,19];for(var i=0;i<n;i++)bell(P,t+i*gap,(base||86)+S[i%9]-(i%9>5?0:0),0.55,v*(1-i/n*0.5));}
  function coins(P,t,n,v){for(var i=0;i<n;i++)clink(P,t+0.05+i*0.043+(i*7%5)*0.011,v*(1-i/n*0.6),1500+((i*733)%900));}
  horn=soon(horn);bell=soon(bell);pluck=soon(pluck);pad=soon(pad);bass=soon(bass);choir=soon(choir);boom=soon(boom);knock=soon(knock);clink=soon(clink);creak=soon(creak);whoosh=soon(whoosh);thump=soon(thump);steel=soon(steel);growl=soon(growl);chirp=soon(chirp);
  function lead(P,t0,notes,v,o){var bt=o.beat||BEAT;notes.forEach(function(n,i){var t=t0+n[0]*bt,d=n[1]*bt,last=i===notes.length-1,big=n[1]>=1;if(o.pluck)pluck(P,t,n[2],v*o.pluck);if(o.bell)bell(P,t,n[2],big?2.2:0.9,v*o.bell*(big?1:0.8));if(o.horn)horn(P,t,n[2],last?Math.min(d,o.last||0.9):d*0.92,v*o.horn);if(o.oct)bell(P,t,n[2]+12>98?n[2]:n[2]+12,1.1,v*o.oct);if(o.low)horn(P,t,n[2]-12,last?Math.min(d,o.last||0.9):d*0.92,v*o.low);});}
  function chord(P,t,ms,b,d,v,o){pad(P,t,ms,d,v,o&&o.open);if(b)bass(P,t,b,d,v*0.9);if(o&&o.choir)choir(P,t,ms.map(function(m){return m+(m<62?12:0);}),d,v*o.choir);}
  /* ---- the sounds. t0 = start; times in o are ms, as in the animation ---- */
  var D=[62,66,69],DEF={
    /* the reward itself. r = rarity 0..5 */
    motif:function(P,t,o){var r=o.r|0,B=BEAT,full=r>=4;
      if(r===0)lead(P,t,CORE,0.85,{pluck:1,bell:0.55});
      else if(r===1)lead(P,t,CORE,0.9,{pluck:0.8,bell:0.8,horn:0.25,last:0.5});
      else lead(P,t,full?CORE.concat(ANSWER):CORE,1,{bell:0.85,horn:r===2?0.55:0.8,oct:r>=3?0.16:0,low:r>=3?0.35:0,last:r===2?0.7:r===3?1:1.7});
      if(r<2)chord(P,t+1.5*B,D,0,r?0.7:0.35,r?0.9:0.55);
      if(r===1)bell(P,t+1.5*B,74,1.6,0.4);
      if(r===2||r===3){bass(P,t,50,0.5,0.6);bass(P,t+0.5*B,57,0.3,0.45);chord(P,t+1.5*B,D.concat(r>2?[74]:[]),50,r>2?1.4:1,r>2?1.15:0.95,{open:r>2?2000:1600});[74,81].forEach(function(m,i){bell(P,t+(1.5+0.02*i)*B,m,2,0.35);});}
      if(r===3)shimmer(P,t+1.75*B,6,0.075,0.2,86);
      if(full){chord(P,t,[62,66,69],50,1.4*B,0.9,{open:1500});chord(P,t+1.5*B,[59,62,66,71],43+12,1.45*B,1,{open:1800,choir:r===5?0.5:0});chord(P,t+3*B,[57,62,64,69],57,1.2*B,1.05,{open:2100,choir:r===5?0.6:0});boom(P,t+3*B,0.35);bass(P,t+4.25*B,57,0.09,0.8);
        boom(P,t+4.5*B,r===5?1:0.75);chord(P,t+4.5*B,[62,66,69,74,78],50,r===5?2.4:1.9,1.3,{open:2500,choir:r===5?1:0.45});[74,78,81].forEach(function(m,i){bell(P,t+4.5*B+i*0.03,m,2.6,0.4);});shimmer(P,t+4.8*B,r===5?9:7,r===5?0.085:0.08,0.2,86);
        if(r===5){whoosh(P,t+3.2*B,1.3*B,500,2600,0.5);lead(P,t+4.5*B+0.72,[[0,0.5,81],[0.5,0.75,86],[1.25,0.25,83],[1.5,3,90]].map(function(n){return [n[0]*0.6,n[1]*0.6,n[2]];}),0.32,{bell:1});}}},
    /* the wait: rattling wood, a hinge that gives, a held open fifth that gains a voice each time the light climbs. Ends dead at o.quiet */
    tension:function(P,t,o){var q=o.quiet/1000,r=o.r|0,st=o.steps||[],metal=o.metal|0,b=P.bus,x=P.ctx.createGain(),V=[57,64,69,71,76],i;x.gain.setValueAtTime(1,Math.max(0,t));if(t+q>0.03){x.gain.setValueAtTime(1,Math.max(0,t+q-0.025));x.gain.linearRampToValueAtTime(0,t+q);}else x.gain.setValueAtTime(0,0);x.connect(P.dry);P.bus=x; /* no echo: the hush has to be a hush */var end=P.end;
      (o.hits||[]).forEach(function(h,i){var k=i/Math.max(1,o.hits.length-1);knock(P,t+h/1000,0.32+0.4*k,(i%2?1.12:0.94)*(metal>2?0.82:1));if(metal&&i%2)clink(P,t+h/1000+0.012,0.4+0.5*k,1250+i*37%300);});
      creak(P,t+0.03,Math.min(0.42,q*0.4),190,270,0.42);if(q>0.8)creak(P,t+q*0.52,q*0.36,230,390,0.5);
      whoosh(P,t+q*0.35,q*1.45,380,1900,0.16+r*0.07);
      for(i=0;i<=st.length;i++){var at=i?st[i-1]/1000:q*0.15,d=q-at;if(d<0.05||late(P,t+at))continue;if(r||!i){var g=amp(P,t+at,d*0.95,0.05+0.012*r,0,0.05),l=filt(P,'lowpass',600,2,g);l.frequency.setValueAtTime(420,t+at);l.frequency.linearRampToValueAtTime(900+r*330,t+q);osc(P,'sawtooth',hz(V[i%5]),t+at,t+q+0.05,l,-7);osc(P,'sawtooth',hz(V[i%5]),t+at,t+q+0.05,l,7);}
        if(i){bell(P,t+at,V[i%5]+12,0.5,0.42);boom(P,t+at,0.16+0.05*i);}}
      P.bus=b;P.end=Math.max(end,P.end,t+q+0.1);},
    /* the lucky turn, nothing like a chest: a slide whistle and quick wooden taps that race to the turn, one pop, and a hopping marimba run. o.n = which turn (1..4): every next one starts higher,
       has more notes and more players. o.T = ms from the start to the turn, 0 = only the turn itself */
    lucky:function(P,t,o){var n=Math.max(1,Math.min(4,o.n|0)),T=(o.T||0)/1000,S=[62,64,66,69,71,74,76,78,81,83,86,88,90,93,95,98],u=(n-1)*2,h=t+T,i,m,k,g=0.078-n*0.004,e;
      if(T>0.3){m=7+n*2;for(i=0;i<m;i++){k=i/(m-1);pluck(P,t+(T-0.12)*(1-Math.pow(1-k,1.8)),S[u+2+(i%2?2:0)+Math.floor(k*2)],0.3+0.45*k);knock(P,t+(T-0.12)*(1-Math.pow(1-k,1.8)),0.2+0.25*k,1.5+0.4*k);}
        chirp(P,t+T*0.3,0.42+n*0.05,300*Math.pow(1.19,n),1250*Math.pow(1.13,n),T*0.62,'sine');}
      chirp(P,h,1,260,1500+n*160,0.05,'sine');thump(P,h,0.5+n*0.1,150);knock(P,h,0.7,1.3);
      for(i=0;i<5+n;i++){k=S[Math.min(15,u+[0,2,1,3,2,4,3,5,4][i])];pluck(P,h+0.05+i*g,k+12>98?k:k+12,0.95);bell(P,h+0.05+i*g,k,0.35,0.42);}
      e=h+0.05+(5+n)*g+0.05;[[0,5],[0.15,5],[0.3,6]].forEach(function(x,j){k=S[Math.min(15,u+x[1]+1)];pluck(P,e+x[0],k,1);bell(P,e+x[0],k,j===2?1.5:0.4,0.75);if(n>1)horn(P,e+x[0],k>84?k-12:k,j===2?0.5:0.1,0.35+n*0.1);});
      bass(P,h,50,0.25,0.7);bass(P,e+0.3,50,0.5,0.8);chord(P,e+0.3,n>2?[62,66,69,74]:D,0,0.55+n*0.12,0.7+n*0.12,{open:1500+n*300,choir:n>2?0.25*(n-1):0});if(n>1)boom(P,e+0.3,0.25+n*0.12);
      coins(P,e+0.32,4+n*3,0.4+n*0.06);shimmer(P,e+0.4,2+n*2,0.065,0.16+n*0.02,86);},
    /* the lid flies open */
    open:function(P,t,o){var r=o.r|0;boom(P,t,[0.4,0.45,0.6,0.7,0.95,1.15][r]);knock(P,t,0.9,0.8);clink(P,t,0.9,1180);whoosh(P,t,0.3+r*0.05,700,2600,0.4+r*0.09);coins(P,t+0.12,5+r*2,0.42);},
    chest:function(P,t,o){DEF.tension(P,t,o);DEF.open(P,t+o.B/1000,o);DEF.motif(P,t+o.B/1000,o);},
    land:function(P,t,o){boom(P,t,0.4);knock(P,t,0.7,0.8);knock(P,t+0.09,0.3,1);if(o.metal)clink(P,t+0.01,0.5,1100);},
    /* o.at = the moment the new number lands: the long note */
    level:function(P,t,o){var L=(o.at||1550)/1000,s=t+L-1.5*BEAT;if(L>1)whoosh(P,t+0.1,L-0.6,300,1500,0.22);pad(P,Math.max(t+0.02,s-0.35),[57,62,64],1.5*BEAT+0.3,0.55,1100);
      lead(P,s,LEVEL,0.95,{bell:0.8,horn:0.7,oct:0.12,last:1});bass(P,s,57,0.5,0.55);boom(P,t+L,0.6);chord(P,t+L,[62,66,69,74],50,1.1,1.1,{open:2200});[78,81].forEach(function(m){bell(P,t+L+0.02,m,2,0.35);});shimmer(P,t+L+0.3,5,0.07,0.22,90);},
    theme:function(P,t,o){var B=BEAT,H=[[0,1.4,[62,66,69],50],[1.5,1.4,[59,62,66,71],59],[3,1.4,[57,61,64,69],57],[4.5,1.4,[57,61,66,69],54],[6,1.4,[59,62,67,71],55],[7.5,1.4,[57,62,66,69],54],[9,1.9,[57,62,64,69],57],[11,1.9,[59,62,66,67,74],55],[13,0.45,[57,61,64,69],57]];
      lead(P,t,THEME,0.95,{bell:0.7,horn:0.8,oct:0.13,low:0.32,last:1.2});H.forEach(function(h,i){chord(P,t+h[0]*B,h[2],h[3],h[1]*B,0.85+i*0.04,{open:1500+i*120,choir:i<2?0.25:0.3+i*0.05});});
      [0,3,6,9,11].forEach(function(b,i){boom(P,t+b*B,i===4?0.7:0.4);});for(var i=0;i<9;i++)boom(P,t+(11.9+i*0.17)*B,0.1+i*0.035);whoosh(P,t+11.6*B,1.8*B,400,2600,0.5);
      var e=t+13.5*B;boom(P,e,1.15);chord(P,e,[62,66,69,74,78],50,1.25,1.35,{open:2600,choir:0.9});[74,78,81,86].forEach(function(m,i){bell(P,e+i*0.035,m,1.9,0.36);});shimmer(P,e+0.25,9,0.09,0.2,86);},
    finale:function(P,t,o){DEF.tension(P,t,o);DEF.open(P,t+o.B/1000,o);DEF.theme(P,t+o.B/1000,o);},
    /* a habit ticked off: one soft wooden note, the first of the motif */
    tick:function(P,t){pluck(P,t,81,0.3);knock(P,t,0.07,1.2);},
    /* the rest timer of a workout: beep beep */
    beep:function(P,t){[0,0.24].forEach(function(d){osc(P,'sine',1175,t+d,t+d+0.16,amp(P,t+d,0.005,0.5,0.1,0.012));osc(P,'sine',2350,t+d,t+d+0.16,amp(P,t+d,0.005,0.15,0.1,0.012));});}};
  /* ---- the arena. v = a number that differs per blow: 4 ways to hit times 7 pitches, so no two rounds in a row sound the same ---- */
  var PV=[1,1.13,0.89,1.06,0.82,1.2,0.95],pv=function(v){return PV[(v|0)%7];},VB={0:[0.33,7.5],1:[0.36,8.5],2:[0.36,10.5]};
  var VICTORY=[CORE.concat(ANSWER.slice(0,3),[[4.5,1.3,86],[6,0.5,81],[6.5,0.75,86],[7.25,0.25,83],[7.5,4,90]]),CORE.concat(ANSWER.slice(0,3),[[4.5,1.3,86],[6,0.5,81],[6.5,0.75,86],[7.25,0.25,83],[7.5,0.9,88],[8.5,4,90]]),
    CORE.concat(ANSWER.slice(0,3),[[4.5,1.3,86],[6,0.5,79],[6.5,0.75,83],[7.25,0.25,81],[7.5,1.3,85],[9,0.5,81],[9.5,0.75,86],[10.25,0.25,83],[10.5,4,90]])],DEFEAT=[[0,0.5,69],[0.5,0.75,74],[1.25,0.25,71],[1.5,1.5,76]];
  Object.assign(DEF,{
    fhit:function(P,t,o){var v=o.v|0,p=pv(v),k=v%4;whoosh(P,t-0.03>P.ctx.currentTime?t-0.03:t,0.07,900*p,2600*p,0.3);if(k===0){thump(P,t,0.75,150*p);steel(P,t,0.55,640*p,0.05);}else if(k===1){knock(P,t,0.95,0.85*p);thump(P,t,0.6,170*p);}else if(k===2){thump(P,t,0.34,180*p);steel(P,t,0.24,860*p,0.03);thump(P,t+0.075,0.42,140*p);knock(P,t+0.075,0.32,p);}else{steel(P,t,0.75,500*p,0.075);thump(P,t,0.7,125*p);}},
    fcrit:function(P,t,o){var p=pv(o.v);whoosh(P,t,0.1,700,2900,0.6);thump(P,t,1.3,120*p);boom(P,t,0.55);steel(P,t,1.1,560*p,0.13);knock(P,t,0.7,0.8);bell(P,t+0.012,71,0.35,0.35);bell(P,t+0.08,78,0.8,0.6);},
    fhurt:function(P,t,o){var p=pv(o.v);thump(P,t,o.crit?0.8:0.8,98*p);knock(P,t,o.crit?0.5:0.4,0.55*p);if(o.crit){growl(P,t,0.22,150*p,95*p,0.35);boom(P,t+0.02,0.22);}},
    fmiss:function(P,t,o){var p=pv(o.v);whoosh(P,t,0.15,2300*p,600*p,0.7);whoosh(P,t+0.06,0.1,1100*p,1900*p,0.25);},
    fblock:function(P,t,o){var p=pv(o.v);steel(P,t,0.8,980*p,0.045);steel(P,t+0.006,0.5,730*p,0.06);knock(P,t,0.6,1.25);},
    frage:function(P,t){boom(P,t,0.7);growl(P,t+0.02,0.75,96,190,1.1);creak(P,t+0.1,0.4,170,260,0.25);thump(P,t+0.42,0.6,90);},
    fphase:function(P,t){boom(P,t,0.7);whoosh(P,t,0.5,400,2200,0.5);growl(P,t+0.1,0.5,170,110,0.7);[69,64,57].forEach(function(m,i){bell(P,t+0.06+i*0.11,m+12,0.6,0.35);});},
    /* the companion: a yelp as it jumps, a light tap o.at ms later when it lands */
    fpet:function(P,t,o){var p=pv(o.v),h=t+(o.at||0)/1000;if(o.vox==='bird'){chirp(P,t,0.6,1050*p,1650*p,0.055);chirp(P,t+0.075,0.7,1250*p,1950*p,0.06);}else if(o.vox==='big')growl(P,t,0.15,170*p,250*p,0.55);else{chirp(P,t,0.75,420*p,690*p,0.05,'sawtooth');chirp(P,t+0.055,0.5,680*p,480*p,0.06,'sawtooth');}
      knock(P,h,0.45,1.5*p);thump(P,h,0.4,240*p);pluck(P,h,[81,83,86,78][(o.v|0)%4],0.5);},
    /* the boss takes a breath before a heavy blow */
    froar:function(P,t,o){var p=pv(o.v);growl(P,t,o.long?0.75:0.3,(o.long?84:120)*p,(o.long?170:200)*p,o.long?1:0.6);if(o.long){boom(P,t+0.05,0.5);growl(P,t+0.5,0.45,170*p,92*p,0.8);}},
    fdash:function(P,t,o){whoosh(P,t,0.12,500*pv(o.v),1500,0.35);},
    fslam:function(P,t,o){boom(P,t,0.9);thump(P,t,1,80*pv(o.v));knock(P,t+0.03,0.6,0.5);},
    fbolt:function(P,t,o){var p=pv(o.v);chirp(P,t,0.5,300*p,1100*p,0.16,'sawtooth');whoosh(P,t,0.2,600,2400,0.4);},
    fpotion:function(P,t){[[0,330,470],[0.09,390,560],[0.18,470,700]].forEach(function(x){chirp(P,t+x[0],0.7,x[1],x[2],0.06,'sine');});[74,78,81].forEach(function(m,i){bell(P,t+0.27+i*0.06,m,0.8,0.4);});},
    /* THE KILL: the last blow, cut off dead; nothing; it cracks; o.B ms later it breaks apart */
    kill:function(P,t,o){var big=o.big|0,B=(o.B||900)/1000,f=(o.freeze||240)/1000,b=P.bus,x=P.ctx.createGain(),i,n=7+big*2;x.gain.setValueAtTime(1,Math.max(0,t));x.gain.setValueAtTime(1,Math.max(0,t+0.11));x.gain.linearRampToValueAtTime(0,Math.max(0.01,t+0.15));x.connect(P.dry);P.bus=x;if(B>0.3){DEF.fcrit(P,t,{v:0});P.bus=b;
        x=P.ctx.createGain();x.gain.setValueAtTime(1,Math.max(0,t+f));x.gain.setValueAtTime(1,Math.max(0,t+B-0.09));x.gain.linearRampToValueAtTime(0,Math.max(0.01,t+B-0.06));x.connect(P.dry);P.bus=x;
        for(i=0;i<n;i++){var k=i/(n-1),at=t+f+(B-0.12-f)*(1-Math.pow(1-k,1.6));knock(P,at,0.35+0.5*k,1.5-0.5*k);clink(P,at+0.008,0.5+0.5*k,1300+((i*7)%5)*170);}growl(P,t+f,B-f,120,150,0.35+big*0.2);whoosh(P,t+f+0.1,(B-f)*1.3,500,2400,0.4);}
      P.bus=b;var h=t+B;boom(P,h,1.2+big*0.15);thump(P,h,1.2,95);knock(P,h,1,0.6);whoosh(P,h,0.45,2400,350,1);growl(P,h+0.02,0.6+big*0.25,150,62,0.7+big*0.25);boom(P,h+0.19,0.5);if(big)boom(P,h+0.42,0.45);
      for(i=0;i<13+big*4;i++)clink(P,h+0.09+i*0.055+((i*5)%3)*0.017,0.8*(1-i/(22+big*4)),1050+((i*733)%1150));},
    /* 4 to 6 s, a march on the motif: the brass walks up and stays up */
    victory:function(P,t,o){var g=o.big|0,N=VICTORY[g],b=VB[g][0],E=t+VB[g][1]*b,H=[[0,1.4,[62,66,69],50],[1.5,1.4,[59,62,66,71],59],[3,1.4,[57,61,64,69],57],[4.5,1.3,[62,66,69,74],50]].concat(g<2?[[6,1.4,[59,62,67,71],55]]:[[6,1.4,[59,62,67,71],55],[7.5,1.3,[57,61,64,69],57],[9,1.4,[59,62,67,71],55]],g===1?[[7.5,0.9,[57,61,64,69],57]]:[]);
      lead(P,t,N,1.05,{beat:b,horn:1,bell:0.5,low:g?0.5:0.3,oct:g?0.12:0.06,last:1.1});H.forEach(function(h){chord(P,t+h[0]*b,h[2],h[3],h[1]*b*0.9,g?1:0.8,{open:1700+g*300,choir:g>1?0.5:g?0.2:0});});
      for(var i=0,m=VB[g][1];i<m-0.6;i+=1.5){thump(P,t+i*b,0.55+g*0.12,98);thump(P,t+(i+1)*b,0.3,130);thump(P,t+(i+1.25)*b,0.35,130);if(g)boom(P,t+i*b,0.3);}for(i=0;i<6;i++)thump(P,E-(6-i)*0.055,0.18+i*0.07,110);whoosh(P,E-0.5,0.55,500,2500,0.4);
      boom(P,E,0.9+g*0.12);chord(P,E,[62,66,69,74,78],50,g?1.35:1.05,1.3,{open:2600,choir:[0.25,0.6,1][g]});[74,78,81].forEach(function(m,i){bell(P,E+i*0.03,m,2,0.4);});shimmer(P,E+0.22,g?9:6,0.075,0.2,86);},
    /* not a sad one: the motif asks a question and leaves the door open */
    defeat:function(P,t){lead(P,t,DEFEAT,0.62,{pluck:0.7,bell:0.6,horn:0.22,last:0.8});pad(P,t,[57,62,69],0.55,0.5,1000);pad(P,t+1.5*BEAT,[55,62,69],1.1,0.6,1100);bell(P,t+3.1*BEAT,81,1.2,0.22);}});
  /* ---- the recorded set ---- */
  var SM={buf:{},ok:false,p:null,cut:0,n:{}},MANY={blade:3,heavy:2,hit:4,smash:3,arrow:2,burst:2,fist:2,crit:2,loose:2,cast:2,block:3,hurt:3,roar:2,growl:2,slam:2,claw:2,pet:3,crack:3};
  function load(ctx){if(SM.p)return SM.p;SM.p=new Promise(function(ok,no){if(window.SFX_DATA)return ok();var e=document.createElement('script'),me=document.querySelector('script[src*="app-sound.js"]'),q=me&&/\?.*$/.exec(me.getAttribute('src'));e.src='sfx-data.js'+(q?q[0]:'');e.onload=ok;e.onerror=no;document.head.appendChild(e);})
    .then(function(){var c=ctx||make(),D=window.SFX_DATA;if(!c||!D)throw 0;return Promise.all(Object.keys(D).map(function(k){var s=atob(D[k]),u=new Uint8Array(s.length),i;for(i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Promise(function(r,x){var p=c.decodeAudioData(u.buffer,r,x);if(p&&p.catch)p.catch(x);}).then(function(b){SM.buf[k]=b;});}));})
    .then(function(){window.SFX_DATA=null;var d=SM.buf.hit0.getChannelData(0),i=0;while(i<d.length&&Math.abs(d[i])<0.05)i++;SM.cut=Math.max(0,i/SM.buf.hit0.sampleRate-0.0015);/* what the packing put in front */SM.ok=true;return true;}).catch(function(){SM.p=null;return false;});return SM.p;}
  /* plays one: name, loudness, speed. The same one never comes twice in a row, and no two are quite equally high */
  function smp(P,t,name,g,rate,to){var m=MANY[name],k=name,n=SM.n[name]=(SM.n[name]|0)+1;if(m)k=name+(n%m);var b=SM.buf[k];if(!b)return;var r=(rate||1)*(m?1+((n*7)%5-2)*0.017:1),now=P.ctx.currentTime,off=SM.cut,late=now-t,s,a;if(late>0.02){off+=late*r;t=now;}if(off>=b.duration-0.02)return;
    s=P.ctx.createBufferSource();s.buffer=b;s.playbackRate.value=r;a=P.ctx.createGain();if(late>0.02){a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+0.012);}else a.gain.value=g;s.connect(a);a.connect(to||P.fx);s.start(t,off);P.end=Math.max(P.end,t+(b.duration-off)/r);}
  /* w = how he fights: slash, back, smash, thrust, shoot, cast, fist */
  var HITS={smash:'smash',shoot:'arrow',cast:'burst',fist:'fist'},SW={blade:0.16,heavy:0.16};
  function blow(P,t,w,g,to){smp(P,t,HITS[w]||'hit',g,w==='thrust'?1.12:1,to);}
  var FX={
    fhit:function(P,t,o){blow(P,t,o.w,o.soft?0.78:1);},
    fcrit:function(P,t,o){blow(P,t,o.w,0.9);smp(P,t,'crit',1.25);},
    /* the swing: loudest o.at ms from now, right before the blow. Bow and staff: first the tension, then the release */
    fswing:function(P,t,o){var h=t+(o.at||160)/1000;if(o.w==='shoot'){smp(P,h-0.37,'draw',0.6);smp(P,h,'loose',0.66);}else if(o.w==='cast'){smp(P,h-0.59,'charge',0.6);smp(P,h,'cast',0.6);}else{if(o.big||o.w==='smash'||o.w==='fist')smp(P,h-0.17,'heavy',o.big?0.95:0.75);if(o.w!=='smash'&&o.w!=='fist')smp(P,h-0.17,'blade',o.big?0.95:0.8,o.w==='thrust'?1.15:o.w==='back'?1.07:1);}},
    fdash:function(P,t){smp(P,t,'run',0.5);},
    fmiss:function(P,t){smp(P,t-0.1,'heavy',0.7,1.2);smp(P,t-0.06,'blade',0.55,0.85);},
    fblock:function(P,t){smp(P,t,'block',0.9);},
    fguard:function(P,t){smp(P,t,'block',0.7,0.86);smp(P,t,'hurt',0.5,1.15);},
    fhurt:function(P,t,o){if(o.crit)smp(P,t,'hurtbig',0.95);smp(P,t,'hurt',o.crit?0.7:0.92);},
    ffall:function(P,t){smp(P,t,'fall',0.7);},
    frage:function(P,t,o){smp(P,t,'rage',0.62,o.p);smp(P,t,'slam',0.6);},
    froar:function(P,t,o){smp(P,t,o.long?'roar':'growl',o.long?0.6:0.5,o.p);},
    fphase:function(P,t,o){smp(P,t,'phase',0.8);smp(P,t+0.18,'roar',0.36,(o.p||1)*0.86);},
    fslam:function(P,t){smp(P,t,'slam',0.95);},
    flunge:function(P,t,o){smp(P,t+(o.at||240)/1000-0.24,'lunge',0.8);},
    fclaw:function(P,t){smp(P,t,'claw',0.75);},
    fbolt:function(P,t,o){var h=t+(o.at||170)/1000;smp(P,h-0.19,'bolt',0.55);smp(P,h,'burst',0.62,0.84);},
    fpet:function(P,t,o){var h=t+(o.at||0)/1000,k=o.vox==='big'?0.78:o.vox==='bird'?1.22:1;smp(P,h-0.17,'blade',0.3,1.3*k);smp(P,h,'pet',0.5,k);},
    fpotion:function(P,t){smp(P,t,'potion',0.75);},
    kill:function(P,t,o){var big=o.big|0,B=(o.B||900)/1000,f=(o.freeze||240)/1000,h=t+B,i,n=7+big*2,x;
      if(B>0.3){x=P.ctx.createGain();x.gain.setValueAtTime(1,Math.max(0,t+0.12));x.gain.linearRampToValueAtTime(0,Math.max(0.01,t+0.155));x.connect(P.fx);blow(P,t,o.w,0.9,x);smp(P,t,'crit',1.2,1,x);
        x=P.ctx.createGain();x.gain.setValueAtTime(1,Math.max(0,h-0.09));x.gain.linearRampToValueAtTime(0,Math.max(0.01,h-0.06));x.connect(P.fx);for(i=0;i<n;i++){var k=i/(n-1);smp(P,t+f+(B-0.12-f)*(1-Math.pow(1-k,1.6)),'crack',0.16+0.26*k,1.15-0.3*k,x);}var r=P.ctx.createGain(),q=B-f;r.gain.setValueAtTime(0,Math.max(0,t+f));r.gain.linearRampToValueAtTime(1,Math.max(0.01,t+f+0.08));r.connect(x);smp(P,h-0.06-0.96,'rise',0.5,1,r);}
      smp(P,h,big?'break1':'break0',1.5);smp(P,h+0.05,'roar',0.4,0.72);},
    victory:function(P,t,o){smp(P,t,'victory'+(o.big|0),0.55);},
    defeat:function(P,t){smp(P,t,'defeat',0.7);}};
  var GAIN={fhit:0.72,fcrit:0.52,fhurt:0.8,fmiss:1.2,fblock:1.15,frage:0.5,fphase:0.5,fpet:0.36,fpotion:0.42,froar:0.5,fdash:0.5,fslam:0.6,fbolt:0.4,kill:0.8,victory:0.8,defeat:0.6,motif:[0.54,0.61,0.68,0.76,0.86,0.96],level:0.76,finale:0.88,theme:0.88,lucky:[0.72,0.8,0.9,1],land:0.45,tick:0.6,beep:1};
  function gainOf(n,o){var g=GAIN[n==='chest'||n==='open'?'motif':n]||0.7;return typeof g==='number'?g:g[n==='lucky'?Math.max(1,Math.min(4,o.n|0))-1:o.r|0];}
  function schedule(ctx,name,o,t0){o=o||{};var P=player(ctx,gainOf(name,o),name==='beep'?0:name==='tick'||/^f[a-z]+$/.test(name)&&name!=='finale'?0.12:0.32+0.04*(o.r|0));P.t0=t0;var f=SM.ok&&FX[name]||DEF[name];if(f)f(P,t0,o);return P;}

  /* ---- live playing ---- */
  var A={ctx:null,sleep:0,live:[],n:0,hold:0};
  function on(){return typeof state!=='undefined'&&!!state&&state.snd!==false;}
  function ios(){return typeof isIos==='function'&&isIos();}
  /* iPhone: mix with other apps and stay quiet when the phone is on silent. Who wants sound on silent too can choose that, but Apple then pauses other music */
  function loud(){try{return localStorage.getItem('ql-loud')==='1';}catch(e){return false;}}
  function mode(){try{if(navigator.audioSession)navigator.audioSession.type=loud()?'playback':'ambient';}catch(e){}}
  function make(){if(A.ctx)return A.ctx;var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
    mode();
    try{A.ctx=new C({latencyHint:'interactive'});kit(A.ctx);}catch(e){A.ctx=null;}return A.ctx;}
  /* an iPhone only wakes the sound at a touch, so there it stays awake long enough for a whole fight */
  function rest(ms){if(ios())ms=Math.max(ms,45000,A.hold-Date.now()+3000);clearTimeout(A.sleep);A.sleep=setTimeout(function(){var c=A.ctx;if(c&&c.state==='running')try{c.suspend().then(null,function(){});}catch(e){}},ms);}
  /* wake the sound card a moment before it is needed, so the sound starts together with the picture */
  function warm(){if(!on()&&A.hold<Date.now()||document.hidden)return;var c=make();if(!c)return;if(!SM.p&&!A.lt)A.lt=setTimeout(function(){A.lt=0;load();},2500);try{if(c.state!=='running'){var p=c.resume();if(p&&p.then)p.then(null,function(){});}}catch(e){}if(!A.live.length)rest(4000);}
  /* o.t = performance.now() of the moment the animation started: a sound card that wakes up late joins in at the right place */
  function play(name,o){o=o||{};if(!on()&&name!=='beep'||document.hidden)return null;var c=make();if(!c)return null;var h={name:name,P:null,dead:false},at=o.t||performance.now();A.live.push(h);A.n++;clearTimeout(A.sleep);
    var go=function(){if(h.dead||h.P)return;if(c.state!=='running'){drop(h);return;}var gone=(performance.now()-at)/1000,lat=Math.min(0.08,c.outputLatency||c.baseLatency||0);if(gone>1.5&&name!=='finale'&&name!=='chest'){drop(h);return;}
        h.P=schedule(c,name,o,c.currentTime+Math.max(-gone-lat,-20)+(gone<0.01?0.012:0));h.pump=setInterval(function(){pump(h.P);if(!h.P.q.length){clearInterval(h.pump);h.to=setTimeout(function(){drop(h);},Math.max(0.1,h.P.end-c.currentTime)*1000+300);}},120);};
    if(c.state==='running')go();else{var p=null;try{p=c.resume();}catch(e){}if(p&&p.then)p.then(go,function(){drop(h);});setTimeout(function(){if(!h.P&&!h.dead)drop(h);},1600);}
    return h;}
  /* the rest timer of a workout, also when the game sounds are off: he set that timer himself. hold(when) comes with the tap that starts it and keeps an iPhone awake
     for it (0 = no longer). For the beeps themselves the page says "a short sound over music", and right after that it is an ordinary page again */
  function hold(at){A.hold=at||0;if(at)warm();}
  function beep(){A.hold=0;if(!make())return null;try{if(navigator.audioSession)navigator.audioSession.type='transient';}catch(e){}setTimeout(mode,1100);return play('beep');}
  function drop(h){h.dead=true;clearTimeout(h.to);clearInterval(h.pump);var i=A.live.indexOf(h);if(i>=0)A.live.splice(i,1);if(h.P)try{h.P.fade.forEach(function(g){g.disconnect();});}catch(e){}if(!A.live.length)rest(1200);}
  function stop(h,ms){if(!h||h.dead)return;if(!h.P){drop(h);return;}var t=A.ctx.currentTime,d=(ms||90)/1000;clearInterval(h.pump);h.P.q=[];h.P.fade.forEach(function(n){var g=n.gain;try{g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(0,t+d);}catch(e){}});clearTimeout(h.to);h.to=setTimeout(function(){drop(h);},d*1000+60);}
  function stopAll(ms){A.live.slice().forEach(function(h){stop(h,ms);});}
  document.addEventListener('visibilitychange',function(){if(document.hidden){A.live.slice().forEach(drop);if(A.ctx&&A.ctx.state==='running')try{A.ctx.suspend().then(null,function(){});}catch(e){}}});
  /* the browser only allows sound after a touch: the first one wakes it, once. An iPhone also puts it to sleep by itself (a call, another app),
     so there every touch looks whether it is awake. Does it stay asleep after a touch, then the next one starts a fresh one */
  function touch(){if(!on()&&A.hold<Date.now())return;if(!A.ctx)return warm();if(!ios()||A.ctx.state==='running')return;
    if(A.bad){A.bad=0;var o=A.ctx;A.live.slice().forEach(drop);A.ctx=null;try{o.close().then(null,function(){});}catch(e){}}
    warm();var c=A.ctx;if(!c)return;try{var s=c.createBufferSource();s.buffer=c.createBuffer(1,1,22050);s.connect(c.destination);s.start(0);}catch(e){}
    clearTimeout(A.chk);A.chk=setTimeout(function(){if(A.ctx===c&&!document.hidden)A.bad=c.state==='running'?0:1;},700);}
  ['pointerup','touchend','click','keydown'].forEach(function(n){document.addEventListener(n,touch,true);});
  /* Settings */
  function card(){return setRow('Sounds','Chests, fights, level-ups and finished quests. Other music keeps playing.','<button class="jsw" role="switch" data-act="snd" aria-checked="'+on()+'" aria-label="Sounds"><i></i></button>')+
    (on()&&ios()&&navigator.audioSession?setRow('Sound on silent too','Your iPhone mutes Herobit when it is on silent. Turn this on to hear it anyway. It pauses other music.','<button class="jsw" role="switch" data-act="snd-loud" aria-checked="'+loud()+'" aria-label="Sound on silent too"><i></i></button>'):'');}
  document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-act="snd-loud"]'):null;if(!b||!state)return;try{localStorage.setItem('ql-loud',loud()?'0':'1');}catch(x){}mode();render();play('motif',{r:0});});
  document.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('[data-act="snd"]'):null;if(!b||!state)return;state.snd=!on();if(!on())stopAll(40);commit();if(on())play('motif',{r:0});var n=document.querySelector('[data-act="snd"]');if(n)n.focus({preventScroll:true});});
  return {on:on,load:load,play:play,stop:stop,stopAll:stopAll,warm:warm,hold:hold,beep:beep,card:card,VICTORY:VICTORY,VB:VB,DEFEAT:DEFEAT,schedule:schedule,pump:pump,BEAT:BEAT,CORE:CORE,ANSWER:ANSWER,LEVEL:LEVEL,THEME:THEME,THEME_END:THEME_END,A:A};})();
