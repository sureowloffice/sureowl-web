  const E=window.P.EV;const NW=window.P.NW;const WT=(NW.ig||0)+(NW.tt||0);
  window.__SY=1340;
  if(IN('studio')){pillTxt('SABTU: PERESMIAN STUDIO',W/2,330,60,Y,'#111',popS(t,.05),-.03);countdown(t,.4,B('studio'),470)}
  badgeHari(t,B('studio'));wargaPill(t,B('studio')+.1);handle(t);
  if(IN('tari')||IN('tari2')){if(t>E.p1&&t<B('tari'))stamp(t,E.p1,'TAPI ADA MASALAH…',330,'#111','#fff',-.04);if(IN('tari2'))stamp(t,A('tari2'),'GAK PUNYA TEMPAT LATIHAN',360,'#E53935','#fff',.03);if(IN('tari')&&t>E.p2)pillTxt('TIM TARI 💃',W/2,470,56,'#FF5FA2','#fff',popS(t,E.p2),.02)}
  if(IN('lantai2')){stamp(t,A('lantai2')+.15,'LANTAI 2 = SANGGAR TARI',330,'#7FE0FF','#111',-.03);if(t>E.p4+2)pillTxt('BUKA DI 800 WARGA',W/2,470,56,Y,'#111',popS(t,E.p4+2),.02)}
  if(IN('warga')){progressBar(t,A('warga')+.1,B('warga')+.2,420,WT,800,'WARGA');if(t>E.p6)stamp(t,E.p6,'KURANG '+Math.max(0,800-WT)+'!',640,'#E53935','#fff',.04)}
  if(IN('gabung')){stamp(t,A('gabung')+.1,'KOMEN WARGA 💬',300,Y,'#111',-.04);const J=[['yoo_netrall','KEYBOARD','#26A69A'],['satr_1a10','VOKAL','#FF7043'],['rip_absurd','GITAR','#8D6E63'],['jikrimlbb','GURU DRUM','#5C6BC0']];
    J.forEach(([u,r,c],k)=>joinCard(t,A('gabung')+.5+k*.55,B('gabung'),u,r,c,k%2?760:320,470+k*120))}
  if(IN('usul'))usulBoard(t,A('usul')+.05,B('usul'));
  if(IN('sibuk'))sticker(t,A('sibuk')+.1,B('sibuk'),'ANAK BAND: SIBUK SENDIRI',330,-.03,'#16132B','#fff');
  if(IN('gitar'))tipeCard(t,A('gitar'),B('gitar'),1,'GITARIS','TUNING MULU','#18C77A','🎸');
  if(IN('kibor')){tipeCard(t,A('kibor'),B('kibor'),2,'KEYBOARDIST','KABELNYA KE MANA-MANA','#7FE0FF','🔌');cables(t,A('kibor')+.2,B('kibor'))}
  if(IN('drum')){tipeCard(t,A('drum'),B('drum'),3,'DRUMMER','UDAH MULAI DULUAN','#FF7043','🥁');shock(t,E.p10+.9)}
  if(IN('luar'))stamp(t,A('luar')+.15,'TIM TARI CUMA NONTON…',330,'#fff','#111',-.03);
  if(IN('batal')){countdown(t,A('batal')+.1,B('batal'),300);if(t>E.p13)stamp(t,E.p13,'TARIAN TERANCAM BATAL?!',520,'#E53935','#fff',-.05)}
  if(IN('cta')){bigButton(t,E.p14,'FOLLOW = LANTAI 2 JADI',380,'#18C77A');bigButton(t,E.p15,'TAG TEMEN LO YANG TUNING MULU 🎸',560,'#FF7043');progressBar(t,E.p14+.3,B('cta')+.2,760,WT,800,'WARGA')}
  pres(t);
