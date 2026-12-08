import json
al=json.load(open('vo/al.json'));O=.4
c=lambda i:round(al[i][0]+O-.2,2)
names=['hook','menang','dalam','drum','bass','vokalis','antre','gamelan','fest','stage','cta']
cuts=[0,c(2),c(5),c(6),c(7),c(8),c(9),c(11),c(12),c(14),c(15)]
TOT=round(al[-1][1]+O+1.4,2)
S={n:[cuts[k],cuts[k+1] if k+1<len(cuts) else TOT] for k,n in enumerate(names)}
HL={'kota','seni.','dua','band','nama.','Enam','Swara','Antariksa!','tipe','Drummer','pelan.','Bassist','denger.','Vokalis','telat.','gabung','Zril','Via','gamelan.','masuk','avatar','bio.','Sabtu','Panggung','Festival.','Tag','drummer','Follow','warga.'}
SUB=[]
for a,b,s in al:
    a+=O;b+=O;ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(b-a)*.92,3));acc+=w
    SUB.append([round(a,3),round(b+.25,3),s.replace('Your Writter Girl','ur_writtergirl'),[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
E={'p%d'%i:round(al[i][0]+O,3) for i in range(len(al))}
P={'S':S,'EV':E,'NW':json.load(open('nw.json')),'HC':[],'TOT':TOT,'T':{},'KF':{}}
FX={'punch':[E['p3'],S['drum'][0],E['p8']+.9,E['p15']],'shake':[S['drum'][0],S['cta'][0]],'freeze':[],
    'comic':[[E['p3'],'sparkle',0,0,0],[S['drum'][0],'speed',0,0,0],[E['p12'],'rays',0,0,0]],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':E},open('tl.json','w'))
print(TOT,S)
