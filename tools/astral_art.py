import numpy as np;from PIL import Image,ImageFilter,ImageDraw
W,H=800,1720;O='art/';import os;os.makedirs(O,exist_ok=True)
def n2(cy,cx,s):
    r=np.random.default_rng(s);k=(r.random((cy+3,cx+3))*255).astype('u1');return np.asarray(Image.fromarray(k).resize((W*(cx+3)//cx,H*(cy+3)//cy),Image.BICUBIC))[:H,:W]/255.
def fbm(cy,cx,s,o=6,p=.55):
    v=0;a=1;t=0
    for j in range(o):v=v+a*n2(cy*2**j,cx*2**j,s+j);t+=a;a*=p
    return v/t
def bl(a,r):return np.asarray(Image.fromarray((np.clip(a,0,1)*255).astype('u1')).filter(ImageFilter.GaussianBlur(r)))/255.
def sm(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
Y,X=np.mgrid[0:H,0:W].astype('f4')
# astral: nebula, stars, planet with lit rim, constellations
neb=fbm(6,3,60,7);n3=fbm(5,3,80,6);band=np.exp(-((Y-X*1.1-250)/520)**2)
c=np.zeros((H,W,3));c+=np.array([.028,.030,.085]);a=sm(.42,.8,neb)*(.35+band);b=sm(.45,.8,n3)*(.3+band)
c+=a[...,None]*np.array([.32,.12,.55])+b[...,None]*np.array([.03,.32,.42])
cx,cy,R=690,-40,330;d=np.hypot(X-cx,Y-cy);L=np.clip((-(X-cx)*.55+(Y-cy)*.83)/R,-1,1)
ins=sm(1.5,-1.5,d-R);z=np.sqrt(np.clip(1-(d/R)**2,0,1));tex=fbm(26,5,90,6);bands=.5+.5*np.sin((Y+X*.35)*.035+6*tex)
sh=sm(-.05,.95,L)*(.55+.45*z);pl=np.stack([.95*sh*(.55+.4*bands),.62*sh*(.5+.5*bands),.98*sh*(.75+.25*bands)],-1)
c=c*(1-ins[...,None])+ins[...,None]*(pl+.012);atm=np.exp(-np.clip(d-R,0,None)/26)*(1-ins)*sm(-.2,1,L);c+=atm[...,None]*np.array([.75,.45,1.])*.8
# ring
u=(X-cx)*.94+(Y-cy)*.34;v=-(X-cx)*.34+(Y-cy)*.94;q=np.hypot(u/1.0,v/.20);ring=sm(400,410,q)*sm(575,560,q)*(.45+.55*np.abs(np.sin(q*.16))*(.6+.4*np.sin(q*.05)));fr=(v>0)|(ins<.5)
c+=(ring*fr)[...,None]*np.array([.62,.5,.85])*.62
im=Image.fromarray((np.clip(c,0,1)*255).astype('u1')).resize((W*2,H*2));D=ImageDraw.Draw(im,'RGBA');r=np.random.default_rng(4)
for i in range(900):
    x,y=r.uniform(0,W*2),r.uniform(0,H*2)
    if np.hypot(x/2-cx,y/2-cy)<R+4:continue
    s=r.pareto(3)*1.1+.7;s=min(s,3.6);D.ellipse([x-s,y-s,x+s,y+s],fill=(235,235,255,int(r.uniform(70,235))))
im.resize((W,H),Image.LANCZOS).save(O+'astral.jpg',quality=88)
# astral by day: a pale morning sky with the same planet
neb=fbm(6,3,60,7);n3=fbm(5,3,80,6);t=(Y/H)[...,None]
c=(1-t)*np.array([.80,.78,.97])+t*np.array([.985,.90,.91]);a=sm(.45,.8,neb)[...,None];b=sm(.48,.8,n3)[...,None]
c=c*(1-a*.55)+a*.55*np.array([.72,.66,.98]);c=c*(1-b*.5)+b*.5*np.array([.80,.93,1.])
pl=np.stack([.80+.14*bands,.68+.16*bands,.93+.05*bands],-1)*(.80+.22*sh[...,None]);c=c*(1-ins[...,None])+ins[...,None]*pl
c=c*(1-(ring*fr)[...,None]*.55)+(ring*fr)[...,None]*.55*np.array([1.,.98,1.])
im=Image.fromarray((np.clip(c,0,1)*255).astype('u1')).resize((W*2,H*2));D=ImageDraw.Draw(im,'RGBA');r=np.random.default_rng(4)
for i in range(420):
    x,y=r.uniform(0,W*2),r.uniform(0,H*2);s=min(r.pareto(3)*1.3+.9,4.2);D.ellipse([x-s,y-s,x+s,y+s],fill=(255,255,255,int(r.uniform(120,255))))
im.resize((W,H),Image.LANCZOS).save(O+'astral-day.jpg',quality=88)
