/* Echo of the Last Doubt: the giant is screaming and holding its ears. The small thing on its tongue is only whispering. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cloth,oval,poly,box,fur,cracks} from '../bosskit.js';
import {curve,beam,shards,arcPlate,mirrored,sheet,fingers,waves} from './_beyond.js';
export const accent='#ff4326';
export function build(){const K='#5b5058',K2='#3a323c',S='#988a80',D='#120b10',root=group(),add=(...m)=>root.add(...m),r=rng(15);
  /* upper skull, x from the middle out */
  const U=[[6.35,[0,-.4],[.3,-.42],[.6,-.55],[.8,-.9],[.7,-1.3]],[5.95,[0,.45],[.42,.4],[.95,.1],[1.3,-.5],[1.25,-1.3]],[5.3,[0,.78],[.45,.8],[1.05,.5],[1.55,-.3],[1.5,-1.3]],[4.85,[0,.8],[.42,1.12],[1.12,.86],[1.72,-.1],[1.6,-1.3]],[4.55,[0,.95],[.3,.72],[1.0,.45],[1.62,.0],[1.6,-1.3]],[4.1,[0,1.12],[.3,.72],[.98,.42],[1.62,.05],[1.55,-1.3]],[3.75,[0,.95],[.36,1.02],[1.05,.9],[1.65,.2],[1.45,-1.2]],[3.4,[0,1.12],[.42,1.1],[1.0,.82],[1.4,.15],[1.3,-1.1]],[3.05,[0,1.12],[.45,1.06],[.95,.72],[1.25,.05],[1.2,-1.0]]].map(q=>q.slice(1).map(c=>[c[0],q[0],c[1]]));
  add(fur(mirrored(U),K,(x,y,z,q)=>y>3.95&&y<4.8&&Math.abs(x)>.28&&Math.abs(x)<1.25&&z>.3?'#1d141b':Math.abs(x)<.32&&y<4.25&&y>3.75?'#241a20':q>.82?S:q<.14?K2:null,{seed:4,jit:.13}));
  add(mesh(loft([{y:2.2,rx:.95,rz:.6,z:-.75},{y:3.2,rx:1.2,rz:.7,z:-.7},{y:4.6,rx:1.5,rz:.9,z:-.8},{y:6.1,rx:.8,rz:.6,z:-.9}],{n:9,jag:.05}),K2));
  /* eyes: small, rolled down toward the mouth */
  for(const s of [-1,1]){add(glare([s*.66,4.42,.72],.74,s,accent,{h:.34,tilt:.46,rot:[.12,s*.3,0]}));add(aim(mesh(spike(.62,1.55,{d:.55}),K2,{seed:4}),[s*.12,4.74,1.02],[s*1,.44,-.35]),aim(mesh(spike(.4,1.05,{d:.5}),S,{seed:5}),[s*.35,3.92,1.0],[s*1,-.12,-.35]));
    /* crown of horns */
    add(horn([s*.95,5.75,-.2],[s*.6,1,.1],2.3,.36,'#877a6d',{curl:[-s*.32,.2,.25],rings:7}),horn([s*1.3,5.3,-.4],[s*1,.9,-.1],1.5,.27,K2,{curl:[-s*.35,.5,.1],rings:6}),horn([s*.42,6.0,.05],[s*.25,1,.3],1.2,.22,'#877a6d',{curl:[0,.1,.3]}));}
  add(horn([0,5.7,.5],[0,1,.7],.9,.2,S,{curl:[0,.6,0]}));
  /* torn cheeks: cords of flesh between the jaws */
  for(const s of [-1,1])for(let i=0;i<4;i++)add(mesh(tube(curve([[s*(1.3-i*.09),3.2,.0+i*.2],[s*(1.22-i*.06),2.2,.12+i*.19],[s*(1.16-i*.08),1.2,.1+i*.24]],5,u=>.07+.09*Math.abs(u-.5)*2),{n:5,seed:i}),i%2?'#6b2a28':'#4e1f24',{seed:i}));
  /* lower jaw, dropped to the floor */
  const J=[[1.75,[0,1.35],[.45,1.28],[.95,.9],[1.28,.1],[1.25,-.9]],[1.35,[0,1.5],[.5,1.42],[1.05,.98],[1.38,.1],[1.3,-.9]],[.75,[0,1.7],[.38,1.52],[.8,1.0],[1.12,.1],[1.05,-.9]],[.28,[0,1.62],[.22,1.45],[.52,.95],[.8,.1],[.75,-.8]],[.1,[0,1.0],[.2,.95],[.4,.7],[.5,.1],[.5,-.7]]].map(q=>q.slice(1).map(c=>[c[0],q[0],c[1]]));
  add(fur(mirrored(J),K,(x,y,z,q)=>q>.8?S:q<.15?K2:null,{seed:6,jit:.13}),place(mesh(oval(2.4,2.2,12),'#3c1218'),[0,1.6,.1],[-1.57,0,0]));
  /* throat: burning rings, nested deeper */
  add(mesh(oval(2.4,2.5,12,-.22,0,2.4),D),mesh(oval(1.9,2.0,12,-.16,0,2.45),'#5c1410',{kind:'glow'}),mesh(oval(1.45,1.6,12,-.12,0,2.45),'#a82414',{kind:'glow'}),mesh(oval(1.0,1.15,12,-.08,0,2.45),accent,{kind:'glow'}),mesh(oval(.62,.75,12,-.04,0,2.45),'#ffb27a',{kind:'glow'}));
  for(let i=0;i<18;i++){const a=i/18*6.283;add(aim(mesh(spike(.2,.52+(i%3)*.14,{d:.6}),i%2?C.bone:S,{seed:i}),[Math.cos(a)*1.08,2.42+Math.sin(a)*1.0,.02],[-Math.cos(a),-Math.sin(a),.55]));}
  /* shoulders heaped behind the jaw, quills and rags */
  for(const s of [-1,1]){for(let i=0;i<5;i++)add(aim(mesh(spike(.36,1.15-i*.12,{d:.6}),i%2?S:K2,{seed:i}),[s*(1.35+i*.17),1.05+i*.05,-.75+i*.08],[s*(.5+i*.2),1,-.25]));for(let i=0;i<5;i++)add(aim(mesh(spike(.34,1.0-i*.1,{d:.45}),i%2?K:S,{seed:i+9}),[s*(.25+i*.24),.5+i*.1,1.42-i*.24],[s*(.15+i*.18),-.55,.75]));for(let i=0;i<4;i++)add(aim(mesh(spike(.42,1.0+(i%2)*.3,{d:.4}),i%2?K2:K,{seed:i+3}),[s*(1.45-i*.12),5.0+i*.35,-.45],[s*1,.5+i*.25,-.5]));
    for(let i=0;i<3;i++)add(mesh(tube(curve([[s*(.35+i*.33),3.72,1.12-i*.16],[s*(.4+i*.33),3.45,1.2-i*.18],[s*(.38+i*.35),3.15,1.12-i*.18]],4,.05),{n:4}),S,{seed:i}));}
  /* front teeth */
  for(let i=0;i<11;i++){const u=(i/10-.5)*2,x=u*1.02,z=1.12-u*u*.55,l=[.6,.85,1.35,.55,.34,.26,.36,.5,1.25,.9,.55][i];add(aim(mesh(spike(.32,l,{d:.7}),i%3?C.bone:'#c2ae86',{seed:i}),[x,3.12,z],[u*.12,-1,.05]));}
  for(let i=0;i<11;i++){const u=(i/10-.5)*2,x=u*1.06,z=1.3-u*u*.62,l=[.65,1.05,.6,.3,.12,.1,.12,.3,.6,1.1,.6][i];add(aim(mesh(spike(.3,l,{d:.7}),i%3?C.bone:'#c2ae86',{seed:i+20}),[x,1.68,z],[u*.12,1,.05]));}
  /* tongue: a stair for it to stand on */
  add(mesh(tube(curve([[0,1.55,-.1],[0,1.72,.6],[.03,1.62,1.25],[.06,1.05,1.85],[.02,.55,1.95]],10,u=>.42*(1-u*.62)),{n:7,flat:.5}),'#8c2f2a',{seed:3}));
  /* THE DOUBT */
  const d=group(mesh(loft([{y:0,rx:.26,rz:.22},{y:.4,rx:.17,rz:.15},{y:.68,rx:.19,rz:.14},{y:.78,rx:.08,rz:.08}],{n:7,jag:.06}),'#e9e2d4'),mesh(loft([{y:.72,rx:.17,rz:.17},{y:.9,rx:.2,rz:.2,z:-.01},{y:1.08,rx:.14,rz:.15,z:-.03},{y:1.24,rx:.02,rz:.03,z:-.08}],{n:7,jag:.05}),'#f3ede0'),mesh(oval(.22,.26,7,.2,0,.9),'#0b0608'));
  for(const s of [-1,1])d.add(mesh(oval(.055,.05,5,.215,s*.05,.93),accent,{kind:'glow'}));d.add(limb([[-.17,.65,0,.05],[-.24,.48,.14,.045],[-.02,.8,.24,.035]],'#e9e2d4'),limb([[.17,.65,0,.05],[.26,.42,.03,.045],[.22,.24,.08,.035]],'#e9e2d4'));for(let i=0;i<5;i++)d.add(place(mesh(cloth(.16,.34,{nx:1,ny:2,torn:.4,seed:i}),'#cfc6b6'),[(i-2)*.1,.2,.16-Math.abs(i-2)*.03]));
  add(place(d,[.02,1.88,.78],[0,.12,0],.92));
  add(waves([0,2.72,.55],[0,0,0],[[.42,.5,2.6],[.62,.35,2.75],[.84,.2,2.9]],'#ffd0a8',.018));
  /* the giant's own hands, clamped over its ears */
  for(const s of [-1,1]){add(limb([[s*1.1,.75,-1.0,.62],[s*1.95,1.0,-.5,.5],[s*2.6,1.75,-.05,.3],[s*2.35,2.9,-.05,.33],[s*1.98,3.85,.0,.25]],K2,{seed:6,jag:.09}),aim(mesh(spike(.5,1.0),S),[s*2.55,1.7,-.1],[s*.8,-.55,-.2]));for(let i=0;i<4;i++)add(aim(mesh(spike(.26,.62-i*.08),S,{seed:i}),[s*(2.6-i*.12),2.1+i*.42,-.15],[s*1,.6,-.1]));
    add(mesh(rock(.5,5,.15),K,{at:[s*1.88,4.1,.02],scale:[.6,1,.95]}));
    add(fingers([.3,.1,-.12,-.36].map((v,i)=>[s*1.9,4.35+v*.3,.2+i*.02]),[[1.78,5.3,.42],[1.72,4.95,.75],[1.68,4.35,.85],[1.62,3.75,.8]].map((t,i)=>[[s*(t[0]+.12),t[1]-.25,t[2]-.15],[s*(t[0]-.22),t[1]+.12,t[2]+.12],[s*(t[0]-.55),t[1]+.28,t[2]+.2]]),.15,K,'#1b1418',4));
    add(cracks([[[s*1.0,5.55,.32],[s*.82,5.25,.72],[s*1.0,4.98,.9]],[[s*.25,5.85,.55],[s*.36,5.5,.78],[s*.2,5.2,.86],[s*.3,4.95,1.05]],[[s*1.1,1.4,.98],[s*.85,1.1,1.2],[s*.9,.75,1.12]],[[s*.3,1.3,1.52],[s*.42,1.0,1.56],[s*.28,.7,1.6]]],accent,.04));}
  add(shards([[-1.5,6.6,.2,.16],[1.62,6.75,.1,.2],[-1.05,7.2,.1,.12],[.75,7.3,.2,.1],[1.9,5.95,.3,.12],[-1.95,5.9,.3,.14]],K));
  add(ground(2.1,'#4a3c40'),shards([[-1.3,.12,1.2,.25],[1.25,.1,1.3,.2],[1.6,.15,.7,.28],[-1.7,.12,.5,.2]],K));
  add(motes(18,1.2,2,.5,7.5,accent,{size:.05}));
  return {root,az:.2,el:-.12};}
