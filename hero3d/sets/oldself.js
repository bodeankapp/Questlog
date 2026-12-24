/* The Old Self's set: star metal with a seam of white light, and in it a piece of everything he ever wore: worn iron, green bronze, blue steel, violet, ivory and gold. Crown piece: Becoming (mythic/m_oldself.js). */
import {THREE,geo,loft,mesh,group,place,PI,kit,arc,on,outward,strip,cut,star,lit,light,halo,live,paintBy,ramp,gem,plate,lerp,sat,pipe,rng,blend,
  G,trunk,collar,vambrace,skirts,loin,cloak,yoke,buckle,hose,thigh,greave,onKnee,onLeg,TOES,footOf,instep,soleOf,shaft,under,hover,legAt,TH,SH,hoodAndEyes,blade,shine,line,bar,byY,fx} from './_kit.js';
import {PAST} from '../mythic/m_oldself.js';
const S={star:'#2b3252',star2:'#1d2340',rim:'#8fa4d8',light:'#d8f6ff',hot:'#7fdcff',cloth:'#20264a',gold:'#f3b93a',ivory:'#f1e2ba'},M=mesh;
/* the light of each age: iron, bronze, blue, violet, gold */
const GL=['#dfe6ea','#8ff06a','#4fc4ff','#c06bff','#ffd65a'],night=ramp([[0,'#141833'],[.35,'#232a5c'],[.58,'#3a3f9a'],[.76,'#5a6fd8'],[.90,'#7fdcff'],[1,'#e8fbff']]);
/* a sword out of an age, small: core, edge and a line of its own light. Stands on +y */
const ST=[[[0,-.55,.55],[.30,-.62,.62],[.36,-.30,.62],[.43,-.62,.62],[.78,-.58,.58],[1,.1,.1]],[[0,-.4,.4],[.20,-.78,.78],[.5,-.6,.6],[.72,-.74,.74],[1,0,0]],[[0,-.4,.4],[.12,-.9,.9],[.26,-.6,.6],[.60,-.82,.82],[1,0,0]],[[0,-.5,.5],[.20,-.55,1.0],[.30,-.55,.6],[.52,-.6,1.05],[.63,-.55,.65],[1,.3,.3]],[[0,-.4,.4],[.10,-1,1],[.24,-.8,.8],[.62,-1.05,1.05],[1,0,0]]];
const past=(i,l,w=.075,t=.030)=>group(...blade(ST[i].map(([f,a,b])=>[f,a*w,b*w]),{blade:PAST[i][0],edge:PAST[i][1]},{len:l,t,mid:.50,seed:i*7+3}),M(line([[0,l*.14,.3],[0,l*.45,1],[0,l*.80,.1]],w*.16,t+.006),GL[i],{kind:'glow'}));
const star4=(s,c='#ffffff',o={})=>M(cut(star(4,s,s*.28),.006,0),c,{kind:'glow',jit:.02,...o});
/* seam of white light on a surface */
const seam=(at,P,w,off)=>[M(strip(at,P,w*2.2,off),S.hot,{kind:'glow',jit:.04}),M(strip(at,P,w,off+.004),'#ffffff',{kind:'glow',jit:.02})];
const jewel=(i,s)=>[M(plate([[0,-s*1.8],[s*1.3,0],[0,s*1.8],[-s*1.3,0]],s*.5,{bevel:s*.15}),i===4?S.gold:S.rim,G),lit(gem(s*.85,1.4),blend(GL[i],'#101430',.45),blend(GL[i],'#ffffff',.55),{at:[0,0,s*.35],scale:[1,1,.6]})];
export function helm(o){const X=kit(o),H='head',E=hoodAndEyes(o,2,'#262d55');X.put(H,E.head);X.ticks.push(E.tick);const Q=[];
  /* a close helm of star metal: brow like a bird of prey, light down the middle */
  Q.push(M(arc([{y:.665,rx:.03,rz:.03,z:-.04},{y:.63,rx:.165,rz:.185,z:-.035},{y:.52,rx:.264,rz:.290,z:-.03},{y:.385,rx:.296,rz:.318,z:-.015}],{n:10}),S.star,{...G,grad:.35}),M(arc([{y:.395,rx:.302,rz:.328,z:-.014,dip:.05},{y:.345,rx:.312,rz:.350,z:-.014,dip:.055},{y:.338,rx:.28,rz:.31,z:-.012,dip:.05}],{a0:-1.7,a1:1.7,n:8}),S.rim,G));
  [1,-1].forEach(d=>{Q.push(M(arc([{y:.385,rx:.305,rz:.325,z:-.012},{y:.24,rx:.302,rz:.320,z:-.012},{y:.10,rx:.268,rz:.280,z:-.005},{y:.02,rx:.215,rz:.235,z:.02}],{a0:d*1.00,a1:d*2.0,n:3}),S.star,{...G,grad:.3}),M(pipe([[d*.262,.36,.165,.012],[d*.275,.22,.165,.014],[d*.235,.08,.165,.012],[d*.17,.01,.18,0]],{n:4}),S.rim,G),M(cut([[0,-.06],[.11,.015],[.02,.055],[-.03,.0]].map(([x,y])=>[d*x,y]),.02,.0),S.rim,{...G,at:[d*.13,.455,.262],rot:[-.35,d*.5,0]}));});
  [[.30,.300,.325,.15],[.17,.296,.325,.15]].forEach(([y,x,z,h],i)=>Q.push(M(arc([{y,rx:x,rz:z,z:-.02},{y:y-h,rx:x+.018,rz:z+.03,z:-.03}],{a0:2.0,a1:2*PI-2.0,n:5,teeth:.02}),i?S.star2:S.star,{...G,grad:.3})));
  Q.push(place(group(...jewel(4,.052)),[0,.420,.345],[-.10,0,0]),halo(.20,S.hot,.26,[0,.42,.37]));
  /* the crown: five blades, oldest on the outside, the newest tall in the middle. They hang in the light and breathe */
  const F=[[0,-.98,.36,.060],[1,-.52,.46,.066],[4,0,.66,.088],[2,.52,.46,.066],[3,.98,.36,.060]],B=F.map(([i,a,l,w],k)=>place(group(past(i,l,w,.026)),[Math.sin(a)*.245,.50+Math.cos(a)*.115,-.05-.02*Math.abs(a)],[-.10,0,-a*.85]));
  const c=live([...B,...F.map(([i,a])=>star4(.030,GL[i],{at:[Math.sin(a)*.23,.455+Math.cos(a)*.115,-.02]}))]);X.put(H,c.o);X.ticks.push(t=>{c.i.position.y=.014*Math.sin(t*1.2);});
  X.put(H,group(Q));X.fx(H,fx('spark',{color:'#ffffff',color2:'#6fd0ff',n:4,at:[0,.85,-.05],size:[.7,.4,.1],scale:.7,speed:.7,seed:4}));
  return X.out(['hair']);}
