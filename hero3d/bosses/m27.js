/* The Last Straw: a towering straw reaper nailed to its post. It lays one glowing straw on you and your back breaks */
import {THREE,C,rng,loft,rock,ring,gem,mesh,group,place,plate,tube,spike,aim,limb,horn,glare,fangs,motes,ground,cracks,hull,fur,cloth} from '../bosskit.js';
import {eye,face,grin,sm,chain,skull,tuft} from './_small3.js';
export const accent='#ffb21e';
export function build(){const Y='#b8913f',Y2='#866226',Y3='#d9b65c',K='#6e4a33',K2='#46302a',R='#7c2f27',root=group(),add=(...m)=>root.add(...m),r=rng(17),SY=[Y,Y2,Y3,Y];
  /* a bundle of straw from a to b: core plus stalks, tied with rope */
  const sheaf=(p,n,seed,rope=1)=>{const q=sm(p,10);add(fur(tube(q,{n:8,jag:.1,seed}),Y2,(x,y,z,a)=>a>.6?Y:null,{seed}));for(let i=1;i<10;i++){const a=q[i],b=q[i+1],T=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();for(let j=0;j<n;j++){const t=j/n*6.283+i,o=new THREE.Vector3(Math.cos(t),Math.sin(t*1.3)*.4,Math.sin(t)).projectOnPlane(T).normalize();add(aim(mesh(spike(a[3]*.42,a[3]*.8+.4,{d:.35,n:3}),SY[(i+j)%4],{seed:i*7+j}),[a[0]+o.x*a[3]*.85,a[1]+o.y*a[3]*.85,a[2]+o.z*a[3]*.85],[T.x+o.x*.42,T.y+o.y*.42,T.z+o.z*.42]));}if(rope&&i%3===0)add(aim(mesh(ring(a[3]*1.16,.045,{n:8}),K2),[a[0],a[1],a[2]],[T.x,T.y,T.z]).rotateX(1.57));}};
  /* post and crossbeam */
  add(mesh(loft([{y:0,rx:.24,rz:.22},{y:2.5,rx:.2,rz:.18},{y:6.2,rx:.16,rz:.15}],{n:5,jag:.08}),K,{at:[0,0,-.62]}),aim(mesh(loft([{y:-1.75,rx:.13,rz:.13},{y:0,rx:.18,rz:.17},{y:1.75,rx:.12,rz:.12}],{n:5,jag:.1}),K),[0,4.55,-.6],[1,.08,0]));
  for(const s of [-1,1])for(let i=0;i<3;i++)add(aim(mesh(spike(.1,.45),C.iron,{kind:'metal'}),[s*(1.1+i*.22),4.6+s*.1,-.5],[s*.2,.7,.6]));
  /* body: ribs of stakes round a burning hollow */
  sheaf([[0,1.55,-.3,.42],[0,2.3,-.2,.4],[0,2.9,-.2,.45]],7,3,0);
  add(mesh(loft([{y:2.75,rx:.3,rz:.22},{y:3.2,rx:.55,rz:.36},{y:3.7,rx:.55,rz:.36},{y:4.1,rx:.3,rz:.2}],{n:8}),'#2b140c',{at:[0,0,-.12]}),mesh(gem(.3,1.7),'#ffc84a',{kind:'glow',at:[0,3.4,.26]}),mesh(gem(.16,1.9),'#fff0b0',{kind:'glow',at:[0,3.38,.46]}));
  for(let i=0;i<5;i++)for(const s of [-1,1])add(mesh(tube(sm([[s*.06,2.85+i*.27,-.4,.05],[s*(.62+.08*Math.sin(i*.9)),2.95+i*.27,-.1,.075],[s*.55,2.78+i*.27,.38,.065],[s*.13,2.62+i*.27,.62,0]],7),{n:5,jag:.1,seed:i}),i%2?C.bone:'#b9a67a',{seed:i}));
  /* tattered coat, open in front */
  for(const s of [-1,1]){for(let i=0;i<6;i++)add(aim(mesh(spike(.66,2.4+(i%2)*.5-.1*i,{d:.14,bend:.15}),[R,'#5c2422',K2][i%3],{seed:i,grad:.4}),[s*(.62+.07*i),4.2-.1*i,.25-.17*i],[s*(.16+.03*i),-1,.1-.05*i]));for(let i=0;i<5;i++)add(aim(mesh(spike(.52,1.75+(i%2)*.4,{d:.14}),[K2,R,'#5c2422'][i%3],{seed:i+9,grad:.4}),[s*(.16+.15*i),2.15,.2-.13*i],[s*(.08+.07*i),-1,.16]));
    add(tuft([s*.98,4.42,-.1],[s*.8,.6,.1],14,1.0,.2,SY,{fan:.55,seed:4+s}));add(place(mesh(cloth(.42,.5,{seed:3}),'#8a6a3a'),[s*.72,3.75,.42],[0,s*.4,s*.1]));for(let i=0;i<3;i++)add(mesh(tube([[s*(.55+.12*i),3.72,.48,.018],[s*(.55+.12*i),3.86,.47,.018]],{n:4}),'#1d1210'));}
  /* long arms: one raised to cut, one hanging low; sickles for hands */
  sheaf([[-.85,4.35,-.1,.34],[-1.6,4.85,.15,.24],[-1.65,5.75,.45,.17]],6,21);sheaf([[.85,4.35,-.1,.34],[1.5,3.55,.2,.24],[1.4,2.55,.75,.17]],6,22);
  const sick=(S)=>{const p=[],q=[],n=11;for(let i=0;i<=n;i++){const a=-.6+i/n*3.5,o=1.0,k=.02+.2*Math.sin(Math.min(1,(1-i/n)*1.3)*1.57);p.push([Math.cos(a)*o,Math.sin(a)*o]);q.unshift([Math.cos(a)*(o-k)-.05,Math.sin(a)*(o-k)]);}const c=p[0];const g=group(place(mesh(plate(p.concat(q),.07,{bevel:.02}),'#b9bec2',{kind:'metal'}),[-c[0]+.05,-c[1]+.35,0]),mesh(tube([[0,-.45,0,.07],[0,.45,0,.08]],{n:6}),K2),mesh(ring(.1,.04,{n:7}),C.brass,{kind:'metal',at:[0,.38,0],rot:[1.57,0,0]}));g.scale.setScalar(S);return g;};
  add(place(sick(1.15),[-1.68,6.0,.5],[0,2.9,-.12]),tuft([-1.66,5.85,.48],[0,1,.1],10,.5,.12,SY,{fan:.7,seed:31}));add(place(sick(1.05),[1.38,2.3,.85],[2.9,.5,-.25]),tuft([1.4,2.45,.8],[-.05,-1,.2],10,.5,.12,SY,{fan:.7,seed:32}));
  /* a second pair of thin stake arms offers the straw */
  add(limb([[-.6,3.3,.1,.1],[-1.35,2.5,.6,.075],[-1.1,2.75,1.35,.05]],K,{seed:3}));for(let i=0;i<4;i++)add(limb([[-1.1,2.75,1.35,.05],[-.98,2.98-.08*i,1.58,.04],[-.82+.02*i,2.95-.08*i,1.62,0]],K,{seed:i}));
  add(mesh(tube([[-.82,1.75,1.55,.03],[-.92,2.6,1.6,.05],[-1.05,3.5,1.6,.045],[-1.1,3.8,1.6,0]],{n:4}),'#fff0a8',{kind:'glow'}));for(let i=0;i<5;i++)add(aim(mesh(spike(.09,.24),'#ffd95e',{kind:'glow'}),[-1.03-.012*i,3.35+.09*i,1.6],[i%2?.6:-.7,.9,0]));
  /* head: burlap sack pulled over something with teeth */
  const h=group();h.add(fur(loft([{y:-.85,rx:.3,rz:.3},{y:-.55,rx:.6,rz:.55},{y:.1,rx:.8,rz:.7},{y:.65,rx:.66,rz:.6},{y:1.0,rx:.3,rz:.3}],{n:9,jag:.06}),'#8f6f45',(x,y,z,q)=>q>.7?'#a5855a':q<.25?K:null,{at:[0,0,-.25]}));
  const f=face({w:1.6,h:1.85,d:.36,jaw:.55,color:'#a98a5c',dark:'#1d0f0a',brow:1.9,cheek:1.5,nose:.35,sock:1.7,anger:1.6,seed:4,jag:.03,paint:(u,v,q)=>q>.75?'#8f6f45':q<.15?'#c0a274':null});h.add(f.m);
  h.add(grin({w:1.32,h:.56,curve:.2,y:-.5,on:f.z,n:10,inside:'#ff9a1e',color:'#3a2418',stitch:'#1d1210',sharp:.12,gap:.05}));h.children[h.children.length-1].children[0].material=mesh(gem(.1),'#fff',{kind:'glow'}).material;h.children[h.children.length-1].children[0].userData.k='glow';
  for(const s of [-1,1]){h.add(eye(f,.34,.1,.56,s,'#ffc23a',{tilt:.48,lift:.04}));h.add(horn([s*.5,.62,-.2],[s*.75,.8,.05],1.15,.2,K,{curl:[-s*.2,.5,.25],rings:6}));h.add(horn([s*.8,1.15,-.17],[s*.9,.35,.2],.5,.1,K,{curl:[0,.5,0],rings:4}));}
  h.add(mesh(tube([[.05,.9,f.z(.05,.85)-.05,.02],[.1,.6,f.z(.1,.6)+.03,.025],[.03,.35,f.z(.03,.35)+.05,.02]],{n:4}),'#1d1210'));for(let i=0;i<4;i++)h.add(mesh(tube([[-.05,.82-.13*i,f.z(0,.8-.13*i)+.02,.018],[.2,.78-.13*i,f.z(.2,.78-.13*i)+.03,.018]],{n:4}),'#1d1210'));
  h.add(tuft([0,.95,-.2],[0,1,0],22,1.05,.2,SY,{fan:.6,seed:14}));for(const s of [-1,1])h.add(tuft([s*.55,-.7,-.05],[s*.7,-.55,.35],9,.6,.15,SY,{fan:.5,seed:15+s}));h.add(tuft([0,-.88,.05],[0,-.8,.5],12,.65,.15,SY,{fan:.7,seed:19}));h.add(aim(mesh(ring(.42,.075,{n:9}),K2),[0,-.82,-.18],[0,1,.15]).rotateX(1.57));h.add(mesh(tube([[.1,-.85,.3,.05],[.16,-1.15,.5,.045],[.12,-1.5,.52,.05]],{n:5}),K2));
  add(place(h,[0,5.25,.25],[.2,.05,.13],1.08));
  /* the broken back under it: spine, ribs, skull, split stone */
  for(let i=0;i<8;i++){const a=i<4?-.12:.35,x=-1.35+i*.36,y=i<4?.35+i*.13:.78-(i-4)*.17;add(place(group(mesh(rock(.17,i,.15),C.bone),aim(mesh(spike(.13,.4),C.bone),[0,.08,0],[a,1,-.2])),[x,y,.75]));for(const s of [-1,1])if(i>0&&i<7)add(mesh(tube(sm([[x,y,.75,.05],[x+.03,y+.05,.75+s*.42,.05],[x+.08,.08,.75+s*.55,0]],5),{n:4}),'#cbbb92',{seed:i}));}
  add(place(skull(.62),[-1.55,.35,1.0],[.1,-.35,.35]));
  add(ground(1.9,'#54452f'));add(cracks([[[0,.03,.9],[.4,.03,1.15],[.55,.03,1.4]],[[-.1,.03,.7],[-.6,.03,1.15],[-.9,.03,1.3]]],'#ffc23a',.05));for(let i=0;i<5;i++)add(tuft([(r()-.5)*2.4,.05,-.2+r()*.9],[0,1,.1],7,.6,.14,SY,{fan:.7,seed:40+i}));
  add(motes(20,.8,1.7,.5,6.4,accent,{size:.045}));return {root,az:.2,el:-.03};}
