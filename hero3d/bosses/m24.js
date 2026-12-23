/* The Shiny Object Magpie: a hoarder king of a bird rearing over its loot, wings thrown up like a fan of stolen blades */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,ground,cracks,hull,fur} from '../bosskit.js';
import {sm,chain,skull,sword,hourglass} from './_small3.js';
export const accent='#ffb52e';
export function build(){const K='#4d6596',K2='#34466e',T='#338494',V='#6d59a3',W='#d9d0bb',W2='#aaa28f',G=C.gold,G2='#a87a30',M={kind:'metal'},root=group(),r=rng(4),add=(...m)=>root.add(...m);
  const plum=(x,y,z,q)=>q>.82?T:q>.7?V:q<.25?K2:null,F=[K,T,K,V,K2];
  /* deep-chested body in a coat of overlapping feathers */
  add(fur(loft([{y:1.35,rx:.55,rz:.6,z:-.25},{y:1.8,rx:1.0,rz:.95,z:-.1},{y:2.5,rx:1.28,rz:1.12,z:.05},{y:3.2,rx:1.25,rz:1.0,z:.05},{y:3.8,rx:.85,rz:.8,z:.15}],{n:10,jag:.05,seed:2}),K,plum,{seed:2}));
  for(let L=0;L<4;L++)for(let i=0;i<11;i++){const a=(i/10-.5)*4.4,q=[1.15,1.24,1.14,.95][L],y=3.45-L*.45,mid=Math.abs(a)<1.0;add(aim(mesh(spike(.5,.85,{d:.3}),mid?(i+L)%2?W:W2:F[(i+L*2)%5],{seed:L*11+i,kind:mid?'matte':'metal'}),[Math.sin(a)*q,y,.05+Math.cos(a)*q*.86],[Math.sin(a)*.4,-1,Math.cos(a)*.42]));}
  /* wings: arm up and out, long feathers fanned to the sky, every third one a stolen blade */
  for(const s of [-1,1]){add(fur(tube(sm([[s*.85,3.4,-.2,.5],[s*1.55,3.75,-.45,.4],[s*1.75,4.6,-.6,.3],[s*1.45,5.2,-.6,.2]],9),{n:7,jag:.07,seed:5}),K,plum,{seed:5}));
    for(let i=0;i<10;i++){const u=i/9,x=s*(1.38+.42*Math.sin(u*2.2)),y=5.2-u*1.75,d=[s*(-.12+u*.62),1.15-u*.62,-.05],l=2.35-u*.95+(i%2)*.2;if(i%3===1){const b=sword(l*1.02,.27,{metal:i===4?'#e0b04a':C.steel,trim:G2});b.scale.y=-1;add(group(aim(b,[x,y,-.5],d)));}else add(aim(mesh(spike(.52,l,{d:.16,bend:.12}),F[i%5],{seed:i+20,kind:'metal'}),[x,y,-.62-.02*i],d));}
    for(let i=0;i<8;i++){const u=i/7;add(aim(mesh(spike(.44,1.0-.2*u,{d:.25}),i%2?W:W2,{seed:i+40}),[s*(1.36+.35*Math.sin(u*2.4)),5.0-u*1.45,-.32],[s*(.02+u*.6),1-u*.55,.22]));}
    for(let i=0;i<7;i++)add(aim(mesh(spike(.46,1.75-.12*i,{d:.18}),F[(i+1)%5],{seed:i+60,kind:'metal'}),[s*(1.62-.1*i),3.55-.12*i,-.4+.06*i],[s*(.32-.03*i),-1,-.05]));
    add(horn([s*1.45,5.2,-.45],[-s*.3,.6,.9],.55,.13,G,{...M,curl:[0,-.5,.2]}),mesh(ring(.4,.075,{n:9}),G,{...M,at:[s*1.7,4.25,-.55],rot:[1.5,s*.2,0]}));
    for(let i=0;i<3;i++)add(aim(mesh(spike(.36,.7-.1*i,{d:.45}),i%2?G2:G,{...M,seed:i}),[s*(.95+.18*i),3.75-.1*i,.15],[s*(.5+.3*i),.9-.2*i,.3]));}
  /* tail behind the hoard */
  for(let i=0;i<7;i++)add(aim(mesh(spike(.44,2.3,{d:.15}),F[i%5],{...M,seed:i+80}),[(i-3)*.16,1.7,-.7],[(i-3)*.2,-.75,-.7]));
  /* one leg planted on a skull, the other clutches the newest shiny thing */
  add(fur(tube(sm([[.6,1.9,.1,.55],[.85,1.35,.35,.36],[.78,.9,.35,.18]],6),{n:7,jag:.07}),K,plum),limb([[.78,1.1,.36,.17],[.78,.78,.45,.19]],'#8d7448'));
  for(const a of [-.75,-.1,.55,3.1]){const x=.78+Math.sin(a)*.44,z=.5+Math.cos(a)*.5;add(limb([[.78,.8,.46,.16],[(.78+x)/2,.93,(z+.46)/2,.14],[x,.72,z,.11]],'#8d7448',{seed:8}),horn([x,.74,z],[Math.sin(a),-.1,Math.cos(a)],.48,.12,'#2a2630',{curl:[0,-.7,0],rings:3}));}
  add(fur(tube(sm([[-.6,1.95,.2,.55],[-1.0,1.6,.8,.36],[-.88,1.42,1.2,.19]],6),{n:7,jag:.07}),K,plum),claw([-.88,1.38,1.2],[.08,.8,.5],.85,'#8d7448','#2a2630',{n:4,side:-1,curl:.75}));
  add(mesh(gem(.36,1.25),'#ffcf4a',{kind:'glow',at:[-.8,2.2,1.72],rot:[.1,.4,.15]}),mesh(gem(.17,1.4),'#fff6d0',{kind:'glow',at:[-.8,2.22,2.02]}));
  /* neck ruff */
  for(let i=0;i<17;i++){const a=i/17*6.283;add(aim(mesh(spike(.55,1.15,{d:.35}),i%3===0?T:i%2?K:V,{...M,seed:i+70}),[Math.sin(a)*.62,3.75,.4+Math.cos(a)*.5],[Math.sin(a),-.25+(i%2)*.25,Math.cos(a)*.8]));}
  /* head */
  const h=group();h.add(fur(hull([{z:-.9,h:[[0,.72],[.58,.5],[.7,0],[.4,-.5],[0,-.55]]},{z:-.2,h:[[0,.98],[.74,.7],[.96,.05],[.55,-.52],[0,-.6]]},{z:.45,h:[[0,.8],[.6,.58],[.8,.05],[.45,-.35],[0,-.4]]},{z:.85,h:[[0,.45],[.36,.32],[.46,0],[.28,-.2],[0,-.2]]}],{jag:.04,seed:3}),K,plum,{seed:3}));
  const BK='#565c70',BK2='#3c4154';h.add(fur(hull([{z:.5,h:[[0,.5],[.4,.3],[.52,-.05],[.3,-.12],[0,-.1]]},{z:1.05,h:[[0,.48],[.27,.24],[.36,-.1],[.22,-.17],[0,-.14]]},{z:1.55,h:[[0,.27],[.17,.08],[.22,-.2],[.12,-.26],[0,-.22]]},{z:1.88,h:[[0,-.08],[.09,-.2],[.1,-.42],[.05,-.48],[0,-.48]]},{z:1.92,h:[[0,-.5],[.02,-.6],[.03,-.74],[.01,-.84],[0,-.86]]}],{seed:4}),BK,(x,y,z,q)=>z>1.6||q<.3?BK2:q>.8?'#747b90':null,{...M,seed:4}));
  h.add(place(mesh(hull([{z:.1,h:[[0,.02],[.45,.05],[.44,-.12],[.24,-.24],[0,-.27]]},{z:.8,h:[[0,0],[.28,.05],[.27,-.1],[.13,-.2],[0,-.23]]},{z:1.45,h:[[0,.02],[.05,.04],[.05,-.02],[.02,-.06],[0,-.08]]}],{seed:5}),BK2,{...M,seed:5}),[0,-.24,.1],[.58,0,0]));
  h.add(mesh(hull([{z:.3,h:[[0,-.05],[.4,-.06],[.36,-.4],[0,-.5]]},{z:.85,h:[[0,-.1],[.25,-.12],[.2,-.42],[0,-.5]]}],{seed:6}),'#7a1f22'),limb([[0,-.42,.5,.17],[0,-.52,1.0,.13],[.03,-.48,1.35,.08],[.06,-.36,1.55,0]],'#c0453a',{seed:6}));
  for(const s of [-1,1]){h.add(glare([s*.55,.26,.83],.66,s,'#ffc93a',{rot:[-.12,s*.55,0],tilt:.42,h:.36}));
    h.add(aim(mesh(spike(.36,1.2,{d:.45}),G,{...M,seed:9}),[s*.12,.42,1.0],[s*.78,.62,-.55]));for(let i=0;i<3;i++)h.add(aim(mesh(spike(.4,1.1-.15*i,{d:.3}),[T,K,V][i],{...M,seed:80+i}),[s*(.62+.1*i),.55-.25*i,.1-.12*i],[s*.5,.6-.3*i,-.8]));
    for(let i=0;i<6;i++){h.add(horn([s*(.38-.035*i),-.1-.02*i,.72+.17*i],[s*.1,-1,.1],.24-.015*i,.055,C.ivory,{curl:[0,0,-.2],rings:2,n:4,seed:i}));if(i<5)h.add(horn([s*(.34-.05*i),-.38-.11*i,.42+.19*i],[s*.12,1,.2],.2,.05,C.ivory,{curl:[0,0,0],rings:2,n:4,seed:i}));}}
  h.add(cracks([[[-.28,.32,1.0],[-.2,.22,1.2],[-.24,.1,1.36]]],'#ffcf4a',.035),mesh(ring(.1,.03,{n:7}),G,{...M,at:[.27,-.06,1.35],rot:[0,1.2,0]}));
  /* two crowns, one jammed over the other */
  const cr=(R,H,c,n)=>{const g=group(mesh(loft([{y:-.12,rx:R,rz:R},{y:.12,rx:R*1.06,rz:R*1.06}],{n:n*2,cap:false}),c,M),mesh(ring(R*1.03,.05,{n:n*2}),c,{...M,at:[0,-.12,0],rot:[1.57,0,0]}));for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*R,z=Math.sin(a)*R;g.add(aim(mesh(spike(R*.52,H*(i%2?.75:1.1),{d:.4}),c,{...M,seed:i}),[x,.05,z],[x*.3,1,z*.3]),mesh(gem(.085,1.3),i%2?'#ff4a3a':'#ffe08a',{kind:'glow',at:[x*1.1,0,z*1.1]}));}return g;};
  h.add(place(cr(.66,.85,G,9),[.04,.92,-.15],[-.12,.3,-.12]),place(cr(.36,.55,'#b9c2c8',7),[.22,1.32,-.2],[-.1,0,-.35]));
  add(place(h,[0,4.2,.8],[.2,-.12,.07],1.12));
  /* stolen necklaces and a breastplate of coins */
  add(chain([[-1.05,3.3,.75],[-.6,2.75,1.2],[0,2.5,1.32],[.6,2.75,1.2],[1.05,3.3,.75]],.13,G),chain([[-.95,3.0,.85],[-.45,2.3,1.25],[.15,2.05,1.32],[.7,2.4,1.2],[1.1,3.0,.7]],.09,C.steel));
  for(let i=0;i<11;i++){const u=i/10*2-1,x=u*.85,y=2.42+u*u*.5,z=1.36-u*u*.42;add(mesh(loft([{y:-.03,rx:.17,rz:.17},{y:.03,rx:.17,rz:.17}],{n:8}),i%3?G:G2,{...M,at:[x,y-.2,z],rot:[1.45,0,u*.3],seed:i}));}
  add(mesh(gem(.17,1.4),'#ff4a3a',{kind:'glow',at:[.15,1.86,1.4]}),mesh(ring(.22,.05,{n:8}),G,{...M,at:[.15,1.86,1.36],scale:[1,1.35,1]}));
  /* the hoard: a slope of gold with the previous owners in it */
  add(ground(2.05,'#51485a'),mesh(loft([{y:0,rx:1.75,rz:1.4},{y:.3,rx:1.45,rz:1.15},{y:.6,rx:1.0,rz:.8,x:.15},{y:.76,rx:.45,rz:.4,x:.4}],{n:11,jag:.08,seed:9}),'#8a6428',{...M,seed:9}));
  for(let i=0;i<120;i++){const a=r()*6.283,q=Math.sqrt(r()),y=.72*Math.pow(1-q,.8)+.06;add(mesh(loft([{y:-.025,rx:.13,rz:.13},{y:.025,rx:.13,rz:.13}],{n:6}),i%6===0?C.steel:i%3?G:'#c98f35',{...M,seed:i,at:[Math.cos(a)*q*1.72+(1-q)*.3,y,Math.sin(a)*q*1.4],rot:[(r()-.5)*1.1+.35,r(),(r()-.5)*1.1]}));}
  const cup=(c)=>group(mesh(loft([{y:0,rx:.2,rz:.2},{y:.05,rx:.17,rz:.17},{y:.1,rx:.05,rz:.05},{y:.28,rx:.06,rz:.06},{y:.36,rx:.2,rz:.2},{y:.62,rx:.25,rz:.25}],{n:8}),c,M),mesh(gem(.06,1.2),'#ff4a3a',{kind:'glow',at:[0,.48,.24]}));
  add(place(skull(.62,C.bone,'#ffc93a'),[-.35,.58,1.0],[-.05,-.15,.12]),place(skull(.5),[-1.3,.28,.75],[0,-.4,-.3]),place(cup(G),[1.35,.2,.85],[.2,0,-.45]),place(cup(C.steel),[-.95,.2,1.1],[1.2,.3,.5]),place(cr(.27,.36,G,7),[.55,.3,1.25],[.35,0,.25]),place(hourglass(.6,G2,'#ffcf4a'),[1.55,.42,.2],[.1,0,-.3]));
  add(place(sword(1.35,.22,{trim:G}),[-1.55,1.35,.3],[.1,.3,-.22]),place(sword(1.2,.2,{metal:'#c7a660',trim:C.steel}),[1.5,1.25,-.25],[-.1,-.3,.25]));
  add(motes(18,1.2,2,.5,6.4,'#ffc23a',{size:.05}));
  return {root,az:.3,el:-.05};}
