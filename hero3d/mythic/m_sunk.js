/* Anchor Cut Free: a golden anchor, one arm broken off; deep-sea glass has grown into the break. It floats beside his free hand on its own small sea, the cut chain drifts up from it.
   Effect: bubbles rise from the water. */
import {THREE,C,rng,geo,loft,plate,box,gem,ring,rock,mesh,group,place,PI,kit,pipe,lit,light,halo,live,cut,star,paintBy,ramp,grid,sat} from './g2.js';
import {fx} from '../fx.js';
const G={kind:'metal'},S={gold:'#e8b040',gold2:'#b87a26',lo:'#0b4f86',hi:'#4fd6e6',tip:'#e8ffff'};
/* water is seen through: one shared material */
let WATER=null;const water=()=>WATER||(WATER=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.80,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
/* a flowing ring of water. list of {r, y, h height, w how far the crest leans out, tilt:[x,z], v speed, col:[deep,mid,light,foam], phase}. One mesh */
export function tide(list,{n=38}={}){const m0=5,tot=list.length*n*(m0-1)*6,A=new Float32Array(tot*3),K=new Float32Array(tot*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(A,3));g.setAttribute('color',new THREE.BufferAttribute(K,3));const m=new THREE.Mesh(g,water());m.frustumCulled=false;m.renderOrder=4;m.userData={k:'haze',live:true,aura:true};
  /* cross-section: a wave that curls outwards. [out, up] */
  const PR=[[-.55,-.45],[.45,-.55],[.05,.15],[.30,.80],[1.05,.72]],ORD=[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]];
  const lay=t=>{let q=0;list.forEach(L=>{const P=[];for(let i=0;i<=n;i++){const a=i%n/n*PI*2,f=t*L.v+(L.phase||0),e=.55+.30*Math.sin(a*3-f*2.1)+.22*Math.sin(a*5+f*1.3)+.18*Math.sin(a*2-f),h=L.h*Math.max(.18,e),s=Math.sin(a),c=Math.cos(a),yy=L.y+L.tilt[0]*c*L.r+L.tilt[1]*s*L.r+.025*Math.sin(a*4-f*2);P.push(PR.map(([o,u],k)=>{const r=L.r+o*L.w*h/L.h*1.1;return [s*r,yy+u*h+(k===4?(i%2?.030:-.008)*(.5+e)+.02*Math.sin(a*13+f*3):0),c*r*.93];}));}
      for(let i=0;i<n;i++)for(let k=0;k<m0-1;k++)for(const [x,y] of ORD){const p=P[i+x][k+y];A[q++]=p[0];A[q++]=p[1];A[q++]=p[2];}});g.attributes.position.needsUpdate=true;};
  let o=0;list.forEach((L,li)=>{const C=L.col.map(c=>new THREE.Color(c)),r=rng(li+3);for(let i=0;i<n;i++)for(let k=0;k<m0-1;k++)for(let j=0;j<6;j++){if(j%3===0)L.f=.82+r()*.36;const c=C[k];K[o++]=c.r*L.f;K[o++]=c.g*L.f;K[o++]=c.b*L.f;}});
  lay(0);return {o:m,tick:lay};}
export const link=(r,c,at,rot,open)=>mesh(ring(r,r*.30,{n:7,m:3,arc:open||PI*2}).scale(.72,1.15,1),c,{...G,at,rot,grad:.1});
export function build(o){const X=kit(o),M=mesh,q=[];
  /* anchor: ring, stock, shank, one whole arm; the other is glass */
  q.push(M(ring(.052,.017,{n:9,m:4}),S.gold,{...G,at:[0,.225,0]}),M(loft([{y:-.21,rx:.040,rz:.034},{y:.0,rx:.030,rz:.028},{y:.175,rx:.026,rz:.026}],{n:6}),S.gold,G),M(pipe([[-.155,.105,0,.020],[-.06,.122,0,.024],[.06,.122,0,.024],[.155,.105,0,.020]],{n:6}),S.gold2,G),...[1,-1].map(d=>M(gem(.034,1),S.gold,{...G,at:[d*.168,.103,0]})),
    M(pipe([[.0,-.215,0,.040],[-.10,-.195,0,.038],[-.175,-.120,0,.030],[-.205,-.035,0,.014]],{n:6}),S.gold,G),M(plate([[-.285,-.070],[-.200,.060],[-.120,-.055],[-.190,-.040]].reverse(),.036,{bevel:.010}),S.gold,G),
    /* the break, and the glass that grew in it */
    M(pipe([[.0,-.215,0,.040],[.075,-.205,0,.040],[.098,-.188,0,.030]],{n:6,jag:.15,seed:4}),S.gold,G),...[[.085,-.195,.050,.150,-1.05],[.135,-.155,.042,.210,-.35],[.105,-.205,.032,.110,-1.7],[.085,-.180,.030,.130,.05],[.165,-.110,.030,.130,-.85]].map(([x,y,r,h,a],i)=>lit(gem(r,h/r*.62),S.lo,S.tip,{at:[x-Math.sin(a)*h*.42,y+Math.cos(a)*h*.42,0],rot:[0,0,a],seed:i,fn:(X,Y)=>Y>0?['#1f9cc4',S.tip]:[S.lo,S.hi]})),
    /* a drop of the deep in the crossing */
    M(cut(star(6,.062,.052),.02,.02),S.gold2,{...G,at:[0,.0,.016]}),lit(rock(.044,3,.05),S.lo,S.tip,{at:[0,0,.044],scale:[1,1.15,.6],spark:.6}),
    halo(.40,'#38c8e0',.26,[0,0,-.03]));
  /* the cut chain drifts up out of the ring, its last link is open */
  [[.02,.315,.2],[.055,.405,1.2],[.045,.500,.4],[.095,.585,1.3],[.150,.655,.7]].forEach(([x,y,r],i)=>q.push(link(.044,i%2?S.gold2:S.gold,[x,y,.02*(i%2)],[0,r,-.25*(i>2)],i===4?PI*1.3:0)));
  const a=live(q,[.92,1.30,.30]);a.o.scale.setScalar(1.62);a.o.userData.rigid=true;X.put('root',a.o);
  const w=tide([{r:.205,y:-.17,h:.062,w:.060,tilt:[-.20,.16],v:1.1,col:['#0a4a86','#1480b4','#46cfe0','#effeff']}],{n:22});a.i.add(w.o);X.ticks.push(w.tick,t=>{a.i.rotation.set(0,.45*Math.sin(t*.6),.09*Math.sin(t*1.1));a.i.position.y=.035*Math.sin(t*1.25);});
  X.fx('root',fx('bubble',{color:'#d8fcff',color2:'#4fc6de',n:7,at:[.95,1.20,.26],size:[.60,.25,.45],speed:.75,scale:.75,seed:4}));
  return X.out([]);}
