import sys,json,numpy as np,subprocess
sys.path.insert(0,'/home/claude/score')
from sf2 import Synth,SR
from cues import make_score
from scipy.io import wavfile
sr=SR;rng=np.random.default_rng(19)
d=json.load(open('tl.json'));TOT=d['TOT'];N=int((TOT+.3)*sr);S=d['S'];E=d['EV'];A=lambda n:S[n][0];B2=lambda n:S[n][1]-S[n][0];O=.4
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo/A_ins.wav','-ar',str(sr),'-ac','1','vo/A_sr.wav'],check=True)
r,v=wavfile.read('vo/A_sr.wav');v=v.astype(np.float32)/32768
vo=np.zeros(N);i=int(O*sr);vo[i:i+len(v)]=v[:N-i]
syn=Synth('/home/claude/score/GeneralUser-GS.sf2')
sheet=[(0,A('gabung')-.05,'haru'),(A('gabung'),A('sibuk')-.05,'ceria'),(A('sibuk'),A('luar')-.05,'komedi'),(A('luar'),A('cta')-.05,'haru'),(A('cta'),TOT,'heroik')]
mus=make_score(sheet,TOT+.3,syn,key=57).mean(1);mus=np.pad(mus,(0,max(0,N-len(mus))))[:N]
TT=lambda dd:np.arange(int(dd*sr))/sr
lp=lambda n,k:np.convolve(n,np.ones(k)/k,'same');norm=lambda a:a/(np.abs(a).max()+1e-9)
fx=np.zeros(N);bl=np.zeros(N)
def put(s,t,g=1,buf=None):
    b=fx if buf is None else buf
    i=max(0,int(t*sr));j=min(N,i+len(s))
    if i<N:b[i:j]+=s[:j-i]*g
def swoosh(dd=.3):t=TT(dd);n=rng.standard_normal(len(t));a=lp(n,30);b=lp(n,4);w=np.clip(t/dd,0,1);return norm(a*(1-w)+b*w)*np.sin(np.pi*t/dd)**1.5
def pop():t=TT(.12);return np.sin(2*np.pi*(900+2600*t)*t)*np.exp(-t*30)*.8
def ting():t=TT(1.0);return (np.sin(2*np.pi*1760*t)*.6+np.sin(2*np.pi*2637*t)*.3)*np.exp(-t*4)
def boom(dd=1.6):t=TT(dd);return np.sin(2*np.pi*(65-35*t)*t)*np.exp(-t*2.2)*1.6+lp(rng.standard_normal(len(t)),20)*np.exp(-t*4)*.6
def bassn(f,dd=.5):t=TT(dd);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*2*f*t)+.2*np.sin(2*np.pi*3*f*t))*np.exp(-t*4)*np.minimum(1,t*200)
def stampS():t=TT(.25);return lp(rng.standard_normal(len(t)),3)*np.exp(-t*25)+np.sin(2*np.pi*120*t)*np.exp(-t*18)
def cheer(dd):t=TT(dd);return lp(rng.standard_normal(len(t)),8)*np.exp(-t*.7)*.6
def kick():t=TT(.25);return np.sin(2*np.pi*(120-80*t)*t)*np.exp(-t*18)
def snare():t=TT(.18);return lp(rng.standard_normal(len(t)),2)*np.exp(-t*22)*.7+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.3
def fw():t=TT(1.2);return lp(rng.standard_normal(len(t)),3)*np.exp(-t*3)*(t>.05)
# groove bass + drum saat band main (100 bpm)
SEQ=[55,55,65.4,73.4,55,55,82.4,73.4]
def groove(t0,t1,drum=True):
    b=60/100;k=0;t=t0
    while t<t1:
        put(bassn(SEQ[k%8],b*.48),t,.55,bl)
        if drum:
            if k%2==0:put(kick(),t,.5,bl)
            else:put(snare(),t,.35,bl)
        t+=b/2;k+=1
groove(A('sibuk'),A('gitar'));groove(A('drum'),A('luar'))
def chime():t=TT(1.6);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(2+k)) for k,f in enumerate([1318,1760,2093,2637]))*.35
for n,(a,b) in S.items():
    if a>0:put(swoosh(),a-.18,.2)
put(pop(),.05,.5);put(pop(),.4,.4);put(stampS(),E['p1'],.8);put(boom(.8),E['p1'],.35);put(pop(),E['p2'],.4);put(stampS(),A('tari2'),.7)
put(stampS(),A('lantai2')+.15,.6);put(chime(),A('lantai2')+.5,.4);put(pop(),A('warga')+.1,.45);put(stampS(),E['p6'],.8)
put(pop(),A('sibuk')+.1,.4);put(stampS(),A('gabung')+.1,.7)
for k in range(4):put(pop(),A('gabung')+.5+k*.55,.5)
put(pop(),A('usul')+.05,.5)
for k in range(3):put(stampS(),A('usul')+.35+k*.4,.45)
for n in ['gitar','kibor','drum']:put(stampS(),A(n),.75)
put(boom(.8),E['p10']+.9,.5);put(stampS(),A('luar')+.15,.5);put(stampS(),E['p13'],.9);put(boom(.8),E['p13'],.4)
put(stampS(),E['p14'],.6);put(stampS(),E['p15'],.6);put(cheer(2.5),A('cta')+.5,.35)
ev=np.convolve(np.abs(vo),np.ones(2205)/2205,'same');duck=1-.6*np.clip(ev*10,0,1)
mus=mus/(np.abs(mus).max()+1e-9);bl=bl/(np.abs(bl).max()+1e-9)
mix=mus*.22*duck+bl*.30*np.maximum(duck,.55)+fx*.5*np.maximum(duck,.7)+vo*1.0
wavfile.write('mix.wav',sr,(mix/np.abs(mix).max()*.92*32767).astype(np.int16));print('mix ok',round(len(mix)/sr,2))
