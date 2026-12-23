/* The Unmade Bed: reared up on its footboard, mattress torn open into a maw, broken bedposts for horns. */
import {THREE,C,rng,loft,box,ring,gem,mesh,group,place,plate,cloth,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,poly} from '../bosskit.js';
import {plank,hood,ribbon} from './_small1.js';
export const accent='#9a86ff';
export function build(){const root=group(),r=rng(5),add=(...m)=>root.add(...m),W='#6f4629',W2='#4f2f1d',S='#c9bda2',S2='#857d92',SH='#a59db0',Q='#6b3a4c',G='#a98a4c';
  add(ground(1.9,'#403e4c'));
  /* bedposts: four, turned wood; two are horns, two are legs */
  const post=(x,y,z,l,rot,sd)=>{const p=[[0,0,0,.16],[0,l*.08,0,.2],[0,l*.11,0,.13],[0,l*.4,0,.17],[0,l*.43,0,.22],[0,l*.47,0,.13],[0,l*.72,0,.15],[0,l*.75,0,.2],[0,l*.79,0,.11],[x*.12,l,0,0]];return place(group(mesh(tube(p,{n:7,seed:sd,jag:.05}),W,{seed:sd,jit:.13}),mesh(tube([[0,l*.42,0,.235],[0,l*.45,0,.235]],{n:7}),G,{kind:'metal'}),...[0,1,2].map(i=>aim(mesh(spike(.1,.45+i*.1,{d:.5}),W2,{seed:i}),[0,l*.8,0],[(i-1)*.5,1,.2*i]))),[x,y,z],rot);};
  for(const s of [-1,1]){add(post(s*1.12,2.3,-.55,3.0,[-.08,0,s*-.17],2+s),horn([s*1.6,4.75,-.75],[s*.75,.9,.15],1.15,.17,W2,{curl:[s*-.6,.2,.35],rings:6,ridge:.2}));add(limb([[s*.75,1.35,0,.3],[s*1.02,.75,.3,.21],[s*.92,.14,.3,.24]],W,{n:6,seed:4}),mesh(ring(.24,.06,{n:7}),G,{kind:'metal',at:[s*1.0,.7,.3],rot:[1.5,0,0]}));for(let k=-1;k<3;k++)add(horn([s*.92+k*.13*s,.14,.45],[k*.45*s,0,1],.42,.1,C.bone,{curl:[0,-.35,0],rings:3}));}
  /* headboard between the horns: splintered slats, broken arch */
  for(let i=0;i<6;i++)add(plank(.36,2.5-Math.abs(i-2.5)*.26+r()*.3,.12,i%2?W:W2,{seed:i+11,at:[-.95+i*.38,2.75,-.56],rot:[-.1,0,(i-2.5)*-.04]}));
  add(mesh(box(2.75,.24,.18),W2,{at:[0,4.35,-.62],rot:[-.1,0,.05]}),mesh(box(2.6,.2,.16),W2,{at:[0,3.6,-.52],rot:[-.1,0,-.03]}));for(let i=0;i<6;i++)add(mesh(gem(.06,1),G,{kind:'metal',at:[-.95+i*.38,4.35+(i-2.5)*.019,-.5]}));
  /* mattress torso, folded forward */
  add(mesh(loft([{y:1.0,rx:.8,rz:.36,z:.05,sq:.6},{y:1.35,rx:.98,rz:.5,z:.12,sq:.6},{y:2.0,rx:1.02,rz:.5,z:.02,sq:.6},{y:2.7,rx:1.12,rz:.56,z:.14,sq:.6},{y:3.35,rx:1.15,rz:.55,z:.3,sq:.6},{y:3.7,rx:.9,rz:.4,z:.3,sq:.6}],{n:12,jag:.04,rot:Math.PI/12,seed:6}),S,{seed:6,jit:.1}));
  /* ticking stripes, piping, buttons, patches */
  for(let i=0;i<7;i++){const x=-.78+i*.26;add(mesh(tube([[x*.9,1.12,.45,.022],[x,1.4,.66,.026]],{n:4}),'#57668a'),mesh(tube([[x*1.05,2.95,.76,.024],[x*1.05,3.35,.88,.03]],{n:4}),'#57668a'));}
  for(const y of [1.34,3.36])add(mesh(tube([[-1.05,y,.3,.05],[-.8,y,y>2?.86:.62,.055],[0,y-.03,y>2?.93:.69,.055],[.8,y,y>2?.86:.62,.055],[1.05,y,.3,.05]],{n:5,jag:.1}),S2));
  /* the maw: a rip across the mattress with springs and slat fangs */
  const M=[[-.92,2.3],[-.62,2.72],[-.3,2.84],[.05,2.78],[.4,2.9],[.72,2.68],[.95,2.35],[.7,1.86],[.38,1.64],[0,1.7],[-.34,1.58],[-.7,1.82]];M.forEach(p=>{p[1]=2.2+(p[1]-2.2)*1.12-.06;});add(mesh(poly(M.map(p=>[p[0]*1.04,p[1]]),0),'#1b0d1d',{at:[0,0,.72],jit:.05}),mesh(poly(M.map(p=>[p[0]*.6,2.25+(p[1]-2.25)*.5]),0),'#4a2c9a',{at:[0,0,.735],kind:'glow'}),mesh(poly(M.map(p=>[p[0]*.4,2.25+(p[1]-2.25)*.26]),0),'#b9a6ff',{at:[0,0,.75],kind:'glow'}));
  M.forEach((p,i)=>{const q=M[(i+1)%M.length];add(mesh(tube([[p[0]*1.04,p[1],.74,.07],[(p[0]+q[0])*.53,(p[1]+q[1])/2+(p[1]>2.3?.04:-.04),.82,.1],[q[0]*1.04,q[1],.74,.07]],{n:5,jag:.15,seed:i}),S2,{seed:i}));});
  for(let i=0;i<8;i++){const u=i/7*2-1,l=.5+(i%3)*.16;add(aim(plank(.17,l+.12,.08,i%2?'#d9c594':'#b99b67',{seed:i+50}),[u*.82,2.84-u*u*.28,.8],[-u*.12,-1,.12]));}
  for(let i=0;i<7;i++){const u=i/6*2-1,l=.45+((i+1)%3)*.15;add(aim(plank(.17,l+.1,.08,i%2?'#d9c594':'#b99b67',{seed:i+70}),[u*.74,1.5+u*u*.2,.8],[-u*.15,1,.12]));}
  for(const [x,y,a,b] of [[-.95,3.0,-1,.6],[1.02,3.05,.8,.8]]){const P=[];for(let i=0;i<17;i++){const t=i*.95;P.push([Math.cos(t)*.13,i*.042,Math.sin(t)*.13,.02]);}add(aim(mesh(tube(P,{n:3}),'#9aa1ad',{kind:'metal'}),[x*.95,y,.62],[a,b,1]));}
  /* tongue: twisted sheet */
  add(ribbon([[0,1.95,.85,.4],[.03,1.68,1.2,.44],[.1,1.3,1.18,.42],[.0,.8,1.1,.48],[.15,.32,1.2,.55],[.05,.06,1.5,.62]],SH,{seed:4}),ribbon([[.05,1.78,1.23,.08],[.12,1.3,1.21,.08],[.05,.8,1.13,.09],[.2,.32,1.23,.1],[.1,.2,1.4,.1]],'#57668a',{torn:0}));
  /* hooded sheet head */
  const h=group(hood(.62,.6,.8,S2,{seed:3,peak:.22,rim:S}));for(const s of [-1,1]){h.add(glare([s*.24,.06,.4],.4,s,'#b7a5ff',{rot:[0,s*.25,0]}));h.add(mesh(tube([[s*.03,.1,.52,.05],[s*.26,.29,.54,.1],[s*.55,.44,.42,0]],{n:5}),S2));}
  h.add(mesh(poly([[-.3,-.2],[-.1,-.13],[.1,-.13],[.3,-.2],[.2,-.5],[-.2,-.5]],.36),'#2a1550',{kind:'glow'}),fangs([0,-.17,.38],.58,6,.24,{color:'#d9c594',long:[1,4],seed:3}),fangs([0,-.5,.38],.44,5,.17,{dir:1,color:'#d9c594',seed:4}));
  for(let i=0;i<8;i++){const a=(i<4?-1:1)*(.75+(i%4)*.35);h.add(aim(mesh(spike(.36,.75+(i%2)*.25,{d:.25}),i%2?S:S2,{seed:i}),[Math.sin(a)*.5,-.42,.1+Math.cos(a)*.2],[Math.sin(a)*.5,-1,.3*Math.cos(a)]));}
  add(place(h,[0,3.72,.9],[.12,.05,-.08],1.1));
  /* arms: twisted sheets over slat bones */
  for(const s of [-1,1]){const A=s>0?[[1.0,3.3,.3,.4],[1.55,2.7,.55,.27],[1.5,1.62,1.15,.17]]:[[-1.0,3.3,.3,.4],[-1.7,2.6,.6,.28],[-1.35,1.42,1.25,.18]];add(limb(A,SH,{seed:8,jag:.12}));for(let i=0;i<5;i++){const u=.25+i*.32,k=Math.min(1,Math.floor(u)),f=u-k,p=[0,1,2].map(j=>A[k][j]*(1-f)+A[k+1][j]*f);add(aim(mesh(spike(.26,.6+(i%2)*.3,{d:.25}),i%2?S2:SH,{seed:i}),p,[s*.3,-1,-.1]));}
    const e=A[2];add(claw([e[0],e[1],e[2]],[s*-.1,-.75,.65],.85,W,'#e2d3ae',{side:s,n:4,curl:.6}));add(mesh(ring(.2,.06,{n:7}),G,{kind:'metal',at:e.slice(0,3),rot:[1.1,0,0]}));}
  /* burst pillows strapped on as shoulder armour */
  for(const s of [-1,1]){const p=group(mesh(loft([{y:-.24,rx:.36,rz:.26,sq:.8},{y:-.1,rx:.6,rz:.44,sq:.7},{y:.08,rx:.62,rz:.45,sq:.7},{y:.24,rx:.34,rz:.24,sq:.8}],{n:8,rot:.39,jag:.05,seed:4+s}),'#ddd2b8',{seed:5}),mesh(box(.14,.56,1.0),Q,{at:[.12*s,0,0]}),mesh(gem(.08,1),G,{kind:'metal',at:[.12*s,.05,.52]}));for(let i=0;i<6;i++)p.add(aim(mesh(spike(.16,.5,{d:.3}),'#efe6cf',{seed:i}),[s*.5,0,(i-2.5)*.13],[s,.5+(i%3)*.4,(i-2.5)*.2]));add(place(p,[s*1.12,3.58,.35],[.35,s*.3,s*-.5],1.05));}
  /* quilt skirt: patchwork, either side of the tongue */
  for(const s of [-1,1])for(let y=0;y<2;y++)for(let x=0;x<2;x++)add(mesh(box(.4,.42,.06),[Q,'#8a5a3a','#4d5a7c','#7a7450'][(x*2+y+(s>0?1:0))%4],{seed:x+y*3,jit:.13,at:[s*(.5+x*.4),1.22-y*.41,.68-x*.16+y*.06],rot:[-.1,s*.4,0]}),mesh(box(.3,.02,.02),'#d8c29a',{at:[s*(.5+x*.4),1.05-y*.41,.73-x*.16+y*.06],rot:[0,s*.4,0]}));
  for(const s of [-1,1])for(let i=0;i<4;i++)add(aim(mesh(spike(.24,.5+(i%2)*.2,{d:.2}),i%2?Q:'#4d5a7c',{seed:i}),[s*(.38+i*.2),.66,.76-i*.07],[s*.08,-1,.08]));
  /* patchwork quilt cape */
  for(const s of [-1,1])for(let y=0;y<6;y++)for(let x=0;x<2;x++){const c=[Q,'#8a5a3a','#4d5a7c','#7a7450'][(x+y*3+(s>0?1:0))%4],sq=mesh(box(.5,.56,.06),c,{seed:x+y*5,jit:.12});place(sq,[s*(1.05+x*.12+y*.015),3.45-y*.55,-.05-x*.42],[.05,s*(1.05+x*.15),0]);add(sq,mesh(box(.42,.02,.02),'#d8c29a',{at:[s*(1.09+x*.12+y*.015),3.22-y*.55,-.02-x*.42],rot:[0,s*1.05,0]}));}
  for(const s of [-1,1])for(let i=0;i<4;i++)add(aim(mesh(spike(.36,.55,{d:.2}),i%2?Q:'#4d5a7c',{seed:i}),[s*1.18,.55,.1-i*.25],[s*.25,-1,.1]));
  for(let i=0;i<22;i++)add(place(mesh(spike(.09,.26,{d:.15}),S,{seed:i}),[(r()-.5)*3.1,.4+r()*4.6,1.0+r()*.5],[r()*3,r()*3,r()*3]));
  add(motes(12,1.2,1.7,.5,5,accent,{size:.04}));
  return {root,az:.3,el:-.06,exposure:1.2};}
