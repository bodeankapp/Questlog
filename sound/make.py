"""Herobit: the sounds of the fight, made from nothing (no recordings, nobody else's work).
Every blow is built like in big action games: a crack of a few ms, a body, a deep drop, the material (steel, stone, magic), and the room.
python3 sound/make.py  ->  sfx-data.js (mp3, base64). WAVs for listening: python3 sound/make.py /some/folder"""
import numpy as np, subprocess, base64, sys, os, json, tempfile
from scipy.signal import butter, sosfilt, stft, istft, fftconvolve
SR=44100; rng=np.random.default_rng(4); OUT={}
n_=lambda s:int(round(s*SR)); T=lambda s:np.arange(n_(s))/SR
db=lambda d:10**(d/20)
def flt(x,kind,f,o=2):
    f=np.clip(f,20,SR*.48); return sosfilt(butter(o,f,kind,fs=SR,output='sos'),x)
hp=lambda x,f,o=2:flt(x,'high',f,o); lp=lambda x,f,o=2:flt(x,'low',f,o)
bp=lambda x,a,b,o=2:flt(x,'band',[a,b],o)
def noise(s): return rng.standard_normal(n_(s))
def env(s,a,d,p=1.0):
    """fast attack a, then falls: -60 dB after d"""
    t=T(s); return np.minimum(1,t/max(a,1e-4))**p*np.exp(-6.9*np.maximum(0,t-a)/d)
def bell(s,at,w0,w1,p=2.0):
    """swells to `at` and dies again (w0 before, w1 after)"""
    t=T(s)-at; return np.exp(-np.abs(t/np.where(t<0,w0,w1))**p)
def sat(x,k): return np.tanh(x*k)/np.tanh(k)
def norm(x,p=1.0): return x*(p/(np.max(np.abs(x))+1e-9))
def mix(s,*L):
    y=np.zeros(n_(s))
    for at,g,x in L:
        i=n_(at); m=min(len(x),len(y)-i)
        if m>0: y[i:i+m]+=g*x[:m]
    return y
def air(s,cf,bw,am,tilt=0.0):
    """moving air: noise whose colour slides. cf, bw(octaves), am = functions of t"""
    x=noise(s+.1); f,t,Z=stft(x,SR,nperseg=512,noverlap=448); tt=np.clip(t,0,s); lf=np.log2(np.maximum(f,20))[:,None]
    G=np.exp(-((lf-np.log2(cf(tt))[None,:])/bw(tt)[None,:])**2)*(np.maximum(f,60)[:,None]/2000)**tilt
    _,y=istft(Z*G,SR,nperseg=512,noverlap=448); y=y[:n_(s)]; y=np.pad(y,(0,n_(s)-len(y)))
    r=np.sqrt(lp(y*y,30,1).clip(1e-12)); y=y/(r+np.median(r)*.3)*.35   # even strength, then our own curve
    return y*am(T(s))
def drop(s,f0,f1,fall,d,k=2.2):
    """the punch in the stomach: a tone that falls. Driven, so that small phone speakers have something of it to play"""
    t=T(s); f=f1+(f0-f1)*np.exp(-t/fall); return sat(np.sin(2*np.pi*np.cumsum(f)/SR)*env(s,.0012,d),k)
def click(b=3000,s=.012): return norm(hp(noise(s)*np.exp(-T(s)/.0016),b))
def modes(s,f0,n,d,bright=1.0,spread=.012,lo=0,hi=16000):
    """struck metal: many tones that do not fit together, high ones die first, each a pair that beats"""
    t=T(s); y=np.zeros(len(t)); k=np.arange(n)
    r=((k+1.5)**2/2.25)**.72*(1+rng.uniform(-.05,.05,n))
    for i in range(n):
        f=f0*r[i]
        if f>hi or f<lo: continue
        a=bright**i/(1+i*.16)*rng.uniform(.5,1); dd=d*(f0/f)**.42*rng.uniform(.7,1.25)
        for q in (-1,1): y+=a*np.sin(2*np.pi*f*(1+q*spread*rng.uniform(.05,.5))*t+rng.uniform(0,6.28))*np.exp(-6.9*t/dd)
    return norm(y)
def grit(s,rate,d,lo,hi,fall=1.0):
    """splinters: a rain of tiny knocks that thins out"""
    y=np.zeros(n_(s)); m=int(rate*s); at=(rng.random(m)**1.9)*s*.95
    for a in at:
        L=rng.uniform(.003,.016); x=noise(L)*np.exp(-T(L)/(L*.22)); c=np.exp(rng.uniform(np.log(lo),np.log(hi))); x=bp(np.pad(x,(0,200)),c*.75,min(c*1.35,19000),1)
        i=n_(a); e=min(len(y),i+len(x)); y[i:e]+=norm(x[:e-i])*np.exp(-6.9*a/d*fall)*rng.uniform(.25,1)
    return norm(y)
