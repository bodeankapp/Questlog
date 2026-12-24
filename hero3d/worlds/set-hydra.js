/* The Quiet Serpent (set Quiet Feed, from Ivy Throne and Whisperwood): a drowned temple. A colossal stone cobra spreads its hood behind the hero, half green with moss; light falls in from above, the black water lies still. */
import * as T from './_T.js';import {pic,rays} from './_S.js';import {raw} from './_D.js';
const {THREE,rng,rock,gem,loft,W,metal,glow,flat,sky,halo,mist,beam,water,boulder,box,plate,slab,pillar,tube,noise,mix,smooth,k,at,spot,lamp,motes,live,pebbles,group,litter,floor,curtain,patch,wind,shrub,lily,wall,top,fern}=T;
const TAU_=Math.PI*2,N=noise(9),ST=['#3a5a56','#476a62','#30504c'],JADE='#8fe8c8';
import {trace} from './_trace.js';
export const look={key:['#f0ffc8',3.8,[-1.6,6.2,-3.6]],fill:['#b8e8dc',2.1,[3,3,5]],rim:['#8affd4',3.8,[-3.6,3.4,-4.2]],rim2:['#ffe09a',3.6,[4,3.2,-3.8]],sky:'#8fc8b0',ground:'#2c4a40',hemi:.95,exp:1.08,amb:'#24443e',edge:'#2f7a68',shade:['#02110f',.62],pool:.62,reflect:.12,haze:['#174840',14,60],top:.40,low:.45,bloom:.85};
export function near(){return live([...pebbles(9,['#5f7f74','#3f5c54'],{seed:3,s:.034}),...litter?[litter(12,r=>{const a=r()*6.283,d=.6+.9*r();return [Math.cos(a)*d,Math.sin(a)*d];},['#5f8f4a','#8db45a','#3f6b3a'],{s:.036,seed:4,kind:'matte'})]:[]],motes(16,{color:['#c8ffd8','#8affd0','#fff0b0'],size:.013,box:[2.6,3.4,1.5],dir:[.02,.07,0],wob:.2,seed:4,flick:1}));}
export function build(){const g=group(),add=(...a)=>a.forEach(x=>g.add(x)),r=rng(8);
  add(sky([[1.0,'#1c5048'],[1.9,'#2f7a68'],[2.8,'#58a878'],[3.6,'#90c880'],[4.8,'#d0f098']],{side:[['#d8ffcc',.6,0,4.6,1.7,1.4]]}));
  /* back wall with a high round opening */
  {const z=-15,V=pic(z),q=rng(4);for(let y=0,row=0;y<5;y+=.32,row++)for(let x=-5.4-(row%2)*.28;x<5.4;){const b=.45+.3*q(),cx=x+b/2;x+=b;if(Math.hypot(cx/1.15,y+.16-3.4)<1.9)continue;V.add(slab(b-.02,.30,.4,mix('#28423f','#3a5a54',q()),[cx,y+.16,(q()-.5)*.08],{seed:q()*1e5|0}));}
    for(let i=0;i<30;i++){const a=i/30*6.283,e=6.283/30,R0=1.86,R1=2.14+.05*(i%2),P=(t,R)=>[Math.cos(t)*R*1.15,3.4+Math.sin(t)*R];V.add(W(plate([P(a,R0),P(a,R1),P(a+e*.95,R1),P(a+e*.95,R0)].reverse(),.6,{bevel:.02}),mix('#4c6a62','#64847a',q()),{seed:i}));}add(V);
    /* outside: pale green forest light */for(let i=0;i<9;i++){const x=-1.9+.47*i;add(flat(tube([[...at(x,1.2,-40),.05*k(-40)],[...at(x+.05,4.8,-40),.035*k(-40)]],{n:6}),'#5fae8c','#3f8a72',{L:[0,.3,.9]}));}add(mist(-30,1.6,2.9,'#a8ecc0',.6,{seed:3}));}
  /* the cobra, in picture units */
  {const z=-7,Q=pic(z),q=rng(7),hw=v=>.40+1.42*Math.pow(Math.sin(Math.PI*Math.pow(Math.min(1,v*.96),1.75)),.72),nx=18,ny=19,Z=(u,v)=>-.35+.70*u*u+.30*v*v,P=(i,j)=>{const u=i/nx*2-1,v=j/ny;return [u*hw(v),.10+3.55*v,Z(u,v)];},v=[],c=[];
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=P(i,j),b=P(i+1,j),d=P(i+1,j+1),e=P(i,j+1),u=(i+.5)/nx*2-1,V=(j+.5)/ny,au=Math.abs(u);
      let o=au<.24?mix('#6f8c7c','#54706a',(j%2)*.9+.1*q()):mix('#2c4a4a','#3f6460',((i+j)%2)*.65+q()*.35);if(au>.24&&N(u*2.4+3,V*3)>.30)o=mix(o,'#4f7a38',.6);const f=(t,m)=>t.forEach(p=>{v.push(...p);c.push(o.r*m,o.g*m,o.b*m);});f([a,b,d],1);f([a,d,e],.86+.12*q());}
    Q.add(raw(v,c));
    [-1,1].forEach(s=>{/* gilded edge and ribs of the hood */const R=[];for(let j=1;j<=ny;j++){const p=P(s<0?0:nx,j);R.push([p[0],p[1],p[2]+.02,.05+.03*Math.sin(j/ny*3)]);}Q.add(metal(tube(R,{n:6,jag:.05,seed:4}),'#c89a44',{jit:.14}));
      [.30,.55,.80].forEach((u0,n)=>{const L=[];for(let e=0;e<=9;e++){const w=.30+.64*e/9,u=u0*(.55+.45*Math.sin(Math.PI*Math.pow(w,1.4)));L.push([s*u*hw(w),.10+3.55*w,Z(u,w)+.02,.016+.012*Math.sin(e/9*3.1)]);}Q.add(metal(tube(L,{n:4}),'#a88440',{jit:.12}));});
      /* the mark on each side: a long eye of green light */const X=1.18*s,Y=2.36,hood=(x,y)=>{const w=(y-.10)/3.55,u=x/hw(w);return [x,y,Z(u,w)+.05];};
      [[.25,.36,.04,'#25b88c'],[.10,.17,.05,'#5fe6b8']].forEach(([rx,ry,w,col],i)=>{const n=16,G=[];for(let e=0;e<n;e++){const A=e/n*TAU_,B=(e+1)/n*TAU_,pp=(t,f)=>{const cx=Math.cos(t),sy=Math.sin(t);return hood(X+cx*rx*f*(1-.35*Math.abs(sy)*0),Y+Math.sign(sy)*Math.pow(Math.abs(sy),1.0)*ry*f);},k1=1+w/rx;G.push(...pp(A,1),...pp(B,1),...pp(B,k1),...pp(A,1),...pp(B,k1),...pp(A,k1));}const g3=new THREE.BufferGeometry();g3.setAttribute('position',new THREE.Float32BufferAttribute(G,3));Q.add(glow(g3,col));});});
    /* the head bows over him: flat broad snout, brows, fangs, burning eyes */
    const HD=group(),hc='#4f746c';HD.add(W(loft([{y:-.42,rx:.30,rz:.12,z:.62},{y:-.34,rx:.52,rz:.34,z:.62},{y:-.08,rx:.70,rz:.54,z:.52},{y:.20,rx:.86,rz:.60,z:.30},{y:.42,rx:.72,rz:.52,z:.12},{y:.60,rx:.30,rz:.30,z:.0}],{n:12,jag:.03,seed:3}),hc,{seed:5,jit:.12,grad:.25}));
    [-1,1].forEach(s=>{const br=[[.10,.02],[.78,.24],[.84,.40],[.40,.34],[.08,.18]].map(p=>[p[0]*s,p[1]]);if(s<0)br.reverse();HD.add(W(plate(br,.30,{bevel:.04}),'#6c9084',{at:[0,0,.84],rot:[-.25,.30*s,0],jit:.1}),W(rock(.17,2,.1),'#0c1c1a',{at:[.47*s,.02,.90],scale:[1.35,.75,.6]}),glow(gem(.125,.62),'#3fffc0',{at:[.47*s,.02,1.00],scale:[1.5,1,.6],rot:[0,.4*s,.32*s]}),glow(gem(.05,2),'#eafff4',{at:[.47*s,.02,1.08]}),W(gem(.04,.7),'#0c1c1a',{at:[.13*s,-.20,1.14]}),W(loft([{y:0,rx:.05,rz:.05},{y:-.18,rx:.035,rz:.035},{y:-.34,rx:.003,rz:.003}],{n:5}),'#e8dcb0',{at:[.34*s,-.34,.92]}));});
    HD.add(metal(tube([[-.74,.42,.50,.03],[-.36,.44,.70,.04],[0,.38,.78,.05],[.36,.44,.70,.04],[.74,.42,.50,.03]],{n:5}),'#d8a43c'),metal(gem(.14,1.5),'#f0c050',{at:[0,.42,.86]}),glow(gem(.06,1.5),'#9affdc',{at:[0,.42,.99]}));
    HD.position.set(0,3.74,.05);Q.add(HD);
    /* coils */[[1,1.55,.30,.15,.34],[1,2.15,.26,-.55,.30],[-1,1.60,.30,.15,.34],[-1,2.25,.26,-.55,.30]].forEach(([s,x,y,Z,R],i)=>{const L=[];for(let e=0;e<=8;e++){const u=e/8;L.push([s*(x-1.25+1.9*u),y*1+(Math.sin(u*Math.PI)-.35)*.42,Z-.30+.35*Math.sin(u*3),R*(.85+.25*Math.sin(u*Math.PI))]);}const m=W(tube(L,{n:9,jag:.04,seed:i+3}),ST[i%3],{jit:.13,grad:.3,seed:i});top(m,'#5f8a3c',{min:.6,cover:.55,seed:i});Q.add(m);});
    add(Q);add(halo(-.42,3.74,z+2.4,.34,.22,'#3fffb8',.55),halo(.42,3.74,z+2.4,.34,.22,'#3fffb8',.55),halo(-1.16,2.36,z+1.5,.5,.6,'#2fd8a4',.14),halo(1.16,2.36,z+1.5,.5,.6,'#2fd8a4',.14));}
  /* pillars, ivy, torn curtain of leaves above */
  [[-3.1,-4.6,5.2,.34,0],[3.1,-4.6,5.2,.34,0],[-4.2,-7.5,7.0,.42,0],[4.2,-7.5,7.0,.42,0],[-3.9,-1.6,2.6,.34,1],[3.95,-1.6,3.3,.34,1]].forEach(([x,z,h,R,b],i)=>{add(pillar([x,-.3,z],h,R,'#54746a',{seed:i+2,drums:5,broken:b}),wind([x,-.3,z],R,.2,h*.8,2.2,.17,{seed:i}));});
  add(curtain(-4.6,-1.7,4.75,-3.6,15,.4,1.9,.15,{seed:3}),curtain(1.7,4.6,4.75,-3.6,15,.4,1.8,.15,{seed:5}));
  /* still water with stepping floor */
  add(water({y:-.20,tint:'#0c2f2c',refl:.80,rough:.013,seed:4,streak:2.2,glint:'#8affd0',z1:-15}));
  const isl=(x,z)=>Math.hypot(x*.86,z*.95)<2.15+.25*N(x*1.4,z*1.4)||(Math.abs(x)<.95+.2*N(z,3)&&z<0&&z>-6)||(z>1.2&&Math.abs(x)<2.4+.4*N(x,z));
  add(floor({x0:-3.4,x1:3.4,z0:5,z1:-5.6,inside:isl,color:q=>mix('#33504c','#557468',q),moss:'#5f8a3c',mossN:.42,seed:6}));
  [[-2.2,-1.0,.34,3],[2.6,-1.0,.36,4],[-2.9,1.3,.42,5],[3.0,1.5,.4,6],[-1.9,-3.4,.26,7],[1.95,-3.4,.28,8]].forEach(([x,z,s,q])=>add(boulder(s,'#56766c',{seed:q,at:[x,-.08,z],moss:'#6a963f'})));
  [[-2.7,-.1,-2.2,.36],[2.75,-.1,-2.2,.36],[-3.5,.0,.3,.5],[3.6,.0,.4,.5]].forEach(([x,y,z,s],i)=>add(shrub(x,y,z,s,{seed:i+2})));[[-2.4,.5,.42,2],[2.45,.7,.42,3],[-3.3,-1.0,.5,4],[3.35,-.8,.5,5]].forEach(([x,z,s,q])=>add(fern(x,z,s,'#4a8a5a',{seed:q,y:-.05})));
  [[-2.3,-2.3,.22,'#ffe0a0'],[2.2,-2.0,.24,null],[-3.0,-.4,.25,null],[3.1,-.1,.22,'#ffc8e0'],[-1.8,-4.4,.24,null],[1.7,-4.6,.25,'#ffe0a0'],[-3.7,-2.6,.3,'#ffc8e0'],[3.7,-2.9,.3,null]].forEach(([x,z,s,c],i)=>add(lily(x,z,s,-.20,{seed:i,flowerC:c})));
  /* light falling in */
  [[-1.1,-2.5,.35,1.1,-5,.34],[1.1,2.4,.35,1.1,-5,.32],[-1.9,-3.7,.3,1.0,-4,.30],[1.9,3.6,.3,1.0,-4,.28]].forEach(([a,b,w,q,z,s])=>add(beam([a,5.3],[b,.5],w,q,z,'#e8ffb8',s)));
  add(spot(-1.0,-1.6,1.3,.9,'#d0ffd0',.26),spot(1.2,-2.0,1.3,.9,'#d0ffd0',.24),lamp([-2.8,1.0,-3],'#4fe8b0',9,6),lamp([2.8,1.0,-3],'#4fe8b0',9,6),lamp([0,5.0,-3.4],'#f0ffc0',16,6));
  for(let i=0;i<50;i++)add(glow(gem(.010+.014*r(),1.4),r()<.4?'#fff0b0':'#8affd0',{at:at(-3.4+6.8*r(),.7+3.0*r(),-1-5*r())}));
  /* the trace of the set: its weapon waits here */
  add(trace('hydra','staff',{at:[-2.15,.0,-1.05],sink:.02,rot:[0,.2,.10]}),halo(-2.0,1.9,-1.4,.6,.7,'#4fffc0',.18),lamp([-1.9,2.0,-.1],'#d8ffe0',5,3));
  return {root:g};}
