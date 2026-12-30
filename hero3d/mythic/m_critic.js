/* Greaves of Kind Words: porcelain and gold with a rose enamel heart at the knee, wings of real feathers and long ribbons on which somebody wrote kind words.
   Effect: petals fall softly from the knees. */
import {THREE,C,rng,geo,loft,plate,gem,mesh,group,place,PI,kit,lit,light,halo,live,swing,cut,star,HEART,paintBy,ramp,feather,grid,strip,sat,lerp} from './g2.js';
import {fx} from '../fx.js';
export const G={kind:'metal'};
const S={por:'#f4ead8',por2:'#e3cfb4',rose:'#d9657a',roseD:'#a63f58',gold:'#e2ae52',cloth:'#c98d86',cloth2:'#8f5258',lo:'#e8627c',hi:'#ffd0c0'};
/* leg profiles, top to bottom: [y,rx,rz,z] */
export const TH=[[.10,.165,.20,0],[-.08,.203,.213,0],[-.24,.200,.206,.008],[-.40,.178,.186,.008],[-.54,.155,.160,0],[-.65,.146,.156,0]],SH=[[.07,.146,.156,0],[-.06,.150,.158,-.004],[-.17,.154,.162,-.022],[-.28,.132,.138,-.014],[-.36,.110,.116,0],[-.52,.094,.100,0]];
const row=(P,y)=>{let i=0;while(i<P.length-2&&P[i+1][0]>y)i++;const a=P[i],b=P[i+1],t=sat((a[0]-y)/(a[0]-b[0]));return [lerp(a[1],b[1],t),lerp(a[2],b[2],t),lerp(a[3],b[3],t)];};
/* point on the leg: a = angle (0 front, + outside), d = side */
export const legAt=(P,d)=>(a,y,off=0)=>{const [x,z,c]=row(P,y);return [d*Math.sin(a)*(x+off),y,Math.cos(a)*(z+off)+c];};
export const tubeOf=(P,ys,off,{n=8,d=1,jag=0,seed=1}={})=>{const q=rng(seed),at=legAt(P,d);return geo(grid(ys.map(y=>{const L=Array.from({length:n},(_,i)=>at((i+.5)/n*PI*2,y+(q()-.5)*jag,off+(q()-.5)*jag));return [...L,L[0]];})));};
/* plate round the leg: rows [y, offset, half angle, dip of the middle, ridge]; closed towards the leg at top and bottom */
export const shell=(P,d,rows,{mid=0,n=4,th=.024}={})=>{const at=legAt(P,d),mk=(q,e)=>Array.from({length:n+1},(_,i)=>{const u=i/n*2-1,w=1-Math.abs(u);return at(mid+u*q[2],q[0]+(q[3]||0)*w,q[1]+(q[4]||0)*w-e);});const A=rows.map(q=>mk(q,0)),B=rows.map(q=>mk(q,th));return geo([...grid(A),...grid([A[0],B[0]]),...grid([A[A.length-1],B[B.length-1]]),...grid(A.map((r,i)=>[r[0],B[i][0]])),...grid(A.map((r,i)=>[r[n],B[i][n]]))]);};
export const onLeg=(P,d,o,a,y,off,tip=0)=>{o.position.set(...legAt(P,d)(a,y,off));o.rotation.order='YXZ';o.rotation.set(tip,d*a,o.rotation.z);return o;};
export const pelvis=c=>mesh(loft([{y:-.35,rx:.09,rz:.14},{y:-.24,rx:.25,rz:.205},{y:-.13,rx:.335,rz:.245},{y:0,rx:.34,rz:.248},{y:.18,rx:.318,rz:.238}],{n:9,rot:.2,jag:.015}),c,{grad:.2});
/* ribbon that flies back in the wind: two hinged lengths, written on. at = root, d = side */
export function ribbon(at,d,l,w,c,ink,{seed=1,drop=.5}={}){const P=(u,v)=>[d*(.10*u+.42*u*u)*l,-drop*u*l+.055*Math.sin(u*7+seed)*l,(-.70*u-.05*Math.sin(u*5+seed*2))*l],W=u=>w*(1-.15*u),N=7,half=(a,b,fork)=>{const R=[];for(let i=0;i<=N/2+.5;i++){const u=lerp(a,b,i/Math.floor(N/2+.5)),p=P(u),t=.35*Math.sin(u*6+seed);R.push([[p[0]+W(u)*t*d,p[1]+W(u),p[2]],[p[0]+(fork&&u===b?-d*.05*l:0),p[1],p[2]+(fork&&u===b?.07*l:0)],[p[0]-W(u)*t*d,p[1]-W(u),p[2]]]);}return geo(grid(R,seed));};
  const word=(a,b)=>{const v=[],q=rng(seed+3);for(let u=a+.05;u<b-.05;u+=.028+q()*.02){const p=P(u),n=P(u+.018),h=W(u)*(.22+q()*.25);if(q()<.18)continue;for(const e of [-.007,.007]){const A=[p[0]+e*d*-1,p[1]+h,p[2]+e],B=[p[0]+e*d*-1,p[1]-h*.8,p[2]+e],D=[n[0]+e*d*-1,n[1]-h*.2,n[2]+e];v.push(...A,...B,...D);}}return geo(v);};
  const tail=swing(P(.5),{y:.24,z:.10,s:1.3,p:-1+seed},mesh(half(.5,1,1),c,{seed,jit:.10,grad:.1}),mesh(word(.5,.92),ink,{jit:0,grad:0}));
  const g=swing([0,0,0],{y:.13,z:.08,x:.06,s:1.3,p:seed},mesh(half(0,.5),c,{seed:seed+1,jit:.10,grad:.1}),mesh(word(.06,.5),ink,{jit:0,grad:0}));g.add(tail);g.position.set(...at);return g;}
