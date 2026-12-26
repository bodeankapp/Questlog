/* VIEWER: the 3D hero. VIEWER.create(host,{theme}) -> {set, resetView, setAutoRotate, setAzimuth, pause, resume, snapshot, destroy}
   set({tier, equipped:{slot:{kind,rarity,name,seed}|null}, companion, colors:{accent,cloth,cloth2,metal}, theme, world})
   The camera never moves: hero and companion stand on a turntable. opts.onView({u,x,y}) tells the app how big one unit is (in pixels) and where the
   feet stand in the host, so it can lay the picture of the world (worlds/, ../bg/w-<id>.webp) exactly under them. */
import {THREE,C,group,bake,unify,free,dropMats,hash} from './kit.js';
import {rig,body} from './body.js';
import {figure,fit as reshape} from './figure.js';
import {dropFx} from './fx.js';import {aura} from './aura.js';export {fx,TYPES as FX} from './fx.js';
export {BUILDS,SKINS} from './figure.js';
import * as helm from './parts/helm.js';import * as chest from './parts/chest.js';import * as legs from './parts/legs.js';import * as boots from './parts/boots.js';
import * as weapon from './parts/weapon.js';import * as trinket from './parts/trinket.js';import * as pets from './parts/pets.js';import * as ground from './parts/ground.js';
import {rig as lightRig,fit,project,shadow,PIC,CAM} from './worlds/light.js';import {WORLDS} from './worlds/index.js';
export {PIC,WORLDS};export const place=(w,h,pet)=>fit(w,h,pet);
import {pose as strike,trail as ribbon,gauge,low,MOVES,STYLE,HIT} from './act.js';export {MOVES,STYLE,HIT};
import {MYTH} from './mythic/index.js';import {SETS} from './sets/index.js';
export const PARTS={helm,chest,legs,boots,weapon,trinket};
export const SLOTS=['chest','legs','boots','helm','weapon','trinket'],RAR=['common','uncommon','rare','ultra','legendary','mythic'];
let ok=null;
export function supported(){if(ok!==null)return ok;try{const c=document.createElement('canvas'),g=c.getContext('webgl2');ok=!!g;const e=g&&g.getExtension('WEBGL_lose_context');if(e)e.loseContext();}catch(e){ok=false;}return ok;}
/* One design per slot, kind and rarity: the one in its picture (icons3d/<slot>-<kind>-<r>.webp, drawn by dev/icons-page.js through this same function).
   The item's own name and seed only count for pieces with their own model and picture (mythics and sets), or the hero would hold another sword than the tile shows. */
export function norm(slot,e){if(!e)return null;if(typeof e==='string')e={rarity:e};const own=!!(MYTH[e.id]||SETS[e.id]);const r=typeof e.rarity==='number'?e.rarity:Math.max(0,RAR.indexOf(e.rarity));return {slot,kind:e.kind||'',r,name:own?e.name||'':e.kind||'',id:e.id||'',seed:hash(own?e.seed||e.name||slot+r:e.kind||slot+r)};}
/* builds the whole character. Returns {root, joints, ticks} */
export function character(cfg){C.skin=(cfg.look&&cfg.look.skin)||'#d19a6b';const colors=cfg.colors||{},look=cfg.look||{},fig=figure(look),J=rig(fig),grip={},hide={},ticks=[],eq={};let glove='';SLOTS.forEach(s=>{eq[s]=norm(s,(cfg.equipped||{})[s]);});
  SLOTS.forEach(s=>{const e=eq[s];if(!e)return;let p=null;try{p=(MYTH[e.id]||SETS[e.id]||PARTS[s]).build({...e,/* the picture has no player colours either */colors:MYTH[e.id]||SETS[e.id]?colors:{},eq,tier:cfg.tier|0,female:fig.female});}catch(x){console.warn('part',s,e.kind,x&&x.message);}if(!p)return;(p.hide||[]).forEach(h=>{hide[h]=1;});(p.grips||[]).forEach(h=>{grip[h]=1;});if(p.glove)glove=p.glove;
    Object.keys(p.add||{}).forEach(a=>{if(J[a])[].concat(p.add[a]).forEach(m=>{if(m){m.userData.part=1;J[a].add(m);}});});if(p.tick)ticks.push(p.tick);if(p.pose)p.pose(J,fig);});
  /* the hero always wears something on the head: without a helm he gets the starter hood */
  if(!eq.helm&&helm.starterHood){try{const p=helm.starterHood(colors,eq,fig.female),a=p&&p.add||{head:p};((p&&p.hide)||[]).forEach(h=>{hide[h]=1;});Object.keys(a).forEach(n=>{if(J[n])[].concat(a[n]).forEach(m=>{if(m&&m.isObject3D){m.userData.part=1;J[n].add(m);}});});if(p&&p.tick)ticks.push(p.tick);}catch(x){console.warn('starter hood',x&&x.message);}}
  try{const w=aura(eq);if(w){Object.keys(w.add||{}).forEach(n=>[].concat(w.add[n]).forEach(m=>{if(m&&J[n]){m.userData.part=1;J[n].add(m);}}));if(w.tick)ticks.push(w.tick);}}catch(x){console.warn('aura',x&&x.message);}
  const B=body(glove?{...colors,glove}:colors,grip,fig.female);Object.keys(B).forEach(n=>{if(!hide[n])B[n].forEach(([a,m])=>{m.userData.part=1;J[a].add(m);});});
  /* bake every joint's pieces into a few meshes; joints keep moving */
  Object.keys(J).forEach(n=>{const j=J[n],own=j.children.filter(c=>c.userData.part);if(!own.length)return;const tmp=new THREE.Group();own.forEach(c=>tmp.add(c));const b=bake(tmp);free(tmp);if(look.build||look.female)reshape(n,b,fig);unify(b);j.add(b);});
  return {root:J.root,joints:J,ticks,eq};}
