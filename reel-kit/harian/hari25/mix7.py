import sys,json,numpy as np,subprocess
sys.path.insert(0,'/home/claude/score')
from sf2 import Synth,SR
from cues import make_score
from scipy.io import wavfile
sr=SR;rng=np.random.default_rng(19)
d=json.load(open('tl.json'));TOT=d['TOT'];N=int((TOT+.3)*sr);S=d['S'];E=d['EV'];A=lambda n:S[n][0];B2=lambda n:S[n][1]-S[n][0];O=.4
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo/A_fast.mp3','-ar',str(sr),'-ac','1','vo/A_sr.wav'],check=True)
r,v=wavfile.read('vo/A_sr.wav');v=v.astype(np.float32)/32768
vo=np.zeros(N);i=int(O*sr);vo[i:i+len(v)]=v[:N-i]
syn=Synth('/home/claude/score/GeneralUser-GS.sf2')
sheet=[(0,A('lantai2')-.05,'komedi'),(A('lantai2'),A('ufa2')-.05,'ceria'),(A('ufa2'),TOT,'heroik')]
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
    b=60/118;k=0;t=t0
    while t<t1:
        put(bassn(SEQ[k%8],b*.48),t,.55,bl)
        if drum:
            if k%2==0:put(kick(),t,.5,bl)
            else:put(snare(),t,.35,bl)
        t+=b/2;k+=1
def dbeat(t0,t1):
    b=60/118;t=t0;k=0
    while t<t1:
        put(kick(),t,.6,bl)
        if k%2:put(snare(),t,.4,bl)
        put(bassn(SEQ[k%8]*1.0,b*.45),t,.45,bl);t+=b;k+=1
SG=[[0.02, 1.37], [1.8, 3.1], [3.43, 4.78], [5.2, 6.35], [6.87, 8.46], [8.93, 10.81], [11.07, 12.78], [13.18, 14.31], [14.64, 17.15], [17.53, 19.03], [19.36, 21.15], [21.51, 22.21], [22.61, 24.19], [24.56, 25.88], [26.34, 26.67], [26.97, 28.18], [28.6, 29.43], [29.76, 30.74], [31.1, 32.02], [32.32, 33.44], [33.8, 35.82], [36.08, 37.36], [37.74, 38.22], [38.49, 39.33], [39.75, 41.93], [42.23, 43.92], [44.44, 45.33], [45.6, 49.26], [49.59, 50.02], [50.4, 52.38], [52.68, 53.91], [54.24, 56.16], [56.59, 57.17], [57.52, 58.36], [58.67, 60.63]]
g=lambda k:SG[k][0]+O
dbeat(A('hook'),g(2)+.2);dbeat(A('dalam'),A('ufa2'));groove(A('cta'),TOT)
for n,(a,b) in S.items():
    if a>0:put(swoosh(),a-.18,.2)
put(pop(),.15,.5);put(stampS(),g(2),.8);put(boom(.8),g(2)+.3,.4);put(pop(),A('ufa')+.05,.5);put(pop(),g(4),.5)
put(pop(),A('jalan')+.05,.5);put(pop(),g(6),.45);put(stampS(),A('alip')+.05,.7);put(pop(),A('alip')+.3,.5)
put(stampS(),A('lantai2')+.1,.6);put(stampS(),g(11),.8)
put(stampS(),A('jadwal')+.05,.6);put(pop(),g(13),.5);put(pop(),g(14),.5)
put(pop(),A('protes')+.1,.45);put(stampS(),g(19),.9);put(boom(.8),g(19),.35)
put(stampS(),A('dalam')+.1,.7);put(ting(),g(22),.35);put(pop(),g(23),.45)
put(pop(),A('ufa2')+.1,.5);put(pop(),g(25),.45);put(pop(),A('saldi')+.1,.5);put(stampS(),g(28),.7);put(ting(),g(29),.35);put(pop(),g(29)+.3,.45)
put(boom(.8),A('cta')+.1,.35);put(pop(),g(31),.5);put(stampS(),g(32),.6);put(stampS(),g(34),.6)
ev=np.convolve(np.abs(vo),np.ones(2205)/2205,'same');duck=1-.6*np.clip(ev*10,0,1)
mus=mus/(np.abs(mus).max()+1e-9);bl=bl/(np.abs(bl).max()+1e-9)
mix=mus*.22*duck+bl*.30*np.maximum(duck,.55)+fx*.5*np.maximum(duck,.7)+vo*1.0
wavfile.write('mix.wav',sr,(mix/np.abs(mix).max()*.92*32767).astype(np.int16));print('mix ok',round(len(mix)/sr,2))
