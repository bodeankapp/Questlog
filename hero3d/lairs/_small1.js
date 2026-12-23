/* helpers for the lairs of m1..m9 */
import {THREE,rng,geo,loft,rock,box,gem,ring,plate,cloth,W,metal,glow,flat,at,k,mix,noise,smooth,tube,poly,group,halo,mist,beam,spot,lamp,terrain,paving,boulder,wall,arch,slab,flame,sky,free0,ridge} from '../worlds/_kit.js';
import {skull,sword,shield,spear,chain,raw,shell,stalac} from '../worlds/_D.js';
export * from '../worlds/_kit.js';export {skull,sword,shield,spear,chain,raw,shell,stalac};
export const TAU=Math.PI*2;
export const G=(...a)=>{const g=new THREE.Group();a.flat(3).forEach(o=>o&&g.add(o));return g;};
export const put=(o,p,rot,s)=>{if(p)o.position.set(...p);if(rot)o.rotation.set(...rot);if(s)Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);return o;};
/* box with its centre at p */
export const B=(w,h,d,c,p,rot,o={})=>W(box(w,h,d),c,{at:p,rot,jit:.08,grad:.2,seed:Math.round(Math.abs(p[0]*31+p[1]*17+p[2]*7))+1,...o});
export const M=(w,h,d,c,p,rot,o={})=>B(w,h,d,c,p,rot,{kind:'wmetal',...o});
/* board along y with splintered ends, foot at p */
export function board(w,l,t,c,p,rot,seed=1,cut=1){const r=rng(seed*13+1),q=[];for(let i=0;i<=3;i++)q.push([-w/2+w*i/3,-(cut>1?r()*w*.5:0)]);for(let i=0;i<=5;i++)q.push([w/2-w*i/5,l+(cut?((i%2)*.7+r()*.6)*w*.6:0)]);return W(plate(q,t,{bevel:Math.min(w,t)*.1}),c,{at:p,rot,seed,jit:.10,grad:.2});}
export const eyes=(p,s,c,rot=0)=>G([-1,1].map(e=>glow(poly([[-.5,-.16],[-.1,.22],[.5,.3],[.2,-.18]].map(a=>[a[0]*s*e*.8+e*s*.62,a[1]*s])),c,{at:p,rot:[0,rot,0]})));
export function bone(p,l,rot,c='#b8aa88',seed=1){return put(G(W(tube([[0,0,0,l*.05],[0,l*.5,0,l*.04],[0,l,0,l*.055]],{n:5}),c,{seed}),[[-.05,0],[.05,0],[-.05,1],[.05,1]].map(a=>W(rock(l*.075,seed,.1),c,{at:[a[0]*l,a[1]*l,0]}))),p,rot);}
export function ribs(p,s,rot,c='#b8aa88'){const g=G(W(tube([[0,.1,-1,.09],[0,.25,-.3,.11],[0,.25,.4,.11],[0,.1,1.1,.07]],{n:5}),c));for(let i=0;i<6;i++)for(const e of [-1,1]){const z=-.75+i*.3,f=1-Math.abs(i-2.3)*.12;g.add(W(tube([[0,.22,z,.055],[e*.45*f,.42*f,z,.055],[e*.62*f,.05,z+.06,.05],[e*.42*f,-.32,z+.12,0]],{n:4,seed:i}),c,{seed:i}));}return put(g,p,rot,s);}
/* what is left of a hero: skull, helmet or ribs, a blade, a shield */
export function fallen(x,z,s=1,seed=1,{y=0,c='#6d3a30',steel='#8b929c'}={}){const r=rng(seed),g=G(ribs([0,.16*s,0],.42*s,[.1,r()*6,.5]),skull([.42*s,.15*s,.32*s],.30*s,[-.3,r()*1.4-.7,.3]),sword([-.5*s,0,-.1*s],1.5*s,[r()*.3-.15,.25+r()*.25],{blade:steel,yaw:r()*2,seed}),shield([.05*s,.30*s,-.42*s],.36*s,[-.5,r()-.5,.35],c,{seed}),bone([-.2*s,.06*s,.5*s],.5*s,[0,0,1.5+r()*.4]));return put(g,[x,y,z]);}
/* three long claw marks in a surface facing +z */
export const claws=(p,l,rot,c='#0b0709',n=3)=>put(G(Array.from({length:n},(_,i)=>W(poly([[i*l*.19,0],[i*l*.19+l*.05,-l*.5],[i*l*.17,-l*(1-.12*i)],[i*l*.19-l*.035,-l*.45]]),c,{jit:0,grad:0}))),p,rot);
/* hanging torn sheet, top centre at p */
export const drape=(p,w,l,c,rot=[0,0,0],seed=1,o={})=>W(cloth(w,l,{nx:7,ny:7,torn:.22,bow:.25,flare:.15,wave:.18*w/2,seed,...o}),c,{at:p,rot,seed,jit:.09,grad:.45});
/* wall panel frame: anything built flat (x,y, facing +z) turned into a side wall. side -1 left, 1 right; x = distance from the middle at z0; it runs back */
export const side=(g,s,x,z,turn=1.25)=>put(g,[s*x,0,z],[0,-s*turn,0]);
/* darkness: painted backdrop */
export const dark=(a,b,c,o={})=>sky([[-1,a],[1.6,a],[2.8,b],[4.6,c]],{jit:.03,...o});
/* ground: dark, darker away from the middle */
export const gnd=(c1,c2,c3,{h=(x,z)=>0,z1=-26,seed=3,s=.8,glowc=null,...o}={})=>{const N=noise(seed);return terrain({h,z1,seed,cols:46,rows:80,jit:.07,color:(x,z,y,sl,q)=>{const n=N(x*s,z*s,3);return mix(mix(mix(c1,c2,smooth(-.3,.4,n)),c3,smooth(.25,.6,N(x*2.3+5,z*2.3))),'#050406',.55*smooth(2.5,8,Math.hypot(x,z*.6)));},...o});};
/* two dark things close to the camera, bottom corners: depth */
export const cable=(pts,r,c,o={})=>W(tube(pts.map(p=>[...p.slice(0,3),p[3]||r]),{n:o.n||7,jag:.05,seed:o.seed||1}),c,{jit:.1,grad:.1,...o});
