import json
O=0.3
PH=[(0,.39,'Warga!'),(.81,3.38,'Kota Seni sekarang udah bisa lo mainin!'),(3.77,5.0,'Bikin avatar lo sendiri.'),(5.42,6.27,'Urus lahan lo:'),(6.52,8.79,'nyangkul, nanem, panen.'),
(8.99,9.6,'Pilih seni lo:'),(9.8,12.18,'musik, lukis, foto, atau editor.'),(12.56,13.53,'Terus jalan ke kota,'),(13.82,15.57,'ketemu warga lain,'),(15.76,16.51,'sapa, joget bareng.'),
(16.89,17.31,'Belum follow?'),(17.68,18.82,'Coba demo tiga hari dulu,'),(19.0,20.29,'gratis, tanpa akun.'),(20.78,22.58,'Mau progres lo kesimpen dan main bareng warga?'),
(23.0,23.92,'Follow Viralindong.'),(24.12,25.45,'Follow, artinya jadi warga.'),(25.81,26.56,'Link-nya ada di bio.'),(26.94,27.83,'Komen nama avatar lo,'),(28.12,29.02,'kirim ke temen yang suka seni.'),(29.38,30.05,'Gue tunggu di kota!')]
PH=[(round(a+O,3),round(b+O,3),s) for a,b,s in PH]
EV={k:PH[i][0] for i,k in enumerate(['warga','bisa','avatar','lahan','nyangkul','seni','musik','jalan','ketemu','sapa','belum','demo','gratis','progres','followv','artinya','link','komen','kirim','tunggu'])}
TOT=31.6
S=[['s1-hook',0,EV['avatar']-.15],['s2-ava',EV['avatar']-.15,EV['lahan']-.15],['s3-lahan',EV['lahan']-.15,EV['seni']-.15],['s4-seni',EV['seni']-.15,EV['jalan']-.15],
['s5-plaza',EV['jalan']-.15,EV['belum']-.15],['s6-demo',EV['belum']-.15,EV['progres']-.15],['s7-follow',EV['progres']-.15,EV['komen']-.2],['s8-cta',EV['komen']-.2,TOT]]
S=[[n,round(a,3),round(b,3)] for n,a,b in S]
json.dump({'PH':PH,'EV':EV,'S':S,'TOT':TOT,'O':O},open('tl.json','w'),indent=0)
for s in S:print(s,round(s[2]-s[1],2))
