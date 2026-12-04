import sys,json,numpy as np,subprocess
sys.path.insert(0,'/home/claude/score')
from sf2 import Synth,SR
from cues import make_score
from scipy.io import wavfile
sr=SR;rng=np.random.default_rng(9)
d=json.load(open('tl.json'));TOT=d['TOT'];N=int((TOT+.3)*sr);EV=d['EV'];O=d['O'];S={n:(a,b) for n,a,b in d['S']};A=lambda n:S[n][0]
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo/A.wav','-ar',str(sr),'-ac','1','vo/A_sr.wav'],check=True)
r,v=wavfile.read('vo/A_sr.wav');v=v.astype(np.float32)/32768
vo=np.zeros(N);i=int(O*sr);vo[i:i+len(v)]=v[:N-i]
syn=Synth('/home/claude/score/GeneralUser-GS.sf2')
sheet=[(0,A('s1')-.05,'misteri'),(A('s1'),A('s5')-.05,'misteri'),(A('s5'),A('s7')-.05,'sedih'),(A('s7'),A('s10')-.05,'haru'),(A('s10'),A('ui1')-.05,'heroik'),(A('ui1'),TOT,'ceria')]
mus=make_score(sheet,TOT+.3,syn,key=62).mean(1);mus=np.pad(mus,(0,max(0,N-len(mus))))[:N]
TT=lambda dd:np.arange(int(dd*sr))/sr
lp=lambda n,k:np.convolve(n,np.ones(k)/k,'same')
norm=lambda a:a/(np.abs(a).max()+1e-9)
fx=np.zeros(N)
def put(s,t,g=1):
    i=max(0,int(t*sr));j=min(N,i+len(s))
    if i<N:fx[i:j]+=s[:j-i]*g
def swoosh(dd=.35):t=TT(dd);n=rng.standard_normal(len(t));a=lp(n,30);b=lp(n,4);w=np.clip(t/dd,0,1);return norm(a*(1-w)+b*w)*np.sin(np.pi*t/dd)**1.5
def pop():t=TT(.12);return np.sin(2*np.pi*(900+2600*t)*t)*np.exp(-t*30)*.8
def ting():t=TT(1.0);return (np.sin(2*np.pi*1760*t)*.6+np.sin(2*np.pi*2637*t)*.3)*np.exp(-t*4)
def boom():t=TT(1.2);return np.sin(2*np.pi*(70-40*t)*t)*np.exp(-t*3)*1.4
def tick():t=TT(.05);return np.sin(2*np.pi*2200*t)*np.exp(-t*80)
def cheer(dd):t=TT(dd);return lp(rng.standard_normal(len(t)),8)*np.exp(-t*1.0)*.6
def strum():
    s=np.zeros(int(1.6*sr))
    for k,f in enumerate([196,247,294,392,494]):t=TT(1.6-k*.02);s[int(k*.02*sr):int(k*.02*sr)+len(t)]+=np.sin(2*np.pi*f*t)*np.exp(-t*2.2)*.3
    return s
for n,(a,b) in S.items():
    if a>0:put(swoosh(),a-.22,.25)
a4,b4=S['s4']
for dd in range(1,8):put(tick(),a4+(dd-1)/7.6*(b4-a4),.6)
put(boom(),EV['p8']-.05,.6)
put(boom(),EV['p15'],.45)
put(cheer(3),A('s7'),.3);put(cheer(2),A('s11a'),.3)
put(strum(),EV['p24'],.7);put(ting(),EV['p27'],.6);put(cheer(2.5),EV['p27'],.35)
for k in ['p32']:put(pop(),EV[k],.5)
put(pop(),EV['p32']+.6,.5);put(pop(),EV['p33'],.5)
ev=np.convolve(np.abs(vo),np.ones(2205)/2205,'same');duck=1-.55*np.clip(ev*10,0,1)
mus=mus/(np.abs(mus).max()+1e-9)
mix=mus*.28*duck+fx*.5*np.maximum(duck,.75)+vo
wavfile.write('mix.wav',sr,(mix/np.abs(mix).max()*.92*32767).astype(np.int16));print('ok')
