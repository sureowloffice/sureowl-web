import json
al=json.load(open('vo/al.json'));O=.4
d=json.load(open('tl0.json'));S=d['S'];TOT=d['TOT']
HL={'komen...','cerita.','peresmian','Antariksa.','koreografer:','kartun:','warna,','kejutan.','awal.','peresmian!"','tiga','ngiiing','kepanjangan.','gue','makan.','nyala.','kenceng.','depan.','joget.','resmi','kesegel.','lima','pertama.','judulnya,','seni','follow.','tampil','makan.'}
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
SG=[[0.04, 3.42], [3.88, 6.45], [6.79, 8.77], [9.05, 13.59], [14.04, 15.51], [15.85, 16.95], [17.27, 20.08], [20.47, 22.47], [22.79, 24.76], [25.17, 25.9], [26.26, 28.14], [28.47, 29.7], [30.05, 31.48], [31.79, 33.61], [33.96, 35.48], [35.78, 37.04], [37.4, 39.87], [40.25, 43.3], [43.6, 47.75], [48.04, 51.96], [52.24, 54.78]]
TR={'datang':'whip','koreo':'leak','kartun':'whip','kartun2':'zoom','mandala':'whip','tiga':'glitch','mic':'glitch','mc':'whip','gue':'zoom','makan':'whip','lampu':'flash','naik':'leak','drum':'whip','dance':'whip','joget':'zoom','resmi':'leak','segel':'glitch','lagu':'whip','panggung':'flash','cta':'whip'}
P={'TR':TR,'SG':[round(a+O,2) for a,b in SG],'S':S,'EV':E,'NW':json.load(open('nw.json')),'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[S['datang'][0],S['mic'][0],S['lampu'][0]+.4,S['naik'][0],S['resmi'][0]+.9,S['panggung'][0]],'shake':[S['mic'][0]+.2,S['lampu'][0]+.4]+[S['drum'][0]+.05+k*.5 for k in range(5)]+[S['resmi'][0]+.9],'freeze':[],'comic':[],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':E},open('tl.json','w'))
print(TOT)
