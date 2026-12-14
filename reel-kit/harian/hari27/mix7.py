import sys,json,numpy as np,subprocess
sys.path.insert(0,'/home/claude/score')
from sf2 import Synth,SR
from cues import make_score
from scipy.io import wavfile
sr=SR;rng=np.random.default_rng(19)
d=json.load(open('tl.json'));TOT=d['TOT'];N=int((TOT+.3)*sr);S=d['S'];E=d['EV'];A=lambda n:S[n][0];B2=lambda n:S[n][1]-S[n][0];O=0
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo/A_fast.mp3','-ar',str(sr),'-ac','1','vo/A_sr.wav'],check=True)
r,v=wavfile.read('vo/A_sr.wav');v=v.astype(np.float32)/32768
vo=np.zeros(N);i=int(O*sr);vo[i:i+len(v)]=v[:N-i]
syn=Synth('/home/claude/score/GeneralUser-GS.sf2')
sheet=[(0,A('sadar')-.05,'komedi'),(A('sadar'),A('naik')-.05,'ceria'),(A('naik'),A('segel')-.05,'heroik'),(A('segel'),TOT,'ceria')]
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
SG=[[3.02, 4.45], [4.8100000000000005, 7.0], [7.61, 8.530000000000001], [8.940000000000001, 10.52], [10.98, 11.88], [12.15, 13.46], [13.88, 14.93], [15.42, 16.95], [17.23, 19.3], [19.7, 21.92], [22.33, 23.26], [23.57, 24.45], [24.89, 25.95], [26.38, 26.82], [27.09, 28.29], [28.61, 29.66], [30.06, 31.39], [31.76, 33.34], [33.71, 35.54], [35.87, 37.22], [37.61, 38.78], [39.15, 40.88], [41.21, 46.44], [46.85, 48.81], [49.09, 49.56], [49.99, 51.75], [52.11, 54.21], [54.47, 55.58], [55.89, 57.83], [58.1, 61.14], [61.44, 64.13], [64.41, 66.45]]
g=lambda k:SG[k][0]
groove(A('lawas'),A('naik'));dbeat(A('naik'),A('sanesha'));groove(A('cta'),TOT)
for n,(a,b) in S.items():
    if a>0:put(swoosh(),a-.18,.22)
put(stampS(),.1,.6);put(boom(.8),.12,.35);put(stampS(),A('ribut')+.05,.6);put(pop(),A('ribut')+.5,.6)
put(pop(),A('komen')+.05,.5);put(ting(),A('komen')+.6,.35);put(pop(),A('dewa')+.05,.5);put(stampS(),g(5)-.1,.9);put(boom(.8),g(5)-.1,.4)
put(swoosh(.5),A('reality'),.4);put(stampS(),A('reality')+.6,.7);put(pop(),A('space')+.05,.5);put(ting(),g(10),.4)
put(pop(),A('drummer')+.1,.6);put(stampS(),g(13),.6);put(pop(),A('dance')+.1,.6)
put(stampS(),g(17)+.6,.6);put(pop(),g(17)+.95,.4);put(pop(),g(17)+1.13,.4);put(pop(),g(17)+1.31,.4)
put(stampS(),A('lawas')+.03,.6);put(stampS(),A('aneh')+.03,.6);put(stampS(),A('kapan')+.03,.6);put(pop(),A('kapan')+.4,.5)
put(stampS(),A('naik')+.1,.8);put(cheer(2.5),A('naik')+.1,.4);put(pop(),A('tiga')+.2,.45);put(pop(),A('tiga')+.4,.45);put(pop(),A('tiga')+.6,.45)
put(pop(),A('sanesha')+.05,.5);put(stampS(),g(24),.7);put(stampS(),A('segel')+.2,.7);put(stampS(),g(26),.7)
put(ting(),A('pilih')+.05,.4);put(pop(),g(28),.6);put(pop(),g(29),.6);put(stampS(),g(29)+1.2,.6)
put(cheer(2.5),A('cta'),.35);put(stampS(),A('cta')+.5,.6);put(stampS(),g(31),.6)
ev=np.convolve(np.abs(vo),np.ones(2205)/2205,'same');duck=1-.6*np.clip(ev*10,0,1)
mus=mus/(np.abs(mus).max()+1e-9);bl=bl/(np.abs(bl).max()+1e-9)
mix=mus*.22*duck+bl*.30*np.maximum(duck,.55)+fx*.5*np.maximum(duck,.7)+vo*1.0
wavfile.write('mix.wav',sr,(mix/np.abs(mix).max()*.92*32767).astype(np.int16));print('mix ok',round(len(mix)/sr,2))
