/* The Heartseed, Everlasting: the same seed grown from starlight. Two white stags walk round the hero, across from each other, and behind him stand great antlers of light like folded wings. */
import {THREE,geo,group,place,PI,kit,halo,live,lit,pipe} from './g2.js';
import {spot,cord,seed,walk} from './m_hydra.js';import {fx} from '../fx.js';
export function build(o){const X=kit(o),p=spot(o,1.12),e=seed({bark:'#6d5aa8',bark2:'#8f7bd0',bone:'#ded8ff',lo:'#7a55e6',hi:'#ffffff',glow:'#a880ff',leaf:'#c9a8ff'});
  X.put('torso',cord(p,'#c9cdea','#c59bff'));place(e.o,p.at,null,p.k);X.put('torso',e.o);X.ticks.push(e.tick);
  walk(X,{lo:'#8d7bea',hi:'#ffffff'},{r:1.0,s:.56});walk(X,{lo:'#55b6d0',hi:'#ffffff'},{r:1.0,s:.50,p0:.9+Math.PI});
  /* the antlers of light */
  const T=[[[.10,.9,.05],[.55,1.25,.050],[1.00,1.75,.040],[1.12,2.35,.026],[.92,2.90,0]],[[.40,1.12,.036],[.62,1.02,.026],[.86,1.10,0]],[[.78,1.48,.040],[1.18,1.52,.026],[1.46,1.76,0]],[[1.05,1.95,.034],[1.36,2.12,.022],[1.50,2.42,0]],[[1.02,1.85,.034],[.76,2.12,.024],[.70,2.46,0]],[[1.10,2.45,.024],[1.30,2.70,0]]];
  [1,-1].forEach(d=>{const g=live(T.map((P,i)=>lit(pipe(P.map(([x,y,r])=>[d*x,y,0,r]),{n:4,seed:i}),d>0?'#8d7bea':'#59b6cc','#ffffff',{spark:.4})).concat(T.map(P=>{const e=P[P.length-1];return halo(.15,'#b79bff',.5,[d*e[0],e[1],.02],{n:8});})),[0,0,-.62]);g.o.userData.aura=true;X.put('root',g.o);X.ticks.push(t=>{g.i.position.y=.030*Math.sin(t*.8);});});
  X.fx('root',fx('stardust',{color:'#ffffff',color2:'#9a7bff',n:18,at:[0,1.6,-.2],r:1.15,size:[2.4,2.1,1.2],speed:.55,scale:.95,seed:5}));
  return X.out([]);}
