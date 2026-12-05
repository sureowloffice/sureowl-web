import json,os
al=json.load(open('vo/al.json'));O=.4
S={'judul':[0,2.9],'janji':[2.9,7.1],'dateng':[7.1,9.9],'musisi':[9.9,14.0],'bas3':[14.0,17.5],'kaget':[17.5,20.6],'rebutan':[20.6,23.0],'masuk':[23.0,27.1],'papan':[27.1,29.0],'hitung':[29.0,31.1],'gempa':[31.1,34.9],'auzan':[34.9,38.4],'tari':[38.4,41.4],'lahan':[41.4,46.5],'cta':[46.5,50.3],'tutup':[50.3,55.6]}
TOT=55.6
HL={'sembilan','belas','janji:','pertemuin','dateng.','vokalis…','gitaris…','pianis…','drummer…','bassist.','Satu.','Dua.','TIGA?!','susah','Rebutan.','masuk.','pertama','pause','bareng…','bukan','musik.','gempa.','Auzan','latihan.','tari','pinggir','jalan.','apa?','Studio','Band.','Sanggar','Tari.','band','tari.','menang,','nama','seni','ngaku'}
SUB=[]
for a,b,s in al:
    a+=O;b+=O;ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(b-a)*.92,3));acc+=w
    SUB.append([round(a,3),round(b+.25,3),s,[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
EV={'p%d'%i:round(al[i][0]+O,3) for i in range(len(al))};E=EV
NW=json.load(open('nw.json')) if os.path.exists('nw.json') else {'ig':549,'tt':0}
P={'S':S,'EV':EV,'NW':NW,'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[E['p11'],S['kaget'][0],E['p14']+.7,S['gempa'][0]+.2],'shake':[E['p11'],S['kaget'][0]+.05,E['p14']+.7,S['gempa'][0]+.2,E['p21']],'freeze':[],
    'comic':[[S['kaget'][0]+.02,'speed',0,0,0],[E['p17'],'rays',0,0,0],[E['p11'],'sparkle',0,0,0],[S['gempa'][0]+.2,'speed',0,0,0]],'rx':[]}
CNT=[[E['p9'],1],[E['p10'],2],[E['p11'],3]]
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT='+json.dumps(CNT)+';')
json.dump({'S':S,'TOT':TOT,'EV':EV},open('tl.json','w'))
print(len(SUB),TOT,NW)
