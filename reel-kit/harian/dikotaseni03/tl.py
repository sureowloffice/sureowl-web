import numpy as np,json,os
from scipy.io import wavfile
SR=24000;O=0.3
AL=json.load(open('al.json'));ph=lambda i:round(AL[i][0]+O,3)
sr,v=wavfile.read('vo/A.wav');v=v.astype(np.float32)/32768
TOT=round(len(v)/SR+O+1.4,2)
S=[['p3-hook0',0],['p3-hook',ph(1)-.3],['p3-gerbang',ph(2)-.2],['p3-makasih',ph(5)-.15],['p3-n1',ph(7)-.1],['p3-n2',ph(8)-.05],['p3-n3',ph(8)+.6],['p3-n4',ph(8)+1.15],['p3-n5',ph(8)+1.65],['p3-semua',ph(9)-.05],['p3-resmi',ph(10)-.2],['p3-jauh',ph(12)-.2],['p3-serius',ph(14)-.15],['p3-pasukan',ph(17)-.2],['p3-barisan',ph(18)-.1],['p3-bareng',ph(19)+.9],['p3-cta',ph(21)-.2]]
S=[[n,round(a,3)] for n,a in S]
for k in range(len(S)):S[k].append(S[k+1][1] if k+1<len(S) else TOT)
A={n:a for n,a,b in S};B_=lambda n:[b for m,a,b in S if m==n][0];r=lambda i,n:round(ph(i)-A[n],3)
K={'hlihat':r(1,'p3-hook')+.1,'gstart':r(3,'p3-gerbang')-.2,'tepuk':r(7,'p3-makasih'),'rresmi':r(11,'p3-resmi'),'sbaru':r(16,'p3-serius'),
 'on':.35,'off':round(B_('p3-bareng')-A['p3-bareng']-.45,2),'ckirim':r(23,'p3-cta'),'cfollow':r(24,'p3-cta'),'ting3':r(24,'p3-cta')+.3}
out=np.zeros(int(TOT*SR)+SR,np.float32);i=int(O*SR);out[i:i+len(v)]=v
env=np.convolve(np.abs(out),np.ones(int(SR*.05))/int(SR*.05),'same');env=np.clip(env/np.percentile(env[env>0.01],92),0,1)
for n,a,b in S:
    if n in ['p3-hook','p3-resmi','p3-serius','p3-pasukan','p3-cta']:
        f=[round(float(env[min(len(env)-1,int((a+k/30)*SR))]),3) for k in range(int(round((b-a)*30))+2)]
        json.dump(f,open('/home/claude/sureowl-web/reel-kit/data/talk_%s.json'%n,'w'))
json.dump(K,open('/home/claude/sureowl-web/reel-kit/data/ks3_kf.json','w'))
EV={'p%d'%i:ph(i) for i in range(len(AL))}
json.dump({'TOT':TOT,'S':S,'K':K,'EV':EV,'PH':[[ph(i),round(AL[i][1]+O,3),AL[i][2]] for i in range(len(AL))],'O':O},open('tl.json','w'))
os.makedirs('/tmp/claude-0/ks4/c',exist_ok=True)
NEW=['p3-hook0','p3-hook','p3-gerbang','p3-n1','p3-n2','p3-n3','p3-n4','p3-n5','p3-semua']
open('run.sh','w').write(''.join('cd /home/claude/sureowl-web/reel-kit && NT=D PRES=B node kota_shot.js %s %.3f /tmp/claude-0/ks4/c/%s.mp4 >/tmp/claude-0/ks4/c/%s.log 2>&1\n'%(n,b-a+.1,n,n) for n,a,b in sorted(S,key=lambda q:-(q[2]-q[1])) if n in NEW))
print(TOT,K);[print(n,a,b,round(b-a,2)) for n,a,b in S]