export function chest(o){const X=kit(o),{put,both}=X,T='torso',at=(u,v,e)=>on(v,u,e);
  trunk(X,{under:S.star2,sleeve:S.cloth,plate:S.star,plate2:S.star2,trim:S.rim,belt:'#2a2f52',arm:S.star2},{});
  /* a seam of light from the throat to the belt, branching to the shoulders: where the old one opened */
  put(T,...seam(at,[[.0,.76,.4],[-.05,.66],[.05,.56],[-.04,.46],[.02,.36,.4]],.022,.150),...seam(at,[[.05,.56,.8],[.38,.62],[.72,.60],[1.0,.70,.2]],.015,.115),...seam(at,[[-.05,.66,.8],[-.36,.70],[-.75,.64],[-1.0,.72,.2]],.015,.115),...seam(at,[[-.04,.46,.8],[-.42,.44],[-.72,.36,.2]],.013,.125));
  /* ribs of the five ages lie on the breast, two and two; the gold one is the star in the middle */
  [[0,-.95,.52,.75],[1,.95,.52,-.75],[3,-.62,.36,.95],[2,.62,.36,-.95]].forEach(([i,a,y,r])=>{const g=group(place(group(past(i,.26,.050,.022)),[0,-.13,0],null));g.rotation.z=r;const h=outward(group(g),y,a,.115,0);put(T,h);});
  const st=live([M(cut(star(8,.135,.050),.030,.01),S.gold,G),star4(.115,'#ffffff',{at:[0,0,.030]}),lit(gem(.050,1.1),S.hot,'#ffffff',{at:[0,0,.040],scale:[1,1,.6]}),halo(.30,S.hot,.36,[0,0,.02])],[0,.615,.440],[-.12,0,0]);put(T,st.o);X.ticks.push(t=>{st.i.rotation.z=.25*Math.sin(t*.5);st.i.scale.setScalar(1+.05*Math.sin(t*1.6));});
  collar(X,S.star,S.rim,{h:1.0,flare:.10,n:10});
  /* shoulders: wide star metal, each layer edged with another age, a blade standing on top */
  both((s,d,i)=>{const j='arm'+s,A={a0:d*PI/2-2,a1:d*PI/2+2,n:6},e=[[PAST[i?0:2][1],-.15],[PAST[i?1:3][1],-.06]];
    e.forEach(([c,y],k)=>put(j,M(arc([{y:y+.06,rx:.245+.02*k},{y:y-.075,rx:.300+.02*k,dip:.045},{y:y-.07,rx:.25+.02*k,dip:.045}],A),S.star2,{...G,grad:.3}),M(arc([{y:y-.048,rx:.293+.02*k,dip:.04},{y:y-.085,rx:.312+.02*k,dip:.045},{y:y-.09,rx:.28+.02*k,dip:.045}],A),c,G)));
    put(j,M(arc([{y:.225,rx:.05,x:-d*.10},{y:.190,rx:.20,x:-d*.03},{y:.085,rx:.320},{y:-.01,rx:.345,dip:.045},{y:-.005,rx:.28,dip:.045}],A),S.star,{...G,jit:.12,grad:.3}),M(arc([{y:.030,rx:.342,dip:.045},{y:-.015,rx:.362,dip:.05},{y:-.020,rx:.32,dip:.05}],A),S.gold,G),M(plate([[-.02,0],[.24,.10],[.40,.34],[.20,.24],[.02,.16]].map(([x,y])=>[d*x,y]).sort((a,b)=>Math.atan2(a[1]-.16,a[0]-d*.17)-Math.atan2(b[1]-.16,b[0]-d*.17)),.05,{bevel:.012}),S.rim,{...G,at:[d*.06,.10,-.03]}),place(group(...jewel(i?1:2,.042)),[d*.325,.085,.0],[0,d*PI/2,0]));});
  vambrace(X,{under:S.star2,plate:S.star,trim:S.rim,flare:.04,point:.10});both((s,d,i)=>put('fore'+s,place(group(past(i?0:3,.44,.052,.020)),[d*.225,-.36,-.02],[-.06,d*.9,-d*.20])));
  /* wings: the swords of every age fanned out behind him, floating; the light between them holds them */
  both((s,d,q)=>{const K=[[4,.42,1.16,.105],[3,.80,1.02,.090],[2,1.18,.90,.084],[1,1.56,.78,.078],[0,1.95,.66,.070]];
    const w=live([...K.map(([i,a,l,W],k)=>place(group(past(i,l,W,.030)),[d*(.14+Math.sin(a)*.24),.10+Math.cos(a)*.24,-.02-.022*k],[-.10,0,-d*a])),...K.slice(0,4).map(([i,a],k)=>star4(.040,GL[i],{at:[d*(.14+Math.sin(a+.19)*.36),.10+Math.cos(a+.19)*.36,-.02]}))],[0,.10,-.10],[0,d*.22,0]);
    put('back',w.o);X.ticks.push(t=>{const k=Math.sin(t*.95+q*.4);w.i.position.set(d*(.015+.015*k),.014*Math.sin(t*1.2),0);w.i.rotation.z=-d*(.02+.04*k);});});
  put('back',place(group(...jewel(4,.070)),[0,.12,-.14],[0,PI,0]));
  /* cape: the night it took, with the morning star map and light at the hem */
  yoke(X,'#1a1f3f');cloak(X,{len:1.50,w0:.34,w1:.64,torn:.22,seed:33,ny:7,paint:v=>night(v*1.02)},K=>{const p=[[-.45,.30],[-.05,.22],[.40,.34],[.18,.55],[-.30,.58]],L=[[0,1],[1,2],[2,3],[3,4],[4,0],[1,3]];return [...p.map(([u,v],i)=>star4(.062,GL[i],{at:K.at(u,v,.034),rot:[0,PI,0]})),...L.map(([a,b])=>M(strip(K.at,[p[a],[(p[a][0]+p[b][0])/2,(p[a][1]+p[b][1])/2],p[b]],.010,.026),'#bfe6ff',{kind:'glow'})),...[[-.75,.16],[.65,.18],[.05,.40],[-.65,.46],[.70,.52],[.0,.70],[-.45,.76],[.45,.74]].map(([u,v],i)=>star4(.020+.004*(i%3),'#ffffff',{at:K.at(u,v,.030),rot:[0,PI,0]}))];});
  const dusk=(x,y)=>night(sat(.12+(-y)/.92));skirts(X,[[1.2,1.05,.64],[-1.2,1.05,.70],[2.45,1.1,.84],[-2.45,1.1,.78]],0,{paint:dusk,torn:.20});
  loin(X,{len:.76,w:.54,paint:(x,y)=>new THREE.Color(y<-.60?S.gold:S.ivory),torn:.12},a2=>GL.map((c,i)=>M(cut(star(4,.034,.016),.008),['#8c97a3','#5f8f4a','#2f7fc8','#7a48c8',S.gold][i],{at:a2(0,.16+i*.125,.018),grad:0})));
  [[.68,0],[-.68,1],[1.55,2],[-1.55,3]].forEach(([a,i])=>{const h=(y,o)=>{const t=-y/.8,s=1-Math.pow(Math.max(0,1-t),1.7);return {y,rx:.358+.2*s+o,rz:.275+.17*s+o};};put('belt',M(arc([{...h(-.05,.055)},{...h(-.27,.055),dip:.06}],{a0:a-.40,a1:a+.40,n:3}),S.star,{...G,grad:.3}),M(arc([{...h(-.245,.060),dip:.06},{...h(-.30,.072),dip:.066}],{a0:a-.42,a1:a+.42,n:3}),PAST[i][1],G));});
  buckle(X,...jewel(4,.062));
  X.fx('back',fx('shard',{color:'#e8fbff',color2:'#8fb0ff',n:6,at:[0,.0,.05],size:[2.0,1.2,.9],r:1.0,scale:.42,speed:.6,seed:5}));
  return X.out(['torso','upper','fore','skirt','scarf','beltbase']);}
