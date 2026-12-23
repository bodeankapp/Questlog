/* The Snooze Button, Warden of the Warm Blanket: an ogre jailer grown into a cracked iron alarm clock whose dial has become a mouth. */
import {THREE,C,rng,loft,rock,ring,gem,box,mesh,group,place,plate,tube,spike,thorn,aim,limb,horn,glare,claw,fangs,motes,ground,cracks,hull,poly,geo} from '../bosskit.js';
import {spline,orient,chain,sheet,crag,grip,fissures,debris,shardHalo,stuffing} from './_big1.js';
export const accent='#ff8a2b';
export function build({echo}={}){const c=(a,b)=>echo?b:a,A=c('#ff8a2b','#d23cff'),HOT=c('#ffd27a','#ff9dff'),HIDE=c('#7c7259','#85799d'),HIDE2=c('#5f5848','#574d70'),IRON=c('#59606d','#4c4468'),DARK=c('#343843','#3a334d'),BR=c('#c08f3e','#94849f'),BR2=c('#8a5f2b','#5d4d78'),NAIL=c('#2b2523','#2a2138'),BONE=c(C.bone,'#efe6f2'),Q=c(['#46566f','#6a3b34','#9a8a68','#38455c','#6d5638'],['#4b3a6e','#6e2f6f','#a99ab8','#372c55','#5a4a78']),root=group(),r=rng(12),add=(...m)=>root.add(...m);
  add(ground(2.15,c('#4b4650','#3b3350')));
  /* legs: thick, bowed, iron greaves */
  for(const s of [-1,1]){const x=s*.98;add(limb([[s*.62,2.0,-.05,.66],[x+s*.1,1.2,.28,.54],[x,.42,.05,.36]],HIDE,{seed:4,n:8}));
    add(mesh(loft([{y:.32,rx:.5,rz:.5,z:.08},{y:.62,rx:.54,rz:.55,z:.12},{y:1.05,rx:.66,rz:.66,z:.24}],{n:8,seed:6,jag:.03,cap:false}),IRON,{kind:'metal',at:[x,0,0],seed:5}));for(const y of [.4,.95])add(mesh(ring(.56+(y-.4)*.2,.06,{n:9,m:4}),BR2,{kind:'metal',at:[x,y,.1+(y-.4)*.2],rot:[Math.PI/2,0,0]}));
    for(let i=0;i<3;i++)add(horn([x+(i-1)*.3,1.0,.78],[(i-1)*.4,.7,.7],.45,.12,BR,{kind:'metal',rings:3}));
    add(mesh(hull([{z:-.42,h:[[0,.42],[.3,.36],[.34,0],[0,0]]},{z:.2,h:[[0,.5],[.4,.38],[.46,0],[0,0]]},{z:.72,h:[[0,.25],[.42,.2],[.5,0],[0,0]]}],{jag:.04,seed:8}),HIDE2,{at:[x,0,.05],seed:9}));for(let i=0;i<3;i++)add(horn([x+(i-1)*.31,.14,.7],[(i-1)*.25,.15,1],.42,.15,NAIL,{curl:[0,-.35,0],rings:3}));}
  /* ogre back and hips behind the clock */
  add(mesh(loft([{y:1.55,rx:1.0,rz:.8,z:-.1},{y:2.3,rx:1.35,rz:1.0,z:-.35},{y:3.3,rx:1.6,rz:1.1,z:-.45},{y:4.2,rx:1.45,rz:.95,z:-.3},{y:4.75,rx:.7,rz:.6,z:-.05}],{n:11,jag:.04,seed:3}),HIDE,{seed:3}));
  /* torn blanket: loin strips and belt */
  add(mesh(ring(1.06,.16,{n:14,m:4}),C.strap,{at:[0,1.72,0],rot:[Math.PI/2,0,0],scale:[1,.9,1]}));
  add(sheet((u,v)=>{const a=(u-.5)*2.6;return [Math.sin(a)*(1.12+v*.12),1.8-v*1.35,Math.cos(a)*(1.02+v*.3)];},9,4,(i,j)=>Q[(i*2+j*3)%5],{torn:.4,seed:4,wave:.04}));
  /* the clock: drum, rim, dial, hands, maw */
  const T=group();T.add(mesh(loft([{y:-.95,rx:1.1,rz:1.1},{y:-.7,rx:1.42,rz:1.42},{y:.35,rx:1.52,rz:1.52},{y:.62,rx:1.5,rz:1.5}],{n:16,jag:.015,seed:2}),IRON,{kind:'metal',rot:[Math.PI/2,0,0],seed:2}));
  T.add(mesh(ring(1.44,.17,{n:18,m:5}),BR2,{kind:'metal',at:[0,0,.62],seed:3}),mesh(ring(1.2,.05,{n:18,m:4}),DARK,{kind:'metal',at:[0,0,.7]}));for(let i=0;i<18;i++){const a=i/18*6.283+.17;T.add(mesh(gem(.075,1),BR,{kind:'metal',at:[Math.cos(a)*1.45,Math.sin(a)*1.45,.8],rot:[1.57,0,0]}));}
  T.add(mesh(poly(Array.from({length:18},(_,i)=>[Math.cos(i/18*6.283)*1.36,Math.sin(i/18*6.283)*1.36]),.6),c('#24140d','#5a1c8c'),{kind:c('matte','glow'),jit:.05,grad:0}));
  const mouth=u=>{const x=-1.06+2.12*u,k=Math.sqrt(Math.max(0,1-Math.pow((x/1.08),2)));return [x,.0-.42*Math.pow(Math.abs(x),1.7),-.99+.46*x*x+.03*k];};/* x, upper lip y, lower lip y */
  const inMaw=(x,y)=>{if(Math.abs(x)>1.02)return false;const m=mouth((x+1.06)/2.12);return y<m[1]&&y>m[2];};
  /* dial of cracked enamel plates */
  for(let i=0;i<20;i++)for(let b=0;b<3;b++){const a0=i/20*6.283,a1=(i+1)/20*6.283,q0=[.0,.5,.88][b],q1=[.5,.88,1.3][b],am=(a0+a1)/2,qm=(q0+q1)/2;if(inMaw(Math.cos(am)*qm,Math.sin(am)*qm))continue;const loose=echo&&(i*7+b*5)%4===0,z=.72+(1.3-qm)*.07,g=.012,p=[[q0,a0+g],[q1,a0+g],[q1,a1-g],[q0,a1-g]].map(([q,a])=>[Math.cos(a)*q,Math.sin(a)*q]);if((i*11+b*3)%23===4&&!echo)continue;
    T.add(place(group(mesh(plate(b?p:p.slice(1),.07),(i+b)%5===0?c('#a8946a','#b7a9c0'):c('#d9c89b','#e4dbea'),{seed:i*3+b,jit:.07,grad:0})),loose?[Math.cos(am)*.32*(b+1)*.6,Math.sin(am)*.3*(b+1)*.6,z+.25+r()*.5]:[0,0,z+(r()-.5)*.03],loose?[(r()-.5)*.9,(r()-.5)*.9,0]:[(r()-.5)*.03,(r()-.5)*.03,0]));}
  for(let i=0;i<12;i++){const a=i/12*6.283;if(inMaw(Math.cos(a)*1.0,Math.sin(a)*1.0))continue;T.add(place(mesh(box(i%3?.07:.13,i%3?.2:.3,.07),NAIL,{jit:.03}),[Math.cos(a)*1.08,Math.sin(a)*1.08,.8],[0,0,a-1.57]));}
  const lipU=[],lipL=[];for(let i=0;i<=12;i++){const m=mouth(i/12);lipU.push([m[0],m[1]+(i%2?.05:-.02),.84+.1*(1-m[0]*m[0]),i%12?.075:.03]);lipL.push([m[0],m[2]-(i%2?.05:0),.9+.24*(1-m[0]*m[0]),i%12?.12:.04]);}
  const back=[];for(let i=0;i<=12;i++){const m=mouth(i/12);back.push([m[0],m[1]]);}for(let i=12;i>=0;i--){const m=mouth(i/12);back.push([m[0],m[2]]);}const sc=(k,dy)=>back.map(p=>[p[0]*k,(p[1]+.45)*k-.45+dy]);
  T.add(mesh(poly(back,.76),c('#5a1206','#4a0f70'),{kind:'glow'}),mesh(poly(sc(.72,-.08),.775),c('#c33a0c','#a02ae0'),{kind:'glow'}),mesh(poly(sc(.42,-.12),.79),HOT,{kind:'glow'}));
  T.add(mesh(tube(lipU,{n:5,jag:.1}),IRON,{kind:'metal'}),mesh(tube(lipL,{n:6,jag:.1}),IRON,{kind:'metal'}));
  for(let i=1;i<12;i++){const m=mouth(i/12),b=1-m[0]*m[0];T.add(horn([m[0],m[1]-.02,.88+.1*b],[(i%2-.5)*.1,-1,.12],(i%2?.52:.32)*(.6+.5*b),.105,BONE,{curl:[0,0,-.15],rings:3,seed:i}));if(i>1&&i<11)T.add(horn([m[0]+.08,m[2]+.03,.92+.24*b],[(i%2-.5)*.1,1,.1],(i%2?.3:.48)*(.6+.5*b),.11,BONE,{curl:[0,0,-.2],rings:3,seed:i+20}));}
  for(let i=0;i<9;i++){const m=mouth((i+.5)/9);T.add(aim(mesh(spike(.2,.3+(i%3)*.08,{d:.3}),IRON,{kind:'metal',seed:i}),[m[0],m[2]-.06,.96+.18*(1-m[0]*m[0])],[m[0]*.5,-.8,.75]));}
  /* hands stand at five to; the long one is a spear */
  T.add(place(mesh(plate([[-.05,-.2],[.05,-.2],[.05,.55],[.16,.55],[0,.98],[-.16,.55],[-.05,.55]],.07,{bevel:.02}),DARK,{kind:'metal'}),[0,.24,.93],[0,0,.52]),place(mesh(plate([[-.07,-.15],[.07,-.15],[.07,.35],[.2,.35],[0,.72],[-.2,.35],[-.07,.35]],.08,{bevel:.02}),DARK,{kind:'metal'}),[0,.24,.98],[0,0,-.12]),mesh(gem(.14,.8),BR,{kind:'metal',at:[0,.24,1.04]}));
  T.add(cracks([[[.1,.1,.86],[.4,.35,.86],[.5,.7,.83],[.8,.95,.8],[.85,1.2,.78]],[[-.1,.0,.86],[-.5,.2,.85],[-.75,.12,.83],[-1.1,.4,.79],[-1.3,.35,.8]],[[.5,.6,.84],[.85,.5,.82],[1.15,.62,.8]]],A,.03));
  add(place(T,[0,2.98,.42],[.05,0,.05]));
  /* bells as shoulder armour, on straps, with spikes */
  for(const s of [-1,1]){const B=group(mesh(loft([{y:-.12,rx:1.02,rz:1.02},{y:.02,rx:.98,rz:.98},{y:.2,rx:.84,rz:.84},{y:.58,rx:.72,rz:.72},{y:.88,rx:.48,rz:.48},{y:1.0,rx:.16,rz:.16}],{n:12,jag:.012,seed:5+s}),BR,{kind:'metal',seed:5}),mesh(ring(1.0,.07,{n:14,m:4}),BR2,{kind:'metal',at:[0,-.08,0],rot:[Math.PI/2,0,0]}),mesh(ring(.79,.05,{n:14,m:4}),DARK,{kind:'metal',at:[0,.34,0],rot:[Math.PI/2,0,0]}),mesh(gem(.17,1),DARK,{kind:'metal',at:[0,1.05,0]}));
    for(let i=0;i<7;i++){const a=i/7*6.283+.3;B.add(horn([Math.cos(a)*.7,.55,Math.sin(a)*.7],[Math.cos(a),.75,Math.sin(a)],.42,.12,DARK,{kind:'metal',rings:3,curl:[0,.3,0]}));}
    B.add(horn([0,1.05,0],[0,1,0],.55,.13,DARK,{kind:'metal',rings:3}));B.add(cracks([[[.55*s,.75,.35],[.6*s,.5,.5],[.45*s,.3,.72],[.6*s,.05,.82]]],A,.03));
    add(place(B,[s*1.52,4.02,.1+(s<0?.05:0)],[.12,0,-s*.42],s<0?1:.94));}
  /* alarm handle arching behind the head, snapped, with the striker */
  if(!echo){const H=[];for(let i=0;i<=8;i++){const a=2.75-i/8*1.75;H.push([Math.cos(a)*1.25,4.75+Math.sin(a)*1.25,-.35,.10]);}add(mesh(tube(H,{n:5}),BR2,{kind:'metal'}),mesh(rock(.24,4,.1),DARK,{kind:'metal',at:[.72,5.9,-.35]}));}
  else add(place(shardHalo(1.95,14,'#9c8db4','#ffb0ff',{gap:[8,3,4],thorns:.24,w:.17}),[0,5.05,-.75],[-.1,0,.2]));
  /* arms */
  const RA=[[-1.5,3.85,.05,.62],[-2.0,3.1,.35,.5],[-1.72,3.75,1.15,.36]],LA=[[1.5,3.75,.05,.62],[2.05,2.75,.3,.52],[1.85,1.95,1.05,.36]];
  add(limb(RA,HIDE,{seed:11,n:8,muscle:.2}),limb(LA,HIDE,{seed:13,n:8,muscle:.2}));
  /* forearm irons */
  for(const [a,b] of [[RA[1],RA[2]],[LA[1],LA[2]]]){const d=[0,1,2].map(i=>b[i]-a[i]),m=orient(group(mesh(loft([{y:-.35,rx:.62,rz:.62},{y:.0,rx:.58,rz:.58},{y:.38,rx:.46,rz:.46}],{n:8,cap:false,jag:.03,seed:7}),IRON,{kind:'metal'}),mesh(ring(.6,.06,{n:9}),BR2,{kind:'metal',at:[0,-.33,0],rot:[1.57,0,0]}),mesh(ring(.47,.06,{n:9}),BR2,{kind:'metal',at:[0,.36,0],rot:[1.57,0,0]}),[0,1,2,3].map(i=>horn([Math.cos(i*1.57+.4)*.55,0,Math.sin(i*1.57+.4)*.55],[Math.cos(i*1.57+.4),-.5,Math.sin(i*1.57+.4)],.36,.1,BR,{kind:'metal',rings:3}))),[0,1,2].map(i=>a[i]+d[i]*.55),d);add(m);}
  /* maul: a tower bell on its side, clapper out like a tongue */
  const mb=[-1.35,2.3,1.75],mt=[-2.0,6.15,.95],md=[0,1,2].map(i=>mt[i]-mb[i]),M=group();const L=Math.hypot(...md);
  M.add(mesh(tube([[0,-.2,0,.1],[0,L*.5,0,.12],[0,L+.5,0,.13]],{n:6,jag:.05}),c(C.wood,'#3d2f52')),mesh(gem(.2,1.4),BR2,{kind:'metal',at:[0,-.25,0]}));for(let i=0;i<6;i++)M.add(mesh(ring(.14,.035,{n:6,m:3}),C.leatherDark,{at:[0,1.1+i*.13,0],rot:[1.57+.2,0,0]}));
  const MB=group(mesh(loft([{y:-.95,rx:.86,rz:.86},{y:-.8,rx:.82,rz:.82},{y:-.6,rx:.66,rz:.66},{y:.1,rx:.55,rz:.55},{y:.5,rx:.5,rz:.5},{y:.62,rx:.3,rz:.3}],{n:12,seed:3,cap:true}),BR,{kind:'metal',seed:4}),mesh(ring(.85,.08,{n:14}),BR2,{kind:'metal',at:[0,-.92,0],rot:[1.57,0,0]}),mesh(ring(.6,.08,{n:12}),DARK,{kind:'metal',at:[0,-.25,0],rot:[1.57,0,0]}),mesh(ring(.55,.08,{n:12}),DARK,{kind:'metal',at:[0,.25,0],rot:[1.57,0,0]}),mesh(poly(Array.from({length:12},(_,i)=>[Math.cos(i*.5236)*.72,Math.sin(i*.5236)*.72])),'#1a100c',{at:[0,-.97,0],rot:[1.57,0,0]}),mesh(crag(.36,3),DARK,{kind:'metal',at:[0,-1.2,0]}));
  for(let i=0;i<6;i++){const a=i*1.047;MB.add(horn([Math.cos(a)*.25,-1.22,Math.sin(a)*.25],[Math.cos(a),-.5,Math.sin(a)],.32,.1,IRON,{kind:'metal',rings:3}));}MB.add(horn([0,.55,0],[0,1,0],.95,.26,DARK,{kind:'metal',curl:[0,0,.2]}));MB.add(cracks([[[.3,-.8,.72],[.2,-.5,.6],[.35,-.2,.5],[.15,.1,.56]]],A,.035));
  M.add(place(MB,[0,L+.05,0],[0,.5,Math.PI/2]));M.add(place(grip(1.0,HIDE2,NAIL),[0,1.95,0],[0,2.7,0]));add(orient(M,mb,md,[0,0,1]));
  /* free hand: open claw towards you, shackled */
  add(claw([1.86,1.98,1.02],[-.12,-.75,.75],.95,HIDE2,NAIL,{n:4,side:1,curl:.75}));
  add(chain([[1.95,2.3,1.3],[2.25,1.5,1.35],[2.1,.75,1.2],[1.75,.12,1.35],[1.2,.1,1.7]],.15,IRON));add(chain([[-1.3,3.3,1.25],[-.8,2.05,1.55],[0,1.62,1.62],[.75,1.95,1.55],[1.4,3.3,1.2]],.16,DARK));
  /* padlock on the belt chain */
  add(place(group(mesh(box(.42,.4,.18,{top:.85}),BR,{kind:'metal'}),mesh(ring(.15,.045,{n:6,arc:3.14}),IRON,{kind:'metal',at:[0,.18,0]}),mesh(plate([[-.03,-.09],[.03,-.09],[.05,.07],[-.05,.07]],.02),'#140c08',{at:[0,0,.1]})),[0,1.32,1.62],[0,0,.12]));
  /* patchwork blanket cloak */
  add(sheet((u,v)=>{const a=Math.PI+(u-.5)*3.5,q=1.45+v*.62+Math.sin(u*19)*.09*v;return [Math.sin(a)*q*1.12,4.45-v*4.35-.15*Math.abs(u-.5),Math.cos(a)*q*.8-.2];},14,9,(i,j)=>(j>6&&(i*5+j)%7===0)?null:Q[(i*3+j*2+((i*j)%3))%5],{torn:.16,seed:9,wave:.05}));
  for(let i=0;i<13;i++){const a=(i/12-.5)*4.6;add(orient(mesh(spike(.62,1.0+(i%3)*.18,{d:.35}),Q[i%5],{seed:i}),[Math.sin(a)*.62,4.78,Math.cos(a)*.42+.12],[Math.sin(a)*1.0,-.72,Math.cos(a)*.6],[Math.sin(a),1,Math.cos(a)]));}
  /* head: low, heavy jaw, iron brow band */
  const h=group();h.add(mesh(hull([{z:-.55,h:[[0,.4],[.36,.28],[.42,-.1],[.26,-.4],[0,-.4]]},{z:-.05,h:[[0,.62],[.46,.44],[.56,.02],[.42,-.42],[0,-.44]]},{z:.34,h:[[0,.5],[.4,.38],[.5,.12],[.4,-.3],[0,-.34]]},{z:.5,h:[[0,.3],[.3,.28],[.36,.02],[.3,-.2],[0,-.22]]}],{jag:.04,seed:3}),HIDE,{seed:3}));
  h.add(mesh(hull([{z:-.3,h:[[0,-.2],[.46,-.12],[.52,-.4],[.34,-.62],[0,-.62]]},{z:.3,h:[[0,-.25],[.5,-.2],[.56,-.42],[.38,-.72],[0,-.74]]},{z:.68,h:[[0,-.3],[.34,-.26],[.4,-.42],[.26,-.64],[0,-.66]]}],{jag:.05,seed:5}),HIDE2,{seed:5}));
  h.add(mesh(poly([[-.4,-.12],[.4,-.12],[.36,-.3],[-.36,-.3]],.52),c('#3a0d06','#5a1590'),{kind:'glow'}));
  h.add(mesh(hull([{z:.3,h:[[0,.22],[.1,.2],[.16,0],[0,-.02]]},{z:.7,h:[[0,.04],[.13,.02],[.19,-.12],[0,-.14]]}],{seed:2}),HIDE,{seed:6}));
  h.add(mesh(hull([{z:.1,h:[[0,.66],[.5,.44],[.56,.24],[0,.3]]},{z:.56,h:[[0,.42],[.42,.36],[.44,.2],[0,.14]]},{z:.66,h:[[0,.32],[.3,.3],[.3,.22],[0,.12]]}],{seed:7}),IRON,{kind:'metal',seed:7}));
  h.add(fangs([0,-.12,.52],.62,6,.2,{bow:.1,color:BONE}),fangs([0,-.3,.56],.6,7,.2,{dir:1,bow:.12,color:BONE}));for(const s of [-1,1]){h.add(horn([s*.36,-.4,.56],[s*.55,.8,.4],.5,.12,BONE,{curl:[0,.2,-.4]}),glare([s*.235,.12,.6],.36,s,HOT,{h:.34,tilt:.46,rot:[0,s*.4,0],pupil:c('slit','')}),horn([s*.42,.42,0],[s*1,.35,-.05],1.05,.22,c('#6b5a42','#d9cfe0'),{curl:[0,.75,.15],rings:6}),aim(mesh(spike(.28,.62,{d:.3}),HIDE2),[s*.5,.1,-.1],[s,-.05,-.45]));if(echo)h.add(horn([s*.25,.55,-.15],[s*.45,1,-.2],.95,.16,'#d9cfe0',{curl:[s*.2,.4,.1]}),horn([s*.48,.0,-.2],[s*1,-.2,-.1],.6,.14,'#d9cfe0',{curl:[0,.8,.2]}));for(const x of [.15,.38])h.add(mesh(gem(.05,1),BR,{kind:'metal',at:[s*x,.4-x*.12,.6-x*.18]}));}
  for(let i=0;i<4;i++)h.add(mesh(box(.03,.16,.03),NAIL,{at:[-.3+i*.05,-.48+i*.07,.62],rot:[0,0,.9]}));
  add(place(h,[0,5.0,.8],[.14,-.05,.06],1.3));
  if(echo){add(fissures(spline(RA,14),5,A,{t:.045}),fissures(spline(LA,14),5,A,{t:.045}),debris(22,1.7,2.5,.6,6.2,'#7f758e',A,{size:.17}));for(const s of [-1,1])add(fissures(spline([[s*.62,2.0,0,.62],[s*1.08,1.2,.28,.7],[s*.98,.42,.1,.55]],12),4,A,{t:.045}));}
  else add(stuffing([1.25,.35,-1.0],.16,5,'#cdbd98'));
  add(motes(c(18,30),1.2,2.4,.3,5.6,A,{size:.05}));
  return {root,az:.3,el:-.05,accent:echo?A:undefined};}
