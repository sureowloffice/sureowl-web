import json
al=json.load(open('vo/al.json'));O=.4
d=json.load(open('tl0.json'));S=d['S'];TOT=d['TOT']
HL={'band:','dance:','...jalanan.','dance','latihan.','FYP,','trotoar.','sembilan','lantai','dua.','Jikrim','Alip','huff.','manajer.','Lowongan','"manajer".','Aldoo,','melodi','ratus...','siapa?','Kirim','nge-dance.'}
SUB=[]
for a,b,s in al:
    a+=O;b+=O;s=s.replace('Your Writter Girl','ur_writtergirl');ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(b-a)*.92,3));acc+=w
    n=len(ws);L=len(s)
    if L<=26:ch=[list(range(n))]
    else:
        k=1;best=99
        for j in range(1,n):
            d=abs(len(' '.join(ws[:j]))-len(' '.join(ws[j:])))
            if d<best:best=d;k=j
        ch=[list(range(k)),list(range(k,n))]
    for ci,idx in enumerate(ch):
        ca=wt[idx[0]];cb=wt[ch[ci+1][0]] if ci+1<len(ch) else b+.25
        SUB.append([round(ca,3),round(cb,3),' '.join(ws[j] for j in idx),[ws[j] for j in idx if ws[j] in HL],[wt[j] for j in idx]])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
E={'p%d'%i:round(al[i][0]+O,3) for i in range(len(al))}
P={'S':S,'EV':E,'NW':json.load(open('nw.json')),'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[E['p1']+.9,S['jalan'][0],E['p8'],E['p10']],'shake':[E['p1']+.9],'freeze':[],'comic':[],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':E},open('tl.json','w'))
print(TOT)
