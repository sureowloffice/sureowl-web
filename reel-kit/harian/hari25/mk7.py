import json
al=json.load(open('vo/al.json'));O=.4
d=json.load(open('tl0.json'));S=d['S'];TOT=d['TOT']
HL={'manajer.','ngamuk.','Ufairhh.','peresmian...','jalan.','kepanasan,','kehujanan?','Kurang','delapan.','jadwal.','Pagi:','Siang:','protes.','"Jadwal','jadwal."','dalam.','Adem.','Ufairhh.','ditawar.','JKT48.','Festival.','ke-800,','Follow','galak'}
SUB=[]
for a,b,s in al:
    a+=O;b+=O;ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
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
SG=[[0.02, 1.37], [1.8, 3.1], [3.43, 4.78], [5.2, 6.35], [6.87, 8.46], [8.93, 10.81], [11.07, 12.78], [13.18, 14.31], [14.64, 17.15], [17.53, 19.03], [19.36, 21.15], [21.51, 22.21], [22.61, 24.19], [24.56, 25.88], [26.34, 26.67], [26.97, 28.18], [28.6, 29.43], [29.76, 30.74], [31.1, 32.02], [32.32, 33.44], [33.8, 35.82], [36.08, 37.36], [37.74, 38.22], [38.49, 39.33], [39.75, 41.93], [42.23, 43.92], [44.44, 45.33], [45.6, 49.26], [49.59, 50.02], [50.4, 52.38], [52.68, 53.91], [54.24, 56.16], [56.59, 57.17], [57.52, 58.36], [58.67, 60.63]]
P={'SG':[round(a+O,2) for a,b in SG],'S':S,'EV':E,'NW':json.load(open('nw.json')),'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[SG[2][0]+O,S['ufa'][0],SG[19][0]+O,S['dalam'][0],S['cta'][0]],'shake':[SG[2][0]+O+.3,SG[19][0]+O],'freeze':[],'comic':[],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':E},open('tl.json','w'))
print(TOT)