export function legs(o){const X=kit(o);hose(X,S.cloth,S.star2);X.both((s,d,i)=>{const L='leg'+s,N='shin'+s,A=i?[0,1]:[2,3];
    X.put(L,thigh(d,[[-.05,.028,1.0,.02],[-.20,.052,1.10,0,.018],[-.32,.044,.78,-.06,.018]],S.star),thigh(d,[[-.300,.054,.86,-.060,.018],[-.340,.058,.80,-.064,.018]],PAST[A[0]][1]),thigh(d,[[-.30,.032,.95,-.02],[-.42,.046,1.0,-.01,.014],[-.53,.036,.62,-.06,.014]],S.star2,{mid:.10}),thigh(d,[[-.515,.042,.66,-.062,.014],[-.548,.045,.60,-.066,.014]],PAST[A[1]][1],{mid:.10}),...seam(legAt(TH,d),[[.30,-.08,.3],[.24,-.17],[.36,-.26,.2]],.014,.074));
    X.put(N,onKnee(d,group(M(cut([[0,-.150],[.080,-.05],[.135,.05],[.050,.085],[0,.165],[-.050,.085],[-.135,.05],[-.080,-.05]],.075,.0),S.star,{...G,jit:.1}),M(cut(star(4,.085,.034),.020),S.gold,{...G,at:[0,.01,.055]}),lit(gem(.036,1.2),blend(GL[A[0]],'#101430',.4),blend(GL[A[0]],'#ffffff',.6),{at:[0,.01,.080],scale:[1,1,.6]})),{off:.055}),
      greave(d,[[-.09,.032,.85,.0,.012],[-.22,.046,1.05,0,.030],[-.36,.040,.76,0,.026],[-.46,.032,.46,-.02,.018]],S.star),greave(d,[[-.10,.045,.88,.03,.012],[-.140,.048,.92,.03,.016]],S.rim),...seam(legAt(SH,d),[[0,-.17,.3],[0,-.28,1],[0,-.42,.2]],.016,.080),
      place(group(past(A[0],.42,.056,.022)),[d*.185,-.24,-.03],[-.20,d*.6,-d*.28]),place(group(past(A[1],.30,.048,.020)),[d*.195,-.24,-.06],[-.30,d*.6,-d*.72]));});
  X.fx('hips',fx('spark',{color:'#ffffff',color2:'#6fd0ff',n:4,at:[0,-.75,.1],size:[1,.4,.4],scale:.6,speed:.6,seed:7}));
  return X.out(['thigh','shin','pelvis']);}
