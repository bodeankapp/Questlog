/* Event Horizon, the last set: whoever wears it has become a piece of the universe. The body is a window into space. A disc of burning dust turns round his head, two worlds ride on the shoulders,
   the broken ring of a dead star hangs behind him, a star burns in the open chest and half of his mask is gone: behind it there is only a black hole. Crown piece: the sword (mythic/m_oldself.js). The id stays 'oldself'. */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,lit,light,halo,live,swing,paintBy,ramp,gem,lerp,sat,pipe,rng,grid,cape,
  G,ringOf,footOf,soleOf,under,hoodAndEyes,legAt,TH,SH,onLeg,grow,fx,hover} from './_kit.js';
import {hole,space,neb,dust,planet,rockOf,WARM,COLD} from './cosmos.js';
const S={void:'#2b2264',void2:'#43369c',dark:'#120f26',hot:'#ffb04a',white:'#fff4dc',vio:'#8a5cff',blue:'#8fc8ff',ember:'#ff6a24'},M=mesh;
const edge=(P,w=.012,c=S.hot)=>M(pipe(P.map(p=>p.length>3?p:[...p,w]),{n:3}),c,{kind:'glow',jit:.06,grad:0});
/* a plate of star metal round a joint: rows for arc(), its lower edge burns */
const plate=(rows,A,c=S.void,e=1)=>{const q=rows[rows.length-1],n=A.n||5,P=[];for(let i=0;i<=n;i++){const u=i/n,a=lerp(A.a0,A.a1,u),m=1-Math.abs(2*u-1);P.push([Math.sin(a)*(q.rx+.004)+(q.x||0),q.y-(q.dip||0)*m,Math.cos(a)*((q.rz===undefined?q.rx:q.rz)+.004)+(q.z||0)+(q.k||0)*m*m,(.4+.8*m)*.010]);}
  const L=q.rx-.045,z=q.rz===undefined?undefined:q.rz-.045;return [M(arc([...rows,{...q,rx:L,rz:z===undefined?L:z,y:q.y+.012}],A),c,{...G,jit:.16,grad:.35}),...(e?[edge(P)]:[])];};
