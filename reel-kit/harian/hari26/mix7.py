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
sheet=[(0,A('tiga')-.05,'ceria'),(A('tiga'),A('lampu')-.05,'komedi'),(A('lampu'),A('segel')-.05,'heroik'),(A('segel'),TOT,'ceria')]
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
SG=[[0.04, 3.42], [3.88, 6.45], [6.79, 8.77], [9.05, 13.59], [14.04, 15.51], [15.85, 16.95], [17.27, 20.08], [20.47, 22.47], [22.79, 24.76], [25.17, 25.9], [26.26, 28.14], [28.47, 29.7], [30.05, 31.48], [31.79, 33.61], [33.96, 35.48], [35.78, 37.04], [37.4, 39.87], [40.25, 43.3], [43.6, 47.75], [48.04, 51.96], [52.24, 54.78]]
g=lambda k:SG[k][0]+O
groove(A('kartun'),A('mandala'));dbeat(A('naik'),A('resmi')+.9);groove(A('panggung'),TOT)
for n,(a,b) in S.items():
    if a>0:put(swoosh(),a-.18,.22)
put(pop(),.2,.4);put(pop(),.45,.4);put(pop(),.7,.4);put(ting(),A('datang')+.05,.4);put(fw(),A('datang')+.2,.25)
put(pop(),A('koreo')+.05,.5);put(pop(),A('kartun2')+.3,.6);put(pop(),A('kartun2')+1.1,.6);put(stampS(),A('kartun2'),.5)
put(swoosh(.5),A('mandala'),.45);put(pop(),g(5),.5)
put(stampS(),A('tiga')+.15,.6);put(pop(),A('tiga')+.5,.4);put(pop(),A('tiga')+.68,.4);put(pop(),A('tiga')+.86,.4)
put(stampS(),A('mic')+.05,.6)
tt=TT(1.6);put(np.sin(2*np.pi*3150*tt)*np.minimum(1,tt*20)*np.exp(-tt*1.2)*.5,A('mic')+.1,.5)
put(stampS(),A('mc')+.05,.6);put(stampS(),A('gue')+.05,.7);put(stampS(),A('makan')+.05,.6)
put(boom(1.0),A('lampu')+.4,.55);put(stampS(),A('lampu')+.4,.6);put(cheer(2.5),A('lampu')+.45,.35)
put(ting(),A('naik')+.05,.4);put(cheer(3),A('joget'),.4);put(stampS(),A('drum'),.4)
for k in range(6):put(boom(.6),A('resmi')+k*.38+.25,.25)
put(stampS(),A('resmi')+.9,.8);put(cheer(2.5),A('resmi')+.95,.4)
put(stampS(),A('segel')+.2,.7);put(stampS(),g(17)+1.6,.7)
put(pop(),A('lagu')+.1,.5);put(stampS(),g(18)+1.3,.5);put(ting(),A('panggung')+.05,.45);put(pop(),A('panggung')+.4,.5);put(pop(),g(19)+.4,.5)
put(pop(),A('cta')+.3,.5);put(stampS(),A('cta')+.8,.6)
ev=np.convolve(np.abs(vo),np.ones(2205)/2205,'same');duck=1-.6*np.clip(ev*10,0,1)
mus=mus/(np.abs(mus).max()+1e-9);bl=bl/(np.abs(bl).max()+1e-9)
mix=mus*.22*duck+bl*.30*np.maximum(duck,.55)+fx*.5*np.maximum(duck,.7)+vo*1.0
wavfile.write('mix.wav',sr,(mix/np.abs(mix).max()*.92*32767).astype(np.int16));print('mix ok',round(len(mix)/sr,2))