export function boots(o){const X=kit(o),Z=TOES.point;X.both((s,d,i)=>{const N='shin'+s,F='foot'+s,A=i?[1,0]:[3,2];
    X.put(F,footOf(Z,S.star2,G),soleOf(Z,'#9fe6ff'),instep(Z,-.02,.115,S.star),instep(Z,.095,.215,PAST[A[0]][0]),instep(Z,.195,.310,PAST[A[1]][0]),instep(Z,.290,.46,S.gold,{out:.012}),under(S.hot,.50,.42));
    X.put(N,shaft([[-.62,.125,.135],[-.42,.155,.165],[-.22,.196,.202]],S.star2),M(arc([{y:-.57,rx:.155,rz:.165},{y:-.44,rx:.172,rz:.182},{y:-.40,rx:.165,rz:.175}],{n:8}),S.star,G),M(arc([{y:-.385,rx:.180,rz:.190},{y:-.22,rx:.226,rz:.232,dip:-.09},{y:-.215,rx:.19,rz:.20,dip:-.09}],{n:8}),S.star,{...G,grad:.3}),M(arc([{y:-.235,rx:.224,rz:.230,dip:-.09},{y:-.185,rx:.250,rz:.256,dip:-.09},{y:-.18,rx:.20,rz:.21,dip:-.09}],{n:8}),S.rim,G),place(group(...jewel(A[0],.034)),[0,-.300,.225],[-.10,0,0]));
    /* two small blades at each ankle, like the wings of a messenger */
    const w=live([place(group(past(A[0],.44,.054,.020)),[0,0,0],[0,0,-d*.42]),place(group(past(4,.34,.046,.020)),[0,-.02,-.03],[0,0,-d*.88]),place(group(past(A[1],.26,.042,.018)),[0,-.04,-.06],[0,0,-d*1.32])],[d*.185,-.40,-.06],[-.28,d*.45,0]);X.put(N,w.o);X.ticks.push(t=>{w.i.rotation.z=-d*(.03+.07*Math.sin(t*1.8+i));});});
  X.fx('root',fx('stardust',{color:'#ffffff',color2:'#6fa8ff',n:7,pts:[[.46,.08,.0],[-.50,.08,-.18],[.42,.05,.34],[-.44,.05,.14]],size:[.25,.05,.25],dir:[0,.24,0],speed:.7,scale:.7,seed:8}));
  return X.out(['foot']);}
