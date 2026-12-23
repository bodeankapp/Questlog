/* The Dormitory of Defeats: a hall of beds nobody got out of, and the red morning behind torn curtains. */
import {THREE,rng,W,metal,glow,at,k,mix,noise,tube,poly,loft,halo,mist,beam,spot,lamp,paving,wall,arch,rock,gem,G,put,B,M,board,bone,drape,dark,gnd,chain,skull,sword,shield,claws,TAU} from './_small1.js';
export const look={key:['#ff8873',2.80,[.5,3.8,-6]],fill:['#adb5cf',1.7,[2,3,6]],rim:['#ff4a38',2.2,[4,2.6,-4]],rim2:['#c83a4a',2.0,[-4,2.6,-4]],sky:'#4a4a68',ground:'#241418',hemi:1.0,exp:1.05,amb:'#241c2a',edge:'#5a2c30',haze:['#3a1620',10,32],bloom:.8,top:.35,low:.45};
export function build(){const g=G(),add=(...a)=>g.add(G(a)),r=rng(8),ST='#4c4552',SH='#8d8794',WD='#4a2a20';
  add(dark('#b83a24','#a82a24','#4a1020',{side:[['#e07a3a',.5,0,1.9,1.4,.7]]}));
  add(paving({x0:-7,x1:7,z0:4.6,z1:-8.4,s:[.9,.9],gap:.02,color:(q,x,z)=>((Math.round(x/.9)+Math.round(z/.9))&1)?mix('#3c3640','#4a4350',q):mix('#241f2a','#2e2834',q),seed:4,h:.12,skew:.05,off:0}),gnd('#0e0a0e','#0a080c','#140e12',{h:()=>-.14,z1:-22}));
  /* end wall with a towering window */
  const z=-8.4;add(wall({x0:-8,x1:8,y0:0,y1:9,z,s:[1.1,.62],d:.6,color:q=>mix('#3a323e','#524856',q),holes:(x,y)=>Math.abs(x)<2.35&&y>.9&&y<4.6+2.2*Math.sqrt(Math.max(0,1-(x/2.4)**2))+.2,seed:3}));add(arch([0,.8,z+.15],4.4,3.6,.5,.7,'#5a4c58',{n:13,pointed:.35,seed:2,legN:6}));
  for(const x of [-1.1,0,1.1])add(B(.14,7,.16,'#170f16',[x,4,z-.1]));for(const y of [2,3.3,4.6,5.8])add(B(4.4,.12,.16,'#170f16',[0,y,z-.1]));
  add(halo(0,2.8,-8.1,2.1,2.0,'#ff4a2c',.42),spot(0,-3.8,2.4,4.6,'#ff4a30',.42),lamp([0,3,-6.2],'#ff4a30',11,11));
  for(const [x,w] of [[-.75,.5],[0,.55],[.75,.5]])add(beam([x*1.0,3.6],[x*2.6,.0],w*.8,w*2.2,-4.5,'#ff5a3c',.13));
  /* curtains, ripped */
  for(const s of [-1,1]){add(drape([s*2.75,7.6,z+.9],2.3,7.2,'#5c1f2c',[0,s*-.15,s*.05],s+3),drape([s*1.6,7.7,z+.75],1.9,4.0,'#481824',[0,0,s*.12],s+6),drape([s*4.1,7.6,z+1.4],2.2,7.4,'#3a1420',[0,s*-.4,0],s+9));}
  add(metal(tube([[-5.2,7.4,z+1,.09],[0,7.15,z+1,.09],[5.2,7.4,z+1,.09]],{n:6}),'#6a4a34'));
  /* beds along the walls, someone still in each of them */
  const bed=(x,Z,ry,sd,h=1)=>{const q=rng(sd),b=G(),w=1.35,l=2.7;for(const e of [-1,1]){b.add(W(tube([[e*w/2,0,-l/2,.09],[e*w/2,1.0,-l/2,.1],[e*w/2,1.1,-l/2,.14],[e*w/2,1.9*h,-l/2,.09],[e*w/2,2.6*h,-l/2,0]],{n:6}),WD),W(tube([[e*w/2,0,l/2,.09],[e*w/2,.9,l/2,.1],[e*w/2,1.0,l/2,.13],[e*w/2,1.35,l/2,0]],{n:6}),WD),B(.12,.24,l,WD,[e*w/2,.42,0]));}
    for(let i=0;i<4;i++)b.add(board(.29,1.5+q()*.5,.09,mix(WD,'#6a3c28',q()),[-w/2+.2+i*.31,.4,-l/2],[0,0,(q()-.5)*.1],sd+i));b.add(B(w,.5,.1,WD,[0,.55,l/2]),B(w-.08,.3,l-.1,'#6e6872',[0,.62,0]));
    /* the shape under the sheet */
    b.add(W(tube([[0,.9,-1.12,.0],[0,1.0,-1.0,.21],[0,.98,-.8,.2],[0,.86,-.62,.14],[0,.94,-.42,.38],[0,.96,-.1,.38],[0,.88,.35,.28],[0,.84,.8,.2],[0,.96,1.02,.2],[0,1.16,1.12,.12],[0,1.18,1.18,0]],{n:9,jag:.035,seed:sd,flat:.85}),SH,{seed:sd,jit:.1}));for(const e of [-1,1])b.add(drape([e*w*.42,.80,.1],2.3,.72+q()*.2,SH,[0,e*Math.PI/2,0],sd+e+2,{wave:.08,bow:.03}));b.add(drape([0,.8,l/2-.02],1.2,.7,SH,[0,0,0],sd+4,{bow:.03,wave:.08}));
    if(sd%2)b.add(G(W(tube([[.45,.86,-.2,.07],[.78,.72,-.05,.06],[.84,.36,0,.05]],{n:5}),'#a89a80'),[0,1,2].map(i=>W(tube([[.82+i*.03,.38,-.05+i*.05,.02],[.86,.2,-.05+i*.06,0]],{n:3}),'#a89a80'))));return put(b,[x,0,Z],[0,ry,0]);};
  add(bed(-3.1,-.95,.85,3),bed(3.1,-.95,-.85,5),bed(-3.65,-3.5,.95,7,1.15),bed(3.65,-3.5,-.95,4,1.15),bed(-4.3,-6,1.0,8,1.2),bed(4.3,-6,-1.0,9,1.2));
  /* bed frames hung from the ceiling like cages */
  for(const [px,py,Z,a] of [[-2.05,3.55,-4,.25],[2.2,3.75,-4.6,-.3],[-1.35,4.1,-6.5,-.15]]){const p=at(px,py,Z),b=G(B(2.4,.12,.12,WD,[0,.5,0]),B(2.4,.12,.12,WD,[0,-.5,0]),B(.14,1.5,.14,WD,[-1.2,0,0]),B(.14,1.5,.14,WD,[1.2,0,0]));for(let i=0;i<7;i++)b.add(board(.16,.6+r()*.6,.06,'#6a3c28',[-.95+i*.32,-.5,0],[0,0,(r()-.5)*.3],i));b.add(drape([.2,-.45,.05],1.5,1.7,'#6e6874',[0,0,0],3));add(put(b,p,[0,.2,a]),chain([p[0]-1,p[1]+.7,Z],[p[0]-1.1,9,Z],.16,'#3a3038'),chain([p[0]+1,p[1]+.7,Z],[p[0]+1.1,9,Z],.16,'#3a3038'));}
  /* heap of pillows behind him, feathers */
  for(let i=0;i<22;i++){const u=(i%11)/10*2-1,x=u*2.4+(r()-.5)*.3,Z=-3.1+(r()-.5)*1.0,y=.15+.45*(1-Math.abs(u))*(i>10?1.5:.6)+r()*.1;add(W(loft([{y:-.13,rx:.30,rz:.20,sq:.9},{y:-.05,rx:.52,rz:.36,sq:.8},{y:.05,rx:.52,rz:.36,sq:.8},{y:.13,rx:.30,rz:.20,sq:.9}],{n:8,rot:.39,jag:.035,seed:i}),mix('#6c6474','#8d8592',r()),{at:[x,y,Z],rot:[.25+r()*.6,(r()-.5)*1.4,(r()-.5)*.9],seed:i}));}
  for(let i=0;i<46;i++)add(W(poly([[0,-.12],[.035,0],[0,.12],[-.035,0]]),'#a89ea8',{at:at((r()-.5)*6.4,r()*4.4,1-r()*5),rot:[r()*3,r()*3,r()*3],scale:.7+r()*.6}));
  /* alarm clocks that lost the fight */
  for(const [x,Z,q] of [[-1.75,.35,.3],[1.95,.1,-.4],[1.65,.75,.8],[-2.2,.9,-.7]])add(put(G(metal(loft([{y:-.09,rx:.22,rz:.22},{y:.09,rx:.22,rz:.22}],{n:10}),'#7a5a34',{rot:[1.57,0,0]}),W(poly(Array.from({length:10},(_,i)=>[Math.cos(i*.628)*.18,Math.sin(i*.628)*.18])),'#a89a84',{at:[0,0,.1]}),[[.12,.5],[.08,-1.1]].map(a=>B(.02,a[0],.02,'#120a0c',[Math.sin(a[1])*a[0]/2,Math.cos(a[1])*a[0]/2,.12],[0,0,-a[1]])),[-1,1].map(e=>metal(rock(.08,2),'#a87c40',{at:[e*.14,.22,0]}))),[x,.2,Z],[-.5,q,q]));
  add(sword([-2.35,0,.5],1.7,[-.1,.35]),skull([2.35,.15,.55],.28,[-.2,-.5,.4]),shield([-2.6,.34,.25],.4,[-.35,.5,.3],'#3c4a68'));
  add(mist(-7,.7,1.9,'#d8402c',.28,{seed:4}),mist(-2.2,.05,.7,'#5a3c52',.35,{seed:7}));
  add(drape([-3.05,5.0,2.2],1.5,3.0,'#1c141c',[0,.4,.1],5),drape([3.1,5.0,2.2],1.4,2.6,'#1c141c',[0,-.4,-.1],8));
  return {root:g};}
