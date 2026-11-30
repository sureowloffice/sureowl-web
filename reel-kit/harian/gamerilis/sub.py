import json
d=json.load(open('tl.json'));NW=json.load(open('nw.json'))
HL=set('Kota Seni mainin! avatar lahan nyangkul, nanem, panen. seni musik, lukis, foto, editor. kota, warga sapa, joget follow? demo tiga gratis, akun. kesimpen warga? Follow Viralindong. jadi bio. Komen avatar kirim seni. kota!'.split())
SUB=[]
for a,e,s in d['PH']:
    ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(e-a)*.95,3));acc+=w
    SUB.append([a,round(e+.2,2),s,[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
P={'S':{n:[a,b] for n,a,b in d['S']},'EV':d['EV'],'NW':NW,'DEMOY':int(json.load(open('demoy.json'))['y']) if __import__('os').path.exists('demoy.json') else 1000,'HC':[]}
FX={'punch':[d['EV']['bisa'],d['EV']['artinya']],'shake':[],'freeze':[],'comic':[],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';')
print(len(SUB))
