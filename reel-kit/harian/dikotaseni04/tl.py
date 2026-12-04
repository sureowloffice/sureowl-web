import json
O=0.3;AL=json.load(open('al.json'));P=lambda i:round(AL[i][0]+O,3)
TOT=round(AL[-1][1]+O+1.6,2)
S=[['k1',0],['k2',P(2)-.15],['s1',P(4)-.15],['s2',P(4)+1.25],['s4',P(5)-.2],['s5',P(10)-.15],['s6a',P(12)-.15],['s6b',P(14)-.15],
   ['s7',P(17)-.2],['s11a',P(19)-.15],['s8',P(20)+.3],['s9',P(21)-.15],['s10',P(24)-.2],['ui1',P(28)-.2],['ui2',P(29)+.9],['s3',P(30)-.2],['s11b',P(32)-.15],['k3',P(34)-.3]]
S=[[n,round(a,3)] for n,a in S]
for k in range(len(S)):S[k].append(S[k+1][1] if k+1<len(S) else TOT)
SRC={'k1':('kf/g1-kamar',30,0),'k2':('kf/g1-kamar2',30,0),'k3':('kf/g1-kamar',30,-1),'s1':('seg/s1-kota',24,0),'s2':('seg/s2-jalan',24,0),'s4':('seg/s4-aturan',24,0),'s5':('seg/s5-raka',24,0),'s6a':('seg/s6a-sedih',24,0),'s6b':('seg/s6b-besok',24,0),
 's7':('seg/s7-fest',24,0),'s11a':('seg/s11-sorak',24,0),'s8':('seg/s8-pinggir',24,0),'s9':('seg/s9-nadia',24,0),'s10':('seg/s10-tampil',24,0),'s3':('seg/s3-alat',24,0),'s11b':('seg/s11-sorak',24,20),'ui1':('raw/ui_seni.png',0,0),'ui2':('raw/ui_studio.png',0,0)}
json.dump({'O':O,'TOT':TOT,'S':S,'SRC':SRC,'PH':[[P(i),round(AL[i][1]+O,3),AL[i][2]] for i in range(len(AL))],'EV':{'p%d'%i:P(i) for i in range(len(AL))}},open('tl.json','w'))
for s in S:print(s,round(s[2]-s[1],2))
print(TOT)
