  const E=window.P.EV;const NW=window.P.NW;const WT=(NW.ig||0)+(NW.tt||0);
  window.__SY=IN('split')||IN('loop')?1400:1340;
  if(IN('split')||IN('loop')){const a0=IN('split')?0:A('loop');x.fillStyle='#fff';x.fillRect(0,955,W,10);
    pillTxt('STUDIO BAND ✅',W/2,170,64,'#18C77A','#fff',popS(t,a0+.05),-.02);
    if(t>(IN('split')?E.p1:a0+.15))pillTxt('STUDIO DANCE ❌',W/2,1060,64,'#E53935','#fff',popS(t,IN('split')?E.p1:a0+.15),.02);
    {const s=popS(t,a0+.3,.2);x.save();x.translate(W/2,960);x.scale(s,s);x.beginPath();x.arc(0,0,70,0,7);x.fillStyle=Y;x.fill();x.lineWidth=8;x.strokeStyle='#111';x.stroke();out('VS',0,6,70,'#E53935');x.restore()}}
  else {badgeHari(t,0);wargaPill(t,0);}
  handle(t);
  if(IN('jalan')){sticker(t,A('jalan')+.1,B('jalan'),'LATIHAN DI TROTOAR 😭',330,-.03,'#16132B','#fff');if(t>E.p3)pillTxt('GERAKAN FYP 🔥',W/2,470,60,'#FF5FA2','#fff',popS(t,E.p3),.03)}
  if(IN('dance2'))pillTxt('GERAKAN FYP 🔥',W/2,330,64,'#FF5FA2','#fff',popS(t,A('dance2')),.03);
  if(IN('lantai2')){stamp(t,A('lantai2')+.1,'LANTAI 2 = STUDIO DANCE',320,'#7FE0FF','#111',-.03);progressBar(t,A('lantai2')+.3,B('lantai2')+.2,480,WT,800,'WARGA');if(t>A('lantai2')+1.2)stamp(t,A('lantai2')+1.2,'TINGGAL '+Math.max(0,800-WT)+'!',700,'#E53935','#fff',.04)}
  if(IN('komen')){stamp(t,A('komen')+.1,'KOMEN WARGA 💬',300,Y,'#111',-.04);
    if(t<E.p7){joinCard(t,E.p5,E.p7,'jikrimlbb','NGAJAK TEMENNYA 🙌','#5C6BC0',W/2,470);joinCard(t,E.p6,E.p7,'iits.alip','"HUFF" 😮‍💨','#FFB74D',W/2,650)}
    else{joinCard(t,E.p7,B('komen'),'ur_writtergirl','USUL: MANAJER BAND','#FF5FA2',W/2,470);if(t>E.p8){stamp(t,E.p8,'LOWONGAN DIBUKA!',660,'#18C77A','#fff',.03);pillTxt('KOMEN "MANAJER" 👇',W/2,820,58,Y,'#111',popS(t,E.p8+.4),-.02)}}}
  if(IN('aldoo')){joinCard(t,A('aldoo')+.05,B('aldoo'),'aldoo_sfyann2112','GITAR MELODI ✓','#455A64',W/2,420);pillTxt('🎸 TETAP PUNYA LO',W/2,600,58,Y,'#111',popS(t,A('aldoo')+.6),.02)}
  if(IN('kursi')){glowTitle(t,A('kursi')+.1,B('kursi'),'WARGA KE-800 = ???',360,'#FFFFFF','#FFD23F',140);if(t>E.p11){bigButton(t,E.p11,'KIRIM KE TEMEN ANAK DANCE 💃',540,'#FF5FA2');bigButton(t,E.p11+.5,'FOLLOW = JADI WARGA',720,'#18C77A')}}
