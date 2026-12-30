/* Crown of Deadlines Met: the head of the deadline drake, worn as a crown. Its upper jaw reaches over the brow, the horns are swept back and still glow at the tips.
   Effect: embers rise from horns and mane. The face under the jaw stays open. */
import {THREE,C,rng,geo,plate,box,gem,mesh,group,place,PI,kit,hull,pipe,lit,light,halo,live,cut,star,paintBy,ramp,feather,blend,lerp} from './g2.js';
import {build as helmet} from '../parts/helm.js';import {fx} from '../fx.js';
const S={scale:'#b0281d',scale2:'#5e141b',dark:'#340c14',belly:'#d98a3a',bone:'#ecdcb4',boneD:'#8a5a3a',gold:'#e6ab3e'};
/* the cloth hood and the eyes of the ordinary crown; r picks their colour, hood = own cloth colour */
export function hoodAndEyes(o,r,hood){const p=helmet({...o,kind:'crown',r,name:'',id:''}),A=p.add.head,h=A.slice(0,A.findIndex(m=>m.userData.live)+1);/* cloth first, then the eyes; the crown itself stays behind */if(hood){const a=new THREE.Color(hood),b=new THREE.Color(['#6f6247','#4e5636','#35557c','#3b2c60','#8f3527','#3a1b1c'][r]);h.forEach(m=>{if(m.userData.live||!m.isMesh)return;const c=m.geometry.attributes.color;for(let i=0;i<c.count;i++)c.setXYZ(i,c.getX(i)*a.r/b.r,c.getY(i)*a.g/b.g,c.getZ(i)*a.b/b.b);});}return {head:h,tick:p.tick};}
/* horn along a path of [x,y,z,r], ridged, bone at the root and hot at the tip */
export const hornOf=(P,stops,{n=5,seed=3,ridge=.14,smooth=0}={})=>{const V=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(p[0],p[1],p[2]))),k=(P.length-1)*2,L=[];for(let i=0;i<=k;i++){const u=i/k,p=V.getPoint(u),f=u*(P.length-1),j=Math.min(P.length-2,Math.floor(f));L.push([p.x,p.y,p.z,i===k?0:lerp(P[j][3],P[j+1][3],f-j)*(i%2?1+ridge:1-ridge*.4)]);}
  const g=pipe(L,{n,seed}),c=ramp(stops),A=V.getPoint(0),pts=L.map(p=>new THREE.Vector3(p[0],p[1],p[2]));return paintBy(g,(x,y,z)=>{let b=0,d=9;pts.forEach((p,i)=>{const e=Math.hypot(p.x-x,p.y-y,p.z-z);if(e<d){d=e;b=i;}});return c(b/k);},{jit:.12,grad:0,seed,smooth});};
export const flip=P=>P.map(p=>[-p[0],...p.slice(1)]);
/* skull that reaches over the brow: sections back to front. sc = colours */
export function skull(S,{len=1,w=1,up=0}={}){const s=[];
  const sec=(z,x,top,mid,low)=>({z,h:[[.012,top],[x*.52,top-.030],[x,mid],[x*.93,low]]});
  s.push(paintBy(hull([sec(-.20,.255,.60,.47,.40),sec(-.02,.292,.655,.50,.385),sec(.13,.282,.60,.475,.365),sec(.245,.225,.515,.44,.365),sec(.245+.115*len,.160,.462,.405,.355),sec(.245+.20*len,.130,.452,.395,.350),sec(.245+.265*len,.075,.418,.380,.350)],{jag:.025,seed:5}),(x,y,z)=>new THREE.Color(y<.40?S.dark:Math.abs(x)<.09&&z>.05?S.scale2:S.scale),{jit:.16,grad:.25}));
  return s;}
