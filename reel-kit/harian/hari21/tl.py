import json
al=json.load(open('vo/al.json'));O=.4
c=lambda i:round(al[i][0]+O-.2,2)
names=['judul','empat','gugur','audisi','neon','neon2','antariksa','antariksa2','nusa','nusa2','personel','lantai2','pilih','tutup']
cuts=[0,c(2),c(3),c(6),c(8),c(9),c(10),c(11),c(12),c(13),c(14),c(17),c(20),c(22)]
TOT=round(al[-1][1]+O+1.3,2)
S={n:[cuts[k],cuts[k+1] if k+1<len(cuts) else TOT] for k,n in enumerate(names)}
json.dump({'S':S,'TOT':TOT},open('tl0.json','w'))
dur={'h21-'+n:round(b-a+.15,2) for n,(a,b) in S.items()}
rel=lambda i,n:round(al[i][0]+O-S[n][0],2)
dur['h21-gugur-k']=rel(5,'gugur');dur['h21-audisi-k']=rel(7,'audisi')+.2;dur['h21-pilih-k']=rel(21,'pilih')
dur['h21-personel-k']=[rel(15,'personel')+.85,rel(16,'personel')-.1]
json.dump(dur,open('/home/claude/sureowl-web/reel-kit/data/h21_dur.json','w'))
print(TOT);print(S);print(dur)
# talk
import numpy as np
from scipy.io import wavfile
r,v=wavfile.read('vo/A.wav');v=v.astype(np.float32);v/=np.abs(v).max()
for n in ['gugur','pilih']:
    a,b=S[n];out=[]
    for f in range(int((b-a+.2)*30)):
        t=a+f/30-O;i=int(t*r);seg=v[max(0,i):max(0,i+r//30)]
        out.append(float(np.sqrt((seg**2).mean())) if len(seg) else 0.)
    m=max(out) or 1;out=[round(min(1,x/m*1.6),3) if x/m>.08 else 0 for x in out]
    json.dump(out,open('/home/claude/sureowl-web/reel-kit/data/talk_h21-%s.json'%n,'w'))
