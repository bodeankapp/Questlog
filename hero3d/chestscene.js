/* the hall of the quest finale: a ruined round temple at night, light falling through a star window. Portrait picture, the chest and the hero are placed on its floor by app-finale.js */
import {THREE,C,rng,rock,ring,gem,mesh,group,place,plate,loft,tube,spike,aim,poly,box,free} from './bosskit.js';
export function scene(W=640,H=1376,q=.8){const root=group(),r=rng(8),ST='#4a5270',ST2='#3a415c',add=(...o)=>o.forEach(x=>root.add(x));
  /* floor: rings of uneven slabs */
  for(let k=0;k<6;k++){const n=8+k*4,r0=k*1.25+.06,r1=(k+1)*1.25-.04;for(let i=0;i<n;i++){const a0=(i+k*.4)/n*6.283+.012,a1=(i+1+k*.4)/n*6.283-.012,y=(r()-.5)*.09,p=(q,a)=>[Math.cos(a)*q,-Math.sin(a)*q];if(k<1&&i)continue;
    add(mesh(plate(k?[p(r0,a0),p(r1,a0),p(r1,(a0+a1)/2),p(r1,a1),p(r0,a1)]:Array.from({length:10},(_,j)=>p(1.2,j/10*6.283)),.3),k%2?ST:ST2,{rot:[-Math.PI/2,0,0],at:[0,-.15+y,0],seed:i+k*9,jit:.16}));}}
  add(mesh(ring(2.5,.035,{n:40}),'#6ff0dc',{kind:'glow',rot:[Math.PI/2,0,0],at:[0,.06,0]}),mesh(ring(1.25,.025,{n:28}),'#ffe2a0',{kind:'glow',rot:[Math.PI/2,0,0],at:[0,.06,0]}));for(let i=0;i<8;i++){const a=i/8*6.283;add(mesh(plate([[0,.95],[.1,0],[0,-.2],[-.1,0]],.02),'#6ff0dc',{kind:'glow',rot:[-Math.PI/2,0,-a],at:[Math.sin(a)*1.45,.05,-Math.cos(a)*1.45]}));}
  /* pillars in two rows, some broken, with crystals at their feet */
  const pil=(x,z,h,s,br)=>{const g=group(mesh(loft([{y:0,rx:.72,rz:.72},{y:.3,rx:.74,rz:.74},{y:.42,rx:.56,rz:.56},{y:h*.5,rx:.47,rz:.47},{y:h,rx:.44,rz:.44}],{n:8,jag:.03,seed:s}),s%2?ST:ST2,{seed:s,jit:.14}));if(!br)g.add(mesh(loft([{y:h,rx:.46,rz:.46},{y:h+.35,rx:.8,rz:.8},{y:h+.7,rx:.84,rz:.84}],{n:8,seed:s}),ST,{seed:s}),mesh(ring(.52,.05,{n:8}),C.brass,{kind:'metal',rot:[Math.PI/2,0,0],at:[0,h-.2,0]}));else g.add(mesh(rock(.5,s,.3),ST,{at:[.1,h,0]}));
    for(let i=0;i<4;i++)g.add(aim(mesh(tube([[0,0,0,.08],[0,.2,0,.14],[0,.55+r()*.5,0,0]],{n:5}),i%2?'#58d8cc':'#2f8f96',{kind:i%2?'glow':'matte',seed:i}),[(x>0?-1:1)*(.55+r()*.3),.05,.35-i*.2],[(x>0?-1:1)*(.2+r()*.5),1,.2]));g.position.set(x,0,z);add(g);};
  pil(-2.75,-.4,5.4,1);pil(2.75,-.6,2.2,2,1);pil(-2.7,-3.4,6.4,3);pil(2.75,-3.6,6.4,4);pil(-2.75,-6.4,7,5);pil(2.75,-6.4,7,6);
  /* the far wall with a round star window */
  for(let i=0;i<9;i++)for(let j=0;j<13;j++){const x=(i-4)*1.25+(j%2?.5:0),y=j*.95+.45;if(Math.hypot(x,y-4.2)<2.0)continue;add(mesh(box(1.2,.9,.5,{top:.97}),(i+j)%3?'#2c3350':'#343c5c',{at:[x,y,-8.6+(r()-.5)*.16],seed:i*13+j,jit:.16}));}
  add(mesh(ring(1.86,.24,{n:20,m:5}),'#58618a',{at:[0,4.2,-8.3],jit:.16}),mesh(ring(1.6,.06,{n:20}),C.gold,{kind:'metal',at:[0,4.2,-8.1]}),mesh(poly(Array.from({length:20},(_,i)=>[Math.cos(i/20*6.283)*1.8,Math.sin(i/20*6.283)*1.8])),'#2f7f8c',{kind:'glow',at:[0,4.2,-8.6],jit:.5}));
  for(let i=0;i<8;i++){const a=i/8*6.283;add(aim(mesh(spike(i%2?.36:.52,i%2?1.0:1.65,{n:4,d:.25}),i%2?'#d5fff6':'#ffffff',{kind:'glow',seed:i,jit:.02}),[0,4.2,-8.3],[Math.sin(a),Math.cos(a),0]));}
  /* banners and steps, rubble and grass of light */
  [-1,1].forEach(x=>{add(mesh(plate([[-.5,0],[.5,0],[.5,-3.2],[0,-3.9],[-.5,-3.2]],.05),'#7a2f38',{at:[x*2.1,8.6,-7.9],jit:.14}),mesh(plate([[0,.5],[.16,0],[0,-.5],[-.16,0]],.05),C.gold,{kind:'metal',at:[x*2.1,6.9,-7.82]}));});
  for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*(2.0+r()*1.5),z=2.6-r()*8;add(mesh(rock(.1+r()*.22,i,.3),i%3?ST:ST2,{at:[x,.08,z],seed:i}));}
  for(let i=0;i<40;i++){const a=r()*6.283,d=1.6+r()*2.4;add(mesh(gem(.02+r()*.035,1.6),i%3?'#8ff5e6':'#ffe2a0',{kind:'glow',at:[Math.cos(a)*d,.6+r()*6.5,-2-r()*5]}));}
  const R=new THREE.WebGLRenderer({alpha:false,antialias:true,preserveDrawingBuffer:true}),S=new THREE.Scene();R.setSize(W*2,H*2,false);R.setClearColor('#060814',1);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;S.fog=new THREE.Fog('#101a34',9,22);
  const L=(c,i,x,y,z)=>{const l=new THREE.DirectionalLight(c,i);l.position.set(x,y,z);S.add(l);},P=(c,i,x,y,z,d)=>{const l=new THREE.PointLight(c,i,d,1.6);l.position.set(x,y,z);S.add(l);};
  L('#7f9ae0',1.1,-3,6,5);L('#6ff0dc',2.6,.5,7,-7);P('#6ff0dc',60,0,4.7,-6.6,14);P('#ffcf8a',26,0,2.4,1.2,7);S.add(new THREE.HemisphereLight('#5a6ea8','#1a1420',.8),root);
  const cam=new THREE.PerspectiveCamera(46,W/H,.1,60);cam.position.set(0,2.9,9.4);cam.lookAt(0,2.05,-2);cam.updateMatrixWorld();R.render(S,cam);
  const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;},m=mk(W,H),x=m.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(R.domElement,0,0,W,H);
  const vis=[];root.traverse(o=>{if(o.isMesh&&o.userData.k!=='glow')vis.push(o.material);});vis.forEach(k=>k.colorWrite=false);S.fog=null;R.setClearColor('#000',1);R.render(S,cam);vis.forEach(k=>k.colorWrite=true);const g=mk(W,H);g.getContext('2d').drawImage(R.domElement,0,0,W,H);
  x.globalCompositeOperation='lighter';for(const [b,a] of [[60,.6],[18,.35],[5,.25]]){x.filter='blur('+b+'px)';x.globalAlpha=a;x.drawImage(g,0,0);}x.filter='none';
  /* shafts of light from the window to the floor */
  x.globalAlpha=1;const cx=W/2,wy=H*.31;[-.34,-.15,.02,.2,.36].forEach((d,i)=>{const gr=x.createLinearGradient(0,wy,0,H*.74);gr.addColorStop(0,'rgba(150,255,238,'+(.17-.02*(i%2))+')');gr.addColorStop(1,'rgba(150,255,238,0)');x.fillStyle=gr;x.filter='blur(7px)';x.beginPath();x.moveTo(cx+d*W*.18-7,wy);x.lineTo(cx+d*W*.18+9,wy);x.lineTo(cx+d*W*1.35+34,H*.74);x.lineTo(cx+d*W*1.35-34,H*.74);x.fill();});x.filter='none';
  x.globalCompositeOperation='multiply';const v=x.createRadialGradient(cx,H*.5,W*.35,cx,H*.5,H*.62);v.addColorStop(0,'#fff');v.addColorStop(1,'#1b2036');x.fillStyle=v;x.fillRect(0,0,W,H);
  R.dispose();return m.toDataURL('image/webp',q);}
