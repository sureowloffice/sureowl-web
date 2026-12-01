  const EP=window.P.EV,KF=window.P.KF;const NWv=NW();const TOTW=NWv.ig+NWv.tt;
  const chip=(t,t0,txt,y,col)=>{if(t<t0)return;const k=back((t-t0)/.22);x.save();x.translate(W/2,y);x.scale(k,k);x.font='800 56px Inter';const w=x.measureText(txt).width+70;rr(-w/2,-42,w,84,42,'rgba(17,17,17,.88)');rr(-w/2+6,-36,18,72,9,col);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,10,2);x.restore()};
  // 1 HOOK
  if(IN('p3-hook')){const t1=B('p3-hook')-.05;const o=Math.min(1,(t1-t)/.25);const k=back(Math.min(1,t/.3));x.save();x.globalAlpha=o;x.translate(W/2,300);x.rotate(-.02);x.scale(k,k);out('GUE BARU UMUMIN',0,-95,88,'#fff');out('KOTA SENI BUKA…',0,15,118,Y);x.restore();
    const tt=EP.p1-.05;if(t>tt){const k2=back((t-tt)/.3);x.save();x.globalAlpha=o;x.translate(W/2,450);x.rotate(.02);x.scale(k2,k2);rr(-420,-52,840,104,26,R);out('DAN LIAT APA YANG TERJADI 👀',0,6,58,'#fff');x.restore()}}
  // 2 ANGKA
  if(IN('p3-angka')){const a=A('p3-angka');const tc=EP.p4;const v=t<tc?677:Math.round(677+(TOTW-677)*Math.min(1,(t-tc)/.8));
    const k=back((t-a)/.3);x.save();x.translate(W/2,700);x.scale(k,k);rr(-330,-170,660,340,40,'rgba(17,17,17,.9)');x.textAlign='center';x.textBaseline='middle';x.font='900 46px Inter';x.fillStyle=t<EP.p3?'#C9CDD2':Y;x.fillText(t<EP.p3?'WARGA KEMARIN':'WARGA SEKARANG',0,-105);
     const sc=t>=tc&&t<tc+1.0?1+.12*Math.sin(Math.min(1,(t-tc)/.8)*Math.PI):1;x.scale(sc,sc);x.font='210px Bangers';x.fillStyle=t<tc?'#fff':Y;x.fillText(v.toLocaleString('id-ID'),0,40);x.restore();
    if(t>tc+.7)papanWarga(t,tc+.7,B('p3-angka'),340,.92);
    if(t>EP.p5-.1)sticker(t,EP.p5-.1,B('p3-angka'),'+'+(TOTW-677)+' WARGA BARU DALAM SEHARI 🎉',1560,.03,'#18C77A','#fff')}
  // 3 MAKASIH
  if(IN('p3-makasih')){if(t<EP.p7-.15){if(t>A('p3-makasih')+.1)sticker(t,A('p3-makasih')+.1,EP.p7-.15,'+'+(TOTW-677)+' WARGA BARU PINDAH KE KOTA',330,-.03,'#111',Y)}else stamp(t,EP.p7-.15,'MAKASIH, WARGA BARU! 🙏',330,Y,'#111',-.04);
    const NM=[['@ylarfhh','#E53935'],['@pungzz7','#1E88E5'],['@_fdliiiii09','#18C77A'],['@iits.alip','#FF9800'],['@gholib.aja12','#7E4BE0']];const T0=[EP.p7+.35,EP.p8,EP.p8+.45,EP.p8+.9,EP.p8+1.35];
    NM.forEach(([n,c],i)=>chip(t,T0[i],n,500+i*100,c));if(t>EP.p9)chip(t,EP.p9,'+ '+(TOTW-677-5)+' warga lainnya',1000,'#FFE27A')}
  // 3b RESMI
  if(IN('p3-resmi')){stamp(t,A('p3-resmi')+.05,'FOLLOW = JADI WARGA',360,'#18C77A','#fff',-.04);if(t>EP.p11)sticker(t,EP.p11,B('p3-resmi'),'✅ RESMI WARGA KOTA SENI',1560,.03,'#111',Y)}
  // 4 JAUH
  if(IN('p3-jauh')){if(t<EP.p13-.1)sticker(t,A('p3-jauh')+.1,EP.p13-.1,'TAPI JUJUR…',330,-.03,'#111','#fff');else stamp(t,EP.p13-.1,'MASIH JAUH DARI TARGET',380,R,'#fff',-.04)}
  // 5 SERIUS
  if(IN('p3-serius')){sticker(t,A('p3-serius')+.1,B('p3-serius'),'PANGGUNG FESTIVAL NYALA DI 10.000 WARGA',330,-.03,'#111',Y);barTarget(t,A('p3-serius')+.3,B('p3-serius'),1560);if(t>EP.p16-.1)stamp(t,EP.p16-.1,'BARU '+TOTW,560,R,'#fff',-.05)}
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
    if(t>EP.p25-.1)stamp(t,EP.p25-.1,'GUE TUNGGU DI KOTA!',800,Y,'#111',-.05)}
