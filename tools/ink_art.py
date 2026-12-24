# original ink-wash art, made from noise: mountains, sun, brush strokes, enso ring, seal. Alpha masks (white + alpha) so CSS gives the colour
import numpy as np;from PIL import Image,ImageFilter
rng=np.random.default_rng(11)
def n1(n,cells,seed):
    r=np.random.default_rng(seed);k=r.random(cells+3);x=np.linspace(0,cells,n,endpoint=False);i=x.astype(int);f=x-i;f=f*f*(3-2*f);return k[i]*(1-f)+k[i+1]*f
def fbm1(n,c,seed,o=6):
    v=np.zeros(n);a=1;t=0
    for j in range(o):v+=a*n1(n,c*2**j,seed+j*7);t+=a;a*=.5
    return v/t
def n2(h,w,cy,cx,seed):
    r=np.random.default_rng(seed);k=r.random((cy+2,cx+2)).astype('f4');im=Image.fromarray((k*255).astype('u1')).resize((int(w*(cx+2)/cx),int(h*(cy+2)/cy)),Image.BICUBIC);return np.asarray(im)[:h,:w]/255.
def fbm2(h,w,cy,cx,seed,o=5):
    v=0;a=1;t=0
    for j in range(o):v=v+a*n2(h,w,min(cy*2**j,h//2),min(cx*2**j,w//2),seed+j);t+=a;a*=.55
    return v/t
def sm(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def mask(a,p,q=70,aq=100):
    a=np.clip(a,0,1);im=np.zeros(a.shape+(4,),'u1');im[...,:3]=255;im[...,3]=(a*255).astype('u1');Image.fromarray(im).save('/home/claude/rel/ink/'+p,quality=q,alpha_quality=aq,method=6)
# --- mountains: far to near, each dissolving into mist below its ridge
W,H=900,1000;Y=np.arange(H)[:,None];out=np.zeros((H,W))
L=[(.30,.20,3,.26,21,.26),(.44,.22,3,.42,55,.30),(.60,.20,4,.62,90,.34),(.76,.14,5,.95,130,.40)]
tex=fbm2(H,W,14,5,3);
for base,amp,c,op,sd,fade in L:
    r=fbm1(W,c,sd,7);r=(r-r.min())/(r.max()-r.min());peak=np.abs(fbm1(W,c*2,sd+400,5)-.5)*2
    y=(base-amp*(r**1.7)+.05*peak*amp)*H;d=(Y-y[None,:])/H
    edge=sm(-.0015,.0025,d);wash=np.exp(-np.clip(d,0,1)/(fade*.42));dry=sm(.30,.62,tex+.35*wash)
    # brush folds that run down from the ridge
    folds=np.stack([np.roll(fbm1(W,60,sd+9,4),int(k*.35)) for k in range(H)]);
    a=edge*op*(wash*(.62+.38*dry)*(.72+.56*(folds-.5)+.14))
    out=out*(1-np.clip(edge*(.9*wash+.05),0,1))+a
out*=sm(1,.93,Y/H)
mask(out,'hills.webp',62,88)
# --- sun: one loaded brush, uneven edge, dry inside
S=640;yy,xx=np.mgrid[0:S,0:S]/S-.5;r=np.hypot(xx,yy);th=np.arctan2(yy,xx)
e=.44+.012*(fbm2(S,S,5,5,70)-.5)*4;tx=fbm2(S,S,8,30,77);a=sm(0,.012,e-r)*(.80+.20*sm(.35,.6,tx));a*=1-.55*sm(.60,.72,fbm2(S,S,3,60,81))*sm(.1,.42,r)
mask(a,'sun.webp',60)
# --- brush stroke: wet on the left, bristles and dry on the right
def stroke(w,h,seed,dry=.62,thick=.40):
    x=np.linspace(0,1,w)[None,:];y=(np.linspace(-1,1,h))[:,None]
    mid=.10*(fbm1(w,2,seed)-.5)[None,:];top=thick*2+.10*(fbm1(w,7,seed+1)-.5)*2;bot=thick*2+.10*(fbm1(w,6,seed+2)-.5)*2
    d=np.minimum(y-mid+top[None,:],bot[None,:]-(y-mid));body=sm(0,.05,d)
    br=np.random.default_rng(seed).random(h);br=np.convolve(br,np.ones(3)/3,'same');br=(br-br.min())/(br.max()-br.min())
    lines=br[:,None]*.75+.25*fbm2(h,w,max(4,h//4),10,seed+5,4);end=sm(dry,1.0,x);bris=sm(end*.95,end*.95+.10,lines+.02)
    st=.012+.03*fbm1(h,6,seed+8)[:,None];en=1-.16*(br[:,None]**2)-.01
    return body*bris*sm(0,.012,x-st)*sm(0,.02,en-x)*(.90+.10*fbm2(h,w,6,20,seed+6))
mask(stroke(900,150,5,.70,.44),'stroke.webp',70)
mask(stroke(1000,44,9,.80,.40),'line.webp',70)
# --- a full button: painted all the way, only the edges are rough
w,h=700,130;x=np.linspace(0,1,w)[None,:];y=np.linspace(-1,1,h)[:,None];br=np.random.default_rng(3).random(h);br=np.convolve(br,np.ones(5)/5,'same')
d=np.minimum(y+.90+.09*(fbm1(w,9,31)-.5)[None,:]*2,.90+.09*(fbm1(w,8,41)-.5)[None,:]*2-y);l=x-(.010+.022*br[:,None]);r2=.992-.045*np.roll(br,9)[:,None]-x
a=sm(0,.04,d)*sm(0,.008,l)*sm(0,.012,r2)*(.94+.06*fbm2(h,w,8,16,50));mask(a,'btn.webp',72)
# --- enso: one turn of the brush, starts wet at the lower left, ends dry
S=256;yy,xx=np.mgrid[0:S,0:S]/S-.5;r=np.hypot(xx,yy);t=((np.arctan2(xx,-yy)/(2*np.pi))-.60)%1
R=.375+.018*np.sin(t*7);wd=.070*(1-.55*t)+.008;bri=fbm1(400,60,63,2);k=np.clip(((r-R)/wd*.5+.5)*399,0,399).astype(int);dr=sm(.45,1,t)
a=sm(0,.018,wd-np.abs(r-R))*sm(dr*.9,dr*.9+.12,bri[k]+.12)*sm(0,.012,t)*sm(0,.03,.965-t);mask(a,'enso.webp',80)
# --- seal: a carved stone stamp, edges worn
S=160;yy,xx=np.mgrid[0:S,0:S]/S*2-1;q=(np.abs(xx)**7+np.abs(yy)**7)**(1/7);e=.90+.10*(fbm2(S,S,9,9,91)-.5)*1.6;a=sm(0,.03,e-q)*(1-.75*sm(.70,.76,fbm2(S,S,26,26,97,3)));mask(a,'seal.webp',80)
# --- torn wet edge under the hero picture
w,h=900,70;y=np.linspace(0,1,h)[:,None];e=.55+.75*(fbm1(w,5,120,6)-.5)[None,:];a=sm(-.03,.03,y-e)*1.0;a=np.maximum(a,.55*sm(-.22,.05,y-e)*sm(.42,.62,fbm2(h,w,5,60,130)));a[-4:]=1;mask(a,'edge.webp',70)
