/* Boots of the Long Rest: a volcano that went to sleep. Columns of basalt stand round the ankle like a crater, fire still glows between them, and moss with small
   white flowers has grown where the lava cooled. Effect: embers and a wisp of smoke from the crater, light under every step. */
import {THREE,C,rng,geo,loft,plate,gem,rock,mesh,group,place,PI,kit,hull,pipe,lit,light,halo,live,cut,star,paintBy,ramp,blend,lerp} from './g2.js';
import {fx} from '../fx.js';
const S={r1:'#73737c',r2:'#54535f',r3:'#393844',claw:'#1d181c',claw2:'#c96a3a',moss:'#7f9a3c',moss2:'#557331',fire:[[0,'#ffe27a'],[.4,'#ff8a22'],[1,'#c42c0a']],glow:'#ff7a22',petal:'#fff3e0',core:'#ffc23a'};
/* six-sided column from the foot of the shaft up and outwards */
const column=(a,r0,r1,w,y0,y1,sd)=>{const s=Math.sin(a),c=Math.cos(a);return loft([{y:y0,rx:w*.92,rz:w*.92,x:s*r0,z:c*r0},{y:y0+(y1-y0)*.55,rx:w,rz:w,x:s*(r0+r1)/2.05,z:c*(r0+r1)/2.05},{y:y1-.012,rx:w*1.02,rz:w*1.02,x:s*r1,z:c*r1},{y:y1+.010*(sd%3-1),rx:w*.84,rz:w*.84,x:s*r1,z:c*r1}],{n:5,rot:a+sd,jag:.05,seed:sd});};
export const pad=(r,sd,c,at,sc=[1,.55,1],rot)=>mesh(rock(r,sd,.22),c,{at,scale:sc,rot,seed:sd,jit:.20,grad:.35});
export const flower=(s,c,m,at,rot,n=5)=>place(group(mesh(cut(star(n,s,s*.52),.010,.0),c,{jit:.05,grad:0}),mesh(gem(s*.30,1),m,{kind:'glow',at:[0,0,.010]})),at,rot);
/* one foot (d = side): stone plates over a glowing core */
export function foot(S,d){const M=mesh,F=[],f=ramp(S.fire),sec=(z,x,y0,y1)=>({z,h:[[.01,y1],[x*.62,y1-.018],[x,(y0+y1)/2],[x*.96,y0]]});
  F.push(paintBy(hull([sec(-.185,.105,-.125,.06),sec(-.05,.140,-.125,.10),sec(.12,.146,-.125,.045),sec(.30,.130,-.125,-.02)],{seed:2}),(x,y)=>f((y+.13)/.17),{kind:'glow'}));
  /* sole: two broad slabs with a gap of fire */
  const sole=(z0,z1,w)=>loft([{y:-.172,pts:[[w*.86,z0+.01],[w,z0+.05],[w,z1-.05],[w*.82,z1-.01],[-w*.82,z1-.01],[-w,z1-.05],[-w,z0+.05],[-w*.86,z0+.01]].reverse()},{y:-.108,pts:[[w*.9,z0],[w*1.06,z0+.05],[w*1.06,z1-.05],[w*.88,z1],[-w*.88,z1],[-w*1.06,z1-.05],[-w*1.06,z0+.05],[-w*.9,z0]].reverse()}]);
  F.push(M(sole(-.215,.015,.150),S.r3,{jit:.12}),M(sole(.040,.335,.168),S.r3,{jit:.12}));
  /* instep: three lapping plates */
  [[-.02,.115,.145,.14],[.10,.075,.170,.15],[.215,.025,.180,.14]].forEach(([z,y,w,l],i)=>F.push(M(hull([{z:z-l*.50,h:[[.015,y+.010],[w*.55,y-.012],[w*.96,y-.085],[w,-.090+.012*i]]},{z:z+l*.10,h:[[.015,y+.032],[w*.58,y+.008],[w*1.04,y-.075],[w*1.06,-.095+.012*i]]},{z:z+l*.46,h:[[.015,y-.005],[w*.55,y-.022],[w,y-.09],[w*1.0,-.092+.012*i]]}],{jag:.05,seed:i+3}),i%2?S.r2:S.r1,{seed:i+3,jit:.15,grad:.35})));
  F.push(M(hull([{z:-.255,h:[[.012,.02],[.07,.0],[.095,-.05],[.09,-.10]]},{z:-.17,h:[[.012,.085],[.09,.06],[.142,-.02],[.145,-.10]]},{z:-.095,h:[[.012,.09],[.09,.07],[.150,-.02],[.152,-.10]]}],{jag:.05,seed:8}),S.r2,{jit:.15,grad:.3}));
  /* three claws in front, one behind */
  [[-.118,.36,-.24,.052],[0,.385,0,.062],[.118,.36,.24,.052]].forEach(([x,z,a,w],i)=>F.push(M(rock(w*1.25,i+4,.12),S.r1,{at:[x,-.085,z-.045],scale:[1,.95,1.15],seed:i+5}),paintBy(pipe([[x,-.075,z-.02,w*.80],[x+a*.10,-.070,z+.055,w*.74],[x+a*.22,-.118,z+.120,w*.42],[x+a*.28,-.168,z+.142,0]],{n:5,seed:i}),(X,Y,Z)=>new THREE.Color(blend(S.claw,S.claw2,(Z-z-.02)/.13)),{jit:.10,grad:0})));
  F.push(M(pipe([[0,.0,-.22,.050],[0,.03,-.30,.036],[0,.10,-.37,0]],{n:5,seed:7}),S.claw,{jit:.12}));
  return F;}
