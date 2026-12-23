/* Snack Imp: crouched on the stolen healthy plate with wings of torn crisp-packet foil. */
import {THREE,C,rng,loft,box,ring,rock,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,poly,geo} from '../bosskit.js';
import {plank,brute,flame} from './_small1.js';
export const accent='#ff3f9e';
export function build(){const root=group(),r=rng(41),add=(...m)=>root.add(...m),S='#863540',S2='#5c1f30',B='#c07a52',F='#c8872e',F2='#a83246',K='#b98148',K2='#4a2718';
  /* heap: cupboard shards, bitten biscuits, bones of dinners */
  add(ground(1.75,'#463a44'));add(mesh(loft([{y:0,rx:1.35,rz:1.1},{y:.4,rx:1.1,rz:.9},{y:.8,rx:.75,rz:.65}],{n:9,jag:.12,seed:3}),K2,{seed:3}));
  const bis=(R,sd,bite)=>{const n=12,pts=[];for(let i=0;i<n;i++){const a=i/n*6.283,q=bite&&i<4?R*(i%2?.62:.5):R*(1+(i%2)*.06);pts.push([Math.cos(a)*q,Math.sin(a)*q]);}const g=group(mesh(plate(pts,.16,{bevel:.04}),K,{seed:sd,jit:.14}));for(let i=0;i<6;i++){const a=i*1.05+2,q=R*(.25+.4*(i%2));g.add(mesh(gem(.055,1),K2,{at:[Math.cos(a)*q,Math.sin(a)*q,.09]}));}return g;};
  for(let i=0;i<13;i++){const a=i*.9,q=.75+r()*.6;add(place(bis(.24+r()*.16,i,i%2),[Math.cos(a)*q,.16+.5*(1.4-q)+r()*.1,Math.sin(a)*q*.8+.15],[-1.1+r()*.9,r()-.5,r()*6]));}
  for(let i=0;i<7;i++)add(plank(.28,.9+r()*.7,.08,i%2?'#7d6a50':'#5d4c3c',{seed:i+3,at:[-1.05+i*.35,.15,-.35+r()*.2],rot:[-.25,0,(3-i)*.22]}));
  for(let i=0;i<16;i++){const a=(i/15-.5)*3.6,y=.25+(i%3)*.2;const c=[F,F2,'#5a7ba6','#6a8a4a'][i%4];add(place(group(mesh(plate([[-.2,-.13],[-.3,-.17],[-.27,0],[-.3,.17],[-.2,.12],[.2,.13],[.31,.18],[.27,0],[.3,-.17],[.2,-.12]],.12,{bevel:.04}),c,{kind:'metal',seed:i,jit:.18}),mesh(plate([[-.08,-.06],[.02,.09],[.1,-.05]],.15),'#e2d3ae')),[Math.sin(a)*(1.25-y*.35),y,Math.cos(a)*(1.08-y*.3)],[-.4,a,(i%5-2)*.4]));}
  /* the plate: cracked, he stands on it */
  add(place(group(mesh(loft([{y:-.06,rx:.6,rz:.6},{y:.02,rx:1.0,rz:1.0},{y:.1,rx:1.08,rz:1.08},{y:.05,rx:.7,rz:.7}],{n:14,jag:.02}),'#cfd3cf',{seed:4,jit:.06}),mesh(ring(.92,.03,{n:14}),'#4e8a5a',{at:[0,.1,0],rot:[1.57,0,0]}),...[0,1,2,3,4].map(i=>aim(mesh(spike(.24,.6,{d:.25}),i%2?'#5f8a3f':'#41682f',{seed:i}),[Math.cos(i*.7-.4)*.95,.1,Math.sin(i*.7-.4)*.95],[Math.cos(i*.7),.1,Math.sin(i*.7)]))),[0,.98,.15],[.14,.2,-.06]));
  /* crouched, wiry body */
  add(mesh(loft([{y:1.3,rx:.42,rz:.4,z:-.1},{y:1.65,rx:.5,rz:.48,z:-.12},{y:2.15,rx:.52,rz:.5,z:.0},{y:2.7,rx:.82,rz:.62,z:.1},{y:3.1,rx:.68,rz:.5,z:.1},{y:3.3,rx:.3,rz:.3,z:.15}],{n:9,jag:.05,seed:8}),S,{seed:8,jit:.13}));
  for(let i=0;i<5;i++)for(const s of [-1,1])add(mesh(tube([[s*.05,2.62-i*.19,.68-i*.07,.03],[s*.32,2.72-i*.19,.62-i*.07,.055],[s*.66-s*i*.05,2.6-i*.17,.2,.02]],{n:4,seed:i}),B,{seed:i}));
  for(const s of [-1,1]){add(limb([[s*.32,1.55,-.05,.36],[s*1.05,2.0,.55,.26],[s*.78,1.4,.15,.15],[s*.66,1.1,.45,.13]],S,{seed:6,n:7}));for(const a of [-.5,.05,.6])add(limb([[s*.66,1.12,.45,.11],[s*(.66+Math.sin(a)*.3),1.13,.45+Math.cos(a)*.34,.08]],S2,{n:5}),horn([s*(.66+Math.sin(a)*.3),1.13,.45+Math.cos(a)*.34],[Math.sin(a)*s,.1,Math.cos(a)],.36,.075,'#e2d3ae',{curl:[0,-.6,0],rings:3}));add(aim(mesh(spike(.2,.5,{d:.5}),S2),[s*1.05,2.05,.6],[s*.3,1,.3]));}
  /* belt of wrappers */
  for(let i=0;i<9;i++){const a=(i/8-.5)*3.4;add(place(mesh(plate([[-.13,.0],[.13,.0],[.1,-.3],[.16,-.42],[.03,-.36],[-.05,-.46],[-.12,-.34]],.04),[F,F2,'#5a7ba6'][i%3],{kind:'metal',seed:i}),[Math.sin(a)*.53,1.72,-.1+Math.cos(a)*.52],[-.25,a,0]));}
  /* wings: foil over bone, held high */
  const v=(a,b,c)=>geo([...a,...b,...c]);for(const s of [-1,1]){const O=[s*.45,2.95,-.35],E=[s*1.0,3.75,-.55],T=[[s*.95,5.75,-.5],[s*1.75,5.35,-.4],[s*2.15,4.4,-.25],[s*2.0,3.35,-.15]],N=[s*.85,2.25,-.35];add(limb([[...O,.16],[...E,.12]],S2,{n:5}),horn(E,[s*-.4,1,.5],.6,.1,'#e2d3ae',{curl:[s*-.2,0,.4]}));T.forEach((t,i)=>add(mesh(tube([[E[0],E[1],E[2]+.06,.1],[(E[0]+t[0])/2,(E[1]+t[1])/2+.03,(E[2]+t[2])/2+.1,.075],[t[0],t[1],t[2]+.05,0]],{n:5}),'#3a2430')));
    const L=[[s*.45,4.9,-.6],...T,N].map(t=>t.map((q,k)=>E[k]+(q-E[k])*.88));for(let i=0;i<L.length-1;i++){const a=L[i],b=L[i+1],m=[0,1,2].map(k=>(a[k]+b[k])/2*.9+E[k]*.1);for(let k=0;k<3;k++){const c=['#6e2438','#a83246',F][k],p=[0,1,2].map(j=>E[j]*(1-(k+1)/3)+a[j]*(k+1)/3),q=[0,1,2].map(j=>E[j]*(1-(k+1)/3)+m[j]*(k+1)/3+(j===2?(k%2?.08:-.05):0)),p0=[0,1,2].map(j=>E[j]*(1-k/3)+a[j]*k/3),q0=[0,1,2].map(j=>E[j]*(1-k/3)+m[j]*k/3+(j===2?(k%2?-.05:.08):0)),w=[0,1,2].map(j=>E[j]*(1-(k+1)/3)+b[j]*(k+1)/3),w0=[0,1,2].map(j=>E[j]*(1-k/3)+b[j]*k/3),X=k===1&&i%2?'#c23c50':k===2&&i%2?'#d9a13c':c;add(mesh(geo([...p0,...p,...q,...p0,...q,...q0,...q0,...q,...w,...q0,...w,...w0]),X,{kind:'metal',seed:i*4+k,jit:.16}));}}
    add(mesh(geo([...E,...N,...O]),F,{kind:'metal'}));}
  /* arms: long; one drags a fork-trident, one reaches for you with a biscuit core */
  add(limb([[-.75,2.95,.15,.27],[-1.35,2.35,.5,.19],[-1.15,2.55,1.2,.14]],S,{seed:3}),claw([-1.15,2.5,1.15],[.15,.6,.8],.78,S2,'#e2d3ae',{side:-1,n:3,curl:.8}));
  const fk=group(mesh(tube([[0,-2.3,0,.05],[0,-.6,0,.055],[0,.0,0,.075]],{n:6}),'#98a2aa',{kind:'metal'}),mesh(tube([[-.34,.35,0,.055],[-.2,.08,0,.08],[0,0,0,.1],[.2,.08,0,.08],[.34,.35,0,.055]],{n:5}),'#aeb6bc',{kind:'metal'}));for(let i=0;i<4;i++)fk.add(mesh(tube([[-.33+i*.22,.12+Math.abs(i-1.5)*.1,0,.05],[-.36+i*.24,.7,.03,.045],[-.38+i*.255,1.15-(i===2?.25:0),0,0]],{n:4}),'#c4ccd2',{kind:'metal',seed:i}));fk.add(mesh(ring(.09,.04,{n:6}),accent,{kind:'glow',at:[0,-.12,0],rot:[1.57,0,0]}));add(place(fk,[-1.05,3.35,1.5],[.12,.2,.2],1.05));
  add(limb([[.75,2.95,.15,.27],[1.4,2.45,.55,.19],[1.0,2.15,1.35,.14]],S,{seed:4}),claw([1.0,2.15,1.35],[-.3,-.15,1],.9,S2,'#e2d3ae',{side:1,n:3,curl:.45}));
  /* barbed tail */
  add(mesh(tube([[0,1.55,-.4,.2],[.6,1.2,-.9,.15],[1.3,1.3,-.7,.11],[1.6,1.9,-.3,.08],[1.45,2.3,.0,.06]],{n:6,jag:.05}),S,{seed:2}),aim(mesh(plate([[0,.7],[.26,.1],[.1,.16],[0,0],[-.1,.16],[-.26,.1]],.1,{bevel:.03}),accent,{kind:'glow'}),[1.45,2.25,.02],[-.35,1,.2]));
  /* head: too wide grin, ram horns glazed with old icing */
  const h=brute({skin:S,skin2:S2,eye:'#ff6ab8',jaw:.38,seed:9,wide:1.02,eyeW:.46,teeth:12,tl:.27,mouth:'#4a0c26'});
  for(const s of [-1,1]){h.add(horn([s*.42,.4,-.05],[s*.75,1,-.25],1.15,.2,'#3a2430',{curl:[s*.1,-.25,.75],rings:7,ridge:.25}),mesh(plate([[0,-.12],[.55,.0],[1.0,.42],[.62,.3],[.5,.42],[.36,.26],[0,.2]].map(p=>[p[0]*s,p[1]]),.08,{bevel:.02}),S,{at:[s*.5,.02,-.15],rot:[0,s*-.35,0]}));for(let i=0;i<3;i++)h.add(aim(mesh(spike(.16,.45,{d:.5}),S2),[s*(.5-i*.02),-.3-i*.06,.2-i*.2],[s,-.35,-.2]));}
  for(let i=0;i<5;i++)h.add(aim(mesh(spike(.2,.45+i*.05,{d:.35}),S2),[0,.52-i*.04,.3-i*.2],[0,1,-.5]));
  add(place(h,[.03,3.2,.75],[.1,.04,-.1],1.12));
  /* a crown of cracked plate behind the head */
  add(motes(16,1.1,1.8,.8,5.2,accent,{size:.05}),motes(10,1.0,1.6,.7,3,K,{size:.07,kind:'matte',seed:4}));
  return {root,az:.24,el:-.06,exposure:1.25};}
