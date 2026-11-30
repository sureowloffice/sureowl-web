  const K2=window.P.KF;
  hookS0(t,B('s0b-sepi')-.05,EV.tapisekarang-.1);
  if(IN('s1-hook'))hookKS2(t,B('s1-hook')-.05);
  if(IN('s2-lampu')){sticker(t,A('s2-lampu')+.1,B('s2-lampu'),'1 WARGA BARU = 1 LAMPU NYALA 💡',330,-.03,'#111',Y);plus1(t,A('s2-lampu')+K2.ting)}
  if(IN('s3-papan')){papanWarga(t,A('s3-papan')+.1,B('s3-papan'),420);barTarget(t,EV.baru,B('s3-papan'),640);if(t>EV.gelap)sticker(t,EV.gelap,B('s3-papan'),'PANGGUNGNYA MASIH GELAP…',1560,.03,'#111','#fff')}
  if(IN('s4-bima')){sticker(t,A('s4-bima')+.1,EV.lagunya,'TIAP MALAM NUNGGUIN',330,-.03,'#111',Y);if(t>EV.vokalis-.1)stamp(t,EV.vokalis-.1,'🎤 VOKALIS?',380,'#fff','#111',-.04)}
  if(IN('s5-mural'))stamp(t,A('s5-mural')+.05,'MURAL PAKAI JARI',380,'#FF5FA2','#fff',-.04);
  if(IN('s6-pameran')){stamp(t,A('s6-pameran')+.05,'PAMERAN KARYA WARGA',380,'#7E4BE0','#fff',-.04);if(t>EV.festival)sticker(t,EV.festival,B('s6-pameran'),'FESTIVAL TIAP SABTU MALAM',1560,.03,'#111',Y)}
  if(IN('s7-sendiri'))sticker(t,A('s7-sendiri')+.1,B('s7-sendiri'),'BELUM SALING KETEMU…',330,-.03,'#111','#fff');
  if(IN('s8-nyala')){const a=A('s8-nyala');if(t<a+K2.wave1)sticker(t,a+.05,a+K2.wave1,'BAYANGIN KALAU…',330,-.03,'#111',Y);else stamp(t,a+K2.wave1,'FESTIVAL BESAR KOTA SENI!',380,Y,'#111',-.05);
   const v=677+(10000-677)*Math.max(0,Math.min(1,(t-a-K2.wave0)/(K2.wave1-K2.wave0)));barTarget(t,a+K2.wave0,B('s8-nyala'),1560,(t<a+K2.wave0)?null:(t>a+K2.wave1?10000:v))}
  if(IN('s9-padam')){barTarget(t,A('s9-padam')+.2,B('s9-padam'),1560);if(t>EV.butuh-.1)stamp(t,EV.butuh-.1,'KOTA INI BUTUH LO',380,R,'#fff',-.04)}
  if(IN('s10-cta')){papanWarga(t,A('s10-cta')+.1,B('s10-cta'),360,.92);barTarget(t,A('s10-cta')+.4,B('s10-cta'),590);if(t>EV.warga678-.1)stamp(t,EV.warga678-.1,'WARGA KE-'+(NW().ig+NW().tt+1)+' = LO',770,'#18C77A','#fff',-.04);if(t>EV.partner-.2)contoh(t,EV.partner-.2);ctaKS2(t)}
