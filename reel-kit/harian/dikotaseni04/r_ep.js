  const dust=(n,a)=>{for(let k=0;k<n;k++){const sx=(k*137.5)%W,sp=18+(k*7)%25,yy=((k*311)+t*sp*(1+(k%3)))%H;x.fillStyle='rgba(235,225,200,'+(a*(.25+.5*((k*13)%10)/10))+')';x.beginPath();x.arc(sx+Math.sin(t*.7+k)*20,yy,1.5+(k%4),0,7);x.fill()}};
  const card=(t0,y,top,name,col)=>{if(t<t0)return;const k=back(Math.min(1,(t-t0)/.2));x.save();x.translate(W/2,y);x.scale(k,k);x.font='900 70px Inter';const w=Math.max(560,x.measureText(name).width+100);rr(-w/2+8,-62,w,150,30,'#111');rr(-w/2,-70,w,150,30,'rgba(20,20,20,.95)');rr(-w/2,-70,w,46,30,col);rr(-w/2,-40,w,16,0,col);x.font='900 32px Inter';x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(top,0,-46);x.font='900 66px Inter';x.fillText(name,0,22);x.restore()};
  // kamar
  if(IN('k1')||IN('k2')||IN('k3')){dust(70,.9);const g=x.createRadialGradient(W/2,H/2,300,W/2,H/2,1200);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=g;x.fillRect(0,0,W,H)}
  if(IN('k1')){const k=back(Math.min(1,t/.3));x.save();x.translate(W/2,330);x.rotate(-.02);x.scale(k,k);rr(-480,-150,960,290,36,'rgba(17,17,17,.9)');out('GITAR LO UDAH BERAPA',0,-60,78,'#fff');out('LAMA DI SINI?',0,50,112,Y);x.restore()}
  if(IN('k2'))sticker(t,A('k2')+.1,B('k2'),'DI DUNIA NYATA: CUMA BERDEBU',330,-.03,'#111','#fff');
  if(IN('k3')){const k=back(Math.min(1,(t-A('k3'))/.3));x.save();x.translate(W/2,330);x.rotate(-.02);x.scale(k,k);rr(-500,-150,1000,290,36,'rgba(17,17,17,.9)');out('ALAT LO UDAH BERAPA',0,-60,78,'#fff');out('HARI NGANGGUR? 👇',0,50,100,Y);x.restore()}
  if(IN('s1')||IN('s2'))stamp(t,A('s1')+.05,'DI KOTA SENI…',360,Y,'#111',-.04);
  // aturan: kalender
  if(IN('s4')){const u=(t-A('s4'))/(B('s4')-A('s4'));const d=Math.min(7,1+Math.floor(u*7.6));const c=d>=7?R:d>=3?'#FF9800':'#18C77A';
    x.save();x.translate(W/2,330);rr(-230,-120,460,240,36,'rgba(17,17,17,.92)');rr(-230,-120,460,60,36,c);rr(-230,-80,460,20,0,c);x.textAlign='center';x.textBaseline='middle';x.font='900 40px Inter';x.fillStyle='#fff';x.fillText('TANPA BERKARYA',0,-88);out('HARI '+d,0,30,120,'#fff');x.restore();
    if(d>=3&&d<7)sticker(t,EV.p6-.05,B('s4'),'⚠️ ALATMU BERDEBU',560,.03,'#FF9800','#111');
    if(d>=7)stamp(t,EV.p8-.1,'HILANG!',600,R,'#fff',-.05);
    if(t>EV.p9)sticker(t,EV.p9,B('s4'),'= WARGA BIASA',1560,.03,'#111','#fff')}
  if(IN('s5'))card(A('s5')+.15,360,'🎸 WARGA KOTA SENI · JALUR MUSIK','RAKA','#1E88E5');
  if(IN('s6a')){sticker(t,A('s6a')+.1,B('s6a'),'KERJA · PULANG · TIDUR',360,-.03,'#111','#fff')}
  if(IN('s6a')||IN('s6b')){dust(40,.7)}
  if(IN('s6b')){x.save();x.translate(W-210,300);rr(-170,-90,340,180,30,'rgba(17,17,17,.92)');x.textAlign='center';x.textBaseline='middle';x.font='900 36px Inter';x.fillStyle='#FF9800';x.fillText('⚠️ HARI KE-6',0,-40);out('BERDEBU',0,30,64,'#fff');x.restore();if(t>EV.p15)stamp(t,EV.p15,'1 HARI LAGI HILANG',620,R,'#fff',-.04)}
  if(IN('s7'))stamp(t,A('s7')+.1,'SABTU MALAM · FESTIVAL',360,Y,'#111',-.04);
  if(IN('s11a'))sticker(t,A('s11a')+.05,B('s11a'),'SEMUA WARGA TAMPIL 🎉',360,-.03,'#111',Y);
  if(IN('s8'))sticker(t,A('s8')+.05,B('s8'),'…RAKA CUMA NONTON',360,.03,'#111','#fff');
  if(IN('s9')){if(t<EV.p23)stamp(t,EV.p21,'TERNYATA…',360,'#fff','#111',-.04);else card(EV.p23,380,'🎤 HARI KE-6 · MIC BERDEBU','NADIA','#FF9800')}
  if(IN('s10')){stamp(t,A('s10')+.1,'SATU LAGU.',360,Y,'#111',-.04);if(t>EV.p27-.1)sticker(t,EV.p27-.1,B('s10'),'✨ 1 KARYA = ALATMU SELAMAT',1560,.03,'#18C77A','#fff');
    if(t>EV.p27-.1){for(let k=0;k<40;k++){const a=k*2.4+t*2,r=150+((t-EV.p27)*400+k*23)%500;x.fillStyle=['#FFD43B','#fff','#18C77A'][k%3];x.globalAlpha=.8;x.beginPath();x.arc(W/2+Math.cos(a)*r,1000+Math.sin(a)*r*.7,5+(k%4),0,7);x.fill()}x.globalAlpha=1}}
  if(IN('ui1')||IN('ui2')){stamp(t,A('ui1')+.05,'INI GAME ASLINYA 👇',190,Y,'#111',-.03)}
  if(IN('ui2'))sticker(t,A('ui2')+.05,B('ui2'),'⚠️ ATURANNYA BENERAN ADA',1460,.03,R,'#fff');
  if(IN('s3'))sticker(t,A('s3')+.05,B('s3'),'GITAR · KUAS · KAMERA · MIC',360,-.03,'#111',Y);
  if(IN('s11b')){stamp(t,A('s11b')+.05,'SABTU INI 19.00 WIB',300,Y,'#111',-.04);sticker(t,A('s11b')+.4,B('s11b'),'FESTIVAL KOTA SENI · LINK DI BIO',480,.02,'#fff','#111');
    const L=[['💬 KOMEN: ALAT LO UDAH BERAPA HARI?',EV.p32,'#18C77A','#fff'],['📤 KIRIM KE TEMEN YANG ALATNYA BERDEBU',EV.p32+.6,'#1E88E5','#fff'],['➕ FOLLOW = JADI WARGA',EV.p33,Y,'#111']];
    L.forEach(([l,ti,c,fg],i)=>{if(t<ti)return;const k=back((t-ti)/.25);x.save();x.translate(W/2,1500+i*118);x.scale(k,k);x.font='900 46px Inter, "Noto Color Emoji"';const w=Math.min(W-40,x.measureText(l).width+70);rr(-w/2+8,-44,w,104,26,'#111');rr(-w/2,-52,w,104,26,c);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(l,0,2);x.restore()})}
