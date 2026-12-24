/* The treasure chests: five tiers and the chest of a finished quest. Faceted and hand painted like the hero (kit.js).
   build(tier) -> {root, lid, inner, seam, leak:[...]}; the lid turns on its hinge: lid.rotation.x = -angle. Faces +z, stands on y 0. Rendered by dev/chests.mjs. */
import {THREE,C,rng,geo,rock,box,ring,gem,mesh,group,place,plate,loft,horn,tube,spike,aim,poly,cracks} from './bosskit.js';
/* a profile [[y,z],...] drawn out along x, with a few uneven cuts so long planks get facets */
function ext(pr,x0,x1,{n=4,jag=.012,seed=1}={}){const r=rng(seed),R=[],v=[],t=(a,b,c)=>v.push(...a,...b,...c),k=pr.length;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*(i/n+(i&&i<n?(r()-.5)*.5/n:0));R.push(pr.map(p=>[x+(i&&i<n?(r()-.5)*.05:0),p[0]+(r()-.5)*2*jag,p[1]+(r()-.5)*2*jag]));}
  for(let y=0;y<n;y++)for(let i=0;i<k;i++){const j=(i+1)%k,a=R[y][i],b=R[y][j],c=R[y+1][j],d=R[y+1][i];if((i+y)%2){t(a,d,b);t(b,d,c);}else{t(a,d,c);t(a,c,b);}}
  [R[0],R[n]].forEach(q=>{for(let i=1;i<k-1;i++)t(q[0],q[i],q[i+1]);});return geo(v);}
const W=1.12,D=.72,H=.92,LH=.66; /* half width, half depth, height of the box, height of the lid */
const S={
 wood:{p:['#6e4a2f','#5d3d26','#7b5636'],in:'#24140c',band:'#565b63',kind:'metal',trim:'#6d4227',rivet:'#8b8f94',lock:'#8b8f94',gem:null,bw:.13,glow:'#ffe9b0'},
 iron:{p:['#3f4c5e','#364252','#48586b'],in:'#121823',band:'#8494a5',kind:'metal',trim:'#6d4227',rivet:'#e6edf2',lock:'#c29a4b',gem:'#55b4ff',bw:.17,glow:'#dff0ff'},
 gold:{p:['#7c2a34','#6b2130','#8b3440'],in:'#220b12',band:'#e6b44c',kind:'metal',trim:'#e6b44c',rivet:'#fff0b8',lock:'#f0c561',gem:'#c486ff',bw:.18,glow:'#ffe9b0'},
 legend:{p:['#d8c9a4','#c8b78e','#e4d8b8'],in:'#4a2411',band:'#eab23c',kind:'metal',trim:'#eab23c',rivet:'#fff4c8',lock:'#ffcf55',gem:'#ffd35a',bw:.18,glow:'#fff2b8'},
 mythic:{p:['#2b2530','#231f28','#342b38'],in:'#2a0a08',band:'#4a2a28',kind:'metal',trim:'#3a2f36',rivet:'#ff9a4a',lock:'#3a2f36',gem:'#ff5a2a',bw:.17,glow:'#ffd0a0'},
 quest:{p:['#1f3f63','#19324f','#274d76'],in:'#0a1a26',band:'#f0dca6',kind:'metal',trim:'#f0dca6',rivet:'#8ff5e6',lock:'#f0dca6',gem:'#6ff0dc',bw:.16,glow:'#d8fff6'}};