/* idle: breathing, slow looks around with a rest in between, weight from one leg to the other, cloth in the wind.
   Any piece with userData.live and userData.sway={x,y,z radians, s speed, p phase, one: outwards only} swings on its own hinge */
export function idle(J,t){if(!J.base){J.base={};J.sway=[];Object.keys(J).forEach(k=>{if(J[k]&&J[k].isObject3D)J.base[k]=J[k].rotation.clone();});J.y=J.hips.position.y;J.root.traverse(o=>{if(o.userData.sway)J.sway.push([o,o.rotation.clone(),o.userData.sway]);});}
  const S=Math.sin,b=S(t*1.7),w=S(t*.42),soft=v=>v*(1.5-.5*v*v),look=soft(soft(S(t*.37+.4)))-.38,gust=.7+.3*S(t*.31)+.12*S(t*.83),R=(n,x,y,z)=>{const r=J.base[n];if(r)J[n].rotation.set(r.x+x,r.y+y,r.z+z);};
  /* the hips drift sideways; the legs lean back by the same amount, so the boots stay planted */
  const dx=w*.028,lean=dx/1.2;J.hips.position.set(dx,J.y+b*.003,0);R('hips',0,0,w*.012);R('legL',0,0,-lean-w*.012);R('legR',0,0,-lean-w*.012);R('footL',0,0,lean);R('footR',0,0,lean);
  J.torso.scale.set(1+b*.007,1+b*.003,1+b*.016);R('torso',b*.014,w*.022+look*.02,-w*.022);R('head',-b*.012+S(t*.29)*.02,look*.092,w*.018);
  R('armL',S(t*.85)*.018,0,b*.022+w*.012);R('armR',S(t*.85+2)*.018,0,-b*.022+w*.012);R('foreL',b*.03+S(t*.6)*.02,0,0);R('foreR',-b*.025+S(t*.55)*.02,0,0);R('handL',0,0,S(t*.7+1)*.03);R('handR',0,0,S(t*.8)*.02);
  for(const [o,r,c] of J.sway){const p=t*(c.s||1)+(c.p||0),k=c.one?gust*(.5+.36*S(p)+.14*S(p*2.3)):gust*(.75*S(p)+.25*S(p*2.1+1));o.rotation.set(r.x+(c.x||0)*k,r.y+(c.y||0)*k,r.z+(c.z||0)*k);}}
export function lights(scene){const D=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);return l;},g=new THREE.Group();g.add(D('#ffe0b0',3.6,-3.2,5,3.6),D('#7f93c4',.75,4,1,3),D('#ffb870',3.4,3,3.4,-4.5),D('#8fa2ff',1.0,-4,1.5,-4));scene.add(g,new THREE.HemisphereLight('#b9c2dc','#3a2c1c',.85));return g;}
/* ROOM FOR THE COMPANION. Below ROOM.top nothing around the hero (rings, tails, floating things) reaches further than ROOM.r, whichever way he is turned.
   The companion starts GAP further out and stays there while the hero turns. It gets the size it should have next to him (SIZE), but never more than there is
   screen left: frame() measures that, so a big one is always whole in the picture. When that is not enough the hero steps aside, at most ROOM.side, so the two stand there together. ROOM.out = as far as it may ever go */
