/* Excuse Fox: seven reasons, each one a blade. */
import {THREE,C,rng,loft,box,ring,rock,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,claw,motes,ground,poly,hull,fur} from '../bosskit.js';
import {chain,flame} from './_small1.js';
export const accent='#ff7a1f';
export function build(){const root=group(),r=rng(7),add=(...m)=>root.add(...m),F='#a34a22',F2='#743019',W='#dccfae',K='#2c1d1c',G=C.brass,S='#b9c3cc';
  add(ground(1.7,'#46403f'));
  /* seven tails, each with its own blade */
  const B=[[[0,0],[.16,.25],[.12,.9],[0,1.3],[-.12,.9],[-.16,.25]],[[0,0],[.2,.2],[.34,.7],[.2,1.35],[.12,.75],[-.08,.3]],[[0,0],[.14,.2],[.14,.45],[.3,.5],[.14,.62],[0,1.3],[-.14,.62],[-.3,.5],[-.14,.45],[-.14,.2]]];
  for(let i=0;i<7;i++){const u=i/6*2-1,a=u*.98,L=3.0-Math.abs(u)*.55+(i%2)*.28,x=Math.sin(a)*L*.86,y=1.7+Math.cos(a)*L*1.05,z=-.75+Math.abs(u)*.35,bx=u*.35,sw=(i%2?1:-1)*.22,P=[[bx*.4,1.45,-.95,.14],[bx+x*.22+sw,1.7+(y-1.7)*.25,-1.25,.27],[x*.55+sw*.6,1.7+(y-1.7)*.52,-1.2,.38],[x*.86-sw*.4,1.7+(y-1.7)*.78,-.95,.33],[x,y,z,.13]];
    add(mesh(tube(P,{n:7,jag:.09,seed:i}),i%2?'#b9572a':F2,{seed:i,jit:.14}));
    add(mesh(tube([[...P[3].slice(0,3).map((v,m)=>v*.8+P[2][m]*.2),.36],[...P[3].slice(0,3).map((v,m)=>v*.55+P[4][m]*.45),.33],[x,y,z,.16]],{n:7,jag:.1,seed:i}),i%2?W:'#c9b78f',{seed:i}));
    for(let k=1;k<4;k++)for(let j=0;j<4;j++){const p=P[k],q=P[k+1],d=[0,1,2].map(m=>q[m]-p[m]),an=j*1.57+k*.7;add(aim(mesh(spike(.3,.62,{d:.35}),k===3?(j%2?W:'#c2b08a'):(j+k)%2?F:'#c8642c',{seed:j+k*4}),[p[0]+Math.cos(an)*p[3]*.6,p[1],p[2]+Math.sin(an)*p[3]*.6],[d[0]+Math.cos(an)*.3,d[1]+.1,d[2]+Math.sin(an)*.4]));}
    const d=[x-P[3][0],y-P[3][1],z-P[3][2]+.1],b=group(mesh(plate(B[i%3].map(p=>[p[0]*(u<0?-1:1),p[1]]),.09,{bevel:.035}),S,{kind:'metal',seed:i}),mesh(tube([[0,-.12,0,.12],[0,.08,0,.14]],{n:6}),G,{kind:'metal'}),mesh(poly([[-.02,.2],[.02,.2],[0,.95]],.056),accent,{kind:'glow'}),mesh(gem(.07,1.3),accent,{kind:'glow',at:[0,.0,.13]}));const ax=new THREE.Vector3(...d).normalize(),zz=new THREE.Vector3(0,0,1).addScaledVector(ax,-ax.z).normalize(),xx=new THREE.Vector3().crossVectors(ax,zz);b.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx,ax,zz));b.position.set(x,y,z);b.scale.setScalar(.92);add(b);}
  /* stalking body, chest low to the ground, haunches high */
  add(mesh(hull([{z:-1.25,y:1.5,h:[[0,.3],[.25,.2],[.32,-.1],[.2,-.35],[0,-.4]]},{z:-.8,y:1.5,h:[[0,.52],[.45,.35],[.58,-.05],[.35,-.5],[0,-.55]]},{z:-.1,y:1.4,h:[[0,.42],[.38,.28],[.48,-.1],[.3,-.4],[0,-.42]]},{z:.5,y:1.45,h:[[0,.62],[.5,.42],[.66,-.05],[.42,-.55],[0,-.62]]},{z:.95,y:1.55,h:[[0,.5],[.4,.35],[.5,0],[.34,-.45],[0,-.55]]}],{jag:.06,seed:3}),F,{seed:3,jit:.14}));
  for(const s of [-1,1]){/* front */add(limb([[s*.5,1.55,.6,.36],[s*.85,.95,.55,.24],[s*.72,.42,1.0,.15],[s*.74,.16,1.15,.17]],F,{seed:4}));add(limb([[s*.77,.62,.85,.18],[s*.72,.36,1.03,.175],[s*.74,.16,1.15,.19]],K,{seed:4}));
    /* back */add(limb([[s*.42,1.55,-.85,.42],[s*.95,1.05,-.55,.27],[s*.88,.62,-1.0,.15],[s*.95,.15,-.7,.14]],F2,{seed:5}));
    for(const [x,z] of [[.74,1.2],[.95,-.65]])for(let k=-1;k<2;k++)add(limb([[s*(x+k*.09),.13,z,.09],[s*(x+k*.15),.11,z+.24,.075]],K,{n:5}),horn([s*(x+k*.15),.12,z+.24],[k*.25*s,.15,1],.32,.06,W,{curl:[0,-.6,0],rings:3}));
    for(let i=0;i<4;i++)add(aim(mesh(spike(.32,.62,{d:.35}),i%2?F2:'#c8642c',{seed:i}),[s*(.55+i*.06),1.75-i*.22,.45-i*.08],[s*.5,-.6,-.8]));for(let i=0;i<3;i++)add(aim(mesh(spike(.3,.55,{d:.35}),F,{seed:i}),[s*.62,1.6-i*.18,-.9],[s*.5,-.5,-.7]));}
  for(let i=0;i<9;i++)add(aim(mesh(spike(.26,.6+(i%2)*.2,{d:.35}),i%2?K:F2,{seed:i}),[(i%2?-1:1)*.07,1.98-Math.abs(i-1)*.02,.75-i*.22],[(i%2?-1:1)*.15,1,-.75]));
  /* white ruff */
  for(let R=0;R<3;R++)for(let i=0;i<9;i++){const a=(i/8-.5)*3.6;add(aim(mesh(spike(.32,.72-R*.05,{d:.35}),R===2?'#c8642c':i%2?W:'#c2b08a',{seed:i+R*9}),[Math.sin(a)*(.36+R*.08),1.75-R*.0-Math.cos(a)*.18,.95+Math.cos(a)*.18-R*.18],[Math.sin(a)*.8,-Math.cos(a)*.8-.1+R*.1,.5*Math.cos(a)-.1]));}
  /* head: long narrow muzzle, lips drawn back */
  const h=group();h.add(mesh(hull([{z:-.5,h:[[0,.3],[.3,.24],[.42,-.02],[.25,-.25],[0,-.28]]},{z:-.05,h:[[0,.48],[.42,.32],[.62,-.04],[.38,-.28],[0,-.3]]},{z:.32,h:[[0,.36],[.26,.24],[.42,-.02],[.3,-.24],[0,-.22]]},{z:.62,h:[[0,.14],[.12,.1],[.2,-.06],[.17,-.2],[0,-.18]]},{z:1.12,h:[[0,.05],[.07,.03],[.12,-.07],[.1,-.16],[0,-.14]]}],{jag:.04,seed:6}),F,{seed:6,jit:.12}),mesh(rock(.1,3,.1),K,{at:[0,.02,1.15],scale:[1.1,.8,.8]}));
  h.add(place(group(mesh(hull([{z:-.1,h:[[0,.02],[.28,.05],[.34,-.04],[.2,-.15],[0,-.17]]},{z:.5,h:[[0,.0],[.12,.03],[.17,-.03],[.1,-.13],[0,-.15]]},{z:.98,h:[[0,.02],[.05,.04],[.08,-.02],[.05,-.09],[0,-.1]]}],{seed:7}),W,{seed:7}),mesh(tube([[0,.05,.1,.12],[0,.08,.6,.09],[0,.12,.95,0]],{n:5,flat:.5}),'#a83a3a')),[0,-.26,.02],[.5,0,0]));
  for(const s of [-1,1]){h.add(glare([s*.23,.13,.49],.36,s,'#ffd23a',{rot:[-.45,s*.62,0],tilt:.5}),mesh(tube([[s*.05,.13,.66,.04],[s*.24,.29,.5,.08],[s*.5,.42,.2,.07],[s*.7,.52,-.1,0]],{n:4}),K));
    h.add(mesh(plate([[-.24,0],[-.12,.55],[.12,1.12],[.24,.5],[.26,0]].map(p=>[p[0]*s,p[1]]),.12,{bevel:.04}),F,{at:[s*.33,.28,-.18],rot:[-.25,s*.3,s*-.32]}),mesh(plate([[-.13,.05],[-.05,.5],[.1,.88],[.15,.45],[.15,.05]].map(p=>[p[0]*s,p[1]]),.06),K,{at:[s*.33,.28,-.1],rot:[-.25,s*.3,s*-.32]}));
    for(let i=0;i<4;i++)h.add(aim(mesh(spike(.26,.6-i*.05,{d:.3}),i%2?W:'#c2b08a',{seed:i}),[s*.45,-.02-i*.09,.05-i*.03],[s*1,-.25-i*.3,-.35]));
    for(let i=0;i<5;i++){const z=1.05-i*.13,x=.1+i*.03;h.add(aim(mesh(tube([[0,0,0,.035],[0,i===0?.3:.15,0,0]],{n:4}),C.bone),[s*x,-.15,z],[0,-1,.1]),aim(mesh(tube([[0,0,0,.03],[0,i===0?.24:.12,0,0]],{n:4}),C.bone),[s*(x-.03),-.28-(z)*.47,z*.88],[0,1,.2]));}
    h.add(mesh(poly([[0,0],[.1,.25],[.2,-.02],[.12,-.12]].map(p=>[p[0]*s,p[1]])),W,{at:[s*.2,-.08,.62],rot:[-.2,s*1.1,0]}));}
  /* innocent mask, pushed aside */
  const m=group(mesh(plate([[0,-.42],[.24,-.2],[.32,.12],[.4,.5],[.15,.3],[-.15,.3],[-.4,.5],[-.32,.12],[-.24,-.2]],.08,{bevel:.025}),'#e8dcc0',{seed:3}),mesh(poly([[-.22,.06],[-.13,.12],[-.05,.04],[-.13,.0]],.05),K),mesh(poly([[.22,.06],[.13,.12],[.05,.04],[.13,.0]],.05),K),mesh(tube([[-.15,-.13,.05,0],[-.06,-.2,.06,.018],[.06,-.2,.06,.018],[.15,-.13,.05,0]],{n:3}),'#a8322a'),mesh(poly([[0,.28],[.05,.16],[0,.1],[-.05,.16]],.05),'#a8322a'),mesh(tube([[.2,.2,.05,.014],[.1,.0,.055,.018],[.16,-.2,.05,0]],{n:3}),K));h.add(place(m,[0,0,0],[0,0,0],.001));m.scale.setScalar(1.05);m.position.set(.98,1.5,.72);m.rotation.set(-.15,.85,-.22);add(m);
  add(place(h,[0,2.12,1.28],[.12,-.1,.05],1.35));
  /* collar of broken promises, foxfire */
  add(chain([-.5,1.62,1.15],[.5,1.62,1.15],9,.35,G,{s:.08,t:.028}));
  for(const [x,y,z,l] of [[-1.35,.35,.7,.55],[1.45,.25,.35,.6],[-1.3,1.6,-.2,.42]])add(flame([x,y,z],l,.2,accent,'#ffe9b0'));
  for(let i=0;i<8;i++)add(place(mesh(rock(.13+r()*.1,i,.25),'#5a5150',{seed:i}),[Math.cos(i*.8)*1.35,.05,Math.sin(i*.8)*1.1]));
  add(motes(18,.8,1.7,.4,5.2,accent,{size:.045}));
  return {root,az:.42,el:-.04,exposure:1.25};}
