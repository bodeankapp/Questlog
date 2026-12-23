/* helpers for m10..m18 */
import {THREE,C,rng,geo,loft,box,ring,gem,plate,mesh,group,place,tube,limb,horn,hull,poly,oval,glare,fangs,aim,spike,rock} from '../bosskit.js';
export * from '../bosskit.js';
export const PointLight=THREE.PointLight;
export function bar(a,b,r,color,{r2=r,n=4,...o}={}){return mesh(tube([[...a,r],[...b,r2]],{n}),color,o);}
/* smooth points on a curve */
export function curve(pts,n){return new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))).getSpacedPoints(n).map(p=>p.toArray());}
/* chain along points; s = link length. hot = glowing colour for the last `hotN` links */
export function chain(pts,s,color,{hot,hotN=0,thick=.17,n=6,kind='metal',seed=1}={}){const L=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))).getLength(),k=Math.max(2,Math.round(L/(s*.72))),P=curve(pts,k),g=group();for(let i=0;i<k;i++){const a=P[i],b=P[i+1],h=hot&&i>=k-hotN,m=mesh(ring(s*.38,s*thick,{n,m:4}),h?hot:color,{kind:h?'glow':kind,seed:seed+i});m.scale.set(.78,1.25,1);g.add(aim(group(m),[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],[b[0]-a[0],b[1]-a[1],b[2]-a[2]],i%2?1.57:.15));}return g;}
/* open cloth body with folds and ragged hem; rings from top to bottom {y,rx,rz,x,z,f}; cut = half angle of the front opening */
export function robe(R,{n=20,fold=.1,torn=.35,seed=1,cut=0}={}){const r=rng(seed),P=R.map((q,k)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2,u=k/(R.length-1),e=1+(i%2?1:-1)*fold*(.3+u)+(r()-.5)*fold*.6,last=k===R.length-1;return [Math.cos(a)*q.rx*e+(q.x||0),q.y+(last?(i%2?torn:0)+r()*torn*.7:(r()-.5)*.06),Math.sin(a)*q.rz*e+(q.z||0)];})),v=[],t=(a,b,c)=>v.push(...a,...b,...c);
  for(let y=0;y<P.length-1;y++)for(let i=0;i<n;i++){const j=(i+1)%n,m=(i+.5)/n*Math.PI*2;if(cut&&Math.abs(m-Math.PI/2)<cut)continue;const a=P[y][i],b=P[y][j],c=P[y+1][j],d=P[y+1][i];if((i+y)%2){t(a,b,d);t(b,c,d);}else{t(a,c,d);t(a,b,c);}}return geo(v);}
/* pointed hood, open to +z, centre of the face opening at 0,0,0 */
export function hood(w,h,d,color,{peak=.25,drop=.6,trim,seed=4,n=10}={}){const r=rng(seed),P=[],K=5;for(let t=0;t<K;t++){const u=t/(K-1),s=[1,1.12,1.08,.8,.25][t];P[t]=[];for(let i=0;i<=n;i++){const a=Math.PI*i/n,m=1-Math.abs(i/n-.5)*2;P[t][i]=[-Math.cos(a)*w*s*(1+(r()-.5)*.07),Math.pow(Math.sin(a),.8)*h*(s*.6+.4)*(1+(r()-.5)*.05)+(m>.85?peak*(1-u*.4):0)-(1-Math.sin(a))*drop,d*.45-u*d+(t===0?m*peak*.9:0)];}}
  const v=[],q=(a,b,c)=>v.push(...a,...b,...c);for(let t=0;t<K-1;t++)for(let i=0;i<n;i++){const a=P[t][i],b=P[t][i+1],c=P[t+1][i+1],e=P[t+1][i];(t+i)%2?(q(a,b,e),q(b,c,e)):(q(a,c,e),q(a,b,c));}
  const g=group(mesh(geo(v),color,{seed,jit:.12}));if(trim)g.add(mesh(tube(P[0].map(p=>[...p,w*.075]),{n:4,seed}),trim,{seed}));return g;}
/* sheet of paper hanging from y 0, with illegible lines */
export function page(w,h,{color='#d9c9a0',ink='#4a3a34',lines=5,curl=.2,seed=1,seal,torn=.12}={}){const r=rng(seed),f=v=>curl*h*(v*v)+Math.sin(v*5+seed)*.03*h,ny=4,g=group(),v=[],q=(...a)=>a.forEach(p=>v.push(...p)),row=[];for(let y=0;y<=ny;y++){const u=y/ny,e=y===ny;row.push([-.5,0,.5].map(x=>[x*w*(1+(r()-.5)*.08),-u*h+(e?r()*torn*h*2-(x===0?torn*h:0):0),f(u)+(x?-.02*w:.02*w)]));}
  for(let y=0;y<ny;y++)for(let i=0;i<2;i++){const a=row[y][i],b=row[y][i+1],c=row[y+1][i+1],d=row[y+1][i];q(a,d,c,a,c,b);}g.add(mesh(geo(v),color,{seed,jit:.08}));
  for(let i=0;i<lines;i++){const u=.13+i/lines*.72,l=w*(.55+r()*.25),x=-w*.38,z=f(u)+.05*w,y=-u*h,t=h*.026;g.add(mesh(geo([x,y,z,x,y-t,z,x+l,y-t,z,x,y,z,x+l,y-t,z,x+l,y,z]),ink,{jit:.02,grad:0}));}
  if(seal){g.add(mesh(loft([{y:0,rx:w*.2,rz:w*.2},{y:w*.09,rx:w*.15,rz:w*.15}],{n:8,jag:.12,seed}),seal,{kind:'metal',at:[w*.18,-h*.78,f(.78)+w*.02],rot:[1.57,0,0]}));}return g;}
