// ===== HARI 19 helpers (efek gaya negara.gabut, versi Kota Seni) =====
const BC=['#E53935','#1E88E5','#18C77A'];
function popS(t,t0,dur){const d=(t-t0)/(dur||.22);return d<=0?0:back(d)}
function pillTxt(txt,X,Y0,size,bg,fg,s,rot,align){x.save();x.translate(X,Y0);x.rotate(rot||0);x.scale(s,s);x.font=`${size}px Bangers`;const w=x.measureText(txt).width+size*.9;const ox=align=='left'?w/2:0;
 rr(ox-w/2+6,-size*.62+8,w,size*1.24,size*.3,'rgba(0,0,0,.55)');rr(ox-w/2,-size*.62,w,size*1.24,size*.3,bg);x.lineWidth=5;x.strokeStyle='#111';x.beginPath();x.roundRect(ox-w/2,-size*.62,w,size*1.24,size*.3);x.stroke();
 x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,ox,size*.05);x.restore()}
// badge HARI tetap di kiri atas
function badgeHari(t,t0){if(t<t0)return;pillTxt('HARI 25',70,120,54,Y,'#111',popS(t,t0),-.02,'left')}
function handle(t){x.save();x.globalAlpha=.85;x.font='800 30px Inter';x.textAlign='right';x.textBaseline='middle';x.lineWidth=6;x.strokeStyle='rgba(0,0,0,.6)';x.strokeText('@viralindongid',W-50,1830);x.fillStyle='#fff';x.fillText('@viralindongid',W-50,1830);x.restore()}
// garis kecepatan (judul)
function speedLines(t,a,b,cy){if(t<a||t>b)return;const n=60;x.save();x.translate(W/2,cy);const o=Math.min(1,(b-t)/.15);x.globalAlpha=o;
 for(let k=0;k<n;k++){const r=k=>Math.abs(Math.sin(k*127.1+Math.floor(t*24)*13.7))%1;const ang=k/n*Math.PI*2+r(k)*.05;const r0=380+r(k+7)*260,r1=1500;const wv=.004+r(k+3)*.01;
  x.fillStyle=k%4?'rgba(255,255,255,.7)':'rgba(255,210,63,.75)';x.beginPath();x.moveTo(Math.cos(ang)*r0,Math.sin(ang)*r0);x.lineTo(Math.cos(ang-wv)*r1,Math.sin(ang-wv)*r1);x.lineTo(Math.cos(ang+wv)*r1,Math.sin(ang+wv)*r1);x.fill()}x.restore()}
function titleCard(t,a,b){if(t<a||t>b)return;const o=Math.min(1,(b-t)/.12);const up=t>b-.12?1+(1-o)*.25:1;
 x.save();x.globalAlpha=o;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,8,30,.75)');g.addColorStop(.45,'rgba(10,8,30,.25)');g.addColorStop(.7,'rgba(10,8,30,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.translate(W/2,560);x.scale(up,up);x.translate(-W/2,-560);
 pillTxt('HARI 19',W/2,250,66,Y,'#111',popS(t,a+.0),-.03);
 pillTxt('15 WARGA DATANG',W/2,365,54,'#E53935','#fff',popS(t,a+.07),.02);
 {const s=popS(t,a+.14,.25);x.save();x.translate(W/2,520);x.rotate(-.03);x.scale(s,s);out('BAND PERTAMA:',0,0,128,'#fff');x.restore()}
 {const s=popS(t,a+.24,.28);x.save();x.translate(W/2,690);x.rotate(-.03);x.scale(s,s);out('BASSIST-NYA 3!',0,0,176,Y);x.restore()}
 x.restore()}
