import json
al=json.load(open('vo/al.json'));O=0
d=json.load(open('tl0.json'));S=d['S'];TOT=d['TOT']
HL={'PAK!','Milikmu','ribut','Dukon.','Dewa','19.','Reality','Club','nggak','bisa.','Simfoni','Hampa.','post-rock.','sepuluh','menit','gimana?"','tiga','lawas','aneh.','manggung?"','janji.','Dukon,','Patan,','Sanesha.','undian','catet.','Kurang','tiga','"SATU"','judul','baru','seni','follow,','tampil.','ribet'}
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
SG=[[3.02, 4.45], [4.8100000000000005, 7.0], [7.61, 8.530000000000001], [8.940000000000001, 10.52], [10.98, 11.88], [12.15, 13.46], [13.88, 14.93], [15.42, 16.95], [17.23, 19.3], [19.7, 21.92], [22.33, 23.26], [23.57, 24.45], [24.89, 25.95], [26.38, 26.82], [27.09, 28.29], [28.61, 29.66], [30.06, 31.39], [31.76, 33.34], [33.71, 35.54], [35.87, 37.22], [37.61, 38.78], [39.15, 40.88], [41.21, 46.44], [46.85, 48.81], [49.09, 49.56], [49.99, 51.75], [52.11, 54.21], [54.47, 55.58], [55.89, 57.83], [58.1, 61.14], [61.44, 64.13], [64.41, 66.45]]
TR={'ribut':'whip','komen':'zoom','dewa':'glitch','reality':'leak','space':'whip','drummer':'glitch','dance':'whip','sadar':'zoom','lawas':'whip','aneh':'whip','kapan':'whip','naik':'flash','tiga':'zoom','sanesha':'whip','segel':'glitch','pilih':'whip','cta':'leak'}
CAM={'teriak':[['hand',1.2],['crash',0.15]],'ribut':[['hand',1],['snap',1.6,1.35,.5,.42]],'komen':[['in',.1]],'dewa':[['out',.18],['crash',2.1]],'reality':[['pan',60]],'space':[['out',.2]],'drummer':[['hand',1.3],['snap',1.5,1.35,.5,.42]],'dance':[['hand',.8],['in',.12]],'sadar':[['in',.2],['snap',2.3,1.3,.5,.4]],'lawas':[['in',.15]],'aneh':[['crash',.1]],'kapan':[['out',.15]],'naik':[['out',.2]],'tiga':[['pan',70]],'sanesha':[['in',.12]],'segel':[['tilt',80]],'pilih':[['out',.1]],'cta':[['hand',.6],['in',.1]]}
P={'CAM':CAM,'TR':TR,'SG':[round(a+O,2) for a,b in SG],'S':S,'EV':E,'NW':json.load(open('nw.json')),'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[0.12,S['ribut'][0],S['dewa'][0]+1.0,S['drummer'][0],S['naik'][0],S['cta'][0]],'shake':[0.15,S['ribut'][0]+.1,S['dewa'][0]+1.0,S['drummer'][0]+.1,S['drummer'][0]+1.2],'freeze':[],'comic':[],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':E},open('tl.json','w'))
print(TOT)