export const ROOM={r:1.14,gap:.12,out:3.6,side:.78,top:1.75};
/* h = full height next to a hero of about 3, reached at companion level 30; from = the part of it at level 1; y = flies that high above the ground */
export const SIZE={chick:{h:1.1,from:.62},fox:{h:1.4,from:.6},wolf:{h:2.15},owl:{h:2.6,from:.72},hound:{h:2.1},lion:{h:2.3},golem:{h:2.85},griffin:{h:2.7,from:.66},serpent:{h:2.75},phoenix:{h:2.1,y:.62},dragon:{h:2.75,from:.66},kraken:{h:2.3,y:.42},
  's-jan':{h:2.1,from:.62},'s-feb':{h:2.2,from:.62},'s-mar':{h:1.9,from:.62},'s-apr':{h:2.0,from:.62},'s-may':{h:1.6,from:.65},'s-jun':{h:2.0,from:.62},
  's-jul':{h:1.9,from:.62},'s-aug':{h:1.4,from:.65},'s-sep':{h:2.0,from:.62},'s-oct':{h:1.9,from:.62},'s-nov':{h:1.9,from:.62},'s-dec':{h:2.2,from:.62}};
export const BODY=1.17,GROW=30;const grown=(S,lv)=>{const a=S.from||.5;return a+(1-a)*Math.max(0,Math.min(1,((lv||1)-1)/(GROW-1)));};
function reach(o,top){let m=0;const v=new THREE.Vector3();o.traverse(k=>{const a=k.geometry&&k.geometry.attributes.position;if(!a||k.isPoints)return;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(k.matrixWorld);if(v.y<top)m=Math.max(m,Math.hypot(v.x,v.z));}});return m;}
export function tuck(J){const R=J.root;R.updateMatrixWorld(true);R.children.filter(c=>c!==J.hips).forEach(function go(c){if(reach(c,ROOM.top)<=ROOM.r)return;if(c.isGroup&&!c.userData.live&&c.children.length>1){c.children.slice().forEach(go);return;}const k=ROOM.r/reach(c,ROOM.top),p=c.parent,g=new THREE.Group();if(c.userData.live)g.userData={live:true};g.scale.set(k,1,k);p.add(g);g.add(c);});return J;}
export function beside(root,id,lv){root.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(root),S=SIZE[id]||{h:1.2},fly=S.y!=null,x0=ROOM.r+ROOM.gap,g=new THREE.Group(),w=(b.max.x-b.min.x)*(fly?1.12:1),mx=(b.min.x+b.max.x)/2;g.add(root);
  /* out = how far the screen reaches, in the hero's own units */
  g.userData.place=(screen,room)=>{const f=grown(S,lv),want=S.h/(b.max.y-b.min.y)*f,side=Math.max(0,Math.min(ROOM.side,room,x0+want*w-screen)),out=screen+side,k=Math.min(want,(Math.min(ROOM.out,out)-x0)/w),z=Math.min(0,.34-b.max.z*k),/* big paws stay behind the front edge of the picture */y=fly?S.y:0;g.scale.setScalar(k);g.position.set(x0-side+w*k/2-mx*k,y-b.min.y*k,z);g.userData.y=g.position.y;g.userData.box=[x0-side,x0-side+w*k,y+(b.max.y-b.min.y)*k,(b.min.z+b.max.z)/2*k+z,y];return side;};
  g.userData.need=x0+S.h/(b.max.y-b.min.y)*grown(S,lv)*w;g.userData.fly=fly;g.userData.place(2.03,0);return g;}