// lampu sorot dari atas + debu di cahaya
function beam(t,t0,t1,cx,col){if(t<t0||t>t1)return;const d=t-t0;const o=Math.min(1,d/.12)*Math.min(1,(t1-t)/.1);x.save();x.globalCompositeOperation='screen';x.globalAlpha=o;
 const g=x.createLinearGradient(0,0,0,H*.8);g.addColorStop(0,col||'rgba(255,236,190,.42)');g.addColorStop(1,'rgba(255,236,190,0)');x.fillStyle=g;x.beginPath();x.moveTo(cx-70,0);x.lineTo(cx+70,0);x.lineTo(cx+400,H*.8);x.lineTo(cx-400,H*.8);x.closePath();x.fill();
 for(let k=0;k<46;k++){const yy=(k*173+t*45*(1+(k%3)))%(H*.75);const spr=70+yy/(H*.8)*330;const hx=((k*.618)%1)*2-1;const xx=cx+hx*spr+Math.sin(t*1.3+k)*12;x.fillStyle='rgba(255,246,220,'+(.3+.5*((k*7)%10)/10)+')';x.beginPath();x.arc(xx,yy,1.6+(k%3)*1.1,0,7);x.fill()}
 if(d<.25){x.globalAlpha=(1-d/.25)*.5;x.fillStyle='#FFF6D8';x.fillRect(0,0,W,H)}x.restore()}
// nametag ala game (di atas kepala)
function namePlate(t,t0,t1,u,role,col,y,sd){if(t<t0||t>t1)return;const s=popS(t,t0,.2)*(sd?.8:1);x.save();x.translate(W/2+(sd||0)*((window.NPOS||{}).pair||215),y+(sd?((sd>0)?-30:30)*0:0));x.scale(s,s);x.font='900 50px Inter';const w1=x.measureText(u).width;x.font='900 34px Inter';const w2=x.measureText(role).width;const w=w1+w2+110;
 rr(-w/2,-42,w,84,18,'rgba(12,12,20,.78)');rr(-w/2+12,-30,w2+40,60,14,col);x.textAlign='left';x.textBaseline='middle';x.fillStyle='#fff';x.font='900 34px Inter';x.fillText(role,-w/2+32,2);
 x.font='900 50px Inter';x.lineWidth=8;x.strokeStyle='#111';x.strokeText(u,-w/2+w2+76,2);x.fillStyle='#fff';x.fillText(u,-w/2+w2+76,2);
 x.fillStyle='rgba(12,12,20,.78)';x.beginPath();x.moveTo(-16,42);x.lineTo(16,42);x.lineTo(0,62);x.fill();x.restore()}
// counter BASSIST: angka gulung + guncang
const CNT=window.__CNT||[];
function bassCounter(t,t0,t1,yy){if(t<t0||t>t1)return;let n=0,tl=0;for(const [ti,v] of CNT)if(t>=ti){n=v;tl=ti}const d=t-tl;const red=n>=3;
 const s=popS(t,t0,.25);const sh=red&&d<.6?Math.sin(d*60)*10*Math.exp(-d*4):0;x.save();x.translate(W/2+sh,yy||478);x.scale(s*.8,s*.8);x.rotate(-.02);
 const w=560,h=170;rr(-w/2+8,-h/2+10,w,h,30,'rgba(0,0,0,.5)');rr(-w/2,-h/2,w,h,30,red?'#E53935':'#16132B');x.lineWidth=6;x.strokeStyle=red?'#fff':Y;x.beginPath();x.roundRect(-w/2,-h/2,w,h,30);x.stroke();
 out('BASSIST:',-90,6,92,'#fff');x.save();x.beginPath();x.rect(70,-h/2+8,200,h-16);x.clip();const k=Math.min(1,d/.16),e=1-Math.pow(1-k,3);
 if(n>1&&k<1)out(String(n-1),170,6-e*150,140,red?'#fff':Y);out(String(n)+(red?'?!':''),170+(red?18:0),6+(1-e)*150,140,red?'#fff':Y);x.restore();x.restore()}
