  const EP=window.P.EV,KF=window.P.KF;const NWv=NW();const TOTW=NWv.ig+NWv.tt;
  const chip=(t,t0,txt,y,col)=>{if(t<t0)return;const k=back((t-t0)/.22);x.save();x.translate(W/2,y);x.scale(k,k);x.font='800 56px Inter';const w=x.measureText(txt).width+70;rr(-w/2,-42,w,84,42,'rgba(17,17,17,.88)');rr(-w/2+6,-36,18,72,9,col);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,10,2);x.restore()};
  // 1 HOOK
  if(IN('p3-hook0')||IN('p3-hook')){const t1=B('p3-hook')-.05;const o=Math.min(1,(t1-t)/.25);const k=back(Math.min(1,t/.3));x.save();x.globalAlpha=o;x.translate(W/2,300);x.rotate(-.02);x.scale(k,k);out('GUE BARU UMUMIN',0,-95,88,'#fff');out('KOTA SENI BUKA…',0,15,118,Y);x.restore();
    const tt=EP.p1-.05;if(t>tt){const k2=back((t-tt)/.3);x.save();x.globalAlpha=o;x.translate(W/2,450);x.rotate(.02);x.scale(k2,k2);rr(-420,-52,840,104,26,R);out('DAN LIAT APA YANG TERJADI 👀',0,6,58,'#fff');x.restore()}}
  // 2 GERBANG: warga masuk, counter naik
  if(IN('p3-gerbang')){const a=A('p3-gerbang'),t0=EP.p3,t1=EP.p4+.6;const u=Math.max(0,Math.min(1,(t-t0)/(t1-t0)));const v=Math.round(677+(TOTW-677)*(u*u*(3-2*u)));
    const k=back((t-a)/.3);x.save();x.translate(W/2,300);x.scale(k,k);rr(-300,-150,600,300,40,'rgba(17,17,17,.9)');x.textAlign='center';x.textBaseline='middle';x.font='900 44px Inter';x.fillStyle=t<t0?'#C9CDD2':Y;x.fillText(t<t0?'WARGA KEMARIN':'WARGA SEKARANG',0,-95);
     const sc=t>=EP.p4&&t<EP.p4+.9?1+.15*Math.sin(Math.min(1,(t-EP.p4)/.9)*Math.PI):1;x.scale(sc,sc);x.font='190px Bangers';x.fillStyle=t<t0?'#fff':Y;x.fillText(v.toLocaleString('id-ID'),0,35);x.restore();
    for(let n=678;n<=TOTW;n++){const tn=t0+(t1-t0)*((n-677)/(TOTW-677));const d=t-tn;if(d<0||d>.7)continue;const rx=((n*97)%600)-300,ry=((n*61)%260);x.save();x.globalAlpha=Math.min(1,(.7-d)/.3);x.translate(W/2+rx,560+ry-d*120);x.scale(back(d/.15),back(d/.15));rr(-78,-34,156,68,34,'#18C77A');out('+1',0,4,52,'#fff');x.restore()}
    if(t>EP.p4+.7)papanWarga(t,EP.p4+.7,B('p3-gerbang'),1120,.85)}
  // 3 MAKASIH: rombongan masuk, lalu close-up tiap warga
  if(IN('p3-makasih'))sticker(t,A('p3-makasih')+.1,B('p3-makasih'),'+'+(TOTW-677)+' WARGA BARU PINDAH KE KOTA 🏃',330,-.03,'#111',Y);
  const NM=[['@ylarfhh','#E53935','p3-n1'],['@pungzz7','#1E88E5','p3-n2'],['@_fdliiiii09','#18C77A','p3-n3'],['@iits.alip','#FF9800','p3-n4'],['@gholib.aja12','#7E4BE0','p3-n5']];
  if(t>=A('p3-n1')&&t<B('p3-semua'))stamp(t,A('p3-n1'),'MAKASIH, WARGA BARU! 🙏',230,Y,'#111',-.04);
  NM.forEach(([n,c,sh])=>{if(!IN(sh))return;const d=t-A(sh);const k=back(Math.min(1,d/.18));x.save();x.translate(W/2,460);x.scale(k,k);x.font='900 74px Inter';const w=Math.max(520,x.measureText(n).width+90);rr(-w/2+8,-62,w,150,30,'#111');rr(-w/2,-70,w,150,30,'rgba(20,20,20,.95)');rr(-w/2,-70,w,46,30,c);rr(-w/2,-40,w,16,0,c);
    x.font='900 32px Inter';x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText('✨ WARGA BARU KOTA SENI',0,-46);x.font='900 70px Inter';x.fillStyle='#fff';x.fillText(n,0,22);x.restore();plus1(t,A(sh)+.05)});
  if(IN('p3-semua')){chip(t,A('p3-semua')+.05,'+ '+(TOTW-677-5)+' warga lainnya 💛',460,'#FFE27A')}
  // 3b RESMI
  if(IN('p3-resmi')){stamp(t,A('p3-resmi')+.05,'FOLLOW = JADI WARGA',360,'#18C77A','#fff',-.04);if(t>EP.p11)sticker(t,EP.p11,B('p3-resmi'),'✅ RESMI WARGA KOTA SENI',1560,.03,'#111',Y)}
  // 4 JAUH
  if(IN('p3-jauh')){if(t<EP.p13-.1)sticker(t,A('p3-jauh')+.1,EP.p13-.1,'TAPI JUJUR…',330,-.03,'#111','#fff');else stamp(t,EP.p13-.1,'MASIH JAUH DARI TARGET',380,R,'#fff',-.04)}
  // 5 SERIUS
  if(IN('p3-serius')){const a=A('p3-serius');const k=back(Math.min(1,(t-a)/.3));x.save();x.translate(W/2,520);x.scale(k,k);rr(-360,-330,720,700,36,'rgba(17,17,17,.92)');x.textAlign='center';x.textBaseline='middle';x.font='900 40px Inter';x.fillStyle='#fff';x.fillText('1 TITIK = 1 WARGA · TARGET 10.000',0,-292);
    const fill=Math.round(TOTW*Math.min(1,Math.max(0,(t-a-.4)/1.4)));const g=6.2,x0=-310,y0=-260;for(let r=0;r<100;r++){for(let c=0;c<100;c++){const n=r*100+c;x.fillStyle=n<fill?Y:'rgba(255,255,255,.13)';x.fillRect(x0+c*g,y0+r*g,g-1.4,g-1.4)}}
    x.font='900 46px Inter';x.fillStyle=Y;x.fillText('BARU '+TOTW+' DARI 10.000',0,338);x.restore();
    if(t>EP.p14)sticker(t,EP.p14,B('p3-serius'),'PANGGUNG FESTIVAL NYALA DI 10.000 WARGA',1560,.03,'#111',Y);if(t>EP.p16-.1)stamp(t,EP.p16-.1,'BARU '+TOTW+' 😔',1000,R,'#fff',-.05)}
  // 6 PASUKAN
  if(IN('p3-pasukan'))stamp(t,EP.p17+.3,'BUTUH PASUKAN SENI!',380,Y,'#111',-.05);
  // 7 BARISAN
  if(IN('p3-barisan')){const L=[['🎸 MUSISI','#E53935'],['🎨 PELUKIS','#FF5FA2'],['📷 FOTOGRAFER','#1E88E5'],['🎬 EDITOR','#7E4BE0'],['💃 PENARI','#FF9800'],['✨ SIAPA PUN LO','#18C77A']];const st=EP.p18,dd=(Math.min(B('p3-barisan'),EP.p19)-st)/6.5;
    L.forEach(([l,c],i)=>chip(t,st+i*dd,l,330+i*100,c));if(t>EP.p19)sticker(t,EP.p19,B('p3-barisan'),'BANGUN KOTA BARENG-BARENG',1560,.03,'#111',Y)}
  // 8 BARENG
  if(IN('p3-bareng'))stamp(t,A('p3-bareng')+.1,'BERKARYA BARENG 🔥',380,Y,'#111',-.04);
  // 9 CTA
  if(IN('p3-cta')){papanWarga(t,A('p3-cta')+.1,B('p3-cta'),360,.92);barTarget(t,A('p3-cta')+.4,B('p3-cta'),590);
    const L=[['💬 KOMEN SENI LO APA',EP.p21,'#18C77A','#fff'],['📤 KIRIM KE TEMEN YANG SUKA SENI',EP.p23,'#1E88E5','#fff'],['➕ FOLLOW = JADI WARGA',EP.p24,Y,'#111']];
    L.forEach(([l,ti,c,fg],i)=>{if(t<ti)return;const k=back((t-ti)/.25);x.save();x.translate(W/2,1500+i*118);x.scale(k,k);x.font='900 50px Inter, "Noto Color Emoji"';const w=Math.min(W-50,x.measureText(l).width+80);rr(-w/2+8,-44,w,104,26,'#111');rr(-w/2,-52,w,104,26,c);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(l,0,2);x.restore()});
    if(t<EP.p25-.1)stamp(t,A('p3-cta')+.3,'WARGA KE-'+(TOTW+1)+' = LO 👈',800,'#18C77A','#fff',-.04);else stamp(t,EP.p25-.1,'GUE TUNGGU DI KOTA!',800,Y,'#111',-.05)}
