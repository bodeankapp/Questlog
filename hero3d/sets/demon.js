/* Two signs of the last ronin (sets/wraith.js): a demon face in relief, and a sword that broke. */
import {THREE,geo,mesh,group,place,cut,paintBy,pipe,sat,rng,G} from './_kit.js';
import {hornOf} from './_kit.js';
const M=mesh,g=(d,s)=>Math.exp(-d*d/(s*s)),LIT='#ffcf62',HOT='#ff4a22',GOLD='#e8ab3e';
const wide=y=>y>.06?.41*Math.pow(Math.max(0,1-Math.pow((y-.06)/.47,2.6)),.5):.41-.27*Math.pow((.06-y)/.60,1.5);
const zf=(x,y)=>{const w=Math.max(.02,wide(y)),a=Math.abs(x);return .27*Math.sqrt(Math.max(0,1-Math.pow(Math.min(1,a/w),2)))+.105*g(y-(.13+.42*(a-.06)),.065)*(a>.03?1:.6)+.15*g(x,.075)*(y<.13&&y>-.17?.35+(.13-y)*2.2:0)+.085*g(a-.25,.09)*g(y+.07,.08)-.085*g(a-.18,.09)*g(y-.045-.35*(a-.18),.055)+.075*g(y+.235,.045)*g(x,.24)-.11*g(y+.335,.055)*g(x,.19)+.075*g(y+.47,.06)*g(x,.13);};
/* about 0.8 wide and 1 high, it looks along +z. c, c2 = the light and the shaded colour, half = only that side (1 = +x), cracks = broken over one eye and mended */
export function demon({c='#efe6d0',c2='#b9a98c',brow=GOLD,horns=0,half=0,cracks=0,seed=1,nx=12,ny=15}={}){const v=[],Q=[],X0=y=>half?half*.018*Math.sin(y*31):0,
    P=(i,j)=>{const y=-.54+j/ny*1.06,w=wide(y),u=i/nx*2-1,x=half?(half>0?X0(y)+(u+1)/2*(w-X0(y)):-w+(u+1)/2*(w+X0(y))):u*w;return [x,y,zf(x,y)];};
  const T=(a,b,d)=>{const x=(a[0]+b[0]+d[0])/3,y=(a[1]+b[1]+d[1])/3;if(cracks&&x>.16&&y>.27+.25*(.4-x))return;v.push(...a,...b,...d);},n=half?nx/2:nx;
  const PP=(i,j)=>half?P(i*2,j):P(i,j);for(let j=0;j<ny;j++)for(let i=0;i<n;i++){const a=PP(i,j),b=PP(i+1,j),d=PP(i+1,j+1),e=PP(i,j+1);if((i<n/2)===(j%2===0)){T(a,b,d);T(a,d,e);}else{T(a,b,e);T(b,d,e);}}
  const A=new THREE.Color(c),B=new THREE.Color(c2),K=new THREE.Color('#120a0e'),o=new THREE.Color();
  Q.push(paintBy(geo(v),(x,y)=>{const a=Math.abs(x),eye=g(a-.18,.10)*g(y-.05-.35*(a-.18),.055),m=g(y+.335,.05)*g(x,.20);return o.copy(A).lerp(B,sat(.55*g(y+.06,.12)*g(a-.12,.10)+(a>.30?.55:0)+(y<-.40?.3:0))).lerp(K,sat((eye-.42)*2.6)+sat((m-.45)*2.4)>.5?1:0).clone();},{...G,jit:.05,grad:.12}));
  [1,-1].filter(d=>!half||d===half).forEach(d=>{const at=(x,y,e=.02)=>[d*x,y,zf(x,y)+e],poly=(L,k,e)=>{const p=L.map(([x,y])=>at(x,y,e)),w=[];for(let i=1;i<p.length-1;i++)d>0?w.push(...p[0],...p[i],...p[i+1]):w.push(...p[0],...p[i+1],...p[i]);return M(geo(w),k,{kind:'glow',jit:.04,grad:0});};
    /* burning eyes: the outer corner high */
    Q.push(poly([[.075,.005],[.17,.005],[.285,.095],[.20,.085],[.10,.045]],HOT,.045),poly([[.095,.012],[.17,.018],[.255,.080],[.19,.070],[.115,.040]],'#ffe9a8',.056));
    /* heavy brows that run out into a point, and a line under the cheek */
    Q.push(M(pipe([[...at(.030,.105,.035),.022],[...at(.12,.150,.045),.046],[...at(.25,.225,.045),.042],[d*.40,.335,.13,.026],[d*.49,.47,.06,0]],{n:5}),brow,{...G,jit:.08}),
      M(pipe([[...at(.10,-.17,.030),.012],[...at(.23,-.15,.035),.026],[...at(.31,-.02,.03),.018],[d*.42,.10,.05,0]],{n:4}),c2,{...G,jit:.08}));
    /* tusks: two up from the jaw, two down */
    Q.push(M(pipe([[...at(.155,-.395,.0),.034],[d*.180,-.32,.245,.032],[d*.175,-.20,.265,0]],{n:5}),'#fff3d6',{jit:.06}),M(pipe([[...at(.085,-.265,.0),.026],[d*.090,-.33,.275,.022],[d*.088,-.42,.255,0]],{n:4}),'#fff3d6',{jit:.06}),M(pipe([[...at(.028,-.265,.0),.017],[d*.030,-.325,.265,0]],{n:4}),'#fff3d6',{jit:.06}));
    if(horns)Q.push(hornOf([[0,0,0,.085],[.10,.14,.07,.082],[.23,.26,.06,.062],[.29,.42,-.04,.036],[.23,.59,-.14,0]].map(([x,y,z,r])=>[d*(.17+x*horns),.36+y*horns,.10+z*horns,r*Math.sqrt(horns)]),[[0,'#2a1a18'],[.4,'#8a5a20'],[.75,GOLD],[1,'#fff2c4']],{n:5,seed}));});
  if(!half)Q.push(M(cut([[0,.44],[.050,.33],[0,.21],[-.050,.33]].reverse(),.05,0,[0,.33]),GOLD,{...G,at:[0,0,.27]}));
  /* gold in the breaks */
  if(cracks)[[[.17,.52,.3],[.18,.40,1.1],[.24,.30,1.2],[.36,.26,.4]],[[.20,.36,1],[.10,.27,1.2],[.16,.12,.9],[.06,.02,1],[.12,-.12,.9],[.04,-.24,.2]],[[-.40,.02,.3],[-.27,-.06,1.1],[-.31,-.18,.9],[-.18,-.30,.2]],[[-.06,.50,.3],[-.10,.36,1],[-.02,.24,.2]]].forEach(L=>[[.016,LIT,.030]].forEach(([w,k,e])=>Q.push(M(pipe(L.map(([x,y,q])=>[x,y,zf(x,y)+e*.5,w*q]),{n:4}),k,{kind:'glow',jit:.05}))));
  return Q;}