export const TIERS=Object.keys(S);
/* points around the lid: a = 0 front edge .. 1 back edge, e = outside the shell */
const arc=(a,e=0)=>{const q=a*Math.PI;return [Math.pow(Math.sin(q),.82)*(LH+e)-(e?0:0),Math.cos(q)*(D+e)];};
function strip(i,k,e,th){const a=arc(i/k,e),b=arc((i+1)/k,e),c=arc((i+1)/k,e-th),d=arc(i/k,e-th);return [a,b,c,d];}
function coin(r,s){return mesh(loft([{y:-.02,rx:r,rz:r},{y:.02,rx:r,rz:r}],{n:8}),s%3?'#f0be48':'#ffd975',{kind:'metal',seed:s});}
export function build(tier){const s=S[tier],body=group(),lid=group(),root=group(),leak=group(),r=rng(tier.length*77+3),K=6,q=tier==='quest';
  /* ---- box ---- */
  const N=3;for(let i=0;i<N;i++){const y0=i/N*H+.012,y1=(i+1)/N*H-.012,b=.03*Math.sin((i+.5)/N*3.14);[1,-1].forEach(z=>body.add(mesh(ext([[y0,z*(D+b)],[y1,z*(D+b)],[y1,z*(D-.12)],[y0,z*(D-.12)]],-W,W,{n:5,jag:.014,seed:i*5+z+9}),s.p[(i+(z>0?0:1))%3],{seed:i*3+z+5,jit:.13,grad:.1})));
    [1,-1].forEach(x=>body.add(mesh(ext([[y0,-D+.02],[y1,-D+.02],[y1,D-.02],[y0,D-.02]],x>0?W-.12:-W-.02,x>0?W+.02:-W+.12,{n:1,jag:.012,seed:i+x+30}),s.p[(i+1)%3],{seed:i*7+x+3,jit:.13,grad:.1})));}
  body.add(mesh(box(W*2-.1,.1,D*2-.1,{y:.06}),s.in),mesh(poly([[-W+.1,.08],[W-.1,.08],[W-.1,H-.02],[-W+.1,H-.02]],-D+.13),s.in,{grad:0}));
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,z],i)=>{/* corner irons and feet */body.add(mesh(ext([[0,z*(D+.07)],[H,z*(D+.07)],[H,z*(D-.1)],[0,z*(D-.1)]],x*W-(x>0?.1:.07),x*W+(x>0?.07:.1),{n:2,jag:.012,seed:i+60}),s.band,{kind:s.kind,seed:i+4}));
    body.add(mesh(rock(tier==='wood'?.13:.17,i+3,.16),s.trim,{kind:tier==='wood'?'matte':'metal',at:[x*(W-.03),.03,z*(D-.02)],scale:[1.1,.72,1.1]}));});
  const rim=(y,e,h,g,col)=>{[1,-1].forEach(z=>g.add(mesh(ext([[y,z*(D+e)],[y+h,z*(D+e)],[y+h,z*(D-.1)],[y,z*(D-.1)]],-W-e,W+e,{n:5,jag:.01,seed:7+z}),col,{kind:s.kind,seed:6+z})));[1,-1].forEach(x=>g.add(mesh(ext([[y,-D],[y+h,-D],[y+h,D],[y,D]],x>0?W-.1:-W-e,x>0?W+e:-W+.1,{n:1,jag:.008,seed:8+x}),col,{kind:s.kind,seed:9+x})));};
  rim(H-.12,.07,.12,body,s.band);rim(0,.05,.1,body,s.trim);
  const bx=tier==='wood'?[-.62,.62]:[-.6,.6];
  bx.forEach((x,i)=>{body.add(mesh(ext([[0,D+.085],[H-.05,D+.085],[H-.05,D-.03],[0,D-.03]],x-s.bw/2,x+s.bw/2,{n:1,jag:.008,seed:i+11}),s.band,{kind:s.kind,seed:i+2}));for(let k=0;k<3;k++)body.add(mesh(gem(.04,1),s.rivet,{kind:'metal',at:[x,.16+k*.26,D+.1]}));});
  /* ---- lid: a barrel of planks, hollow ---- */
  lid.position.set(0,H,-D);const L=group();L.position.z=D;lid.add(L);
  for(let i=0;i<K;i++)L.add(mesh(ext(strip(i,K,0,.11),-W,W,{n:5,jag:.012,seed:i*3+40}),s.p[i%3],{seed:i*4+1,jit:.13,grad:.06}));
  [1,-1].forEach(x=>{const pts=[];for(let i=0;i<=K;i++)pts.push(arc(i/K,-.02));L.add(mesh(ext(pts,x>0?W-.11:-W,x>0?W:-W+.11,{n:1,jag:.004,seed:3}),s.p[1],{seed:5+x,jit:.12}));
    for(let i=0;i<K;i++)L.add(mesh(ext(strip(i,K,.065,.13),x*W-(x>0?.11:.065),x*W+(x>0?.065:.11),{n:1,jag:.008,seed:i+70}),s.band,{kind:s.kind,seed:i+x+8}));});
  bx.forEach((x,j)=>{for(let i=0;i<K;i++){L.add(mesh(ext(strip(i,K,.08,.1),x-s.bw/2,x+s.bw/2,{n:1,jag:.006,seed:i+j*9}),s.band,{kind:s.kind,seed:i+j*3}));if(i<4){const a=arc((i+.5)/K,.1);L.add(mesh(gem(.04,1),s.rivet,{kind:'metal',at:[x,a[0],a[1]]}));}}});
  {const g=group();rim(0,.075,.11,g,s.band);L.add(g);}
  /* ---- lock ---- */
  const lk=group(),lp=tier==='wood'?[[-.15,.16],[.15,.16],[.17,-.1],[0,-.22],[-.17,-.1]]:[[0,.27],[.2,.14],[.22,-.1],[0,-.3],[-.22,-.1],[-.2,.14]];lk.add(mesh(plate(lp,.1,{bevel:.03}),s.lock,{kind:'metal',jit:.12}));
  if(s.gem)lk.add(mesh(gem(.105,1.25),s.gem,{kind:'glow',at:[0,-.02,.07],scale:[1,1,.6]}),mesh(ring(.13,.025,{n:6}),s.rivet,{kind:'metal',at:[0,-.02,.06]}));else lk.add(mesh(poly([[0,.05],[.045,0],[.03,-.1],[-.03,-.1],[-.045,0]],.055),'#140c08',{grad:0}));
  lk.position.set(0,-.01,D*2+.12);lid.add(lk);
  /* ---- what makes each tier its own ---- */
  const add=(...o)=>o.forEach(x=>body.add(x)),ladd=(...o)=>o.forEach(x=>L.add(x));
  if(tier==='wood'){add(mesh(ext([[.36,D+.06],[.56,D+.05],[.55,D],[.37,D]],-.44,-.02,{n:2,seed:4}),'#a5774a',{rot:[0,0,.1],at:[-.02,.02,0]}));[[-.38,.47],[-.1,.5]].forEach(p=>add(mesh(gem(.028,1),'#5b5f66',{kind:'metal',at:[p[0],p[1],D+.08]})));
    [1,-1].forEach(x=>add(mesh(tube([[x*(W+.03),.62,-.24,.035],[x*(W+.14),.44,-.14,.04],[x*(W+.16),.4,.04,.045],[x*(W+.13),.45,.2,.04],[x*(W+.03),.62,.28,.035]],{n:5}),'#b08a55')));}
  if(tier==='iron'){[-.28,0,.28].forEach((x,i)=>add(mesh(plate([[0,.13],[.1,0],[0,-.13],[-.1,0]],.05,{bevel:.015}),'#c29a4b',{kind:'metal',at:[x,.3,D+.05],seed:i})));
    [1,-1].forEach(x=>add(mesh(ring(.17,.04,{n:7}),'#c29a4b',{kind:'metal',at:[x*(W+.09),.5,0],rot:[0,Math.PI/2,0]})));for(let i=-1;i<2;i+=2)ladd(aim(mesh(spike(.13,.2,{n:4}),'#b9c3cd',{kind:'metal'}),[i*W,arc(.5,.06)[0],0],[0,1,0]));}
  if(tier==='gold'){[-1,1].forEach(x=>{add(mesh(tube([[x*.18,.24,D+.06,.0],[x*.32,.46,D+.09,.035],[x*.44,.3,D+.07,.03],[x*.35,.2,D+.07,.0]],{n:4}),s.band,{kind:'metal'}),mesh(gem(.055,1.2),'#c486ff',{kind:'glow',at:[x*.34,.33,D+.07]}));
    add(mesh(ring(.19,.05,{n:8}),s.band,{kind:'metal',at:[x*(W+.1),.5,0],rot:[0,Math.PI/2,0]}));});const t=arc(.5,.05)[0];ladd(mesh(plate([[-.3,0],[-.36,.2],[-.16,.1],[0,.3],[.16,.1],[.36,.2],[.3,0]],.1,{bevel:.02}),s.band,{kind:'metal',at:[0,t-.02,.05]}),mesh(gem(.07,1.3),'#c486ff',{kind:'glow',at:[0,t+.08,.12]}));}
  if(tier==='legend'){const t=arc(.5,.05)[0];/* a sun on the lid and wings on both sides */
    for(let i=0;i<9;i++){const a=(i/8-.5)*2.7;ladd(aim(mesh(spike(.1,i%2?.24:.4,{n:4,d:.5}),i%2?'#fff0b8':s.band,{kind:'metal',seed:i}),[Math.sin(a)*.16,t+.06+Math.cos(a)*.14,.12],[Math.sin(a),Math.cos(a),.05]));}ladd(mesh(gem(.17,1),'#ffe27a',{kind:'glow',at:[0,t+.08,.18],scale:[1,1,.6]}));
    [1,-1].forEach(x=>{for(let i=0;i<6;i++){const a=.1+i*.27,l=1.12-i*.13;add(aim(mesh(spike(.27,l,{n:4,d:.3}),i%2?'#efe4c8':'#e6b44c',{kind:i%2?'matte':'metal',seed:i}),[x*(W+.02+i*.014),.66-i*.09,D-.06-i*.02],[x*Math.sin(a+.12),Math.cos(a+.12),.1]));}add(mesh(gem(.12,1.1),s.gem,{kind:'glow',at:[x*(W+.08),.5,D+.1]}));
      add(mesh(plate([[0,.16],[.13,.02],[0,-.18],[-.13,.02]],.05,{bevel:.015}),s.band,{kind:'metal',at:[x*.32,.36,D+.05]}),mesh(gem(.05,1.4),s.gem,{kind:'glow',at:[x*.32,.36,D+.09]}));});}
  if(tier==='mythic'){const cr=[[[-1.0,.7,D+.05],[-.86,.5,D+.06],[-.92,.32,D+.06],[-.78,.14,D+.05]],[[-.4,.72,D+.05],[-.3,.52,D+.06],[-.36,.38,D+.06],[-.18,.2,D+.05]],[[.32,.16,D+.05],[.4,.36,D+.06],[.3,.5,D+.06],[.42,.7,D+.05]],[[.8,.2,D+.05],[.92,.4,D+.06],[.84,.6,D+.05]]];add(cracks(cr,'#ff7a2a',.032));
    ladd(cracks([[[-.95,...arc(.1,.03)],[-.82,...arc(.24,.03)],[-.92,...arc(.36,.03)]],[[-.3,...arc(.12,.03)],[-.16,...arc(.22,.03)],[-.28,...arc(.34,.03)],[-.1,...arc(.46,.03)]],[[.36,...arc(.1,.03)],[.26,...arc(.24,.03)],[.38,...arc(.38,.03)]]],'#ff7a2a',.032));
    [1,-1].forEach(x=>{ladd(horn([x*.92,arc(.42,0)[0],.1],[x*.75,.7,.1],.8,.27,'#54444c',{curl:[-x*.45,.2,.12]}));for(let i=0;i<3;i++)add(aim(mesh(spike(.19,.42-i*.06,{n:4}),i%2?'#3a2f36':'#8c3a28',{seed:i,kind:'metal'}),[x*(W+.04),.72-i*.25,.3-i*.2],[x,.35,.1]));});
    [-.26,.0,.26].forEach((x,i)=>ladd(aim(mesh(spike(.18,i===1?.48:.33,{n:4,d:.7}),'#3a2f36',{seed:i,kind:'metal'}),[x,arc(.5)[0]-.02,-.02],[x*.5,1,-.1]),aim(mesh(spike(.09,i===1?.34:.22,{n:4}),'#ff8a35',{kind:'glow',seed:i}),[x+.03,arc(.5)[0]+.02,.08],[x*.4,1,.12])));
    for(let i=0;i<5;i++){const x=(i-2)*.2;ladd(aim(mesh(tube([[0,0,0,.05],[0,-.19,0,0]],{n:4}),C.bone),[x,.02,D+.1],[0,1,.1]));}}
  if(q){const t=arc(.5,.05)[0];/* the quest chest: crystal pillars, a compass star, a crown of light, on its own stone steps */
    [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([x,z],i)=>{const g=group(mesh(loft([{y:0,rx:.2,rz:.2},{y:.12,rx:.21,rz:.21},{y:.18,rx:.14,rz:.14},{y:.95,rx:.12,rz:.12},{y:1.02,rx:.2,rz:.2},{y:1.1,rx:.17,rz:.17}],{n:6,seed:i}),s.band,{kind:'metal',seed:i}),aim(mesh(tube([[0,0,0,.06],[0,.18,0,.13],[0,.8,0,0]],{n:5}),'#6ff0dc',{kind:'glow',seed:i}),[0,1.08,0],[x*.14,1,z*.05]),aim(mesh(tube([[0,0,0,.05],[0,.1,0,.07],[0,.34,0,0]],{n:4}),'#c9fff4',{kind:'glow'}),[x*.1,1.08,.05],[x*.6,1,.2]));g.position.set(x*(W+.16),-.04,z*(D+.08));body.add(g);});
    for(let i=0;i<8;i++){const a=i/8*6.283,l=i%2?.17:.34;lk.add(aim(mesh(spike(.12,l,{n:4,d:.5}),i%2?'#8ff5e6':'#fff0c0',{kind:'metal',seed:i}),[Math.sin(a)*.1,Math.cos(a)*.1-.02,.05],[Math.sin(a),Math.cos(a),0]));}
    ladd(mesh(loft([{y:0,rx:.3,rz:.2},{y:.1,rx:.24,rz:.16},{y:.16,rx:.28,rz:.19}],{n:8}),s.band,{kind:'metal',at:[0,t-.04,0]}));ladd(aim(mesh(tube([[0,0,0,.08],[0,.26,0,.2],[0,.95,0,0]],{n:6}),'#9afbec',{kind:'glow'}),[0,t+.08,0],[0,1,0]));[1,-1].forEach(x=>ladd(aim(mesh(spike(.16,.55,{n:4,d:.4}),'#fff0c0',{kind:'metal'}),[x*.24,t+.04,0],[x*.75,1,0]),aim(mesh(spike(.13,.38,{n:4,d:.4}),s.band,{kind:'metal'}),[x*.34,t,0],[x*1.5,1,0])));
    [-.32,.32].forEach(x=>add(mesh(plate([[0,.2],[.09,.05],[.2,0],[.09,-.05],[0,-.2],[-.09,-.05],[-.2,0],[-.09,.05]],.04,{bevel:.012}),'#f0dca6',{kind:'metal',at:[x,.36,D+.05]})));
    add(mesh(loft([{y:-.52,rx:2.25,rz:1.62},{y:-.3,rx:2.15,rz:1.52},{y:-.29,rx:1.86,rz:1.3},{y:-.06,rx:1.78,rz:1.22}],{n:12,jag:.03,seed:5}),'#4c5268',{jit:.14}),mesh(loft([{y:-.31,rx:2.17,rz:1.54},{y:-.27,rx:2.17,rz:1.54}],{n:12,seed:5}),s.band,{kind:'metal'}));for(let i=0;i<7;i++){const a=(i-3)*.36;add(mesh(gem(.055,1.5),'#6ff0dc',{kind:'glow',at:[Math.sin(a)*2.04,-.38,Math.cos(a)*1.47]}));}}
  /* ---- treasure and light inside ---- */
  const inner=group();inner.add(mesh(rock(.62,4,.14),'#d79a2c',{kind:'metal',at:[0,H-.32,-.02],scale:[1.5,.5,.85]}));for(let i=0;i<34;i++){const x=(r()-.5)*1.75,z=(r()-.5)*.95,y=H-.10+.13*(1-Math.abs(x))-.1*r();const c=coin(.12,i);place(c,[x,y,z],[(r()-.5)*1.3,r()*3,(r()-.5)*1.3]);inner.add(c);}
  [['#e8505c',-.5],['#54c8ff',.42],[s.gem||'#5fe08a',.05]].forEach(([c,x],i)=>inner.add(mesh(gem(.12,1.1),c,{kind:'glow',at:[x,H+.06-.05*i,.22],rot:[.3,i,.4]})));
  const lit=mesh(poly([[-W+.1,-D+.1],[W-.1,-D+.1],[W-.1,D-.1],[-W+.1,D-.1]]),s.glow,{kind:'glow',jit:0,rot:[-Math.PI/2,0,0],at:[0,H-.2,0]});root.add(lit);
  /* the gap between box and lid, for the light that leaks out */
  const seam=group();seam.add(mesh(ext([[H-.045,D+.11],[H+.045,D+.11],[H+.045,D+.08],[H-.045,D+.08]],-W-.06,W+.06,{n:3,jag:.012}),'#ffffff',{kind:'glow',jit:0}),mesh(ext([[H-.045,-D],[H+.045,-D],[H+.045,D+.08],[H-.045,D+.08]],W+.075,W+.11,{n:1,jag:.004}),'#ffffff',{kind:'glow'}),mesh(ext([[H-.045,-D],[H+.045,-D],[H+.045,D+.08],[H-.045,D+.08]],-W-.11,-W-.075,{n:1,jag:.004}),'#ffffff',{kind:'glow'}));
  for(let i=1;i<N;i++)seam.add(mesh(ext([[i/N*H-.016,D+.045],[i/N*H+.016,D+.045],[i/N*H+.012,D+.03]],-W+.12,W-.12,{n:6,jag:.012,seed:i}),'#ffffff',{kind:'glow'}));for(let i=1;i<4;i++){const a=arc(i/K,.03);seam.add(mesh(ext([[H+a[0]-.016,a[1]],[H+a[0]+.016,a[1]],[H+a[0],a[1]-.02]],-W+.12,W-.12,{n:6,jag:.012,seed:i+9}),'#ffffff',{kind:'glow'}));}
  /* a little wider at the top, like a real chest that was made by hand */
  body.traverse(m=>{if(!m.isMesh)return;m.updateWorldMatrix(true,false);});
  root.add(body,lid,inner,seam);root.scale.set(1,1,1);return {root,body,lid,inner,seam,lit,glow:s.glow,quest:q};}
