/* The Busy Bee: a clockwork hornet with six arms, all of them doing something, none of it ever done. */
import {THREE,C,rng,loft,geo,rock,ring,gem,box,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,claw,motes,cracks,hull,poly,oval,fur} from '../bosskit.js';
import {crag,chain,skin,grip,fissures} from './_big1.js';
import {drip} from './_mayjun.js';
import {gear,cell,spline,orient,frames,V} from './_julaug.js';
export const accent='#5fe3d0';
const A=accent,HOT='#d8fff6',B1='#34477c',B2='#27335c',B3='#5168a6',BR='#c8963c',BR2='#94672a',BR3='#e6bd62',HO='#ffae2b',HO2='#f07f14',PA='#ecdfbf',PA2='#d3c199',WD='#7a5232',FU='#d99430',FU2='#a8641e',BN='#ecd9a8',DK='#171c33';
const chit=(x,y,z,q)=>q>.78?B3:q<.25?B2:null,shell=(g,o={})=>fur(g,B1,chit,{jit:.12,grad:.3,...o});
/* sheet of paper with ticked boxes and a stamp mark (marks only, no words) */
function sheetOf(w,h,{mark=0,seed=1}={}){const r=rng(seed),g=group(mesh(plate([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2-.1],[w/2-.1,h/2],[-w/2,h/2]],.03),seed%2?PA:PA2,{seed,jit:.06}));for(let i=0;i<4;i++){const y=h*(.32-.2*i);g.add(mesh(box(w*.13,w*.13,.02),B2,{at:[-w*.33,y,.02]}),mesh(box(w*(.35+.2*r()),h*.04,.02),'#8a7a62',{at:[w*.08,y,.02]}));}
  if(mark)g.add(place(group(mesh(ring(w*.24,w*.05,{n:10,m:3}),A,{kind:'glow'}),mesh(box(w*.3,w*.07,.02),A,{kind:'glow'})),[w*.1,-h*.12,.04],[0,0,.4]));return g;}