/* menacing skull about 1.35 high, looks at +z */
export function skull(color,eye,{jaw=.18,teeth=9,brow=1,seed=3,long=0,dark='#120d10',eyes=true,w=.32}={}){const S=o=>mesh(o,color,{seed}),L=long,g=group(S(hull([{z:-.62,h:[[0,.35],[.26,.27],[.34,0],[.22,-.22],[0,-.26]]},{z:-.12,h:[[0,.64],[.36,.48],[.5,.1],[.36,-.24],[0,-.3]]},{z:.3,h:[[0,.52],[.32,.4],[.43,.1],[.3,-.26],[0,-.3]]},{z:.5,h:[[0,.32],[.2,.26],[.3,.06],[.22,-.26],[0,-.28]]}],{jag:.05,seed})));
  for(const s of [-1,1]){g.add(mesh(oval(.36,.34,7),dark,{at:[s*.215,.0,.515],rot:[0,s*.35,0],jit:.02}),limb([[s*.03,.06,.6,.085*brow],[s*.24,.2,.56,.1*brow],[s*.5,.34,.26,.05]],color,{n:5,seed}),limb([[s*.1,-.24-L*.3,.55,.08],[s*.36,-.17,.42,.1],[s*.5,-.04,.08,.06]],color,{n:5,seed:seed+1}),limb([[s*.46,-.1,-.02,.09],[s*.42,-.45-L*.7-jaw*.4,.1,.1],[s*.2,-.72-L-jaw,.42,.11],[0,-.78-L-jaw,.5,.12]],color,{n:5,seed:seed+2}));if(eyes)g.add(glare([s*.215,.01,.55],w,s,eye,{rot:[0,s*.3,0]}));}
  g.add(S(hull([{z:.1,h:[[0,-.2],[.3,-.22],[.28,-.4-L],[.1,-.44-L],[0,-.44-L]]},{z:.52,h:[[0,-.1],[.16,-.2],[.24,-.4-L],[.1,-.46-L],[0,-.46-L]]}],{jag:.04,seed})),mesh(poly([[0,.0],[.09,-.17-L*.3],[0,-.13-L*.3],[-.09,-.17-L*.3]]),dark,{at:[0,-.04,.6]}),mesh(rock(.26,3,.1),dark,{at:[0,-.5-L-jaw*.4,.12]}));
  g.add(fangs([0,-.43-L,.42],.46,teeth,.17,{bow:.12,seed,long:[1,teeth-2]}),fangs([0,-.7-L-jaw,.4],.4,teeth-2,.14,{dir:1,bow:.13,seed:seed+4}));return g;}
/* wooden crate with battens */
export function crate(w,h,d,color,trim,{seed=1,top=1}={}){const g=group(mesh(box(w,h,d,{top}),color,{seed})),t=.09*Math.min(w,h)+.03;for(const s of [-1,1]){g.add(mesh(box(w*1.04,t,t),trim,{at:[0,s*(h/2-t/2),d/2],seed}),mesh(box(t,h,t),trim,{at:[s*(w/2-t/2),0,d/2],seed}),mesh(box(t,t,d*1.02),trim,{at:[s*w/2,h/2-t/2,0],seed}),mesh(box(t,t,d*1.02),trim,{at:[s*w/2,-h/2+t/2,0],seed}),mesh(box(t,h,t),trim,{at:[s*w/2,0,-d/2+t/2],seed}));}
  g.add(bar([-w*.42,-h*.4,d/2+.01],[w*.42,h*.4,d/2+.01],t*.5,trim,{seed}));return g;}
export function book(w,h,d,color,{seed=1}={}){return group(mesh(box(w*.94,h*.7,d*.94),'#cdbb92',{seed}),mesh(box(w,h*.16,d),color,{at:[0,h*.42,0],seed}),mesh(box(w,h*.16,d),color,{at:[0,-h*.42,0],seed}),mesh(box(.04,h*.95,d),color,{at:[-w/2,0,0],seed}));}
/* upright flame, h high */
export function flame(h,c1,c2){return group(mesh(spike(h*.55,h,{bend:.12}),c1,{kind:'glow'}),aim(mesh(spike(h*.3,h*.6,{}),c1,{kind:'glow'}),[h*.14,0,0],[.35,1,0]),mesh(spike(h*.28,h*.55,{}),c2,{kind:'glow',at:[-.01,.02,h*.12]}));}
