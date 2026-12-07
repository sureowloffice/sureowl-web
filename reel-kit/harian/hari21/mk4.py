import json,os
al=json.load(open('vo/al.json'));O=.4
d=json.load(open('tl0.json'));S=d['S'];TOT=d['TOT']
D=json.load(open('/home/claude/sureowl-web/reel-kit/data/h21_dur.json'))
HL={'seri.','Empat','satu','like.','Reality','Club...','gugur.','tiga.','Neon','Ruins,','Auzan.','rock.','Swara','Antariksa,','semesta.','Symphony','Nusantara,','Arjuna.','Talempong','hadroh','rhythm','melodi,','pianis','dua?','tujuh','ratus','enam','puluh','lima.','Kurang','dua,','studio.','Follow'}
SUB=[]
for a,b,s in al:
    a+=O;b+=O;ws=s.split();wl=[max(1,len(w)) for w in ws];tot=sum(wl);acc=0;wt=[]
    for w in wl:wt.append(round(a+acc/tot*(b-a)*.92,3));acc+=w
    SUB.append([round(a,3),round(b+.25,3),s.replace('Your Writter Girl','ur_writtergirl'),[w for w in ws if w in HL],wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
EV={'p%d'%i:round(al[i][0]+O,3) for i in range(len(al))};E=EV
NW=json.load(open('nw.json'))
P={'S':S,'EV':EV,'NW':NW,'HC':[],'TOT':TOT,'T':{},'KF':{},'PK':D['h21-personel-k']}
FX={'punch':[E['p1']+1.2,E['p5'],E['p8'],S['neon2'][0],E['p19']],'shake':[E['p5'],E['p8'],E['p19']],'freeze':[],
    'comic':[[E['p1']+1.2,'speed',0,0,0],[E['p8'],'speed',0,0,0],[E['p10'],'sparkle',0,0,0],[E['p12'],'rays',0,0,0],[E['p20'],'speed',0,0,0]],'rx':[]}
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps(P)+';window.FX='+json.dumps(FX)+';window.__CNT=[];')
json.dump({'S':S,'TOT':TOT,'EV':EV},open('tl.json','w'))
print(len(SUB),TOT,NW)
