/* Echo of the Unsent Draft: a paper priest whose mouth is shut with wax, by its own hands. */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,cloth,box,oval,fur} from '../bosskit.js';
import {curve,beam,faceGeo,paper,envelope,fingers,sheet,arcPlate} from './_beyond.js';
export const accent='#ff2f4f';
function quill(l,col,seed=1){const g=group(beam([0,-l*.5,0],[0,l*.5,0],.045,'#e8dcc0',{r2:.02}));for(let i=0;i<11;i++)for(const s of [-1,1]){const u=i/10;g.add(aim(mesh(spike(.2,.62-.3*Math.abs(u-.35),{d:.25}),i%4===3?'#5d1b28':col,{seed:seed+i}),[0,-l*.12+u*l*.6,0],[s*.75,1,s*.06]));}return g;}
/* pen nib as a blade */
function nib(l,c,seed){return group(mesh(plate([[-.1,0],[.1,0],[.15,l*.3],[.27,l*.5],[.2,l*.7],[0,l],[-.2,l*.7],[-.27,l*.5],[-.15,l*.3]],.09,{bevel:.03}),c,{kind:'metal',seed}),mesh(plate([[-.014,l*.52],[.014,l*.52],[0,l*.97]],.11),'#1a1016'),mesh(oval(.13,.16,6,.06,0,l*.5),'#1a1016'),mesh(tube([[0,l*.9,.06,.02],[.01,l*.76,.07,.045],[0,l*.62,.06,0]],{n:4}),accent,{kind:'glow'}));}
export function build(){const P='#d6c8a6',P2='#b3a07c',K='#3a2b38',W='#b01f35',I='#2a2027',root=group(),add=(...m)=>root.add(...m),r=rng(8);
  add(mesh(loft([{y:.75,rx:.35,rz:.3},{y:1.4,rx:.8,rz:.62},{y:2.4,rx:.78,rz:.55,z:-.05},{y:3.3,rx:1.05,rz:.6,z:-.05},{y:3.75,rx:.9,rz:.5,z:-.1},{y:4.1,rx:.4,rz:.35}],{n:9,jag:.05}),K));
  /* robe: overlapping pages, longest at the back */
  for(let row=0;row<4;row++)for(let i=0;i<11;i++){const a=(i/10-.5)*4.6+(row%2)*.2,R=.92-row*.07,y=1.55+row*.52,p=paper(.66,1.25+(row===0?.55+r()*.4:0),row*20+i,{color:(i+row)%4===0?P2:(i*row)%5===3?'#8c6f66':P,torn:.3,ink:(i+row)%5?'#54454e':W});add(place(p,[Math.sin(a)*R,y,Math.cos(a)*R*.72],[-.2+.02*row,a,(r()-.5)*.34]));}
  /* dark stole with seals down the middle */
  add(place(mesh(cloth(.62,2.7,{nx:3,ny:5,torn:.2,seed:4}),'#5a1a2a'),[0,3.35,.75],[-.05,0,0]));
  for(let i=0;i<3;i++)add(place(group(mesh(loft([{y:-.05,rx:.2,rz:.2},{y:.05,rx:.17,rz:.17}],{n:9,jag:.09,seed:i}),W,{kind:'metal',rot:[1.57,0,0]}),mesh(gem(.075,1.3),accent,{kind:'glow',at:[0,0,.07]})),[0,3.0-i*.55,.84+i*.02]));
  /* loose pages trailing to the floor */
  for(let i=0;i<13;i++){const a=i*2.4,q=.25+r()*.65;add(place(paper(.42,.55,i+90,{color:i%3?P:P2}),[Math.sin(a)*q,.55+r()*.65,Math.cos(a)*q*.7],[(r()-.5)*1.4,a,(r()-.5)*1.2]));}
  for(let i=0;i<7;i++){const a=i*.9;add(place(envelope(.5,.34,i,{seal:accent,glow:true}),[Math.sin(a)*(.35+i*.1),.06+(i%3)*.05,Math.cos(a)*.55],[-1.45,0,a]));}
  add(mesh(tube(curve([[0,.9,.1],[.15,.5,.1],[-.1,.25,0],[0,0,.1]],6,u=>.22*(1-u)),{n:5}),K));
  /* scroll pauldrons, iron spindles through them */
  for(const s of [-1,1]){for(let k=0;k<3;k++){const sc=group(mesh(tube([[-.5,0,0,.2],[.5,0,0,.2]],{n:8}),k%2?P2:P),mesh(ring(.13,.035,{n:8,m:3}),'#806a50',{at:[.51,0,0],rot:[0,1.57,0]}),mesh(ring(.2,.04,{n:8}),W,{rot:[0,1.57,0]}));add(place(sc,[s*(1.05+k*.12),3.78-k*.26,.1-k*.03],[0,s>0?-.35:Math.PI+.35,(s>0?-1:1)*(.3+k*.12)]));}
    for(let i=0;i<3;i++)add(aim(mesh(spike(.13,1.1-i*.2,{d:1}),'#6d6570',{kind:'metal'}),[s*(.85+i*.22),3.85-i*.1,-.1],[s*(.25+i*.25),1,-.1]));}
  /* the hood: an envelope torn open */
  const h=group();h.add(mesh(loft([{y:-1.0,rx:.62,rz:.5,z:-.4},{y:-.4,rx:.86,rz:.62,z:-.38},{y:.4,rx:.92,rz:.68,z:-.36},{y:1.0,rx:.7,rz:.55,z:-.4},{y:1.55,rx:.16,rz:.2,z:-.55}],{n:9,jag:.04}),'#4a2334'));
  h.add(fur(faceGeo({jaw:.1,gaunt:.16,brow:.08}),'#cfc4b0',(x,y,z,q)=>y<.28&&y>-.12&&Math.abs(x)>.14&&Math.abs(x)<.6?'#4a3a44':q>.85?'#a99c8c':null,{seed:3}));
  for(const s of [-1,1]){h.add(glare([s*.4,.1,.43],.46,s,accent,{rot:[0,s*.32,0]}));h.add(mesh(sheet([[[s*.02,1.75,-.2],[s*.5,1.35,-.02],[s*1.0,.75,-.1]],[[s*.02,1.22,.28],[s*.52,.95,.2],[s*.98,.4,.02]],[[s*.02,1.15,.16],[s*.7,.5,-.1],[s*.95,-.5,-.1]]]),P,{seed:6}));
    h.add(aim(mesh(spike(.2,.75,{d:.4}),'#a99c8c'),[s*.08,.27,.6],[s*1,.42,-.28]));}
  /* wax over the mouth, still running */
  h.add(place(mesh(loft([{y:-.07,rx:.52,rz:.44},{y:.03,rx:.55,rz:.46},{y:.12,rx:.4,rz:.33},{y:.08,rx:.33,rz:.27}],{n:13,jag:.1,seed:9}),W,{kind:'metal'}),[0,-.66,.56],[1.5,0,0]));
  h.add(mesh(ring(.24,.035,{n:9}),'#e0455a',{at:[0,-.66,.69],kind:'metal'}));for(const q of [.7,-.7])h.add(mesh(plate([[-.04,-.2],[.04,-.2],[.04,.2],[-.04,.2]],.05),accent,{kind:'glow',at:[0,-.66,.7],rot:[0,0,q]}));
  [[-.36,.5],[-.2,.85],[.02,.55],[.18,1.05],[.38,.6]].forEach(([x,l],i)=>h.add(mesh(tube([[x,-.85,.6,.09],[x,-.95-l*.5,.6,.06],[x,-.95-l*.85,.58,.09],[x,-1.0-l,.57,0]],{n:5}),W,{kind:'metal',seed:i})));
  /* its own second hands hold the jaw shut */
  for(const s of [-1,1]){const y=[-.28,-.5,-.72,-.93];h.add(limb([[s*.85,-1.9,-.5,.14],[s*1.25,-1.25,-.2,.13],[s*.98,-.72,.0,.15]],P2,{seed:4}),mesh(rock(.27,5),P2,{at:[s*.92,-.64,.08]}),fingers(y.map(q=>[s*.86,q,.12]),y.map((q,i)=>[[s*.68,q+.06,.4],[s*(.42-(i%2)*.05),q+.05,.6]]),.085,P2,'#3a2830',3));}
  add(place(h,[0,4.75,.42],[.14,-.05,.09]));
  /* halo of quills */
  for(let i=0;i<9;i++){const a=(i/8-.5)*3.5+.06,l=[1.0,1.3,.95,1.55,1.8,1.5,.8,1.25,1.0][i],q=i===6?1.62:1.3;add(place(nib(l,i%2?'#8c7347':'#77707e',i),[Math.sin(a)*q,4.75+Math.cos(a)*q,-.5-(i%2)*.08],[0,0,-a+(i===6?-.35:0)]));}
  [[-.55,.5],[.62,1.55],[1.75,2.6],[2.72,3.7]].forEach(([a,b],i)=>add(place(mesh(arcPlate(1.16,1.36,a,b,.13,5,.04,i),'#5e5665',{kind:'metal'}),[Math.cos((a+b)/2)*.05*i,4.75+Math.sin((a+b)/2)*.05*i,-.5]),place(mesh(arcPlate(1.22,1.27,a+.05,b-.05,.16,5),accent,{kind:'glow'}),[Math.cos((a+b)/2)*.05*i,4.75+Math.sin((a+b)/2)*.05*i,-.5])));
  /* black thread and iron pins binding the pages */
  for(let k=0;k<3;k++){const y=2.95-k*.62;add(mesh(tube(Array.from({length:15},(_,i)=>{const a=(i/14-.5)*4.4;return [Math.sin(a)*(.98+k*.06),y+Math.sin(i*1.9+k)*.07-.12*Math.cos(a),Math.cos(a)*(.74+k*.05),.035];}),{n:4}),I));for(let i=0;i<5;i++){const a=(i-2)*.75+.35;add(aim(mesh(spike(.09,.55,{d:1}),'#8a8490',{kind:'metal'}),[Math.sin(a)*.95,y+.2,Math.cos(a)*.75],[Math.sin(a)*.5+.3,.8,Math.cos(a)*.6]));}}
  /* arm with the writing spear, arm that offers the letter */
  add(limb([[-1.0,3.55,0,.24],[-1.65,2.8,.35,.18],[-1.55,3.1,1.05,.13]],K,{seed:3}),claw([-1.55,3.05,1.0],[-.1,.9,.5],.62,P2,'#3a2830',{side:-1,curl:.9}));
  add(place(group(quill(4.4,'#c9bda6',30),aim(mesh(spike(.24,.75,{d:.4}),C.brass,{kind:'metal'}),[0,-2.1,0],[0,-1,0]),mesh(gem(.07,1.8),accent,{kind:'glow',at:[0,-2.95,0]})),[-1.62,3.1,1.2],[.05,0,.12]));
  add(limb([[1.0,3.55,0,.24],[1.6,2.65,.3,.18],[1.4,2.35,1.15,.13]],K,{seed:5}),claw([1.4,2.3,1.1],[-.1,.35,1],.75,P2,'#3a2830',{side:1,curl:.6}),place(envelope(.95,.64,3,{seal:accent,glow:true,color:'#e2d6b6'}),[1.35,2.95,1.6],[-.25,.1,.2]));
  for(const [x,y,z,q] of [[-1.5,3.5,.35,-.1],[1.4,3.4,.3,.1]])for(let k=0;k<3;k++)add(place(paper(.55,1.35,k+60,{color:k%2?P2:'#8c6f66',torn:.4}),[x+(k-1)*.18,y-k*.28,z+k*.18],[0,q*3+(k-1)*.4,q]));
  add(motes(15,1,1.8,.6,6,accent,{size:.045}));
  return {root,az:.24,el:-.03};}
