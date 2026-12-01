import sys,json,numpy as np,subprocess
sys.path.insert(0,'/home/claude/score')
from sf2 import Synth,SR
from cues import make_score
from scipy.io import wavfile
sr=SR;rng=np.random.default_rng(7)
d=json.load(open('tl.json'));TOT=d['TOT'];N=int((TOT+.3)*sr);EV=d['EV'];O=d['O'];S={n:(a,b) for n,a,b in d['S']};A=lambda n:S[n][0]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo/A.wav','-ar',str(sr),'-ac','1','vo/A_sr.wav'],check=True)
r,v=wavfile.read('vo/A_sr.wav');v=v.astype(np.float32)/32768
vo=np.zeros(N);i=int(O*sr);vo[i:i+len(v)]=v[:N-i]
syn=Synth('/home/claude/score/GeneralUser-GS.sf2')
sheet=[(.0,A('p3-makasih')-.05,'ceria'),(A('p3-makasih'),A('p3-jauh')-.05,'haru'),(A('p3-jauh'),A('p3-pasukan')-.05,'sedih'),(A('p3-pasukan'),A('p3-cta')-.05,'heroik'),(A('p3-cta'),TOT,'ceria')]
mus=make_score(sheet,TOT+.3,syn,key=64).mean(1);mus=np.pad(mus,(0,max(0,N-len(mus))))[:N]
TT=lambda dd:np.arange(int(dd*sr))/sr
lp=lambda n,k:np.convolve(n,np.ones(k)/k,'same')
norm=lambda a:a/(np.abs(a).max()+1e-9)
fx=np.zeros(N)
def put(s,t,g=1):
    i=max(0,int(t*sr));j=min(N,i+len(s))
    if i<N:fx[i:j]+=s[:j-i]*g
def swoosh(dd=.38):t=TT(dd);n=rng.standard_normal(len(t));a=lp(n,30);b=lp(n,4);w=np.clip(t/dd,0,1);return norm(a*(1-w)+b*w)*np.sin(np.pi*t/dd)**1.5
def pop():t=TT(.12);return np.sin(2*np.pi*(900+2600*t)*t)*np.exp(-t*30)*.8
def ting():t=TT(1.0);return (np.sin(2*np.pi*1760*t)*.6+np.sin(2*np.pi*2637*t)*.3)*np.exp(-t*4)
def stampS():t=TT(.25);return np.sin(2*np.pi*(160-200*t)*t)*np.exp(-t*20)*1.2+norm(lp(rng.standard_normal(len(t)),2))*np.exp(-t*40)*.4
def cheer(dd):t=TT(dd);return lp(rng.standard_normal(len(t)),8)*np.exp(-t*1.0)*.6
def boom():t=TT(1.2);return np.sin(2*np.pi*(70-40*t)*t)*np.exp(-t*3)*1.4
def steps(dd):
    s=np.zeros(int(dd*sr))
    for k in np.arange(0,dd-.1,.16):tt=TT(.06);c=lp(rng.standard_normal(len(tt)),6)*np.exp(-tt*60);j=int(k*sr);s[j:j+len(c)]+=c
    return s
for n,(a,b) in S.items():
    if a>0:put(swoosh(),a-.25,.3)
put(ting(),EV['p4'],.7);put(cheer(2.5),EV['p4']+.1,.35)
t0,t1=EV['p3'],EV['p4']+.6
for n in range(34):put(pop(),t0+(t1-t0)*(n+1)/34,.32)
put(steps(3.2),0,.35);put(cheer(3.0),.2,.25);put(steps(5.0),A('p3-gerbang')+2.6,.3);put(steps(3.6),A('p3-makasih'),.3)
for k in ['p3-n1','p3-n2','p3-n3','p3-n4','p3-n5']:put(ting(),A(k)+.05,.45)
put(cheer(2.0),A('p3-semua'),.35)
put(stampS(),EV['p13']-.1,.6);put(boom(),EV['p16']-.1,.5)
put(boom(),EV['p17']+.3,.7);put(steps(A('p3-bareng')-A('p3-barisan')),A('p3-barisan'),.25)
put(cheer(2.5),A('p3-bareng')+.35,.4);put(ting(),A('p3-bareng')+.35,.5)
for k in ['p21','p23','p24']:put(pop(),EV[k],.5)
put(ting(),EV['p24']+.3,.6)
ev=np.convolve(np.abs(vo),np.ones(2205)/2205,'same');duck=1-.55*np.clip(ev*10,0,1)
mus=mus/(np.abs(mus).max()+1e-9)
mix=mus*.3*duck+fx*.5*np.maximum(duck,.75)+vo
wavfile.write('mix.wav',sr,(mix/np.abs(mix).max()*.92*32767).astype(np.int16));print('ok')
