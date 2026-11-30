  if(IN('s1-hook')){const d=t-.05;const k=back(Math.max(0,d)/.3);x.save();x.translate(W/2,360);x.scale(k,k);x.rotate(-.03);rr(-500,-170,1000,330,36,'rgba(17,17,17,.92)');out('GAME KOTA SENI',0,-85,92,'#fff');out('UDAH BISA DIMAININ!',0,45,118,Y);x.restore();
    if(t>EV.bisa+1.2)sticker(t,EV.bisa+1.2,B('s1-hook'),'🎮 GRATIS · LANGSUNG DI HP',620,.03,'#18C77A','#fff')}
  if(IN('s2-ava'))stamp(t,A('s2-ava')+.05,'BIKIN AVATAR LO',330,Y,'#111',-.04);
  if(IN('s3-lahan')){stamp(t,A('s3-lahan')+.05,'PUNYA LAHAN SENDIRI',420,'#8BC34A','#111',-.04);if(t>EV.nyangkul)sticker(t,EV.nyangkul,B('s3-lahan'),'NYANGKUL · NANEM · PANEN',1500,.03,'#111',Y)}
  if(IN('s4-seni')){const m=EV.musik;[[580,0],[782,.5],[1278,1.0],[1515,1.7]].forEach(([yy,o])=>{if(t<m+o)return;const k=back((t-m-o)/.2);x.save();x.translate(W/2,yy);x.scale(k,k);x.lineWidth=12;x.strokeStyle='#E53935';x.beginPath();x.roundRect(-475,-88,950,176,34);x.stroke();x.restore()})}
  if(IN('s5-plaza')){stamp(t,A('s5-plaza')+.05,'KETEMU WARGA LAIN',420,'#1E88E5','#fff',-.04);if(t>EV.sapa)sticker(t,EV.sapa,B('s5-plaza'),'SAPA · JOGET BARENG 💃',1500,.03,'#111',Y)}
  if(IN('s6-demo')){stamp(t,A('s6-demo')+.05,'BELUM FOLLOW?',330,R,'#fff',-.04);
    if(t>EV.demo){const d=t-EV.demo;const pulse=1+.04*Math.sin(d*9);x.save();x.translate(W/2,window.P.DEMOY);x.scale(pulse,pulse);x.lineWidth=12;x.strokeStyle=Y;x.beginPath();x.roundRect(-480,-70,960,140,40);x.stroke();x.restore();
}
    if(t>EV.gratis)sticker(t,EV.gratis,B('s6-demo'),'DEMO 3 HARI · GRATIS · TANPA AKUN',1580,.03,'#111',Y)}
  if(IN('s7-follow')){papanWarga(t,A('s7-follow')+.1,B('s7-follow'),330,.92);if(t>EV.artinya-.1)stamp(t,EV.artinya-.1,'FOLLOW = JADI WARGA',620,'#18C77A','#fff',-.04);
    if(t>EV.link-.1)sticker(t,EV.link-.1,B('s7-follow'),'🔗 kotaseni.vercel.app · LINK DI BIO',1520,.02,'#fff','#111')}
  if(IN('s8-cta')){const L=[['💬 KOMEN NAMA AVATAR LO',EV.komen,'#18C77A','#fff'],['📤 KIRIM KE TEMEN YANG SUKA SENI',EV.kirim,'#1E88E5','#fff'],['➕ FOLLOW = JADI WARGA',A('s8-cta')+.1,Y,'#111']];
    L.forEach(([l,ti,c,fg],i)=>{if(t<ti)return;const k=back((t-ti)/.25);x.save();x.translate(W/2,1500+i*118);x.scale(k,k);x.font='900 50px Inter, "Noto Color Emoji"';const w=Math.min(W-50,x.measureText(l).width+80);rr(-w/2+8,-44,w,104,26,'#111');rr(-w/2,-52,w,104,26,c);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(l,0,2);x.restore()});
    if(t>EV.tunggu-.1)stamp(t,EV.tunggu-.1,'GUE TUNGGU DI KOTA!',380,Y,'#111',-.05)}
