import json
d=json.load(open('tl.json'))
HL=set('Gitar pojok kamar? berdebu. Kota Seni, aturannya. Tiga berkarya… berdebu. Tujuh hilang. biasa. Raka. gitar. Kerja, pulang, tidur. keenam. Besok… hilang. Sabtu. Festival. tampil… pinggir. sendirian. Nadia, Satu lagu. selamat. cerita. game aturannya kuas kamera disentuh? komen. Sabtu tujuh Festival bersihin'.split())
SUB=[]
for a,e,s in d['PH']:
    ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(e-a)*.95,3));acc+=w
    SUB.append([a,round(e+.2,2),s,[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
P={'S':{n:[a,b] for n,a,b in d['S']},'EV':d['EV'],'NW':json.load(open('nw.json')),'HC':[],'TOT':d['TOT'],'T':{},'KF':{}}
FX={'punch':[d['EV']['p8'],d['EV']['p27'],d['EV']['p4']],'shake':[],'freeze':[],'comic':[],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';')
print(len(SUB))
