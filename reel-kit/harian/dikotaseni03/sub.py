import json
d=json.load(open('tl.json'));NW=json.load(open('nw.json'))
HL=set('Kota Seni buka lagi… terjadi. enam tujuh tujuh. Sekarang… tujuh ratus sebelas! Tiga empat baru sehari. Makasih Ilarf, Pungz, Fadli, Alip, Gholib, follow. Follow warga, resmi Seni. jujur… jauh target Panggung Festival nyala sepuluh ribu. Baru sebelas. pasukan seni! Musisi, pelukis, fotografer, editor, penari, bareng-bareng, berkarya Seni apa? Komen Kirim seni. follow, pasukan kota!'.split())
SUB=[]
for a,e,s in d['PH']:
    ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(e-a)*.95,3));acc+=w
    SUB.append([a,round(e+.2,2),s,[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
P={'S':{n:[a,b] for n,a,b in d['S']},'TOT':d['TOT'],'T':{},'KF':d['K'],'EV':d['EV'],'HC':[],'NW':NW}
FX={'punch':[d['EV']['p4'],d['EV']['p17']],'shake':[d['EV']['p13']],'freeze':[],'comic':[[d['EV']['p4'],'rays','',.5,.5],[d['EV']['p17']+.3,'speed','',.5,.5]],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';')
print(len(SUB))
