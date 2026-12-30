/* Dawnbreaker: a slim blade of first light, planted beside him like a sunbeam that came through the curtains. Night at the foot, day at the hilt; a small sun, cut like a gem, sits in a crescent guard */
import {THREE,geo,loft,gem,mesh,group,place,box,tint,float,dart,shell,bar,blade,shine,line,grip,wield,fx} from './_forge.js';
const NIGHT='#4a3a78',ROSE='#e8557a',CORAL='#ff7d4d',AMBER='#ffb545',PALE='#fff0b0',COPPER='#c9704e',DEEP='#7a3346';
export const REST={at:[-.86,1.50,.36],el:[-1.15,1.45,-.5],dir:[-.16,-.98,.02],face:[-.10,0,1],rev:true};
export function build(o){const S=[],L=[],Y=.27,M=(g,c,k={})=>mesh(g,c,{kind:'metal',jit:.14,...k}),face=g=>[1,-1].map(s=>g(s));
  /* long and narrow, a waist above the guard and a leaf near the point */
  const B=blade([[0,-.052,.052],[.10,-.066,.066],[.45,-.054,.054],[.74,-.076,.076],[.84,-.070,.070],[1,0,0]],{edge:'#fff',blade:'#fff'},{y:.36,len:1.12,t:.036,mid:.50,seed:4});
  S.push(tint(B[0],[[.36,'#ffd08a'],[.8,'#fff6da'],[1.48,'#ffffff']]));S.push(tint(shine(B[1].geometry.clone(),'#fff'),[[.36,'#a63c86'],[.58,ROSE],[.82,CORAL],[1.08,AMBER],[1.45,PALE]],{keep:.55}));
  S.push(mesh(line([[0,.40,.4],[0,.75],[0,1.10,1.2],[0,1.44,.05]],.013,.041),'#fffbe6',{kind:'glow'}));
  /* the sun in the hilt: one cut stone in a thin copper ring */
  S.push(...face(s=>mesh(gem(.062,1),'#ffb23a',{kind:'glow',jit:.2,at:[0,Y,.030*s],scale:[.9,1.15,.55]})),...face(s=>mesh(gem(.027,1),'#fff6d0',{kind:'glow',at:[0,Y+.015,.062*s],scale:[.8,1.1,.4]})),M(new THREE.TorusGeometry(.088,.013,4,14),'#ffcf9a',{at:[0,Y,0]}));
  /* a crescent for a guard: two slender horns that open towards the point */
  [1,-1].forEach(s=>S.push(M(bar([[s*.07,Y-.05],[s*.155,Y-.025],[s*.205,Y+.065],[s*.185,Y+.175]],[.024,.026,.018,.002],[.034,.032,.022,.003]),COPPER),tint(shine(bar([[s*.10,Y-.012],[s*.158,Y+.012],[s*.186,Y+.075],[s*.178,Y+.150]],[.004,.007,.006,.001],[.040,.038,.027,.004]),'#fff'),[[Y,AMBER],[Y+.16,PALE]],{keep:.4})));
  /* seven short rays round the stone: they breathe */
  const rays=[];for(let i=0;i<7;i++){const a=(i-3)*.42,l=i%2?.055:.09;rays.push(place(tint(shine(dart(.010,l,{k:.3}),'#fff'),[[0,AMBER],[l,PALE]],{keep:.5}),[Math.sin(a)*.10,-Math.cos(a)*.10,0],[0,0,Math.PI+a]));}
  const sun=float([0,Y,0],{},...rays);L.push(sun);
  S.push(...grip(-.27,.13,.046,{wrap:'#3b3263',trim:COPPER},{turns:5}),mesh(gem(.036,1.5),'#ffb23a',{kind:'glow',at:[0,-.345,0]}),M(loft([{y:-.31,rx:.05,rz:.05},{y:-.27,rx:.052,rz:.052}],{n:6}),COPPER));
  const f=fx('ember',{color:'#ffe08a',color2:'#ff5f7e',n:11,at:[0,.95,0],size:[.16,.9,.10],speed:.6,scale:.65,seed:3});L.push(f.o);
  return wield({o:S,fl:L,hold:REST,ticks:[f.tick,t=>{const k=1+.08*Math.sin(t*1.5);sun.children[0].scale.set(k,k,1);}]});}