def room(x,wet=.22,size=1.0,dark=5200,pre=.011,width=1.0):
    """the arena: a stone hall. Returns stereo"""
    L=n_(1.15*size); t=np.arange(L)/SR; o=[]
    for c in range(2):
        g=np.random.default_rng(90+c); h=g.standard_normal(L); lo_=lp(h,900,1)*np.exp(-6.9*t/(1.05*size)); hi_=lp(hp(h,900,1),dark,1)*np.exp(-6.9*t/(.55*size)); h=(lo_*.8+hi_)*np.minimum(1,t/.006)
        for k in range(9): h[n_(.007+g.uniform(0,.05)*size)]+=g.choice([-1,1])*g.uniform(3,8)*(1-k*.07)
        h/=np.sqrt(np.sum(h*h)); w=fftconvolve(hp(x,130,1),h)[:len(x)]; w=np.concatenate([np.zeros(n_(pre)),w])[:len(x)]; o.append(w)
    m=(o[0]+o[1])/2; return np.stack([x+wet*(m+(o[0]-m)*width),x+wet*(m+(o[1]-m)*width)])
"""the balance per kind of sound: how loud each part of the range should be (dB of the whole, first 350 ms). A phone speaker plays almost nothing under 300 Hz,
so weight must also sit in the middle, and the crack on top has to stay"""
BANDS=[120,500,2000,6000]
BAL=dict(blade=(-40,-15,-5,-4,-6),heavy=(-24,-6,-3,-8,-15),hit=(-7,-5,-5.5,-7,-10),smash=(-5.5,-4.5,-5.5,-9,-14),arrow=(-11,-4.5,-4.5,-7,-11),burst=(-7,-5.5,-5.5,-6.5,-9.5),fist=(-7,-4,-5,-9,-15),crit=(-5,-5.5,-6.5,-7.5,-10.5),
 loose=(-14,-5,-5,-5,-9),cast=(-14,-5,-5.5,-5.5,-8.5),block=(-12,-5.5,-4,-6,-10),hurt=(-6,-4,-5.5,-10,-15),fall=(-6,-4,-5.5,-9,-14),run=(-9,-4,-5,-8,-15),roar=(-7,-3.5,-4.5,-10,-19),growl=(-8,-3.5,-4.5,-10,-19),rage=(-6,-4,-4.5,-9.5,-18),
 slam=(-4,-4.5,-6.5,-10,-15),claw=(-12,-6,-5.5,-4.5,-7.5),bolt=(-11,-4,-4.5,-7,-13),phase=(-5.5,-5,-5.5,-8,-11),pet=(-22,-4,-4.5,-7,-11),crack=(-20,-5,-4,-5.5,-8.5),shat=(-5,-5.5,-6,-7,-9.5),rise=(-17,-6,-3.5,-7,-14),victory=(-8,-4.5,-4,-9,-15),defeat=(-9,-3.5,-4,-13,-22))
