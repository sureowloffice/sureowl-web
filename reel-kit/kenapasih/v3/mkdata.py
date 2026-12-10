import json,os
P=['Kenapa pas galau... lagu sedih malah bikin tenang?','Jam dua pagi.','Lampu kamar udah mati, tapi mata kamu belum.','Kepala penuh. Dada sesak.','Dan tangan kamu... malah nyari lagu paling sedih di playlist.','Aneh, kan?','Harusnya lagu sedih bikin makin sedih.','Tapi ada satu hal yang jarang orang sadari.','Lagu sedih itu... kayak temen yang duduk di sebelah kamu, waktu hujan.','Dia nggak nyuruh kamu berhenti sedih.','Dia nggak bilang, "udah, jangan nangis."','Dia cuma nemenin.','Diam. Di sebelah kamu.','Sampai hujannya reda.','Itu kenapa kamu tenang.','Bukan karena sedihnya hilang...','tapi karena kamu nggak sendirian.','Dan kalau nanti hujannya udah reda, pelan-pelan ganti lagunya.','Terus cerita ke orang yang kamu percaya.','Karena kadang, kita cuma butuh ditemenin... sampai jam dua pagi lewat.','Tag temen kamu yang lagi butuh ditemenin.','Kalau kamu suka cerita kayak gini, follow.']
O=.25
if os.path.exists('vo/al.json'):al=json.load(open('vo/al.json'))
else:
    al=[];t=0
    for p in P:d=len(p)/11.5;al.append([t,t+d,p]);t+=d+.55
E=[round(a+O,3) for a,b,s in al];TOT=round(al[-1][1]+O+2.0,2)
open('data.js','w').write('window.SUB=[];window.P='+json.dumps({'E':E,'TOT':TOT})+';')
json.dump({'E':E,'TOT':TOT},open('tl.json','w'));print(TOT)
