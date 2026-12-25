/* The Hard Shell: a hermit crab that walled itself in. The gate only opens for the claw. */
import {THREE,C,rng,loft,geo,rock,ring,gem,box,mesh,group,place,plate,tube,spike,thorn,aim,limb,horn,glare,motes,cracks,hull,poly,oval,fur} from '../bosskit.js';
import {crag,chain,fissures,block} from './_big1.js';
import {drip} from './_mayjun.js';
import {ringwall,merlons,spline,orient,frames,V} from './_julaug.js';
export const accent='#ff7a5c';
const A=accent,HOT='#ffe0b8',ST=['#5c6478','#6c7488','#4c5468','#7c8292','#566a72'],CO='#b8432f',CO2='#8a2f28',CO3='#d2613f',CO4='#f0a07a',SG='#3f8076',SG2='#2c5f5c',SG3='#64a892',IR='#3a3e4a',IR2='#7a5a48',BN='#efd9b4',DK='#1a1a24',WD='#5f4636';
const hide=(x,y,z,q)=>q>.8?CO3:q<.22?CO2:null,shell=(g,o={})=>fur(g,CO,hide,{jit:.11,grad:.32,...o});
const roof=(r,h,seed,{lean=.1}={})=>{const g=group(),n=9;for(let k=0;k<4;k++){const u=k/4,v=(k+1)/4,q=x=>r*(1-x)*(1+.12*(1-x));g.add(mesh(loft([{y:h*u-.05,rx:q(u)*1.08,rz:q(u)*1.08,x:lean*u*u*h},{y:h*v,rx:Math.max(.015,q(v)),rz:Math.max(.015,q(v)),x:lean*v*v*h}],{n,jag:.03,seed:seed+k,rot:k*.35,cap:k===0}),k%2?SG:SG2,{seed:seed+k,jit:.16,grad:.35}));}g.add(horn([lean*h*.92,h*.94,0],[lean,1,0],r*1.0,.07,IR2,{kind:'metal',rings:3}));return g;};
const slit=(a,y,R,w=.13,h=.42)=>place(group(mesh(plate([[-w,-h*.6],[w,-h*.6],[w,h*.3],[0,h*.62],[-w,h*.3]],.1),DK),mesh(poly([[-w*.5,-h*.45],[w*.5,-h*.45],[w*.5,h*.22],[0,h*.45],[-w*.5,h*.22]]),A,{kind:'glow',at:[0,0,.056]}),mesh(box(w*3,.09,.16),ST[3],{at:[0,-h*.66,.03]})),[Math.sin(a)*R,y,Math.cos(a)*R],[0,a,0]);
const barnacle=(s,seed)=>group(mesh(loft([{y:-.05,rx:s,rz:s},{y:s*.8,rx:s*.62,rz:s*.62},{y:s*1.15,rx:s*.42,rz:s*.42}],{n:7,jag:.10,seed}),seed%2?'#cfc4ae':'#a9aca2',{seed,jit:.16,grad:.4}),mesh(oval(s*.62,s*.62,7),DK,{at:[0,s*1.17,0],rot:[-1.57,0,0]}));
export function build(){const root=group(),r=rng(9),add=(...m)=>root.add(...m);
  /* ---------- the fortress on its back ---------- */
  const S=group(),gate=(a,y)=>Math.abs(a)<.72&&y<3.0-Math.max(0,Math.abs(a)-.3)*1.6;
  S.add(ringwall(2.02,1.86,.35,3.25,6,15,ST,{seed:3,d:.24,skip:gate}),mesh(loft([{y:3.2,rx:2.12,rz:2.12},{y:3.36,rx:2.16,rz:2.16},{y:3.46,rx:2.0,rz:2.0}],{n:18}),ST[3],{jit:.12}),merlons(2.02,3.42,15,.46,ST[1],{seed:2}));
  S.add(place(group(ringwall(1.36,1.24,3.3,4.95,4,12,ST,{seed:11,d:.2}),mesh(loft([{y:4.92,rx:1.45,rz:1.45},{y:5.08,rx:1.5,rz:1.5},{y:5.16,rx:1.35,rz:1.35}],{n:14}),ST[3],{jit:.12}),merlons(1.38,5.12,13,.38,ST[0],{seed:5}),slit(-.25,4.2,1.36,.15,.5),slit(.75,4.2,1.36,.12,.42)),[-.12,0,-.18],[0,0,.03]));
  S.add(place(group(ringwall(.80,.72,5.0,6.35,4,9,ST,{seed:17,d:.16}),mesh(loft([{y:6.3,rx:.9,rz:.9},{y:6.42,rx:.94,rz:.94}],{n:10}),ST[3]),place(roof(.98,1.7,4,{lean:.14}),[0,6.4,0]),slit(.2,5.75,.82,.14,.46)),[-.28,0,-.3],[0,0,.05]));
  /* flanking towers, crooked like the spines of a shell */
  for(const [x,z,rr,y0,h,l,sd] of [[-1.72,.62,.56,1.2,2.9,.24,23],[1.5,.0,.50,2.2,2.75,-.16,31],[-1.05,-.35,.40,4.2,1.7,.26,41]]){const t=group(mesh(loft([{y:-.75,rx:.12,rz:.12},{y:0,rx:rr*1.05,rz:rr*1.05}],{n:9,jag:.05}),ST[2],{jit:.16}),ringwall(rr,rr*.94,0,h-.6,Math.round((h-.6)/.5),7,ST,{seed:sd,d:.13}),mesh(loft([{y:h-.62,rx:rr*1.0,rz:rr*1.0},{y:h-.42,rx:rr*1.26,rz:rr*1.26},{y:h-.28,rx:rr*1.26,rz:rr*1.26}],{n:10}),ST[3],{jit:.12}),merlons(rr*1.15,h-.30,8,.24,ST[1],{seed:sd}),place(roof(rr*1.0,rr*2.5,sd),[0,h-.24,0]),slit(.1,h*.45,rr*1.05,.09,.36));S.add(place(t,[x,y0,z],[.08,0,l]));}
  /* a stair of thorns winding round it like the turns of a snail */
  for(let i=0;i<18;i++){const u=i/17,a=-2.0+u*9.4,R=2.25-1.45*u,y=1.35+4.9*u;if(Math.cos(a)<-.35||(Math.abs(((a+3.14)%6.283)-3.14)<.75&&y<3.1))continue;S.add(orient(mesh(spike(.36-.12*u,.95-.4*u,{d:.8,n:5}),i%2?BN:'#c9b493',{seed:i,grad:.45,jit:.13}),[Math.sin(a)*R*.95,y,Math.cos(a)*R*.95-.15*u],[Math.sin(a),.55,Math.cos(a)]));}
  /* the gate: arch of wedges, portcullis hanging over the head like teeth */
  const G=group();for(let i=0;i<9;i++){const a=(i+.5)/9*Math.PI,q=1.22,c=Math.cos(a),s=Math.sin(a);G.add(place(mesh(block(.46,.50,.5,i+3,{jag:.03}),i%2?ST[3]:ST[1],{seed:i,jit:.12}),[-c*q,1.75+s*q,0],[0,0,Math.PI/2-a]));}for(const s of [-1,1])for(let i=0;i<3;i++)G.add(mesh(block(.52,.44,.54,i+7+s,{jag:.03}),i%2?ST[1]:ST[3],{at:[s*1.22,1.55-.43*i,0],seed:i}));
  G.add(mesh(oval(2.3,2.8,12),DK,{at:[0,1.6,-.14]}),mesh(oval(1.95,1.5,12),'#6e2826',{kind:'glow',at:[0,2.08,-.10]}),mesh(oval(1.5,1.1,10),'#a34030',{kind:'glow',at:[0,2.0,-.07]}));for(let i=0;i<6;i++){const x=(i-2.5)*.36,t=1.75+Math.sqrt(1.1-x*x),b=2.02+.12*(i%2);G.add(mesh(box(.12,t-b,.12),IR,{kind:'metal',at:[x,(t+b)/2,.06],jit:.18}),horn([x,b+.04,.06],[0,-1,.1],.42,.10,IR2,{rings:3,kind:'metal',curl:[0,0,.1]}));}for(const y of [2.32,2.62])G.add(mesh(box(2*Math.sqrt(1.2-(y-1.75)**2),.10,.10),IR2,{kind:'metal',at:[0,y,.10]}));
  G.add(mesh(rock(.2,4),IR2,{kind:'metal',at:[0,3.08,.28]}),horn([0,3.05,.35],[0,.2,1],.5,.13,IR,{kind:'metal'}));S.add(place(G,[.02,.22,2.0],[-.03,0,0],1.06));
  /* chains round the walls, a lock */
  const wrap=(y0,y1,R,a0,a1,sag)=>Array.from({length:8},(_,i)=>{const u=i/7,a=a0+(a1-a0)*u;return [Math.sin(a)*R,y0+(y1-y0)*u-sag*Math.sin(u*3.1416),Math.cos(a)*R];});S.add(chain(wrap(3.15,2.9,2.34,-1.5,-.62,.45),.17,IR2,{n:8}),chain(wrap(3.05,3.2,2.36,.62,1.7,.5),.17,IR2,{n:8,seed:5}),chain(wrap(4.75,4.6,1.66,-1.2,1.2,.55),.16,IR2,{n:10,seed:7}));
  S.add(place(group(mesh(box(.42,.4,.2),IR2,{kind:'metal'}),mesh(ring(.15,.05,{n:8,m:3,arc:3.14}),IR,{kind:'metal',at:[0,.2,0]}),mesh(oval(.1,.16,6),A,{kind:'glow',at:[0,0,.11]})),[.02,3.92,1.52],[-.05,0,.1]));
  /* barnacles, weed */
  for(const [a,y,s,R] of [[-1.05,1.15,.26,2.1],[-1.3,1.55,.18,2.1],[-.85,.95,.17,2.12],[1.0,1.2,.27,2.1],[1.25,1.65,.2,2.08],[.86,1.75,.15,2.1],[-1.0,2.7,.17,2.02],[1.35,.95,.18,2.1]])S.add(orient(barnacle(s,Math.floor(a*9+40)),[Math.sin(a)*R,y,Math.cos(a)*R],[Math.sin(a),.1,Math.cos(a)]));
  for(const [a,y,l] of [[-.95,3.4,1.0],[-1.2,3.35,.7],[.82,3.4,1.1],[1.1,3.35,.75],[-1.5,3.3,1.0],[-.2,5.05,.5],[.5,5.05,.7]]){const R=y>4?1.52:2.2;for(let j=0;j<2;j++)S.add(place(mesh(tube([[0,.08,0,.05],[(r()-.5)*.1,-l*.45,.05,.085],[(r()-.5)*.25,-l*(.8+.3*r()),-.02,0]],{n:4,flat:.4,jag:.1,seed:j}),[SG,SG3,SG2][j],{seed:j}),[Math.sin(a+j*.08)*R,y,Math.cos(a+j*.08)*R],[0,a,0]));}
  add(place(S,[-.22,1.25,-.95],[-.10,0,.05]));
  /* ---------- body ---------- */
  add(shell(loft([{y:.75,rx:.95,rz:1.1},{y:1.2,rx:1.12,rz:1.25},{y:1.75,rx:1.0,rz:1.2},{y:2.1,rx:.6,rz:.9}],{n:11,jag:.04}),{at:[0,0,1.1]}));
  /* walking legs: arched, armoured, ending in points */
  const leg=(p,k,sd)=>{const Q=p.map((e,i)=>[...e,[.34,.30,.24,.15][i]*k]);for(let i=0;i<3;i++){const a=Q[i],b=Q[i+1],d=V(b).sub(V(a)),L=d.length();add(shell(tube([[...a.slice(0,3),a[3]*.8],[0,1,2].map(j=>a[j]*.7+b[j]*.3).concat(a[3]*1.15),[0,1,2].map(j=>a[j]*.25+b[j]*.75).concat((a[3]+b[3])*.52),[...b.slice(0,3),b[3]*.8]],{n:7,jag:.05,seed:sd+i}),{seed:sd+i}),mesh(crag(b[3]*1.0,sd+i),SG,{at:b.slice(0,3),jit:.16}));for(let j=0;j<2;j++){const u=.35+.35*j,o=Math.sign(p[1][0]);add(horn([a[0]+d.x*u,a[1]+d.y*u+a[3]*.7,a[2]+d.z*u],[o*.35,1,-.1],.36*k,.10*k,BN,{rings:2}));}}
    const e=p[3],f=p[2];add(horn(e,[e[0]-f[0],-1.1,e[2]-f[2]],.8*k,.2*k,CO4,{curl:[-Math.sign(e[0])*.25,-.25,0],rings:4}));};
  leg([[-.85,1.5,1.5],[-1.75,2.15,2.0],[-2.35,1.6,2.35],[-2.35,.98,2.5]],1,3);leg([[-.9,1.4,1.0],[-2.0,2.0,1.15],[-2.65,1.4,1.3],[-2.7,.92,1.4]],.95,7);leg([[.85,1.4,1.5],[1.65,1.6,2.3],[1.95,1.35,2.9],[1.85,.98,3.0]],.95,11);leg([[.9,1.4,1.0],[2.0,1.95,1.35],[2.6,1.4,1.7],[2.62,.92,1.8]],.95,15);
  /* ---------- pincers ---------- */
  const pincer=(k,sd,open)=>{const g=group();g.add(shell(loft([{y:-.1,rx:.34,rz:.3},{y:.25,rx:.66,rz:.5},{y:.8,rx:.92,rz:.62,x:.06},{y:1.35,rx:.86,rz:.56,x:.05},{y:1.62,rx:.60,rz:.40,x:.05}],{n:10,jag:.05,seed:sd}),{seed:sd}));
    const f1=spline([[.42,1.25,0,.46],[.72,2.0,.04,.40],[.66,2.75,.1,.27],[.22,3.32,.16,.05]],9),f2=spline([[-.40,1.25,.02,.36],[-.86-open,1.85,.08,.31],[-.92-open*1.1,2.45,.14,.21],[-.56-open*.8,2.98,.2,.04]],9);
    for(const [f,o] of [[f1,1],[f2,-1]]){g.add(shell(tube(f,{n:8,jag:.05,flat:.8,seed:sd+o}),{seed:sd+o,grad:-.2}),mesh(tube(f.slice(6).map((p,i)=>[p[0],p[1]+.01,p[2]+.01,p[3]*1.06]),{n:8,flat:.85}),DK===0?DK:'#5a2a26',{seed:3}));for(let i=1;i<8;i+=k<1?2:1){const p=f[i];g.add(horn([p[0]-o*p[3]*.72,p[1],p[2]+.03],[-o,.12,.08],.27+.10*(i%2),.105,BN,{rings:2,seed:i}));if(i%2&&k>1)g.add(horn([p[0]+o*p[3]*.8,p[1],p[2]],[o,.35,.1],.34,.12,i%4===1?SG3:CO4,{rings:2}));}}
    g.add(mesh(crag(.26,sd),SG,{at:[-.42,1.22,.26],jit:.16}));for(const [x,y,s] of [[.35,.62,.16],[.02,.95,.12],[.55,1.05,.13],[-.35,.6,.12],[.12,.42,.10],[.45,1.5,.11]].slice(0,k<1?2:6))g.add(aim(mesh(loft([{y:0,rx:s*1.2,rz:s*1.2},{y:s*1.1,rx:s*.35,rz:s*.35}],{n:6}),CO4,{jit:.13}),[x,y,.53-.10*Math.abs(x)],[x*.4,.2,1]));
    g.add(cracks([[[-.12,.35,.53],[.05,.62,.64],[-.08,.85,.66],[.16,1.15,.62],[.1,1.4,.52]],[[.05,.62,.64],[.25,.78,.63],[.3,.95,.62]]],A,.045));g.scale.setScalar(k);return g;};
  add(limb([[.85,1.75,1.9,.42],[1.75,1.75,2.35,.40],[2.05,2.75,2.25,.32]],CO,{n:8,seed:4}),mesh(crag(.42,3),SG,{at:[1.75,1.75,2.35],jit:.16}),mesh(crag(.34,5),SG,{at:[2.05,2.82,2.25],jit:.16}));for(const [p,d] of [[[2.1,1.8,2.4],[1,-.1,.4]],[[2.2,2.25,2.35],[1,.1,.3]],[[1.35,2.05,2.3],[0,1,.4]]])add(horn(p,d,.4,.12,BN,{rings:3}));
  add(place(pincer(1.22,5,.22),[2.12,2.86,2.25],[.10,-.32,.02]));
  /* its shackle: once chained to the wall */
  add(place(mesh(new THREE.CylinderGeometry(.44,.44,.2,9),IR2,{kind:'metal'}),[2.04,2.62,2.25],[0,0,-.15]),chain([[1.72,2.55,2.55],[1.62,2.1,2.75],[1.78,1.6,2.85],[1.68,1.2,2.95]],.12,IR,{n:7}));
  add(limb([[-.8,1.5,1.9,.32],[-1.5,1.35,2.75,.28],[-1.62,1.62,3.15,.22]],CO,{n:7,seed:6}),mesh(crag(.3,3),SG,{at:[-1.5,1.35,2.75]}),place(pincer(.58,8,.14),[-1.62,1.6,3.15],[.45,.35,.22]));
  /* ---------- head ---------- */
  const h=group();h.add(shell(hull([{z:-.6,h:[[0,.42],[.5,.34],[.72,.05],[.5,-.3],[0,-.35]]},{z:0,h:[[0,.52],[.55,.42],[.86,.06],[.58,-.34],[0,-.38]]},{z:.42,h:[[0,.40],[.45,.33],[.72,.04],[.52,-.32],[0,-.34]]},{z:.68,h:[[0,.18],[.28,.15],[.46,-.02],[.34,-.24],[0,-.24]]}],{jag:.03,seed:4}),{seed:4}));
  /* ridge of the carapace: a row of horns between and beside the eyes */
  h.add(horn([0,.26,.55],[0,.35,1],.62,.17,BN,{curl:[0,.45,0]}));for(const s of [-1,1]){h.add(horn([s*.62,.18,.38],[s*.9,.4,.6],.55,.15,BN,{curl:[0,.4,0]}),horn([s*.78,.05,.05],[s*1,.2,.2],.48,.14,CO4,{curl:[0,.4,0]}),horn([s*.40,.42,-.1],[s*.3,1,-.2],.42,.13,CO4,{}));
    /* eyes on stalks, each under its own brow plate */
    h.add(limb([[s*.30,.22,.42,.19],[s*.42,.60,.60,.15],[s*.44,.86,.70,.17]],CO3,{n:7,seed:3}),mesh(crag(.31,4+s),CO2,{at:[s*.45,.98,.66],scale:[1.15,.9,.9]}));h.add(glare([s*.45,.95,.955],.60,s,A,{h:.50,tilt:.34,rot:[0,s*.16,0]}));
    h.add(place(mesh(block(.86,.20,.62,5+s,{jag:.05}),SG,{seed:4,jit:.16}),[s*.46,1.27,.74],[.18,s*.12,s*.36]),place(mesh(block(.74,.10,.56,8+s,{jag:.04}),SG2,{seed:5}),[s*.44,1.13,.80],[.10,s*.12,s*.36]),horn([s*.76,1.42,.62],[s*.7,.8,-.2],.50,.13,BN,{curl:[0,.3,0]}));for(const x of [.24,.5,.72])h.add(mesh(gem(.06,.8),BN,{at:[s*x,1.27+.36*x-.10,1.03]}));
    /* mouth: plates that open sideways, fangs */
    h.add(place(mesh(hull([{z:-.1,h:[[0,.2],[.14,.16],[.17,-.1],[0,-.36]]},{z:.16,h:[[0,.15],[.11,.12],[.13,-.1],[0,-.4]]}],{jag:.04,seed:3}),CO3,{seed:3,jit:.13}),[s*.40,-.26,.60],[.05,s*.25,s*.30],[1.15,1.3,1]),horn([s*.32,-.62,.70],[-s*.1,-1,.25],.36,.10,BN,{curl:[-s*.5,0,.1]}));for(let i=0;i<4;i++)h.add(horn([s*.28,-.10-.13*i,.70],[-s*1,-.35,.15],.21,.055,BN,{rings:2}));
    /* feelers */
    h.add(mesh(tube(spline([[s*.18,.02,.66,.06],[s*.55,-.25,1.2,.045],[s*1.0,.1,1.4,.035],[s*1.25,.65,1.25,.008]],9),{n:4}),CO4,{seed:2}));}
  h.add(mesh(oval(.62,.78,9),DK,{at:[0,-.30,.60]}),mesh(oval(.34,.5,8),A,{kind:'glow',at:[0,-.32,.62]}),mesh(oval(.16,.28,7),HOT,{kind:'glow',at:[0,-.32,.635]}),drip([.08,-.52,.7],.45,.05,A));
  add(place(h,[-.10,1.95,2.25],[.03,-.05,.03],1.36));
  /* ---------- rock and tide ---------- */
  add(mesh(loft([{y:0,rx:2.95,rz:2.75},{y:.22,rx:2.9,rz:2.7},{y:.42,rx:2.5,rz:2.35}],{n:15,jag:.07,seed:6}),'#66675f',{jit:.2,at:[0,-.02,1.05]}));for(let i=0;i<11;i++){const a=(r()-.5)*4.2,q=2.5+.35*r();add(mesh(rock(.16+.22*r(),i+2,.28),[ST[0],'#8d8474','#5b5a58'][i%3],{at:[Math.sin(a)*q,.22,1.05+Math.cos(a)*q*.9],seed:i}));if(i%3===0)add(place(barnacle(.17,i),[Math.sin(a)*q*.9,.34,1.05+Math.cos(a)*q*.85]));}
  for(const [x,z,w,d,q] of [[-1.5,2.75,.9,.45,.3],[.2,3.3,1.2,.32,0],[1.35,2.7,.6,.3,-.4],[-2.1,1.9,.5,.4,1]])add(mesh(oval(w,d,9),SG3,{kind:'glow',at:[x,.40-.14*Math.max(0,Math.hypot(x/2.9,(z-1.05)/2.7)-.85)/.15,z],rot:[-1.57,0,q]}));for(const [x,z,s,a] of [[-.9,3.25,.3,.3],[1.25,3.2,.24,1]])add(place(mesh(plate(Array.from({length:10},(_,i)=>{const q=i%2?s*.42:s,t=i*.6283;return [Math.sin(t)*q,Math.cos(t)*q];}),.09,{bevel:.02}),CO4),[x,.36,z],[-1.45,0,a]));
  /* broken sword and shield: nobody gets in */
  add(place(group(mesh(plate([[-.1,0],[.1,0],[.1,1.0],[.02,1.12],[-.03,.95],[-.1,1.05]],.05,{bevel:.015}),'#9aa3b0',{kind:'metal'}),mesh(box(.5,.09,.1),IR2,{kind:'metal'}),mesh(box(.09,.36,.09),WD,{at:[0,-.2,0]})),[-1.05,1.42,3.2],[.1,.3,2.9],1.0),place(group(mesh(loft([{y:0,rx:.42,rz:.42},{y:.08,rx:.36,rz:.36},{y:.16,rx:.1,rz:.1}],{n:9}),SG2,{kind:'metal'}),mesh(ring(.40,.05,{n:10,m:3}),IR2,{kind:'metal',rot:[1.57,0,0],at:[0,.03,0]})),[.72,.44,3.15],[.42,.2,.05]));
  add(motes(18,1.4,2.6,.9,7.4,A,{size:.05}));
  return {root,az:.24,el:-.04,exposure:1.22};}
