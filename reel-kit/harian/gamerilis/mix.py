import sys,json,numpy as np,subprocess
sys.path.insert(0,'/home/claude/score')
from sf2 import Synth,SR
from cues import make_score
from scipy.io import wavfile
sr=SR;rng=np.random.default_rng(5)
d=json.load(open('tl.json'));TOT=d['TOT'];N=int((TOT+.3)*sr);EV=d['EV'];O=d['O']
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo/A.wav','-ar',str(sr),'-ac','1','vo/A_sr.wav'],check=True)
r,v=wavfile.read('vo/A_sr.wav');v=v.astype(np.float32)/32768
vo=np.zeros(N);i=int(O*sr);vo[i:i+len(v)]=v[:N-i]
syn=Synth('/home/claude/score/GeneralUser-GS.sf2')
mus=make_score([(.0,TOT,'ceria')],TOT+.3,syn,key=65).mean(1);mus=np.pad(mus,(0,max(0,N-len(mus))))[:N]
TT=lambda dd:np.arange(int(dd*sr))/sr
lp=lambda n,k:np.convolve(n,np.ones(k)/k,'same')
norm=lambda a:a/(np.abs(a).max()+1e-9)
fx=np.zeros(N)
def put(s,t,g=1):
    i=max(0,int(t*sr));j=min(N,i+len(s))
    if i<N:fx[i:j]+=s[:j-i]*g
def swoosh(dd=.38):t=TT(dd);n=rng.standard_normal(len(t));a=lp(n,30);b=lp(n,4);w=np.clip(t/dd,0,1);return norm(a*(1-w)+b*w)*np.sin(np.pi*t/dd)**1.5
def pop():t=TT(.12);return np.sin(2*np.pi*(900+2600*t)*t)*np.exp(-t*30)*.8
def ting():t=TT(1.2);return (np.sin(2*np.pi*1760*t)*.6+np.sin(2*np.pi*2637*t)*.3)*np.exp(-t*3)
def stampS():t=TT(.25);return np.sin(2*np.pi*(160-200*t)*t)*np.exp(-t*20)*1.2+norm(lp(rng.standard_normal(len(t)),2))*np.exp(-t*40)*.4
def cheer(dd):t=TT(dd);return lp(rng.standard_normal(len(t)),8)*np.exp(-t*1.2)*.6
for n,a,b in d['S']:
    if a>0:put(swoosh(),a-.25,.3)
    put(stampS(),a+.05,.45)
put(ting(),EV['bisa'],.6);put(cheer(2.5),EV['bisa']+.2,.25)
for k in ['nyangkul','sapa','demo','gratis','artinya','link','komen','kirim','tunggu']:put(pop(),EV[k],.5)
put(ting(),EV['artinya'],.6)
ev=np.convolve(np.abs(vo),np.ones(2205)/2205,'same');duck=1-.55*np.clip(ev*10,0,1)
mus=mus/(np.abs(mus).max()+1e-9)
mix=mus*.3*duck+fx*.5*np.maximum(duck,.75)+vo
wavfile.write('mix.wav',sr,(mix/np.abs(mix).max()*.92*32767).astype(np.int16));print('ok')