/* a flat disc of burning dust round something: bands of light from r0 to r1, hot inside */
const disc=(r0,r1,N=22,seed=0)=>['#fff6e0','#ffb84e','#f0663a','#8a5cff'].map((c,k)=>{const w=(r1-r0)/4,a=r0+k*w,b=a+w*.80,v=[];for(let i=0;i<N;i++){if((i*7+k*5+seed)%13===0)continue;const P=(j,r)=>{const q=j/N*2*PI;return [Math.cos(q)*r,0,Math.sin(q)*r];};v.push(...P(i,a),...P(i+1,a),...P(i+1,b),...P(i,a),...P(i+1,b),...P(i,b));}return M(geo(v),c,{kind:'glow',jit:.14,grad:0,seed:k});});
/* a long shard, point up, with a burning spine */
const shard=(l,w,c=S.void2,e=S.hot)=>[M(loft([{y:0,rx:w*.55,rz:w*.30},{y:l*.22,rx:w,rz:w*.42},{y:l*.62,rx:w*.62,rz:w*.30},{y:l,rx:.002,rz:.002}],{n:4,rot:PI/4}),c,{...G,jit:.2,grad:.3}),edge([[0,l*.10,w*.36,.004],[0,l*.30,w*.44,.011],[0,l*.62,w*.33,.008],[0,l*.94,.01,.001]],0,e)];
export function helm(o){const X=kit(o),H='head',Q=[];
  /* a shell of star metal: sh(u,v,e), u 0 = front, v 0 chin .. 1 crown */
    const R=(v)=>v>.55?Math.sqrt(Math.max(.002,1-Math.pow((v-.55)/.455,2))):.80+.20*Math.sin(Math.min(1,v/.55)*PI/2),sh=(u,v,e=0)=>[Math.sin(u)*(.322*R(v)+e),-.10+.80*v,Math.cos(u)*(.325*R(v)+e)-.01],
      seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n),line=(P,w,e=.006,c=S.hot)=>edge(P.map(([u,v,k=1])=>[...sh(u,v,e),w*k]),0,c),put=(R0,o)=>{const b=hole(R0,o);X.put(H,b.o);X.ticks.push(b.tick);};
    Q.push(space(arc([{y:.12,rx:.13,rz:.13},{y:-.02,rx:.17,rz:.17},{y:-.14,rx:.21,rz:.21}],{n:9,jag:.03}),3));
    /* half a face: the mask still holds on one side, on the other it has come apart and you look into the hole */
      put(.245,{at:[0,.29,0],tilt:.19,push:.13});
      const J=[.30,.10,.26,.02,.22,.06,.30,.10,.34,.2],W=[0,.11,.22,.33,.44,.55,.66,.78,.90,1];Q.push(M(geo(grid(W.map((v,i)=>seq(-J[i]-.0,-PI-.55-J[(i+3)%10],11).map(u=>{const n=Math.exp(-u*u*14);return sh(u,v,.050*n*(v<.6?1:.3));}).reverse()))),S.void,{...G,jit:.18,grad:.2}));
      Q.push(edge(W.map((v,i)=>{const u=-J[i],n=Math.exp(-u*u*14);return [...sh(u,v,.006+.050*n*(v<.6?1:.3)),.011];}),0,S.white));
      Q.push(M(strip(sh,[[-.28,.42,.3],[-.52,.455,1],[-.86,.52,.1]],.050,.022),S.white,{kind:'glow'}),line([[-.18,.55,.3],[-.50,.60,1],[-1.05,.70,.6],[-1.7,.74,.1]],.013,.016),line([[-1.0,.36,.2],[-.62,.20,1],[-.34,.04,.2]],.011,.016));
      /* the other half, in pieces, still close */const F=[[.42,.80,.10],[.95,.72,.13],[1.35,.50,.12],[.92,.22,.10],[.50,.03,.09],[1.55,.24,.10],[1.75,.82,.11],[.62,.60,.055],[1.15,.36,.05],[.55,.18,.045]].map(([u,v,q],i)=>{const m=group(M(cut([[-q*.8,-q*.6],[q*.6,-q*.9],[q,q*.3],[q*.1,q],[-q,q*.5]],.030,0),i%3?S.void:S.void2,{...G,jit:.2}),edge([[-q*.8,-q*.6,.018,.004],[q*.6,-q*.9,.018,.007],[q,q*.3,.018,.005]],0));m.position.set(...sh(u,v,.055+.03*(i%3)));m.rotation.set(-.2+.4*Math.sin(i*2),u*.9,.5*Math.sin(i*3));return m;}),
        L=live(F);X.put(H,L.o);X.ticks.push(t=>{L.i.position.set(.014+.014*Math.sin(t*.9),.012*Math.sin(t*1.3),.010*Math.sin(t*.7));L.i.rotation.y=.05*Math.sin(t*.6);});
  /* the disc: dust that burns as it falls in, bright inside, violet at the rim. It leans, so the face stays free */
  const bands=[[.40,.46,'#fff6e0'],[.465,.54,'#ffcf7a'],[.55,.61,'#ff9a3c'],[.625,.67,'#e0563c'],[.69,.73,'#8a5cff']],N=34,ds=live([...bands.map(([a,b,c],k)=>{const v=[];for(let i=0;i<N;i++){if((i*7+k*5)%17===0)continue;const P=(j,r)=>{const q=j/N*2*PI;return [Math.cos(q)*r,.012*Math.sin(q*3+k),Math.sin(q)*r];};v.push(...P(i,a),...P(i+1,a),...P(i+1,b),...P(i,a),...P(i+1,b),...P(i,b));}return M(geo(v),c,{kind:'glow',jit:.14,grad:0,seed:k});}),...[0,1.3,2.9,4.4,5.4].map((a,k)=>place(rockOf(.030+.012*(k%3),k+40),[Math.cos(a)*.70,.02,Math.sin(a)*.70]))],[0,.20,-.01],[.44,0,-.20]);X.put(H,ds.o);X.ticks.push(t=>{ds.i.rotation.y=-t*.35;});
  /* a crown of shards that hangs behind it, longest in the middle */
  const C=[-1.25,-.84,-.42,0,.42,.84,1.25].map((a,i)=>place(group(shard(.70-.20*Math.abs(a),.084)),[Math.sin(a)*.36,.36+Math.cos(a)*.34,-.30-.02*Math.abs(a)],[-.22,0,-a*.92]));
  const c=live(C);X.put(H,c.o);X.ticks.push(t=>{c.i.position.y=.018*Math.sin(t*1.1);});
  X.fx(H,fx('stardust',{color:'#fff0d0',color2:'#ff8a3c',n:9,at:[0,.42,0],r:.6,size:[1.3,.5,.8],speed:.8,scale:.75,seed:4}));
  X.put(H,group(Q));return X.out(['hair','face']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso',at=(u,v,e)=>on(v,u,e);
  put(T,space(arc(grow(.012),{n:15,tw:1,jag:.012,seed:4}),1,1.12),dust(at,54,-PI,PI,.10,.86,3,.022,.013));
  /* breastplate broken in two, the star shows between */
  [1,-1].forEach(d=>{const w=(a,b)=>d>0?{a0:a,a1:b,n:4}:{a0:-b,a1:-a,n:4};
    put(T,...plate([{y:.86,rx:.33,rz:.29},{y:.74,rx:.485,rz:.385},{y:.60,rx:.525,rz:.425},{y:.52,rx:.500,rz:.405,dip:.03}],w(.42,1.50)),...plate([{y:.485,rx:.475,rz:.390},{y:.40,rx:.455,rz:.375,dip:.02}],w(.52,1.36),S.void2),...plate([{y:.355,rx:.440,rz:.365},{y:.275,rx:.420,rz:.350,dip:.02}],w(.40,1.22)),...plate([{y:.230,rx:.415,rz:.340},{y:.145,rx:.400,rz:.325,dip:.02}],w(.24,1.05),S.void2));
    /* the inner edge of the break burns */put(T,M(strip(at,[[d*.40,.86,.3],[d*.36,.74],[d*.43,.62,1.2],[d*.50,.50],[d*.42,.38],[d*.34,.26],[d*.20,.14,.3]],.020,.150),S.hot,{kind:'glow'}));});
  put(T,...plate([{y:.84,rx:.35,rz:.31},{y:.60,rx:.50,rz:.40},{y:.36,rx:.43,rz:.36,dip:.10}],{a0:PI-1.25,a1:PI+1.25,n:6}));
  /* the star: it burns, and two rings of metal hold it */
  const s=live([lit(new THREE.IcosahedronGeometry(.128,1),S.ember,S.white,{spark:.6}),halo(.62,'#ff8a2c',.90,[0,0,.05],{n:16}),halo(.17,'#fff0c8',.9,[0,0,.10],{n:10})],[0,.60,.385]);put(T,s.o);X.ticks.push(t=>{s.i.scale.setScalar(1+.06*Math.sin(t*2.1)+.03*Math.sin(t*5.3));});
  [[.200,.9,.7],[.250,-.7,-.5]].forEach(([r,sp,z],i)=>{const g=live([M(new THREE.TorusGeometry(r,.011,3,22),i?S.void2:S.hot,i?G:{kind:'glow',jit:.05}),M(gem(.026,1),i?S.hot:S.white,{kind:'glow',at:[r,0,0]})],[0,.60,.40],[.5*z,0,0]);put(T,g.o);X.ticks.push(t=>{g.i.rotation.set(.5*Math.sin(t*.6+i*2),.6*Math.cos(t*.5+i),t*sp);});});
  /* high collar of shards, open at the front */
  [-2.3,-1.65,-1.15,1.15,1.65,2.3].forEach((a,i)=>put(T,place(group(shard(.44-.05*Math.abs(Math.abs(a)-1.65),.095)),[Math.sin(a)*.27,.84,Math.cos(a)*.25-.01],[Math.cos(a)*.34,0,-Math.sin(a)*.46])));
  /* planets on the shoulders: a giant with rings, and a world that is breaking apart */
  both((s,d,i)=>{const j='arm'+s,O=d*PI/2,A=(w,n=5)=>({a0:O-w,a1:O+w,n});
    put(j,space(loft([{y:-.50,rx:.125,rz:.125},{y:-.36,rx:.150,rz:.150},{y:-.14,rx:.180,rz:.180},{y:.08,rx:.12,rz:.13,x:-d*.03}],{n:8,rot:d*.3}),5+i));
    /* a cradle of plates under it */put(j,...plate([{y:.05,rx:.24},{y:-.06,rx:.325},{y:-.13,rx:.315,dip:.05}],A(1.5)),...plate([{y:-.165,rx:.285},{y:-.265,rx:.270,dip:.05}],A(1.2),S.void2),...[-1.0,0,1.0].map((u,k)=>place(group(shard(k===1?.44:.32,.062)),[Math.sin(O+u)*.30,-.04,Math.cos(O+u)*.30],[Math.cos(O+u)*.62,0,-Math.sin(O+u)*.62])));
    const W=live(i?[planet(.300,'lava',{d:2,seed:3,air:'#ff5a1c'})]:[planet(.262,'gas',{d:2,seed:5,ring:['#ffdca0','#c98a50'],air:'#ffb060'})],[d*.78,1.19,.02],[0,0,-d*.30]);W.o.userData.rigid=true;/* the worlds keep their place beside his head, whatever the arm does */put(T,W.o);X.ticks.push(t=>{W.i.rotation.y=i?t*.22:Math.sin(t*.25)*.4;W.i.position.y=.014*Math.sin(t*1.1+i*2);});
    if(i){const R=live(Array.from({length:7},(_,k)=>{const a=k/7*2*PI;return place(rockOf(.045+.035*((k*5)%3)/2,k+3),[Math.cos(a)*(.44+.04*(k%2)),.05*Math.sin(k*2.4),Math.sin(a)*(.44+.04*(k%2))]);}),[d*.78,1.19,.02],[.35,0,-.3]);R.o.userData.rigid=true;put(T,R.o);X.ticks.push(t=>{R.i.rotation.y=-t*.5;});}
    /* forearm: space, broken plates, a ring that turns round it */
    const f='fore'+s;put(f,space(loft([{y:-.46,rx:.105,rz:.105},{y:-.20,rx:.145,rz:.145},{y:.06,rx:.140,rz:.140}],{n:8}),7+i),...plate([{y:.07,rx:.195},{y:-.10,rx:.225},{y:-.17,rx:.205,dip:.04}],A(1.25)),...plate([{y:-.205,rx:.200},{y:-.34,rx:.180},{y:-.405,rx:.160,dip:.05}],A(1.05),S.void2),place(group(shard(.34,.046)),[d*.20,-.06,-.06],[-.35,0,-d*.42]));
    const g=live([M(new THREE.TorusGeometry(.245,.010,3,22),S.hot,{kind:'glow',jit:.05}),...[0,2.1,4.2].map((a,k)=>M(gem(.024,1.2),k?S.white:S.blue,{kind:'glow',at:[Math.cos(a)*.245,Math.sin(a)*.245,0]}))],[0,-.20,0],[PI/2-.25,d*.25,0]);put(f,g.o);X.ticks.push(t=>{g.i.rotation.z=d*t*1.2;});});
  /* the ring of a star that broke: great pieces of metal, still in orbit, with light along the inside */
  {const seg=[[.12,.62,.22],[.74,1.20,.30],[1.36,2.02,.20],[2.18,2.62,.32],[2.80,3.40,.24],[3.56,4.02,.30],[4.18,4.86,.20],[5.02,5.50,.32],[5.64,6.16,.24]],K=[];seg.forEach(([a,b,w],k)=>{const n=3,O=[],I=[];for(let i=0;i<=n;i++){const q=lerp(a,b,i/n),r=1.0+.03*(k%2);O.push([Math.sin(q)*(r+w*(i===0||i===n?.55:1)),Math.cos(q)*(r+w*(i===0||i===n?.55:1))]);I.push([Math.sin(q)*r,Math.cos(q)*r]);}const c=[...O,...I.slice().reverse()].reduce((s,p)=>[s[0]+p[0]/8,s[1]+p[1]/8],[0,0]),z=.05*(k%2);
      K.push(place(M(cut([...I,...O.slice().reverse()],.055,.045,c,1),k%2?S.void:S.void2,{...G,jit:.18,grad:.1,seed:k}),[0,0,z]),edge(I.map(([x,y],i)=>[x,y,z+.02,i===0||i===n?.004:.017]),0,k%3?S.hot:S.white));if(k%2)K.push(place(group(shard(.26,.05)),[Math.sin((a+b)/2)*(1.0+w),Math.cos((a+b)/2)*(1.0+w),z],[0,0,-(a+b)/2]));});
    for(let k=0;k<9;k++){const a=.04+k*.70;K.push(place(rockOf(.035+.02*(k%3),k+60),[Math.sin(a)*(1.10+.08*(k%2)),Math.cos(a)*(1.10+.08*(k%2)),.03]));}
    const r=live(K,[0,.30,-.40],[-.10,0,0]);r.o.userData.rigid=true;put('back',r.o);X.ticks.push(t=>{r.i.rotation.z=-t*.07;});}
  /* cape: a whole galaxy. Two arms wind out of a bright heart, the hem comes apart in stars */
  const K=cape({len:1.62,w0:.42,w1:.86,torn:.36,seed:33,nx:16,ny:13,sweep:.14,fold:.05}),cy=-.62,GA=ramp([[0,'#05050f'],[.18,'#1a1450'],[.40,'#3c249c'],[.60,'#7a48e0'],[.76,'#d05ab4'],[.88,'#ffa860'],[1,'#fff6e0']]);
  put('back',swing([0,.20,-.08],{x:.085,z:.03,y:.04,s:1.0,p:0},paintBy(K.g,(x,y)=>{const X1=x-.10,Y=(y-cy)*1.05,r=Math.hypot(X1,Y),a=Math.atan2(Y,X1),q=.5+.5*Math.sin(2*a+7.5*Math.log(r+.09)),b=1.15*Math.exp(-r*6.5)+.80*q*q*Math.exp(-r*1.55);return GA(sat(b));},{kind:'glow',jit:.12,grad:0}),dust((u,v,e)=>K.at(u,v,e),80,-.95,.95,.06,.95,9,.030,.017)));
  /* belt and skirt: hanging plates over strips of space */
  const J='belt',h=(y,e)=>{const t=-y/.8,s=1-Math.pow(1-Math.min(1,t),1.7);return {y,rx:.375+.21*s+e,rz:.300+.19*s+e};};
  put(J,...plate([{y:.075,rx:.385,rz:.310},{y:-.02,rx:.425,rz:.345},{y:-.075,rx:.415,rz:.335}],{a0:-PI,a1:PI,n:12}));
  [[1.05,.62],[-1.05,.62],[2.2,.70],[-2.2,.70]].forEach(([a,w],i)=>put(J,...plate([h(-.09,0),h(-.27,.01),{...h(-.36,.01),dip:.05}],{a0:a-w*.6,a1:a+w*.6,n:3}),...plate([h(-.38,.015),{...h(-.58,.02),dip:.08}],{a0:a-w*.46,a1:a+w*.46,n:3},S.void2)));
  [[0,.30,1.02],[PI,.46,1.0],[.62,.24,.66],[-.62,.24,.72]].forEach(([a,w,l],i)=>{const q=(u,v)=>{const p=h(-.06-l*v,-.005+.02*v);return [Math.sin(a+u*w)*p.rx,p.y,Math.cos(a+u*w)*p.rz];},gd=[0,.2,.4,.6,.8].map(v=>[-1,-.33,.33,1].map(u=>q(u,v)));gd.push([[-1,.92],[-.33,1.02],[.33,.90],[1,1.0]].map(([u,v])=>q(u,v)));put(J,swing([Math.sin(a)*.3,-.05,Math.cos(a)*.3],{x:.05,z:.03,s:1,p:i},space(geo(grid(gd)),11+i,1.25)));});
  put(J,place(planet(.062,'violet',{d:1,seed:2,ring:['#ffb04a','#ffb04a']}),[0,.0,.405]));
  X.fx('back',fx('stardust',{color:'#ffffff',color2:'#a07aff',n:14,at:[0,-.4,.1],r:1.0,size:[2.1,1.6,1.2],speed:.5,scale:.8,seed:6}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase'],{glove:'#120f22'});}
export function legs(o){const X=kit(o);X.put('hips',space(loft([{y:-.35,rx:.10,rz:.15},{y:-.24,rx:.26,rz:.215},{y:-.13,rx:.345,rz:.255},{y:0,rx:.35,rz:.258},{y:.18,rx:.328,rz:.248}],{n:10,rot:.2}),2));
  X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,a=legAt(TH,d),b=legAt(SH,d),A=(w,m=.25)=>({a0:d*m-w,a1:d*m+w,n:5});
    X.put(L,space(ringOf([[.10,.19,.22],[-.10,.222,.232],[-.34,.205,.212],[-.66,.165,.176]].reverse(),{n:11,rot:i*.3}),13+i,1.2),dust((u,v,e)=>a(u,v,e),16,-1.2,2.2,-.60,-.02,7+i,.045,.013),...plate([{y:-.03,rx:.250,rz:.258},{y:-.16,rx:.268,rz:.275},{y:-.225,rx:.255,rz:.262,dip:.05}],A(1.15,.5)),...plate([{y:-.27,rx:.242,rz:.250},{y:-.40,rx:.232,rz:.240,dip:.06}],A(.95,.4),S.void2),...[[.55,.46],[1.25,.56],[1.95,.42]].map(([q,l])=>place(group(shard(l,.060)),[d*Math.sin(q)*.27,-.30,Math.cos(q)*.27],[Math.cos(q)*.34,0,-d*Math.sin(q)*.34])));
    /* the knee is a moon held in a claw */
    X.put(N,onLeg(SH,d,group(planet(.135,i?'ice':'earth',{d:1,seed:6+i,air:'#8fc8ff'}),place(group(disc(.175,.265,20,i)),null,[.42,0,d*.35])),0,.02,.125),...[-.62,.62].map(q=>onLeg(SH,d,group(place(group(shard(.36,.052)),[0,-.13,0],[0,0,q*-.35])),q,.0,.085)));
    X.put(N,space(ringOf([[.10,.172,.182],[-.12,.180,.188],[-.34,.150,.156],[-.60,.125,.132]].reverse(),{n:10,rot:i*.3}),17+i,1.2),...plate([{y:-.13,rx:.212,rz:.220},{y:-.27,rx:.218,rz:.228},{y:-.345,rx:.196,rz:.206,dip:.05}],A(1.25,0)),...plate([{y:-.385,rx:.185,rz:.194},{y:-.52,rx:.172,rz:.182,dip:.05}],A(1.1,0),S.void2),M(strip((u,v,e)=>b(u,v,e),[[0,-.15,.2],[0,-.30,1],[0,-.50,.2]],.018,.092),S.white,{kind:'glow'}));});
  return X.out(['thigh','shin','pelvis']);}
/* boots: broken ground that never quite touches the floor */
export function boots(o){const X=kit(o),Z=[[-.185,.110,-.115,.07],[-.06,.140,-.115,.12],[.10,.140,-.115,.075],[.24,.110,-.115,.02],[.40,.030,-.115,-.03]];X.both((s,d,i)=>{const N='shin'+s,F='foot'+s;
    X.put(F,footOf(Z,S.void,{...G,jit:.2}),soleOf(Z,S.hot,{th:.030,out:.012}),edge([[-d*.10,.03,.20,.004],[0,.075,.14,.012],[d*.10,.03,.20,.004]],0),edge([[0,.10,.10,.003],[0,.05,.24,.010],[0,-.03,.40,.002]],0,S.white),under(S.hot,.62,.52));
    X.put(N,...plate([{y:-.44,rx:.205,rz:.215},{y:-.56,rx:.190,rz:.205},{y:-.60,rx:.180,rz:.195}],{a0:-PI,a1:PI,n:9}),...[.75,1.55,2.35].map(q=>place(group(shard(.48-.08*Math.abs(q-1.55),.060)),[d*Math.sin(q)*.20,-.52,Math.cos(q)*.21],[Math.cos(q)*.40,0,-d*Math.sin(q)*.40])));
    const dk=live(disc(.235,.44,22,i*3),[0,-.40,.01],[.30,0,-d*.26]);X.put(N,dk.o);X.ticks.push(t=>{dk.i.rotation.y=(i?1:-1)*t*.6;});
    const R=live(Array.from({length:6},(_,k)=>{const a=k/6*2*PI+i;return place(rockOf(.040+.022*((k*5)%3),k+11*i+20),[Math.cos(a)*(.36+.06*(k%2)),.05*Math.sin(k*2.1),Math.sin(a)*(.36+.06*(k%2))]);}),[0,-.60,.02]);X.put(N,R.o);X.ticks.push(t=>{R.i.rotation.y=(i?-1:1)*t*.55;R.i.position.y=.03*Math.sin(t*1.2+i);});});
  X.fx('root',fx('stardust',{color:'#fff0d0',color2:'#ff8a3c',n:9,at:[0,.12,.05],r:.80,size:[1.6,.14,1.3],dir:[0,.24,0],speed:.7,scale:.7,seed:8}));
  return X.out(['foot']);}
/* The Tesseract: a cube inside a cube that turns through itself, a pocket of time */
export function trinket(o){const X=kit(o),at=[.98,1.42,.30],E=[],v=[];for(let i=0;i<16;i++)v.push([i&1?1:-1,i&2?1:-1,i&4?1:-1,i&8?1:-1]);for(let i=0;i<16;i++)for(let b=0;b<4;b++){const j=i^(1<<b);if(j>i)E.push([i,j,b]);}
  const n=E.length,pos=new Float32Array(n*36),col=new Float32Array(n*36),c0=new THREE.Color(S.white),c1=new THREE.Color(S.hot),c2=new THREE.Color(S.vio);E.forEach(([,,b],e)=>{const c=b===3?c2:b===1?c0:c1;for(let k=0;k<12;k++){col[e*36+k*3]=c.r;col[e*36+k*3+1]=c.g;col[e*36+k*3+2]=c.b;}});
  const T3=M(geo(Array.from({length:n*36},(_,i)=>(i%7)*.01)),'#ffffff',{kind:'glow',jit:0,grad:0}),p=T3.geometry.attributes.position,cc=T3.geometry.attributes.color;for(let i=0;i<cc.count;i++)cc.setXYZ(i,col[i*3],col[i*3+1],col[i*3+2]);T3.frustumCulled=false;
  const Pj=t=>{const a=t*.45,b=t*.31;return v.map(([x,y,z,w])=>{let X1=x*Math.cos(a)-w*Math.sin(a),W=x*Math.sin(a)+w*Math.cos(a),Z=z*Math.cos(b)-W*Math.sin(b);W=z*Math.sin(b)+W*Math.cos(b);const k=.30/(2.6-W);return [X1*k,y*k,Z*k];});},A=new THREE.Vector3(),B=new THREE.Vector3(),D=new THREE.Vector3(),U=new THREE.Vector3(),R=new THREE.Vector3();
  const draw=t=>{const q=Pj(t);let o1=0;E.forEach(([i,j])=>{A.set(...q[i]);B.set(...q[j]);D.subVectors(B,A).normalize();U.set(.3,.9,.2).cross(D).normalize().multiplyScalar(.0085);R.crossVectors(D,U);[U,R].forEach(w=>{const P=[[A,1],[B,1],[B,-1],[A,1],[B,-1],[A,-1]];P.forEach(([m,s])=>p.setXYZ(o1++,m.x+w.x*s,m.y+w.y*s,m.z+w.z*s));});});p.needsUpdate=true;};
  T3.material.side=THREE.DoubleSide;T3.userData.live=true;const g=new THREE.Group();g.add(T3,live([halo(.40,S.vio,.55,[0,0,-.06],{n:14}),lit(gem(.062,1.1),S.hot,S.white)]).o);g.position.set(...at);g.rotation.set(.35,.5,.1);g.userData.live=true;g.userData.rigid=true;draw(.7);X.put('root',g);X.ticks.push(t=>{draw(t+.7);g.position.y=at[1]+.03*Math.sin(t*1.2);});
  /* small worlds that fell into its orbit */
  const sat3=live([place(group(disc(.33,.40,26)),null,[0,0,0]),place(planet(.050,'lava',{d:0,seed:3}),[.365,0,0]),place(planet(.040,'ice',{d:0,seed:5}),[-.20,0,.305]),place(planet(.045,'gas',{d:0,seed:6}),[-.15,0,-.333])]);sat3.o.rotation.set(-.10,0,-.10);g.add(sat3.o);X.ticks.push(t=>{sat3.i.rotation.y=t*.6;});
  X.fx('root',fx('stardust',{color:'#ffffff',color2:'#a07aff',n:7,at:[.98,1.46,.26],size:[.5,.5,.3],scale:.75,speed:.7,seed:11}));
  return X.out([]);}
