// ===== KOTA SENI · LAHANKU (game bertani + seni, rasa Back to Nature) — versi 1 =====
// Butuh engine.js (M, G, D, gl, P_MAIN...) dan avatar.js (AVA) yang sudah dimuat & ditambal di index.html.
(function(){
const $=id=>document.getElementById(id);
const TOUCH=matchMedia('(pointer:coarse)').matches;
const HALF=d=>d*.4663;let ZM=1;
let LITE=false;try{LITE=localStorage.getItem('ks_lite2')==='1'}catch(e){}
let W=0,H=0,LOWRES=false;function size(){const dpr=LITE?1:Math.min(devicePixelRatio||1,LITE?1:TOUCH?1.5:2);let w=innerWidth*dpr,h=innerHeight*dpr;const mx=TOUCH?1.0e6:2.6e6;if(w*h>mx){const k=Math.sqrt(mx/(w*h));w*=k;h*=k}if(LOWRES){w*=.72;h*=.72}W=glc.width=Math.round(w);H=glc.height=Math.round(h)}
size();addEventListener('resize',size);

// ---------- data ----------
const CROP={
 wortel:{nm:'Wortel',ic:'🥕',seed:10,biji:2,grow:3,sell:18,col:'#FF8A2A'},
 tomat:{nm:'Tomat',ic:'🍅',seed:25,biji:3,grow:5,sell:30,re:3,col:'#E53935'},
 gandum:{nm:'Gandum',ic:'🌾',seed:15,biji:2,grow:5,sell:22,col:'#E9C46A'},
 bambu:{nm:'Bambu',ic:'🎋',seed:30,biji:4,grow:6,sell:15,re:4,col:'#5DAA4E'},
 kapas:{nm:'Kapas',ic:'☁️',seed:20,biji:3,grow:6,sell:12,re:4,col:'#F5F5F5'},
 pewarna:{nm:'Bunga Pewarna',ic:'🌺',seed:15,biji:2,grow:4,sell:14,col:'#D63384'},
 stroberi:{nm:'Stroberi',ic:'🍓',seed:30,biji:4,grow:5,sell:35,re:2,col:'#E53950'},
 jagung:{nm:'Jagung',ic:'🌽',seed:35,biji:4,grow:7,sell:45,re:3,col:'#F2C94C'},
 labu:{nm:'Labu',ic:'🎃',seed:40,biji:5,grow:8,sell:70,col:'#E67E22'}};
// musim tanam: 0 Semi, 1 Panas, 2 Gugur, 3 Dingin (cuma bambu)
const MUSIMC={wortel:[0,3],tomat:[1],gandum:[1,2],bambu:[0,1,2,3],kapas:[1,2],pewarna:[0,3],stroberi:[0,3],jagung:[1],labu:[2]};
const ITEM={jamur:{nm:'Jamur liar',ic:'🍄',sell:12},bunga:{nm:'Bunga liar',ic:'🌼',sell:8},buah:{nm:'Buah liar',ic:'🫐',sell:15},
 kayu:{nm:'Kayu',ic:'🪵',sell:2},batu:{nm:'Batu',ic:'🪨',sell:1},roti:{nm:'Roti',ic:'🥐',sell:10},
 donat:{nm:'Donat',ic:'🍩',sell:12},kuestro:{nm:'Kue Stroberi',ic:'🍰',sell:30},rotitelur:{nm:'Roti Telur',ic:'🥪',sell:22},tehmanis:{nm:'Teh Manis',ic:'🧋',sell:5},pai:{nm:'Pai Labu',ic:'🥧',sell:45}};
const MAKAN={roti:25,donat:30,kuestro:55,rotitelur:45,tehmanis:12,pai:70,wortel:6,tomat:8,stroberi:10,jagung:10,buah:6,telur:0};
for(const k in CROP)ITEM[k]={nm:CROP[k].nm,ic:CROP[k].ic,sell:CROP[k].sell};
const IKAN={ikanmas:['Ikan Mas','🐟',20,40],nila:['Ikan Nila','🐠',28,25],udang:['Udang','🦐',40,12],lele:['Lele','🐡',35,0],kepiting:['Kepiting','🦀',60,0],koi:['Ikan Koi','🎏',150,3],sepatu:['Sepatu Bekas','👢',1,8],kaleng:['Kaleng','🥫',1,6]};
for(const k in IKAN)ITEM[k]={nm:IKAN[k][0],ic:IKAN[k][1],sell:IKAN[k][2],ikan:1};
ITEM.tanahliat={nm:'Tanah liat',ic:'🟤',sell:3};ITEM.telur={nm:'Telur',ic:'🥚',sell:25};ITEM.momen={nm:'Rekaman momen',ic:'🎞️',sell:10};
// ---------- 6 jalur seni (keputusan Ragil 28 Nov) ----------
const SENI={
 musik:{nm:'Musik',ic:'🎵',alat:'Pisau ukir',desc:'Bikin alat musik dari bambu dan kayu.',tugas:{bambu:5},resep:[{k:'suling',nm:'Suling',ic:'🪈',sell:60,bahan:{bambu:2}},{k:'gitar',nm:'Gitar',ic:'🎸',sell:180,bahan:{kayu:6,bambu:2}},{k:'drum',nm:'Drum',ic:'🥁',sell:200,bahan:{kayu:6,batu:3,kapas:1}}]},
 lukis:{nm:'Lukis',ic:'🎨',alat:'Kuas',desc:'Kapas jadi kanvas, bunga pewarna jadi cat. Di kota, pasang kuda-kuda dan lukis pemandangan di depan lo.',tugas:{pewarna:5},resep:[{k:'lukisan',nm:'Lukisan',ic:'🖼️',sell:70,bahan:{kapas:1,pewarna:2}},{k:'lukisanbesar',nm:'Lukisan Besar',ic:'🏞️',sell:200,bahan:{kapas:3,pewarna:4,kayu:2}}]},
 kriya:{nm:'Kriya',ic:'🏺',alat:'Pahat',desc:'Gerabah, patung, lampu, bangku & pot dari tanah liat dan kayu. Lampu/bangku/pot bisa lo pasang di kota pakai nama lo.',tugas:{tanahliat:5},resep:[{k:'gerabah',nm:'Gerabah',ic:'🏺',sell:80,bahan:{tanahliat:3}},{k:'lampuk',nm:'Lampu Taman',ic:'🏮',sell:90,bahan:{tanahliat:2,kayu:1}},{k:'bangkuk',nm:'Bangku Taman',ic:'🪑',sell:110,bahan:{kayu:4,batu:1}},{k:'potk',nm:'Pot Bunga',ic:'🪴',sell:90,bahan:{tanahliat:2,bunga:2}},{k:'patung',nm:'Patung Kecil',ic:'🗿',sell:150,bahan:{tanahliat:2,kayu:3,batu:2}}]},
 foto:{nm:'Videografer & Fotografer',ic:'📷',alat:'Kamera',desc:'Rekam momen di kota (AKSI dekat air mancur, toko, rumah warga, kebun siap panen), lalu olah jadi foto & video.',tugas:{momen:3},resep:[{k:'fotokota',nm:'Foto Kota',ic:'🌆',sell:45,bahan:{momen:1}},{k:'videopendek',nm:'Video Pendek',ic:'📹',sell:160,bahan:{momen:3}}]},
 editor:{nm:'Editor',ic:'🎬',alat:'Laptop',desc:'Olah rekaman momen jadi video. Di alun-alun, susun tayangan foto & lukisan warga di Layar Kota.',tugas:{momen:3},resep:[{k:'videojadi',nm:'Video Jadi',ic:'🎞️',sell:120,bahan:{momen:2}},{k:'trailer',nm:'Trailer Festival',ic:'🎬',sell:260,bahan:{momen:4}}]},
 ilustrator:{nm:'Ilustrator',ic:'✏️',alat:'Pensil',desc:'Bambu jadi kertas, bunga pewarna jadi tinta. Gambar mural pakai jari di tembok kota.',tugas:{bambu:5},resep:[{k:'ilustrasi',nm:'Ilustrasi',ic:'📝',sell:55,bahan:{bambu:1,pewarna:1}},{k:'poster',nm:'Poster',ic:'📜',sell:120,bahan:{bambu:2,pewarna:2}},{k:'komik',nm:'Komik Kota',ic:'📚',sell:220,bahan:{bambu:3,pewarna:2,bunga:2}}]}};
const KARYA={};for(const j in SENI)for(const r of SENI[j].resep){KARYA[r.k]=j;ITEM[r.k]={nm:r.nm,ic:r.ic,sell:r.sell,karya:1}}
for(const k of ['lampuk','bangkuk','potk'])ITEM[k].pasang=1;
const TOOLS=[{k:'cangkul',nm:'Cangkul',ic:'⛏️',cost:2,hold:'cangkul'},{k:'siram',nm:'Penyiram',ic:'🚿',cost:1,hold:'siram'},{k:'sabit',nm:'Sabit',ic:'🌿',cost:1,hold:'sabit'},{k:'kapak',nm:'Kapak',ic:'🪓',cost:4,hold:'kapak'},{k:'palu',nm:'Palu',ic:'🔨',cost:4,hold:'palu2'}];
const FW=16,FD=12;// lahan 16×12 petak, x 0..16, z 0..12
const HOUSE={x:4,z:-3.2,w:5,d:4};const DOOR=[4,-1.0];const BOXP=[0.6,-0.8];
const SHOP={studio:{x:27.6,z:-3,w:4.4,d:4,door:[27.6,-0.8],nm:'STUDIO',c:'#EDE4F7',roof:'#6A4C93',open:[7,22]},benih:{x:33,z:-3,w:5,d:4,door:[33,-0.8],nm:'TOKO BENIH',c:'#EAD9B8',roof:'#3E8E41',open:[9,17]},roti:{x:41,z:-3,w:5,d:4,door:[41,-0.8],nm:'TOKO ROTI',c:'#F6E3C4',roof:'#E53935',open:[8,20]}};
const PLAZA=[37,8];
const PAPAN={proyek:[34.2,3.6,'PROYEK KOTA','#E9C46A'],pameran:[37,3.6,'PAMERAN','#F4A6C8'],pasar:[39.8,3.6,'PASAR WARGA','#A8DADC'],kota:[42.6,3.6,'PAPAN KOTA','#FFB74D']};const PANGGUNG={x:53.6,z:9.8,w:3.6,d:6.2,h:.75};const PFX=PANGGUNG.x-PANGGUNG.w/2,PSPOT=[52.5,9.8],PTURUN=[50.6,9.8];const diPanggung=(x,z)=>x>PFX&&x<PANGGUNG.x+PANGGUNG.w/2&&z>PANGGUNG.z-PANGGUNG.d/2&&z<PANGGUNG.z+PANGGUNG.d/2;
const panggungY=(x,z)=>diDermaga(x,z)?.19:diPanggung(x,z)?PANGGUNG.h:x>PFX-.75&&x<=PFX&&Math.abs(z-PANGGUNG.z)<.8?(x-PFX+.75)/.75*PANGGUNG.h:0;const diFestival=(x,z)=>x>40.4&&x<56.2&&z>5.6&&z<14;
const KANTOR={x:50.5,z:-2.2,w:5.4,d:3.8},PRESSPOT=[50.5,1.15];const STB={x:49.3,z:20.6,w:8,d:5.6},STBDOOR=[49.3,24.1];
// area yang bisa dilewati: lahan, halaman, jalan, alun-alun, toko, studio, kompleks (di luar ini dibatasi pagar tanaman)
const WALK=[[.25,15.75,.25,11.75],[9.5,11.6,11.5,12.7],[2.6,5.4,-.7,.4],[.4,15.75,-2.0,.4],[17.3,32.2,3.3,7.2],[31.5,34,3.3,7.2],[33.4,40.6,4.8,11.2],[29.6,58.2,.2,4.9],[26.6,28.6,-1.0,3.4],[22.8,25.2,7,62],[40.4,51.65,5.8,13.8]];
const inWalk=(x,z)=>WALK.some(r=>x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3]);
const PAGAR=[[17.1,3.1,17.1,7.4],[17,3.1,26.5,3.1],[28.7,3.1,29.5,3.1],[26.45,-.9,26.45,3.1],[28.75,-.9,28.75,3.1],[29.5,.1,29.5,3.1],[17,7.4,22.6,7.4],[25.4,7.4,33.3,7.4],[33.3,7.4,33.3,11.4],[33.3,11.4,46.8,11.4],[56.2,5.35,56.2,14.0],[40.7,5.35,56.2,5.35],[53.0,.05,58,.05],[58,-6,58,.05],[58,5.35,58,27.4],[56.2,5.35,58,5.35],[58,-6,94,-6],[94,-6,94,27.4],[35.5,.05,38.5,.05],[43.5,.05,48.0,.05],[29.5,.05,30.5,.05],
 [22.65,7.4,22.65,62]];
const ARAH=[[26,2.75,'↑ STUDIO','#EDE4F7'],[32.6,7.75,'ALUN-ALUN','#FFE8A3'],[22.2,6.9,'↓ KOMPLEKS WARGA','#D7DDF5']];
const BOUND={x0:-3,x1:47,z0:-6.5,z1:37};
const STARTER={x0:9,z0:4,x1:12,z1:5};// 3×3 petak tutorial (x 9..11, z 3..5)

// ---------- simpanan ----------
let S=null;let ME={u:'tamu',guest:true,pin:null};
function seedRand(str){let h=2166136261;for(const c of str)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
function newState(u,lama){const R=seedRand(u||'tamu');const T=[];
 for(let x=0;x<FW;x++)for(let z=0;z<FD;z++){const inS=x>=STARTER.x0&&x<STARTER.x1&&z>=STARTER.z0&&z<STARTER.z1;let t='';const r=R();
  if(inS)t=x!==10?'weed':'';else if(r<.12)t='weed';else if(r<.19)t='rock';else if(r<.23)t='stump';
  T.push({t,hp:t=='rock'?2:t=='stump'?3:0,til:0,wet:0,c:null})}
 return {v:2,j0:T.filter(q=>q.t).length,bday:null,intro:0,day:1,min:0,money:lama?800:500,E:100,tiles:T,inv:{wortel_b:9,...(lama?{bambu_b:9}:{})},biji:1,bin:{},paidToday:0,ship:[],tut:0,fg:[],tool:0,sel:null,lama:!!lama,pk:null}}
const ti=(x,z)=>(x>=0&&x<FW&&z>=0&&z<FD)?S.tiles[x*FD+z]:null;
// simpan tanpa barang hias yang lagi dicoba (belum dibeli)
function jsonS(){if(!HPREV||!S.hias)return JSON.stringify(S);const H=S.hias,k=HPREV.tab,cur=k==='taman'?H.pakai.taman[HPREV.slot]:H.pakai[k];if(k==='taman')H.pakai.taman[HPREV.slot]=HPREV.old;else H.pakai[k]=HPREV.old;const j=JSON.stringify(S);if(k==='taman')H.pakai.taman[HPREV.slot]=cur;else H.pakai[k]=cur;return j}
function saveLocal(){if(!S)return;S.ts=Date.now();try{localStorage.setItem('ks_main_'+ME.u,jsonS())}catch(e){}}
let srvT=0,srvBusy=false;
async function saveServer(){if(ME.guest||ME.stale||!S||srvBusy)return;srvBusy=true;srvT=0;
 try{const r=await fetch('/api/akun?a=main',{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:'{"u":'+JSON.stringify(ME.u)+',"pin":'+JSON.stringify(ME.pin)+',"s":'+jsonS()+'}'});const j=await r.json().catch(()=>({}));
  if(j&&j.ok===false&&j.msg){toast(j.msg);if(j.old)ME.stale=true}}catch(e){}srvBusy=false}
function save(){saveLocal();saveServer()}

// ---------- suara: musik latar + efek (dibuat langsung, tanpa file) ----------
let AC=null,MG=null,MUS=null,SFXG=null,NOISE=null;let MUTE=false;try{MUTE=localStorage.getItem('ks_mute')==='1'}catch(e){}
function audioOn(){try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();MG=AC.createGain();MG.gain.value=MUTE?0:1;MG.connect(AC.destination);
  MUS=AC.createGain();MUS.gain.value=.2;MUS.connect(MG);SFXG=AC.createGain();SFXG.gain.value=.55;SFXG.connect(MG);
  NOISE=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(AC.state==='suspended')AC.resume()}catch(e){}}
addEventListener('pointerdown',()=>{if(S)audioOn()});addEventListener('keydown',()=>{if(S)audioOn()});
function setMute(m){MUTE=m;try{localStorage.setItem('ks_mute',m?'1':'0')}catch(e){}if(MG)MG.gain.value=m?0:1;const b=$('bMute');if(b)b.textContent=m?'🔇':'🔊'}
function tone(type,f,t0,dur,g,dest,f2){const o=AC.createOscillator(),a=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
 a.gain.setValueAtTime(0,t0);a.gain.linearRampToValueAtTime(g,t0+Math.min(.02,dur*.2));a.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(a);a.connect(dest||SFXG);o.start(t0);o.stop(t0+dur+.05)}
function noise(t0,dur,g,ft,ff,q){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),a=AC.createGain();s.buffer=NOISE;f.type=ft;f.frequency.value=ff;f.Q.value=q||1;
 a.gain.setValueAtTime(0,t0);a.gain.linearRampToValueAtTime(g,t0+Math.min(.04,dur*.3));a.gain.exponentialRampToValueAtTime(.0001,t0+dur);s.connect(f);f.connect(a);a.connect(SFXG);s.start(t0);s.stop(t0+dur+.05)}
function sfx(k){if(!AC||MUTE||AC.state!=='running')return;const t=AC.currentTime;
 if(k=='cangkul'){noise(t,.14,.9,'lowpass',450);tone('sine',110,t,.14,.5,null,55)}
 else if(k=='siram'){noise(t,.45,.35,'bandpass',2600,.8);noise(t+.05,.35,.2,'bandpass',4200,1.2)}
 else if(k=='sabit'){noise(t,.09,.5,'highpass',3200);noise(t+.05,.07,.3,'highpass',4500)}
 else if(k=='kapak'||k=='palu'){tone('square',k=='palu'?190:140,t,.08,.25);noise(t,.12,.7,'lowpass',900)}
 else if(k=='tanam'){for(let i=0;i<3;i++)noise(t+i*.06,.05,.4,'lowpass',700)}
 else if(k=='pop'){tone('sine',520,t,.13,.5,null,1150)}
 else if(k=='koin'){tone('square',988,t,.08,.18);tone('square',1319,t+.08,.22,.18)}
 else if(k=='langkah'){noise(t,.035,.12,'lowpass',650)}
 else if(k=='buka'){tone('sine',700,t,.06,.12)}
 else if(k=='ketuk'){tone('sine',260,t,.06,.4);tone('sine',260,t+.16,.06,.4)}
 else if(k=='tidur'){[784,659,523].forEach((f,i)=>tone('triangle',f,t+i*.22,.5,.2))}
 else if(k=='juara'){[523,659,784,1047].forEach((f,i)=>tone('square',f,t+i*.12,i==3?.5:.14,.14))}
 else if(k=='klakson'){for(const d of [0,.22]){tone('sawtooth',440,t+d,.14,.09);tone('sawtooth',554,t+d,.14,.07)}}
 else if(k=='rem'){noise(t,.5,.18,'bandpass',1800,3);tone('sine',90,t,.4,.2,null,45)}
 else if(k=='mesin'){tone('sawtooth',62,t,.35,.05,null,70);noise(t,.35,.05,'lowpass',260)}
 else if(k=='ayam'){const b=600+Math.random()*120;tone('triangle',b,t,.07,.16,null,b*1.4);tone('triangle',b*1.3,t+.09,.06,.14,null,b*.9);tone('triangle',b*1.1,t+.17,.14,.13,null,b*.7)}
 else if(k=='burung'){const b=2200+Math.random()*900;for(let i=0;i<2+Math.floor(Math.random()*3);i++)tone('sine',b,t+i*.11,.08,.05,null,b*1.35)}

 else if(k=='langkahK'){noise(t,.03,.13,'bandpass',1900,2);tone('sine',180,t,.03,.04)}
 else if(k=='jangkrik'){for(let i=0;i<3;i++)tone('sine',4200+Math.random()*300,t+i*.055,.035,.025)}
 else if(k=='rame'){for(let i=0;i<3;i++){const f=170+Math.random()*120;tone('triangle',f,t+i*.13+Math.random()*.05,.12,.018,null,f*(.85+Math.random()*.3))}}
 else if(k=='gukguk'){for(const d of [0,.22]){tone('square',300,t+d,.09,.08,null,180);noise(t+d,.08,.08,'bandpass',600,2)}}
 else if(k=='meong'){tone('triangle',700,t,.12,.12,null,1100);tone('triangle',1100,t+.12,.28,.1,null,600)}
 else if(k=='kilau'){[1568,2093,2637,3136].forEach((f,i)=>tone('sine',f,t+i*.06,.25,.08))}}
// musik latar lo-fi: 5 lagu (pagi, kota, sore, malam, hujan), Rhodes + pad + bass + drum boom-bap + melodi vibes + reverb + kresek vinyl
let LOFI=null;
function lofiOn(){if(LOFI||!AC)return;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2300;lp.Q.value=.4;const g=AC.createGain();g.gain.value=1.5;lp.connect(g);g.connect(MUS);
 const cv=AC.createConvolver();const L=Math.floor(AC.sampleRate*2.4),ir=AC.createBuffer(2,L,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,3.2)}cv.buffer=ir;const rv=AC.createGain();rv.gain.value=.55;cv.connect(rv);rv.connect(lp);
 const dl=AC.createDelay(1);const fb=AC.createGain();fb.gain.value=.32;const dg=AC.createGain();dg.gain.value=.35;dl.connect(fb);fb.connect(dl);dl.connect(dg);dg.connect(lp);
 const cr=AC.createBufferSource();cr.buffer=NOISE;cr.loop=true;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=3800;const cg=AC.createGain();cg.gain.value=.01;cr.connect(hp);hp.connect(cg);cg.connect(MUS);cr.start();
 const rs=AC.createBufferSource();rs.buffer=NOISE;rs.loop=true;const rb=AC.createBiquadFilter();rb.type='bandpass';rb.frequency.value=1400;rb.Q.value=.4;const rg=AC.createGain();rg.gain.value=0;rs.connect(rb);rb.connect(rg);rg.connect(MUS);rs.start();
 LOFI={lp,cv,dl,next:0,step:0,rain:rg,song:-1,mot:null}}
const LSONG=[{bpm:104,up:1,ch:[[48,52,55,59,64],[43,50,55,59,62],[45,52,57,60,64],[41,53,57,60,65]],sc:[72,74,76,79,81,84],pat:[[0],[0],[0],[0]]},
 {bpm:112,up:1,ch:[[41,53,57,60,65],[38,50,57,60,62],[46,50,58,62,65],[48,52,55,58,64]],sc:[72,74,77,79,81,84],pat:[[0],[0],[0],[0]]},
 {bpm:96,up:1,ch:[[43,55,59,62,66],[40,52,55,59,64],[36,52,55,60,64],[38,50,54,57,62]],sc:[71,74,76,79,81,83],pat:[[0],[0],[0],[0]]},
 {bpm:68,ch:[[41,52,57,60,64],[40,50,55,59,62],[38,53,57,60,64],[36,52,55,59,62]],sc:[60,62,64,67,69,72],pat:[[0],[0,10],[0,8],[0,12]]},
 {bpm:72,ch:[[45,52,55,60,64],[41,52,55,57,60],[48,52,55,59,62],[43,50,53,57,59]],sc:[57,60,62,64,67,69,72],pat:[[0,8],[0,6,12],[0,10],[0,3,11]]}];
const mt=(type,f,t0,dur,g,a,out)=>{const o=AC.createOscillator();if(!isFinite(f)||!isFinite(t0)||!isFinite(g)||!isFinite(dur))return o;const v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f*(1+(Math.random()-.5)*.004),t0);v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(g,t0+(a||.015));v.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(v);v.connect(LOFI.lp);if(out)for(const [n,q] of out){const s2=AC.createGain();s2.gain.value=q;v.connect(s2);s2.connect(n)}o.start(t0);o.stop(t0+dur+.05);return o};
const mn=(t0,dur,g,ft,ff,out)=>{const s=AC.createBufferSource(),f=AC.createBiquadFilter(),v=AC.createGain();s.buffer=NOISE;f.type=ft;f.frequency.value=ff;v.gain.setValueAtTime(g,t0);v.gain.exponentialRampToValueAtTime(.0001,t0+dur);s.connect(f);f.connect(v);v.connect(LOFI.lp);if(out){const s2=AC.createGain();s2.gain.value=out;v.connect(s2);s2.connect(LOFI.cv)}s.start(t0,Math.random()*.5);s.stop(t0+dur+.05)};
const midi=n=>440*Math.pow(2,(n-69)/12);
function rhodes(n,t,dur,g){const f=midi(n),RV=[[LOFI.cv,.35]];mt('sine',f,t,dur,g,.008,RV);mt('sine',f*2.001,t,dur*.35,g*.32,.004,RV);mt('triangle',f*.999,t,dur*.8,g*.25,.02)}
function music(){if(!AC||MUTE||!S||AC.state!=='running')return;lofiOn();const h=INSIDE?13:hourNow();const hujan=S.cuaca==='hujan'&&!INSIDE;
 const per=h>=6&&h<11?'pagi':h>=11&&h<16?'siang':h>=16&&h<19?'sore':'malam';const M=LOFI;
 const want=hujan?4:per=='malam'?3:per=='sore'?2:per=='siang'&&zonaNow()==='kota'?1:per=='pagi'?0:2;
 M.rain.gain.value=hujan?.09:0;M.lp.frequency.value=INSIDE||TOKO?1700:per=='malam'?1900:LSONG[M.song<0?want:M.song].up?4600:2500;
 const now=AC.currentTime;if(M.song<0){M.song=want;M.loop=0}const SG=LSONG[M.song];const s16=60/SG.bpm/4;if(M.next<now-.5)M.next=now+.08;M.dl.delayTime.value=s16*3;
 while(M.next<now+.35){const st=M.step%64,bar=Math.floor(st/16),pos=st%16,sw=(pos%2)?s16*.3:0,t=M.next+sw,R=seedRand('lofi'+S.day+M.song+M.loop+st);
  if(st===0){M.loop++;if(want!==M.song&&M.loop>1){M.song=want;M.loop=0;M.mot=null;M.mots=null}const S2=LSONG[M.song];if(!M.mot){const r2=seedRand('mot'+M.song+S.day);if(S2.up){let j=Math.floor(r2()*3);M.mot=[...Array(32)].map((_,i)=>{const q=i%16;if(q===14||q===15)return 0;if(i%2===0?r2()<.72:r2()<.18){j=Math.max(0,Math.min(S2.sc.length-1,j+[-2,-1,1,1,2][Math.floor(r2()*5)]));return S2.sc[j]}return 0});M.mot[30]=S2.sc[0]}else M.mot=[...Array(16)].map((_,i)=>i%2===0&&r2()<.55?S2.sc[Math.floor(r2()*S2.sc.length)]:0)}}
  const SGc=LSONG[M.song];let ch=SGc.ch[bar],drop=M.loop%4===1&&bar===0,dr=!drop;
  if(SGc.up&&!INSIDE&&!TOKO){
   const AR='IAABBCAADDBBCCAA',sec=AR[(M.loop-1+16)%16],tr=[0,2,-3,5][Math.floor(Math.max(0,M.loop-1)/16)%4];
   ch=SGc.ch[sec==='B'?(bar+2)%4:sec==='C'?3-bar:bar].map(n=>n+tr);drop=sec==='I'&&bar<2||sec==='D';
   if(!M.mots)M.mots={};const mk=sec+tr;if(!M.mots[mk]){const r2=seedRand('mot'+M.song+mk+S.day);let j=Math.floor(r2()*3);const sc=SGc.sc.map(n=>n+tr+(sec==='C'?-12:0));M.mots[mk]=[...Array(32)].map((_,i)=>{const q=i%16;if(q===14||q===15)return 0;if(i%2===0?r2()<(sec==='B'?.6:.72):r2()<(sec==='C'?.3:.15)){j=Math.max(0,Math.min(sc.length-1,j+[-2,-1,1,1,2,0][Math.floor(r2()*6)]));return sc[j]}return 0});M.mots[mk][30]=sc[0]}
   M.mot=sec==='I'?[...Array(32)].fill(0):sec==='D'?M.mots['A'+tr]&&M.mots['A'+tr].map((n,i)=>i%4===0?n:0)||M.mots[mk]:M.mots[mk];
   if(bar===3&&pos>=12&&AR[(M.loop+16)%16]!==sec&&sec!=='I')mn(t,.08,.12+(pos-12)*.05,'bandpass',2000+pos*60,.3);
   if(pos===0)for(let i=1;i<ch.length;i++)mt('triangle',midi(ch[i]),t,s16*16,.007,.3);
   if(pos%4===2)for(let i=1;i<4;i++)rhodes(ch[i]+12,t+i*.006,s16*1.5,.032);
   {const BP={0:0,3:12,6:7,8:0,11:12,14:7};if(BP[pos]!==undefined){const n=ch[0]+BP[pos];mt('sine',midi(n-12),t,s16*1.7,.4,.008);mt('triangle',midi(n),t,s16,.05,.005)}}
   if(!drop){if(pos===0||pos===8||(pos===6&&R()<.5)||(pos===14&&R()<.3)){const o=mt('sine',160,t,.25,.68,.003);o.frequency.exponentialRampToValueAtTime(48,t+.2)}
    if(pos===4||pos===12){mn(t,.16,.3,'bandpass',2300,.3);mn(t+.012,.12,.2,'bandpass',1500)}
    if(pos%2===0)mn(t,.03,pos%4===2?.08:.05,'highpass',9000);else if(R()<.35)mn(t,.02,.03,'highpass',9500);if(pos===14)mn(t,.18,.06,'highpass',7000)}
   const ml=M.mot&&M.mot[(bar%2?16:0)+pos];if(ml&&M.mot.length===32){const RV=[[LOFI.cv,.22],[LOFI.dl,.22]];mt('sine',midi(ml),t,s16*2.4,.095,.004,RV);mt('sine',midi(ml)*4,t,.09,.022,.002);mt('triangle',midi(ml+12),t,s16*.8,.014,.003)}
   M.next+=s16;M.step++;continue}
  if(pos===0)for(let i=1;i<ch.length;i++)mt('triangle',midi(ch[i]),t,s16*16,.012,.35);
  if(SGc.pat[(bar+M.loop)%4].includes(pos))for(let i=1;i<ch.length;i++)rhodes(ch[i]+12,t+i*.014,s16*(pos?5:10),pos?.038:.05);
  if(pos===0||pos===7||(pos===10&&R()<.5)||(pos===14&&R()<.4)){const nx=SGc.ch[(bar+1)%4][0];const n=pos===7?ch[0]+7:pos===14?nx-1:pos===10?ch[0]+12:ch[0];mt('sine',midi(n-12),t,s16*(pos===0?5:2.6),.42,.02);mt('triangle',midi(n),t,s16*2,.05,.02)}
  if(dr){if(pos===0||pos===10||(pos===7&&R()<.3)||(pos===3&&M.loop%2&&R()<.4)){const o=mt('sine',150,t,.36,.62,.004);o.frequency.exponentialRampToValueAtTime(44,t+.3);mn(t,.02,.25,'highpass',2500)}
   if(pos===4||pos===12){mn(t,.22,.2,'bandpass',1900,.5);mt('sine',190,t,.09,.12,.003)}if(pos===15&&R()<.35)mn(t,.08,.05,'bandpass',2100);
   if(pos%2===0||R()<.3)mn(t,.04,(pos%4===2?.06:.035)*(.7+R()*.5),'highpass',8200);if(pos===14&&R()<.3)mn(t,.28,.04,'highpass',7000)}
  if((bar%2===1||M.loop%3===2)&&M.mot[pos]){const n=M.mot[pos]+(R()<.15?2:0);const RV=[[LOFI.cv,.45],[LOFI.dl,.5]];const o=mt('sine',midi(n),t,s16*4,.06,.01,RV);mt('triangle',midi(n+12),t,s16*1.5,.012,.005);const lf=AC.createOscillator(),lg=AC.createGain();lf.frequency.value=5.5;lg.gain.value=3;lf.connect(lg);lg.connect(o.frequency);lf.start(t);lf.stop(t+s16*4)}
  if(R()<.05)mn(t+R()*s16,.008,.15,'highpass',3000);
  M.next+=s16;M.step++}}
// ---------- pemain & tokoh ----------
const P={x:8.5,z:1.0,yaw:0,vx:0,vz:0,act:0,actT:0,faint:0};
const PR={u:'me',col:'#3F7CC4',ph:.3};
const PRES={u:'immanuelragil',own:1,ph:1.1};const PNPC={x:7,z:-1.0,yaw:0,tx:7,tz:-1.0,show:true};
const NPCS=[{u:'tukangroti',nm:'Bu Roti',col:'#F4A261',x:119.7,z:-197.65,yaw:0,toko:'roti'},{u:'jagabenih',nm:'Pak Benih',col:'#2E7D32',x:99.7,z:-197.65,yaw:0,toko:'benih'},
 {u:'kakstudio',nm:'Kak Studio',col:'#6A4C93',x:139.7,z:-198.15,yaw:0,toko:'studio'},
 {u:'vilindo',nm:'🦉 VILINDO · Wali Kota',col:'#6A4C93',x:39,z:8,yaw:0,vil:1}];
const CHAIR=[37,10.55];
// obrolan berganti tiap hari
const LINES={
 tukangroti:['Roti anget! Makan 1 roti bikin tenaga lo balik.','Gandum lo jual aja ke kotak, nanti gue olah jadi roti.','Kalau badan udah keringetan, itu tanda lo harus istirahat.','Dulu sebelum kota hancur, antrean roti gue sampe alun-alun.','Toko gue buka terus. Laper jam berapa aja, dateng!','Vilindo tiap hari keliling kota nyapa warga. Rajin banget.'],
 jagabenih:['Benih lengkap di sini. Buka terus, kapan aja.','Wortel paling cepet, 30 menit doang. Cocok buat yang baru mulai.','Tomat 2 jam, tapi abis panen berbuah lagi.','Bambu itu bahan seni. Nanti bisa jadi suling di Studio.','Siram sekali pas nanem. Kalau lupa, tanamannya diem aja, nggak tumbuh.','1 biji benih = 1 petak. Tahan tombol bulet buat tanam 3 petak sekaligus.'],
 'vilindo':['Halo! Aku Vilindo, Wali Kota di sini 🦉','Aku keliling kota tiap hari, nyapa semua warga.','Kalau ada kabar penting, aku anterin ke lahan kamu.','Panggung Festival itu kebanggaan kota. Udah coba tampil?','President ada di Balai Kota, mampir ya!','Kota Seni makin hidup berkat kamu ✨'],
 'x_wapres':['Ini kursi wapres. Jangan didudukin ya.','Gue lagi rapat sama diri sendiri. Penting.','President sibuk ngurus kota, gue sibuk jagain kursi.','Kalau lahan lo udah rapi, nanti gue mampir. Mungkin.','Kota ini bakal rame lagi. Gue yakin. Lumayan yakin.','Lo udah nyiram belum? Gue nanya doang.'],
 kakstudio:['Studio buka terus, dateng kapan aja.','Karya lo jadi sejam abis dibikin. Sabar dikit ya.','Inget aturan kota: 7 hari nggak berkarya, alat seni lo hilang.','Karya bisa dijual lewat kotak jual, atau dipajang di rak rumah lo.','Tiap 8 karya, alat seni lo naik level. Lebih hemat tenaga!','Editor butuh rekaman. Videografer yang rajin, rekamannya banyak.'],
 pres:['Semangat! Lahan ini makin cakep tiap hari.','Batu pakai PALU, tunggul pakai KAPAK. Makin bersih, makin luas kebun lo.','Liat "Lahan Pulih" di TAS. Itu nilai lahan lo di mata gue.','Kotak jual dibayar tiap jam pas. Taruh aja, koinnya masuk sendiri.','Rumah-rumah di jalan itu punya warga asli Kota Seni. Mampir aja.','Studio buat bikin suling lagi gue bangun. Tunggu ya!','Capek? Tidur di kasur, energi langsung penuh.']};
const lineOf=(k,salt)=>{const L=LINES[k];return L[((S?S.day:1)+(salt||0))%L.length]};
const MUSIM=['Semi','Panas','Gugur','Dingin'],MUSIM_IC=['🌸','☀️','🍂','❄️'];
// 🍂 MUSIM KOTA: ganti tiap Senin 00.00 WIB, sama buat semua warga. Semi → Panas → Gugur → Dingin (7 hari per musim)
const MUSIM0=Date.UTC(2026,10,30)-7*36e5,MINGGUMS=7*864e5;
function musimInfo(ms){if(typeof window.__MUSIM==='number')return {m:window.__MUSIM,d:1};const x=(ms==null?Date.now():ms)-MUSIM0,w=Math.floor(x/MINGGUMS);return {m:((w%4)+4)%4,d:Math.floor((((x%MINGGUMS)+MINGGUMS)%MINGGUMS)/864e5)+1}}
const tgl=d=>musimInfo(Date.now()+(typeof d==='number'&&typeof S!=='undefined'&&S&&S.day?(d-S.day)*864e5:0));
function mixHex(a,b,f){const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*f).toString(16).padStart(2,'0')).join('')}
const DAUNC={};function daun(c){const m=musimInfo().m;if(m===1||typeof c!=='string'||c[0]!=='#'||c.length!==7)return c;const k=m+c;if(DAUNC[k])return DAUNC[k];let h=0;for(const ch of c)h=(h*31+ch.charCodeAt(0))%997;let r;
 if(m===2)r=['#E67E22','#D35400','#F1C40F','#C0392B','#E59866'][h%5];else if(m===3)r=mixHex(c,'#F4F8FB',.62);else r=h%3===0?'#F8BBD0':mixHex(c,'#9BE07A',.25);return DAUNC[k]=r}
// rumah warga asli di jalan kota (nama berganti tiap hari)
// kompleks warga: 1 gang per blok (warga baru + 6 jalur seni), rumah = pemain yang beneran main
const BLOK=[['baru','WARGA BARU','#D8D4CB'],['musik','BLOK MUSIK','#F4A261'],['lukis','BLOK LUKIS','#F4A6C8'],['kriya','BLOK KRIYA','#E9C46A'],['foto','BLOK FOTO & VIDEO','#A8DADC'],['editor','BLOK EDITOR','#B388FF'],['ilustrator','BLOK ILUSTRATOR','#9BD17A']];
const CLUSTER=[['baru','WARGA BARU','#D8D4CB',['baru'],1],['musik','CLUSTER MUSIK','#F4A261',['musik'],2],['visual','CLUSTER VISUAL & EDITOR','#7FC8D8',['foto','editor'],2],['rupa','CLUSTER RUPA','#F4A6C8',['lukis','kriya','ilustrator'],2]];
const CL_OF=j=>(CLUSTER.find(c=>c[3].includes(j))||CLUSTER[0])[0];
const JALANK=[];const KZEND=20;const LOTX=[];const KSLOT=[];
WALK[8][3]=30.6;PAGAR[PAGAR.length-1][3]=27.4;PAGAR.push([25.35,7.4,25.35,24.4]);WALK.push([25.2,31.2,24.4,27.4]);
const GERBANGK=[24,19.4],HALTEK=[28.4,25.6];
// 🏘️ 7 kampung seni nyambung ke kota lewat Jalan Raya Seni (z≈29). Selatan: Warga Baru, Lukis, Foto, Ilustrator. Utara: Musik, Kriya, Editor.
const RCL=[['baru','WARGA BARU','#D8D4CB','🏡'],['musik','MUSIK','#F4A261','🎸'],['lukis','LUKIS','#E57373','🎨'],['kriya','KRIYA','#C9A66B','🏺'],['foto','FOTO & VIDEO','#7FC8D8','📷'],['editor','EDITOR','#B388FF','💻'],['ilustrator','ILUSTRATOR','#9BD17A','✏️']];
const RLAY={baru:[22,'S'],lukis:[96,'S'],foto:[170,'S'],ilustrator:[244,'S'],musik:[96,'N'],kriya:[170,'N'],editor:[244,'N']};const JREND=322;
const RKOL=10,RBAR=25,RMAX=250,RHARGA=2000,JRZ=29;const RCI=k=>RCL.findIndex(c=>c[0]===k);
const DOX=ci=>RLAY[RCL[ci][0]][0],DSD=ci=>RLAY[RCL[ci][0]][1];
const RSZc=(ci,r)=>DSD(ci)==='S'?38+r*8:18-r*8;const RSZ=r=>38+r*8;
const rumahPos=(cl,n)=>{const ci=RCI(cl),r=Math.floor(n/RKOL),c=n%RKOL;return {x:DOX(ci)+8+c*6.4,z:RSZc(ci,r)-3.6,b:cl,j:n,ci,r,c}};
const alamat=(cl,n)=>{const C=RCL[RCI(cl)];return C[1].charAt(0)+C[1].slice(1).toLowerCase()+' '+(Math.floor(n/RKOL)+1)+'-'+(n%RKOL+1)};
const dBox=ci=>{const ox=DOX(ci);return DSD(ci)==='S'?[ox,ox+72,31,RSZc(ci,RBAR-1)+2]:[ox,ox+72,RSZc(ci,RBAR-1)-6,27]};
const distrikDi=(x,z)=>{if(x<20)return -1;for(let ci=0;ci<RCL.length;ci++){const b=dBox(ci);if(x>=b[0]&&x<=b[1]&&z>=b[2]&&z<=b[3])return ci}return -1};
const gerbangCl=ci=>[DOX(ci)+2.5,DSD(ci)==='S'?32.2:25.8];
const halteCl=ci=>[DOX(ci)+7.4,DSD(ci)==='S'?31.3:26.7];
WALK.push([20,JREND,27.4,30.6]);
// 🌳 Taman Kota: ngisi lahan kosong antara kota & kompleks utara, nyambung ke Balai Kota & jalan raya
const TAMAN={x0:58,x1:94,z0:-6,z1:27.4,cx:76,cz:11};WALK.push([TAMAN.x0,TAMAN.x1,TAMAN.z0,TAMAN.z1]);WALK.push([16.4,58.2,-6,27.4],[-1.5,20.6,12.4,27.4]);
for(let ci=0;ci<RCL.length;ci++){const ox=DOX(ci),S=DSD(ci)==='S',zl=RSZc(ci,RBAR-1);WALK.push(S?[ox+.6,ox+4.4,27.4,zl+.8]:[ox+.6,ox+4.4,zl-2.6,30.6]);for(let r=0;r<RBAR;r++)WALK.push([ox+4,ox+69.5,RSZc(ci,r)-2.6,RSZc(ci,r)+.8]);WALK.push([ox+5.5,ox+9.4,S?30.6:25.4,S?32.4:27.4])}

let KOMP={},KOMPN={},WARGA=[],HTAG=new Set();
fetch('/warga.json').then(r=>r.json()).then(d=>{WARGA=(d.warga||[]).map(w=>String(w.u).toLowerCase())}).catch(()=>{});
let RMH={},RJML={},RMINE=null,RT={},RLOAD={},RHIAS={};
// muat daftar penghuni cluster. Kalau lagi dimuat, tungguin hasil yang sama (dulu langsung pulang kosong → '0 terisi')
function muatRumah(cl){if(RLOAD[cl])return RLOAD[cl];RLOAD[cl]=(async()=>{for(let c=0;c<2;c++){try{const j=await api('mainRumah&cl='+cl);if(j&&j.ok){RMH[cl]=j.isi||{};RT[cl]=Date.now();if(j.hias)Object.assign(RHIAS,j.hias);return true}}catch(e){}await new Promise(r=>setTimeout(r,700))}return false})().finally(()=>{RLOAD[cl]=0});return RLOAD[cl]}
async function muatRumahku(){try{const j=await api('mainRumah&u='+encodeURIComponent(ME&&ME.u||''));if(j.ok){RJML=j.jml||{};RMINE=j.mine||null;if(RMINE&&S&&S.alamat!==RMINE){S.alamat=RMINE;saveLocal()}}}catch(e){}}
// pemain lama yang belum punya rumah (mis. habis pindah server): langsung dikasih rumah gratis, rumah lama diutamakan kalau masih kosong
async function rumahOtomatis(){if(!ME||ME.guest||!ME.tok||!S||RMINE||(S.tut||0)<99)return;const cl=senikuCl();if(RCI(cl)<0)return;if(!(await muatRumah(cl)))return;const I=RMH[cl]||{};let n=-1;if(S.alamat){const [a,b]=String(S.alamat).split(':');if(a===cl&&I[+b]==null&&+b>=0&&+b<RMAX)n=+b}if(n<0)for(let i=0;i<RMAX;i++)if(I[i]==null){n=i;break}if(n<0)return;
 try{const r=await api('mainRumah',{u:ME.u,tok:ME.tok,cl,n,seni:S.seni||''});if(r&&r.ok){(RMH[cl]=RMH[cl]||{})[n]=ME.u;RMINE=cl+':'+n;RJML[cl]=(RJML[cl]||0)+(r.sama?0:1);S.alamat=RMINE;saveLocal();setTimeout(()=>toast('🏡 Rumah lo udah siap: '+alamat(cl,n)+'. Cek di kompleks warga!'),2500)}}catch(e){}}
async function loadKompleks(){await muatRumahku();if(!RMINE)await rumahOtomatis();if(RMINE)await muatRumah(RMINE.split(':')[0]);else if(ME&&ME.tok)setTimeout(()=>{if(!RMINE&&!WAY&&S&&S.tut>=99){WAY={ic:'🏘️',nm:'Kompleks warga',p:[GERBANGK[0],GERBANGK[1]-.4]};toast('🏡 Lo belum punya rumah di kompleks! Ikutin panah kuning buat milih rumah.')}},9000)}
const houseOf=h=>(RMH[h.b]||{})[h.j]||'';
const hcol=u=>{const C=['#F2D7B6','#CFE8D5','#F7D1D1','#D7DDF5','#F5E6A8','#E3D0F0'],Rf=['#B5523B','#3E6FB0','#5E8C3A','#8E44AD','#C0392B','#D4881E'];let h=0;for(const c of u)h=(h*31+c.charCodeAt(0))>>>0;return [C[h%C.length],Rf[(h>>>3)%Rf.length]]};
let cam={yaw:-.18,pitch:.88,dist:TOUCH?19:17,tx:9,ty:.6,tz:2};

// ---------- tekstur papan ----------
const signTex={};function sign(txt,bg,fg){const k=txt+bg;if(signTex[k])return signTex[k];return signTex[k]=texFromCanvas(signCanvas(512,128,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle='#2B1D0E';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);x.fillStyle=fg||'#2B1D0E';x.font='72px Bangers, Impact';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+4,w-44)}))}

// ---------- gambar dunia ----------
const NC={cast:false};const bx=(x,y,z,sx,sy,sz,c,o)=>D(G.box,M.chain(M.T(x,y,z),M.S(sx,sy,sz)),c,o||{});
function roofAt(x,z,w,d,y,c){for(const s of [-1,1])D(G.box,M.chain(M.T(x,y,z+s*d/4),M.RX(s*.55),M.S(w+.3,.12,d/2+.45)),c,{})}
function building(b,t){bx(b.x,0,b.z,b.w,2.4,b.d,b.c);roofAt(b.x,b.z,b.w,b.d,2.55,b.roof);bx(b.door[0],0,b.z+b.d/2+.02,1.0,1.7,.08,'#7A4B22');
 for(const s of [-1,1])bx(b.x+s*1.6,1.0,b.z+b.d/2+.03,.9,.8,.06,'#BFE6FF',{em:.4});
 D(G.box,M.chain(M.T(b.x,2.55,b.z+b.d/2+.35),M.S(3.4,.85,.08)),'#FFFFFF',{tex:sign(b.nm,'#FFF6E0'),em:.5,cast:false});
 if(b===SHOP.roti){for(let k=0;k<7;k++)D(G.box,M.chain(M.T(b.x-2.4+k*.8,2.05,b.z+b.d/2+.45),M.RX(.5),M.S(.8,.06,1.0)),k%2?'#FFFFFF':'#E53935',{})}
 const op=isOpen(b);D(G.box,M.chain(M.T(b.door[0]+.85,1.2,b.z+b.d/2+.06),M.S(.6,.3,.04)),'#FFFFFF',{tex:sign(op?'BUKA':'TUTUP',op?'#9FE0B0':'#F4A6A6'),em:.6,cast:false})}
function house(){const h=HOUSE,fz=h.z+h.d/2,NC={cast:false};
 // pondasi batu, dinding papan, lis
 bx(h.x,0,h.z,h.w+.2,.32,h.d+.2,'#8E8A84');for(let k=0;k<7;k++)bx(h.x-h.w/2+.35+k*.72,.08,fz+.105,.5,.16,.02,k%2?'#A19C95':'#7E7A74',NC);
 bx(h.x,.32,h.z,h.w,1.9,h.d,'#E9D3B0');for(let k=1;k<9;k++){bx(h.x,.32+k*.21,fz+.006,h.w,.015,.01,'#CFB48C',NC);bx(h.x-h.w/2-.006,.32+k*.21,h.z,.01,.015,h.d,'#CFB48C',NC);bx(h.x+h.w/2+.006,.32+k*.21,h.z,.01,.015,h.d,'#CFB48C',NC)}
 for(const sx of [-1,1])for(const sz of [-1,1])bx(h.x+sx*(h.w/2-.04),.32,h.z+sz*(h.d/2-.04),.14,1.9,.14,'#A0703F');bx(h.x,2.2,h.z,h.w+.12,.1,h.d+.12,'#A0703F');
 roofAt(h.x,h.z,h.w,h.d,2.35,'#B5523B');for(let k=0;k<6;k++)D(G.box,M.chain(M.T(h.x,2.62+k*.0,h.z+h.d/4),M.RX(.55),M.T(0,.075,-h.d/4-.2+k*.24),M.S(h.w+.32,.02,.03)),'#94402E',NC);
 // pintu berkusen + teras beratap
 bx(DOOR[0],.32,fz+.03,1.2,1.75,.06,'#5B3A1E');bx(DOOR[0],.32,fz+.05,1.0,1.6,.06,'#7A4B22');D(G.sph,M.chain(M.T(DOOR[0]+.35,1.1,fz+.1),M.S(.05,.05,.05)),'#D4AF37',NC);
 bx(DOOR[0],0,fz+.55,1.8,.18,.9,'#A0703F');bx(DOOR[0],.18,fz+.55,1.8,.03,.9,'#B5824E',NC);for(const q of [-.8,.8])bx(DOOR[0]+q,.18,fz+.95,.09,1.9,.09,'#7A4B22');D(G.box,M.chain(M.T(DOOR[0],2.12,fz+.62),M.RX(.22),M.S(2.0,.07,1.05)),'#94402E');
 // jendela berbingkai + kotak bunga
 for(const wx of [h.x+1.5,h.x-1.5]){bx(wx,.95,fz+.03,.98,.85,.05,'#7A4B22');bx(wx,1.0,fz+.06,.82,.72,.03,'#BFE6FF',{em:hourNow()>=18||hourNow()<6?.9:.35});bx(wx,1.0,fz+.075,.04,.72,.02,'#7A4B22',NC);bx(wx,1.35,fz+.075,.82,.04,.02,'#7A4B22',NC);
  bx(wx,.82,fz+.18,1.0,.18,.24,'#8E5A3B');for(let k=0;k<5;k++)D(G.sph,M.chain(M.T(wx-.36+k*.18,1.06,fz+.18),M.S(.08,.08,.08)),['#FF5FA2','#FFD23F','#FF8A2A','#B388FF','#FFFFFF'][k],{em:.2,cast:false})}
 bx(h.x-1.6,2.6,h.z-.6,.5,1.0,.5,'#8C6A5A');bx(h.x-1.6,3.6,h.z-.6,.6,.1,.6,'#6E5246');
 // tong air + tumpukan kayu
 D(G.cyl16,M.chain(M.T(h.x+2.9,0,fz-.3),M.S(.32,.75,.32)),'#7A5230');for(const y of [.15,.6])D(G.cyl16,M.chain(M.T(h.x+2.9,y,fz-.3),M.S(.335,.04,.335)),'#555',NC);D(G.cyl16,M.chain(M.T(h.x+2.9,.74,fz-.3),M.S(.28,.01,.28)),'#4FA3D9',{em:.2,cast:false});
 for(let k=0;k<6;k++)D(G.cyl8,M.chain(M.T(h.x-h.w/2-.45,.12+Math.floor(k/3)*.22,h.z+.6+(k%3)*.24-(Math.floor(k/3)?.12:0)),M.RX(Math.PI/2),M.S(.11,.6,.11)),'#9C6B42');
 // kotak jual
 bx(BOXP[0],0,BOXP[1],1.1,.7,.8,'#A0662E');for(let k=1;k<4;k++)bx(BOXP[0],k*.17,BOXP[1]+.405,1.1,.015,.01,'#7A4B22',NC);bx(BOXP[0],.7,BOXP[1],1.2,.1,.9,'#7A4B22');D(G.box,M.chain(M.T(BOXP[0],.35,BOXP[1]+.42),M.S(.9,.3,.02)),'#FFFFFF',{tex:sign('KOTAK JUAL','#FFD23F'),em:.5,cast:false})}
function fence(){const c='#B9864F',cg='#8E5A3B';const tiang=(x,z)=>{bx(x,0,z,.13,.82,.13,c);bx(x,.82,z,.17,.05,.17,cg)};
 for(let x=-.5;x<=FW+.5;x+=1){if(x<9.4||x>11.6)tiang(x,FD+.3)}for(const q of [9.35,11.75])bx(q,0,FD+.3,.2,1.3,.2,cg);for(const y of [.3,.62]){bx(4.4,y,FD+.3,9.8,.07,.05,c);bx(14.1,y,FD+.3,4.8,.07,.05,c);bx(-.5,y,FD/2,.05,.07,FD+.65,c);bx(FW+.5,y,1.85,.05,.07,4.3,c);bx(FW+.5,y,9.3,.05,.07,5.6,c)}
 for(let z=-.3;z<=FD+.3;z+=1){tiang(-.5,z);if(z<4||z>6.5)tiang(FW+.5,z)}
 // gerbang ke rumah
 for(const x of [2.5,5.5])bx(x,0,-.35,.2,1.95,.2,cg);bx(4,1.9,-.35,3.4,.16,.22,cg);D(G.box,M.chain(M.T(4,1.62,-.3),M.S(1.9,.42,.04)),'#FFFFFF',{tex:sign('LAHANKU','#E9C46A'),em:.4,cast:false});
 // jalan batu: rumah → gerbang → ladang
 for(let k=0;k<5;k++)D(G.cyl16,M.chain(M.T(4+(k%2?.18:-.15),.02,-.55+k*.62),M.S(.32,.02,.26)),'#B8B0A2',NC);}
// detail tanah lahan: tekstur tanah, kerikil, rumput liar kecil, orang-orangan sawah, gerobak
function lahanDetail(t){const NC={cast:false},T0=VISIT?VISIT.tiles:S.tiles;
 bx(FW/2,.004,FD/2,FW+.2,.02,FD+.2,'#A88A5E',NC);if(LITE)return;
 for(let x=0;x<FW;x++)for(let z=0;z<FD;z++){const T=T0[x*FD+z];if(!T||T.til||T.t||T.c)continue;const h=((x*73856093)^(z*19349663))>>>0;
  if(h%3===0)bx(x+.2+(h%7)*.08,.016,z+.3+(h%5)*.1,.34+(h%4)*.08,.004,.24,(h%2)?'#9C7E52':'#B39467',NC);
  if(h%5===0){D(G.sph,M.chain(M.T(x+.3+(h%3)*.2,.03,z+.7-(h%4)*.12),M.S(.05,.03,.04)),'#8E8A84',NC);D(G.sph,M.chain(M.T(x+.5+(h%3)*.12,.025,z+.4),M.S(.035,.02,.03)),'#A19C95',NC)}
  if(h%7===0)for(let k=0;k<3;k++)D(G.box,M.chain(M.T(x+.7,0,z+.25),M.RY(k*1.1),M.RZ(.25),M.S(.015,.14,.015)),'#7FA851',NC)}
 // orang-orangan sawah di pojok
 {const sx=17.1,sz=11.4,w=Math.sin(t*1.2)*.08;bx(sx,0,sz,.08,1.6,.08,'#7A5230');D(G.box,M.chain(M.T(sx,1.25,sz),M.RZ(w),M.S(1.3,.07,.07)),'#7A5230');D(G.box,M.chain(M.T(sx,1.0,sz),M.S(.55,.6,.3)),'#C0392B');D(G.sph,M.chain(M.T(sx,1.55,sz),M.S(.2,.22,.2)),'#E2C27A');D(G.cyl16,M.chain(M.T(sx,1.7,sz),M.S(.34,.04,.34)),'#C9A66B');D(G.cyl16,M.chain(M.T(sx,1.72,sz),M.S(.17,.14,.17)),'#C9A66B');for(const q of [-.65,.65])D(G.sph,M.chain(M.T(sx+q,1.25,sz),M.S(.08,.1,.08)),'#E2C27A',NC)}
 // gerobak & karung hasil panen dekat kotak jual
 {const gx=6.9,gz=-1.45;bx(gx,.25,gz,.9,.35,.55,'#9C6B42');D(G.cyl16,M.chain(M.T(gx-.45,.18,gz),M.RZ(Math.PI/2),M.S(.18,.06,.18)),'#3A3A3A');for(const q of [-.2,.2])bx(gx+.55,.2,gz+q,.6,.04,.04,'#7A5230');D(G.sphHi,M.chain(M.T(gx,.62,gz),M.S(.32,.16,.22)),'#E2C27A',NC)}}

function path(){const pv='#CFC6B6',ln='#B7AD9B';bx(24,0,5.25,16,.03,2.2,pv,NC);bx(43.9,0,2.55,28.6,.03,4.7,pv,NC);bx(PLAZA[0],0,PLAZA[1],7,.035,6,'#D8CDB8',NC);bx(27.6,0,1.6,1.4,.03,5,pv,NC);bx(24,0,18.8,2.4,.03,23,pv,NC);
 if(!LITE){for(let x=17;x<32;x+=.8)bx(x,.032,5.25,.03,.004,2.2,ln,NC);for(let x=30;x<58;x+=.8)bx(x,.032,2.55,.03,.004,4.7,ln,NC);for(let z=7.6;z<30;z+=.8)bx(24,.032,z,2.4,.004,.03,ln,NC);for(let x=33.6;x<40.5;x+=.75)bx(x,.037,PLAZA[1],.03,.004,6,ln,NC);for(let z=5.1;z<11;z+=.75)bx(PLAZA[0],.037,z,7,.004,.03,ln,NC)}}
const TREES=[[21.4,18,'#4CAF50'],[21.4,25,'#66BB6A'],[21.4,32,'#43A047'],[21.4,39,'#7CB342'],[21.4,46,'#4CAF50'],[21.4,53,'#66BB6A'],[21.4,60,'#43A047'],[-2,-5,'#4CAF50'],[14,-5,'#66BB6A'],[20,-4,'#43A047'],[24.2,-5.4,'#7CB342'],[46,-4,'#4CAF50'],[22,11,'#66BB6A'],[-2,13,'#43A047'],[18,13.5,'#4CAF50']];
JALANK.forEach((st,i)=>[32.2,38.6,45].forEach((x,k)=>TREES.push([x,st.z-4.4,['#4CAF50','#FF8FB1','#66BB6A','#FFB74D','#7CB342'][(i+k)%5]])));
function trees(){for(const [x,z,c0] of TREES){const c=daun(c0);D(G.cyl16,M.chain(M.T(x,0,z),M.S(.18,1.4,.18)),'#7A5230',{});D(G.sphHi,M.chain(M.T(x,1.9,z),M.S(1.0,.85,1.0)),c,{});D(G.sphHi,M.chain(M.T(x+.4,1.55,z+.2),M.S(.65,.55,.65)),c,{})}}
function plaza(t){const [x,z]=PLAZA;D(G.cyl16,M.chain(M.T(x,0,z),M.S(1.3,.35,1.3)),'#B8C2CC',{});D(G.cyl16,M.chain(M.T(x,.35,z),M.S(1.05,.05,1.05)),'#6FB7FF',{em:.3});D(G.cyl16,M.chain(M.T(x,.35,z),M.S(.15,.7,.15)),'#B8C2CC',{});
 for(const s of [-1,1]){bx(x+s*2.6,.38,z-1.6,1.5,.08,.45,'#A0662E');for(const q of [-.6,.6])bx(x+s*2.6+q,0,z-1.6,.08,.38,.4,'#5B3A1E')}}
const hiasOf=u=>u===ME.u?(S&&S.hias&&S.hias.pakai)||null:RHIAS[u]||null;
const warnaRumah=(u,h)=>{const [c,r]=u?hcol(u):h?hcol('kosong'+h.ci+'-'+h.j):['#E6DCCB','#9A8F80'],H=u?hiasOf(u):null;return [H&&H.cat||c,H&&H.atap||r,H&&H.pintu||'#7A4B22',H]};
function tamanGfx(id,px,pz,C){const now=performance.now(),mlm=hourNow()>=18||hourNow()<6;
 if(id==='bunga'){bx(px,0,pz,1.0,.12,.6,'#7A5A3A',NC);for(let k=0;k<7;k++)D(G.sph,M.chain(M.T(px-.38+(k%4)*.25,.2,pz-.13+(k>3?.26:0)+(k%2)*.04),M.S(.09,.09,.09)),['#FF5FA2','#FFD23F','#FFFFFF','#B388FF','#FF8A2A'][k%5],{cast:false})}
 else if(id==='pohon'){D(G.cyl16,M.chain(M.T(px,0,pz),M.S(.1,.9,.1)),'#7A5230',{});D(G.sphHi,M.chain(M.T(px,1.2,pz),M.S(.55,.5,.55)),daun('#4CAF50'),{});D(G.sphHi,M.chain(M.T(px+.2,1.0,pz+.1),M.S(.35,.3,.35)),'#66BB6A',{})}
 else if(id==='lampu'){bx(px,0,pz,.07,1.3,.07,'#2B2B30');bx(px,1.3,pz,.22,.06,.22,'#2B2B30');D(G.sph,M.chain(M.T(px,1.22,pz),M.S(.13,.13,.13)),'#FFE7A0',{em:mlm?1.5:.3,cast:false})}
 else if(id==='kolam'){D(G.cyl16,M.chain(M.T(px,0,pz),M.S(.6,.1,.45)),'#B8C2CC',{cast:false});D(G.cyl16,M.chain(M.T(px,.02,pz),M.S(.5,.1,.36)),'#5DADE2',{em:.25,cast:false});for(let k=0;k<2;k++){const a=now/900+k*3;D(G.sph,M.chain(M.T(px+Math.cos(a)*.25,.12,pz+Math.sin(a)*.17),M.S(.07,.03,.04)),'#FF8A2A',{cast:false})}}
 else if(id==='patung'){bx(px,0,pz,.5,.45,.5,'#D9D4CB');bx(px,.45,pz,.56,.06,.56,'#B8B2A7');D(G.sphHi,M.chain(M.T(px,.78,pz),M.S(.2,.28,.2)),C[2],{em:.15});D(G.sph,M.chain(M.T(px,1.12,pz),M.S(.12,.12,.12)),'#FFD23F',{em:.4})}
 else if(id==='bangku'){bx(px,.3,pz,.95,.07,.34,'#A0662E');bx(px,.34,pz-.17,.95,.32,.06,'#A0662E');for(const q of [-.4,.4])bx(px+q,0,pz,.06,.3,.3,'#5B3A1E')}
 else if(id==='kotaksurat'){bx(px,0,pz,.08,.7,.08,'#5B3A1E');bx(px,.7,pz,.34,.22,.24,'#FFD23F',{em:.3});bx(px+.18,.82,pz,.03,.16,.03,'#E53935')}
 else if(id==='ayunan'){for(const q of [-.45,.45]){bx(px+q,0,pz-.22,.06,1.25,.06,'#8E5A3B');bx(px+q,0,pz+.22,.06,1.25,.06,'#8E5A3B')}bx(px,1.22,pz,1.0,.07,.07,'#8E5A3B');const sw=Math.sin(now/700)*.12;for(const q of [-.18,.18])bx(px+q,.42,pz+sw,.02,.8,.02,'#5B3A1E');bx(px,.4,pz+sw,.46,.05,.22,'#E53935')}}
function pagarGfx(x,z,st){if(st==='none')return;const sisi=(f)=>{for(const q of [-1,1])f(x+q*3.15,z+1.9,.07,1.6,true);for(const q of [-1,1])f(x+q*1.9,z+2.68,2.4,.07,false)};
 if(!st||st==='putih'){sisi((px,pz,w,d,v)=>{bx(px,0,pz,v?.07:w,.42,v?d:.07,'#FFFFFF');bx(px,.32,pz,v?.1:w,.05,v?d:.1,'#F2E3C6',NC)});return}
 if(st==='kayu'){sisi((px,pz,w,d,v)=>{const L=v?d:w;for(let k=-L/2;k<=L/2+.01;k+=.4)bx(v?px:px+k,0,v?pz+k:pz,.08,.55,.08,'#8E5A3B');bx(px,.38,pz,v?.06:w,.06,v?d:.06,'#A0662E',NC)});return}
 if(st==='bambu'){sisi((px,pz,w,d,v)=>{const L=v?d:w;for(let k=-L/2;k<=L/2+.01;k+=.16)D(G.cyl16,M.chain(M.T(v?px:px+k,0,v?pz+k:pz),M.S(.05,.6,.05)),'#C9B458',{cast:false})});return}
 if(st==='semak'){sisi((px,pz,w,d,v)=>{bx(px,0,pz,v?.32:w,.55,v?d:.32,'#4E8F3A')});return}
 if(st==='bata'){sisi((px,pz,w,d,v)=>{bx(px,0,pz,v?.22:w,.5,v?d:.22,'#B5523B');bx(px,.5,pz,v?.28:w+.06,.07,v?d+.06:.28,'#D9C2A7',NC)});return}}
// 🏘️ ciri khas tiap kampung seni di samping gapura
function ciriKampung(k,gx,gz,S,c){const t=performance.now()/1000,dz=S?1.4:-1.4,z=gz+dz;
 for(const q of [-1,1]){const x=gx+q*3.6;
  if(k==='musik'){bx(x,0,z,.8,1.2,.6,'#2B2B30');for(const y of [.35,.85])D(G.cyl16,M.chain(M.T(x,y,z+(S?-.31:.31)),M.RX(Math.PI/2),M.S(.22,.04,.22)),'#55555C',{cast:false});D(G.box,M.chain(M.T(x,1.6+Math.sin(t*2+q)*.12,z),M.S(.5,.5,.03)),'#FFFFFF',{tex:sign(q<0?'🎵':'🎶','#E76F51','#FFFFFF'),em:.7,cast:false})}
  else if(k==='lukis'){for(const a of [-1,1])bx(x+a*.3,0,z,.06,1.5,.06,'#8E5A3B');bx(x,.6,z+.05,.95,.75,.04,'#FFFFFF');D(G.box,M.chain(M.T(x,.98,z+(S?-.08:.08)),M.S(.85,.65,.02)),'#FFFFFF',{tex:sign('🏞️','#BDE3FF'),em:.3,cast:false});for(const [o,w] of [[-.4,'#E53935'],[.4,'#2E86DE']])D(G.cyl16,M.chain(M.T(x+o,0,z+.5),M.S(.16,.22,.16)),w,{cast:false})}
  else if(k==='foto'){for(const a of [0,2.1,4.2])bx(x+Math.sin(a)*.25,0,z+Math.cos(a)*.25,.05,1.1,.05,'#2B2B30');bx(x,1.1,z,.5,.32,.28,'#2B2B30');D(G.cyl16,M.chain(M.T(x,1.26,z+(S?-.14:.14)),M.RX(Math.PI/2),M.S(.12,.22,.12)),'#55555C',{cast:false});bx(x+q*.9,0,z,.06,1.7,.06,'#2B2B30');D(G.sph,M.chain(M.T(x+q*.9,1.8,z),M.S(.2,.2,.2)),'#FFF6C4',{em:1,cast:false})}
  else if(k==='kriya'){D(G.cyl16,M.chain(M.T(x,0,z),M.S(.45,.75,.45)),'#C77B48',{});D(G.cyl16,M.chain(M.T(x,.75,z),M.S(.28,.25,.28)),'#B5683A',{});D(G.cyl16,M.chain(M.T(x+.7,0,z+.2),M.S(.25,.45,.25)),'#D9935F',{})}
  else if(k==='editor'){bx(x,0,z,.1,1.0,.1,'#2B2B30');bx(x,1.0,z,1.3,.8,.08,'#2B2B30');D(G.box,M.chain(M.T(x,1.4,z+(S?-.05:.05)),M.S(1.18,.68,.02)),'#FFFFFF',{tex:sign(['🎬 PLAY','▶ 00:15','✂️ CUT'][(Math.floor(t/2)+(q>0?1:0))%3],'#1E2A3A','#7FC8D8'),em:1,cast:false})}
  else if(k==='ilustrator'){for(const a of [-1,1])bx(x+a*.45,0,z,.06,1.3,.06,'#8E5A3B');bx(x,.5,z,1.1,.8,.06,'#FFFFFF');D(G.box,M.chain(M.T(x,.9,z+(S?-.04:.04)),M.S(1.0,.7,.02)),'#FFFFFF',{tex:sign('✏️ 🐱','#FFFFFF','#2B2B30'),em:.3,cast:false})}
  else{for(let i=0;i<3;i++){D(G.cyl16,M.chain(M.T(x+(i-1)*.5,0,z),M.S(.2,.3,.2)),'#C77B48',{cast:false});D(G.sph,M.chain(M.T(x+(i-1)*.5,.4,z),M.S(.2,.18,.2)),['#FF5FA2','#FFD23F','#B388FF'][i],{cast:false})}}}}
function rumahGfx(h,u,mine){const [c,r,pt,H]=warnaRumah(u,h);const x=h.x,z=h.z,C=RCL[h.ci];
  bx(x,0,z,2.6,1.6,2.2,c);roofAt(x,z,2.6,2.2,1.72,r);bx(x,0,z+1.11,.7,1.15,.06,pt);bx(x+.22,.55,z+1.15,.06,.06,.04,'#FFD23F',NC);
  for(const q of [-1,1]){bx(x+q*.85,.72,z+1.11,.45,.38,.05,'#BFE6FF',{em:.4});bx(x+q*.85,.66,z+1.12,.52,.05,.07,'#FFFFFF',NC);if(u)bx(x+q*.85,.54,z+1.2,.5,.12,.16,'#8E5A3B',NC)}
  bx(x,0,z+1.9,6.2,.025,1.6,'#86C065',NC);bx(x,0,z+1.9,.8,.035,1.6,'#E8D5A8',NC);
  const T=H&&H.taman&&H.taman.some(Boolean)?H.taman:null;
  if(T){const SL=[[x-2.15,z+1.95],[x+2.15,z+1.95],[x+1.05,z+1.6]];T.forEach((id,i)=>{if(id&&SL[i])tamanGfx(id,SL[i][0],SL[i][1],C)})}
  else{if(!LITE)for(let k=0;k<3;k++){bx(x+1.55+k*.5,0,z+1.95,.38,.05,1.1,'#7A5A3A',NC);for(let q=0;q<2;q++)D(G.sph,M.chain(M.T(x+1.55+k*.5,.17,z+1.7+q*.5),M.S(.13,.16,.13)),u?['#7FBF5A','#E53935','#FFB74D'][(k+q)%3]:'#9DBF7A',{cast:false})}
   for(let k=0;k<2;k++)D(G.sphHi,M.chain(M.T(x-1.75-k*.62,.2,z+1.5),M.S(.3,.26,.3)),C[2],{cast:false})}
  if(H&&H.galeri)H.galeri.forEach((k,i)=>{if(!k||!ITEM[k]||i>2)return;const tx=sign(ITEM[k].ic,'#FFF6E0');if(i<2){const fx=x+(i?.85:-.85);bx(fx,.5,z+1.13,.66,.66,.06,'#8E5A3B');D(G.box,M.chain(M.T(fx,.83,z+1.17),M.S(.56,.56,.02)),'#FFFFFF',{tex:tx,em:.45,cast:false})}else{const fx=x+1.8,fz=z+1.25;for(const a of [-1,1])bx(fx+a*.24,0,fz,.05,1.0,.05,'#8E5A3B');bx(fx,0,fz-.2,.05,.95,.05,'#8E5A3B');bx(fx,.45,fz+.03,.66,.62,.05,'#8E5A3B');D(G.box,M.chain(M.T(fx,.76,fz+.07),M.S(.56,.52,.02)),'#FFFFFF',{tex:tx,em:.45,cast:false})}});
  pagarGfx(x,z,H&&H.pagar);
  if(!(T&&T.includes('kotaksurat'))){bx(x-.9,0,z+2.55,.08,.65,.08,'#5B3A1E');bx(x-.9,.65,z+2.55,.28,.18,.2,u?'#E53935':'#9AA0A6')}
  if(!u){bx(x+1.1,0,z+2.5,.07,.9,.07,'#5B3A1E');D(G.box,M.chain(M.T(x+1.1,.8,z+2.54),M.S(1.0,.32,.03)),'#FFFFFF',{tex:sign('🏷️ TERSEDIA','#FFF3C4'),em:.5,cast:false})}
  if(mine)D(G.sph,M.chain(M.T(x,2.8,z),M.S(.18,.18,.18)),'#FFD23F',{em:1,cast:false})}
// 🌳 TAMAN KOTA: jalan setapak simetris, tugu Vilindo emas, pohon berjajar, taman bunga, bangku, lampu, taman bermain
function tamanKota(){const T=TAMAN,rf=OVR?140:60;if(Math.abs(cam.tx-T.cx)>rf+20||Math.abs(cam.tz-T.cz)>rf+20)return;const NC={cast:false},mlm=hourNow()>=18||hourNow()<6,t=performance.now()/1000,pv='#D8CDB8';
 bx(T.cx,.005,(T.z0+T.z1)/2,T.x1-T.x0,.01,T.z1-T.z0,'#84C462',NC);
 bx(T.cx,.02,(T.z0+T.z1)/2,2.6,.02,T.z1-T.z0,pv,NC);bx((T.x0+T.x1)/2,.02,2.55,T.x1-T.x0,.02,2.6,pv,NC);bx((T.x0+T.x1)/2,.02,T.cz,T.x1-T.x0-4,.02,2.2,pv,NC);
 D(G.cyl16,M.chain(M.T(T.cx,.021,T.cz),M.S(5,.02,5)),pv,NC);D(G.cyl16,M.chain(M.T(T.cx,.03,T.cz),M.S(3.6,.02,3.6)),'#6DB04F',NC);
 for(let k=0;k<12;k++){const a=k/12*Math.PI*2;D(G.sph,M.chain(M.T(T.cx+Math.cos(a)*3.2,.18,T.cz+Math.sin(a)*3.2),M.S(.25,.2,.25)),['#FF5FA2','#FFD23F','#FFFFFF','#B388FF'][k%4],{cast:false})}
 // tugu Vilindo emas
 bx(T.cx,0,T.cz,2.2,.5,2.2,'#D9D4CB');bx(T.cx,.5,T.cz,1.7,.6,1.7,'#C9C2B5');D(G.box,M.chain(M.T(T.cx,.8,T.cz+.86),M.S(1.4,.3,.02)),'#FFFFFF',{tex:sign('🦉 VILINDO · WALI KOTA','#FFF3C4','#5B3A1E'),em:.3,cast:false});
 if(typeof mascot==='function'){const o=D;mascot([T.cx,1.1,T.cz],Math.PI*0,t,{s:.75,look:[.05,.06],wave:Math.max(0,Math.sin(t*.7))})}
 // pohon berjajar rapi di 4 kotak taman
 for(let x=T.x0+2;x<=T.x1-2;x+=4)for(let z=T.z0+2;z<=T.z1-2;z+=4){if(Math.abs(x-T.cx)<3.5||Math.abs(z-2.55)<2.5||Math.abs(z-T.cz)<2.4||Math.hypot(x-T.cx,z-T.cz)<6.5)continue;if(x>78&&x<92&&z>14&&z<25)continue;if(Math.abs(x-MENARA.x)<4.8&&z>MENARA.z-3.4)continue;
  const c=daun(['#4CAF50','#66BB6A','#43A047','#7CB342'][(((x+z)/4|0)%4+4)%4]);D(G.cyl16,M.chain(M.T(x,0,z),M.S(.16,1.1,.16)),'#7A5230',{});D(G.sphHi,M.chain(M.T(x,1.7,z),M.S(.85,.8,.85)),c,{})}
 // bunga & bangku & lampu di sepanjang jalan setapak
 for(let z=T.z0+1.5;z<T.z1-1;z+=3){if(Math.abs(z-T.cz)<5.5)continue;for(const q of [-1,1]){bx(T.cx+q*1.75,0,z,.5,.14,1.6,'#7A5A3A',NC);for(let k=0;k<4;k++)D(G.sph,M.chain(M.T(T.cx+q*1.75,.2,z-.6+k*.4),M.S(.1,.1,.1)),['#FF5FA2','#FFD23F','#FF8A2A','#B388FF'][((k+(z|0))%4+4)%4],{cast:false})}}
 for(let z=T.z0+3;z<T.z1;z+=6){if(Math.abs(z-T.cz)<5)continue;for(const q of [-1,1]){bx(T.cx+q*2.4,0,z,.1,2.2,.1,'#2B2B30');D(G.sph,M.chain(M.T(T.cx+q*2.4,2.2,z),M.S(.16,.16,.16)),'#FFE7A0',{em:mlm?1.4:.2,cast:false});bx(T.cx+q*2.3,.3,z+1.5,.34,.06,1.1,'#A0662E');bx(T.cx+q*2.47,.36,z+1.5,.06,.32,1.1,'#A0662E')}}
 // taman bermain (pojok tenggara)
 bx(85,.012,19.5,10,.02,8,'#E9D9A8',NC);for(const q of [-.6,.6])bx(81+q,0,18,.08,1.6,.08,'#E53935');bx(81,1.6,18,1.4,.08,.08,'#E53935');for(const q of [-.3,.3]){const sw=Math.sin(t*1.6+q)*.3;D(G.box,M.chain(M.T(81+q,1.6,18),M.RX(sw),M.T(0,-.6,0),M.S(.02,1.2,.02)),'#555',NC);D(G.box,M.chain(M.T(81+q,1.6,18),M.RX(sw),M.T(0,-1.2,0),M.S(.3,.04,.2)),'#2E86DE',NC)}
 bx(87,0,18,1,1.2,1,'#FFD23F');D(G.box,M.chain(M.T(87,.6,19.3),M.RX(.7),M.S(.7,.06,1.9)),'#2E86DE');bx(85,0,22,2.4,.15,2.4,'#C9A66B');bx(85,.12,22,2.1,.05,2.1,'#F2E2B0',NC);
 D(G.box,M.chain(M.T(T.cx,1.0,T.z1-1.2),M.S(2.4,.45,.04)),'#FFFFFF',{tex:sign('🌳 TAMAN KOTA','#C7E9B0','#2B1D0E'),em:.4,cast:false});for(const q of [-1.3,1.3])bx(T.cx+q,0,T.z1-1.2,.08,1.25,.08,'#5B3A1E')}
// 🏆 LOMBA LAHAN MINGGUAN: poin = hasil panen + 5 per ❤️ pengunjung lahan. Senin 00.00 WIB reset, juara 1–3 dapet hadiah & masuk IG
let LOMBAQ=0,LOMBAT=0,LOMBA=null;const LOMBAP=[46.6,.6];
function lombaStep(dt){LOMBAT+=dt;if(LOMBAT<20)return;LOMBAT=0;if(LOMBAQ>0&&ME.tok&&!ME.guest){const n=Math.min(40,LOMBAQ);LOMBAQ-=n;api('mainLomba',{u:ME.u,tok:ME.tok,panen:n})}}
async function muatLomba(){try{const j=await api('mainLomba&u='+encodeURIComponent(ME.u||''));if(j&&j.ok)LOMBA=j}catch(e){}return LOMBA}
function lombaSisa(){const d=new Date(Date.now()+7*3600e3),hr=(7-((d.getUTCDay()+6)%7))*24-d.getUTCHours()-d.getUTCMinutes()/60;return hr>=24?Math.floor(hr/24)+' hari '+Math.floor(hr%24)+' jam':Math.floor(hr)+' jam '+Math.round((hr%1)*60)+' mnt'}
async function panelLomba(){panel('🏆 LOMBA LAHAN MINGGUAN','<div class="small">Memuat…</div>');const j=await muatLomba();if(!j)return panel('🏆 LOMBA LAHAN MINGGUAN','<div class="say">Gagal memuat. Coba lagi ya.</div>');const md=['🥇','🥈','🥉'];
 panel('🏆 LOMBA LAHAN MINGGUAN',`<div class="say"><b>Cara dapet poin:</b> tiap hasil panen = 1 poin, tiap ❤️ dari warga yang mampir ke lahan lo = 5 poin.<br>Juara 1–3 dapet 💰1.000 / 600 / 300 + gelar 🏆, dan lahannya masuk IG @viralindongid!<br><small>⏰ Selesai dalam ${lombaSisa()} (Senin 00.00 WIB)</small></div>
 ${j.klaim?`<button class="pri" id="lkKlaim">🏆 Ambil hadiah juara ${j.klaim} minggu lalu!</button>`:''}
 <div class="say">Poin lo: <b>${j.saya.p}</b>${j.saya.rank?' · peringkat #'+j.saya.rank:''}${LOMBAQ?' (+'+LOMBAQ+' lagi dikirim)':''}</div>
 ${j.top.length?j.top.map((o,i)=>`<div class="row"><div class="ic">${md[i]||'#'+(i+1)}</div><div class="tx">@${escH(o.u)}<small>${o.p} poin</small></div>${o.u!==ME.u?`<button data-lk="${escH(o.u)}">Kunjungi</button>`:''}</div>`).join(''):'<div class="small">Belum ada yang ikut minggu ini. Panen terus, lo bisa juara!</div>'}
 ${j.lalu.length?`<div class="mJudul">Juara minggu lalu</div>`+j.lalu.map((o,i)=>`<div class="small">${md[i]} @${escH(o.u)} · ${o.p} poin</div>`).join(''):''}
 <div class="small">💡 Ajak temen mampir ke lahan lo terus kasih ❤️. Lahan rapi & rame = makin banyak like.</div>`);
 document.querySelectorAll('[data-lk]').forEach(b=>b.onclick=()=>{closePanel();mainKeLahan(b.dataset.lk,null)});
 if($('lkKlaim'))$('lkKlaim').onclick=async()=>{$('lkKlaim').disabled=true;const r=await api('mainLombaKlaim',{u:ME.u,tok:ME.tok});if(r&&r.ok){S.money+=r.hadiah;S.gelarLomba=1;tambahXP(40);hud();save();sfx('juara');coinFly(r.hadiah);burst(P.x,1.6,P.z,['#FFD23F','#FF5FA2','#7FC8D8'],30,2,3.2,.08);toast('🏆 Juara '+r.juara+'! +💰'+r.hadiah);kabarin('lomba','juara '+r.juara);LOMBA=null;panelLomba()}else toast(r&&r.msg||'Gagal')}}

// 📡 MENARA SIARAN: rumah seri "KENAPA SIH?" (konten kedua @viralindongid). Daftar episode di /main/siaran.json
const MENARA={x:66,z:18.6,w:4.6,d:3.6},MENARADOOR=[66,21.1];let SIARAN=null;
function menaraGfx(){const T=MENARA;if(Math.abs(cam.tx-T.x)>80||Math.abs(cam.tz-T.z)>80)return;const NC={cast:false},t=performance.now()/1000,mlm=hourNow()>=18||hourNow()<6,x=T.x,z=T.z,fz=z+T.d/2;
 bx(x,.012,z+1.2,7.2,.02,7.4,'#D8CDB8',NC);bx(x,.015,fz+2.4,2,.02,3.4,'#D8CDB8',NC);
 bx(x,0,z,T.w,2.7,T.d,'#22314F');bx(x,2.7,z,T.w+.3,.25,T.d+.3,'#16213A');
 for(const q of [-1.45,1.45])bx(x+q,.9,fz+.02,.9,.9,.05,'#9FD8FF',{alpha:.7,em:mlm?.8:.2,cast:false});
 bx(x,0,fz+.03,1.1,1.8,.06,'#0F1626');bx(x,0,fz+.05,.9,1.65,.06,'#FFD23F',{em:mlm?.5:.15});
 D(G.box,M.chain(M.T(x,2.15,fz+.06),M.S(3.9,.55,.04)),'#FFFFFF',{tex:sign('📡 MENARA SIARAN','#16213A','#FFD23F'),em:.6,cast:false});
 const kd=Math.floor(t/3)%2;D(G.box,M.chain(M.T(x,1.2,fz+.4+1.7),M.S(1.7,.7,.04)),'#FFFFFF',{tex:sign(kd?'KENAPA SIH?':'SIARAN TIAP MINGGU','#0F1626',kd?'#FFD23F':'#7FE0FF'),em:.9,cast:false});for(const q of [-.75,.75])bx(x+q,0,fz+2.1,.07,.95,.07,'#2B2B30');
 // rangka menara merah-putih
 const y0=2.95,H=11,N=8;for(let k=0;k<N;k++){const a=y0+k*H/N,b=a+H/N,wa=1.25*(1-k/N*.78),wb=1.25*(1-(k+1)/N*.78),c=k%2?'#FFFFFF':'#E53935',wm=(wa+wb)/2;
  for(const sx of [-1,1])for(const sz of [-1,1])bx(x+sx*wm,a,z+sz*wm,.09,H/N,.09,c);
  for(const sz of [-1,1]){bx(x,b-.05,z+sz*wb,wb*2,.06,.06,c);bx(x+sz*wb,b-.05,z,.06,.06,wb*2,c)}}
 const top=y0+H;bx(x,top,z,.08,1.6,.08,'#B9B9C0');const kedip=Math.sin(t*3)>0;D(G.sph,M.chain(M.T(x,top+1.65,z),M.S(.18,.18,.18)),kedip?'#FF2D2D':'#7A1010',{em:kedip?2:.2,cast:false});
 D(G.sph,M.chain(M.T(x+.55,y0+H*.55,z+.5),M.RX(-.6),M.S(.55,.55,.14)),'#ECEFF1');bx(x+.55,y0+H*.55,z+.2,.05,.05,.35,'#888',NC);
 for(let i=0;i<3;i++){const p=(t*.45+i/3)%1,r=.4+p*4.2;D(G.cyl16,M.chain(M.T(x,top+1.3,z),M.S(r,.015,r)),'#7FE0FF',{alpha:.45*(1-p),em:1,cast:false})}}
async function muatSiaran(){try{const r=await fetch('/main/siaran.json?nc='+Date.now());SIARAN=await r.json()}catch(e){SIARAN=SIARAN||{ep:[]}}return SIARAN}
async function panelSiaran(){try{misiEv('siaran')}catch(e){}panel('📡 MENARA SIARAN','<div class="small">Nyetel frekuensi…</div>');const d=await muatSiaran();const ep=(d.ep||[]).slice().reverse();
 const ig=d.ig||'https://www.instagram.com/viralindongid/';
 const L=ep.map(e=>`<div class="row"><div class="ic">${e.status==='segera'?'⏳':'📺'}</div><div class="tx">#${e.no} ${escH(e.judul)}<small>${e.status==='segera'?'Segera tayang':'Tayang '+escH(e.tgl||'')}</small></div>${e.status==='segera'?'':`<button data-ep="${escH(e.url||ig)}">Tonton</button>`}</div>`).join('');
 panel('📡 MENARA SIARAN',`<div class="say"><b>🎙️ Penyiar:</b> Selamat datang di Menara Siaran! Di sini tempat seri <b>KENAPA SIH?</b>, cerita tentang hal-hal yang sering kamu rasain soal seni.</div>
 <div class="mJudul">Daftar siaran</div>${L||'<div class="small">Belum ada siaran.</div>'}<button class="pri" id="sKode">🎟️ Punya kode rahasia dari reel? Masukin di sini</button>
 <div class="small">💡 Punya pertanyaan "kenapa sih…" soal seni? Kirim lewat DM @viralindongid, siapa tahu jadi episode berikutnya!</div>`);
 $('pBody').querySelectorAll('[data-ep]').forEach(b=>b.onclick=()=>window.open(b.dataset.ep,'_blank'));$('sKode').onclick=()=>panelKode()}

// 🔔 PENGINGAT PANEN: notif HP/browser pas tanaman siap (selama browser masih jalan di latar)
let NOTIFT=null;
function kirimNotif(j,b){try{if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(r=>r.showNotification(j,{body:b,icon:'/main/ikon-192.png',badge:'/main/ikon-192.png',tag:'ks-panen'}));else new Notification(j,{body:b,icon:'/main/ikon-192.png'})}catch(e){}}
function jadwalIngat(){clearTimeout(NOTIFT);if(!S||ME.guest||!('Notification' in window)||Notification.permission!=='granted')return;let tm=Infinity;for(const T of S.tiles||[])if(T.c&&!T.c.ripe&&T.c.w&&CROP[T.c.k]){const t=T.c.w+tumbuhMs(T.c.k);if(t<tm)tm=t}
 if(!isFinite(tm))return;const ms=Math.max(5000,tm-Date.now());if(ms>864e5)return;NOTIFT=setTimeout(()=>{if(document.hidden)kirimNotif('🧺 Tanaman lo udah siap panen!','Balik ke Kota Seni, lahan lo nungguin 🌱')},ms)}
document.addEventListener('visibilitychange',()=>{if(document.hidden)jadwalIngat();else clearTimeout(NOTIFT)});
async function mintaIngat(){if(!('Notification' in window))return toast('Browser ini belum dukung pengingat. Coba pasang Kota Seni di layar HP dulu (Menu → Pasang di HP).');try{const p=await Notification.requestPermission();if(p==='granted'){S.ingat=1;save();toast('🔔 Sip! Nanti dikabarin pas tanaman siap panen.');if($('bIngat'))$('bIngat').remove()}else toast('Pengingat nggak diizinin. Bisa diubah di pengaturan browser.')}catch(e){}}
// 🎆 KEMBANG API: tiap malam 20.00–20.10 WIB di alun-alun + hadiah login hari ke-7
const KAWARNA=[['#FF4FA3','#FFD23F'],['#1EC8FF','#FFFFFF'],['#7CFF8A','#FFD23F'],['#FF8A2A','#FF4FA3'],['#B388FF','#7FE0FF']];
const KA=[];function ledak(x,y,z){if(KA.length>14)KA.shift();KA.push({x,y,z,t0:performance.now()/1000,c:KAWARNA[Math.floor(Math.random()*KAWARNA.length)],r:1.6+Math.random()*1.4,n:18+Math.floor(Math.random()*10)})}
function kembangApi(x,z,n){let i=0;const f=()=>{if(i++>=n)return;ledak(x+(Math.random()-.5)*6,5.2+Math.random()*2.4,z-1+(Math.random()-.5)*4);try{sfx('pop')}catch(e){}setTimeout(f,350+Math.random()*450)};f()}
function kembangGfx(){if(!KA.length)return;const t=performance.now()/1000;for(let i=KA.length-1;i>=0;i--){const k=KA[i],p=(t-k.t0)/1.5;if(p>=1){KA.splice(i,1);continue}if(p<0)continue;const e=1-Math.pow(1-p,3),R=k.r*e,s=.2*(1-p)+.04,dy=-p*p*1.2;
 for(let j=0;j<k.n;j++){const a=j/k.n*Math.PI*2,b=(j%3-1)*.5;D(G.sph,M.chain(M.T(k.x+Math.cos(a)*Math.cos(b)*R,k.y+Math.sin(b)*R*.8+dy,k.z+Math.sin(a)*Math.cos(b)*R),M.S(s,s,s)),k.c[j%2],{em:2.2,cast:false})}
 if(p<.15)D(G.sph,M.chain(M.T(k.x,k.y,k.z),M.S(.5*(1-p/.15)+.1,.5*(1-p/.15)+.1,.5*(1-p/.15)+.1)),'#FFFFFF',{em:3,cast:false})}}
let kaT=0,kaInfo='';function malamStep(dt){if(!S||S.tut<99)return;const h=hourNow(),tg=tglNyata();
 if(h>=19.9&&h<20&&kaInfo!==tg+'a'){kaInfo=tg+'a';toast('🎆 Kembang api mulai bentar lagi di alun-alun!')}
 if(h>=20&&h<20.17&&zonaNow()==='kota'&&!INSIDE&&!TOKO&&Math.hypot(P.x-PLAZA[0],P.z-PLAZA[1])<26){kaT-=dt;if(kaT<=0){kaT=.45+Math.random()*.6;const c=KAWARNA[Math.floor(Math.random()*KAWARNA.length)];ledak(PLAZA[0]+(Math.random()-.5)*10,6+Math.random()*2.6,PLAZA[1]-1+(Math.random()-.5)*6);try{if(Math.random()<.7)sfx('pop')}catch(e){}}
  if(kaInfo!==tg+'b'){kaInfo=tg+'b';toast('🎆 Kembang api malam Kota Seni! Kirim emote biar makin rame');try{misiEv('emote',0)}catch(e){}}}}
// 🏮 PASAR MALAM: lampion warna-warni di alun-alun tiap malam 18.00–23.00
function pasarMalamGfx(){try{kembangGfx()}catch(e){}const h=hourNow();if(!(h>=18&&h<23))return;if(Math.abs(cam.tx-PLAZA[0])>40||Math.abs(cam.tz-PLAZA[1])>40)return;const t=performance.now()/1000,NC={cast:false},C=['#FF4FA3','#FFD23F','#1EC8FF','#7CFF8A','#FF8A2A'];
 const tali=[[[33.6,5],[40.4,5]],[[33.6,11],[40.4,11]],[[33.6,5],[33.6,11]],[[40.4,5],[40.4,11]]];for(const [a,b] of tali){for(let k=0;k<=8;k++){const u=k/8,x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u,y=2.5-Math.sin(u*Math.PI)*.45;D(G.sph,M.chain(M.T(x,y,z),M.S(.13,.16,.13)),C[(k+Math.floor(t*2))%C.length],{em:1.4,cast:false})}}
 for(const [x,z] of [[33.6,5],[40.4,5],[33.6,11],[40.4,11]])bx(x,0,z,.08,2.6,.08,'#5B3A1E',NC)}
// ⏭️ LEWATI TUTORIAL (buat yang udah ngerti cara main)
function lewatiTut(){if(!S||S.tut>=99||S.tut<1)return;if(!confirm('Lewati tutorial bertani? Lo tetep dapet 💰150 + benih wortel.'))return;S.tut=99;S.tool=2;S.sel=null;S.money+=150;addInv('wortel_b',12);hud();save();try{delete localStorage.pergiOk;$('bPergi').classList.add('nyala')}catch(e){}
 say(['Oke, tutorialnya dilewatin! 💰150 + benih wortel udah masuk tas.','Ikutin kartu PANDUAN di kanan atas, aku temenin ke kota.'],'🦉 VILINDO',()=>{PNPC.tx=PRESSPOT[0];PNPC.tz=PRESSPOT[1];S.pDone=S.pDone||{};panduArah()})}
if($('bLewatTut'))$('bLewatTut').onclick=lewatiTut;

// 🌙 MALAM: jam 18.00 ke atas langit gelap, jendela & lampu nyala di lahan, rumah, kota
function nightF(h){return h>=18||h<5.4?1:h>=17.3?(h-17.3)/.7:h<6.2?(6.2-h)/.8:0}
const JENDELA=[[191,230,255],[159,216,255],[191,227,255]],HANGAT=hex('#FFD98A');
function lampuMalam(){const nf=nightF(hourNow());if(nf<=0)return;const glow=[],n0=DL.length;
 for(let i=0;i<n0;i++){const d=DL[i];if(!d.c||d.tex)continue;const r=d.c[0]*255,g=d.c[1]*255,b=d.c[2]*255;
  if(JENDELA.some(w=>Math.abs(w[0]-r)<3&&Math.abs(w[1]-g)<3&&Math.abs(w[2]-b)<3)){d.c=HANGAT;d.em=Math.max(d.em,.95*nf);continue}
  if(!INSIDE&&!TOKO&&(d.g===G.sph||d.g===G.sphHi)&&d.em>=1.2&&d.alpha>=1&&d.m&&d.m[13]>.9&&d.m[13]<6.5&&r>200&&g>170)glow.push(d)}
 if(INSIDE||TOKO)return;glow.sort((a,b)=>Math.hypot(a.m[12]-cam.tx,a.m[14]-cam.tz)-Math.hypot(b.m[12]-cam.tx,b.m[14]-cam.tz));
 for(const d of glow.slice(0,LITE?24:60)){const x=d.m[12],y=d.m[13],z=d.m[14],R=1.2+y*.35;
  D(G.cyl16,M.chain(M.T(x,.03,z),M.S(R,.01,R)),'#FFD58A',{em:1,alpha:.2*nf,cast:false});D(G.cyl16,M.chain(M.T(x,.032,z),M.S(R*.55,.01,R*.55)),'#FFE7B0',{em:1,alpha:.16*nf,cast:false});
  D(G.sph,M.chain(M.T(x,y,z),M.S(.42,.42,.42)),'#FFE7A0',{em:1,alpha:.14*nf,cast:false})}}
function lahanLampu(){const mlm=hourNow()>=18||hourNow()<5.6;for(const [x,z] of [[HOUSE.x-3,HOUSE.z+2.6],[HOUSE.x+3,HOUSE.z+2.6],[9.4,6],[9.4,16],[1.2,12]]){bx(x,0,z,.09,1.9,.09,'#2B2B30');bx(x,1.9,z,.26,.08,.26,'#2B2B30');D(G.sph,M.chain(M.T(x,1.78,z),M.S(.14,.14,.14)),'#FFE7A0',{em:mlm?1.5:.25,cast:false})}}

// 🔥 angka combo gede di tengah layar (ngamen & panggung)
function comboBesar(n,pf){let el=$('comboBesar');if(!n||n<3){if(el)el.remove();return}if(!el){el=document.createElement('div');el.id='comboBesar';document.body.appendChild(el)}
 el.innerHTML=`<b>${n}</b><small>${n>=20?'🔥🔥 GILA!':n>=10?'🔥 MANTAP!':'COMBO'}</small>`;el.className=pf?'pf':'';void el.offsetWidth;el.classList.add('pop')}
// 🐟 bayangan ikan muter di bawah pelampung + ikan loncat pas nyentak
function ikanGfx(t){if(!FISH)return;const NC={cast:false};
 if(FISH.ph==='tunggu'||FISH.ph==='lempar'){const a=t*1.3,r=1.1-Math.min(.7,FISH.t/Math.max(1,FISH.wait))*.8;const x=FISH.bx+Math.cos(a)*r,z=FISH.bz+Math.sin(a)*r;D(G.sph,M.chain(M.T(x,.02,z),M.RY(-a),M.S(.34,.01,.13)),'#1E3A4A',{alpha:.45,cast:false})}
 if(REEL&&REEL.sentak>0){const p=1-REEL.sentak/.45,y=Math.sin(p*Math.PI)*.9;if(y>.05){const c=ITEM[REEL.k]&&ITEM[REEL.k].sell>=100?'#FF8A2A':'#9AA7B4';D(G.sph,M.chain(M.T(FISH.bx,y,FISH.bz),M.RY(P.yaw),M.RX(-1.2+p*2.4),M.S(.13,.13,.32)),c,{em:.2,cast:false});D(G.box,M.chain(M.T(FISH.bx,y,FISH.bz),M.RY(P.yaw),M.RX(-1.2+p*2.4),M.T(0,0,-.32),M.S(.16,.02,.12)),c,NC)}}}

// 🎣 sudut pandang orang pertama pas mancing: avatar disembunyiin, yang keliatan joran + senar + pelampung
function fpvMancing(){return !!(FISH&&FISH.bx!=null&&zonaNow()==='kota'&&!INSIDE&&!TOKO&&!OVR)}
function joranGfx(t){if(!fpvMancing())return;const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw),rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw);const NC={cast:false};
 const tarik=REEL?(REEL.hold?.25:.05)+(REEL.sentak>0?.12:0):FISH.ph==='lempar'?-.4+Math.min(1,FISH.t/.7)*.4:0,gt=REEL?Math.sin(t*40)*.015*(REEL.hold?1:0):0;
 const h=[P.x+fx*.9+rx*.3,1.12,P.z+fz*.9+rz*.3],tip=[P.x+fx*(1.9-tarik)+rx*(.12+gt),1.95+tarik*1.4,P.z+fz*(1.9-tarik)+rz*(.12+gt)];
 const N=90;for(let i=0;i<=N;i++){const u=i/N,x=h[0]+(tip[0]-h[0])*u,y=h[1]+(tip[1]-h[1])*u-Math.sin(u*Math.PI)*(.06+tarik*.15),z=h[2]+(tip[2]-h[2])*u,s=.02-.013*u;D(G.sphHi,M.chain(M.T(x,y,z),M.S(s,s,s)),i<14?'#3A2A1E':'#C9A66B',{em:.25,cast:false})}
 D(G.cyl16,M.chain(M.T(h[0]+(tip[0]-h[0])*.08,h[1]+(tip[1]-h[1])*.08-.05,h[2]+(tip[2]-h[2])*.08),M.S(.07,.07,.07)),'#9AA0A6',{em:.2,cast:false});
 const b=[FISH.bx,FISH.ph==='gigit'?-.05:.06,FISH.bz],kend=REEL?.05:.45;for(let i=1;i<70;i++){const u=i/70,x=tip[0]+(b[0]-tip[0])*u,y=tip[1]+(b[1]-tip[1])*u-Math.sin(u*Math.PI)*kend,z=tip[2]+(b[2]-tip[2])*u;D(G.sph,M.chain(M.T(x,y,z),M.S(.007,.007,.007)),'#F5F5F5',{em:.9,cast:false})}}
function lombaGfx(){const [x,z]=LOMBAP;for(const q of [-.8,.8])bx(x+q,0,z-.1,.1,1.9,.1,'#5B3A1E');D(G.box,M.chain(M.T(x,1.55,z-.08),M.S(1.9,.75,.05)),'#FFFFFF',{tex:sign('🏆 LOMBA LAHAN','#FFD23F','#5B3A1E'),em:.5,cast:false});D(G.box,M.chain(M.T(x,.9,z-.08),M.S(1.7,.4,.04)),'#FFFFFF',{tex:sign('Juara dapet 💰1.000','#FFF6E0'),em:.4,cast:false})}
const escH=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// 🎸 STUDIO BAND: janji HARI 20 (Studio Band jadi, lantai 2 Sanggar Tari pas warga 800), HARI 21 (nama band dari voting)
const BANDROSTER=[['🥁 DRUM',['_williamwjya','2030moveindifferent','auzankhalifalhapis','myself.zenith','rayyandra477']],['🎸 BASS',['_muh.attal27','_inizell','damnyonnn','abhitah1234']],['🎸 GITAR',['rafz_x13','dilnadil88 (melodi)','aldoo_sfyann2112 (melodi)','ufairhh_9 (rhythm)']],['🎹 PIANO / KIBOR',['edenhilsonnnn','alftraaa_26','aripwasnotfound']],['🎤 VOKAL',['nafis_saja','dvnc.l_']],['🎻 BIOLA',['ramwasnotfound']],['🔔 TALEMPONG',['h.muhammadfiki']],['🪘 HADROH',['zaiig4nteng','2809_2404']],['🎭 TEATER',['saldiibeak']]];
const BANDCALON=[['NEON RUINS','auzankhalifalhapis'],['SWARA ANTARIKSA','ur_writtergirl'],['SYMPHONY OF NUSANTARA','arjuna.senaaa']];
let texBandNm=null,texRoster=null;const LANTAI2=800;
function bandNamaTex(){if(!texBandNm){const nm=WKOTA.band;texBandNm=texFromCanvas(papanTex(nm?[['BAND PERTAMA KOTA SENI',46,26,'#FFD23F'],[nm.toUpperCase(),112,44,'#FF7FC8']]:[['NAMA BAND: ???',52,34,'#FFD23F'],...BANDCALON.map((c,i)=>[(i+1)+'. '+c[0]+' · @'+c[1],96+i*30,18]),['Lagi voting di IG @viralindongid',196,18,'#BFD3FF']],512,220,'#1A1430'))}return texBandNm}
function studioBandGfx(){const B=STB,x=B.x,z=B.z,fz=z+B.d/2,t=performance.now()/1000,mlm=hourNow()>=18||hourNow()<6,NC={cast:false};if(!OVR&&(Math.abs(cam.tx-x)>60||Math.abs(cam.tz-z)>60))return;
 bx(49.3,.006,20.8,17,.01,12.8,'#D8CDB8',NC);for(let k=0;k<10;k++)bx(41.6+k*1.7,.012,20.8,.03,.004,12.8,'#BFB29C',NC);bx(49.3,.015,25.0,3,.01,2.2,'#D8CDB8',NC);
 // lantai 1: studio band (dinding gelap + panel peredam)
 bx(x,0,z,B.w,3.0,B.d,'#2E2440');for(let i=0;i<7;i++)for(let j=0;j<2;j++)bx(x-B.w/2+.7+i*1.1,.7+j*1.1,fz+.02,.9,.9,.04,(i+j)%2?'#4A3A66':'#3A2E52',NC);
 bx(x,3.0,z,B.w+.2,.2,B.d+.2,'#1E1830');bx(STBDOOR[0],0,fz+.03,1.5,2.2,.06,'#111');bx(STBDOOR[0],0,fz+.06,1.3,2.05,.03,'#FF4FA3',{em:.25,cast:false});
 D(G.box,M.chain(M.T(x,2.55,fz+.06),M.S(4.2,.6,.04)),'#FFFFFF',{tex:sign('🎸 STUDIO BAND','#1A1430','#FF7FC8'),em:1.2,cast:false});
 for(const q of [-1,1]){D(G.box,M.chain(M.T(x+q*2.9,1.5,fz+.06),M.S(1.4,1.9,.03)),'#FFFFFF',{tex:sign(q<0?'🥁':'🎹','#FFD23F'),em:.4,cast:false})}
 // papan nama band (hasil voting) di depan
 for(const q of [-.9,.9])bx(x+4.9+q,0,fz+1.2,.08,1.7,.08,'#3A3A42');D(G.box,M.chain(M.T(x+4.9,1.75,fz+1.22),M.S(2.2,.95,.05)),'#FFFFFF',{tex:bandNamaTex(),em:.8,cast:false});
 // lantai 2: sanggar tari (kebangun pas warga 800)
 const tot=wargaTot(),jadi=tot>=LANTAI2;if(jadi){bx(x,3.2,z,B.w-.4,2.4,B.d-.4,'#F7C6D9');for(let i=0;i<5;i++)bx(x-B.w/2+1.2+i*1.4,4.0,fz-.17,.9,1.0,.04,'#FFF3C4',{em:mlm?1:.4,cast:false});roofAt(x,z,B.w-.2,B.d-.2,5.6,'#B5523B');D(G.box,M.chain(M.T(x,5.25,fz-.15),M.S(3.4,.5,.04)),'#FFFFFF',{tex:sign('💃 SANGGAR TARI','#FFE3EE','#B5523B'),em:.6,cast:false});
  for(let i=0;i<3;i++){const a=t*2+i*2;D(G.sph,M.chain(M.T(x-1.4+i*1.4,4.3+Math.abs(Math.sin(a))*.08,fz-.25),M.S(.12,.3,.05)),'#2A1E3A',{alpha:.6,cast:false})}}
 else{for(const q of [-1,1])for(const r of [-1,1])bx(x+q*(B.w/2-.3),3.2,z+r*(B.d/2-.3),.12,2.6,.12,'#C9A66B');for(const q of [-1,1])bx(x,5.7,z+q*(B.d/2-.3),B.w-.4,.12,.12,'#C9A66B');for(const q of [-1,1])bx(x+q*(B.w/2-.3),5.7,z,.12,.12,B.d-.4,'#C9A66B');for(let k=0;k<3;k++)D(G.box,M.chain(M.T(x-B.w/2+1.5+k*2.5,4.4,fz-.3),M.RZ(.7),M.S(.06,2.8,.06)),'#C9A66B',{cast:false});
  const f=Math.min(1,tot/LANTAI2);D(G.box,M.chain(M.T(x,4.5,fz-.2),M.S(5.4,1.1,.04)),'#FFFFFF',{tex:sign('LANTAI 2: SANGGAR TARI · '+tot+'/'+LANTAI2,'#FFE3EE','#B5523B'),em:.6,cast:false});bx(x-2.6+f*2.6,3.7,fz-.24,f*5.2,.18,.03,'#FF4FA3',{em:.8,cast:false})}
 // amp & lampu sorot depan, warga nongkrong
 for(const q of [-1,1]){bx(x+q*3.4,0,fz+.9,.7,.9,.5,'#1A1A1E');D(G.cyl16,M.chain(M.T(x+q*3.4,.45,fz+1.16),M.RX(Math.PI/2),M.S(.22,.02,.22)),'#4A4A52',NC)}
 for(let k=0;k<4;k++){const lx=[41.6,43.6,54.4,56.4][k];bx(lx,0,25.8,.1,2.4,.1,'#2B2B30');D(G.sph,M.chain(M.T(lx,2.45,25.8),M.S(.15,.15,.15)),'#FFE7A0',{em:mlm?1.4:.2,cast:false});if(k%2==0)bx(lx+1,.3,25.6,1.1,.06,.36,'#A0662E')}
 // ✨ neon pinggir fasad (pink-biru kayak konten Neon Ruins)
 {const nc=(Math.floor(t*1.5)%2)?'#FF4FA3':'#1EC8FF',ne=mlm?1.6:.6;bx(x,2.98,fz+.05,B.w,.07,.05,nc,{em:ne,cast:false});for(const q of [-1,1])bx(x+q*(B.w/2-.03),0,fz+.05,.07,3,.05,q<0?'#FF4FA3':'#1EC8FF',{em:ne,cast:false});
  D(G.box,M.chain(M.T(x-2.9,.25,fz+.07),M.S(1.3,.32,.02)),'#FFFFFF',{tex:sign('GETARAN: AMAN ✅','#123524','#7CFF8A'),em:.8,cast:false})}
 tokoMusik(42.9,20.4,t,mlm);kafeBand(55.6,20.4,t,mlm);antreanBand(t);}
// 🎸 tetangga Studio Band: toko alat musik & kafe anak band
function tokoMusik(x,z,t,mlm){const NC={cast:false},w=3.4,d=4,fz=z+d/2;bx(x,0,z,w,2.6,d,'#E9E1D0');bx(x,2.6,z,w+.2,.18,d+.2,'#3A2E52');
 bx(x,.5,fz+.02,w-.5,1.6,.04,'#BFE3FF',{alpha:.55,em:mlm?.6:.1,cast:false});bx(x,0,fz+.02,w-.3,.5,.05,'#3A2E52',NC);
 for(let i=0;i<3;i++){const gx=x-.9+i*.9;gitarBadan(M.chain(M.T(gx,.55,fz-.25),M.S(1.1,1.1,1.1)),i===1?'bass':'gitar')}
 for(let k=0;k<6;k++)bx(x-w/2+.28+k*.57,2.2,fz+.3,.57,.08,.6,k%2?'#FFFFFF':'#7E57C2',NC);
 D(G.box,M.chain(M.T(x,2.35,fz+.62),M.S(2.8,.45,.04)),'#FFFFFF',{tex:sign('🎸 TOKO MUSIK','#2A1E3A','#FFD23F'),em:.7,cast:false})}
function kafeBand(x,z,t,mlm){const NC={cast:false},w=3.6,d=4,fz=z+d/2;bx(x,0,z,w,2.6,d,'#5B3A2E');bx(x,2.6,z,w+.2,.18,d+.2,'#2B1D0E');
 bx(x+.6,.4,fz+.02,1.8,1.5,.04,'#FFE7A0',{alpha:.6,em:mlm?1:.25,cast:false});bx(x-1.1,0,fz+.03,.9,2.1,.05,'#2B1D0E',NC);
 D(G.box,M.chain(M.T(x,2.3,fz+.06),M.S(3.0,.5,.04)),'#FFFFFF',{tex:sign('☕ KAFE NADA','#FFE3EE','#B5523B'),em:.7,cast:false});
 for(let i=0;i<8;i++)D(G.sph,M.chain(M.T(x-w/2+.25+i*.45,2.05+Math.sin(i)*.05,fz+.35),M.S(.06,.06,.06)),['#FF4FA3','#FFD23F','#1EC8FF'][i%3],{em:mlm?1.5:.3,cast:false});
 for(const q of [-1,1]){const tx=x+q*1.1,tz=fz+1.3;D(G.cyl16,M.chain(M.T(tx,.7,tz),M.S(.35,.04,.35)),'#FFFFFF');bx(tx,0,tz,.05,.7,.05,'#333',NC);bx(tx,0,tz,.03,1.9,.03,'#555',NC);D(G.cone8,M.chain(M.T(tx,1.6,tz),M.S(.85,.4,.85)),q<0?'#FF7FC8':'#1EC8FF',NC);for(const r of [-1,1])D(G.cyl16,M.chain(M.T(tx+r*.5,.42,tz),M.S(.16,.04,.16)),'#2B1D0E')}}
// antrean pelamar band di depan pintu (dari komen IG)
const ANTRE=['arjuna.senaaa','ufairhh_9','aldoo_sfyann2112','aripwasnotfound','ramwasnotfound','zaiig4nteng'];
function antreanBand(t){if(Math.hypot(P.x-STBDOOR[0],P.z-STBDOOR[1])>16&&!OVR)return;ANTRE.forEach((u,i)=>{const [px,pz]=antreP(i);person({u,tas:null,aks:0,ph:i*1.3},px,pz,Math.PI/2+.25,t,false,{ges:i===0?'lambai':Math.sin(t*.7+i)>.7?'semangat':'diam',ga:t,ex:'senyum',hold:i===1||i===2?'gitar':null})})}
const antreP=i=>[47.9-i*.62,24.7+Math.sin(i*1.7)*.08];function antreTag(){ANTRE.forEach((u,i)=>{const [px,pz]=antreP(i),dk=Math.hypot(P.x-px,P.z-pz);tag('antre'+i,i===0?'🎟️ Antre daftar band · @'+u:'@'+u,!INSIDE&&!TOKO&&zonaNow()==='kota'&&(i===0?dk<6:dk<1.4)?[px,1.6,pz]:null,'oth')})}
// 🎸 alat band versi lebih real: drum set, gitar & bass di stand, keyboard di stand X, talempong, mic stand, ampli & PA
const GITW={gitar:['#B3261E','#F2C14E'],bass:['#1E3A8C','#9FC4FF']};
function gitarStand(x,z,k,t,adaOrang){const NC={cast:false};
 // stand A-frame
 for(const q of [-1,1])D(G.box,M.chain(M.T(x+q*.12,0,z+.08),M.RZ(-q*.12),M.S(.025,.42,.025)),'#222',NC);D(G.box,M.chain(M.T(x,0,z-.12),M.RX(.25),M.S(.025,.62,.025)),'#222',NC);bx(x,.3,z+.06,.32,.03,.08,'#222',NC);
 if(adaOrang)return;gitarBadan(M.chain(M.T(x,.33,z+.02),M.RX(-.12)),k)}
function gitarBadan(B,k){const [c,pg]=GITW[k]||GITW.gitar,L=k==='bass'?1.25:1,NC={cast:false};
 D(G.sphHi,M.chain(B,M.T(0,.2,0),M.S(.21,.2,.05)),c);D(G.sphHi,M.chain(B,M.T(0,.41,0),M.S(.16,.14,.05)),c);
 D(G.sph,M.chain(B,M.T(.05,.24,.035),M.S(.1,.12,.02)),pg,NC);for(const y of [.16,.3])D(G.box,M.chain(B,M.T(0,y,.045),M.S(.12,.025,.015)),'#DDD',NC);
 D(G.box,M.chain(B,M.T(0,.07,.045),M.S(.1,.03,.015)),'#111',NC);
 D(G.box,M.chain(B,M.T(0,.48,.0),M.S(.055,.62*L,.03)),'#5A3A1E');D(G.box,M.chain(B,M.T(0,.5,.017),M.S(.05,.6*L,.005)),'#2A1A0E',NC);
 for(let i=0;i<5;i++)D(G.box,M.chain(B,M.T(0,.6+i*.1*L,.021),M.S(.05,.006,.004)),'#C9C9C9',NC);
 D(G.box,M.chain(B,M.T(0,.48+.62*L,0),M.RX(-.15),M.S(.08,.16,.025)),'#111');
 for(const s of k==='bass'?[-.012,.012]:[-.018,-.006,.006,.018])D(G.box,M.chain(B,M.T(s,.12,.024),M.S(.003,.4+.62*L,.003)),'#EEE',NC)}
function drumSet(x,cz,t,pk,hit,pi){const NC={cast:false},y0=.12,hi=k=>pk==='drum'&&pi===k?hit:0;
 bx(x,0,cz-.05,2.3,y0,1.25,'#2B2B30');bx(x,y0,cz-.05,2.2,.01,1.15,'#5A1E2E',NC);
 const kk=hi(0)*.03;D(G.cyl16,M.chain(M.T(x,y0+.32,cz-.45),M.RX(Math.PI/2),M.S(.33+kk,.5,.33+kk)),'#8E1B24');
 for(const zz of [cz-.46,cz+.05])D(G.cyl16,M.chain(M.T(x,y0+.32,zz),M.RX(Math.PI/2),M.S(.345,.03,.345)),'#D9D9DE',NC);
 D(G.cyl16,M.chain(M.T(x,y0+.32,cz+.055),M.RX(Math.PI/2),M.S(.3,.01,.3)),'#F4F1E8',NC);
 D(G.box,M.chain(M.T(x,y0+.24,cz+.07),M.S(.42,.16,.01)),'#FFFFFF',{tex:sign(WKOTA.band||'KOTA SENI','#F4F1E8','#8E1B24'),cast:false});
 for(const q of [-1,1])bx(x+q*.22,0,cz+.06,.03,y0+.08,.1,'#BBB',NC);
 const drum=(dx,y,dz,r,h,tilt,k)=>{const b=hi(k)*.025;D(G.cyl16,M.chain(M.T(x+dx,y,dz),M.RX(tilt),M.S(r,h,r)),'#8E1B24');D(G.cyl16,M.chain(M.T(x+dx,y+h-.005-b,dz),M.RX(tilt),M.S(r*.98,.012,r*.98)),'#F7F3E8',NC);D(G.cyl16,M.chain(M.T(x+dx,y+h-.02,dz),M.RX(tilt),M.S(r*1.03,.02,r*1.03)),'#D9D9DE',NC)};
 drum(-.19,y0+.68,cz-.32,.15,.16,-.25,3);drum(.19,y0+.68,cz-.32,.16,.17,-.25,3);
 for(const q of [-1,1])bx(x+q*.19,y0+.62,cz-.38,.02,.1,.02,'#BBB',NC);
 drum(.62,0,cz-.55,.22,.5,0,3);for(const a of [0,2.1,4.2])bx(x+.62+Math.cos(a)*.2,0,cz-.55+Math.sin(a)*.2,.015,.25,.015,'#BBB',NC);
 bx(x-.5,0,cz-.6,.02,.5,.02,'#BBB',NC);for(const a of [0,2.1,4.2])D(G.box,M.chain(M.T(x-.5,0,cz-.6),M.RY(a),M.RZ(.6),M.S(.015,.3,.015)),'#BBB',NC);
 D(G.cyl16,M.chain(M.T(x-.5,.5+hi(1)*-.015,cz-.6),M.S(.18,.13,.18)),'#D9D9DE');D(G.cyl16,M.chain(M.T(x-.5,.625-hi(1)*.015,cz-.6),M.S(.175,.012,.175)),'#F7F3E8',NC);
 const cym=(dx,dz,h,r,k,w)=>{bx(x+dx,0,dz,.02,h,.02,'#BBB',NC);for(const a of [0,2.1,4.2])D(G.box,M.chain(M.T(x+dx,0,dz),M.RY(a),M.RZ(.55),M.S(.015,.32,.015)),'#BBB',NC);const wb=hi(k)*Math.sin(t*40)*.25;D(G.cyl16,M.chain(M.T(x+dx,h,dz),M.RX(.18+wb),M.RZ(w+wb*.5),M.S(r,.008,r)),'#D4AF37');D(G.sph,M.chain(M.T(x+dx,h+.01,dz),M.S(.025,.02,.025)),'#D4AF37',NC)};
 const hh=hi(2)*.05;bx(x-.82,0,cz-.7,.02,.92,.02,'#BBB',NC);D(G.cyl16,M.chain(M.T(x-.82,.86,cz-.7),M.S(.17,.008,.17)),'#D4AF37');D(G.cyl16,M.chain(M.T(x-.82,.92-hh,cz-.7),M.S(.17,.008,.17)),'#D4AF37');
 cym(-.6,cz-.05,1.25,.25,4,.2);cym(.78,cz-.15,1.12,.29,5,-.2);
 // kursi drummer
 bx(x,0,cz-.8,.04,.46,.04,'#333',NC);D(G.cyl16,M.chain(M.T(x,.46,cz-.8),M.S(.19,.07,.19)),'#141414')}
function keyboardSet(x,z,t,pk,hit,pi){const NC={cast:false};
 for(const q of [-1,1])D(G.box,M.chain(M.T(x,0,z),M.RZ(q*.75),M.T(0,0,0),M.S(.04,1.05,.04)),'#222',NC);bx(x,.68,z,.04,.04,.4,'#333',NC);
 bx(x,.74,z,1.45,.09,.38,'#151515');bx(x,.83,z-.12,1.4,.05,.12,'#1C1C1C');D(G.box,M.chain(M.T(x+.35,.88,z-.12),M.S(.22,.035,.01)),'#4FD1C5',{em:1,cast:false});
 for(let i=0;i<3;i++)D(G.cyl8,M.chain(M.T(x-.5+i*.1,.88,z-.12),M.S(.025,.02,.025)),'#888',NC);
 const N=24,kw=1.36/N,ak=pk==='piano'?Math.round(pi/7*(N-1)):-1;for(let i=0;i<N;i++){const p=i===ak?hit*.012:0;bx(x-.68+kw*(i+.5),.83-p,z+.07,kw*.9,.025,.22,'#FAFAFA',NC)}
 for(let i=0;i<N-1;i++){const m=i%7;if(m===2||m===6)continue;bx(x-.68+kw*(i+1),.855,z+.02,kw*.55,.025,.13,'#111',NC)}
 bx(x,0,z-.75,.5,.45,.3,'#2A1E14')}
function talempongSet(x,z,t,pk,hit,pi){const NC={cast:false};bx(x,0,z,1.2,.55,.55,'#7A4B22');bx(x,.55,z,1.24,.04,.59,'#5C3618');for(const q of [-1,1])bx(x+q*.58,0,z,.06,.6,.6,'#5C3618');
 for(let r=0;r<2;r++)bx(x,.6,z-.12+r*.24,1.1,.012,.012,'#C9A66B',NC);
 for(let i=0;i<5;i++){const px=x-.44+i*.22,pz=z+(i%2?.12:-.12),h=pk==='talempong'&&pi===i?hit:0;D(G.cyl16,M.chain(M.T(px,.6-h*.02,pz),M.S(.095,.05,.095)),'#B8902A',{em:h*.5});D(G.sph,M.chain(M.T(px,.65-h*.02,pz),M.S(.04,.035,.04)),'#E0B84A',{em:h*.8});}
 for(const q of [-1,1])D(G.box,M.chain(M.T(x+.12*q,.62,z+.3),M.RZ(q*.4),M.S(.015,.3,.015)),'#D9B36A',NC)}
function micSet(x,z,t){const NC={cast:false};for(const a of [0,2.1,4.2])D(G.box,M.chain(M.T(x,.03,z),M.RY(a),M.RZ(1.35),M.S(.02,.28,.02)),'#222',NC);bx(x,0,z,.03,1.38,.03,'#333',NC);
 D(G.box,M.chain(M.T(x,1.38,z),M.RX(.9),M.S(.02,.3,.02)),'#333',NC);D(G.cyl8,M.chain(M.T(x,1.56,z+.2),M.RX(1.2),M.S(.022,.12,.022)),'#111');D(G.sph,M.chain(M.T(x,1.6,z+.31),M.S(.045,.05,.045)),'#B9B9C0');
 // monitor lantai
 D(G.box,M.chain(M.T(x,0,z+.75),M.RX(-.5),M.S(.55,.3,.28)),'#1A1A1E');D(G.box,M.chain(M.T(x,.12,z+.84),M.RX(-.5),M.S(.42,.18,.01)),'#3A3A42',NC)}
function ampli(x,z,w,h,c,sp){const NC={cast:false};bx(x,0,z,w,h,.42,c||'#1A1A1E');bx(x,h-.06,z+.212,w*.96,.05,.01,'#C9A227',NC);bx(x,.06,z+.212,w*.9,h-.18,.01,'#2E2E34',NC);
 for(let i=0;i<sp;i++){const n=Math.sqrt(sp)|0||1,cx=x-w/4+(i%2)*w/2*(sp>1?1:0),cy=(sp>2?(i<2?h*.68:h*.3):h*.48);D(G.cyl16,M.chain(M.T(sp>1?cx:x,cy,z+.22),M.RX(Math.PI/2),M.S(Math.min(w,h)*.2,.01,Math.min(w,h)*.2)),'#111',NC);D(G.sph,M.chain(M.T(sp>1?cx:x,cy,z+.225),M.S(.04,.04,.01)),'#555',NC)}}
function alatBand(I,t,pk,hit,X,Z,Dd){const pi=JAM?JAM.pi:-1,ada=k=>pk===k||[...OTH.values()].some(r=>r.rm==='band'&&r.jk===k);
 drumSet(I.drum[0],I.drum[1],t,pk,hit,pi);
 {const [x,z]=I.bass;ampli(x+.15,z-.95,.75,1.25,'#141418',4);gitarStand(x,z,'bass',t,ada('bass')||(pk!=='bass'&&Math.hypot(P.x-x,P.z-(z-.7))>=.9))}
 {const [x,z]=I.gitar;ampli(x+.1,z-.85,.62,.62,'#3A2418',1);gitarStand(x+.35,z,'gitar',t,ada('gitar'))}
 keyboardSet(I.piano[0],I.piano[1],t,pk,hit,pi);talempongSet(I.talempong[0],I.talempong[1],t,pk,hit,pi);micSet(I.mic[0],I.mic[1],t);
 for(const q of [-1,1]){const x=X+q*4.9,z=Z-Dd/2+.9;bx(x,0,z,.05,.9,.05,'#333');for(const a of [0,2.1,4.2])D(G.box,M.chain(M.T(x,0,z),M.RY(a),M.RZ(.6),M.S(.02,.5,.02)),'#333',{cast:false});D(G.box,M.chain(M.T(x,.9,z),M.RY(-q*.35),M.S(.62,1.0,.5)),'#141418');D(G.cyl16,M.chain(M.T(x-q*.09,1.55,z+.22),M.RY(-q*.35),M.RX(Math.PI/2),M.S(.2+hit*.02,.01,.2+hit*.02)),'#2E2E34',{cast:false})}
 // panel peredam busa di dinding belakang + meter getaran (biar kota nggak gempa)
 for(let i=0;i<12;i++)for(let j=0;j<3;j++){const px=X-5.1+i*.93,py=.5+j*.75,pz=Z-Dd/2+.09;bx(px,py,pz,.86,.68,.05,(i+j)%2?'#2A2238':'#352B48',{cast:false});for(let q=0;q<2;q++)D(G.box,M.chain(M.T(px,py+.17+q*.34,pz+.04),M.RX(Math.PI/4),M.S(.8,.12,.12)),'#3E3354',{cast:false})}
 {const gv=Math.min(1,hit*1.4);D(G.box,M.chain(M.T(X+4.2,2.45,Z-Dd/2+.12),M.S(1.6,.5,.03)),'#FFFFFF',{tex:sign(gv>.75?'GETARAN: GOYANG!':'GETARAN: AMAN','#123524','#7CFF8A'),em:.8,cast:false});bx(X+4.2-.75+gv*.75,2.1,Z-Dd/2+.12,Math.max(.05,gv*1.5),.12,.03,gv>.75?'#FFB020':'#2ECC71',{em:1,cast:false})}
 // lampu LED belakang ikut ketukan
 for(let i=0;i<14;i++){const c=['#FF4FA3','#1EC8FF','#FFD23F','#7CFF8A'][(i+(JAM?JAM.n:0))%4];D(G.sph,M.chain(M.T(X-5+i*.77,2.85,Z-Dd/2+.12),M.S(.07,.07,.04)),c,{em:.5+hit*2.2,cast:false})}}
// instrumen di dalam studio: dx,dz relatif ruangan, w,d buat nabrak
const JAMG=()=>JAM&&(JAM.k==='gitar'||JAM.k==='bass');const PDZ=k=>k==='drum'?.8:k==='mic'?.35:.7;const BANDINS=[{k:'drum',nm:'🥁 Drum',dx:0,dz:-1.4,w:1.6,d:1.1},{k:'bass',nm:'🎸 Bass',dx:-3.2,dz:-1.2,w:.8,d:.7},{k:'gitar',nm:'🎸 Gitar',dx:-3.2,dz:1.0,w:.8,d:.7},{k:'piano',nm:'🎹 Piano',dx:3.2,dz:-1.2,w:1.6,d:.7},{k:'talempong',nm:'🔔 Talempong',dx:3.2,dz:1.0,w:1.2,d:.6},{k:'mic',nm:'🎤 Mic',dx:1.3,dz:1.3,w:.3,d:.3}];
function bandDeket(){const R=TROOM.band;let b=null,bd=1.5;for(const i of BANDINS){const d=Math.hypot(P.x-(R.x+i.dx),P.z-(R.z+i.dz-PDZ(i.k)));if(d<bd){bd=d;b=i}}return b}
function hintBand(){const R=TROOM.band;if(near(tPintu(R),1.1))return '🚪 Keluar';if(Math.hypot(P.x-R.x,P.z-(R.z-R.d/2+1.9))<1.3&&!bandDeket())return '📋 Personel band';const b=bandDeket();return b?b.nm.split(' ')[0]+' Main '+b.nm.split(' ').slice(1).join(' ').toLowerCase():''}
function aksiBand(){const R=TROOM.band;if(near(tPintu(R),1.1))return pindah(keluarToko,'🌐 Kota','Keluar…');const b=bandDeket();if(b)return jamBuka(b);if(Math.hypot(P.x-R.x,P.z-(R.z-R.d/2+1.9))<1.3)return panelRoster();toast('Deketin alat musik buat dimainin')}
function panelRoster(){panel('🎸 BAND PERTAMA KOTA SENI',`<div class="say"><b>Nama band:</b> ${WKOTA.band?escH(WKOTA.band):'??? (lagi voting di IG: '+BANDCALON.map((c,i)=>(i+1)+'. '+c[0]).join(' · ')+')'}</div>`+BANDROSTER.map(([r,L])=>`<div class="row"><div class="tx">${r}<small>${L.map(u=>'@'+escH(u)).join(' · ')}</small></div></div>`).join('')+`<div class="small">Mau masuk band? Komen alat yang lo mainin di IG @viralindongid 🎶</div>`)}
function bandRoom(t){const R=TROOM.band,X=R.x,Z=R.z,W=R.w,Dd=R.d,NC={cast:false};if(JAM){cam.yaw+=(Math.sin(t*.22)*.38-cam.yaw)*.05;cam.pitch+=(.28-cam.pitch)*.05;cam.dist+=((TOUCH?6.4:5.6)-cam.dist)*.05;const h=Math.max(0,1-(t-JAM.hitT)*4);D(G.cone8,M.chain(M.T(P.x,0,P.z),M.S(.95,3.1,.95)),'#FFF2C4',{em:.8+h,alpha:.13+h*.1,cast:false});D(G.cyl16,M.chain(M.T(P.x,.05,P.z),M.S(.9,.005,.9)),'#FFF2C4',{em:.6+h,alpha:.35,cast:false})}D(G.box,M.chain(M.T(X,-.6,Z),M.S(60,.5,60)),'#120E1C',NC);
 bx(X,0,Z,W,.04,Dd,'#3A2E4A',NC);for(let i=-5;i<=5;i++)bx(X+i*1,.045,Z,.02,.004,Dd,'#2A2236',NC);bx(X,.045,Z-.4,7.6,.01,4.6,'#5B2E4A',NC);
 bx(X,0,Z-Dd/2-.05,W+.2,3,.1,'#2A2236');bx(X-W/2-.05,0,Z,.1,3,Dd+.2,'#2A2236');bx(X+W/2+.05,0,Z,.1,3,Dd+.2,'#2A2236');bx(X-W/4-.6,0,Z+Dd/2+.05,W/2-1.2,.4,.1,'#2A2236');bx(X+W/4+.6,0,Z+Dd/2+.05,W/2-1.2,.4,.1,'#2A2236');
 for(let i=0;i<10;i++)for(let j=0;j<3;j++)bx(X-W/2+.6+i*1.05,.6+j*.8,Z-Dd/2+.01,.85,.65,.06,(i+j)%2?'#4A3A66':'#3A2E52',NC);
 for(const q of [-1,1])for(let j=0;j<3;j++)for(let i=0;i<6;i++)bx(X+q*(W/2-.01),.6+j*.8,Z-Dd/2+.8+i*1.1,.06,.65,.9,(i+j)%2?'#4A3A66':'#3A2E52',NC);
 D(G.box,M.chain(M.T(X,2.55,Z-Dd/2+.08),M.S(4.4,.55,.04)),'#FFFFFF',{tex:sign('🎸 STUDIO BAND','#1A1430','#FF7FC8'),em:1.1,cast:false});
 D(G.box,M.chain(M.T(X,1.55,Z-Dd/2+.1),M.S(3.6,1.55,.04)),'#FFFFFF',{tex:bandNamaTex(),em:.7,cast:false});
 if(!texRoster)texRoster=texFromCanvas(papanTex([['PERSONEL',36,28,'#FFD23F'],...BANDROSTER.map(([r,L],i)=>[r+'  '+L.length+' orang',76+i*34,20])],400,400,'#1A1430'));D(G.box,M.chain(M.T(X-W/2+.08,1.5,Z+.6),M.RY(Math.PI/2),M.S(2.0,2.0,.04)),'#FFFFFF',{tex:texRoster,em:.5,cast:false});
 const lamp=k=>{const a=Math.sin(t*1.3+k)*.4;D(G.cyl16,M.chain(M.T(X-3+k*2,2.9,Z-1),M.RX(a),M.RZ(Math.PI),M.S(.6,2.9,.6)),['#FF4FA3','#1EC8FF','#FFD23F','#7CFF8A'][k],{em:.6,alpha:.1,cast:false})};for(let k=0;k<4;k++)lamp(k);
 const I=Object.fromEntries(BANDINS.map(b=>[b.k,[X+b.dx,Z+b.dz]])),pk=JAM&&JAM.k,hit=JAM?Math.max(0,1-(t-JAM.hitT)*6):0;
 alatBand(I,t,pk,hit,X,Z,Dd);
 for(const r of OTH.values())if(r.rm==='band'&&Math.abs(r.x-X)<W/2+1&&Math.abs(r.z-Z)<Dd/2+1){try{person(r,r.x,r.z,r.yaw,t,r.mv,{ex:'senyum',ges:r.g&&(Date.now()-SKEW-(r.gt||0))<1500?r.g:'diam',ga:(Date.now()-SKEW-(r.gt||0))/1000,hold:r.jk==='gitar'||r.jk==='bass'?'gitar':null});r.drawT=t}catch(e){}}
 jamBareng();
 // personel nongkrong (pemain asli dari IG)
 const P2=[['_williamwjya','drum',I.drum[0],I.drum[1]-.8,'semangat'],['damnyonnn','bass',I.bass[0],I.bass[1]-.7,'gitar'],['edenhilsonnnn','piano',I.piano[0],I.piano[1]-.7,'diam']];for(const [u,k,px,pz,g] of P2){if(pk===k||Math.hypot(P.x-px,P.z-pz)<.9)continue;const ga=g==='diam'?'kibor':g;person({u,tas:null,aks:0,ph:u.length,__gc:k==='bass'?'#1E3A8C':null},px,pz,0,t,false,{ges:ga==='kibor'?'semangat':g,ga:t,hold:g==='gitar'?'gitar':null,ex:'senyum'})}}
// 🎶 jam session: ketuk pad buat mainin alat (suara asli dibikin pakai synth)
let JAM=null,JAMQ=[],JAMT0=0;const JAMPAD={drum:[['KICK','#E53935'],['SNARE','#F5F5F5'],['HI-HAT','#C9B458'],['TOM','#1E5A8C'],['CRASH','#FFD23F'],['CLAP','#FF8FB1']],bass:[['E',41.2],['A',55],['D',73.4],['G',98],['C',65.4],['F',87.3]],gitar:[['C',261.6],['G',196],['Am',220],['F',174.6],['D',293.7],['Em',164.8]],piano:[['DO',261.6],['RE',293.7],['MI',329.6],['FA',349.2],['SOL',392],['LA',440],['SI',493.9],['DO²',523.3]],talempong:[['1',523.3],['2',587.3],['3',659.3],['5',784],['6',880]],mic:[['LA',440],['LA!',523.3],['YEAH',659.3],['HUU',330],['WOO',784]]};
// 🎸 petikan senar asli (Karplus-Strong) + piano berlapis, di-cache per nada
const PETIK={};function petikBuf(f,dur,br){const k=f.toFixed(1)+':'+br;if(PETIK[k])return PETIK[k];const sr=AC.sampleRate,n=Math.floor(sr*dur),b=AC.createBuffer(1,n,sr),d=b.getChannelData(0),N=Math.max(2,Math.round(sr/f)),ring=new Float32Array(N);for(let i=0;i<N;i++)ring[i]=Math.random()*2-1;let p=0,prev=0;const dec=br==='bass'?.996:.9985;for(let i=0;i<n;i++){const a=ring[p],nx=ring[(p+1)%N],v=dec*(a+nx)*.5;ring[p]=br==='bass'?v*.7+prev*.3:v;prev=v;d[i]=a;p=(p+1)%N}let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));if(m>0)for(let i=0;i<n;i++)d[i]/=m;return PETIK[k]=b}
function petik(f,t0,g,dur,br){const s=AC.createBufferSource(),a=AC.createGain(),fl=AC.createBiquadFilter();s.buffer=petikBuf(f,dur,br);fl.type='lowpass';fl.frequency.value=br==='bass'?900:3800;a.gain.setValueAtTime(g,t0);a.gain.exponentialRampToValueAtTime(.0001,t0+dur);s.connect(fl);fl.connect(a);a.connect(SFXG);s.start(t0);s.stop(t0+dur+.05)}
function pianoNada(f,t0,v){[[1,.16],[2,.06],[3,.025],[4,.012]].forEach(([h,g])=>tone('sine',f*h,t0,1.6/h+.3,g*v));tone('triangle',f,t0,.08,.05*v)}
function jamBunyi(k,i,vol){if(!AC||MUTE)return;const t0=AC.currentTime,p=JAMPAD[k][i];if(!p)return;const v=vol||1,tn=(a,b,c,d,g,e,f)=>tone(a,b,c,d,g*v,e,f),nz=(a,b,g,c,d,e)=>noise(a,b,g*v,c,d,e);try{if(k==='drum'){if(i===0)tn('sine',90,t0,.25,.5,null,40);else if(i===1)nz(t0,.15,.25,'bandpass',1800,.8);else if(i===2)nz(t0,.05,.12,'highpass',7000,1);else if(i===3)tn('sine',140,t0,.3,.35,null,80);else if(i===4)nz(t0,.6,.18,'highpass',4000,.6);else nz(t0,.12,.22,'bandpass',1200,1.2)}
 else if(k==='bass'){petik(p[1],t0,.55*v,1.6,'bass');tn('sine',p[1],t0,.5,.1)}else if(k==='gitar'){const f=p[1],ch=p[0].includes('m')?[.5,.75,1,1.189,1.498,2]:[.5,.75,1,1.26,1.498,2];ch.forEach((m,j)=>petik(f*m,t0+j*.018,.16*v,1.8,'gitar'))}else if(k==='piano')pianoNada(p[1],t0,v);else if(k==='talempong'){tn('sine',p[1],t0,1.1,.12);tn('sine',p[1]*2.76,t0,.4,.04)}else tn('square',p[1],t0,.25,.06)}catch(e){}}
function jamBuka(b){const R=TROOM.band;JAM={k:b.k,n:0,hitT:0,pi:-1,cam:{y:cam.yaw,p:cam.pitch,d:cam.dist}};P.x=R.x+b.dx;P.z=R.z+b.dz-PDZ(b.k);P.yaw=0;P.vx=P.vz=0;PR.__gc=b.k==='bass'?'#1E3A8C':'#B3261E';const el=document.createElement('div');el.id='jamUI';el.innerHTML=`<div class="jTop"><b>${b.nm}</b><small>Ketuk padnya buat main. Bikin lagu sendiri!</small><button id="jAjak">📣 Ajak</button><button id="jX">✕</button></div><div class="jPad">${JAMPAD[b.k].map((p,i)=>`<button data-i="${i}" style="--c:${typeof p[1]==='string'?p[1]:['#FF4FA3','#FFD23F','#1EC8FF','#7CFF8A','#B388FF','#FF8A2A','#4FD1C5','#F5F5F5'][i%8]}">${p[0]}</button>`).join('')}</div>`;document.body.appendChild(el);UI.busy=true;$('ctl').classList.add('hide');
 el.querySelectorAll('[data-i]').forEach(x=>x.addEventListener('pointerdown',e=>{e.preventDefault();const i=+x.dataset.i;jamBunyi(b.k,i);JAM.pi=i;burst(P.x+(Math.random()-.5)*.6,1.9,P.z,['#FF4FA3','#FFD23F','#1EC8FF','#7CFF8A'],3,.7,1.6,.05);if(!JAMQ.length)JAMT0=Date.now();JAMQ.push([i,Date.now()]);JAM.n++;JAM.hitT=performance.now()/1000;gesMe(b.k==='gitar'||b.k==='bass'?'gitar':b.k==='mic'?'tunjuk':'semangat',.4);x.classList.add('on');setTimeout(()=>x.classList.remove('on'),110);if(JAM.n===30&&S.jamHari!==tglNyata()){S.jamHari=tglNyata();S.money+=30;tambahXP(8);hud();toast('🎶 Jam session seru! +💰30 +8 XP');save()}}));$('jX').onclick=jamTutup;$('jAjak').onclick=ajakJam}
let jbLast='';function jamBareng(){const L=[...OTH.values()].filter(r=>r.rm==='band');const ins=k=>{const b=BANDINS.find(q=>q.k===k);return b?b.nm:'nonton'};
 const h=L.length?'🎶 Lagi di studio: '+['@'+ME.u+(JAM?' ('+ins(JAM.k)+')':'')].concat(L.map(r=>'@'+r.u+(r.jk?' ('+ins(r.jk)+')':''))).join(' · '):'';let el=$('jamBar');if(!el){el=document.createElement('div');el.id='jamBar';el.className='hide';document.body.appendChild(el)}if(h!==jbLast){jbLast=h;el.textContent=h;el.classList.toggle('hide',!h)}}
function ajakJam(){if(!ME.tok)return toast('Masuk pakai akun dulu biar bisa ngajak warga');if(S.ajakJamT&&Date.now()-S.ajakJamT<5*60000)return toast('Udah ngajak barusan. Tunggu bentar ya');S.ajakJamT=Date.now();api('mainChat',{u:ME.u,tok:ME.tok,m:'🎸 Lagi jam di STUDIO BAND (belakang Panggung Festival). Ayo main bareng!'});toast('📣 Ajakan dikirim ke chat kota!');sfx('pop')}
function jamTutup(){const jb=$('jamBar');if(jb&&TOKO!=='band')jb.classList.add('hide');if(!JAM)return;if(JAM.cam){cam.yaw=JAM.cam.y;cam.pitch=JAM.cam.p;cam.dist=JAM.cam.d}JAM=null;const el=$('jamUI');if(el)el.remove();UI.busy=false;$('ctl').classList.remove('hide');P.gesT=0}
// 📋 PEMBELI HARIAN: tiap hari ada warga yang butuh barang. Kirim sesuai pesanan = bayaran lebih gede dari kotak jual
const ORDERP=[13.8,15.4];const ORDERNAMA=['Bu Siti','Pak Joko','Mbak Rina','Koh Ahong','Bang Udin','Teh Euis','Mas Bayu','Uni Nur','Opung Tigor','Bli Made'];
function orderBahan(){const m=tgl(S.day).m,L=Object.keys(CROP).filter(k=>MUSIMC[k]&&MUSIMC[k].includes(m)&&ITEM[k]);if(S.kandang&&ITEM.telur)L.push('telur');if(S.pancing&&ITEM.ikanmas)L.push('ikanmas');for(const k of ['jamur','bunga','buah'])if(ITEM[k])L.push(k);return L}
function orderBaru(R0,i){const L=orderBahan(),n=1+(R0()<.45?1:0)+(i>=3&&R0()<.4?1:0),it={};for(let j=0;j<n;j++){const k=L[Math.floor(R0()*L.length)];const cepat=(TUMBUH[k]||60)<=120;it[k]=(it[k]||0)+(cepat?2+Math.floor(R0()*4):1+Math.floor(R0()*2))}
 const nilai=Object.entries(it).reduce((a,[k,q])=>a+q*(ITEM[k]?ITEM[k].sell:5),0);const nm=WARGA.length&&R0()<.5?'@'+WARGA[Math.floor(R0()*WARGA.length)]:ORDERNAMA[Math.floor(R0()*ORDERNAMA.length)];return {id:i,nm,it,uang:Math.round(nilai*1.7+15),xp:8+n*4,ok:0}}
function orderHari(){const d=tglNyata();if(!S.order||S.order.tgl!==d){const R0=rngDari('order'+d+ME.u);S.order={tgl:d,L:[0,1,2].map(i=>orderBaru(R0,i)),n:3,next:0}}const O=S.order;if(O.next&&Date.now()>=O.next&&pembeliBuka()&&O.n<9&&O.L.filter(x=>!x.ok).length<3){const R0=rngDari('order'+d+ME.u+O.n);O.L.push(orderBaru(R0,O.n));O.n++;O.next=O.n<9?Date.now()+40*60000:0}return O}
// 🧺 pembeli cuma dateng siang (06.00–18.00), malam pulang
const pembeliBuka=()=>{const h=hourNow();return h>=6&&h<18};
const orderBisa=o=>Object.entries(o.it).every(([k,q])=>(S.inv[k]||0)>=q);
function panelOrder(){if(!pembeliBuka())return say(['Udah malem, para pembeli udah pada pulang 🌙','Besok jam 06.00 mereka dateng lagi. Siapin hasil panen lo ya!'],'📋 PAPAN PEMBELI');const O=orderHari(),aktif=O.L.filter(x=>!x.ok);
 panel('📋 PEMBELI HARI INI',`<div class="small">Warga butuh barang ini. Kirim pas jumlahnya, bayarannya lebih gede dari kotak jual!</div>`+(aktif.length?aktif.map(o=>`<div class="row ord"><div class="ic">🧺</div><div class="tx"><b>${escH(o.nm)}</b><small>${Object.entries(o.it).map(([k,q])=>{const pk=S.inv[k]||0;return `<span class="${pk>=q?'cuk':'krg'}">${ITEM[k].ic} ${ITEM[k].nm} ${Math.min(pk,q)}/${q}</span>`}).join(' ')}</small><small>💰${o.uang} · +${o.xp} XP</small></div><button data-o="${o.id}" ${orderBisa(o)?'':'disabled'}>Kirim</button></div>`).join(''):'<div class="say">Semua pesanan udah beres! 🎉</div>')+(O.next&&O.n<6?`<div class="small">⏰ Pembeli berikutnya dateng jam ${jamStr(Math.max(0,O.next-Date.now()))}</div>`:O.n>=6?'<div class="small">Besok ada pembeli baru lagi.</div>':''));
 document.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=O.L.find(x=>x.id==b.dataset.o);if(!o||o.ok||!orderBisa(o))return;for(const [k,q] of Object.entries(o.it)){S.inv[k]-=q;if(!S.inv[k])delete S.inv[k]}o.ok=1;S.money+=o.uang;tambahXP(o.xp);misiEv('order');if(!O.next&&O.n<6)O.next=Date.now()+45*60000;hud();sfx('koin');coinFly(o.uang);gesMe('hore',1.2);save();toast('🧺 '+o.nm+' seneng! +💰'+o.uang);panelOrder()})}
function orderGfx(t){const [x,z]=ORDERP,NC={cast:false};bx(x+1.3,.014,z+.5,4.6,.01,2.6,'#E3D6BC',NC);bx(x-2.2,.014,z+.4,2.6,.01,1.0,'#E3D6BC',NC);for(const q of [-.55,.55])bx(x+q,0,z,.08,1.35,.08,'#5B3A1E');bx(x,.75,z,1.3,.75,.06,'#A0703F');D(G.box,M.chain(M.T(x,1.3,z+.04),M.S(1.25,.24,.02)),'#FFFFFF',{tex:sign('📋 PEMBELI','#FFE8A3'),em:.5,cast:false});
 if(VISIT)return;if(!pembeliBuka()){D(G.box,M.chain(M.T(x,.95,z+.05),M.S(1.1,.2,.02)),'#FFFFFF',{tex:sign('🌙 BUKA 06.00','#2B1D0E','#FFD23F'),em:.7,cast:false});return}const O=orderHari(),ak=O.L.filter(o=>!o.ok);for(let i=0;i<Math.min(3,ak.length);i++)bx(x-.38+i*.38,.82,z+.04,.3,.36,.01,['#FFF6E0','#E3F2FD','#FCE4EC'][i],NC);
 for(let i=0;i<3;i++){const o=ak[i],px=x+1.1+i*.75,pz=z+.55+i*.25;if(o){person({u:o.nm.replace('@',''),tas:null,aks:2,ph:o.id*1.7},px,pz,Math.atan2(P.x-px,P.z-pz)*.6-.5,t,false,{ges:i===0&&Math.sin(t*.8)>.6?'lambai':'diam',ga:t,ex:'senyum'});tag('ordN'+i,(i===0?'🧺 ':'')+o.nm,zonaNow()==='rumah'&&!INSIDE&&!UI.busy&&Math.hypot(P.x-px,P.z-pz)<6?[px,1.6,pz]:null,'oth')}else tag('ordN'+i,'',null)}
 if(ak.length){const bisa=ak.some(orderBisa);tag('orderT',bisa?'🧺 Ada pesanan yang bisa lo kirim!':'',bisa&&zonaNow()==='rumah'&&!INSIDE&&Math.hypot(P.x-x,P.z-z)<10?[x,2.2,z]:null,'panenT')}else tag('orderT','',null)}
const ORDERALASAN=['buat masak di rumah','buat jualan di pasar','buat acara keluarga','buat hajatan tetangga','buat dagangan warung','buat bekal anak sekolah'];
function ngobrolPembeli(){if(!pembeliBuka())return panelOrder();const O=orderHari(),ak=O.L.filter(o=>!o.ok);if(!ak.length)return panelOrder();const o=ak[0],brg=Object.entries(o.it).map(([k,q])=>q+' '+ITEM[k].ic+' '+ITEM[k].nm).join(' sama '),bisa=orderBisa(o);
 const L=['Halo! Gue '+o.nm+'. Gue lagi butuh '+brg+', '+ORDERALASAN[o.id%ORDERALASAN.length]+'.',bisa?'Wah, lo udah punya semua! Gue bayar 💰'+o.uang+', lebih mahal dari kotak jual. Kirim sekarang ya?':'Barangnya belum cukup ya? Tanem dulu aja, gue tungguin hari ini. Bayarannya 💰'+o.uang+'!'];
 if(ak.length>1)L.push('Di belakang gue masih ada '+(ak.length-1)+' orang lagi yang mau pesen juga.');
 say(L,'🧺 '+o.nm.toUpperCase(),()=>panelOrder())}
// 🌲 kebun hias rapi buat ngisi lahan kosong di sela-sela kota
function kebunHias(x0,x1,z0,z1,sd){if(!OVR&&(cam.tx<x0-50||cam.tx>x1+50||cam.tz<z0-50||cam.tz>z1+50))return;const NC={cast:false},cx=(x0+x1)/2,g=1.4;bx(cx,.004,(z0+z1)/2,x1-x0,.008,z1-z0,'#7DBF5C',NC);
 for(const z of [z0+.3,z1-.3]){bx((x0+cx-g)/2,0,z,cx-g-x0,.45,.5,'#4E8F3A');bx((cx+g+x1)/2,0,z,x1-cx-g,.45,.5,'#4E8F3A')}for(const x of [x0+.3,x1-.3])bx(x,0,(z0+z1)/2,.5,.45,z1-z0,'#4E8F3A');bx(cx,.012,(z0+z1)/2,2.2,.02,z1-z0,'#D8CDB8',NC);
 let i=0;for(let x=x0+2;x<=x1-1.8;x+=3.4)for(let z=z0+2;z<=z1-1.8;z+=3.4){if(Math.abs(x-cx)<1.8)continue;if(sd===3&&Math.abs(x-ORDERP[0]-.6)<3.2&&Math.abs(z-ORDERP[1]-.4)<2.6)continue;i++;const c=['#4CAF50','#66BB6A','#43A047','#FF8FB1','#7CB342'][(i+sd)%5];D(G.cyl16,M.chain(M.T(x,0,z),M.S(.15,1.0,.15)),'#7A5230',{});D(G.sphHi,M.chain(M.T(x,1.55,z),M.S(.8,.75,.8)),daun(c),{});
  if(!LITE&&i%2)for(let k=0;k<3;k++)D(G.sph,M.chain(M.T(x+1.7,.12,z-.5+k*.5),M.S(.12,.12,.12)),['#FF5FA2','#FFD23F','#FFFFFF'][(k+i)%3],NC)}}
function haltePapan(x,z,nm,ar){ar=ar||1;const b=z-ar*.55;// x,z = titik berdiri
 bx(x,0,b,3.4,.06,1.7,'#B8C2CC',NC);for(const q of [-1.5,1.5])bx(x+q,0,b-ar*.6,.1,2.35,.1,'#2B2B30');bx(x,0,b-ar*.66,3.1,1.6,.05,'#CFE8F7',{em:.25});
 bx(x,2.32,b-ar*.15,3.6,.1,1.5,'#2E86DE');bx(x,2.42,b-ar*.15,3.6,.06,1.3,'#FFFFFF');bx(x,.42,b-ar*.38,2.4,.08,.42,'#A0662E');for(const q of [-1,1])bx(x+q*1.05,0,b-ar*.38,.08,.42,.36,'#5B3A1E');
 bx(x+1.95,0,z,.1,2.5,.1,'#2B2B30');D(G.box,M.chain(M.T(x+1.95,2.25,z),M.RY(ar>0?0:Math.PI),M.S(.7,.7,.04)),'#FFFFFF',{tex:sign('🚌','#2E86DE','#FFFFFF'),em:.6,cast:false});
 D(G.box,M.chain(M.T(x,1.95,b-ar*.6),M.RY(ar>0?0:Math.PI),M.S(2.6,.42,.04)),'#FFFFFF',{tex:sign('HALTE '+nm,'#FFFFFF','#2E86DE'),em:.5,cast:false});
 bx(x,0,z,1.4,.045,1.0,'#FFD23F',{em:.12+Math.sin(performance.now()/300)*.06,cast:false})}
function wargaHouses(){const now=performance.now(),rg=OVR?60:LITE?18:26,rf=OVR?140:LITE?40:60;
 // papan kompleks + halte kota
 {const [gx,gz]=GERBANGK;for(const q of [-1,1])bx(gx+q*1.3,0,gz+.6,.25,2.8,.25,'#5B3A1E');bx(gx,2.7,gz+.6,3,.3,.3,'#5B3A1E');D(G.box,M.chain(M.T(gx,2.1,gz+.78),M.S(2.5,.55,.04)),'#FFFFFF',{tex:sign('↓ KE KOMPLEKS','#FFD23F'),em:.55,cast:false});
  bx(gx,0,gz-.4,1.6,.04,1.6,'#E9C46A',{em:.15+Math.sin(now/300)*.08,cast:false})}
 haltePapan(HALTEK[0],HALTEK[1],'KOTA',1);tamanKota();petaMasuk();studioBandGfx();lombaGfx();menaraGfx();
 // tanah + Jalan Raya Seni
 if(cam.tz>8||cam.tx>58||OVR){const jl=JREND-20,jc=(JREND+20)/2,mlm=hourNow()>=18||hourNow()<6;bx(165,-.07,20,380,.05,460,'#8BC46A',NC);
  bx(jc,0,JRZ,jl,.03,3.2,'#55595F',NC);for(const q of [-1,1]){bx(jc,0,JRZ+q*2.25,jl,.06,1.3,'#CFCAC0',NC);bx(jc,0,JRZ+q*1.62,jl,.09,.06,'#9A968E',NC);bx(jc,0,JRZ+q*1.38,jl,.035,.07,'#F5F5F5',NC)}
  for(let x=22;x<JREND;x+=2.4)if(Math.abs(x-cam.tx)<rf)bx(x,0,JRZ,1.2,.036,.09,'#F5F5F5',NC);
  for(const zx of [24,...RCL.map((c,i)=>gerbangCl(i)[0])])if(Math.abs(zx-cam.tx)<rf)for(let k=0;k<6;k++)bx(zx,0,JRZ-1.1+k*.44,2.2,.037,.22,'#F5F5F5',NC);
  for(let x=30;x<JREND;x+=9)if(Math.abs(x-cam.tx)<rf)for(const q of [-1,1]){const zz=JRZ+q*2.5;if(((x-30)/9)%2){D(G.cyl16,M.chain(M.T(x,0,zz),M.S(.14,1.2,.14)),'#7A5230',{});D(G.sphHi,M.chain(M.T(x,1.75,zz),M.S(.75,.7,.75)),['#4CAF50','#66BB6A','#43A047'][(x/9|0)%3],{})}else{bx(x,0,zz,.12,2.6,.12,'#3A3A3A');bx(x,2.6,zz-q*.3,.08,.08,.7,'#3A3A3A');D(G.sph,M.chain(M.T(x,2.5,zz-q*.6),M.S(.18,.12,.18)),'#FFE7A0',{em:mlm?1.4:.2,cast:false})}}
  if(Math.abs(JREND-cam.tx)<rf){D(G.cyl16,M.chain(M.T(JREND+2.5,.0,JRZ),M.S(4.2,.03,4.2)),'#55595F',NC);D(G.cyl16,M.chain(M.T(JREND+2.5,0,JRZ),M.S(1.6,.25,1.6)),'#CFCAC0');D(G.cyl16,M.chain(M.T(JREND+2.5,.25,JRZ),M.S(1.45,.05,1.45)),'#6DB04F',NC);D(G.cyl16,M.chain(M.T(JREND+2.5,0,JRZ),M.S(.2,1.6,.2)),'#7A5230',{});D(G.sphHi,M.chain(M.T(JREND+2.5,2.2,JRZ),M.S(1.1,1.0,1.1)),'#43A047',{})}
  D(G.box,M.chain(M.T(21.4,2.1,JRZ-1.9),M.S(3.2,.5,.04)),'#FFFFFF',{tex:sign('JALAN RAYA SENI ➜','#FFD23F'),em:.5,cast:false});bx(21.4,0,JRZ-1.95,.1,1.9,.1,'#5B3A1E')}
 for(let ci=0;ci<RCL.length;ci++){const b=dBox(ci);if(cam.tx<b[0]-rf||cam.tx>b[1]+rf||cam.tz<b[2]-rf||cam.tz>b[3]+rf)continue;
  const C=RCL[ci],ox=DOX(ci),cl=C[0],S=DSD(ci)==='S';const dk=distrikDi(cam.tx,cam.tz)===ci||Math.abs(cam.tz-JRZ)<rf;if(dk&&(!RMH[cl]||Date.now()-(RT[cl]||0)>30000))muatRumah(cl);
  const zl=RSZc(ci,RBAR-1);bx(ox+2.5,0,(S?(27.4+zl+.8):(zl-2.6+30.6))/2,3.8,.03,Math.abs(zl-JRZ)+3,'#5E6268',NC);for(const q of [-1,1])bx(ox+2.5+q*1.95,0,(S?(27.4+zl+.8):(zl-2.6+30.6))/2,.12,.07,Math.abs(zl-JRZ)+3,'#CFCAC0',NC);
  // gapura cluster
  {const [gx,gz]=gerbangCl(ci);for(const q of [-1,1])bx(gx+q*2.1,0,gz,.3,3.2,.3,C[2]);bx(gx,3.1,gz,4.6,.4,.4,C[2]);for(const q of [-1,1])D(G.box,M.chain(M.T(gx,2.6,gz+q*.22),M.RY(q<0?Math.PI:0),M.S(4,.62,.04)),'#FFFFFF',{tex:sign(C[3]+' CLUSTER '+C[1],'#FFF6E0'),em:.6,cast:false});if(!LITE)ciriKampung(C[0],gx,gz,S,C[2]);
   const [hx,hz]=halteCl(ci);haltePapan(hx,hz,C[1],S?-1:1);bx(gx,0,S?gz+1.6:gz-1.6,1.4,.04,1.4,'#E9C46A',{em:.15+Math.sin(now/300+ci)*.08,cast:false})}
  for(let r=0;r<RBAR;r++){const sz=RSZc(ci,r);if(Math.abs(sz-cam.tz)>rf)continue;const near=Math.abs(sz-cam.tz)<rg+4;
   bx(ox+36.75,0,sz,65.5,.03,1.6,'#62666C',NC);if(near){bx(ox+36.75,0,sz-.84,65.5,.05,.16,'#CFCAC0',NC);bx(ox+36.75,0,sz+.84,65.5,.05,.12,C[2],NC);for(let x=ox+6;x<ox+69;x+=2.2)bx(x,0,sz,1.0,.034,.06,'#E8E8E8',NC);bx(ox+4.4,0,sz-1.6,.1,1.6,.1,'#5B3A1E');D(G.box,M.chain(M.T(ox+4.45,1.4,sz-1.6),M.RY(Math.PI/2),M.S(1.3,.34,.04)),'#FFFFFF',{tex:sign('JALAN '+(r+1),'#FFF6E0'),em:.4,cast:false})}
   for(let c=0;c<RKOL;c++){const n=r*RKOL+c;if(n>=RMAX)break;const h=rumahPos(cl,n),dx=Math.abs(h.x-cam.tx),dz=Math.abs(h.z-cam.tz);if(dx>rf||dz>rf)continue;const u=houseOf(h);
    if(dx<rg&&dz<rg)rumahGfx(h,u,u&&u===ME.u);else{const [c1,r1]=warnaRumah(u,h);bx(h.x,0,h.z,2.6,1.6,2.2,c1,NC);roofAt(h.x,h.z,2.6,2.2,1.72,r1)}}}}
 if(BUS)busGfx()}
function rumahDekat(r){const ci=distrikDi(P.x,P.z);if(ci<0||zonaNow()!=='kota'||INSIDE||TOKO)return null;const cl=RCL[ci][0],ox=DOX(ci);const c=Math.round((P.x-ox-8)/6.4);let best=null,bd=r;if(c<0||c>=RKOL)return null;for(let rr=0;rr<RBAR;rr++){const n=rr*RKOL+c;if(n>=RMAX)break;const h=rumahPos(cl,n),d=Math.hypot(h.x-P.x,h.z+1.7-P.z);if(d<bd){bd=d;best=h}}return best}
function gerbangDekat(){if(zonaNow()!=='kota'||INSIDE||TOKO)return -1;for(let ci=0;ci<RCL.length;ci++){const [gx,gz]=gerbangCl(ci);if(Math.hypot(P.x-gx,P.z-(DSD(ci)==='S'?gz+1.6:gz-1.6))<1.5)return ci}return -1}
function halteDekat(){if(zonaNow()!=='kota'||INSIDE||TOKO)return null;if(Math.hypot(P.x-HALTEK[0],P.z-HALTEK[1])<1.6)return 'kota';for(let ci=0;ci<RCL.length;ci++){const [hx,hz]=halteCl(ci);if(Math.hypot(P.x-hx,P.z-hz)<1.6)return RCL[ci][0]}return null}
function diPortalDistrik(){return false}
function keGerbangKota(){P.x=GERBANGK[0];P.z=GERBANGK[1]-1.8;P.yaw=Math.PI;cam.tx=P.x;cam.tz=P.z+.4}
function keDistrik(cl,n){const ci=RCI(cl);if(n!=null){const h=rumahPos(cl,n);P.x=h.x;P.z=h.z+2.3;P.yaw=Math.PI}else{const [gx,gz]=gerbangCl(ci);P.x=gx;P.z=DSD(ci)==='S'?gz+1.8:gz-1.8;P.yaw=DSD(ci)==='S'?0:Math.PI}cam.tx=P.x;cam.tz=P.z+.4;muatRumah(cl)}
// ---------- 🚌 BUS KOTA ----------
let BUS=null;
function titikHalte(k){if(k==='kota')return [HALTEK[0],JRZ];const ci=RCI(k);return [halteCl(ci)[0],JRZ]}
function keluarSemua(){if(TOKO)keluarToko();if(INSIDE)INSIDE=false;if(VISIT){muatLapak(ME.u);VISIT=null;$('visitBar').classList.add('hide')}if(OVR)tutupOvr()}
// ke: 'kota' | kode cluster ; o.n = nomor rumah (bus masuk jalan cluster, turun depan rumahnya)
function naikBus(ke,o){o=o||{};if(BUS||PINDAH)return;closePanel();WAY=null;
 const ci0=distrikDi(P.x,P.z),diJalan=zonaNow()==='kota'&&!TOKO&&!INSIDE&&P.x>20&&Math.abs(P.z-JRZ)<3.4,pts=[];
 if(zonaNow()==='kota'&&!TOKO&&!INSIDE&&ci0>=0&&!diJalan){const ax=DOX(ci0)+2.5;pts.push([ax,P.z],[ax,JRZ])}else if(diJalan)pts.push([Math.max(22,P.x),JRZ]);else pts.push([HALTEK[0],JRZ]);
 if(ke==='kota')pts.push([HALTEK[0],JRZ]);else{const ci=RCI(ke),ax=DOX(ci)+2.5,S=DSD(ci)==='S';if(o.n!=null){pts.push([ax,JRZ],[ax,RSZc(ci,Math.floor(o.n/RKOL))])}else pts.push(titikHalte(ke))}
 const q=[pts[0]];for(const t of pts.slice(1)){const l=q[q.length-1];if(Math.hypot(t[0]-l[0],t[1]-l[1])>.3)q.push(t)}if(q.length<2)q.push([q[0][0]+.5,q[0][1]]);
 let L=0;const seg=[];for(let i=1;i<q.length;i++){const d=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);seg.push(d);L+=d}
 const nm=ke==='kota'?'Kota':'Cluster '+RCL[RCI(ke)][1],jauh=Math.hypot(P.x-q[0][0],P.z-q[0][1])>3||zonaNow()!=='kota'||TOKO||INSIDE;
 const mulai=()=>{keluarSemua();const y0=Math.atan2(q[1][0]-q[0][0],q[1][1]-q[0][1]);sfx('klakson');BUS={pts:q,seg,L,t:-.5,dur:Math.min(8,Math.max(3,L/38)),ke,n:o.n,lalu:o.lalu,yaw:y0,stop:0};P.x=q[0][0];P.z=q[0][1];cam.tx=P.x;cam.tz=P.z+.4;UI.busy=true;sfx('pop')};
 if(jauh)pindah(mulai,'🚌 Naik bus kota','Ke '+nm+'…');else{mulai();sfx('buka')}toast('🚌 Bus ke '+nm)}
function busStep(dt){document.body.classList.toggle('naikbus',!!BUS);if(!BUS)return;UI.busy=true;BUS.t+=dt;const k=Math.max(0,Math.min(1,BUS.t/BUS.dur)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;let d=e*BUS.L,i=0;while(i<BUS.seg.length-1&&d>BUS.seg[i]){d-=BUS.seg[i];i++}
 const A=BUS.pts[i],B=BUS.pts[i+1],f=BUS.seg[i]?Math.min(1,d/BUS.seg[i]):1;P.x=A[0]+(B[0]-A[0])*f;P.z=A[1]+(B[1]-A[1])*f;
 let ty=Math.atan2(B[0]-A[0],B[1]-A[1]),dy=ty-BUS.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));BUS.yaw+=dy*Math.min(1,dt*7);P.yaw=BUS.yaw;BUS.v=k<1?1:0;BUS.ms=(BUS.ms||0)-dt;if(BUS.v&&BUS.t>0&&BUS.ms<=0){BUS.ms=.33;sfx('mesin')}if(k>=1&&!BUS.rem){BUS.rem=1;sfx('rem')}
 if(k>=1){BUS.stop+=dt;if(BUS.stop<.45)return;const b=BUS;BUS=null;UI.busy=false;sfx('pop');
  if(b.n!=null){pindah(()=>{keDistrik(b.ke,b.n)},'🏠 '+alamat(b.ke,b.n),houseOf(rumahPos(b.ke,b.n))===ME.u?'Sampai di rumah lo':'Rumah @'+(houseOf(rumahPos(b.ke,b.n))||'kosong'))}
  else if(b.ke==='kota'){P.x=HALTEK[0];P.z=HALTEK[1];P.yaw=Math.PI;WAY={ic:'⛲',nm:'Alun-alun',p:PLAZA};toast('⛲ Ikutin panah kuning ke alun-alun')}
  else{const [hx,hz]=halteCl(RCI(b.ke));P.x=hx;P.z=hz;P.yaw=DSD(RCI(b.ke))==='S'?0:Math.PI}
  hud();if(b.lalu)b.lalu()}}
function busGfx(){const x=P.x,z=P.z,a=BUS.yaw,W=m=>M.mul(M.chain(M.T(x,0,z),M.RY(a)),m),bob=BUS.v?Math.sin(performance.now()/70)*.02:0,B=(px,py,pz,sx,sy,sz,c,o)=>D(G.box,W(M.chain(M.T(px,py+bob,pz),M.S(sx,sy,sz))),c,o||{});
 B(0,.32,0,2.0,1.05,5.2,'#FFC83D');B(0,1.37,0,2.0,.85,5.2,'#FFFFFF');B(0,2.22,0,1.9,.14,5.0,'#F2F2F2');B(0,2.36,-.6,1.2,.16,1.6,'#D9D9D9');
 for(const q of [-1,1]){B(q*1.005,1.42,-.3,.02,.62,3.9,'#2E4B6B',{em:.25});for(let w=-1.9;w<=1.4;w+=1.1)B(q*1.012,1.42,w,.03,.66,.1,'#FFFFFF');B(q*1.01,.62,0,.02,.12,5.15,'#E53935')}
 B(0,1.42,2.605,1.8,.7,.02,'#2E4B6B',{em:.3});B(0,.55,2.61,1.8,.35,.02,'#FFFFFF');B(0,.22,2.65,2.0,.22,.1,'#3A3A3A');B(0,.22,-2.65,2.0,.22,.1,'#3A3A3A');
 for(const q of [-.7,.7]){B(q,.55,2.62,.32,.2,.04,'#FFF6C4',{em:1.2,cast:false});B(q,.55,-2.62,.3,.18,.04,'#E53935',{em:.8,cast:false})}
 B(.99,.32,1.6,.04,1.75,.9,'#2E4B6B',{em:.2});B(0,1.42,-2.605,1.8,.6,.02,'#2E4B6B',{em:.2});
 for(const q of [-1,1])for(const w of [-1.7,1.7]){D(G.cyl16,W(M.chain(M.T(q*.9,.38,w),M.RZ(Math.PI/2),M.T(0,-.13,0),M.S(.38,.26,.38))),'#232326',{cast:false});D(G.cyl16,W(M.chain(M.T(q*.9,.38,w),M.RZ(Math.PI/2),M.T(0,-.14,0),M.S(.17,.28,.17))),'#B8C2CC',{cast:false})}
 D(G.box,W(M.chain(M.T(0,1.98+bob,2.62),M.S(1.6,.3,.02))),'#FFFFFF',{tex:sign(BUS.ke==='kota'?'KOTA':RCL[RCI(BUS.ke)][1],'#2B2B30','#FFD23F'),em:.8,cast:false});
 for(const q of [-1,1])D(G.box,W(M.chain(M.T(q*1.03,.9+bob,-.4),M.RY(q*Math.PI/2),M.S(2.2,.28,.02))),'#FFFFFF',{tex:sign('BUS KOTA SENI','#FFC83D'),em:.4,cast:false})}
function panelBus(){const di=halteDekat();panel('🚌 BUS KOTA',`<div class="say">Mau ke mana? Gratis, nyampe dalam beberapa detik.</div><div class="rkList">${di!=='kota'?'<button data-bus="kota" style="--c:#FFD23F"><b>⛲</b><span>Alun-alun kota</span><em>➜</em></button>':''}${myHouseInfo()?`<button data-bus="@rumah" style="--c:#FFD23F"><b>🏠</b><span>Rumah gue<small>${alamat(myHouseInfo().b,myHouseInfo().j)}</small></span><em>➜</em></button>`:''}${RCL.map(([k,nm,c,ic])=>k===di?'':`<button data-bus="${k}" style="--c:${c}"><b>${ic}</b><span>Cluster ${nm}<small>${RJML[k]||0}/${RMAX} rumah terisi</small></span><em>➜</em></button>`).join('')}</div>`);
 $('pBody').querySelectorAll('[data-bus]').forEach(b=>b.onclick=()=>{const k=b.dataset.bus;if(k==='@rumah'){const h=myHouseInfo();naikBus(h.b,{n:h.j})}else naikBus(k)})}
// ---------- 🧭 PERGI: tombol cepat ke kota / rumah / lahan / rumah temen ----------
function keAlun(){keluarSemua();P.x=40.2;P.z=PLAZA[1]+.5;P.yaw=Math.PI/2;cam.tx=P.x;cam.tz=P.z+.4;if(WAY&&!WAY.pes&&!WAY.pandu&&WAY.nm!=='Studio'&&WAY.nm!=='Toko Benih')WAY=null}
function diKotaTengah(){return zonaNow()==='kota'&&!TOKO&&!INSIDE&&P.x<47&&P.z<24.6}
function keKotaCepat(){if(zonaNow()!=='kota'||TOKO||INSIDE||diKotaTengah())pindah(keAlun,'⛲ Alun-alun Kota','Toko, Festival, ketemu warga lain');else naikBus('kota')}
function keRumahGue(){const h=myHouseInfo();if(!h){toast('🏡 Lo belum punya rumah. Pilih yang kosong dulu, gratis!');return daftarRumah(senikuCl())}if(zonaNow()==='rumah'&&!VISIT&&!TOKO)return pindah(keKota,'🏡 Depan rumah lo',alamat(h.b,h.j));naikBus(h.b,{n:h.j})}
function keLahanGue(){pindah(pulang,'🌱 Lahan lo','Pribadi · nanem & panen di sini',true)}
function panelPergi(){if(BUS||PINDAH)return;const h=myHouseInfo(),di=TOKO||INSIDE||zonaNow()==='rumah'?(VISIT?'Lahan @'+VISIT.u:'Lahan lo'):areaNm(P.x,P.z);
 panel('🧭 MAU KE MANA?',`<div class="say">Lo lagi di <b>${di}</b>. Pilih tujuan, nanti diantar (jalan / bus kota).</div><div class="rkList pergi">
  <button data-go="kota" style="--c:#FFD23F"><b>⛲</b><span>Ke Kota<small>${jamRamai()?'🎉 JAM RAMAI sekarang! · ':''}${AKTIV.hariIni>1?'👥 '+AKTIV.hariIni+' warga hari ini · ':''}${S.harapan!==tglNyata()?'⛲ Lempar koin harapan · ':''}${S.pesan&&S.pesan.d===tglNyata()&&S.pesan.L.some(x=>!x.ok&&(S.inv[x.k]||0)>=x.n)?'📜 Antar pesanan · ':''}toko · warga</small></span><em>➜</em></button>
  <button data-go="rumah" style="--c:#F4A261"><b>🏠</b><span>Ke Rumah gue<small>${h?alamat(h.b,h.j):'Belum punya · pilih rumah dulu (gratis)'}</small></span><em>➜</em></button>
  <button data-go="lahan" style="--c:#9BD17A"><b>🌱</b><span>Ke Lahan gue<small>Nanem, siram, panen, kandang ayam</small></span><em>➜</em></button>
  <button data-go="danau" style="--c:#4FA3D9"><b>🎣</b><span>Ke Danau Kota<small>${S.pancing?'Mancing ikan, cari koi langka':'Mancing (beli pancing di Toko Benih)'}</small></span><em>➜</em></button>
  <button data-go="temen" style="--c:#7FC8D8"><b>👥</b><span>Ke Rumah temen<small>Cari nama atau pilih cluster</small></span><em>➜</em></button></div>`);
 $('pBody').querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(g==='kota'){closePanel();keKotaCepat()}else if(g==='rumah'){closePanel();keRumahGue()}else if(g==='lahan'){closePanel();keLahanGue()}else if(g==='danau'){closePanel();WAY={ic:'🎣',nm:'Danau Kota',p:[36.5,17.2],pes:1};if(zonaNow()!=='kota'||TOKO||INSIDE)keKotaCepat();toast('🎣 Danau di selatan alun-alun. Ikutin panah kuning!')}else panelTemen()})}
function panelTemen(cari){panel('👥 KE RUMAH TEMEN',`<div class="cariT"><input id="tCari" placeholder="cari @username temen" value="${cari||''}" autocapitalize="off"><button id="tGo">🔍</button></div><div id="tHasil"></div><div class="small" style="margin:8px 0 4px">Atau pilih cluster:</div><div class="rkList">${RCL.map(([k,nm,c,ic])=>`<button data-cl="${k}" style="--c:${c}"><b>${ic}</b><span>Cluster ${nm}<small>${RJML[k]||0} rumah terisi</small></span><em>➜</em></button>`).join('')}</div><button class="ghost" id="tBalik">⬅ Balik</button>`);
 const B=$('pBody');B.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>daftarRumah(b.dataset.cl));$('tBalik').onclick=panelPergi;
 const go=async()=>{const u=$('tCari').value.trim().replace(/^@/,'').toLowerCase();if(!u)return;$('tHasil').innerHTML='<div class="small">Nyari…</div>';await Promise.all(RCL.map(c=>RMH[c[0]]?0:muatRumah(c[0])));
  const ada=[];for(const [k] of RCL){const I=RMH[k]||{};for(const n in I)if(String(I[n]).toLowerCase().includes(u))ada.push([k,+n,I[n]])}
  $('tHasil').innerHTML=ada.length?'<div class="rkList">'+ada.slice(0,8).map(([k,n,w])=>`<button data-t="${k}:${n}" style="--c:${RCL[RCI(k)][2]}"><b>🏠</b><span>@${w}<small>${alamat(k,n)}</small></span><em>🚌</em></button>`).join('')+'</div>':'<div class="small">Belum ketemu. Mungkin dia belum pilih rumah.</div>';
  $('tHasil').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const [k,n]=b.dataset.t.split(':');naikBus(k,{n:+n})})};
 $('tGo').onclick=go;$('tCari').onkeydown=e=>{if(e.key==='Enter')go()};if(cari)go()}
// ---------- 📋 daftar rumah ----------
function senikuCl(){return S&&S.seni&&RCI(S.seni)>0?S.seni:'baru'}
async function daftarKompleks(){panel('🏘️ KOMPLEKS WARGA','<div class="small">Memuat…</div>');await muatRumahku();const mine=myHouseInfo(),own=senikuCl();
 panel('🏘️ KOMPLEKS WARGA',`<div class="say">Tiap seni punya cluster sendiri isi ${RMAX} rumah. Rumah lo = pintu ke lahan lo.<br>${mine?'Rumah lo: <b>'+alamat(mine.b,mine.j)+'</b>':'<b>Lo belum punya rumah.</b> Pilih yang kosong di Cluster '+RCL[RCI(own)][1]+' (gratis).'}</div>
 <div class="rkList">${RCL.map(([k,nm,c,ic])=>`<button data-cl="${k}" class="${k===own?'own':''}" style="--c:${c}"><b>${ic}</b><span>Cluster ${nm}<small>${RJML[k]||0}/${RMAX} terisi${k===own?' · cluster lo':''}</small></span><em>➜</em></button>`).join('')}</div>
 ${mine?'<button class="pri" id="bKeRumah">🏡 Ke depan rumah gue</button>':''}<button class="ghost" id="bPulangL">🌾 Langsung pulang ke lahan</button>`);
 const B=$('pBody');B.querySelectorAll('[data-cl]').forEach(b=>b.onclick=()=>daftarRumah(b.dataset.cl));
 if($('bKeRumah'))$('bKeRumah').onclick=()=>keRumahGue();
 $('bPulangL').onclick=()=>{closePanel();pindah(pulang,'🏡 Masuk Area Rumah','Lahan lo · pribadi, cuma lo di sini',true)}}
let RKOS=false;
async function daftarRumah(cl,pil){if(vilTemani()&&panduKini()&&panduKini().id==='rumah'&&!vilKata.rumah){vilKata.rumah=1;setTimeout(()=>{if(!UI.dlg){const m='🦉 Pilih nomor rumah yang KOSONG (warna polos), terus pencet TEMPATIN. Gratis kok!';vilSay(m,9);toast(m)}},400)}if(!RMH[cl]||Date.now()-(RT[cl]||0)>20000){panel('🏘️ CLUSTER '+RCL[RCI(cl)][1],'<div class="small">Memuat daftar rumah…</div>');const ok=await muatRumah(cl);if(!ok&&!RMH[cl]){panel('🏘️ CLUSTER '+RCL[RCI(cl)][1],'<div class="small">😵 Daftar rumah gagal dimuat (sinyal?). </div><button class="pri" id="rkUlang">🔄 Coba lagi</button>');$('rkUlang').onclick=()=>daftarRumah(cl,pil);return}}
 const I=RMH[cl]||{},C=RCL[RCI(cl)],own=senikuCl(),mine=myHouseInfo(),isi=Object.keys(I).length;
 let grid='';for(let r=0;r<RBAR;r++){let row='';for(let c=0;c<RKOL;c++){const n=r*RKOL+c;if(n>=RMAX)break;const u=I[n],me=mine&&mine.b===cl&&mine.j===n;if(RKOS&&u&&!me)continue;row+=`<button data-n="${n}" class="rk ${me?'me':u?'isi':'ksg'} ${pil===n?'pil':''}" title="${u?'@'+u:'kosong'}">${me?'⭐':c+1}</button>`}if(row)grid+=`<div class="rkJl"><b>Jalan ${r+1}</b><div>${row}</div></div>`}
 let det='';if(pil!=null){const u=I[pil],me=mine&&mine.b===cl&&mine.j===pil;const bisa=!u&&cl===own&&ME.tok;const biaya=!mine?0:(mine.b==='baru'&&cl!=='baru')?0:RHARGA;
  det=`<div class="rkDet"><b>🏠 ${alamat(cl,pil)}</b><span>${me?'⭐ Rumah lo':u?'Ditempatin @'+u:'🏷️ Tersedia'}</span><div class="rkAk"><button id="rkLiat">🚌 Ke rumah ini</button>${bisa?`<button class="pri" id="rkAmbil">🏡 Tempatin${biaya?' · 💰'+biaya:' · gratis'}</button>`:''}</div>${!u&&cl!==own?'<small>Cuma bisa nempatin di Cluster '+RCL[RCI(own)][1]+' (sesuai seni lo).</small>':''}${!ME.tok?'<small>Mode demo nggak bisa punya rumah.</small>':''}</div>`}
 panel('🏘️ CLUSTER '+C[1],`<div class="rkHead"><span>${C[3]} ${isi}/${RMAX} terisi · ${RMAX-isi} kosong</span><label><input type="checkbox" id="rkKos" ${RKOS?'checked':''}> Kosong aja</label></div><div class="rkLeg"><i class="ksg"></i>Kosong <i class="isi"></i>Terisi <i class="me"></i>Rumah lo</div>${det}<div class="rkGrid">${grid||'<div class="small">Penuh!</div>'}</div><button class="ghost" id="rkBalik">⬅ Semua cluster</button>`);
 const B=$('pBody');B.querySelectorAll('.rk').forEach(b=>b.onclick=()=>daftarRumah(cl,+b.dataset.n));$('rkKos').onchange=e=>{RKOS=e.target.checked;daftarRumah(cl,pil)};$('rkBalik').onclick=daftarKompleks;
 if($('rkLiat'))$('rkLiat').onclick=()=>{closePanel();const h=rumahPos(cl,pil);if(distrikDi(P.x,P.z)===RCI(cl)&&Math.hypot(h.x-P.x,h.z-P.z)<30){WAY={ic:'🏠',nm:alamat(cl,pil),p:[h.x,h.z+1.7]};toast('📍 Ikutin panah kuning ke '+alamat(cl,pil))}else naikBus(cl,{n:pil})};
 if($('rkAmbil'))$('rkAmbil').onclick=()=>ambilRumah(cl,pil)}
async function ambilRumah(cl,n){const mine=myHouseInfo();const biaya=!mine?0:(mine.b==='baru'&&cl!=='baru')?0:RHARGA;if(S.money<biaya)return toast('💰 Pindah rumah butuh '+biaya+' koin. Koin lo '+S.money+'.');
 if(biaya&&!confirm('Pindah ke '+alamat(cl,n)+'? Bayar 💰'+biaya+'. Rumah lama dilepas.'))return;$('rkAmbil').disabled=true;saveServer&&saveServer();
 const r=await api('mainRumah',{u:ME.u,tok:ME.tok,cl,n,seni:S.seni||''});if(!r.ok){toast(r.msg||'Gagal');delete RMH[cl];return daftarRumah(cl,n)}
 if(!r.sama&&biaya){S.money-=biaya;hud()}if(mine&&RMH[mine.b])delete RMH[mine.b][mine.j];(RMH[cl]=RMH[cl]||{})[n]=ME.u;RMINE=cl+':'+n;S.alamat=RMINE;RJML[cl]=(RJML[cl]||0)+(r.sama?0:1);save();sfx('koin');closePanel();
 pindah(()=>{keDistrik(cl,n);WAY=null},'🏡 '+alamat(cl,n),'Selamat! Ini rumah baru lo');setTimeout(()=>{P.ex='ketawa';P.exT=performance.now()/1000+1.5;gesMe('hore',1.6);toast('🏡 '+alamat(cl,n)+' sekarang rumah lo! Masuk pintunya = ke lahan lo')},1600)}

function wapresChair(){const [x,z]=CHAIR;const g='#C9A227';bx(x,0,z,.9,.42,.8,'#7A4B22');bx(x,.42,z,.92,.12,.82,'#C0392B');bx(x,.42,z+.36,.92,1.0,.1,g);bx(x,1.42,z+.36,.6,.12,.12,g);
 for(const s of [-1,1])bx(x+s*.44,.42,z,.08,.32,.8,g);
 D(G.box,M.chain(M.T(x,.15,z-.42),M.S(.8,.2,.02)),'#FFFFFF',{tex:sign('KURSI WAPRES','#FFD23F'),em:.5,cast:false})}
function dbgWalk(){if(!window.__DBGW)return;for(const r of WALK){if(r[1]<cam.tx-30||r[0]>cam.tx+30||r[3]<cam.tz-30||r[2]>cam.tz+30)continue;const x0=Math.max(r[0],cam.tx-30),x1=Math.min(r[1],cam.tx+30),z0=Math.max(r[2],cam.tz-30),z1=Math.min(r[3],cam.tz+30);D(G.box,M.chain(M.T((x0+x1)/2,.05,(z0+z1)/2),M.S(x1-x0,.04,z1-z0)),'#00FF66',{em:1,alpha:.35,cast:false})}}
function pagarKota(){dbgWalk();for(const [x0,z0,x1,z1] of PAGAR){const L=Math.hypot(x1-x0,z1-z0),cx=(x0+x1)/2,cz=(z0+z1)/2,a=Math.atan2(x1-x0,z1-z0);
  D(G.box,M.chain(M.T(cx,0,cz),M.RY(a),M.S(.5,.62,L+.3)),'#4E8F3A',{});D(G.box,M.chain(M.T(cx,.62,cz),M.RY(a),M.S(.56,.1,L+.36)),'#5FA344',NC)}
 for(const [x,z,tx,c] of ARAH){bx(x,0,z,.1,1.4,.1,'#5B3A1E');D(G.box,M.chain(M.T(x,1.25,z+.06),M.S(1.3,.34,.04)),'#FFFFFF',{tex:sign(tx,c),em:.4,cast:false})}
 for(const s2 of [-1,1])bx(24+s2*1.25,0,7.7,.2,2.4,.2,'#8E5A3B');bx(24,2.4,7.7,2.9,.18,.22,'#8E5A3B');D(G.box,M.chain(M.T(24,2.05,7.76),M.S(2.3,.42,.04)),'#FFFFFF',{tex:sign('KOMPLEKS WARGA','#D7DDF5'),em:.4,cast:false})}
function papan(t){pagarKota();pamTopGfx();kucingGfx(t);danauGfx(t);pedagangGfx(t);tuguDraw(t);seniKotaDraw(t);kotakGitar(t);for(const [x,z,nm,c] of Object.values(PAPAN)){for(const s of [-1,1])bx(x+s*.62,0,z,.1,1.5,.1,'#5B3A1E');bx(x,.75,z,1.5,.75,.08,'#7A4B22');
  D(G.box,M.chain(M.T(x,1.12,z+.05),M.S(1.36,.4,.02)),'#FFFFFF',{tex:sign(nm,c),em:.4,cast:false});bx(x,.8,z+.05,1.3,.28,.02,'#FFF6E0',{em:.25,cast:false})}
 proyekGfx(t);panggungFestival(t);
 if(festNow()){const C=['#FF5FA2','#FFD23F','#5DADE2','#7CC36A','#B388FF'];for(const [x,z] of [[33.6,5.1],[40.4,5.1],[33.6,10.9],[40.4,10.9]]){bx(x,0,z,.1,2.6,.1,'#5B3A1E');D(G.sph,M.chain(M.T(x,2.7,z),M.S(.22,.28,.22)),'#FFB74D',{em:1,cast:false})}
  for(let i=0;i<28;i++){const u=i/27,x=33.6+u*6.8,y=2.4-Math.sin(u*Math.PI)*.35;D(G.sph,M.chain(M.T(x,y,5.1),M.S(.09,.09,.09)),C[i%5],{em:1,cast:false});D(G.sph,M.chain(M.T(x,y,10.9),M.S(.09,.09,.09)),C[(i+2)%5],{em:1,cast:false})}
  for(let i=0;i<24;i++){const q=(t*.35+i*.137)%1;D(G.box,M.chain(M.T(34+((i*7.3)%6),3.2-q*3.2,5.5+((i*3.1)%5)),M.RY(t*3+i),M.S(.08,.02,.05)),C[i%5],{em:.6,cast:false})}}}
// ---------- efek: partikel, angka melayang, koin terbang, getar, guncang ----------
const PARTS=[],FLY=[];let SHAKE=0;
function burst(x,y,z,c,n,sp,up,sz){for(let i=0;i<n&&PARTS.length<220;i++){const a=Math.random()*6.28,v=(sp||1.5)*(.4+Math.random()*.6);PARTS.push({x,y,z,vx:Math.cos(a)*v,vy:(up||2)*(.5+Math.random()*.7),vz:Math.sin(a)*v,l:0,m:.55+Math.random()*.35,c:Array.isArray(c)?c[i%c.length]:c,s:sz||.06})}}
function fxStep(dt){for(let i=PARTS.length-1;i>=0;i--){const q=PARTS[i];q.l+=dt;if(q.l>q.m){PARTS.splice(i,1);continue}q.vy-=7*dt;q.x+=q.vx*dt;q.y=Math.max(.02,q.y+q.vy*dt);q.z+=q.vz*dt}
 for(let i=FLY.length-1;i>=0;i--){const f=FLY[i];f.l+=dt;if(f.l>1.3){f.el.remove();FLY.splice(i,1);continue}const sc=project([f.x,f.y+f.l*.9,f.z]);f.el.style.left=sc[0]+'px';f.el.style.top=sc[1]+'px';f.el.style.opacity=String(1-Math.max(0,f.l-.8)/.5)}}
function fxDraw(){for(const q of PARTS){const k=1-q.l/q.m;D(G.sph,M.chain(M.T(q.x,q.y,q.z),M.S(q.s*k+.01,q.s*k+.01,q.s*k+.01)),q.c,{em:.35,cast:false})}}
function floatTxt(txt,x,y,z,cls){const el=document.createElement('div');el.className='fly '+(cls||'');el.textContent=txt;$('tags').appendChild(el);FLY.push({el,x,y,z,l:0})}
function buzz(ms){try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}
function coinFly(n){const tg=$('hMoney').getBoundingClientRect();for(let i=0;i<Math.min(8,2+Math.floor(n/40));i++){const c=document.createElement('div');c.className='coin';c.textContent='🪙';
  c.style.left=(innerWidth/2+(Math.random()-.5)*80)+'px';c.style.top=(innerHeight/2+(Math.random()-.5)*60)+'px';document.body.appendChild(c);
  setTimeout(()=>{c.style.left=(tg.left+tg.width/2)+'px';c.style.top=(tg.top+tg.height/2)+'px';c.style.transform='scale(.5)';c.style.opacity='.2'},30+i*60);setTimeout(()=>c.remove(),900+i*60)}
 setTimeout(()=>{const m=$('hMoney');m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop')},700)}
const TOOLFX={cangkul:[['#8B5A2B','#A0703F'],8,1.2,1.8,.07],siram:[['#5DADE2','#9FD8FF'],12,1.0,2.2,.05],sabit:[['#5FA344','#8BD17A'],8,1.4,1.6,.06],kapak:[['#C08A52','#7A5230'],10,1.8,2.4,.07],palu:[['#9AA0A6','#C9CED3'],10,1.8,2.4,.07]};
// ---------- rumah bagian dalam (jam berhenti di dalam) ----------
let INSIDE=false;
const ROOM={x:-30,z:0,w:8,d:6};const RDOOR=[-30,2.6];const KDOOR=[-32.4,2.6];const BED=[-32.7,-1.6];const TVP=[-27.3,-2.45];
const RSOLID=[[-26.45,-.7,.55,1.6],[BED[0],BED[1],1.6,2.4],[TVP[0],TVP[1]-.05,1.2,.6],[-29.6,-.4,1.2,.9],[-26.6,1.6,.8,.5],[-33.5,.6,.35,.35]];
function room(t){const R=ROOM,RV=VISIT||S;D(G.box,M.chain(M.T(R.x,-.6,R.z),M.S(44,.5,44)),'#1E1610',{cast:false});
 bx(R.x,0,R.z,R.w,.04,R.d,'#C79A62',NC);for(let i=-3;i<=3;i++)bx(R.x+i*1.14,.04,R.z,.03,.005,R.d,'#A9804F',NC);
 bx(R.x,0,R.z-R.d/2-.05,R.w+.2,2.4,.1,'#F2E3C6');bx(R.x-R.w/2-.05,0,R.z,.1,2.4,R.d+.2,'#EAD7B4');bx(R.x+R.w/2+.05,0,R.z,.1,2.4,R.d+.2,'#EAD7B4');
 bx(R.x-2.4,0,R.z+R.d/2+.05,3.6,.35,.1,'#EAD7B4');D(G.box,M.chain(M.T(RDOOR[0],.75,R.z+R.d/2+.12),M.S(1.1,.3,.04)),'#FFFFFF',{tex:sign('🌱 LAHAN','#C7E9B0'),em:.5,cast:false});bx(R.x+2.4,0,R.z+R.d/2+.05,3.6,.35,.1,'#EAD7B4');bx(RDOOR[0],.01,RDOOR[1],1.2,.02,.6,'#8E5A3B',NC);
 bx(R.x+1,1.05,R.z-R.d/2+.01,1.5,.9,.04,'#7A4B22');bx(R.x+1,1.1,R.z-R.d/2+.04,1.3,.75,.03,'#BFE6FF',{em:.5,cast:false});
 const q=tgl(S.day);D(G.box,M.chain(M.T(R.x-1.3,1.5,R.z-R.d/2+.04),M.S(1.2,.3,.02)),'#FFFFFF',{tex:sign(MUSIM[q.m]+' '+q.d,'#FFF6E0'),em:.35,cast:false});
 if(skTex.rumahLukis&&!VISIT){bx(-27.3,1.42,-2.97,.98,.78,.05,'#7A4B22');D(G.box,M.chain(M.T(-27.3,1.47,-2.93),M.S(.86,.66,.02)),'#FFFFFF',{tex:skTex.rumahLukis,em:.35,cast:false})}
 // kasur
 bx(BED[0],0,BED[1],1.6,.4,2.4,'#8E5A3B');bx(BED[0],.4,BED[1]+.05,1.5,.18,2.25,'#FFFFFF');bx(BED[0],.58,BED[1]+.5,1.52,.07,1.4,'#3E6FB0');bx(BED[0],.58,BED[1]-.8,1.0,.14,.45,'#FFF6E0');bx(BED[0],0,BED[1]-1.25,1.6,1.0,.1,'#7A4B22');
 // TV (ramalan cuaca nanti)
 bx(TVP[0],0,TVP[1],1.2,.5,.55,'#7A4B22');bx(TVP[0],.5,TVP[1]-.1,1.0,.65,.08,'#26262B');bx(TVP[0],.56,TVP[1]-.05,.88,.52,.02,'#5DADE2',{em:.6+.1*Math.sin(t*3),cast:false});
 // meja, kursi, karpet, rak, lampu
 bx(-29.6,0,-.4,1.2,.7,.9,'#A0703F');bx(-29.6,.7,-.4,1.3,.05,1.0,'#C08A52');bx(-29.3,.75,-.5,.16,.3,.16,'#E9C46A');bx(-29.6,0,.45,.5,.45,.5,'#8E5A3B');
 bx(R.x,.02,R.z+1.0,2.6,.02,1.6,'#C0392B',NC);bx(R.x,.03,R.z+1.0,2.2,.02,1.2,'#E9C46A',NC);
 bx(-26.6,0,1.6,.8,1.2,.5,'#8E5A3B');D(G.sph,M.chain(M.T(-26.6,1.45,1.6),M.S(.32,.3,.32)),'#5E8C3A');
 bx(-26.45,0,-.7,.5,1.5,1.6,'#7A4B22');for(const y of [.45,.95])bx(-26.6,y,-.7,.4,.04,1.5,'#A0703F');
 (RV.pajang||[]).filter(k=>ITEM[k]).forEach((k,i)=>{const y=[1.0,.5,1.5][Math.floor(i/3)%3],z=[-1.2,-.7,-.2][i%3];D(G.box,M.chain(M.T(-26.75,y+.22,z),M.S(.04,.34,.34)),'#FFFFFF',{tex:sign(ITEM[k].ic,'#FFF6E0'),em:.3,cast:false})});
 bx(-33.97,.5,1.7,.06,1.45,.8,'#7A4B22');bx(-33.93,.6,1.7,.03,1.25,.62,'#CFE9F5',{em:.45,cast:false});
 perabot(t);
 bx(-33.5,0,.6,.3,1.25,.3,'#5B3A1E');bx(-33.5,1.25,.6,.45,.3,.45,'#FFE8A3',{em:.9,cast:false})}
function masukRumah(){INSIDE=true;if(VISIT){P.x=RDOOR[0];P.z=RDOOR[1]-.6;P.yaw=Math.PI;cam.tx=P.x;cam.tz=P.z+.4;sfx('buka');hud();misiEv('visit');return say(['Ini kamar @'+VISIT.u+'. Liat-liat aja ya.','Mau ninggalin pesan? Deketin meja, tulis di buku tamu.'],null)}P.x=RDOOR[0];P.z=RDOOR[1]-.6;P.yaw=Math.PI;cam.tx=P.x;cam.tz=P.z+.4;sfx('buka');hud();
 if(S.tut==6)say(['Ini rumah lo. Capek? Tidur di kasur, energi langsung penuh.','Deketin kasur terus pencet tombol bulet buat tidur.'])}
function keluarRumah(){INSIDE=false;P.x=DOOR[0];P.z=DOOR[1]+.9;P.yaw=0;cam.tx=P.x;cam.tz=P.z+.4;sfx('buka');hud()}
function aksiDalam(){if(Math.hypot(P.x-BED[0],P.z-BED[1])<2.0)return rumah();if(VISIT){if(near(RDOOR,1.0))return pindah(keluarRumah,'🌱','Lahan @'+VISIT.u);if(Math.hypot(P.x+29.6,P.z+.4)<1.4)return panelTamu(VISIT.u);if(Math.hypot(P.x+26.45,P.z+.7)<1.5){const L=(VISIT.pajang||[]).filter(k=>ITEM[k]);return toast(L.length?'🖼️ Karya @'+VISIT.u+': '+L.map(k=>ITEM[k].ic+' '+ITEM[k].nm).join(', '):'🖼️ Rak @'+VISIT.u+' masih kosong')}if(Math.hypot(P.x+33.5,P.z-1.7)<1.4)return toast('🪞 Cermin @'+VISIT.u);if(near(TVP,1.6))return toast('📺 TV @'+VISIT.u);return toast('Deketin meja buat nulis di buku tamu @'+VISIT.u)}
 if(near(RDOOR,1.0))return pindah(keluarRumah,'🌱','Ke kebun');
 if(Math.hypot(P.x+26.45,P.z+.7)<1.5)return pajang();
 if(Math.hypot(P.x+33.5,P.z-1.7)<1.4)return bikinAvatar(()=>toast('Tampilan baru, semangat baru!'));
 if(near(TVP,1.6)){const c=cuacaOf(S.day+1),q=tgl(S.day+1);return say(['📺 Ramalan cuaca besok ('+MUSIM[q.m]+' hari '+q.d+'): '+CUACA_IC[c]+' '+CUACA_NM[c]+'.'],'TV KOTA SENI')}
 if(Math.hypot(P.x+29.6,P.z+.4)<1.4)return renovasi();
 toast('Deketin kasur buat tidur, deketin pintu buat keluar')}
// 🌱 bentuk tanaman per jenis (biar mirip aslinya): st 1 = kecil, 2 = besar/berbunga, 3 = siap panen
function daun(x,y,z,yaw,tilt,len,w,c){D(G.sph,M.chain(M.T(x,y,z),M.RY(yaw),M.RX(tilt),M.T(0,0,len*.5),M.S(w,.012,len*.5)),c,NC)}
const PSKALA={wortel:1.7,stroberi:1.7,tomat:1.45,pewarna:1.55,kapas:1.35,gandum:1.25,labu:1.3};
function plantGfx(cx,cz,k,st,lc,t){if(Math.abs(cx-cam.tx)>(LITE?6.5:9)||Math.abs(cz-cam.tz)>(LITE?6.5:9)){/* versi hemat tapi tetap mirip */const G1=lc('#4E9F3D'),R=st==3;
  if(k==='jagung'||k==='bambu'){const h=st*.45;for(const o of [-.12,.12])D(G.cyl8,M.chain(M.T(cx+o,0,cz),M.S(.05,h,.05)),k==='bambu'?lc('#8BD17A'):G1,{});if(k==='jagung'){D(G.box,M.chain(M.T(cx,h*.6,cz),M.RY(.6),M.S(.5,.03,.08)),G1,NC);if(R)D(G.sph,M.chain(M.T(cx+.09,h*.5,cz),M.S(.06,.15,.06)),'#F2C94C',NC)}return}
  if(k==='gandum'){D(G.box,M.chain(M.T(cx,0,cz),M.S(.5,st*.25,.4)),R?'#D9B44A':G1,NC);return}
  if(k==='labu'){D(G.sph,M.chain(M.T(cx,.06,cz),M.S(.32,.06,.32)),G1,NC);if(R)D(G.sphHi,M.chain(M.T(cx,.17,cz+.04),M.S(.24,.17,.22)),'#E67E22',{});return}
  if(k==='wortel'){D(G.sph,M.chain(M.T(cx,.14,cz),M.S(.2,.16,.2)),G1,NC);if(R)D(G.cyl16,M.chain(M.T(cx,0,cz),M.S(.1,.08,.1)),'#FF8A2A',NC);return}
  const h=st==1?.18:.3,col={tomat:'#E53935',stroberi:'#E53950',kapas:'#FAFAFA',pewarna:'#D63384'}[k];D(G.sph,M.chain(M.T(cx,h*.7,cz),M.S(.24,h,.24)),G1,{});if(st>=2&&col)for(let q=0;q<3;q++)D(G.sph,M.chain(M.T(cx+Math.cos(q*2.1)*.17,h*.9+(q%2)*.06,cz+Math.sin(q*2.1)*.17),M.S(.07,.07,.07)),R||k==='pewarna'?col:'#9CCB6A',NC);return}const sw=Math.sin(t*1.6+cx*.9+cz*1.3)*.04,G1=lc('#4E9F3D'),G2=lc('#6CBF4E');
 if(k==='wortel'){const n=st==1?4:6,h=st==1?.18:.32;for(let i=0;i<n;i++){const a=i/n*6.28;D(G.box,M.chain(M.T(cx,0,cz),M.RY(a),M.RX(.35+sw),M.S(.012,h,.012)),G1,NC);for(let j=1;j<3;j++)D(G.sph,M.chain(M.T(cx,0,cz),M.RY(a),M.RX(.35+sw),M.T(0,h*j/3,0),M.S(.045,.012,.03)),G2,NC)}
  if(st>=2){D(G.cyl16,M.chain(M.T(cx,-.02,cz),M.S(st==3?.085:.055,st==3?.1:.06,st==3?.085:.055)),'#FF8A2A',NC)}if(st==3){for(const [ox,oz] of [[.16,.1],[-.14,-.08]]){D(G.cyl16,M.chain(M.T(cx+ox,-.02,cz+oz),M.S(.06,.08,.06)),'#FF8A2A',NC)}}return}
 if(k==='tomat'){const h=st==1?.3:.62;bx(cx+.17,0,cz-.12,.03,h+.15,.03,'#A0703F',NC);D(G.cyl8,M.chain(M.T(cx,0,cz),M.RZ(sw),M.S(.025,h,.025)),G1,NC);
  for(let i=0;i<(st==1?4:8);i++){const y=.12+i*h/9,a=i*2.4;daun(cx,y,cz,a,.5+sw,.2,.07,i%2?G1:G2)}
  if(st==2)for(let i=0;i<4;i++)D(G.sph,M.chain(M.T(cx+Math.cos(i*1.7)*.12,h*.5+i*.05,cz+Math.sin(i*1.7)*.12),M.S(.03,.03,.03)),i%2?'#FFE14D':'#7FBF5A',NC);
  if(st==3)for(let i=0;i<6;i++){const a=i*1.1,y=.2+(i%3)*.15;D(G.sphHi,M.chain(M.T(cx+Math.cos(a)*.15,y,cz+Math.sin(a)*.15),M.S(.065,.058,.065)),i===5?'#F2A33A':'#E53935',{});D(G.sph,M.chain(M.T(cx+Math.cos(a)*.15,y+.055,cz+Math.sin(a)*.15),M.S(.03,.01,.03)),'#2E7D32',NC)}return}
 if(k==='stroberi'){const n=st==1?3:5;for(let i=0;i<n;i++){const a=i/n*6.28;for(const q of [-.35,0,.35])daun(cx+Math.cos(a)*.05,.09,cz+Math.sin(a)*.05,a+q+Math.PI/2,1.2+sw,.13,.055,i%2?G1:G2);bx(cx+Math.cos(a)*.08,0,cz+Math.sin(a)*.08,.015,.09,.015,G1,NC)}
  if(st>=2)for(let i=0;i<5;i++){const a=i*1.26+.3,r=.2;if(st==2){D(G.sph,M.chain(M.T(cx+Math.cos(a)*r,.12,cz+Math.sin(a)*r),M.S(.035,.012,.035)),'#FFFFFF',NC);D(G.sph,M.chain(M.T(cx+Math.cos(a)*r,.13,cz+Math.sin(a)*r),M.S(.012,.01,.012)),'#FFD23F',NC)}
   else{D(G.cone8,M.chain(M.T(cx+Math.cos(a)*r,.1,cz+Math.sin(a)*r),M.RX(Math.PI),M.S(.05,.09,.05)),'#E53950',{});D(G.sph,M.chain(M.T(cx+Math.cos(a)*r,.105,cz+Math.sin(a)*r),M.S(.045,.012,.045)),'#2E9E3E',NC)}}return}
 if(k==='jagung'){const h=st==1?.4:st==2?1.1:1.35;D(G.cyl8,M.chain(M.T(cx,0,cz),M.RZ(sw*.5),M.S(.04,h,.04)),lc('#7DBF4F'),{});
  for(let i=0;i<(st==1?3:7);i++){const y=.12+i*h/8,a=i*2.2;D(G.box,M.chain(M.T(cx,y,cz),M.RY(a),M.RX(.9+sw+i*.04),M.S(.05,.42,.008)),i%2?G1:G2,NC)}
  if(st>=2){for(let i=0;i<5;i++)D(G.box,M.chain(M.T(cx,h,cz),M.RY(i*1.25),M.RX(.35),M.S(.01,.16,.01)),'#D9C27A',NC)}
  if(st==3)for(const s2 of [-1,1]){D(G.sph,M.chain(M.T(cx+s2*.08,h*.5,cz),M.RZ(-s2*.3),M.S(.055,.16,.055)),'#F2C94C',{});D(G.sph,M.chain(M.T(cx+s2*.075,h*.5-.04,cz),M.RZ(-s2*.3),M.S(.065,.12,.065)),'#9CCB6A',NC)}return}
 if(k==='labu'){const n=st==1?3:6;for(let i=0;i<n;i++){const a=i*1.05,r=st==1?.12:.28;D(G.box,M.chain(M.T(cx,.02,cz),M.RY(a),M.S(.015,.015,r*2)),G1,NC);D(G.sphHi,M.chain(M.T(cx+Math.sin(a)*r,.08+(i%2)*.04,cz+Math.cos(a)*r),M.RY(a),M.RX(-.3+sw),M.S(.13,.03,.13)),i%2?G1:G2,NC)}
  if(st==2)D(G.cone8,M.chain(M.T(cx,.12,cz),M.S(.06,.08,.06)),'#FFC93C',NC);
  if(st==3){for(let i=0;i<8;i++){const a=i/8*6.28;D(G.sphHi,M.chain(M.T(cx+Math.cos(a)*.11,.17,cz+.04+Math.sin(a)*.11),M.RY(-a),M.S(.1,.16,.13)),i%2?'#E67E22':'#F08A2C',{})}D(G.cyl8,M.chain(M.T(cx,.3,cz+.04),M.RZ(.25),M.S(.025,.08,.025)),'#5B7A2E',NC)}return}
 if(k==='kapas'){const h=st==1?.25:.5;D(G.cyl8,M.chain(M.T(cx,0,cz),M.S(.03,h,.03)),'#7A5A3A',NC);for(let i=0;i<6;i++){const a=i*1.05,y=h*(.35+(i%3)*.25);daun(cx+Math.cos(a)*.1,y,cz+Math.sin(a)*.1,a,.2+sw,.13,.09,i%2?G1:G2)}
  if(st>=2)for(let i=0;i<6;i++){const a=i*1.05+.3,y=h*(.55+(i%3)*.2)+.05,px=cx+Math.cos(a)*.17,pz=cz+Math.sin(a)*.17;if(st==2)D(G.sph,M.chain(M.T(px,y,pz),M.S(.04,.05,.04)),'#8FBF5A',NC);else{for(let j=0;j<3;j++)D(G.sphHi,M.chain(M.T(px+Math.cos(j*2.1)*.03,y+.02,pz+Math.sin(j*2.1)*.03),M.S(.05,.045,.05)),'#FAFAFA',{});D(G.sph,M.chain(M.T(px,y-.03,pz),M.S(.04,.02,.04)),'#6B4A2A',NC)}}return}
 if(k==='pewarna'){const h=st==1?.22:.42;for(let i=0;i<7;i++){const a=i*.9,y=h*(.3+(i%3)*.3);daun(cx,y,cz,a,.5+sw,.17,.07,i%2?G1:G2)}
  if(st>=2)for(let i=0;i<(st==3?4:2);i++){const a=i*1.6+.4,px=cx+Math.cos(a)*.15,pz=cz+Math.sin(a)*.15,y=h+.04+(i%2)*.06,cl=st==3?'#D63384':'#F3A6C8';for(let p=0;p<5;p++)D(G.sph,M.chain(M.T(px,y,pz),M.RY(p*1.257),M.RX(1.1),M.T(0,0,.05),M.S(.04,.01,.055)),cl,{em:.12,cast:false});D(G.sph,M.chain(M.T(px,y+.01,pz),M.S(.018,.018,.018)),'#FFD23F',NC)}return}
 if(k==='gandum'){const h=st==1?.3:st==2?.6:.8;for(let i=0;i<7;i++){const ox=((i%3)-1)*.18+Math.sin(i*7)*.04,oz=(Math.floor(i/3)-1)*.16,tl=sw+Math.sin(i)*.06;D(G.box,M.chain(M.T(cx+ox,0,cz+oz),M.RZ(tl),M.S(.018,h,.018)),st==3?'#D9B44A':lc('#7FBF5A'),NC);
  if(st>=2){const hc=st==3?'#E9C46A':lc('#A8D18D');D(G.sph,M.chain(M.T(cx+ox-Math.sin(tl)*h,h+.04,cz+oz),M.RZ(tl),M.S(.035,.1,.035)),hc,NC);if(st==3)D(G.box,M.chain(M.T(cx+ox-Math.sin(tl)*h,h+.1,cz+oz),M.RZ(tl),M.S(.004,.12,.004)),'#E9D08A',NC)}}return}
 if(k==='bambu'){const h=st==1?.45:st==2?1.1:1.7;for(let i=0;i<3;i++){const ox=(i-1)*.18,oz=i%2?.1:-.1,hh=h*(1-i*.12);D(G.cyl8,M.chain(M.T(cx+ox,0,cz+oz),M.RZ(sw*.6),M.S(.055,hh,.055)),st==3?'#7CC36A':lc('#8BD17A'),{});for(let j=1;j<Math.floor(hh/.28);j++)D(G.cyl8,M.chain(M.T(cx+ox,j*.28,cz+oz),M.S(.062,.025,.062)),lc('#5E9C48'),NC);for(let j=0;j<3;j++)daun(cx+ox,hh-.08-j*.18,cz+oz,j*2.1+i,.9+sw,.2,.04,G1)}return}
 const h=st==1?.18:.32;D(G.sph,M.chain(M.T(cx,h*.6,cz),M.S(.22,h,.22)),G1,{})}
function tileDraw(x,z,T,t){const cx=x+.5,cz=z+.5;/*tile*/
 if(T.til){const c1=T.wet?'#5E4028':'#8E6038',c2=T.wet?'#6E4C30':'#A87648';bx(cx,0,cz,.96,.05,.96,c1,NC);for(let k=0;k<3;k++)bx(cx,.05,cz-.3+k*.3,.9,.05,.16,c2,NC);if(T.wet&&!LITE)bx(cx+.15,.101,cz-.1,.3,.002,.12,'#FFFFFF',{alpha:.12,cast:false})}
 if(T.t=='weed'){for(let k=0;k<3;k++)D(G.sph,M.chain(M.T(cx+(k-1)*.18,.12,cz+(k%2?.12:-.1)),M.S(.14,.2,.14)),'#5FA344',NC)}
 if(T.t=='rock'){D(G.sphHi,M.chain(M.T(cx,.18,cz),M.S(.42,.3,.38)),'#9AA0A6',{});D(G.sph,M.chain(M.T(cx+.15,.32,cz-.05),M.S(.2,.15,.18)),'#B8BEC4',{})}
 if(T.t=='stump'){D(G.cyl16,M.chain(M.T(cx,0,cz),M.S(.34,.42,.34)),'#7A5230',{});D(G.cyl16,M.chain(M.T(cx,.42,cz),M.S(.3,.02,.3)),'#D9B27A',NC)}
 const c=T.c;if(c&&!c.ripe&&!c.w&&T.til&&S.tut>=99){const b0=Math.sin(t*3+cx*1.7+cz)*.05;D(G.sph,M.chain(M.T(cx,.78+b0,cz),M.S(.075,.1,.075)),'#4FA8F0',{em:.7,cast:false});D(G.sph,M.chain(M.T(cx,.86+b0,cz),M.S(.035,.05,.035)),'#4FA8F0',{em:.7,cast:false})}if(c){const C=CROP[c.k];const st=c.ripe?3:Math.min(2,Math.floor(c.age/Math.max(1,C.grow)*3));const LY=!c.ripe&&(c.kering||0)>=2,lc=w=>LY?'#A8915A':w;
  if(st==0){for(let k=0;k<4;k++)D(G.sph,M.chain(M.T(cx+(k%2-.5)*.3,.07,cz+(k>1?.15:-.15)),M.S(.05,.04,.05)),'#3E2A18',NC)}
  else{const sc=PSKALA[c.k]||1;if(sc!==1)XF=M.chain(M.T(cx,0,cz),M.S(sc,sc,sc),M.T(-cx,0,-cz));try{plantGfx(cx,cz,c.k,st,lc,t)}finally{XF=null}}
  if(c.ripe)D(G.sph,M.chain(M.T(cx,(c.k==='jagung'||c.k==='bambu'?1.95:1.0)+Math.sin(t*4)*.05,cz),M.S(.07,.07,.07)),'#FFD23F',{em:1,cast:false})}}
function forage(t,VZ){for(const f of S.fg){if(f.got||(f.x<16.4)!==(VZ==='rumah'))continue;const it=ITEM[f.k];const y=.15+Math.sin(t*3+f.x)*.03;
 if(f.k=='jamur'){D(G.cyl8,M.chain(M.T(f.x,0,f.z),M.S(.05,.15,.05)),'#F4EFE6',{});D(G.sphHi,M.chain(M.T(f.x,.17,f.z),M.S(.14,.08,.14)),'#C0392B',{})}
 else if(f.k=='bunga'){D(G.box,M.chain(M.T(f.x,0,f.z),M.S(.02,.2,.02)),'#3E8E41',NC);D(G.sphHi,M.chain(M.T(f.x,.22,f.z),M.S(.09,.05,.09)),'#FFC93C',NC)}
 else{D(G.sph,M.chain(M.T(f.x,.12,f.z),M.S(.22,.16,.22)),'#3E8E41',{});for(let k=0;k<3;k++)D(G.sphHi,M.chain(M.T(f.x+Math.cos(k*2)*.12,.22,f.z+Math.sin(k*2)*.12),M.S(.05,.05,.05)),'#5B5BD6',NC)}
 D(G.cyl16,M.chain(M.T(f.x,.01,f.z),M.S(.3,.01,.3)),'#FFFFFF',{em:1,alpha:.35+.2*Math.sin(t*4),cast:false})}}
function shade(h,f){const c=hex(h);return '#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v*f))*255).toString(16).padStart(2,'0')).join('')}
// hiasan kepala pilihan warga: 0 tanpa, 1 topi depan, 2 topi belakang, 3 bunga, 4 bando (warna ikut tas)
function aksesori(r,Wm){const a=r.aks|0,c=r.tas||'#C0392B',dk=shade(c,.75),NC={cast:false};if(!a)return;
 if(a==1||a==2){const f=a==1?1:-1;/* topi baseball beneran: kubah 6 panel, lis bawah, kancing, logo, lidah topi pipih */D(G.sphHi,Wm(M.chain(M.T(0,1.6,-.02),M.S(.55,.42,.53))),c);D(G.cyl16,Wm(M.chain(M.T(0,1.55,-.02),M.S(.552,.08,.532))),dk,NC);for(let i=0;i<3;i++)D(G.box,Wm(M.chain(M.T(0,1.6,-.02),M.RY(i*1.047),M.S(.008,.4,1.07))),dk,NC);D(G.sph,Wm(M.chain(M.T(0,2.02,-.02),M.S(.06,.035,.06))),dk,NC);D(G.box,Wm(M.chain(M.T(0,1.78,f*.47),M.RX(f*-.5),M.S(.2,.13,.02))),'#FFFFFF',NC);D(G.cyl16,Wm(M.chain(M.T(0,1.58,f*.5),M.RX(f*.08),M.S(.34,.03,.3))),dk);D(G.cyl16,Wm(M.chain(M.T(0,1.595,f*.5),M.RX(f*.08),M.S(.3,.008,.26))),c,NC)}
 else if(a==3){D(G.sph,Wm(M.chain(M.T(.3,1.8,.16),M.S(.09,.09,.09))),'#FFD23F',{em:.5,cast:false});for(let i=0;i<5;i++){const g=i/5*Math.PI*2;D(G.sph,Wm(M.chain(M.T(.3+Math.cos(g)*.11,1.8+Math.sin(g)*.11,.16),M.S(.075,.075,.05))),c,{em:.3,cast:false})}}
 else if(a==5){for(const s2 of [-1,1])D(G.sph,Wm(M.chain(M.T(s2*.13,1.86,-.08),M.RZ(s2*.5),M.S(.14,.09,.06))),c,{em:.25,cast:false});D(G.sph,Wm(M.chain(M.T(0,1.86,-.06),M.S(.06,.06,.06))),dk,NC)}
 else if(a==6){D(G.box,Wm(M.chain(M.T(.3,1.62,.25),M.RZ(-.5),M.S(.18,.05,.05))),c,{em:.3,cast:false});D(G.sph,Wm(M.chain(M.T(.33,1.68,.28),M.S(.07,.07,.04))),'#FFD23F',{em:.5,cast:false})}
 else if(a==7){const C=['#FF5FA2','#FFD23F','#FFFFFF','#B388FF'];for(let i=0;i<9;i++){const g=-1.3+i*.325;D(G.sph,Wm(M.chain(M.T(Math.sin(g)*.48,1.62+Math.cos(g)*.2,Math.cos(g)*.3-.05),M.S(.075,.075,.075))),C[i%4],{em:.3,cast:false})}for(let i=0;i<8;i++){const g=-1.15+i*.33;D(G.sph,Wm(M.chain(M.T(Math.sin(g)*.47,1.6+Math.cos(g)*.2,Math.cos(g)*.3-.08),M.S(.05,.03,.07))),'#5FA344',NC)}}
 else if(a==4){for(let i=0;i<=10;i++){const g=-1.25+i*.25;D(G.sph,Wm(M.chain(M.T(Math.sin(g)*.49,1.38+Math.cos(g)*.48,.04),M.S(.055,.055,.07))),c,NC)}D(G.sph,Wm(M.chain(M.T(.2,1.82,.1),M.S(.1,.07,.06))),dk,NC)}}
const ARMG={tos:'angkat',hore:'junjung',ketawa:'pinggang',bingung:'garuk'};
function gerakBadan(g,a){const o={y:0,ry:0,rx:0,rz:0,f:0};if(!g||g==='diam')return o;const S1=Math.sin;
 if(g==='tari'){const c=a%2.4;o.y=Math.abs(S1(a*7))*.26;o.ry=S1(a*3.5)*1.1+(c<.7?c/.7*6.283:0);o.rz=S1(a*7)*.2}
 else if(g==='hore'){o.y=Math.abs(S1(a*6))*.5}
 else if(g==='semangat'){o.y=Math.abs(S1(a*9))*.14;o.rz=S1(a*9)*.05}
 else if(g==='ketawa'){o.rx=-.22+S1(a*22)*.05;o.y=Math.abs(S1(a*16))*.05}
 else if(g==='tonjok'){const p=(a*2.6)%1;o.f=p<.25?p/.25*.6:.6*(1-(p-.25)/.75);o.rx=o.f*.4;o.ry=-o.f*.6}
 else if(g==='kena'){const k=Math.exp(-a*2.5);o.rx=-.8*k*Math.cos(a*9);o.f=-.45*k;o.rz=.3*k*S1(a*13);o.y=.12*k*Math.abs(S1(a*9))}
 else if(g==='peluk'){o.f=Math.min(1,a*3)*.22;o.rx=.12}
 else if(g==='tos'){o.y=a<.6?S1(a/.6*Math.PI)*.25:0}
 else if(g==='tepuk'){o.y=Math.abs(S1(a*14))*.04}
 else if(g==='lambai'){o.rz=S1(a*6)*.06}
 else if(g==='bingung'){o.rz=.16;o.ry=S1(a*2)*.2}
 else if(g==='dada'){o.rz=S1(a*3)*.1;o.rx=.08}
 else if(g==='kasih'){o.rx=.18;o.f=.1}
 return o}
let PAYUNG=false;function payungGfx(x,z,c){D(G.cyl16,M.chain(M.T(x+.16,1.05,z),M.S(.025,.95,.025)),'#3A3A3A',{cast:false});D(G.sphHi,M.chain(M.T(x+.16,2.02,z),M.S(.78,.26,.78)),c,{cast:false});D(G.sph,M.chain(M.T(x+.16,2.27,z),M.S(.05,.06,.05)),'#3A3A3A',{cast:false})}
function person(r,x,z,yaw,t,mv,o){if(fpvMancing()&&Math.hypot(x-P.x,z-P.z)<1.3)return;const n0=DL.length;personIsi(r,x,z,yaw,t,mv,o);const nf=nightF(hourNow());if(nf>0&&!INSIDE&&!TOKO)for(let i=n0;i<DL.length;i++){const d=DL[i];if(d.em<.42*nf)d.em=.42*nf}}
function personIsi(r,x,z,yaw,t,mv,o){o=o||{};if(PAYUNG&&!o.lie){let h=0;for(const ch of String(r.u||'x'))h=(h*31+ch.charCodeAt(0))|0;payungGfx(x,z,['#E53935','#2E86DE','#FFD23F','#8E44AD','#2E9E6E','#FF8FB1'][Math.abs(h)%6])}r.__hold=o.hold||null;const GB=gerakBadan(mv?null:o.ges,o.ga||0);r.__ges=ARMG[o.ges]||o.ges||'diam';r.__ex=o.ex||null;r.__nohm=1;r.__ha=1;r.__hs=6;r.__gc=null;
 const bend=o.bend||0;const bob=mv?Math.abs(Math.sin(t*10+(r.ph||0)))*.06:0;const B=o.lie?M.chain(M.T(x,.64,z),M.RX(-Math.PI/2+Math.sin(t*1.6)*.015),M.S(.6,.6,.6)):M.chain(M.T(x+Math.sin(yaw)*GB.f,bob+GB.y+(o.y!=null?o.y:panggungY(x,z)),z+Math.cos(yaw)*GB.f),M.RY(yaw+GB.ry),M.RX(bend+GB.rx),M.RZ(GB.rz),M.S(.6,.6,.6));const Wm=m=>M.mul(B,m);
 const L=AVA.body3D(r,Wm,t,true,mv);if(r.aks===undefined)AVA.acc3D(r,Wm,t,true,L);else aksesori(r,Wm);
 if(o.punggung){/* gitar diselempang di punggung */D(G.box,Wm(M.chain(M.T(0,.95,.02),M.RZ(-.75),M.S(.05,.95,.33))),'#2B1D0E',{cast:false});gitarBadan(Wm(M.chain(M.T(.04,.36,-.42),M.RY(Math.PI),M.RZ(-.55),M.S(1.0,1.0,1.0))),'gitar')}
 if(r.tas&&!o.punggung){const c=r.tas,dk=shade(c,.72);D(G.box,Wm(M.chain(M.T(0,.7,-.34),M.S(.44,.5,.2))),c);D(G.box,Wm(M.chain(M.T(0,.94,-.34),M.S(.47,.09,.23))),dk,{cast:false});
  D(G.box,Wm(M.chain(M.T(0,.56,-.46),M.S(.3,.2,.05))),dk,{cast:false});D(G.box,Wm(M.chain(M.T(0,.64,-.49),M.S(.05,.05,.02))),'#E0B341',{em:.3,cast:false});
  for(const sx of [-1,1])D(G.box,Wm(M.chain(M.T(sx*.15,.78,.2),M.RX(-.25),M.S(.06,.34,.04))),dk,{cast:false})}
 if(o.sweat)for(let k=0;k<2;k++){const q=(t*1.3+k*.5)%1;D(G.sph,M.chain(M.T(x+(k?.25:-.2),1.25-q*.4,z+.1),M.S(.04,.06,.04)),'#8FD3FF',{em:.6,alpha:1-q,cast:false})}}

// ---------- cahaya ----------
const KEYS={night:{top:'#07061C',hor:'#2A2458',sunC:'#4E5894',sky:'#3A4680',gnd:'#1E2640',fog:'#14143A'},
 dawn:{top:'#6A8CE8',hor:'#FFD3A8',sunC:'#FFE0C0',sky:'#C8BCE0',gnd:'#7E8A70',fog:'#E8C8C0'},
 day:{top:'#4AA8F5',hor:'#D8EEFF',sunC:'#FFF1DC',sky:'#94A8C8',gnd:'#6E8458',fog:'#D6ECFF'},
 dusk:{top:'#4A3A9A',hor:'#FF9A6A',sunC:'#FFD7B8',sky:'#E0C8FF',gnd:'#9A8A7A',fog:'#C89090'}};
const SCHED=[[0,'night'],[4.4,'night'],[5.4,'dawn'],[6.3,'day'],[16.9,'day'],[17.5,'dusk'],[18.0,'night'],[24,'night']];
function light(h){h=((h%24)+24)%24;let i=0;while(i<SCHED.length-2&&h>=SCHED[i+1][0])i++;const [h0,k0]=SCHED[i],[h1,k1]=SCHED[i+1];const f=h1>h0?clamp((h-h0)/(h1-h0)):0;const ss=f*f*(3-2*f);const o={};
 for(const k of ['top','hor','sunC','sky','gnd','fog'])o[k]=lerp3(hex(KEYS[k0][k]),hex(KEYS[k1][k]),ss);return o}
let JAMUJI=null;const hourNow=()=>{if(JAMUJI!=null)return JAMUJI;const d=new Date(Date.now()+7*3600e3);return d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600};
// ⏱️ waktu tumbuh tanaman (menit, jam beneran)
const TUMBUH={wortel:30,pewarna:60,tomat:120,gandum:120,stroberi:120,bambu:240,kapas:240,jagung:360,labu:480};
const tumbuhMs=k=>(TUMBUH[k]||120)*60000;
const sisaPanen=c=>!c||c.ripe?0:!c.w?-1:Math.max(0,c.w+tumbuhMs(c.k)-Date.now());
function durStr(ms){const m=Math.max(1,Math.ceil(ms/60000));if(m<60)return m+' menit';const j=Math.floor(m/60),r=m%60;return j+' jam'+(r?' '+r+' mnt':'')}
function jamStr(ms){const d=new Date(Date.now()+ms+7*3600e3);return String(d.getUTCHours()).padStart(2,'0')+':'+String(d.getUTCMinutes()).padStart(2,'0')}

// ---------- render ----------
let VP=null;
M.persp=(fy,a,n,f)=>{const q=1/Math.tan(fy/2);return [q/a,0,0,0,0,q,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]};
let CAMM='dekat';try{CAMM=localStorage.getItem('ks_cam')||'dekat'}catch(e){}
const CAMNM={dekat:'Dekat',lebar:'Lebar',belakang:'Belakang'};
const camBelakang=()=>CAMM==='belakang'&&!INSIDE&&!SPIN&&!INTRO&&S;
const CAMURUT=['dekat','lebar','belakang'],CAMIC={dekat:'🔍',lebar:'🗺️',belakang:'🎥'};function gantiCam(){const i=CAMURUT.indexOf(CAMM);setCam(CAMURUT[(i+1)%3])}
function setCam(m){if($('bKam'))$('bKam').textContent=CAMIC[m]||'🎥';CAMM=m;document.querySelectorAll('#camBar button').forEach(b=>b.classList.toggle('on',b.dataset.c===m));try{localStorage.setItem('ks_cam',m)}catch(e){}if(m!=='belakang')cam.yaw=-.18;else cam.yaw=P.yaw+Math.PI;cam.dist=m==='lebar'?(TOUCH?30:26):(TOUCH?19:17);toast('🎥 Kamera: '+CAMNM[m])}
function project(p){if(!VP)return [-9999,-9999];const x=VP[0]*p[0]+VP[4]*p[1]+VP[8]*p[2]+VP[12],y=VP[1]*p[0]+VP[5]*p[1]+VP[9]*p[2]+VP[13],w=VP[3]*p[0]+VP[7]*p[1]+VP[11]*p[2]+VP[15];if(w<=.05)return [-9999,-9999];return [(x/w*.5+.5)*innerWidth,(1-(y/w*.5+.5))*innerHeight]}
function render(t){
 DL=[];
 const VZ=OVR?'semua':INTRO?(INTRO.x>16.4?'kota':'rumah'):zonaNow(),ZR=VZ!=='kota',ZK=VZ!=='rumah';
 try{if(INSIDE)room(t);else if(TOKO)tokoRoom(t);else{
 D(G.box,M.chain(M.T(OVR?60:26,-.5,OVR?30:22),M.S(OVR?260:100,.5,OVR?190:92)),'#6FB556',{cast:false});
 try{if(ZR){lapakDraw(VISIT?VISIT.u:ME.u);if(!VISIT){tandaTut();hartaGfx(t)}lahanDetail(t);orderGfx(t);kebunHias(.5,20.6,13.4,27.2,3,1);fence();house();lahanLampu();gerbangDraw();trees();for(const [x,z] of [[19,1],[19.5,5.2],[19,9.5],[21.5,3],[21.5,7.5]])D(G.sphHi,M.chain(M.T(x,1.6,z),M.S(1.3,1.2,1.3)),daun('#4CAF50'),{})}if(ZK){path();building(SHOP.studio,t);building(SHOP.benih,t);building(SHOP.roti,t);if(!ZR)trees();plaza(t);wargaHouses();balaiKota(t);papan(t);}}catch(e){lapErr(e,"rnd5")}
 try{if(ZR){const TT=VISIT?VISIT.tiles:S.tiles;for(let x=0;x<FW;x++)for(let z=0;z<FD;z++){try{tileDraw(x,z,TT[x*FD+z]||{},t)}catch(e){lapErr(e,'tile')}}}}catch(e){lapErr(e,"rnd6")}
 try{forage(t,ZR&&!ZK?'rumah':'kota');if(VZ==='semua')forage(t,'rumah');fxDraw();if(ZR&&(VISIT?VISIT.kandang:S.kandang))kandangDraw(t);}catch(e){lapErr(e,"rnd7")}
 try{cuacaFx(t,ZK?'kota':'rumah');if(S.cuaca==='hujan')for(let i=0;i<80;i++){const x=cam.tx+((i*7.13)%26)-13,z=cam.tz+((i*3.71)%22)-11,y=6-((t*9+i*1.37)%6.5);D(G.box,M.chain(M.T(x,y,z),M.S(.025,.4,.025)),'#9FD8FF',{em:.4,alpha:.55,cast:false})}}catch(e){lapErr(e,"rnd8")}}
 // petak sasaran
 if(!UI.busy&&!INSIDE&&!(VISIT&&P.x<16.4)){const tg=target();if(tg&&ti(tg[0],tg[1]))D(G.box,M.chain(M.T(tg[0]+.5,.07,tg[1]+.5),M.S(1.0,.02,1.0)),'#FFFFFF',{em:1,alpha:.35,cast:false});if(CHG&&CHG.on){const pc=casP();for(const [ax,az] of petakArea(CHG.c.al))if(ti(ax,az))D(G.box,M.chain(M.T(ax+.5,.08,az+.5),M.S(.96,.025,.96)),pc>=1?'#FFD23F':'#FFFFFF',{em:1,alpha:.25+pc*.35,cast:false})}}
 // pemain
 vilGfx(t,VZ);petGfx(t);PAYUNG=S.cuaca==='hujan'&&!INSIDE&&!TOKO&&!BUS;
 const tl=TOOLS[S.tool];const hold=SPIN||(zonaNow()==='kota'&&!INSIDE)?null:S.sel?'benih':tl.hold;const swing=t<P.actT;
 if(TIDUR&&INSIDE){person(PR,BED[0],BED[1]+.55,0,t,false,{ex:'merem',ges:'tidur',lie:true});bx(BED[0],.6,BED[1]+.42,1.5,.2,.95,'#3E6FB0');bx(BED[0],.8,BED[1]-.03,1.5,.03,.12,'#FFFFFF')}else if(!BUS&&!fpvMancing())person(PR,P.x+(P.getar?Math.sin(t*70)*.02*P.getar:0),P.z+(P.getar?Math.cos(t*63)*.015*P.getar:0),P.yaw,t,Math.hypot(P.vx,P.vz)>.05&&!P.jy,{y:panggungY(P.x,P.z)+(P.jy||0),punggung:zonaNow()==='kota'&&!INSIDE&&!TOKO&&S.seni==='musik'&&!JAMG()&&!(P.gesT>t&&P.ges==='gitar')&&!SHOW,hold:JAMG()?'gitar':HELD?null:P.gesT>t?(P.ges==='gitar'||P.ges==='kamera'?P.ges:CHG&&CHG.on?hold:null):hold,ges:HELD?'angkat':JAMG()?'gitar':P.gesT>t?P.ges:swing?(zonaNow()==='kota'&&!INSIDE?'pencet':'palu'):'diam',ga:JAMG()?t:t-(P.gesS||0),ex:P.exT>t?P.ex:S.E<30?'lemas':S.E<60?'netral':'senyum',bend:S.E<30?.25:0,sweat:(S.E<60&&S.E>=30)||(CHG&&CHG.on)});
 if(!INSIDE){if(PNPC.show&&(VZ==='semua'||(PNPC.x<16.4)===(VZ==='rumah')))person(PRES,PNPC.x,PNPC.z,PNPC.yaw,t,Math.hypot(PNPC.tx-PNPC.x,PNPC.tz-PNPC.z)>.05,{ges:UI.talking=='pres'?'tunjuk':'diam',ex:'senyum'});
 if(ZK){for(const n of NPCS)if(!n.toko&&!n.vil)person(n,n.x,n.z,n.yaw,t,false,{ex:'senyum',ges:n.ges});
 if(zonaNow()==='kota'&&!INSIDE&&!TOKO){try{pasarMalamGfx()}catch(e){}try{ikanGfx(performance.now()/1000);joranGfx(performance.now()/1000)}catch(e){}}for(const r of OTH.values()){if(!isFinite(r.yaw))r.yaw=0;if(!isFinite(r.x)||!isFinite(r.z)){r.x=r.tx||37;r.z=r.tz||6}try{person(r,r.x,r.z,r.yaw,t,r.mv,{hold:(r.g==='gitar'||r.g==='kamera')&&(Date.now()-SKEW-(r.gt||0))<4000?r.g:null,ex:r.g==='kena'?'kaget':'senyum',ges:r.g&&(Date.now()-SKEW-(r.gt||0))<(r.g==='tari'?6000:r.g==='gitar'||r.g==='kamera'?4000:2500)?r.g:'diam',ga:(Date.now()-SKEW-(r.gt||0))/1000});r.drawT=t}catch(e){lapErr(e,'oth')}}
 for(const w of JALAN.filter((w,i)=>i<jalanAktif()&&(!LITE||i<3||w.nonton)))if(OVR||Math.abs(w.x-cam.tx)<16&&Math.abs(w.z-cam.tz)<16)person(w,w.x,w.z,w.yaw,t,w.mv&&!(w.gT>t),{ex:w.g==='kena'&&w.gT>t?'kaget':'senyum',ges:w.gT>t?w.g:'diam',ga:t-(w.gS||0)})}}}catch(e){lapErr(e,"scene")}
 // ---- GL ----
 const hr=INSIDE||TOKO?12.5:hourNow();const L=light(hr);{const hn=hourNow(),nf=nightF(hn);if((INSIDE||TOKO)&&nf>0){const W=[1,.86,.66];for(const k of ['sunC','sky','gnd']){const s=k==='sunC'?1-.38*nf:1-.22*nf;L[k]=L[k].map((v,i)=>v*s*(1-nf+nf*W[i]))}L.top=L.top.map(v=>v*(1-.75*nf));L.hor=L.hor.map(v=>v*(1-.6*nf))}}lampuMalam();if(!INSIDE&&S.cuaca&&S.cuaca!=='cerah'){const f=S.cuaca==='hujan'?.68:.86;for(const k of ['top','hor','sunC','sky','gnd'])L[k]=L[k].map(v=>v*f)}
 const sunA=clamp((hr-6)/13);const sun=norm([-.6+sunA*1.2,.95,.7]);
 const lc=[P.x,0,P.z];const LV=M.look(add(lc,scl(sun,30)),lc,[0,1,0]);const LP=M.ortho(-18,18,-18,18,1,70);const LVP=M.mul(LP,LV);
 if(true){SHDONE=1;gl.bindFramebuffer(gl.FRAMEBUFFER,shFB);gl.viewport(0,0,SHS,SHS);gl.clearColor(1,1,1,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
 gl.useProgram(P_DEPTH.p);gl.uniformMatrix4fv(P_DEPTH.u.uLVP,false,LVP);
 if(!LITE)for(const d of DL){if(!d.cast||d.alpha<1||d.tex)continue;bindGeo(d.g);gl.uniformMatrix4fv(P_DEPTH.u.uM,false,d.m);gl.drawArrays(gl.TRIANGLES,0,d.g.n)}
 }gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.disable(gl.DEPTH_TEST);gl.useProgram(P_SKY.p);gl.uniform3fv(P_SKY.u.uTop,L.top);gl.uniform3fv(P_SKY.u.uHor,L.hor);bindGeo(skyQ);gl.drawArrays(gl.TRIANGLES,0,6);gl.enable(gl.DEPTH_TEST);
 const asp=W/H;const cp=[cam.tx+Math.sin(cam.yaw)*Math.cos(cam.pitch)*cam.dist,cam.ty+Math.sin(cam.pitch)*cam.dist,cam.tz+Math.cos(cam.yaw)*Math.cos(cam.pitch)*cam.dist];
 if(fpvMancing()){const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw),eye=[P.x+fx*.15,1.55,P.z+fz*.15];const tb=REEL||FISH.ph==='gigit'?[FISH.bx,.05,FISH.bz]:[FISH.bx,.15,FISH.bz];const lk=[eye[0]+(tb[0]-eye[0])*.85,eye[1]+(tb[1]-eye[1])*.7-.1,eye[2]+(tb[2]-eye[2])*.85];cp[0]=eye[0];cp[1]=eye[1];cp[2]=eye[2];VP=M.mul(M.persp(REEL?.95:1.05,asp,.05,260),M.look(eye,lk,[0,1,0]))}
 else if(camBelakang()){const ex=P.x+Math.sin(cam.yaw)*5,ez=P.z+Math.cos(cam.yaw)*5;cp[0]=ex;cp[1]=2.9;cp[2]=ez;VP=M.mul(M.persp(1.05,asp,.1,260),M.look(cp,[P.x-Math.sin(cam.yaw)*1.5,1.0,P.z-Math.cos(cam.yaw)*1.5],[0,1,0]))}
 else{const tg3=[cam.tx,cam.ty,cam.tz];const far=add(tg3,scl(norm(sub(cp,tg3)),80));const V=M.look(far,tg3,[0,1,0]);const hh=HALF(cam.dist*ZM)*(asp<1?1:.8);VP=M.mul(M.ortho(-hh*asp,hh*asp,-hh,hh,1,220),V)}
 const u=P_MAIN.u;gl.useProgram(P_MAIN.p);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uLVP,false,LVP);gl.uniform3fv(u.uSun,sun);gl.uniform3fv(u.uSunC,L.sunC);
 gl.uniform3fv(u.uSky,L.sky);gl.uniform3fv(u.uGnd,L.gnd);gl.uniform3fv(u.uFog,L.fog);gl.uniform1f(u.uFogN,140);gl.uniform1f(u.uFogF,300);gl.uniform3fv(u.uCam,cp);gl.uniform1f(u.uShRes,SHS);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,shTex);gl.uniform1i(u.uSh,0);gl.uniform1i(u.uTex,1);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 for(const d of [...DL.filter(d=>d.alpha>=1),...DL.filter(d=>d.alpha<1)]){if(!d.g||!d.m||!d.c||d.c.length<3||!isFinite(d.c[0]))continue;bindGeo(d.g);gl.uniformMatrix4fv(u.uM,false,d.m);gl.uniformMatrix3fv(u.uNM,false,M.normal(d.m));gl.uniform3fv(u.uC,d.c);gl.uniform1f(u.uEm,d.em);gl.uniform1f(u.uAlpha,d.alpha);
  gl.uniform1f(u.uShOn,d.em>=1?0:1);gl.uniform1f(u.uNoFog,d.nofog||0);if(d.tex){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,d.tex);gl.uniform1f(u.uTexOn,1)}else gl.uniform1f(u.uTexOn,0);gl.depthMask(d.alpha>=1);gl.drawArrays(gl.TRIANGLES,0,d.g.n)}
 gl.depthMask(true);
 tags(t)}
// label HTML
// 🗺️ papan peta di gerbang masuk kota (dari lahan): ini kota, ini isinya
let texPeta=null;function petaMasuk(){if(!OVR&&(Math.abs(cam.tx-19)>30||Math.abs(cam.tz-4)>30))return;const x=18.3,z=2.6,NC={cast:false};
 if(!texPeta)texPeta=texFromCanvas(papanTex([['🎨 SELAMAT DATANG DI KOTA SENI',40,26,'#FFD23F'],['⛲ Alun-alun · 🛍️ Pasar · 🖼️ Pameran  →',88,21],['🌱 Benih · 🥐 Roti · 🎨 Studio  ↑ utara',124,21],['🎤 Panggung · 🎸 Studio Band  → timur',160,21],['🏘️ Kompleks · 🎣 Danau  ↓ selatan',196,21],['🧭 Bingung? Pencet tombol PERGI',240,22,'#7CFF8A']],512,272,'#1E2A44'));
 for(const q of [-1.3,1.3])bx(x+q,0,z,.14,2.6,.14,'#5B3A1E');D(G.box,M.chain(M.T(x,1.75,z+.08),M.S(2.9,1.55,.06)),'#FFFFFF',{tex:texPeta,em:.55,cast:false});bx(x,2.55,z,3.1,.14,.3,'#B5523B')}
// 🗺️ papan nama mengambang di atas tempat penting kota: biar orang ngerti ini tempat apa & buat apa
const LMK=()=>[['🌱','Toko Benih','beli benih',SHOP.benih.x,SHOP.benih.z,3.6],['🥐','Toko Roti','isi tenaga',SHOP.roti.x,SHOP.roti.z,3.6],['🎨','Studio','bikin karya',SHOP.studio.x,SHOP.studio.z,3.6],['🎸','Studio Band','main musik bareng',STB.x,STB.z,3.8],['🎤','Panggung Festival','tampil & nonton konser',PANGGUNG.x,PANGGUNG.z,2.6],['🏛️','Balai Kota','tempat President',KANTOR.x,KANTOR.z,3.4],['⛲','Alun-alun','lempar koin & nongkrong',PLAZA[0],PLAZA[1],2.6],['🛍️','Pasar Warga','jual-beli karya',PAPAN.pasar[0],PAPAN.pasar[1],2.2],['🖼️','Pameran','lihat karya warga',PAPAN.pameran[0],PAPAN.pameran[1],2.2],['🏗️','Proyek Kota','setor bahan bareng',PAPAN.proyek[0],PAPAN.proyek[1],2.2],['🏆','Lomba Lahan','juara mingguan',LOMBAP[0],LOMBAP[1],2.2],['🎣','Danau','mancing ikan',35.4,18.4,1.6],['🏘️','Kompleks Warga','pilih & hias rumah',GERBANGK[0],GERBANGK[1],3],['🚌','Halte Bus','pindah cepat',HALTEK[0],HALTEK[1],2.6],['📡','Menara Siaran','seri KENAPA SIH?',MENARA.x,MENARA.z,4],['🌳','Taman Kota','jalan-jalan',TAMAN.cx,TAMAN.cz,3]];
function lmkTag(){const ok=S&&zonaNow()==='kota'&&!INSIDE&&!TOKO&&!UI.busy&&!OVR&&!BUS,L=LMK();const d=L.map((l,i)=>[i,Math.hypot(l[3]-P.x,l[4]-P.z)]).filter(([i,dd])=>dd>6&&dd<22).sort((a,b)=>a[1]-b[1]).slice(0,2).map(x=>x[0]);
 L.forEach((l,i)=>{const on=ok&&d.includes(i);tag('lmk'+i,l[0]+' '+l[1]+'\n'+l[2],on?[l[3],l[5],l[4]]:null,'lmk')})}
const TG=new Map(),TAGR={oth:4.5,jalan:4,home:5,undefined:4.5};function tag(k,txt,p,cls){if(p&&TAGR[cls]&&S&&!OVR&&Math.hypot(p[0]-P.x,p[2]-P.z)>TAGR[cls])p=null;let el=TG.get(k);if(!el){el=document.createElement('div');el.className='tag '+(cls||'');$('tags').appendChild(el);TG.set(k,el)}if(!p){el.style.display='none';return}const s=project(p);el.style.display='';const hw=cls==='vilsay'?Math.min(110,innerWidth*.3):0;el.style.left=(hw?Math.max(hw+6,Math.min(innerWidth-hw-6,s[0])):s[0])+'px';el.style.top=s[1]+'px';if(el.textContent!==txt)el.textContent=txt}
function tags(t){antreTag();makanTag();lmkTag();tag('pres','PRESIDENT',PNPC.show&&!INSIDE&&(PNPC.x<16.4)===(zonaNow()==='rumah')?[PNPC.x,1.55,PNPC.z]:null,'pres');for(const n of NPCS)tag(n.u,n.nm+(TOKOH[n.u]?' ❤️'+hatiOf(n.u):''),(n.toko?TOKO===n.toko:!TOKO)&&!(n.vil&&(INSIDE||OVR))&&Math.hypot(n.x-P.x,n.z-P.z)<9?[n.x,n.vil?1.75:1.85,n.z]:null);
 tag('me','',null);// nama & level sendiri nggak ditampilin di atas avatar (ada di HUD)
 tag('emo-me',MY.e||'',MY.e&&Date.now()-MY.eAt<5000&&!INSIDE?[P.x,2.35,P.z]:null,'emo');
 JALAN.forEach((w,i)=>tag('j'+i,'@'+w.u,!INSIDE&&Math.hypot(w.x-P.x,w.z-P.z)<7?[w.x,1.55,w.z]:null,'jalan'));
 for(const r of OTH.values()){tag('o:'+r.u,(r.seni&&SENI[r.seni]?SENI[r.seni].ic:'')+(r.lv>1||r.seni?'Lv'+(r.lv||1)+' ':'')+(DON.donatur.has(r.u)?'💛 ':'')+'@'+r.u,r.drawT&&performance.now()/1000-r.drawT<.4?[r.x,1.55,r.z]:null,DON.donatur.has(r.u)?'oth don':'oth');tag('oe:'+r.u,r.e||'',r.e&&Date.now()-SKEW-(r.et||0)<5000?[r.x,2.35,r.z]:null,'emo')}
 {const ada=new Set();const ci=distrikDi(P.x,P.z);if(ci>=0&&zonaNow()==='kota'&&!INSIDE&&!TOKO)for(let r=0;r<RBAR;r++){if(Math.abs(RSZc(ci,r)-3.6-P.z)>7)continue;for(let c=0;c<RKOL;c++){const n=r*RKOL+c;if(n>=RMAX)break;const h=rumahPos(RCL[ci][0],n);if(Math.hypot(h.x-P.x,h.z-P.z)>7)continue;const u=houseOf(h),id='h'+ci+'_'+n;ada.add(id);tag(id,(u?'🏠 @'+u:'🏷️ Tersedia')+' · '+alamat(h.b,n),[h.x,2.9,h.z],u===ME.u?'home me':'home')}}for(const id of HTAG)if(!ada.has(id))tag(id,'',null);HTAG=ada}
 const ar=$('arrow');wayStep();let tp=TUT.target()||(WAY?[WAY.p[0],1.8,WAY.p[1]]:null);if(tp&&!INSIDE){const ik=zonaNow()==='kota';if((tp[0]>16.4)!==ik){if(ik){const h=myHouse();tp=[h.x,2.2,h.z+1.4]}else tp=[15.8,1.8,5.25]}}else if(tp&&INSIDE&&tp[0]>16.4){tp=[RDOOR[0],1.4,RDOOR[1]]}if(tp&&!UI.busy){const s=project([tp[0],tp[1]||1.4,tp[2]]);ar.classList.remove('hide');ar.style.left=Math.max(20,Math.min(innerWidth-20,s[0]))+'px';ar.style.top=Math.max(110,Math.min(innerHeight-230,s[1]))+'px'}else ar.classList.add('hide')}

// ---------- input ----------
const KEY=new Set();let JOY=[0,0];
addEventListener('keydown',e=>{const tg=e.target;if(tg&&(/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable))return;const k=e.key.toLowerCase();KEY.add(k);if(UI.dlg&&(k==' '||k=='e'||k=='enter')){dlgNext();e.preventDefault();return}if(UI.busy)return;if(k==' '||k=='e'){const c=pintar();if(c)jalanin(c);e.preventDefault()}if(k=='f')rodaBuka(rodaGaya(),innerWidth-80,innerHeight-80,true);if(k=='r'){const c=pintar();if(c&&c.k==='orang')rodaBuka(rodaOrang(c.r,c.npc),innerWidth-80,innerHeight-80,true)}if(k=='escape')rodaTutup();if(k=='i'||k=='tab'){openTas();e.preventDefault()}});
addEventListener('keyup',e=>KEY.delete(e.key.toLowerCase()));
addEventListener('keydown',e=>{const tg=e.target;if(tg&&/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))return;if(e.key.toLowerCase()==='q'||e.key==='Shift')lompat()});
function lompat(){if(!S||UI.busy||BUS||TIDUR||(P.jy||0)>0)return;P.jv=5.4;P.jy=.001;sfx('pop');buzz(8)}
function lompatStep(dt){if(!P.jy)return;P.jv-=15*dt;P.jy+=P.jv*dt;if(P.jy<=0){P.jy=0;P.jv=0;burst(P.x,.05,P.z,['#E8D5A8','#FFFFFF'],5,.6,1,.04)}}
{const j=$('joy'),kn=$('knob');let id=null,c=null;const R=50;
 j.addEventListener('pointerdown',e=>{id=e.pointerId;const b=j.getBoundingClientRect();c=[b.left+b.width/2,b.top+b.height/2];j.setPointerCapture(id);mv(e)});
 const mv=e=>{if(e.pointerId!==id)return;let dx=e.clientX-c[0],dy=e.clientY-c[1];const l=Math.hypot(dx,dy);if(l>R){dx*=R/l;dy*=R/l}kn.style.transform=`translate(${dx}px,${dy}px)`;JOY=[dx/R,dy/R]};
 j.addEventListener('pointermove',mv);const up=e=>{if(e.pointerId!==id)return;id=null;JOY=[0,0];kn.style.transform=''};j.addEventListener('pointerup',up);j.addEventListener('pointercancel',up)}
$('bPakai').onclick=()=>{if(UI.dlg)return dlgNext();if(!UI.busy)usePakai()};$('bAlat').onclick=()=>{if(!UI.busy)nextTool()};$('bTas').onclick=()=>{if(!UI.busy)openTas()};$('bKam').onclick=()=>{if(!UI.busy)gantiCam()};$('bPergi').onclick=()=>{try{localStorage.pergiOk=1}catch(e){}$('bPergi').classList.remove('nyala');if(!UI.busy&&S)panelPergi()};try{if(!localStorage.pergiOk)$('bPergi').classList.add('nyala')}catch(e){}
$('dlg').onclick=()=>dlgNext();
$('bMute').onclick=()=>{audioOn();setMute(!MUTE)};
$('vLike').onclick=()=>sukaLahan();$('vKado').onclick=()=>{if(VISIT)panelKado(VISIT.u)};$('vTamu').onclick=()=>{if(VISIT)panelTamu(VISIT.u)};
$('bMenu').onclick=()=>{if(S&&!UI.busy)menu()};$('cekChip').onclick=()=>{if(S&&!UI.busy)infoCek(false)};{let pb=false;try{pb=localStorage.getItem('ks_pin')==='1'}catch(e){}const setPin=v=>{pb=v;$('pintas').classList.toggle('hide',!v);$('bPintas').classList.toggle('buka',v);try{localStorage.setItem('ks_pin',v?'1':'0')}catch(e){}};setPin(pb);$('bPintas').onclick=()=>{setPin(!pb);sfx('pop')}}$('babCard').onclick=()=>{if(S&&!UI.busy)panelMisi()};$('bProfil').onclick=()=>{if(S&&!UI.busy)profil()};$('hLv').onclick=()=>{if(S&&!UI.busy)profil()};
$('mini').onclick=()=>{if(S&&!UI.busy)peta()};$('miniNm').onclick=()=>{if(WAY){WAY=null;toast('Tujuan dihapus')}else if(S&&!UI.busy)peta()};$('bChat').onclick=()=>{if(S&&!UI.busy)bukaChat()};$('bDon').onclick=()=>{if(S&&!UI.busy)panelDonasi()};$('chatLog').onclick=()=>{if(S&&!UI.busy)bukaChat()};$('bOvrMini').onclick=()=>lihatKota();$('bOvrX').onclick=tutupOvr;
document.querySelectorAll('#camBar button').forEach(b=>{b.classList.toggle('on',b.dataset.c===CAMM);b.onclick=()=>setCam(b.dataset.c)});
$('bCam').onclick=()=>{const L=['dekat','lebar','belakang'];setCam(L[(L.indexOf(CAMM)+1)%3])};
$('bPeta').onclick=()=>{if(S&&!UI.busy)peta()};
$('bMisi').onclick=()=>{if(S&&!UI.busy)panelMisi()};
$('emoBar').innerHTML=['👋','❤️','👏','😂','🔥','🎵'].map(e=>`<button>${e}</button>`).join('');$('emoBar').querySelectorAll('button').forEach(b=>b.onclick=()=>kirimEmo(b.textContent));setMute(MUTE);

// ---------- UI ----------
const UI={busy:false,dlg:null,talking:null};
let toastT=0;function toast(s){if(MASAL)return;const el=$('toast');el.textContent=s;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),Math.min(3000,1400+String(s).length*22))}
$('toast').addEventListener('pointerdown',()=>{$('toast').classList.remove('on')});
// 💡 penjelasan fitur: tiap tombol pertama kali dipencet, muncul kartu kecil "ini buat apa"
const TIPTB={bTas:['🎒 Tas','Isi barang lo: hasil panen, benih, karya. Dari sini bisa pakai, pajang, atau kasih ke temen.'],bPergi:['🧭 Pergi','Pilih tujuan (toko, studio, lahan temen). Nanti ada panah kuning yang nunjukin jalan.'],bLompat:['⤴️ Lompat','Buat loncatin pagar tanaman & lewat jalan pintas.'],bEmo:['😊 Gaya','Pamer gaya & emoji ke warga lain yang lagi online.'],bBenih:['🌱 Benih','Pilih benih yang mau ditanam. Abis itu pencet tombol hijau di petak kosong.'],bMenu:['📋 Menu','Misi, koleksi, pesanan warga, lomba, teman, hadiah harian, semuanya di sini.'],bAksi:['🟢 Tombol Aksi','Tulisannya berubah sesuai yang ada di depan lo: tanam, siram, panen, ngobrol, masuk toko.'],bKam:['🔍 Kamera','Ganti kamera: dekat, lebar, atau dari belakang.']};
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||!TIPTB[b.id])return;let sudah={};try{sudah=JSON.parse(localStorage.getItem('ks_tip')||'{}')}catch(_){}if(sudah[b.id])return;sudah[b.id]=1;try{localStorage.setItem('ks_tip',JSON.stringify(sudah))}catch(_){}
 let el=$('tipTombol');if(!el){el=document.createElement('div');el.id='tipTombol';el.onclick=()=>el.remove();document.body.appendChild(el)}const [j,d]=TIPTB[b.id];el.innerHTML='<b>'+j+'</b>'+d+'<div style="opacity:.6;font-size:10px;margin-top:3px">ketuk buat tutup</div>';clearTimeout(el._t);el._t=setTimeout(()=>el.remove(),6500)},true);
// suara President: file /main/suara/<kode>.mp3 diputar kalau ada (kode = sidik kalimat, lihat main/suara/NASKAH.md)
let VO=new Set(),voA=null;fetch('/main/suara/daftar.json').then(r=>r.ok?r.json():{ada:[]}).then(d=>{VO=new Set(d.ada||[])}).catch(()=>{});
function voKey(t){let h=5381;for(let i=0;i<t.length;i++)h=((h*33)^t.charCodeAt(i))>>>0;return 'p'+h.toString(36)}
function voice(t){if(voA){voA.pause();voA=null}if(UI.dlg&&UI.dlg.who==='PRESIDENT')playVO(t)}
function playVO(t){if(voA){voA.pause();voA=null}if(MUTE)return;const k=voKey(t);if(!VO.has(k))return;voA=new Audio('/main/suara/'+k+'.mp3');voA.volume=.95;voA.play().catch(()=>{})}
function showLine(t){$('dText').textContent=t;voice(t)}
function say(lines,who,done){sfx('buka');UI.dlg={lines:lines.slice(),done,who:who||'PRESIDENT'};UI.busy=true;UI.talking=who?null:'pres';$('dName').textContent=UI.dlg.who;$('dlg').classList.remove('hide');showLine(UI.dlg.lines.shift())}
function dlgNext(){if(!UI.dlg)return;if(UI.dlg.lines.length){sfx('buka');showLine(UI.dlg.lines.shift());return}if(voA){voA.pause();voA=null}const d=UI.dlg.done;UI.dlg=null;UI.busy=false;UI.talking=null;$('dlg').classList.add('hide');if(d)d()}
function panel(title,html,onX){$('pTitle').textContent=title;$('pBody').innerHTML=html;$('panel').classList.remove('hide');UI.busy=true;if(S&&!SPIN&&!OVR&&!SHOW&&!JAM&&!TIDUR&&!BUS){$('panel').classList.add('sheet');if(!CAMF&&!/CLUSTER|KOMPLEKS|MENU|PERGI|MISI|LOMBA|KOLEKSI|TEMAN|PETA/i.test(title))fokusAvatar()}$('pX').onclick=()=>{closePanel();if(onX)onX()}}
function closePanel(){$('panel').classList.add('hide');$('panel').classList.remove('sheet');UI.busy=false;if(HPREV)hiasBatal();lepasFokus()}
// 🎥 kamera fokus pas interaksi: panel turun ke bawah, kamera nyorot avatar (atau rumah pas hias)
let CAMF=null;
function fokusKam(o){const old=CAMF?CAMF.old:{yaw:cam.yaw,pitch:cam.pitch,dist:cam.dist,ty:cam.ty};CAMF=Object.assign({old},o)}
function fokusAvatar(){const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);fokusKam({x:P.x-fx*1.6,z:P.z-fz*1.6,yaw:P.yaw+Math.PI,pitch:.5,dist:TOUCH?8:7,ty:.6})}
function lepasFokus(){if(!CAMF)return;const o=CAMF.old;CAMF=null;if(o){cam.yaw=o.yaw;cam.pitch=o.pitch;cam.dist=o.dist;cam.ty=o.ty}}
function isBday(){if(!S||!S.bday)return false;const q=tgl(S.day);return q.m===S.bday.m&&q.d===((S.bday.d-1)%7)+1}
function junk(tiles){let n=0;for(const T of tiles)if(T.t)n++;return n}
function pulih(){const j=junk(S.tiles);let pl=0;for(const T of S.tiles)if(T.c)pl++;return Math.round(60*Math.max(0,1-j/Math.max(1,S.j0||j))+40*Math.min(1,pl/96))}
function pulihBar(){const p=pulih();return `<div class="pulih"><div>🌱 Lahan Pulih <b>${p}%</b></div><div class="bar"><i style="width:${p}%"></i></div><small>Bersihin rumput, batu, tunggul (60%) + tanami petak (40%).</small></div>`}
function hud(){if($('bLewatTut'))$('bLewatTut').classList.toggle('hide',!(S&&S.tut>=1&&S.tut<99));const q=tgl(S.day);$('hDay').textContent=MUSIM_IC[q.m]+' '+MUSIM[q.m]+' · '+q.d+'/7'+(isBday()?' 🎂':'');const hn=hourNow(),hh=Math.floor(hn),mm=Math.floor((hn-hh)*60);$('hTime').firstChild.nodeValue=String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+' ';$('hWx').textContent=S.cuaca==='hujan'?'🌧️':hourNow()>=18||hourNow()<5.4?'🌙':S.cuaca==='berawan'?'⛅':'☀️';$('hMoney').textContent='💰 '+S.money;
}

// ---------- aksi ----------
let TGT=null,MASAL=0,CHG=null;
// tutorial: tombol bulet otomatis ngincer petak yang ditandain kalau lo udah deket (nggak perlu pas ngadep)
function tutTiles(){if(!S||S.tut<1||S.tut>5||INSIDE||VISIT||TOKO||zonaNow()!=='rumah')return [];const f=[null,T=>T.t==='weed',T=>!T.til&&!T.t,T=>T.til&&!T.c,T=>T.c&&!T.wet,T=>T.c&&T.c.ripe][S.tut],L=[];
 for(let x=STARTER.x0;x<STARTER.x1;x++)for(let z=STARTER.z0;z<STARTER.z1;z++){const T=ti(x,z);if(T&&f(T))L.push([x,z,Math.hypot(x+.5-P.x,z+.5-P.z)])}return L.sort((a,b)=>a[2]-b[2])}
// petak tutorial nyala kuning kedip
function tandaTut(){const L=tutTiles();if(!L.length)return;const k=.5+.5*Math.sin(performance.now()/220),y=.06;for(const [x,z] of L){const cx=x+.5,cz=z+.5,c='#FFD23F',o={em:.9,cast:false};
 bx(cx,y,cz-.46,1,.05,.08,c,o);bx(cx,y,cz+.46,1,.05,.08,c,o);bx(cx-.46,y,cz,.08,.05,1,c,o);bx(cx+.46,y,cz,.08,.05,1,c,o);bx(cx,.035,cz,.84*(.85+.15*k),.02,.84*(.85+.15*k),'#FFF3A0',{em:.5+.4*k,cast:false})}}
function target(){if(TGT)return TGT;{const L=tutTiles();if(L.length&&L[0][2]<2.4){const [x,z]=L[0];if(L[0][2]>.35)P.yaw=Math.atan2(x+.5-P.x,z+.5-P.z);return [x,z]}}const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);return [Math.floor(P.x+fx*.85),Math.floor(P.z+fz*.85)]}
function nextTool(){if(S.sel){S.sel=null}else S.tool=(S.tool+1)%TOOLS.length;hud();toast(S.sel?'Benih':TOOLS[S.tool].ic+' '+TOOLS[S.tool].nm)}
function tire(n){S.E-=n;if(S.day===1&&S.E<5)S.E=5;if(S.E<=0)faint()}
function usePakai(){if(INSIDE)return toast('Alat dipakai di luar rumah ya');if(VISIT&&P.x<16.4){if(S.sel)return toast('Di lahan @'+VISIT.u+' nggak bisa nanem');const tk=TOOLS[S.tool].k;if(tk==='siram')return bantuSiram();if(tk==='sabit'||tk==='kapak'||tk==='palu')return bantuBersih(tk);return toast('Di lahan @'+VISIT.u+' lo bisa bantu SIRAM atau BERSIHIN (sabit, palu, kapak)')}const [x,z]=target();const T=ti(x,z);P.actT=performance.now()/1000+.35;if(!MASAL&&!(P.exT>performance.now()/1000)){P.ex=S.sel?'senyum':['semangat','senyum','teriak','semangat','teriak','senyum'][S.tool]||'semangat';P.exT=performance.now()/1000+.45}
 if(S.sel){const k=S.sel;if(!S.inv[k+'_b']){S.sel=null;hud();return toast('Benih habis')}
  if(!MUSIMC[k].includes(tgl(S.day).m))return toast(CROP[k].nm+' nggak bisa ditanam di musim '+MUSIM[tgl(S.day).m]);
  if(!(T&&T.til&&!T.c&&!T.t))return toast(T&&T.c?'Udah ada tanaman di situ':'Cangkul tanahnya dulu ya');T.c={k,age:0,ripe:0};if(T.wet)T.c.w=Date.now();S.inv[k+'_b']--;if(!S.inv[k+'_b']){delete S.inv[k+'_b'];S.sel=null}hud();sfx('tanam');burst(x+.5,.2,z+.5,['#3E2A18','#7FBF5A'],10,1.4,1.4,.05);buzz(12);floatTxt('🌱',x+.5,.8,z+.5);if(!MASAL&&S.tut>=99)toast(CROP[k].ic+' Ketanem · '+(T.wet?'siap panen jam '+jamStr(tumbuhMs(k)):'siram biar tumbuh ('+durStr(tumbuhMs(k))+')')+' · sisa '+(S.inv[k+'_b']||0)+' biji');else if(!MASAL)toast(CROP[k].ic+' Ketanem · sisa '+(S.inv[k+'_b']||0)+' biji');TUT.ev('tanam');return}
 const tl=TOOLS[S.tool];const tc=tl.cost/(lvAlat(tl.k)>1?2:1);sfx(tl.k);{const f=TOOLFX[tl.k];if(f&&T)burst(x+.5,.15,z+.5,f[0],f[1],f[2],f[3],f[4]);buzz(tl.k=='kapak'||tl.k=='palu'?25:10);if((tl.k=='kapak'&&T&&T.t=='stump')||(tl.k=='palu'&&T&&T.t=='rock'))SHAKE=.18}if(!T){tire(tc*.5);return}
 if(tl.k=='cangkul'){if(T.t)return toast(T.t=='weed'?'Pakai sabit buat rumput':T.t=='rock'?'Pakai palu buat batu':'Pakai kapak buat tunggul');if(T.c)return;if(!T.til){T.til=1;tire(tc);TUT.ev('cangkul');if(S.tut>=99&&Math.random()<.18){addInv('tanahliat',1);toast('+1 🟤 Tanah liat')}}else{T.til=0;T.wet=0;tire(tc*.5);toast('↩️ Tanahnya diratain lagi')}}
 else if(tl.k=='siram'){if(T.til&&!T.wet){T.wet=1;if(T.c&&!T.c.ripe){T.c.kering=0;if(!T.c.w)T.c.w=Date.now();if(!MASAL&&S.tut>=99)toast('💧 '+CROP[T.c.k].ic+' '+CROP[T.c.k].nm+' tumbuh · siap panen jam '+jamStr(sisaPanen(T.c)))}TUT.ev('siram');misiEv('siram')}tire(tc)}
 else if(tl.k=='sabit'){if(T.t=='weed'){T.t='';TUT.ev('rumput')}else if(T.c&&!T.c.ripe){const nm=CROP[T.c.k].nm;T.c=null;burst(x+.5,.3,z+.5,['#7FBF5A','#3E2A18'],12,1.4,1.8,.05);if(!MASAL)toast('✂️ Bibit '+nm+' dibabat. Tanahnya bisa ditanam lagi')}tire(tc)}
 else if(tl.k=='kapak'){if(T.t=='stump'){T.hp-=lvAlat('kapak');if(T.hp<=0){T.t='';addInv('kayu',3);toast('+3 Kayu')}}tire(tc)}
 else if(tl.k=='palu'){if(T.t=='rock'){T.hp-=lvAlat('palu');if(T.hp<=0){T.t='';addInv('batu',1);toast('+1 Batu')}}else if(T.til&&!T.c){T.til=0;T.wet=0}tire(tc)}
}
let IFT=0;function addInv(k,n){S.inv[k]=(S.inv[k]||0)+n;if(n>0){catatKoleksi(k);if(S.tut>=0&&ITEM[k]&&performance.now()-IFT>180){IFT=performance.now();itemFly(ITEM[k].ic,n)}}}
function itemFly(ic,n){try{const b=$('bTas');if(!b||$('ctl').classList.contains('hide'))return;const tg=b.getBoundingClientRect();const c=document.createElement('div');c.className='itemFly';c.textContent=ic+(n>1?'×'+n:'');c.style.left=innerWidth/2+'px';c.style.top=(innerHeight/2-40)+'px';document.body.appendChild(c);setTimeout(()=>{c.style.left=(tg.left+tg.width/2)+'px';c.style.top=(tg.top+tg.height/2)+'px';c.style.transform='translate(-50%,-50%) scale(.45)';c.style.opacity='.3'},40);setTimeout(()=>{c.remove();b.classList.remove('dapet');void b.offsetWidth;b.classList.add('dapet')},700);buzz(10)}catch(e){}}
function near(p,r){return Math.hypot(P.x-p[0],P.z-p[1])<(r||1.4)}
function fgDeket(r){let b=null,bd=r;for(const f of S.fg){if(f.got||(f.x<16.4)!==(zonaNow()==='rumah'))continue;const d=Math.hypot(P.x-f.x,P.z-f.z);if(d<bd){bd=d;b=f}}return b}
function ambilFg(f){f.got=1;addInv(f.k,1);sfx('pop');misiEv('forage');burst(f.x,.3,f.z,['#FFD23F','#FFFFFF'],10,1.2,2.2,.05);floatTxt('+1 '+ITEM[f.k].ic,f.x,1,f.z);buzz(20);toast('+1 '+ITEM[f.k].ic+' '+ITEM[f.k].nm);TUT.ev('ambil')}
function useAksi(){if(VIL&&vilTemani()&&!INSIDE&&!TOKO&&Math.hypot(P.x+Math.sin(P.yaw)*.8-VIL.x,P.z+Math.cos(P.yaw)*.8-VIL.z)<.7&&!(S.tut>=1&&S.tut<99&&TUT.target()&&Math.hypot(P.x-TUT.target()[0],P.z-TUT.target()[2])<1.6))return vilJelasin();if(INSIDE)return aksiDalam();if(TOKO)return aksiToko();if(zonaNow()==='rumah'&&near([LAPAK[0],LAPAK[1]+.75],1.2))return lapakLahan();if(VISIT&&P.x<16.4){if(near([LAPAK[0],LAPAK[1]+.75],1.2))return lapakLahan();if(near(DOOR,1.3))return pindah(masukRumah,'🏠','Rumah @'+VISIT.u);if(VISIT.kandang&&near([KANDANG[0],KANDANG[1]+1.5],1.6))return toast('🐔 Kandang @'+VISIT.u+' · '+VISIT.ayam+' ayam'+(VISIT.telur?' · 🥚 '+VISIT.telur+' telur siap':''));return toast('Ini lahan @'+VISIT.u+'. Bantu siram atau bersihin pakai alat. Keluar lewat gerbang timur.')}
 if(PNPC.show&&near([PNPC.x,PNPC.z],1.6))return TUT.talk();
 if(near(DOOR,1.3))return pindah(masukRumah,'🏠','Masuk rumah');
 if(!VISIT&&(near([ORDERP[0],ORDERP[1]+.6],1.4)||near([ORDERP[0]+1.4,ORDERP[1]+.7],1.2)))return ngobrolPembeli();
 if(near(SHOP.benih.door,1.4))return cobaMasuk('benih');
 if(near(SHOP.roti.door,1.4))return cobaMasuk('roti');
 if(near(SHOP.studio.door,1.4))return cobaMasuk('studio');
 if(near(STBDOOR,1.5))return pindah(()=>masukToko('band'),'🎸 Studio Band','Masuk…');if(near(MENARADOOR,1.6))return panelSiaran();
 if(near([LOMBAP[0],LOMBAP[1]+.7],1.3))return panelLomba();
 if(near([PAPAN.proyek[0],PAPAN.proyek[1]+.8],1.3))return proyek();
 if(near([PAPAN.pameran[0],PAPAN.pameran[1]+.8],1.3))return pameran();
 if(near([PAPAN.pasar[0],PAPAN.pasar[1]+.8],1.3))return pasar();
 if(near([PAPAN.kota[0],PAPAN.kota[1]+.8],1.3))return papanKota();
 if(near([TUGU[0],TUGU[1]-.9],1.3))return panelDonasi();
 for(const n of NPCS)if(!(n.vil&&vilTemani())&&near([n.x,n.z],1.5)){const bd=isBday()?['Eh, hari ini ulang tahun lo kan? Selamat ya!']:[];if(TOKOH[n.u])hatiNgobrol(n.u,n.x,n.z);return say([...bd,lineOf(n.u,n.u.length)],(TOKOH[n.u]?TOKOH[n.u].nm+' ❤️'+hatiOf(n.u):n.nm.toUpperCase()))}
 if(zonaNow()==='kota'){for(const r of OTH.values())if(near([r.x,r.z],1.7))return interaksi(r,false);for(const w of JALAN)if(near([w.x,w.z],1.5)){w.wait=6;w.yaw=Math.atan2(P.x-w.x,P.z-w.z);return interaksi(w,true)}}
 if(zonaNow()==='kota'&&!TOKO&&!INSIDE){if(near([GERBANGK[0],GERBANGK[1]-.4],1.6))return daftarKompleks();{const hl=halteDekat();if(hl)return panelBus()}{const gc=gerbangDekat();if(gc>=0)return daftarRumah(RCL[gc][0])}const h=rumahDekat(1.2);if(h){sfx('ketuk');return ketuk(h)}}
 if(S.kandang&&near([KANDANG[0],KANDANG[1]+1.5],1.3))return pindah(()=>masukToko('kandang'),'🐔 Kandang','Masuk…');
 if(near(BOXP,1.6))return kotakJual();
 const [x,z]=target();const T=ti(x,z);if(T&&T.c&&T.c.ripe){const C=CROP[T.c.k];addInv(T.c.k,1);sfx('pop');misiEv('panen');LOMBAQ++;burst(x+.5,.4,z+.5,['#FFD23F',C.col],14,1.4,2.6,.07);floatTxt('+1 '+C.ic,x+.5,1.1,z+.5);buzz(30);toast('+1 '+C.ic+' '+C.nm);T.c.pn=(T.c.pn||0)+1;if(C.re&&T.c.pn<3){T.c.ripe=0;T.c.age=C.grow-C.re;const ms=C.re/C.grow*tumbuhMs(T.c.k);T.c.w=Date.now()+ms-tumbuhMs(T.c.k);toast('+1 '+C.ic+' '+C.nm+' · panen '+T.c.pn+'/3, berbuah lagi jam '+jamStr(ms))}else{T.c=null;T.wet=0;if(C.re)toast('+1 '+C.ic+' '+C.nm+' · panen terakhir, tanamannya habis')}TUT.ev('panen');return}
 {const f=fgDeket(1.3);if(f)return ambilFg(f)}
 if(rekamMomen())return;
 toast('Nggak ada apa-apa di sini')}
function isOpen(b){return true}
function tandaBeli(sel,txt){const b=document.querySelector('#pBody '+sel);const row=b&&b.closest('.row');if(row){row.classList.remove('dibeli');void row.offsetWidth;row.classList.add('dibeli')}let t=$('beliTag');if(!t){t=document.createElement('div');t.id='beliTag';document.body.appendChild(t)}t.textContent='✓ '+txt;t.classList.remove('on');void t.offsetWidth;t.classList.add('on');buzz(20)}
function tokoBenih(){const b=SHOP.benih;if(!isOpen(b))return say([S.day%7===0?'Hari ini toko benih libur. Balik besok ya.':'Toko benih buka jam 09.00 sampai 17.00.'],'PAK BENIH');
 const mm=tgl(S.day).m,disk=(S.hati&&S.hati.jagabenih||0)>=5?.9:1;const rows=Object.entries(CROP).map(([k,c])=>{const ok=MUSIMC[k].includes(mm),hg=Math.max(1,Math.round(c.biji*disk));return `<div class="row" style="${ok?'':'opacity:.5'}"><div class="ic">${c.ic}</div><div class="tx">Benih ${c.nm} <b class="hgBiji">💰${hg}/biji</b>${S.inv[k+'_b']?` <span class="punya">punya ${S.inv[k+'_b']}</span>`:''}<small>${ok?'1 biji = 1 petak · tumbuh '+durStr(tumbuhMs(k))+' · jual '+c.sell+'/buah'+(c.re?' · bisa dipanen 3× (berbuah lagi tiap '+durStr(c.re/c.grow*tumbuhMs(k))+')':' · sekali panen'):'musim '+MUSIMC[k].map(i=>MUSIM[i]).join('/')}</small></div><div class="bnBeli"><button data-k="${k}" data-n="1" ${!ok||S.money<hg?'disabled':''}>+1</button><button data-k="${k}" data-n="9" ${!ok||S.money<hg*9?'disabled':''}>+9 · 💰${hg*9}</button></div></div>`}).join('');
 const TB={kayu:5,batu:5};const tempa=TOOLS.map((tl,i)=>lvAlat(tl.k)>1?`<div class="row"><div class="ic">${tl.ic}</div><div class="tx">${tl.nm} Lv2 ✓<small>tenaga setengah${tl.k=='kapak'||tl.k=='palu'?', sekali pukul':''}</small></div></div>`:`<div class="row"><div class="ic">${tl.ic}</div><div class="tx">Tempa ${tl.nm} jadi Lv2<small>💰200 + ${bTxt(TB)} · tenaga setengah${tl.k=='kapak'||tl.k=='palu'?', sekali pukul':''}</small></div><button data-u="${tl.k}" ${S.money<200||!hasB(TB)?'disabled':''}>Tempa</button></div>`).join('');
 const KB={kayu:20};const ternak=!S.kandang?`<div class="row"><div class="ic">🛖</div><div class="tx">Bangun kandang ayam<small>💰800 + ${bTxt(KB)} · di samping rumah lo</small></div><button id="bKandang" ${S.money<800||!hasB(KB)?'disabled':''}>Bangun</button></div>`:
  `<div class="row"><div class="ic">🐔</div><div class="tx">Beli ayam (punya ${S.ayam||0}/4)<small>tiap ayam yang ada pakannya bertelur tiap pagi. Ayam pertama dapet 5 pakan gratis</small></div><button id="bAyam" ${(S.ayam||0)>=4||S.money<150?'disabled':''}>💰150</button></div><div class="row"><div class="ic">🌾</div><div class="tx">🎣 Pancing<small>${S.pancing?'udah punya':'buat mancing di Danau Kota'}</small></div><button id="bPancing" ${S.pancing||S.money<150?'disabled':''}>${S.pancing?'✅':'💰150'}</button></div><div class="row"><div class="ic">🐾</div><div class="tx">Adopsi hewan peliharaan<small>${S.pet?'Lo udah punya '+S.pet.nm:'kucing atau anjing, ngikutin lo ke mana-mana'}</small></div><button id="bAdopsi" ${S.pet||S.money<400?'disabled':''}>${S.pet?'✅':'💰400'}</button></div><div class="row"><div class="ic">🌾</div><div class="tx">🌾 Pakan ayam ×5<small>punya ${S.pakan||0} · 1 pakan = 1 telur</small></div><button id="bPakan" ${S.money<40?'disabled':''}>💰40</button></div>`;
 panel('TOKO BENIH',`<div class="small">Musim ${MUSIM[mm]}: cuma benih musim ini yang dijual. 1 kantong = 9 petak (3×3). Uang: 💰${S.money}</div>`+rows+'<b>Peternakan</b>'+ternak+'<b>Tempa alat (Pak Benih)</b>'+tempa);
 if($('bKandang'))$('bKandang').onclick=()=>{if(S.money<800||!hasB(KB))return;S.money-=800;takeB(KB);S.kandang=1;hud();sfx('koin');save();toast('🛖 Kandang jadi! Ada di samping rumah lo');tokoBenih()};
 if($('bAyam'))$('bAyam').onclick=()=>{if((S.ayam||0)>=4||S.money<150)return;S.money-=150;S.ayam=(S.ayam||0)+1;if(S.ayam===1&&!S.ayamBonus){S.ayamBonus=1;S.pakan=(S.pakan||0)+5}hud();sfx('koin');tokoBenih();tandaBeli('#bAyam','🐔 Ayam baru! Sekarang punya '+S.ayam+(S.ayam===1?' · +5 pakan gratis':''))};
 if($('bPancing'))$('bPancing').onclick=()=>{if(S.pancing||S.money<150)return;S.money-=150;S.pancing=1;hud();sfx('koin');tokoBenih();tandaBeli('#bPancing','🎣 Pancing! Mancing di Danau Kota (timur jalan kompleks)')};
 if($('bAdopsi'))$('bAdopsi').onclick=()=>{if(S.pet||S.money<400)return;closePanel();panelAdopsi()};
 if($('bPakan'))$('bPakan').onclick=()=>{if(S.money<40)return;S.money-=40;S.pakan=(S.pakan||0)+5;hud();sfx('koin');tokoBenih();tandaBeli('#bPakan','🌾 Pakan +5 · punya '+S.pakan)};
 $('pBody').querySelectorAll('button[data-u]').forEach(bt=>bt.onclick=()=>{if(S.money<200||!hasB(TB))return;S.money-=200;takeB(TB);S.tlv=S.tlv||{};S.tlv[bt.dataset.u]=2;hud();sfx('koin');toast('Alat makin mantap!');tokoBenih()});
 $('pBody').querySelectorAll('button[data-k]').forEach(bt=>bt.onclick=()=>{S.beliBenih=1;const k=bt.dataset.k,n=+bt.dataset.n||1;const c=CROP[k];const hg=Math.max(1,Math.round(c.biji*((S.hati&&S.hati.jagabenih||0)>=5?.9:1)))*n;if(S.money<hg)return;S.money-=hg;addInv(k+'_b',n);hud();sfx('koin');tokoBenih();tandaBeli('[data-k="'+k+'"]',c.ic+' Benih '+c.nm+' +'+n+' · punya '+S.inv[k+'_b'])})}
const MENUROTI=[['roti',20,'Roti anget'],['donat',25,'Donat gula'],['tehmanis',10,'Teh manis anget'],['rotitelur',35,'Roti telur'],['kuestro',50,'Kue stroberi'],['pai',80,'Pai labu']];
function tokoRoti(){const disk=hatiOf('tukangroti')>=5?.75:1;const b=SHOP.roti;if(!isOpen(b))return say(['Toko roti buka jam 08.00 sampai 20.00.'],'BU ROTI');
 const g=S.inv.gandum||0,tl=S.inv.telur||0;
 const menu=MENUROTI.map(([k,h,d])=>{const hg=Math.round(h*disk);return `<div class="row"><div class="ic">${ITEM[k].ic}</div><div class="tx">${d}${S.inv[k]?` <span class="punya">punya ${S.inv[k]}</span>`:''}<small>tenaga +${MAKAN[k]} · makan dari Tas 🍽️</small></div><button data-r="${k}" data-h="${hg}" ${S.money<hg?'disabled':''}>💰${hg}</button></div>`}).join('');
 panel('TOKO ROTI',`<b>🥐 Menu Bu Roti</b>${disk<1?'<div class="small">❤️ Diskon 25% buat teman Bu Roti</div>':''}${menu}<b>🧺 Bu Roti beli</b>`+
  (g?`<div class="row"><div class="ic">🌾</div><div class="tx">Jual gandum ×${g}<small>💰28 per ikat (kotak jual cuma 22)</small></div><button id="bGandum">💰${28*g}</button></div>`:'')+
  (tl?`<div class="row"><div class="ic">🥚</div><div class="tx">Jual telur ×${tl}<small>💰30 per butir</small></div><button id="bJTelur">💰${30*tl}</button></div>`:'')+(!g&&!tl?'<div class="small">Bu Roti beli gandum 💰28 & telur 💰30. Tanam gandum atau pelihara ayam!</div>':''));
 $('pBody').querySelectorAll('[data-r]').forEach(bt=>bt.onclick=()=>{const k=bt.dataset.r,h=+bt.dataset.h;if(S.money<h)return;S.money-=h;addInv(k,1);hud();sfx('koin');tokoRoti();tombolNgobrol();tandaBeli('[data-r="'+k+'"]',ITEM[k].ic+' '+ITEM[k].nm+' +1 · punya '+S.inv[k])});
 if(g)$('bGandum').onclick=()=>{const v=28*(S.inv.gandum||0);delete S.inv.gandum;S.money+=v;S.paidToday+=v;hud();sfx('koin');toast('Gandum terjual: +💰'+v);tokoRoti();tombolNgobrol()};
 if(tl)$('bJTelur').onclick=()=>{const v=30*(S.inv.telur||0);delete S.inv.telur;S.money+=v;S.paidToday+=v;hud();sfx('koin');toast('Telur terjual: +💰'+v);tokoRoti();tombolNgobrol()}}
// ---------- Studio seni (Fase 1) ----------
const lvAlat=k=>(S.tlv&&S.tlv[k])||1;
const hasB=b=>Object.entries(b).every(([k,n])=>(S.inv[k]||0)>=n);
const takeB=b=>{for(const [k,n] of Object.entries(b)){S.inv[k]-=n;if(S.inv[k]<=0)delete S.inv[k]}};
const ASALB={kapas:'tanam Kapas',pewarna:'tanam Bunga Pewarna',bambu:'tanam Bambu',kayu:'tebang pohon/tunggul pakai kapak',batu:'pecahin batu pakai palu',tanahliat:'gali batu di lahan pakai palu',momen:'rekam momen di kota (tombol bulet)',bunga:'petik bunga liar',jamur:'cari di lahan'};
const HBAHAN={kapas:12,pewarna:10,bambu:10,kayu:4,batu:3,tanahliat:10,momen:25,bunga:8};
const kurangB=b=>Object.entries(b).filter(([k,n])=>(S.inv[k]||0)<n).map(([k,n])=>[k,n-(S.inv[k]||0)]);
const hargaKurang=b=>kurangB(b).reduce((t,[k,n])=>t+n*(HBAHAN[k]||15),0);
const bTxt=b=>Object.entries(b).map(([k,n])=>`<span class="${(S.inv[k]||0)>=n?'ok':'no'}">${ITEM[k].ic}${S.inv[k]||0}/${n}</span>`).join(' ');
function keStudio(){pindah(()=>{if(VISIT){VISIT=null;$('visitBar').classList.add('hide')}INSIDE=false;masukToko('studio');const R=TROOM.studio,m=tMeja(R);P.x=m[0];P.z=m[1]+.3;cam.tx=P.x;cam.tz=P.z+.4;setTimeout(()=>{if(!S.seni)pilihSeni()},700)},'🎨 Ke Studio','President nganterin lo')}
function studio(){const b=SHOP.studio;
 if(S.tut<99)return say(['Beresin dulu tutorial kebun sama President ya!'],'KAK STUDIO');
 if(!isOpen(b))return say(['Studio buka jam 07.00 sampai 22.00.'],'KAK STUDIO');
 if(!S.seni)return pilihSeni();panelStudio()}
function pilihSeni(){const lost=S.lost;
 const rows=Object.entries(SENI).map(([k,J])=>`<div class="row"><div class="ic">${J.ic}</div><div class="tx">${J.nm}<small>${J.desc} Alat: ${J.alat}.${lost?'<br>Tugas: '+bTxt(J.tugas):''}</small></div><button data-j="${k}" ${lost&&!hasB(J.tugas)?'disabled':''}>${lost?'Serahkan':'Pilih'}</button></div>`).join('');
 panel('PILIH SENI LO',`<div class="say"><b>Kak Studio:</b> ${lost?'Alat seni lo hilang karena 7 hari nggak berkarya. Bawa bahan tugasnya, gue kasih alat baru. Boleh ganti jalur.':'Di Kota Seni, tiap warga pegang alat seni pilihannya sendiri. Lo mau jadi apa?'}</div>`+rows);
 $('pBody').querySelectorAll('[data-j]').forEach(bt=>bt.onclick=()=>{const k=bt.dataset.j,J=SENI[k];
  panel('YAKIN?',`<div class="say">Jadi <b>${J.ic} ${J.nm}</b>? Lo dapet <b>${J.alat}</b>. Jalur kedua bisa dibuka nanti.</div><button class="pri" id="bYa">Ya, gue ${J.nm}!</button><button class="ghost" id="bNo">Balik</button>`);
  $('bNo').onclick=pilihSeni;$('bYa').onclick=()=>{if(lost){if(!hasB(J.tugas))return pilihSeni();takeB(J.tugas)}S.seni=k;S.lost=null;S.alat={lv:1,n:0,last:S.day};if(!S.bahanAwal){S.bahanAwal=1;const b0=J.resep[0].bahan;for(const q in b0){const kurang=b0[q]-(S.inv[q]||0);if(kurang>0)addInv(q,kurang)}}placeMe();closePanel();sfx('koin');save();
   say(['Selamat! Lo sekarang '+J.nm+'. Ini '+J.alat+' + bahan karya pertama lo.','Pencet BIKIN buat mulai berkarya!'],'KAK STUDIO')}})}
function panelStudio(){const J=SENI[S.seni],A=S.alat,idle=S.day-A.last,cost=(A.lv>1?8:15)-(hatiOf('kakstudio')>=5?3:0);
 const gratis=!S.pk1;
 const rows=J.resep.map((r,i)=>{const ok=hasB(r.bahan),kb=kurangB(r.bahan),hk=hargaKurang(r.bahan),g=gratis&&i===0;return `<div class="row"><div class="ic">${r.ic}</div><div class="tx">${r.nm} <small>· jual 💰${r.sell}</small><small>${bTxt(r.bahan)} · tenaga ${g?0:cost}</small>${!ok&&!g?`<small class="asal">Kurang: ${kb.map(([k,n])=>n+' '+ITEM[k].nm+' ('+(ASALB[k]||'cari di kota')+')').join(', ')}</small>`:''}</div>${g?`<button data-r="${i}" class="grt">🎁 Gratis!</button>`:ok?`<button data-r="${i}">Bikin</button>`:`<button data-bb="${i}" ${S.money<hk?'disabled':''}>🛒 Beli bahan 💰${hk}</button>`}</div>`}).join('');
 const info=gratis?'<div class="say" style="background:#FFF3C4">🎁 <b>Karya pertama GRATIS</b>, bahan & tenaga ditanggung Kak Studio. Pencet tombolnya!</div>':'';
 const beli=S.seni==='editor'?`<div class="row"><div class="ic">🎞️</div><div class="tx">Beli rekaman momen<small>stok Studio · punya ${S.inv.momen||0}</small></div><button id="bMomen" ${S.money<25?'disabled':''}>💰25</button></div>`:'';
 const pr=(S.proses||[]).length?`<div class="small">Lagi dikerjain: ${S.proses.map(p=>ITEM[p.k||p].ic+(p.t?' jam '+jamStr(Math.max(0,p.t-Date.now())):'')).join(' · ')}</div>`:'';
 panel('STUDIO',info+`<div class="say"><b>${J.ic} ${J.nm}</b> · ${J.alat} Lv${A.lv} · ${A.n} karya<br><small>${idle>=3?'⚠️ Alat lo berdebu! '+Math.max(0,7-idle)+' hari lagi hilang kalau nggak berkarya.':'Terakhir berkarya: '+(idle?idle+' hari lalu':'hari ini')+'. Tiap 8 karya alat naik level.'}</small></div>`+pr+rows+beli);
 $('pBody').querySelectorAll('[data-bb]').forEach(bt=>bt.onclick=()=>{const r=J.resep[+bt.dataset.bb],hk=hargaKurang(r.bahan);if(S.money<hk)return toast('💰 Koin kurang');S.money-=hk;for(const [k,n] of kurangB(r.bahan))addInv(k,n);hud();save();sfx('koin');toast('🛒 Bahan '+r.nm+' kebeli dari Kak Studio');panelStudio()});
 $('pBody').querySelectorAll('[data-r]').forEach(bt=>bt.onclick=()=>{const r=J.resep[+bt.dataset.r],g=!S.pk1&&+bt.dataset.r===0;if(!g&&!hasB(r.bahan))return;if(!g&&S.E<=cost+3)return toast('Tenaga lo nggak cukup. Makan roti di Tas, atau tidur dulu');
  if(!g)takeB(r.bahan);S.proses=S.proses||[];kabarin('karya',r.nm);if(!S.pk1){S.pk1=1;addInv(r.k,2);setTimeout(()=>toast('🎉 Karya pertama lo langsung jadi, dapet 2 '+r.nm+'!'),1800)}else S.proses.push({k:r.k,t:Date.now()+3600e3});A.last=S.day;A.n++;misiEv('karya');const xp0=Math.max(6,Math.round(r.sell/10));closePanel();miniSeni(S.seni,r,bt=>{tambahXP(Math.round(xp0*[1,1,1.5,2][bt]));if(bt>=3||(A.lv>1&&Math.random()<.5)){S.proses.push({k:r.k,t:Date.now()+3600e3});toast('✨ Bonus! Jadi 2 '+r.nm)}save();setTimeout(panelStudio,400)});
  if(A.n%8===0&&A.lv<3){A.lv++;toast('⭐ '+J.alat+' naik ke Lv'+A.lv+'!')}else if(!g)toast('Mulai bikin '+r.nm+'. Jadi jam '+jamStr(3600e3)+'!');sfx('tanam');buzz(25);burst(SHOP.studio.door[0],1,SHOP.studio.door[1]+.5,['#B388FF','#FFD23F','#FF5FA2'],18,1.6,2.8,.07);if(!g)tire(cost)});
 if(beli)$('bMomen').onclick=()=>{if(S.money<25)return;S.money-=25;addInv('momen',1);hud();sfx('koin');panelStudio()}}
// rekam momen (Videografer & Fotografer)
const FSPOT=[['airmancur','Air mancur',PLAZA],['studio','Studio',SHOP.studio.door],['benih','Toko benih',SHOP.benih.door],['roti','Toko roti',SHOP.roti.door],['balai','Balai Kota',PRESSPOT],['jalan','Kompleks warga',[24,15]],['kebun','Kebun lo',null]];
function rekamMomen(){if(S.seni!=='foto')return false;S.foto=S.foto||{};
 for(const [k,nm,p] of FSPOT){const ok=p?near(p,2.6):(P.x<16&&S.tiles.some(T=>T.c&&T.c.ripe));if(!ok)continue;
  if(S.foto[k]===S.day){toast('📷 Momen '+nm+' udah direkam hari ini');return true}
  S.foto[k]=S.day;addInv('momen',1);sfx('pop');toast('📷 Momen terekam: '+nm);return true}return false}
// pajang karya di rumah
function pajang(){S.pajang=S.pajang||[];const ks=Object.keys(S.inv).filter(k=>ITEM[k]&&ITEM[k].karya&&S.inv[k]>0);
 const slot=Array.from({length:3*(S.rumah||1)},(_,i)=>i).map(i=>{const k=S.pajang[i];return `<div class="row"><div class="ic">${k?ITEM[k].ic:'▫️'}</div><div class="tx">${k?ITEM[k].nm:'Rak kosong'}</div>${k?`<button data-a="${i}">Ambil</button>`:''}</div>`}).join('');
 const inv=ks.map(k=>`<div class="row"><div class="ic">${ITEM[k].ic}</div><div class="tx">${ITEM[k].nm} ×${S.inv[k]}</div><button data-p="${k}" ${S.pajang.length>=3*(S.rumah||1)?'disabled':''}>Pajang</button></div>`).join('');
 panel('RAK PAJANG',`<div class="small">Pajang sampai ${3*(S.rumah||1)} karya. Renovasi rumah (AKSI di meja) buat nambah rak.</div>`+slot+(inv?'<b>Karya di tas</b>'+inv:'<div class="small">Belum ada karya di tas. Bikin di Studio!</div>'));
 $('pBody').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const k=S.pajang.splice(+b.dataset.a,1)[0];addInv(k,1);pajang()});
 $('pBody').querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p;if(S.pajang.length>=3*(S.rumah||1))return;S.inv[k]--;if(!S.inv[k])delete S.inv[k];S.pajang.push(k);sfx('pop');pajang()})}
let KJQ={};
let KJSEL=null;
function kotakJual(){const ks=Object.keys(S.inv).filter(k=>!k.endsWith('_b')&&S.inv[k]>0&&ITEM[k]);const bin=Object.keys(S.bin||{}).filter(k=>S.bin[k]>0&&ITEM[k]);
 if(!ks.length&&!bin.length)return toast('Tas lo belum ada barang buat dijual');
 for(const k of ks)KJQ[k]=Math.max(1,Math.min(S.inv[k],KJQ[k]||S.inv[k]));if(!ks.includes(KJSEL))KJSEL=ks[0]||null;const k0=KJSEL;
 // 1 baris atur jumlah buat barang yang dipilih (selalu di atas, nggak perlu scroll)
 const atur=k0?`<div class="kjAtur"><div class="kjInfo"><b>${ITEM[k0].ic} ${ITEM[k0].nm}</b><small>punya ${S.inv[k0]} · 💰${ITEM[k0].sell}/buah</small></div><div class="kjQ"><button data-m="${k0}">−</button><input type="range" class="kjR" data-r="${k0}" min="1" max="${S.inv[k0]}" value="${KJQ[k0]}"><b id="kjN_${k0}">${KJQ[k0]}</b><button data-p="${k0}">+</button></div><div class="kjCepat"><button data-h="${k0}">Setengah</button><button data-x="${k0}" class="kjMax">Semua</button><button class="kjGo" data-k="${k0}">Masukin <small id="kjU_${k0}">💰${ITEM[k0].sell*KJQ[k0]}</small></button></div></div>`:'';
 const grid=ks.length?`<div class="kjGrid">${ks.map(k=>`<button data-s="${k}" class="${k===k0?'on':''}"><b>${ITEM[k].ic}</b><i>${S.inv[k]}</i><span>${ITEM[k].nm}</span></button>`).join('')}</div>`:'';
 const isi=bin.length?`<div class="kjBin"><b>📦 Udah di kotak (💰${binValue()})</b> ${bin.map(k=>`<button data-b="${k}">${ITEM[k].ic}×${S.bin[k]} ↩</button>`).join('')}</div>`:'';
 panel('KOTAK JUAL',`<div class="small">Dibayar tiap jam pas, berikutnya <b>jam ${String((Math.floor(hourNow())+1)%24).padStart(2,'0')}.00</b>. Ketuk barang, atur jumlah, <b>Masukin</b>.</div>${ks.length?'<button class="btn" id="bAll" style="width:100%;margin-bottom:6px">📦 Masukin semua barang (💰'+ks.reduce((a,k)=>a+ITEM[k].sell*S.inv[k],0)+')</button>':''}`+atur+grid+isi);
 const put=(k,n)=>{n=Math.min(n,S.inv[k]||0);if(!n)return 0;S.bin[k]=(S.bin[k]||0)+n;S.inv[k]-=n;if(!S.inv[k])delete S.inv[k];TUT.ev('jual',n);return n};
 if($('bAll'))$('bAll').onclick=()=>{ks.forEach(k=>put(k,S.inv[k]));closePanel();masukinAnim(ks);toast('Semua barang masuk kotak jual')};
 const B=$('pBody');B.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{KJSEL=b.dataset.s;sfx('pop');kotakJual()});
 B.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=b.dataset.m;KJQ[k]=Math.max(1,KJQ[k]-1);kotakJual()});
 B.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p;KJQ[k]=Math.min(S.inv[k],KJQ[k]+1);kotakJual()});
 B.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const k=b.dataset.x;KJQ[k]=S.inv[k];kotakJual()});B.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{const k=b.dataset.h;KJQ[k]=Math.max(1,Math.ceil(S.inv[k]/2));kotakJual()});B.querySelectorAll('[data-r]').forEach(r=>r.oninput=()=>{const k=r.dataset.r;KJQ[k]=+r.value;$('kjN_'+k).textContent=KJQ[k];$('kjU_'+k).textContent='💰'+ITEM[k].sell*KJQ[k]});
 B.querySelectorAll('.kjGo').forEach(b=>b.onclick=()=>{const k=b.dataset.k,n=put(k,KJQ[k]);delete KJQ[k];masukinAnim([k]);toast(ITEM[k].ic+' '+ITEM[k].nm+' ×'+n+' masuk kotak (💰'+ITEM[k].sell*n+')');if(Object.keys(S.inv).some(q=>!q.endsWith('_b')&&S.inv[q]>0&&ITEM[q]))kotakJual();else closePanel()});
 B.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b;addInv(k,S.bin[k]);delete S.bin[k];sfx('pop');kotakJual()})}
function masukinAnim(ks){P.yaw=Math.atan2(BOXP[0]-P.x,BOXP[1]-P.z);gesMe('kasih',1.2+ks.length*.25);const a=project([P.x,1.1,P.z]),b=project([BOXP[0],.7,BOXP[1]]);
 ks.slice(0,6).forEach((k,i)=>setTimeout(()=>{const e=document.createElement('div');e.className='flyItem';e.textContent=ITEM[k].ic;e.style.left=a[0]+'px';e.style.top=a[1]+'px';document.body.appendChild(e);requestAnimationFrame(()=>{e.style.left=b[0]+'px';e.style.top=b[1]+'px';e.style.transform='translate(-50%,-50%) scale(.5)'});setTimeout(()=>{e.remove();sfx('pop');burst(BOXP[0],.8,BOXP[1],['#FFD23F','#C98A3E'],6,1,1.6,.05)},560)},i*220))}
function binValue(){let s=0;for(const k in S.bin)s+=ITEM[k].sell*S.bin[k];return s}
function payBin(){const v=binValue();if(!v)return 0;const L=Object.entries(S.bin).map(([k,n])=>[k,n]);S.ship.push(...L);S.money+=v;S.paidToday+=v;S.bin={};misiEv('jual',v);return v}
let TASTAB='semua',TASPIL=null;
function openTas(tab,pil){if(tab)TASTAB=tab;TASPIL=pil===undefined?null:pil;const dk=dekatTokoh();
 const all=Object.keys(S.inv).filter(k=>S.inv[k]>0&&(ITEM[k]||/_b$/.test(k)&&CROP[k.slice(0,-2)]));
 const kat=k=>/_b$/.test(k)?'benih':ITEM[k]&&ITEM[k].karya?'karya':'bahan';
 const info=k=>{if(/_b$/.test(k)){const c=CROP[k.slice(0,-2)];return {ic:c.ic,nm:'Benih '+c.nm,d:'1 biji = 1 petak · tumbuh '+durStr(tumbuhMs(k.slice(0,-2)))+' · siram sekali · tahan tombol = 3 petak'}}const it=ITEM[k];return {ic:it.ic,nm:it.nm,d:(MAKAN[k]?'Dimakan: tenaga +'+MAKAN[k]+' · ':'')+(it.sell?'dijual di kotak 💰'+it.sell:'')}};
 const TAB=[['semua','Semua'],['makan','🍽️ Makanan'],['benih','🌱 Benih'],['bahan','🧺 Bahan'],['karya','🎨 Karya'],['alat','🧰 Alat']];
 let grid='';
 if(TASTAB==='alat')grid=TOOLS.map((tl,i)=>`<button class="tSlot ${!S.sel&&S.tool==i?'on':''}" data-t="${i}"><b>${tl.ic}</b><span>${tl.nm}${lvAlat(tl.k)>1?' Lv2':''}</span></button>`).join('');
 else{const L=all.filter(k=>TASTAB==='semua'||(TASTAB==='makan'?MAKAN[k]>0:kat(k)===TASTAB)).sort((a,b)=>kat(a).localeCompare(kat(b)));grid=L.map(k=>{const I=info(k);return `<button class="tSlot ${TASPIL===k||S.sel+'_b'===k?'on':''}" data-k="${k}"><b>${I.ic}</b><i>${S.inv[k]}</i><span>${I.nm}</span></button>`}).join('')||'<div class="tKosong">Kosong. Panen, ambil barang liar, atau belanja dulu 🙂</div>'}
 let det='';if(TASPIL&&S.inv[TASPIL]>0){const k=TASPIL,I=info(k),A=[];
  if(/_b$/.test(k))A.push(`<button class="pri" data-s="${k.slice(0,-2)}">✋ Pegang benih</button>`);
  if(MAKAN[k])A.push(`<button class="pri" data-e="${k}">😋 Makan (+${MAKAN[k]} tenaga)</button>`);
  if(ITEM[k]&&ITEM[k].pasang)A.push(`<button class="pri" data-pk="${k}">📍 Pasang di kota</button>`);
  if(dk&&ITEM[k]&&!/_b$/.test(k))A.push(`<button data-g="${k}">🎁 Kasih ke ${TOKOH[dk[0]].nm.toLowerCase().replace(/^\w/,c=>c.toUpperCase())}</button>`);
  det=`<div class="tDet"><div class="tDetIc">${I.ic}</div><div class="tDetTx"><b>${I.nm} ×${S.inv[k]}</b><small>${I.d||'&nbsp;'}</small></div><div class="tDetAk">${A.join('')||'<small>Simpen dulu, atau jual di kotak jual 📦</small>'}</div></div>`}
 let sn='';if(S.seni&&S.alat){const J=SENI[S.seni],A=S.alat,idle=S.day-A.last;sn=`<div class="tInfo">${J.ic} ${J.alat} Lv${A.lv} · ${idle>=3?'⚠️ berdebu, '+Math.max(0,7-idle)+' hari lagi hilang':'terawat'}</div>`}
 else if(S.lost)sn='<div class="tInfo">⚠️ Alat seni lo hilang. Ke Studio buat ambil lagi.</div>';
 if(ME.guest)sn='<div class="say">🎮 <b>Mode demo</b> (sampai hari 3). Mau main bareng warga di kota? Follow @viralindongid, terus bikin akun.</div>'+sn;else if(ME.verif===false)sn='<div class="say">⏳ <b>Belum disetujui.</b> Pastiin lo udah follow @viralindongid dan DM kodenya.</div>'+sn;
 const tot=all.reduce((n,k)=>n+S.inv[k],0);
 panel('🎒 TAS',`${pulihBar()}<div class="tHead"><span>💰 ${S.money}</span><span>🎒 ${tot} barang</span><span>⚡ ${Math.round(S.E)}/${EMAX()}</span></div>${dk?`<div class="tGift">🎁 Lagi deket ${TOKOH[dk[0]].nm} ❤️${hatiOf(dk[0])} · ketuk barang terus "Kasih"</div>`:''}
  <div class="tTabs">${TAB.map(([k,n])=>`<button data-tab="${k}" class="${TASTAB===k?'on':''}">${n}</button>`).join('')}</div>${det}<div class="tGrid">${grid}</div>${TASTAB==='alat'?sn:''}`);
 const B=$('pBody');B.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{sfx('pop');openTas(b.dataset.tab,null)});
 B.querySelectorAll('.tSlot[data-k]').forEach(b=>b.onclick=()=>{sfx('pop');openTas(null,TASPIL===b.dataset.k?null:b.dataset.k)});
 B.querySelectorAll('.tSlot[data-t]').forEach(b=>b.onclick=()=>{S.tool=+b.dataset.t;S.sel=null;hud();closePanel();toast(TOOLS[S.tool].ic+' '+TOOLS[S.tool].nm+' dipegang')});
 B.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{S.sel=b.dataset.s;hud();closePanel();toast(CROP[S.sel].ic+' Benih '+CROP[S.sel].nm+' dipegang')});
 B.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const k=b.dataset.e;makanAnim(k,()=>{if(S.inv[k]>0)openTas(null,k);else openTas(null,null)})});
 B.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>{closePanel();if(zonaNow()!=='kota'||INSIDE||TOKO)return toast('Pasangnya di kota: jalan atau alun-alun.');pasangKriya(b.dataset.pk)});
 if(dk)B.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>kasihHadiah(dk[0],b.dataset.g,dk[1],dk[2]))}
const TIDURJEDA=3*3600e3;
function rumah(){if(VISIT)return toast('Ini kasur @'+VISIT.u+'. Jangan ditidurin ya 😄');const bisa=!S.tidurT||Date.now()-S.tidurT>=TIDURJEDA;
 panel('RUMAH',`<div class="small">Tidur = ⚡ energi langsung penuh. Bisa tiap 3 jam. Energi juga ngisi sendiri pelan-pelan.</div>${bisa?'<button class="pri" id="bTidur">😴 Tidur</button>':`<div class="say">Lo belum ngantuk. Bisa tidur lagi jam <b>${jamStr(S.tidurT+TIDURJEDA-Date.now())}</b>. Makan roti buat nambah energi.</div>`}<button class="ghost" id="bBatal">${bisa?'Belum, keluar lagi':'Oke'}</button>`);if($('bTidur'))$('bTidur').onclick=()=>{closePanel();tidurAnim(false)};$('bBatal').onclick=closePanel}

// ---------- hari ----------
function spawnForage(){const R=seedRand(ME.u+'fg'+S.day);const spots=[[19.7,3.6],[23.5,7.4],[27.4,1.5],[30.5,7.0],[44,6.5],[44,1.2],[23.6,9.5],[24.6,12.5],[40,10.3],[0.8,7],[0.8,10],[9.6,-1.2],[31,6],[46.2,7.4]];S.fg=[];
 const ks=['jamur','bunga','buah'];for(let i=0;i<6;i++){const s=spots[Math.floor(R()*spots.length)];if(S.fg.some(f=>f.x==s[0]&&f.z==s[1]))continue;S.fg.push({k:ks[Math.floor(R()*3)],x:s[0]+R()*.6,z:s[1]+R()*.6,got:0})}}
function growNight(){let ly=0,mt=0;for(const T of S.tiles){if(T.c&&!T.c.ripe){if(T.wet){T.c.kering=0;T.c.age++;if(T.c.age>=CROP[T.c.k].grow)T.c.ripe=1}else{T.c.kering=(T.c.kering||0)+1;if(T.c.kering>=4){T.c=null;mt++}else if(T.c.kering>=2)ly++}}T.wet=0}S.msgLayu=ly||mt?[ly,mt]:null}
function tumbuhLiar(){if(S.tut<99)return;const R=seedRand(ME.u+'liar'+S.day);const ada=S.tiles.filter(T=>T.t).length;if(ada>40)return;
 const kos=[];for(let x=0;x<FW;x++)for(let z=0;z<FD;z++){const T=ti(x,z);if(!T||T.t||T.til||T.c)continue;const cx=x+.5,cz=z+.5;if(Math.hypot(cx-DOOR[0],cz-DOOR[1])<2.2||Math.hypot(cx-BOXP[0],cz-BOXP[1])<1.8||(x>=13&&z>=3&&z<=7))continue;if(S.kandang&&Math.hypot(cx-KANDANG[0],cz-KANDANG[1])<2.5)continue;kos.push(T)}
 const amb=(n,t,hp)=>{for(let i=0;i<n&&kos.length;i++){const T=kos.splice(Math.floor(R()*kos.length),1)[0];T.t=t;T.hp=hp}};
 amb(2+Math.floor(R()*3),'weed',0);amb(Math.floor(R()*2.2),'rock',2);amb(R()<.5?1:0,'stump',3)}
function sleep(fainted,why){UI.busy=true;sfx('tidur');const line=TUT.sleepLine();S.E=fainted?Math.max(S.E,40):EMAX();if(!fainted)S.tidurT=Date.now();
 INSIDE=true;P.x=BED[0]+1.25;P.z=BED[1]+.6;P.yaw=0;cam.tx=P.x;cam.tz=P.z+.4;TUT.onSleep();save();
 panel(fainted?'😵 PINGSAN':'😴 TIDUR NYENYAK',(fainted?'<div class="say">Lo pingsan kecapekan! Warga bawa lo pulang, energi lo diisi dikit. Jangan dipaksa ya.</div>':'<div class="say">⚡ Energi lo penuh lagi!</div>')+pulihBar()+`<div class="say"><b>President:</b> ${line}</div><button class="pri" id="bPagi">${hourNow()>=5&&hourNow()<18?'☀️':'🌙'} Bangun</button>`);
 playVO(line);$('pX').onclick=()=>bangun();$('bPagi').onclick=()=>bangun()}
let bangunT=0;function bangun(){if(voA){voA.pause();voA=null}closePanel();const tadi=TIDUR;TIDUR=false;bangunT=0;P.x=BED[0]+1.25;P.z=BED[1]+.6;P.yaw=0;P.gesT=0;if(tadi){gesMe('hore',1.8,'nguap');sfx('pop');hud();if(demoHabis())return}}
const DEMO_HARI=3;
function ajakDaftar(){save();panel('📲 SIMPEN PROGRES LO',`<div class="say">Seru kan? Sekarang lo main mode demo, progresnya cuma ada di HP ini dan berlaku ${DEMO_HARI} hari.<br><br>Daftar pakai IG (gratis), <b>semua progres lo ikut kebawa</b>, plus dapet rumah, ikut Festival, chat sama warga.</div><a class="btnLink" href="https://instagram.com/viralindongid" target="_blank" rel="noopener">1️⃣ Follow @viralindongid</a><button class="pri" id="bDftr">2️⃣ Daftar sekarang</button><button class="ghost" id="bDftrN">Nanti aja</button>`);$('bDftr').onclick=()=>{save();try{localStorage.setItem('ks_demo_bawa','1')}catch(e){}location.reload()};$('bDftrN').onclick=closePanel}
function demoHabis(){if(!ME.guest||!S.demoMulai||Date.now()-S.demoMulai<DEMO_HARI*864e5)return false;setTimeout(()=>{panel('🎮 DEMO SELESAI',`<div class="say">Makasih udah nyobain Kota Seni! Demo cuma ${DEMO_HARI} hari.<br><br>Biar bisa lanjut, main bareng warga lain di kota, ikut Festival, dan progres lo kesimpen:<br><b>1.</b> Follow <b>@viralindongid</b><br><b>2.</b> Bikin akun pakai username IG lo, terus DM kodenya</div><a class="btnLink" href="https://instagram.com/viralindongid" target="_blank" rel="noopener">👉 Follow @viralindongid</a><button class="pri" id="bDemoAkun">✅ Udah follow, bikin akun</button>`);$('pX').classList.add('hide');UI.busy=true;$('bDemoAkun').onclick=()=>{try{localStorage.setItem('ks_demo_bawa','1')}catch(e){}location.reload()}},400);return true}
// ⏱️ semua waktu ikut jam WIB beneran
function tumbuhTile(T,hujan){const c=T&&T.c;if(!c||c.ripe||!CROP[c.k])return 0;if(!c.w&&(T.wet||hujan)){c.w=Date.now();T.wet=1}if(!c.w)return 0;const C=CROP[c.k],f=(Date.now()-c.w)/tumbuhMs(c.k);if(f>=1){c.ripe=1;c.age=C.grow;return 1}c.age=Math.min(C.grow-1,Math.floor(f*C.grow));return 0}
function tumbuhStep(){const hj=S.cuaca==='hujan';let n=0;for(const T of S.tiles)n+=tumbuhTile(T,hj&&T.til);if(VISIT)for(const T of VISIT.tiles)tumbuhTile(T,false);if(n&&S.tut>=99){toast('🌾 '+n+' tanaman lo udah mateng, siap dipanen!');sfx('kilau')}}
function prosesStep(){if(!S.proses||!S.proses.length)return;const sisa=[],jadi=[];for(const p of S.proses){const o=typeof p==='string'?{k:p,t:0}:p;if(o.t<=Date.now())jadi.push(o.k);else sisa.push(o)}if(!jadi.length)return;S.proses=sisa;for(const k of jadi)if(ITEM[k])addInv(k,1);toast('🎨 Karya jadi: '+jadi.map(k=>ITEM[k]?ITEM[k].ic+' '+ITEM[k].nm:k).join(', ')+' · cek Tas');sfx('kilau');save()}
function bayarJam(){const jk=tglNyata()+'-'+Math.floor(hourNow());if(S.payJ===jk)return;const pertama=!S.payJ;S.payJ=jk;if(pertama)return;const v=payBin();if(v){toast('📦 Kotak jual dibayar: +💰'+v);sfx('koin');coinFly(v);hud();save()}}
function ayamWaktu(){if(!S.kandang||!S.ayam)return;const P4=4*3600e3;if(!S.ayamT){S.ayamT=Date.now();return}let n=Math.floor((Date.now()-S.ayamT)/P4);if(n<=0)return;S.ayamT+=n*P4;n=Math.min(n,6);if(S.palung){S.pakan=(S.pakan||0)+S.palung;S.palung=0}let mk=0,lp=0;for(let r=0;r<n;r++)for(let i=0;i<S.ayam;i++){if((S.pakan||0)>0){S.pakan--;S.telurSiap=(S.telurSiap||0)+1;mk++}else lp++}
 if(mk)toast('🥚 Ayam lo bertelur '+mk+'! Ambil di sarang kandang');if(lp)setTimeout(()=>toast('🐔 Pakan ayam habis, '+lp+' kali nggak bertelur. Beli 🌾 Pakan di Toko Benih'),1500);save()}
const telurLagi=()=>S.ayamT?Math.max(0,S.ayamT+4*3600e3-Date.now()):4*3600e3;
let HBARU=false;function cekHariBaru(){if(!S.tglH){S.tglH=tglNyata();return}if(S.tglH!==tglNyata())HBARU=true}
function hariBaru(){HBARU=false;const prevDay=S.day;S.day++;S.tglH=tglNyata();S.msgSeni=null;S.msgLayu=null;S.msgAyam=null;
 if(S.seni&&S.alat){const idle=S.day-S.alat.last;if(idle>=7){S.lost=S.seni;S.seni=null;S.alat=null;S.msgSeni='hilang';placeMe()}else if(idle>=3)S.msgSeni='debu'}
 {const m1=tgl(S.day).m,m0=S.musimM!=null?S.musimM:tgl(prevDay).m;S.musimM=m1;S.msgMusim=null;if(m0!==m1){let mati=0;for(const T of S.tiles)if(T.c&&!MUSIMC[T.c.k].includes(m1)){T.c=null;mati++}S.msgMusim=[m1,mati]}}
 S.cuaca=cuacaOf(S.day);S.ship=[];S.paidToday=0;spawnForage();tumbuhLiar();save();hud();const q=tgl(S.day);toast('🌅 Hari baru! '+MUSIM[q.m]+' · Hari '+q.d);setTimeout(()=>TUT.morning(),1200)}
let wkL=0,wkN=0;function waktuStep(){const now=Date.now();if(now-wkL<1000)return;const d=wkL?Math.min(now-wkL,6*3600e3):0;wkL=now;if(S.E<EMAX()&&!TIDUR)S.E=Math.min(EMAX(),S.E+d/60000);wkN++;tumbuhStep();prosesStep();
 if(HBARU&&!UI.busy&&!UI.dlg&&!PINDAH&&!TIDUR&&!INTRO)hariBaru();if(wkN%5)return;cekHariBaru();bayarJam();ayamWaktu();S.eT=Date.now()}
function tandaPanen(){let txt='',pos=null;if(S&&S.tut>=99&&!UI.busy&&!INSIDE&&!TOKO&&!OVR&&P.x<16.4){const [x,z]=target();const TT=VISIT?VISIT.tiles:S.tiles;const T=x>=0&&x<FW&&z>=0&&z<FD?TT[x*FD+z]:null;
 if(T&&T.c&&CROP[T.c.k]){const C=CROP[T.c.k];txt=T.c.ripe?C.ic+' '+C.nm+' · ✅ siap panen!':!T.c.w?C.ic+' '+C.nm+' · 💧 siram biar tumbuh ('+durStr(tumbuhMs(T.c.k))+')':C.ic+' '+C.nm+' · ⏳ '+durStr(sisaPanen(T.c))+' lagi · jam '+jamStr(sisaPanen(T.c));pos=[x+.5,1.2,z+.5]}}tag('panenT',txt,pos,'panenT')}
function tidurJaga(dt){if(!TIDUR||UI.busy||$('zoneFade').classList.contains('on')){bangunT=0;return}bangunT+=dt;if(bangunT>.8)bangun()}
function faint(){if(UI.busy)return;S.E=0;tidurAnim(true)}
let TIDUR=false;
function tidurAnim(fainted,why){if(TIDUR)return;UI.busy=true;const di=INSIDE&&!fainted&&why!=='late';
 if(di){TIDUR=true;P.x=BED[0];P.z=BED[1]+.6;P.yaw=0;P.vx=P.vz=0;GOAL=null;cam.tx=BED[0]+.6;cam.tz=BED[1]+1.2;sfx('tidur');for(let i=0;i<3;i++)setTimeout(()=>floatTxt('💤',BED[0]+.25,1.4,BED[1]-.5),350+i*500)}
 else{gesMe('kena',1.2,'lemas')}
 setTimeout(()=>{const el=$('zoneFade');$('zT').textContent=fainted?'😵 Pingsan…':'😴 Zzz…';$('zS').textContent=fainted?'Dibawa pulang…':'Istirahat bentar…';el.classList.add('lama','on');
  setTimeout(()=>{TIDUR=true;sleep(fainted,why);const b=$('zBar');b.classList.remove('go');void b.offsetWidth;b.classList.add('go');setTimeout(()=>el.classList.remove('on'),1400)},800)},di?1900:600)}

// ---------- tur kota hari 1 (bisa dilewati) ----------
function kasihAlat(){say(['Nih alat & benih wortel buat lo.','Mulai sekarang, Wali Kota kita, VILINDO, bakal nemenin lo terus sampai lo bisa. Vilindo!'],null,()=>{S.tut=1;S.tool=2;S.sel=null;hud();PNPC.tx=PRESSPOT[0];PNPC.tz=PRESSPOT[1];VIL.x=P.x+1.4;VIL.z=P.z;VIL.mode='kota';vilT0=performance.now()/1000;sfx('pop');
 say(['Halo! Aku Vilindo 🦉 Aku di samping kamu terus ya. Kalau salah, aku kasih tau.','Langkah 1: cabut RUMPUT yang ada PANAH KUNING.','Kamu udah pegang SABIT 🌿. Jalan ke rumputnya pakai joystick, hadap rumputnya, terus pencet tombol bulet besar.'],'🦉 VILINDO')})}
function tawarTur(){panel('TUR KOTA',`<div class="say"><b>President:</b> Mau gue ajak keliling kota dulu? Cuma sebentar kok.</div><button class="pri" id="bTur">🚶 Ikut tur</button><button class="ghost" id="bNoTur">Lewati, langsung kerja</button>`,kasihAlat);
 $('bTur').onclick=()=>{closePanel();tur(kasihAlat)};$('bNoTur').onclick=()=>{closePanel();kasihAlat()}}
const TOUR=[{c:[33,.8],pn:[34.3,.6],pl:[32.7,1.1],t:['Ini TOKO BENIH. Buka terus, kapan aja.','Tiap benih beda waktu tumbuhnya. Wortel 30 menit, labu 8 jam.']},
 {c:[41,.8],pn:[42.3,.6],pl:[40.7,1.1],t:['Ini TOKO ROTI punya Bu Roti. Roti bikin tenaga lo balik.','Gandum lo jual ke Bu Roti aja, harganya lebih bagus dari kotak jual.']},
 {c:[37,7.4],pn:[35.2,6.6],pl:[35.6,5.4],t:['Ini ALUN-ALUN. Tiap Sabtu malam nanti ada festival di sini.','Di sebelah timur ada PANGGUNG FESTIVAL, pusat kota kita. Balai Kota gue juga di situ.']},
 {c:[24,9.5],pn:[24.6,8.4],pl:[23.6,8.9],t:['Ini jalan ke KOMPLEKS WARGA. Tiap seni punya cluster sendiri, 250 rumah.','Di gerbang ujung jalan ini lo bisa pilih rumah yang masih kosong. Rumah = pintu ke lahan lo. Udah, balik ke lahan yuk!']}];
function tur(done){UI.busy=true;TOURING=true;let i=0;const go=()=>{if(i>=TOUR.length){INTRO=null;PNPC.x=PNPC.tx=7;PNPC.z=PNPC.tz=-.2;P.x=7;P.z=.9;P.yaw=Math.PI;hud();UI.busy=false;setTimeout(()=>{TOURING=false;ZONA=zonaNow()},100);return done()}
  UI.busy=true;const s=TOUR[i++];INTRO={x:s.c[0],z:s.c[1],k:3};PNPC.x=PNPC.tx=s.pn[0];PNPC.z=PNPC.tz=s.pn[1];P.x=s.pl[0];P.z=s.pl[1];P.yaw=Math.atan2(s.pn[0]-s.pl[0],s.pn[1]-s.pl[1]);
  setTimeout(()=>say(s.t,null,go),900)};go()}
// ---------- tutorial hari 1 (dipandu President) ----------
const ST=STARTER;
const TUT={s:0,
 target(){if(S.tut>=99)return null;const s=S.tut;
  if(s==0)return [PNPC.x,1.9,PNPC.z];
  if(s==1){for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++){const T=ti(x,z);if(T.t=='weed')return [x+.5,.9,z+.5]}return null}
  if(s==2){for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++){const T=ti(x,z);if(!T.til)return [x+.5,.9,z+.5]}return null}
  if(s==3){for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++){const T=ti(x,z);if(T.til&&!T.c)return [x+.5,.9,z+.5]}return null}
  if(s==4){for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++){const T=ti(x,z);if(!T.wet)return [x+.5,.9,z+.5]}return null}
  if(s==5){for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++){const T=ti(x,z);if(T.c&&T.c.ripe)return [x+.5,.9,z+.5]}return null}
  if(s==6)return [BOXP[0],1.6,BOXP[1]];return null},
 talk(){const s=S.tut;
  if(s==0)return say(['Eh, lo warga baru ya? Selamat datang di Kota Seni!','Ini lahan lo. Kita mulai dari 3 petak dulu, cepet kok.'],null,kasihAlat);
  if(s>=1&&s<99){const L2={1:['Langkah 1: cabut RUMPUT yang ada panah kuning.','Pegang SABIT 🌿, berdiri di depan rumputnya, pencet tombol bulet.'],2:['Langkah 2: gemburin tanah pakai CANGKUL ⛏️.','Berdiri di depan kotak kuning, TAHAN tombol bulet sampai lingkarannya penuh, terus lepas.'],3:['Langkah 3: tanam benih WORTEL 🥕.','Pilih benih wortel, berdiri di depan kotak kuning, TAHAN tombol bulet.'],4:['Langkah 4: SIRAM petaknya 💧.','Pegang penyiram, berdiri di depan kotak kuning, TAHAN tombol bulet.'],5:['Langkah 5: PANEN wortelnya!','Hadap wortelnya, pencet tombol bulet.'],6:['Langkah terakhir: masukin wortel ke KOTAK JUAL 📦 di depan rumah.','Jalan ke kotak jual, pencet tombol bulet.']};return say(L2[s]||['Ikutin panah kuning ya!'],'🦉 VILINDO')}
  const L={1:'Jalan ke petak yang ada PANAH KUNING. Udah deket? Pencet tombol bulet gede, rumputnya kecabut.',2:'Sekarang deketin KOTAK KUNING, terus TAHAN tombol bulet sampai lingkarannya penuh. 3 petak langsung kegembur.',3:'Deketin kotak kuning, TAHAN tombol bulet. Benih wortel langsung ketanem.',4:'Deketin kotak kuning, TAHAN tombol bulet. Langsung kesiram semua.',5:'Wortelnya udah mateng! Panen, hadap tanamannya terus pencet tombol bulet.',6:'Masukin wortelnya ke KOTAK JUAL di depan rumah lo. Langsung dapet koin!'};
  if(!L[s]&&S.tut>=99)hatiNgobrol('pres',PNPC.x,PNPC.z);
  say(L[s]?[L[s]]:[...(isBday()?['Selamat ulang tahun, @'+ME.u+'! Kota Seni ikut seneng.']:[]),lineOf('pres')])},
 ev(e,n){const s=S.tut;const done=()=>{const tg=this.target();return !tg};
  if(s==1&&e=='rumput'&&done()){S.tut=2;S.tool=0;hud();say(['Mantap! 👏 Rumputnya bersih.','Langkah 2: gemburin tanahnya pakai CANGKUL ⛏️ (udah aku gantiin alatnya).','TAHAN tombol bulet sampai lingkarannya kuning penuh, terus lepas. 3 petak langsung kegembur!'],'🦉 VILINDO')}
  else if(s==2&&e=='cangkul'&&done()){S.tut=3;S.sel='wortel';hud();say(['Rapi! 👍','Langkah 3: tanam benih WORTEL 🥕. Benihnya udah aku pilihin. TAHAN tombol bulet di depan kotak kuning.'],'🦉 VILINDO')}
  else if(s==2&&e=='cangkul'&&done()){}else if(s==3&&e=='tanam'){let n=0;for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++)if(ti(x,z).c)n++;if(n<3){if(!MASAL)toast('🌱 '+n+'/3 petak ketanem');return}S.tut=4;S.tool=1;hud();say(['Udah ketanem semua! 🌱','Langkah 4: SIRAM petaknya 💧. Penyiramnya udah aku pegangin. TAHAN tombol bulet.'],'🦉 VILINDO')}
  else if(s==4&&e=='siram'&&done()){S.tut=5;for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++){const T=ti(x,z);if(T.c){T.c.age=CROP[T.c.k].grow;T.c.ripe=1;burst(x+.5,.4,z+.5,['#FFD23F','#9BD17A'],12,1.2,2.4,.06)}}sfx('koin');hud();
   say(['Ini benih ajaib dari aku: langsung mateng! ✨','Biasanya wortel siap 30 menit abis disiram. Cukup siram sekali, nanti tumbuh sendiri.','Langkah 5: PANEN! Hadap wortelnya, pencet tombol bulet.'],'🦉 VILINDO')}
  else if(s==5&&e=='panen'&&done()){S.tut=6;hud();say(['Panen pertama kamu! 🥕','Langkah terakhir: masukin wortelnya ke KOTAK JUAL 📦 di depan rumah. Ikutin panah kuning.'],'🦉 VILINDO')}
  else if(s==6&&e=='jual'){const v=payBin();S.money+=100;S.tut=99;hud();sfx('koin');coinFly&&coinFly(50);save();try{delete localStorage.pergiOk;$('bPergi').classList.add('nyala')}catch(e){}
   say(['Beres! Kamu dapet 💰'+(v+100)+' 🎉','Kamu udah bisa bertani! Sekarang aku temenin ke kota: lempar koin, pilih rumah, terus desain rumah kamu.','Ikutin kartu PANDUAN di kanan atas, aku jalan di samping kamu.'],'🦉 VILINDO',()=>{PNPC.tx=PRESSPOT[0];PNPC.tz=PRESSPOT[1];S.pDone=S.pDone||{};panduArah()})}},
 sleepLine(){const L=['Siram sekali pas nanem, tanamannya tumbuh sendiri.','Labu tumbuhnya 8 jam. Pas ditanem sebelum tidur.','Bambu nanti bisa jadi suling di Studio. Lagi gue bangun!','Kalau capek, makan roti. Jangan sampe pingsan.'];return L[S.day%L.length]},
 onSleep(){if(S.tut<99&&S.tut>=4)S.tut=99},
 morning(){const q=[];if(isBday()&&S.bdGot!==S.day)q.push(cb=>bdayGift(cb));if(S.day==2)q.push(cb=>TUT.morning2(cb));
  if(S.msgSeni=='hilang')q.push(cb=>say(['Waduh. Udah 7 hari lo nggak berkarya, alat seni lo hilang.','Sekarang lo warga biasa lagi. Ke Studio, bawa bahan tugasnya, nanti dikasih alat baru.'],null,cb));
  else if(S.msgSeni=='debu'){const left=7-(S.day-S.alat.last);q.push(cb=>say(['Alat '+SENI[S.seni].alat+' lo mulai berdebu. '+left+' hari lagi nggak berkarya, alatnya hilang!'],null,cb))}
  if(S.msgMusim){const [m1,mati]=S.msgMusim;q.push(cb=>say(['Musim '+MUSIM[m1]+' dimulai!'+(mati?' '+mati+' tanaman musim lalu layu.':''),['🌸 Bunga sakura mekar! Benih wortel, stroberi, pewarna & bambu udah ada di toko.','☀️ Musim panas: saatnya tomat, jagung, gandum & kapas.','🍂 Daun berguguran! Musim labu, gandum, kapas & bambu.','❄️ Salju turun di Kota Seni! Yang bisa tumbuh: wortel, stroberi, pewarna & bambu.'][m1]+' Musim ganti tiap Senin.'],null,cb))}
  if(S.cuaca==='hujan')toast('🌧️ Hujan! Semua tanaman lo kesiram alam hari ini');
  
  if(false&&!S.studioAnn)q.push(cb=>{S.studioAnn=1;say(['Kabar gembira! STUDIO udah buka hari ini.','Yuk, gue anterin lo ke sana sekarang. Lo pilih seni lo sendiri: Musik, Lukis, Kriya, Videografer & Fotografer, Editor, atau Ilustrator.'],null,()=>{keStudio();cb()})});
  const run=()=>{const f=q.shift();if(f)f(run)};run()},
morning2(cb){say(['Hari baru! Cek lahan lo. Tanaman yang udah mateng tinggal dipanen.'],null,cb)}};
TUT.s=0;

// ---------- ekosistem: waktu nyata, misi harian, festival, proyek, pameran, pasar, renovasi ----------
const jktNow=()=>new Date(Date.now()+7*3600e3);
const tglNyata=(d=0)=>new Date(jktNow().getTime()-d*864e5).toISOString().slice(0,10);
const minggu=()=>{const d=jktNow();const i=(d.getUTCDay()+6)%7;return new Date(d.getTime()-i*864e5).toISOString().slice(0,10)};
const festToday=()=>jktNow().getUTCDay()===6;const festNow=()=>festToday()&&jktNow().getUTCHours()>=19;
const EMAX=()=>100+((S&&S.rumah)>=2?20:0)+((S&&S.rumah)>=3?30:0);
const MISI={panen:{nm:'Panen 6 tanaman',need:6},forage:{nm:'Ambil 3 barang liar',need:3},siram:{nm:'Siram 15 petak',need:15},jual:{nm:'Dapet 💰150 dari kotak jual',need:150},
 karya:{nm:'Berkarya 1 kali',need:1,ok:()=>!!S.seni},petik:{nm:'Ngamen: 20 petikan pas',need:20,ok:()=>S.seni==='musik'},foto:{nm:'Jepret 3 foto di kota',need:3,ok:()=>S.seni==='foto'||S.seni==='editor'},chat:{nm:'Ngobrol di chat kota',need:1,ok:()=>!!ME.tok},visit:{nm:'Main ke lahan warga lain',need:1,ok:()=>!!ME.tok},setor:{nm:'Setor 10 kayu/batu ke Proyek Kota',need:10,ok:()=>!!ME.tok},emote:{nm:'Kirim emote ke warga di kota',need:1},pasar:{nm:'Jual atau beli 1 barang di Pasar Warga',need:1,ok:()=>!!ME.tok},pesan:{nm:'Beresin 1 pesanan warga',need:1},pajang:{nm:'Pajang karya di galeri rumah',need:1,ok:()=>!!S.seni&&!!RMINE},suka:{nm:'❤️ galeri rumah warga lain',need:1,ok:()=>!!ME.tok},kado:{nm:'Kirim kado ke warga',need:1,ok:()=>!!ME.tok},harapan:{nm:'Lempar koin di air mancur kota',need:1},order:{nm:'Kirim pesanan pembeli',need:1},tampil:{nm:'Tampil di Panggung Festival',need:1},ikan:{nm:'Mancing 3 ikan di Danau Kota',need:3,ok:()=>!!S.pancing},siaran:{nm:'📡 Mampir ke Menara Siaran',need:1,ok:()=>false}};
function cekMisi(){const tg=tglNyata();if(S.misi&&S.misi.tgl===tg)return;const pernah=!!S.misi;
 if(!(S.misi&&S.misi.all&&S.misi.tgl===tglNyata(1)))S.streak=0;
 const R=seedRand(ME.u+'misi'+tg);const pool=Object.keys(MISI).filter(k=>!MISI[k].ok||MISI[k].ok());for(let i=pool.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 S.misi={tgl:tg,list:pool.slice(0,3).map(k=>({k,got:0,done:0})),all:0};if(S.tut>=99)S.misi.list[2]={k:'siaran',got:0,done:0};if(pernah)toast('📋 Misi hari ini udah ganti!')}
function misiEv(k,n){if(!S)return;n=n||1;S.cnt=S.cnt||{};S.cnt[k]=(S.cnt[k]||0)+n;if(XPV[k])tambahXP(XPV[k]*n);if(!S.misi)return;for(const m of S.misi.list)if(m.k===k&&!m.done){m.got+=n;if(m.got>=MISI[k].need){m.done=1;S.money+=80;hud();sfx('koin');coinFly(80);buzz(40);toast('📋 Misi beres: '+MISI[k].nm+' (+💰80)')}}
 if(!S.misi.all&&S.misi.list.every(m=>m.done)){S.misi.all=1;S.streak=(S.streak||0)+1;const big=S.streak%7===0;S.money+=150+(big?500:0);addInv('roti',1);hud();
  setTimeout(()=>{if(!UI.dlg)say(['Semua misi hari ini beres! Bonus 💰150 + 1 roti.'+(big?' Plus 💰500 karena '+S.streak+' hari beruntun!':''),'Beruntun: '+S.streak+' hari. Besok ada misi baru ya.'])},400)}}
function panelMisi(){cekMisi();const B=babNow();const bab=B?`<div class="say"><b>📖 Bab ${(S.bab||0)+1} · ${B.nm}</b>${B.tugas.map(t=>`<br>${t[1]()>=t[2]?'✅':'▫️'} ${t[0]} (${Math.min(Math.floor(t[1]()),t[2])}/${t[2]})`).join('')}<br><small>Hadiah 💰${B.hadiah}</small></div>`:'';const L=S.misi.list.map(m=>{const M0=MISI[m.k];return `<div class="row"><div class="ic">${m.done?'✅':'📋'}</div><div class="tx">${M0.nm}<small>${Math.min(m.got,M0.need)}/${M0.need} · hadiah 💰80</small></div></div>`}).join('');
 panel('📖 BAB & MISI',bab+`<b>Misi harian</b><div class="small">Ganti tiap hari jam 00.00 WIB (jam beneran). Beresin semua: bonus 💰150 + roti. 7 hari beruntun: 💰500.</div>`+L+`<div class="say">🔥 Beruntun: <b>${S.streak||0} hari</b>${festToday()?'<br>🎉 Malam ini (Sabtu 19.00 WIB) ada Festival di alun-alun!':''}</div>`)}
// festival: hadiah datang sekali seminggu
function cekFestival(){if(!festNow()||!inKota()||Math.hypot(P.x-PLAZA[0],P.z-PLAZA[1])>6||S.festWk===minggu()||UI.busy)return;S.festWk=minggu();S.money+=150;hud();sfx('koin');
 say(['Selamat datang di FESTIVAL Kota Seni! Ini hadiah datang: 💰150.','Ikutin karya terbaik lo di papan PAMERAN. Yang paling banyak ❤️ diangkat jadi reel @viralindongid!'])}
// proyek kota (dikerjain bareng semua warga)
let PRO={done:false,selesai:[],ada:{},butuh:{},top:[],nama:'Panggung Kota',total:5};
const PROYEKINFO={panggung:['🎤','Panggung Festival di timur alun-alun, bohlamnya nyala sesuai jumlah warga'],taman:['🌷','Bunga warna-warni ngelilingin alun-alun'],lampion:['🏮','Lampion nyala di atas alun-alun tiap malam'],gapura:['⛩️','Gapura besar "KOTA SENI" di pintu masuk kota'],galeri:['🖼️','Dinding galeri karya warga di selatan alun-alun']};
const proSelesai=id=>(PRO.selesai||[]).includes(id);
async function loadProyek(){try{const j=await api('mainProyek');if(j.ok){PRO=Object.assign(PRO,j);PRO.done=proSelesai('panggung');if(S&&ME.tok&&(j.selesai||[]).length)klaimProyek()}}catch(e){}}
let klaimJalan=0;async function klaimProyek(){const sudah=(S.proyekLihat||[]);if(klaimJalan||(PRO.selesai||[]).every(id=>sudah.includes(id)))return;klaimJalan=1;const j=await api('mainProyekKlaim',{u:ME.u,tok:ME.tok});klaimJalan=0;S.proyekLihat=PRO.selesai.slice();save();if(!j.ok||!j.klaim||!j.klaim.length)return;
 let koin=0;const L=j.klaim.map(k=>{const v=k.nyumbang?200+Math.min(300,k.nyumbang*2):0;koin+=v;return `<div class="row"><div class="ic">${(PROYEKINFO[k.id]||['🏗️'])[0]}</div><div class="tx">${k.nama} SELESAI!<small>${(PROYEKINFO[k.id]||['',''])[1]}${k.nyumbang?' · lo nyumbang '+k.nyumbang+' barang → 💰'+v:''}</small></div></div>`}).join('');
 if(koin){S.money+=koin;tambahXP(40);hud();save()}const f=()=>{if(UI.busy||UI.dlg)return setTimeout(f,2000);sfx('juara');panel('🎉 KOTA BERUBAH!',`<div class="say">Berkat kerja bareng semua warga:</div>${L}${koin?`<div class="say">Makasih udah nyumbang! Hadiah 💰${koin} + 40 XP</div>`:''}<button class="pri" id="pkLiat">⛲ Liat di kota</button>`);$('pkLiat').onclick=()=>{closePanel();keKotaCepat()}};f()}
loadProyek();setInterval(loadProyek,300000);
const bar=(a,b)=>`<div class="bar"><i style="width:${Math.min(100,Math.round(a/b*100))}%"></i></div>`;
const imbalSetor=k=>k==='kayu'?3:k==='batu'?4:Math.max(2,Math.round((ITEM[k]?ITEM[k].sell:10)*.6));
async function proyek(){panel('PROYEK KOTA','<div class="small">Memuat…</div>');await loadProyek();const P0=PRO,cur=P0.cur,n=(P0.selesai||[]).length;
 const urut=['panggung','taman','lampion','gapura','galeri'];
 const jalur=`<div class="proJalur">${urut.map((id,i)=>`<span class="${proSelesai(id)?'ok':cur&&cur.id===id?'kini':''}">${PROYEKINFO[id][0]}<small>${proSelesai(id)?'✅':cur&&cur.id===id?'sekarang':'🔒'}</small></span>`).join('<i></i>')}</div>`;
 if(!cur){panel('🏗️ PROYEK KOTA',jalur+'<div class="say">🎉 Semua proyek kota udah selesai! Makasih warga. Proyek baru nyusul.</div>');return}
 const top=(P0.top||[]).map((t,i)=>`<div class="small">${['🥇','🥈','🥉','4.','5.'][i]} @${t.u} · ${t.n} barang</div>`).join('')||'<div class="small">Belum ada penyumbang. Jadi yang pertama!</div>';
 const rows=Object.keys(cur.butuh).map(k=>{const it=ITEM[k]||{ic:'📦',nm:k},pu=S.inv[k]||0,a=cur.ada[k]||0,bt=cur.butuh[k],ok=a>=bt;return `<div class="proRow"><div>${it.ic} ${it.nm} <b>${Math.min(a,bt)}/${bt}</b>${ok?' ✅':''}</div>${bar(a,bt)}${ME.tok&&!ok?`<div class="btns"><small>punya ${pu} · 💰${imbalSetor(k)}/buah</small><button class="btn" data-k="${k}" data-n="1" ${pu<1?'disabled':''}>Setor 1</button><button class="btn" data-k="${k}" data-n="all" ${pu<1?'disabled':''}>Semua</button></div>`:''}</div>`}).join('');
 panel('🏗️ PROYEK KOTA',jalur+`<div class="say"><b>${PROYEKINFO[cur.id][0]} ${cur.nama}</b> (proyek ${n+1}/${P0.total||5})<br><small>Kalau jadi: ${PROYEKINFO[cur.id][1]}. Semua penyumbang dapet hadiah pas selesai!</small></div>${rows}${ME.tok?'':'<div class="small">Masuk pakai akun buat ikut nyetor.</div>'}<b>Penyumbang terbesar</b>${top}`);
 $('pBody').querySelectorAll('button[data-k]').forEach(b=>b.onclick=async()=>{const k=b.dataset.k;const n=b.dataset.n=='all'?(S.inv[k]||0):Math.min(1,S.inv[k]||0);if(n<1)return;b.disabled=true;
  const j=await api('mainSetor',{u:ME.u,tok:ME.tok,k,n});if(!j.ok){toast(j.msg||'Gagal setor');return proyek()}S.inv[k]-=n;if(!S.inv[k])delete S.inv[k];const v=n*imbalSetor(k);S.money+=v;hud();sfx('koin');misiEv('setor',n);tambahXP(Math.min(30,n*2));save();toast('🏗️ Makasih! Setor '+n+' '+(ITEM[k]?ITEM[k].nm:k)+' · +💰'+v);proyek()})}
// pameran karya mingguan
async function pameran(){panel('PAMERAN','<div class="small">Memuat…</div>');const j=await api('mainPameran');const wk=minggu();const L=(j.karya||[]).slice(0,20);
 const rows=L.map((e,i)=>`<div class="row"><div class="ic">${ITEM[e.k]?ITEM[e.k].ic:'🎨'}</div><div class="tx">${i<3?['🥇','🥈','🥉'][i]+' ':''}${ITEM[e.k]?ITEM[e.k].nm:e.k}<small>@${e.u}</small></div><button data-l="${e.u}" ${!ME.tok||e.u===ME.u?'disabled':''}>❤️ ${e.likes}</button></div>`).join('')||'<div class="small">Belum ada karya minggu ini.</div>';
 const ks=Object.keys(S.inv).filter(k=>ITEM[k]&&ITEM[k].karya&&S.inv[k]>0);
 const ikut=!ME.tok?'<div class="small">Masuk pakai username IG buat ikut pameran.</div>':S.pamWk===wk?'<div class="small">✅ Karya lo udah ikut pameran minggu ini.</div>':ks.length?ks.map(k=>`<div class="row"><div class="ic">${ITEM[k].ic}</div><div class="tx">${ITEM[k].nm}<small>dibayar 💰${Math.round(ITEM[k].sell*1.2)} pas diikutin</small></div><button data-i="${k}">Ikutin</button></div>`).join(''):'<div class="small">Belum punya karya. Bikin di Studio!</div>';
 panel('PAMERAN',(JUARA&&JUARA.juara&&JUARA.juara.length?'<div class="small">🏆 Juara minggu lalu: '+JUARA.juara.map((e,i)=>['🥇','🥈','🥉'][i]+' @'+e.u).join(' · ')+'</div>':'')+`<div class="say">Satu karya per warga tiap minggu. 3 karya dengan ❤️ terbanyak diangkat jadi reel @viralindongid. Festival tiap Sabtu 19.00 WIB.</div><b>Karya minggu ini</b>${rows}<b>Ikutin karya lo</b>${ikut}<button class="btn" onclick="galeriLukis()" style="width:100%;margin:6px 0">🖼️ Lukisan warga</button><a class="btn" href="/main/galeri.html" target="_blank" style="display:block;text-align:center;margin-top:8px">Lihat galeri di web</a>`);
 $('pBody').querySelectorAll('[data-l]').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=await api('mainLike',{u:ME.u,tok:ME.tok,t:b.dataset.l});toast(r.baru?'❤️ terkirim':'Udah lo ❤️ sebelumnya');pameran()});
 $('pBody').querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{const k=b.dataset.i;b.disabled=true;const r=await api('mainPameran',{u:ME.u,tok:ME.tok,k,look:{lk:PR.lk,col:PR.col,tas:PR.tas,aks:PR.aks}});
  if(!r.ok)return toast(r.msg||'Gagal');S.inv[k]--;if(!S.inv[k])delete S.inv[k];const v=Math.round(ITEM[k].sell*1.2);S.money+=v;S.pamWk=wk;misiEv('pameran');tambahXP(25);hud();sfx('koin');save();toast(ITEM[k].nm+' masuk pameran! +💰'+v);pameran()})}
// pasar warga (jual-beli antarwarga)
async function koleksi(){if(!ME.tok)return;try{const j=await api('mainKoleksi',{u:ME.u,tok:ME.tok});for(const b of (j.bantu||[])){let n=0;if(b.k==='bersih'){for(const i of (b.idx||[])){const T=S.tiles[i];if(T&&T.t){T.t='';T.hp=0;n++}}if(n)toast('🧹 @'+b.u+' bantu bersihin '+n+' rintangan di lahan lo!');continue}for(const i of (b.idx||[])){const T=S.tiles[i];if(T&&T.til&&T.c&&!T.wet){T.wet=1;n++}}if(n)toast('💧 @'+b.u+' bantu siram '+n+' petak lo!')}
 if(j.uang){S.money+=j.uang;hud();sfx('koin');save();toast('🛒 Barang lo di pasar laku! +💰'+j.uang+(j.log&&j.log[0]?' ('+j.log[0]+')':''))}}catch(e){}}
async function pasar(){panel('PASAR WARGA','<div class="small">Memuat…</div>');await koleksi();const j=await api('mainPasar');const L=j.jual||[];
 const lain=L.filter(o=>o.u!==ME.u&&ITEM[o.k]).map(o=>`<div class="row"><div class="ic">${ITEM[o.k].ic}</div><div class="tx">${ITEM[o.k].nm} ×${o.n}<small>@${o.u}</small></div><button data-b="${o.id}" data-h="${o.h}" ${!ME.tok||S.money<o.h?'disabled':''}>💰${o.h}</button></div>`).join('')||'<div class="small">Belum ada yang jualan.</div>';
 const mine=L.filter(o=>o.u===ME.u&&ITEM[o.k]).map(o=>`<div class="row"><div class="ic">${ITEM[o.k].ic}</div><div class="tx">${ITEM[o.k].nm} ×${o.n}<small>dijual 💰${o.h}</small></div><button data-c="${o.id}">Batal</button></div>`).join('');
 const ks=Object.keys(S.inv).filter(k=>ITEM[k]&&!k.endsWith('_b')&&S.inv[k]>0);
 const form=!ME.tok?'<div class="small">Masuk pakai username IG buat jual-beli.</div>':ks.length?`<div class="jual"><select id="pjK">${ks.map(k=>`<option value="${k}">${ITEM[k].ic} ${ITEM[k].nm} (punya ${S.inv[k]})</option>`).join('')}</select><input id="pjN" type="number" min="1" value="1" aria-label="jumlah"><input id="pjH" type="number" min="1" aria-label="harga total"><button class="btn" id="pjGo">Jual</button></div><div class="small">Isi jumlah dan harga total. Uangnya masuk ke lo pas ada yang beli (maks 5 lapak).</div>`:'<div class="small">Tas lo kosong.</div>';
 panel('PASAR WARGA',`<div class="say">Jual-beli sama warga lain. Contoh: Videografer jual rekaman ke Editor, petani jual bahan ke seniman.</div><b>Dijual warga</b>${lain}${mine?'<b>Lapak lo</b>'+mine:''}<b>Jual barang</b>${form}`);
 const sug=()=>{const k=$('pjK').value,n=Math.max(1,+$('pjN').value||1);$('pjH').value=Math.round(ITEM[k].sell*n*1.3)};if($('pjK')){sug();$('pjK').onchange=sug;$('pjN').oninput=sug;
  $('pjGo').onclick=async()=>{const k=$('pjK').value,n=Math.max(1,Math.min(S.inv[k]||0,+$('pjN').value|0)),h=Math.max(1,+$('pjH').value|0);if(!n)return;$('pjGo').disabled=true;
   const r=await api('mainJual',{u:ME.u,tok:ME.tok,k,n,h});if(!r.ok){toast(r.msg||'Gagal');return pasar()}S.inv[k]-=n;if(!S.inv[k])delete S.inv[k];misiEv('pasar');save();toast('Lapak dibuka!');pasar()}}
 $('pBody').querySelectorAll('[data-b]').forEach(b=>b.onclick=async()=>{const h=+b.dataset.h;if(S.money<h)return;b.disabled=true;const r=await api('mainBeli',{u:ME.u,tok:ME.tok,id:b.dataset.b});
  if(!r.ok){toast(r.msg||'Gagal');return pasar()}S.money-=r.h;addInv(r.k,r.n);hud();sfx('koin');misiEv('pasar');save();toast('Beli '+r.n+' '+ITEM[r.k].nm);pasar()});
 $('pBody').querySelectorAll('[data-c]').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=await api('mainBatal',{u:ME.u,tok:ME.tok,id:b.dataset.c});if(r.ok){addInv(r.k,r.n);save();toast('Lapak ditutup, barang balik ke tas')}pasar()})}
// renovasi rumah + perabot (tempat belanja uang)
const RUMAH={2:{harga:1500,bahan:{kayu:30,batu:15},ket:'tenaga maks 120, rak pajang 6'},3:{harga:4000,bahan:{kayu:60,batu:40},ket:'tenaga maks 150, rak pajang 9'}};
const PERABOT={lampuhias:{nm:'Lampu hias',ic:'💡',h:300},karpet:{nm:'Karpet besar',ic:'🟦',h:250},pot:{nm:'Tanaman pot',ic:'🪴',h:150},poster:{nm:'Poster Kota Seni',ic:'🖼️',h:200},sofa:{nm:'Sofa',ic:'🛋️',h:600},speaker:{nm:'Speaker',ic:'🔊',h:500},bungameja:{nm:'Bunga meja',ic:'💐',h:120}};
function renovasi(){const lv=S.rumah||1,nx=RUMAH[lv+1];S.perabot=S.perabot||[];
 const up=nx?`<div class="row"><div class="ic">🏠</div><div class="tx">Renovasi ke Rumah Lv${lv+1}<small>💰${nx.harga} + ${bTxt(nx.bahan)} · ${nx.ket}</small></div><button id="bRen" ${S.money<nx.harga||!hasB(nx.bahan)?'disabled':''}>Bangun</button></div>`:'<div class="small">🏠 Rumah lo udah level paling tinggi.</div>';
 const pb=Object.entries(PERABOT).map(([k,f])=>`<div class="row"><div class="ic">${f.ic}</div><div class="tx">${f.nm}</div>${S.perabot.includes(k)?'<small>✓ punya</small>':`<button data-f="${k}" ${S.money<f.h?'disabled':''}>💰${f.h}</button>`}</div>`).join('');
 panel('RUMAH LV'+lv,`<div class="small">Uang: 💰${S.money}</div>`+up+'<b>Perabot</b>'+pb);
 if(nx)$('bRen').onclick=()=>{if(S.money<nx.harga||!hasB(nx.bahan))return;S.money-=nx.harga;takeB(nx.bahan);S.rumah=lv+1;hud();sfx('koin');save();toast('🏠 Rumah naik ke Lv'+S.rumah+'!');renovasi()};
 $('pBody').querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const f=PERABOT[b.dataset.f];if(S.money<f.h)return;S.money-=f.h;S.perabot.push(b.dataset.f);hud();sfx('koin');save();toast(f.ic+' '+f.nm+' dipasang!');renovasi()})}
const PSOLID={sofa:[-28.3,2.25,1.4,.6],speaker:[-28.4,-2.6,.45,.45]};
function perabot(t){const F=(VISIT||S).perabot||[];const has=k=>F.includes(k);
 if(has('lampuhias'))for(let i=0;i<16;i++)D(G.sph,M.chain(M.T(-33.6+i*.48,2.1-Math.sin(i/15*Math.PI)*.15,-2.93),M.S(.06,.06,.06)),['#FFD23F','#FF5FA2','#5DADE2','#7CC36A'][i%4],{em:1,cast:false});
 if(has('karpet'))bx(-30.4,.012,1.3,3.4,.01,2.2,'#5B7FC4',NC);
 if(has('pot')){D(G.cyl16,M.chain(M.T(-31.4,0,2.4),M.S(.22,.35,.22)),'#B5523B');D(G.sph,M.chain(M.T(-31.4,.6,2.4),M.S(.32,.36,.32)),'#4E9F3D')}
 if(has('poster'))D(G.box,M.chain(M.T(-33.3,1.55,-2.96),M.S(.9,.55,.02)),'#FFFFFF',{tex:sign('KOTA SENI','#B388FF'),em:.35,cast:false});
 if(has('sofa')){const [x,z]=PSOLID.sofa;bx(x,0,z,1.4,.42,.6,'#C0392B');bx(x,.42,z+.25,1.4,.45,.12,'#A93226');for(const s of [-1,1])bx(x+s*.66,.42,z,.1,.22,.6,'#A93226')}
 if(has('speaker')){const [x,z]=PSOLID.speaker;bx(x,0,z,.45,.9,.42,'#26262B');D(G.cyl16,M.chain(M.T(x,.55,z+.22),M.RX(Math.PI/2),M.S(.14,.02,.14)),'#5DADE2',{em:.4+.3*Math.abs(Math.sin(t*6)),cast:false})}
 if(has('bungameja'))for(let i=0;i<4;i++)D(G.sph,M.chain(M.T(-29.85+i*.08,.98+(i%2)*.06,-.3),M.S(.06,.06,.06)),['#FF5FA2','#FFD23F'][i%2],{em:.3,cast:false})}
// ---------- Cerita Kota: bab utama dari President ----------
const cnt=k=>(S.cnt&&S.cnt[k])||0;
const BAB=[
 {nm:'Lahan Baru',ig:'Kota Seni hancur, warga mulai memulihkan lahan.',tugas:[['Bersihin 15 rintangan di lahan',()=>(S.j0||0)-junk(S.tiles),15],['Panen pertama',()=>cnt('panen'),1]],hadiah:200},
 {nm:'Seni Pertama',ig:'Studio buka, warga memilih seninya sendiri.',tugas:[['Pilih jalur seni di Studio',()=>S.seni||S.lost?1:0,1],['Bikin 1 karya',()=>cnt('karya'),1]],hadiah:250},
 {nm:'Tetangga',ig:'Warga mulai saling main ke lahan tetangga.',tugas:[['Main ke lahan 1 warga lain (ketuk rumahnya di kompleks)',()=>cnt('visit'),1],['Kirim emote ke warga di kota',()=>cnt('emote'),1]],hadiah:200},
 {nm:'Pasar Rame',ig:'Pasar Warga dan Proyek Panggung Kota dimulai.',tugas:[['Jual atau beli di Pasar Warga',()=>cnt('pasar'),1],['Setor 20 kayu/batu ke Proyek Kota',()=>cnt('setor'),20]],hadiah:300},
 {nm:'Panggung',ig:'Karya warga tampil di Pameran.',tugas:[['Ikutin 1 karya ke Pameran',()=>cnt('pameran'),1],['Lahan Pulih 40%',()=>pulih(),40]],hadiah:500},
 {nm:'Rumah Impian',ig:'Warga membangun rumah impiannya.',tugas:[['Renovasi rumah ke Lv2 (AKSI di meja rumah)',()=>(S.rumah||1)>=2?1:0,1],['Pasang 3 perabot',()=>(S.perabot||[]).length,3]],hadiah:600}];
function babNow(){return S&&S.tut>=99?BAB[S.bab||0]:null}
let babT=0;function babStep(dt){babT+=dt;if(babT<1)return;babT=0;pinBadge();tutStep();cekChip();const el=$('babCard');const B=babNow();
 if(!S||S.tut<99||INSIDE&&false){el.classList.add('hide');return}
 if(!B){el.classList.remove('hide');el.innerHTML='📖 <b>Bersambung…</b><br><small>Bab baru nyusul di update berikutnya</small>';return}
 const next=B.tugas.find(t=>t[1]()<t[2]);
 if(!next){if(UI.busy)return;S.bab=(S.bab||0)+1;S.money+=B.hadiah;hud();sfx('koin');coinFly(B.hadiah);buzz(60);burst(P.x,1.2,P.z,['#FFD23F','#FF5FA2','#5DADE2'],30,2.2,3.2,.08);save();
  const N=BAB[S.bab];say(['📖 Bab '+(S.bab)+' "'+B.nm+'" selesai! Hadiah 💰'+B.hadiah+'.',N?'Lanjut Bab '+(S.bab+1)+': '+N.nm+'. Liat tujuannya di kanan atas.':'Cerita lo nyusul di update berikutnya. Pantengin @viralindongid ya!']);return}
 el.classList.remove('hide');const ms=S.misi&&S.misi.list?S.misi.list.filter(m=>m.done).length+'/'+S.misi.list.length:'';const isi=`🎯 ${next[0]} <b>${Math.min(Math.floor(next[1]()),next[2])}/${next[2]}</b>`;if(el.innerHTML!==isi)el.innerHTML=isi}
// ---------- warga jalan-jalan di kota (nama follower asli) ----------
const WP=[[19,5.3],[24,5.3],[29,5.3],[33,5.6],[37,6.5],[39.5,9.6],[35,9.8],[33,2],[37.4,2.2],[40.5,2],[24,10],[24,15.6],[24,18.9],[24,22.2],[24,25.5],[24,28.8],[24,32.1],[33,15.6],[36,18.9],[31,22.2],[31,25.5],[37,28.8],[34,32.1],[44,8],[47.5,10.5],[49.5,8.2],[45,12.5],[48.5,2.4],[52.5,2.6],[60,2.6],[66,2.6],[76,2.6],[76,11.5],[76,19.5],[66,22.4]];
const WE=[[0,1],[1,2],[2,3],[3,4],[4,5],[4,6],[5,6],[3,7],[7,8],[8,9],[1,10],[10,11],[11,12],[12,13],[13,14],[14,15],[15,16],[11,17],[12,18],[13,19],[14,20],[15,21],[16,22],[5,23],[23,24],[24,25],[23,25],[24,26],[9,27],[27,28],[28,29],[29,30],[30,31],[31,32],[32,33],[33,34]];
const WN=WP.map((_,i)=>WE.filter(e=>e[0]===i||e[1]===i).map(e=>e[0]===i?e[1]:e[0]));
const JALAN=[];
function siapJalan(){if(JALAN.length||!WARGA.length)return;const R=seedRand('jalan'+tglNyata());const skip=new Set(['immanuelragil','alvaro.alifiandra',ME.u]);
 for(let i=0;i<11;i++){const u=WARGA[Math.floor(R()*WARGA.length)];if(skip.has(u))continue;skip.add(u);const wi=Math.floor(R()*WP.length),w=WP[wi];
  JALAN.push({u,wi,x:w[0],z:w[1],yaw:0,tx:w[0],tz:w[1],wait:R()*3,ph:R()*6,tas:TASW[Math.floor(R()*TASW.length)],aks:Math.floor(R()*5),mv:false})}}
const OBROL=['Udah mampir ke Menara Siaran di Taman Kota? Ada seri KENAPA SIH!','Liat angka warga di atas? Itu jumlah followers @viralindongid lho.','Jam 8 malem ada kembang api di alun-alun, jangan sampe kelewat!','Halo! Gue lagi jalan-jalan ke Studio.','Festival Sabtu malem dateng ya!','Lahan lo udah pulih berapa persen?','Gue pengen jadi ilustrator nih.','Pasar Warga lagi rame. Cek deh!','Panggung Kota kapan jadi ya? Ayo setor kayu!','Kopi enak di toko roti. Eh, rotinya maksud gue.','Udah main ke lahan tetangga belum?'];
function jalanAktif(){const h=hourNow();const b=h<5.5||h>=23?2:h<7?3:h<9?4:h>=20&&h<22.5?7:h>=20?3:6;return Math.min(JALAN.length,b+(OTH.size<2?4:OTH.size<5?2:0))}
function jalanStep(dt){try{malamStep(dt)}catch(e){}siapJalan();kucingStep(dt);const nA=jalanAktif(),h=hourNow();for(const [wi,w] of JALAN.entries()){if(wi>=nA)continue;if(w.wait>0){w.wait-=dt;w.mv=false;continue}const dx=w.tx-w.x,dz=w.tz-w.z,d=Math.hypot(dx,dz);
 if(d<.1){w.wait=1+Math.random()*4;if(h>=12&&h<15&&Math.hypot(w.x-PLAZA[0],w.z-PLAZA[1])<5)w.wait=6+Math.random()*10;const nb=WN[w.wi]&&WN[w.wi].length?WN[w.wi]:[1];w.wi=(h>=16&&h<19.5&&Math.random()<.6)?nb.reduce((a,b)=>Math.hypot(WP[a][0]-PLAZA[0],WP[a][1]-PLAZA[1])<Math.hypot(WP[b][0]-PLAZA[0],WP[b][1]-PLAZA[1])?a:b):nb[Math.floor(Math.random()*nb.length)];const n=WP[w.wi];w.tx=n[0];w.tz=n[1];continue}
 const st=Math.min(d,1.3*dt);w.x+=dx/d*st;w.z+=dz/d*st;w.yaw=Math.atan2(dx,dz);w.mv=true}}
// ---------- 🌦️ suasana: partikel musim, genangan, kupu-kupu, burung, asap, kucing ----------
function cuacaFx(t,VZ){if(INSIDE||TOKO||LITE&&Math.random()<.5&&false)return;const m=tgl(S.day).m,hj=S.cuaca==='hujan',h=hourNow(),siang=h>=6.5&&h<17.5,cx=cam.tx,cz=cam.tz,N=LITE?.5:1;
 if(hj){for(let i=0;i<14;i++){const gx=Math.floor(cx/4)*4+((i*5)%7-3)*4+((i*13)%3),gz=Math.floor(cz/4)*4+((i*3)%5-2)*4+((i*7)%3);const r=.35+((i*17)%5)*.08,sp=(t*1.3+i*.37)%1;D(G.cyl16,M.chain(M.T(gx,.012,gz),M.S(r,.008,r*.8)),'#8DB8D9',{em:.25,alpha:.45,cast:false});D(G.cyl16,M.chain(M.T(gx+.1,.02,gz),M.S(sp*.3,.004,sp*.3)),'#FFFFFF',{alpha:.5*(1-sp),cast:false})}return}
 if(m===3||m===2){const sal=m===3;for(let i=0;i<(sal?34:22);i++){const gx=Math.floor(cx/3)*3+((i*5)%9-4)*3+((i*13)%3)*.6,gz=Math.floor(cz/3)*3+((i*3)%7-3)*3+((i*7)%3)*.7,r=sal?.5+((i*17)%5)*.14:.3+((i*11)%4)*.07;D(G.cyl16,M.chain(M.T(gx,.014,gz),M.S(r,.012,r*.75)),sal?'#F6FAFD':['#E67E22','#C0392B','#F1C40F','#A0522D'][i%4],{em:sal?.25:.05,cast:false})}}
 if(m===3){for(let i=0;i<70*N;i++){const x=cx+((i*7.13)%26)-13+Math.sin(t*.7+i)*.4,z=cz+((i*3.71)%22)-11,y=7-((t*1.1+i*.53)%7.5);D(G.sph,M.chain(M.T(x,y,z),M.S(.075,.075,.075)),'#FFFFFF',{em:.7,cast:false})}}
 else if(m===2){for(let i=0;i<45*N;i++){const x=cx+((i*7.13)%26)-13+Math.sin(t*1.3+i)*.8,z=cz+((i*3.71)%22)-11,y=6-((t*.9+i*.61)%6.3);D(G.box,M.chain(M.T(x,y,z),M.RY(t*2+i),M.RX(t*3+i),M.S(.2,.025,.14)),['#E67E22','#C0392B','#F1C40F','#A0522D'][i%4],{cast:false})}}
 else if(m===0&&siang){for(let i=0;i<20*N;i++){const x=cx+((i*7.13)%26)-13+Math.sin(t*1.1+i)*.7,z=cz+((i*3.71)%22)-11,y=5-((t*.6+i*.71)%5.2);D(G.box,M.chain(M.T(x,y,z),M.RY(t*2+i),M.RZ(t*2.5+i),M.S(.13,.02,.11)),'#FFB7D5',{cast:false})}}
 if(siang&&m!==3){for(let i=0;i<(m===1?6:4);i++){const a=t*.5+i*1.7,x=cx+Math.sin(a*.7+i)*5+((i*5)%7-3),z=cz+Math.cos(a*.5+i*2)*4,y=.8+Math.sin(t*2+i)*.3,fl=Math.abs(Math.sin(t*14+i));for(const s of [-1,1])D(G.box,M.chain(M.T(x,y,z),M.RY(a),M.RZ(s*fl*1.1),M.T(s*.07,0,0),M.S(.13,.01,.1)),['#FFD23F','#FF8FB1','#7FC8D8','#FFFFFF'][i%4],{cast:false})}
  const bx0=((t*3)%80)-40;for(let i=0;i<5;i++){const x=cx+bx0-Math.abs(i-2)*.9,z=cz-8+(i-2)*.7,y=9+Math.sin(t*3+i)*.1,fl=Math.sin(t*10+i)*.6;for(const s of [-1,1])D(G.box,M.chain(M.T(x,y,z),M.RY(Math.PI/2),M.RZ(s*fl),M.T(s*.14,0,0),M.S(.28,.015,.09)),'#3A3A3A',{cast:false})}}
 // asap cerobong: rumah lahan pagi/sore, toko roti pas buka
 const asap=(x,y,z)=>{for(let i=0;i<5;i++){const f=((t*.35+i/5)%1);D(G.sph,M.chain(M.T(x+Math.sin(t+i)*.15*f,y+f*2.2,z),M.S(.15+f*.35,.15+f*.35,.15+f*.35)),'#EDEDED',{alpha:.55*(1-f),cast:false})}};
 if(VZ==='rumah'&&!VISIT&&((h>=6&&h<9)||(h>=17&&h<21)))asap(HOUSE.x+1.4,3.8,HOUSE.z-.6);if(VZ==='kota'&&h>=8&&h<20)asap(SHOP.roti.x+1.6,4.2,SHOP.roti.z-.8)}
// 🐱 kucing kota: jalan-jalan, bisa dielus
const KUCING=[{x:35,z:9.6,tx:35,tz:9.6,w:0,c:'#F4A261',yaw:0,nm:'Oyen'},{x:30,z:5.4,tx:30,tz:5.4,w:2,c:'#3A3A3A',yaw:0,nm:'Mochi'}];
function kucingStep(dt){const h=hourNow();for(const k of KUCING){if(k.w>0){k.w-=dt;continue}const dx=k.tx-k.x,dz=k.tz-k.z,d=Math.hypot(dx,dz);if(d<.08){k.w=2+Math.random()*7;const n=WP[Math.floor(Math.random()*11)];k.tx=n[0]+(Math.random()-.5)*2;k.tz=n[1]+(Math.random()-.5)*2;continue}const st=Math.min(d,(h>=21||h<6?.3:.9)*dt);k.x+=dx/d*st;k.z+=dz/d*st;k.yaw=Math.atan2(dx,dz);k.mv=1}}
function kucingGfx(t){for(const k of KUCING){const w=M.chain(M.T(k.x,0,k.z),M.RY(k.yaw)),G1=(m,c,o)=>D(G.sph,M.mul(w,m),c,o||{cast:false}),jl=k.w>0?0:Math.sin(t*12)*.03;
 G1(M.chain(M.T(0,.22+jl,0),M.S(.16,.14,.26)),k.c);G1(M.chain(M.T(0,.36,.2),M.S(.12,.11,.11)),k.c);for(const s of [-1,1]){D(G.box,M.mul(w,M.chain(M.T(s*.06,.46,.21),M.RZ(s*.3),M.S(.04,.07,.03))),k.c,{cast:false});G1(M.chain(M.T(s*.045,.37,.3),M.S(.018,.022,.01)),'#2B2B30')}
 D(G.box,M.mul(w,M.chain(M.T(0,.32,-.24),M.RX(-.9+Math.sin(t*3+k.x)*.25),M.T(0,.12,0),M.S(.035,.26,.035))),k.c,{cast:false});for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]])D(G.box,M.mul(w,M.chain(M.T(a*.08,0,b*.12),M.S(.05,.12+(k.w>0?0:Math.sin(t*12+a*b)*.03),.05))),k.c,{cast:false})}}
function kucingDekat(){if(zonaNow()!=='kota'||TOKO||INSIDE)return null;return KUCING.find(k=>Math.hypot(k.x-P.x,k.z-P.z)<1.3)||null}
function elusKucing(k){k.w=4;k.yaw=Math.atan2(P.x-k.x,P.z-k.z);sfx('meong');gesMe('kasih',1);for(let i=0;i<4;i++)setTimeout(()=>floatTxt('❤️',k.x+(Math.random()-.5)*.4,.8,k.z),i*150);const d=tglNyata();S.elus=S.elus||{};if(S.elus[k.nm]!==d){S.elus[k.nm]=d;tambahXP(3);toast('🐱 '+k.nm+' seneng dielus! +3 XP')}else toast('🐱 '+k.nm+': meong~')}
// 🔊 suara suasana: hujan, jangkrik malam, keramaian kota
let ambT=0,HUJANG=null;function ambStep(dt){if(!AC||MUTE||AC.state!=='running'||!S)return;const hj=S.cuaca==='hujan'&&!INSIDE&&!TOKO;
 if(!HUJANG){const src=AC.createBufferSource();src.buffer=NOISE;src.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=1600;HUJANG=AC.createGain();HUJANG.gain.value=0;src.connect(f);f.connect(HUJANG);HUJANG.connect(SFXG);src.start()}
 HUJANG.gain.setTargetAtTime(hj?.05:0,AC.currentTime,.6);ambT-=dt;if(ambT>0)return;ambT=.8+Math.random()*1.5;const h=hourNow();
 if(!INSIDE&&!TOKO&&(h>=19||h<5)&&!hj&&Math.random()<.7)sfx('jangkrik');if(zonaNow()==='kota'&&!TOKO&&!INSIDE&&h>=8&&h<21&&(OTH.size+jalanAktif())>1&&Math.random()<.35)sfx('rame')}
// ---------- 🎣 DANAU KOTA & MANCING ----------
// danau berbentuk alami (gabungan beberapa lengkungan) + dermaga kayu buat spot mancing
const LB=[[33,20.2,3.5,2.5],[30.4,19.3,1.5,1.2],[35.7,21.3,1.6,1.3],[33.6,18.2,1.6,1.0]];
const DERMAGA={x:36.4,z0:17.3,z1:20.7,w:.9};const diDermaga=(x,z)=>Math.abs(x-DERMAGA.x)<DERMAGA.w/2&&z>DERMAGA.z0&&z<DERMAGA.z1;
const elLB=(x,z)=>Math.min(...LB.map(l=>Math.hypot((x-l[0])/l[2],(z-l[1])/l[3])));
function dekatDanau(){if(zonaNow()!=='kota'||TOKO||INSIDE||FISH)return false;if(diDermaga(P.x,P.z)&&P.z>19.4)return true;const e=elLB(P.x,P.z);return e>1&&e<1.4}
let FISH=null,REEL=null,IKANJ=null;
function pilihIkan(dermaga){const h=hourNow(),m=tgl(S.day).m,malam=h>=18||h<6;const L=Object.entries(IKAN).map(([k,v])=>[k,k==='lele'?(malam?30:0):k==='kepiting'?(m===1?15:0):k==='koi'&&malam?6:v[3]]).map(([k,w])=>[k,dermaga&&ITEM[k].sell>=30?w*1.8:dermaga&&ITEM[k].sell<=1?w*.4:w]).filter(x=>x[1]>0);
 let r=Math.random()*L.reduce((n,x)=>n+x[1],0),k=L[0][0];for(const [kk,w] of L){if((r-=w)<=0){k=kk;break}}return k}
function lemparPancing(){if(S.E<4)return toast('Tenaga lo abis, istirahat dulu');{let ada=false;for(let a=0;a<16&&!ada;a++)for(const r of [1.6,2.4,3.2])if(diAir(P.x+Math.sin(a/16*6.283)*r,P.z+Math.cos(a/16*6.283)*r)){ada=true;break}if(!ada)return toast('🎣 Deketin pinggir danau dulu, baru lempar pancingnya')}tire(2);let fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);
 if(!diAir(P.x+fx*2.2,P.z+fz*2.2)){let bl=LB[0],bd=1e9;for(const l of LB){const d=Math.hypot(l[0]-P.x,l[1]-P.z);if(d<bd){bd=d;bl=l}}P.yaw=Math.atan2(bl[0]-P.x,bl[1]-P.z);fx=Math.sin(P.yaw);fz=Math.cos(P.yaw)}
 let d=2.4+Math.random()*.6,bx0=P.x+fx*d,bz0=P.z+fz*d;for(let k=0;k<12&&!diAir(bx0,bz0);k++){d+=.3;bx0=P.x+fx*d;bz0=P.z+fz*d}if(!diAir(bx0,bz0)){S.E+=2;return toast('🎣 Hadap ke danau dulu, lemparnya harus kena air')}
 const nib=[];let tt=1.6+Math.random();const wait=3+Math.random()*5;while(tt<wait-.6){nib.push(tt);tt+=.9+Math.random()*1.4}
 FISH={ph:'lempar',t:0,bx:bx0,bz:bz0,wait,nib,dm:diDermaga(P.x,P.z)};fokusKam({mancing:1,x:P.x+(bx0-P.x)*.6,z:P.z+(bz0-P.z)*.6,yaw:P.yaw+Math.PI,pitch:.42,dist:TOUCH?6.2:5.6,ty:.2});gesLokal('angkat',99);if(AC&&!MUTE)try{noise(AC.currentTime,.3,.06,'bandpass',2200,1.5)}catch(e){}}
function cipratan(x,z,n,v){burst(x,.12,z,['#BFE6FF','#FFFFFF','#8FD3FF'],n||10,v||1,1.8,.05)}
function fishStep(dt){if(!FISH&&!REEL){if(CAMF&&CAMF.mancing&&!IKANJ)lepasFokus();return}if(CAMF&&CAMF.mancing){const tx=FISH.bx*.7+P.x*.3,tz=FISH.bz*.7+P.z*.3;CAMF.x+=(tx-CAMF.x)*Math.min(1,dt*3);CAMF.z+=(tz-CAMF.z)*Math.min(1,dt*3);CAMF.dist=REEL?(TOUCH?5:4.6)+(REEL.sentak>0?-.5:0):FISH.ph==='gigit'?(TOUCH?4.8:4.4):(TOUCH?6.2:5.6)}if(REEL)return reelStep(dt);FISH.t+=dt;if(Math.hypot(P.vx,P.vz)>.1){FISH=null;P.gesT=0;return toast('🎣 Pancingnya ditarik balik')}
 if(FISH.ph==='lempar'&&FISH.t>=.7){FISH.ph='tunggu';cipratan(FISH.bx,FISH.bz,12,1.2);FISH.rip=[FISH.t];sfx('pop');return}
 if(FISH.ph==='tunggu'){if(FISH.nib.length&&FISH.t>FISH.nib[0]){FISH.nib.shift();FISH.dip=FISH.t;FISH.rip.push(FISH.t);if(AC&&!MUTE)try{tone('sine',300,AC.currentTime,.06,.05)}catch(e){}buzz(15)}
  if(FISH.t>FISH.wait){FISH.ph='gigit';FISH.bt=FISH.t;FISH.k=pilihIkan(FISH.dm);cipratan(FISH.bx,FISH.bz,18,1.6);FISH.rip.push(FISH.t);sfx('pop');buzz(120);floatTxt('❗',FISH.bx,1.3,FISH.bz)}return}
 if(FISH.ph==='gigit'&&FISH.t-FISH.bt>1.25){FISH=null;P.gesT=0;sfx('tanam');toast('💨 Ikannya lepas! Pencet TARIK pas pelampungnya ketarik ke bawah')}}
function tarikPancing(){if(!FISH||REEL)return;if(FISH.ph!=='gigit'){FISH=null;P.gesT=0;return toast('Kecepetan! Ikannya kabur 🐟💨')}
 const it=ITEM[FISH.k],kuat=Math.max(.25,Math.min(1,it.sell/120));FISH.ph='tarik';REEL={k:FISH.k,kuat,ten:45,prog:0,hold:false,tarikT:0,tarikL:1+Math.random(),longgar:0,sx:FISH.bx,sz:FISH.bz};
 const el=document.createElement('div');el.id='reelUI';el.innerHTML=`<div class="rTop"><b>🎣 Tarik ikannya!</b><small>TAHAN tombol buat gulung. Jaga jarum di area hijau, jangan sampai merah (senar putus). Lama di tengah (emas) = ✨ PERFECT bonus koin!</small></div><div class="rBar"><i class="rOk"></i><i class="rBad"></i><b id="rJar"></b></div><div class="rProg"><s id="rPr"></s></div><button id="rGul">🌀 GULUNG</button>`;document.body.appendChild(el);
 const b=$('rGul'),on=e=>{e.preventDefault();REEL&&(REEL.hold=true)},off=()=>{REEL&&(REEL.hold=false)};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);
 REEL.key=e=>{if(e.code==='Space'||e.key==='Enter'){e.preventDefault();if(REEL)REEL.hold=e.type==='keydown'}};addEventListener('keydown',REEL.key);addEventListener('keyup',REEL.key);UI.busy=true;$('ctl').classList.add('hide');gesLokal('angkat',99)}
function reelStep(dt){const R=REEL;if(!R)return;R.tarikT+=dt;if(R.tarikT>R.tarikL){R.tarikT=0;R.tarikL=.7+Math.random()*1.3;R.sentak=.45;cipratan(FISH.bx,FISH.bz,8,1.1);buzz(40)}
 let d=R.hold?52:-42;if(R.sentak>0){R.sentak-=dt;d+=70*R.kuat}R.ten=Math.max(0,Math.min(100,R.ten+d*dt));
 R.tot=(R.tot||0)+dt;if(R.ten>=42&&R.ten<=64)R.emas=(R.emas||0)+dt;const ok=R.ten>=28&&R.ten<=78;if(ok)R.prog+=(R.hold?24:7)*dt*(1.15-.5*R.kuat);if(R.ten<=0)R.longgar+=dt;else R.longgar=0;
 const f=Math.min(1,R.prog/100)*.75,sw=Math.sin(performance.now()/180)*(.6*(1-f));FISH.bx=R.sx+(P.x-R.sx)*f+Math.cos(P.yaw)*sw;FISH.bz=R.sz+(P.z-R.sz)*f-Math.sin(P.yaw)*sw;
 if(Math.random()<dt*4)cipratan(FISH.bx,FISH.bz,4,.8);if(R.hold&&AC&&!MUTE&&Math.random()<dt*10)try{tone('square',160+R.ten*4,AC.currentTime,.03,.015)}catch(e){}
 const j=$('rJar');if(j){j.style.left=R.ten+'%';j.classList.toggle('bahaya',R.ten>78||R.ten<28)}const pr=$('rPr');if(pr)pr.style.width=Math.min(100,R.prog)+'%';
 if(R.ten>=100)return reelBeres(0,'💥 Senarnya putus! Jangan ditahan terus pas ikannya nyentak.');if(R.longgar>1.6)return reelBeres(0,'💨 Senarnya kendor, ikannya kabur. Tahan tombolnya!');if(R.prog>=100)return reelBeres(1)}
function reelBeres(dapat,msg){const R=REEL;REEL=null;removeEventListener('keydown',R.key);removeEventListener('keyup',R.key);const el=$('reelUI');if(el)el.remove();UI.busy=false;$('ctl').classList.remove('hide');const bx0=FISH.bx,bz0=FISH.bz;FISH=null;P.gesT=0;
 if(!dapat){sfx('tanam');gesMe('lemas',1);return toast(msg)}IKANJ={k:R.k,t0:performance.now()/1000,x0:bx0,z0:bz0};cipratan(bx0,bz0,20,1.8);const pf=(R.emas||0)/Math.max(.1,R.tot||1)>.5;if(CAMF&&CAMF.mancing){CAMF.x=P.x;CAMF.z=P.z;CAMF.dist=TOUCH?4.2:3.8;CAMF.pitch=.3}
 setTimeout(()=>{dapatIkan(R.k);if(pf&&ITEM[R.k]&&ITEM[R.k].sell>1){const b=Math.max(5,Math.round(ITEM[R.k].sell*.5));S.money+=b;hud();save();umumin('✨ PERFECT CATCH! +🪙'+b);sfx('juara');burst(P.x,2.2,P.z,['#FFD23F','#FFFFFF','#FF8FB1'],26,1.6,2.8,.07)}setTimeout(()=>{if(CAMF&&CAMF.mancing)lepasFokus()},1800)},650)}
function dapatIkan(k){const it=ITEM[k],iv=IKAN[k];addInv(k,1);sfx(it.sell>=100?'juara':it.sell<=1?'tanam':'koin');gesMe(it.sell<=1?'lemas':'hore',1.4);burst(P.x,1.6,P.z,['#8FD3FF','#FFFFFF','#FFD23F'],14,1.2,2.4,.05);misiEv('ikan');if(it.sell>1)tambahXP(it.sell>=100?20:3);
 const base={ikanmas:[18,35],nila:[15,30],udang:[8,16],lele:[25,55],kepiting:[10,22],koi:[30,70]}[k];let cm=0,rek=false;if(base){cm=Math.round(base[0]+Math.pow(Math.random(),1.6)*(base[1]-base[0]));S.ikanMax=S.ikanMax||{};if(cm>(S.ikanMax[k]||0)){rek=!!S.ikanMax[k];S.ikanMax[k]=cm}}
 if(it.sell>=100)kabarin('ikan',it.nm+' langka');save();
 let c=$('ikanCard');if(!c){c=document.createElement('div');c.id='ikanCard';document.body.appendChild(c)}c.innerHTML=`<b>${it.ic}</b><div><strong>${it.sell<=1?'Yah… dapet '+it.nm+' 😅':it.sell>=100?'WOW! '+it.nm+' (langka)':'Dapet '+it.nm+'!'}</strong>${cm?`<small>📏 ${cm} cm${rek?' · 🏆 REKOR BARU!':''} · jual 💰${it.sell}</small>`:''}</div>`;c.classList.remove('go');void c.offsetWidth;c.classList.add('go')}
function danauGfx(t){const [x,z]=[33,20.2],mlm=hourNow()>=18||hourNow()<6;bx(36.5,.012,13.6,2,.02,4.6,'#E3CFA3',NC);bx(29.9,.012,24.5,2.6,.02,0.9,'#E3CFA3',NC);
 for(const [px,pz] of [[30,17],[37.9,17],[30,23],[37.6,23.4]]){bx(px,0,pz,.1,1.6,.1,'#2B2B30');D(G.sph,M.chain(M.T(px,1.66,pz),M.S(.14,.14,.14)),'#FFF6C4',{em:mlm?1.4:.3,cast:false})}
 for(const bx0 of [32.0,29.6]){bx(bx0,.3,16.6,1.4,.06,.4,'#A0662E');for(const q of [-.55,.55])bx(bx0+q,0,16.6,.06,.3,.3,'#5B3A1E')}
 // tepian: rumput lebih gelap, pasir, pasir basah, air, bagian dalam lebih gelap
 for(const [lx,lz,a,b] of LB)D(G.cyl16,M.chain(M.T(lx,.006,lz),M.S(a+.75,.01,b+.75)),'#6DB04F',NC);
 for(const [lx,lz,a,b] of LB)D(G.cyl16,M.chain(M.T(lx,.012,lz),M.S(a+.4,.02,b+.4)),'#E6D4A6',NC);
 for(const [lx,lz,a,b] of LB)D(G.cyl16,M.chain(M.T(lx,.02,lz),M.S(a+.14,.02,b+.14)),'#C9B485',NC);
 for(const [lx,lz,a,b] of LB)D(G.cyl16,M.chain(M.T(lx,.03,lz),M.S(a,.03,b)),'#3E95CF',{em:.22,cast:false});
 for(const [lx,lz,a,b] of LB.slice(0,3))D(G.cyl16,M.chain(M.T(lx,.034,lz),M.S(a*.55,.03,b*.5)),'#2B78B0',{em:.18,cast:false});
 for(let i=0;i<(LITE?6:14);i++){const l=LB[i%3],q=i*2.3+t*.15,rr=.3+.5*((i*.37)%1);D(G.box,M.chain(M.T(l[0]+Math.cos(q)*l[2]*rr,.068,l[1]+Math.sin(q*1.3)*l[3]*rr),M.RY(.3),M.S(.35,.004,.04)),'#FFFFFF',{em:.6,alpha:.35+.25*Math.sin(t*2+i),cast:false})}
 // batu tepian
 for(let i=0;i<16;i++){const l=LB[i%4],q=i*1.9+.4,r=1.08;const sx=.18+((i*7)%5)*.05;D(G.sphHi,M.chain(M.T(l[0]+Math.cos(q)*(l[2]*r+.1),.06,l[1]+Math.sin(q)*(l[3]*r+.1)),M.S(sx,sx*.6,sx*.8)),i%3?'#9AA0A6':'#7E848A',{})}
 // ilalang & tanaman air
 for(let i=0;i<10;i++){const l=LB[(i*3)%4],q=i*.95+2.2,cx=l[0]+Math.cos(q)*(l[2]*.98),cz=l[1]+Math.sin(q)*(l[3]*.98);if(diDermaga(cx,cz))continue;for(let j=0;j<5;j++){const h=.55+((i+j)%4)*.15,sw=Math.sin(t*1.5+i+j)*.06;D(G.box,M.chain(M.T(cx+(j-2)*.07,0,cz+((j*3)%5-2)*.05),M.RZ(sw),M.S(.025,h,.025)),'#5E8C3A',NC);if(j%2)D(G.cyl8,M.chain(M.T(cx+(j-2)*.07+sw*h,h-.05,cz+((j*3)%5-2)*.05),M.S(.04,.16,.04)),'#7A4B22',NC)}}
 // teratai
 for(let i=0;i<7;i++){const l=LB[i%3],q=i*1.7+.6,r=.55+(i%3)*.12,lx=l[0]+Math.cos(q)*l[2]*r,lz=l[1]+Math.sin(q)*l[3]*r;D(G.cyl16,M.chain(M.T(lx,.07,lz),M.RY(q),M.S(.3,.01,.3)),'#4E9F3D',NC);D(G.box,M.chain(M.T(lx+.18,.072,lz),M.RY(q),M.S(.16,.012,.05)),'#3E95CF',NC);if(i%3===0){for(let k=0;k<5;k++)D(G.sph,M.chain(M.T(lx+Math.cos(k*1.26)*.06,.13,lz+Math.sin(k*1.26)*.06),M.S(.05,.035,.03)),'#FF8FB1',{em:.3,cast:false});D(G.sph,M.chain(M.T(lx,.15,lz),M.S(.035,.03,.035)),'#FFD23F',{em:.4,cast:false})}}
 // bebek berenang
 for(let i=0;i<2;i++){const a=t*.18+i*3.1,dx=Math.cos(a)*2.2,dz=Math.sin(a)*1.4,bxx=x+dx,bzz=z+dz,yw=Math.atan2(-Math.sin(a)*2.2,Math.cos(a)*1.4),bob=Math.sin(t*3+i)*.015;const W=m=>M.mul(M.chain(M.T(bxx,.08+bob,bzz),M.RY(yw)),m);
  D(G.sph,W(M.chain(M.T(0,.08,0),M.S(.16,.1,.22))),i?'#8B6B4A':'#FAFAFA');D(G.sph,W(M.chain(M.T(0,.22,.14),M.S(.08,.08,.08))),i?'#2F6B3A':'#FAFAFA',NC);D(G.box,W(M.chain(M.T(0,.21,.23),M.S(.05,.025,.07))),'#F2A93B',NC);D(G.sph,W(M.chain(M.T(0,.14,-.2),M.RX(-.6),M.S(.05,.06,.04))),i?'#5B4A3A':'#EDEDED',NC);
  const rr=(t*.8+i*.5)%1;D(G.cyl16,M.chain(M.T(bxx,.071,bzz),M.S(.25+rr*.5,.002,.25+rr*.5)),'#FFFFFF',{alpha:.35*(1-rr),cast:false})}
 // ikan loncat & riak air
 {const p0=Math.floor(t/5.5),ph=(t/5.5)%1,R2=rngDari('lompat'+p0),l=LB[Math.floor(R2()*3)],q=R2()*6.28,rr=R2()*.6,fx0=l[0]+Math.cos(q)*l[2]*rr,fz0=l[1]+Math.sin(q)*l[3]*rr;
  if(ph<.12){const f=ph/.12;D(G.sph,M.chain(M.T(fx0+f*.6,.1+Math.sin(f*Math.PI)*.7,fz0),M.RZ(-1+f*2),M.S(.07,.16,.05)),'#FF8A2A',{em:.3,cast:false})}if(ph>.1&&ph<.5){const r=(ph-.1)/.4;D(G.cyl16,M.chain(M.T(fx0+.6,.072,fz0),M.S(.1+r*.9,.002,.1+r*.9)),'#FFFFFF',{alpha:.5*(1-r),cast:false})}}
 // dermaga kayu (spot mancing)
 {const g=DERMAGA,L=g.z1-g.z0;for(let k=0;k<Math.round(L/.25);k++)bx(g.x,.14,g.z0+.12+k*.25,g.w,.05,.22,k%2?'#A0703F':'#B07D48');for(const zz of [g.z0+.6,g.z0+L*.55,g.z1-.1])for(const q of [-1,1])bx(g.x+q*(g.w/2-.05),-.2,zz,.1,.42,.1,'#5B3A1E');
  for(const q of [-1,1]){bx(g.x+q*(g.w/2-.03),.19,g.z0+L/2,.04,.35,L-.2,'#7A4B22',{alpha:.0});for(let k=0;k<4;k++)bx(g.x+q*(g.w/2-.03),.19,g.z0+.4+k*(L-.8)/3,.05,.38,.05,'#7A4B22')}bx(g.x-g.w/2+.03,.55,g.z0+L/2,.04,.04,L-.4,'#7A4B22');bx(g.x+g.w/2-.03,.55,g.z0+L/2,.04,.04,L-.4,'#7A4B22');
  bx(g.x+.35,.19,g.z1-.2,.06,.9,.06,'#3A2A1A');D(G.sph,M.chain(M.T(g.x+.35,1.12,g.z1-.2),M.S(.1,.13,.1)),'#FFE7A0',{em:mlm?1.5:.3,cast:false});
  bx(g.x-.7,0,g.z0-.1,.08,1.2,.08,'#5B3A1E');D(G.box,M.chain(M.T(g.x-.7,1.15,g.z0-.06),M.S(1.3,.36,.03)),'#FFFFFF',{tex:sign('🎣 SPOT MANCING','#BDE3FF'),em:.5,cast:false})}
 bx(29.0,0,17.0,.08,1.2,.08,'#5B3A1E');D(G.box,M.chain(M.T(29.0,1.15,17.04),M.S(1.3,.36,.03)),'#FFFFFF',{tex:sign('🎣 DANAU KOTA','#BDE3FF'),em:.5,cast:false});
 // joran, senar, pelampung, ikan
 if(FISH){const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw),py=panggungY(P.x,P.z),hx=P.x+fx*.25,hz=P.z+fz*.25,ten=REEL?REEL.ten/100:0,tipx=P.x+fx*1.3,tipz=P.z+fz*1.3,tipy=py+1.9-ten*.6-(FISH.ph==='gigit'?.25:0);
  for(let i=0;i<=8;i++){const f=i/8;D(G.box,M.chain(M.T(hx+(tipx-hx)*f,py+1.0+(tipy-py-1.0)*f-Math.sin(f*Math.PI)*ten*.2,hz+(tipz-hz)*f),M.S(.035-f*.015,.035-f*.015,.035-f*.015)),'#6B4423',{cast:false})}
  let bxp=FISH.bx,bzp=FISH.bz,byp=.1;if(FISH.ph==='lempar'){const f=Math.min(1,FISH.t/.7);bxp=tipx+(FISH.bx-tipx)*f;bzp=tipz+(FISH.bz-tipz)*f;byp=tipy+(.1-tipy)*f+Math.sin(f*Math.PI)*1.2}
  else{const dip=FISH.dip&&FISH.t-FISH.dip<.3?-.06:0;byp=FISH.ph==='gigit'?-.05+Math.sin(t*30)*.05:FISH.ph==='tarik'?.02+Math.sin(t*25)*.04:.1+Math.sin(t*3)*.02+dip}
  const sag=FISH.ph==='lempar'?0:(REEL?.05:.35);for(let i=1;i<14;i++){const f=i/14;D(G.box,M.chain(M.T(tipx+(bxp-tipx)*f,tipy+(byp+.08-tipy)*f-Math.sin(f*Math.PI)*sag,tipz+(bzp-tipz)*f),M.S(.01,.01,.01)),'#F5F5F5',{cast:false})}
  D(G.sph,M.chain(M.T(bxp,byp,bzp),M.S(.08,.1,.08)),'#E53935',{em:.5,cast:false});D(G.sph,M.chain(M.T(bxp,byp+.08,bzp),M.S(.05,.05,.05)),'#FFFFFF',{cast:false});
  for(const r0 of (FISH.rip||[])){const r=(FISH.t-r0)/1.2;if(r>0&&r<1)D(G.cyl16,M.chain(M.T(FISH.bx,.072,FISH.bz),M.S(.1+r*.8,.002,.1+r*.8)),'#FFFFFF',{alpha:.6*(1-r),cast:false})}
  if(REEL){D(G.sph,M.chain(M.T(bxp+Math.sin(t*9)*.15,.05,bzp+Math.cos(t*7)*.15),M.RY(t*6),M.S(.1,.05,.25)),'#1E3A4A',{alpha:.7,cast:false})}}
 if(IKANJ){const f=(performance.now()/1000-IKANJ.t0)/.65;if(f>1)IKANJ=null;else{const it=IKAN[IKANJ.k],c=it&&it[2]>=100?'#FF8A2A':it&&it[2]<=1?'#7A6A5A':'#C9D6DF';D(G.sph,M.chain(M.T(IKANJ.x0+(P.x-IKANJ.x0)*f,.2+Math.sin(f*Math.PI)*1.6+f*1.2,IKANJ.z0+(P.z-IKANJ.z0)*f),M.RX(f*9),M.S(.1,.08,.24)),c,{em:.3,cast:false})}}}
// ---------- 🐾 PELIHARAAN ----------
const PET={x:0,z:0,yaw:0,mv:0,ok:0};
function panelAdopsi(){let j='kucing',c='#F4A261';const C={kucing:['#F4A261','#3A3A3A','#FFFFFF','#B5835A','#9E9E9E'],anjing:['#C8A27A','#FFFFFF','#3A3A3A','#8B5A2B','#E8C99B']};
 const draw=()=>{panel('🐾 ADOPSI PELIHARAAN',`<div class="hTab"><button data-pj="kucing" class="${j==='kucing'?'on':''}">🐱 Kucing</button><button data-pj="anjing" class="${j==='anjing'?'on':''}">🐶 Anjing</button></div><div class="small">Warna bulu:</div><div class="sws">${C[j].map(w=>`<button class="sw ${w===c?'on':''}" data-pc="${w}" style="background:${w}"></button>`).join('')}</div><input id="petNm" maxlength="12" placeholder="Kasih nama (mis. Oyen)" style="width:100%;box-sizing:border-box;padding:10px;border:2px solid #2B1D0E;border-radius:10px;margin:8px 0;font:700 14px Inter"><button class="pri" id="petOk">🐾 Adopsi (💰400)</button>`);
  $('pBody').querySelectorAll('[data-pj]').forEach(b=>b.onclick=()=>{j=b.dataset.pj;c=C[j][0];draw()});$('pBody').querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{c=b.dataset.pc;draw()});
  $('petOk').onclick=()=>{const nm=($('petNm').value||'').trim().replace(/[<>]/g,'').slice(0,12)||(j==='kucing'?'Oyen':'Bruno');if(S.money<400||S.pet)return;S.money-=400;S.pet={j,c,nm};PET.ok=0;hud();save();sfx('juara');closePanel();burst(P.x,1.2,P.z,['#FF8FB1','#FFD23F'],20,1.4,2.4,.06);say(['🐾 '+nm+' sekarang ikut lo ke mana-mana!','Elus dia tiap hari ya, biar seneng.'],'PAK BENIH')}};draw()}
function petStep(dt){if(!S||!S.pet)return;if(!PET.ok||Math.hypot(PET.x-P.x,PET.z-P.z)>8){PET.x=P.x-Math.sin(P.yaw)*1.1;PET.z=P.z-Math.cos(P.yaw)*1.1;PET.ok=1}const tx=P.x-Math.sin(P.yaw)*1.0+.5,tz=P.z-Math.cos(P.yaw)*1.0,dx=tx-PET.x,dz=tz-PET.z,d=Math.hypot(dx,dz);
 if(d>.25){const sp=Math.min(d,(d>2?5.5:2.6)*dt);const nx=PET.x+dx/d*sp,nz=PET.z+dz/d*sp;PET.x=nx;PET.z=nz;PET.yaw=Math.atan2(dx,dz);PET.mv=1}else PET.mv=0}
function hewanGfx(j,c,x,z,yaw,t,mv,duduk){const w=M.chain(M.T(x,0,z),M.RY(yaw)),G1=(m,cc)=>D(G.sph,M.mul(w,m),cc,{cast:false}),jl=mv?Math.abs(Math.sin(t*12))*.04:0,an=j==='anjing',s=an?1.15:1;
 G1(M.chain(M.T(0,(.22+jl)*s-(duduk?.05:0),0),M.S(.16*s,.14*s,.26*s)),c);G1(M.chain(M.T(0,.38*s,.2*s),M.S(.13*s,.12*s,.12*s)),c);if(an)G1(M.chain(M.T(0,.35*s,.32*s),M.S(.06,.05,.07)),c);G1(M.chain(M.T(0,.36*s,(an?.38:.31)*s),M.S(.025,.02,.02)),'#2B2B30');
 for(const q of [-1,1]){if(an)D(G.box,M.mul(w,M.chain(M.T(q*.12*s,.38*s,.18*s),M.RZ(q*.4),M.S(.04,.12,.08))),c==='#FFFFFF'?'#C8A27A':'#6B4423',{cast:false});else D(G.box,M.mul(w,M.chain(M.T(q*.06,.48,.21),M.RZ(q*.3),M.S(.04,.07,.03))),c,{cast:false});G1(M.chain(M.T(q*.05*s,.4*s,.3*s),M.S(.02,.024,.01)),'#2B2B30')}
 D(G.box,M.mul(w,M.chain(M.T(0,.32*s,-.24*s),M.RX(an?-.4+Math.sin(t*(mv?14:6))*.5:-.9+Math.sin(t*3)*.25),M.T(0,.1,0),M.S(.035,(an?.18:.26),.035))),c,{cast:false});
 if(!duduk)for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]])D(G.box,M.mul(w,M.chain(M.T(a*.08*s,0,b*.12*s),M.S(.05,.12*s+(mv?Math.sin(t*12+a*b)*.03:0),.05))),c,{cast:false})}
function petGfx(t){if(S&&S.pet&&!INSIDE&&!TOKO&&!BUS&&PET.ok)hewanGfx(S.pet.j,S.pet.c,PET.x,PET.z,PET.yaw,t,PET.mv,!PET.mv);
 if(zonaNow()==='kota')for(const r of OTH.values())if(r.pt&&r.drawT){const [j,c]=r.pt.split(':');r.px=r.px==null?r.x:r.px+(r.x-.7-r.px)*.08;r.pz=r.pz==null?r.z:r.pz+(r.z-.7-r.pz)*.08;hewanGfx(j,c,r.px,r.pz,r.yaw||0,t,r.mv,!r.mv)}}
function petDekat(){if(!(S&&S.pet&&!FISH&&PET.ok&&!PET.mv&&!INSIDE&&!TOKO))return false;const dx=PET.x-P.x,dz=PET.z-P.z,d=Math.hypot(dx,dz);if(d>1.4)return false;let a=Math.atan2(dx,dz)-P.yaw;a=Math.atan2(Math.sin(a),Math.cos(a));return Math.abs(a)<.6}
function elusPet(){sfx(S.pet.j==='anjing'?'gukguk':'meong');gesMe('kasih',1);for(let i=0;i<5;i++)setTimeout(()=>floatTxt('❤️',PET.x+(Math.random()-.5)*.4,.8,PET.z),i*140);const d=tglNyata();if(S.pet.elus!==d){S.pet.elus=d;tambahXP(5);save();toast('🐾 '+S.pet.nm+' seneng banget! +5 XP')}else toast('🐾 '+S.pet.nm+' goyang-goyang ekor')}
// ---------- 🎲 KEJADIAN HARIAN: pedagang keliling & harta karun ----------
const PEDAGANG=[31.6,9.6];
function pedagangHari(){const d=tglNyata(),r=rngDari('pedagang'+d);return r()<.45}
function pedagangDekat(){const h=hourNow();return pedagangHari()&&h>=8&&h<20&&zonaNow()==='kota'&&!TOKO&&!INSIDE&&Math.hypot(P.x-PEDAGANG[0],P.z-PEDAGANG[1])<1.8}
function tawaranPedagang(){const d=tglNyata(),r=rngDari('dagang'+d+ME.u),ks=Object.keys(KARYA).filter(k=>KARYA[k]!==S.seni),L=[];
 for(let i=0;i<2;i++){const k=ks[Math.floor(r()*ks.length)];L.push({k,n:1,h:Math.round(ITEM[k].sell*1.4),nm:ITEM[k].ic+' '+ITEM[k].nm,ket:'karya jalur lain, buat koleksi'})}
 const tm=HIASK.taman.L[Math.floor(r()*HIASK.taman.L.length)];L.push({hias:'taman:'+tm[0],h:Math.round(tm[2]*.6),nm:tm[3]+' '+tm[1],ket:'hiasan taman, diskon 40%'});
 L.push({pakan:5,h:28,nm:'🌾 Pakan ayam ×5',ket:'lebih murah dari toko'});return L}
function panelPedagang(){const d=tglNyata(),beli=(S.dagang&&S.dagang.d===d)?S.dagang.b:[],L=tawaranPedagang();
 panel('🛒 PEDAGANG KELILING',`<div class="say">Halo! Gue cuma mampir hari ini aja. Besok-besok belum tentu dateng lho.</div>${L.map((x,i)=>`<div class="row"><div class="ic">${x.nm.split(' ')[0]}</div><div class="tx">${x.nm.split(' ').slice(1).join(' ')}<small>${x.ket}</small></div><button data-dg="${i}" ${beli.includes(i)||S.money<x.h||(x.hias&&hiasS().punya.includes(x.hias))?'disabled':''}>${beli.includes(i)?'✅':'💰'+x.h}</button></div>`).join('')}`);
 $('pBody').querySelectorAll('[data-dg]').forEach(b=>b.onclick=()=>{const i=+b.dataset.dg,x=L[i];if(S.money<x.h)return;S.money-=x.h;if(x.k)addInv(x.k,x.n);if(x.hias)hiasS().punya.push(x.hias);if(x.pakan)S.pakan=(S.pakan||0)+x.pakan;S.dagang={d,b:beli.concat(i)};hud();save();sfx('koin');toast('🛒 Kebeli: '+x.nm+(x.hias?' (pasang lewat Hias rumah)':''));panelPedagang()})}
function pedagangGfx(t){const h=hourNow();if(!pedagangHari()||h<8||h>=20)return;const [x,z]=PEDAGANG;bx(x,0,z,1.6,.8,.8,'#A0662E');bx(x,.8,z,1.7,.06,.9,'#C08A52');for(const q of [-1,1])bx(x+q*.75,0,z-.35,.08,2,.08,'#5B3A1E');bx(x,2,z,1.9,.12,1.1,'#E53935');bx(x,2.12,z,1.9,.06,1.1,'#FFFFFF');
 for(let i=0;i<4;i++)D(G.sph,M.chain(M.T(x-.55+i*.37,.95,z),M.S(.12,.12,.12)),['#FFD23F','#FF5FA2','#7FC8D8','#9BD17A'][i],{cast:false});D(G.box,M.chain(M.T(x,1.7,z+.47),M.S(1.6,.3,.03)),'#FFFFFF',{tex:sign('🛒 PEDAGANG KELILING','#FFF3C4'),em:.6,cast:false});
 person(PEDAGANGP,x,z-.85,0,t,false,{ex:'senyum',ges:Math.sin(t*.7)>.6?'lambai':'diam',ga:t})}
const PEDAGANGP={u:'pedagang',lk:'3:2:1',col:'#2E86DE',tas:'#8E5A3B',aks:1};
function hartaHari(){if(!S||S.tut<99)return null;const d=tglNyata();if(S.harta===d)return null;const r=rngDari('harta'+d+ME.u);if(r()>.4)return null;for(let i=0;i<20;i++){const x=1+Math.floor(r()*(FW-2)),z=1+Math.floor(r()*(FD-2)),T=ti(x,z);if(T&&!T.t&&!T.c&&!(x>=STARTER.x0&&x<STARTER.x1&&z>=STARTER.z0&&z<STARTER.z1))return [x,z]}return null}
function hartaGfx(t){const hk=hartaHari();if(!hk||VISIT)return;const [x,z]=hk;for(let i=0;i<3;i++){const a=t*2+i*2.1;D(G.box,M.chain(M.T(x+.5+Math.cos(a)*.25,.25+Math.sin(t*3+i)*.12,z+.5+Math.sin(a)*.25),M.RY(t*3),M.S(.07,.07,.07)),'#FFE97A',{em:1.4,cast:false})}D(G.cyl16,M.chain(M.T(x+.5,.03,z+.5),M.S(.3,.01,.3)),'#FFF3A0',{em:.8,alpha:.5,cast:false})}
function galiHarta(){const d=tglNyata();if(S.harta===d)return;S.harta=d;tire(3);gesMe('palu',.7);sfx('cangkul');const r=Math.random(),m=tgl(S.day).m,bn=Object.keys(CROP).filter(k=>MUSIMC[k].includes(m));let txt;
 if(r<.08){S.money+=500;txt='💰 500 koin! Peti harta karun!';sfx('juara')}else if(r<.45){const v=80+Math.floor(Math.random()*8)*20;S.money+=v;txt='💰 '+v+' koin kuno'}else if(r<.7){const ks=Object.keys(KARYA),k=ks[Math.floor(Math.random()*ks.length)];addInv(k,1);txt=ITEM[k].ic+' '+ITEM[k].nm+' antik'}else if(r<.9){const k=bn[Math.floor(Math.random()*bn.length)];addInv(k+'_b',8);txt=CROP[k].ic+' 8 benih '+CROP[k].nm}else{addInv('koi',1);txt='🎏 Ikan Koi… di dalem tanah?!'}
 hud();save();misiEv('harta');kabarin('harta','');burst(P.x,1,P.z,['#FFD23F','#FFFFFF','#C49A6C'],24,1.6,2.8,.07);setTimeout(()=>{panel('💎 HARTA KARUN!',`<div class="lvBig">💎</div><div class="say">Lo nemu:<br><b style="font-size:18px">${txt}</b></div><div class="small">Kadang ada yang berkilau lagi di lahan lo. Rajin-rajin cek ya!</div><button class="pri" id="htOk">Mantap!</button>`);$('htOk').onclick=closePanel},500)}
function kabarHarian(){if(!S||S.tut<99)return;const L=[];L.push('🎉 Jam Ramai 20.00 di alun-alun');if(pedagangHari())L.push('🛒 Pedagang keliling di alun-alun (08–20)');if(hartaHari())L.push('✨ Ada yang berkilau di lahan lo!');L.forEach((x,i)=>setTimeout(()=>toast(x),2500+i*4200))}
// ---------- 📣 AKTIVITAS WARGA + 🎉 JAM RAMAI ----------
function kabarin(t,x){if(!ME.tok)return;api('mainAktiv',{u:ME.u,tok:ME.tok,t,x:String(x||'').slice(0,40)}).catch(()=>{})}
let AKTIV={L:[],hariIni:0,ts:0},aktivI=0,aktivT=0;
async function muatAktiv(){AKTIV.ts=Date.now();try{const j=await api('mainAktiv');if(j&&j.ok){AKTIV.L=j.L||[];AKTIV.hariIni=j.hariIni||0}}catch(e){}}
const AKTIC={karya:'🎨 bikin',pesan:'📜 nganter pesanan',ikan:'🎣 dapet',level:'⭐ naik ke',harta:'💎 nemu harta',rumah:'🏡 pindah ke',pajang:'🖼️ majang',setor:'🏗️ nyetor',gelar:'👑 jadi',koleksi:'📖 lengkapin koleksi',tampil:'🎤 tampil di Panggung Festival',lomba:'🏆 juara Lomba Lahan'};
const lalu=ts=>{const m=Math.floor((Date.now()-ts)/60000);return m<1?'barusan':m<60?m+' mnt lalu':m<1440?Math.floor(m/60)+' jam lalu':Math.floor(m/1440)+' hr lalu'};
function jamRamai(){return Math.floor(hourNow())===20}
function jamRamaiLagi(){const h=hourNow();if(Math.floor(h)===20)return 0;let menit=Math.round((20-h)*60);if(menit<0)menit+=1440;return menit}
let ramaiT=0;function aktivStep(dt){const el=$('aktivBar');if(!el||!S)return;const diKota=zonaNow()==='kota'&&!TOKO&&!INSIDE&&S.tut>=99;
 if(Date.now()-AKTIV.ts>60000){muatAktiv();setTimeout(muatLomba,4000)}aktivT-=dt;
 if(jamRamai()&&diKota&&diFestival(P.x,P.z)){ramaiT+=dt;if(ramaiT>60){ramaiT=0;tambahXP(5);toast('🎸 Nonton konser: +5 XP')}}
 if(!diKota){el.classList.add('hide');return}if(aktivT>0){if(aktivT<41)el.classList.add('hide');return}aktivT=45;el.classList.remove('hide');
 const L=AKTIV.L.filter(e=>e.u!==ME.u&&Date.now()-e.ts<864e5*2),bar=[];
 if(jamRamai())bar.push('🎸 <b>JAM RAMAI</b>: konser di Panggung Festival sampai 21.00 · nonton = +5 XP/menit · pesanan +50%');
 if(AKTIV.hariIni>1)bar.push('👥 <b>'+AKTIV.hariIni+' warga</b> main hari ini');
 for(const e of L.slice(0,8))bar.push(`${(AKTIC[e.t]||'✨').split(' ')[0]} <b>@${escS(e.u)}</b> ${(AKTIC[e.t]||'').split(' ').slice(1).join(' ')} ${escS(e.x||'')} <i>${lalu(e.ts)}</i>`);
 if(!jamRamai()){const mn=jamRamaiLagi();bar.push('⏰ Konser Jam Ramai '+(mn<60?mn+' menit':Math.floor(mn/60)+' jam')+' lagi (20.00 WIB) di Panggung Festival')}
 if(!bar.length)return el.classList.add('hide');aktivI=(aktivI+1)%bar.length;el.innerHTML=bar[aktivI];el.classList.remove('anim');void el.offsetWidth;el.classList.add('anim')}
// ---------- 🎨 HIAS RUMAH ----------
const HIASK={cat:{nm:'Dinding',h:300,L:[['#F2D7B6','Krem'],['#FFFFFF','Putih'],['#CFE8D5','Mint'],['#F7D1D1','Pink'],['#D7DDF5','Lavender'],['#F5E6A8','Kuning'],['#9FD8FF','Biru langit'],['#FFB3A7','Salem'],['#B8E0A0','Hijau daun'],['#5C6B7A','Abu gelap']]},
 atap:{nm:'Atap',h:300,L:[['#B5523B','Bata'],['#3E6FB0','Biru'],['#5E8C3A','Hijau'],['#8E44AD','Ungu'],['#2B2B30','Hitam'],['#D4881E','Oranye'],['#E53935','Merah']]},
 pintu:{nm:'Pintu',h:150,L:[['#7A4B22','Kayu'],['#E53935','Merah'],['#2E86DE','Biru'],['#FFD23F','Kuning'],['#2B2B30','Hitam'],['#FFFFFF','Putih']]},
 pagar:{nm:'Pagar',L:[['putih','Kayu putih',0,'🤍'],['kayu','Kayu coklat',400,'🪵'],['bambu','Bambu',400,'🎋'],['semak','Pagar tanaman',500,'🌿'],['bata','Tembok bata',700,'🧱'],['none','Tanpa pagar',0,'🚫']]},
 taman:{nm:'Taman',L:[['bunga','Petak bunga',250,'🌷'],['bangku','Bangku',300,'🪑'],['lampu','Lampu taman',350,'🏮'],['pohon','Pohon kecil',400,'🌳'],['kotaksurat','Kotak surat emas',500,'📬'],['ayunan','Ayunan',700,'🛝'],['kolam','Kolam ikan',900,'🐟'],['patung','Patung seni',1200,'🗿']]}};
let HTAB='cat',HSLOT=0,HBELI=null;
var HPREV=null;function hiasBatal(){if(!HPREV)return;const H=hiasS();if(HPREV.tab==='taman')H.pakai.taman[HPREV.slot]=HPREV.old;else H.pakai[HPREV.tab]=HPREV.old;HPREV=null;HBELI=null}
const hiasS=()=>{S.hias=S.hias||{punya:[],pakai:{cat:'',atap:'',pintu:'',pagar:'',taman:['','','']}};S.hias.pakai.taman=S.hias.pakai.taman||['','',''];return S.hias};
function hargaHias(t,it){return HIASK[t].h!=null?HIASK[t].h:it[2]}
function punyaHias(t,v){const H=hiasS(),it=HIASK[t].L.find(i=>i[0]===v);return !v||hargaHias(t,it)===0||H.punya.includes(t+':'+v)||(t==='cat'&&v===hcol(ME.u)[0])||(t==='atap'&&v===hcol(ME.u)[1])||(t==='pintu'&&v==='#7A4B22')}
let hiasSaveT=0;function simpanHias(){if(!S.hiasOk){S.hiasOk=1}clearTimeout(hiasSaveT);hiasSaveT=setTimeout(()=>{if(ME.tok)api('mainHias',{u:ME.u,tok:ME.tok,hias:hiasS().pakai})},600);save()}
function panelHias(){if(vilTemani()&&panduKini()&&panduKini().id==='hias'&&!vilKata.hias){vilKata.hias=1;{const m='🦉 Pilih tab CAT, ATAP, PINTU, atau TAMAN, terus ketuk pilihannya. Rumahnya langsung berubah!';vilSay(m,10);toast(m)}}const mine=myHouseInfo();if(!mine)return toast('🏡 Pilih rumah dulu ya');if(!ME.tok)return toast('Mode demo nggak bisa hias rumah');
 if(Math.hypot(P.x-mine.x,P.z-mine.z)>9)return toast('🎨 Pergi ke depan rumah lo dulu biar keliatan hasilnya (🧭 Pergi → Rumah gue)');
 if(!CAMF||!CAMF.rumah)fokusKam({rumah:1,x:mine.x,z:mine.z+3.6,yaw:-.18,pitch:.62,dist:TOUCH?17:15,ty:.6});const H=hiasS(),K=HIASK[HTAB];const cur=HTAB==='taman'?H.pakai.taman[HSLOT]:H.pakai[HTAB]||(HTAB==='cat'?hcol(ME.u)[0]:HTAB==='atap'?hcol(ME.u)[1]:HTAB==='pintu'?'#7A4B22':HTAB==='pagar'?'putih':'');
 const kartu=it=>{const v=it[0],own=punyaHias(HTAB,v),hg=hargaHias(HTAB,it),on=cur===v;return `<button data-hv="${v}" class="${on?'on':''}${HBELI===HTAB+':'+v?' beli':''}">${HTAB==='taman'||HTAB==='pagar'?`<b>${it[3]}</b>`:`<i style="background:${v}"></i>`}<small>${it[1]}</small><em>${on?'✅ dipakai':own?'punya':HBELI===HTAB+':'+v?'Tap lagi = beli':'💰'+hg}</em></button>`};
 panel('🎨 HIAS RUMAH',`<div class="hTab">${Object.keys(HIASK).map(t=>`<button data-ht="${t}" class="${t===HTAB?'on':''}">${HIASK[t].nm}</button>`).join('')}</div>
  ${HTAB==='taman'?`<div class="hSlot">${['Kiri','Kanan','Tengah'].map((n,i)=>`<button data-hs="${i}" class="${i===HSLOT?'on':''}">${n}<small>${H.pakai.taman[i]?HIASK.taman.L.find(t=>t[0]===H.pakai.taman[i])[3]:'kosong'}</small></button>`).join('')}</div>`:''}
  <div class="hGrid">${HTAB==='taman'?`<button data-hv="" class="${!cur?'on':''}"><b>➖</b><small>Kosongin</small><em>${!cur?'✅':''}</em></button>`:''}${K.L.map(kartu).join('')}</div>${HPREV?(()=>{const it=HIASK[HPREV.tab].L.find(i=>i[0]===HPREV.v);return `<div class="hBeli"><span>👀 Lagi dicoba: <b>${it?it[1]:''}</b><br><small>Liat dulu di rumah lo di atas</small></span><button id="hBatal">Batal</button><button id="hBeliGo">Beli 💰${hargaHias(HPREV.tab,it)}</button></div>`})():''}<div class="small">💰 Koin lo: ${S.money}. Ketuk barang = dicoba dulu di rumah. Yang udah dibeli bisa dipasang-lepas gratis.</div>`,hiasBatal);
 $('panel').classList.add('sheet');
 $('pBody').querySelectorAll('[data-ht]').forEach(b=>b.onclick=()=>{hiasBatal();HTAB=b.dataset.ht;panelHias()});if($('hBatal'))$('hBatal').onclick=()=>{hiasBatal();sfx('pop');panelHias()};if($('hBeliGo'))$('hBeliGo').onclick=()=>{const it=HIASK[HPREV.tab].L.find(i=>i[0]===HPREV.v),hg=hargaHias(HPREV.tab,it);if(S.money<hg)return toast('💰 Koin kurang. Butuh '+hg+', punya '+S.money);S.money-=hg;H.punya.push(HPREV.tab+':'+HPREV.v);HPREV=null;HBELI=null;hud();sfx('koin');coinFly(hg);misiEv('hias');burst(mine.x,1.2,mine.z+1.6,['#FFD23F','#FF8FB1','#FFFFFF'],16,1,2,.05);toast('🎉 Kebeli! Rumah lo makin kece');simpanHias();panelHias()};$('pBody').querySelectorAll('[data-hs]').forEach(b=>b.onclick=()=>{HSLOT=+b.dataset.hs;panelHias()});
 $('pBody').querySelectorAll('[data-hv]').forEach(b=>b.onclick=()=>{const v=b.dataset.hv,it=K.L.find(i=>i[0]===v);
  if(v&&!punyaHias(HTAB,v)){if(!HPREV)HPREV={tab:HTAB,slot:HSLOT,old:HTAB==='taman'?H.pakai.taman[HSLOT]:H.pakai[HTAB]};else if(HPREV.tab!==HTAB||HPREV.slot!==HSLOT){hiasBatal();HPREV={tab:HTAB,slot:HSLOT,old:HTAB==='taman'?H.pakai.taman[HSLOT]:H.pakai[HTAB]}}HPREV.v=v;HBELI=HTAB+':'+v;if(HTAB==='taman')H.pakai.taman[HSLOT]=v;else H.pakai[HTAB]=v;sfx('pop');return panelHias()}hiasBatal();
  if(HTAB==='taman')H.pakai.taman[HSLOT]=v;else H.pakai[HTAB]=v;sfx('pop');burst(mine.x,1.2,mine.z+1.6,['#FFD23F','#FF8FB1','#FFFFFF'],10,1,2,.05);simpanHias();panelHias()})}
// 🏗️ hasil proyek kota yang udah selesai
function proyekGfx(t){const mlm=hourNow()>=18||hourNow()<6;
 if(proSelesai('taman')){const W=['#FF5FA2','#FFD23F','#FFFFFF','#B388FF','#FF8A2A'];for(const [x,z] of [[32.4,10.6],[41.6,10.6],[32.4,4.6],[41.6,4.6]]){bx(x,0,z,1.4,.18,1.0,'#7A5A3A');for(let k=0;k<8;k++)D(G.sph,M.chain(M.T(x-.5+(k%4)*.33,.3,z-.25+Math.floor(k/4)*.5),M.S(.12,.12,.12)),W[k%5],{cast:false})}
  for(let x=31.5;x<=42.6;x+=1.6){if(x>34.6&&x<38.4)continue;bx(x,0,13.3,1.2,.12,.6,'#7A5A3A');for(let k=0;k<3;k++)D(G.sph,M.chain(M.T(x-.35+k*.35,.22,13.3),M.S(.13,.13,.13)),W[(k+Math.round(x))%5],{cast:false})}}
 if(proSelesai('lampion')){const C=[[33.6,5.1],[40.4,5.1],[40.4,10.9],[33.6,10.9]],T0=[37,4.2,8],L=['#E53935','#FFD23F','#FF8A2A','#FF5FA2'];
  for(const [x,z] of C){bx(x,0,z,.12,3.6,.12,'#5B3A1E');for(let k=1;k<7;k++){const f=k/7,lx=x+(T0[0]-x)*f,lz=z+(T0[2]-z)*f,ly=3.6+(T0[1]-3.6)*f-Math.sin(f*Math.PI)*.5;D(G.sph,M.chain(M.T(lx,ly-.25,lz),M.S(.17,.22,.17)),L[k%4],{em:mlm?1.4:.35,cast:false})}}}
 if(proSelesai('gapura')){const gx=24,gz=8.2;for(const q of [-1,1]){bx(gx+q*1.65,0,gz,.45,3.6,.45,'#B5523B');bx(gx+q*1.65,3.6,gz,.6,.2,.6,'#FFD23F')}bx(gx,3.4,gz,3.9,.5,.5,'#B5523B');D(G.box,M.chain(M.T(gx,3.65,gz-.27),M.RY(Math.PI),M.S(3.3,.42,.03)),'#FFFFFF',{tex:sign('🎨 KOTA SENI','#FFD23F'),em:.6,cast:false});D(G.box,M.chain(M.T(gx,3.65,gz+.27),M.S(3.3,.42,.03)),'#FFFFFF',{tex:sign('🎨 KOTA SENI','#FFD23F'),em:.6,cast:false})}
 if(proSelesai('galeri')){const z=14.6;for(const [cx,w] of [[33.05,4.5],[40.55,5.7]]){bx(cx,0,z,w,1.9,.35,'#EFE6D6');bx(cx,1.9,z,w+.3,.14,.5,'#B5523B')}const L=PAMTOP.length?PAMTOP:[];const ks=['lukisan','gerabah','ilustrasi','gitar','fotokota','patung'];
  for(let i=0;i<6;i++){const x=[31.6,33.4,34.6,38.6,40.5,42.4][i],e=L[i%Math.max(1,L.length)],k=e&&L.length>i?e.k:ks[i];bx(x,.6,z-.2,1.3,1.0,.06,'#8E5A3B');D(G.box,M.chain(M.T(x,1.1,z-.24),M.RY(Math.PI),M.S(1.14,.84,.02)),'#FFFFFF',{tex:sign(ITEM[k]?ITEM[k].ic:'🖼️','#FFF6E0'),em:.35,cast:false})}
  bx(36.5,2.3,z,2.4,.3,.3,'#B5523B');D(G.box,M.chain(M.T(36.5,2.6,z-.2),M.RY(Math.PI),M.S(3,.4,.03)),'#FFFFFF',{tex:sign('🖼️ GALERI KOTA SENI','#FFF6E0'),em:.5,cast:false})}}
// 🎤 PANGGUNG FESTIVAL (sesuai konten IG): bohlam nyala sesuai jumlah warga (follower IG + TikTok) menuju 10.000
let WKOTA={ig:549,tt:183,ts:0,band:''},WOK=false;async function muatWarga(){WKOTA.ts=Date.now();try{const j=await api('mainWarga');if(j&&j.ok){WOK=true;WKOTA.ig=j.ig|0;WKOTA.tt=j.tt|0;if(j.band!==WKOTA.band){WKOTA.band=j.band||'';texBandNm=null}}}catch(e){}wargaHud()}
let WHUD=0;function wargaHud(){const el=$('wargaN');if(!el||!WOK)return;const n=WKOTA.ig+WKOTA.tt;if(n===WHUD)return;const naik=WHUD&&n>WHUD;WHUD=n;el.textContent=n.toLocaleString('id-ID');if(naik){const c=$('wargaChip');c.classList.remove('naik');void c.offsetWidth;c.classList.add('naik')}}
if($('wargaChip'))$('wargaChip').onclick=()=>toast('👥 '+(WKOTA.ig+WKOTA.tt).toLocaleString('id-ID')+' warga: '+WKOTA.ig.toLocaleString('id-ID')+' dari Instagram + '+WKOTA.tt.toLocaleString('id-ID')+' dari TikTok. Follow @viralindongid = jadi warga Kota Seni!');
const wargaTot=()=>WKOTA.ig+WKOTA.tt,BOHLAM=[20,10],TARGETW=10000;
const urutBohlam=(()=>{const n=BOHLAM[0]*BOHLAM[1],a=[...Array(n).keys()],r=rngDari('bohlam');for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}const o=new Array(n);a.forEach((v,i)=>o[v]=i);return o})();
const BAND1=[['_williamwjya','DRUM',null,54.9,7.6],['edenhilsonnnn','PIANO',null,54.9,9.8],['2030moveindifferent','DRUM',null,54.9,12.0],['_muh.attal27','BASS','gitar',53.9,7.3],['_inizell','BASS','gitar',53.9,8.7],['damnyonnn','BASS','gitar',53.9,10.9],['rafz_x13','GITAR','gitar',53.9,12.3],['nafis_saja','VOKAL','mic',53.0,8.4],['dvnc.l_','VOKAL','mic',53.0,11.2]];
const SENI1=[['naadhifasy','TARI'],['elala.alalala','TARI'],['iits.alip','TARI'],['2809_2404','HADROH'],['alyapurple_12.4','LUKIS']];
const BANDP=BAND1.map(b=>({u:b[0],tas:null,aks:0,ph:Math.random()*6}));
let texWarga=null,texWargaK='',texBand=null;
function papanTex(baris,w,h,bg){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');x.fillStyle=bg||'#1E2A44';x.fillRect(0,0,w,h);x.strokeStyle='#FFD23F';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10);x.textAlign='center';x.textBaseline='middle';
 for(const [t,y,sz,c,mw] of baris){x.font='900 '+sz+'px Inter, sans-serif';x.fillStyle=c||'#FFFFFF';x.fillText(t,w/2,y,mw||w-40)}return cv}
let LEDT=null;function ledTex(i){if(!LEDT){LEDT=[];for(let f=0;f<6;f++){const cv=document.createElement('canvas');cv.width=256;cv.height=160;const x=cv.getContext('2d');const g=x.createLinearGradient(0,0,256,160);g.addColorStop(0,['#6C2BFF','#FF4FA3','#1EC8FF','#FF8A2A','#6C2BFF','#00C9A7'][f]);g.addColorStop(1,['#FF4FA3','#1EC8FF','#6C2BFF','#FFD23F','#00C9A7','#FF4FA3'][f]);x.fillStyle=g;x.fillRect(0,0,256,160);
  for(let k=0;k<16;k++){const h=20+Math.abs(Math.sin(k*1.7+f*1.3))*90;x.fillStyle='rgba(255,255,255,.75)';x.fillRect(8+k*15,150-h,10,h)}x.fillStyle='#FFF';x.font='900 30px Inter,sans-serif';x.textAlign='center';x.fillText(f%2?'KOTA SENI':'FESTIVAL',128,40);LEDT.push(texFromCanvas(cv))}}return LEDT[i%LEDT.length]}
// penonton tambahan (pas konser / ada yang tampil): makin heboh makin banyak
const PENONTON=[];function siapPenonton(){if(PENONTON.length)return;const R=rngDari('penonton');for(let i=0;i<22;i++){const r=Math.floor(i/6),c=i%6;PENONTON.push({u:(WARGA.length?WARGA[Math.floor(R()*WARGA.length)]:'warga'+i),tas:null,aks:Math.floor(R()*5),ph:R()*6,x:49.6-r*1.25+(R()-.5)*.4,z:7.2+c*1.05+(R()-.5)*.3+(r%2)*.4})}}
function panggungFestival(t){const g=PANGGUNG,F=PFX,BK=g.x+g.w/2,H=g.h,mlm=hourNow()>=18||hourNow()<6,R90=-Math.PI/2,konser=jamRamai(),show=!!SHOW,tampil=(typeof FEST!=='undefined'&&FEST&&FEST.now)||OPENSTAGE||show,heboh=konser||tampil;if(Date.now()-WKOTA.ts>300000)muatWarga();
 if(!OPENSTAGE&&!SHOW&&!festTampil&&zonaNow()==='kota'&&!TOKO&&!INSIDE&&diPanggung(P.x,P.z)){P.x=PTURUN[0];P.z=PTURUN[1]}
 // lantai penonton: paving + bintang besar
 bx(46,.012,9.9,11.2,.02,8.0,'#D8C49A',NC);for(let x=41.2;x<51.6;x+=1.4)bx(x,.024,9.9,.04,.004,8.0,'#BFA77A',NC);for(let z=6.3;z<13.8;z+=1.4)bx(46,.024,z,11.2,.004,.04,'#BFA77A',NC);
 D(G.cyl16,M.chain(M.T(46.4,.03,9.8),M.S(2.3,.01,2.3)),'#E9C46A',NC);D(G.cyl16,M.chain(M.T(46.4,.035,9.8),M.S(1.9,.01,1.9)),'#6C2BFF',NC);for(let k=0;k<5;k++){const a=k/5*Math.PI*2+t*.15;D(G.box,M.chain(M.T(46.4,.042,9.8),M.RY(a),M.T(0,0,.85),M.S(.28,.01,1.0)),'#FFD23F',{em:.4,cast:false})}
 // panggung tinggi + tangga + lis LED
 bx(g.x,0,g.z,g.w,H,g.d,'#231833');bx(g.x,H,g.z,g.w-.1,.05,g.d-.1,'#3E2A5C');for(let k=0;k<3;k++)bx(F-.12-k*.22,0,g.z,.24,H*(3-k)/3,1.5,'#4A3466');
 for(let k=0;k<12;k++){const z=g.z-g.d/2+.25+k*(g.d-.5)/11,c=['#FF4FA3','#FFD23F','#1EC8FF','#00C9A7'][(k+Math.floor(t*4))%4];bx(F+.02,H-.12,z,.03,.08,.4,c,{em:1.4,cast:false})}
 // dinding bohlam (belakang)
 const wx=BK+.12,ww=g.d+.4,bh=4.4;bx(wx,0,g.z,.25,bh+.2,ww,'#120F22');const tot=wargaTot(),n=BOHLAM[0]*BOHLAM[1],nyala=Math.max(tot>0?1:0,Math.round(n*Math.min(1,tot/TARGETW)));
 for(let i=0;i<BOHLAM[0];i++)for(let j=0;j<BOHLAM[1];j++){const id=j*BOHLAM[0]+i,on=urutBohlam[id]<nyala||(heboh&&Math.sin(t*4+i*.7+j)>.55),kd=on&&Math.sin(t*3+id)>.97;
  D(G.sph,M.chain(M.T(wx-.14,.95+(j+.5)*((bh-.6)/BOHLAM[1]),g.z-ww/2+(i+.5)*(ww/BOHLAM[0])),M.S(.045,.07,.07)),on?(kd?'#FFFFFF':'#FFE27A'):'#3A3A48',{em:on?1.6:0,cast:false})}
 // rangka truss + atap
 const TT=5.6,tz=[g.z-g.d/2+.15,g.z+g.d/2-.15],tx=[F+.1,BK-.1];for(const x of tx)for(const z of tz){for(const q of [-.13,.13])for(const r of [-.13,.13])bx(x+q,0,z+r,.05,TT,.05,'#9EA3AE');for(let k=0;k<12;k++)D(G.box,M.chain(M.T(x,.3+k*.45,z),M.RZ(k%2?.6:-.6),M.S(.03,.38,.03)),'#9EA3AE',{cast:false})}
 for(const z of tz)bx((F+BK)/2,TT,z,g.w,.22,.22,'#9EA3AE');for(const x of tx)bx(x,TT,g.z,.22,.22,g.d,'#9EA3AE');bx((F+BK)/2,TT+.12,g.z,g.w+.2,.06,g.d+.2,'#2A2240',{alpha:.85});
 D(G.box,M.chain(M.T(F,TT-.55,g.z),M.RY(R90),M.S(5.2,.75,.05)),'#FFFFFF',{tex:sign('🎤 PANGGUNG FESTIVAL','#FFD23F','#1E2A44'),em:.9,cast:false});
 D(G.box,M.chain(M.T(wx-.14,bh+.55,g.z),M.RY(R90),M.S(3.2,.5,.04)),'#FFFFFF',{tex:sign('👥 '+tot.toLocaleString('id-ID')+' / 10.000','#1E2A44','#FFE27A'),em:1,cast:false});
 // lampu sorot di atap (gerak terus, makin rame pas heboh)
 for(let k=0;k<4;k++){const z=g.z-2.1+k*1.4,c=heboh?['#FF4FA3','#1EC8FF','#FFD23F','#00C9A7'][k]:'#FFF6C4';D(G.cyl16,M.chain(M.T(F+.4,TT-.1,z),M.S(.16,.18,.16)),'#2B2B30',{cast:false});
  if(mlm||heboh){const a=Math.sin(t*(heboh?1.6:.6)+k*1.3)*.45;D(G.cyl16,M.chain(M.T(F+.4,TT-.15,z),M.RX(a),M.RZ(-2.75),M.S(.55,TT+.6,.55)),c,{em:.6,alpha:heboh?.16:.09,cast:false})}}
 if(show){const sp=[PSPOT[0],0,PSPOT[1]];D(G.cyl16,M.chain(M.T(sp[0],H+.01,sp[2]),M.S(.9,.01,.9)),'#FFF6C4',{em:1.2,alpha:.5,cast:false});D(G.cyl16,M.chain(M.T(sp[0],H,sp[2]),M.S(.85,TT-H,.85)),'#FFF6C4',{em:.8,alpha:.12,cast:false})}
 // layar LED kiri-kanan + speaker
 for(const z of [5.95,13.65]){bx(52.2,0,z,.14,1.6,.14,'#2B2B30');bx(52.2,1.6,z,.12,1.3,1.9,'#111');D(G.box,M.chain(M.T(52.12,2.25,z),M.RY(R90),M.S(1.8,1.2,.02)),'#FFFFFF',{tex:ledTex(Math.floor(t*2)+(z>9?3:0)),em:1.1,cast:false})}
 for(const z of [g.z-g.d/2+.45,g.z+g.d/2-.45]){bx(F-.55,0,z,.7,.9,.7,'#1A1A1E');bx(F-.55,.9,z,.6,.7,.6,'#1A1A1E');for(const y of [.45,1.25]){const pu=heboh?1+Math.max(0,Math.sin(t*14))*.12:1;D(G.cyl16,M.chain(M.T(F-.91,y,z),M.RZ(Math.PI/2),M.S(.2*pu,.02,.2*pu)),'#4A4A52',{cast:false})}}
 // tiang lampu + untaian bohlam ke rangka panggung
 const tiang=[[41.2,6.0],[41.2,13.6],[46.2,6.0],[46.2,13.6]];for(const [x,z] of tiang){bx(x,0,z,.12,3.4,.12,'#3A3A42');D(G.sph,M.chain(M.T(x,3.45,z),M.S(.16,.16,.16)),'#FFF3B0',{em:mlm?1.6:.4,cast:false})}
 const tali=[[tiang[0],tiang[2]],[tiang[1],tiang[3]],[tiang[2],[F+.1,tz[0]]],[tiang[3],[F+.1,tz[1]]],[tiang[0],tiang[3]],[tiang[1],tiang[2]]];const nb=LITE?6:12;
 for(const [a0,b0] of tali){const ya=3.4,yb=a0===b0?3.4:(b0[0]>F-1?TT-.3:3.4);for(let k=1;k<nb;k++){const f=k/nb,x=a0[0]+(b0[0]-a0[0])*f,z=a0[1]+(b0[1]-a0[1])*f,y=ya+(yb-ya)*f-Math.sin(f*Math.PI)*.6;const on=mlm||heboh?(Math.sin(t*3+k*.9)>-.6):true;D(G.sph,M.chain(M.T(x,y,z),M.S(.06,.08,.06)),['#FFD23F','#FF4FA3','#1EC8FF','#7CFF8A'][k%4],{em:on?(mlm?1.6:.5):.1,cast:false})}}
 // bendera segitiga di pagar
 if(!LITE)for(const z of [5.6,13.75])for(let k=0;k<20;k++){const x=41+k*.55;D(G.box,M.chain(M.T(x,1.25+Math.sin(k*.6)*.04,z),M.RZ(Math.PI/4),M.S(.2,.2,.015)),['#FF4FA3','#FFD23F','#1EC8FF','#6C2BFF','#00C9A7'][k%5],{cast:false})}
 // band pertama (main terus; pas Jam Ramai jadi konser)
 const FB=typeof FEST!=='undefined'&&FEST&&FEST.now;if(!FB&&!show&&!LITE){let dk=-1,dm=3.6;if(zonaNow()==='kota'&&!TOKO&&!INSIDE)BAND1.forEach((b,i)=>{const d=Math.hypot(P.x-b[3],P.z-b[4]);if(d<dm){dm=d;dk=i}});for(const [i,b] of BAND1.entries()){const [u,peran,hold,px,pz]=b,r=BANDP[i];
   if(peran==='DRUM'){bx(px-.15,H+.04,pz,.5,.08,.7,'#2B2B30');D(G.cyl16,M.chain(M.T(px-.42,H+.07,pz),M.RZ(Math.PI/2),M.S(.28,.22,.28)),'#E53935',{cast:false});for(const q of [-.27,.27])D(G.cyl16,M.chain(M.T(px-.35,H+.4+(konser&&Math.sin(t*12+q*9)>.5?.03:0),pz+q),M.S(.14,.06,.14)),'#C9B458',{cast:false})}
   if(peran==='PIANO'){bx(px-.35,H+.04,pz,.32,.55,.9,'#1E1E22');bx(px-.33,H+.59,pz,.2,.03,.86,'#FFFFFF')}
   if(peran==='VOKAL'){bx(px-.35,H,pz,.03,1.2,.03,'#555');D(G.sph,M.chain(M.T(px-.35,H+1.22,pz),M.S(.05,.07,.05)),'#222',{cast:false})}
   const gaya=hold==='gitar'?'gitar':peran==='VOKAL'?(Math.sin(t*(konser?2:.9)+i)>0?'tunjuk':'semangat'):peran==='DRUM'&&konser?'semangat':'diam';
   person(r,px,pz,R90,t,false,{y:H,hold,ges:gaya,ga:t+i,ex:'senyum'});
   tag('band'+i,{VOKAL:'🎤',GITAR:'🎸',BASS:'🎸',DRUM:'🥁',PIANO:'🎹'}[peran]+' @'+u+' · '+peran,i===dk?[px,2.25,pz]:null,'band')}}
 else for(let i=0;i<BAND1.length;i++)tag('band'+i,'',null);
 // penonton
 if(heboh&&!LITE||show){siapPenonton();const nn=show?Math.min(PENONTON.length,6+Math.round((SHOW.hype||0)*16)):konser?16:10;for(let i=0;i<nn;i++){const w=PENONTON[i],lomp=Math.max(0,Math.sin(t*(show?8:5)+w.ph))*(show&&SHOW.hype>.5||konser?.18:.07);person(w,w.x,w.z,Math.PI/2,t,false,{y:lomp,ges:(i+Math.floor(t))%3?'tepuk':'hore',ga:t+w.ph,ex:'senyum'})}}
 tag('konser',konser&&!show?'🎸 KONSER BAND PERTAMA · JAM RAMAI sampai 21.00':'',konser&&!show&&zonaNow()==='kota'&&!TOKO&&!INSIDE&&Math.hypot(P.x-g.x,P.z-g.z)<20?[46.5,3.6,9.8]:null,'fest');
 if(heboh&&Math.random()<.02)burst(F+.5,TT-.4,g.z+(Math.random()-.5)*g.d,['#FFD23F','#FF5FA2','#7FC8D8','#9BD17A'],14,1.6,2.6,.06);
 // papan warga & papan band (gerbang area festival, ngadep alun-alun)
 const k0=WKOTA.ig+':'+WKOTA.tt;if(k0!==texWargaK){texWargaK=k0;texWarga=texFromCanvas(papanTex([['WARGA KOTA SENI',52,40,'#FFD23F'],['Instagram  '+WKOTA.ig.toLocaleString('id-ID'),118,38],['TikTok  '+WKOTA.tt.toLocaleString('id-ID'),172,38],['TOTAL '+tot.toLocaleString('id-ID')+' / 10.000',236,42,'#FFE27A'],['1 bohlam = 50 warga · target FESTIVAL BESAR',292,24,'#BFD3FF']],512,330))}
 for(const q of [-.8,.8])bx(41.4,0,6.3+q,.08,1.1,.08,'#5B3A1E');D(G.box,M.chain(M.T(41.4,1.55,6.3),M.RY(R90),M.S(1.9,1.25,.05)),'#FFFFFF',{tex:texWarga,em:.55,cast:false});
 if(!texBand)texBand=texFromCanvas(papanTex([['BAND PERTAMA KOTA SENI',40,30,'#FFD23F'],...BAND1.map((b,i)=>[b[1]+' · @'+b[0],80+i*30,22]),['TARI · HADROH · LUKIS',360,24,'#FFD23F'],[SENI1.map(x=>'@'+x[0]).slice(0,3).join('  '),392,18],[SENI1.map(x=>'@'+x[0]).slice(3).join('  '),420,18],['Cari nama lo! Komen seni lo di IG @viralindongid',462,18,'#BFD3FF']],512,490,'#2A1E44'));
 for(const q of [-.55,.55])bx(41.4,0,13.2+q,.08,1.2,.08,'#5B3A1E');D(G.box,M.chain(M.T(41.4,1.6,13.2),M.RY(R90),M.S(1.3,1.25,.05)),'#FFFFFF',{tex:texBand,em:.5,cast:false})}
// 🏛️ BALAI KOTA: kantor President
function balaiKota(t){const K=KANTOR,x=K.x,z=K.z,w=K.w,d=K.d,fz=z+d/2;bx(x,0,z,w,2.6,d,'#F4EFE6');bx(x,0,z,w+.2,.25,d+.2,'#D9D2C3');bx(x,2.6,z,w+.3,.25,d+.3,'#E3DACB');
 for(let k=0;k<5;k++){const cx=x-w/2+.55+k*(w-1.1)/4;D(G.cyl16,M.chain(M.T(cx,.25,fz+.35),M.S(.2,2.35,.2)),'#FFFFFF');bx(cx,2.55,fz+.35,.5,.12,.5,'#E3DACB')}bx(x,2.6,fz+.35,w+.3,.22,.7,'#E3DACB');
 for(let k=0;k<3;k++)bx(x,0,fz+.75+k*.22,w-.6-k*.4,.18-k*.05,.3,'#D9D2C3');D(G.box,M.chain(M.T(x,3.35,fz+.48),M.RX(-.0),M.S(w*.55,.7,.05)),'#FFFFFF',{tex:sign('🏛️ BALAI KOTA','#FFF6E0','#5B3A1E'),em:.4,cast:false});
 D(G.sphHi,M.chain(M.T(x,2.85,z),M.S(1.15,1.1,1.15)),'#C9A227');D(G.cyl16,M.chain(M.T(x,3.85,z),M.S(.06,1.0,.06)),'#555');
 const wv=Math.sin(t*3)*.15;for(let k=0;k<4;k++)D(G.box,M.chain(M.T(x+.28+k*.18,4.6+Math.sin(t*4+k)*.05,z),M.RY(wv*k*.3),M.S(.18,.42,.02)),k%2?'#FFFFFF':'#6C2BFF',{cast:false});
 bx(x,.02,fz+1.6,1.3,.02,2.4,'#B22222',NC);bx(x-.7,0,fz-.01,1.1,1.9,.06,'#7A4B22');bx(x+.7,0,fz-.01,1.1,1.9,.06,'#7A4B22');
 for(const s0 of [-1,1]){bx(x+s0*2.1,.9,fz+.02,.8,.7,.04,'#BFE6FF',{em:.4});D(G.sph,M.chain(M.T(x+s0*1.6,0,fz+1.4),M.S(.4,.5,.4)),'#4E9F3D')}}
// 🦉 VILINDO (Wali Kota): keliling kota nyapa warga + nganter kabar ke lahan warga
const VIL=NPCS.find(n=>n.vil);const VILRUTE=[[39,8],[44,9.8],[48.5,11.5],[49,7.5],[45,12.8],[50.5,2.6],[44,2.4],[37,2.2],[33,6],[36.5,9.8],[36.5,14],[33,16.6],[24,6],[24,14],[24,22],[36.5,13]];
VIL.k=0;VIL.wait=2;VIL.mv=0;VIL.mode='kota';VIL.sayTx='';VIL.sayT=0;VIL.hiT={};VIL.waveT=0;
function vilSay(t,d){VIL.sayTx=t;VIL.sayT=performance.now()/1000+(d||4.5);VIL.waveT=performance.now()/1000+1.6}
function vilPesan(){const L=[],m=S.misi&&S.misi.list?S.misi.list.filter(x=>!x.done):[];
 if(!ME.guest&&(S.login||{}).ambil!==tglNyata())L.push('Hadiah harian kamu belum diambil lho! Buka MENU, terus Hadiah.');
 {const O=S.tut>=99?orderHari():null;if(O&&O.L.some(o=>!o.ok&&orderBisa(o)))L.push('Ada pembeli yang pesanannya udah bisa kamu kirim! Cek papan 📋 PEMBELI di samping kotak jual.')}
 if(LOMBA&&LOMBA.klaim)L.push('Selamat! Kamu juara '+LOMBA.klaim+' LOMBA LAHAN minggu lalu 🏆 Ambil hadiahnya di papan LOMBA LAHAN deket Balai Kota.');
 if((S.telurSiap||0)>0)L.push('Ayam kamu udah bertelur '+S.telurSiap+' 🥚 Ambil di sarang kandang ya.');
 if(!S.kandang&&S.tut>=99&&(S.day>=2||S.money>=500))L.push('Kamu udah bisa bangun KANDANG AYAM di Toko Benih (💰800 + 20 kayu). Ayamnya bertelur tiap 4 jam!');
 {let n=0;for(const T of S.tiles)if(T.c&&T.c.ripe)n++;if(n)L.push(n+' tanaman kamu udah mateng. Panen yuk, terus jual di kotak!')}
 if(m.length)L.push('Misi hari ini tinggal '+m.length+': '+m.slice(0,2).map(x=>MISI[x.k]?MISI[x.k].nm:x.k).join(', ')+'.');
 {const mn=jamRamaiLagi();if(mn>0&&mn<=90)L.push('Jam 20.00 ada konser di Panggung Festival. Dateng ya, nonton dapet XP!')}
 if(S.E<30)L.push('Kamu keliatan capek. Tidur di kasur biar energinya penuh lagi.');
 return L}
let vilT0=0,vilSnap='',vilSnapT=0,vilSalahN=0,vilKata={};
const vilTemani=()=>S&&!VISIT&&((S.tut>=1&&S.tut<99)||(S.tut>=99&&!S.pFin&&!!S.pDone&&!!panduKini()));
function tutSnap(){const B=STARTER;let q=S.tut+'|'+(S.money|0)+'|';for(let x=B.x0;x<B.x1;x++)for(let z=B.z0;z<B.z1;z++){const T=ti(x,z);q+=(T.t||'-')+(T.til?1:0)+(T.wet?1:0)+(T.c?(T.c.ripe?2:1):0)}return q}
function vilTeks(){if(S.tut<99)return {1:'Cabut rumput yang ada panah kuning 🌿',2:'Gemburin tanah: TAHAN tombol ⛏️',3:'Tanam wortel: TAHAN tombol 🥕',4:'Siram: TAHAN tombol 💧',5:'Panen wortelnya! 🥕',6:'Masukin ke KOTAK JUAL 📦'}[S.tut]||'';const L=panduKini();return L?'👉 '+L.nm:''}
function vilSalah(){if(!vilTemani()||S.tut>=99)return;const tg=TUT.target();vilSalahN++;const t=S.tut;let msg='';
 const need={1:'sabit',2:'cangkul',4:'siram'}[t];
 if(tg&&t<6&&Math.hypot(P.x-tg[0],P.z-tg[2])>1.9)msg='Kejauhan! Jalan dulu ke KOTAK KUNING yang ada panahnya, berdiri tepat di depannya.';
 else if(t===6&&Math.hypot(P.x-BOXP[0],P.z-BOXP[1])>1.8)msg='Kotak jualnya di depan rumah, yang ada panah kuning. Jalan ke sana dulu ya.';
 else if(need&&(S.sel||TOOLS[S.tool].k!==need)){S.sel=null;S.tool=TOOLS.findIndex(q=>q.k===need);hud();msg='Kamu pegang alat yang salah. Buat langkah ini pakai '+TOOLS[S.tool].nm.toUpperCase()+' '+TOOLS[S.tool].ic+'. Udah aku gantiin, coba pencet lagi!'}
 else if(t===3&&S.sel!=='wortel'){S.sel='wortel';hud();msg='Buat nanem, pilih BENIH WORTEL dulu 🥕. Udah aku pilihin, coba lagi!'}
 else msg='Hampir! Hadap ke kotak kuning dulu (geser joystick dikit ke arahnya), baru pencet tombol bulet.';
 vilSay(msg,6);sfx('pop');if(vilSalahN>=3&&tg){vilSalahN=0;setTimeout(()=>say(['Sini aku bantu 🦉','Aku jalanin kamu ke tempatnya. Abis itu tinggal pencet tombol bulet ya.'],'🦉 VILINDO',()=>{const q=t===6?[BOXP[0],BOXP[1]+1]:[tg[0],tg[2]-1];GOAL={x:q[0],z:q[1],r:.35,fx:tg[0],fz:tg[2]}}),400)}}
{const j0=jalanin;jalanin=function(c,tahan){const tut=S&&S.tut>=1&&S.tut<99,sn=tut?tutSnap():'';j0(c,tahan);if(tut)setTimeout(()=>{if(S.tut<99&&tutSnap()===sn&&!UI.dlg)vilSalah();else vilSalahN=0},380)}}
function vilTemaniStep(dt){const t=performance.now()/1000;if(INSIDE||TOKO)return;const rx=Math.cos(P.yaw),rz=-Math.sin(P.yaw),tx=P.x+rx*1.5-Math.sin(P.yaw)*.7,tz=P.z+rz*1.5-Math.cos(P.yaw)*.7,d=Math.hypot(tx-VIL.x,tz-VIL.z);
 if(d>8){VIL.x=tx;VIL.z=tz}else if(d>.25){const sp=Math.min(d,(d>2?5:2.6)*dt);VIL.x+=(tx-VIL.x)/d*sp;VIL.z+=(tz-VIL.z)/d*sp;VIL.mv=1;VIL.yaw=Math.atan2(tx-VIL.x,tz-VIL.z)}else{VIL.mv=0;VIL.yaw=Math.atan2(P.x-VIL.x,P.z-VIL.z)}
 if(S.tut<99){const sn=tutSnap();if(sn!==vilSnap){vilSnap=sn;vilSnapT=t}else if(t-vilSnapT>25&&!UI.dlg&&!UI.busy){vilSnapT=t;const tg=TUT.target();vilSay(tg&&Math.hypot(P.x-tg[0],P.z-tg[2])>2?'Ikutin panah kuning ya, aku tunggu di sana 👉':'Bingung? '+vilTeks()+'. Ketuk aku kalau mau dijelasin lagi.',7)}}
 if(VIL.sayT<t&&!UI.dlg)VIL.sayTx=vilTeks(),VIL.sayT=t+.6}
function vilStep(dt){if(!S||!VIL)return;const t=performance.now()/1000;if(vilTemani()&&VIL.mode==='kota'){if(S.tut>=1)vilTemaniStep(dt);return}
 if(S.pFin&&!S.vilPamit&&S.tut>=99){S.vilPamit=1;save();vilSay('Kamu udah jago! Aku balik keliling kota ya 🦉 Panggil aku kalau butuh!',6)}
 // nganter kabar ke lahan: kalau lagi di lahan sendiri & ada kabar penting
 if(VIL.mode==='kota'&&S.tut>=99&&!VISIT&&!INSIDE&&!TOKO&&!UI.busy&&zonaNow()==='rumah'&&Date.now()-(S.vilT||0)>25*60000){const L=vilPesan();if(L.length){S.vilT=Date.now();VIL.mode='antar';VIL.pesan=L.slice(0,2);VIL.x=17.4;VIL.z=5.25;VIL.wait=0}}
 if(VIL.mode==='antar'){if(zonaNow()!=='rumah'||VISIT||INSIDE){VIL.mode='kota';VIL.x=39;VIL.z=8;return}const d=Math.hypot(P.x-VIL.x,P.z-VIL.z);VIL.mv=d>1.3;
  if(VIL.mv){const sp=Math.min(d-1.2,2.2*dt);VIL.yaw=Math.atan2(P.x-VIL.x,P.z-VIL.z);VIL.x+=Math.sin(VIL.yaw)*sp;VIL.z+=Math.cos(VIL.yaw)*sp}
  else if(!UI.busy){VIL.yaw=Math.atan2(P.x-VIL.x,P.z-VIL.z);VIL.waveT=t+2;sfx('pop');P.yaw=Math.atan2(VIL.x-P.x,VIL.z-P.z);const L=VIL.pesan||[];VIL.mode='pulang';say(['Halo @'+ME.u+'! Aku Vilindo, Wali Kota 🦉 Ada kabar buat kamu:',...L,'Semangat ya! Aku balik keliling kota dulu.'],'🦉 VILINDO')}return}
 if(VIL.mode==='pulang'){if(UI.dlg)return;const d=Math.hypot(17.4-VIL.x,5.25-VIL.z);VIL.mv=1;VIL.yaw=Math.atan2(17.4-VIL.x,5.25-VIL.z);const sp=Math.min(d,2.4*dt);VIL.x+=Math.sin(VIL.yaw)*sp;VIL.z+=Math.cos(VIL.yaw)*sp;if(d<.3){VIL.mode='kota';VIL.x=24;VIL.z=6}return}
 // keliling kota
 if(zonaNow()==='kota'&&!TOKO&&!INSIDE){const dp=Math.hypot(P.x-VIL.x,P.z-VIL.z);if(dp<3.2&&t-(VIL.hiT.me||-99)>45){VIL.hiT.me=t;VIL.wait=Math.max(VIL.wait,3.5);VIL.mv=0;VIL.yaw=Math.atan2(P.x-VIL.x,P.z-VIL.z);const L=vilPesan();const h=hourNow(),sp=h<11?'Pagi':h<15?'Siang':h<18?'Sore':'Malam';vilSay(Math.random()<.5&&L.length?L[0]:sp+', @'+ME.u+'! Semangat berkarya 🎨',5)}
  else if(t-(VIL.lastHi||0)>8){for(const w of JALAN){if(Math.hypot(w.x-VIL.x,w.z-VIL.z)<2.6&&t-(VIL.hiT[w.u]||-99)>60){VIL.hiT[w.u]=t;VIL.lastHi=t;VIL.wait=Math.max(VIL.wait,2.8);VIL.mv=0;VIL.yaw=Math.atan2(w.x-VIL.x,w.z-VIL.z);w.wait=Math.max(w.wait||0,3);w.yaw=Math.atan2(VIL.x-w.x,VIL.z-w.z);w.g='lambai';w.gS=t;w.gT=t+2;vilSay(['Halo @'+w.u+'! 🦉','Tos dulu @'+w.u+' ✋','@'+w.u+', makin keren aja!','Semangat @'+w.u+'!'][Math.floor(Math.random()*4)],3.2);break}}}}
 if(VIL.wait>0){VIL.wait-=dt;VIL.mv=0;return}const tg=VILRUTE[VIL.k%VILRUTE.length],d=Math.hypot(tg[0]-VIL.x,tg[1]-VIL.z);
 if(d<.2){VIL.k++;VIL.wait=2+Math.random()*4;VIL.mv=0;if(Math.random()<.35)vilSay(['Kota Seni makin hidup! 🦉','Siapa mau tampil di Panggung Festival? 🎤','Ayo ajak temanmu jadi warga ✨','Jangan lupa makan ya, warga! 🥐','Mampir ke Balai Kota, President ada di sana!'][Math.floor(Math.random()*5)],4);return}
 VIL.mv=1;VIL.yaw=Math.atan2(tg[0]-VIL.x,tg[1]-VIL.z);const sp=Math.min(d,1.5*dt);VIL.x+=Math.sin(VIL.yaw)*sp;VIL.z+=Math.cos(VIL.yaw)*sp}
function vilJelasin(){if(S.tut>=1&&S.tut<99)return TUT.talk();const L=panduKini();if(L)return say(['Sekarang: '+L.nm+'.',L.d,'Ketuk kartu PANDUAN di kanan atas kalau mau aku arahin.'],'🦉 VILINDO');hatiNgobrol('vilindo',VIL.x,VIL.z)}
function vilGfx(t,VZ){if(!VIL||INSIDE||TOKO)return;const dirumah=VIL.x<16.4;if(VZ!=='semua'&&dirumah!==(VZ==='rumah'))return;const bob=VIL.mv?Math.abs(Math.sin(t*7))*.08:Math.max(0,Math.sin(t*3))*.03;
 const wv=VIL.waveT>t?Math.abs(Math.sin(t*7)):0;mascot([VIL.x,bob,VIL.z],VIL.yaw,t,{s:.62,squash:VIL.mv?Math.abs(Math.sin(t*7))*.06:0,look:[.05,.06],wave:wv});
 const q=.75+Math.sin(t*3)*.06;D(G.cyl16,M.chain(M.T(VIL.x,.02,VIL.z),M.S(q,.01,q)),'#B69CFF',{em:1,alpha:.5,cast:false});
 const ada=VIL.sayT>t&&!TOKO&&!INSIDE&&zonaNow()===(dirumah?'rumah':'kota');tag('vilsay',ada?'🦉 '+VIL.sayTx:'',ada?[VIL.x,2.5,VIL.z]:null,'vilsay')}
// 🎤 PANGGUNG TERBUKA: kapan aja boleh naik panggung, tampilin seni lo
let OPENSTAGE=null;
function depanPanggung(){return zonaNow()==='kota'&&!TOKO&&!INSIDE&&P.x>48.6&&P.x<PFX&&Math.abs(P.z-PANGGUNG.z)<2.8}
// 🎤 NAIK PANGGUNG: jalan naik tangga, kamera sorot, lampu nyorot, penonton makin rame, main konser 3 jalur
let SHOW=null;
function tampilTerbuka(){if(OPENSTAGE||SHOW||UI.busy)return;OPENSTAGE={t:performance.now()};UI.busy=true;GOAL=null;
 SHOW={ph:'naik',wp:[[PFX-1.1,PANGGUNG.z],[PFX+.35,PANGGUNG.z],PSPOT],cam:{y:cam.yaw,p:cam.pitch,d:cam.dist},hype:.15,skor:0,max:0,combo:0,t:0};
 INTRO={x:PFX-1.2,z:PANGGUNG.z,k:2.2};cam.yaw=-Math.PI/2+.25;cam.pitch=.34;cam.dist=TOUCH?9.5:8.5;$('ctl').classList.add('hide');document.body.classList.add('show');
 for(const w of JALAN)if(diFestival(w.x,w.z)){w.g='tepuk';w.gS=performance.now()/1000;w.gT=w.gS+30}
 sfx('rame');umumin('🎤 @'+ME.u+' naik panggung!')}
function umumin(t){let el=$('umum');if(!el){el=document.createElement('div');el.id='umum';document.body.appendChild(el)}el.textContent=t;el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}
function showStep(dt){if(!SHOW)return;SHOW.t+=dt;
 if(SHOW.ph==='naik'){const w=SHOW.wp[0];if(!w){P.vx=P.vz=0;P.yaw=-Math.PI/2;SHOW.ph='siap';SHOW.t=0;INTRO.x=PSPOT[0]-1.4;INTRO.z=PSPOT[1];sfx('juara');gesMe('hore',1.4);for(let i=0;i<3;i++)setTimeout(()=>burst(PSPOT[0],2.4,PSPOT[1],['#FFD23F','#FF5FA2','#7FC8D8'],16,1.6,2.8,.06),i*200);return}
  const dx=w[0]-P.x,dz=w[1]-P.z,d=Math.hypot(dx,dz);if(d<.08){SHOW.wp.shift();return}const sp=Math.min(d,2.4*dt);P.x+=dx/d*sp;P.z+=dz/d*sp;P.yaw=Math.atan2(dx,dz);P.vx=dx/d*2.4;P.vz=dz/d*2.4;return}
 if(SHOW.ph==='siap'&&SHOW.t>1.4){SHOW.ph='main';konserMulai()}
 if(SHOW.ph==='main')konserStep(dt)}
// mini-game konser: 3 jalur nada jatuh, ketuk pas di garis
const KJ=['🎵','🥁','✨'],KW=['#FF4FA3','#FFD23F','#1EC8FF'];
function konserMulai(){const el=document.createElement('div');el.id='konserUI';
 el.innerHTML=`<div class="kTop"><b>🔥 HEBOH</b><i class="kBar"><s id="kHype"></s></i><em id="kCombo"></em></div><div class="kLane">${[0,1,2].map(i=>`<div class="kL" style="--c:${KW[i]}"></div>`).join('')}<div class="kHit"></div><div id="kNotes"></div><div id="kJudg"></div></div><div class="kBtns">${[0,1,2].map(i=>`<button data-l="${i}" style="--c:${KW[i]}">${KJ[i]}</button>`).join('')}</div>`;
 document.body.appendChild(el);const R=rngDari('konser'+Date.now()),bt=60/112;SHOW.notes=[];let tt=1.6;
 for(let k=0;k<30;k++){const l=Math.floor(R()*3);SHOW.notes.push({t:tt,l});if(R()<.18&&k<28){SHOW.notes.push({t:tt,l:(l+1+Math.floor(R()*2))%3});k++}tt+=bt*(R()<.25?.5:1)}SHOW.max=SHOW.notes.length*2;SHOW.t0=performance.now()/1000;SHOW.beat=0;SHOW.end=tt+1.2;
 el.querySelectorAll('[data-l]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();konserKetuk(+b.dataset.l);b.classList.add('on');setTimeout(()=>b.classList.remove('on'),120)}));
 SHOW.key=e=>{const m={a:0,s:1,d:2,ArrowLeft:0,ArrowDown:1,ArrowRight:2,j:0,k:1,l:2}[e.key];if(m!=null){e.preventDefault();konserKetuk(m)}};addEventListener('keydown',SHOW.key)}
function konserJudul(tx,c){const j=$('kJudg');if(!j)return;j.textContent=tx;j.style.color=c;j.classList.remove('go');void j.offsetWidth;j.classList.add('go')}
function konserKetuk(l){if(!SHOW||SHOW.ph!=='main')return;const now=performance.now()/1000-SHOW.t0;let best=null,bd=.2;for(const n of SHOW.notes)if(!n.done&&n.l===l){const d=Math.abs(n.t-now);if(d<bd){bd=d;best=n}}
 if(AC&&!MUTE){try{tone('triangle',[523,659,784][l],AC.currentTime,.18,.08)}catch(e){}}
 if(!best){SHOW.hype=Math.max(0,SHOW.hype-.02);return}best.done=1;const pf=bd<.09;SHOW.skor+=pf?2:1;SHOW.combo++;SHOW.hype=Math.min(1,SHOW.hype+(pf?.05:.03));konserJudul(pf?'PERFECT!':'GOOD',pf?'#FFD23F':'#7FE3FF');
 const g=S.seni==='musik'?'gitar':S.seni==='foto'||S.seni==='editor'?'kamera':['semangat','tunjuk','hore'][l];gesMe(g,.5);burst(PSPOT[0],2.2,PSPOT[1],[KW[l],'#FFFFFF'],8,1.2,2.2,.05);
 comboBesar(SHOW.combo,pf);if(pf&&CAMF==null){cam.dist=Math.max(6.5,cam.dist-.25)}if(SHOW.combo&&SHOW.combo%8===0){umumin('🔥 COMBO '+SHOW.combo+'!');for(let i=0;i<4;i++)setTimeout(()=>ledak(PANGGUNG.x+(Math.random()-.5)*2,5+Math.random()*1.5,PANGGUNG.z+(Math.random()-.5)*5),i*260);for(let i=0;i<3;i++)setTimeout(()=>burst(PANGGUNG.x,5.6,PANGGUNG.z+(Math.random()-.5)*5,['#FFD23F','#FF5FA2','#7FC8D8','#9BD17A'],22,2.2,3.4,.08),i*180);sfx('juara')}}
function konserStep(dt){const now=performance.now()/1000-SHOW.t0,box=$('kNotes');if(!box)return;const H=box.clientHeight||300,hit=H*.8,trav=1.5;
 const b=Math.floor(now/(60/112));if(b>SHOW.beat){SHOW.beat=b;if(AC&&!MUTE){try{tone('sine',70,AC.currentTime,.12,.18,null,40)}catch(e){}}}
 let html='';for(const n of SHOW.notes){if(n.done)continue;const dtn=n.t-now;if(dtn<-.2){n.done=1;SHOW.combo=0;SHOW.hype=Math.max(0,SHOW.hype-.04);konserJudul('MISS','#FF8A8A');continue}if(dtn>trav)continue;
  const y=hit-dtn/trav*hit;html+=`<i style="left:${(n.l+.5)*33.33}%;top:${y}px;--c:${KW[n.l]}">${KJ[n.l]}</i>`}box.innerHTML=html;
 const hb=$('kHype');if(hb)hb.style.width=Math.round(SHOW.hype*100)+'%';const cb=$('kCombo');if(cb)cb.textContent=SHOW.combo>1?'x'+SHOW.combo:'';
 if(now>SHOW.end)konserSelesai()}
function konserSelesai(){if(!SHOW||SHOW.ph==='beres')return;SHOW.ph='beres';removeEventListener('keydown',SHOW.key);const el=$('konserUI');if(el)el.remove();
 const acc=SHOW.skor/Math.max(1,SHOW.max),bt=acc>=.85?3:acc>=.6?2:acc>=.3?1:0;gesMe('hore',2.5);sfx('juara');umumin(['Makasih semuanya!','Tepuk tangan buat @'+ME.u+'!','Penonton seneng banget!','PENONTON HEBOH! 🔥'][bt]);
 for(let i=0;i<(bt+1)*3;i++)setTimeout(()=>burst(PANGGUNG.x-.5,4+Math.random()*1.5,PANGGUNG.z+(Math.random()-.5)*5,['#FFD23F','#FF5FA2','#7FC8D8','#9BD17A','#FFFFFF'],24,2.4,3.6,.08),i*220);
 if(AC&&!MUTE)for(let i=0;i<10;i++)try{noise(AC.currentTime+i*.12,.25,.05,'bandpass',1800+Math.random()*1200,.8)}catch(e){}
 setTimeout(()=>{const d=tglNyata(),pertama=S.tampilHari!==d;S.tampilHari=d;const k=pertama?40+bt*30:bt*8,xp=pertama?15+bt*10:bt*4;
  S.money+=k;if(xp)tambahXP(xp);hud();save();misiEv('tampil');kabarin('tampil',['','⭐','⭐⭐','⭐⭐⭐'][bt]);
  panel('🎤 PENAMPILAN SELESAI',`<div class="lvBig">${'⭐'.repeat(bt)||'👏'}</div><div class="say">${['Penonton masih malu-malu…','Lumayan, ada yang tepuk tangan!','Penonton seneng banget!','PENONTON HEBOH! 🔥'][bt]}<br>Tepat ${Math.round(acc*100)}% · Saweran 💰${k}${xp?' + '+xp+' XP':''}${pertama?' (bonus tampil pertama hari ini)':''}</div><div class="small">Tampil lagi kapan aja. Tiap Sabtu 19.00 ada Festival, juaranya masuk IG!</div><button class="pri" id="tpOk">Turun panggung</button>`);
  const turun=()=>{closePanel();showTutup()};$('tpOk').onclick=turun;$('pX').onclick=turun},2600)}
function showTutup(){if(!SHOW)return;const c=SHOW.cam;cam.yaw=c.y;cam.pitch=c.p;cam.dist=c.d;INTRO=null;P.x=PTURUN[0];P.z=PTURUN[1];P.yaw=Math.PI/2;P.vx=P.vz=0;P.gesT=0;SHOW=null;OPENSTAGE=null;UI.busy=false;$('ctl').classList.remove('hide');document.body.classList.remove('show');
 for(const w of JALAN)if(diFestival(w.x,w.z)){w.gT=0}}
// 🏆 karya paling disukai minggu ini dipajang di alun-alun (sebelah papan PAMERAN)
let PAMTOP=[],PAMT=0;async function muatPamTop(){PAMT=Date.now();const j=await api('mainPameran');if(j&&j.karya)PAMTOP=j.karya.filter(e=>ITEM[e.k]).slice(0,3)}
function pamTopGfx(){if(Date.now()-PAMT>300000)muatPamTop();if(S&&S.tut>=99&&bisaLempar()){const t=performance.now()/1000;D(G.box,M.chain(M.T(PLAZA[0],2.5+Math.sin(t*2)*.1,PLAZA[1]),M.RY(t*.7),M.S(1.6,.42,.03)),'#FFFFFF',{tex:sign('🪙 Lempar koin harapan','#FFD23F'),em:.7,cast:false})}const X=[35.6,38.4,41.2],md=['🥇','🥈','🥉'],t=performance.now()/1000;
 for(let i=0;i<3;i++){const x=X[i],z=3.7,e=PAMTOP[i];bx(x,0,z,.7,.55-i*.08,.7,['#FFD23F','#D9DDE3','#D9935F'][i]);bx(x,.55-i*.08,z,.78,.05,.78,'#FFFFFF',NC);
  if(!e){D(G.box,M.chain(M.T(x,.95,z),M.RY(t*.6),M.S(.5,.5,.03)),'#FFFFFF',{tex:sign('?','#FFF3C4'),em:.3,cast:false});continue}
  D(G.box,M.chain(M.T(x,1.05+Math.sin(t*2+i)*.06,z),M.RY(Math.sin(t*.8+i)*.6),M.S(.6,.6,.03)),'#FFFFFF',{tex:sign(ITEM[e.k].ic,'#FFF6E0'),em:.6,cast:false});
  D(G.box,M.chain(M.T(x,.32,z+.36),M.S(.66,.18,.02)),'#FFFFFF',{tex:sign(md[i]+' @'+e.u,'#FFFFFF','#2B1D0E'),em:.4,cast:false})}}
// ---------- 📜 PESANAN WARGA: tiap hari 3 pesanan karya dari tokoh kota ----------
const PEMESAN=[['Bu Roti','🥐','buat dipajang di Toko Roti',()=>SHOP.roti.door,'roti'],['Pak Benih','🌱','buat hiasan Toko Benih',()=>SHOP.benih.door,'benih'],['Kak Studio','🎨','buat contoh murid di Studio',()=>SHOP.studio.door,'studio'],['President','🎩','buat kantor Balai Kota',()=>[PRESSPOT[0],PRESSPOT[1]+.8],null],['Penjaga Pameran','🖼️','buat dipamerin di alun-alun',()=>[PAPAN.pameran[0],PAPAN.pameran[1]+.9],null],['Mandor Proyek','👷','buat hiasan proyek kota',()=>[PAPAN.proyek[0],PAPAN.proyek[1]+.9],null]];
function rngDari(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);return ((h^=h>>>16)>>>0)/4294967296}}
function pesananHariIni(){const d=tglNyata();if(S.pesan&&S.pesan.d===d&&S.pesan.seni===(S.seni||'')&&S.pesan.v===2)return S.pesan;const r=rngDari(ME.u+d),L=[],idx=PEMESAN.map((_,i)=>i).sort(()=>r()-.5);
 const J=S.seni?SENI[S.seni].resep:null,tani=['wortel','tomat','stroberi','jagung','labu'].filter(k=>ITEM[k]);
 for(let i=0;i<3;i++){let k,n;if(J){const rs=J[Math.min(J.length-1,Math.floor(r()*Math.min(J.length,i+1)))];k=rs.k;n=1}else{k=tani[Math.floor(r()*Math.min(tani.length,2+i))];n=3+i*2}
  L.push({o:idx[i],k,n,h:Math.round(ITEM[k].sell*n*(J?1.7:1.5)),xp:J?30:10,ok:0})}
 S.pesan={v:2,d,seni:S.seni||'',L};return S.pesan}
const pemesan=x=>PEMESAN[x.o];
function dekatPemesan(x){const o=pemesan(x);if(o[4]&&TOKO===o[4])return true;if(zonaNow()!=='kota'||TOKO||INSIDE)return false;const q=o[3]();return Math.hypot(P.x-q[0],P.z-q[1])<3.2}
function pesananDekat(){if(!S||!S.pesan||S.pesan.d!==tglNyata())return null;const i=S.pesan.L.findIndex(x=>!x.ok&&(S.inv[x.k]||0)>=x.n&&dekatPemesan(x));return i<0?null:i}
function kirimPesanan(i){const x=S.pesan.L[i],o=pemesan(x);if(x.ok||(S.inv[x.k]||0)<x.n)return;S.inv[x.k]-=x.n;if(!S.inv[x.k])delete S.inv[x.k];x.ok=1;if(jamRamai()&&!x.bonus){x.bonus=1;x.h=Math.round(x.h*1.5);setTimeout(()=>toast('🎉 Bonus Jam Ramai +50%!'),900)}S.money+=x.h;tambahXP(x.xp);misiEv('pesan');hud();save();sfx('juara');coinFly(x.h);burst(P.x,1.6,P.z,['#FFD23F','#FF5FA2'],18,1.4,2.6,.06);gesMe('kasih',1);
 S.pajangToko=S.pajangToko||{};S.pajangToko[o[0]]=x.k;if(WAY&&WAY.pes)WAY=null;kabarin('pesan','ke '+o[0]);say([o[1]+' '+o[0]+': Wah makasih banget! '+ITEM[x.k].ic+' '+ITEM[x.k].nm+' ini '+o[2].replace('buat ','bakal gue pake buat ')+'.','Ini bayarannya 💰'+x.h+'. Besok pesen lagi ya!'],o[0].toUpperCase())}
function panelPesanan(){const P0=pesananHariIni(),sisa=P0.L.filter(x=>!x.ok).length;
 panel('📜 PESANAN WARGA',`<div class="small">${S.seni?'Warga pesen karya '+SENI[S.seni].ic+' '+SENI[S.seni].nm+' lo.':'Pilih jalur seni di Studio biar dapet pesanan karya. Sementara ini warga pesen hasil kebun.'} Siapin barangnya, terus <b>antar langsung ke orangnya di kota</b>. Bayarannya lebih gede dari kotak jual + XP. Pesanan baru tiap hari jam 00.00.</div>
  ${P0.L.map((x,i)=>{const o=pemesan(x),pu=S.inv[x.k]||0,siap=pu>=x.n,dk=dekatPemesan(x);return `<div class="row pes${x.ok?' ok':''}"><div class="ic">${o[1]}</div><div class="tx"><b>${o[0]}</b> pesen ${x.n} ${ITEM[x.k].ic} ${ITEM[x.k].nm}<small>${o[2]} · 💰${x.h} + ${x.xp} XP · punya ${pu}/${x.n}</small></div>${x.ok?'<b class="sel">✅ Beres</b>':dk&&siap?`<button data-ps="${i}">Kasih</button>`:`<button data-pa="${i}" class="${siap?'':'blm'}">${siap?'📍 Antar':'📍 Liat'}</button>`}</div>`}).join('')}
  ${sisa?'':'<div class="say">🎉 Semua pesanan hari ini beres! Besok ada pesanan baru.</div>'}${S.seni?'<button class="ghost" id="psStudio">🎨 Bikin karya di Studio (kota)</button>':''}`);
 if($('psStudio'))$('psStudio').onclick=()=>{closePanel();WAY={ic:'🎨',nm:'Studio',p:[SHOP.studio.door[0],SHOP.studio.door[1]+1]};if(zonaNow()!=='kota'||TOKO||INSIDE)keKotaCepat();toast('🎨 Ikutin panah kuning ke Studio')};
 $('pBody').querySelectorAll('[data-ps]').forEach(b=>b.onclick=()=>{closePanel();kirimPesanan(+b.dataset.ps)});
 $('pBody').querySelectorAll('[data-pa]').forEach(b=>b.onclick=()=>{const x=P0.L[+b.dataset.pa],o=pemesan(x),q=o[3]();closePanel();WAY={ic:o[1],nm:o[0],p:[q[0],q[1]+.6],pes:1};if(zonaNow()!=='kota'||TOKO||INSIDE)keKotaCepat();toast('📍 Ikutin panah kuning ke '+o[0]+((S.inv[x.k]||0)<x.n?' (barangnya belum cukup ya)':''))})}
// ---------- ⛲ AIR MANCUR HARAPAN: sekali sehari lempar koin ----------
function dekatMancur(){return zonaNow()==='kota'&&!TOKO&&!INSIDE&&Math.hypot(P.x-PLAZA[0],P.z-PLAZA[1])<3.4}
const bisaLempar=()=>S.harapan!==tglNyata()||(jamRamai()&&S.harapan2!==tglNyata());
function lemparKoin(){const d=tglNyata();if(!bisaLempar())return toast('⛲ Hari ini udah lempar koin. Balik besok ya!');if(S.harapan===d)S.harapan2=d;if(S.money<10)return toast('Butuh 💰10 buat dilempar');S.money-=10;S.harapan=d;hud();sfx('koin');gesMe('kasih',.8);
 for(let i=0;i<6;i++)setTimeout(()=>burst(PLAZA[0]+(Math.random()-.5),.6,PLAZA[1]+(Math.random()-.5),['#8FD3FF','#FFFFFF','#FFD23F'],8,1.2,2.2,.05),i*60);
 const r=Math.random(),m=tgl(S.day).m,bn=Object.keys(CROP).filter(k=>MUSIMC[k].includes(m));let txt;
 if(r<.02){S.money+=500;txt='💰 JACKPOT! 500 koin!';sfx('juara')}else if(r<.37){const v=30+Math.floor(Math.random()*6)*10;S.money+=v;txt='💰 '+v+' koin'}else if(r<.62){const k=bn[Math.floor(Math.random()*bn.length)];addInv(k+'_b',4);txt=CROP[k].ic+' 4 biji benih '+CROP[k].nm}else if(r<.82){tambahXP(25);txt='✨ 25 XP seniman'}else if(r<.92){addInv('roti',2);txt='🥐 2 roti'}else{S.pakan=(S.pakan||0)+5;txt='🌾 5 pakan ayam'}
 hud();save();misiEv('harapan');setTimeout(()=>{panel('⛲ AIR MANCUR HARAPAN',`<div class="lvBig">⛲</div><div class="say">Koin lo nyemplung… dan air mancurnya ngasih:<br><b style="font-size:18px">${txt}</b></div><div class="small">Balik ke alun-alun besok buat lempar koin lagi.</div><button class="pri" id="hrOk">Mantap!</button>`);$('hrOk').onclick=closePanel},700)}
// ---------- 🎮 MINI-GAME SENI: pencet pas penanda di zona emas, 3 putaran ----------
const MGSKIN={musik:['🎵','Ketuk pas nadanya!','#E76F51','🥁'],lukis:['🖌️','Sapu kuas pas di garis!','#D4537E','🎨'],kriya:['🏺','Lepas tangan pas putaran gerabahnya rata!','#A0662E','🫳'],foto:['📷','Jepret pas fokusnya tajam!','#2A7FBF','📸'],editor:['✂️','Potong pas di beat!','#6A4C93','🎬'],ilustrator:['✏️','Tarik garis pas di titik!','#2E9E6E','📐']};
let MGS=null;
function miniSeni(seni,r,done){const K=MGSKIN[seni]||MGSKIN.lukis;let el=$('mgUI');if(!el){el=document.createElement('div');el.id='mgUI';document.body.appendChild(el)}
 MGS={r:0,bt:0,x:0,v:.9,zone:[.4,.6],K,done,t0:performance.now(),lock:0};UI.busy=true;el.classList.remove('hide');
 const gambar=()=>{const z=MGS.zone;el.innerHTML=`<div class="mgBox" style="--c:${K[2]}"><div class="mgT">${K[0]} ${r.ic} ${r.nm}</div><div class="mgS">${K[1]}</div><div class="mgBar"><i class="z" style="left:${z[0]*100}%;width:${(z[1]-z[0])*100}%"></i><i class="z2" style="left:${(z[0]+(z[1]-z[0])*.3)*100}%;width:${(z[1]-z[0])*40}%"></i><b id="mgM">${K[3]}</b></div><div class="mgR">${[0,1,2].map(i=>`<span class="${i<MGS.r?(MGS.hit[i]?'ok':'no'):''}">${i<MGS.r?(MGS.hit[i]?'⭐':'✖️'):'○'}</span>`).join('')}</div><button id="mgTap">PENCET!</button><div class="small">Putaran ${Math.min(MGS.r+1,3)}/3</div></div>`;
  $('mgTap').onpointerdown=e=>{e.preventDefault();tap()}};
 MGS.hit=[];const acak=()=>{const w=.28-MGS.r*.05,c=.25+Math.random()*.5;MGS.zone=[c-w/2,c+w/2];MGS.v=.8+MGS.r*.35;MGS.x=0;MGS.dir=1};acak();gambar();
 const tap=()=>{if(!MGS||MGS.lock)return;const ok=MGS.x>=MGS.zone[0]&&MGS.x<=MGS.zone[1];MGS.hit.push(ok);if(ok){MGS.bt++;sfx('pop');buzz(20)}else{sfx('tanam');buzz(60)}MGS.r++;MGS.lock=1;gambar();
  if(MGS.r>=3)return setTimeout(selesai,550);setTimeout(()=>{if(!MGS)return;MGS.lock=0;acak();gambar()},450)};
 const selesai=()=>{const bt=MGS.bt,cb=MGS.done;MGS=null;el.classList.add('hide');UI.busy=false;const nm=['Lumayan','Bagus!','Keren!','SEMPURNA!'][bt];
  if(bt>=2){sfx('juara');burst(P.x,1.6,P.z,['#FFD23F','#FF5FA2','#7FC8D8'],bt*10,1.6,2.8,.07);gesMe('hore',1.4)}else sfx('koin');
  toast((bt?'⭐'.repeat(bt):'✖️')+' '+nm+' '+(bt>=3?'· Bonus 2 karya + XP×2':bt===2?'· XP×1,5':'· Coba lagi lain kali'));cb(bt)};
 const loop=()=>{if(!MGS)return;const now=performance.now(),dt=Math.min(.05,(now-(MGS.tl||now))/1000);MGS.tl=now;if(!MGS.lock){MGS.x+=MGS.dir*MGS.v*dt;if(MGS.x>1){MGS.x=1;MGS.dir=-1}if(MGS.x<0){MGS.x=0;MGS.dir=1}}const m=$('mgM');if(m)m.style.left=(MGS.x*100)+'%';requestAnimationFrame(loop)};requestAnimationFrame(loop)}
// ---------- 📖 BUKU KOLEKSI ----------
const KOLHAL=[{id:'kebun',nm:'Hasil Kebun',ic:'🥕',L:()=>Object.keys(CROP),h:400},{id:'liar',nm:'Barang Liar',ic:'🍄',L:()=>['jamur','bunga','buah','kayu','batu','tanahliat','telur','momen'],h:300},
 {id:'makanan',nm:'Makanan',ic:'🥐',L:()=>['roti','donat','kuestro','rotitelur','tehmanis','pai'],h:300},{id:'karya',nm:'Karya Seni',ic:'🎨',L:()=>Object.keys(KARYA),h:1500},{id:'ikan',nm:'Ikan & Danau',ic:'🎣',L:()=>Object.keys(IKAN),h:600}];
function catatKoleksi(k){if(!S||!ITEM[k]||k.endsWith('_b'))return;S.kol=S.kol||{};if(S.kol[k])return;S.kol[k]=1;if(S.tut<99)return;const H=KOLHAL.find(h=>h.L().includes(k));if(!H)return;
 setTimeout(()=>{toast('📖 Koleksi baru: '+ITEM[k].ic+' '+ITEM[k].nm+'!');sfx('kilau');const tot=H.L().length,pu=H.L().filter(x=>S.kol[x]).length;if(pu>=tot&&!(S.kolHadiah||{})[H.id]){S.kolHadiah=Object.assign(S.kolHadiah||{},{[H.id]:1});S.money+=H.h;tambahXP(60);hud();save();
  setTimeout(()=>{sfx('juara');panel('📖 HALAMAN LENGKAP!',`<div class="lvBig">${H.ic}</div><div class="say">Halaman <b>${H.nm}</b> di buku koleksi lo udah lengkap!<br>Hadiah 💰${H.h} + 60 XP</div><button class="pri" id="kolOk">Mantap!</button>`);$('kolOk').onclick=closePanel},900)}},300)}
function initKoleksi(){S.kol=S.kol||{};for(const k in S.inv)if(S.inv[k]>0&&ITEM[k])S.kol[k]=1;for(const T of S.tiles||[])if(T.c&&ITEM[T.c.k])S.kol[T.c.k]=1}
let KOLTAB='kebun';
function panelKoleksi(){S.kol=S.kol||{};const tot=KOLHAL.reduce((n,h)=>n+h.L().length,0),pu=KOLHAL.reduce((n,h)=>n+h.L().filter(k=>S.kol[k]).length,0),H=KOLHAL.find(h=>h.id===KOLTAB);
 panel('📖 BUKU KOLEKSI',`<div class="small">Udah nemu <b>${pu}/${tot}</b>. Lengkapin satu halaman = hadiah koin + XP.</div><div class="hTab">${KOLHAL.map(h=>{const a=h.L().filter(k=>S.kol[k]).length,b=h.L().length;return `<button data-kt="${h.id}" class="${h.id===KOLTAB?'on':''}">${h.ic} ${a}/${b}</button>`}).join('')}</div>
  <div class="kolG">${H.L().map(k=>S.kol[k]?`<div class="ada"><b>${ITEM[k].ic}</b><small>${ITEM[k].nm}</small></div>`:`<div><b>❔</b><small>???</small></div>`).join('')}</div>
  <div class="small">${(S.kolHadiah||{})[H.id]?'✅ Halaman ini lengkap, hadiah udah diambil.':'Hadiah halaman ini: 💰'+H.h+' + 60 XP'}${H.id==='karya'?' · Karya dari semua jalur seni. Beli karya jalur lain di Pasar Warga!':''}</div>`);
 $('pBody').querySelectorAll('[data-kt]').forEach(b=>b.onclick=()=>{KOLTAB=b.dataset.kt;panelKoleksi()})}
// ---------- 🌱 PILIH BENIH ----------
function panelBenih(){const m=tgl(S.day).m,L=Object.keys(CROP).filter(k=>S.inv[k+'_b']>0),cur=benihCocok();
 panel('🌱 PILIH BENIH',`<div class="small">Sekarang musim <b>${MUSIM[m]}</b>. Benih yang bukan musimnya nggak bisa tumbuh, simpen dulu sampai musimnya.</div>
  <div class="hGrid">${L.map(k=>{const ok=MUSIMC[k].includes(m);return `<button data-bn="${k}" class="${k===cur?'on':''}" ${ok?'':'disabled style="opacity:.45"'}><b>${CROP[k].ic}</b><small>${CROP[k].nm}</small><em>${ok?S.inv[k+'_b']+' biji · ⏱️'+durStr(tumbuhMs(k)):'musim '+MUSIMC[k].map(i=>MUSIM[i]).join('/')}</em></button>`}).join('')||'<div class="small">Lo belum punya benih.</div>'}</div>
  <button class="ghost" id="bnToko">🛒 Beli benih di Toko Benih (kota)</button>`);
 $('bnToko').onclick=()=>{closePanel();WAY={ic:'🌱',nm:'Toko Benih',p:[SHOP.benih.door[0],SHOP.benih.door[1]+1]};keKotaCepat()};
 $('pBody').querySelectorAll('[data-bn]').forEach(b=>b.onclick=()=>{const k=b.dataset.bn;S.sel=k;MODE='auto';hbSig='';sfx('pop');closePanel();toast(CROP[k].ic+' Sekarang nanem '+CROP[k].nm+'. Pencet tombol bulet di petak yang udah digembur');hintT=1})}
// ---------- 🖼️ GALERI KARYA di depan rumah ----------
let GSLOT=0;
function panelGaleri(){const H=hiasS();H.pakai.galeri=H.pakai.galeri||['','',''];const G=H.pakai.galeri,n=slotGaleri(),mine=myHouseInfo();if(!mine)return toast('🏡 Pilih rumah dulu');
 const ks=Object.keys(S.inv).filter(k=>ITEM[k]&&ITEM[k].karya&&S.inv[k]>0);
 panel('🖼️ GALERI KARYA',`<div class="small">Pajang karya lo di dinding depan rumah. Warga yang lewat bisa ❤️ galeri lo, tiap ❤️ = +10 XP seniman.</div>
  <div class="hSlot">${[0,1,2].map(i=>i<n?`<button data-gs="${i}" class="${i===GSLOT?'on':''}">${['Kiri','Kanan','Tengah'][i]}<small>${G[i]&&ITEM[G[i]]?ITEM[G[i]].ic+' '+ITEM[G[i]].nm:'kosong'}</small></button>`:`<button disabled>🔒<small>Lv${i+1}</small></button>`).join('')}</div>
  ${G[GSLOT]?`<button class="ghost" id="gAmbil">↩️ Turunin ${ITEM[G[GSLOT]].nm} (balik ke tas)</button>`:''}
  <div class="hGrid">${ks.length?ks.map(k=>`<button data-gk="${k}"><b>${ITEM[k].ic}</b><small>${ITEM[k].nm}</small><em>×${S.inv[k]}</em></button>`).join(''):'<div class="small" style="grid-column:1/-1">Belum ada karya di tas. Bikin di Studio, ngelukis, atau mural dulu ya.</div>'}</div>`);
 $('panel').classList.add('sheet');
 $('pBody').querySelectorAll('[data-gs]').forEach(b=>b.onclick=()=>{GSLOT=+b.dataset.gs;panelGaleri()});
 if($('gAmbil'))$('gAmbil').onclick=()=>{addInv(G[GSLOT],1);G[GSLOT]='';sfx('pop');simpanHias();panelGaleri()};
 $('pBody').querySelectorAll('[data-gk]').forEach(b=>b.onclick=()=>{const k=b.dataset.gk;if(!(S.inv[k]>0))return;if(G[GSLOT])addInv(G[GSLOT],1);S.inv[k]--;if(!S.inv[k])delete S.inv[k];G[GSLOT]=k;sfx('kilau');burst(mine.x,1.4,mine.z+1.3,['#FFD23F','#B388FF','#FFFFFF'],14,1,2,.05);misiEv('pajang');kabarin('pajang',ITEM[k].nm);toast('🖼️ '+ITEM[k].nm+' dipajang di rumah lo!');simpanHias();panelGaleri()})}
async function cekSukaGaleri(){if(!ME.tok||!S)return;const j=await api('mainGaleri&t='+encodeURIComponent(ME.u));if(!j||!j.ok)return;const d=j.n-(S.galeriN||0);if(d>0){S.galeriN=j.n;tambahXP(Math.min(d,20)*10);save();toast('❤️ '+d+' warga suka galeri rumah lo! +'+Math.min(d,20)*10+' XP')}else if(j.n<(S.galeriN||0))S.galeriN=j.n}
// ---------- 🎟️ kode rahasia dari IG ----------
const nmBarang=k=>ITEM[k]?ITEM[k].ic+' '+ITEM[k].nm:k.endsWith('_b')&&CROP[k.slice(0,-2)]?CROP[k.slice(0,-2)].ic+' Benih '+CROP[k.slice(0,-2)].nm:k;
function panelKode(){if(!ME.tok)return toast('Kode IG cuma buat akun asli (follow @viralindongid)');
 panel('🎟️ KODE RAHASIA',`<div class="say">Kode rahasia muncul di <b>post, story, atau reel Instagram @viralindongid</b>. Tukar di sini, dapet hadiah! Kuotanya terbatas, yang cepet yang dapet.</div><div class="cariT"><input id="kdT" placeholder="KETIK KODE" autocapitalize="characters" style="text-transform:uppercase;letter-spacing:2px"><button id="kdGo">🎁</button></div><button class="ghost" id="kdIG">📲 Buka Instagram @viralindongid</button>`);
 $('kdIG').onclick=()=>window.open('https://instagram.com/viralindongid','_blank');
 const go=async()=>{const kode=$('kdT').value.trim();if(!kode)return;$('kdGo').disabled=true;const r=await api('mainKode',{u:ME.u,tok:ME.tok,kode});$('kdGo').disabled=false;if(!r.ok)return toast(r.msg||'Gagal');
  if(r.koin)S.money+=r.koin;if(r.k&&r.n)addInv(r.k,r.n);hud();save();sfx('juara');coinFly(r.koin||60);buzz(40);burst(P.x,1.5,P.z,['#FFD23F','#FF5FA2','#7FC8D8'],24,1.6,3,.07);gesMe('hore',1.8);
  panel('🎉 KODE BERHASIL!',`<div class="lvBig">🎟️</div><div class="say">Lo dapet:<br><b>${r.koin?'💰 '+r.koin+' koin':''}${r.koin&&r.k?' + ':''}${r.k&&r.n?r.n+' '+nmBarang(r.k):''}</b><br><small>Lo orang ke-${r.ke} yang nuker kode ini.</small></div><button class="pri" id="kdOk">Mantap!</button>`);$('kdOk').onclick=closePanel};
 $('kdGo').onclick=go;$('kdT').onkeydown=e=>{if(e.key==='Enter')go()}}
// ---------- 🎁 kado + 📖 buku tamu ----------
let KADOPIL=null,KADON=1;
function panelKado(t){if(!ME.tok)return toast('Mode demo nggak bisa kirim kado');const L=Object.keys(S.inv||{}).filter(k=>ITEM[k]&&S.inv[k]>0);if(KADOPIL&&!L.includes(KADOPIL))KADOPIL=null;const mx=KADOPIL?Math.min(10,S.inv[KADOPIL]):1;KADON=Math.max(1,Math.min(KADON,mx));
 panel('🎁 KADO BUAT @'+t,L.length?`<div class="small">Pilih barang dari tas lo. Maks 5 kado sehari.</div><div class="kadoG">${L.map(k=>`<button data-k="${k}" class="${k===KADOPIL?'pil':''}"><b>${ITEM[k].ic}</b><small>${ITEM[k].nm}</small><i>×${S.inv[k]}</i></button>`).join('')}</div>
  ${KADOPIL?`<div class="kadoN"><button id="kMin">−</button><b>${KADON} ${ITEM[KADOPIL].ic}</b><button id="kPlus">+</button></div><input id="kPesan" maxlength="60" placeholder="Pesan singkat (boleh kosong)"><button class="pri" id="kKirim">🎁 Kirim ${KADON} ${ITEM[KADOPIL].nm}</button>`:''}`:'<div class="say">Tas lo masih kosong. Panen atau beli sesuatu dulu, nanti bisa dikadoin.</div>');
 $('pBody').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{KADOPIL=b.dataset.k;KADON=1;panelKado(t)});
 if(KADOPIL){$('kMin').onclick=()=>{KADON=Math.max(1,KADON-1);panelKado(t)};$('kPlus').onclick=()=>{KADON=Math.min(mx,KADON+1);panelKado(t)};
  $('kKirim').onclick=async()=>{const k=KADOPIL,n=KADON;if((S.inv[k]||0)<n)return;$('kKirim').disabled=true;const r=await api('mainKado',{u:ME.u,tok:ME.tok,t,k,n,m:$('kPesan').value.trim()});if(!r.ok){toast(r.msg||'Gagal kirim');return panelKado(t)}
   S.inv[k]-=n;if(!S.inv[k])delete S.inv[k];KADOPIL=null;misiEv('kado');save();hud();sfx('kilau');closePanel();gesMe('lambai',1.6);burst(P.x,1.4,P.z,['#FF5FA2','#FFD23F'],14,1.2,2.4,.06);toast('🎁 Kado terkirim ke @'+t+'! (sisa '+r.sisa+' kado hari ini)');if(TEMAN[t]!==undefined)kirimAksi(t,'sapa')}}}
async function cekKado(){if(!ME.tok||!S)return;const r=await api('mainKado',{u:ME.u,tok:ME.tok,ambil:1});if(!r.ok||!r.kado||!r.kado.length)return;
 for(const g of r.kado)if(ITEM[g.k])addInv(g.k,g.n);save();hud();sfx('kilau');
 const f=()=>{if(UI.busy||UI.dlg)return setTimeout(f,1500);panel('🎁 LO DAPET KADO!',`<div class="kadoIn">${r.kado.filter(g=>ITEM[g.k]).map(g=>`<div class="row"><div class="ic">${ITEM[g.k].ic}</div><div class="tx"><b>${g.n} ${ITEM[g.k].nm}</b> dari @${escS(g.from)}${g.m?'<small>“'+escS(g.m)+'”</small>':''}</div><button data-bls="${escS(g.from)}">💌 Bales</button></div>`).join('')}</div><div class="small">Udah masuk tas lo.</div>`);
  $('pBody').querySelectorAll('[data-bls]').forEach(b=>b.onclick=()=>panelTamu(b.dataset.bls))};f()}
async function panelTamu(t){panel('📖 BUKU TAMU @'+t,'<div class="small">Memuat…</div>');const j=await api('mainTamu&t='+encodeURIComponent(t));const L=(j&&j.tamu)||[];
 const tgl0=ts=>{const d=Math.floor((Date.now()-ts)/864e5);return d<1?'hari ini':d+' hari lalu'};
 panel('📖 BUKU TAMU @'+t,`${t!==ME.u&&ME.tok?`<div class="cariT"><input id="tmT" maxlength="100" placeholder="Tulis pesan buat @${t}…"><button id="tmK">✍️</button></div>`:t===ME.u?'<div class="small">Pesan dari warga yang mampir ke lo.</div>':''}
  <div class="tamuL">${L.length?L.map(e=>`<div class="tamu"><b>@${escS(e.u)}</b><span>${escS(e.m)}</span><small>${tgl0(e.ts)}</small></div>`).join(''):'<div class="small">Belum ada yang nulis. Jadi yang pertama!</div>'}</div>`);
 if($('tmK'))$('tmK').onclick=async()=>{const m=$('tmT').value.trim();if(!m)return;$('tmK').disabled=true;const r=await api('mainTamu',{u:ME.u,tok:ME.tok,t,m});if(!r.ok){toast(r.msg||'Gagal');$('tmK').disabled=false;return}sfx('pop');toast('📖 Pesan ditulis di buku tamu @'+t);misiEv('tamu');panelTamu(t)}}
// ---------- main ke lahan warga lain (lihat saja) ----------
let VISIT=null;
async function ketuk(h){if(!RMH[h.b]||Date.now()-(RT[h.b]||0)>20000)await muatRumah(h.b);const u=houseOf(h),B=[h.b,'Cluster '+RCL[h.ci][1]];if(!u)return daftarRumah(h.b,h.j);
 if(u===ME.u){panel('🏡 RUMAH LO',`<div class="small">${alamat(h.b,h.j)}</div><button class="pri" id="bMasukL">🌱 Masuk ke lahan</button><button class="pri" id="bHiasR" style="background:#FF8FB1">🎨 Hias rumah</button><button class="pri" id="bGalR" style="background:#B388FF">🖼️ Galeri karya</button><button class="ghost" id="bTamuR">📖 Buku tamu gue</button>`);$('bMasukL').onclick=()=>{closePanel();pindah(pulang,'🏡 Masuk Area Rumah','Lahan lo · pribadi, cuma lo di sini',true)};$('bHiasR').onclick=()=>panelHias();$('bGalR').onclick=()=>panelGaleri();$('bTamuR').onclick=()=>panelTamu(ME.u);return}
 panel('RUMAH @'+u,`<div class="small">${alamat(h.b,h.j)} · ${B[1]}</div>${(()=>{const G=(RHIAS[u]&&RHIAS[u].galeri||[]).filter(k=>k&&ITEM[k]);return G.length?`<div class="galOrg"><b>🖼️ Galeri @${u}</b><div>${G.map(k=>`<span>${ITEM[k].ic}<small>${ITEM[k].nm}</small></span>`).join('')}</div><button id="bSukaGal">❤️ Suka galeri</button></div>`:''})()}<button class="pri" id="bVisit">🌱 Main ke lahannya</button><div class="sosBar"><button id="bKadoH">🎁 Kasih kado</button><button id="bTamuH">📖 Buku tamu</button></div><button class="ghost" id="bNoV">Nanti aja</button>`);$('bKadoH').onclick=()=>panelKado(u);if($('bSukaGal')){api('mainGaleri&t='+encodeURIComponent(u)).then(j=>{if(j&&j.ok&&$('bSukaGal'))$('bSukaGal').textContent='❤️ Suka galeri · '+j.n})}if($('bSukaGal'))$('bSukaGal').onclick=async()=>{if(!ME.tok)return toast('Masuk pakai akun dulu');const b=$('bSukaGal');b.disabled=true;const r=await api('mainGaleri',{u:ME.u,tok:ME.tok,t:u});if(!r.ok)return toast(r.msg||'Gagal');b.textContent='❤️ '+(r.baru?'Lo suka!':'Udah lo suka')+' · '+r.n;if(r.baru){sfx('kilau');burst(P.x,1.6,P.z,['#FF5FA2','#FFD23F'],12,1,2,.05);misiEv('suka')}};$('bTamuH').onclick=()=>panelTamu(u);
 $('bNoV').onclick=closePanel;$('bVisit').onclick=()=>{$('bVisit').disabled=true;mainKeLahan(u,h)}}
async function mainKeLahan(u,h){let j=null;for(let c=0;c<3&&!(j&&j.ok&&Array.isArray(j.tiles));c++){try{j=await api('mainLihat&u='+encodeURIComponent(u))}catch(e){j=null}if(!(j&&j.ok))await new Promise(r=>setTimeout(r,600))}
  if(!j||!j.ok||!Array.isArray(j.tiles)){if($('bVisit'))$('bVisit').disabled=false;return toast(j&&j.msg?j.msg:'Sinyal lagi jelek, lahannya belum kebuka. Pencet lagi ya.')}
  closePanel();muatLapak(u);pindah(()=>{VISIT={u,h,tiles:j.tiles,seni:j.seni,likes:j.likes||0,rumah:j.rumah||1,kandang:j.kandang||0,ayam:j.ayam||0,telur:j.telur||0,perabot:j.perabot||[],pajang:j.pajang||[],day:j.day||1};INSIDE=false;P.x=15.0;P.z=5.25;P.yaw=-Math.PI/2;cam.tx=P.x;cam.tz=P.z+.4;misiEv('visit');
  $('visitBar').classList.remove('hide');$('vName').textContent='👀 Lahan @'+u+(j.seni&&SENI[j.seni]?' '+SENI[j.seni].ic:'');$('vLike').textContent='❤️ '+VISIT.likes},'🏡 Masuk Area Rumah @'+u,'Lahan teman · masuk rumahnya, kasih ❤️, bantu siram & bersihin',true);
  setTimeout(()=>say(['Lo lagi main ke lahan @'+u+'.','Bantu SIRAM tanamannya, atau BERSIHIN rumput, batu, tunggul pakai sabit, palu, kapak. Dapet koin!','Masuk ke rumahnya buat liat kamarnya. Keluar lewat gerbang timur.'],null),1800)}

async function sukaLahan(){if(!VISIT)return;if(!ME.tok)return toast('Masuk pakai username IG buat kasih ❤️');const r=await api('mainSukaLahan',{u:ME.u,tok:ME.tok,t:VISIT.u});
 if(r.ok&&r.baru){VISIT.likes++;$('vLike').textContent='❤️ '+VISIT.likes;sfx('pop');burst(P.x,1.4,P.z,['#FF5FA2','#FFD23F'],12,1.2,2.4,.06);toast('❤️ terkirim ke @'+VISIT.u)}else toast('Udah lo ❤️ sebelumnya')}
function cekVisit(){}
// ---------- Fase 2: cuaca, kandang & ayam, hati tokoh kota, juara pameran, bantu siram ----------
function cuacaOf(d){if(d<=1)return 'cerah';const R=seedRand(ME.u+'cuaca'+d);const r=R(),m=tgl(d).m;const ph=m==3?.15:m==1?.3:.25;return r<ph?'hujan':r<ph+.2?'berawan':'cerah'}
const CUACA_IC={cerah:'☀️',berawan:'⛅',hujan:'🌧️'},CUACA_NM={cerah:'Cerah',berawan:'Berawan',hujan:'Hujan (tanaman kesiram otomatis)'};
const KANDANG=[9.7,-3.2];
// 🐔 kandang luar: rumah ayam panggung + umbaran berjaring, ayamnya jalan-jalan & matok
const KDG={hx:8.6,hz:-3.45,rx0:9.35,rx1:12.1,rz0:-4.45,rz1:-2.05};
function kandangNabrak(x,z){const m=.25;return x>7.75-m&&x<KDG.rx1+m&&z>KDG.rz0-m&&z<KDG.rz1+m}
const AYAMW=['#F5F1E8','#B86B3A','#E8D2A8','#3B3532','#C9773B','#F2EDE2','#A85A2E','#EDE3CF'];
function kandangDraw(t){const K=KDG,hx=K.hx,hz=K.hz,NC={cast:false},kayu='#C08A52',kayuG='#7A4B22',seng='#8E3B2E';
 const nAyam=VISIT?VISIT.ayam:(S.ayam||0),telur=VISIT?VISIT.telur:(S.telurSiap||0),pakan=VISIT?1:(S.pakan||0)+(S.palung||0);
 // tanah umbaran + jerami
 const cx=(K.rx0+K.rx1)/2,cz=(K.rz0+K.rz1)/2,rw=K.rx1-K.rx0,rd=K.rz1-K.rz0;bx(cx,.01,cz,rw,.02,rd,'#B89566',NC);
 for(let k=0;k<(LITE?8:18);k++){const u=(k*.618)%1,v=(k*.383+.2)%1;D(G.box,M.chain(M.T(K.rx0+.15+u*(rw-.3),.025,K.rz0+.15+v*(rd-.3)),M.RY(k*1.3),M.S(.22,.01,.025)),'#E2C27A',NC)}
 // rumah ayam panggung
 for(const sx of [-1,1])for(const sz of [-1,1])bx(hx+sx*.62,0,hz+sz*.56,.09,.5,.09,kayuG);
 bx(hx,.48,hz,1.42,.06,1.36,'#8E5A3B');bx(hx,.54,hz,1.34,.82,1.28,kayu);
 for(let k=1;k<4;k++){bx(hx,.54+k*.2,hz+.645,1.36,.018,.012,'#A0703F',NC);bx(hx-.675,.54+k*.2,hz,.012,.018,1.3,'#A0703F',NC);bx(hx+.675,.54+k*.2,hz,.012,.018,1.3,'#A0703F',NC)}
 for(const sx of [-1,1])for(const sz of [-1,1])bx(hx+sx*.68,.5,hz+sz*.65,.08,.9,.08,kayuG);
 roofAt(hx,hz,1.3,1.32,1.42,seng);bx(hx,1.62,hz,1.62,.05,.06,'#6E2A20');
 bx(hx,.82,hz+.655,.36,.26,.02,'#3A2414');for(const q of [-.06,.06])bx(hx+q,.82,hz+.668,.015,.26,.01,'#9AA0A6',NC);bx(hx,.95,hz+.668,.36,.015,.01,'#9AA0A6',NC);
 D(G.box,M.chain(M.T(hx,1.22,hz+.7),M.S(1.0,.24,.03)),'#FFFFFF',{tex:sign('🐔 KANDANG','#FFE8A3'),em:.3,cast:false});
 // pintu kecil + tangga ke umbaran
 bx(hx+.69,.56,hz+.2,.03,.4,.34,'#2E1C10',NC);D(G.box,M.chain(M.T(hx+1.06,.27,hz+.2),M.RZ(.62),M.S(.82,.04,.3)),'#A0703F');
 for(let k=0;k<4;k++)D(G.box,M.chain(M.T(hx+.82+k*.16,.48-k*.12,hz+.2),M.S(.02,.02,.3)),'#7A4B22',NC);
 // kotak sarang di samping
 bx(hx-.86,.6,hz,.34,.4,.9,'#B07A45');D(G.box,M.chain(M.T(hx-.88,1.05,hz),M.RZ(.35),M.S(.46,.05,1.0)),seng);
 if(telur)D(G.box,M.chain(M.T(hx,1.95+Math.sin(t*3)*.05,hz+.3),M.S(.62,.26,.02)),'#FFFFFF',{tex:sign('🥚×'+telur,'#FFF6E0'),em:.6,cast:false});
 // pagar umbaran: tiang, palang, jaring kawat
 const tiang=(x,z)=>bx(x,0,z,.08,1.0,.08,kayuG);
 for(let x=K.rx0;x<=K.rx1+.01;x+=rw/4){tiang(x,K.rz0);tiang(x,K.rz1)}for(let z=K.rz0+rd/3;z<K.rz1-.01;z+=rd/3)tiang(K.rx1,z);
 const sisi=[[cx,K.rz0,rw,0],[cx+.39,K.rz1,rw-.78,0],[K.rx1,cz,rd,1],[K.rx0,-4.29,.32,1],[K.rx0,-2.41,.72,1]];
 for(const [x,z,l,v] of sisi){const sx=v?.02:l,sz=v?l:.02;bx(x,.95,z,v?.06:l,.05,v?l:.06,'#A0703F');bx(x,.06,z,v?.06:l,.05,v?l:.06,'#A0703F');bx(x,.08,z,sx,.87,sz,'#DDE3E8',{alpha:.18,cast:false});
  if(!LITE)for(let q=-l/2+.15;q<l/2;q+=.3)bx(v?x:x+q,.08,v?z+q:z,.008,.87,.008,'#8A9098',NC);for(const y of [.36,.66])bx(x,y,z,v?.008:l,.008,v?l:.008,'#8A9098',NC)}
 // pintu umbaran (sisi selatan, deket jalan masuk)
 {const gx=9.75,gz=K.rz1;tiang(gx-.4,gz);bx(gx,.08,gz,.74,.04,.05,'#A0703F');bx(gx,.88,gz,.74,.04,.05,'#A0703F');bx(gx,.08,gz,.74,.8,.015,'#DDE3E8',{alpha:.18,cast:false});D(G.box,M.chain(M.T(gx,.48,gz),M.RZ(.85),M.S(1.0,.04,.04)),'#A0703F');bx(gx+.28,.46,gz+.04,.06,.06,.03,'#5B5B60')}
 // tempat makan & minum
 bx(11.55,0,-2.55,.62,.16,.24,'#7A4B22');if(pakan>0)bx(11.55,.16,-2.55,.54,.03,.16,'#E9C46A',NC);
 D(G.cyl16,M.chain(M.T(11.6,0,-3.95),M.S(.2,.06,.2)),'#C0392B');D(G.cyl16,M.chain(M.T(11.6,.06,-3.95),M.S(.13,.3,.13)),'#D0D6DC',{alpha:.85});
 // ayam jalan-jalan (berhenti, matok, jalan lagi)
 const n=Math.min(nAyam,LITE?3:6);for(let i=0;i<n;i++){const s0=t*.32+i*2.1,s2=f=>f-Math.sin(f*2*Math.PI)/(2*Math.PI),pos=f=>{const q=s2(f);return [cx+(rw/2-.35)*Math.sin(q*.9+i*1.7),cz+(rd/2-.3)*Math.sin(q*1.25+i*2.3)]};
  const a=pos(s0),b=pos(s0+.02),spd=1-Math.cos(s0*2*Math.PI),yw=Math.hypot(b[0]-a[0],b[1]-a[1])>1e-4?Math.atan2(b[0]-a[0],b[1]-a[1]):i;
  ayamGfx(a[0],.02,a[1],yw,t,i,false,spd<.35,i===0&&nAyam>=4)}}
function kandang(){const n=S.telurSiap||0,g=S.inv.gandum||0;
 panel('KANDANG',`<div class="say">🐔 ${S.ayam||0} ayam · 🌾 pakan <b>${S.pakan||0}</b>${S.ayam?' (cukup '+Math.floor((S.pakan||0)/S.ayam)*4+' jam)':''}<br><small>Tiap 4 jam ayam makan sendiri (1 ayam = 1 pakan) terus bertelur.${S.ayam?' Telur berikutnya jam <b>'+jamStr(telurLagi())+'</b>.':''} Lo cukup jaga stok pakannya.</small></div>
  <div class="row"><div class="ic">🥚</div><div class="tx">Telur siap ×${n}<small>jual 💰25 atau kasih ke Bu Roti</small></div><button id="bTelur" ${n?'':'disabled'}>Ambil</button></div>
  <div class="row"><div class="ic">🌾</div><div class="tx">Jadiin gandum pakan<small>1 gandum = 3 pakan · punya ${g} gandum</small></div><button id="bGP" ${g?'':'disabled'}>Olah</button></div>
  ${(S.ayam||0)?'':'<div class="small">Belum ada ayam. Beli di toko benih (Pak Benih).</div>'}`);
 $('bTelur').onclick=()=>{if(!S.telurSiap)return;addInv('telur',S.telurSiap);floatTxt('+'+S.telurSiap+' 🥚',P.x,1.4,P.z);sfx('pop');S.telurSiap=0;S.sarangT=[0,0,0,0];kandang()};
 $('bGP').onclick=()=>{if(!S.inv.gandum)return;S.inv.gandum--;if(!S.inv.gandum)delete S.inv.gandum;S.pakan=(S.pakan||0)+3;sfx('tanam');kandang()}}
// hati persahabatan tokoh kota
const TOKOH={tukangroti:{nm:'BU ROTI',fav:['gandum','telur'],bonus:'Roti jadi 💰15 buat lo.'},jagabenih:{nm:'PAK BENIH',fav:['wortel','labu','jagung'],bonus:'Benih diskon 10% buat lo.'},kakstudio:{nm:'KAK STUDIO',fav:'karya',bonus:'Bikin karya hemat 3 tenaga.'},
 'vilindo':{nm:'VILINDO',fav:['roti','donat','kuestro'],bonus:'Nih, uang jajan dari Wali Kota: 💰300.',uang:300},pres:{nm:'PRESIDENT',fav:'karya',bonus:'Lo warga kesayangan gue. Nih 💰500.',uang:500}};
const hatiOf=k=>(S.hati&&S.hati[k])||0;
function tambahHati(k,n,x,z){S.hati=S.hati||{};S.hatiB=S.hatiB||{};const before=hatiOf(k);S.hati[k]=Math.min(10,before+n);floatTxt('❤️+'+n,x,1.9,z);
 if(before<5&&S.hati[k]>=5&&!S.hatiB[k]){S.hatiB[k]=1;const T=TOKOH[k];if(T.uang){S.money+=T.uang;hud();coinFly(T.uang)}setTimeout(()=>say(['❤️ 5! Kita udah deket nih. '+T.bonus],T.nm),300)}}
function hatiNgobrol(k,x,z){S.hatiHari=S.hatiHari||{};if(S.hatiHari[k]===S.day)return;S.hatiHari[k]=S.day;tambahHati(k,1,x,z)}
function dekatTokoh(){for(const n of NPCS)if(TOKOH[n.u]&&near([n.x,n.z],1.8))return [n.u,n.x,n.z];if(PNPC.show&&S.tut>=99&&near([PNPC.x,PNPC.z],1.8))return ['pres',PNPC.x,PNPC.z];return null}
function kasihHadiah(k,item,x,z){S.giftHari=S.giftHari||{};if(S.giftHari[k]===S.day)return toast('Udah kasih hadiah hari ini. Besok lagi ya');const T=TOKOH[k];
 S.inv[item]--;if(!S.inv[item])delete S.inv[item];S.giftHari[k]=S.day;const suka=T.fav==='karya'?!!ITEM[item].karya:T.fav.includes(item);tambahHati(k,suka?3:2,x,z);sfx('pop');closePanel();
 say([suka?'Wah, ini kesukaan gue! Makasih banget!':'Makasih ya, perhatian banget lo.'],T.nm+' ❤️'+hatiOf(k))}
// juara pameran minggu lalu dapat hadiah otomatis
let JUARA=null;async function cekJuara(){try{const j=await api('mainJuara');if(!j.ok)return;JUARA=j;const i=(j.juara||[]).findIndex(e=>e.u===ME.u);
 if(i>=0&&S.juaraWk!==j.minggu){S.juaraWk=j.minggu;const h=[1000,600,300][i];S.money+=h;hud();coinFly(h);save();say(['🏆 Karya lo juara '+(i+1)+' Pameran minggu lalu! Hadiah 💰'+h+'.','Karya lo bakal diangkat jadi reel @viralindongid. Keren!'])}}catch(e){}}
// bantu siram lahan warga lain
function bantuSiram(){const [x,z]=target();const i=x*FD+z,T=x>=0&&x<FW&&z>=0&&z<FD?VISIT.tiles[i]:null;sfx('siram');
 if(!T||!T.til||T.wet||!T.c||T.c.ripe)return toast('Petak ini nggak perlu disiram');const tg=tglNyata();if(!S.bantu||S.bantu.tgl!==tg)S.bantu={tgl:tg,n:0};
 if(S.bantu.n>=20)return toast('Udah bantu 20 petak hari ini. Makasih!');T.wet=1;S.bantu.n++;S.money+=2;hud();burst(x+.5,.15,z+.5,['#5DADE2','#9FD8FF'],10,1,2,.05);floatTxt('💧 +💰2',x+.5,1,z+.5);misiEv('bantu');
 VISIT.q=(VISIT.q||[]).concat(i);clearTimeout(VISIT.tm);const V=VISIT;VISIT.tm=setTimeout(()=>{if(ME.tok&&V.q.length)api('mainBantu',{u:ME.u,tok:ME.tok,t:V.u,idx:V.q});V.q=[]},1500)}
function bantuBersih(k){const [x,z]=target();const i=x*FD+z,T=x>=0&&x<FW&&z>=0&&z<FD?VISIT.tiles[i]:null;const need={sabit:'weed',kapak:'stump',palu:'rock'}[k];
 if(!T||!T.t)return toast('Nggak ada yang perlu dibersihin di situ');if(T.t!==need)return toast(T.t=='weed'?'Pakai SABIT buat rumput':T.t=='rock'?'Pakai PALU buat batu':'Pakai KAPAK buat tunggul');
 const tg=tglNyata();if(!S.bantu||S.bantu.tgl!==tg)S.bantu={tgl:tg,n:0};if(S.bantu.n>=20)return toast('Udah bantu 20 kali hari ini. Makasih!');
 sfx(k);const tl=TOOLS.find(q=>q.k===k);tire(tl.cost);P.actT=performance.now()/1000+.35;const f=TOOLFX[k];if(f)burst(x+.5,.15,z+.5,f[0],f[1],f[2],f[3],f[4]);buzz(k==='sabit'?10:25);
 if(k!=='sabit'){SHAKE=.15;T.hp=(T.hp||(k==='kapak'?3:2))-lvAlat(k);if(T.hp>0)return}
 T.t='';T.hp=0;S.bantu.n++;S.money+=3;if(k==='kapak')addInv('kayu',1);if(k==='palu')addInv('batu',1);hud();floatTxt('🧹 +💰3',x+.5,1,z+.5);misiEv('bantu');
 VISIT.qb=(VISIT.qb||[]).concat(i);clearTimeout(VISIT.tb);const V=VISIT;VISIT.tb=setTimeout(()=>{if(ME.tok&&V.qb.length)api('mainBantu',{u:ME.u,tok:ME.tok,t:V.u,idx:V.qb,k:'bersih'});V.qb=[]},1500)}
// ---------- area rumah (pribadi) vs kota (online) ----------
let ZONA=null;const zonaNow=()=>INSIDE||P.x<16.4?'rumah':'kota';
function zonaStep(){const z=zonaNow();if(z===ZONA)return;ZONA=z;if(z==='kota')netT=99}
// pindah tempat: layar hitam penuh + loading, baru muncul di tempat baru
let PINDAH=false;
function pindah(fn,judul,sub,lama){if(PINDAH)return;PINDAH=true;UI.busy=true;const el=$('zoneFade');$('zT').textContent=judul||'';$('zS').textContent=sub||'';el.classList.toggle('lama',!!lama);
 sfx('buka');el.classList.add('on');setTimeout(()=>{try{fn()}catch(e){}hud();const b=$('zBar');b.classList.remove('go');void b.offsetWidth;b.classList.add('go')},330);
 setTimeout(()=>{el.classList.remove('on');UI.busy=false;PINDAH=false},lama?1700:750)}
function gerbangDraw(){const x=16.6;for(const z of [3.85,6.65])bx(x,0,z,.28,2.6,.28,'#8E5A3B');bx(x,2.6,5.25,.3,.2,3.1,'#8E5A3B');
 D(G.box,M.chain(M.T(x,2.25,5.25),M.S(.04,.4,2.3)),'#FFFFFF',{tex:sign('KELUAR KE KOTA','#E9C46A'),em:.4,cast:false});D(G.box,M.chain(M.T(x+.05,2.25,5.25),M.RY(Math.PI/2),M.S(2.3,.4,.04)),'#FFFFFF',{tex:sign('KELUAR KE KOTA','#E9C46A'),em:.4,cast:false});bx(17.6,0,5.25,2.2,.03,2.0,'#D4B483',NC)}
// rumah lo di kompleks = pintu ke lahan lo
function placeMe(){}
const myHouseInfo=()=>{if(!RMINE)return null;const [cl,n]=RMINE.split(':');return RCI(cl)>=0?rumahPos(cl,+n):null};
const myHouse=()=>myHouseInfo()||{x:GERBANGK[0],z:GERBANGK[1]-3.6,b:'',j:-1,gerbang:1};
let TOURING=false;
function pulang(){muatLapak(ME.u);VISIT=null;$('visitBar').classList.add('hide');INSIDE=false;P.x=15.0;P.z=5.25;P.yaw=-Math.PI/2;cam.tx=P.x;cam.tz=P.z+.4;cam.yaw=CAMM==='belakang'?Math.PI/2:-.18}
function portalStep(){if(UI.busy||PINDAH||INSIDE||TOURING||INTRO)return;if(zonaNow()==='rumah'&&P.x>15.55&&P.z>4.1&&P.z<6.4)pindah(keKota,'🌐 Keluar ke Kota',VISIT?'Balik ke depan rumah @'+VISIT.u:'Online · ketemu warga lain di sini',true)}
function keKota(){const h=VISIT&&VISIT.h?VISIT.h:myHouse();if(VISIT){VISIT=null;$('visitBar').classList.add('hide')}INSIDE=false;P.x=h.x;P.z=h.z+2.2;P.yaw=0;cam.tx=P.x;cam.tz=P.z;if(CAMM==='belakang')cam.yaw=Math.PI}

// ---------- interaksi antar warga ----------
const IAKSI=[['sapa','👋','Sapa','lambai'],['tos','✋','Tos','tos'],['tepuk','👏','Tepuk tangan','tepuk'],['peluk_req','🤗','Ajak peluk','peluk'],['joget_req','💃','Ajak joget','tari'],['pukul','👊','Pukul (bercanda)','tonjok'],['hadiah','🎁','Kasih hadiah','kasih'],['teman_req','❤️','Ajak temenan','dada']];
let TEMAN={};const AJAK=[];let ajakCD=0;const NAMA_AJAK={peluk:'peluk 🤗',joget:'joget bareng 💃',teman:'temenan ❤️'};
const gelar=h=>h>=10?'Sahabat Sejati':h>=6?'Sahabat':h>=3?'Teman':'Kenalan';
function gesMe(g,d,ex){P.ges=g;P.gesS=performance.now()/1000;P.gesT=P.gesS+(d||2);if(ex){P.ex=ex;P.exT=P.gesT}MY.g=g;MY.gAt=Date.now();netT=99}
async function loadTeman(){if(!ME.tok)return;try{const j=await api('mainTeman&u='+encodeURIComponent(ME.u));if(j.ok){TEMAN={};for(const t of j.teman)TEMAN[t.u]=t.hati}}catch(e){}}
function interaksi(r,npc){const isT=TEMAN[r.u]!==undefined;const L=IAKSI.filter(a=>!npc||['sapa','tos','tepuk','joget_req','pukul'].includes(a[0])).filter(a=>!(a[0]==='teman_req'&&isT));
 panel('@'+r.u,`<div class="small">${npc?'Warga kota (lagi jalan-jalan)':isT?'❤️ '+TEMAN[r.u]+' · '+gelar(TEMAN[r.u]):'Belum temenan'}</div><div class="igrid">${L.map(a=>`<button data-a="${a[0]}"><b>${a[1]}</b>${a[2]}</button>`).join('')}</div>${npc?'':`<div class="sosBar"><button id="bKadoO">🎁 Kasih kado</button><button id="bTamuO">📖 Buku tamu</button></div><button class="ghost" id="bBlok">🚫 Abaikan @${r.u}</button>`}`);if(!npc){$('bKadoO').onclick=()=>panelKado(r.u);$('bTamuO').onclick=()=>panelTamu(r.u)}
 $('pBody').querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{closePanel();lakukan(r,b.dataset.a,npc)});
 if(!npc)$('bBlok').onclick=()=>{S.blokir=S.blokir||[];if(!S.blokir.includes(r.u))S.blokir.push(r.u);closePanel();toast('@'+r.u+' diabaikan. Buka lagi di Menu → Teman')}}
function lakukan(r,a,npc){const A=IAKSI.find(x=>x[0]===a);const now=performance.now()/1000;if(now<ajakCD)return toast('Pelan-pelan, tunggu sebentar');ajakCD=now+2.5;
 P.yaw=Math.atan2(r.x-P.x,r.z-P.z);
 if(npc){const ga=a==='joget_req'?'tari':a==='peluk_req'?'peluk':A[3];gesMe(ga,ga==='tari'?5:1.8);r.wait=6;r.yaw=Math.atan2(P.x-r.x,P.z-r.z);
  if(a==='pukul'){setTimeout(()=>{r.g='kena';r.gS=performance.now()/1000;r.gT=r.gS+1.6;burst(r.x,1.5,r.z,['#FFD23F','#FFFFFF'],12,1,2.4,.06);sfx('kapak');buzz(40)},180);setTimeout(()=>say(['Aduh! Apaan sih, bercanda ya? 😂'],'@'+r.u),1300)}
  else{r.g=ga==='tonjok'?'kena':ga;r.gS=now;r.gT=now+(ga==='tari'?5:2);setTimeout(()=>say([a==='sapa'?'Halo juga!':a==='tos'?'Toss!':a==='tepuk'?'Makasih, makasih 😆':'Ayo joget!'],'@'+r.u),1200)}
  return}
 if(!ME.tok)return toast('Masuk pakai username IG buat interaksi sama warga');
 if(a==='hadiah')return pilihHadiah(r);
 if(a==='tip'){if(S.money<10)return toast('Uang lo kurang buat ngasih tip');S.money-=10;hud();sfx('koin');gesMe('kasih',1.5);floatTxt('🪙',r.x,2,r.z);kirimAksi(r.u,'tip',{n:10});toast('🪙 Tip 10 buat @'+r.u);save();return}
 if(a.endsWith('_req')){toast('Ajakan '+NAMA_AJAK[a.split('_')[0]]+' dikirim ke @'+r.u+', nunggu jawaban…');gesMe('lambai',1.5)}
 else{gesMe(A[3],2);if(a==='pukul')setTimeout(()=>{sfx('kapak');buzz(40);burst(r.x,1.5,r.z,['#FFD23F','#FFFFFF'],12,1,2.4,.06);r.g='kena';r.gt=Date.now()-SKEW},180)}
 kirimAksi(r.u,a)}
async function kirimAksi(t,a,x){const r=await api('mainAksi',Object.assign({u:ME.u,tok:ME.tok,t,a},x||{}));if(r&&r.hati!=null){const naik=r.hati>(TEMAN[t]||0);TEMAN[t]=r.hati;if(naik){toast('❤️ Hati lo sama @'+t+' jadi '+r.hati+' · '+gelar(r.hati));misiEv('akrab')}}}
function pilihHadiah(r){const ks=Object.keys(S.inv).filter(k=>ITEM[k]&&!k.endsWith('_b')&&S.inv[k]>0);
 panel('HADIAH BUAT @'+r.u,ks.length?ks.map(k=>`<div class="row"><div class="ic">${ITEM[k].ic}</div><div class="tx">${ITEM[k].nm} ×${S.inv[k]}</div><button data-k="${k}">Kasih 1</button></div>`).join(''):'<div class="small">Tas lo kosong.</div>');
 $('pBody').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(!S.inv[k])return;S.inv[k]--;if(!S.inv[k])delete S.inv[k];closePanel();gesMe('kasih',2);toast('🎁 '+ITEM[k].nm+' dikirim ke @'+r.u);save();kirimAksi(r.u,'hadiah',{item:k,n:1})})}
function terimaAksi(ev){if((S.blokir||[]).includes(ev.from))return;const o=OTH.get(ev.from),ox=o?o.x:P.x,oz=o?o.z:P.z;if(o&&ev.a!=='pukul')P.yaw=Math.atan2(ox-P.x,oz-P.z);
 if(ev.a==='sapa'){toast('👋 @'+ev.from+' nyapa lo');gesMe('lambai',1.6)}
 else if(ev.a==='tos'){toast('✋ @'+ev.from+' ngajak tos!');gesMe('tos',1.6)}
 else if(ev.a==='tepuk'){toast('👏 @'+ev.from+' tepuk tangan buat lo');gesMe('dada',1.8)}
 else if(ev.a==='pukul'){SHAKE=.45;buzz(80);sfx('kapak');burst(P.x,1.5,P.z,['#FFD23F','#FFFFFF'],14,1,2.6,.06);gesMe('kena',1.6,'kaget');
  const d=Math.hypot(P.x-ox,P.z-oz)||1,nx=P.x+(P.x-ox)/d*.7,nz=P.z+(P.z-oz)/d*.7;if(free(nx,nz)){P.x=nx;P.z=nz}toast('👊 @'+ev.from+' mukul lo! (bercanda)')}
 else if(ev.a==='tip'&&ev.n){S.money+=ev.n;hud();sfx('koin');floatTxt('🪙+'+ev.n,P.x,2.2,P.z);toast('🪙 @'+ev.from+' ngasih tip '+ev.n+' buat ngamen lo!');if(NG)NG.koin+=ev.n;save()}
 else if(ev.a==='hadiah'&&ITEM[ev.item]){addInv(ev.item,ev.n||1);save();sfx('pop');toast('🎁 @'+ev.from+' ngasih lo '+(ev.n||1)+' '+ITEM[ev.item].ic+' '+ITEM[ev.item].nm)}
 else if(ev.a.endsWith('_req')){if(Date.now()-SKEW-ev.ts<30000){AJAK.push(ev);tampilAjak()}}
 else if(ev.a.endsWith('_ok')){const k=ev.a.split('_')[0];toast('🎉 @'+ev.from+' nerima ajakan '+NAMA_AJAK[k]);if(o)P.yaw=Math.atan2(ox-P.x,oz-P.z);if(k==='peluk')gesMe('peluk',2.5);if(k==='joget')gesMe('tari',6);if(k==='teman'){gesMe('hore',2);TEMAN[ev.from]=TEMAN[ev.from]||1;misiEv('teman')}}
 else if(ev.a==='tolak')toast('🙅 @'+ev.from+' nolak ajakan '+(NAMA_AJAK[ev.apa]||'lo'))}
function tampilAjak(){if(UI.busy||!AJAK.length)return;const ev=AJAK.shift();const k=ev.a.split('_')[0];
 panel('AJAKAN',`<div class="say"><b>@${ev.from}</b> ngajak lo <b>${NAMA_AJAK[k]}</b>!</div><button class="pri" id="bTerima">Terima</button><button class="ghost" id="bTolak">Tolak</button>`,()=>kirimAksi(ev.from,'tolak',{apa:k}));
 $('bTerima').onclick=()=>{closePanel();kirimAksi(ev.from,k+'_ok');const o=OTH.get(ev.from);if(o)P.yaw=Math.atan2(o.x-P.x,o.z-P.z);if(k==='peluk')gesMe('peluk',2.5);if(k==='joget')gesMe('tari',6);if(k==='teman'){gesMe('hore',2);TEMAN[ev.from]=TEMAN[ev.from]||1;toast('❤️ Sekarang lo temenan sama @'+ev.from);misiEv('teman')}};
 $('bTolak').onclick=()=>{closePanel();kirimAksi(ev.from,'tolak',{apa:k})}}
async function panelTeman(){panel('TEMAN','<div class="small">Memuat…</div>');await loadTeman();const T=Object.entries(TEMAN).sort((a,b)=>b[1]-a[1]);
 const rows=T.map(([u,h])=>`<div class="row"><div class="ic">${OTH.has(u)?'🟢':'⚪'}</div><div class="tx">@${u}<small>❤️ ${h} · ${gelar(h)}${OTH.has(u)?' · lagi di kota':''}</small></div></div>`).join('')||'<div class="small">Belum ada teman. Ketemu warga di kota, deketin, pencet AKSI → ❤️ Ajak temenan.</div>';
 const bl=(S.blokir||[]).map(u=>`<div class="row"><div class="ic">🚫</div><div class="tx">@${u}</div><button data-b="${u}">Buka</button></div>`).join('');
 panel('TEMAN',`<div class="small">Hati naik tiap hari kalau saling sapa, tos, tepuk, peluk, joget, atau kasih hadiah. Kenalan → Teman (❤️3) → Sahabat (❤️6) → Sahabat Sejati (❤️10).</div>`+rows+(bl?'<b>Diabaikan</b>'+bl:''));
 $('pBody').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{S.blokir=(S.blokir||[]).filter(x=>x!==b.dataset.b);panelTeman()})}
// ---------- tombol pintar: alat kepilih sendiri ----------
let GOAL=null;
const TIX=k=>TOOLS.findIndex(t=>t.k===k);
function pakaiAlat(k){S.sel=null;S.tool=TIX(k);usePakai()}
function benihCocok(){const m=tgl(S.day).m;if(S.sel&&S.inv[S.sel+'_b']&&MUSIMC[S.sel].includes(m))return S.sel;let b=null,n=0;for(const k in CROP)if(S.inv[k+'_b']>n&&MUSIMC[k].includes(m)){b=k;n=S.inv[k+'_b']}return b}
function pintar(){if(!S)return null;if(festTampil&&S.seni!=='musik')return {ic:'✨',nm:'Pamer karya',k:'aksi',run:aksiTampil};if(NG)return {ic:'🎵',nm:'Petik',k:'aksi',run:petik};if(LUKIS)return {ic:'🖌️',nm:'Sapu kuas',k:'aksi',run:sapuKuas};if(festAktif()&&dekatPanggung()){if(FEST.now&&FEST.now.u!==ME.u)return {ic:'👏',nm:'Tepuk @'+FEST.now.u,k:'aksi',run:tepukFest};if(!festSaya&&!(FEST.antri||[]).includes(ME.u))return {ic:'🎤',nm:'Daftar tampil',k:'aksi',run:panelFest};return {ic:'🎤',nm:'Info festival',k:'aksi',run:panelFest}}if(BIDIK)return {ic:'📸',nm:'Jepret',k:'aksi',run:jepret};{const pi=pesananDekat();if(pi!=null){const o=pemesan(S.pesan.L[pi]);return {ic:'📜',nm:'Kasih pesanan '+o[0],k:'aksi',run:()=>kirimPesanan(pi)}}}if(FISH)return {ic:'🎣',nm:FISH.ph==='gigit'?'TARIK!':FISH.ph==='lempar'?'Lempar…':'Nunggu…',k:'aksi',run:tarikPancing};if(!festAktif()&&depanPanggung()&&!OPENSTAGE&&S.tut>=99)return {ic:'🎤',nm:'Tampil di panggung',k:'aksi',run:tampilTerbuka};{const kc=kucingDekat();if(kc)return {ic:'🐱',nm:'Elus '+kc.nm,k:'aksi',run:()=>elusKucing(kc)}}if(petDekat())return {ic:S.pet.j==='anjing'?'🐶':'🐱',nm:'Elus '+S.pet.nm,k:'aksi',run:elusPet};if(dekatDanau())return S.pancing?{ic:'🎣',nm:'Mancing',k:'aksi',run:lemparPancing}:{ic:'🎣',nm:'Butuh pancing',k:'aksi',run:()=>toast('🎣 Beli pancing di Toko Benih (Pak Benih) dulu ya')};{const pd=pedagangDekat();if(pd)return {ic:'🛒',nm:'Pedagang keliling',k:'aksi',run:panelPedagang}}if(dekatMancur()&&bisaLempar()&&S.tut>=99)return {ic:'🪙',nm:'Lempar koin harapan',k:'aksi',run:lemparKoin};const h=aksiHint();
 if(!INSIDE&&h.startsWith('✋ Ambil'))return {ic:'✋',nm:h.slice(2),k:'aksi',run:useAksi};
 {const sk=pintarSeniKota(1);if(sk)return sk}
 if(zonaNow()==='kota'&&!INSIDE&&!(TOKO==='band'&&bandDeket())){for(const r of OTH.values())if(near([r.x,r.z],1.7))return {ic:'👋',nm:'Sapa @'+r.u,k:'orang',r,npc:false};for(const w of JALAN)if(near([w.x,w.z],1.5))return {ic:'👋',nm:'Sapa @'+w.u,k:'orang',r:w,npc:true}}
 if(h){const i=h.indexOf(' ');return {ic:h.slice(0,i),nm:h.slice(i+1),k:'aksi',run:useAksi}}
 {const sk=pintarSeniKota();if(sk)return sk}
 if(bisaNgamen())return {ic:'🎸',nm:'Ngamen',k:'aksi',run:mulaiNgamen};
 if(bisaFoto()&&zonaNow()==='kota')return {ic:'📷',nm:'Kamera',k:'aksi',run:mulaiBidik};
 if(INSIDE||zonaNow()!=='rumah')return null;
 const [x,z]=target(),T=ti(x,z);if(!T)return null;
 {const hk=hartaHari();if(hk&&!VISIT&&hk[0]===x&&hk[1]===z)return {ic:'💎',nm:'Gali harta!',k:'aksi',run:galiHarta}}
 if(VISIT){const V=VISIT.tiles[x*FD+z];if(!V)return null;if(V.t==='weed')return {ic:'🌾',nm:'Bantu babat',k:'alat',run:()=>bantuBersih('sabit')};if(V.t==='rock')return {ic:'🔨',nm:'Bantu pecahin',k:'alat',run:()=>bantuBersih('palu')};if(V.t==='stump')return {ic:'🪓',nm:'Bantu tebang',k:'alat',run:()=>bantuBersih('kapak')};return V.c&&!V.wet&&!V.c.ripe?{ic:'💧',nm:'Bantu siram',k:'alat',run:bantuSiram}:null}
 {const pm=pintarMode(T);if(pm)return pm}
 if(T.t==='weed')return {ic:'🌾',nm:'Babat',k:'alat',run:()=>pakaiAlat('sabit')};
 if(T.t==='rock')return {ic:'🔨',nm:'Pecahin',k:'alat',run:()=>pakaiAlat('palu')};
 if(T.t==='stump')return {ic:'🪓',nm:'Tebang',k:'alat',run:()=>pakaiAlat('kapak')};
 if(T.c&&!T.wet)return {ic:'💧',nm:'Siram',k:'alat',al:'siram',run:()=>pakaiAlat('siram')};
 if(T.c)return {ic:'🌿',nm:'Lagi tumbuh',k:'diam'};
 if(T.til){const b=benihCocok();if(b)return {ic:CROP[b].ic,nm:'Tanam '+CROP[b].nm,k:'alat',al:'tanam',b,run:()=>{S.sel=b;usePakai()}};if(!T.wet)return {ic:'💧',nm:'Siram',k:'alat',al:'siram',run:()=>pakaiAlat('siram')};const ada=Object.keys(CROP).some(k=>S.inv[k+'_b']>0);return ada?{ic:'🌱',nm:'Benih lo bukan musimnya',k:'aksi',run:panelBenih}:{ic:'🛒',nm:'Benih habis',k:'aksi',run:()=>toast('🛒 Benih habis. Beli di Toko Benih di kota (🧭 Pergi → Ke Kota)')}}
 return {ic:'⛏️',nm:'Gemburin',k:'alat',al:'cangkul',run:()=>pakaiAlat('cangkul')}}
function seedList(){const m=tgl(S.day).m;return Object.keys(CROP).filter(k=>S.inv[k+'_b']>0&&MUSIMC[k].includes(m))}
function rodaAlat(){const [x,z]=target(),T=ti(x,z);const L=[];
 L.push(T&&T.til&&!T.c?{ic:'↩️',nm:'Ratain',fn:()=>pakaiAlat('cangkul')}:{ic:'⛏️',nm:'Gemburin',fn:()=>pakaiAlat('cangkul')});
 L.push({ic:'💧',nm:'Siram',fn:()=>pakaiAlat('siram')},{ic:'🌾',nm:'Babat',fn:()=>pakaiAlat('sabit')},{ic:'🪓',nm:'Tebang',fn:()=>pakaiAlat('kapak')},{ic:'🔨',nm:'Pecahin',fn:()=>pakaiAlat('palu')});
 for(const k of seedList())L.push({ic:CROP[k].ic,nm:CROP[k].nm+' ×'+S.inv[k+'_b'],fn:()=>{S.sel=k;usePakai()}});return L}
function rodaBenih(){return seedList().map(k=>({ic:CROP[k].ic,nm:CROP[k].nm+' ×'+S.inv[k+'_b'],fn:()=>{S.sel=k;toast(CROP[k].ic+' Benih '+CROP[k].nm+' dipilih')}}))}
function bisaAlat(){return S&&!INSIDE&&!VISIT&&zonaNow()==='rumah'&&!UI.busy}
function jalanin(c,tahan){if(!c)return;if(c.k==='orang'){if(!tahan)lakukan(c.r,'sapa',c.npc);return}if(c.run)c.run()}
// ---------- roda pilihan (tahan → geser → lepas) ----------
const RODA={el:null,it:[],sel:-1,sticky:false};
function rodaBuka(items,ax,ay,sticky){rodaTutup();const W=innerWidth,H=innerHeight,R=Math.min(96,W*.24);const cx=Math.max(R+40,Math.min(W-R-40,ax-90)),cy=Math.max(R+80,Math.min(H-R-80,ay-190));
 const el=document.createElement('div');el.id='roda';RODA.cx=cx;RODA.cy=cy;el.innerHTML=`<div class="rpus" style="left:${cx}px;top:${cy}px">✕<small>Batal</small></div>`+items.map((it,i)=>{const a=-Math.PI/2+i*2*Math.PI/items.length;it.x=cx+Math.cos(a)*R;it.y=cy+Math.sin(a)*R;return `<div class="rit" data-i="${i}" style="left:${it.x}px;top:${it.y}px"><b>${it.ic}</b>${it.nm}</div>`}).join('');
 document.body.appendChild(el);RODA.el=el;RODA.it=items;RODA.sel=-1;RODA.sticky=!!sticky;
 el.addEventListener('pointerdown',e=>{const d=e.target.closest('.rit');if(d){const it=items[+d.dataset.i];rodaTutup();it.fn()}else if(RODA.sticky||e.target.closest('.rpus'))rodaTutup()})}
function rodaGeser(x,y){if(!RODA.el)return;let b=-1,bd=52;RODA.it.forEach((it,i)=>{const d=Math.hypot(x-it.x,y-it.y);if(d<bd){bd=d;b=i}});if(b<0&&Math.hypot(x-RODA.cx,y-RODA.cy)<36)b=-2;if(b!==RODA.sel){RODA.sel=b;RODA.el.querySelectorAll('.rit').forEach((d,i)=>d.classList.toggle('on',i===b));RODA.el.querySelector('.rpus').classList.toggle('on',b===-2);if(b!==-1)buzz(8)}}
function rodaLepas(){if(!RODA.el)return;if(RODA.sel===-2)return rodaTutup();if(RODA.sel>=0){const it=RODA.it[RODA.sel];rodaTutup();it.fn()}else{RODA.sticky=true;RODA.el.classList.add('sticky')}}
function rodaTutup(){if(RODA.el)RODA.el.remove();RODA.el=null;RODA.sel=-1}
function rodaOrang(r,npc){const isT=TEMAN[r.u]!==undefined;const L=[['pukul','👊','Pukul'],['tos','✋','Tos'],['tepuk','👏','Tepuk'],['joget_req','💃','Joget'],...(npc?[]:[['peluk_req','🤗','Peluk'],['hadiah','🎁','Hadiah'],...(isT?[]:[['teman_req','❤️','Temenan']]),['lain','⋯','Lainnya']])];
 if(!npc&&r.g==='gitar'&&Date.now()-SKEW-(r.gt||0)<5000)L.unshift(['tip','🪙','Tip 10']);return L.map(([a,ic,nm])=>({ic,nm,fn:()=>a==='lain'?interaksi(r,npc):lakukan(r,a,npc)}))}
const GAYA=[['👋','Lambai','lambai'],['😂','Ketawa','ketawa'],['👏','Tepuk','tepuk'],['💃','Joget','tari'],['❤️','Sayang','dada'],['🤔','Bingung','bingung'],['🙌','Hore','hore'],['🔥','Semangat','semangat']];
function gaya(i){const g=GAYA[i];gesMe(g[2],g[2]==='tari'?5:2.2);sfx('pop');if(inKota())misiEv('emote')}
function rodaGaya(){return GAYA.map((g,i)=>({ic:g[0],nm:g[1],fn:()=>gaya(i)}))}
// tombol bulet utama: ketuk = jalanin, tahan = roda (orang / alat & benih)
{const b=$('bAksi');let id=null,tm=0,rep=0,c0=null,dn=0,tunda=0;
 const stop=()=>{clearTimeout(tm);clearInterval(rep);tm=rep=0};
 b.addEventListener('pointerdown',e=>{e.preventDefault();audioOn();if(UI.dlg){dlgNext();return}if(UI.busy||!S)return;id=e.pointerId;b.setPointerCapture(id);dn=performance.now();c0=pintar();GOAL=null;
  if(c0&&c0.k==='orang'){tm=setTimeout(()=>{tm=0;const bb=b.getBoundingClientRect();rodaBuka(rodaOrang(c0.r,c0.npc),bb.left+bb.width/2,bb.top+bb.height/2)},280);return}
  if(c0&&c0.al&&bisaAlat()){tunda=1;tm=setTimeout(()=>{tm=0;mulaiCas(c0)},280);return}
  jalanin(c0)});
 b.addEventListener('pointermove',e=>{if(e.pointerId===id)rodaGeser(e.clientX,e.clientY)});
 const up=e=>{if(e.pointerId!==id)return;id=null;const wasT=!!tm;stop();if(c0&&c0.k==='orang'){if(RODA.el)rodaLepas();else if(wasT)lakukan(c0.r,'sapa',c0.npc)}else if(tunda){tunda=0;if(wasT)jalanin(c0);else lepasCas()}else if(RODA.el)rodaLepas()};
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)}
// tombol Gaya: ketuk = lambai, tahan = roda gaya
$('bLompat').addEventListener('pointerdown',e=>{e.preventDefault();lompat()});
{const b=$('bEmo');let id=null,tm=0;
 b.addEventListener('pointerdown',e=>{e.preventDefault();if(!S||UI.busy)return;id=e.pointerId;b.setPointerCapture(id);tm=setTimeout(()=>{tm=0;const bb=b.getBoundingClientRect();rodaBuka(rodaGaya(),bb.left+bb.width/2,bb.top+bb.height/2)},260)});
 b.addEventListener('pointermove',e=>{if(e.pointerId===id)rodaGeser(e.clientX,e.clientY)});
 const up=e=>{if(e.pointerId!==id)return;id=null;if(tm){clearTimeout(tm);tm=0;gaya(0)}else rodaLepas()};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)}
// ketuk layar buat jalan (kamera Dekat & Lebar)
function keTanah(sx,sy){const a=project([0,0,0]),bx=project([1,0,0]),bz=project([0,0,1]);const m00=bx[0]-a[0],m10=bx[1]-a[1],m01=bz[0]-a[0],m11=bz[1]-a[1],d=m00*m11-m01*m10;if(Math.abs(d)<1e-6)return null;const u=sx-a[0],v=sy-a[1];return [(u*m11-m01*v)/d,(m00*v-m10*u)/d]}
function ketukLayar(sx,sy){if(!S||UI.busy||camBelakang()||RODA.el)return;const g=keTanah(sx,sy);if(!g)return;const [gx,gz]=g;const dk=(p,r)=>Math.hypot(gx-p[0],gz-p[1])<(r||1);
 if(zonaNow()==='kota'&&!INSIDE){for(const r of OTH.values())if(dk([r.x,r.z],1.1)){GOAL={x:r.x,z:r.z,r:1.4,fx:r.x,fz:r.z,then:()=>{const bb=$('bAksi').getBoundingClientRect();rodaBuka(rodaOrang(r,false),bb.left+bb.width/2,bb.top+bb.height/2,true)}};return}
  for(const w of JALAN)if(dk([w.x,w.z],1.1)){w.wait=8;GOAL={x:w.x,z:w.z,r:1.3,fx:w.x,fz:w.z,then:()=>{const bb=$('bAksi').getBoundingClientRect();rodaBuka(rodaOrang(w,true),bb.left+bb.width/2,bb.top+bb.height/2,true)}};return}}
 if(TOKO){const R=TROOM[TOKO],L=[tPintu(R),tMeja(R),...(TOKO==='studio'?SPOT.map(q=>[R.x+q[2],R.z+q[3]]):[])];for(const q of L)if(dk(q,1)){GOAL={x:q[0],z:q[1]+(q===L[0]?0:.9),r:.4,fx:q[0],fz:q[1],then:()=>{const c=pintar();if(c&&c.k==='aksi')c.run()}};return}GOAL={x:gx,z:gz,r:.25};return}
 const titik=[];if(!INSIDE){titik.push(DOOR,SHOP.benih.door,SHOP.roti.door,SHOP.studio.door,[PAPAN.proyek[0],PAPAN.proyek[1]+.8],[PAPAN.pameran[0],PAPAN.pameran[1]+.8],[PAPAN.pasar[0],PAPAN.pasar[1]+.8],[PAPAN.kota[0],PAPAN.kota[1]+.8],[TUGU[0],TUGU[1]-.9],BOXP,[LAPAK[0],LAPAK[1]+.75]);for(const n of NPCS)titik.push([n.x,n.z]);if(PNPC.show)titik.push([PNPC.x,PNPC.z]);titik.push([GERBANGK[0],GERBANGK[1]-.4],HALTEK);for(let q=0;q<RCL.length;q++){titik.push(halteCl(q));const [gx,gz]=gerbangCl(q);titik.push([gx,DSD(q)==='S'?gz+1.6:gz-1.6])}{const ci=distrikDi(P.x,P.z);if(ci>=0){for(let r=0;r<RBAR;r++)for(let c=0;c<RKOL;c++){const n=r*RKOL+c;if(n>=RMAX)break;const h=rumahPos(RCL[ci][0],n);if(Math.abs(h.x-P.x)<14&&Math.abs(h.z-P.z)<14)titik.push([h.x,h.z+1.7])}}}}else titik.push(BED,RDOOR,TVP);
 if(!INSIDE)for(const f of S.fg)if(!f.got&&(f.x<16.4)===(zonaNow()==='rumah')&&dk([f.x,f.z],.9)){GOAL={x:f.x,z:f.z,r:.5};return}
 for(const q of titik)if(dk(q,.9)){GOAL={x:q[0],z:q[1],r:1.05,fx:q[0],fz:q[1],then:()=>{const c=pintar();if(c&&c.k==='aksi')c.run()}};return}
 if(zonaNow()==='rumah'&&!INSIDE){const tx=Math.floor(gx),tz=Math.floor(gz),T=ti(tx,tz);if(T&&(T.t||T.c||T.til)){const cx=tx+.5,cz=tz+.5;let ax=P.x-cx,az=P.z-cz,ad=Math.hypot(ax,az)||1;GOAL={x:cx+ax/ad*.95,z:cz+az/ad*.95,r:.3,fx:cx,fz:cz,then:()=>{const c=pintar();if(c&&(c.k==='alat'||c.k==='aksi'))c.run()}};return}}
 GOAL={x:gx,z:gz,r:.25}}
{const pts=new Map();let d2=0,ds0=0;const gl=$('gl');
 gl.addEventListener('pointerdown',e=>{if(!OVR)return;try{gl.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===2){const [a,b]=[...pts.values()];d2=Math.hypot(a[0]-b[0],a[1]-b[1]);ds0=cam.dist}});
 gl.addEventListener('pointermove',e=>{if(!OVR||!pts.has(e.pointerId))return;const p0=pts.get(e.pointerId),dx=e.clientX-p0[0],dy=e.clientY-p0[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size>=2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d2>0&&d>0)cam.dist=Math.max(22,Math.min(140,ds0*d2/d));return}
  const k=cam.dist*1.05/innerHeight,cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw);INTRO.k=14;INTRO.x=Math.max(-12,Math.min(170,INTRO.x-(dx*cy+dy*sy)*k));INTRO.z=Math.max(-18,Math.min(95,INTRO.z-(-dx*sy+dy*cy)*k*1.25))});
 const lepas=e=>{pts.delete(e.pointerId);if(pts.size<2)d2=0};gl.addEventListener('pointerup',lepas);gl.addEventListener('pointercancel',lepas);
 gl.addEventListener('wheel',e=>{if(!OVR)return;e.preventDefault();cam.dist=Math.max(22,Math.min(140,cam.dist*(1+e.deltaY*.0012)))},{passive:false})}
// label tempat pas liat seluruh kota
let OVRL=[];function ovrLabel(on){let box=$('ovrLbl');if(!box){box=document.createElement('div');box.id='ovrLbl';document.body.appendChild(box)}box.innerHTML='';OVRL=[];if(!on)return;
 const L=[['🌱',VISIT?'Lahan @'+VISIT.u:'Lahan lo',[8,5]],['⛲','Alun-alun',PLAZA],['🎤','Panggung Festival',[PANGGUNG.x,PANGGUNG.z]],['🎨','Studio',SHOP.studio.door],['🌱','Toko Benih',SHOP.benih.door],['🎸','Studio Band',STBDOOR],['🥐','Toko Roti',SHOP.roti.door],['🎣','Danau Kota',[DANAU[0],DANAU[1]]],['🌳','Taman Kota',[TAMAN.cx,TAMAN.cz]],['🏘️','Jalan ke Kompleks',GERBANGK],['🚌','Halte Bus',HALTEK]];
 for(const r of RCL){try{const p=rumahPos(r[0],0);L.push([r[3],'Kompleks '+r[1][0]+r[1].slice(1).toLowerCase(),[p.x,p.z-2]])}catch(e){}}
 const mh=myHouseInfo();if(mh)L.push(['⭐','Rumah lo',[mh.x,mh.z]]);
 for(const [ic,nm,p] of L){const el=document.createElement('div');el.className='oLbl'+(ic==='⭐'?' me':'');el.textContent=ic+' '+nm;box.appendChild(el);OVRL.push([el,p])}}
function ovrStep(){if(!OVR||!OVRL.length)return;for(const [el,p] of OVRL){const q=project([p[0],1.8,p[1]]);const ok=q[0]>-60&&q[0]<innerWidth+60&&q[1]>30&&q[1]<innerHeight-120;el.style.display=ok?'':'none';if(ok)el.style.transform=`translate(${q[0]|0}px,${q[1]|0}px) translate(-50%,-100%)`}}
{let d0=null;$('gl').addEventListener('pointerdown',e=>{if(OVR){d0=null;return}d0=[e.clientX,e.clientY,performance.now()]});$('gl').addEventListener('pointerup',e=>{if(d0&&Math.hypot(e.clientX-d0[0],e.clientY-d0[1])<14&&performance.now()-d0[2]<450)ketukLayar(e.clientX,e.clientY);d0=null})}
// ---------- petunjuk tombol AKSI (biar jelas mau ngapain) ----------
function aksiHint(){if(!S||UI.busy)return '';const nr=(p,r)=>near(p,r);
 if(TOKO)return hintToko();
 if(!INSIDE){const f=fgDeket(1.3);if(f)return '✋ Ambil '+ITEM[f.k].nm.toLowerCase()}
 if(INSIDE&&VISIT){if(Math.hypot(P.x-BED[0],P.z-BED[1])<2)return '🛏️ Kasur @'+VISIT.u;if(nr(RDOOR,1))return '🌱 Ke lahan';if(Math.hypot(P.x+29.6,P.z+.4)<1.4)return '📖 Buku tamu';if(Math.hypot(P.x+26.45,P.z+.7)<1.5)return '🖼️ Liat rak karya';return ''}
 if(INSIDE){if(Math.hypot(P.x-BED[0],P.z-BED[1])<2)return '😴 Tidur';if(nr(RDOOR,1))return '🌱 Ke lahan';if(Math.hypot(P.x+26.45,P.z+.7)<1.5)return '🖼️ Rak pajang';if(Math.hypot(P.x+33.5,P.z-1.7)<1.4)return '🪞 Ganti tampilan';if(nr(TVP,1.6))return '📺 Ramalan cuaca';if(Math.hypot(P.x+29.6,P.z+.4)<1.4)return '🏠 Renovasi';return ''}
 if(!INSIDE&&zonaNow()==='rumah'&&nr([LAPAK[0],LAPAK[1]+.75],1.2))return VISIT?'🛍️ Lapak @'+VISIT.u:'🛍️ Lapak lo';
 if(VISIT&&P.x<16.4)return nr(DOOR,1.3)?'🏠 Masuk rumah @'+VISIT.u:VISIT.kandang&&nr([KANDANG[0],KANDANG[1]+1.5],1.6)?'🐔 Kandang @'+VISIT.u:'';
 if(zonaNow()==='kota'){for(const r of OTH.values())if(nr([r.x,r.z],1.7))return '🤝 @'+r.u;for(const w of JALAN)if(nr([w.x,w.z],1.5))return '🤝 @'+w.u}
 if(PNPC.show&&nr([PNPC.x,PNPC.z],1.6))return '💬 President';if(!VISIT&&(nr([ORDERP[0],ORDERP[1]+.6],1.4)||nr([ORDERP[0]+1.4,ORDERP[1]+.7],1.2)))return orderHari().L.some(o=>!o.ok)?'💬 Ngobrol sama pembeli':'📋 Pembeli';if(nr(DOOR,1.3))return '🏠 Masuk rumah';
 if(nr(SHOP.benih.door,1.4))return '🚪 Masuk toko benih';if(nr(SHOP.roti.door,1.4))return '🚪 Masuk toko roti';if(nr(SHOP.studio.door,1.4))return '🚪 Masuk studio';if(nr(STBDOOR,1.5))return '🎸 Masuk Studio Band';if(nr(MENARADOOR,1.6))return '📡 Menara Siaran';if(nr([LOMBAP[0],LOMBAP[1]+.7],1.3))return '🏆 Lomba lahan';
 if(nr([PAPAN.proyek[0],PAPAN.proyek[1]+.8],1.3))return '🏗️ Proyek';if(nr([PAPAN.pameran[0],PAPAN.pameran[1]+.8],1.3))return '🖼️ Pameran';if(nr([PAPAN.pasar[0],PAPAN.pasar[1]+.8],1.3))return '🛍️ Pasar';if(nr([PAPAN.kota[0],PAPAN.kota[1]+.8],1.3))return '📰 Papan kota';if(nr([TUGU[0],TUGU[1]-.9],1.3))return '💛 Tugu donatur';
 for(const n of NPCS)if(!(n.vil&&vilTemani())&&nr([n.x,n.z],1.5))return '💬 '+(TOKOH[n.u]?TOKOH[n.u].nm.toLowerCase().replace(/^\w/,c=>c.toUpperCase()):n.nm);
 if(zonaNow()==='kota'&&!TOKO&&!INSIDE){if(nr([GERBANGK[0],GERBANGK[1]-.4],1.6))return '🏘️ Kompleks warga';if(halteDekat())return '🚌 Naik bus';if(gerbangDekat()>=0)return '📋 Daftar rumah';const h=rumahDekat(1.2);if(h){const u=houseOf(h);return u===ME.u?'🏡 Ke lahan lo':u?'🚪 @'+u:'🏷️ Rumah kosong'}}
 if(S.kandang&&nr([KANDANG[0],KANDANG[1]+1.5],1.3))return '🚪 Masuk kandang';if(nr(BOXP,1.6))return '📦 Kotak jual';
 if(zonaNow()==='rumah'){const [x,z]=target();const T=ti(x,z);if(T&&T.c&&T.c.ripe)return '🧺 Panen'}
 return ''}
let hintT=0;function hintStep(dt){hintT+=dt;if(hintT<.15)return;hintT=0;if(S){const bd=document.body.classList;bd.toggle('baru',S.tut<99);bd.toggle('pandu',S.tut>=99&&!!panduKini());bd.toggle('dikota',zonaNow()==='kota'&&!TOKO&&!INSIDE)}const c=UI.dlg?{ic:'▶',nm:'Lanjut',k:'aksi'}:pintar();const ic=c?c.ic:'✋',nm=c?c.nm:'';if($('aIc').textContent!==ic)$('aIc').textContent=ic;if($('aNm').textContent!==nm)$('aNm').textContent=nm;const on=!!c&&c.k!=='diam';$('bAksi').classList.toggle('on',on);$('bAksi').classList.toggle('mati',!c||c.k==='diam');const sl=bisaAlat()?seedList():[];const bb=$('bBenih');const [tx0,tz0]=target(),T0=ti(tx0,tz0),bnOn=S.tut>=99&&!!T0&&T0.til&&!T0.c&&Object.keys(CROP).some(k=>S.inv[k+'_b']>0);bb.classList.toggle('hide',!bnOn);if(bnOn){const k=benihCocok();const t=(k?CROP[k].ic:'🌱');if($('bnIc').textContent!==t)$('bnIc').textContent=t}}
$('bBenih').onclick=()=>{if(!bisaAlat())return;panelBenih()};
// ---------- menu (semua tombol lain ngumpul di sini) ----------
function menu(){const cn=typeof chatBaru!=='undefined'&&chatBaru?` <i class="mBadge">${chatBaru>9?'9+':chatBaru}</i>`:'';panel('MENU',`<div class="mgrid warna utama">
 <button data-m="misi"><b>🎯</b>Misi</button><button data-m="koleksi"><b>📖</b>Koleksi</button><button data-m="pesan"><b>📜</b>Pesanan warga${S.pesan&&S.pesan.d===tglNyata()&&S.pesan.L.every(x=>x.ok)?"":` <i class="mBadge">${(S.pesan&&S.pesan.d===tglNyata()?S.pesan.L.filter(x=>!x.ok).length:3)}</i>`}</button><button data-m="peta"><b>🗺️</b>Peta</button><button data-m="chat"><b>💬</b>Chat${cn}</button><button data-m="profil"><b>👤</b>Profil</button></div>
 <div class="mJudul">Lainnya</div><div class="mLain"><button data-m="teman"><b>👥</b>Teman</button><button data-m="harian"><b>🎁</b>Hadiah harian</button><button data-m="lomba"><b>🏆</b>Lomba lahan</button><button data-m="cara"><b>❓</b>Cara main</button><button data-m="donasi"><b>✨</b>Dukung kota</button><button data-m="papan"><b>📰</b>Berita</button><button data-m="lapak"><b>🛍️</b>Lapak</button><button data-m="kode"><b>🎟️</b>Kode IG</button><button data-m="emo"><b>😊</b>Gaya</button><button data-m="suara"><b>${MUTE?'🔇':'🔊'}</b>Suara</button><button data-m="lite"><b>⚡</b>Ringan ${LITE?'✓':''}</button><button data-m="akun"><b>🔑</b>Akun</button><button data-m="pasang"><b>📲</b>Pasang</button><button data-m="bug"><b>🐞</b>Lapor bug</button></div>`);
 $('pBody').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const m=b.dataset.m;closePanel();
  if(m==='lomba')panelLomba();else if(m==='profil')profil();else if(m==='misi')panelMisi();else if(m==='chat')bukaChat();else if(m==='papan')papanKota();else if(m==='donasi')papanKota('donasi');else if(m==='lapak')lapakLahan();else if(m==='teman')panelTeman();else if(m==='peta')peta();else if(m==='tas')openTas();
  else if(m==='cam'){const L=['dekat','lebar','belakang'];setCam(L[(L.indexOf(CAMM)+1)%3]);menu()}else if(m==='suara'){audioOn();setMute(!MUTE);menu()}else if(m==='lite'){setLite(!LITE);menu()}else if(m==='cara')caraMain();else if(m==='akun')panelAkun();else if(m==='pasang')pasangHP();else if(m==='harian'){if((S.login||{}).ambil===tglNyata())toast('🎁 Hadiah hari ini udah diambil. Balik besok!');else cekHarian()}else if(m==='bug')laporBug();else if(m==='kode')panelKode();else if(m==='pesan')panelPesanan();else if(m==='koleksi')panelKoleksi();else if(m==='emo')setTimeout(()=>rodaBuka(rodaGaya(),innerWidth/2,innerHeight*.6,true),50)})}
function caraMain(){panel('CARA MAIN',`<div class="say">Cuma perlu 3 tombol:</div>
 <div class="row"><div class="ic">🕹️</div><div class="tx">Jalan<small>Geser lingkaran kiri bawah. Atau ketuk tanah.</small></div></div>
 <div class="row"><div class="ic">🟢</div><div class="tx">Tombol bulet gede<small>Ngerjain apa aja yang ada di depan lo: cabut, tanam, siram, panen, ngobrol. Tahan = 3 petak sekaligus.</small></div></div>
 <div class="row"><div class="ic">🧭</div><div class="tx">Pergi<small>Ke kota, rumah, lahan, atau rumah temen.</small></div></div>
 <div class="say" style="margin-top:8px">Tiap hari: <b>siram → panen → jual di kotak jual</b>. Koinnya buat beli benih, hias rumah, dan ikut Festival Sabtu.</div>
 <div class="small">Ikutin tulisan 🎯 di kanan atas biar tau harus ngapain.</div>`)}

// ---------- toko & studio bisa dimasukin ----------
let TOKO=null;
const TROOM={benih:{x:100,z:-195,w:9,d:7,nm:'TOKO BENIH',lt:'#C9A46C',dd:'#EAD9B8',ak:'#3E8E41',kasir:{u:'kasir_benih',col:'#2E7D32',ph:.7},kn:'Pak Benih',buka:()=>tokoBenih(),hint:'🛒 Belanja benih'},
 roti:{x:120,z:-195,w:9,d:7,nm:'TOKO ROTI',lt:'#D9B38C',dd:'#F6E3C4',ak:'#E53935',kasir:{u:'kasir_roti',col:'#F4A261',ph:1.3},kn:'Bu Roti',buka:()=>tokoRoti(),hint:'🥐 Beli roti'},
 kandang:{x:-60,z:0,w:7,d:6,nm:'KANDANG',lt:'#D9C08A',dd:'#B98250',ak:'#8E5A3B',kasir:{u:'-',col:'#fff'},kn:'',buka:()=>{},hint:''},
 band:{x:180,z:-195,w:11,d:8,nm:'STUDIO BAND',lt:'#3A2E4A',dd:'#2A2236',ak:'#FF4FA3',kasir:{u:'-',col:'#fff'},kn:'',buka:()=>{},hint:''},
 studio:{x:140,z:-195,w:11,d:8,nm:'STUDIO',lt:'#B9A6D6',dd:'#EDE4F7',ak:'#6A4C93',kasir:{u:'kasir_studio',col:'#6A4C93',ph:2.1},kn:'Kak Studio',buka:()=>studio(),hint:'🎨 Studio'}};
const SPOT=[['musik','🎹 MUSIK',-3.6,-1.2],['lukis','🎨 LUKIS',-3.6,1.2],['kriya','🏺 KRIYA',3.6,-1.2],['foto','📷 FOTO & VIDEO',3.6,1.2],['editor','💻 EDITOR',-1.9,2.3],['ilustrator','✏️ ILUSTRATOR',1.9,2.3]];
const tPintu=R=>[R.x,R.z+R.d/2-.55],tMeja=R=>[R.x,R.z-R.d/2+2.3];
function tokoSolid(R){if(TOKO==='band'){const X=R.x,Z=R.z;return BANDINS.map(b=>[X+b.dx,Z+b.dz,b.w,b.d]).concat([[X,Z-R.d/2+1.1,R.w-.6,1.6]])}if(TOKO==='kandang'){const X=R.x,Z=R.z;return [[X,Z-R.d/2+.55,R.w-.4,.9],[X-2.95,Z+1.9,.7,.7],[X-2.9,Z-.9,.9,.9]]}const L=[[R.x,R.z-R.d/2+1.6,4.2,.8],[R.x,R.z-R.d/2+.6,R.w,1.3]];if(TOKO==='studio')for(const [,, dx,dz] of SPOT)L.push([R.x+dx,R.z+dz,1.3,.9]);else L.push([R.x-R.w/2+.45,R.z+.4,.7,R.d-2.4],[R.x+R.w/2-.45,R.z+.4,.7,R.d-2.4]);return L}
function masukToko(k){TOKO=k;if(k==='kandang')siapAyam();const R=TROOM[k],d=tPintu(R);P.x=d[0];P.z=d[1]-.5;P.yaw=Math.PI;cam.tx=P.x;cam.tz=P.z+.4;GOAL=null;sfx('buka');hud();netT=99}
function keluarToko(){if(TOKO==='band'){jamTutup();{const jb=$('jamBar');if(jb)jb.classList.add('hide');jbLast=''}TOKO=null;P.x=STBDOOR[0];P.z=STBDOOR[1]+.4;P.yaw=0;cam.tx=P.x;cam.tz=P.z+.4;sfx('buka');hud();netT=99;return}if(TOKO==='kandang'){if(HELD)taruhAyam(true);TOKO=null;P.x=KANDANG[0];P.z=KANDANG[1]+1.7;P.yaw=0;cam.tx=P.x;cam.tz=P.z+.4;sfx('buka');hud();return}const b=SHOP[TOKO];TOKO=null;P.x=b.door[0];P.z=b.door[1]+1.3;lepasNyangkut();P.yaw=0;cam.tx=P.x;cam.tz=P.z+.4;sfx('buka');hud();netT=99}
function cobaMasuk(k){const b=SHOP[k];if(k==='studio'&&S.tut<99)return say(['Beresin dulu tutorial kebun sama President ya!'],'KAK STUDIO');
 if(!isOpen(b))return k==='benih'?say([S.day%7===0?'Hari ini toko benih libur. Balik besok ya.':'Toko benih buka jam 09.00 sampai 17.00.'],'PAK BENIH'):k==='roti'?say(['Toko roti buka jam 08.00 sampai 20.00.'],'BU ROTI'):say(['Studio buka jam 07.00 sampai 22.00.'],'KAK STUDIO');
 pindah(()=>masukToko(k),{benih:'🌱 Toko Benih',roti:'🥐 Toko Roti',studio:'🎨 Studio'}[k],'Masuk…')}
function aksiToko(){if(TOKO==='kandang')return aksiKandang();if(TOKO==='band')return aksiBand();const R=TROOM[TOKO];if(near(tPintu(R),1.1))return pindah(keluarToko,'🌐 Kota','Keluar…');if(near(tMeja(R),1.7)){R.buka();tombolNgobrol();return}
 if(TOKO==='studio')for(const [k,,dx,dz] of SPOT)if(near([R.x+dx,R.z+dz],1.5))return studio();toast('Deketin meja kasir buat '+R.hint.split(' ').slice(1).join(' ').toLowerCase())}
function tombolNgobrol(){const n=NPCS.find(q=>q.toko===TOKO);if(!n||$('panel').classList.contains('hide'))return;const b=document.createElement('button');b.className='ghost ngobrolBtn';b.textContent='💬 Ngobrol sama '+n.nm+(TOKOH[n.u]?' ❤️'+hatiOf(n.u):'');b.onclick=()=>{closePanel();if(TOKOH[n.u])hatiNgobrol(n.u,n.x,n.z);say([lineOf(n.u,n.u.length)],TOKOH[n.u]?TOKOH[n.u].nm+' ❤️'+hatiOf(n.u):n.nm.toUpperCase())};$('pBody').prepend(b)}
function hintToko(){if(TOKO==='kandang')return hintKandang();if(TOKO==='band')return hintBand();const R=TROOM[TOKO];if(near(tPintu(R),1.1))return '🚪 Keluar';if(near(tMeja(R),1.7))return R.hint;if(TOKO==='studio')for(const [k,nm,dx,dz] of SPOT)if(near([R.x+dx,R.z+dz],1.5))return nm.split(' ')[0]+' '+(S.seni?'Studio':'Pilih '+nm.split(' ').slice(1).join(' ').toLowerCase());return ''}
function tokoRoom(t){if(TOKO==='kandang')return kandangRoom(t);if(TOKO==='band')return bandRoom(t);const R=TROOM[TOKO],X=R.x,Z=R.z,W=R.w,Dd=R.d;D(G.box,M.chain(M.T(X,-.6,Z),M.S(60,.5,60)),'#1E1610',{cast:false});
 bx(X,0,Z,W,.04,Dd,R.lt,NC);for(let i=-4;i<=4;i++)bx(X+i*1.1,.045,Z,.03,.005,Dd,'#00000022',NC);
 bx(X,0,Z-Dd/2-.05,W+.2,2.8,.1,R.dd);bx(X-W/2-.05,0,Z,.1,2.8,Dd+.2,R.dd);bx(X+W/2+.05,0,Z,.1,2.8,Dd+.2,R.dd);
 bx(X-W/4-.6,0,Z+Dd/2+.05,W/2-1.2,.35,.1,R.dd);bx(X+W/4+.6,0,Z+Dd/2+.05,W/2-1.2,.35,.1,R.dd);bx(X,0,Z+Dd/2-.3,1.4,.02,.7,'#8E5A3B',NC);
 D(G.box,M.chain(M.T(X,2.2,Z-Dd/2+.02),M.S(3.6,.7,.04)),'#FFFFFF',{tex:sign(R.nm,'#FFF6E0'),em:.5,cast:false});
 for(const q of [-1,1])bx(X+q*2.6,1.2,Z-Dd/2+.01,1.3,.9,.04,'#BFE6FF',{em:.5,cast:false});
 // meja kasir + kasir
 const mz=Z-Dd/2+1.6;bx(X,0,mz,4.2,.95,.8,'#8E5A3B');bx(X,.95,mz,4.4,.08,.95,'#C08A52');bx(X+1.4,1.03,mz,.5,.3,.4,'#4A4A52');bx(X+1.4,1.2,mz-.1,.4,.18,.05,'#9FE0B0',{em:.6,cast:false});
 {const n=NPCS.find(q=>q.toko===TOKO);const yw=n?Math.atan2(P.x-n.x,P.z-n.z)*.6:0;person(n||R.kasir,n?n.x:X-.3,n?n.z:Z-Dd/2+.75,yw,t,false,{ex:'senyum',ges:Math.sin(t*.7)>.6?'lambai':'diam'})}
 if(TOKO==='benih'){for(const q of [-1,1]){const sx=X+q*(W/2-.45);bx(sx,0,Z+.4,.7,2.0,Dd-2.4,'#7A4B22');for(const y of [.5,1.0,1.5])for(let k=0;k<5;k++){const c=Object.values(CROP)[(k+Math.round(y*2)+(q>0?3:0))%Object.keys(CROP).length];bx(sx-q*.05,y,Z-1.2+k*.75,.45,.32,.4,c.col||'#E9C46A')}}
  for(const [dx,dz] of [[-2.2,1.6],[2.2,1.6],[-1.2,2.5]]){D(G.cyl16,M.chain(M.T(X+dx,0,Z+dz),M.S(.3,.4,.3)),'#C1693C',{});D(G.sphHi,M.chain(M.T(X+dx,.65,Z+dz),M.S(.42,.45,.42)),'#5E9E3A',{})}
  for(let k=0;k<3;k++)bx(X-1.5+k*.6,.95+.04,mz,.4,.25,.35,['#E9C46A','#F4A261','#9FD3A0'][k])}
 else if(TOKO==='roti'){for(const q of [-1,1]){const sx=X+q*(W/2-.45);bx(sx,0,Z+.4,.7,2.0,Dd-2.4,'#A0703F');for(const y of [.55,1.05,1.55])for(let k=0;k<6;k++)D(G.sphHi,M.chain(M.T(sx-q*.05,y+.12,Z-1.3+k*.6),M.S(.22,.13,.15)),['#C98A3E','#E7B66E','#A8692A'][k%3],{})}
  bx(X-1.3,.98,mz,1.6,.5,.7,'#BFE6FF',{alpha:.45,em:.3,cast:false});for(let k=0;k<4;k++)D(G.sphHi,M.chain(M.T(X-1.85+k*.38,1.1,mz),M.S(.16,.1,.12)),'#D99A4E',{});
  bx(X+3.2,0,Z-Dd/2+.5,1.4,1.6,.9,'#8C6A5A');bx(X+3.2,.5,Z-Dd/2+.97,.9,.6,.04,'#FF7A2F',{em:.8+.2*Math.sin(t*4),cast:false})}
 else{for(const [k,nm,dx,dz] of SPOT){const x=X+dx,z=Z+dz,on=S.seni===k;bx(x,0,z,1.4,.05,1.0,on?'#FFE8A3':'#D8CDE8',NC);
   if(k==='musik'){bx(x,0,z,1.3,.75,.55,'#1E1E24');bx(x,.75,z+.05,1.2,.05,.4,'#FFFFFF');for(let i=0;i<7;i++)bx(x-.5+i*.17,.8,z-.05,.07,.04,.2,'#1E1E24')}
   else if(k==='lukis'){for(const q of [-1,1])bx(x+q*.3,0,z,.06,1.5,.06,'#8E5A3B');bx(x,.9,z+.03,.9,.7,.04,'#FFFFFF');bx(x-.15,1.0,z+.06,.3,.3,.01,'#F4A6C8',{em:.2});bx(x+.18,.85,z+.06,.25,.25,.01,'#6FB7FF',{em:.2})}
   else if(k==='kriya'){D(G.cyl16,M.chain(M.T(x,0,z),M.S(.45,.6,.45)),'#7A4B22',{});D(G.cyl16,M.chain(M.T(x,.6,z),M.S(.55,.05,.55)),'#B8C2CC',{});D(G.sphHi,M.chain(M.T(x,.85,z),M.RY(t*3),M.S(.25,.28,.25)),'#C1693C',{})}
   else if(k==='foto'){for(let i=0;i<3;i++)D(G.box,M.chain(M.T(x,0,z),M.RY(i*2.1),M.RX(.18),M.T(0,.6,0),M.S(.05,1.2,.05)),'#2B2B33',{});bx(x,1.2,z,.4,.28,.3,'#26262B');D(G.cyl16,M.chain(M.T(x,1.34,z+.18),M.RX(Math.PI/2),M.S(.12,.18,.12)),'#3A3A44',{})}
   else if(k==='editor'){bx(x,0,z,1.3,.75,.6,'#A0703F');bx(x,.75,z-.1,.9,.6,.06,'#26262B');bx(x,.8,z-.06,.8,.48,.02,'#9FD3FF',{em:.7,cast:false});bx(x,.77,z+.15,.6,.03,.2,'#3A3A44')}
   else{bx(x,0,z,1.3,.75,.6,'#C08A52');D(G.box,M.chain(M.T(x,.8,z),M.RX(-.4),M.S(.7,.03,.5)),'#FFFFFF',{});bx(x+.2,.86,z,.04,.04,.3,'#E53935')}
   D(G.box,M.chain(M.T(x,1.85,z-.2),M.S(1.3,.3,.04)),'#FFFFFF',{tex:sign(nm.split(' ').slice(1).join(' '),on?'#FFD23F':'#FFF6E0'),em:.5,cast:false})}}
 for(const r of OTH.values())if(Math.abs(r.x-X)<W/2+1&&Math.abs(r.z-Z)<Dd/2+1){try{person(r,r.x,r.z,r.yaw,t,r.mv,{ex:'senyum',ges:r.g&&(Date.now()-SKEW-(r.gt||0))<2500?r.g:'diam',ga:(Date.now()-SKEW-(r.gt||0))/1000});r.drawT=t}catch(e){lapErr(e,'oth')}}}
// ---------- peta mini (selalu kelihatan) ----------
const AREA=[[26,30,-6,1,'Studio'],[30.5,35.5,-6,1,'Toko Benih'],[38.5,43.5,-6,1,'Toko Roti'],[33.4,40.6,4.8,11.2,'Alun-alun'],[40.6,46.6,5.8,11.2,'Panggung'],[17,33,3,7.5,'Jalan Kota']];
function areaNm(x,z){if(TOKO)return TROOM[TOKO].nm;if(INSIDE)return VISIT?'Rumah @'+VISIT.u:'Rumah lo';if(x<16.4)return VISIT?'Lahan @'+VISIT.u:'Lahan lo';if(x>20&&Math.abs(z-JRZ)<2.2)return 'Jalan Raya Seni';{const ci=distrikDi(x,z);if(ci>=0){const r0=DSD(ci)==='S'?(z-38)/8:(18-z)/8,r=Math.round(r0+.15);return 'Cluster '+RCL[ci][1].charAt(0)+RCL[ci][1].slice(1).toLowerCase()+(r>=0&&r<RBAR&&Math.abs(r0+.15-r)<.4?' · Jl '+(r+1):'')}}if(x>22.6&&x<25.4&&z>7)return 'Jalan Kompleks';for(const a of AREA)if(x>=a[0]&&x<=a[1]&&z>=a[2]&&z<=a[3])return a[4];return 'Kota Seni'}
let miniT=0;function miniStep(dt){miniT+=dt;if(miniT<.2)return;miniT=0;const box=$('miniBox'),cv=$('mini');const show=S&&!INSIDE&&!TOKO&&!UI.busy&&!OVR;box.classList.toggle('hide',!show);if(!show)return;
 const x=cv.getContext('2d'),W=cv.width;const kota=zonaNow()==='kota';const sc=kota?6:11;const cx=kota?P.x:FW/2,cz=kota?P.z:FD/2;const X=v=>W/2+(v-cx)*sc,Z=v=>W/2+(v-cz)*sc;
 x.save();x.clearRect(0,0,W,W);x.beginPath();x.arc(W/2,W/2,W/2,0,7);x.clip();x.fillStyle='#86C065';x.fillRect(0,0,W,W);
 if(kota){x.fillStyle='#EED9A8';for(const w of WALK)if(w[0]>16)x.fillRect(X(w[0]),Z(w[2]),(w[1]-w[0])*sc,(w[3]-w[2])*sc);
  for(const st of JALANK){x.fillStyle=CLUSTER[st.ci][2];x.fillRect(X(25),Z(st.z-.85),26*sc,.2*sc)}
  for(const b of Object.values(SHOP)){x.fillStyle=b.roof;x.fillRect(X(b.x-b.w/2),Z(b.z-b.d/2),b.w*sc,b.d*sc)}
  x.fillStyle='#6FB7FF';x.beginPath();x.arc(X(PLAZA[0]),Z(PLAZA[1]),1.3*sc,0,7);x.fill();
  {const ci=distrikDi(P.x,P.z);if(ci>=0)for(let n=0;n<RMAX;n++){const h=rumahPos(RCL[ci][0],n);if(Math.abs(h.x-P.x)>14||Math.abs(h.z-P.z)>14)continue;const u=houseOf(h);x.fillStyle=u&&u===ME.u?'#FFD23F':u?'#C77D5B':'#B9AE9C';x.fillRect(X(h.x-1.3),Z(h.z-1.1),2.6*sc,2.2*sc)}x.fillStyle='#FFD23F';x.fillRect(X(GERBANGK[0]-1),Z(GERBANGK[1]-1),2*sc,2*sc)}
  x.fillStyle='#2E86DE';for(const o of OTH.values()){x.beginPath();x.arc(X(o.x),Z(o.z),4,0,7);x.fill()}
  x.font='17px sans-serif';x.textAlign='center';x.textBaseline='middle';for(const [ic,p] of [['🌱',SHOP.benih],['🥐',SHOP.roti],['🎨',SHOP.studio]])x.fillText(ic,X(p.x),Z(p.z));x.fillText('⛲',X(PLAZA[0]),Z(PLAZA[1]));x.fillText('🎤',X(PANGGUNG.x),Z(PANGGUNG.z));x.font='13px sans-serif';x.fillText('💛',X(TUGU[0]),Z(TUGU[1]))}
 else{x.fillStyle='#B79A6E';x.fillRect(X(0),Z(0),FW*sc,FD*sc);const TT=VISIT?VISIT.tiles:S.tiles;for(let i=0;i<FW;i++)for(let j=0;j<FD;j++){const T=TT[i*FD+j];if(!T)continue;const c=T.c?(T.c.ripe?'#FFB74D':'#6CBF4A'):T.til?(T.wet?'#5A3E28':'#8A6A48'):T.t==='weed'?'#4E8F3A':T.t==='rock'?'#9AA0A6':T.t==='stump'?'#7A5230':null;if(c){x.fillStyle=c;x.fillRect(X(i)+.5,Z(j)+.5,sc-1,sc-1)}}
  x.fillStyle='#E9D3B0';x.fillRect(X(HOUSE.x-HOUSE.w/2),Z(HOUSE.z-HOUSE.d/2),HOUSE.w*sc,HOUSE.d*sc);x.fillStyle='#E9C46A';x.fillRect(X(15.6),Z(4.2),.8*sc,2.2*sc)
  x.font='16px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('🏠',X(HOUSE.x),Z(HOUSE.z));x.fillText('📦',X(BOXP[0]),Z(BOXP[1]));x.fillText('➡️',X(15.9),Z(5.3));if(S.kandang)x.fillText('🐔',X(KANDANG[0]),Z(KANDANG[1]))}
 {let tp=TUT.target();if(tp)tp=[tp[0],tp[2]];else if(WAY)tp=WAY.p;if(tp&&(tp[0]>16.4)===kota){let qx=X(tp[0]),qz=Z(tp[1]);const dx=qx-W/2,dz=qz-W/2,dd=Math.hypot(dx,dz),R=W/2-12;if(dd>R){qx=W/2+dx/dd*R;qz=W/2+dz/dd*R}const pl=1+Math.sin(performance.now()/180)*.25;x.fillStyle='#FFD23F';x.strokeStyle='#2B1D0E';x.lineWidth=3;x.beginPath();x.arc(qx,qz,8*pl,0,7);x.fill();x.stroke()}}
 const a=Math.atan2(Math.cos(P.yaw),Math.sin(P.yaw));x.translate(X(P.x),Z(P.z));x.rotate(a);x.fillStyle='#E53935';x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.moveTo(9,0);x.lineTo(-6,6);x.lineTo(-3,0);x.lineTo(-6,-6);x.closePath();x.fill();x.stroke();x.restore();
 const nm=WAY?'📍 '+WAY.nm+(((WAY.p[0]>16.4)===(zonaNow()==='kota'))?' · '+Math.round(Math.hypot(WAY.p[0]-P.x,WAY.p[1]-P.z))+'m':''):areaNm(P.x,P.z);if($('miniNm').textContent!==nm)$('miniNm').textContent=nm}
// ---------- lihat seluruh kota ----------
let OVR=null;
function lihatKota(){if(OVR)return tutupOvr();if(!S||UI.busy)return;if(INSIDE||TOKO)return toast('Keluar dulu buat lihat seluruh kota');if(BUS)return toast('Tunggu busnya nyampe dulu');OVR={d:cam.dist,p:cam.pitch,y:cam.yaw};UI.busy=true;INTRO={x:27,z:20,k:1.6};cam.dist=TOUCH?92:76;cam.pitch=1.0;cam.yaw=-.18;ovrLabel(true);$('ovrBar').classList.remove('hide');$('ctl').classList.add('hide');$('tags').classList.add('hide');document.body.classList.add('ovr')}
function tutupOvr(){if(!OVR)return;ovrLabel(false);cam.dist=OVR.d;cam.pitch=OVR.p;cam.yaw=OVR.y;OVR=null;INTRO=null;UI.busy=false;$('ovrBar').classList.add('hide');$('ctl').classList.remove('hide');$('tags').classList.remove('hide');document.body.classList.remove('ovr')}

// ---------- chat kota ----------
const CHAT=[];let CHATS=0,chatBaru=0;const BUB=new Map();
function terimaChat(L){for(const c of L||[]){if(c.ts<=CHATS)continue;CHATS=c.ts;if((S.blokir||[]).includes(c.u))continue;CHAT.push(c);if(CHAT.length>60)CHAT.shift();BUB.set(c.u,{m:c.m,ts:Date.now()});logChat(c);if(c.u!==ME.u){chatBaru++;if(ME.u&&c.m.toLowerCase().includes('@'+ME.u)){sfx('pop');buzz(40);toast('💬 @'+c.u+' nyebut lo di chat')}if(UI.chat)panelChat()}}badgeChat()}
function badgeChat(){const b=$('chatN');b.textContent=chatBaru>9?'9+':chatBaru;b.classList.toggle('hide',!chatBaru);const m=$('menuN');if(m){m.textContent=b.textContent;m.classList.toggle('hide',!chatBaru)}}
const CEPAT=['Halo semua! 👋','Mampir lahan gue dong','Ayo ke alun-alun!','Ada yang jual benih?','Festival Sabtu malam, jangan lupa!','Makasih ya 🙏','Mau temenan?','Gas main bareng!'];
function panelChat(){UI.chat=true;chatBaru=0;badgeChat();const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const L=CHAT.slice(-30).map(c=>`<div class="cmsg${c.u===ME.u?' me':''}${ME.u&&c.m.toLowerCase().includes('@'+ME.u)?' men':''}${/^\p{Extended_Pictographic}\uFE0F?$/u.test(c.m)?' stk':''}"><b style="color:${warnaU(c.u)}" data-at="${esc(c.u)}">${DON.donatur.has(c.u)?'💛':''}@${esc(c.u)}</b> ${esc(c.m)}${c.u!==ME.u&&ME.tok?`<button class="lapor" data-l="${esc(c.id)}" data-u="${esc(c.u)}" title="Laporkan">⚑</button>`:''}</div>`).join('')||'<div class="small">Belum ada obrolan. Sapa duluan!</div>';
 panel('💬 CHAT KOTA',`<div class="topik">🎤 <b>Topik hari ini:</b> ${TOPIK[S.day%TOPIK.length]}</div><div id="cList">${L}</div>${ME.tok?`<div class="stiker">${STIKER.map((s,i)=>`<button data-s="${i}">${s[0]}</button>`).join('')}</div><div class="cCepat">${CEPAT.map((q,i)=>`<button data-q="${i}">${q}</button>`).join('')}</div><div class="cInp"><input id="cTxt" maxlength="120" placeholder="Tulis pesan…" autocomplete="off"><button class="pri" id="cKirim">Kirim</button></div><div class="small">Kata kasar otomatis disensor. Link & nomor HP disembunyiin. ⚑ = laporin pesan.</div>`:'<div class="small">Masuk pakai akun IG buat ikut ngobrol.</div>'}`,()=>{UI.chat=false});
 const cl=$('cList');cl.scrollTop=cl.scrollHeight;
 if(ME.tok){const kirim=async t=>{t=String(t||'').trim();if(!t)return;$('cKirim').disabled=true;const r=await api('mainChat',{u:ME.u,tok:ME.tok,m:t});if(!r.ok){toast(r.msg||'Gagal kirim');$('cKirim').disabled=false;return}terimaChat([r.c]);misiEv('chat');$('cTxt').value='';$('cKirim').disabled=false;panelChat();setTimeout(()=>{const i=$('cTxt');if(i)i.focus()},50)};
  $('cKirim').onclick=()=>kirim($('cTxt').value);$('cTxt').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')kirim($('cTxt').value)});$('cTxt').addEventListener('keyup',e=>e.stopPropagation());
  $('pBody').querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>kirim(CEPAT[+b.dataset.q]));
  $('pBody').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=STIKER[+b.dataset.s];gesMe(s[1],s[1]==='tari'?4:2);kirim(s[0])});
  $('pBody').querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{const i=$('cTxt');if(i&&b.dataset.at!==ME.u){i.value='@'+b.dataset.at+' '+i.value;i.focus()}});
  $('pBody').querySelectorAll('[data-l]').forEach(b=>b.onclick=async()=>{const c=CHAT.find(x=>x.id===b.dataset.l);const r=await api('mainLapor',{u:ME.u,tok:ME.tok,id:b.dataset.l,t:b.dataset.u,m:c?c.m:'',why:'chat'});toast(r.ok?'Makasih, laporan masuk ke admin':(r.msg||'Gagal'));if(r.ok){S.blokir=S.blokir||[];if(!S.blokir.includes(b.dataset.u)&&confirm('Abaikan juga @'+b.dataset.u+'? Chat & aksinya nggak bakal muncul di lo.')){S.blokir.push(b.dataset.u);save();panelChat()}}})}}
function bubbleStep(){for(const [u,b] of BUB){const umur=Date.now()-b.ts;if(umur>6000){BUB.delete(u);tag('cb:'+u,'',null);continue}const r=u===ME.u?P:OTH.get(u);const tx=b.m.length>40?b.m.slice(0,38)+'…':b.m;tag('cb:'+u,tx,r&&zonaNow()==='kota'&&!INSIDE?[r.x,2.45,r.z]:null,'chat')}}
function pinBadge(){const n=$('chatN');const p=$('pinN');if(!p||!n)return;p.classList.toggle('hide',n.classList.contains('hide'));p.textContent=n.textContent}
async function bukaChat(){try{const j=await api('mainChat&s='+CHATS);if(j.ok)terimaChat(j.chat)}catch(e){}panelChat()}
async function chatAwal(){try{const j=await api('mainChat&s=0');if(j.ok){CHATS=0;terimaChat(j.chat);chatBaru=0;badgeChat();BUB.clear()}}catch(e){}}
// ---------- berita, usulan, donasi ----------
async function papanKota(tab){tab=tab||'berita';if(tab==='donasi')return panelDonasi();if(tab==='foto')return papanFoto();panel('📰 PAPAN KOTA','<div class="small">Memuat…</div>');const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const tabs=`<div class="tabs"><button data-t="berita" class="${tab==='berita'?'on':''}">📰 Berita</button><button data-t="usul" class="${tab==='usul'?'on':''}">💡 Usulan</button><button data-t="foto">📷 Foto</button></div>`;
 let body='';const tgl=ts=>new Date(ts).toLocaleDateString('id-ID',{day:'numeric',month:'short'});
 if(tab==='berita'){const j=await api('mainBerita');const B=(j.berita||[]).map(b=>`<div class="berita"><small>${tgl(b.ts)}</small>${esc(b.t)}</div>`).join('');
  body=`<div class="bstat"><div><b>${j.on||0}</b>lagi online</div><div><b>${j.baru||0}</b>warga baru hari ini</div></div>${festToday()?'<div class="berita hot">🎉 Festival malam ini jam 19.00 WIB di alun-alun!</div>':''}${(j.donasi||[]).slice(0,3).map(d=>`<div class="berita">💛 <b>${esc(d.n)}</b> nyumbang buat kota${d.m?': “'+esc(d.m)+'”':''}</div>`).join('')}${B||'<div class="small">Belum ada berita dari Balai Kota.</div>'}`}
 else if(tab==='usul'){const j=await api('mainUsul');const ST={baru:'baru',dibahas:'🗣️ dibahas',diterima:'✅ diterima',dikerjakan:'🔨 dikerjain',selesai:'🎉 selesai',ditolak:'❌ ditolak'};
  body=(ME.tok?`<div class="cInp"><input id="uTxt" maxlength="140" placeholder="Usul apa buat Kota Seni? (1 per hari)"><button class="pri" id="uKirim">Usul</button></div>`:'<div class="small">Masuk pakai akun IG buat ngusul & dukung.</div>')+
   ((j.usul||[]).map(o=>`<div class="row"><div class="ic">💡</div><div class="tx">${esc(o.t)}<small>@${esc(o.u)} · ${ST[o.st]||''}</small></div><button data-v="${o.id}" ${ME.tok?'':'disabled'}>👍 ${o.v}</button></div>`).join('')||'<div class="small">Belum ada usulan. Jadi yang pertama!</div>')}
 else{const j=await api('mainDonasi');const rp=n=>'Rp'+Number(n||0).toLocaleString('id-ID');
  body=`<div class="say">Donasi dipakai buat ngembangin Kota Seni: server, fitur baru, hadiah festival. Nama lo bakal muncul di papan ini.</div>${j.link?`<a class="btnLink" href="${esc(j.link)}" target="_blank" rel="noopener">💛 Donasi lewat Saweria</a>`:'<div class="small">Link donasi segera dibuka.</div>'}<div class="bstat"><div><b>${rp(j.total)}</b>terkumpul</div><div><b>${(j.donasi||[]).length}</b>donatur terbaru</div></div>`+((j.donasi||[]).map(d=>`<div class="row"><div class="ic">💛</div><div class="tx">${esc(d.n)}<small>${rp(d.a)}${d.m?' · '+esc(d.m):''}</small></div></div>`).join('')||'<div class="small">Belum ada donatur.</div>')}
 panel('📰 PAPAN KOTA',tabs+body);$('pBody').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>papanKota(b.dataset.t));
 if($('uKirim'))$('uKirim').onclick=async()=>{const t=$('uTxt').value.trim();if(t.length<8)return toast('Tulis lebih jelas ya');$('uKirim').disabled=true;const r=await api('mainUsul',{u:ME.u,tok:ME.tok,t});toast(r.ok?'💡 Usulan lo masuk! Ajak warga dukung':(r.msg||'Gagal'));papanKota('usul')};
 if($('uTxt'))$('uTxt').addEventListener('keydown',e=>e.stopPropagation());
 $('pBody').querySelectorAll('[data-v]').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=await api('mainVote',{u:ME.u,tok:ME.tok,id:b.dataset.v});if(!r.ok)toast(r.msg||'Gagal');else{b.textContent='👍 '+r.v;sfx('pop')}})}
// ---------- lapak di lahan (harga ditentuin sendiri) ----------
const LAPAK=[13.0,-1.25];
function lapakDraw(owner){const [x,z]=LAPAK;bx(x,0,z,1.3,.75,.5,'#A0662E');bx(x,.75,z,1.4,.06,.6,'#7A4B22');for(const q of [-1,1])bx(x+q*.62,0,z-.2,.07,1.7,.07,'#5B3A1E');
 for(let k=0;k<5;k++)D(G.box,M.chain(M.T(x-.56+k*.28,1.68,z-.02),M.RX(.45),M.S(.28,.05,.75)),k%2?'#FFFFFF':'#2A9D8F',{});
 D(G.box,M.chain(M.T(x,1.25,z-.2),M.S(1.2,.28,.03)),'#FFFFFF',{tex:sign('LAPAK','#FFD23F'),em:.5,cast:false});
 const L=LAPAKC[owner]||[];L.slice(0,4).forEach((o,i)=>D(G.box,M.chain(M.T(x-.45+i*.3,.95,z+.05),M.S(.26,.26,.03)),'#FFFFFF',{tex:sign(ITEM[o.k]?ITEM[o.k].ic:'?','#FFF6E0'),em:.3,cast:false}))}
const LAPAKC={};async function muatLapak(u){try{const j=await api('mainPasar&u='+encodeURIComponent(u));if(j.ok)LAPAKC[u]=j.jual||[]}catch(e){}}
async function lapakLahan(){const owner=VISIT?VISIT.u:ME.u,mine=owner===ME.u;panel('LAPAK @'+owner,'<div class="small">Memuat…</div>');if(mine)await koleksi();await muatLapak(owner);const L=(LAPAKC[owner]||[]).filter(o=>ITEM[o.k]);
 if(!mine){const rows=L.map(o=>`<div class="row"><div class="ic">${ITEM[o.k].ic}</div><div class="tx">${ITEM[o.k].nm} ×${o.n}<small>harga dari @${owner}</small></div><button data-b="${o.id}" data-h="${o.h}" ${!ME.tok||S.money<o.h?'disabled':''}>💰${o.h}</button></div>`).join('')||'<div class="small">Lapaknya lagi kosong.</div>';
  panel('LAPAK @'+owner,`<div class="say">Barang jualan @${owner}. Harganya dia sendiri yang nentuin. Uang lo: 💰${S.money}</div>${rows}${ME.tok?'':'<div class="small">Masuk pakai akun IG buat beli.</div>'}`);
  $('pBody').querySelectorAll('[data-b]').forEach(b=>b.onclick=async()=>{const h=+b.dataset.h;if(S.money<h)return;b.disabled=true;const r=await api('mainBeli',{u:ME.u,tok:ME.tok,id:b.dataset.b});
   if(!r.ok){toast(r.msg||'Gagal');return lapakLahan()}S.money-=r.h;addInv(r.k,r.n);hud();sfx('koin');misiEv('pasar');save();await lapakLahan();tandaBeli('.row',ITEM[r.k].ic+' '+ITEM[r.k].nm+' ×'+r.n+' dibeli dari @'+owner)});return}
 const mineR=L.map(o=>`<div class="row"><div class="ic">${ITEM[o.k].ic}</div><div class="tx">${ITEM[o.k].nm} ×${o.n}<small>dijual 💰${o.h}</small></div><button data-c="${o.id}">Tarik</button></div>`).join('')||'<div class="small">Lapak lo masih kosong.</div>';
 const ks=Object.keys(S.inv).filter(k=>ITEM[k]&&!k.endsWith('_b')&&S.inv[k]>0);
 const form=!ME.tok?'<div class="small">Masuk pakai akun IG buat buka lapak.</div>':ks.length?`<div class="jual"><select id="pjK">${ks.map(k=>`<option value="${k}">${ITEM[k].ic} ${ITEM[k].nm} (punya ${S.inv[k]})</option>`).join('')}</select><input id="pjN" type="number" min="1" value="1" aria-label="jumlah"><input id="pjH" type="number" min="1" aria-label="harga total"><button class="btn" id="pjGo">Pajang</button></div><div class="small">Lo yang nentuin harganya. Tamu yang main ke lahan lo bisa beli, uangnya masuk otomatis. Barang ini juga muncul di Pasar Warga (maks 5).</div>`:'<div class="small">Tas lo kosong.</div>';
 panel('LAPAK LO',`<div class="say">Pajang barang, kasih harga sendiri. Warga yang mampir ke lahan lo bisa beli.</div><b>Lagi dipajang</b>${mineR}<b>Pajang barang</b>${form}`);
 const sug=()=>{const k=$('pjK').value,n=Math.max(1,+$('pjN').value||1);$('pjH').value=Math.round(ITEM[k].sell*n*1.3)};if($('pjK')){sug();$('pjK').onchange=sug;$('pjN').oninput=sug;
  for(const i of ['pjN','pjH'])$(i).addEventListener('keydown',e=>e.stopPropagation());
  $('pjGo').onclick=async()=>{const k=$('pjK').value,n=Math.max(1,Math.min(S.inv[k]||0,+$('pjN').value|0)),h=Math.max(1,+$('pjH').value|0);if(!n)return;$('pjGo').disabled=true;
   const r=await api('mainJual',{u:ME.u,tok:ME.tok,k,n,h});if(!r.ok){toast(r.msg||'Gagal');return lapakLahan()}S.inv[k]-=n;if(!S.inv[k])delete S.inv[k];misiEv('pasar');save();await lapakLahan();tandaBeli('.row',ITEM[k].ic+' '+ITEM[k].nm+' ×'+n+' dipajang 💰'+h)}}
 $('pBody').querySelectorAll('[data-c]').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=await api('mainBatal',{u:ME.u,tok:ME.tok,id:b.dataset.c});if(r.ok){addInv(r.k,r.n);save();toast('Barang balik ke tas')}lapakLahan()})}

// ---------- hotbar alat (mode) ----------
let MODE='auto';const MODES=[['auto','✨','Otomatis'],['cangkul','⛏️','Cangkul'],['siram','💧','Siram'],['sabit','🌾','Sabit'],['kapak','🪓','Kapak'],['palu','🔨','Palu']];
let ngBtnSig='';function tombolSeni(){const el=$('seniBar');const v=NG?'ng':BIDIK?'bd':'';if(v!==ngBtnSig){ngBtnSig=v;el.classList.toggle('hide',!v);el.innerHTML=v==='ng'?'<button id="bStopNg">✕ Berhenti ngamen</button>':v==='bd'?'<button id="bStopBd">✕ Tutup kamera</button>':'';if(v==='ng')$('bStopNg').onclick=()=>stopNgamen();if(v==='bd')$('bStopBd').onclick=tutupBidik}}
let hbBuka=(()=>{try{return localStorage.getItem('ks_hb2')==='1'}catch(e){return false}})();
let hbSig='';function hotbarStep(){const show=bisaAlat()&&S.tut>=3;const el=$('hotbar');el.classList.toggle('hide',!show);document.body.classList.toggle('hb',show);if(!show)return;const sl=seedList();
 if(MODE.startsWith('b:')&&!sl.includes(MODE.slice(2)))MODE='auto';const sig=MODE+'|'+sl.map(k=>k+S.inv[k+'_b']).join(',');
 const sig2=sig+(hbBuka?'|b':'|t');if(sig2===hbSig)return;hbSig=sig2;el.classList.toggle('tutup',!hbBuka);
 const cur=MODE.startsWith('b:')?[CROP[MODE.slice(2)].ic,CROP[MODE.slice(2)].nm]:(MODES.find(m=>m[0]===MODE)||MODES[0]).slice(1);
 const tg=`<button class="hbTog" data-t="1"><b>${hbBuka?'✕':'🧰'}</b>${hbBuka?'Tutup':'Alat ▲'}</button>`;
 el.innerHTML=tg+(hbBuka?MODES.map(([k,ic,nm])=>`<button data-m="${k}" class="${k==='auto'?'oto ':''}${MODE===k?'on':''}"><b>${ic}</b>${nm}</button>`).join('')+(sl.length?'<i></i>':'')+sl.map(k=>`<button data-m="b:${k}" class="${MODE==='b:'+k?'on':''}"><b>${CROP[k].ic}</b>${CROP[k].nm}<em>${S.inv[k+'_b']}</em></button>`).join(''):'');
 el.querySelector('[data-t]').onclick=()=>{hbBuka=!hbBuka;try{localStorage.setItem('ks_hb2',hbBuka?'1':'0')}catch(e){}hbSig='';sfx('pop');hotbarStep()};
 el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{MODE=b.dataset.m;hbSig='';sfx('pop');buzz(10);if(MODE.startsWith('b:'))S.sel=MODE.slice(2);hotbarStep();hintT=1})}
function pintarMode(T){const m=MODE;if(m==='auto')return null;const D=nm=>({ic:'🚫',nm,k:'diam'});
 if(m==='cangkul')return T.c?D('Ada tanaman'):T.t?D('Bersihin dulu'):T.til?{ic:'↩️',nm:'Ratain',k:'alat',run:()=>pakaiAlat('cangkul')}:{ic:'⛏️',nm:'Gemburin',k:'alat',al:'cangkul',run:()=>pakaiAlat('cangkul')};
 if(m==='siram')return {ic:'💧',nm:'Siram',k:'alat',al:'siram',run:()=>pakaiAlat('siram')};
 if(m==='sabit')return T.t==='weed'?{ic:'🌾',nm:'Babat',k:'alat',run:()=>pakaiAlat('sabit')}:T.c&&!T.c.ripe?{ic:'✂️',nm:'Babat bibit',k:'alat',run:()=>pakaiAlat('sabit')}:D('Nggak ada rumput');
 if(m==='kapak')return T.t==='stump'?{ic:'🪓',nm:'Tebang',k:'alat',run:()=>pakaiAlat('kapak')}:D('Nggak ada kayu');
 if(m==='palu')return T.t==='rock'?{ic:'🔨',nm:'Pecahin',k:'alat',run:()=>pakaiAlat('palu')}:D('Nggak ada batu');
 if(m.startsWith('b:')){const k=m.slice(2);return T.til&&!T.c&&S.inv[k+'_b']>0?{ic:CROP[k].ic,nm:'Tanam '+CROP[k].nm,k:'alat',al:'tanam',b:k,run:()=>{S.sel=k;usePakai()}}:D(T.c?'Udah ada tanaman':'Gemburin dulu')}return null}

// ---------- ⏳ TAHAN TOMBOL = 3 PETAK SEKALIGUS ----------
function petakArea(al){{const L=tutTiles();if(L.length&&L[0][2]<2.6)return L.slice(0,3).map(t=>[t[0],t[1]])}const [x,z]=target(),fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);const d=Math.abs(fx)>Math.abs(fz)?[Math.sign(fx),0]:[0,Math.sign(fz)],q=[-d[1],d[0]];
 return al==='cangkul'?[[x,z],[x+d[0],z+d[1]],[x+2*d[0],z+2*d[1]]]:[[x-q[0],z-q[1]],[x,z],[x+q[0],z+q[1]]]}
function casP(){return CHG&&CHG.on?Math.min(1,(performance.now()-CHG.t1)/650):0}
function mulaiCas(c){if(!bisaAlat())return;CHG={c,on:1,t1:performance.now(),full:0};if(c.al==='tanam')S.sel=c.b;else{S.sel=null;S.tool=TIX(c.al)}hud();$('bAksi').classList.add('cas')}
function casStep(){if(!CHG||!CHG.on)return;const p=casP(),nw=performance.now()/1000;$('bAksi').style.setProperty('--cas',Math.round(p*360)+'deg');gesLokal('angkat',.25);P.ex=p>=1?'ngeden2':'ngeden';P.exT=nw+.25;P.getar=p;if(p>=1&&Math.random()<.25)burst(P.x+(Math.random()-.5)*.6,.05,P.z+(Math.random()-.5)*.6,['#C49A6C','#E8D5B0'],2,.6,.8,.04);if(p>=1&&!CHG.full){CHG.full=1;sfx('pop');buzz(25);$('bAksi').classList.add('penuh')}}
function lepasCas(){const C=CHG;CHG=null;P.getar=0;const b=$('bAksi');b.classList.remove('cas','penuh');b.style.removeProperty('--cas');P.gesT=0;if(!C||!C.on)return;if(!bisaAlat())return;if(!C.full)return jalanin(C.c);
 const L=petakArea(C.c.al),e0=S.E;MASAL=1;let ok=0;try{for(const [x,z] of L){if(!ti(x,z))continue;TGT=[x,z];if(C.c.al==='tanam'){if(!(S.inv[C.c.b+'_b']>0))break;S.sel=C.c.b}else{S.sel=null;S.tool=TIX(C.c.al)}const T=ti(x,z),before=JSON.stringify(T);usePakai();if(JSON.stringify(T)!==before)ok++}}finally{TGT=null;MASAL=0}
 SHAKE=.18;P.getar=0;P.ex='semangat';P.exT=performance.now()/1000+.9;gesMe(C.c.al==='siram'?'kasih':'palu',.5);floatTxt(C.c.al==='cangkul'?'HYAA!':C.c.al==='siram'?'BYUR!':'SREK!',P.x,2.1,P.z);const [tx,tz]=L[Math.min(1,L.length-1)]||[Math.floor(P.x),Math.floor(P.z)];burst(tx+.5,.3,tz+.5,C.c.al==='siram'?['#8FD3FF','#FFFFFF']:['#8B5A2B','#C49A6C'],18,1.8,2.2,.06);hud();
 const nm={cangkul:'digemburin',siram:'disiram',tanam:'ketanem'}[C.c.al];toast(ok?'✨ '+ok+' petak '+nm+' sekaligus!':'Petaknya nggak ada yang bisa '+nm)}

// ---------- 👤 PROFIL WARGA ----------
function jabatanGue(){const u=ME.u;if(u==='immanuelragil')return ['👑','President Kota Seni'];if(u==='alvaro.alifiandra')return ['🪑','Mantan Wakil Presiden'];if(DON.donatur.has(u))return ['💛','Donatur Kota'];if(S.seni)return [SENI[S.seni].ic,'Seniman '+SENI[S.seni].nm];return ['🏡','Warga Baru']}
function profil(){const xp=S.xp||0,l=lvOf(xp),a=LVXP[l-1]||0,b=LVXP[l]||a,pxp=l>=LVXP.length?100:Math.round((xp-a)/(b-a)*100);const [ji,jn]=jabatanGue();const q=tgl(S.day),E=Math.round(S.E),EM=EMAX(),pe=Math.round(E/EM*100);
 const kond=pe>=70?['😄','Segar bugar']:pe>=40?['🙂','Agak capek']:pe>=15?['😓','Capek, butuh roti/tidur']:['🥵','Hampir pingsan!'];
 const bar=(p,c)=>`<i class="pfBar"><b style="width:${Math.max(0,Math.min(100,p))}%;background:${c}"></b></i>`;
 const T=S.tiles||[],gar=T.filter(t=>t.til).length,tnm=T.filter(t=>t.c).length,siap=T.filter(t=>t.c&&t.c.ripe).length,rin=T.filter(t=>t.t).length;
 let brg=0,kry=0;for(const k in S.inv){brg+=S.inv[k];if(ITEM[k]&&ITEM[k].karya)kry+=S.inv[k]}const bj=Object.keys(S.inv).filter(k=>/_b$/.test(k)).reduce((n,k)=>n+S.inv[k],0);
 const al=S.alat,idle=al?S.day-al.last:0,alKond=!al?'—':idle>=3?'⚠️ Berdebu ('+idle+' hari nggak dipakai)':'✨ Terawat';
 const misi=MISI&&S.misi?Object.keys(S.misi.d||{}).length:0;const bd=S.bday?MUSIM[S.bday.m]+' hari '+S.bday.d:'Belum diisi';const lg=(S.login&&S.login.s)||0;
 const ava=(window.AVA&&AVA.svg)?AVA.svg(PR):'';
 panel('👤 PROFIL',`<div class="pfHead"><div class="pfAva">${ava}</div><div class="pfId"><b>@${ME.u==='tamu'?'tamu':ME.u}</b><span class="pfJab">${ji} ${jn}</span><span class="pfLv">⭐ Lv${l} · ${GELAR[l-1]}</span>${bar(pxp,'#B388FF')}<small>${l>=LVXP.length?'Level tertinggi!':xp+' / '+b+' XP ke Lv'+(l+1)}</small></div></div>
 <div class="pfSec"><h4>💪 Kondisi badan</h4><div class="pfRow"><span>${kond[0]} ${kond[1]}</span><b>${E}/${EM}</b></div>${bar(pe,pe>=40?'#5BE37D':pe>=15?'#FFB020':'#FF5A5A')}<div class="pfRow"><span>🗓️ Hari di kota</span><b>${MUSIM[q.m]} · Hari ${q.d} (ke-${S.day})</b></div><div class="pfRow"><span>🎂 Ulang tahun</span><b>${bd}</b></div><div class="pfRow"><span>🔥 Login beruntun</span><b>${lg} hari</b></div></div>
 <div class="pfSec"><h4>🎨 Seni</h4><div class="pfRow"><span>Jalur</span><b>${S.seni?SENI[S.seni].ic+' '+SENI[S.seni].nm:'Belum milih (ke Studio)'}</b></div>${al?`<div class="pfRow"><span>${SENI[S.seni].alat}</span><b>${alKond}</b></div><div class="pfRow"><span>Hari berkarya</span><b>${al.n||0} hari</b></div>`:''}<div class="pfRow"><span>Karya di tas</span><b>${kry}</b></div></div>
 <div class="pfSec"><h4>🌾 Kebun</h4><div class="pfGrid"><div><b>${gar}</b><small>petak digarap</small></div><div><b>${tnm}</b><small>tanaman</small></div><div><b>${siap}</b><small>siap panen</small></div><div><b>${rin}</b><small>rintangan</small></div></div><div class="pfRow"><span>🌱 Benih</span><b>${bj} biji</b></div>${S.kandang?`<div class="pfRow"><span>🐔 Ayam</span><b>${S.ayam||0} ekor</b></div>`:''}</div>
 <div class="pfSec"><h4>💰 Harta</h4><div class="pfRow"><span>Koin</span><b>💰 ${S.money}</b></div><div class="pfRow"><span>Isi tas</span><b>${brg} barang</b></div><div class="pfRow"><span>Rumah</span><b>Tingkat ${S.rumah||1}</b></div></div>
 ${S.tut>=99?'<button class="pri" id="bUbahAva">✏️ Ubah avatar</button>':''}<button class="ghost" id="bPfTas">🎒 Lihat tas</button>${ME.tok?'<button class="ghost" id="bPfTamu">📖 Buku tamu gue</button><button class="ghost" id="bPfHias">🎨 Hias rumah</button>':''}`);if($('bPfHias'))$('bPfHias').onclick=()=>{closePanel();panelHias()};if($('bPfTamu'))$('bPfTamu').onclick=()=>panelTamu(ME.u);
 if($('bUbahAva'))$('bUbahAva').onclick=()=>{closePanel();bikinAvatar(()=>{})};$('bPfTas').onclick=()=>{closePanel();openTas()}}

// ---------- 🧭 PANDUAN TUTORIAL: kartu langkah + tombol berkedip ----------
function tutHitung(f){let n=0;for(let x=ST.x0;x<ST.x1;x++)for(let z=ST.z0;z<ST.z1;z++)if(f(ti(x,z)))n++;return n}
function tutInfo(){const s=S.tut;
 if(s==0)return {ic:'💬',nm:'Sapa President',d:'Jalan ke bapak berjas yang ada panah kuningnya'};
 if(s==1)return {ic:'🌿',nm:'Cabut rumput liar',n:2-tutHitung(T=>T.t=='weed'),of:2,d:'Jalan ke panah kuning, pencet tombol bulet'};
 if(s==2)return {ic:'⛏️',nm:'Gemburin 3 petak',n:tutHitung(T=>T.til),of:3,d:'Deketin kotak kuning, TAHAN tombol bulet',tahan:1};
 if(s==3)return {ic:'🥕',nm:'Tanam benih wortel',n:tutHitung(T=>T.c),of:3,d:'Deketin kotak kuning, TAHAN tombol bulet',tahan:1};
 if(s==4)return {ic:'💧',nm:'Siram 3 petak',n:tutHitung(T=>T.wet&&T.til),of:3,d:'Deketin kotak kuning, TAHAN tombol bulet',tahan:1};
 if(s==5)return {ic:'🧺',nm:'Panen wortel',n:3-tutHitung(T=>T.c&&T.c.ripe),of:3,d:'Deketin wortelnya, pencet tombol bulet'};
 if(s==6)return {ic:'📦',nm:'Masukin ke Kotak Jual',d:'Kotak jual di depan rumah lo. Langsung dapet koin!'};return null}
let tutLast='';
function tutStep(){const el=$('tutCard');if(!el)return;if(S&&S.tut>=99&&!TIDUR&&panduKini())return panduKartu(el);if(!S||S.tut>=99||TIDUR){el.classList.add('hide');$('bAksi').classList.remove('ajak');return}
 const I=tutInfo();if(!I){el.classList.add('hide');return}const tg=TUT.target();const dk=tg&&Math.hypot(tg[0]-P.x,tg[2]-P.z)<1.9;
 const pct=I.of?Math.round(Math.min(I.n,I.of)/I.of*100):0;
 const h=`<div class="tcTop"><b>LANGKAH ${S.tut+1}/7</b>${I.of?`<span>${Math.min(I.n,I.of)}/${I.of}</span>`:''}</div><div class="tcNm">${I.ic} ${I.nm}</div>${I.of?`<i class="tcBar"><b style="width:${pct}%"></b></i>`:''}<div class="tcD">${dk&&!UI.busy?'👇 Pencet tombol bulet kanan bawah':I.d}</div>`;
 if(h!==tutLast){tutLast=h;el.innerHTML=h}el.classList.remove('hide');$('bAksi').classList.toggle('ajak',!!dk&&!UI.busy)}
// ---------- 🧭 PANDUAN WARGA BARU: 7 langkah habis tutorial ----------
const PANDU=[
 {id:'koin',ic:'⛲',nm:'Lempar koin di air mancur',d:'Ke alun-alun kota, deketin air mancur, pencet tombol bulet',ok:()=>!!S.harapan,p:()=>[PLAZA[0],PLAZA[1]+2.6],h:50,lagi:'Tiap hari bisa lempar sekali, hadiahnya acak!'},
 {id:'rumah',tok:1,ic:'🏡',nm:'Pilih rumah lo',d:'Pencet 🧭 Pergi → Ke Rumah gue, pilih rumah kosong (gratis)',ok:()=>!!myHouseInfo(),run:()=>daftarRumah(senikuCl()),h:80,lagi:'Rumah lo pintu ke lahan, dan bisa dihias.'},
 {id:'hias',tok:1,butuh:['rumah'],ic:'🎨',nm:'Desain rumah lo',d:'Ke depan rumah lo, ketuk pintunya → 🎨 Hias rumah. Ganti warna cat, atap, atau taruh taman',ok:()=>!!S.hiasOk,p:()=>{const h=myHouseInfo();return h?[h.x,h.z+2.2]:PLAZA},h:80,lagi:'Rumah lo bisa dihias kapan aja, makin keren makin banyak yang mampir!'},
 {id:'seni',toko:'studio',ic:'🎨',nm:'Pilih jalur seni di Studio',d:'Masuk Studio (sebelah Toko Benih), pilih seni lo',ok:()=>!!S.seni,p:()=>[SHOP.studio.door[0],SHOP.studio.door[1]+1],h:100,lagi:'Seni = cara utama lo cari duit & terkenal di Kota Seni.'},
 {id:'karya',toko:'studio',ic:'✨',nm:'Bikin karya pertama',d:'Masuk Studio, pencet 🎁 Gratis! (bahan ditanggung), terus mainin mini-gamenya',ok:()=>!!S.pk1,p:()=>[SHOP.studio.door[0],SHOP.studio.door[1]+1],h:100,lagi:'Karya bisa dijual, dipajang, atau buat pesanan warga.'},
 {id:'pesan',butuh:['karya'],ic:'📜',nm:'Antar 1 pesanan warga',d:'Menu → Pesanan warga → Antar. Ikutin panah, kasih ke orangnya',ok:()=>!!(S.pesan&&S.pesan.L.some(x=>x.ok)),run:()=>panelPesanan(),h:100,lagi:'Tiap hari ada 3 pesanan baru, bayarannya gede!'},
 {id:'galeri',tok:1,butuh:['karya','rumah'],ic:'🖼️',nm:'Pajang karya di rumah',d:'Ke rumah lo, ketuk pintunya → Galeri karya',ok:()=>!!(S.hias&&S.hias.pakai&&(S.hias.pakai.galeri||[]).some(Boolean)),p:()=>{const h=myHouseInfo();return h?[h.x,h.z+1.7]:PLAZA},h:100,lagi:'Warga yang lewat bisa ❤️ galeri lo = XP.'},
 {id:'daftar',demo:1,ic:'📲',nm:'Simpen progres lo',d:'Daftar pakai IG (gratis), progres demo ikut kebawa',ok:()=>!ME.guest,run:()=>ajakDaftar(),h:0,lagi:''},
 {id:'benih',toko:'benih',ic:'🌱',nm:'Beli benih di Toko Benih',d:'Masuk Toko Benih, beli benih yang lagi musim',ok:()=>!!S.beliBenih,p:()=>[SHOP.benih.door[0],SHOP.benih.door[1]+1],h:80,lagi:'Tanam, siram sekali, tunggu, panen, jual. Ulangin!'}];
const panduList=()=>{const L=PANDU.filter(L=>!(L.tok&&!ME.tok)&&!(L.demo&&!ME.guest));const d=L.findIndex(x=>x.demo);if(d>=0)L.push(L.splice(d,1)[0]);return L};
function panduKini(){if(!S||S.tut<99)return null;if(typeof S.pandu==='number'){S.pDone=S.pDone||{};PANDU.slice(0,S.pandu).forEach(x=>S.pDone[x.id]=1);delete S.pandu}const D=S.pDone,L=D?panduList().filter(x=>!D[x.id]):panduList();if(!L.length)return null;const siap=x=>!(x.butuh||[]).some(b=>!(D||{})[b]&&panduList().some(y=>y.id===b));return L.find(x=>x.id!==S.pTunda&&siap(x))||L.find(siap)||L[0]}
let panduT=0,panduLast='';
const tokoTutup=L=>L.toko&&!isOpen(SHOP[L.toko]);
function panduStep(dt){panduT+=dt;if(panduT<.5)return;panduT=0;if(!S||S.tut<99||UI.dlg)return;
 if(!S.pDone){S.pDone={};for(const L of PANDU)if(L.ok())S.pDone[L.id]=1;save();if(panduKini())panduArah();return}
 for(const L of panduList()){if(S.pDone[L.id]||!L.ok())continue;S.pDone[L.id]=1;if(S.pTunda===L.id)S.pTunda=null;S.money+=L.h;tambahXP(15);hud();sfx('koin');coinFly(L.h);save();const N=panduKini();
  if(N){toast('✅ '+L.nm+'! +💰'+L.h+' · '+L.lagi);setTimeout(panduArah,1500)}else if(!S.pFin){S.pFin=1;WAY=null;setTimeout(()=>{sfx('juara');burst(P.x,1.6,P.z,['#FFD23F','#FF5FA2','#7FC8D8'],30,2,3.2,.08);gesMe('hore',2);say(['🎉 Lo resmi jadi WARGA KOTA SENI!','Tiap hari: siram, bikin karya, antar pesanan, lempar koin. Sisanya temuin sendiri ya!'],'PRESIDENT')},800)}return}}
function panduArah(){const L=panduKini();if(!L)return;if(L.p){const q=L.p();WAY={ic:L.ic,nm:L.nm,p:q,pandu:1}}else WAY=null}
function panduKartu(el){const L=panduKini(),tot=panduList().length,sdh=panduList().filter(x=>S.pDone&&S.pDone[x.id]).length,tt=tokoTutup(L),lain=panduList().some(x=>!(S.pDone||{})[x.id]&&x!==L&&!tokoTutup(x)&&!(x.butuh||[]).some(b=>!(S.pDone||{})[b]));
 const d=tt?`⏰ ${SHOP[L.toko].nm} lagi tutup (buka ${SHOP[L.toko].open[0]}.00–${SHOP[L.toko].open[1]}.00${L.toko==='benih'?', libur tiap hari ke-7':''}).`:L.d;
 const go=tt?(lain?'👉 ketuk: kerjain langkah lain dulu':'👉 tidur dulu, besok pagi lanjut'):'👉 ketuk kartu ini buat '+(L.run?'buka':'diarahin');
 const h=`<div class="tcTop"><b>PANDUAN ${sdh+1}/${tot}</b><span>+💰${L.h}</span></div><div class="tcNm">${L.ic} ${L.nm}</div><i class="tcBar"><b style="width:${Math.round(sdh/tot*100)}%"></b></i><div class="tcD">${d}</div><div class="tcGo">${go}</div>`;
 if(h!==panduLast){panduLast=h;el.innerHTML=h;el.onclick=()=>{if(UI.busy)return;el.classList.add('buka');clearTimeout(el._b);el._b=setTimeout(()=>el.classList.remove('buka'),6000);const L2=panduKini();if(!L2)return;
  if(tokoTutup(L2)){if(panduList().some(x=>!(S.pDone||{})[x.id]&&x!==L2&&!tokoTutup(x)&&!(x.butuh||[]).some(b=>!(S.pDone||{})[b]))){S.pTunda=L2.id;panduLast='';panduArah();sfx('pop');toast('⏭️ Oke, lanjut: '+panduKini().nm)}else toast('😴 Masuk rumah, tidur di kasur biar langsung pagi');return}
  if(L2.run)return L2.run();panduArah();const q=WAY&&WAY.p;if(q&&q[0]>16.4&&(zonaNow()!=='kota'||TOKO||INSIDE))keKotaCepat();else if(q&&q[0]<16.4&&zonaNow()!=='rumah')keLahanGue();toast('📍 Ikutin panah kuning ke: '+L2.nm)}}
 el.classList.remove('hide');$('bAksi').classList.remove('ajak')}
// ---------- 📍 TUJUAN (pilih dari peta, panah nuntun) ----------
let WAY=null;
const TUJUAN=[['🌱','Toko Benih',()=>SHOP.benih.door],['🥐','Toko Roti',()=>SHOP.roti.door],['🎨','Studio',()=>SHOP.studio.door],['⛲','Alun-alun',()=>PLAZA],['🎤','Panggung Festival',()=>[PTURUN[0],PTURUN[1]]],['🖼️','Pameran',()=>[PAPAN.pameran[0],PAPAN.pameran[1]+.8]],['🛍️','Pasar',()=>[PAPAN.pasar[0],PAPAN.pasar[1]+.8]],['💛','Tugu Donatur',()=>[TUGU[0],TUGU[1]-.9]],['🏘️','Kompleks warga',()=>[GERBANGK[0],GERBANGK[1]-.4]],['🚌','Halte bus',()=>HALTEK],['📡','Menara Siaran',()=>[MENARADOOR[0],MENARADOOR[1]+.6]],['🏠','Rumah gue',()=>{const h=myHouse();return [h.x,h.z+1.7]}],['🌾','Lahan gue',()=>[8,6]],['🎣','Danau Kota',()=>[36.5,17.2]]];
function setWay(i){const q=TUJUAN[i];WAY={ic:q[0],nm:q[1],p:q[2]()};toast('📍 Tujuan: '+q[1]+'. Ikutin panah kuning!');sfx('pop')}
function wayChip(){let el=$('wayChip');const on=WAY&&S&&!UI.busy&&!INSIDE&&!TOKO&&!OVR&&!SHOW;if(!on){if(el)el.classList.add('hide');return}if(!el){el=document.createElement('div');el.id='wayChip';el.innerHTML='<i>⬆</i><span></span>';document.body.appendChild(el)}el.classList.remove('hide');const dx=WAY.p[0]-P.x,dz=WAY.p[1]-P.z,d=Math.hypot(dx,dz),s=Math.sin(cam.yaw),c=Math.cos(cam.yaw),a=Math.atan2(dx*c-dz*s,-dx*s-dz*c);el.firstChild.style.transform='rotate('+a+'rad)';const tx=(WAY.ic||'📍')+' '+(WAY.nm||'Tujuan')+' · '+(d<1.5?'di sini':Math.round(d)+' m');if(el.lastChild.textContent!==tx)el.lastChild.textContent=tx}
function wayStep(){wayChip();if(!WAY||!S)return;const p=WAY.p,lahan=p[0]<16.4,disini=lahan?zonaNow()==='rumah'&&!INSIDE:zonaNow()==='kota'&&!INSIDE&&!TOKO;if(disini&&Math.hypot(p[0]-P.x,p[1]-P.z)<1.8){toast(WAY.pandu?'📍 Sampai! '+(panduKini()?panduKini().d:''):'📍 Sampai di '+WAY.nm+'!');WAY=null;sfx('koin')}}

// ---------- 🐔 DALAM KANDANG: kasih makan, angkat ayam, ambil telur ----------
let AYAMS=[],HELD=null;
function kR(){return TROOM.kandang}
function siapAyam(){const R=kR();AYAMS=[];HELD=null;for(let i=0;i<(S.ayam||0);i++)AYAMS.push({i,x:R.x-2+Math.random()*4,z:R.z-.6+Math.random()*2.2,yaw:Math.random()*6,tx:0,tz:0,w:0,mk:0});for(const a of AYAMS){a.tx=a.x;a.tz=a.z}}
function sarang(){const R=kR();return [0,1,2,3].map(i=>[R.x-2.4+i*1.6,R.z-R.d/2+.55])}
function palungP(){const R=kR();return [R.x-2.3,R.z+.9]}
// 1 ayam = 1 wadah pakan kecil, berjejer di dinding timur
function wadahP(i){const R=kR();return [R.x+R.w/2-.55,R.z-1.25+i*.95]}
function wadahDeket(){for(let i=0;i<Math.max(1,S.ayam||0);i++){const w=wadahP(i);if(near([w[0]-.6,w[1]],1.0))return w}return null}
function karungP(){const R=kR();return [R.x-1.05,R.z+.75]}
function ayamBebas(x,z){const R=kR();if(x<R.x-R.w/2+.35||x>R.x+R.w/2-.35||z<R.z-R.d/2+1.15||z>R.z+R.d/2-.4)return false;for(const [cx,cz,w,d] of tokoSolid(R))if(Math.abs(x-cx)<w/2+.12&&Math.abs(z-cz)<d/2+.12)return false;return true}
let idleT=0,idleX=0,idleZ=0;function idleStep(dt){if(!S||UI.busy||BUS||TIDUR)return idleT=0;if(Math.hypot(P.x-idleX,P.z-idleZ)>.05||(P.gesT||0)>performance.now()/1000){idleX=P.x;idleZ=P.z;idleT=0;return}idleT+=dt;if(idleT>9){idleT=-6-Math.random()*6;const g=S.E<40?['lemas']:['angkat','lambai'];if(g[0]==='lemas')P.ex='lemas',P.exT=performance.now()/1000+2;else gesLokal?gesLokal(g[Math.floor(Math.random()*g.length)],1.3):0}}
let burungT=5;function burungStep(dt){if(INSIDE||TOKO||(S&&S.cuaca==='hujan'))return;const h=hourNow();if(h<6||h>=17)return;burungT-=dt;if(burungT<=0){burungT=7+Math.random()*12;sfx('burung')}}
let ayamT=2;function ayamStep(dt){ayamT-=dt;if(ayamT<=0&&(S.ayam||0)>0){ayamT=3+Math.random()*6;sfx('ayam')}const R=kR(),pl=palungP();if(AYAMS.length!==(S.ayam||0))siapAyam();
 for(const a of AYAMS){if(a===HELD){a.x=P.x;a.z=P.z;a.yaw=P.yaw;continue}if(Math.hypot(a.x-P.x,a.z-P.z)<1.7&&!a.mk){a.tx=a.x;a.tz=a.z;a.yaw=Math.atan2(P.x-a.x,P.z-a.z);continue}a.w-=dt;
  if(a.w<=0){if(((S.pakan||0)+(S.palung||0))>0&&Math.random()<.55){const w=wadahP(a.i);a.tx=w[0]-.38;a.tz=w[1];a.mk=1}else{a.mk=0;for(let k=0;k<8;k++){const x=R.x-3+Math.random()*6,z=R.z-1.6+Math.random()*3.6;if(ayamBebas(x,z)){a.tx=x;a.tz=z;break}}}a.w=2+Math.random()*3.5}
  const dx=a.tx-a.x,dz=a.tz-a.z,d=Math.hypot(dx,dz);if(d>.06){const st=Math.min(d,(a.mk?1.4:.9)*dt);const nx=a.x+dx/d*st,nz=a.z+dz/d*st;if(ayamBebas(nx,nz)||!ayamBebas(a.x,a.z)){a.x=nx;a.z=nz}else a.w=0;a.yaw=Math.atan2(dx,dz)}else if(a.mk)a.yaw=Math.PI/2}}
function ayamGfx(x,y,z,yw,t,i,held,patuk,jago){const bob=held?0:Math.abs(Math.sin(t*6+i))*.02,pk=patuk?Math.max(0,Math.sin(t*9+i))*.13:0;const W=m=>M.mul(M.chain(M.T(x,y+bob,z),M.RY(yw)),m);const NC={cast:false};
 const c=jago?'#F2EDE2':AYAMW[i%AYAMW.length],c2=jago?'#C9773B':c==='#3B3532'?'#2A2522':c==='#F5F1E8'||c==='#F2EDE2'||c==='#EDE3CF'?'#E4DDD0':'#9A5328',merah='#D32F2F';
 // badan, dada, leher, kepala
 D(G.sph,W(M.chain(M.T(0,.25,-.03),M.RX(.18),M.S(.15,.14,.21))),c);D(G.sph,W(M.chain(M.T(0,.22,.09),M.S(.125,.13,.12))),c,NC);
 D(G.sph,W(M.chain(M.T(0,.33-pk*.5,.12+pk*.4),M.RX(.3+pk*2),M.S(.07,.11,.07))),jago?'#E6A23C':c,NC);
 const hy=.43-pk,hz=.17+pk*.7;D(G.sph,W(M.chain(M.T(0,hy,hz),M.S(.068,.072,.075))),jago?'#E6A23C':c,NC);
 // jengger, pial, paruh, mata
 for(let k=0;k<3;k++)D(G.sph,W(M.chain(M.T(0,hy+.07+(k===1?.012:0),hz-.035+k*.03),M.S(.018,jago?.05:.032,.024))),merah,NC);
 D(G.sph,W(M.chain(M.T(0,hy-.06,hz+.05),M.S(.02,jago?.04:.03,.018))),merah,NC);
 D(G.box,W(M.chain(M.T(0,hy-.012,hz+.075),M.RX(.25),M.S(.026,.02,.05))),'#F2B233',NC);
 if(!LITE)for(const s2 of [-1,1])D(G.sph,W(M.chain(M.T(s2*.05,hy+.012,hz+.035),M.S(.013,.013,.013))),'#151515',NC);
 // sayap
 for(const s2 of [-1,1])D(G.sph,W(M.chain(M.T(s2*.13,.26,-.03),M.RZ(s2*(held?.7+Math.sin(t*22)*.6:.08)),M.RX(.15),M.S(.045,.1,.16))),c2,NC);
 // ekor
 const ek=jago?['#1E4D3A','#2B2B2B','#8B2E1E']:[c2,c,c2];for(let k=0;k<3;k++)D(G.sph,W(M.chain(M.T((k-1)*.04,.38+(jago?.04:0),-.2),M.RX(-.75+(k-1)*.12),M.RZ((k-1)*.3),M.S(.035,jago?.2:.12,.065))),ek[k],NC);
 // kaki
 if(!held){const lg=patuk?0:Math.sin(t*10+i)*.025;for(const s2 of [-1,1]){D(G.box,W(M.chain(M.T(s2*.05,0,lg*s2),M.S(.018,.13,.018))),'#E0A030',NC);D(G.box,W(M.chain(M.T(s2*.05,.002,.03+lg*s2),M.S(.05,.012,.07))),'#E0A030',NC)}}}
function kandangRoom(t){const R=kR(),X=R.x,Z=R.z,W=R.w,Dd=R.d,NC={cast:false};D(G.box,M.chain(M.T(X,-.6,Z),M.S(60,.5,60)),'#1E1610',NC);
 bx(X,0,Z,W,.04,Dd,'#D9C08A',NC);for(let k=0;k<26;k++){const a=k*2.4,r=(k*.37)%1;bx(X-W/2+.4+((k*1.37)%1)*(W-.8),.045,Z-Dd/2+1+r*(Dd-1.4),.5,.01,.06,'#C4A35E',NC)}
 bx(X,0,Z-Dd/2-.05,W+.2,2.4,.1,R.dd);bx(X-W/2-.05,0,Z,.1,2.4,Dd+.2,R.dd);bx(X+W/2+.05,0,Z,.1,2.4,Dd+.2,R.dd);for(let k=-3;k<=3;k++)bx(X+k*1,0,Z-Dd/2+.01,.06,2.4,.04,'#8E5A3B',NC);
 bx(X-W/4-.6,0,Z+Dd/2+.05,W/2-1.2,.6,.1,R.dd);bx(X+W/4+.6,0,Z+Dd/2+.05,W/2-1.2,.6,.1,R.dd);bx(X,0,Z+Dd/2-.3,1.4,.02,.7,'#8E5A3B',NC);
 D(G.box,M.chain(M.T(X,1.85,Z-Dd/2+.03),M.S(3.4,.5,.04)),'#FFFFFF',{tex:sign('🐔 '+(S.ayam||0)+' ayam · pakan cukup '+(S.ayam?Math.floor((S.pakan||0)/S.ayam)*4:0)+' jam','#FFE8A3'),em:.5,cast:false});
 // sarang + telur
 const SR=sarang(),ST=telurSarang();SR.forEach(([nx,nz],k)=>{bx(nx,0,nz,1.3,.5,.85,'#8E5A3B');D(G.cyl16,M.chain(M.T(nx,.5,nz+.05),M.S(.45,.1,.34)),'#E6C877',{});const n=Math.min(3,ST[k]);for(let e=0;e<n;e++)D(G.sph,M.chain(M.T(nx-.16+e*.16,.66,nz+.08+(e%2)*.06),M.S(.075,.095,.075)),'#FFF6E0',{em:.25,cast:false})});
 // dinding papan, jendela, lampu gantung, tenggeran, jerami
 for(let k=1;k<10;k++){bx(X,k*.24,Z-Dd/2+.005,W,.012,.01,'#9C6B42',NC);bx(X-W/2+.005,k*.24,Z,.01,.012,Dd,'#9C6B42',NC);bx(X+W/2-.005,k*.24,Z,.01,.012,Dd,'#9C6B42',NC)}
 for(const wx of [X-1.6,X+1.6]){bx(wx,1.2,Z-Dd/2+.02,.9,.6,.04,'#7A4B22');bx(wx,1.23,Z-Dd/2+.045,.78,.5,.02,'#FFF3C4',{em:.7,cast:false});bx(wx,1.23,Z-Dd/2+.06,.03,.5,.01,'#7A4B22',NC);D(G.box,M.chain(M.T(wx,.62,Z-Dd/2+1.0),M.RX(-.55),M.S(.8,.02,2.0)),'#FFF6C4',{em:.5,alpha:.1,cast:false})}
 bx(X,2.35,Z,.03,.4,.03,'#333',NC);D(G.sph,M.chain(M.T(X,1.95,Z),M.S(.16,.12,.16)),'#FFE7A0',{em:1.3,cast:false});D(G.cyl16,M.chain(M.T(X,2.0,Z),M.S(.24,.08,.24)),'#3A3A3A',NC);
 for(const q of [-1,1])bx(X-.6+q*.9,0,Z-.2,.07,.7,.07,'#7A4B22');bx(X-.6,.68,Z-.2,1.9,.06,.06,'#A0703F');
 for(const [hx,hz] of [[X-2.9,Z-.9],[X-2.9,Z-.35]]){bx(hx,0,hz,.85,.45,.5,'#E2C27A');for(const y of [.15,.3])bx(hx,y,hz+.255,.85,.02,.01,'#B8954A',NC)}bx(X-2.9,.45,Z-.62,.85,.42,.5,'#E9CC85');
 for(let k=0;k<40;k++){const u=(k*.618)%1,v=(k*.381+.3)%1;D(G.box,M.chain(M.T(X-W/2+.3+u*(W-.6),.05,Z-Dd/2+1.1+v*(Dd-1.6)),M.RY(k*1.7),M.S(.24,.008,.02)),k%3?'#E2C27A':'#CFAE62',NC)}
 // wadah pakan kecil, 1 per ayam (ada nomornya)
 const tot=(S.pakan||0)+(S.palung||0),na=Math.max(1,S.ayam||0);for(let i=0;i<na;i++){const [wx,wz]=wadahP(i);D(G.cyl16,M.chain(M.T(wx,0,wz),M.S(.26,.16,.26)),'#8E5A3B');D(G.cyl16,M.chain(M.T(wx,.15,wz),M.S(.28,.025,.28)),'#6B4423',NC);
  if(tot>i)for(let k=0;k<6;k++)D(G.sph,M.chain(M.T(wx+Math.cos(k)*.1,.16,wz+Math.sin(k)*.1),M.S(.09,.04,.09)),'#E9C46A',NC);
  D(G.box,M.chain(M.T(wx+.3,.55,wz),M.RY(-Math.PI/2),M.S(.32,.2,.02)),'#FFFFFF',{tex:sign('🐔'+(i+1),'#FFF6E0'),em:.3,cast:false})}
 D(G.box,M.chain(M.T(X+W/2-.06,1.35,Z+.15),M.RY(-Math.PI/2),M.S(1.9,.3,.02)),'#FFFFFF',{tex:sign('🌾 PAKAN · '+tot,'#FFE8A3'),em:.5,cast:false});
 // tempat minum
 D(G.cyl16,M.chain(M.T(X+1.2,0,Z+1.6),M.S(.32,.06,.32)),'#C0392B');D(G.cyl16,M.chain(M.T(X+1.2,.06,Z+1.6),M.S(.18,.42,.18)),'#D0D6DC',{alpha:.85});D(G.cyl16,M.chain(M.T(X+1.2,.07,Z+1.6),M.S(.3,.01,.3)),'#6FA8DC',{em:.2,cast:false});
 // karung pakan kecil di pojok
 D(G.sphHi,M.chain(M.T(X-2.95,.35,Z+1.9),M.S(.32,.38,.28)),'#C9A66B',{});D(G.cyl16,M.chain(M.T(X-2.95,.7,Z+1.9),M.S(.1,.1,.1)),'#A0824C',{});
 const pl=palungP();for(const a of AYAMS){if(a===HELD)ayamGfx(P.x+Math.sin(P.yaw)*.05,1.0,P.z+Math.cos(P.yaw)*.05,P.yaw+Math.PI/2,t,a.i,true,false,a.i===0&&(S.ayam||0)>=4);else ayamGfx(a.x,0,a.z,a.yaw,t,a.i,false,a.mk&&Math.hypot(a.x-a.tx,a.z-a.tz)<.1&&((S.pakan||0)+(S.palung||0))>0,a.i===0&&(S.ayam||0)>=4)}}
function ayamDeket(){let b=null,bd=1.5;for(const a of AYAMS){if(a===HELD)continue;const d=Math.hypot(a.x-P.x,a.z-P.z);if(d<bd){bd=d;b=a}}return b}
// 🥚 telur disimpen per sarang: ambil di sarang yang ada telurnya
function telurSarang(){const tot=S.telurSiap||0;let A=Array.isArray(S.sarangT)&&S.sarangT.length===4?S.sarangT:[0,0,0,0];let sum=A.reduce((a,b)=>a+b,0);while(sum<tot){let m=0;for(let i=1;i<4;i++)if(A[i]<A[m])m=i;A[m]++;sum++}while(sum>tot){let m=-1;for(let i=3;i>=0;i--)if(A[i]>0){m=i;break}if(m<0)break;A[m]--;sum--}S.sarangT=A;return A}
function sarangDeket(){if(!(S.telurSiap>0))return null;const ST=telurSarang(),SR=sarang();let best=null,bd=9;SR.forEach((q,i)=>{const d=Math.hypot(P.x-q[0],P.z-(q[1]+.75));if(d<1.0&&ST[i]>0&&d<bd){bd=d;best=q;best.i=i}});return best}
function hintKandang(){const R=kR();if(HELD)return '⬇️ Taruh ayam';if(near(tPintu(R),1.1))return '🚪 Keluar';if(sarangDeket())return '🥚 Ambil telur';
 if(wadahDeket())return '🌾 Wadah pakan ('+(S.pakan||0)+')';
 if(ayamDeket())return '🐔 Angkat ayam';return ''}
function aksiKandang(){const R=kR();if(HELD)return taruhAyam();if(near(tPintu(R),1.1))return pindah(keluarToko,'🏡 Lahan','Keluar…');
 const q=sarangDeket();if(q){telurSarang()[q.i]--;S.telurSiap--;addInv('telur',1);sfx('pop');buzz(20);gesMe('angkat',.7);P.ex='senyum';P.exT=performance.now()/1000+1;burst(q[0],.7,q[1],['#FFF6E0','#FFD23F'],10,1,2,.05);floatTxt('+1 🥚',q[0],1.2,q[1]);toast('🥚 Telur masuk tas · sisa di sarang '+S.telurSiap);hud();return}
 if(wadahDeket())return panelPakan();
 const a=ayamDeket();if(a){HELD=a;sfx('pop');buzz(25);P.ex='ketawa';P.exT=performance.now()/1000+1.2;ciap();toast('🐔 Ayamnya keangkat! Jalan terus pencet lagi buat naruh');return}
 toast('Deketin sarang telur, wadah pakan, atau ayamnya')}
// 🌾 satu tempat pakan: stok, olah gandum, beli, kapan bertelur
function panelPakan(){const n=S.pakan||0,a=S.ayam||0,g=S.inv.gandum||0,pk=S.inv.pakan||0;
 panel('🌾 WADAH PAKAN',`<div class="say">Stok pakan: <b>${n}</b>${a?' · cukup '+Math.floor(n/a)*4+' jam buat '+a+' ayam':''}<br><small>Tiap 4 jam tiap ayam makan 1 pakan sendiri, terus bertelur.${a?' Telur berikutnya jam <b>'+jamStr(telurLagi())+'</b>.':''}</small></div>
  ${pk?`<div class="row"><div class="ic">🌾</div><div class="tx">Tuang pakan dari tas<small>punya ${pk} di tas</small></div><button id="pkTuang">Tuang</button></div>`:''}
  <div class="row"><div class="ic">🌾</div><div class="tx">Olah gandum jadi pakan<small>1 gandum = 3 pakan · punya ${g} gandum</small></div><button id="pkOlah" ${g?'':'disabled'}>Olah</button></div>
  ${n<a*2?'<div class="small">⚠️ Pakan mau habis. Beli 🌾 Pakan di Toko Benih (kota) atau tanam gandum.</div>':''}`);
 if($('pkTuang'))$('pkTuang').onclick=()=>{const k=S.inv.pakan||0;if(!k)return;S.pakan=n+k;delete S.inv.pakan;sfx('tanam');panelPakan()};
 $('pkOlah').onclick=()=>{if(!S.inv.gandum)return;S.inv.gandum--;if(!S.inv.gandum)delete S.inv.gandum;S.pakan=(S.pakan||0)+3;sfx('tanam');gesMe('palu',.5);panelPakan()}}
function taruhAyam(paksa){const a=HELD;if(!a)return;let x=P.x+Math.sin(P.yaw)*.7,z=P.z+Math.cos(P.yaw)*.7;if(!ayamBebas(x,z)){x=P.x;z=P.z}if(!ayamBebas(x,z)){const R=kR();x=R.x;z=R.z+.5}a.x=a.tx=x;a.z=a.tz=z;a.w=1.5;HELD=null;if(!paksa){ciap();gesMe('kasih',.5);toast('🐔 Ayam ditaruh')}}
function ciap(){if(!AC||MUTE)return;const t=AC.currentTime;for(let k=0;k<3;k++){const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(900+k*80,t+k*.09);o.frequency.exponentialRampToValueAtTime(600,t+k*.09+.07);g.gain.setValueAtTime(.0001,t+k*.09);g.gain.exponentialRampToValueAtTime(.05,t+k*.09+.01);g.gain.exponentialRampToValueAtTime(.0001,t+k*.09+.08);o.connect(g);g.connect(AC.destination);o.start(t+k*.09);o.stop(t+k*.09+.1)}}

// ---------- 🛟 pengaman: error nggak bikin game macet + lapor otomatis ----------
let ERRN=0,ERRK={};function lapErr(e,w){try{const m=String(e&&e.message||e).slice(0,160),k=w+m;if(ERRK[k]||ERRN>=4)return;console.error(w,e);try{if(w!=='step')errLayar(e,w)}catch(_){}ERRK[k]=1;ERRN++;api('mainBug',{u:ME&&ME.u||'tamu',t:'[OTOMATIS '+w+'] '+m+'\n'+String(e&&e.stack||'').slice(0,600),info:infoHP()+' | v'+(window.__V||''),gambar:''}).catch(()=>{})}catch(_){}}
window.addEventListener('error',e=>lapErr(e.error||e.message,'window'));window.addEventListener('unhandledrejection',e=>lapErr(e.reason,'promise'));
// layar biru/abu kosong = grafis HP 'hilang' (biasanya HP kehabisan memori / app ditinggal). Simpan, terus muat ulang otomatis.
let CTXL=0;function grafisHilang(w){if(CTXL)return;CTXL=1;try{saveLocal()}catch(_){}let n=0;try{n=+(sessionStorage.getItem('ks_ctx')||0)+1;sessionStorage.setItem('ks_ctx',n);if(n>=2)localStorage.setItem('ks_lite2','1')}catch(_){}lapErr('grafis hilang ('+w+') ke-'+n,'ctx');try{toast('🔄 Grafis dimuat ulang…')}catch(_){}setTimeout(()=>location.reload(),900)}
try{glc.addEventListener('webglcontextlost',e=>{e.preventDefault();grafisHilang('lost')},false);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&gl.isContextLost&&gl.isContextLost())grafisHilang('balik')})}catch(_){}
let busyT=0;function jagaBusy(dt){if(!UI.busy){busyT=0;return}const ada=!$('panel').classList.contains('hide')||UI.dlg||JAM||PINDAH||TIDUR||INTRO||!$('muralUI').classList.contains('hide')||!$('dlg').classList.contains('hide')||!$('gate').classList.contains('hide')||SPIN||OVR||BIDIK||RODA.el||TOURING||BUS||REEL||OPENSTAGE||SHOW||MGS||MAKANA||CAMF||!$('intro').classList.contains('hide')||!!$('jamUI')||$('zoneFade').classList.contains('on');if(ada){busyT=0;return}busyT+=dt;if(busyT>2){UI.busy=false;busyT=0;lapErr('UI.busy nyangkut','busy')}}
// ---------- 🍽️ makan ----------
// 😋 makan: kamera ke depan muka, karakter nyuap makanannya, terus balik ke menu
let MAKANA=null;function makanAnim(k,done){if(!(S.inv[k]>0)||!MAKAN[k])return;closePanel();UI.busy=true;const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);fokusKam({x:P.x+fx*.3,z:P.z+fz*.3,yaw:P.yaw,pitch:.18,dist:TOUCH?4.6:4.2,ty:1.1});MAKANA={k,t0:performance.now()/1000};P.ges='mic';P.gesT=performance.now()/1000+1.9;P.gesS=performance.now()/1000;
 const step=(i)=>{if(i<3){sfx('pop');burst(P.x+fx*.45,1.35,P.z+fz*.45,['#E9C46A','#FFFFFF','#C98F62'],5,.4,.8,.03);buzz(6);setTimeout(()=>step(i+1),520)}else{makan(k);setTimeout(()=>{MAKANA=null;UI.busy=false;lepasFokus();done&&done()},700)}};setTimeout(()=>step(0),350)}
function makanTag(){const on=MAKANA&&S;tag('makanT',on?ITEM[MAKANA.k].ic:'',on?[P.x+Math.sin(P.yaw)*.42,1.35+Math.abs(Math.sin((performance.now()/1000-MAKANA.t0)*6))*.08,P.z+Math.cos(P.yaw)*.42]:null,'emo')}
function makan(k){if(!(S.inv[k]>0)||!MAKAN[k])return;S.inv[k]--;if(!S.inv[k])delete S.inv[k];const n=MAKAN[k];S.E=Math.min(EMAX(),S.E+n);P.ex='ketawa';P.exT=performance.now()/1000+1.2;gesMe('hore',1);sfx('pop');floatTxt('+'+n+' ⚡',P.x,2,P.z);hud();toast('😋 Nyam! '+ITEM[k].ic+' '+ITEM[k].nm+' · tenaga +'+n)}

// ---------- ⏳ akun lagi dicek admin (tetap bisa main) ----------
function infoCek(awal){if(!ME.cek)return;const k=ME.kode||'—';panel('⏳ AKUN LO LAGI DICEK',`<div class="say">${awal?'Akun <b>@'+ME.u+'</b> udah jadi dan progres lo kesimpen. Main aja dulu!<br><br>':''}Biar semua fitur kebuka (chat kota, Festival, pajang karya di kota), tinggal 2 langkah:</div>
 <div class="cekLangkah"><b>1.</b> Follow <b>@viralindongid</b></div><div class="cekLangkah"><b>2.</b> DM kode ini ke @viralindongid:<div class="cekKode" id="cekKode">${k}</div><small>ketuk kode buat salin</small></div>
 <a class="btnLink" href="https://ig.me/m/viralindongid" target="_blank" rel="noopener">💬 Buka DM @viralindongid</a><div class="small">Admin ngecek beberapa kali sehari. Belum follow = akun dibekuin.</div>`);
 $('cekKode').onclick=()=>{try{navigator.clipboard.writeText(k).then(()=>toast('Kode disalin')).catch(()=>{})}catch(e){}}}
function cekChip(){const el=$('cekChip');if(!el)return;el.classList.toggle('hide',!(S&&ME.cek&&!ME.guest&&S.tut>=1))}
let BEKU=false;function akunBeku(){if(BEKU)return;BEKU=true;setTimeout(()=>{panel('⛔ AKUN DIBEKUIN',`<div class="say">Akun <b>@${ME.u}</b> dibekuin admin, biasanya karena belum follow @viralindongid atau kodenya nggak dikirim.<br><br>Kalau ini salah, DM @viralindongid.</div><a class="btnLink" href="https://ig.me/m/viralindongid" target="_blank" rel="noopener">💬 DM @viralindongid</a><button class="pri" id="bBekuOk">Balik ke depan</button>`);$('pX').classList.add('hide');UI.busy=true;$('bBekuOk').onclick=()=>location.reload()},300)}
// ---------- anti nyangkut ----------
function lepasNyangkut(){if(free(P.x,P.z))return;for(let r=.2;r<=3.2;r+=.2)for(let a=0;a<6.28;a+=.4){const x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(free(x,z)){P.x=x;P.z=z;return}}}
// ---------- donasi: tugu, target, lencana ----------
let DON={total:0,target:null,link:'',donasi:[],donatur:new Set()},donLast=0;const TUGU=[39.7,10.35];
async function muatDonasi(){try{const j=await api('mainDonasi');if(j.ok){DON={total:j.total,target:j.target,link:j.link,donasi:j.donasi||[],donatur:new Set(j.donatur||[])};donBar()}}catch(e){}}
function donPersen(){const t=DON.target;if(!t||!t.a)return 0;return Math.max(0,Math.min(100,Math.round((DON.total-(t.mulai||0))/t.a*100)))}
function donBar(){const p=donPersen();$('donFill').style.width=p+'%';$('donPct').textContent=p+'%'}
function cekDonasiBaru(dn){if(!dn||!dn.ts)return;if(!donLast){donLast=dn.ts;return}if(dn.ts<=donLast)return;donLast=dn.ts;muatDonasi();
 toast('💛 '+dn.n+' baru nyumbang buat Kota Seni! Makasih!');sfx('juara');if(zonaNow()==='kota'&&!INSIDE&&!TOKO){burst(TUGU[0],2.6,TUGU[1],['#FFD23F','#FFFFFF','#FF8FB1'],40,2.5,4,.08);floatTxt('💛',TUGU[0],3,TUGU[1])}}
function tuguDraw(t){const [x,z]=TUGU;D(G.cyl16,M.chain(M.T(x,0,z),M.S(.75,.25,.75)),'#C9A227',{});D(G.box,M.chain(M.T(x,.25,z),M.S(.55,1.9,.55)),'#FFD23F',{em:.15});
 D(G.sphHi,M.chain(M.T(x,2.45+Math.sin(t*2)*.08,z),M.RY(t),M.S(.32,.32,.32)),'#FF5C8A',{em:.6,cast:false});
 D(G.box,M.chain(M.T(x,1.1,z+.29),M.S(.5,.55,.02)),'#FFFFFF',{tex:sign('DONATUR','#FFE8A3'),em:.4,cast:false});
 const p=donPersen();bx(x-.45,0,z+.45,.12,1.6,.12,'#5B3A1E');bx(x-.45,.2,z+.53,.1,1.2*p/100+.01,.04,'#5BE37D',{em:.5,cast:false})}
function panelDonasi(){const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const rp=n=>'Rp'+Number(n||0).toLocaleString('id-ID');const t=DON.target||{},p=donPersen(),kum=Math.max(0,DON.total-(t.mulai||0));
 const top={};for(const d of DON.donasi)top[d.n]=(top[d.n]||0)+(+d.a||0);const T3=Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,3);
 panel('💛 DUKUNG KOTA SENI',`<div class="donGoal"><small>Target sekarang</small><b>${esc(t.t||'Bikin kota makin seru')}</b><div class="donBig"><i style="width:${p}%"></i></div><div class="donNum"><span>${rp(kum)} terkumpul</span><span>${p}% dari ${rp(t.a||0)}</span></div></div>
  ${DON.link?`<a class="btnLink" href="${esc(DON.link)}" target="_blank" rel="noopener">💛 Donasi lewat Saweria</a>`:'<div class="small">Link donasi segera dibuka.</div>'}
  <div class="perk"><b>Hadiah buat donatur</b><div>💛 Lencana kuning di samping nama lo, dilihat semua warga</div><div>🗿 Nama lo masuk Tugu Donatur di alun-alun</div><div>🎆 Kembang api di alun-alun pas donasi lo masuk</div><div class="small">Tulis <b>username IG lo</b> di kolom nama waktu donasi di Saweria, biar lencananya nempel ke avatar lo.</div></div>
  ${T3.length?'<b>🏆 Donatur teratas</b>'+T3.map(([n,a],i)=>`<div class="row"><div class="ic">${['🥇','🥈','🥉'][i]}</div><div class="tx">${esc(n)}<small>${rp(a)}</small></div></div>`).join(''):''}
  ${DON.donasi.length?'<b>Terbaru</b>'+DON.donasi.slice(0,8).map(d=>`<div class="row"><div class="ic">💛</div><div class="tx">${esc(d.n)}<small>${rp(d.a)}${d.m?' · “'+esc(d.m)+'”':''}</small></div></div>`).join(''):'<div class="small">Belum ada donatur. Jadi yang pertama, nama lo bakal paling atas di tugu!</div>'}`);misiEv('donasi')}
// ---------- chat: log di layar, stiker, topik harian ----------
const TOPIK=['Seni apa yang lagi lo tekunin minggu ini?','Lagu apa yang paling sering lo puter sekarang?','Kalau Kota Seni punya gedung baru, enaknya apa?','Tanaman favorit lo di lahan apa?','Siapa seniman Indonesia yang lo kagumi?','Karya pertama lo dulu kayak gimana?','Lebih suka bikin karya pagi atau malam?','Kasih satu tips buat warga baru dong!','Alat seni impian lo apa?','Festival Sabtu nanti lo mau tampil apa?','Film atau video yang bikin lo pengen berkarya?','Warna favorit lo buat ngelukis/desain?'];
const STIKER=[['😂','ketawa'],['👋','lambai'],['💃','tari'],['👏','tepuk'],['❤️','dada'],['🔥','semangat'],['🙌','hore'],['🤔','bingung']];
const WARNA_SENI={musik:'#E76F51',lukis:'#D4537E',kriya:'#A0662E',foto:'#2A7FBF',editor:'#6A4C93',ilustrator:'#2E9E6E'};
function warnaU(u){if(u===ME.u)return '#2E7D32';const o=OTH.get(u);if(o&&o.seni&&WARNA_SENI[o.seni])return WARNA_SENI[o.seni];let h=0;for(const c of u)h=(h*31+c.charCodeAt(0))>>>0;return ['#B5651D','#2A7FBF','#8E44AD','#C0392B','#16A085','#D35400'][h%6]}
const LOG=[];function logChat(c){LOG.push({c,at:Date.now()});if(LOG.length>4)LOG.shift();gambarLog()}
function gambarLog(){const el=$('chatLog');const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));el.innerHTML=LOG.map(({c})=>c.sys?`<div class="cl sys">${esc(c.m)}</div>`:`<div class="cl${ME.u&&c.m.toLowerCase().includes('@'+ME.u)?' men':''}"><b style="color:${warnaU(c.u)}">${DON.donatur.has(c.u)?'💛':''}@${esc(c.u)}</b> ${esc(c.m)}</div>`).join('')}
let logT=0;function logStep(dt){logT+=dt;if(logT<1)return;logT=0;const n=LOG.length;while(LOG.length&&Date.now()-LOG[0].at>12000)LOG.shift();if(LOG.length!==n)gambarLog();$('chatLog').classList.toggle('hide',!S||INSIDE||UI.busy||OVR||!LOG.length)}
function sysChat(m){logChat({sys:1,m,u:'',ts:Date.now()})}

// ---------- lapor bug ----------
let FPSV=60;{let n=0,t0=performance.now();const f=()=>{n++;const t=performance.now();if(t-t0>2000){FPSV=Math.round(n*1000/(t-t0));n=0;t0=t}requestAnimationFrame(f)};requestAnimationFrame(f)}
function infoHP(){return [navigator.userAgent,'layar '+innerWidth+'x'+innerHeight+' dpr '+(devicePixelRatio||1),'fps '+FPSV,'lite '+LITE,'kamera '+CAMM,'zona '+(S?zonaNow():'-')+(TOKO?' toko '+TOKO:'')+(INSIDE?' dalem rumah':''),S?'hari '+S.day+' tut '+S.tut+' pos '+P.x.toFixed(1)+','+P.z.toFixed(1):'',/ Instagram/.test(navigator.userAgent)?'browser Instagram':''].filter(Boolean).join(' | ')}
function fotoLayar(){try{const g=$('gl');const k=Math.min(1,480/Math.max(g.width,g.height));const c=document.createElement('canvas');c.width=Math.round(g.width*k);c.height=Math.round(g.height*k);c.getContext('2d').drawImage(g,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.6)}catch(e){return ''}}
function laporBug(){const g=fotoLayar();panel('🐞 LAPOR BUG',`<div class="say">Ceritain apa yang aneh: lagi ngapain, terus apa yang terjadi. Info HP lo ikut kekirim otomatis biar gampang dibenerin.</div><textarea id="bugT" maxlength="600" rows="4" placeholder="Contoh: pas keluar toko roti, avatar gue nggak bisa jalan"></textarea>
 <label class="cek"><input type="checkbox" id="bugG" checked> Sertakan gambar layar</label>${g?`<img class="bugImg" src="${g}" alt="gambar layar">`:''}<button class="pri" id="bugKirim">Kirim laporan</button>`);
 $('bugT').addEventListener('keydown',e=>e.stopPropagation());
 $('bugKirim').onclick=async()=>{const t=$('bugT').value.trim();if(t.length<5)return toast('Ceritain dikit lagi ya');$('bugKirim').disabled=true;const r=await api('mainBug',{u:ME.u||'tamu',t,info:infoHP()+' | v'+(window.__V||''),gambar:$('bugG').checked?g:''});closePanel();toast(r.ok?'🐞 Makasih! Laporan lo udah masuk ke tim':(r.msg||'Gagal kirim'))}}
// ---------- akun & kode pemulihan ----------
function tampilPulih(f,baru){panel('🔑 KODE PEMULIHAN',`<div class="say">${baru?'Ini kode pemulihan akun lo. ':''}Kalau lupa kode 4 angka, pakai kode ini buat bikin kode baru sendiri, tanpa DM.</div><div class="kodeDM pulih">${f}</div><div class="small"><b>Screenshot atau catat sekarang.</b> Kode ini cuma ditampilin sekali.</div><button class="pri" id="bPulihOk">Udah gue simpen</button>`);
 $('bPulihOk').onclick=closePanel;try{navigator.clipboard.writeText(f).catch(()=>{})}catch(e){}}
function panelAkun(){if(ME.guest)return panel('🔑 AKUN','<div class="say">Lo lagi main sebagai tamu. Masuk pakai username IG biar progres kesimpen.</div>');
 panel('🔑 AKUN',`<div class="row"><div class="ic">👤</div><div class="tx">@${ME.u}<small>Hari ${S.day} · ${S.seni&&SENI[S.seni]?SENI[S.seni].nm:'belum pilih seni'}</small></div></div><div class="small">Kode pemulihan dipakai kalau lo lupa kode 4 angka. Bikin baru kalau yang lama hilang (yang lama langsung nggak berlaku).</div><button class="pri" id="bPulihBaru">Bikin kode pemulihan baru</button>`);
 $('bPulihBaru').onclick=async()=>{const r=await api('mainPulihBaru',{u:ME.u,tok:ME.tok});if(r.ok)tampilPulih(r.f,false);else toast(r.msg||'Gagal')}}
// ---------- catat langkah pemain (buat tahu kabur di mana) ----------
const EVID=(()=>{try{let i=localStorage.getItem('ks_evid');if(!i){i='a'+Math.random().toString(36).slice(2,10);localStorage.setItem('ks_evid',i)}return i}catch(e){return 'x'}})();const EVDONE=new Set();
function ev(e){const k=e+new Date().toISOString().slice(0,10);if(EVDONE.has(k))return;EVDONE.add(k);try{fetch('/api/akun?a=mainEv',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({e,id:ME&&ME.u&&!ME.guest?ME.u:EVID})})}catch(er){}}
let evT=0;function evStep(dt){evT+=dt;if(evT<2)return;evT=0;ev('masuk');if(S.look)ev('avatar');for(let i=1;i<=6;i++)if(S.tut>=i)ev('tut'+i);if(S.tut>=99)ev('tutok');if(zonaNow()==='kota')ev('kota');if(S.seni)ev('seni');for(const d of [2,3,7])if(S.day>=d)ev('hari'+d)}
ev('buka');

// ---------- 🎸 NGAMEN (jalur Musik) ----------
let NG=null;
function fasaBeat(){const now=performance.now()/1000;if(AC&&LOFI&&LOFI.song>=0&&!MUTE&&AC.state==='running'){const SG=LSONG[LOFI.song],s16=60/SG.bpm/4;const fs=LOFI.step-(LOFI.next-AC.currentTime)/s16;return {ph:((fs/4)%1+1)%1,dur:s16*4}}const dur=60/84;return {ph:((now-(NG?NG.t0:0))/dur)%1,dur}}
function bisaNgamen(){return S&&S.seni==='musik'&&zonaNow()==='kota'&&!INSIDE&&!TOKO}
function mulaiNgamen(){if(!bisaNgamen())return;NG={t0:performance.now()/1000,combo:0,pas:0,koin:0,crowd:[],x:P.x,z:P.z,yaw:P.yaw,lastG:0};GOAL=null;P.vx=P.vz=0;sfx('pop');fokusKam({ngamen:1,x:P.x+Math.sin(P.yaw)*1.2,z:P.z+Math.cos(P.yaw)*1.2,yaw:P.yaw+.35,pitch:.38,dist:TOUCH?7:6.4,ty:.7});toast('🎸 Mulai ngamen! Ketuk 🎵 pas lingkarannya ngedenyut');misiEv('ngamen');hintT=1}
function stopNgamen(alasan){if(!NG)return;if(CAMF&&CAMF.ngamen)lepasFokus();const cb=$('comboBesar');if(cb)cb.remove();for(const w of NG.crowd){w.nonton=false;w.wait=0}const k=NG.koin,p=NG.pas;NG=null;P.gesT=0;MY.g=null;if(alasan!=='diam')toast('🎸 Selesai ngamen · '+p+' petikan pas'+(k?' · 🪙 '+k:''));hintT=1}
function nadaPetik(pas){if(!AC||MUTE)return;const t=AC.currentTime;let n=64;if(LOFI&&LOFI.song>=0){const SG=LSONG[LOFI.song],ch=SG.ch[Math.floor((LOFI.step%64)/16)];n=ch[1+Math.floor(Math.random()*(ch.length-1))]+12}const f=440*Math.pow(2,(n-69)/12)*(pas?1:1.06);
 tone('triangle',f,t,.6,pas?.22:.12);tone('sine',f*2,t,.25,pas?.08:.04);if(!pas)noise(t,.05,.08,'highpass',2500)}
function petik(){if(!NG)return;const b=fasaBeat();const err=Math.min(b.ph,1-b.ph)*b.dur;const pas=err<.1,oke=err<.18;nadaPetik(pas||oke);P.ges='gitar';P.gesS=performance.now()/1000;P.gesT=P.gesS+1.2;MY.g='gitar';MY.gAt=Date.now();
 if(pas||oke){NG.combo++;NG.pas++;misiEv('petik');floatTxt(pas?'🎵':'♪',P.x+(Math.random()-.5)*.6,2.1,P.z);comboBesar(NG.combo,pas);if(NG.combo%5===0){sfx('pop');burst(P.x,2.2,P.z,['#FFD23F','#FF5FA2','#7FE0FF'],14,1.3,2.4,.06)}if(NG.combo===10||NG.combo===20||NG.combo%30===0){umumin('🔥 COMBO '+NG.combo+'! Penonton heboh!');try{sfx('rame')}catch(e){}for(let i=0;i<3;i++)setTimeout(()=>ledak(P.x+(Math.random()-.5)*3,4+Math.random(),P.z+(Math.random()-.5)*3),i*300);if(CAMF&&CAMF.ngamen)CAMF.dist=(TOUCH?6:5.4)}}else{NG.combo=0;floatTxt('·',P.x,2,P.z);comboBesar(0);if(CAMF&&CAMF.ngamen)CAMF.dist=TOUCH?7:6.4}
 if(NG.pas===12&&S.alat&&S.alat.last!==S.day){S.alat.last=S.day;S.alat.n++;misiEv('karya');toast('🎵 Lo berkarya hari ini! Alat musik lo aman');save()}
 if((pas||oke)&&NG.combo>=4&&NG.crowd.length&&Math.random()<.3){const hari=S.day;S.ngamenHari=S.ngamenHari&&S.ngamenHari.d===hari?S.ngamenHari:{d:hari,n:0};if(S.ngamenHari.n<250){const w=NG.crowd[Math.floor(Math.random()*NG.crowd.length)];const n=2+Math.floor(Math.random()*5);S.money+=n;S.ngamenHari.n+=n;NG.koin+=n;floatTxt('🪙+'+n,w.x,1.9,w.z);burst(w.x,1.4,w.z,['#FFD23F','#FFE58A'],6,1.1,2.4,.05);w.g='tepuk';w.gS=performance.now()/1000;w.gT=w.gS+1.4;sfx('koin');hud()}}}
function ngamenStep(dt,t){if(!NG)return;if(Math.hypot(P.x-NG.x,P.z-NG.z)>.6||zonaNow()!=='kota'||INSIDE||TOKO)return stopNgamen();
 P.ges='gitar';if(P.gesT<t+.3){P.gesS=t;P.gesT=t+.6}MY.g='gitar';if(Date.now()-NG.lastG>2500){NG.lastG=Date.now();MY.gAt=Date.now();netT=99}
 if(NG.combo>=3&&NG.crowd.length<6){let best=null,bd=14;for(const w of JALAN){if(w.nonton)continue;const d=Math.hypot(w.x-P.x,w.z-P.z);if(d<bd){bd=d;best=w}}if(best){best.nonton=true;NG.crowd.push(best);const a=NG.crowd.length*1.05+.4;best.sx=P.x+Math.sin(P.yaw+a)*1.9;best.sz=P.z+Math.cos(P.yaw+a)*1.9;best.wait=0}}
 for(const w of NG.crowd){w.tx=w.sx;w.tz=w.sz;const d=Math.hypot(w.x-w.tx,w.z-w.tz);if(d<.35){w.wait=1;w.mv=false;w.yaw=Math.atan2(P.x-w.x,P.z-w.z);if(NG.combo>=5&&!(w.gT>t)&&Math.random()<dt*.6){w.g=Math.random()<.5?'tepuk':'tari';w.gS=t;w.gT=t+(w.g==='tari'?3:1.6)}}}}
function kotakGitar(t){if(!NG)return;const x=NG.x+Math.sin(NG.yaw)*.75,z=NG.z+Math.cos(NG.yaw)*.75;bx(x,0,z,.7,.12,.32,'#3A2A1E');bx(x,.02,z,.62,.1,.26,'#7A2E3B');if(NG.koin)for(let i=0;i<Math.min(8,NG.koin/3);i++)D(G.cyl16,M.chain(M.T(x-.22+(i%4)*.14,.13,z-.05+Math.floor(i/4)*.1),M.S(.05,.012,.05)),'#FFD23F',{em:.4,cast:false});
 const b=fasaBeat(),s=.9+Math.pow(1-b.ph,6)*.5;D(G.cyl16,M.chain(M.T(P.x,.02,P.z),M.S(s,.005,s)),b.ph<.12||b.ph>.92?'#FFD23F':'#FFFFFF',{em:.8,cast:false,alpha:.35})}
let dgT=0;function dengarNgamen(dt){dgT+=dt;if(dgT<.35)return;dgT=0;if(!AC||MUTE||AC.state!=='running')return;for(const r of OTH.values()){if(r.g!=='gitar'||Date.now()-SKEW-(r.gt||0)>4000)continue;const d=Math.hypot(r.x-P.x,r.z-P.z);if(d>10||Math.random()<.45)continue;const t=AC.currentTime;let n=60+[0,3,5,7,10,12][Math.floor(Math.random()*6)];tone('triangle',440*Math.pow(2,(n-69)/12),t,.5,.14*(1-d/11))}}

// ---------- 🎨 SENI DI KOTA (tahap E): lukis pemandangan, mural, kriya dipasang, layar kota ----------
const MURAL={m1:{x:37,z:.05,w:3.1,h:2.2},m2:{x:21,z:3.1,w:3.1,h:2.2}};
const LAYAR={x:37,z:.05,y:2.75,w:3.0,h:1.69};
const KRIYA_NM={lampuk:'Lampu Taman',bangkuk:'Bangku Taman',potk:'Pot Bunga'};
const escS=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let SK={mural:{},kriya:[],layar:null},skTex={};
function gbrTex(k,src){if(skTex[k]){try{gl.deleteTexture(skTex[k])}catch(e){}delete skTex[k]}if(!src)return;const im=new Image();im.onload=()=>{if(skTex[k])try{gl.deleteTexture(skTex[k])}catch(e){}skTex[k]=texFromCanvas(im)};im.src=src}
async function muatSeniKota(){try{const j=await api('mainSeniKota');if(!j.ok)return;
 for(const id in MURAL){const o=(j.mural||{})[id]||null;if(((SK.mural[id]||{}).ts||0)!==((o||{}).ts||0)){SK.mural[id]=o||{};gbrTex('mural:'+id,o&&o.img)}}
 SK.kriya=j.kriya||[];const ly=j.layar;if(((SK.layar||{}).ts||0)!==((ly||{}).ts||0)){for(let i=0;i<6;i++)gbrTex('layar:'+i,null);SK.layar=ly;(ly&&ly.slide||[]).forEach((q,i)=>gbrTex('layar:'+i,q.img))}}catch(e){}}
let texKosong=null,texLayar0=null;
function tembokBata(x,w,h){x.fillStyle='#E8D9C0';x.fillRect(0,0,w,h);x.strokeStyle='rgba(150,120,85,.35)';x.lineWidth=1.5;for(let r=0;r<h;r+=19){x.beginPath();x.moveTo(0,r);x.lineTo(w,r);x.stroke();for(let c=((r/19)%2)*24;c<w;c+=48){x.beginPath();x.moveTo(c,r);x.lineTo(c,r+19);x.stroke()}}}
function muralKosong(){return texKosong||(texKosong=texFromCanvas(signCanvas(320,228,(x,w,h)=>{tembokBata(x,w,h);x.fillStyle='#8A6F4E';x.textAlign='center';x.font='800 24px Bangers, Impact';x.fillText('TEMBOK MURAL',w/2,h/2-6);x.font='700 14px Inter, sans-serif';x.fillText('Ilustrator bisa gambar di sini',w/2,h/2+20)})))}
function layarKosong(){return texLayar0||(texLayar0=texFromCanvas(signCanvas(320,180,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#1B2A4A');g.addColorStop(1,'#3A1B4A');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#FFD23F';x.textAlign='center';x.font='800 34px Bangers, Impact';x.fillText('LAYAR KOTA',w/2,h/2);x.fillStyle='#FFFFFF';x.font='700 13px Inter, sans-serif';x.fillText('Editor: susun tayangan foto warga',w/2,h/2+26)})))}
function seniKotaDraw(t){
 for(const id in MURAL){const m=MURAL[id],o=SK.mural[id]||{};bx(m.x,0,m.z,m.w+.2,m.h+.15,.56,'#CDB898');bx(m.x,m.h+.15,m.z,m.w+.32,.1,.64,'#A0886A');
  D(G.box,M.chain(M.T(m.x,.08,m.z+.29),M.S(m.w,m.h,.02)),'#FFFFFF',{tex:skTex['mural:'+id]||muralKosong(),em:.3,cast:false});
  if(o.u)D(G.box,M.chain(M.T(m.x+m.w/2-.62,-.02,m.z+.31),M.S(1.1,.22,.02)),'#FFFFFF',{tex:sign('✏️ @'+o.u,'#FFF6E0'),em:.4,cast:false})}
 {const L=LAYAR,q=SK.layar,n=q&&q.slide?q.slide.length:0,i=n?Math.floor(t/6)%n:0;for(const sd of [-1,1])bx(L.x+sd*(L.w/2+.14),0,L.z-.06,.14,L.y+L.h+.12,.14,'#2B2B30');bx(L.x,L.y-.08,L.z-.06,L.w+.32,L.h+.16,.14,'#1A1A1E');
  D(G.box,M.chain(M.T(L.x,L.y,L.z+.02),M.S(L.w,L.h,.02)),'#FFFFFF',{tex:(n&&skTex['layar:'+i])||layarKosong(),em:.9,cast:false});
  if(n){const sl=q.slide[i];D(G.box,M.chain(M.T(L.x-L.w/2+.62,L.y+.04,L.z+.04),M.S(1.1,.2,.02)),'#FFFFFF',{tex:sign('@'+sl.u,'#FFF6E0'),em:.6,cast:false});D(G.box,M.chain(M.T(L.x,L.y+L.h+.1,L.z-.04),M.S(2.6,.32,.03)),'#FFFFFF',{tex:sign(String(q.judul||'').slice(0,16)+' · @'+q.u,'#FFD23F'),em:.6,cast:false})}}
 const h=hourNow(),mlm=h>=18.5||h<5.6;
 for(const o of SK.kriya){if(Math.abs(o.x-P.x)>24||Math.abs(o.z-P.z)>18)continue;const x=o.x,z=o.z;
  if(o.k==='lampuk'){D(G.cyl16,M.chain(M.T(x,0,z),M.S(.2,.16,.2)),'#B5651D',{});bx(x,.16,z,.08,1.2,.08,'#3A3A3A');bx(x,1.56,z,.36,.05,.36,'#3A3A3A');D(G.sph,M.chain(M.T(x,1.42,z),M.S(.15,.17,.15)),mlm?'#FFE7A0':'#F6EBD0',{em:mlm?1.4:.25,cast:false})}
  else if(o.k==='bangkuk'){for(const q of [-1,1])bx(x+q*.5,0,z,.08,.38,.36,'#5B3A1E');bx(x,.38,z,1.25,.08,.42,'#A0662E');bx(x,.46,z-.2,1.25,.42,.06,'#A0662E')}
  else{D(G.cyl16,M.chain(M.T(x,0,z),M.S(.2,.34,.2)),'#C0623A',{});D(G.cyl16,M.chain(M.T(x,.34,z),M.S(.23,.06,.23)),'#A44F2C',{});D(G.sph,M.chain(M.T(x,.46,z),M.S(.2,.12,.2)),'#5FA344',{});const C=['#FF5FA2','#FFD23F','#B388FF'];for(let k=0;k<5;k++){const a=k*1.26;D(G.sph,M.chain(M.T(x+Math.cos(a)*.12,.56+(k%2)*.07,z+Math.sin(a)*.12),M.S(.08,.08,.08)),C[k%3],{em:.2,cast:false})}}
  if(Math.hypot(o.x-P.x,o.z-P.z)<3.2)D(G.box,M.chain(M.T(x,o.k==='lampuk'?1.7:.95,z),M.S(1.0,.22,.02)),'#FFFFFF',{tex:sign('@'+o.u,'#FFF6E0'),em:.5,cast:false})}
 if(LUKIS)lukisEasel()}
function dekatMural(){for(const id in MURAL){const m=MURAL[id];if(Math.abs(P.x-m.x)<m.w/2+.3&&P.z>m.z+.2&&P.z<m.z+2)return id}return null}
function kriyaDeket(r){let b=null,bd=r;for(const o of SK.kriya){const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<bd){bd=d;b=o}}return b}
function pintarSeniKota(spot){if(!S||INSIDE||TOKO||VISIT||zonaNow()!=='kota'||UI.busy)return null;const m=dekatMural();
 if(m==='m1'&&S.seni==='editor')return {ic:'🎬',nm:'Susun tayangan',k:'aksi',run:panelLayar};
 if(m&&S.seni==='ilustrator')return {ic:'✏️',nm:'Gambar mural',k:'aksi',run:()=>mulaiMural(m)};
 if(spot)return null;
 const o=kriyaDeket(1.1);if(o&&o.u===ME.u)return {ic:'↩️',nm:'Ambil '+KRIYA_NM[o.k],k:'aksi',run:()=>ambilKriya(o)};
 if(S.seni==='kriya'){const k=['lampuk','bangkuk','potk'].find(k=>S.inv[k]>0);if(k)return {ic:ITEM[k].ic,nm:'Pasang '+ITEM[k].nm,k:'aksi',run:()=>pasangKriya(k)}}
 if(S.seni==='lukis')return {ic:'🎨',nm:'Lukis pemandangan',k:'aksi',run:mulaiLukis};
 return null}
function hitungKarya(){if(S.alat&&S.alat.last!==S.day){S.alat.last=S.day;S.alat.n++;misiEv('karya')}}
function gesLokal(g,d){const n=performance.now()/1000;P.ges=g;P.gesS=n;P.gesT=n+d}
// 🖌️ LUKIS: kuda-kuda di depan avatar, kanvas ngisi pelan-pelan dari pemandangan asli di depan lo
let LUKIS=null,lukisTex=null;
function mulaiLukis(){if(!S||S.seni!=='lukis'||LUKIS||NG||BIDIK||INSIDE||TOKO)return;if((S.inv.kapas||0)<1||(S.inv.pewarna||0)<2)return toast('🎨 Butuh 1 kapas (kanvas) + 2 pewarna (cat). Dua-duanya dari kebun lo.');
 const g=$('gl'),src=document.createElement('canvas');src.width=160;src.height=120;const sx2=src.getContext('2d');
 try{const r=g.width/innerWidth,sw=Math.min(g.width,innerWidth*.86*r),sh=Math.min(g.height,sw*.75),sx=(g.width-sw)/2,sy=Math.max(0,Math.min(g.height-sh,g.height*.42-sh/2));sx2.drawImage(g,sx,sy,sw,sh,0,0,160,120)}catch(e){return toast('Kanvasnya gagal disiapin, coba lagi')}
 let d;try{d=sx2.getImageData(0,0,160,120).data}catch(e){return toast('Kanvasnya gagal disiapin, coba lagi')}
 const pix=(u,v)=>{u=Math.max(0,Math.min(159,u|0));v=Math.max(0,Math.min(119,v|0));const i=(v*160+u)*4;return [d[i],d[i+1],d[i+2]]},lum=c=>c[0]*.3+c[1]*.59+c[2]*.11;
 const cv=document.createElement('canvas');cv.width=240;cv.height=180;const x=cv.getContext('2d');x.fillStyle='#F3E9D2';x.fillRect(0,0,240,180);
 const st=[];for(const [n,sz,al] of [[240,15,.6],[480,9,.78],[720,5,.88]])for(let k=0;k<n;k++){const u=Math.random()*160,v=Math.random()*120;let c=pix(u,v);const gx=lum(pix(u+2,v))-lum(pix(u-2,v)),gy=lum(pix(u,v+2))-lum(pix(u,v-2));
  if(sz<6&&Math.abs(gx)+Math.abs(gy)<10&&Math.random()<.6)continue;const a=Math.atan2(gy,gx)+Math.PI/2+(Math.random()-.5)*.6;c=c.map(q=>Math.min(255,Math.round(Math.min(255,q*1.1+6)/28)*28));
  st.push({x:u*1.5,y:v*1.5,a,l:sz*(1.1+Math.random()*.9),w:sz*.42,c:`rgba(${c[0]},${c[1]},${c[2]},${al})`})}
 const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);LUKIS={cv,x,st,i:0,boost:0,t0:performance.now()/1000,ex:P.x+fx*.85,ez:P.z+fz*.85,yaw:P.yaw,px:P.x,pz:P.z,up:0};
 if(lukisTex)try{gl.deleteTexture(lukisTex)}catch(e){}lukisTex=texFromCanvas(cv);const pv=$('lukisPrev');pv.innerHTML='';pv.appendChild(cv);$('lukisCard').classList.remove('hide');
 $('bLukisBatal').onclick=()=>batalLukis('Lukisan dihentiin. Bahan lo gak kepake.');sfx('pop');hintT=1;toast('🖌️ Pencet "Sapu kuas" biar lukisannya cepet jadi')}
function batalLukis(msg){LUKIS=null;$('lukisCard').classList.add('hide');P.gesT=0;hintT=1;if(msg)toast(msg)}
function sapuKuas(){if(!LUKIS)return;LUKIS.boost+=70;gesLokal(Math.random()<.5?'kasih':'tunjuk',.45);sfx('sabit')}
function lukisStep(){const L=LUKIS;if(!L)return;if(Math.hypot(P.x-L.px,P.z-L.pz)>1.2||INSIDE||TOKO)return batalLukis('Lukisan ditinggal. Bahan lo gak kepake.');
 const tgt=Math.min(L.st.length,Math.floor((performance.now()/1000-L.t0)*40)+L.boost);
 while(L.i<tgt){const q=L.st[L.i++];L.x.save();L.x.translate(q.x,q.y);L.x.rotate(q.a);L.x.fillStyle=q.c;L.x.beginPath();L.x.ellipse(0,0,q.l/2,q.w/2,0,0,6.283);L.x.fill();L.x.restore();L.dirty=1}
 const now=performance.now();if(L.dirty&&now-L.up>220){L.up=now;L.dirty=0;gl.bindTexture(gl.TEXTURE_2D,lukisTex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,L.cv)}
 $('lukisPct').textContent=Math.round(L.i/L.st.length*100)+'%';P.yaw=L.yaw;if(!(P.gesT>now/1000))gesLokal(L.i%2?'kasih':'tunjuk',.6);
 if(L.i>=L.st.length)selesaiLukis()}
function lukisEasel(){const L=LUKIS,a=L.yaw,px=Math.cos(a),pz=-Math.sin(a);
 for(const q of [-1,1])bx(L.ex+px*q*.26,0,L.ez+pz*q*.26,.05,1.25,.05,'#7A4B22');bx(L.ex-Math.sin(a)*.22,0,L.ez-Math.cos(a)*.22,.05,1.15,.05,'#7A4B22');
 D(G.box,M.chain(M.T(L.ex,.52,L.ez),M.RY(a),M.S(.66,.05,.12)),'#7A4B22',{});
 D(G.box,M.chain(M.T(L.ex,.57,L.ez),M.RY(a+Math.PI),M.S(.64,.48,.03)),'#FFFFFF',{tex:lukisTex,em:.35,cast:false})}
function selesaiLukis(){const L=LUKIS;batalLukis();
 S.inv.kapas--;S.inv.pewarna-=2;for(const k of ['kapas','pewarna'])if(!(S.inv[k]>0))delete S.inv[k];addInv('lukisan',1);hitungKarya();tambahXP(15);save();hud();sfx('koin');gesMe('hore',1.6);
 const x=L.x;x.strokeStyle='#6B4423';x.lineWidth=6;x.strokeRect(3,3,234,174);x.fillStyle='rgba(43,29,14,.8)';x.font='italic 700 11px Georgia, serif';x.textAlign='right';x.fillText('@'+ME.u,230,168);
 const img=L.cv.toDataURL('image/jpeg',.72);try{localStorage.setItem('ks_lukis_'+ME.u,img)}catch(e){}gbrTex('rumahLukis',img);
 panel('🖼️ LUKISAN JADI',`<img class="hasilFoto" src="${img}" alt="lukisan"><div class="say">Pemandangan di depan lo udah jadi lukisan! +1 🖼️ Lukisan di tas, dan lukisannya kepajang di dinding rumah lo.</div>${ME.tok?'<input id="lkCap" maxlength="60" placeholder="Judul lukisan (boleh kosong)"><button class="pri" id="bPajangLk">🖼️ Pajang di Pameran kota</button>':''}<button class="ghost" id="bLkOk">Mantap!</button>`);
 $('bLkOk').onclick=closePanel;if($('bPajangLk'))$('bPajangLk').onclick=async()=>{$('bPajangLk').disabled=true;const r=await api('mainLukis',{u:ME.u,tok:ME.tok,img,cap:$('lkCap').value});toast(r.ok?'🖼️ Lukisan lo dipajang! Liat di papan PAMERAN → Lukisan warga':(r.msg||'Gagal'));if(r.ok)closePanel();else $('bPajangLk').disabled=false}}
window.galeriLukis=()=>galeriLukis();async function galeriLukis(){panel('🖼️ LUKISAN WARGA','<div class="small">Memuat…</div>');const j=await api('mainLukis');const L=j.lukis||[];
 panel('🖼️ LUKISAN WARGA',L.length?'<div class="lyGrid">'+L.map(o=>`<div class="lyIt"><img src="${o.img}" alt="lukisan"><span>@${escS(o.u)}${o.cap?' · '+escS(o.cap):''}</span></div>`).join('')+'</div>':'<div class="say">Belum ada lukisan. Pelukis: jalan ke kota, pencet 🎨 Lukis pemandangan!</div>')}
// ✏️ MURAL: gambar pakai jari di tembok kota
let MUR=null,murSiap=false;const MWARNA=['#2B1D0E','#FFFFFF','#E53935','#FF8A3D','#FFD23F','#3E8E41','#2E86DE','#FF5FA2','#8E44AD','#E8D9C0'];
function mulaiMural(id){if(!ME.tok)return toast('Masuk pakai akun dulu biar muralnya kesimpen.');if((S.inv.bambu||0)<1||(S.inv.pewarna||0)<2)return toast('✏️ Butuh 1 bambu (kuas) + 2 pewarna (cat).');
 const cv=$('mCv'),x=cv.getContext('2d');tembokBata(x,cv.width,cv.height);const o=SK.mural[id]||{};if(o.img){const im=new Image();im.onload=()=>{x.drawImage(im,0,0,cv.width,cv.height)};im.src=o.img}
 MUR={id,warna:MWARNA[0],uk:6,hist:[],d:cam.dist,coret:0};P.yaw=Math.PI;cam.dist=Math.max(8,cam.dist*.6);gesLokal('tunjuk',2);
 if(!murSiap){murSiap=true;let on=false,lx=0,ly=0;const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
  cv.onpointerdown=e=>{if(!MUR)return;e.preventDefault();cv.setPointerCapture(e.pointerId);on=true;MUR.hist.push(x.getImageData(0,0,cv.width,cv.height));if(MUR.hist.length>12)MUR.hist.shift();[lx,ly]=pos(e);x.fillStyle=MUR.warna;x.beginPath();x.arc(lx,ly,MUR.uk/2,0,6.283);x.fill();MUR.coret++};
  cv.onpointermove=e=>{if(!on||!MUR)return;const [nx,ny]=pos(e);x.strokeStyle=MUR.warna;x.lineWidth=MUR.uk;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(lx,ly);x.lineTo(nx,ny);x.stroke();lx=nx;ly=ny;if(Math.random()<.1)gesLokal(Math.random()<.5?'kasih':'tunjuk',.4)};
  cv.onpointerup=cv.onpointercancel=()=>{on=false};
  $('mWarna').innerHTML=MWARNA.map((c,i)=>`<button data-c="${c}" style="background:${c}" class="${i?'':'on'}" aria-label="warna"></button>`).join('');
  $('mWarna').querySelectorAll('button').forEach(b=>b.onclick=()=>{MUR.warna=b.dataset.c;$('mWarna').querySelectorAll('button').forEach(q=>q.classList.toggle('on',q===b))});
  $('mUkuran').onclick=()=>{const U=[[3,'Tipis'],[6,'Sedang'],[13,'Tebel'],[24,'Gede']];const i=(U.findIndex(u=>u[0]===MUR.uk)+1)%U.length;MUR.uk=U[i][0];$('mUkuran').textContent='✏️ '+U[i][1]};
  $('mUndo').onclick=()=>{const h=MUR.hist.pop();if(h)x.putImageData(h,0,0)};$('mBatal').onclick=()=>tutupMural();$('mSimpan').onclick=simpanMural}
 $('mUkuran').textContent='✏️ Sedang';$('mWarna').querySelectorAll('button').forEach((q,i)=>q.classList.toggle('on',!i));
 $('muralUI').classList.remove('hide');UI.busy=true;sfx('pop')}
function tutupMural(){if(!MUR)return;cam.dist=MUR.d;MUR=null;$('muralUI').classList.add('hide');UI.busy=false;hintT=1}
async function simpanMural(){if(!MUR)return;if(MUR.coret<3)return toast('Gambar dulu dong 😄');const b=$('mSimpan');b.disabled=true;const id=MUR.id,img=$('mCv').toDataURL('image/jpeg',.78);
 const r=await api('mainMural',{u:ME.u,tok:ME.tok,id,img});b.disabled=false;if(!r.ok)return toast(r.msg||'Gagal nyimpen mural');
 S.inv.bambu--;S.inv.pewarna-=2;for(const k of ['bambu','pewarna'])if(!(S.inv[k]>0))delete S.inv[k];addInv('ilustrasi',1);hitungKarya();tambahXP(20);save();hud();
 SK.mural[id]={u:ME.u,img,ts:Date.now()};gbrTex('mural:'+id,img);tutupMural();sfx('koin');gesMe('hore',1.6);toast('🎨 Mural lo kepajang di tembok kota! +1 📝 Ilustrasi')}
// 🏺 KRIYA: pasang lampu, bangku, pot di kota
async function pasangKriya(k){if(!ME.tok)return toast('Masuk pakai akun dulu.');if(!(S.inv[k]>0))return;const x=P.x+Math.sin(P.yaw)*.9,z=P.z+Math.cos(P.yaw)*.9;if(!free(x,z))return toast('Gak muat di situ. Hadap ke tempat yang lapang.');
 const r=await api('mainKriya',{u:ME.u,tok:ME.tok,k,x,z});if(!r.ok)return toast(r.msg||'Gagal masang');
 S.inv[k]--;if(!S.inv[k])delete S.inv[k];if(r.balik)addInv(r.balik,1);hitungKarya();tambahXP(10);save();hud();sfx('tanam');gesMe('angkat',1);
 SK.kriya.push({id:r.id,u:ME.u,k,x,z,ts:Date.now()});if(r.balik)muatSeniKota();toast(ITEM[k].ic+' '+ITEM[k].nm+' kepasang! Warga bisa liat nama lo.'+(r.balik?' (Maks 3: karya paling lama balik ke tas)':''))}
async function ambilKriya(o){const r=await api('mainKriya',{u:ME.u,tok:ME.tok,do:'ambil',id:o.id});if(!r.ok)return toast(r.msg||'Gagal');addInv(r.k,1);SK.kriya=SK.kriya.filter(q=>q.id!==o.id);save();hud();sfx('pop');toast('↩️ '+KRIYA_NM[r.k]+' masuk tas lagi')}
// 🎬 LAYAR KOTA: editor nyusun tayangan foto & lukisan warga
async function panelLayar(){if(!ME.tok)return toast('Masuk pakai akun dulu.');panel('🎬 LAYAR KOTA','<div class="small">Memuat foto & lukisan warga…</div>');
 const [a,b]=await Promise.all([api('mainFoto'),api('mainLukis')]);const pool=(a.foto||[]).map(o=>({...o,j:'📷'})).concat((b.lukis||[]).map(o=>({...o,j:'🖼️'}))).sort((p,q)=>q.ts-p.ts).slice(0,24);
 if(pool.length<2)return panel('🎬 LAYAR KOTA','<div class="say">Belum cukup foto/lukisan warga buat ditayangin. Ajak Fotografer & Pelukis majang karya dulu!</div>');
 const pil=[];panel('🎬 LAYAR KOTA',`<div class="say">Pilih 2–6 gambar sesuai urutan tayang. Tayangan lo diputer di Layar Kota buat semua warga sampai ada editor lain nyusun yang baru.</div><input id="lyJudul" maxlength="40" placeholder="Judul tayangan, mis. Senja di Kota"><div class="lyGrid pilih">${pool.map((o,i)=>`<div class="lyIt" data-i="${i}"><img src="${o.img}" alt=""><span>${o.j} @${escS(o.u)}</span><b></b></div>`).join('')}</div><button class="pri" id="bLyGo" disabled>🎬 Tayangkan (pakai 1 🎞️ momen)</button>`);
 const upd=()=>{$('pBody').querySelectorAll('.lyIt').forEach(el=>{const n=pil.indexOf(+el.dataset.i);el.classList.toggle('on',n>=0);el.querySelector('b').textContent=n>=0?n+1:''});$('bLyGo').disabled=pil.length<2};
 $('pBody').querySelectorAll('.lyIt').forEach(el=>el.onclick=()=>{const i=+el.dataset.i,n=pil.indexOf(i);if(n>=0)pil.splice(n,1);else if(pil.length<6)pil.push(i);upd()});
 $('bLyGo').onclick=async()=>{if(!(S.inv.momen>0))return toast('Butuh 1 🎞️ momen. Beli rekaman di Studio atau foto bintang 4+.');$('bLyGo').disabled=true;
  const r=await api('mainLayar',{u:ME.u,tok:ME.tok,ids:pil.map(i=>pool[i].id),judul:$('lyJudul').value||'Tayangan Kota'});if(!r.ok){$('bLyGo').disabled=false;return toast(r.msg||'Gagal')}
  S.inv.momen--;if(!S.inv.momen)delete S.inv.momen;addInv('videojadi',1);hitungKarya();tambahXP(20);save();hud();closePanel();muatSeniKota();sfx('juara');toast('🎬 Tayangan lo diputer di Layar Kota! +1 🎞️ Video Jadi')}}
// ---------- 📷 KAMERA (jalur Foto & Video) ----------
let BIDIK=null;
function bisaFoto(){return S&&(S.seni==='foto'||S.seni==='editor')&&!INSIDE&&!TOKO}
function mulaiBidik(){if(!bisaFoto())return;BIDIK={d:cam.dist};cam.dist=Math.max(9,cam.dist*.62);$('bidik').classList.remove('hide');P.ges='kamera';sfx('pop');hintT=1}
function tutupBidik(){if(!BIDIK)return;cam.dist=BIDIK.d;BIDIK=null;$('bidik').classList.add('hide');P.gesT=0;hintT=1}
function isiFrame(){const W=innerWidth,H=innerHeight,x0=W*.12,x1=W*.88,y0=H*.18,y1=H*.7;const dalam=p=>{const s=project(p);return s[0]>x0&&s[0]<x1&&s[1]>y0&&s[1]<y1};const dalamL=p=>{const s=project(p);return s[0]>x0-40&&s[0]<x1+40&&s[1]>y0-40&&s[1]<y1+40};const t=performance.now()/1000;let orang=0,gaya=0,nama=[];
 for(const r of OTH.values())if(dalam([r.x,1,r.z])){orang++;nama.push('@'+r.u);if(r.g&&Date.now()-SKEW-(r.gt||0)<3000)gaya++}
 if(zonaNow()==='kota')for(const w of JALAN)if(dalam([w.x,1,w.z])){orang++;if(w.gT>t)gaya++}
 for(const n of NPCS)if(dalam([n.x,1,n.z]))orang++;
 const tempat=[];if(zonaNow()==='kota'){if(dalamL([PLAZA[0],.5,PLAZA[1]]))tempat.push('air mancur');if(dalamL([PANGGUNG.x,1,PANGGUNG.z]))tempat.push('panggung');if(dalamL([TUGU[0],1,TUGU[1]]))tempat.push('tugu donatur');for(const k in SHOP)if(dalamL([SHOP[k].x,1,SHOP[k].z]))tempat.push(SHOP[k].nm.toLowerCase())}else if(S.tiles.some(T=>T.c&&T.c.ripe))tempat.push('kebun');
 const h=hourNow();const senja=(h>=16.5&&h<18.8)||(h>=5.5&&h<7),malam=h>=19||h<5.5,hujan=S.cuaca==='hujan',fest=typeof festNow==='function'&&festNow();
 let b=1+(orang>=1)+(orang>=3)+(tempat.length?1:0)+(senja||fest||hujan?1:0)+(gaya?1:0);b=Math.max(1,Math.min(5,b));
 const cap=[orang?orang+' warga':'',gaya?'lagi seru-seruan':'',tempat[0]?'di '+tempat[0]:'',senja?'pas senja':malam?'malam hari':'',hujan?'waktu hujan':'',fest?'pas festival':''].filter(Boolean).join(' ')||'Pemandangan Kota Seni';return {b,cap:cap.charAt(0).toUpperCase()+cap.slice(1),orang,tempat,senja,nama}}
let bdT=0;function bidikStep(dt){if(!BIDIK)return;if(INSIDE||TOKO)return tutupBidik();P.ges='kamera';const t=performance.now()/1000;if(P.gesT<t+.3){P.gesS=t;P.gesT=t+.6}MY.g='kamera';bdT+=dt;if(bdT<.4)return;bdT=0;const f=isiFrame();$('bdInfo').textContent='★'.repeat(f.b)+'☆'.repeat(5-f.b)+'  '+f.cap}
function jepret(){if(!BIDIK)return;const f=isiFrame();sfx('pop');const fl=$('flash');fl.classList.remove('on');void fl.offsetWidth;fl.classList.add('on');buzz(30);
 let img='';try{const g=$('gl'),r=g.width/innerWidth;const sx=innerWidth*.12*r,sy=innerHeight*.18*r,sw=innerWidth*.76*r,sh=innerHeight*.52*r;const k=Math.min(1,360/sw);const c=document.createElement('canvas');c.width=Math.round(sw*k);c.height=Math.round(sh*k);const x=c.getContext('2d');x.drawImage(g,sx,sy,sw,sh,0,0,c.width,c.height);x.fillStyle='rgba(255,246,224,.9)';x.fillRect(0,c.height-20,c.width,20);x.fillStyle='#2B1D0E';x.font='800 11px Inter';x.fillText('📷 @'+ME.u+' · Kota Seni · '+'★'.repeat(f.b),6,c.height-6);img=c.toDataURL('image/jpeg',.62)}catch(e){}
 addInv('fotokota',1);if(f.b>=4)addInv('momen',1);misiEv('foto');if(S.alat&&S.seni==='foto'&&S.alat.last!==S.day){S.alat.last=S.day;S.alat.n++;misiEv('karya')}save();
 try{const k='ks_galeri_'+ME.u;const L=JSON.parse(localStorage.getItem(k)||'[]');L.unshift({img,cap:f.cap,b:f.b,ts:Date.now()});localStorage.setItem(k,JSON.stringify(L.slice(0,10)))}catch(e){}
 panel('📸 FOTO BARU',`${img?`<img class="hasilFoto" src="${img}" alt="foto">`:''}<div class="say"><b>${'★'.repeat(f.b)}${'☆'.repeat(5-f.b)}</b> ${f.cap}<br><small>+1 🌆 Foto Kota${f.b>=4?' · +1 🎞️ momen':''}. Tips: foto warga lagi joget, pas senja, atau di festival biar bintangnya penuh.</small></div>${ME.tok&&img?'<button class="pri" id="bPajangFoto">📌 Pajang di Papan Foto kota</button>':''}<button class="ghost" id="bFotoLagi">Foto lagi</button>`);
 if($('bPajangFoto'))$('bPajangFoto').onclick=async()=>{$('bPajangFoto').disabled=true;const r=await api('mainFoto',{u:ME.u,tok:ME.tok,img,cap:f.cap,b:f.b});toast(r.ok?'📌 Fotonya dipajang di Papan Kota!':(r.msg||'Gagal'));if(r.ok)closePanel()};$('bFotoLagi').onclick=closePanel}
async function papanFoto(){panel('📷 PAPAN FOTO','<div class="small">Memuat…</div>');const j=await api('mainFoto');const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 panel('📷 PAPAN FOTO',`<div class="small">Foto karya warga jalur Foto & Video. Mau fotomu di sini? Pilih seni Foto & Video di Studio.</div><div class="gFoto">${(j.foto||[]).map(f=>`<figure><img src="${f.img}" alt=""><figcaption><b>@${esc(f.u)}</b> ${'★'.repeat(f.b)}<br>${esc(f.cap)}</figcaption></figure>`).join('')||'<div class="small">Belum ada foto.</div>'}</div>`)}

// ---------- level seniman ----------
const XPV={karya:25,petik:1,foto:6,panen:1,setor:2,pameran:12,teman:8,forage:1,pasar:4,visit:5,bantu:3};
const LVXP=[0,100,300,650,1200,2000,3200,5000,7500,11000];
const GELAR=['Warga Baru','Seniman Pemula','Seniman Muda','Seniman Kota','Seniman Andalan','Seniman Senior','Maestro','Maestro Kota','Legenda Kota Seni','Ikon Kota Seni'];
function lvOf(xp){let l=1;for(let i=1;i<LVXP.length;i++)if(xp>=LVXP[i])l=i+1;return Math.min(l,LVXP.length)}
const LVHADIAH={2:['Bingkai galeri rumah ke-2 kebuka',null],3:['Bingkai galeri ke-3 kebuka',null],4:['🗿 Patung seni gratis buat taman','taman:patung'],5:['🧱 Pagar bata gratis','pagar:bata'],6:['🐟 Kolam ikan gratis','taman:kolam'],7:['🛝 Ayunan gratis','taman:ayunan'],8:['📬 Kotak surat emas gratis','taman:kotaksurat']};
const slotGaleri=()=>Math.min(3,lvOf(S.xp||0));
function tambahXP(n){if(!S||!n)return;const l0=lvOf(S.xp||0);S.xp=(S.xp||0)+n;floatTxt('✨+'+n+' XP',P.x,2.4,P.z);const l1=lvOf(S.xp);xpBar();if(l1>l0){kabarin('level','Lv'+l1);const hadiah=l1*100;S.money+=hadiah;const LH=LVHADIAH[l1];if(LH&&LH[1])hiasS().punya.push(LH[1]);hud();sfx('juara');buzz(60);burst(P.x,1.6,P.z,['#FFD23F','#FFFFFF','#B388FF'],40,2.4,3.6,.08);
 setTimeout(()=>{if(!UI.busy)panel('⭐ NAIK LEVEL!',`<div class="lvBig">Lv${l1}</div><div class="say">Sekarang lo <b>${GELAR[l1-1]}</b>! Hadiah 💰${hadiah}${LVHADIAH[l1]?' + '+LVHADIAH[l1][0]:''}.<br><small>Gelar ini kelihatan di atas nama lo buat semua warga.</small></div><button class="pri" id="bLvOk">Mantap!</button>`),$('bLvOk')&&($('bLvOk').onclick=closePanel)},300)}}
function xpBar(){if(!S)return;const xp=S.xp||0,l=lvOf(xp),a=LVXP[l-1]||0,b=LVXP[l]||a+1,p=l>=LVXP.length?100:Math.round((xp-a)/(b-a)*100);$('hLv').innerHTML=`⭐ Lv${l} <small>${GELAR[l-1]}</small><i><b style="width:${p}%"></b></i>`}
// ---------- hadiah harian beruntun ----------
const HADIAH=[{ic:'💰',nm:'60 koin',f:()=>{S.money+=60}},{ic:'🌱',nm:'3 benih',f:()=>{const m=tgl(S.day).m;const L=Object.keys(CROP).filter(k=>MUSIMC[k].includes(m));for(let i=0;i<3;i++)addInv(L[Math.floor(Math.random()*L.length)]+'_b',6)}},{ic:'💰',nm:'120 koin',f:()=>{S.money+=120}},{ic:'🥐',nm:'2 roti',f:()=>{addInv('roti',2)}},{ic:'💰',nm:'200 koin',f:()=>{S.money+=200}},{ic:'⭐',nm:'80 XP',f:()=>{tambahXP(80)}},{ic:'🎆',nm:'400 koin + 5 benih + kembang api',f:()=>{setTimeout(()=>kembangApi(P.x,P.z,9),900);S.money+=400;const m=tgl(S.day).m;const L=Object.keys(CROP).filter(k=>MUSIMC[k].includes(m));for(let i=0;i<5;i++)addInv(L[Math.floor(Math.random()*L.length)]+'_b',6)}}];
function cekHarian(){if(!S||ME.guest||S.tut<99)return;const t=tglNyata();S.login=S.login||{d:'',s:0,ambil:''};if(S.login.ambil===t)return;if(S.login.d!==t){S.login.s=S.login.d===tglNyata(1)?S.login.s+1:1;S.login.d=t}
 const i=(S.login.s-1)%7;panel('🎁 HADIAH HARIAN',`<div class="say">🔥 Beruntun <b>${S.login.s} hari</b>! Main tiap hari, hadiahnya makin gede. Hari ke-7 ada 🎆 pesta kembang api buat lo. Bolong sehari = balik ke hari 1.</div><div class="kal">${HADIAH.map((h,k)=>`<div class="${k<i?'udah':k===i?'kini':''}"><small>Hari ${k+1}</small><b>${k<i?'✅':h.ic}</b><span>${h.nm}</span></div>`).join('')}</div><button class="pri" id="bHarian">Ambil hadiah hari ${i+1}</button>${'Notification' in window&&Notification.permission==='default'?'<button class="ghost" id="bIngat">🔔 Ingetin gue pas tanaman siap panen</button>':''}`);if($('bIngat'))$('bIngat').onclick=()=>mintaIngat();
 $('bHarian').onclick=()=>{if(S.login.ambil===t)return;S.login.ambil=t;HADIAH[i].f();hud();sfx('koin');coinFly(60);buzz(40);save();closePanel();toast('🎁 Dapet '+HADIAH[i].nm+'! Besok balik lagi ya');setTimeout(kabarPanen,1200)}}
function kabarPanen(){if(!S)return;const n=S.tiles.filter(T=>T.c&&T.c.ripe).length,h=S.tiles.filter(T=>T.c&&!T.wet&&!T.c.ripe).length;if(n)toast('🧺 '+n+' tanaman lo siap panen!');else if(h&&!UI.busy)toast('💧 '+h+' tanaman lo haus, siram dulu')}
// ---------- pasang di layar HP ----------
let PASANG=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();PASANG=e});
function pasangHP(){if(PASANG){PASANG.prompt();PASANG.userChoice.then(c=>{if(c.outcome==='accepted')toast('📲 Kota Seni udah di layar HP lo!');PASANG=null});return}
 const ig=/Instagram|FBAN|FBAV/.test(navigator.userAgent),ios=/iPhone|iPad/.test(navigator.userAgent);
 panel('📲 PASANG DI HP',ig?`<div class="say">Lo lagi buka dari browser Instagram. Buka dulu di browser HP:</div><div class="row"><div class="ic">1</div><div class="tx">Pencet <b>⋯</b> di kanan atas</div></div><div class="row"><div class="ic">2</div><div class="tx">Pilih <b>Buka di browser</b> (Safari/Chrome)</div></div><div class="row"><div class="ic">3</div><div class="tx">Buka Menu → 📲 Pasang di HP lagi</div></div>`:ios?`<div class="row"><div class="ic">1</div><div class="tx">Pencet tombol <b>Bagikan</b> (kotak panah ke atas) di Safari</div></div><div class="row"><div class="ic">2</div><div class="tx">Pilih <b>Tambah ke Layar Utama</b></div></div><div class="row"><div class="ic">3</div><div class="tx">Pencet <b>Tambah</b>. Ikon Kota Seni muncul di HP lo</div></div>`:`<div class="row"><div class="ic">1</div><div class="tx">Pencet <b>⋮</b> di kanan atas Chrome</div></div><div class="row"><div class="ic">2</div><div class="tx">Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b></div></div>`)}

// ---------- 🎉 FESTIVAL SABTU: tampil di panggung ----------
let FEST=null,festT=9,festSaya=null,festTampil=null,festUji=new URLSearchParams(location.search).get('uji')||'';
const PANG_C=()=>[PANGGUNG.x,PANGGUNG.z];
async function festTarik(){try{const j=await api('mainFest'+(festUji?'&uji='+encodeURIComponent(festUji):''));if(!j.ok)return;const lama=FEST;FEST=j;
 if(j.aktif&&j.now&&j.now.u===ME.u&&!festTampil)mulaiTampil(j.now);
 if(festTampil&&(!j.now||j.now.u!==ME.u))selesaiTampil(lama&&lama.now?lama.now.tepuk:0);
 if(j.now&&(!lama||!lama.now||lama.now.u!==j.now.u)&&j.now.u!==ME.u&&zonaNow()==='kota')toast('🎤 Sekarang tampil: @'+j.now.u+'! Deketin panggung, pencet 👏')}catch(e){}}
function festAktif(){return (festNow()||festUji)&&FEST&&FEST.aktif}
function dekatPanggung(r){return zonaNow()==='kota'&&!INSIDE&&!TOKO&&Math.hypot(P.x-PANGGUNG.x,P.z-PANGGUNG.z)<(r||5.5)}
async function daftarTampil(){if(!ME.tok)return toast('Masuk pakai akun IG buat tampil');const r=await api('mainFest'+(festUji?'&uji='+encodeURIComponent(festUji):''),{u:ME.u,tok:ME.tok,do:'daftar',seni:S.seni||''});if(!r.ok)return toast(r.msg||'Gagal daftar');festSaya=r.antri;toast(r.antri?'🎤 Lo antre ke-'+r.antri+'. Tunggu dipanggil ya!':'🎤 Giliran lo sekarang!');festT=9}
function mulaiTampil(now){festTampil={mulai:Date.now(),aksi:0};if(NG)stopNgamen('diam');if(BIDIK)tutupBidik();P.x=PSPOT[0];P.z=PSPOT[1];P.yaw=-Math.PI/2;GOAL=null;sfx('juara');
 say(['🎤 Giliran lo tampil di panggung festival! Waktu lo 45 detik.',S.seni==='musik'?'Ketuk 🎵 pas beat buat main musik.':'Ketuk ✨ buat pamer karya lo. Makin semangat, makin rame penontonnya!'],'MC FESTIVAL');if(S.seni==='musik')setTimeout(()=>{NG={t0:performance.now()/1000,combo:0,pas:0,koin:0,crowd:[],x:P.x,z:P.z,yaw:P.yaw,lastG:0}},400)}
function aksiTampil(){if(!festTampil)return;festTampil.aksi++;const g={lukis:'kasih',kriya:'kasih',ilustrator:'semangat',editor:'kamera',foto:'kamera'}[S.seni]||'tari';gesMe(g,1.4);sfx('pop');burst(P.x,2,P.z,['#FFD23F','#FF5FA2','#5DADE2','#B388FF'],10,1.4,2.6,.06);floatTxt(['✨','🌟','🎨','🔥','💫'][festTampil.aksi%5],P.x+(Math.random()-.5),2.3,P.z)}
async function selesaiTampil(n){if(!festTampil)return;setTimeout(()=>{if(!festTampil&&diPanggung(P.x,P.z)){P.x=PTURUN[0];P.z=PTURUN[1];P.yaw=Math.PI/2}},300);const bonus=Math.min(40,Math.round((NG?NG.pas:0)/2+festTampil.aksi/3));if(NG)stopNgamen('diam');festTampil=null;try{await api('mainFest'+(festUji?'&uji='+encodeURIComponent(festUji):''),{u:ME.u,tok:ME.tok,do:'bonus',n:bonus})}catch(e){}
 misiEv('karya');tambahXP(40);S.money+=100;hud();save();panel('🎤 PENAMPILAN SELESAI',`<div class="lvBig">👏 ${(n||0)+bonus}</div><div class="say">Tepuk tangan warga: ${n||0} · bonus penampilan: ${bonus}.<br>Hadiah tampil 💰100 + 40 XP. Juara diumumin abis festival, top 3 dapet hadiah gede!</div><button class="pri" id="bFestOk">Mantap!</button>`);$('bFestOk').onclick=closePanel}
let tpCD=0;async function tepukFest(){if(!FEST||!FEST.now)return;const now=performance.now();if(now<tpCD)return;tpCD=now+700;gesMe('tepuk',1);sfx('pop');floatTxt('👏',PANGGUNG.x+(Math.random()-.5)*2,2.6,PANGGUNG.z);if(!ME.tok)return;const r=await api('mainFest'+(festUji?'&uji='+encodeURIComponent(festUji):''),{u:ME.u,tok:ME.tok,do:'tepuk',t:FEST.now.u});if(r.ok){FEST.now.tepuk=r.n;misiEv('emote')}}
function festStep(dt){if(!S)return;const on=festNow()||festUji;if(!on||zonaNow()!=='kota'){if(festTampil&&!on)selesaiTampil(0);return}festT+=dt;if(festT>3){festT=0;festTarik()}
 if(festTampil){if(!diPanggung(P.x,P.z)){P.x=PSPOT[0];P.z=PSPOT[1]}if(Date.now()-festTampil.mulai>52000)selesaiTampil(FEST&&FEST.now?FEST.now.tepuk:0)}
 const n=FEST&&FEST.now;tag('fest',n?`🎤 @${n.u} · 👏 ${n.tepuk+(n.bonus||0)} · ${Math.ceil((FEST.sisa||0)/1000)}d`:FEST&&FEST.aktif?'🎤 Panggung kosong, ayo tampil!':'',FEST&&FEST.aktif&&Math.hypot(P.x-PANGGUNG.x,P.z-PANGGUNG.z)<14?[PANGGUNG.x,3.1,PANGGUNG.z]:null,'fest');
 if(n&&n.u!==ME.u&&zonaNow()==='kota')for(const w of JALAN)if(!w.festOn&&Math.hypot(w.x-PANGGUNG.x,w.z-PANGGUNG.z)<12&&Math.random()<dt*.2){w.festOn=1;w.g='tari';w.gS=performance.now()/1000;w.gT=w.gS+4;setTimeout(()=>w.festOn=0,6000)}}
function panelFest(){const j=FEST||{};const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 panel('🎉 FESTIVAL KOTA SENI',`<div class="say">Tiap <b>Sabtu jam 19.00 WIB</b>. Antre, naik panggung 45 detik, tunjukin seni lo. Penonton tepuk tangan 👏. Top 3 tepuk tangan terbanyak jadi juara minggu ini!</div>${j.now?`<div class="berita hot">🎤 Lagi tampil: <b>@${esc(j.now.u)}</b> · 👏 ${j.now.tepuk+(j.now.bonus||0)}</div>`:''}${(j.antri||[]).length?'<b>Antrean</b><div class="small">'+j.antri.map((u,i)=>(i+1)+'. @'+esc(u)).join(' · ')+'</div>':''}
  <b>Papan skor malam ini</b>${(j.skor||[]).map((o,i)=>`<div class="row"><div class="ic">${['🥇','🥈','🥉'][i]||i+1}</div><div class="tx">@${esc(o.u)}<small>👏 ${o.n}</small></div></div>`).join('')||'<div class="small">Belum ada yang tampil.</div>'}
  ${festSaya||(j.now&&j.now.u===ME.u)||(j.antri||[]).includes(ME.u)?'':'<button class="pri" id="bDaftarFest">🎤 Daftar tampil</button>'}`);if($('bDaftarFest'))$('bDaftarFest').onclick=()=>{closePanel();daftarTampil()}}
async function cekJuaraFest(){if(!ME.tok)return;try{const j=await api('mainFest');if(!j.ok||j.aktif||!j.juara)return;const i=j.juara.findIndex(o=>o.u===ME.u);if(i<0||S.festJuara===j.tgl)return;S.festJuara=j.tgl;const h=[1000,500,250][i];S.money+=h;tambahXP([200,120,80][i]);hud();save();
 setTimeout(()=>{if(!UI.busy)panel('🏆 JUARA FESTIVAL!',`<div class="lvBig">${['🥇','🥈','🥉'][i]}</div><div class="say">Lo juara ${i+1} Festival Kota Seni (${j.tgl}) dengan 👏 ${j.juara[i].n}! Hadiah 💰${h}.</div><button class="pri" id="bJuaraOk">Makasih warga!</button>`),$('bJuaraOk')&&($('bJuaraOk').onclick=closePanel)},8000)}catch(e){}}
// ---------- peta kota ----------
function peta(){if(distrikDi(P.x,P.z)>=0&&zonaNow()==='kota'&&!TOKO&&!INSIDE)return daftarRumah(RCL[distrikDi(P.x,P.z)][0]);const k=7,x0=16,z0=-7,X=x=>((x-x0)*k).toFixed(1),Z=z=>((z-z0)*k).toFixed(1),Wd=(53-x0)*k,Hd=(KZEND+3-z0)*k;
 const jalan=WALK.filter(w=>w[0]>16).map(w=>`<rect x="${X(w[0])}" y="${Z(w[2])}" width="${((w[1]-w[0])*k).toFixed(1)}" height="${((w[3]-w[2])*k).toFixed(1)}" rx="4" fill="#F1DFB4"/>`).join('');
 const danauP=`<ellipse cx="${X(DANAU[0])}" cy="${Z(DANAU[1])}" rx="${DANAU[2]*k}" ry="${DANAU[3]*k}" fill="#4FA3D9" stroke="#E8D5A8" stroke-width="3"/><text x="${X(DANAU[0])}" y="${Z(DANAU[1])+5}" text-anchor="middle" font-size="15">🎣</text><text x="${X(DANAU[0])}" y="${Z(DANAU[1]+DANAU[3]+1.4)}" text-anchor="middle" font-size="9" font-weight="900">DANAU</text>`;
 const pg=PAGAR.filter(p=>p[0]>16).map(([a,b,c,d])=>`<line x1="${X(a)}" y1="${Z(b)}" x2="${X(c)}" y2="${Z(d)}" stroke="#4E8F3A" stroke-width="4" stroke-linecap="round"/>`).join('');
 const pohon=TREES.filter(t=>t[0]>16).map(([x,z,c])=>`<circle cx="${X(x)}" cy="${Z(z)}" r="5" fill="${c}" stroke="#2E5E22" stroke-width="1"/>`).join('');
 const bd=[['studio','🎨'],['benih','🌱'],['roti','🥐']].map(([q,ic])=>{const b=SHOP[q];return `<rect x="${X(b.x-b.w/2)}" y="${Z(b.z-b.d/2)}" width="${b.w*k}" height="${b.d*k}" rx="4" fill="${b.roof}" stroke="#2B1D0E" stroke-width="2"/><text x="${X(b.x)}" y="${Z(b.z)+6}" text-anchor="middle" font-size="16">${ic}</text><text x="${X(b.x)}" y="${Z(b.z+b.d/2)+12}" text-anchor="middle" font-size="9" font-weight="800" fill="#2B1D0E">${b.nm}</text>`}).join('');
 const kl=`<rect x="${X(GERBANGK[0]-1.6)}" y="${Z(GERBANGK[1]-1.6)}" width="${3.2*k}" height="${3.2*k}" rx="5" fill="#FFD23F" stroke="#2B1D0E" stroke-width="2"/><text x="${X(GERBANGK[0])}" y="${Z(GERBANGK[1])+5}" text-anchor="middle" font-size="15">🏘️</text><text x="${X(GERBANGK[0])}" y="${Z(GERBANGK[1]+2.6)}" text-anchor="middle" font-size="9" font-weight="900">KOMPLEKS</text>`+JALANK.filter(st=>st.first).map(st=>{const C=CLUSTER[st.ci],n=C[4];return `<rect x="${X(25.6)}" y="${Z(st.z-5.2)}" width="${25.8*k}" height="${(n*7-.6)*k}" rx="8" fill="${C[2]}" opacity=".28"/><text x="${X(38.3)}" y="${Z(st.z-4.75)+3}" text-anchor="middle" font-size="10" font-weight="900" fill="#2B1D0E">${C[1]}</text>`}).join('');
 const rm=KSLOT.map(h=>{const u=houseOf(h),me=u&&u===ME.u;return `<rect x="${X(h.x-1.3)}" y="${Z(h.z-1.1)}" width="${2.6*k}" height="${2.2*k}" rx="2" fill="${me?'#FFD23F':u?'#E3B48F':'#D6CEC0'}" stroke="#2B1D0E" stroke-width="${me?2.5:1}"/>${me?`<text x="${X(h.x)}" y="${Z(h.z)+5}" text-anchor="middle" font-size="13">⭐</text>`:''}`}).join('');
 const ot=[...OTH.values()].filter(o=>o.x>16&&o.x<60).map(o=>`<circle cx="${X(o.x)}" cy="${Z(o.z)}" r="4.5" fill="#2E86DE" stroke="#fff" stroke-width="1.5"/>`).join('');
 const kota=zonaNow()==='kota'&&!TOKO;const mh=myHouse();const me=kota?[P.x,P.z]:[mh.x,mh.z+1.7];
 panel('PETA KOTA SENI',`<div class="petaWrap"><svg viewBox="0 0 ${Wd} ${Hd}" style="width:100%;display:block"><rect width="${Wd}" height="${Hd}" fill="#9BD17A"/>${kl}${jalan}${danauP}${pg}${pohon}${bd}
  <circle cx="${X(PLAZA[0])}" cy="${Z(PLAZA[1])}" r="${1.4*k}" fill="#9FD8FF" stroke="#2B1D0E" stroke-width="2"/><text x="${X(PLAZA[0])}" y="${Z(PLAZA[1]+2.6)}" text-anchor="middle" font-size="9" font-weight="800">ALUN-ALUN ⛲</text>
  <rect x="${X(PANGGUNG.x-PANGGUNG.w/2)}" y="${Z(PANGGUNG.z-PANGGUNG.d/2)}" width="${PANGGUNG.w*k}" height="${PANGGUNG.d*k}" rx="3" fill="#C0392B"/><text x="${X(PANGGUNG.x)}" y="${Z(PANGGUNG.z)+4}" text-anchor="middle" font-size="12">🎤</text>
  <text x="${X(19.5)}" y="${Z(5.3)+3}" text-anchor="middle" font-size="8" font-weight="800" fill="#2B1D0E">← LAHAN</text>
  ${rm}${ot}<circle cx="${X(me[0])}" cy="${Z(me[1])}" r="10" fill="#E53935" opacity=".25"><animate attributeName="r" values="7;14;7" dur="1.4s" repeatCount="indefinite"/></circle><circle cx="${X(me[0])}" cy="${Z(me[1])}" r="6" fill="#E53935" stroke="#fff" stroke-width="2"/></svg></div>
  <div class="small">📍 Lo lagi di <b>${areaNm(P.x,P.z)}</b>${kota?'':' (titik merah = pintu rumah lo di kompleks)'}. ⭐ rumah lo · 🔵 warga online.</div><div class="wayGrid"><b>📍 Mau ke mana? Pilih, nanti panah kuning nuntun lo</b>${TUJUAN.map((q,i)=>`<button data-way="${i}" class="${WAY&&WAY.nm===q[1]?'on':''}">${q[0]} ${q[1]}</button>`).join('')}${WAY?'<button data-way="x" class="x">✕ Hapus tujuan</button>':''}</div><button class="pri" id="bOvr">🔭 Lihat seluruh kota</button>`);
 $('pBody').querySelectorAll('[data-way]').forEach(b=>b.onclick=()=>{closePanel();if(b.dataset.way==='x'){WAY=null;toast('Tujuan dihapus');return}setWay(+b.dataset.way)});
 $('bOvr').onclick=()=>{closePanel();lihatKota()}}
// ---------- kota bareng: warga lain yang lagi di kota ----------
const OTH=new Map();let netAwal=false,netT=3.4,netBusy=false,SKEW=0;const MY={e:null,eAt:0,g:null,gAt:0};const EMO=['👋','❤️','👏','😂','🔥','🎵'];
const inKota=()=>S&&!INSIDE&&P.x>16.4;
async function netTick(){if(netBusy)return;netBusy=true;try{let j;
 if(!ME.guest&&ME.tok){const ea=MY.e?(Date.now()-MY.eAt)/1000:99;
  j=await (await fetch('/api/akun?a=mainPos',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({u:ME.u,tok:ME.tok,p:{x:P.x,z:P.z,y:P.yaw,lk:PR.lk,col:PR.col,tas:PR.tas,aks:PR.aks|0,seni:S.seni||'',lv:lvOf(S.xp||0),pt:S.pet?S.pet.j+':'+S.pet.c:'',rm:TOKO||'',jk:JAM?JAM.k:'',jn:JAMQ.length?JAMQ.splice(0,30).map(([i,t0])=>[i,Math.max(0,t0-JAMT0)]):null,e:ea<5?MY.e:null,ea,g:MY.g&&Date.now()-MY.gAt<6000?MY.g:null,ga:MY.g?(Date.now()-MY.gAt)/1000:99},cs:CHATS})})).json();
  if(j.now)SKEW=Date.now()-j.now;terimaChat(j.chat);cekDonasiBaru(j.dn);for(const ev of (j.aksi||[]))terimaAksi(ev)}
 else j=await (await fetch('/api/akun?a=mainOn')).json();
 const seen=new Set();for(const o of (j.on||[])){if(o.u===ME.u)continue;seen.add(o.u);let r=OTH.get(o.u);
  if(!r){r={u:o.u,x:o.x,z:o.z,yaw:o.y,ph:Math.random()*6};OTH.set(o.u,r);if(netAwal)sysChat('🟢 @'+o.u+' masuk kota')}if(o.jn&&o.jb&&o.jb!==r.jb){r.jb=o.jb;if(TOKO==='band'&&o.rm==='band'&&JAMPAD[o.jk]){const rr=r;for(const [i,off] of o.jn)setTimeout(()=>{if(TOKO!=='band')return;jamBunyi(o.jk,i,.55);rr.g=o.jk==='gitar'||o.jk==='bass'?'gitar':'semangat';rr.gt=Date.now()-SKEW;rr.hitT=performance.now()/1000},300+off)}}
  Object.assign(r,{rm:o.rm||'',jk:o.jk||'',tx:+o.x||r.x||37,tz:+o.z||r.z||6,ty:isFinite(+o.y)?+o.y:0,lk:o.lk,col:o.col,tas:o.tas,aks:o.aks|0,g:o.g,gt:o.gt,lv:o.lv|0,pt:o.pt||'',seni:o.seni,e:o.e,et:o.et})}
 for(const k of [...OTH.keys()])if(!seen.has(k))dropOth(k);netAwal=true}catch(e){console.warn('netTick',e)}netBusy=false}
function dropOth(k){OTH.delete(k);tag('o:'+k,'',null);tag('oe:'+k,'',null)}
function netStep(dt){if(inKota()&&!document.hidden){netT+=dt;if(netT>(OTH.size?2:4.5)){netT=0;netTick()}}else{netT=3.4;if(OTH.size)for(const k of [...OTH.keys()])dropOth(k)}
 for(const r of OTH.values()){const dx=r.tx-r.x,dz=r.tz-r.z,d=Math.hypot(dx,dz);if(d>6){r.x=r.tx;r.z=r.tz}else if(d>.05){const st=Math.min(d,Math.max(3.4,d/1.4)*dt);r.x+=dx/d*st;r.z+=dz/d*st;r.yaw=Math.atan2(dx,dz);r.mv=true}else{r.mv=false;r.yaw=r.ty}}
 const el=$('hZona');const fs=festNow()?'🎉 Festival lagi jalan di alun-alun!':festToday()?'🎉 Festival malam ini 19.00 WIB':'';
 const tx=[zonaNow()==='kota'?'🌐 Kota · '+OTH.size+' online':VISIT&&!INSIDE?'🏡 Lahan @'+VISIT.u:'🏡 Lahan lo',fs?'🎉 Festival':''].filter(Boolean).join(' · ');if(el.textContent!==tx)el.textContent=tx;$('ctl').classList.toggle('kota',zonaNow()==='kota')}
function kirimEmo(e){MY.e=e;MY.eAt=Date.now();if(inKota())misiEv('emote');sfx('pop');netT=99;$('emoBar').classList.add('hide')}
// ---------- loop ----------
let misiT=0,kolT=0;let perfN=0,perfT=0,perfDone=false;
function setLite(v){LITE=v;try{localStorage.setItem('ks_lite2',v?'1':'0')}catch(e){}size()}
let last=performance.now();let saveT=0;let pay5=false;let stepT=0;
// 🔋 hemat baterai/panas di HP: game jalan normal 60 fps (20 fps cuma pas lagi buka menu), bayangan diperbarui selang-seling
let FRAMEL=0,FRAMEN=0,SHDONE=0;function step(now){if(TOUCH){const min=UI.busy&&!JAM&&!SHOW&&!MAKANA&&!FISH?50:0;if(now-FRAMEL<min-3){requestAnimationFrame(step);return}FRAMEL=now}FRAMEN++;try{stepIsi(now)}catch(e){lapErr(e,'step');errLayar(e,'step');last=now;try{render(now/1000)}catch(e2){errLayar(e2,'render')}requestAnimationFrame(step)}}
// kalau ada error, tampilin kode kecil di pojok bawah biar bisa di-screenshot
var ERRL=0;function errLayar(e,w){if(ERRL>3)return;ERRL++;let b=$('errKecil');if(!b){b=document.createElement('div');b.id='errKecil';b.style.cssText='position:fixed;left:6px;bottom:4px;z-index:9999;font:10px monospace;color:#7a1010;background:rgba(255,255,255,.75);padding:2px 5px;border-radius:4px;max-width:92vw;pointer-events:none';document.body.appendChild(b)}b.textContent+=' ['+w+'] '+String(e&&e.message||e).slice(0,90)+' '+String(e&&e.stack||'').split('\n')[1]?.trim().slice(-40)}
function stepIsi(now){const dt=Math.min(.05,(now-last)/1000);last=now;const t=now/1000;jagaBusy(dt);
 if(S&&!UI.busy){
  // gerak
  let ix=JOY[0],iz=JOY[1];if(KEY.has('a')||KEY.has('arrowleft'))ix-=1;if(KEY.has('d')||KEY.has('arrowright'))ix+=1;if(KEY.has('w')||KEY.has('arrowup'))iz-=1;if(KEY.has('s')||KEY.has('arrowdown'))iz+=1;
  let l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l}
  const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw);let wx=ix*cy+iz*sy,wz=-ix*sy+iz*cy;
  if(l>.15&&!GOAL&&P.gesT>t&&P.ges!=='kena')P.gesT=0;
  if(l>.15)GOAL=null;else if(GOAL){const gx=GOAL.x-P.x,gz=GOAL.z-P.z,gd=Math.hypot(gx,gz);if(gd<GOAL.r){const g=GOAL;GOAL=null;if(g.fx!=null)P.yaw=Math.atan2(g.fx-P.x,g.fz-P.z);if(g.then)g.then()}else{wx=gx/gd;wz=gz/gd;l=1;GOAL.st=(GOAL.st||0)+dt;if(GOAL.st>.5){if(Math.hypot(P.x-GOAL.px,P.z-GOAL.pz)<.15){GOAL=null;wx=wz=0;l=0}else{GOAL.st=0;GOAL.px=P.x;GOAL.pz=P.z}}}}
  if(!INSIDE){const f=fgDeket(.6);if(f)ambilFg(f)}
  tag('goal','⬇',GOAL?[GOAL.x,.6,GOAL.z]:null,'goal');
  const sp=(S.E<30?2.2:3.3);P.vx=wx*sp;P.vz=wz*sp;
  if(!free(P.x,P.z))lepasNyangkut();
  if(l>.15){stepT-=dt;if(stepT<=0){stepT=S.E<30?.42:.3;sfx(zonaNow()==='kota'&&!TOKO?'langkahK':'langkah')}P.yaw=Math.atan2(wx,wz);const nx=P.x+P.vx*dt,nz=P.z+P.vz*dt;if(free(nx,P.z))P.x=nx;if(free(P.x,nz))P.z=nz}else{P.vx=P.vz=0}
  // waktu
  waktuStep();
  saveT+=dt;if(saveT>20){saveT=0;saveLocal()}
  srvT+=dt;if(srvT>60)saveServer();
  // President jalan pelan ke tujuan
  const dx=PNPC.tx-PNPC.x,dz=PNPC.tz-PNPC.z,dd=Math.hypot(dx,dz);if(dd>.05){const s2=Math.min(dd,1.8*dt);PNPC.x+=dx/dd*s2;PNPC.z+=dz/dd*s2;PNPC.yaw=Math.atan2(dx,dz)}else PNPC.yaw=Math.atan2(P.x-PNPC.x,P.z-PNPC.z);
  if(Math.floor(t*4)%4==0)hud();
 }
 if(S&&!perfDone&&!UI.busy&&!document.hidden){perfN++;perfT+=dt;if(perfT>8){const lb=perfT/perfN;if(!LITE&&lb>1/(TOUCH?20:26)){setLite(true);toast('HP lo agak berat, mode ringan dinyalain biar lancar')}else if(LITE&&!LOWRES&&lb>1/20){LOWRES=true;size();perfDone=true;toast('Grafis dikecilin dikit lagi biar lancar')}else perfDone=true;perfN=0;perfT=0}}
 if(S&&SPIN)P.yaw+=dt*1.1;
 fxStep(dt);if(SHAKE>.01){cam.tx+=(Math.random()-.5)*SHAKE;cam.tz+=(Math.random()-.5)*SHAKE;SHAKE*=.82}
 if(S){try{festStep(dt)}catch(e){lapErr(e,"st")}try{tombolSeni()}catch(e){lapErr(e,"st")}try{portalStep()}catch(e){lapErr(e,"st")}try{zonaStep()}catch(e){lapErr(e,"st")}try{miniStep(dt)}catch(e){lapErr(e,"st")}try{bubbleStep()}catch(e){lapErr(e,"st")}try{hotbarStep()}catch(e){lapErr(e,"st")}try{logStep(dt)}catch(e){lapErr(e,"st")}try{evStep(dt)}catch(e){lapErr(e,"st")}try{ngamenStep(dt,performance.now()/1000)}catch(e){lapErr(e,"st")}try{busStep(dt)}catch(e){lapErr(e,"st")}try{burungStep(dt)}catch(e){lapErr(e,"st")}try{panduStep(dt)}catch(e){lapErr(e,"st")}try{aktivStep(dt)}catch(e){lapErr(e,"st")}try{ambStep(dt)}catch(e){lapErr(e,"st")}try{idleStep(dt)}catch(e){lapErr(e,"st")}try{fishStep(dt)}catch(e){lapErr(e,"st")}try{petStep(dt)}catch(e){lapErr(e,"st")}try{if(TOKO==='kandang')ayamStep(dt)}catch(e){lapErr(e,"st")}try{casStep()}catch(e){lapErr(e,"st")}try{tidurJaga(dt)}catch(e){lapErr(e,"st")}try{lompatStep(dt)}catch(e){lapErr(e,"st")}try{lombaStep(dt)}catch(e){lapErr(e,"st")}try{tandaPanen()}catch(e){lapErr(e,"st")}try{ovrStep()}catch(e){lapErr(e,"st")}try{vilStep(dt)}catch(e){lapErr(e,"st")}try{showStep(dt)}catch(e){lapErr(e,"st")}try{lukisStep()}catch(e){lapErr(e,"st")}try{bidikStep(dt)}catch(e){lapErr(e,"st")}try{dengarNgamen(dt)}catch(e){lapErr(e,"st")}try{hintStep(dt)}catch(e){lapErr(e,"st")}try{if(AJAK.length&&!UI.busy)tampilAjak()}catch(e){lapErr(e,"st")}try{netStep(dt)}catch(e){lapErr(e,"st")}try{cekFestival()}catch(e){lapErr(e,"st")}try{cekVisit()}catch(e){lapErr(e,"st")}try{babStep(dt)}catch(e){lapErr(e,"st")}try{jalanStep(dt)}catch(e){lapErr(e,"st")}try{misiT+=dt}catch(e){lapErr(e,"st")}try{if(misiT>30){misiT=0;cekMisi()}kolT+=dt}catch(e){lapErr(e,"st")}try{if(kolT>120){kolT=0;koleksi()}}catch(e){lapErr(e,"st")}}
 if(camBelakang()&&Math.hypot(P.vx,P.vz)>.1){let d=(P.yaw+Math.PI)-cam.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));cam.yaw+=d*(1-Math.exp(-dt*2.6))}
 if(S){const k=BUS?1:1-Math.exp(-dt*(INTRO?(INTRO.k||1.2):6));const fx=INTRO?INTRO.x:CAMF?CAMF.x:P.x,fz=INTRO?INTRO.z:CAMF?CAMF.z:P.z+.4;{/* 🔍 zoom ke avatar tiap aksi (tanam, siram, panen, ngobrol, ambil telur, dll.), balik lagi pas jalan */const lagiAksi=t<(P.actT||0)+1.1||(P.gesT>t&&P.ges&&P.ges!=='diam')||!!UI.dlg||!!MAKANA;const zt=!CAMF&&!INTRO&&!OVR&&!SHOW&&!JAM&&!BUS&&lagiAksi&&Math.hypot(P.vx,P.vz)<.1?.78:1;ZM+=(zt-ZM)*(1-Math.exp(-dt*(zt<ZM?2.2:1.4)))}if(CAMF&&!INTRO){const kk=1-Math.exp(-dt*4);let dy=CAMF.yaw-cam.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));cam.yaw+=dy*kk;cam.pitch+=(CAMF.pitch-cam.pitch)*kk;cam.dist+=(CAMF.dist-cam.dist)*kk;cam.ty+=((CAMF.ty??.6)-cam.ty)*kk}cam.tx+=(fx-cam.tx)*k;cam.tz+=(fz-cam.tz)*k;render(t)}
 music(t);
 requestAnimationFrame(step)}
// 🎣 Taman Danau: area jelas, dipagari semak, nyambung ke alun-alun (selatan) & halte kota
WALK.push([28.6,38.4,15.8,24.6],[35.5,37.5,11.2,16]);
{const i=PAGAR.findIndex(p=>p[0]===33.3&&p[1]===11.4&&p[2]===46.8);if(i>=0)PAGAR.splice(i,1,[33.3,11.4,35.5,11.4],[37.5,11.4,40.6,11.4],[40.6,11.4,40.6,14.0],[40.6,14.0,47.8,14.0],[50.8,14.0,56.2,14.0])}
PAGAR.push([35.5,11.4,35.5,15.8],[37.5,11.4,37.5,15.8],[28.6,15.8,35.5,15.8],[37.5,15.8,38.4,15.8],[28.6,15.8,28.6,24.4],[38.4,15.8,38.4,24.4],[31.2,24.4,38.4,24.4],[31.2,24.4,31.2,27.4]);
const DANAU=[33,20.2,3.5,2.5];const diAir=(x,z)=>!diDermaga(x,z)&&elLB(x,z)<1;
const SOLID=[[MENARA.x,MENARA.z,MENARA.w,MENARA.d],[42.9,20.4,3.5,4.1],[55.6,20.4,3.7,4.1],[LOMBAP[0],LOMBAP[1]-.1,1.8,.25],[ORDERP[0],ORDERP[1],1.3,.25],[PANGGUNG.x,PANGGUNG.z,PANGGUNG.w,PANGGUNG.d],[41.4,6.3,.2,1.9],[41.4,13.2,.2,1.3],[52.2,5.95,.3,.3],[52.2,13.65,.3,.3],[KANTOR.x,KANTOR.z,KANTOR.w,KANTOR.d],[STB.x,STB.z,STB.w,STB.d],[HOUSE.x,HOUSE.z,HOUSE.w,HOUSE.d],[SHOP.studio.x,SHOP.studio.z,SHOP.studio.w,SHOP.studio.d],[SHOP.benih.x,SHOP.benih.z,5,4],[SHOP.roti.x,SHOP.roti.z,5,4],[BOXP[0],BOXP[1],1.1,.8],[LAPAK[0],LAPAK[1],1.3,.5],[TUGU[0],TUGU[1],.9,.9],[PLAZA[0],PLAZA[1],2.4,2.4],...KSLOT.map(h=>[h.x,h.z,2.6,2.2]),...KSLOT.flatMap(h=>[[h.x-3.2,h.z+1.9,.25,1.5],[h.x+3.2,h.z+1.9,.25,1.5]]),...Object.values(PAPAN).map(([x,z])=>[x,z,1.5,.3])];
function dekatPagar(x,z){for(const [x0,z0,x1,z1] of PAGAR){const dx=x1-x0,dz=z1-z0,L=dx*dx+dz*dz||1;let f=((x-x0)*dx+(z-z0)*dz)/L;f=Math.max(0,Math.min(1,f));if(Math.hypot(x-(x0+dx*f),z-(z0+dz*f))<.2)return true}return false}
function free(x,z){if(TOKO){const R=TROOM[TOKO];if(x<R.x-R.w/2+.35||x>R.x+R.w/2-.35||z<R.z-R.d/2+.4||z>R.z+R.d/2-.15)return false;for(const [cx,cz,w,d] of tokoSolid(R))if(Math.abs(x-cx)<w/2+.25&&Math.abs(z-cz)<d/2+.25)return false;return true}
 if(INSIDE){const R=ROOM;if(x<R.x-R.w/2+.3||x>R.x+R.w/2-.3||z<R.z-R.d/2+.35||z>R.z+R.d/2-.2)return false;for(const [cx,cz,w,d] of RSOLID.concat((S.perabot||[]).filter(k=>PSOLID[k]).map(k=>PSOLID[k])))if(Math.abs(x-cx)<w/2+.25&&Math.abs(z-cz)<d/2+.25)return false;return true}
 if(!inWalk(x,z))return false;if(diAir(x,z))return false;if(!((P.jy||0)>.22)&&x>16.4&&dekatPagar(x,z)&&!dekatPagar(P.x,P.z))return false;if(S&&(VISIT?VISIT.kandang:S.kandang)&&kandangNabrak(x,z))return false;for(const [cx,cz,w,d] of SOLID)if(Math.abs(x-cx)<w/2+.25&&Math.abs(z-cz)<d/2+.25)return false;
 const TX=Math.floor(x),TZ=Math.floor(z);const T=VISIT&&x<16.4?(TX>=0&&TX<FW&&TZ>=0&&TZ<FD?VISIT.tiles[TX*FD+TZ]:null):ti(TX,TZ);if(T&&(T.t=='rock'||T.t=='stump'))return false;
 // pagar lahan (celah: timur z 4..6.5, utara bebas, selatan gerbang ke kebun x 9.6..11.5)
 const inF=x>-.5&&x<FW+.5&&z>-.35&&z<FD+.3;if(!inF){}else{if(Math.abs(z-(FD+.3))<.2&&!(x>9.55&&x<11.55))return false;if(Math.abs(x+.5)<.2)return false;if(Math.abs(x-(FW+.5))<.2&&!(z>3.6&&z<6.9))return false}
 for(const [tx,tz] of TREES)if(Math.hypot(x-tx,z-tz)<.5)return false;return true}

// ---------- masuk ----------
async function api(a,body){const r=await fetch('/api/akun?a='+a,body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}:{});const j=await r.json().catch(()=>({}));if(j&&j.beku&&S&&a!=='mainMasuk')akunBeku();return j}
function start(st){S=st;if(S.musimM==null)S.musimM=tgl(S.day).m;muatWarga();setInterval(()=>{if(!document.hidden)muatWarga()},300000);try{initKoleksi()}catch(e){}setTimeout(cekJuaraFest,9000);setTimeout(cekKado,6000);setTimeout(kabarHarian,7000);setTimeout(cekSukaGaleri,9000);setInterval(()=>{if(!document.hidden)cekKado()},120000);setTimeout(()=>{xpBar();const f=()=>{if(UI.busy||UI.dlg||PINDAH||(S.tut<99&&!ME.guest))return setTimeout(f,3000);if(!ME.guest&&(S.login||{}).ambil!==tglNyata())cekHarian();else kabarPanen()};setTimeout(f,6000)},500);setTimeout(muatDonasi,2000);setInterval(muatDonasi,300000);setTimeout(muatSeniKota,1500);setInterval(muatSeniKota,120000);try{const lk=localStorage.getItem('ks_lukis_'+ME.u);if(lk)gbrTex('rumahLukis',lk)}catch(e){}setTimeout(loadTeman,2500);setTimeout(chatAwal,1500);cam.dist=CAMM==='lebar'?(TOUCH?30:26):(TOUCH?19:17);S.perabot=S.perabot||[];if(!S.cuaca)S.cuaca=cuacaOf(S.day);setTimeout(cekJuara,5000);loadKompleks();cekMisi();setTimeout(koleksi,3000);S.proses=(S.proses||[]).map(p=>typeof p==='string'?{k:p,t:Date.now()+5*60000}:p);if(!S.tglH)S.tglH=tglNyata();if(S.eT)S.E=Math.min(EMAX(),S.E+Math.max(0,Date.now()-S.eT)/60000);for(const T of S.tiles||[])if(T.c&&CROP[T.c.k]){delete T.c.kering;if(!T.c.ripe&&!T.c.w){const C=CROP[T.c.k];T.c.w=Date.now()-Math.min(.9,(T.c.age||0)/C.grow)*tumbuhMs(T.c.k);T.wet=1}}S.tlv=S.tlv||{};S.foto=S.foto||{};S.pajang=S.pajang||[];audioOn();if(!S.biji){for(const k in S.inv)if(/_b$/.test(k))S.inv[k]*=9;S.biji=1}pakaiLook();if(!S.fg||!S.fg.length)spawnForage();
 if(!S.j0)S.j0=junk(newState(ME.u,false).tiles);
 if(S.tut>=99)PNPC.x=PNPC.tx=PRESSPOT[0],PNPC.z=PNPC.tz=PRESSPOT[1];
 $('gate').classList.add('hide');hud();
 const go=()=>{$('hud').classList.remove('hide');$('ctl').classList.remove('hide');hud();
  const greet=()=>{if(S.tut===0)setTimeout(()=>say(['Halo! Gue President Kota Seni. Samperin gue di depan rumah lo, terus pencet tombol bulet gede di kanan bawah.']),400)};
  if(!S.look)return bikinAvatar(go);
  if(false)setTimeout(()=>{S.studioAnn=1;say(['Kabar gembira! STUDIO udah buka, di utara jalan sebelah toko benih.','Di sana lo pilih seni lo sendiri: Musik, Lukis, Kriya, Videografer & Fotografer, Editor, atau Ilustrator.'])},600);
  if(!S.bday)return pickBday(()=>{if(isBday()&&S.bdGot!==S.day)bdayGift(greet);else greet()});
  greet()};
 if(S.tut===0&&!S.intro)intro(go);else go()}
// ---------- pembuka (kilas balik, bisa dilewati) ----------
let INTRO=null;
function intro(done){UI.busy=true;S.intro=1;const el=$('intro'),tx=$('iTxt'),im=$('iImg');el.classList.remove('hide');
 const SL=[{c:[PLAZA[0],8],sep:1,t:'Dulu, Kota Seni kota paling rame. Musik di mana-mana, kebun di mana-mana.'},
  {c:[30,6],sep:2,t:'Sampai suatu hari… kota ini hancur.'},
  {c:[8,6],sep:1,t:'Warga pergi. Lahan-lahan jadi rusak. Batu, tunggul, rumput liar di mana-mana.'},
  {c:[8,2],sep:0,t:'Sekarang lo datang. Ini lahan lo.'}];
 let i=-1,tm=0;const next=()=>{clearTimeout(tm);i++;if(i>=SL.length)return end();const s=SL[i];INTRO=s.c?{x:s.c[0],z:s.c[1]}:INTRO;
  glc.style.filter=s.sep==2?'sepia(1) contrast(1.3) brightness(.5)':s.sep?'sepia(.85) brightness(.9)':'';if(s.sep==2)SHAKE=.7;im.classList.toggle('on',!!s.img);tx.classList.remove('on');void tx.offsetWidth;tx.textContent=s.t;tx.classList.add('on');tm=setTimeout(next,4600)};
 const end=()=>{clearTimeout(tm);INTRO=null;glc.style.filter='';el.classList.add('hide');UI.busy=false;save();done()};
 el.onclick=e=>{if(e.target.id==='iSkip')return end();next()};next()}
function bdayGift(cb){S.bdGot=S.day;S.money+=200;addInv('roti',2);hud();sfx('koin');
 say(['Selamat ulang tahun, @'+ME.u+'! 🎂','Ini hadiah dari Kota Seni: 💰200 sama 2 roti. Jangan dihabisin sekaligus ya.'],null,cb)}
// ---------- buat avatar (awal game) ----------
const KULIT=['#F5D3B0','#E8B68A','#C98F62','#A06A43','#6E4630'],RAMBUT=['Pendek','Keriting','Gondrong','Diikat','Cepak','Poni','Panjang','Kuncir dua','Cepol','Kepang','Bob'],WAJAH=['Biasa','Manis (bulu mata)'],BAWAH=['Celana','Rok','Dress'],WRAMBUT=['#1A1A1A','#3A2414','#6B4423','#A06A2C','#7A2E1E'];
const AKS=['Tanpa','Topi depan','Topi belakang','Bunga','Bando','Pita','Jepit','Mahkota bunga'];
const BAJU=['#3F7CC4','#E53935','#2E7D32','#F4A261','#8E44AD','#F2C94C','#1ABC9C','#2B2B2B','#FF8FB1','#B388FF','#FFFFFF'],TASW=['#C0392B','#E67E22','#27AE60','#2980B9','#8E5A3B','#2B2B2B','#FF5FA2','#B388FF'];
function pakaiLook(){if(S&&S.look){PR.lk=S.look.lk;PR.col=S.look.col;PR.tas=S.look.tas;PR.aks=S.look.aks|0}else{PR.tas=TASW[0];PR.aks=0}}
let SPIN=false,AVTAB='r';const AVA_TY=()=>innerHeight>innerWidth?-.75:.1;
function bikinAvatar(done){SPIN=true;const old={dist:cam.dist,pitch:cam.pitch,ty:cam.ty};cam.dist=5.2;cam.pitch=.38;cam.ty=AVA_TY();P.yaw=cam.yaw;INTRO={x:P.x,z:P.z,k:5};$('tags').classList.add('hide');$('hud').classList.add('hide');
 const cur=(S.look&&S.look.lk||'1:0:0').split(':').map(Number);let v={k:cur[0],r:cur[1],w:cur[2],f:cur[3]|0,o:cur[4]|0,b:BAJU.indexOf(S.look&&S.look.col),t:TASW.indexOf(S.look&&S.look.tas),a:(S.look&&S.look.aks)|0};if(v.b<0)v.b=0;if(v.t<0)v.t=0;
 const apply=()=>{PR.lk=v.k+':'+v.r+':'+v.w+':'+v.f+':'+v.o;PR.col=BAJU[v.b];PR.tas=TASW[v.t];PR.aks=v.a};
 const sw=(key,list,isCol)=>list.map((c,i)=>`<button class="sw ${v[key]==i?'on':''}" data-${key}="${i}" ${isCol?`style="background:${c}"`:''}>${isCol?'':c}</button>`).join('');
 const TABS=[['k','Kulit',KULIT,1],['r','Rambut',RAMBUT,0],['w','Warna rambut',WRAMBUT,1],['b','Baju',BAJU,1],['t','Tas',TASW,1],['a','Topi & hiasan',AKS,0],['o','Bawahan',BAWAH,0],['f','Wajah',WAJAH,0]];
 const draw=()=>{apply();const T=TABS.find(x=>x[0]===AVTAB)||TABS[0];panel('🪞 GANTI TAMPILAN',`<div class="avPreset"><button data-pre="0">👦 Gaya cowok</button><button data-pre="1">👧 Gaya cewek</button></div><div class="avTab">${TABS.map(x=>`<button data-avt="${x[0]}" class="${x[0]===T[0]?'on':''}">${x[1]}</button>`).join('')}</div><div class="avr"><div class="sws${T[3]?'':' txt'}">${sw(T[0],T[2],T[3])}</div></div><button class="pri" id="bAva">✔ Selesai, ini gue!</button>`);
  $('pBody').querySelectorAll('[data-avt]').forEach(bt=>bt.onclick=()=>{AVTAB=bt.dataset.avt;sfx('pop');draw()});
  $('pX').classList.add('hide');$('panel').classList.add('ava');
  $('pBody').querySelectorAll('[data-pre]').forEach(bt=>bt.onclick=()=>{Object.assign(v,bt.dataset.pre==='1'?{r:6,f:1,o:1,b:8,t:6,a:5}:{r:0,f:0,o:0,b:0,t:0,a:0});sfx('pop');draw()});
  for(const key of ['k','r','w','f','o','b','t','a']){const bs=$('pBody').querySelectorAll('[data-'+key+']');bs.forEach(bt=>bt.onclick=()=>{v[key]=+bt.dataset[key];sfx('buka');bs.forEach(x=>x.classList.toggle('on',x===bt));apply()})}
  $('bAva').onclick=()=>{SPIN=false;P.yaw=cam.yaw;S.look={lk:PR.lk,col:PR.col,tas:PR.tas,aks:PR.aks};$('pX').classList.remove('hide');$('panel').classList.remove('ava');closePanel();Object.assign(cam,old);$('tags').classList.remove('hide');$('hud').classList.remove('hide');INTRO=null;save();toast('Avatar lo udah jadi!');done()}};
 draw()}
// ---------- pilih ulang tahun ----------
function pickBday(done){let m=0,d=0;const draw=()=>{panel('ULANG TAHUN LO',`<div class="say"><b>President:</b> Satu lagi. Kapan ulang tahun lo? Biar warga kota bisa ngerayain.</div>
  <div class="mus">${MUSIM.map((n,k)=>`<button data-m="${k}" class="${k==m?'on':''}">${n}</button>`).join('')}</div>
  <div class="cal">${Array.from({length:30},(_,k)=>`<button data-d="${k+1}" class="${k+1==d?'on':''}">${k+1}</button>`).join('')}</div>
  <button class="pri" id="bBd" ${d?'':'disabled'}>${d?'Simpan: '+MUSIM[m]+' hari '+d:'Pilih tanggal dulu'}</button><div class="small" style="text-align:center">1 tahun di kota = 4 musim × 30 hari.</div>`,()=>done());
  $('pX').classList.add('hide');
  $('pBody').querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{m=+b.dataset.m;draw()});$('pBody').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{d=+b.dataset.d;draw()});
  $('bBd').onclick=()=>{if(!d)return;S.bday={m,d};$('pX').classList.remove('hide');closePanel();save();toast('🎂 Ulang tahun: '+MUSIM[m]+' hari '+d);done()}};draw()}
function gateMsg(s){$('gMsg').innerHTML='<b>President:</b> '+s}
let GU=null,GNEW=false,GLOC=null;
$('gCek').onclick=async()=>{const u=$('gUser').value.trim().replace(/^@/,'').toLowerCase();if(!u)return;
 if(!/^[a-z0-9._]{1,30}$/.test(u))return gateMsg('Itu kayaknya nama tampilan, bukan username. Username IG cuma huruf, angka, titik, sama garis bawah (contoh: <b>budi.santoso_</b>).');
 gateMsg('Bentar, gue cek di Buku Warga…');
 const r=await api('mainCek&u='+encodeURIComponent(u));
 if(!r.ok){gateMsg(r.msg||'Server lagi sibuk, coba lagi ya.');return}
 GU=u;GNEW=!r.pin;GLOC=null;try{const lc=JSON.parse(localStorage.getItem('ks_main_'+u)||'null');if(lc&&(lc.day||0)>1)GLOC=lc}catch(e){}$('gStep3').classList.add('hide');$('gStep1').classList.add('hide');$('gStep2').classList.remove('hide');
 if(GNEW&&GLOC){gateMsg('🏗️ Server kota baru pindah, jadi bikin kode 4 angka lagi ya (boleh sama kayak dulu). Progres lo di HP ini (Hari '+GLOC.day+') <b>otomatis kebawa</b>, langsung main!');$('gPinMsg').textContent='Kode ini dipakai tiap mau main. Lupa kode? DM @viralindongid.';$('gPin2').classList.remove('hide')}
 else if(GNEW){gateMsg(r.buku?'Ketemu! @'+u+(r.lama?' (Warga Lama, ada hadiah awal)':'')+'. Bikin kode 4 angka buat ngunci lahan lo.':'Username baru: @'+u+'. Bikin kode 4 angka, terus LANGSUNG bisa main! Nanti cukup follow @viralindongid + DM kode verifikasi biar semua fitur kebuka.');$('gPinMsg').textContent='Kode ini dipakai tiap mau main. Lupa kode? DM @viralindongid.';$('gPin2').classList.remove('hide')}
 else{gateMsg('Selamat datang lagi, @'+u+'! Masukin kode 4 angka lo.');$('gPinMsg').textContent='';$('gPin2').classList.add('hide')}
 GU_LAMA=!!r.lama;$('gPin').focus()};
let GU_LAMA=false;
$('gBalik').onclick=()=>{$('gStep2').classList.add('hide');$('gStep1').classList.remove('hide');gateMsg('Tulis username IG lo, gue cek di Buku Warga.')};
$('gMasuk').onclick=async()=>{const p=$('gPin').value.trim();if(!/^\d{4}$/.test(p))return gateMsg('Kodenya harus 4 angka.');if(GNEW&&$('gPin2').value.trim()!==p)return gateMsg('Kode kedua beda. Ulangin ya.');
 gateMsg('Bentar…');const r=await api('mainMasuk',{u:GU,pin:p,baru:GNEW,pindah:GNEW&&GLOC?1:0});
 if(!r.ok)return gateMsg(r.beku?'⛔ Akun @'+GU+' dibekuin admin (biasanya karena belum follow @viralindongid). DM @viralindongid kalau ini salah. Lo masih bisa coba demo.':(r.msg||'Kode salah. Lupa? DM @viralindongid.'));
 if(r.pending)return tungguVerif(r.kode,p);
 ME={u:GU,guest:false,pin:p,tok:r.tok,verif:r.verif!==false,cek:!!r.cek,kode:r.kode||null};if(ME.cek)setTimeout(()=>{const f=()=>{if(UI.busy||UI.dlg||!S||S.tut<1)return setTimeout(f,2500);infoCek(true)};f()},9000);if(r.pulih)setTimeout(()=>{const f=()=>{if(UI.busy||UI.dlg)return setTimeout(f,1500);tampilPulih(r.pulih,true)};f()},4000);let st=r.s;let loc=null;try{loc=JSON.parse(localStorage.getItem('ks_main_'+GU)||'null')}catch(e){}
 let push=false;if(loc&&(!st||((loc.ts||0)>(st.ts||0)&&(loc.day||0)>=(st.day||0)))){push=true;st=loc}
 if(!st){let dm=null;try{dm=JSON.parse(localStorage.getItem('ks_main_tamu')||'null')}catch(e){}if(dm&&dm.tut>=1){st=dm;delete st.demoMulai;push=true;try{localStorage.removeItem('ks_main_tamu');localStorage.removeItem('ks_demo_bawa')}catch(e){}setTimeout(()=>toast('🎉 Progres demo lo kebawa ke akun @'+GU+'!'),3000)}}
 if(!st)st=newState(GU,GU_LAMA);start(st);if(push)saveServer()};
function tungguVerif(kode,p){$('gStep2').classList.add('hide');$('gStep3').classList.remove('hide');$('gKode').textContent=kode;gateMsg('Tinggal satu langkah! Buktiin <b>@'+GU+'</b> beneran akun IG lo: kirim DM berisi kode di bawah ke <b>@viralindongid</b>. Begitu dicek tim, akun lo aktif.');
 $('gKode').onclick=()=>{try{navigator.clipboard.writeText(kode).then(()=>toast('Kode disalin')).catch(()=>{})}catch(e){}};$('gDM').href='https://ig.me/m/viralindongid';
 $('gCekLagi').onclick=async()=>{gateMsg('Bentar, gue cek…');const r=await api('mainMasuk',{u:GU,pin:p,baru:false});if(r.ok&&!r.pending){$('gStep3').classList.add('hide');$('gStep2').classList.remove('hide');$('gPin').value=p;GNEW=false;$('gMasuk').click()}else gateMsg(r.ok?'Belum dicek tim. DM-nya udah kekirim? Coba cek lagi sebentar lagi ya.':(r.msg||'Gagal, coba lagi.'))}}
$('gLupa').onclick=()=>{$('gStep2').classList.add('hide');$('gStep4').classList.remove('hide');gateMsg('Masukin kode pemulihan lo (contoh: gitar-senja-kopi-42), terus bikin kode 4 angka baru.')};
$('gLupaBalik').onclick=()=>{$('gStep4').classList.add('hide');$('gStep2').classList.remove('hide')};
$('gPulihGo').onclick=async()=>{const f=$('gFrasa').value.trim(),pin=$('gPinBaru').value.trim();if(!/^\d{4}$/.test(pin))return gateMsg('Kode baru harus 4 angka.');const r=await api('mainPulih',{u:GU,f,pin});if(!r.ok)return gateMsg(r.msg||'Gagal');$('gStep4').classList.add('hide');$('gStep2').classList.remove('hide');$('gPin').value=pin;GNEW=false;gateMsg('Kode baru udah aktif! Masuk…');$('gMasuk').click()};
$('gTamu').onclick=()=>{ME={u:'tamu',guest:true,pin:null};let loc=null;try{loc=JSON.parse(localStorage.getItem('ks_main_tamu')||'null')}catch(e){}const st0=loc||newState('tamu',false);if(!st0.demoMulai)st0.demoMulai=Date.now();start(st0);if(demoHabis())return;toast('🎮 Selamat main! Progres bisa disimpen kapan aja lewat daftar IG')};
$('gUser').addEventListener('keydown',e=>{if(e.key=='Enter')$('gCek').click()});$('gPin').addEventListener('keydown',e=>{if(e.key=='Enter'&&(!GNEW))$('gMasuk').click()});
addEventListener('visibilitychange',()=>{if(document.hidden&&S)save()});addEventListener('pagehide',()=>{if(S)save()});
$('load').classList.add('hide');
// pratinjau cepat: ?tamu=1
if(new URLSearchParams(location.search).get('tamu'))$('gTamu').click();
window.__G={petikNg:()=>petik(),lemparPancing:()=>lemparPancing(),mulaiNgamen:()=>mulaiNgamen(),get REEL(){return REEL},get CAMF(){return CAMF},masukRumah:()=>masukRumah(),kembangApi:(x,z,n)=>kembangApi(x,z,n),cekHarian:()=>cekHarian(),panelSiaran:()=>panelSiaran(),jalanAktif:()=>jalanAktif(),jalanN:()=>JALAN.length,get misiL(){return S.misi&&S.misi.list.map(m=>m.k)},cekMisi:()=>cekMisi(),SOLIDcek:(x,z)=>SOLID.filter(([cx,cz,w,d])=>Math.abs(x-cx)<w/2+.25&&Math.abs(z-cz)<d/2+.25),free:(x,z)=>free(x,z),inWalk:(x,z)=>inWalk(x,z),get HPREV(){return HPREV},set HPREV(v){HPREV=v},get ERRK(){return ERRK},setRumah:v=>{RMINE=v},myHouseInfo:()=>myHouseInfo(),openTas:()=>openTas(),bikinAvatar:()=>bikinAvatar(()=>{}),panelHias:()=>panelHias(),makanAnim:k=>makanAnim(k,()=>{}),kotakJual:()=>kotakJual(),ngobrolPembeli:()=>ngobrolPembeli(),get S_(){return S},keluarToko,pintar,get TOKO_(){return TOKO},vilSalah,panelOrder,orderHari,lompat,get JAM(){return JAM},get AYAMS(){return AYAMS},angkatAyam:a=>{HELD=a},get SHOW(){return SHOW},get VIL(){return VIL},vilStep,konserKetuk,setIntro:(x,z)=>{if(INTRO){INTRO.x=x;INTRO.z=z;INTRO.k=20}},get INSIDE(){return INSIDE},setLite,mainKeLahan,get VISIT(){return VISIT},pulang,usePakai,kandangDraw,setJam:h=>{JAMUJI=h},hariBaru,cekHariBaru,tumbuhStep,bayarJam,ayamWaktu,prosesStep,rumah,target,panelStudio,keAlun,tampilTerbuka,lihatKota,panduKini,lemparKoin2:()=>lemparKoin(),get FISH(){return FISH},hartaHari,pedagangHari,panelPedagang,panelAdopsi,tarikPancing,PET,tgl,hourNow,KUCING,loadProyek,panelKoleksi,proyek,miniSeni,get MGS(){return MGS},lihatKota,cam,panelBenih,lemparKoin,pesananHariIni,get WAY(){return WAY},get RHIAS(){return RHIAS},panelGaleri,panelPesanan,tambahXP,get PAMTOP(){return PAMTOP},panelHias,panelKode,rumahPos,panelKado,panelTamu,cekKado,growNight,naikBus,panelPergi,get BUS(){return BUS},masukToko,OTH,PR,cam,tidurAnim,tidur:()=>TIDUR,SK,muatSeniKota,mulaiMural,pasangKriya,mulaiLukis,panelLayar,get S(){return S},get ME(){return ME},free,P,TUT,useAksi,usePakai,dlgNext,sleep,UI,isiFrame,project};
requestAnimationFrame(step);
})();

if('serviceWorker' in navigator)try{navigator.serviceWorker.register('/main/sw.js').catch(()=>{})}catch(e){}