/* A lowered blade reaches past ROOM.r. While it swings past the companion the hero makes room: for BINS directions, how far he has to move to the other side (z0..z1 = where the companion stands) */
const BINS=72;function makeRoom(J,z0,z1){J.root.updateMatrixWorld(true);const inv=J.root.matrixWorld.clone().invert(),v=new THREE.Vector3(),P=[],N=Array(BINS).fill(0);
  ['handR'].forEach(h=>J[h].traverse(m=>{const a=m.isMesh&&!m.userData.fx&&m.userData.k!=='haze'&&m.geometry.attributes.position;if(!a)return;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld).applyMatrix4(inv);if(Math.hypot(v.x,v.z)>ROOM.r)P.push([v.x,v.z]);}}));
  for(let i=0;i<BINS;i++){const a=i/BINS*Math.PI*2,c=Math.cos(a),s=Math.sin(a);P.forEach(([x,z])=>{const q=z*c-x*s;if(q>z0-.15&&q<z1+.15)N[i]=Math.max(N[i],Math.min(.7,x*c+z*s-ROOM.r));});}
  /* widened, then smoothed: he drifts aside slowly and is there in time */
  const at=(A,i)=>A[(i+BINS)%BINS],M=N.map((_,i)=>Math.max(...Array.from({length:13},(_,k)=>at(N,i+k-6))));return M.map((_,i)=>{let t=0;for(let k=-6;k<=6;k++)t+=at(M,i+k);return t/13;});}