function stack(n,w,d,seed){const r=rng(seed),g=group();let y=0;for(let i=0;i<n;i++){const h=.07+.09*r();g.add(mesh(box(w*(.9+.15*r()),h*.92,d*(.9+.15*r())),i%4===2?A:i%2?PA:PA2,{at:[(r()-.5)*.12,y+h/2,(r()-.5)*.12],rot:[0,(r()-.5)*.5,0],seed:i,jit:.08}));y+=h;}g.userData.y=y;return g;}
export function build(){const root=group(),r=rng(7),add=(...m)=>root.add(...m);
  /* ---- abdomen: a hive of brass combs ---- */
  const P=spline([[0,3.75,-.35,.5],[0,3.2,-.75,1.02],[0,2.35,-.7,1.34],[0,1.45,-.3,1.16],[0,.92,.35,.72],[0,.72,.95,.34]],18),F=frames(P,[0,0,1]),pt=(i,a,k=1)=>{const f=F[i];return f.p.clone().addScaledVector(f.B,Math.cos(a)*f.r*k).addScaledVector(f.S,Math.sin(a)*f.r*k);};
  add(mesh(tube(P.filter((p,i)=>i%2===0),{n:9}),DK));
  for(let i=0;i<9;i++){const a=P[i*2],b=P[i*2+2],m=P[i*2+1],br=i%2;add((br?(g,o)=>mesh(g,BR,{kind:'metal',jit:.16,...o}):shell)(tube([[a[0],a[1],a[2],a[3]*.98],[a[0]*.6+m[0]*.4,a[1]*.6+m[1]*.4,a[2]*.6+m[2]*.4,m[3]*1.10],[m[0]*.4+b[0]*.6,m[1]*.4+b[1]*.6,m[2]*.4+b[2]*.6,m[3]*1.10],[b[0],b[1],b[2],b[3]*.98]],{n:11,jag:.02,seed:i}),{seed:i}));
    /* rivets and side spikes */if(i>0&&i<8)for(const s of [-1,1]){const p=pt(i*2+1,s*1.75,1.05),n=p.clone().sub(F[i*2+1].p).normalize();add(horn(p.toArray(),[n.x,n.y-.5,n.z],.55-.03*i,.15,br?B3:BR3,{rings:3,curl:[0,-.4,0],kind:'metal'}));if(br)for(const q of [1.15,1.42])add(mesh(gem(.055,1),BR3,{kind:'metal',at:pt(i*2+1,s*q,1.12).toArray()}));}}
  const hole=new Set(['5,1','7,-1','9,1']);for(let i=3,row=0;i<14;i+=2,row++){const f=F[i],s=F[i+1].p.distanceTo(F[i-1].p)/1.5*1.04;for(let j=-3;j<=3;j++){const off=j+(row%2?.5:0),a=off*s*1.732/(f.r*1.13);if(Math.abs(a)>1.12)continue;const p=pt(i,a,1.05),n=p.clone().sub(f.p),k=hole.has(i+','+j),q=r(),c=cell(s*.99,k?.07:.24+.10*r(),(row+j)%3?BR2:BR,{fill:k?.9:q<.55?.45+.4*r():q<.7?.2:null,honey:r()<.45?HO2:HO,seed:i*7+j});c.rotation.y=.5236;add(orient(group(c),p.toArray(),n.toArray(),f.T.toArray()));if(k)add(drip(pt(i,a,1.24).toArray(),.6+.5*r(),.13,HO,{lean:[0,.12]}));}}
  /* stinger */
  add(mesh(tube([[0,.74,.8,.40],[0,.70,1.02,.42],[0,.68,1.16,.30]],{n:9}),BR,{kind:'metal'}),horn([0,.70,1.1],[0,-.05,1],1.75,.27,'#d7dce6',{curl:[0,-.30,0],rings:6,n:7,kind:'metal'}),drip([0,.16,2.62],.2,.07,A));for(let i=0;i<3;i++)for(const s of [-1,1])add(horn([s*.13,.66-.05*i,1.45+.3*i],[s*1,.1,-.7],.24,.05,BR3,{rings:2,kind:'metal'}));
  /* the key that winds it up */
  const key=group(mesh(tube([[0,-.4,0,.12],[0,.55,0,.1]],{n:7}),BR2,{kind:'metal'}));for(const s of [-1,1])key.add(mesh(ring(.33,.10,{n:9,m:4}),BR,{kind:'metal',at:[s*.36,.95,0],scale:[1,1.2,1]}));key.add(mesh(rock(.2,3),BR3,{kind:'metal',at:[0,.72,0]}));add(orient(key,[1.15,2.55,-.55],[1,.32,.1],[.2,0,1]));
  /* ---- thorax ---- */
  add(shell(crag(1.12,4),{at:[0,4.15,-.12],scale:[1,.98,.95]}));for(const s of [-1,1]){add(shell(crag(.62,6+s),{at:[s*.78,4.62,.02],scale:[1,.8,1],rot:[0,0,-s*.4]}));add(place(mesh(loft([{y:-.1,rx:.62,rz:.62},{y:.12,rx:.5,rz:.5},{y:.27,rx:.2,rz:.2}],{n:8,jag:.04}),BR,{kind:'metal',jit:.15}),[s*.98,4.88,-.02],[0,0,-s*.75]));for(let i=0;i<3;i++)add(horn([s*(.85+.25*i),5.12-.17*i,-.1+.12*i],[s*(.35+.3*i),1,-.1],.6-.08*i,.13,BR3,{rings:3,curl:[-s*.2,0,0],kind:'metal'}));}
  /* open chest with the works */
  add(mesh(oval(1.0,1.15,10),DK,{at:[0,3.86,1.02],rot:[.12,0,0]}),mesh(gem(.2,1),HOT,{kind:'glow',at:[0,3.92,1.08]}),mesh(oval(.62,.66,8),A,{kind:'glow',at:[0,3.92,1.04]}));
  add(place(gear(.40,10,.12,BR3,{hub:A,seed:3}),[-.22,3.70,1.16],[.1,-.1,.2]),place(gear(.29,8,.12,BR,{seed:5}),[.30,3.98,1.14],[.05,.15,0]),place(gear(.21,7,.12,'#b9c0cc',{seed:6}),[.24,3.50,1.14],[.12,.1,.3]));for(let i=0;i<8;i++){const a=i/8*6.283+.2;add(orient(mesh(spike(.26,.36,{d:.6}),i%2?BR:BR2,{kind:'metal',seed:i}),[Math.sin(a)*.6,3.86+Math.cos(a)*.64,.98],[Math.sin(a),Math.cos(a),.5]));}
  /* fur collar of a bee: honey and dark */
  for(let k=0;k<3;k++)for(let i=0;i<17;i++){const a=i/17*6.283+k*.18,R=[1.12,.95,.74][k],d=[Math.sin(a),[-.25,.1,.45][k],Math.cos(a)*.9+.1];add(orient(mesh(spike(.50,1.0-.14*k+.25*r(),{d:.5}),(i+k)%4===0?B2:k%2?FU2:FU,{seed:i+k*20,jit:.16,grad:-.3}),[Math.sin(a)*R*.72,4.78+.17*k,.12+Math.cos(a)*R*.72],d));}
  /* combs growing over the back */
  for(let i=0;i<4;i++){const u=(i%2)*2-1,w=Math.floor(i/2),a=u*1.25+w*.1,e=.15+w*.32,n=[Math.sin(a)*Math.cos(e),Math.sin(e),-.25-.3*w+Math.cos(a)*.1];add(orient(cell(.25,.25+.2*r(),i%3?BR:BR3,{fill:i%3===0?.6:null,seed:i}),[n[0]*1.35,4.75+n[1]*1.1,-.75+n[2]*.3],[n[0],.5+n[1],-.05]));}
  /* ---- wings: old glass in brass ribs, ragged ---- */
  for(const s of [-1,1])for(const [L,T,q] of [[[[.45,4.9,-1.0],[1.15,6.7,-1.35],[1.9,8.1,-1.25],[2.25,8.7,-1.1]],[[.55,4.7,-1.0],[1.95,5.8,-1.3],[2.75,6.9,-1.2],[2.85,7.7,-1.0]],3],[[[.55,4.5,-1.05],[1.9,5.0,-1.4],[2.8,5.4,-1.3],[3.05,5.5,-1.2]],[[.5,4.1,-1.05],[1.6,3.8,-1.35],[2.4,3.5,-1.3],[2.75,3.7,-1.1]],5]]){const m=x=>x.map(p=>[p[0]*s,p[1]+(s>0?0:.12*(p[1]-4.8)),p[2]]),a=m(L),b=m(T),mid=a.map((p,i)=>p.map((e,j)=>(e+b[i][j])/2));
    add(skin(a.map(p=>[...p,0]),b.map(p=>[...p,0]),'#86b9c0',{seed:q+s,nx:6,ny:9,scallop:.16,holes:q===3?6:3,jit:.2,grad:-.35,sag:[0,0,-.12]}));add(mesh(tube(spline(a.map((p,i)=>[...p,.11-.022*i]),8),{n:5}),BR,{kind:'metal'}),mesh(tube(spline(b.map((p,i)=>[...p,.06-.013*i]),8),{n:4}),BR2,{kind:'metal'}));
    const A1=spline(a.map(p=>[...p,.05]),10),B1_=spline(b.map(p=>[...p,.05]),10),M=spline(mid.map((p,i)=>[p[0],p[1],p[2]+.0,.05-.01*i]),10).slice(0,9);add(mesh(tube(M,{n:4}),BR2,{kind:'metal'}));for(const i of [2,4,6,8]){add(mesh(tube([[...A1[i].slice(0,3),.03],[M[i][0],M[i][1],M[i][2],.03]],{n:3}),BR2,{kind:'metal'}));if(i<8)add(mesh(tube([[M[i][0],M[i][1],M[i][2],.03],[...B1_[i-1].slice(0,3),.03]],{n:3}),BR2,{kind:'metal'}));}
    if(q===3)add(cracks([[A1[7],M[7],M[5]].map(p=>[p[0],p[1],p[2]+.05])],A,.03));}
  /* ---- arms ---- */
  const arm=(p,sd,k=1)=>{const [a,b,c]=p;add(shell(tube([[...a,.27*k],[(a[0]+b[0])/2,(a[1]+b[1])/2+.04,(a[2]+b[2])/2,.25*k],[...b,.17*k]],{n:7,jag:.05,seed:sd}),{seed:sd}),shell(tube([[...b,.17*k],[b[0]*.65+c[0]*.35,b[1]*.65+c[1]*.35,b[2]*.65+c[2]*.35,.26*k],[...c,.14*k]],{n:7,jag:.05,seed:sd+1}),{seed:sd+1}));add(place(gear(.27*k,8,.16,BR,{seed:sd,hub:A}),[b[0],b[1],b[2]+.15],[0,(b[0]>0?.3:-.3),sd]));const d=V(c).sub(V(b)),o=Math.sign(b[0]);for(let i=0;i<3;i++){const u=.25+.22*i;add(horn([b[0]+d.x*u+o*.12,b[1]+d.y*u,b[2]+d.z*u],[o,.15-d.y*.3,-.25],.38-.06*i,.08,BR3,{rings:2,kind:'metal'}));}add(place(mesh(tube([[0,-.09,0,.19*k],[0,.09,0,.18*k]],{n:7}),BR,{kind:'metal'}),c,null));root.children[root.children.length-1].quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());};
  /* 1 hammer, raised */
  arm([[.85,4.55,.3],[1.85,4.85,.6],[1.95,5.95,1.0]],3);const ham=group(mesh(tube([[0,-.75,0,.075],[0,1.15,0,.085]],{n:6}),WD),mesh(box(.5,.52,.5,{top:.95}),'#8d96a8',{kind:'metal',at:[0,1.25,0],jit:.16}),mesh(loft([{y:0,rx:.28,rz:.28},{y:.16,rx:.36,rz:.36},{y:.36,rx:.36,rz:.36},{y:.42,rx:.3,rz:.3}],{n:8}),'#b9c0cc',{kind:'metal',at:[-.2,1.25,0],rot:[0,0,1.57]}),mesh(spike(.42,.8,{d:.8}),'#b9c0cc',{kind:'metal',at:[.2,1.25,0],rot:[0,0,-1.57]}),mesh(ring(.3,.05,{n:8,m:3}),BR,{kind:'metal',at:[0,.97,0],rot:[1.57,0,0]}),place(grip(.62,B1,BR3,{seed:4}),[0,0,0]));add(place(ham,[1.95,6.12,1.12],[.22,-.25,-.12],1.05));
  /* 2 stamp coming down, 3 the paper it never finishes */
  arm([[-.85,4.55,.3],[-2.12,5.12,.75],[-1.92,4.18,1.95]],5);arm([[-.85,3.95,.4],[-1.95,3.35,.6],[-1.75,3.02,1.45]],7,.92);
  const desk=group(place(mesh(box(1.12,.07,1.35),WD),[0,-.04,0]),place(sheetOf(.98,1.2,{mark:1,seed:3}),[0,.03,0],[-1.57,0,0]),place(sheetOf(.98,1.2,{seed:2}),[.05,.0,.05],[-1.57,0,.12]),mesh(box(.5,.1,.14),BR,{kind:'metal',at:[0,.05,-.62]}));
  const st=group(mesh(box(.56,.13,.42),'#1e6f68',{at:[0,.07,0]}),mesh(box(.6,.16,.46,{top:.8}),BR,{kind:'metal',at:[0,.21,0]}),mesh(tube([[0,.25,0,.11],[0,.5,0,.09],[0,.8,0,.13],[0,.98,0,.2],[0,1.12,0,.12]],{n:8}),'#8c3f2c'),place(grip(.52,B1,BR3,{seed:6}),[0,.6,0],[0,.5,0]));st.position.set(-.18,.16,.02);st.rotation.set(-.1,0,.16);desk.add(st);
  add(orient(desk,[-1.72,3.45,1.72],[.02,.72,.7],[.1,-.7,.72]),claw([-1.75,3.02,1.4],[.05,.25,1],.62,B1,BR3,{side:1,curl:.7}));
  /* 4 stirring, 5 the bucket of honey */
  arm([[.85,3.95,.4],[2.05,4.05,.75],[1.78,3.62,1.62]],9,.92);arm([[.6,3.4,.3],[1.95,2.55,.4],[1.85,1.55,1.05]],11,.92);
  const bk=group(mesh(loft([{y:0,rx:.42,rz:.42},{y:.75,rx:.6,rz:.6}],{n:11,cap:false}),WD,{jit:.22}),mesh(oval(.84,.84,10),'#4a2f1c',{rot:[1.57,0,0]}),mesh(oval(1.13,1.13,11),HO,{kind:'glow',at:[0,.62,0],rot:[-1.57,0,0]}));for(const [y,q] of [[.15,.47],[.6,.60]])bk.add(mesh(new THREE.CylinderGeometry(q,q-.02,.1,11,1,true),BR,{kind:'metal',at:[0,y,0]}));bk.add(mesh(ring(.6,.035,{n:9,m:3,arc:3.14}),BR2,{kind:'metal',at:[0,.72,0],rot:[-.95,0,0]}));for(const [a,l] of [[.3,.7],[-.4,.45],[.9,.4]])bk.add(drip([Math.sin(a)*.62,.74,Math.cos(a)*.62],l,.11,HO));
  bk.add(place(group(mesh(tube([[0,-.1,0,.05],[0,2.0,0,.06]],{n:6}),'#a5794a'),mesh(rock(.09,2),BR,{kind:'metal',at:[0,2.02,0]}),place(grip(.52,B1,BR3,{seed:8}),[0,1.42,0],[0,-.4,0])),[.05,.45,0],[-.02,0,-.05]));add(place(bk,[1.75,1.72,1.72],[.24,0,-.06]),claw([1.85,1.42,1.12],[-.1,.3,1],.7,B1,BR3,{side:-1,curl:.55}));
  /* 6 claws reaching out */
  arm([[-.6,3.4,.3],[-1.85,2.45,.7],[-1.7,1.75,1.75]],13);add(claw([-1.7,1.75,1.75],[-.05,-.15,1],1.0,B1,BR3,{side:1,curl:.75}));
  /* ---- head ---- */
  const h=group();h.add(shell(hull([{z:-.55,h:[[0,.5],[.35,.42],[.5,.05],[.3,-.35],[0,-.4]]},{z:0,h:[[0,.72],[.45,.6],[.66,.12],[.42,-.46],[0,-.5]]},{z:.4,h:[[0,.60],[.34,.5],[.48,.05],[.33,-.52],[0,-.56]]},{z:.66,h:[[0,.30],[.2,.24],[.27,-.02],[.22,-.44],[0,-.46]]}],{jag:.03,seed:4}),{seed:4}));
  /* brass face plate, forehead clock */
  h.add(mesh(hull([{z:.36,h:[[0,.52],[.13,.48],[.17,.1],[.36,-.3],[.3,-.5],[0,-.5]]},{z:.72,h:[[0,.34],[.1,.3],[.12,.06],[.27,-.28],[.23,-.42],[0,-.40]]},{z:.86,h:[[0,.10],[.05,.08],[.07,-.04],[.16,-.28],[.14,-.36],[0,-.34]]}],{jag:.02,seed:3}),BR,{kind:'metal',jit:.14}));
  h.add(place(group(mesh(new THREE.CylinderGeometry(.25,.28,.1,12),BR3,{kind:'metal',rot:[1.57,0,0]}),mesh(oval(.42,.42,12),PA,{at:[0,0,.056]}),mesh(box(.035,.18,.02),DK,{at:[-.05,.065,.07],rot:[0,0,.65]}),mesh(box(.035,.13,.02),'#b8402c',{at:[.05,.035,.07],rot:[0,0,-.95]}),...[0,1,2,3,4,5].map(i=>mesh(box(.02,.04,.02),DK,{at:[Math.sin(i*1.0472)*.17,Math.cos(i*1.0472)*.17,.065],rot:[0,0,-i*1.0472]}))),[0,.62,.42],[-.6,0,0]));
  for(const s of [-1,1]){/* compound eye: a hundred small panes under a brow of brass */
    const e=fur(new THREE.IcosahedronGeometry(1,2),A,(x,y,z,q)=>y>.42+.25*q?'#14625f':q<.24?'#1f8d86':q<.4?'#35b9ac':q>.86?HOT:null,{kind:'glow'});h.add(place(group(place(mesh(new THREE.IcosahedronGeometry(1.1,0),DK),[0,0,-.12],null,[1.14,1.12,.9]),e),[s*.47,.10,.32],[0,s*.42,-s*.50],[.235,.43,.27]));
    h.add(place(mesh(hull([{z:-.36,h:[[0,.1],[.12,.07],[.13,-.05],[0,-.07]]},{z:.1,h:[[0,.15],[.17,.1],[.19,-.06],[0,-.08]]},{z:.52,h:[[0,.06],[.09,.04],[.1,-.05],[0,-.06]]}],{jag:.05,seed:5}),BR2,{kind:'metal',jit:.16}),[s*.44,.42,.42],[.50,-s*.62,s*.40],[1.1,1.0,1.15]),horn([s*.62,.52,.12],[s*.8,.8,-.3],.62,.13,BR3,{curl:[s*-.1,.4,0],kind:'metal',rings:4}));
    /* mandibles like shears */
    h.add(horn([s*.27,-.40,.52],[s*.85,-.45,.55],.98,.18,BR3,{curl:[-s*1.05,-.5,.1],rings:6,kind:'metal'}),horn([s*.20,-.42,.60],[s*.45,-.8,.45],.5,.10,BN,{curl:[-s*.7,-.2,.1],rings:4}));for(let i=0;i<3;i++)h.add(horn([s*(.56-.02*i),-.60-.13*i,.78+.09*i],[-s*1,.1,.1],.15,.05,BN,{rings:2}));
    /* antennae with clock hands for tips */
    h.add(mesh(tube([[s*.18,.62,.36,.075],[s*.40,1.02,.58,.065],[s*.52,1.22,.72,.055],[s*.95,1.36,.95,.045]],{n:6}),B3,{seed:3}),mesh(rock(.09,3),BR,{kind:'metal',at:[s*.52,1.22,.72]}),place(group(mesh(plate([[-.05,0],[-.13,.2],[0,.5],[.13,.2],[.05,0]],.05),BR3,{kind:'metal'}),mesh(poly([[-.055,.2],[0,.12],[.055,.2],[0,.36]]),A,{kind:'glow',at:[0,0,.035]})),[s*.93,1.35,.94],[0,0,-s*1.0]));
    for(let i=0;i<4;i++)h.add(orient(mesh(spike(.2,.38,{d:.5}),i%2?FU:FU2,{seed:i,grad:-.3}),[s*(.50-.05*i),-.22-.1*i,.02],[s,-.35-.2*i,.1]));}
  h.add(mesh(gem(.2,.9),HO2,{kind:'glow',at:[0,-.47,.50]}),fangsRow(),drip([.06,-.48,.68],.55,.07,HO),drip([-.09,-.48,.66],.32,.06,HO));
  function fangsRow(){const g=group();for(let i=0;i<5;i++)g.add(horn([(i-2)*.085,-.37,.80-Math.abs(i-2)*.05],[0,-1,.05],.17+.05*(i%2),.045,BN,{rings:2}));return g;}
  add(place(h,[0,5.45,.95],[.20,-.06,.03],1.5));
  /* ---- what is left of the work: paper, honey ---- */
  add(mesh(loft([{y:0,rx:2.05,rz:1.85},{y:.07,rx:1.95,rz:1.75},{y:.12,rx:1.5,rz:1.35}],{n:15,jag:.10,seed:4}),'#d98a1f',{jit:.12,at:[0,-.01,.45]}));for(let i=0;i<6;i++)add(mesh(oval(.5+.4*r(),.18+.1*r(),7),HO,{kind:'glow',at:[(r()-.5)*2.4,.125,.5+(r()-.5)*1.6],rot:[-1.57,0,r()*3]}));
  add(place(stack(10,.95,1.15,3),[-1.35,.04,.15],[0,.3,.03]),place(stack(6,.95,1.1,5),[1.35,.04,.2],[0,-.4,0]),place(stack(4,.8,.95,8),[-.95,.06,1.45],[0,.7,0]),place(sheetOf(.8,1.0,{mark:1,seed:5}),[1.15,.42,1.5],[-.75,.3,.15]),place(sheetOf(.7,.9,{seed:4}),[-1.5,1.12,.5],[-1.15,.4,.3]),place(gear(.4,9,.14,BR,{seed:9}),[.85,.18,1.95],[-1.1,.2,.4]),place(gear(.3,8,.12,BR2,{seed:4}),[-.35,.17,2.05],[-1.3,0,0]));
  add(drip([.35,1.1,.85],.95,.10,HO),drip([-.3,1.35,.85],.5,.09,HO2));
  add(motes(9,1.2,2.4,1,7.6,A,{size:.05}),motes(8,1.0,2.3,.6,6,HO,{size:.05,seed:4}));
  return {root,az:.24,el:-.05,exposure:1.2};}