/* Every One of You: a small star that holds five stones, one from every age. They turn round it and none is left behind */
export function trinket(o){const X=kit(o),R=.255,core=[lit(new THREE.IcosahedronGeometry(.098,0),S.hot,'#ffffff',{spark:.5}),star4(.175,'#ffffff',{at:[0,0,.03]}),star4(.175,'#ffffff',{at:[0,0,-.03],rot:[0,PI,0]}),halo(.36,S.hot,.44,[0,0,-.08],{n:14})];
  hover(X,core,{at:[.94,1.46,.24],turn:.2,bob:.02});
  const ring=(r,rot,c,n)=>{const g=group(M(new THREE.TorusGeometry(r,.010,4,20),c,G));g.rotation.set(...rot);return g;};
  const a=live([ring(R,[PI/2,0,0],S.gold),...GL.map((c,i)=>{const b=i/5*2*PI;return place(group(M(plate([[0,-.075],[.050,0],[0,.075],[-.050,0]],.030,{bevel:.008}),PAST[i][1],G),lit(gem(.042,1.35),blend(c,'#101430',.4),blend(c,'#ffffff',.5),{scale:[1,1,1.2]})),[Math.sin(b)*R,0,Math.cos(b)*R],[0,b,0]);})],[.94,1.46,.24],[.38,0,-.22]);a.o.userData.rigid=true;X.put('root',a.o);X.ticks.push(t=>{a.i.rotation.y=t*.7;a.i.position.y=.02*Math.sin(t*1.25);});
  const b=live([ring(R*.78,[0,0,0],S.rim)],[.94,1.46,.24],[.2,.5,0]);b.o.userData.rigid=true;X.put('root',b.o);X.ticks.push(t=>{b.i.rotation.set(t*.5,t*.3,0);b.i.position.y=.02*Math.sin(t*1.25);});
  X.fx('root',fx('spark',{color:'#ffffff',color2:'#6fd0ff',n:5,at:[.94,1.46,.24],size:[.55,.5,.4],scale:.75,speed:.7,seed:11}));
  return X.out([]);}
