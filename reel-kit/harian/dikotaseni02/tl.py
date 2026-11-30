import numpy as np,json,os
from scipy.io import wavfile
SR=24000
AL=json.load(open('/home/claude/ks2/al.json'))
def load(p):
    sr,x=wavfile.read(p);x=x.astype(np.float32)/32768;return x if x.ndim==1 else x.mean(1)
V={k:load('/home/claude/ks2/vo2/%s.wav'%k) for k in ['B0','B1','B2','B3','B4']}
d=lambda k:len(V[k])/SR
T={'B0':0.25};T['B1']=round(T['B0']+d('B0')+.45,3);T['B2']=round(T['B1']+d('B1')+.45,3);T['B3']=round(T['B2']+d('B2')+.6,3);T['B4']=round(T['B3']+d('B3')+.7,3)
TOT=round(T['B4']+d('B4')+1.6,2)
ph=lambda b,i:T[b]+AL[b][i][0]
EV={}
for i,k in enumerate(['butuhanak','tapisekarang','sedikit']):EV[k]=ph('B0',i)
for i,k in enumerate(['dks','panggung','kalau','tiap','satulampu','sekarang','baru','gelap','sepi']):EV[k]=ph('B1',i)
for i,k in enumerate(['bima','tiapmalam','lagunya','vokalis','mural','majang','festival','tapi','ketemu']):EV[k]=ph('B2',i)
for i,k in enumerate(['bayangin','fbesar','semua','akhirnya','tapibuat','butuh']):EV[k]=ph('B3',i)
for i,k in enumerate(['follow','biar','warga678','kirim','cepet','komen','partner','pertemuin']):EV[k]=ph('B4',i)
EV={k:round(v,3) for k,v in EV.items()}
S=[['s0-pres',0],['s0b-sepi',EV['tapisekarang']-.2],['s1-hook',T['B1']-.15],['s2-lampu',EV['tiap']-.25],['s3-papan',EV['sekarang']-.25],['s4-bima',T['B2']-.15],['s5-mural',EV['mural']-.2],['s6-pameran',EV['majang']-.15],['s7-sendiri',EV['tapi']-.2],
   ['s8-nyala',T['B3']-.2],['s9-padam',EV['tapibuat']-.25],['s10-cta',T['B4']-.25]]
S=[[n,round(a,3)] for n,a in S]
for k in range(len(S)):S[k].append(S[k+1][1] if k+1<len(S) else TOT)
A={n:a for n,a,b in S}
r=lambda k,shot:round(EV[k]-A[shot],3)
K={'ting':r('satulampu','s2-lampu')-.15,'wave0':r('bayangin','s8-nyala')+.3,'wave1':r('fbesar','s8-nyala')+.2,'fw':[r('fbesar','s8-nyala')+.3,r('fbesar','s8-nyala')+1.1,r('semua','s8-nyala')+.2,r('akhirnya','s8-nyala'),r('akhirnya','s8-nyala')+1.0],
 'padam':.3,'s0tapi':r('tapisekarang','s0-pres'),'s3baru':r('baru','s3-papan'),'noleh':r('butuh','s9-padam')-.3,'ting2':r('biar','s10-cta')}
out=np.zeros(int(TOT*SR)+SR,np.float32)
def put(x,t):i=int(t*SR);out[i:i+len(x)]+=x[:len(out)-i]
for k in ['B0','B1','B2','B3','B4']:put(V[k],T[k])
out/=np.abs(out).max()/.95;wavfile.write('/home/claude/ks2/vo.wav',SR,(out*32767).astype(np.int16))
env=np.convolve(np.abs(out),np.ones(int(SR*.05))/int(SR*.05),'same');env=np.clip(env/np.percentile(env[env>0.01],92),0,1)
for n,a,b in S:
    if n in ['s0-pres','s3-papan','s7-sendiri','s9-padam','s10-cta']:
        f=[round(float(env[min(len(env)-1,int((a+k/30)*SR))]),3) for k in range(int(round((b-a)*30))+2)]
        json.dump(f,open('/home/claude/sureowl-web/reel-kit/data/talk_%s.json'%n,'w'))
json.dump(K,open('/home/claude/sureowl-web/reel-kit/data/ks2_kf.json','w'))
json.dump({'T':T,'TOT':TOT,'S':S,'K':K,'EV':EV},open('/home/claude/ks2/tl.json','w'))
os.makedirs('/tmp/claude-0/ks2/c',exist_ok=True)
open('/home/claude/ks2/run.sh','w').write(''.join('cd /home/claude/sureowl-web/reel-kit && NT=D PRES=B node kota_shot.js %s %.3f /tmp/claude-0/ks2/c/%s.mp4 >/tmp/claude-0/ks2/c/%s.log 2>&1\n'%(n,b-a+.1,n,n) for n,a,b in sorted(S,key=lambda q:-(q[2]-q[1]))))
print(T,TOT);print(K);[print(n,a,b,round(b-a,2)) for n,a,b in S]
