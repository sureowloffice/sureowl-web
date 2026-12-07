  const E=window.P.EV;const NW=window.P.NW;const WT=(NW.ig||0)+(NW.tt||0);
  window.__SY=(IN('neon2')||IN('nusa2')||IN('personel'))?1560:1340;
  // ---- 1 judul ----
  if(IN('judul')){speedLines(t,0,.9,640);titleCard21(t,0,B('judul')+.05);confetti(t,.3,50)}
  badgeHari(t,B('judul'));wargaPill(t,B('judul')+.1);handle(t);
  // ---- 2 empat nama, semua 1 like ----
  if(IN('empat')){[[0,290,360],[1,790,380],[2,290,640],[3,790,660]].forEach(([i,X,Yy],k)=>nmCard(t,A('empat')+.1+k*.18,i,X,Yy,.98));if(t>E.p2+1.2)stamp(t,E.p2+1.2,'SEMUA 1 LIKE!',880,Y,'#111',-.04)}
  // ---- 3 gugur ----
  if(IN('gugur')){nmCard(t,A('gugur')+.05,3,W/2,420,1.35,E.p5);if(t>E.p4)sticker(t,E.p4,B('gugur'),'UDAH DIPAKE BAND BENERAN',720,.03,'#16132B','#fff')}
  // ---- 4 audisi ----
  if(IN('audisi')){sticker(t,A('audisi')+.1,B('audisi'),'SISA 3 NAMA',300,-.03,Y,'#111');if(t>E.p7)stamp(t,E.p7,'AUDISI NAMA!',500,'#E53935','#fff',-.05)}
  // ---- 5 neon ----
  if(IN('neon')||IN('neon2')){pin(t,A('neon')+.1,W/2,215,1,'#FF2FD0');glowTitle(t,A('neon')+.35,B('neon2'),'NEON RUINS',360,'#FFB3F0','#FF2FD0',170,1);usul(t,A('neon')+.6,B('neon2'),'auzankhalifalhapis',490);if(t>E.p9)sticker(t,E.p9,B('neon2'),'GAYA ROCK 🤘',640,.03,'#3FE0FF','#111')}
  // ---- 6 antariksa ----
  if(IN('antariksa')||IN('antariksa2')){stars(t,A('antariksa'),B('antariksa2'));pin(t,A('antariksa')+.1,W/2,215,2,'#3F7CC4');glowTitle(t,A('antariksa')+.3,B('antariksa2'),'SWARA ANTARIKSA',360,'#FFFFFF','#7FB2FF',150,0);usul(t,A('antariksa')+.6,B('antariksa2'),'ur_writtergirl',490);
    if(t>E.p11)quoteCard(t,E.p11,B('antariksa2'),600,'ARTINYA','"Suara yang menjangkau semesta"')}
  // ---- 7 nusantara ----
  if(IN('nusa')||IN('nusa2')){pin(t,A('nusa')+.1,W/2,215,3,'#B5651D');glowTitle(t,A('nusa')+.3,B('nusa2'),'SYMPHONY OF NUSANTARA',360,'#FFD23F','#FF9800',130,0);usul(t,A('nusa')+.6,B('nusa2'),'arjuna.senaaa',490);
    if(IN('nusa2')){namePlateAt(t,A('nusa2')+.1,B('nusa2'),'@h.muhammadfiki','TALEMPONG','#D84315',300,700,.85);namePlateAt(t,A('nusa2')+.25,B('nusa2'),'@zaiig4nteng','HADROH','#2E7D32',780,800,.85)}}
  // ---- 8 personel baru ----
  if(IN('personel')){sticker(t,A('personel')+.1,B('personel'),'PERSONEL BARU',300,-.03,'#18C77A','#fff');const K=window.P.PK;
    const ST=[[E.p15,A('personel')+K[0]+.3,'@ufairhh_9','RHYTHM GITAR','#00897B'],[A('personel')+K[0]+.3,A('personel')+K[1]+.3,'@aldoo_sfyann2112','GITAR MELODI','#455A64'],[A('personel')+K[1]+.3,B('personel'),'@aripwasnotfound','PIANIS','#3949AB']];
    ST.forEach(([a,b,u,r,c])=>namePlateAt(t,a,b,u,r,c,W/2,520,1.15));if(t>A('personel')+K[1]+.6)pillTxt('diajak @ramwasnotfound',W/2,660,44,'#F4511E','#fff',popS(t,A('personel')+K[1]+.6),.02)}
  // ---- 9 lantai 2 ----
  if(IN('lantai2')){stamp(t,A('lantai2')+.15,'LANTAI 2?',330,'#7FE0FF','#111',-.04);if(t>E.p18)progressBar(t,E.p18,B('lantai2')+.2,560,WT,800,'WARGA');if(t>E.p19)stamp(t,E.p19,'KURANG '+Math.max(0,800-WT)+'!',780,'#E53935','#fff',.04)}
  // ---- 10 pilih ----
  if(IN('pilih')){[[0,330],[1,600],[2,870]].forEach(([i,Yy],k)=>nmCard(t,E.p20+k*.35,i,W/2+(k-1)*40,Yy,1.05,0,k+1));if(t>E.p21)sticker(t,E.p21,B('pilih'),'BESOK DIPASANG DI STUDIO',1110,.03,Y,'#111')}
  // ---- 11 tutup ----
  if(IN('tutup')){bigButton(t,E.p22,'KOMEN 1, 2, ATAU 3',380,'#E53935');bigButton(t,E.p22+.4,'FOLLOW = JADI WARGA',560,'#18C77A');confetti(t,A('tutup')+.3,50)}
  pres(t);
