import json,sys,os
P=['Kenapa pas galau, lagu sedih malah bikin tenang?','Kamu pasti pernah. Baru putus. Capek kuliah atau kerja. Atau kangen rumah.','Terus yang kamu lakuin... muter lagu sedih. Iya kan?','Katanya, otak ngeluarin hormon penenang. Tapi pas diuji... hasilnya nggak gitu.','Peneliti nanya tujuh ratus tujuh puluh dua orang.','Jawabannya: lagu sedih bikin kamu ngerasa nggak sendirian.','Dan yang paling sering muncul... bukan sedih. Tapi kangen.','Jadi pas kamu galau, coba gini: mulai dari lagu sedih, terus pelan-pelan ganti ke lagu yang lebih cerah.','Tapi kalau malah makin kepikiran, stop dulu. Cerita ke temen kamu.','Sekarang aku penasaran. Lagu apa yang nemenin kalian pas galau? Tulis di komen.','Kirim ke temen kamu yang lagi galau. Follow, besok aku bongkar kenapa lagu lama bikin kita flashback.']
O=.25
if os.path.exists('vo/al.json'):al=json.load(open('vo/al.json'))
else:
    al=[];t=0
    for p in P:d=len(p)/13.5;al.append([t,t+d,p]);t+=d+.35
HL=['galau','sedih','tenang','putus','capek','kangen','iya','hormon','nggak','772','tujuh','sendirian','cerah','stop','temen','komen','kirim','follow','flashback','diuji']
SUB=[]
for a,b,s in al:
    a+=O;b+=O;ws=s.split();n=len(ws)
    groups=[];cur=[]
    for w in ws:
        cur.append(w)
        if len(' '.join(cur))>22 or w.endswith(('.','?',',')) and len(' '.join(cur))>12:groups.append(cur);cur=[]
    if cur:groups.append(cur)
    tot=sum(len(w)+1 for w in ws);acc=0
    for g in groups:
        ga=a+acc/tot*(b-a);wt=[]
        for w in g:wt.append(round(a+acc/tot*(b-a),3));acc+=len(w)+1
        gb=a+acc/tot*(b-a)
        SUB.append([round(ga,3),round(gb+.05,3),' '.join(g),HL,wt])
for i in range(len(SUB)-1):SUB[i][1]=min(SUB[i][1],SUB[i+1][0])
E=[round(a+O,3) for a,b,s in al];TOT=round(al[-1][1]+O+1.8,2)
open('data.js','w').write('window.SUB='+json.dumps(SUB,ensure_ascii=False)+';window.P='+json.dumps({'E':E,'TOT':TOT})+';')
json.dump({'E':E,'TOT':TOT},open('tl.json','w'));print(TOT,E)
