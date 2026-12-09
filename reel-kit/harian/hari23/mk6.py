import json
al=json.load(open('vo/al.json'));O=.4
d=json.load(open('tl0.json'));S=d['S'];TOT=d['TOT']
HL={'Sabtu','masalah.','tari','latihan.','lantai','delapan','ratus.','Kurang','lima','belas.','sibuk','Gitaris','tuning','Keyboardist','kabelnya','Drummer','duluan.','luar.','batal.','Follow','Tag'}
SUB=[]
for a,b,s in al:
    a+=O;b+=O;ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(b-a)*.92,3));acc+=w
    SUB.append([round(a,3),round(b+.25,3),s,[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
E={'p%d'%i:round(al[i][0]+O,3) for i in range(len(al))}
P={'S':S,'EV':E,'NW':json.load(open('nw.json')),'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[E['p1'],E['p6'],S['gitar'][0],S['drum'][0],E['p13']],'shake':[E['p1'],E['p13'],E['p10']+.9],'freeze':[],
    'comic':[[E['p1'],'speed',0,0,0],[S['gitar'][0],'speed',0,0,0],[E['p13'],'rays',0,0,0]],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':E},open('tl.json','w'))
print(TOT)
