import json,sys
d=json.load(open('tl.json'));T=d['T'];S=d['S'];TOT=d['TOT'];K=d['K'];EV=d['EV']
AL=json.load(open('al.json'));NW=json.load(open('nw.json'))
SUB=[]
HL=set('butuh banyak anak seni. sekarang… sedikit banget. Kota Seni, Panggung Festival nyala sepuluh ribu. satu lampu nyala. Sekarang? tujuh. gelap… sepi. Bima gitaris. nyala. vokalis. mural, karya, festival sedikit, ketemu. Bayangin nyala. Festival Besar Seni. bareng… vokalisnya. butuh lo. Follow, lampu nyala, ke-678. Kirim seni, cepet. komen partner kota.'.split())
for b in ['B0','B1','B2','B3','B4']:
    for a,e,s in AL[b]:
        t=T[b]+a;dd=e-a;ws=s.split();wl=[max(1,len(x)) for x in ws];tot=sum(wl);acc=0;wt=[]
        for w in wl:wt.append(round(t+acc/tot*dd*.95,3));acc+=w
        SUB.append([round(t,2),round(e+T[b]+.18,2),s.replace('ke-678','ke-%d'%(NW['ig']+NW['tt']+1)),[w for w in ws if w in HL],wt])
SUB.sort(key=lambda r:r[0])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
P={'S':{n:[a,b] for n,a,b in S},'TOT':TOT,'T':T,'KF':K,'EV':EV,'HC':[],'NW':NW}
FX={'punch':[EV['fbesar']],'shake':[],'freeze':[],'comic':[[EV['fbesar'],'rays','',.5,.5]],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';')
json.dump(FX,open('fx.json','w'));print(len(SUB))
