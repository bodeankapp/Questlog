/* Singularity: a sword with a black hole for a heart. The blade is a crack in space with burning edges; near the point it comes apart and the pieces fall upward.
   Slim as a needle: it hangs in his right hand, the point down and away from him, so nothing of the armour is covered. STAND = that pose, also for the Beyond version (e_oldself.js). */
import {THREE,geo,loft,gem,mesh,group,place,line,grip,pipe,wield,fx,float} from './_forge.js';
import {hole,space,neb,planet,WARM} from '../sets/cosmos.js';import {paintBy,live,halo,lit} from './g2.js';
export const STAND={at:[-.84,1.55,.34],el:[-1.2,1.5,-.45],dir:[-.34,-.92,-.10],face:[-.10,0,1],rev:true};
export function singularity(o,{c=WARM,hot='#ffb04a',white='#fff4dc',metal='#14122a',wrap='#241c48',edge='#ffc46a',body=null,seed=1}={}){const KW=.44,S=[],L=[],M=(g,k,q={})=>mesh(g,k,{kind:'metal',jit:.16,...q}),gl=(P,w,z,k=hot)=>mesh(line(P,w,z),k,{kind:'glow',jit:.04});
  /* one piece of the blade: outline from the guard to the point as [y, left, right] rows; space on the flat, a burning edge */
  const piece=(R0,t,q)=>{const R=R0.map(([y,a,b])=>[y,a*KW,b*KW]),v=[],e=[],W=.020;for(const z of [1,-1])for(let i=0;i<R.length-1;i++){const [y,a,b]=R[i],[Y,A,B]=R[i+1],m=(a+b)/2,n=(A+B)/2,f=(D,p,r,s,u)=>z>0?D.push(...p,...r,...s,...p,...s,...u):D.push(...p,...s,...r,...p,...u,...s),I=(x,c0,k)=>x+(x<c0?1:-1)*Math.min(W,Math.abs(x-c0)*.8);
      const a1=I(a,m),b1=I(b,m),A1=I(A,n),B1=I(B,n);f(v,[a1,y,t*.7*z],[m,y,t*z],[n,Y,t*z],[A1,Y,t*.7*z]);f(v,[m,y,t*z],[b1,y,t*.7*z],[B1,Y,t*.7*z],[n,Y,t*z]);f(e,[a,y,0],[a1,y,t*.7*z],[A1,Y,t*.7*z],[A,Y,0]);f(e,[b1,y,t*.7*z],[b,y,0],[B,Y,0],[B1,Y,t*.7*z]);}
    return group(body?paintBy(geo(v),body,{kind:'glow',jit:.08,grad:0}):space(geo(v),q,1.25),mesh(geo(e),edge,{kind:'glow',jit:.10,grad:0}));};
  S.push(piece([[.36,-.12,.12],[.44,-.190,.190],[.60,-.150,.150],[.80,-.165,.145],[.94,-.180,.110]],.040,1));
  const F=[[[[.985,-.180,.055],[1.06,-.176,.138],[1.15,-.110,.164]],2],[[[1.185,-.145,.125],[1.29,-.158,.155],[1.34,-.090,.145]],3],[[[1.385,-.145,.075],[1.47,-.122,.120],[1.72,-.003,.003]],4]].map(([R,q],i)=>{const g=live([piece(R,.036-.003*i,q)]);L.push(g.o);return g;});
  /* splinters beside the break */
  const sp=live([[-.20,1.05,.05,.4],[.19,.99,.045,-.5],[.205,1.23,.055,.3],[-.185,1.36,.045,-.2],[.15,1.50,.035,.6]].map(([x,y,s,r],i)=>place(group(mesh(gem(s*.62,1.9),i%2?hot:metal,{kind:i%2?'glow':'metal',jit:.1})),[x*.62,y,0],[0,0,r])));L.push(sp.o);
  /* the light that still holds the pieces together */
  S.push(gl([[0,.46,.2],[.012,.70,1],[-.015,.94,1.2],[.02,1.17,1.1],[0,1.36,.9],[.004,1.62,.1]],.011,.048,white));
  /* guard: two claws of star metal that close round the hole */
  [1,-1].forEach(s=>{S.push(M(pipe([[s*.03,.13,0,.026],[s*.115,.115,0,.030],[s*.185,.18,0,.024],[s*.195,.29,0,.016],[s*.155,.39,0,0]],{n:5}),metal),mesh(pipe([[s*.05,.10,.022,.004],[s*.125,.085,.026,.007],[s*.208,.17,.022,.006],[s*.215,.29,.016,.005],[s*.168,.385,.008,.001]],{n:3}),hot,{kind:'glow',jit:.05}));});
  const b=hole(.068,{c,tilt:.18,at:[0,.245,.0],push:.10});L.push(b.o);
  S.push(...grip(-.36,.12,.044,{wrap,trim:hot},{turns:6}),mesh(gem(.036,1.6),hot,{kind:'glow',at:[0,-.42,0]}),mesh(gem(.020,1.6),white,{kind:'glow',at:[0,-.42,.024]}));
  const f=fx('stardust',{color:white,color2:hot,n:14,at:[0,1.05,0],size:[.3,1.1,.2],scale:.7,speed:.9,seed:6+seed}),g=fx('shard',{color:white,color2:'#8a5cff',n:5,at:[0,1.35,0],r:.2,size:[.36,.7,.3],scale:.4,speed:.8,seed:8});L.push(f.o,g.o);
  return wield({o:S,fl:L,hold:STAND,ticks:[f.tick,g.tick,b.tick,t=>{F.forEach((q,i)=>{q.i.position.set(.012*(i+1)*Math.sin(t*.9+i*2),.010*(i+1)*(1+Math.sin(t*1.1+i)),0);q.i.rotation.z=.018*(i+1)*Math.sin(t*.7+i);});sp.i.position.y=.03*Math.sin(t*1.0);}]});}
export const build=o=>singularity(o);