export function create(host,opts={}){if(!host||!supported())return null;let R;try{R=new THREE.WebGLRenderer({alpha:true,antialias:true});}catch(e){return null;}
  R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.autoClear=false;R.info.autoReset=false;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.shadowMap.autoUpdate=false;const cv=R.domElement;cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;touch-action:pan-y;outline:none;-webkit-tap-highlight-color:transparent';cv.setAttribute('aria-label','3D hero viewer');host.appendChild(cv);
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(),L=lightRig(scene),turn=new THREE.Group(),shade=ground.shade(),pools=ground.pools(),veil=ground.veil(),TWO=Math.PI*2,SPEED=1.4/60*TWO;shadow(L.key,768,3.4,3.2);turn.add(pools);scene.add(turn,shade);
  let aside=null,homeX=0,hero=null,pet=null,near=null,sig='',psig='',wsig=null,look=L.set(null),cfg=null,alive=true,paused=false,seen=true,vis=!document.hidden,raf=0,last=0,t=0,lost=false,spin=true,auto=true,yaw=0,vel=0,zoom=1,W=0,H=0,ptr=new Map(),pinch=0,act=null,still=0,streak=null;
  /* one view for picture and hero: the host's own padding is the room the hero has to keep free */
  function frame(){const s=getComputedStyle(host),p=k=>parseFloat(s['padding'+k])||0,l=p('Left'),o=p('Top'),f=fit(W-l-p('Right'),H-o-p('Bottom'),!!pet);/* the camera takes a step back for a companion that needs the room */if(pet){/* --side-l = what stands on the left edge (the gear slots on the Hero page): he never steps behind it */const q=f.x+p('Right'),n=pet.root.userData.need+.06,left=l+f.x-(parseFloat(s.getPropertyValue('--side-l'))||0);f.u=Math.max(f.u*.6,Math.min(f.u,q*.95/(n-ROOM.side),(q*.95+left)/(n+BODY)));f.room=left/f.u-BODY;}const cx=l+f.x,cy=o+f.y-1.75*f.u;turn.position.x=pet?-pet.root.userData.place(Math.max(1.9,(W-cx)/f.u*.95-.06),f.room):0;homeX=turn.position.x;const u=f.u*zoom,x=cx,y=cy+1.75*u;project(cam,W,H,u,x,y);if(opts.onView)opts.onView({u,x,y});}
  function size(){W=host.clientWidth;H=host.clientHeight;if(!W||!H)return;R.setPixelRatio(Math.min(window.devicePixelRatio||1,opts.dpr||2));R.setSize(W,H,false);frame();draw();}
  const solid=o=>o.traverse(m=>{if(m.isMesh&&(['matte','metal','all'].includes(m.userData.k)))m.castShadow=true;});
  function put(o,on,to){if(o){to.remove(o.root);free(o.root);}if(on){solid(on.root);to.add(on.root);}return on;}
  function apply(c){cfg=c;const s=JSON.stringify([c.tier,c.equipped,c.colors,c.look]);if(s!==sig){sig=s;const h=character(c);try{tuck(h.joints);}catch(e){console.warn('room',e&&e.message);}hero=put(hero,h,turn);}
    const p=c.companion+'|'+(c.petLv|0)+'|'+JSON.stringify(c.colors);if(p!==psig){psig=p;let q=null;try{q=c.companion?pets.build(c.companion,{...(c.colors||{}),stage:true}):null;}catch(e){console.warn('pet',e&&e.message);}const had=!!pet;if(q&&q.root)q={...q,root:beside(q.root,c.companion,c.petLv)};pet=put(pet,q,scene);if(W)frame();}
    /* only the weapons that hang low; everything else (mythics and sets too) keeps to its own room */const wp=(c.equipped||{}).weapon;aside=null;if(pet&&hero&&wp&&/^(sword|mace|pen)$/.test(wp.kind)&&!MYTH[wp.id]&&!SETS[wp.id]){pet.root.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(pet.root);aside=makeRoom(hero.joints,b.min.z,b.max.z);}
    const w=c.world||'';if(w!==wsig){wsig=w;const D=WORLDS[w];look=L.set(D&&D.look);R.toneMappingExposure=look.exp;shade.material.color.set(look.shade[0]);shade.material.opacity=look.shade[1];shade.visible=look.shade[1]>0;pools.material.color.set(look.shade[0]);pools.material.opacity=look.pool;veil.material.uniforms.k.value=look.reflect||0;
      let n=null;try{n=D&&D.near?D.near():null;}catch(e){console.warn('world',w,e&&e.message);}near=put(near,n,scene);}}
  /* a move of the fight (act.js) on top of the idle one */
  const LEGS=['shinL','shinR','footL','footR'],stand=J=>LEGS.forEach(n=>J[n].rotation.copy(J.base[n]));
  function perform(){const J=hero.joints;stand(J);if(J.low==null)Object.defineProperty(J,'low',{value:low(J)});const p=act.fix!=null?act.fix:Math.min(1,(t-act.t)/act.d),all=['hips','torso','head','armL','foreL','handL','armR','foreR','handR','legL','shinL','footL','legR','shinR','footR'],keep=all.map(n=>J[n].quaternion.clone()),y=J.hips.position.y;
    const put=q=>{all.forEach((n,i)=>J[n].quaternion.copy(keep[i]));J.hips.position.y=y;return strike(J,act.n,q,t);};if(!streak){streak=ribbon();turn.add(streak.o);}if(act.c)streak.color(act.c);gauge(J);streak.draw(J,act.n,p,put);const m=put(p);turn.rotation.y=yaw+m.yaw*m.w;if(p>=1&&!MOVES[act.n].stay&&act.fix==null){act=null;streak.o.visible=false;put(1);stand(J);}}
  function draw(){if(!alive||lost||!hero||!cv.width)return;try{turn.rotation.y=yaw;{let d=0;if(aside){const k=((yaw/TWO%1+1)%1)*BINS,i=Math.floor(k);d=aside[i%BINS]*(1-k+i)+aside[(i+1)%BINS]*(k-i);}turn.position.x=homeX-d;}idle(hero.joints,t);hero.ticks.forEach(f=>f(t));if(act)perform();if(pet&&pet.tick)pet.tick(t);if(pet&&pet.root.userData.fly)pet.root.position.y=pet.root.userData.y+Math.sin(t*1.25)*.055;if(near&&near.tick)near.tick(t);
      R.info.reset();R.clear();if(look.reflect){const v=[shade.visible,near&&near.root.visible];shade.visible=pools.visible=false;if(near)near.root.visible=false;turn.scale.y=-1;R.render(scene,cam);turn.scale.y=1;turn.visible=false;scene.add(veil);R.render(scene,cam);scene.remove(veil);turn.visible=pools.visible=true;shade.visible=v[0];if(near)near.root.visible=v[1];R.clearDepth();}
      R.shadowMap.needsUpdate=true;R.render(scene,cam);}catch(e){}}
  const go=()=>alive&&!paused&&seen&&vis&&!lost;function loop(n){raf=0;if(!go()){last=0;return;}raf=requestAnimationFrame(loop);const dt=last?Math.min((n-last)/1e3,.1):.016;last=n;if(still>0){still-=dt;return;}t+=dt;
    if(!ptr.size){if(auto)yaw+=SPEED*dt;if(vel){yaw+=vel;vel*=Math.pow(.91,dt*60);if(Math.abs(vel)<1e-4)vel=0;}}yaw%=TWO;draw();}
  function start(){if(go()&&!raf){last=0;raf=requestAnimationFrame(loop);}}function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  /* drag turns the turntable and lets it run out; two fingers or the wheel come closer (the picture comes along through onView) */
  const zoomTo=z=>{zoom=Math.max(1,Math.min(1.8,z));if(W){frame();if(!raf)draw();}},gap=()=>{const a=[...ptr.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);};
  const down=e=>{if(e.button>0)return;ptr.set(e.pointerId,[e.clientX,e.clientY]);auto=false;vel=0;try{cv.setPointerCapture(e.pointerId);}catch(x){}if(ptr.size===2)pinch=gap()/zoom;},
    move=e=>{const q=ptr.get(e.pointerId);if(!q)return;const dx=e.clientX-q[0];q[0]=e.clientX;q[1]=e.clientY;if(ptr.size===2){zoomTo(gap()/pinch);return;}if(ptr.size>1)return;const a=TWO*dx/Math.max(1,H)*.8;yaw+=a;vel=vel*.4+a*.35;if(!raf)draw();},
    up=e=>{ptr.delete(e.pointerId);},wheel=e=>{e.preventDefault();auto=false;zoomTo(zoom*Math.exp(-e.deltaY*.0012));};
  cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);['pointerup','pointercancel','lostpointercapture'].forEach(n=>cv.addEventListener(n,up));cv.addEventListener('wheel',wheel,{passive:false});
  let ro=null,io=null;try{ro=new ResizeObserver(size);ro.observe(host);}catch(e){window.addEventListener('resize',size);}try{io=new IntersectionObserver(e=>{seen=e[e.length-1].isIntersecting;if(seen)start();});io.observe(host);}catch(e){}
  const onVis=()=>{vis=!document.hidden;if(vis)start();},onLost=e=>{e.preventDefault();lost=true;stop();},onBack=()=>{lost=false;sig=psig='';wsig=null;if(cfg)apply(cfg);start();};document.addEventListener('visibilitychange',onVis);cv.addEventListener('webglcontextlost',onLost);cv.addEventListener('webglcontextrestored',onBack);
  size();
  return {_dbg:()=>({scene,cam,R,hero,turn,near}),set(c){if(!alive)return;try{apply(c||{});}catch(e){console.warn('VIEWER set failed',e&&e.message);}if(!raf)draw();start();},
    /* lay the picture again (after the stage was rebuilt or moved) */
    refit(){if(!alive)return;if(host.clientWidth!==W||host.clientHeight!==H)size();else if(W)frame();},
    /* a point that turns along with hero and companion, as pixels from the top left of the host */
    petSpot(){if(!pet)return null;const b=pet.root.userData.box,q=(x,y)=>{const p=new THREE.Vector3(x,y,b[3]).project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H];},a=q(b[0],b[4]),c=q(b[1],b[2]);return [a[0],c[1],c[0],a[1]];},
    spot(x,y,z){const p=new THREE.Vector3(x,y,z).applyAxisAngle(new THREE.Vector3(0,1,0),yaw).add(turn.position).project(cam);return [(p.x+1)/2*W,(1-p.y)/2*H];},
    resetView(){yaw=0;vel=0;zoom=1;auto=spin;if(W)frame();draw();},setAutoRotate(v){spin=!!v;auto=spin;},setAzimuth(a){yaw=-a;vel=0;auto=false;draw();},azimuth(){return -yaw;},
    /* the hero does something: a name from MOVES, how long in ms, the colour of the trail. hold(ms) freezes him for a moment. fix = one moment of it, for pictures */
    act(n,ms,c,fix){if(!alive||!MOVES[n])return false;act={n,d:Math.max(.05,(ms||600)/1e3),t,c,fix};if(fix!=null)draw();return true;},rest(){act=null;if(hero)stand(hero.joints);if(streak)streak.o.visible=false;if(!raf)draw();},hold(ms){still=(ms||0)/1e3;},lite(){if(!alive)return;opts.dpr=1;R.shadowMap.enabled=false;L.key.castShadow=false;scene.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>{m.needsUpdate=true;});});size();},
    pause(){paused=true;stop();},resume(){paused=false;start();},snapshot(){try{draw();return cv.toDataURL('image/png');}catch(e){return '';}},
    destroy(){if(!alive)return;alive=false;stop();try{ro&&ro.disconnect();io&&io.disconnect();}catch(e){}window.removeEventListener('resize',size);document.removeEventListener('visibilitychange',onVis);[hero,pet,near].forEach(o=>o&&free(o.root));[shade,pools,veil].forEach(m=>{m.geometry.dispose();m.material.dispose();});if(streak)streak.free();dropMats();dropFx();try{R.dispose();R.forceContextLoss();}catch(e){}cv.remove();}};}