/* glow on the ground under the foot */
export const under=(c,p=.5,R=.40)=>{const h=halo(R,c,p,[0,0,0],{n:12,sy:1.22});h.rotation.x=-PI/2;h.position.set(0,-.150,.08);return h;};
export function build(o){const X=kit(o),{put,both}=X,M=mesh,f=ramp(S.fire);
  both((s,d,i)=>{const N='shin'+s,F='foot'+s,q=rng(5+i);put(F,...foot(S,d),under(S.glow,.55));
    /* moss has taken the instep: soft pads, two flowers and a fern */
    put(F,pad(.112,3+i,S.moss,[d*.045,.118,.045],[1.15,.50,1.0]),pad(.086,6+i,S.moss2,[-d*.055,.105,.075],[1,.5,1]),pad(.082,9+i,S.moss,[d*.085,.060,.185],[1,.55,1.1]),pad(.050,12+i,S.moss2,[-d*.11,-.02,.235],[1,.6,1.1]),pad(.055,14+i,S.moss,[d*.135,-.045,.02],[.6,.9,1.2]),
      flower(.058,S.petal,S.core,[d*.075,.180,.075],[-.7,d*.35,0]),flower(.046,S.petal,S.core,[d*.10,.120,.215],[-.6,d*.5,.3]),flower(.040,S.petal,S.core,[-d*.055,.155,.10],[-.6,-d*.4,.6]));
    /* fire runs over the edge and down the instep */
    [['#c42c0a',1,0],['#ff8a22',.64,.014],['#ffe27a',.28,.026]].forEach(([c,w,e])=>{const P=[[.0,.36,.250,.075],[d*.02,.26,.285,.060],[-d*.02,.16,.215,.070],[d*.01,.10,.245,.055],[0,.0,.335,.030],[0,-.09,.395,.006]],v=[],q=(p,s)=>[p[0]+s*p[3]*w,p[1]+e*.7,p[2]+e];for(let k=0;k<5;k++){const [A,B]=[P[k],P[k+1]];v.push(...q(A,-1),...q(B,-1),...q(B,1),...q(A,-1),...q(B,1),...q(A,1));}put(F,M(geo(v),c,{kind:'glow',jit:.08,grad:0}));});
    /* the crater: fire inside, columns around it, higher on the outside */
    put(N,paintBy(loft([{y:-.60,rx:.150,rz:.158},{y:-.40,rx:.196,rz:.202},{y:-.235,rx:.236,rz:.240}],{n:9,cap:false}),(x,y)=>f((y+.24)/-.42),{kind:'glow'}),paintBy(loft([{y:-.235,rx:.236,rz:.240},{y:-.29,rx:.125,rz:.13}],{n:8,cap:false}),(x,y)=>f((-.22-y)/.09*.6),{kind:'glow'}));
    const n=8;for(let k=0;k<n;k++){const a=(k+.5)/n*PI*2,out=Math.sin(a)*d,h=-.215+(k%2?.05:.0)+.27*Math.max(0,out)+.035*Math.max(0,-Math.cos(a))+(q()-.5)*.055,c=[S.r1,S.r2,S.r1,S.r3,S.r2][k%5];put(N,M(column(a,.158,.242,.074+q()*.010,-.545+q()*.04,h,k+i*10),c,{seed:k,jit:.13,grad:.42}));
      if(k%4!==1)put(N,pad(.074+q()*.014,k+3,k%2?S.moss:S.moss2,[Math.sin(a)*.238,h+.006,Math.cos(a)*.238],[1.15,.46,1.15]));
      if(k%2===0){const w=.086,p=(u,x)=>{const y=-.52+(h+.50)*u,r=lerp(.158,.242,Math.min(1,u*1.02))+w*.93;return [Math.sin(a)*r+Math.cos(a)*x,y,Math.cos(a)*r-Math.sin(a)*x];},z=[[.16,.0],[.34,.020],[.48,-.018],[.66,.016],[.86,-.004]],e=[.002,.011,.013,.010,.001],v=[];for(let j=0;j<4;j++){const A=p(z[j][0],z[j][1]-e[j]),B=p(z[j][0],z[j][1]+e[j]),D=p(z[j+1][0],z[j+1][1]+e[j+1]),E=p(z[j+1][0],z[j+1][1]-e[j+1]);v.push(...A,...B,...D,...A,...D,...E);}put(N,M(geo(v),k%4?'#ff7a1e':'#ffa838',{kind:'glow'}));}
      if(k%5===0||k===7)put(N,M(pipe([[Math.sin(a)*.275,h,Math.cos(a)*.275,.022],[Math.sin(a)*.290,h-.07,Math.cos(a)*.290,.017],[Math.sin(a)*.272,h-.15-.05*q(),Math.cos(a)*.272,0]],{n:4,seed:k}),S.moss2,{jit:.2}));
      if(k%4===2)put(N,flower(.052,S.petal,S.core,[Math.sin(a)*.275,h+.040,Math.cos(a)*.262],[-.5,a,0]));}
    /* a ring of stones that the heat carries round the ankle */
    const p=live(Array.from({length:6},(_,k)=>{const a=k/6*2*PI;return M(rock(.052-.016*(k%2),k+2,.2),k%2?S.r2:S.r1,{at:[Math.sin(a)*.40,.05*Math.sin(k*2.1),Math.cos(a)*.38]});}),[0,-.33,0],[.16,0,-d*.22]);put(N,p.o);X.ticks.push(t=>{p.i.position.y=.025*Math.sin(t*1.3+i*2);p.i.rotation.y=d*t*.45;});
    X.fx(N,fx('ember',{n:8,at:[d*.05,-.18,0],size:[.42,.06,.42],speed:.72,scale:1.0,seed:4+i}));X.fx(F,fx('ember',{n:4,at:[0,-.10,.10],size:[.42,.04,.60],speed:.6,scale:.55,seed:9+i}));});
  X.fx('shinL',fx('smoke',{n:3,at:[.05,-.12,-.05],size:[.25,.05,.25],scale:.55,alpha:.55,seed:3}));X.fx('shinR',fx('smoke',{n:3,at:[-.05,-.12,-.05],size:[.25,.05,.25],scale:.55,alpha:.55,seed:6}));
  return X.out(['foot']);}
