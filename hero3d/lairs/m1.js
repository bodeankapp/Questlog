/* The Lost Drawers: the gremlin's canyon of giant drawers, lit through a keyhole as big as a gate. */
import {THREE,rng,geo,plate,ring,W,metal,glow,at,k,mix,noise,smooth,tube,poly,halo,mist,beam,spot,lamp,paving,box,G,put,B,M,board,eyes,bone,fallen,claws,side,dark,gnd,cable,chain,skull,sword,rock,TAU} from './_small1.js';
export const look={key:['#ffc582',2.88,[.6,3.6,-6]],fill:['#b3accf',1.7,[-2,3,6]],rim:['#ff8a34',2.6,[4,3,-4]],rim2:['#ff9a44',2.4,[-4,3,-4]],sky:'#5a4a72',ground:'#2c1a10',hemi:1.0,exp:1.05,amb:'#2a2030',edge:'#6a4028',haze:['#3a2230',10,34],bloom:.9,top:.35,low:.45};
const sock=(p,l,w,a,b,rot,s=1)=>{const g=G(),r=rng(s),n=5;for(let i=0;i<n;i++)g.add(W(tube([[Math.sin(i+s)*w*.12,-l*i/n,0,w*(i?.9:1.15)],[Math.sin(i+1+s)*w*.12,-l*(i+1)/n,0,w*.92]],{n:7,flat:.5,jag:.08,seed:s+i}),i%2?a:b,{seed:s+i}));g.add(W(tube([[0,-l*.96,0,w*.95],[w*.5,-l*1.1,.03,w],[w*1.6,-l*1.14,.05,w*.8],[w*2.2,-l*1.12,.05,0]],{n:7,flat:.6}),b,{seed:s}));return put(g,p,rot);};
const key=(p,s,c,rot,hot)=>{const F=hot?glow:metal;return put(G(F(ring(.3,.075,{n:8}),c),F(box(.12,1.1,.1),c,{at:[0,-.82,0]}),F(box(.34,.12,.1),c,{at:[.17,-1.25,0]}),F(box(.26,.12,.1),c,{at:[.14,-1.03,0]}),F(box(.24,.14,.14),c,{at:[0,-.36,0]})),p,rot,s);};
export function build(){const g=G(),add=(...a)=>g.add(G(a)),r=rng(5),W1='#6a4028',W2='#4c2c1e',W3='#83522f',BR='#b0843c';
  add(dark('#a8501c','#b8581c','#3a1a1c'));
  add(paving({x0:-7,x1:7,z0:4.6,z1:-7.4,s:[.62,2.4],gap:.02,color:q=>mix('#4a3024','#2e1d18',q),seed:3,h:.12,skew:.02,bump:.03}));add(gnd('#120b0c','#0e090a','#1a1010',{h:()=>-.14,z1:-20}));
  /* back board with the keyhole */
  const cy=3.75,R=2.1,z=-7.4,s=new THREE.Shape([[-9,-.3],[9,-.3],[9,11],[-9,11]].map(p=>new THREE.Vector2(...p))),h=new THREE.Path(),K=[];for(let i=0;i<=14;i++){const a=-Math.PI/2+.3+i/14*(TAU-.6);K.push([Math.cos(a)*R*(1+(i%3===1?.03:0)),cy+Math.sin(a)*R]);}K.push([-1.35,.5],[1.35,.5]);h.setFromPoints(K.map(p=>new THREE.Vector2(...p)));s.holes.push(h);
  add(W(new THREE.ExtrudeGeometry(s,{depth:.8,bevelEnabled:false}),W2,{at:[0,0,z-.8],jit:.05}));for(let i=0;i<13;i++){const x=-7.5+i*1.25,y0=Math.abs(x)<2.2?6.2:0;add(board(1.16,9.5-y0,.16,mix(W1,W2,r()),[x,y0,z+.08],null,i+3,0));}
  K.forEach((p,i)=>{const q=K[(i+1)%K.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);add(M(l+.12,.42,.36,mix(BR,'#6a4a26',r()*.6),[(p[0]+q[0])/2,(p[1]+q[1])/2,z+.25],[0,0,Math.atan2(q[1]-p[1],q[0]-p[0])]));if(i%2)add(metal(rock(.17,i),'#d8a850',{at:[p[0]*1.06,cy+(p[1]-cy)*1.06,z+.45]}));});
  add(halo(0,2.8,-7.2,1.9,1.9,'#ff9a3c',.42),halo(0,2.3,-9,1.6,1.8,'#ffcf7a',.4),spot(0,-3.2,2.6,4,'#ff8a34',.42),lamp([0,2.6,-5.2],'#ff9a44',11,11));
  /* chains or bars broken out of the keyhole */
  for(const x of [-.95,-.4,.45,.9])add(board(.17,1.0+r()*.8,.17,'#2c1c18',[x,.4,z-.2],[0,0,(r()-.5)*.3],Math.round(x*9)+20));
  /* drawer cliffs */
  const cliff=(sd,sg)=>{const q=rng(sd),c=G(),w=2.15,H=1.22;for(let y=0;y<6;y++)for(let x=0;x<4;x++){const X=(x+.5)*w*sg,Y=.1+(y+.5)*H,o=[0,.9,.12,.5,0,1.2,.25,0,.7][(x*4+y*5+sd)%9]*(y<1?.5:1),tl=(q()-.5)*.09*(o>.3?1.6:1);
      c.add(B(w-.1,H-.1,.1,'#0b0708',[X,Y,-.35]));const d=G(B(w-.22,H-.26,.18,mix(W1,W3,q()),[0,0,0]),B(w-.62,H-.62,.08,mix(W2,W1,q()),[0,0,.12]),B(w-.2,.12,.3,W3,[0,H/2-.12,-.02]));
      if(o>.2){d.add(B(w-.34,H-.4,o+.2,'#1b0f0d',[0,-.05,-o/2-.1]));for(let i=0;i<9;i++)d.add(W(tube([[0,0,0,.085],[0,.17+.14*q(),.02,.06],[0,.30+.24*q(),0,0]],{n:4,seed:i}),'#c9b88e',{at:[-w/2+.3+i*.195,H/2-.1,.02],seed:i}));}
      for(const e of [-1,1])d.add(metal(tube([[e*.5,.06,.12,.05],[e*.42,-.12,.32,.06],[e*.12,-.14,.34,.06],[e*.06,.02,.14,.05]],{n:5}),BR));d.add(M(.24,.34,.06,BR,[0,.04,.18]),B(.08,.18,.03,'#0a0606',[0,.02,.22]));for(const e of [-1,1])for(const f of [-1,1])d.add(metal(rock(.06,3),BR,{at:[e*(w/2-.24),f*(H/2-.26),.12]}));
      if((x+y+sd)%4===1)d.add(claws([-.6,.4,.17],.8,[0,0,.2]));c.add(put(d,[X,Y,o],[tl*.6,tl,tl]));
      if(o>.45&&(x+y)%2)c.add(sock([X-.3,Y+.42,o+.2],.95+q()*.5,.2,['#7c2f28','#39506c','#8a6a34'][(x+y)%3],'#a89a78',[.05,(q()-.5),.05],x+y*3));if(o<.3&&(x*3+y)%4===2)c.add(B(w-.4,.34,.1,'#050304',[X,Y+.28,.13]),eyes([X,Y+.27,.2],.2,'#c8f03c'));}
    for(let x=0;x<=4;x++)c.add(B(.2,7.4,.5,W2,[x*w*sg,3.7,.05]));for(let y=0;y<=6;y++)c.add(B(w*4,.14,.44,W1,[w*2*sg,.1+y*H,.05]));return c;};
  add(put(cliff(1,1),[-4.7,0,1.9],[0,1.33,0]),put(cliff(5,-1),[4.7,0,1.9],[0,-1.33,0]));
  /* hoard: stolen socks, keys, letters, bones in a nest at both sides */
  const cols=['#7c2f28','#39506c','#8a6a34','#5a6a3c','#5c4262'];for(let i=0;i<40;i++){const e=i%2?-1:1,a=r()*TAU,d=Math.sqrt(r()),x=e*(2.35+Math.cos(a)*d*.95),Z=-1.7+Math.sin(a)*d*1.5;add(put(sock([0,0,0],1.0+r()*.5,.2+r()*.07,cols[i%5],i%3?'#75684e':cols[(i+2)%5],null,i),[x,.1+.75*(1-d)+r()*.1,Z],[1.35+r()*.3,(r()-.5)*.5,r()*6]));}
  for(const e of [-1,1])add(W(rock(1,4,.2),'#2c1c1c',{at:[e*2.35,.05,-1.7],scale:[1.15,.7,1.4]}));
  add(fallen(-1.95,-.55,.85,3),skull([1.75,.16,-.35],.3,[-.2,-.5,.2]),skull([2.15,.8,-1.3],.3,[-.1,-.3,-.2],2),bone([1.5,.06,.2],.6,[0,.6,1.5]),sword([2.65,.4,-1.2],1.7,[-.1,-.3]));
  /* keys, hundreds of lost keys, hanging in the dark */
  for(let i=0;i<34;i++){const Z=-.8-r()*5.6,e=i%2?-1:1,px=e*(.95+r()*2.1),l=1.1+r()*2.0,p=at(px,4.65-l*.62+(Math.abs(px)<1.4?.55:0),Z),s=.42+r()*.35,hot=i%6===0;add(chain([p[0],8,p[2]],[p[0],p[1]+.3*s,p[2]],.13,'#5a4630'),key(p,s,hot?'#b8e03a':mix(BR,'#5c4024',r()),[0,(r()-.5)*2,(r()-.5)*.2],hot));if(hot)add(halo(px,4.55-l*.62,Z+.1,.32,.4,'#a8e03a',.3));}
  add(mist(-6.2,.6,1.9,'#c86a30',.26,{seed:4}),mist(-2.6,.1,.75,'#6a4258',.32,{seed:7}));
  add(board(.5,2.0,.12,'#1c1111',[-3.05,-.6,2.7],[0,.3,-.35],7),board(.4,1.7,.12,'#1c1111',[2.95,-.6,2.8],[0,-.3,.4],9),board(.3,1.4,.1,'#170e0e',[-2.6,-.7,3],[0,.3,.3],4));
  return {root:g};}
