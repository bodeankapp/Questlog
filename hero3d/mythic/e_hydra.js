/* Fang of the Silent Feed: a fang cut from starlight in a claw of violet gold. Two white serpents wind round the hero, one each way, and rest their heads at his shoulders.
   Behind him six long fangs of light hang still in the air, like folded wings. Effect: quiet stars. */
import {THREE,geo,group,place,PI,kit,light,live,ramp,sat} from './g2.js';
import {spot,cord,serpents,head,fang} from './m_hydra.js';import {fx} from '../fx.js';
export function build(o){const X=kit(o),p=spot(o,1.12),e=fang({jade:'#cfd3ee',jade2:'#ffffff',gold:'#b98cff',glow:'#a06bff',claw:'#e2ccff',stone:['#6a45d8','#b79bff','#ffffff']});
  X.put('torso',cord(p,'#c9cdea','#c59bff'));place(e.o,p.at,null,p.k);X.put('torso',e.o);X.ticks.push(e.tick);
  /* the serpents: the same path, mirrored */
  const cA=ramp([[0,'#5a3fc0'],[.25,'#8f7bf0'],[.60,'#dcd8ff'],[1,'#ffffff']]),cB=ramp([[0,'#1f7fae'],[.25,'#55c8d8'],[.60,'#cdf6f4'],[1,'#ffffff']]),R=u=>.056*Math.min(1,u*2.8)*(1-.36*sat((u-.86)/.14));
  const h1=head(.92,'#8d7bea','#ffffff','#7a3cff',{horn:1}),h2=head(.92,'#59b6cc','#ffffff','#00a6b8',{horn:1});
  const coil=d=>(u,t)=>{const v=1-u,sw=.12*Math.sin(t*.42+(d>0?0:1.6)),a=.78+sw*(.4+.6*u)+v*PI*2*1.12,w=Math.sin(v*18+t*1.4+(d>0?0:2)),r=(d>0?.96:1.06)+.045*w*Math.min(1,v*4);return [d*Math.sin(a)*r,2.42-1.95*Math.pow(v,.88)+.04*Math.sin(v*13+t+(d>0?0:1))+(u>.9?.10*sat((u-.9)*10):0),Math.cos(a)*r*.90-.06];};
  const S=serpents([{seg:36,head:h1,look:[-.30,-.10,1],turn:.75,col:cA,R,path:coil(1)},{seg:36,head:h2,look:[.30,-.10,1],turn:.75,col:cB,R,path:coil(-1)}]);X.put('root',S.o,h1,h2);X.ticks.push(S.tick);
  /* the fangs of light */
  const F=(l,w)=>{const P=[],n=7,at=u=>{const b=w*Math.sin(Math.pow(1-u,.6)*PI*.86+.18)*(1-u*.2),c=.16*l*u*u;return [[c-b,-l*.5+l*(1-u)-l*.0,0],[c+b*.8,-l*.5+l*(1-u),0],[c,-l*.5+l*(1-u),0]];};
    for(let i=0;i<n;i++){const a=at(i/n),b=at((i+1)/n),k=.10,m=.95;P.push([...a[0],k],[...b[0],k],[...b[2],m],[...a[0],k],[...b[2],m],[...a[2],m],[...a[1],k],[...a[2],m],[...b[2],m],[...a[1],k],[...b[2],m],[...b[1],k]);}return P;};
  [[.62,2.62,1.05,.085,.34],[.94,2.22,.92,.075,.62],[1.14,1.76,.74,.062,.92]].forEach(([x,y,l,w,r],i)=>[1,-1].forEach(d=>{const g=live([light(F(l,w),i%2?'#58d8e0':'#a88bff',.62)],[d*x,y,-.62-.05*i],[0,d<0?PI:0,-d*0+r*(d>0?1:1)]);g.o.userData.aura=true;X.put('root',g.o);X.ticks.push(t=>{g.i.position.y=.035*Math.sin(t*.8+i*1.1+(d>0?0:.5));});}));
  X.fx('root',fx('stardust',{color:'#ffffff',color2:'#9a7bff',n:16,at:[0,1.6,-.2],r:1.1,size:[2.2,2.0,1.2],speed:.6,scale:.95,seed:5}));
  return X.out([]);}
