import json,os
al=json.load(open('vo/al.json'));O=.4
S={'judul':[0,1.8],'voting':[1.8,6.3],'bangun':[6.3,14.0],'dalam':[14.0,18.4],'aman':[18.4,21.8],'antre':[21.8,25.6],'bass4':[25.6,27.9],'drum5':[27.9,32.1],'baru':[32.1,37.3],'arjuna':[37.3,42.3],'tari':[42.3,47.4],'lantai2':[47.4,51.8],'nama':[51.8,57.1],'tutup':[57.1,62.0]}
TOT=62.0
HL={'puluh.','band','empat,','Studio','Band.','fondasi,','tembok,','atap…','peredam.','gempa','berhasil.','aman.','panjang.','empat.','lima.','Auzan','drummer','biola,','talempong','hadroh,','teater.','Arjuna…','depan.','sedih.','ide:','dua','lantai.','Sanggar','Tari,','delapan','ratus.','nama.','nama','like','Follow','ngaku'}
SUB=[]
for a,b,s in al:
    a+=O;b+=O;ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(b-a)*.92,3));acc+=w
    SUB.append([round(a,3),round(b+.25,3),s.replace('Ur writter girl','ur_writtergirl'),[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
EV={'p%d'%i:round(al[i][0]+O,3) for i in range(len(al))};E=EV
NW=json.load(open('nw.json')) if os.path.exists('nw.json') else {'ig':561,'tt':203}
P={'S':S,'EV':EV,'NW':NW,'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[E['p15'],E['p17'],S['arjuna'][0]],'shake':[E['p15'],E['p17'],E['p13']],'freeze':[],
    'comic':[[E['p13'],'speed',0,0,0],[E['p17'],'speed',0,0,0],[E['p10'],'rays',0,0,0],[E['p28'],'sparkle',0,0,0]],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':EV},open('tl.json','w'))
print(len(SUB),TOT,NW)
