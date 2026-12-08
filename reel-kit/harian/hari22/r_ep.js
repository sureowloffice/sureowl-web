  const E=window.P.EV;const NW=window.P.NW;const WT=(NW.ig||0)+(NW.tt||0);
  window.__SY=1340;
  if(IN('hook')){hookCard(t,0,B('hook'));speedLines(t,0,.8,560)}
  badgeHari(t,E.p1);wargaPill(t,E.p1+.1);handle(t);
  if(IN('menang')){if(t<E.p3)stamp(t,E.p2,'6 SUARA…',420,'#fff','#111',-.03);if(t>E.p3){burst(t,E.p3,W/2,520);confetti(t,E.p3,70);glowTitle(t,E.p3,B('menang'),'SWARA ANTARIKSA',420,'#FFFFFF','#7FB2FF',160,0);stars(t,E.p3,B('menang'))}
    if(t>E.p4)pillTxt('🎉 SELAMAT @ur_writtergirl',W/2,580,44,Y,'#111',popS(t,E.p4),.02)}
  if(IN('dalam'))sticker(t,A('dalam')+.1,B('dalam'),'TIAP BAND PASTI PUNYA…',380,-.03,'#16132B','#fff');
  if(IN('drum')){tipeCard(t,A('drum'),B('drum'),1,'DRUMMER','NGGAK BISA PELAN','#FF7043','🥁');shock(t,A('drum')+.1)}
  if(IN('bass'))tipeCard(t,A('bass'),B('bass'),2,'BASSIST','NGGAK ADA YANG DENGER','#7FE0FF','🔇');
  if(IN('vokalis'))tipeCard(t,A('vokalis'),B('vokalis'),3,'VOKALIS','TELAT MULU','#FF5FA2','⏰');
  if(IN('antre')){sticker(t,A('antre')+.1,B('antre'),'YANG MAU GABUNG MAKIN BANYAK',330,-.03,'#18C77A','#fff');joinCard(t,E.p10,B('antre'),'_zril.stecu','BASS','#00897B',330,560);joinCard(t,E.p10+.7,B('antre'),'via_ns28','DRUMMER','#E65100',750,720)}
  if(IN('gamelan')){joinCard(t,A('gamelan')+.1,B('gamelan'),'arjunafirakerencherillyn','ROMBONGAN GAMELAN 🎷','#B5651D',W/2,420)}
  if(IN('fest')||IN('stage')){if(t>E.p12)stamp(t,E.p12,'MAU MASUK JUGA?',330,Y,'#111',-.04);if(t>E.p13){pillTxt('BIKIN AVATAR LO DI KOTA SENI',W/2,500,56,'#fff','#111',popS(t,E.p13),.02);pillTxt('🔗 LINK DI BIO',W/2,610,60,'#E53935','#fff',popS(t,E.p13+.5),-.02)}
    if(t>E.p14)bigButton(t,E.p14,'SABTU MALAM · PANGGUNG FESTIVAL',760,'#7E4BE0')}
  if(IN('cta')){bigButton(t,E.p15,'TAG TEMEN DRUMMER LO 🥁',400,'#FF7043');bigButton(t,E.p16,'FOLLOW = JADI WARGA',580,'#18C77A');shock(t,A('cta')+.05)}
  pres(t);