/* small wing: layered feathers in a fan from the knee, back and out */
export const wing=(d,c1,c2,tip,{n=6,l=.42,w=.05,seed=1}={})=>{const t=[],f=(L,W,a,z,c,k)=>{const cc=ramp([[0,c],[.62,c],[1,tip]]);t.push(place(group(paintBy(feather(L,W,{bend:.22,seed:seed+k}),(x,y)=>cc(y/L),{jit:.09,grad:0,seed:k})),[0,0,z],[0,0,-d*a]));};
  for(let i=0;i<n;i++)f(l*(1-i*.085),w*(1.1-i*.03),.70+i*.27,-.012*i,i%2?c2:c1,i);for(let i=0;i<n-2;i++)f(l*.56*(1-i*.09),w*.95,.84+i*.32,.022-.008*i,c1,i+9);return t;};
export function build(o){const X=kit(o),{put,both}=X,M=mesh;put('hips',pelvis(S.cloth2));
  both((s,d,i)=>{const L='leg'+s,N='shin'+s,at=legAt(TH,d),as=legAt(SH,d);
    put(L,M(tubeOf(TH,[.10,-.08,-.24,-.40,-.54,-.65],.010,{n:9,d,jag:.012,seed:i+2}),S.cloth,{grad:.3}),
      /* porcelain thigh plates that lap like petals */
      M(shell(TH,d,[[-.04,.028,1.0,.03],[-.20,.050,1.15,0,.012],[-.33,.042,.80,-.06,.012]],{mid:.25}),S.por,{jit:.07}),M(shell(TH,d,[[-.315,.048,.86,-.062,.012],[-.350,.052,.80,-.066,.012]],{mid:.25,th:.03}),S.gold,G),
      M(shell(TH,d,[[-.30,.030,.95,-.02],[-.42,.044,1.0,-.01,.010],[-.53,.034,.62,-.05,.010]],{mid:.10}),S.por2,{jit:.07}),M(shell(TH,d,[[-.515,.040,.66,-.052,.010],[-.548,.043,.60,-.056,.010]],{mid:.10,th:.03}),S.gold,G),
      ...[-.13,-.27,-.45].map((y,k)=>M(strip((a,Y,e)=>at(a,Y,e),[[1.9,y+.01],[2.6,y],[3.4,y],[4.1,y+.01]],.045,.020),S.roseD)));
    /* knee: a porcelain flower opening round a glowing heart */
    const fl=[];for(let k=0;k<7;k++){const a=k/7*PI*2+PI/2;fl.push(place(group(M(cut([[-.040,.02],[.040,.02],[.062,.085],[.040,.145],[0,.168],[-.040,.145],[-.062,.085]].map(p=>[p[0],p[1]]),.030,.012,[0,.09]),k%2?'#f2849a':'#c42e55',{seed:k,jit:.06,grad:0,rot:[-.24,0,0]})),[0,0,-.012],[0,0,a-PI/2]));}
    fl.push(M(cut(star(7,.120,.092,-PI/2),.035,.01),S.gold,{...G}),lit(cut(HEART.map(p=>[p[0]*.170,p[1]*.170]),.060,.02),'#c4304e','#ff9c98',{at:[0,.004,.030],spark:.8}),halo(.26,'#ff8a7c',.10,[0,0,.07]));
    const kn=group(fl);kn.scale.setScalar(1.32);put(N,onLeg(SH,d,kn,.0,.03,.075,-.05),M(tubeOf(SH,[.07,-.06,-.17,-.28,-.36,-.50],.010,{n:9,d,jag:.008,seed:i+5}),S.cloth2,{grad:.3}),
      M(shell(SH,d,[[-.10,.030,.75,.02,.010],[-.22,.040,.95,0,.022],[-.35,.036,.72,0,.018],[-.42,.030,.45,-.03,.012]],{mid:0}),S.por,{jit:.07}),M(shell(SH,d,[[-.125,.044,.80,-.035,.018],[-.155,.046,.80,-.04,.018]],{mid:0,th:.03}),S.gold,G),
      M(shell(SH,d,[[-.02,.026,.75],[-.18,.030,.9],[-.36,.026,.6]],{mid:PI}),S.por2,{jit:.07}),M(strip(as,[[0,-.20,.3],[0,-.27,1],[0,-.36,.2]],.045,.068),S.rose,{grad:0}));
    /* wing on the outside of the knee; it stirs */
    const w=live([...wing(d,'#fff0ea','#f2849a','#c42e55',{n:7,l:.68,w:.078,seed:3+i}),M(cut(star(6,.055,.040),.03,.01),S.gold,{...G,at:[0,0,.045]}),lit(gem(.022,1.2),S.lo,S.hi,{at:[0,0,.072]})],[d*.190,.0,-.03],[.05,d*.34,0]);put(N,w.o);X.ticks.push(t=>{w.i.rotation.set(0,d*.10*Math.sin(t*1.35+i),-d*.05*Math.sin(t*1.35+i+.7));});
    put(N,ribbon([d*.08,.0,-.16],d,.80,.040,'#f3c9bd',S.roseD,{seed:1+i,drop:.34}));if(d>0)put(N,ribbon([d*.02,-.05,-.17],d,.62,.034,S.rose,'#fff0dc',{seed:4+i,drop:.62}));
    X.fx(N,fx('petal',{color:'#ffd0cc',color2:'#e27488',n:6,at:[d*.16,.08,.02],size:[.46,.16,.36],speed:.75,scale:.74,seed:3+i}));});
  return X.out(['thigh','shin','pelvis']);}
