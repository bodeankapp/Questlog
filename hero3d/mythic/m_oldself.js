/* Becoming, the Final Form: every sword you ever carried (worn iron, green bronze, blue steel, violet, ivory and gold) hangs in the light around one core of star metal */
import {THREE,geo,loft,gem,mesh,group,place,plate,tint,float,bar,blade,shine,line,haze,grip,wield,fx} from './_forge.js';
const STAR='#252b45',RIM='#8fa4d8',LIGHT='#d8f6ff',HOT='#7fdcff';
export const PAST=[['#767b82','#c9ced2'],['#5f7f58','#cfe0a8'],['#3f82c4','#c4ecff'],['#6a3fb4','#cba4ff'],['#f1e2ba','#f3b93a']];
export function build(o){const S=[],M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.14,...k});
  const old=(i,st,at,rot,len,k={})=>place(group(...blade(st,{blade:PAST[i][0],edge:PAST[i][1]},{len,t:.040,mid:.50,seed:i*7+3,...k})),at,rot);
  /* the core: long, dark, with a seam of white light */
  S.push(...blade([[0,-.115,.115],[.06,-.15,.15],[.45,-.125,.125],[.80,-.115,.115],[1,-.02,.02]],{blade:STAR,edge:RIM},{y:.34,len:1.40,t:.058,mid:.62,seed:2}));
  S.push(mesh(line([[0,.42,.3],[0,.60],[0,1.10,.8],[0,1.30,.1]],.030,.062),HOT,{kind:'glow'}),mesh(line([[0,.48,.2],[0,.62],[0,1.10,.8],[0,1.26,.1]],.013,.068),'#ffffff',{kind:'glow'}));
  /* the newest: ivory and gold, the point of it all */
  S.push(place(old(4,[[0,-.05,.05],[.10,-.17,.17],[.24,-.145,.145],[.62,-.205,.205],[1,0,0]],[0,1.22,0],[0,0,0],.80,{t:.066})),mesh(line([[0,1.34,.2],[0,1.50],[0,1.70,1.2],[0,1.88,.1]],.030,.072),HOT,{kind:'glow'}),mesh(line([[0,1.40,.2],[0,1.68],[0,1.82,.1]],.012,.078),'#ffffff',{kind:'glow'}));
  /* the older ones float beside it, each a step further up */
  const chip=[[0,-.075,.075],[.30,-.085,.085],[.36,-.04,.085],[.43,-.085,.085],[.78,-.08,.08],[1,.02,.02]],leaf=[[0,-.05,.05],[.20,-.105,.105],[.5,-.085,.085],[.72,-.10,.10],[1,0,0]],wing=[[0,-.05,.05],[.12,-.12,.12],[.26,-.085,.085],[.60,-.110,.110],[1,0,0]],hook=[[0,-.06,.06],[.20,-.075,.13],[.30,-.075,.08],[.52,-.08,.14],[.63,-.075,.085],[1,.05,.05]];
  const A=float([0,0,0],{},old(0,chip,[-.225,.40,-.01],[0,0,.13],.66),old(2,wing,[-.215,.86,.01],[0,0,.10],.70),mesh(line([[-.245,.98,.2],[-.265,1.18],[-.285,1.40,.1]],.012,.052),'#9fe6ff',{kind:'glow'})),B=float([0,0,0],{},old(1,leaf,[.225,.52,.01],[0,0,-.12],.70),old(3,hook,[.205,1.02,-.01],[0,0,-.09],.70),mesh(line([[.225,1.14,.2],[.245,1.34],[.265,1.56,.1]],.012,.050),'#e2b0ff',{kind:'glow'}));
  /* light that holds them */
  [[-1,.56],[1,.70],[-1,.98],[1,1.16]].forEach(([s,y],i)=>S.push(shine(geo([0,1,2,3].flatMap(j=>{const a=[[0,.05],[.05,0],[0,-.05],[-.05,0]],p=a[j],q=a[(j+1)%4];return [s*.12,y+p[0],p[1]*.7,s*.12,y+q[0],q[1]*.7,s*.24,y+.045,0];})),HOT)));
  S.push(haze(.24,HOT,.30,{at:[0,.95,0],scale:[1.1,2.6,.4]}));
  /* guard: two dark wings with a stone from every age, a white heart in the middle */
  [1,-1].forEach(s=>S.push(M(bar([[0,.24],[s*.16,.22],[s*.33,.25],[s*.47,.38],[s*.50,.56]],[.085,.080,.070,.045,.004],[.085,.08,.065,.045,.004]),STAR),M(bar([[s*.10,.325],[s*.31,.345],[s*.41,.44],[s*.43,.55]],[.016,.018,.014,.003],[.070,.060,.045,.004]),RIM),M(bar([[s*.08,.18],[s*.20,.10],[s*.30,.10]],[.04,.032,.004],[.05,.04,.004]),STAR),
    ...[1,-1].flatMap(z=>[[.185,.225,s<0?0:3],[.335,.262,s<0?2:1]].map(([x,y,i])=>shine(gem(.040,1.35),['#dfe6ea','#8ff06a','#4fc4ff','#c06bff'][i],{at:[s*x,y,z*.072],scale:[1,1,.55]})))));
  S.push(M(plate([[0,.155],[.115,0],[0,-.155],[-.115,0]],.20,{bevel:.03}),PAST[4][1],{at:[0,.25,0]}));[1,-1].forEach(z=>S.push(shine(gem(.070,1.45),LIGHT,{at:[0,.25,z*.095],scale:[1,1,.6]})));
  S.push(...grip(-.36,.10,.060,{wrap:'#2d3458',trim:PAST[4][1]},{turns:6}),M(loft([{y:-.42,rx:.075,rz:.075},{y:-.36,rx:.06,rz:.06}],{n:6}),PAST[4][1]),shine(gem(.070,1.5),HOT,{at:[0,-.49,0]}));
  const f=fx('shard',{color:'#e8fbff',color2:'#8fb0ff',n:7,at:[0,1.05,0],size:[.95,1.2,.7],scale:.62,speed:.8,seed:8}),g=fx('spark',{color:'#ffffff',color2:'#6fd0ff',n:8,at:[0,1.05,0],size:[.4,1.4,.1],scale:.8,seed:6});
  return wield({o:S,fl:[A,B,f.o,g.o],hold:{at:[-.72,1.58,.50],el:[-1.0,1.25,-.7],dir:[-.24,.97,-.05],face:[-.06,0,1]},ticks:[f.tick,g.tick,t=>{const k=.012+.014*Math.sin(t*1.1),q=.012+.014*Math.sin(t*1.1+1.3);A.children[0].position.set(-k,Math.sin(t*.9)*.016,0);B.children[0].position.set(q,Math.sin(t*.9+2)*.016,0);}]});}