BAL['potion']=(-22,-6,-3.5,-6.5,-11); BAL['break']=BAL.pop('shat')
def balance(y,name):
    B=BAL.get(name.rstrip('0123456789')) or BAL.get(name[:4])
    if not B: return y
    music=name[:3] in('vic','def'); m=y.mean(0) if music else y.mean(0)[:n_(.35)]
    F=np.abs(np.fft.rfft(m))**2; fr=np.fft.rfftfreq(len(m),1/SR); e=[0]+BANDS+[22050]; have=[10*np.log10(F[(fr>=e[i])&(fr<e[i+1])].sum()/F.sum()+1e-9) for i in range(5)]
    g=np.clip(np.array(B)-np.array(have),-16,15); c=np.log2([70,250,1000,3500,9000]); N=y.shape[1]; f2=np.fft.rfftfreq(N*2,1/SR); G=10**(np.interp(np.log2(np.maximum(f2,20)),c,g)/20)
    # minimum phase: the crack stays at the very start, no pre-echo
    L=16384; w=np.linspace(0,SR/2,L//2+1); H=np.interp(w,f2,G); cep=np.fft.irfft(np.log(H)); cep[1:L//2]*=2; cep[L//2+1:]=0; h=np.fft.irfft(np.exp(np.fft.rfft(cep)))[:4096]; h*=np.linspace(1,0,4096)**.5
    return np.stack([fftconvolve(c_,h)[:N] for c_ in y])
def fin(name,y,loud,drive=1.4,fade=.05,peak=.93):
    """glue, loudness (rms of the strongest 60 ms, dBFS), a soft ceiling"""
    if y.ndim==1: y=np.stack([y,y])
    y=np.stack([hp(c,32) for c in y]); y=y/np.max(np.abs(y)); y=sat(y,drive); y=balance(balance(y,name),name)
    ear=np.stack([hp(c,300,1) for c in y]) # what a phone gives back
    m=np.max(np.convolve((ear**2).mean(0),np.ones(n_(.06))/n_(.06),'same'))**.5; y=y*db(loud)/m
    k=.72; a=np.abs(y); y=np.where(a>k,np.sign(y)*(k+(peak-k)*np.tanh((a-k)/(peak-k))),y)
    e=np.max(np.abs(y),0); last=len(e)-np.argmax(e[::-1]>db(-52)); y=y[:,:min(len(e),last+n_(.02))]; f=min(n_(fade),y.shape[1]//3); y[:,-f:]*=np.linspace(1,0,f)**1.5; OUT[name]=y
P=lambda *a:a

# ---------- swings. The loudest moment is at PEAK s, the blow lands right after ----------
PEAK=.16
for i in range(3):
    s=.36; k=[1,1.12,.9][i]
    a=air(s,lambda t:k*(700+5200*np.exp(-((t-PEAK)/.055)**2)),lambda t:np.full_like(t,.55),lambda t:bell(s,PEAK,.055,.045))
    b=air(s,lambda t:k*(260+700*np.exp(-((t-PEAK)/.07)**2)),lambda t:np.full_like(t,.6),lambda t:bell(s,PEAK,.07,.05))
    sh=modes(s,2350*k,16,.5,.95,.004,1800,15000)*bell(s,PEAK+.01,.035,.09)   # the edge that sings
    fin('blade%d'%i,room(mix(s,(0,1,a),(0,.8,b),(0,.10,hp(sh,2500))),.14,.6),-17)
for i in range(2):
    s=.42; k=[1,.86][i]
    a=air(s,lambda t:k*(150+520*np.exp(-((t-PEAK)/.08)**2)),lambda t:np.full_like(t,.7),lambda t:bell(s,PEAK,.09,.06))
    b=air(s,lambda t:k*(500+2100*np.exp(-((t-PEAK)/.06)**2)),lambda t:np.full_like(t,.6),lambda t:bell(s,PEAK,.06,.05))
    fin('heavy%d'%i,room(mix(s,(0,1,a),(0,.6,b)),.14,.6),-15.5)
# ---------- blows ----------
def punch(s,f0=235,f1=52,k=2.4,d=.34): return drop(s,f0,f1,.030,d,k)
def smack(s,c=420,d=.07):  # the meat: a short thick slap in the middle, where phone speakers are strong
    x=noise(s); return norm(bp(x,c*.5,c*2.1,1)*env(s,.0015,d)+.5*bp(x,c*2.2,c*6,1)*env(s,.001,d*.5))
for i in range(4):  # steel in a body
    s=.95; k=[1,1.1,.92,1.04][i]
    cut=air(.2,lambda t:np.maximum(1500,k*(9500-42000*t)),lambda t:np.full_like(t,.75),lambda t:env(.2,.001,.11))
    y=mix(s,(0,.75,click(3500)),(0,1.0,punch(s,250*k,56*k)),(.002,.85,smack(s,460*k,.085)),(.001,.75,norm(cut)),(.003,.20,modes(s,1250*k,22,.42,.93,.008,900)),(.012,.28,grit(.28,190,.22,1400,8000)))
    fin('hit%d'%i,room(y,.20,.8),-10.5,2.0)
for i in range(3):  # hammer: heavier, stone and iron
    s=1.15; k=[1,.9,1.1][i]
    y=mix(s,(0,.8,click(2200)),(0,1.25,punch(s,210*k,43*k,3,.5)),(.001,1.0,smack(s,270*k,.13)),(.002,.32,modes(s,410*k,18,.5,.9,.01,300,9000)),(.006,.55,grit(.45,230,.34,500,5200)),(.03,.35,lp(noise(.5),240)*env(.5,.01,.42)*2))
    fin('smash%d'%i,room(y,.24,1),-9.2,2.3)
for i in range(2):  # arrow: a hard tock, then the shaft trembles
    s=.8; k=[1,1.12][i]; t=T(.4); wob=np.sin(2*np.pi*(178*k)*t+2.2*np.sin(2*np.pi*31*t))*env(.4,.002,.30)
    y=mix(s,(0,1.0,click(2600)),(0,.95,punch(s,300*k,72,2.2,.2)),(.001,.9,smack(s,820*k,.05)),(.002,.35,modes(s,690*k,7,.09,.75,.004)),(.010,.30,sat(wob,2)),(.004,.25,grit(.18,220,.14,1800,8000)))
    fin('arrow%d'%i,room(y,.18,.7),-11,1.8)
def glass(s,base,n,d,span=.10):
    t=T(s); y=np.zeros(n_(s))
    for j in range(n):
        f=base*2**(rng.choice([0,3,7,10,12,15,19,22,24])/12)*(1+rng.uniform(-.006,.006)); a=rng.uniform(0,span); L=np.maximum(0,t-a)
        y+=(t>=a)*np.sin(2*np.pi*f*L+1.4*np.exp(-L*30)*np.sin(2*np.pi*f*2.76*L))*np.exp(-6.9*L/(d*rng.uniform(.5,1.1)))*np.minimum(1,L/.002)*rng.uniform(.3,1)
    return norm(y)
def zap(s,rate,lo,hi): # electricity: broken noise
    x=hp(noise(s),lo); g=(lp(np.repeat(rng.random(int(s*rate)+2),int(SR/rate)+1)[:n_(s)],rate*2,1)>.55).astype(float); return norm(lp(x*lp(g,2500,1),hi))
for i in range(2):  # magic bursts
    s=1.25; k=[1,1.12][i]
    bl=air(.6,lambda t:k*np.maximum(260,5200*np.exp(-t*9)),lambda t:np.full_like(t,1.0),lambda t:env(.6,.002,.42))
    y=mix(s,(0,.6,click(4000)),(0,1.1,punch(s,330*k,50,2.4,.42)),(0,.9,norm(bl)),(.004,.42,zap(.32,190,1800,14000)*env(.32,.002,.26)),(.012,.30,glass(1.0,1175*k,14,.75)),(.002,.5,smack(s,360,.1)))
    fin('burst%d'%i,room(y,.32,1.2,8000),-10.3,1.9)
for i in range(2):
    s=.75; k=[1,1.13][i]; y=mix(s,(0,.6,click(2500)),(0,1.1,punch(s,230*k,60,2.6,.26)),(0,1.1,smack(s,340*k,.09)),(.006,.35,grit(.15,160,.12,600,3800)))
    fin('fist%d'%i,room(y,.18,.7),-10.6,2.2)
# crit: goes ON TOP of the blow. Sub drop, steel screaming, debris, a wide tail
for i in range(2):
    s=1.9; k=[1,.93][i]
    sub=drop(s,150*k,34,.11,1.0,3); slash=air(.5,lambda t:np.maximum(1300,12500*np.exp(-t*7)),lambda t:np.full_like(t,.8),lambda t:env(.5,.001,.34))
    y=mix(s,(0,1,click(3000)),(0,1.35,sub),(0,1.0,smack(s,240*k,.16)),(0,.85,norm(slash)),(.004,.34,modes(s,980*k,30,1.05,.95,.012,700)),(.02,.42,grit(.8,170,.6,700,7500)),(.085,.55,drop(1.2,95,38,.06,.6,2.5)))
    fin('crit%d'%i,room(y,.34,1.5),-7.6,2.4,.2)
# ---------- bow ----------
def creak(s,r0,r1):
    y=np.zeros(n_(s)); t=0
    while t<s-.02:
        u=t/s; L=.014; x=np.sin(2*np.pi*(620+520*u)*T(L)*rng.uniform(.93,1.07))*np.exp(-T(L)/.0028)+.4*hp(noise(L),2200)*np.exp(-T(L)/.001); i=n_(t); y[i:i+len(x)]+=x[:len(y)-i]*rng.uniform(.45,1)*(.35+.65*u); t+=1/(r0+(r1-r0)*u)*rng.uniform(.75,1.3)
    return norm(y)
s=.5; ten=np.sin(2*np.pi*np.cumsum(88+60*(T(s)/s)**1.5)/SR); fin('draw',room(mix(s,(0,1,creak(.36,45,120)),(0,.30,bp(noise(.4),1500,5200)*bell(.4,.2,.14,.1)),(0,.16,sat(ten,3)*bell(s,.33,.2,.05))),.10,.5),-18.5)
for i in range(2):
    s=.62; k=[1,1.08][i]; t=T(.34); st=sum(np.sin(2*np.pi*h*(142*k)*(1+.05*np.exp(-t/.02))*t)*np.exp(-6.9*t/(.30/h**.6))/h**.75 for h in range(1,15))
    fly=air(.34,lambda t:k*(5200-8600*t).clip(1700),lambda t:np.full_like(t,.42),lambda t:bell(.34,.05,.03,.12))
    y=mix(s,(0,1,click(2800)),(0,.75,sat(norm(st),2.5)*np.minimum(1,t/.0008)),(0,.8,smack(s,620*k,.045)),(.006,.75,fly),(0,.6,punch(s,210,78,2,.11)))
    fin('loose%d'%i,room(y,.15,.6),-12.5,1.8)
# ---------- magic ----------
s=.62; t=T(s); u=t/s
ch=sum(np.sin(2*np.pi*np.cumsum(f*2**(u*1.0))/SR+3*u*np.sin(2*np.pi*f*1.5*t)) for f in (146,220,293))*u**1.8*(1-np.exp((t-s+.03)/.008)).clip(0)
fin('charge',room(mix(s,(0,.6,norm(ch)),(0,.9,air(s,lambda t:400*2**(t/s*3.7),lambda t:np.full_like(t,.6),lambda t:(t/s)**1.7)),(0,.28,glass(s,1760,16,.35,.5)*(.2+u)),(0,.3,zap(s,120,2500,14000)*u**2)),.3,1.1,9000),-17)
for i in range(2):
    s=.8; k=[1,1.1][i]; y=mix(s,(0,.8,click(3500)),(0,.9,punch(s,420*k,85,2.2,.2)),(0,1,air(.5,lambda t:k*(900+7000*np.exp(-t*8)),lambda t:np.full_like(t,.7),lambda t:env(.5,.004,.34))),(0,.35,zap(.25,240,2200,15000)*env(.25,.002,.2)),(.0,.28,glass(.7,1568*k,9,.5,.05)))
    fin('cast%d'%i,room(y,.28,1.1,9000),-12.8,1.7)
# ---------- shield, his own pain, falling ----------
for i in range(3):
    s=1.1; k=[1,1.12,.9][i]; y=mix(s,(0,1,click(3800)),(0,.8,modes(s,560*k,30,.8,.965,.012,400)),(0,.35,modes(s,1730*k,14,.55,.97,.006)),(0,.75,punch(s,220*k,75,2.2,.16)),(0,.6,smack(s,700*k,.05)),(.003,.22,grit(.22,260,.18,3500,12000)))
    fin('block%d'%i,room(y,.24,.9,9000),-12.3,1.7)
for i in range(3):
    s=.85; k=[1,.9,1.1][i]; y=mix(s,(0,.55,click(1800)),(0,1.2,punch(s,185*k,50,2.7,.34)),(0,1.0,smack(s,250*k,.11)),(.004,.22,modes(s,820*k,14,.16,.9,.01)),(.012,.3,grit(.2,150,.16,900,5200)))
    fin('hurt%d'%i,room(y,.18,.8),-11,2.2)
s=1.3; fin('hurtbig',room(mix(s,(0,.8,click(1800)),(0,1.4,drop(s,170,38,.06,.7,3)),(0,1.1,smack(s,210,.17)),(.003,.3,modes(s,470,20,.4,.92,.01)),(.015,.45,grit(.5,190,.4,500,5200)),(.09,.4,drop(.6,90,42,.04,.35))),.28,1.2),-8.8,2.4)
s=1.3; step=lambda f,g:mix(.4,(0,1.2*g,drop(.4,130*f,48*f,.03,.24,2.6)),(0,g,smack(.4,230*f,.09)),(.01,.5*g,modes(.4,900*f,16,.16,.92,.012)),(.01,.5*g,grit(.25,200,.2,1200,8000)))
fin('fall',room(mix(s,(0,.6,step(1.15,1)),(.40,1.0,step(.85,1)),(.52,.4,step(1.3,1))),.24,1),-11.5,1.9)
s=.36; stp=lambda k:mix(.12,(0,1,drop(.12,150*k,60,.02,.09,2)),(0,.6,smack(.12,380*k,.035)),(.003,.35,grit(.07,300,.06,1500,7000)))
fin('run',room(mix(s,(0,.7,stp(1)),(.095,.85,stp(1.12)),(.185,1,stp(.95)),(0,.35,bp(noise(.3),700,3200)*bell(.3,.14,.1,.07))),.1,.5),-18.5)
# ---------- the boss ----------
def throat(s,f,am,f1,f2,rough=.6,breath=.35):
    """a big animal: vocal folds that flutter, a throat that opens"""
    t=T(s); jit=lp(noise(s),22,1); jit/=np.std(jit); fl=lp(noise(s),70,1); fl/=np.std(fl); y=np.zeros(n_(s))
    for det,g in ((1,1),(.5,.9),(1.012,.7),(.749,.5)):
        ph=np.cumsum(f(t)*det*(1+.035*jit+.02*fl))/SR; y+=g*(2*(ph%1)-1+.6*np.sign(np.sin(2*np.pi*ph*.5)))
    y*=1+rough*np.clip(fl,-1.4,1.4); y=norm(y)+breath*noise(s)*.5; f_,tt,Z=stft(y,SR,nperseg=1024,noverlap=896); tt=np.clip(tt,0,s); G=np.zeros((len(f_),len(tt)))
    for c,w,g in ((f1,.38,1.0),(f2,.26,.75),(lambda t:f2(t)*2.05,.22,.42),(lambda t:f2(t)*3.4,.25,.20),(lambda t:np.full_like(t,95.),.7,.8)): G+=g*np.exp(-((np.log2(np.maximum(f_,20))[:,None]-np.log2(c(tt))[None,:])/w)**2)
    _,y=istft(Z*G,SR,nperseg=1024,noverlap=896); y=np.pad(y[:n_(s)],(0,max(0,n_(s)-len(y)))); return sat(norm(y),3.2)*am(t)
def roar(name,s,f0,loud,wet,punchy=0):
    hump=lambda t:np.sin(np.pi*np.clip(t/s,0,1)**.62); a=lambda t:np.minimum(1,t/.05)*np.clip(1-(t/s)**3.2,0,1)
    v=throat(s,lambda t:f0*(.8+.55*hump(t)),a,lambda t:330+430*hump(t),lambda t:900+620*hump(t)); w=throat(s,lambda t:f0*.5*(.85+.4*hump(t)),a,lambda t:210+210*hump(t),lambda t:620+300*hump(t),.8,.6)
    y=mix(s+.7,(0,1,v),(.015,.8,w),(0,.5*punchy,drop(1.,120,36,.09,.8,2.5))); fin(name,room(y,wet,1.7,4200),loud,1.8,.25)
roar('roar0',1.0,92,-11,.34,1); roar('roar1',1.05,74,-11,.34,1); roar('growl0',.42,104,-15,.22); roar('growl1',.45,84,-15,.22); roar('rage',1.35,82,-8.6,.40,2)
for i in range(2):  # he lands: the floor breaks
    s=1.6; k=[1,.92][i]; y=mix(s,(0,.7,click(1500)),(0,1.5,drop(s,135*k,31,.10,.95,3)),(0,1.1,smack(s,170*k,.22)),(.008,.75,grit(.95,210,.7,260,4200)),(.03,.55,lp(noise(1.),180)*env(1.,.02,.8)*2.4),(.004,.3,smack(s,900,.06)))
    fin('slam%d'%i,room(y,.32,1.5,4200),-8.8,2.5,.2)
for i in range(2):  # three claws, one after the other
    s=.6; rip=lambda k:mix(.3,(0,1,air(.22,lambda t:k*(6800-19000*t).clip(1300),lambda t:np.full_like(t,.5),lambda t:env(.22,.004,.13))),(0,.5,grit(.13,520,.12,1800,9000)),(.01,.6,smack(.3,520*k,.045)))
    fin('claw%d'%i,room(mix(s,(0,.8,rip(1.1)),(.045,.9,rip(1)),(.095,1,rip(.88)),(.02,.8,punch(s,200,66,2.4,.18))),.18,.8,8000),-12,1.9)
s=.55; fin('lunge',room(mix(s,(0,1,air(s,lambda t:110+900*np.exp(-((t-.24)/.10)**2),lambda t:np.full_like(t,.75),lambda t:bell(s,.24,.11,.08))),(0,.5,air(s,lambda t:300+2100*np.exp(-((t-.24)/.08)**2),lambda t:np.full_like(t,.6),lambda t:bell(s,.24,.09,.06)))),.16,.8),-15)
s=.7; t=T(s); bz=sat(np.sin(2*np.pi*np.cumsum(70+260*np.exp(-((t-.16)/.12)**2))/SR+4*np.sin(2*np.pi*37*t)),4)
fin('bolt',room(mix(s,(0,.55,bz*bell(s,.17,.10,.16)),(0,1,air(s,lambda t:500+3200*np.exp(-((t-.17)/.08)**2),lambda t:np.full_like(t,.7),lambda t:bell(s,.17,.09,.12))),(0,.35,zap(s,130,1500,11000)*bell(s,.17,.1,.12))),.28,1.1),-14)
s=2.0; fin('phase',room(mix(s,(0,1.4,drop(s,190,33,.16,1.2,3)),(0,1,click(2500)),(0,.8,air(1.2,lambda t:9000*np.exp(-t*3.6)+250,lambda t:np.full_like(t,.9),lambda t:env(1.2,.004,.95))),(.01,.35,modes(s,233,26,1.5,.95,.01)),(.03,.4,grit(.9,120,.7,900,7000))),.4,1.8),-9,2.1,.25)
# ---------- companion, potion ----------
for i in range(3):
    s=.4; k=[1,1.15,.9][i]; fin('pet%d'%i,room(mix(s,(0,.7,click(3000)),(0,.8,punch(s,330*k,110,2,.12)),(0,.9,smack(s,900*k,.045)),(0,.6,air(.16,lambda t:k*(7500-30000*t).clip(1800),lambda t:np.full_like(t,.5),lambda t:env(.16,.002,.1)))),.14,.6),-14.5,1.7)
def blub(f,L=.07): t=T(L); return np.sin(2*np.pi*np.cumsum(f*(1+1.1*(t/L)**2))/SR)*env(L,.004,L*1.1)
s=1.3; fin('potion',room(mix(s,(0,1,mix(.1,(0,1,drop(.1,900,260,.012,.06,2)),(0,.5,click(2000)))),(.13,.8,blub(330)),(.21,.7,blub(410)),(.29,.75,blub(370)),(.37,.8,blub(500)),(.42,.34,glass(.85,1175,16,.8,.28)),(.40,.25,air(.7,lambda t:2500+4000*t,lambda t:np.full_like(t,.6),lambda t:bell(.7,.2,.14,.2)))),.3,1.2,9000),-16)
# ---------- THE KILL ----------
for i in range(3):
    s=.3; k=[1,1.2,.85][i]; fin('crack%d'%i,room(mix(s,(0,1,click(2200)),(0,.9,smack(s,1150*k,.03)),(0,.5,punch(s,260*k,90,2.4,.08)),(.002,.7,grit(.16,380,.13,900,9000))),.16,.8),-13.5,1.9)
def shatter(name,s,deep,loud,echo):
    L=[(0,1,click(2500)),(0,1.6,drop(s,deep*4.2,deep,.13,1.3,3.2)),(0,1.2,smack(s,190,.24)),(0,1.0,air(1.4,lambda t:np.maximum(200,11000*np.exp(-t*4.2)),lambda t:np.full_like(t,1.0),lambda t:env(1.4,.002,1.0))),(.01,.8,grit(s*.75,190,1.2,320,6000)),(.05,.30,glass(s*.7,1320,26,.55,.75)),(.005,.24,modes(s,310,26,1.3,.95,.012))]
    for at,g in echo: L+=[(at,g,drop(1.1,deep*3,deep,.08,.8,3)),(at,g*.6,smack(.6,210,.16)),(at,g*.4,grit(.6,170,.5,350,4500))]
    fin(name,room(mix(s,*L),.40,1.9,5200),loud,2.6,.4)
shatter('break0',2.4,34,-6.6,[(.19,.55)]); shatter('break1',3.2,29,-6.0,[(.19,.6),(.44,.5),(.78,.35)])
s=1.0; fin('rise',room(air(s,lambda t:250*2**(t/s*4.6),lambda t:np.full_like(t,.55),lambda t:(t/s)**2.2)+.25*norm(sum(np.sin(2*np.pi*np.cumsum(f*2**(T(s)*1.2))/SR) for f in (98,147,196)))*T(s)**2,.2,1),-17,1.2,.012)

# ---------- fanfares: the app's own tune (SND.VICTORY, SND.DEFEAT), now with a hall full of players ----------
hz=lambda m:440*2**((m-69)/12)
def brass(m,d,v=1,bright=1.0,n=5):
    s=d+.35; t=T(s); f=hz(m); y=np.zeros(len(t)); a=np.minimum(1,t/.035)*np.where(t<d,1-.22*np.clip(t/max(d,.1),0,1),0); rel=t>=d; a[rel]=.78*np.exp(-(t[rel]-d)/.07); blat=np.exp(-t/.09)
    for j in range(n):
        vib=1+.0035*np.sin(2*np.pi*(4.7+j*.23)*t+j)*np.clip((t-.25)/.4,0,1); ph=2*np.pi*np.cumsum(f*(1+(j-(n-1)/2)*.0021)*vib*(1-.018*np.exp(-t/.018)))/SR+rng.uniform(0,6.28)
        for h in range(1,int(min(26,15000/f))+1): y+=np.sin(ph*h)*h**-.62*np.exp(-(h*f)/(900+bright*2300*v*(.55+.45*a+.7*blat)))
    return y/n*a*v
def strings(ms,d,v=1):
    s=d+.6; t=T(s); a=np.minimum(1,t/.09)*np.where(t<d,1,np.exp(-np.maximum(0,t-d)/.16)); y=np.zeros(len(t))
    for m in ms:
        for j in range(4): f=hz(m)*(1+(j-1.5)*.0032); y+=(2*((np.cumsum(f*(1+.003*np.sin(2*np.pi*(5.1+.3*j)*t+j)))/SR+rng.random())%1)-1)
    return lp(y,3600,1)/len(ms)/2.6*a*v
def choir(ms,d,v=1):
    s=d+.9; t=T(s); a=np.minimum(1,t/.16)*np.where(t<d,1,np.exp(-np.maximum(0,t-d)/.28)); y=np.zeros(len(t))
    for m in ms:
        for j in range(5): f=hz(m)*(1+(j-2)*.0041); y+=(2*((np.cumsum(f*(1+.007*np.sin(2*np.pi*(5+.35*j)*t+j*1.7)))/SR+rng.random())%1)-1)
    y=.9*bp(y,560,860,1)+.6*bp(y,1000,1350,1)+.25*bp(y,2500,3200,1)+.04*lp(y,400,1); return norm(y)*a*v
def timp(m,v=1): s=1.3; t=T(s); f=hz(m); y=sum(g*np.sin(2*np.pi*f*r*t*(1+.02*np.exp(-t/.03)))*np.exp(-6.9*t/d) for r,g,d in ((1,1,1.2),(1.5,.6,.9),(1.99,.4,.6),(2.44,.25,.4))); return (sat(y,1.6)+.5*smack(s,240,.05))*v
def drum(v=1): return (drop(1.1,130,46,.04,.7,2.4)+.7*smack(1.1,210,.12)+.3*click(1500,1.1))*v
def cym(s,v=1,swell=0): x=hp(noise(s),3200,1)+.5*modes(s,2900,40,s*.8,.99,.02); return lp(norm(x)*((T(s)/s)**2.4 if swell else env(s,.002,s*.9)),13500,1)*v
CORE=[[0,.5,69],[.5,.75,74],[1.25,.25,71],[1.5,3,78]]; A3=[[3,.5,76],[3.5,.75,81],[4.25,.25,78]]
CORE=CORE[:3]+[[1.5,1.45,78]]
VIC=[(CORE+A3+[[4.5,1.3,86],[6,.5,81],[6.5,.75,86],[7.25,.25,83],[7.5,4,90]],.33,7.5),(CORE+A3+[[4.5,1.3,86],[6,.5,81],[6.5,.75,86],[7.25,.25,83],[7.5,.9,88],[8.5,4,90]],.36,8.5),(CORE+A3+[[4.5,1.3,86],[6,.5,79],[6.5,.75,83],[7.25,.25,81],[7.5,1.3,85],[9,.5,81],[9.5,.75,86],[10.25,.25,83],[10.5,4,90]],.36,10.5)]
H0=[(0,1.4,[62,66,69],50),(1.5,1.4,[59,62,66,71],47),(3,1.4,[57,61,64,69],45),(4.5,1.3,[62,66,69,74],50)]
for g,(N,b,E) in enumerate(VIC):
    H=H0+([(6,1.4,[59,62,67,71],43)] if g<2 else [(6,1.4,[59,62,67,71],43),(7.5,1.3,[57,61,64,69],45),(9,1.4,[59,62,67,71],43)])+([(7.5,.9,[57,61,64,69],45)] if g==1 else [])
    e=E*b; last=1.35; s=e+3.1; L=[]
    for q,d,m in N: d=last if d==4 else d*.94; L+=[(q*b,.55,brass(m-12,d*(1 if d==last else b),1,1.1)),(q*b,.30,brass(m,d*(1 if d==last else b),.9,.9,3))]
    for q,d,ms,bs in H: L+=[(q*b,.42,strings(ms,d*b)),(q*b,.34,brass(bs,d*b*.9,.9,.7)),(q*b,.30,timp(bs-12+12*(bs<45),.9))]+([(q*b,.16+.05*g,choir([m+12 for m in ms[-3:]],d*b))] if g else [])
    q=0
    while q<E-.6: L+=[(q*b,.40+.08*g,drum()),((q+1)*b,.18,drum()),((q+1.25)*b,.22,drum())]; q+=1.5
    for j in range(8): L.append((e-(8-j)*.05,.08+j*.045,drum(.8)))
    L+=[(e-.7,.16,cym(.7,1,1)),(e,.22,cym(2.6)),(e,1.0,drum(1.2)),(e,.55,timp(38)),(e,.42,strings([62,66,69,74,78],last+.2)),(e,.42,brass(50,last,1,.9)),(e,.30,brass(57,last,1,.9)),(e,.28,brass(66,last,.9,.9)),(e,.18+.09*g,choir([74,78,81],last+.3))]
    fin('victory%d'%g,room(mix(s,*L),.34,2.1,7000,.018),-11.5,1.5,.5)
b=.44; s=4.6; L=[]
for q,d,m in [[0,.5,69],[.5,.75,74],[1.25,.25,71],[1.5,1.9,76]]: L+=[(q*b+.15,.40,brass(m-12,d*b,.55,.45,4)),(q*b+.15,.30,glass(1.6,hz(m)/1.0,1,1.4,.001))]
L+=[(0,.3,drum(.9)),(.03,.45,timp(45,.8)),(.15,.50,strings([45,57,62,69],1.5*b*.95)),(1.5*b+.15,.55,strings([43,55,62,69],1.9)),(1.5*b+.15,.26,choir([62,67,69],1.8)),(1.5*b+.15,.4,timp(43,.7))]
fin('defeat',room(mix(s,*L),.42,2.3,4200,.02),-16.5,1.3,.6)

if __name__=='__main__':
    D=sys.argv[1] if len(sys.argv)>1 else None; tmp=tempfile.mkdtemp(); J={}; tot=0
    for k,y in OUT.items():
        w=(np.clip(np.concatenate([np.zeros((2,64)),y],1),-1,1).T*32767).astype('<i2').tobytes(); f=os.path.join(tmp,k+'.mp3'); mus=k[:3] in('vic','def')
        subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','96k' if mus else '80k','-joint_stereo','1',f],input=w,check=True)
        if D: os.makedirs(D,exist_ok=True); subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac','2','-i','-',os.path.join(D,k+'.wav')],input=w,check=True)
        b=open(f,'rb').read(); tot+=len(b); J[k]=base64.b64encode(b).decode()
        m=y.mean(0); F=np.abs(np.fft.rfft(m[:n_(.35)]))**2; fr=np.fft.rfftfreq(len(m[:n_(.35)]),1/SR); q=lambda a,b:10*np.log10(F[(fr>=a)&(fr<b)].sum()/F.sum()+1e-9)
        print('%-9s %.2fs pk %.2f  low<120 %5.1f  120-500 %5.1f  .5-2k %5.1f  2-6k %5.1f  6k+ %5.1f  loudest at %3d ms'%(k,y.shape[1]/SR,np.abs(y).max(),q(0,120),q(120,500),q(500,2000),q(2000,6000),q(6000,22050),np.argmax(np.abs(m))/SR*1e3))
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','sfx-data.js'),'w').write('/* Herobit: the sounds of the fight, made by sound/make.py. Loaded when you enter the Dungeon (app-sound.js) */\nwindow.SFX_DATA='+json.dumps(J,separators=(',',':'))+';\n'); print(len(J),'sounds',tot//1024,'KB')