// konfeti
function confetti(t,t0,n){if(t<t0)return;const d=t-t0;for(let k=0;k<(n||60);k++){const r=q=>Math.abs(Math.sin(k*q*12.9898)*43758.5453)%1;const X0=W*r(1.1),v=300+r(2.3)*500;const yy=-60+d*v+Math.sin(d*3+k)*30;if(yy>H)continue;x.save();x.translate(X0+Math.sin(d*2+k)*60,yy);x.rotate(d*(3+r(4)*6)+k);x.fillStyle=['#FFD23F','#FF5FA2','#7FB2FF','#18C77A','#fff'][k%5];x.fillRect(-9,-5,18,10);x.restore()}}
// cahaya meledak saat lampu nyala
function burst(t,t0,cy){const d=t-t0;if(d<0||d>.5)return;x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(W/2,cy,0,W/2,cy,900);g.addColorStop(0,`rgba(255,230,150,${.55*(1-d/.5)})`);g.addColorStop(1,'rgba(255,230,150,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
function pres(t){for(const [a,b] of window.SUB.map(s=>[s[0],s[1]]))if(t>=a&&t<b){x.save();x.font='900 30px Inter';const w=x.measureText('PRESIDEN').width+44;const Y0=(window.__SY||1340)-104;rr(W/2-w/2,Y0,w,50,25,'rgba(12,12,20,.82)');x.fillStyle=Y;x.textAlign='center';x.textBaseline='middle';x.fillText('PRESIDEN',W/2,Y0+26);x.restore();return}}
function vignette(){const g=x.createRadialGradient(W/2,H*.46,380,W/2,H*.5,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=g;x.fillRect(0,0,W,H)}

// not musik melayang dari bass
function notes(t,t0,t1,cx,cy){if(t<t0||t>t1)return;for(let k=0;k<7;k++){const d=((t-t0)*1.1+k/7)%1;const sd=cx>W/2?1:-1;const xx=cx+Math.sin(k*2.1+d*5)*40+sd*(40+k*12)*d*3;const yy=cy-d*380-k*8;x.save();x.globalAlpha=Math.min(1,d*5)*(1-d);x.translate(xx,yy);x.rotate(Math.sin(d*6+k)*.3);x.font='900 '+(84+(k%3)*18)+'px Inter';x.textAlign='center';x.textBaseline='middle';x.lineWidth=8;x.strokeStyle='#111';const g=k%2?'\u266A':'\u266B';x.strokeText(g,0,0);x.fillStyle=['#FFD23F','#fff','#7FE0FF'][k%3];x.fillText(g,0,0);x.restore()}}

// transisi lebih halus: tiap potongan cuma zoom tipis + kilat lembut (pengganti transisi cepat)
function __trans(im,t){/*halus*/const C=Object.values(window.P.S).map(v=>v[0]).filter(v=>v>0);let d=9;for(const c0 of C)if(Math.abs(t-c0)<Math.abs(d))d=t-c0;const R0=.18,q=Math.max(0,1-Math.abs(d)/R0);
 if(q<=0){x.drawImage(im,0,0,W,H);return}const e=q*q*(3-2*q);const s=1+.06*e;x.save();x.filter=`blur(${e*2.5}px)`;x.drawImage(im,-W*(s-1)/2,-H*(s-1)/2,W*s,H*s);x.restore();x.filter='none';x.fillStyle=`rgba(255,255,255,${.18*e})`;x.fillRect(0,0,W,H)}

// ===== HARI 19 full: elemen tambahan =====
function wargaPill(t,t0){if(t<t0)return;const N=window.P.NW;const tot=(N.ig||0)+(N.tt||0);const s=popS(t,t0);x.save();x.translate(W-60,120);x.scale(s,s);x.font='900 34px Inter';const tx='WARGA '+tot.toLocaleString('id-ID');const w=x.measureText(tx).width+48;
 rr(-w,-32,w,64,32,'rgba(12,12,20,.8)');x.fillStyle='#18C77A';x.beginPath();x.arc(-w+26,0,9,0,7);x.fill();x.fillStyle='#fff';x.textAlign='left';x.textBaseline='middle';x.fillText(tx,-w+44,2);x.restore()}
function quoteCard(t,t0,t1,y,top,txt){if(t<t0||t>t1)return;const s=popS(t,t0,.28),o=Math.min(1,(t1-t)/.2);x.save();x.globalAlpha=o;x.translate(W/2,y);x.rotate(-.015);x.scale(s,s);const L=wrapT(txt,780,'700 46px Inter');const h=120+L.length*60,w=900;
 x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=26;rr(-w/2,-h/2,w,h,30,'#fff');x.shadowColor='transparent';rr(-w/2,-h/2,w,64,30,'#16132B');rr(-w/2,-h/2+34,w,30,0,'#16132B');
 x.font='800 30px Inter';x.fillStyle=Y;x.textAlign='left';x.textBaseline='middle';x.fillText(top,-w/2+36,-h/2+34);x.font='700 46px Inter';x.fillStyle='#16132B';L.forEach((l,i)=>x.fillText(l,-w/2+40,-h/2+112+i*60));x.restore()}
function stampAt(t,t0,txt,X,Y0,col,fg,rot,sz){if(t<t0)return;const d=t-t0;const s=d<.14?2.3-1.3*(d/.14):1;x.save();x.translate(X,Y0);x.rotate(rot||-.08);x.scale(s,s);x.globalAlpha=Math.min(1,d/.06);x.font=`${sz||96}px Bangers`;const w=x.measureText(txt).width+70;x.lineWidth=12;x.strokeStyle=col;x.beginPath();x.roundRect(-w/2,-(sz||96)*.62,w,(sz||96)*1.24,18);x.stroke();x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,0,6);x.restore()}
// papan daftar nama (baris muncul beruntun)
function nameBoard(t,t0,t1,y,title,sub,rows,cols,gap){if(t<t0||t>t1)return;const s=popS(t,t0,.28),o=Math.min(1,(t1-t)/.2);cols=cols||2;const rh=64;const nr=Math.ceil(rows.length/cols);const w=980,h=150+nr*rh+20;
 x.save();x.globalAlpha=o;x.translate(W/2,y);x.scale(s,s);x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;rr(-w/2,0,w,h,30,'rgba(16,13,38,.94)');x.shadowColor='transparent';x.lineWidth=6;x.strokeStyle=Y;x.beginPath();x.roundRect(-w/2,0,w,h,30);x.stroke();
 x.font='86px Bangers';x.fillStyle=Y;x.textAlign='left';x.textBaseline='middle';x.fillText(title,-w/2+40,62);x.font='800 32px Inter';x.fillStyle='#fff';x.textAlign='right';x.fillText(sub,w/2-40,64);
 rows.forEach(([nm,role,col],i)=>{const ti=t0+.25+i*(gap||.06);if(t<ti)return;const k=popS(t,ti,.18);const c=Math.floor(i/nr),r=i%nr;const cx=-w/2+40+c*(w-80)/cols,cy=140+r*rh;x.save();x.translate(cx,cy);x.scale(1,k);
  x.font='900 26px Inter';const rw=x.measureText(role).width+28;rr(0,-22,rw,44,12,col);x.fillStyle='#fff';x.textAlign='left';x.fillText(role,14,2);x.font='800 36px Inter';x.fillText('@'+nm,rw+14,2);x.restore()});x.restore()}
// angka besar hitungan
function bigCount(t,t0,txt,col){const d=t-t0;if(d<0||d>.42)return;const s=d<.1?2-1*(d/.1):1;x.save();x.translate(W/2,820);x.scale(s,s);x.globalAlpha=Math.min(1,(.42-d)/.12);out(txt,0,0,330,col||Y);x.restore()}
// gelombang kejut
function shock(t,t0,cx,cy){const d=t-t0;if(d<0||d>1.1)return;x.save();for(let k=0;k<3;k++){const q=d-k*.12;if(q<0)continue;const r=q*1500;x.globalAlpha=Math.max(0,.75-q*.7);x.lineWidth=40-q*30;x.strokeStyle=k%2?'#FFD23F':'#FFFFFF';x.beginPath();x.ellipse(cx,cy,r,r*.55,0,0,7);x.stroke()}x.restore()}
// layar retak
function crack(t,t0,t1,cx,cy){if(t<t0||t>t1)return;const d=t-t0;const o=Math.min(1,d/.05)*Math.min(1,(t1-t)/.25);const rnd=k=>Math.abs(Math.sin(k*91.7)*43758.5)%1;x.save();x.globalAlpha=o;x.lineCap='round';
 for(let k=0;k<13;k++){let a=k/13*6.283+rnd(k)*.4,X0=cx,Y0=cy;x.beginPath();x.moveTo(X0,Y0);const n=6;for(let q=1;q<=n;q++){a+=(rnd(k*7+q)-.5)*.6;const L=(80+rnd(k+q)*120);X0+=Math.cos(a)*L;Y0+=Math.sin(a)*L;x.lineTo(X0,Y0)}x.lineWidth=7;x.strokeStyle='rgba(0,0,0,.45)';x.stroke();x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.95)';x.stroke()}
 for(let r=1;r<=3;r++){x.beginPath();for(let k=0;k<=13;k++){const a=k/13*6.283,rr2=r*70*(1+rnd(k*3+r)*.4);const X0=cx+Math.cos(a)*rr2,Y0=cy+Math.sin(a)*rr2;k?x.lineTo(X0,Y0):x.moveTo(X0,Y0)}x.lineWidth=2.5;x.strokeStyle='rgba(255,255,255,.8)';x.stroke()}
 const g=x.createRadialGradient(cx,cy,0,cx,cy,90);g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(cx-90,cy-90,180,180);x.restore()}
// kartu pilihan A/B
function choice(t,t0,num,title,sub,col,X,Y0,sc){if(t<t0)return;const s=popS(t,t0,.28)*(sc||1);x.save();x.translate(X,Y0);x.rotate(num==1?-.03:.03);x.scale(s,s);const w=440,h=300;x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=26;rr(-w/2,-h/2,w,h,28,'#fff');x.shadowColor='transparent';
 rr(-w/2,-h/2,w,90,28,col);rr(-w/2,-h/2+50,w,40,0,col);x.beginPath();x.arc(-w/2+58,-h/2+45,34,0,7);x.fillStyle='#fff';x.fill();x.font='64px Bangers';x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.fillText(String(num),-w/2+58,-h/2+49);
 x.font='54px Bangers';x.fillStyle='#fff';x.textAlign='left';x.fillText(title,-w/2+104,-h/2+48);x.font='800 30px Inter';x.fillStyle='#16132B';const L=wrapT(sub,380,'800 30px Inter');L.forEach((l,i)=>x.fillText(l,-w/2+30,-h/2+140+i*40));x.restore()}
function bigButton(t,t0,txt,y,col){if(t<t0)return;const s=popS(t,t0,.3);const pul=1+.03*Math.sin((t-t0)*8);x.save();x.translate(W/2,y);x.scale(s*pul,s*pul);x.font='88px Bangers';const w=Math.min(1000,x.measureText(txt).width+90);rr(-w/2+10,-60,w,130,30,'#111');rr(-w/2,-70,w,130,30,col||'#E53935');x.lineWidth=7;x.strokeStyle='#111';x.beginPath();x.roundRect(-w/2,-70,w,130,30);x.stroke();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,0,-2);x.restore()}
function counterN(t,t0,t1,lab,n0,n1,a,b,y){if(t<t0||t>t1)return;const s=popS(t,t0,.25);const n=Math.round(n0+(n1-n0)*Math.max(0,Math.min(1,(t-a)/(b-a))));x.save();x.translate(W/2,y);x.scale(s*.85,s*.85);const w=620,h=170;rr(-w/2+8,-h/2+10,w,h,30,'rgba(0,0,0,.5)');rr(-w/2,-h/2,w,h,30,'#16132B');x.lineWidth=6;x.strokeStyle=Y;x.beginPath();x.roundRect(-w/2,-h/2,w,h,30);x.stroke();out(lab,-80,6,86,'#fff');out(String(n),200,6,140,Y);x.restore()}

function namePlateAt(t,t0,t1,u,role,col,X,Y0,sc){if(t<t0||t>t1)return;const s=popS(t,t0,.2)*(sc||.78);x.save();x.translate(X,Y0);x.scale(s,s);x.font='900 50px Inter';const w1=x.measureText(u).width;x.font='900 34px Inter';const w2=x.measureText(role).width;const w=w1+w2+110;
 rr(-w/2,-42,w,84,18,'rgba(12,12,20,.8)');rr(-w/2+12,-30,w2+40,60,14,col);x.textAlign='left';x.textBaseline='middle';x.fillStyle='#fff';x.font='900 34px Inter';x.fillText(role,-w/2+32,2);
 x.font='900 50px Inter';x.lineWidth=8;x.strokeStyle='#111';x.strokeText(u,-w/2+w2+76,2);x.fillStyle='#fff';x.fillText(u,-w/2+w2+76,2);x.fillStyle='rgba(12,12,20,.8)';x.beginPath();x.moveTo(-16,42);x.lineTo(16,42);x.lineTo(0,62);x.fill();x.restore()}
function komenMini(t,t0,t1,u,txt,y,ci){if(t<t0||t>t1)return;x.save();x.translate(W/2,y);x.scale(.74,.74);x.translate(-W/2,-y);komen(t,t0,t1,u,txt,y,ci,'komen di video Panggung Festival');x.restore()}

function pin(t,t0,X,Y0,num,col){if(t<t0)return;const s=popS(t,t0,.3);const bob=Math.sin((t-t0)*5)*10;x.save();x.translate(X,Y0+bob);x.scale(s,s);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(0,92,30,10,0,0,7);x.fill();x.fillStyle=col;x.beginPath();x.arc(0,0,56,0,7);x.fill();x.beginPath();x.moveTo(-34,40);x.lineTo(34,40);x.lineTo(0,90);x.fill();x.lineWidth=7;x.strokeStyle='#fff';x.beginPath();x.arc(0,0,56,0,7);x.stroke();out(String(num),0,4,78,'#fff');x.restore()}

// ===== HARI 20 =====
function titleCard20(t,a,b){if(t<a||t>b)return;const o=Math.min(1,(b-t)/.12);x.save();x.globalAlpha=o;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(10,8,30,.75)');g.addColorStop(.45,'rgba(10,8,30,.25)');g.addColorStop(.7,'rgba(10,8,30,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 pillTxt('HARI 20',W/2,250,66,Y,'#111',popS(t,a),-.03);pillTxt('BAND 4 · TARI 2',W/2,365,54,'#E53935','#fff',popS(t,a+.07),.02);
 {const s=popS(t,a+.14,.25);x.save();x.translate(W/2,520);x.rotate(-.03);x.scale(s,s);out('STUDIO BAND',0,0,140,'#fff');x.restore()}
 {const s=popS(t,a+.24,.28);x.save();x.translate(W/2,700);x.rotate(-.03);x.scale(s,s);out('JADI!',0,0,220,Y);x.restore()}x.restore()}
function voteBoard(t,t0,t1,y,A,Bv,na,nb,names){if(t<t0||t>t1)return;const s=popS(t,t0,.28),o=Math.min(1,(t1-t)/.2);const w=960,h=470;x.save();x.globalAlpha=o;x.translate(W/2,y);x.scale(s,s);
 x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=30;rr(-w/2,0,w,h,30,'rgba(16,13,38,.94)');x.shadowColor='transparent';x.lineWidth=6;x.strokeStyle=Y;x.beginPath();x.roundRect(-w/2,0,w,h,30);x.stroke();
 pillTxt('VOTING SELESAI!',0,0,64,Y,'#111',1,-.03);
 const k=Math.min(1,Math.max(0,(t-t0-.3)/.8)),e=1-Math.pow(1-k,3);const mx=Math.max(A,Bv);
 [[na,A,'#E53935',90],[nb,Bv,'#18C77A',260]].forEach(([lab,v,col,yy],i)=>{x.font='54px Bangers';x.fillStyle='#fff';x.textAlign='left';x.textBaseline='middle';x.fillText(lab,-w/2+40,yy);
  const bw=(w-330)*(v/mx)*e;rr(-w/2+250,yy-34,w-330,68,18,'rgba(255,255,255,.12)');rr(-w/2+250,yy-34,Math.max(10,bw),68,18,col);out(String(Math.round(v*e)),-w/2+250+Math.max(10,bw)+50,yy+4,80,'#fff');
  if(i==0&&k>=1){const d=t-t0-1.1;if(d>0){const sc=d<.14?2.2-1.2*d/.14:1;x.save();x.translate(w/2-120,yy-10);x.rotate(.12);x.scale(sc,sc);x.font='54px Bangers';x.lineWidth=7;x.strokeStyle='#FFD23F';x.beginPath();x.roundRect(-110,-38,220,76,14);x.stroke();x.fillStyle='#FFD23F';x.textAlign='center';x.fillText('MENANG!',0,2);x.restore()}}});
 x.font='800 28px Inter';x.fillStyle='rgba(255,255,255,.8)';x.textAlign='center';x.fillText(names,0,h-60);x.restore()}
function gauge(t,t0,t1,y,lab){if(t<t0||t>t1)return;const s=popS(t,t0,.25);x.save();x.translate(W/2,y);x.scale(s,s);rr(-300,-170,600,250,30,'rgba(16,13,38,.9)');const C=[['#18C77A',Math.PI,Math.PI*1.45],['#FFD23F',Math.PI*1.45,Math.PI*1.7],['#E53935',Math.PI*1.7,Math.PI*2]];
 for(const [c,a0,a1] of C){x.strokeStyle=c;x.lineWidth=36;x.beginPath();x.arc(0,40,170,a0,a1);x.stroke()}const v=.18+.06*Math.sin(t*9);const ang=Math.PI+v*Math.PI;x.strokeStyle='#fff';x.lineWidth=10;x.lineCap='round';x.beginPath();x.moveTo(0,40);x.lineTo(Math.cos(ang)*150,40+Math.sin(ang)*150);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(0,40,16,0,7);x.fill();
 x.font='800 34px Inter';x.textAlign='center';x.fillText(lab,0,-120);x.restore()}
function progressBar(t,t0,t1,y,cur,goal,lab){if(t<t0||t>t1)return;const s=popS(t,t0,.28);const k=Math.min(1,Math.max(0,(t-t0-.2)/.9)),e=1-Math.pow(1-k,3);x.save();x.translate(W/2,y);x.scale(s,s);const w=900;rr(-w/2,-95,w,190,30,'rgba(16,13,38,.92)');x.lineWidth=5;x.strokeStyle=Y;x.beginPath();x.roundRect(-w/2,-95,w,190,30);x.stroke();
 x.font='54px Bangers';x.fillStyle='#fff';x.textAlign='left';x.textBaseline='middle';x.fillText(lab,-w/2+36,-45);x.textAlign='right';x.fillStyle=Y;x.fillText(Math.round(cur*e).toLocaleString('id-ID')+' / '+goal,w/2-36,-45);
 rr(-w/2+36,10,w-72,52,26,'rgba(255,255,255,.15)');rr(-w/2+36,10,Math.max(52,(w-72)*(cur/goal)*e),52,26,'#18C77A');x.restore()}
// ===== HARI 21-24 helpers (dibuat ulang) =====
function glowTitle(t,t0,t1,txt,y,c1,c2,sz,flick){if(t<t0||t>t1)return;const s=popS(t,t0,.2);x.save();x.translate(W/2,y);x.rotate(-.03);x.scale(s,s);let f=sz;x.font=f+'px Bangers';while(x.measureText(txt).width>W-90&&f>50){f-=4;x.font=f+'px Bangers'}
 x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=f*.16;x.strokeStyle='#111';x.strokeText(txt,0,0);x.shadowColor=c2;x.shadowBlur=40;x.fillStyle=c1;x.fillText(txt,0,0);x.shadowBlur=0;x.restore()}
function tipeCard(t,a,b,n,l1,l2,col,emo){if(t<a||t>b)return;const s=popS(t,a,.22);x.save();x.translate(W/2,400);x.rotate(n%2?-.04:.035);x.scale(s,s);
 pillTxt('TIPE '+n,0,-150,54,'#111',Y,1,0);out(l1,0,-20,130,col);out(l2,0,110,92,'#fff');x.font='140px serif';x.textAlign='center';x.fillText(emo,0,250);x.restore()}
function joinCard(t,a,b,u,r,col,X,Y0){if(t<a||t>b)return;const s=popS(t,a,.22);x.save();x.translate(X,Y0);x.rotate((X>W/2?.03:-.03));x.scale(s,s);x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=20;const bw=u.length>16?640:480;rr(-bw/2,-80,bw,160,24,'#fff');x.shadowColor='transparent';rr(-bw/2,-80,22,160,10,col);
 x.textAlign='center';x.textBaseline='middle';x.font='900 34px Inter';x.fillStyle='#16132B';x.fillText('@'+u,10,-24);x.font='52px Bangers';x.fillStyle=col;x.fillText(r,10,34);x.restore()}