export function build(o){const X=kit(o),{put}=X,H='head',M=mesh,E=hoodAndEyes(o,5,'#4a1c1a');put(H,E.head);X.ticks.push(E.tick);const Q=[];
  Q.push(...skull(S));
  [1,-1].forEach((d,i)=>{const f=P=>d>0?P:flip(P);
    /* brow ridge, burning eye, nostril */
    Q.push(M(pipe(f([[.10,.555,.235,.012],[.175,.560,.205,.042],[.268,.545,.10,.046],[.315,.585,-.05,.004]]),{n:5,seed:3}),S.scale2,{jit:.14,grad:.1}),lit(plate([[-.075,-.012],[-.01,-.034],[.075,.004],[.03,.030],[-.045,.022]].map(p=>[p[0]*d,p[1]]).sort((a,b)=>Math.atan2(a[1],a[0])-Math.atan2(b[1],b[0])),.03),'#ff7a14','#fff0a0',{at:[d*.232,.492,.195],rot:[-.12,d*.95,-d*.10],spark:.6}),M(cut([[.02,0],[0,.014],[-.02,0],[0,-.014]],.004),'#1c0508',{at:[d*.088,.428,.468],rot:[-.3,d*.6,0]}));
    /* teeth over the brow: short, so the eyes of the hero stay free */
    [[.045,.500,.055],[.108,.445,.078],[.142,.375,.050],[.165,.300,.040],[.215,.225,.060]].forEach(([x,z,l],k)=>Q.push(M(pipe([[d*x,.375,z,.020],[d*x*.99,.375-l*.6,z+.010,.013],[d*x*.96,.375-l,z,0]],{n:4,seed:k}),S.bone,{grad:.3})));
    /* the lower jaw frames the cheeks */
    Q.push(M(pipe(f([[.285,.40,-.02,.052],[.292,.26,.04,.050],[.272,.13,.13,.040],[.232,.055,.225,.020],[.205,.045,.275,0]]),{n:6,flat:.7,seed:7}),S.scale,{jit:.16,grad:.35}),...[[.262,.175,.118],[.240,.118,.180]].map(([x,y,z],k)=>M(pipe([[d*x,y,z,.016],[d*x*.985,y+.055-.01*k,z+.022,0]],{n:4}),S.bone)));
    /* horns: one great pair, two smaller */
    const hot=[[0,S.boneD],[.25,S.bone],[.62,'#e8a04a'],[.82,'#ff6a1e'],[1,'#ffd36a']];
    Q.push(hornOf(f([[.165,.57,-.06,.090],[.35,.69,-.18,.078],[.53,.88,-.22,.056],[.56,1.10,-.12,.034],[.46,1.28,.04,0]]),hot,{seed:3+i}),hornOf(f([[.235,.47,-.12,.052],[.37,.50,-.26,.040],[.47,.62,-.36,.022],[.50,.76,-.36,0]]),hot,{seed:6+i,n:5}),hornOf(f([[.27,.35,-.10,.038],[.37,.32,-.21,.026],[.45,.37,-.31,0]]),[[0,S.boneD],[1,S.bone]],{seed:8+i,n:5}));
    /* fin of skin behind the jaw */
    const fin=[[.262,.44,-.10],[.43,.42,-.24],[.40,.31,-.21],[.43,.24,-.23],[.36,.17,-.18],[.345,.10,-.17],[.262,.13,-.05]].map(p=>[p[0]*d,p[1],p[2]]),c=[d*.262,.29,-.06];Q.push(paintBy(geo(fin.slice(0,-1).flatMap((p,k)=>[...c,...p,...fin[k+1]])),x=>new THREE.Color(blend(S.scale2,S.belly,(Math.abs(x)-.26)/.13)),{jit:.14,grad:0}));});
  /* scales over the back of the head, down to the nape */
  const sc=cut([[0,-.090],[.064,-.025],[.056,.05],[-.056,.05],[-.064,-.025]].reverse().reverse(),.030,0,[0,-.030]);[[.40,.262,.262,7,0],[.30,.268,.268,8,.5],[.20,.262,.262,7,0],[.115,.235,.245,6,.5]].forEach(([y,rx,rz,n,h],j)=>{for(let i=0;i<n;i++){const a=PI+(i-(n-1)/2)*.42;Q.push(place(group(M(sc,(i+j)%2?S.scale:S.scale2,{seed:i+j*9,jit:.16,rot:[.22,0,0]})),[Math.sin(a)*rx,y,Math.cos(a)*rz],[0,a,0]));}});
  /* a crown it is: gold band with points between horns and snout, the seal of a finished day in the middle */
  const cr=[];for(let i=0;i<7;i++){const a=(i-3)*.36,hh=[.08,.12,.155,.21][3-Math.abs(i-3)];cr.push(M(plate([[-.042,0],[.042,0],[.048,hh*.45],[0,hh],[-.048,hh*.45]],.024,{bevel:.006}),S.gold,{kind:'metal',at:[Math.sin(a)*.262,.590-.02*Math.cos(a)-Math.abs(i-3)*.012,Math.cos(a)*.17-.02],rot:[-.18,a,0]}));}
  Q.push(...cr,M(cut(star(12,.066,.05),.02,.02),S.gold,{kind:'metal',at:[0,.545,.232],rot:[-.62,0,0]}),lit(gem(.036,1),'#ff5a14','#ffe08a',{at:[0,.556,.246],scale:[1,1.1,.6]}));
  /* spines from the crown to the nape */
  [[.655,-.06,.14,-.5],[.645,-.17,.17,-.95],[.575,-.265,.16,-1.35],[.46,-.31,.13,-1.75],[.33,-.315,.10,-2.0]].forEach(([y,z,l,a],i)=>Q.push(M(pipe([[0,0,0,.034],[0,l*.5,-.008,.024],[0,l,-.03,0]],{n:4,flat:1.7}),i%2?S.belly:S.gold,{at:[0,y,z],rot:[a,0,0],grad:.4})));
  put(H,place(group(Q),[0,.0,0]));
  /* fire of the mane, between the horns */
  const fl=[];[[0,.63,-.10,.52,.105],[.10,.62,-.11,.40,.085],[-.10,.62,-.11,.42,.085],[.18,.60,-.13,.27,.065],[-.18,.60,-.13,.28,.065],[.05,.57,-.24,.40,.085],[-.06,.54,-.27,.34,.080]].forEach(([x,y,z,h,w],i)=>{[['#e8380c',1,0],['#ff8a1c',.72,.4],['#ff8a1c',.72,-.4],['#ffe27a',.42,.7],['#ffe27a',.42,-.7]].forEach(([c,k,e])=>fl.push(M(pipe([[x,y,z,w*.5*k],[x*1.15,y+h*.3,z-.02,w*k],[x*1.3,y+h*.65*k,z-.07,w*.55*k],[x*1.5,y+h*k,z-.15,0]],{n:4,seed:i}),c,{kind:'glow',at:[0,0,e*w]})));});
  const F=live(fl.map(m=>{m.position.y-=.62;m.position.z+=.12;return m;}),[0,.62,-.12]);put(H,F.o);X.ticks.push(t=>{F.i.scale.set(1+.05*Math.sin(t*9),1+.13*Math.sin(t*7.3)+.08*Math.sin(t*12.7),1);F.i.rotation.x=.06*Math.sin(t*3.1);});
  X.fx(H,fx('ember',{n:16,pts:[[.47,1.22,-.05],[-.47,1.22,-.05],[.5,.76,-.36],[-.5,.76,-.36],[0,.86,-.22],[.05,.82,-.25]],size:[.07,.07,.07],speed:.8,scale:.95,seed:2}));
  return X.out(['hair']);}
