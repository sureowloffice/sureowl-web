import json,subprocess,numpy as np,sys
sys.path.insert(0,'/home/claude/score')
from scipy.io import wavfile
from sf2 import SF2,Synth
from cues import make_score
SR=44100;tl=json.load(open('tl.json'));E=tl['E'];TOT=tl['TOT'];O=.25
N=int((TOT+.5)*SR);rng=np.random.default_rng(3)
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','vo/A_fast.mp3','-ar',str(SR),'-ac','1','vo/v.wav'],check=True)
r,v=wavfile.read('vo/v.wav');v=v.astype(np.float32)/32768;vo=np.zeros(N,np.float32);i=int(O*SR);vo[i:i+len(v)]=v[:N-i]
syn=Synth('/home/claude/score/GeneralUser-GS.sf2')
mus=make_score([(0,E[7]-.1,'haru'),(E[7],TOT,'ceria')],TOT,syn)
if mus.ndim>1:mus=mus.mean(axis=1) if mus.shape[1]==2 else mus.mean(axis=0)
m=np.zeros(N,np.float32);m[:min(N,len(mus))]=mus[:N];m/=max(1e-6,np.abs(m).max())
TT=lambda d:np.arange(int(d*SR))/SR
def put(sig,t,g):
    j=int(t*SR);k=min(N,j+len(sig));
    if j<N:sfx[j:k]+=sig[:k-j]*g
sfx=np.zeros(N,np.float32)
def pop():t=TT(.12);return np.sin(2*np.pi*(900-3000*t)*t)*np.exp(-t*40)
def whoosh():t=TT(.35);n=rng.standard_normal(len(t));return n*np.sin(np.pi*t/.35)**2*.5
def stamp():t=TT(.4);return (np.sin(2*np.pi*70*t)*np.exp(-t*12)+rng.standard_normal(len(t))*np.exp(-t*30)*.6)
def ding():t=TT(1.2);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(3+k)) for k,f in enumerate([1318,1760,2637]))*.4
for k in range(1,len(E)):put(whoosh(),E[k]-.2,.35)
for k in range(8):put(pop(),E[0]+(E[1]-E[0])*.85*k/8,.35)
for f in [0,.33,.66]:put(pop(),E[1]+(E[2]-E[1])*f*.95,.5)
put(ding(),E[2]+.5,.4);put(stamp(),E[2]+(E[3]-E[2])*.62,.7)
put(stamp(),E[3]+(E[4]-E[3])*.55,.9);put(ding(),E[5]+(E[6]-E[5])*.45,.4);put(pop(),E[6]+(E[7]-E[6])*.45,.5)
for k in range(3):put(pop(),E[7]+(E[8]-E[7])*(.15+k*.22),.45)
put(stamp(),E[8]+.05,.7);put(pop(),E[9]+(E[10]-E[9])*.45,.4);put(pop(),E[10]+.05,.5);put(pop(),E[10]+(TOT-E[10])*.4,.5);put(ding(),E[10]+(TOT-E[10])*.62,.4)
env=np.convolve(np.abs(vo),np.ones(int(.08*SR))/int(.08*SR),'same');duck=1-.55*np.clip(env/ (env.max()*.25),0,1)
mix=vo*1.0+m*.16*duck+sfx*.35;mix/=max(1e-6,np.abs(mix).max())*1.05
wavfile.write('mix.wav',SR,(mix*32767).astype(np.int16));print('mix ok',len(mix)/SR)
