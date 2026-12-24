/* Becoming, the Final Form: a greatsword for two hands, forged from every sword you ever carried. Worn iron, green bronze, blue steel, violet, and ivory with gold at the point,
   joined along one seam of white light. He stands behind it, the point on the ground, both hands closed round the long grip. STAND = that pose, also for the Beyond version. */
import {THREE,geo,loft,gem,mesh,group,place,plate,tint,float,bar,blade,shine,line,grip,pipe,wield,fx} from './_forge.js';
const STAR='#252b45',RIM='#8fa4d8',LIGHT='#d8f6ff',HOT='#7fdcff',GOLD='#f3b93a';
export const PAST=[['#5f656e','#b3bbc4'],['#5f7f58','#cfe0a8'],['#3f82c4','#c4ecff'],['#6a3fb4','#cba4ff'],['#f1e2ba','#f3b93a']];
/* the point is below: right hand at the fist, left hand under the pommel. rev: the thumbs point up */
export const STAND={at:[0,1.73,.66],el:[-1.25,1.45,.10],dir:[0,-1,.055],face:[0,0,1],rev:true,off:{at:.235,el:[1.25,1.45,.10]}};
/* a slab of blade between two heights, stepped at the joint. rows [y,half width]; t = thickness */
export const slab=(rows,t,core,edge,i,k={})=>{const a=rows[0][0],b=rows[rows.length-1][0];return blade(rows.map(([y,w,q])=>[(y-a)/(b-a)*.999,-w,w,q]),{blade:core,edge},{y:a,len:b-a,t,mid:.60,seed:i*7+3,...k});};
export function build(o){const S=[],L=[],M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.14,...k});
  /* five ages, one blade: every piece sits in the next like a scale */
  const P=[[[.30,.100],[.40,.112],[.60,.124],[.645,.150],[.70,.125]],[[.62,.140],[.74,.150],[.90,.142],[.945,.120]],[[.88,.136],[.98,.160],[1.10,.140],[1.155,.120]],[[1.08,.130],[1.20,.158],[1.30,.135],[1.345,.115]],[[1.26,.130],[1.37,.166],[1.46,.142],[1.72,.004,.004]]];
  P.forEach((r,i)=>S.push(...slab(r,.066-.004*i,PAST[i][0],PAST[i][1],i)));
  /* rivets of light where they meet, and the seam that runs through all of them */
  [.66,.915,1.115,1.305].forEach((y,i)=>S.push(M(bar([[-.122,y+.030],[0,y-.010],[.122,y+.030]],[.006,.020,.006],.076-.003*i),GOLD)));
  S.push(mesh(line([[0,.36,.4],[0,.60,1.1],[0,1.10,.9],[0,1.50,.8],[0,1.66,.1]],.030,.078),HOT,{kind:'glow'}),mesh(line([[0,.40,.3],[0,.62,1.1],[0,1.10,.9],[0,1.48,.8],[0,1.62,.1]],.013,.083),'#ffffff',{kind:'glow'}));
  /* parrying hooks under the guard, as on the great swords for two hands */
  [1,-1].forEach(s=>S.push(M(bar([[s*.10,.42],[s*.20,.44],[s*.285,.53],[s*.27,.60]],[.045,.040,.026,.003],[.05,.045,.03,.003]),STAR),M(bar([[s*.12,.455],[s*.20,.475],[s*.262,.545]],[.010,.012,.003],[.054,.049,.02]),RIM)));
  /* the guard: two long arms of star metal that bend towards the point, a stone from every age */
  [1,-1].forEach(s=>S.push(M(bar([[0,.25],[s*.18,.235],[s*.36,.245],[s*.53,.285],[s*.60,.37]],[.070,.062,.050,.036,.004],[.075,.066,.052,.036,.004]),STAR),M(bar([[s*.07,.195],[s*.24,.185],[s*.40,.198],[s*.575,.265]],[.014,.015,.013,.003],[.078,.066,.050,.01]),RIM),M(loft([{y:0,rx:.034,rz:.034},{y:.05,rx:.050,rz:.050},{y:.13,rx:.003,rz:.003}],{n:5}),GOLD,{at:[s*.585,.335,0],rot:[0,0,-s*.35]}),
    ...[1,-1].flatMap(z=>[[.205,.238,s<0?0:3],[.365,.268,s<0?2:1]].map(([x,y,i])=>shine(gem(.036,1.35),['#dfe6ea','#8ff06a','#4fc4ff','#c06bff'][i],{at:[s*x,y,z*.066],scale:[1,1,.55]})))));
  S.push(M(plate([[0,.150],[.115,0],[0,-.150],[-.115,0]],.20,{bevel:.03}),GOLD,{at:[0,.25,0]}));[1,-1].forEach(z=>S.push(shine(gem(.066,1.45),LIGHT,{at:[0,.25,z*.098],scale:[1,1,.6]})));
  /* a grip for two hands, a waist in the middle, and a heavy pommel */
  S.push(...grip(-.47,-.13,.054,{wrap:'#2d3458',trim:GOLD},{turns:4}),...grip(-.105,.14,.056,{wrap:'#2d3458',trim:GOLD},{turns:4}),M(loft([{y:-.56,rx:.05,rz:.05},{y:-.51,rx:.080,rz:.080},{y:-.46,rx:.056,rz:.056}],{n:7}),GOLD),shine(gem(.062,1.35),HOT,{at:[0,-.595,0]}));
  const f=fx('shard',{color:'#e8fbff',color2:'#8fb0ff',n:6,at:[0,.95,0],r:.46,size:[.9,1.0,.7],scale:.52,speed:.8,seed:8}),g=fx('spark',{color:'#ffffff',color2:'#6fd0ff',n:8,at:[0,1.0,0],size:[.4,1.2,.1],scale:.8,seed:6}),h=fx('stardust',{color:'#ffffff',color2:'#7fbcff',n:6,at:[0,1.62,0],size:[.5,.10,.4],scale:.75,speed:.6,seed:9});L.push(f.o,g.o,h.o);
  return wield({o:S,fl:L,lock:true,hold:STAND,ticks:[f.tick,g.tick,h.tick]});}