/* a broken sword along +y: returns [what still stands, the point that hangs above it]. l = length, w = half width, u = where it broke */
export function stump(l,w,u,seed=1,{flat='#24252f',edge='#f1f4f8',au=GOLD}={}){const r=rng(seed),bend=.10*(seed%2?1:-1),X=y=>bend*Math.pow(y/l,2)*l,sl=(r()<.5?-1:1)*.11,W=y=>w*(y>l*.80?Math.max(.0,1-Math.pow((y-l*.80)/(l*.20),1.6)):.80+.25*y/l),
    part=(a,b,sa,sb,tip)=>{const n=3,E=[],F=[],d=.030,p=(i,s,z)=>{const y0=a+(b-a)*i/n,k=i===0?sa:i===n?sb:0,y=y0+s*k;return [X(y0)+s*W(y0)+(tip&&i===n?-w*.8:0),y,z];},q=(L,A,B,C,D,z)=>z>0?L.push(...A,...B,...C,...A,...C,...D):L.push(...A,...C,...B,...A,...D,...C);
      for(const z of [1,-1])for(let i=0;i<n;i++){const j=i+1;q(E,p(i,.38,d*z),p(i,1,0),p(j,1,0),p(j,.38,d*z),z);q(F,p(i,-1,0),p(i,.38,d*z),p(j,.38,d*z),p(j,-1,0),z);}
      return [M(geo(E),edge,{...G,jit:.05,grad:.12}),M(geo(F),flat,{...G,jit:.12,grad:.1})];},
    y=l*u,gap=.075,Z=(y0,s,k)=>[1,.45].map((h,i)=>M(pipe([[X(y0)-W(y0)*.98,y0-sl,0,.010*h],[X(y0)-w*.30,y0-sl*.1+.035,0,.024*h],[X(y0)+w*.20,y0-.030,0,.022*h],[X(y0)+W(y0)*.98,y0+sl,0,.008*h]].map(p=>[p[0],p[1],p[2]+(i?.030:0),p[3]]),{n:4}),i?'#fff6da':k,{kind:'glow',jit:.05}));
  return [[...part(.16,y,0,sl),...Z(y,1.7,LIT),M(pipe([[X(y),y-.02,0,.014],[X(y)+.02,y+gap*.5,0,.020],[X(y),y+gap+.03,0,.010]],{n:4}),HOT,{kind:'glow'}),
      /* guard and collar */M(cut([[-.13,-.02],[-.06,-.05],[.06,-.05],[.13,-.02],[.13,.03],[.06,.055],[-.06,.055],[-.13,.03]],.045,.045,[0,0],1),au,{...G,at:[0,.42*l*.55,0]})],
    [...part(y+gap,l,sl,0,1),...Z(y+gap,1.5,HOT)]];}
