/* What only a whole set has: one living thing of light that keeps the hero company. spirit(boss) -> {add:[Object3D],tick(t)} or null.
   Quiet Feed has its stag on the amulet (mythic/m_hydra.js), so it is not in here. Every animal looks along +x and goes round him; round() steers it. */
import {THREE,geo,group,PI,lit,halo,live,pipe,cut,gem,lerp,sat} from './_kit.js';
import {still} from '../fx.js';import {planet} from './cosmos.js';
const T=(c,P,o={})=>lit(pipe(P,{n:5,...o}),c[0],c[1],{spark:c[0]==='#0b080d'?0:.3});
const node=(...k)=>{const l=live(k);l.o.userData.aura=true;return l.o;};
const round=(o,t,{r=1.15,y=1,w=.3,p=0,sq=.85,bank=0,bob=0})=>{const a=p+t*w,d=w<0?-1:1;o.position.set(Math.sin(a)*r,y+bob*Math.sin(t*1.7+p),Math.cos(a)*r*sq);o.rotation.order='YXZ';o.rotation.set(bank*d,a+(d>0?0:PI),0);};
/* flat sheet from points in the xz plane, lying; both sides show */
const sheet=(c,P,y=0)=>{const v=[];for(let i=1;i<P.length-1;i++)[0,i,i+1].forEach(k=>v.push(P[k][0],y+(P[k][2]||0),P[k][1]));const w=[];for(let i=0;i<v.length;i+=9)w.push(...v.slice(i,i+9),...v.slice(i,i+3),...v.slice(i+6,i+9),...v.slice(i+3,i+6));return lit(geo(w),c[0],c[1],{spark:.4});};
const S={
/* the firebird that flies its rounds, long feathers behind it */
snooze(){const c=['#e0480e','#ffc04a'],g=new THREE.Group(),body=node(T(c,[[-.20,0,0,.02],[-.06,0,0,.065],[.08,.02,0,.070],[.17,.07,0,.042],[.22,.10,0,.036],[.31,.09,0,0]]),T(c,[[.17,.12,0,.016],[.10,.20,0,.010],[.03,.22,0,0]]),...[-1,0,1].map(k=>T(c,[[-.16,0,k*.02,.030],[-.40,-.03-.03*Math.abs(k),k*.10,.026],[-.66,.02-.05*Math.abs(k),k*.17,.020],[-.80,.07,k*.15,0]])),halo(.42,'#ff9a3c',.40)),
    wing=d=>node(sheet(c,[[.13,0],[.16,d*.24,.03],[.02,d*.60,.06],[-.08,d*.52,.03],[-.10,d*.40,.02],[-.18,d*.34,.01],[-.16,d*.22,0],[-.20,d*.14,0],[-.12,0]])),A=wing(1),B=wing(-1);g.add(body,A,B);
  return {add:[g],tick(t){round(g,t,{r:1.18,y:2.05,w:.55,p:.9,bank:.28,bob:.16});const f=Math.sin(t*5.2)*.55*(.55+.45*Math.sin(t*.9))-.12;A.rotation.x=f;B.rotation.x=-f;}};},
/* three balls of dragon fire that chase each other, flames torn off behind them */
drake(){const L=[0,1,2].map(i=>node(...Array.from({length:9},(_,k)=>{const a=-k*.135-(k?.02:0),r=1.18+.03*Math.sin(k*2.2+i),R=[.100,.088,.078,.066,.055,.045,.034,.025,.016][k];return lit(gem(R,1.25+k*.14),k<1?'#ff9a20':k<4?'#f04a0c':'#b81a08',k<1?'#fff0a8':k<4?'#ffb03a':'#ff5a1c',{at:[Math.sin(a)*r,.05*Math.sin(k*1.9+i)*(k>0),Math.cos(a)*r],rot:[k*.9,k*1.3,PI/2-.3*(k%2)]});}),halo(.40,'#ff5a1c',.75,[0,0,1.22])));
  return {add:L,tick(t){L.forEach((o,i)=>{o.position.y=.75+i*.72+.12*Math.sin(t*1.1+i*2);o.rotation.set(.16*Math.sin(i*2.1+.6),t*(1.0-.12*i)+i*2.1+.5,.14*Math.cos(i*2.6));});}};},
/* stones with signs in them: they rise out of the ground and carry themselves */
golem(){const L=Array.from({length:6},(_,i)=>{const s=.8+.35*((i*5)%3)/2,P=[[-.09,-.16],[.07,-.19],[.12,-.02],[.08,.17],[-.05,.20],[-.12,.05]].map(([x,y])=>[x*s,y*s]);
    return node(lit(cut(P,.12,0),'#2f3a46','#8394a0'),lit(cut([[0,.10],[.035,.03],[.012,-.0],[.04,-.10],[-.03,-.03],[-.012,.01]].map(([x,y])=>[x*s*1.2,y*s*1.2]),.130,0),i%2?'#ff7a18':'#18b4c8',i%2?'#ffc060':'#7af4ff'),halo(.24*s,i%2?'#ff9430':'#4fe6ee',.45,[0,0,.05]),lit(gem(.045*s,1.7),'#35c4d6','#eaffff',{at:[.10*s,.16*s,0],rot:[0,0,-.5]}));});
  return {add:L,tick(t){L.forEach((o,i)=>{const a=t*.28+i/6*2*PI,u=.5+.5*Math.sin(t*.5+i*1.9);o.position.set(Math.sin(a)*1.26,.35+i%3*.72+.32*u,Math.cos(a)*1.08);o.rotation.set(.12*Math.sin(t*.8+i),a,.25*Math.sin(t*.6+i*2));});}};},
/* a black wolf at his side, embers in its mane; now and then three cuts go through the air */
wraith(){const c=['#0b080d','#2a1820'],h=['#c41c10','#ff8a3a'],g=new THREE.Group(),b=node(
      T(c,[[-.42,.50,0,.05],[-.34,.52,0,.120],[-.10,.49,0,.105],[.10,.50,0,.155],[.26,.55,0,.165],[.40,.62,0,.120],[.48,.66,0,.10]]),
      T(c,[[.40,.67,0,.10],[.52,.69,0,.112],[.61,.67,0,.082],[.70,.63,0,.052],[.80,.61,0,.040],[.84,.60,0,.012]]),T(c,[[.58,.60,0,.040],[.70,.565,0,.026],[.77,.57,0,0]]),
      ...[1,-1].flatMap(d=>[T(c,[[.47,.75,d*.065,.052],[.44,.86,d*.085,.032],[.425,.95,d*.088,0]]),lit(gem(.020,1),'#ffb040','#fff6d0',{at:[.615,.700,d*.062],scale:[1.7,.75,1]}),T(c,[[.44,.60,d*.08,.07],[.38,.50,d*.12,.045],[.33,.40,d*.12,0]])]),
      ...[[.44,.76,.16],[.32,.70,.19],[.18,.64,.18],[.02,.59,.15],[-.14,.58,.11]].flatMap(([x,y,l])=>[0,1,-1].map(d=>T(h,[[x,y-.05,d*.055,.044],[x-l*.6,y+.035,d*.075,.028],[x-l*1.35,y+.03,d*.085,0]],{n:4}))),
      T(c,[[-.40,.53,0,.05],[-.54,.44,0,.090],[-.70,.33,0,.110],[-.84,.26,0,.070]]),T(h,[[-.80,.28,0,.066],[-.92,.24,0,.040],[-1.04,.25,0,0]]),halo(.70,'#ff3a20',.22,[.05,.45,-.05])),
    leg=(x,z,f)=>{const o=node(T(c,f?[[0,.04,0,.080],[-.02,-.16,0,.046],[.0,-.32,0,.034],[.04,-.455,0,.040],[.10,-.465,0,0]]:[[0,.03,0,.100],[.06,-.14,0,.056],[-.06,-.27,0,.034],[-.02,-.445,0,.036],[.06,-.465,0,0]]));o.position.set(x,.47,z);return o;},Q=[leg(.20,.09,1),leg(.18,-.09,1),leg(-.32,.08,0),leg(-.34,-.08,0)];g.add(b,...Q);g.scale.setScalar(.88);
  const X=[[.5,1.75,.62],[-.45,1.9,-.5],[.15,1.45,.9]].map(([x,y,r],i)=>{const v=[],n=14,A=k=>{const u=k/n,a=lerp(-1.25,1.25,u),w=.13*Math.sin(u*PI),R=1.25;return [[Math.sin(a)*R,-.35*u+.2,Math.cos(a)*R],[Math.sin(a)*(R-w*.3),-.35*u+.2-w,Math.cos(a)*(R-w*.3)]];};for(let k=0;k<n;k++){const [p,q]=A(k),[r1,s]=A(k+1);v.push(...p,...q,...s,...p,...s,...r1,...p,...s,...q,...p,...r1,...s);}const o=node(lit(geo(v),'#ff3a1c','#fff4d8',{spark:.5}));o.position.set(0,y,0);o.userData.z=r;return o;});
  return {add:[g,...X],tick(t){round(g,t,{r:.98,y:.02,w:.17,p:.75});b.position.y=.015*Math.sin(t*4.6);b.rotation.z=.02*Math.sin(t*2.3);Q.forEach((l,i)=>{l.rotation.z=.34*Math.sin(t*2.3+[0,PI,PI*.85,PI*1.85][i]);});
    X.forEach((o,i)=>{const s=((t+4.2)%6.5)-i*.20,k=s/.42;o.visible=k>0&&k<1;if(o.visible){o.rotation.set(o.userData.z*.6,(i%2?-1:1)*(k*2.6-1.3),o.userData.z);o.scale.set(1,1.5*Math.sin(k*PI)+.05,1);}});}};},
/* butterflies made of kind words */
critic(){const L=Array.from({length:5},(_,i)=>{const c=i%3===1?['#f08a1e','#ffd87a']:['#e84a80','#ffb4cc'],w=d=>[sheet(c,[[.02,0],[.10,d*.09,.0],[.13,d*.20,.0],[.05,d*.22,.0],[-.01,d*.11,.0]]),sheet(c,[[-.01,0],[-.02,d*.12,.0],[-.09,d*.16,.0],[-.13,d*.08,.0],[-.06,d*.015,.0]])];
    const A=node(...w(1)),B=node(...w(-1)),g=new THREE.Group();g.add(node(T(['#a8325a','#ffd6e4'],[[-.08,0,0,.006],[0,0,0,.014],[.07,.01,0,.010],[.12,.05,0,0]]),halo(.17,c[0],.45)),A,B);g.scale.setScalar(1.55+.35*(i%2));return {g,A,B};});
  return {add:L.map(l=>l.g),tick(t){L.forEach(({g,A,B},i)=>{round(g,t+.35*Math.sin(t*.7+i*2),{r:1.02+.22*Math.sin(i*2.3+t*.3),y:.75+.36*i,w:(i%2?-1:1)*(.24+.05*(i%3)),p:i*1.9+.6,bob:.20});g.rotation.z=.35;const f=.25+.85*Math.abs(Math.sin(t*5.5+i*1.7));A.rotation.x=-f;B.rotation.x=f;});}};},
/* the ground flowers round his feet, one after the other */
behemoth(){const L=Array.from({length:6},(_,i)=>{const c=[['#ff9a2e','#fff3c0'],['#ffffff','#fffbe6'],['#ff6a8a','#ffe6ec']][i%3],h=.24+.12*((i*7)%4)/3,q=[lit(pipe([[0,0,0,.014],[.03,h*.5,0,.011],[0,h,0,.009]],{n:4}),'#3f8a2c','#b6ee6a')];
    [1,-1].forEach(d=>q.push(sheet(['#3f8a2c','#b6ee6a'],[[0,0],[d*.07,.03,.05],[d*.16,.0,.06],[d*.07,-.03,.05]],h*.30)));for(let k=0;k<5;k++){const a=k/5*2*PI,s=Math.sin(a),b=Math.cos(a),e=.125;q.push(sheet(c,[[0,0],[s*e*.6-b*.036,b*e*.6+s*.036,.035],[s*e,b*e,.045],[s*e*.6+b*.036,b*e*.6-s*.036,.035]],h));}
    q.push(lit(gem(.030,1),'#ffb020','#fffbe0',{at:[0,h+.02,0]}));const o=node(...q),a=i/6*2*PI+.25*Math.sin(i*3);o.position.set(Math.sin(a)*(1.02+.16*(i%2)),.02,Math.cos(a)*(.98+.14*(i%2)));o.rotation.y=i;return o;});
  return {add:L,tick(t){L.forEach((o,i)=>{const u=((t*.10+i/6)%1+1)%1,k=sat(u*7)*sat((1-u)*9),e=k*k*(3-2*k);o.scale.set(.25+.95*e,.05+1.15*e,.25+.95*e);o.rotation.z=.10*Math.sin(t*1.3+i);o.rotation.x=.35;});}};},
/* a small whale of light that swims round him */
sunk(){const c=['#0f5cb8','#5ad0f8'],g=new THREE.Group(),b=node(T(c,[[.46,.0,0,.03],[.40,.0,0,.12],[.26,.02,0,.175],[.06,.03,0,.180],[-.14,.03,0,.130],[-.32,.04,0,.070],[-.44,.05,0,.036]],{n:7}),T(['#6ac8ec','#e6fbff'],[[.43,-.06,0,.04],[.28,-.10,0,.125],[.08,-.09,0,.120],[-.08,-.05,0,0]],{n:6}),...[1,-1].flatMap(d=>[sheet(c,[[.18,d*.12],[.10,d*.36,-.10],[-.03,d*.44,-.14],[.02,d*.12]],-.05),lit(gem(.016,1.1),'#ffffff','#ffffff',{at:[.36,.0,d*.128]})]),halo(.55,'#38b4ff',.30)),
    tail=node(T(c,[[.02,0,0,.036],[-.12,.0,0,.022]]),...[1,-1].map(d=>sheet(c,[[-.08,0],[-.20,d*.12,.01],[-.28,d*.27,.03],[-.24,d*.10,.01],[-.18,0]])));tail.position.set(-.44,.05,0);g.add(b,tail);
  return {add:[g],tick(t){round(g,t,{r:1.26,y:1.75,w:-.26,p:2.2,bob:.22,bank:.12});g.rotation.z=.14*Math.cos(t*1.7+2.2);tail.rotation.z=.42*Math.sin(t*2.1);b.rotation.z=.05*Math.sin(t*2.1-.8);}};},
/* a small solar system: five worlds on their own tilted paths, and a comet that cuts across */
oldself(){const D=[['lava',.055,.98,.55,1.35,.18],['ice',.075,1.12,.40,1.0,-.14],['earth',.085,1.26,.30,1.62,.10],['violet',.100,1.38,.22,.70,-.20],['moon',.045,.90,.80,2.02,.24]],L=[];
  D.forEach(([k,R,r,w,y,z],i)=>{const n=30,path=new THREE.Group(),v=[];for(let q=0;q<n;q++){const a=q/n*2*PI,b=(q+.72)/n*2*PI,p=(t,e)=>[Math.sin(t)*(r+e),0,Math.cos(t)*(r+e)];v.push(...p(a,-.004),...p(b,-.004),...p(b,.004),...p(a,-.004),...p(b,.004),...p(a,.004),...p(a,-.004),...p(b,.004),...p(b,-.004),...p(a,-.004),...p(a,.004),...p(b,.004));}
    const pl=node(planet(R,k,{d:1,seed:i+2,ring:k==='violet'?['#c9a8ff','#8a5cff']:null,air:{lava:'#ff6a24',ice:'#8fd8ff',earth:'#7ab4ff',violet:'#a07aff'}[k]}));path.add(node(lit(geo(v),'#5a48a8','#8a78e0')),pl);path.position.y=y;path.rotation.set(z,0,z*.8);L.push({path,pl,r,w,i});});
  const c=node(T(['#ffb04a','#fffaf0'],[[.05,0,0,0],[0,0,0,.034],[-.16,.0,0,.020],[-.44,.0,0,.010],[-.85,0,0,0]]),halo(.18,'#ffd08a',.8));
  return {add:[...L.map(l=>l.path),c],tick(t){L.forEach(({pl,r,w,i})=>{const a=t*w+i*1.9+.5;pl.position.set(Math.sin(a)*r,0,Math.cos(a)*r);pl.rotation.y=t*.5;});round(c,t,{r:1.30,y:1.5+.5*Math.sin(t*.5),w:-.9,p:2.0,bank:.2});}};}
};
export function spirit(b){if(!S[b])return null;const s=S[b](),calm=still(),go=s.tick;s.tick=t=>go(calm?1.2:t);s.add.forEach(o=>{o.userData.aura=true;o.userData.live=true;});s.tick(0);return s;}
