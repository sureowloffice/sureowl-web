  const E=window.P.EV,NP=window.NPOS||{};
  window.__SY=(IN('musisi')||IN('rebutan')||IN('tutup')||IN('bas3'))?1545:1340;
  // ---- 1 judul ----
  if(IN('judul')){speedLines(t,0,.9,640);titleCard(t,0,B('judul'))}
  badgeHari(t,B('judul'));wargaPill(t,B('judul')+.1);handle(t);
  // ---- 2 janji ----
  if(IN('janji')){quoteCard(t,E.p1+.05,B('janji'),400,'CAPTION KEMARIN · @viralindongid','"Komen seni lo + partner yang lo cari, nanti gue pertemuin di kota"');
    if(t>E.p2+1.2)stampAt(t,E.p2+1.2,'DITEPATIN!',W/2+160,520,'#18C77A','#18C77A',-.12,100)}
  // ---- 3 dateng: papan komen masuk ----
  if(IN('dateng')){const R=[['nafis_saja','VOKAL','#FF5FA2'],['dvnc.l_','VOKAL','#FF5FA2'],['rafz_x13','GITAR','#7E4BE0'],['edenhilsonnnn','PIANO','#00ACC1'],['_williamwjya','DRUM','#FB8C00'],['2030moveindifferent','DRUM','#FB8C00'],['_muh.attal27','BASS','#E53935'],['_inizell','BASS','#E53935'],
     ['damnyonnn','BASS','#E53935'],['naadhifasy','TARI','#18C77A'],['elala.alalala','TARI','#18C77A'],['iits.alip','TARI','#18C77A'],['2809_2404','HADROH','#8D6E63'],['alyapurple_12.4','LUKIS','#1E88E5'],['auzankhalifalhapis','USUL','#555']];
    nameBoard(t,A('dateng')+.15,B('dateng'),250,'KOMEN MASUK','19 KOMEN · 15 WARGA',R,2,.1)}
  // ---- 4 musisi: kamera geser, tiap stasiun ----
  if(IN('musisi')){const ST=[[E.p4,E.p5-.05,[['nafis_saja','VOKAL','#FF5FA2',-1],['dvnc.l_','VOKAL','#FF5FA2',1]],['nafis_saja','Akuu mau jadi vokalis']],
      [E.p5,E.p6-.05,[['rafz_x13','GITAR','#7E4BE0',0]],['rafz_x13','Aku mau jadi pemain gitar bangg']],
      [E.p6,E.p7-.05,[['edenhilsonnnn','PIANO','#00ACC1',0]],['edenhilsonnnn','Aku mau pianist bg']],
      [E.p7,B('musisi'),[['_williamwjya','DRUM','#FB8C00',-1],['2030moveindifferent','DRUM','#FB8C00',1]],['_williamwjya','Gw mau bg jadi pemain drum']]];
    ST.forEach(([a,b,pl,[u,tx]],k)=>{if(t<a-.2||t>b)return;beam(t,a,b,W/2);komen(t,a+.05,b,u,tx,285,k,'komen di video Panggung Festival');
      const XS=[[180,790],[520],[560],[310,960]][k];pl.forEach(([nm,role,col,sd],j)=>namePlateAt(t,a+.12+j*.1,b,'@'+nm,role,col,XS[j],690,pl.length>1?.66:.8));notes(t,a+.2,B('musisi'),W/2+260,1230)})}
  // ---- 5 tiga bassist ----
  if(IN('bas3')){const BB=[['_muh.attal27','gua mau jadi pemain bass bang'],['_inizell','gw mau jadi bassist bangg'],['damnyonnn','gw basistt bangg']];const TT=[E.p9,E.p10,E.p11];const PX=[175,540,905],PY=720;
    BB.forEach(([u,tx],k)=>{if(t<TT[k])return;beam(t,TT[k],B('bas3'),PX[k]);namePlateAt(t,TT[k]+.05,B('bas3'),'@'+u,'BASS',BC[k],PX[k],PY,.5);komenMini(t,TT[k],B('bas3'),u,tx,200+k*118,k)});
    bassCounter(t,E.p8,B('bas3'),1250)}
  // ---- 6 kaget ----
  if(IN('kaget')){stamp(t,A('kaget')+.25,'BASSIST REBUTAN?!',380,'#E53935','#fff',-.05);if(t>E.p13)sticker(t,E.p13,B('kaget'),'BIASANYA: PALING SUSAH DICARI',530,.03,'#fff','#111')}
  // ---- 7 rebutan ----
  if(IN('rebutan')){sticker(t,A('rebutan')+.15,B('rebutan'),'DI KOTA SENI:',330,-.03,'#16132B',Y);if(t>E.p14+.7)stamp(t,E.p14+.7,'REBUTAN!',490,Y,'#111',-.05)}
  // ---- 8 semua masuk ----
  if(IN('masuk')){const a=A('masuk');[.65,1.45].forEach(q=>burst(t,a+q,420));counterN(t,a+.2,B('masuk'),'PERSONEL:',3,9,E.p16-.2,E.p17+.3,470);if(t>E.p16)sticker(t,E.p16,B('masuk'),'BAND PERTAMA KOTA SENI',300,-.03,'#E53935','#fff');confetti(t,E.p17,80)}
  // ---- 9 papan personel ----
  if(IN('papan')){const R=[['nafis_saja','VOKAL','#FF5FA2'],['dvnc.l_','VOKAL','#FF5FA2'],['rafz_x13','GITAR','#7E4BE0'],['_muh.attal27','BASS','#E53935'],['_inizell','BASS','#E53935'],['damnyonnn','BASS','#E53935'],['_williamwjya','DRUM','#FB8C00'],['2030moveindifferent','DRUM','#FB8C00'],['edenhilsonnnn','PIANO','#00ACC1'],
     ['naadhifasy','TARI','#18C77A'],['elala.alalala','TARI','#18C77A'],['iits.alip','TARI','#18C77A'],['2809_2404','HADROH','#8D6E63'],['alyapurple_12.4','LUKIS','#1E88E5'],['auzankhalifalhapis','USUL','#555']];
    nameBoard(t,A('papan')+.05,B('papan')+.05,300,'PERSONEL BAND #1','15 WARGA',R,2,.04)}
  // ---- 10 hitungan ----
  if(IN('hitung')){sticker(t,A('hitung')+.1,B('hitung'),'LATIHAN PERTAMA',330,-.03,'#16132B',Y);bigCount(t,A('hitung')+.55,'1');bigCount(t,A('hitung')+1.0,'2');bigCount(t,A('hitung')+1.45,'3!','#E53935')}
  // ---- 11 gempa ----
  if(IN('gempa')){const a=A('gempa')+.2;shock(t,a,W/2,760);stamp(t,a,'DUMMM!!',420,'#E53935','#fff',-.06);if(t>E.p21){stamp(t,E.p21,'GEMPA!',620,Y,'#111',.05);crack(t,E.p21,B('gempa'),W*.68,1000)}}
  // ---- 12 auzan ----
  if(IN('auzan')){komen(t,A('auzan')+.15,B('auzan'),'auzankhalifalhapis','Tapi kok gak ada tempat latihan band',290,1,'komen di video game Kota Seni');
    namePlateAt(t,A('auzan')+.3,B('auzan'),'@auzankhalifalhapis','USUL','#555',240,900);if(t>E.p23)stamp(t,E.p23+.3,'TEMPAT LATIHAN: 0',1110,'#E53935','#fff',-.04)}
  // ---- 13 tari ----
  if(IN('tari')){komen(t,A('tari')+.15,B('tari'),'iits.alip','aku Alif mau jadi penari dan koreografer',290,2,'komen di video Panggung Festival');
    const PX=[130,500,900];[['naadhifasy'],['elala.alalala'],['iits.alip']].forEach(([n],k)=>namePlateAt(t,A('tari')+.3+k*.1,B('tari'),'@'+n,'TARI','#18C77A',PX[k],830,.66));
    if(t>E.p25)sticker(t,E.p25,B('tari'),'LATIHAN DI PINGGIR JALAN',1110,.03,'#fff','#111');stampAt(t,A('tari')+1.85,'BRUK!',W*.78,900,'#E53935','#E53935',.12,80)}
  // ---- 14 lahan ----
  if(IN('lahan')||IN('cta')){const sc=IN('cta')?.78:1,yy=IN('cta')?300:560;if(IN('lahan'))stamp(t,A('lahan')+.15,'BESOK BANGUN APA?',300,Y,'#111',-.04);
    choice(t,E.p27,1,'STUDIO BAND','usul @auzankhalifalhapis',  '#E53935',W/2-235*sc,yy+(IN('cta')?0:0),sc);choice(t,E.p28,2,'SANGGAR TARI','buat @iits.alip dkk','#18C77A',W/2+235*sc,yy,sc);if(IN('lahan')){pin(t,E.p27,120,1180,1,'#E53935');pin(t,E.p28,960,1180,2,'#18C77A')}}
  // ---- 15 cta ----
  if(IN('cta')){bigButton(t,E.p29,'KOMEN "BAND" ATAU "TARI"',560,'#E53935');if(t>E.p30)sticker(t,E.p30,B('cta'),'YANG MENANG DIBANGUN BESOK',1110,.03,'#fff','#111')}
  // ---- 16 tutup ----
  if(IN('tutup')){notes(t,A('tutup')+.2,B('tutup'),W/2+300,1230);notes(t,A('tutup')+.4,B('tutup'),W/2-300,1180);
    if(t>E.p31)sticker(t,E.p31,B('tutup')+1,'BELUM ADA NAMA LO? KOMEN SENI LO',300,-.03,'#16132B',Y);
    if(t>E.p33)sticker(t,E.p33,B('tutup')+1,'KIRIM KE TEMEN LO YANG NGAKU BASSIST',440,.03,'#1E88E5','#fff');
    if(t>E.p33+1.2)bigButton(t,E.p33+1.2,'FOLLOW = JADI WARGA',600,'#18C77A')}
  pres(t);
