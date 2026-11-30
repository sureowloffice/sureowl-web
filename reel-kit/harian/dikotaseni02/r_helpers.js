// ===== DI KOTA SENI #2 helpers =====
const NW=()=>window.P.NW;const fmt=n=>n.toLocaleString('id-ID');
function hookS0(t,t1,tt){if(t>t1)return;const o=Math.min(1,(t1-t)/.25);x.save();x.globalAlpha=o;x.translate(W/2,300);x.rotate(-.02);out('KOTA SENI INI BUTUH',0,-95,84,'#fff');out('BANYAK ANAK SENI',0,10,112,Y);x.restore();if(t>tt){const k=back((t-tt)/.3);x.save();x.globalAlpha=o;x.translate(W/2,440);x.rotate(.02);x.scale(k,k);rr(-470,-52,940,104,26,R);out('TAPI SEKARANG… MASIH SEDIKIT BANGET',0,6,56,'#fff');x.restore()}}
function hookKS2(t,t1){if(t>t1)return;const o=Math.min(1,(t1-t)/.25);x.save();x.globalAlpha=o;x.translate(W/2,300);x.rotate(-.02);
 out('DI KOTA SENI,',0,-120,82,'#fff');out('PANGGUNG FESTIVAL CUMA NYALA',0,-25,68,'#fff');out('KALAU WARGANYA 10.000',0,85,104,Y);x.restore()}
function papanWarga(t,t0,t1,y,sc){if(t<t0||t>t1)return;const k=back((t-t0)/.3)*Math.min(1,(t1-t)/.2);const N=NW();x.save();x.translate(W/2,y);x.scale(k*(sc||1),k*(sc||1));
 rr(-470,-120,940,240,34,'rgba(17,17,17,.9)');
 const cell=(cx,lab,val,col)=>{rr(cx-140,-95,280,190,24,col);x.textAlign='center';x.textBaseline='middle';x.font='800 34px Inter';x.fillStyle='#fff';x.fillText(lab,cx,-48);x.font='96px Bangers';x.fillText(fmt(val),cx,32)};
 cell(-305,'Instagram',N.ig,'#C13584');cell(0,'TikTok',N.tt,'#25262B');
 rr(165,-95,280,190,24,Y);x.textAlign='center';x.textBaseline='middle';x.font='800 32px Inter';x.fillStyle='#111';x.fillText('TOTAL WARGA',305,-48);x.font='104px Bangers';x.fillText(fmt(N.ig+N.tt),305,32);
 x.font='900 40px Inter';x.fillStyle='#fff';x.fillText('+',-152,0);x.fillText('=',152,0);x.restore()}
function barTarget(t,t0,t1,y,val){if(t<t0||t>t1)return;const k=back((t-t0)/.3);const N=NW();const v=val==null?N.ig+N.tt:val;const f=Math.max(.012,Math.min(1,v/10000));x.save();x.translate(W/2,y);x.scale(k,k);
 rr(-460,-62,920,124,30,'rgba(17,17,17,.9)');rr(-430,-14,860,50,25,'#333');rr(-430,-14,860*f,50,25,Y);x.textAlign='center';x.textBaseline='middle';x.font='900 36px Inter';x.fillStyle='#fff';x.fillText(fmt(Math.round(v))+' / 10.000 WARGA 💡',0,-36);x.restore()}
function plus1(t,t0){const d=t-t0;if(d<0||d>1.6)return;const k=back(d/.25);x.save();x.globalAlpha=Math.min(1,(1.6-d)/.4);x.translate(W/2+150,760-d*60);x.scale(k,k);rr(-140,-50,280,100,50,'#18C77A');out('+1 WARGA',0,6,64,'#fff');x.restore()}
function ctaKS2(t){const EV=window.P.EV;const L=[['➕ FOLLOW = NYALAIN 1 LAMPU',EV.follow-.1,Y,'#111'],['📤 KIRIM KE TEMEN YANG SUKA SENI',EV.kirim,'#1E88E5','#fff'],['💬 KOMEN: SENI LO + NYARI PARTNER',EV.komen,'#18C77A','#fff']];
 L.forEach(([l,ti,c,fg],i)=>{if(t<ti)return;const k=back((t-ti)/.25);x.save();x.translate(W/2,1460+i*122);x.scale(k,k);x.font='900 50px Inter, "Noto Color Emoji"';const w=Math.min(W-50,x.measureText(l).width+80);rr(-w/2+8,-44,w,104,26,'#111');rr(-w/2,-52,w,104,26,c);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(l,0,2);x.restore()})}
function contoh(t,t0){if(t<t0)return;const k=back((t-t0)/.3);x.save();x.translate(W/2,915);x.scale(k,k);x.font='italic 700 34px Inter';const L=['"gitaris, nyari vokalis"','"ilustrator, nyari editor"'];L.forEach((s,i)=>{const w=x.measureText(s).width+50;rr(-w/2,-32+i*72,w,62,31,'rgba(255,255,255,.95)');x.fillStyle='#111';x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,i*72)});x.restore()}
