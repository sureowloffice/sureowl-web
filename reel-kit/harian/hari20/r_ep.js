  const E=window.P.EV;const NW=window.P.NW;const WT=(NW.ig||0)+(NW.tt||0);
  window.__SY=(IN('bass4')||IN('drum5')||IN('baru')||IN('tutup')||IN('arjuna'))?1545:1340;
  // ---- 1 judul ----
  if(IN('judul')){speedLines(t,0,.9,640);titleCard20(t,0,B('judul')+.05);confetti(t,.3,60)}
  badgeHari(t,B('judul'));wargaPill(t,B('judul')+.1);handle(t);
  // ---- 2 voting ----
  if(IN('voting')){voteBoard(t,A('voting')+.05,B('voting'),330,4,2,'BAND','TARI','BAND: @nafis_saja @rztsk @jaden_969 @myself.zenith · TARI: @naadhifasy @iits.alip');
    if(t>E.p2)sticker(t,E.p2,B('voting'),'HARI INI: BANGUN STUDIO BAND',940,-.03,'#E53935','#fff')}
  // ---- 3 bangun: label tahap ----
  if(IN('bangun')){const ST=[[E.p4,'1 · FONDASI'],[E.p5,'2 · TEMBOK'],[E.p6,'3 · ATAP'],[E.p7+.8,'4 · PEREDAM']];let cur=null;for(const s of ST)if(t>=s[0])cur=s;if(cur)sticker(t,cur[0],B('bangun'),cur[1],330,-.03,'#16132B',Y);
    if(t<E.p4)sticker(t,A('bangun')+.1,E.p4,'KERJA BAKTI',330,-.03,'#16132B',Y);
    pillTxt('TUKANG: @nafis_saja · @rztsk · @jaden_969 · @myself.zenith',W/2,1180,34,'rgba(12,12,20,.85)','#fff',popS(t,A('bangun')+.4),0)}
  // ---- 4 dalam: band main, getaran aman ----
  if(IN('dalam')){gauge(t,A('dalam')+.3,B('dalam'),420,'GETARAN');if(t>E.p9)stamp(t,E.p9,'NGGAK GEMPA!',640,'#18C77A','#fff',-.05);notes(t,A('dalam')+.2,B('dalam'),W/2+300,1150);notes(t,A('dalam')+.4,B('dalam'),W/2-300,1100)}
  if(IN('aman')){stamp(t,A('aman')+.2,'KOTA AMAN!',420,Y,'#111',-.05);confetti(t,A('aman')+.3,40)}
  // ---- 5 antrean ----
  if(IN('antre')){if(t>E.p13)stamp(t,E.p13,'ANTREAN?!',400,'#E53935','#fff',-.06)}
  // ---- 6 bassist 4 ----
  if(IN('bass4')){counterN(t,A('bass4')+.05,B('bass4'),'BASSIST:',3,4,E.p14+.3,E.p15,430);komen(t,A('bass4')+.1,B('bass4'),'abhitah1234','pangin jadi bass fong',250,0,'komen di TikTok HARI 19')}
  // ---- 7 drummer 5 ----
  if(IN('drum5')){counterN(t,A('drum5')+.05,B('drum5'),'DRUMMER:',2,5,E.p16+.3,E.p17+.1,500);if(t>E.p18)komen(t,E.p18,B('drum5'),'auzankhalifalhapis','Ini kan gw drummer kota woii',250,1,'komen di HARI 19');
    if(t<E.p18)komen(t,A('drum5')+.1,E.p18,'myself.zenith','band Ng gw mau masuk dong gw drummer',250,2,'komen di TikTok HARI 19')}
  // ---- 8 warga baru ----
  if(IN('baru')){const ST=[[A('baru')+.05,A('baru')+2.75,[['ramwasnotfound','BIOLA','#8E24AA',215],['h.muhammadfiki','TALEMPONG','#D84315',810]]],[A('baru')+2.95,A('baru')+4.25,[['zaiig4nteng','HADROH','#2E7D32',245],['saldiibeak','TEATER','#212121',780]]],[A('baru')+4.45,B('baru'),[['dilnadil88','GITAR MELODI','#1565C0',215],['alftraaa_26','KIBOR','#00838F',835]]]];
    ST.forEach(([a,b,pl])=>pl.forEach(([n,r,c,X],j)=>namePlateAt(t,a+.1+j*.12,b,'@'+n,r,c,X,870,.55)));sticker(t,A('baru')+.2,B('baru'),'MASUK BUKU WARGA',330,-.03,'#16132B',Y)}
  // ---- 9 arjuna ----
  if(IN('arjuna')){komen(t,A('arjuna')+.1,E.p25,'arjuna.senaaa','Yahhh, bang, padahal gw udah komen tapi ngak dimasukin',260,3,'komen di HARI 19');
    if(t>E.p25){const R=[['arjuna.senaaa','BARU','#E65100'],['abhitah1234','BASS','#E53935'],['auzankhalifalhapis','DRUM','#FB8C00'],['myself.zenith','DRUM','#FB8C00'],['rayyandra477','DRUM','#FB8C00'],['ramwasnotfound','BIOLA','#8E24AA'],['h.muhammadfiki','TALEMPONG','#D84315'],['zaiig4nteng','HADROH','#2E7D32'],['saldiibeak','TEATER','#212121'],['dilnadil88','GITAR','#1565C0'],['alftraaa_26','KIBOR','#00838F']];
      nameBoard(t,E.p25,B('arjuna')+.05,240,'BUKU WARGA','+11 HARI INI',R,1,.05)}}
  // ---- 10 tari ----
  if(IN('tari')){sticker(t,A('tari')+.15,B('tari'),'TIM TARI',330,-.03,'#18C77A','#fff');if(t>E.p27)quoteCard(t,E.p27,B('tari'),520,'IDE WARGA · @ur_writtergirl','"Kenapa gak bikin 1 gedung yang punya 2 lantai??? Lantai 1 untuk tari, Lantai 2 untuk band"')}
  // ---- 11 lantai 2 ----
  if(IN('lantai2')){stamp(t,A('lantai2')+.2,'LANTAI 2 = SANGGAR TARI',330,'#7FE0FF','#111',-.04);if(t>E.p30)progressBar(t,E.p30,B('lantai2')+.2,560,WT,800,'WARGA')}
  // ---- 12 nama band ----
  if(IN('nama')){stamp(t,A('nama')+.2,'NAMA BAND: ???',330,'#E53935','#fff',-.05);if(t>E.p32)bigButton(t,E.p32,'KOMEN NAMA BAND-NYA',540,'#E53935');if(t>E.p33)sticker(t,E.p33,B('nama'),'LIKE TERBANYAK DIPAKAI BESOK',690,.03,'#fff','#111')}
  // ---- 13 tutup ----
  if(IN('tutup')){bigButton(t,E.p34,'FOLLOW = JADI WARGA',330,'#18C77A');if(t>E.p35)sticker(t,E.p35,B('tutup')+1,'KIRIM KE TEMEN LO YANG NGAKU DRUMMER',500,.03,'#1E88E5','#fff')}
  pres(t);
