/* The Perfection Wraith's set: porcelain that broke, was mended with gold and never finished. What is missing is only drawn, in one golden line. Ink-blue cloth that thins out into mist.
   Crown piece: Good Enough, the Blade (mythic/m_wraith.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,swing,paintBy,ramp,gem,plate,lerp,sat,pipe,rng,box,
  G,trunk,collar,skirts,loin,cloak,yoke,buckle,hose,thigh,greave,onKnee,TOES,footOf,instep,soleOf,shaft,under,hover,hoodAndEyes,mosaic,turned,legAt,TH,SH,tile,fx} from './_kit.js';
const S={white:'#f3f1ea',cel:'#a9cfc2',ink:'#1f4a5c',ink2:'#2f6878',deep:'#132f3d',gold:'#f2b53a',lit:'#ffd566',tassel:'#2f7f80'},M=mesh;
const ghost=ramp([[0,'#17394a'],[.40,'#2a6474'],[.72,'#6fb0ac'],[1,'#d6ece2']]);
const glaze=(ink,cel)=>i=>ink.includes(i)?S.ink:cel.includes(i)?S.cel:S.white;
const wire=(P,r=.010,n=4)=>M(pipe(P.map(p=>p.length>3?p:[...p,r]),{n}),S.gold,G);
const shard=(p,c,d=.03,at,rot)=>{const m=p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]),[r,f]=tile({pts:p,c:m},d);return place(group(M(r,S.gold,{...G}),M(f,c,G)),at,rot);};
/* golden seam painted on a wave of ink: the sign of the set */
const wave=(at,u,v,s,off)=>M(strip((a,b,e)=>at(u+a*s,v+b*s,e),[[-1,0,.3],[-.35,-.5],[.35,-.32],[.32,.12],[.0,.05,.3]],.020,off),S.ink,{grad:0,jit:.03});
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,2,'#1d4757');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* a mask pushed up over the brow: calm closed eyes, a small smile, and one corner that was never found */
  const sph=(u,v,e)=>{const y=.345+v*.36,k=sat((y-.40)/.36),r=Math.sqrt(Math.max(.03,1-k*k)),q=e+.030;return [Math.sin(u)*(.285*r+q),y+q*.7*k,Math.cos(u)*(.325*r+q)-.010+.045*Math.cos(u)*(1-Math.abs(v-.45))];};
  const out=[[0,-.10],[.42,-.03],[.86,.14],[1.10,.42],[.92,.60],[.60,.58],[.52,.84],[.20,.95],[-.40,.95],[-.86,.80],[-1.12,.50],[-.90,.14],[-.42,-.03]],seeds=[[-.62,.12],[-.80,.62],[-.40,.88],[0,.12],[-.05,.62],[.18,.90],[.62,.20],[.80,.45],[.42,.68]];
  Q.push(...mosaic(sph,out,seeds,{gap:.040,h:.022,base:.0,c:glaze([],[1,7]),seam:S.lit}));
  const ln=(P,w,c,off,k={})=>M(strip(sph,P,w,off),c,{grad:0,jit:.03,...k});
  [1,-1].forEach(d=>Q.push(ln([[d*.16,.47,.4],[d*.30,.40,1],[d*.48,.395,1],[d*.66,.48,.3]],.034,S.ink,.034),ln([[d*.18,.64,.3],[d*.36,.70,1],[d*.60,.66,.3]],.018,S.ink,.034)));
  Q.push(ln([[-.16,.140,.3],[-.05,.112,1],[.08,.115,1],[.20,.160,.3]],.024,'#b5563f',.036),wire([[.92,.60],[.90,.78],[.66,.93],[.36,1.0],[.20,.95]].map(p=>sph(...p,.014)),.012),wire([[.60,.58],[.76,.70],[.66,.93]].map(p=>sph(...p,.012)),.008));
  /* its ribbon: a knot behind the head, two long ends in the wind */
  Q.push(...[1,-1].map(d=>M(arc([{y:.50,rx:.292,rz:.315,z:-.012},{y:.435,rx:.300,rz:.322,z:-.012}],{a0:d*.95,a1:d*PI,n:6}),S.tassel,{jit:.14})),M(gem(.055,.8),S.tassel,{at:[0,.46,-.335]}));
  X.put(H,...[1,-1].map(d=>swing([0,.46,-.33],{y:.20,z:.12,s:1.2+d*.15,p:d},paintBy(geo((()=>{const v=[],P=(u,e)=>[d*(.02+.34*u),.46-.52*u+.06*Math.sin(u*6+d)+e*(.05-.012*u),-.335-.26*u+.03*Math.sin(u*5)];for(let k=0;k<6;k++){const a=k/6,c=(k+1)/6;v.push(...P(a,1),...P(a,-1),...P(c,-1),...P(a,1),...P(c,-1),...P(c,1));}return v;})()),(x,y)=>ghost(sat((.50-y)/.62)),{jit:.1,grad:0}))));
  X.put(H,group(Q));
  /* the halo that is not finished: shards that found their place, the rest of the circle is one line of gold */
  const R=.53,L=[],seg=(a,w,h,c,sd)=>{const q=rng(sd),p=[[-w,-h*(.8+q()*.3)],[w*(.8+q()*.3),-h],[w,h*(.7+q()*.5)],[-w*.8,h]];return place(group(shard(p,c,.030)),[Math.sin(a)*R,Math.cos(a)*R,0],[0,0,-a]);};
  [[-2.25,.075,.050,S.white],[-1.88,.085,.062,S.cel],[-1.46,.090,.058,S.white],[-1.05,.090,.075,S.white],[-.63,.092,.068,S.ink],[-.20,.095,.085,S.white],[.24,.090,.070,S.white],[.64,.075,.055,S.cel]].forEach(([a,w,h,c],i)=>L.push(seg(a,w,h,c,i+3)));
  L.push(wire(Array.from({length:14},(_,i)=>{const a=-2.45+i/13*4.95;return [Math.sin(a)*R,Math.cos(a)*R,0,i===0||i===13?.002:.011];}),.011),shard([[-.04,-.04],[.045,-.02],[.01,.05]],S.white,.025,[Math.sin(1.25)*(R+.03),Math.cos(1.25)*(R+.03),.01],[0,0,.4]),shard([[-.03,-.03],[.03,-.02],[.0,.035]],S.cel,.022,[Math.sin(1.75)*R,Math.cos(1.75)*R,.01],[0,0,1]));
  const h=live(L,[0,.40,-.33],[.10,0,0]);h.o.userData.rigid=true;X.put(H,h.o);X.ticks.push(t=>{h.i.rotation.z=.06*Math.sin(t*.6);h.i.position.y=.012*Math.sin(t*1.2);});
  X.fx(H,fx('stardust',{color:'#fff0b0',color2:'#f0a828',n:7,at:[0,.55,-.30],size:[.95,.7,.1],scale:.8,speed:.6,seed:4}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso';
  trunk(X,{under:S.deep,sleeve:S.ink,plate:S.ink,plate2:S.ink2,trim:null,belt:'#173744',arm:S.ink,kind:{}},{bare:1});
  /* the cuirass in shards; one corner was never found, gold wire holds its shape */
  const at=(u,v,e)=>on(v,u,e+.040+.045*Math.max(0,Math.cos(u))*sat((v-.1)/.3)*sat((.95-v)/.3));
  put(T,...mosaic(at,[[-1.30,.70],[-1.40,.42],[-1.05,.20],[-.45,.12],[0,.06],[.50,.13],[.72,.25],[.62,.40],[.92,.44],[1.20,.60],[1.05,.76],[.45,.82],[0,.74],[-.45,.82],[-1.05,.78]],[[-1.12,.62],[-1.05,.38],[-.62,.68],[-.55,.42],[-.30,.22],[-.12,.58],[.08,.36],[.32,.68],[.42,.50],[.40,.22],[.90,.62]],{gap:.040,h:.034,c:glaze([5],[1,9]),seam:S.lit,seed:3}));
  put(T,wire([[.72,.25],[1.02,.20],[1.32,.34],[1.38,.52],[1.20,.62]].map(p=>at(...p,.030)),.011),wire([[.62,.40],[.88,.34],[1.02,.20]].map(p=>at(...p,.026)),.008),wire([[.92,.44],[1.10,.40],[1.32,.34]].map(p=>at(...p,.026)),.008));
  put(T,...mosaic((u,v,e)=>on(v,PI+u,e+.045),[[-1.2,.72],[-1.3,.35],[-.7,.10],[0,.02],[.75,.12],[1.3,.38],[1.1,.74],[.4,.80],[-.4,.80]],[[-.9,.55],[-.45,.30],[-.2,.65],[.2,.35],[.5,.62],[1.0,.45]],{gap:.045,h:.030,c:glaze([3],[4]),seam:S.lit}));
  collar(X,S.white,S.gold,{h:.985,flare:.10,n:12});
  /* shoulders: two tea bowls turned over, their rims bitten and mended; floating splinters where one is still open */
  const bite=[0,.05,-.03,.07,.0,-.06,-.02,.05,.01,-.05];
  both((s,d,i)=>{const j='arm'+s,B=(p,c,k={})=>M(turned(p,{n:10,thick:0,...k}),c,{...G,jit:.09}),up=y=>-y;
    const b=group(B([[.052,.275],[.150,.262],[.262,.185]],S.white),B([[.262,.185],[.322,.075]],i?S.cel:S.ink),B([[.322,.075],[.352,-.02],[.362,-.10]],S.white,{bite:q=>bite[(q+i*3)%10]}),M(turned([[.300,-.06],[.10,.12]],{n:10,thick:0}),S.lit,{kind:'glow',jit:.06}),
      wire(Array.from({length:11},(_,k)=>{const a=k/10*2*PI;return [Math.cos(a)*.366,-.10+bite[(k%10+i*3)%10],Math.sin(a)*.366];}),.015,3),M(turned([[.085,.262],[.098,.300],[.080,.305]],{n:9,thick:.012}),S.gold,G),
      ...[[.35,0],[1.5,.05],[2.5,-.04],[3.8,.02],[5.2,-.03]].map(([a,k],m)=>{const P=(r,y,b)=>[Math.cos(a+b)*r,y,Math.sin(a+b)*r];return M(pipe([[...P(.370,-.07,0),.010],[...P(.345,.05,.14),.011],[...P(.292,.155,-.04+k),.009],[...P(.18,.255,.10),.003]],{n:3}),S.lit,{kind:'glow'});}));
    put(j,place(b,[d*.045,-.01,0],[0,0,-d*.40]));
    /* long sleeves that thin out into mist */
    const f='fore'+s;put(f,paintBy(arc([{y:.08,rx:.150},{y:-.06,rx:.190},{y:-.22,rx:.215},{y:-.40,rx:.265},{y:-.62,rx:.290}],{n:9,torn:.24,jag:.04,seed:i+4}),(x,y)=>ghost(sat((.05-y)/.68)),{jit:.12,grad:0}),
      ...mosaic((u,v,e)=>{const y=.05-v*.34,r=lerp(.205,.232,v)+e;return [Math.sin(d*PI/2+u)*r,y,Math.cos(d*PI/2+u)*r];},[[-.9,.12],[0,-.10],[.9,.12],[1.0,.6],[.5,.98],[-.2,.84],[-.95,.95]],[[-.5,.25],[.4,.2],[-.45,.7],[.35,.62]],{gap:.06,h:.026,c:glaze([],[1+i]),seam:S.lit,seed:i}));});
  const sp=live([shard([[-.05,-.05],[.05,-.03],[.02,.06]],S.white,.028,[0,.0,0],[0,.4,.3]),shard([[-.035,-.04],[.04,-.02],[.0,.05]],S.cel,.024,[.12,.13,.05],[.3,0,1]),shard([[-.03,-.03],[.03,-.02],[.0,.035]],S.white,.022,[-.08,.20,.02],[0,.5,2])],[.86,1.12,-.10]);put(T,sp.o);X.ticks.push(t=>{sp.i.position.y=.025*Math.sin(t*1.1);sp.i.rotation.y=.4*Math.sin(t*.5);});
  /* cape: ink above, mist below, with white waves on it */
  yoke(X,'#17394a',{torn:.12});cloak(X,{len:1.56,w0:.36,w1:.72,torn:.34,seed:21,ny:7,split:.10,paint:v=>ghost(v*1.05)},K=>{const c=[-.02,.50],P=(a,r)=>{const q=K.at(c[0]+Math.sin(a)*r*1.62,c[1]-Math.cos(a)*r*.68,.030);return q;},v=[];for(let i=0;i<20;i++){const f=u=>.030+.060*Math.sin(Math.min(1,u*1.12)*PI)*(1-.35*u),a=.35+i/20*5.55,b=.35+(i+1)/20*5.55,w=f(i/20),x=f((i+1)/20),R=.36;v.push(...P(a,R-w),...P(a,R+w),...P(b,R+x),...P(a,R-w),...P(b,R+x),...P(b,R-x));}
    return [M(geo(v),'#f4f8f2',{grad:0,jit:.05}),M(strip(K.at,[[-.80,.10,.4],[-.45,.20],[-.55,.32],[-.10,.44],[-.16,.56],[.18,.68],[.12,.80],[.40,.90,.2]],.036,.036),S.lit,{kind:'glow'}),M(strip(K.at,[[-.45,.20],[.0,.15],[.55,.24,.3]],.026,.036),S.lit,{kind:'glow'}),M(strip(K.at,[[.18,.68],[.50,.62],[.72,.70,.2]],.026,.036),S.lit,{kind:'glow'})];});
  const mist=(x,y)=>ghost(sat(.12+(-y)/.98));skirts(X,[[1.15,1.05,.86],[-1.15,1.05,.94],[2.35,1.1,1.0],[-2.35,1.1,.94]],0,{paint:mist,torn:.34,n:5});
  loin(X,{len:.84,w:.56,paint:(x,y)=>new THREE.Color(y<-.62?S.cel:'#f0eee4'),torn:.26},at=>[M(strip(at,[[-.62,.44,.3],[-.25,.36],[.20,.355],[.34,.41,.9],[.20,.45,.7],[.05,.43,.2]],.030,.014),S.ink,{grad:0}),M(strip(at,[[.30,.02,.4],[.05,.18],[.22,.30],[-.10,.52],[.05,.66],[-.15,.86,.2]],.020,.018),S.lit,{kind:'glow'})]);
  buckle(X,M(cut(star(10,.110,.106),.03,.01),S.white,G),M(plate([[-.012,-.10],[.012,-.10],[.012,.10],[-.012,.10]],.06),S.gold,{...G,rot:[0,0,.5]}),lit(gem(.036,1.2),'#39b4b8','#e6fff6',{at:[0,0,.035],scale:[1,1,.6]}));
  /* tassels from the belt */
  both((s,d)=>put('belt',swing([d*.36,-.05,.12],{x:.10,z:.08,s:1.3,p:d},M(gem(.028,1.3),S.gold,{...G,at:[d*.37,-.09,.13]}),M(loft([{y:-.38,rx:.048,rz:.048},{y:-.26,rx:.038,rz:.038},{y:-.12,rx:.018,rz:.018}],{n:5,jag:.08}),S.tassel,{at:[d*.37,0,.13],jit:.2}))));
  X.fx('back',fx('smoke',{color:'#9fd6cf',color2:'#2a5a66',n:5,at:[0,-1.0,-.40],size:[1.0,.12,.12],speed:.5,scale:.8,alpha:.5,seed:6}));
  X.fx(T,fx('petal',{color:'#ffffff',color2:'#bfe0d4',n:6,at:[0,.8,-.1],size:[1.7,.5,.6],scale:.55,speed:.7,seed:2}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
export function legs(o){const X=kit(o);hose(X,S.ink,S.deep);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,a=legAt(TH,d),b=legAt(SH,d);
    X.put(L,...mosaic((u,v,e)=>a(u,v,e+.030),[[-.75,-.10],[.0,-.04],[1.35,-.08],[1.45,-.30],[1.05,-.50],[.30,-.56],[-.45,-.46],[-.85,-.30]],[[-.35,-.18],[.45,-.16],[1.1,-.22],[-.35,-.36],[.35,-.34],[.95,-.40],[.25,-.50]],{gap:.05,h:.030,c:glaze(i?[4]:[],i?[1]:[4]),seam:S.lit,seed:i}));
    /* the knee is a small bowl with a wave in it, the shin a long shard that stops half way */
    X.put(N,onKnee(d,group(M(cut(star(10,.128,.122),.042,.01),S.white,G),M(cut(star(10,.092,.088),.024,.0),S.ink,{...G,at:[0,0,.028]}),M(strip((u,v,e)=>[u,v,e],[[-.060,-.012,.3],[-.02,.030],[.028,.022],[.026,-.010],[.004,-.004,.3]],.016,.062),'#eef7f2',{grad:0}),wire([[-.10,.07,.03],[-.04,.02,.055],[.02,-.03,.055],[.03,-.12,.02]],.008,3)),{off:.050}),
      ...mosaic((u,v,e)=>b(u,v,e+.028),[[-.80,-.10],[0,-.13],[.80,-.10],[.95,-.22],[.55,-.30],[.40,-.40],[.0,-.36],[-.30,-.47],[-.75,-.34],[-.95,-.20]],[[-.45,-.17],[.4,-.17],[-.1,-.26],[-.45,-.33],[.45,-.28]],{gap:.05,h:.032,c:glaze([],[i?4:1]),seam:S.lit,seed:i+4}),
      wire([[.95,-.22],[.98,-.34],[.60,-.46],[.10,-.50],[-.30,-.47]].map(p=>b(...p,.050)),.010),wire([[.40,-.40],[.50,-.43],[.60,-.46]].map(p=>b(...p,.048)),.007));});
  X.fx('hips',fx('stardust',{color:'#fff0b0',color2:'#f0a828',n:6,at:[0,-.65,.1],size:[.9,.5,.4],speed:.6,scale:.7,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
/* split-toe shoes of porcelain on a sole of ink; a ribbon of mist trails from the heel */
export function boots(o){const X=kit(o),Z=TOES.round;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s,b=(u,v,e)=>{const r=lerp(.150,.215,sat((v+.60)/.40))+e;return [d*Math.sin(u)*r,v,Math.cos(u)*(r+.008)];};
    const at=(u,v,e)=>{/* u across -1..1, v along the foot */const k=[[-.14,.140,.075],[-.02,.150,.110],[.12,.152,.062],[.24,.146,.020],[.34,.108,-.030]];let q=0;while(q<3&&v>k[q+1][0])q++;const t=sat((v-k[q][0])/(k[q+1][0]-k[q][0])),w=lerp(k[q][1],k[q+1][1],t),h=lerp(k[q][2],k[q+1][2],t),c=Math.sqrt(Math.max(0,1-u*u*.92));return [u*(w+e),-.10+(h+.10+e)*c,v+(v>.3?e:0)];};
    X.put(F,footOf(Z,S.ink),soleOf(Z,S.deep),...mosaic(at,[[-1,-.12],[1,-.12],[1,.10],[.98,.26],[.62,.345],[.10,.35],[.02,.22],[-.06,.35],[-.62,.345],[-.98,.26],[-1,.10]],[[-.5,-.04],[.5,-.02],[0,.08],[-.6,.14],[.6,.16],[-.45,.29],[.45,.29]],{gap:.045,h:.022,base:.010,c:glaze(i?[4]:[],i?[1]:[3]),seam:S.lit,seed:i}),under('#6fd0c8',.40,.40));
    X.put(N,shaft([[-.62,.125,.135],[-.44,.155,.165],[-.24,.200,.206]],S.ink),...mosaic((u,v,e)=>b(u,v,e+.004),[[-2.2,-.50],[-.8,-.54],[0,-.47],[.9,-.54],[2.2,-.50],[2.3,-.30],[1.5,-.17],[.8,-.25],[.1,-.15],[-.8,-.22],[-1.6,-.16],[-2.3,-.28]],[[-1.7,-.42],[-1.6,-.26],[-.7,-.42],[-.6,-.27],[.2,-.34],[.2,-.20],[1.0,-.44],[1.1,-.30],[1.8,-.38]],{gap:.05,h:.030,c:glaze(i?[]:[4],[i?6:1]),seam:S.lit,seed:i+2}),wire([[.8,-.25],[1.0,-.14],[1.5,-.10],[1.9,-.14],[2.3,-.28]].map(p=>b(...p,.022)),.010));
    X.put(N,swing([d*.05,-.38,-.17],{y:.22,x:.10,s:1.2,p:i},paintBy(geo((()=>{const v=[],P=(u,e)=>[d*(.05+.22*u),-.36-.16*u+.05*Math.sin(u*6)+e*(.075-.045*u),-.17-.42*u];for(let k=0;k<5;k++){const a=k/5,c=(k+1)/5;v.push(...P(a,1),...P(a,-1),...P(c,-1),...P(a,1),...P(c,-1),...P(c,1));}return v;})()),(x,y,z)=>ghost(sat((-z-.10)/.45)),{jit:.1,grad:0})));});
  X.fx('root',fx('smoke',{color:'#b8e6de',color2:'#2a5a66',n:5,pts:[[.46,.05,.0],[-.50,.05,-.18],[.42,.05,.30],[-.44,.05,.12]],size:[.3,.04,.3],speed:.45,scale:.7,alpha:.42,seed:8}));
  return X.out(['foot']);}
/* the cup somebody dropped, and kept: mended with gold, still warm */
export function trinket(o){const X=kit(o),Q=[],at=(u,v,e)=>{const r=lerp(.095,.205,Math.pow(v,.62))+e;return [Math.sin(u)*r,-.15+v*.27,Math.cos(u)*r];};
  for(let k=0;k<2;k++)Q.push(...mosaic((u,v,e)=>at(u+k*PI,v,e),k?[[-PI/2,.0],[PI/2,.0],[PI/2,1.0],[.8,.93],[.1,1.02],[-.6,.94],[-PI/2,1.0]]:[[-PI/2,.0],[PI/2,.0],[PI/2,1.0],[.75,1.0],[.55,.70],[.15,.62],[-.05,.98],[-PI/2,1.0]],k?[[-1,.3],[-.9,.8],[0,.4],[.1,.85],[1,.3],[.95,.8]]:[[-1.1,.3],[-.9,.78],[-.1,.35],[.7,.35],[1.2,.75]],{gap:.055,h:.020,base:.004,c:glaze([k?2:1],[k?5:3]),seam:S.lit,seed:k,bed:1}));
  Q.push(M(turned([[.05,-.12],[.150,-.03],[.200,.115]],{n:10,thick:0}),'#e8efe8',G),M(turned([[.085,-.20],[.095,-.15]],{n:9,thick:.012}),S.white,G),M(turned([[.100,-.158],[.104,-.140]],{n:9,thick:0}),S.gold,G),wire([[.55,.70],[.15,.62]].map(p=>at(...p,.016)),.008),wire([[.75,1.0],[.35,1.02],[-.05,.98]].map(p=>at(...p,.010)),.009),
    /* tea with the moon in it */
    paintBy(new THREE.CircleGeometry(.178,10).rotateX(-PI/2),()=>new THREE.Color('#1f8f92'),{kind:'glow',at:[0,.055,0]}),M(new THREE.CircleGeometry(.060,8).rotateX(-PI/2),'#fff6cf',{kind:'glow',at:[.05,.062,.04]}),halo(.32,'#7fe0d4',.30,[0,0,-.12],{n:14}));
  /* saucer: one half; the other half is a golden line */
  Q.push(M(turned([[.10,-.235],[.215,-.225],[.300,-.185]],{n:7,a0:-.4,a1:3.3,thick:.014}),S.cel,G),wire(Array.from({length:7},(_,i)=>{const a=3.3+i/6*2.58;return [Math.cos(a)*.300,-.185,Math.sin(a)*.300];}),.010));
  hover(X,Q,{at:[.93,1.42,.24],turn:.5,tilt:[.20,0,-.05],scale:1.08});
  X.fx('root',fx('smoke',{color:'#e6fff8',color2:'#5fb0b0',n:4,at:[.93,1.55,.24],size:[.16,.04,.16],speed:.6,scale:.5,alpha:.7,seed:3}));X.fx('root',fx('stardust',{color:'#fff0b0',color2:'#f0a828',n:5,at:[.93,1.42,.24],size:[.6,.5,.5],scale:.7,speed:.6,seed:12}));
  return X.out([]);}
