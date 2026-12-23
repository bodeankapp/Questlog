/* The Habit Loop: an armoured serpent that has closed the circle and keeps biting deeper into its own tail */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,cracks,hull,fur} from '../bosskit.js';
import {sm,chain,skull,bell} from './_small3.js';
export const accent='#a8f03a';
export function build(){const S='#4d5a2c',S2='#2f3b26',P='#b9a779',B='#8f8a63',root=group(),body=group(),add=(...m)=>body.add(...m),r=rng(3);body.position.y=.42;root.add(body);
  /* the loop: starts at the neck, goes round, tail crosses the mouth */
  const c=[0,2.55],N=46,pts=[];for(let i=0;i<=N;i++){const u=i/N,a=Math.PI/2-.12-u*(Math.PI*2-.2),q=1+.03*Math.sin(u*20),x=Math.cos(a)*1.75*q,y=c[1]+Math.sin(a)*2.0*q;pts.push([x,y,-.55+u*u*1.5,.36+.27*Math.sin(Math.min(1,u*1.5)*Math.PI*.62)-(u>.6?(u-.6)*.98:0)]);}
  const e=pts[N];pts.push([-.4,4.0,1.2,.29],[.35,3.95,1.22,.27],[.98,3.72,1.32,.22],[1.12,3.25,1.45,.17],[.9,2.8,1.45,.12],[1.0,2.4,1.5,.07]);pts[N]=[-1.05,4.02,1.02,.31];pts[N-1][3]=.25;pts[N-1][2]=.98;
  add(fur(tube(pts,{n:9,jag:.04,seed:2}),S,(x,y,z,q)=>{const d=Math.hypot(x/1.75,(y-c[1])/2.0);return z>1.0?(q>.6?'#66752f':q<.3?S2:S):d<.86&&y<4.3?(q>.5?P:'#9c8b5f'):q>.75?S2:null;},{seed:2}));
  /* back plates: big thorns outward, scutes on the side */
  for(let i=1;i<N-1;i++){const [x,y,z,w]=pts[i],q=pts[i+1],t=[q[0]-x,q[1]-y,q[2]-z],a=Math.atan2((y-c[1])/2.0,x/1.75),o=[Math.cos(a),Math.sin(a)];if(i%2)add(aim(mesh(spike(w*1.0,w*(i%4===1?1.75:1.15),{d:.42}),i%4===1?P:B,{seed:i}),[x+o[0]*w*.7,y+o[1]*w*.7,z],[o[0]-t[0]*2.2,o[1]-t[1]*2.2,0]));
    for(const s of [-1,1])add(aim(mesh(spike(w*.95,w*1.15,{d:.28}),i%3?S:'#66752f',{seed:i*2+s,kind:'metal'}),[x+o[0]*w*(s>0?.25:.62)+(-t[0]),y+o[1]*w*(s>0?.25:.62)-t[1],z+w*(s>0?.9:.66)],[t[0],t[1],t[2]+.16]));}
  for(let i=N;i<pts.length-1;i++)for(let k=0;k<3;k++){const p=pts[i],q=pts[i+1],f=k/3,w=p[3]*(1-f)+q[3]*f,t=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],o=[-t[1],t[0]],L=Math.hypot(...o)||1;for(const s of [-1,0,1])add(aim(mesh(spike(w*1.15,w*1.5,{d:.3}),(k+s)%2?'#7d8c3a':S2,{seed:i*9+k*3+s,kind:'metal'}),[p[0]+t[0]*f+o[0]/L*w*.6*s,p[1]+t[1]*f+o[1]/L*w*.6*s,p[2]+t[2]*f+w*(s?.72:.98)],[t[0],t[1],t[2]+.12]));}
  /* three shackles, one per part of the loop, each with its burning mark */
  [8,19,30].forEach((i,k)=>{const [x,y,z,w]=pts[i],q=pts[i+1],t=[q[0]-x,q[1]-y,q[2]-z];const g=group(mesh(loft([{y:-.2,rx:w*1.42,rz:w*1.42},{y:.2,rx:w*1.42,rz:w*1.42}],{n:9,cap:false}),'#6d5430',{kind:'metal'}));for(const v of [-.2,.2])g.add(mesh(ring(w*1.44,.06,{n:9}),C.brass,{kind:'metal',at:[0,v,0],rot:[1.57,0,0]}));aim(g,[x,y,z],t);add(g);
    const m=[x,y,z+w*1.5];if(k===0)add(mesh(gem(.17,1.5),'#d6ff7a',{kind:'glow',at:m}));if(k===1)add(mesh(ring(.16,.045,{n:3}),'#d6ff7a',{kind:'glow',at:m,rot:[0,0,.5]}));if(k===2)add(mesh(ring(.16,.045,{n:8}),'#d6ff7a',{kind:'glow',at:m}));});
  add(aim(mesh(spike(.5,.95,{d:.3}),P),[1.0,2.45,1.5],[.35,-1,.05]));for(const s of [-1,1])add(aim(mesh(spike(.26,.55,{d:.4}),P),[1.0,2.45,1.5],[.35+s*.9,-.5,.05]));
  /* head: broad viper skull, seen from the front, jaws shut on the tail */
  const h=group();h.add(fur(hull([{z:-.75,h:[[0,.3],[.34,.22],[.44,-.05],[.28,-.3],[0,-.34]]},{z:-.25,h:[[0,.55],[.55,.42],[.86,.02],[.55,-.28],[0,-.32]]},{z:.25,h:[[0,.52],[.46,.42],[.76,0],[.5,-.2],[0,-.22]]},{z:.75,h:[[0,.32],[.34,.24],[.5,-.06],[.36,-.16],[0,-.15]]},{z:1.1,h:[[0,.12],[.2,.08],[.3,-.08],[.2,-.18],[0,-.16]]}],{jag:.03,seed:4}),S,(x,y,z,q)=>q>.72?'#66752f':q<.2?S2:null,{seed:4}));
  h.add(place(fur(hull([{z:-.5,h:[[0,.05],[.6,.05],[.66,-.1],[.4,-.25],[0,-.28]]},{z:.3,h:[[0,.02],[.52,.05],[.56,-.08],[.32,-.2],[0,-.24]]},{z:.98,h:[[0,0],[.22,.03],[.24,-.08],[.12,-.16],[0,-.18]]}],{jag:.03,seed:5}),P,(x,y,z,q)=>q>.6?'#9c8b5f':null,{seed:5}),[0,-.36,-.05],[.46,0,0]));
  h.add(mesh(hull([{z:-.4,h:[[0,.2],[.5,.1],[.5,-.35],[0,-.45]]},{z:.35,h:[[0,.1],[.42,.05],[.4,-.35],[0,-.4]]}],{seed:6}),'#5c1418'));
  for(const s of [-1,1]){h.add(glare([s*.44,.2,.55],.44,s,'#c8ff4a',{rot:[-.25,s*.62,0],tilt:.3}));
    h.add(aim(mesh(spike(.36,1.05,{d:.5}),P,{seed:9}),[s*.12,.36,.72],[s*.62,.42,-.72]));for(let i=0;i<4;i++)h.add(horn([s*(.36+.14*i),.42-.13*i,-.25-.08*i],[s*(.35+.22*i),.75-.24*i,-.6],1.15-.17*i,.15-.015*i,P,{curl:[s*.12,.3,-.1],seed:i}));
    h.add(horn([s*.24,-.1,.98],[s*.1,-1,.1],.85,.13,C.ivory,{curl:[0,0,-.35]}));for(let i=0;i<5;i++)h.add(horn([s*(.36+.05*i),-.12,.64-.19*i],[s*.12,-1,.05],.3-.02*i,.055,C.ivory,{curl:[0,0,-.2],rings:3}));for(let i=0;i<5;i++)h.add(horn([s*(.14+.09*i),-.72+.07*i,.82-.17*i],[s*.1,1,.1],.3,.05,C.ivory,{curl:[0,0,0],rings:3}));
    h.add(mesh(poly3(s),'#0c0f08'));}
  h.add(cracks([[[-.1,.5,.25],[.05,.43,.5],[-.04,.33,.76],[.06,.22,.95]]],'#c8ff4a',.035));
  add(place(h,[0,4.85,.5],[.26,-.02,.09],1.55));
  /* bitten tail drips, bell (the cue) hangs in the eye of the loop */
  add(cracks([[[-.42,3.75,1.7],[-.44,3.3,1.68],[-.42,2.85,1.65]],[[.42,3.7,1.7],[.44,3.2,1.68]]],'#c8ff4a',.06));
  add(chain([[0,3.95,.55],[-.3,2.95,.2]],.1,'#7a6a48'),place(bell(.9,'#a87f38'),[-.32,2.66,.2],[.08,0,.12]),mesh(gem(.11,1.4),'#d6ff7a',{kind:'glow',at:[-.32,2.1,.2]}));
  /* ground, worn into a circle, shed scales and bones of earlier rounds */
  body.position.y=.42;add(place(ground(1.75,'#4b4a40'),[0,-.42,0]));for(let i=0;i<20;i++){const a=r()*6.283,q=.9+r()*.75;add(aim(mesh(spike(.2,.35,{d:.3}),i%2?S:P,{seed:i}),[Math.cos(a)*q,-.37,Math.sin(a)*q*.8],[r()-.5,.3,r()-.5]));}
  add(place(skull(.5),[-.85,-.2,1.0],[-.1,-.4,.25]),place(skull(.42),[.95,-.24,1.05],[0,.5,-.4]),motes(18,.6,1.9,.4,5.4,accent,{size:.05}));
  return {root,az:.2,el:-.06};}
function poly3(s){const g=mesh(rock(.05,2),'#0c0f08').geometry.clone();g.translate(s*.13,.05,1.1);return g;}
