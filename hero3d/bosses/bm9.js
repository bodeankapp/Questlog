/* Echo of the Quiet Quit: a suit of office armour that still turns up. Nobody has been inside for a long time. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cloth,oval,poly,box,cracks} from '../bosskit.js';
import {curve,beam,shards,arcPlate,sheet,chain,fingers} from './_beyond.js';
export const accent='#35dfe0';
export function build(){const I='#a3afbf',I2='#7b899d',T='#8c7f68',V='#121821',root=group(),add=(...m)=>root.add(...m),r=rng(13);
  const shell=(rows,c,o)=>mesh(sheet(rows.map(([y,rx,rz,z,o0])=>{const p=[];for(let i=0;i<=12;i++){const a=o0+(6.283-2*o0)*i/12;p.push([Math.sin(a)*rx,y,Math.cos(a)*rz+z]);}return p;})),c,o);
  /* the empty breastplate, burst open down the middle: outer and inner skin */
  const B=[[2.35,.72,.56,-.1],[2.8,.88,.68,0],[3.4,1.22,.92,.05],[4.0,1.44,.95,-.05],[4.45,1.17,.74,-.15],[4.72,.55,.5,-.1]],W='#0b1a24';
  const at=(k,a,g=1)=>{const b=B[Math.floor(k)],c=B[Math.min(5,Math.floor(k)+1)],t=k%1,m=b.map((v,i)=>v+(c[i]-v)*t);return [Math.sin(a)*m[1]*g,m[0],Math.cos(a)*m[2]*g+m[3]];};
  const patch=(k0,k1,a0,a1,g,c,o)=>mesh(sheet([0,.5,1].map(v=>[0,.33,.67,1].map(u=>at(k0+(k1-k0)*v,a0+(a1-a0)*u,g+(v===.5&&u>.1&&u<.9?.035:0))))),c,o);
  /* only the back is whole; inside it the void, brighter toward the hole in the middle */
  add(mesh(sheet(B.map((b,k)=>Array.from({length:9},(_,i)=>at(k,1.7+i/8*2.88)))),I2,{kind:'metal'}),mesh(sheet(B.map((b,k)=>Array.from({length:9},(_,i)=>at(k,1.5+i/8*3.28,.95)))),'#0b3843',{kind:'glow'}));
  add(mesh(oval(1.75,2.05,11,-.42,0,3.55),'#11606b',{kind:'glow'}),mesh(oval(1.35,1.65,11,-.38,0,3.55),'#2cc4c8',{kind:'glow'}),mesh(oval(1.12,1.4,11,-.34,0,3.55),W,{jit:.01,grad:0}));
  for(let i=0;i<12;i++)add(mesh(gem(.03+.02*(i%3),1.5),i%3?accent:'#e6ffff',{kind:'glow',at:[Math.sin(i*2.4)*.42,3.55+Math.cos(i*1.7)*.55,-.28]}));
  /* front plates have let go and drift, edges catching the light */
  for(const s of [-1,1]){[[3.05,4.35,.66,1.25,1.1,I],[3.05,4.2,1.36,2.0,1.08,I2],[1.75,2.85,.72,1.2,1.13,I2],[1.75,2.85,1.32,1.95,1.06,I],[.35,1.55,.62,1.15,1.1,I],[.35,1.55,1.27,1.95,1.05,I2]].forEach(([a,b,c,d,g,col],i)=>{const o=(s>0?.05:0)+(i%2)*.03;add(patch(a,b,s*c,s*d,g+o,col,{kind:'metal',seed:i+3}),patch(a+.05,b-.05,s*(c+.03),s*(d-.03),g+o-.05,'#17808a',{kind:'glow'}));
      const p=at(a+.2,s*(c+.1),g+o+.04);add(mesh(rock(.05,i,.1),T,{kind:'metal',at:p}));});
    /* lapels, collar of a white shirt nobody wears */
    add(mesh(sheet([[[s*.24,4.78,.5],[s*.66,4.72,.42]],[[s*.72,4.2,.98],[s*1.2,4.3,.8]],[[s*.72,3.98,1.06],[s*1.02,4.0,.95]],[[s*.84,3.9,1.02],[s*1.2,3.86,.86]],[[s*.72,3.2,1.12],[s*.78,3.2,1.1]]]),'#3a4354',{kind:'metal',seed:6}));
    add(mesh(plate([[0,0],[s*.46,.2],[s*.5,-.12],[s*.2,-.42]],.06,{bevel:.015}),'#ece5d4',{at:[s*.05,4.72,.66],rot:[-.35,s*.25,0]}));}
  /* tie: the only thing still in one piece */
  const TR='#b8432c';add(mesh(plate([[-.17,.14],[.17,.14],[.1,-.18],[-.1,-.18]],.16,{bevel:.03}),TR,{at:[0,4.58,.86],rot:[-.2,0,0]}),mesh(sheet([[[-.09,4.45,.92],[0,4.45,.98],[.09,4.45,.92]],[[-.16,3.75,1.18],[.01,3.75,1.25],[.18,3.75,1.18]],[[-.22,2.95,1.26],[.03,2.95,1.33],[.26,2.95,1.24]],[[-.24,2.5,1.2],[.05,2.48,1.27],[.3,2.6,1.17]],[[-.02,2.12,1.13],[.06,2.05,1.15],[.12,2.14,1.13]]]),TR,{seed:4}));for(let i=0;i<4;i++){const y=3.95-i*.38,w=.13+i*.032,z=1.21+i*.045;add(mesh(poly([[-w,y-.08],[w+.02,y+.1],[w+.02,y+.2],[-w,y+.02]],z),'#efe2c2'));}
  /* belt, faulds, torn coat tails */
  add(mesh(ring(.72,.1,{n:12}),'#3b2c28',{at:[0,2.32,-.1],rot:[1.57,0,0],scale:[1,.8,1.4]}),mesh(plate([[-.18,-.14],[.18,-.14],[.18,.14],[-.18,.14]],.1,{bevel:.02}),T,{kind:'metal',at:[0,2.32,.5]}));
  for(let i=0;i<9;i++){const a=(i-4)*.62;add(aim(mesh(plate([[-.25,0],[.25,0],[.29,.55],[0,.82],[-.29,.55]],.07,{bevel:.02}),i%2?I2:I,{kind:'metal',seed:i}),[Math.sin(a)*.66,2.28,Math.cos(a)*.52-.1],[Math.sin(a)*.42,-1,Math.cos(a)*.35],a));}
  for(let i=0;i<7;i++){const a=1.35+i*.6;add(place(mesh(cloth(.72,2.0-(i%2)*.35,{nx:3,ny:5,torn:.35,seed:i,wave:.1}),i%2?'#2a3444':'#364458',{seed:i}),[Math.sin(a)*.72,2.35,Math.cos(a)*.55-.12],[.1,a,0]));}
  /* legs: plates that hang in the air where legs should be */
  for(const s of [-1,1]){add(place(mesh(loft([{y:0,rx:.27,rz:.29},{y:.35,rx:.37,rz:.38},{y:.78,rx:.33,rz:.34}],{n:8,jag:.03}),I,{kind:'metal'}),[s*.58,1.33,.02],[-.18,0,s*.1]),place(mesh(loft([{y:0,rx:.3,rz:.36},{y:.2,rx:.24,rz:.26},{y:.72,rx:.33,rz:.32},{y:.8,rx:.26,rz:.26}],{n:8,jag:.03}),I2,{kind:'metal'}),[s*.72,.28,.0],[.06,0,s*.04]),aim(mesh(spike(.4,.62,{d:.5}),T,{kind:'metal'}),[s*.68,1.08,.28],[s*.12,1,.5]));
    add(mesh(tube([[s*.62,1.5,0,.08],[s*.7,1.0,.02,.06],[s*.72,.4,0,.08]],{n:5}),accent,{kind:'glow'}));add(place(mesh(loft([{y:0,rx:.32,rz:.55,z:.15},{y:.16,rx:.3,rz:.5,z:.12},{y:.34,rx:.2,rz:.24,z:-.05}],{n:8}),I,{kind:'metal'}),[s*.76,0,.12],[0,s*.25,0]));for(let i=0;i<3;i++)add(horn([s*(.7+i*.12),.1,.66],[s*.2+(i-1)*.2,-.05,1],.3,.09,T,{kind:'metal',rings:3}));
    /* slumped pauldrons, spiked with rank */
    for(let k=0;k<3;k++)add(place(mesh(loft([{y:-.35,rx:.72-k*.08,rz:.7-k*.06},{y:.0,rx:.62-k*.08,rz:.6-k*.06},{y:.24,rx:.25,rz:.28}],{n:9,jag:.05,seed:k+2}),k%2?I2:I,{kind:'metal',seed:k}),[s*(1.42+k*.16),4.3-k*.33,-.05],[.1,0,-s*(.42+k*.16)]));
    for(let i=0;i<4;i++)add(horn([s*(1.05+i*.22),4.52-i*.1,-.1],[s*(.25+i*.24),1,-.12],1.15-i*.2,.15,i%2?T:I2,{kind:'metal',curl:[s*.1,.3,-.1]}));}
  /* left arm hangs, dragging a blade; right arm has come loose and nobody noticed */
  add(place(mesh(loft([{y:0,rx:.26,rz:.26},{y:.85,rx:.32,rz:.32}],{n:7}),I2,{kind:'metal'}),[-1.72,2.75,.1],[.1,0,-.06]),place(mesh(loft([{y:0,rx:.24,rz:.24},{y:.7,rx:.38,rz:.38},{y:.85,rx:.3,rz:.3}],{n:8}),I,{kind:'metal'}),[-1.68,1.75,.38],[.3,0,0]),mesh(tube([[-1.7,3.5,.05,.09],[-1.7,2.65,.12,.06],[-1.66,1.8,.42,.09]],{n:5}),accent,{kind:'glow'}),claw([-1.66,1.8,.42],[.02,-1,.15],.72,I2,T,{n:4,side:-1,curl:.8}));
  add(place(group(mesh(plate([[-.15,.2],[.15,.2],[.17,1.6],[.05,1.75],[.13,1.95],[.1,2.5],[0,2.9],[-.12,2.45],[-.16,1.6]],.09,{bevel:.03}),'#8b98a8',{kind:'metal'}),mesh(plate([[-.42,.08],[.42,.08],[.34,.24],[-.34,.24]],.14,{bevel:.03}),T,{kind:'metal'}),mesh(tube([[0,-.4,0,.07],[0,.1,0,.07]],{n:6}),'#3b2c28')),[-1.6,1.3,.8],[Math.PI-.95,-.25,-.12],.98));
  const am=group(mesh(loft([{y:0,rx:.25,rz:.25},{y:.8,rx:.38,rz:.38},{y:.95,rx:.28,rz:.28}],{n:8}),I,{kind:'metal'}),mesh(oval(.5,.5,8),accent,{kind:'glow',at:[0,.96,0],rot:[1.57,0,0]}),claw([0,.05,0],[0,-1,.1],.78,I2,T,{n:4,side:1,curl:.55}),aim(mesh(spike(.25,.6),T,{kind:'metal'}),[.25,.8,-.1],[.8,.5,-.3]));add(place(am,[1.72,2.05,.75],[-.55,0,.22],1.05));
  add(place(mesh(loft([{y:0,rx:.24,rz:.24},{y:.7,rx:.33,rz:.33}],{n:7}),I2,{kind:'metal'}),[1.72,3.05,.05],[0,0,.1]));add(shards([[1.75,2.95,.35,.09],[1.95,3.05,.5,.07],[1.55,3.08,.55,.06]],T,{kind:'metal'}));
  /* helmet adrift above the collar, tipped forward: visor with nothing behind but two tired lights */
  add(mesh(loft([{y:4.6,rx:.56,rz:.5},{y:4.85,rx:.64,rz:.58},{y:4.9,rx:.58,rz:.52}],{n:10,jag:.03}),I2,{kind:'metal'}),mesh(oval(1.0,.9,9),'#0f5f69',{kind:'glow',at:[0,4.87,0],rot:[1.57,0,0]}));
  const h=group(),hs=(o0,g,c,o)=>mesh(sheet([[-.62,.5,.52,.06],[-.25,.64,.68,.03],[.3,.7,.72,0],[.72,.52,.56,-.06],[.98,.12,.18,-.1]].map(([y,a,b,z],k)=>Array.from({length:11},(_,i)=>{const q=(k>2?.35:o0)+(6.283-2*(k>2?.35:o0))*i/10;return [Math.sin(q)*a*g,y,Math.cos(q)*b*g+z];}))),c,o);
  h.add(hs(.95,1,I,{kind:'metal',seed:4}),hs(.95,.93,'#0e4a56',{kind:'glow'}),mesh(oval(1.1,1.2,10,-.2,0,.0),'#1b98a0',{kind:'glow'}),mesh(oval(.96,1.04,10,-.15,0,.0),W,{jit:.01,grad:0}));
  for(const s of [-1,1]){h.add(glare([s*.29,-.02,.42],.62,s,accent,{h:.32,tilt:.34,socket:W}));h.add(mesh(tube([[s*.42,-.68,.42,.05],[s*.6,-.25,.44,.07],[s*.62,.3,.46,.07],[s*.36,.66,.5,.07],[0,.6,.72,.08]],{n:4}),T,{kind:'metal'}));
    /* visor and cheek plates floating off the face */
    h.add(mesh(sheet([[[0,.12,1.0],[s*.42,.4,.86],[s*.92,.62,.3]],[[0,.42,1.02],[s*.4,.62,.84],[s*.98,.98,.18]],[[0,.78,.84],[s*.34,.88,.66],[s*.72,1.12,.1]]]),I,{kind:'metal',seed:5}),mesh(sheet([[[s*.2,-.3,.98],[s*.56,-.24,.76],[s*.86,-.02,.25]],[[s*.12,-.62,1.04],[s*.44,-.58,.78],[s*.76,-.36,.2]],[[s*.06,-1.02,.86],[s*.28,-.92,.66],[s*.52,-.74,.2]]]),I2,{kind:'metal',seed:6}));for(let i=0;i<3;i++)h.add(beam([s*(.24+i*.12),-.38+i*.03,1.02-i*.08],[s*(.2+i*.11),-.74+i*.05,1.02-i*.09],.022,accent,{kind:'glow'}));}
  for(let i=0;i<6;i++)h.add(aim(mesh(spike(.3,1.25-i*.13,{d:.3}),i%2?'#b8432c':'#7e3026',{seed:i}),[0,1.0-i*.16,-.1-i*.13],[0,1,-.55-i*.2]));
  h.add(shards([[-1.0,.95,.2,.13],[-.85,1.3,0,.09],[1.05,.7,.1,.12],[1.0,-.4,.3,.1]],I,{kind:'metal'}));add(place(h,[.05,5.72,.5],[.24,-.12,.16],1.15));
  /* staff badge on a lanyard, photo empty */
  add(mesh(tube(curve([[-.4,4.75,.6],[-.95,3.9,1.2],[-.85,3.25,1.38]],6,.035),{n:4}),'#e0a53a'),mesh(tube(curve([[.4,4.75,.6],[-.25,3.95,1.32],[-.82,3.25,1.4]],6,.035),{n:4}),'#e0a53a'),place(group(mesh(box(.74,.96,.07),'#ece5d4'),mesh(box(.74,.16,.08),'#b8432c',{at:[0,.4,.01]}),mesh(box(.42,.44,.04),W,{at:[0,.08,.04]}),mesh(oval(.15,.17,6,.07,0,.15),'#3b6d78'),mesh(poly([[-.15,-.12],[.15,-.12],[.1,.03],[-.1,.03]],.07),'#3b6d78'),mesh(box(.5,.06,.04),'#6f7480',{at:[0,-.24,.04]}),mesh(box(.34,.05,.04),'#6f7480',{at:[-.07,-.35,.04]})),[-.85,2.78,1.42],[-.05,-.12,.14]));
  /* strings cut */
  for(const [x,z] of [[-1.3,-.2],[1.25,-.2]])add(mesh(tube(curve([[x,4.6,z],[x*1.1,5.1,z],[x*1.02,5.6,z-.05]],4,.025),{n:3}),'#a79f8d'));
  add(ground(1.9,'#3c4a54'));for(let i=0;i<9;i++)add(place(mesh(box(.34,.02,.44),'#b9b19c',{seed:i}),[Math.cos(i*2.2)*(1+r()*.5),.03+i*.004,Math.sin(i*2.2)*1.05],[0,i*1.3,0]));
  add(motes(16,.9,1.8,.5,6.5,accent,{size:.05}));
  return {root,az:.3,el:-.07};}
