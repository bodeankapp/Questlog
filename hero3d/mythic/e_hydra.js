/* Eye of the Silent Feed: the eye has opened wide. Two white serpents of starlight form its lids behind the hero, so he himself stands where the pupil is.
   Now and then the great eye narrows. Effect: quiet stars drift along the lids. */
import {THREE,C,rng,geo,gem,mesh,group,place,PI,kit,lit,light,halo,live,cut,star,ramp,grid,sat,lerp} from './g2.js';
import {spot,cord,serpents,head,eye} from './m_hydra.js';import {fx} from '../fx.js';
export function build(o){const X=kit(o),p=spot(o,1.05),e=eye({jade:'#cfd3ee',jade2:'#ffffff',gold:'#b98cff',iris:'#a06bff',slit:'#0d0730',white:'#d6fff6'});
  X.put('torso',cord(p,'#c9cdea','#c59bff'));place(e.o,p.at,null,p.k);X.put('torso',e.o);X.ticks.push(e.tick);
  const W=1.40,up=.92,lo=.66,Y=2.02,open=t=>{const c=(t+3)%9,b=sat(Math.abs(c-1)/.9);return .80+.20*b*b*(3-2*b)+.02*Math.sin(t*.9);};
  const lid=(d,h)=>(u,t)=>{const x=(1-2*u)*W*-d,v=Math.pow(Math.max(0,1-Math.abs(x/W)**2.0),.80),w=.030*Math.sin(u*19-t*1.6)*Math.sin(u*PI);return [x*(1+.02*Math.sin(t*.7)),Y+d*h*v*open(t)+w+(u>.88?d*.09*sat((u-.88)/.12):0),-.70*Math.min(1,v*1.8+.12)+w*.5-.02];};
  const cA=ramp([[0,'#5a3fc0'],[.25,'#8f7bf0'],[.60,'#dcd8ff'],[1,'#ffffff']]),cB=ramp([[0,'#1f7fae'],[.25,'#55c8d8'],[.60,'#cdf6f4'],[1,'#ffffff']]),R=u=>.058*Math.min(1,u*3.2)*(1-.34*sat((u-.86)/.14));
  const h1=head(.95,'#8d7bea','#ffffff','#7a3cff',{horn:1}),h2=head(.95,'#59b6cc','#ffffff','#00a6b8',{horn:1});
  const S=serpents([{seg:28,head:h1,look:[.3,-.2,1],turn:.5,col:cA,R,path:lid(1,up)},{seg:28,head:h2,look:[-.3,.1,1],turn:.5,col:cB,R,path:lid(-1,lo)}]);X.put('root',S.o,h1,h2);X.ticks.push(S.tick);
  /* the iris: fine rays of light round the hero, and one thin ring */
  const v=[],q=rng(4),ray=[];for(let i=0;i<44;i++){const a=i/44*PI*2+q()*.05,w=.018+q()*.022,r0=.34+q()*.10,r1=.60+q()*.13,P=(b,r,k)=>[Math.cos(b)*r,Math.sin(b)*r,0,k];ray.push(P(a,r0,0),P(a-w,r1,.9),P(a+w,r1,.9),P(a-w,r1,.9),P(a,r1+.07,0),P(a+w,r1,.9));}
  for(let i=0;i<32;i++){const a=i/32*PI*2,b=(i+1)/32*PI*2,P=(b,r,k)=>[Math.cos(b)*r,Math.sin(b)*r,0,k];v.push(P(a,.735,.8),P(b,.735,.8),P(b,.76,.8),P(a,.735,.8),P(b,.76,.8),P(a,.76,.8),P(a,.735,.28),P(a,.30,0),P(b,.30,0),P(a,.735,.28),P(b,.30,0),P(b,.735,.28));}
  const ir=live([light(ray,'#9a7bff',.55),light(v,'#58e0e0',.30)],[0,Y+.06,-.66]);ir.o.userData.aura=true;const ch=o.eq&&o.eq.chest;/* the ring of the Wide Door is iris enough */if(!(ch&&ch.id==='e_golem'))X.put('root',ir.o);X.ticks.push(t=>{ir.i.rotation.z=t*.06;ir.i.scale.set(1,open(t),1);});
  const pts=[];for(let i=0;i<14;i++){const u=.08+i/13*.84;pts.push(lid(i%2?1:-1,i%2?up:lo)(u,0));}X.fx('root',fx('stardust',{color:'#ffffff',color2:'#9a7bff',n:16,pts,size:[.12,.08,.08],speed:.6,scale:.95,seed:5}));
  return X.out([]);}
