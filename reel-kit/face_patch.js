function __pfSign(nm,sty){const key='__PF2_'+nm+sty;if(window[key])return window[key];const cv=signCanvas(1024,192,(x,w,h)=>{
 const S={neon:{bg:'#0A0614',bd:'#3FE0FF',fg:'#FF3FD8',gl:'#FF3FD8'},space:{bg:'#0B1033',bd:'#9FC5FF',fg:'#FFFFFF',gl:'#7FB2FF'},batik:{bg:'#4A170A',bd:'#FFD23F',fg:'#FFD23F',gl:'#FF9800'}}[sty]||{bg:'#1E1638',bd:'#FFD23F',fg:'#FFD23F',gl:null};
 x.fillStyle=S.bg;x.fillRect(0,0,w,h);if(sty=='space'){for(let i=0;i<70;i++){x.fillStyle='rgba(255,255,255,'+(.3+((i*37)%7)/10)+')';x.fillRect((i*137)%w,(i*71)%h,2+(i%3),2+(i%3))}}
 if(sty=='batik'){x.fillStyle='rgba(255,210,63,.22)';for(let i=0;i<24;i++){x.beginPath();x.arc(30+i*43,18,9,0,7);x.fill();x.beginPath();x.arc(30+i*43,h-18,9,0,7);x.fill()}}
 x.strokeStyle=S.bd;x.lineWidth=14;if(S.gl){x.shadowColor=S.bd;x.shadowBlur=18}x.strokeRect(9,9,w-18,h-18);
 let fs=120;do{x.font=fs+'px Bangers, Impact';fs-=4}while(x.measureText(nm).width>w-70&&fs>40);x.textAlign='center';x.textBaseline='middle';
 if(S.gl){x.shadowColor=S.gl;x.shadowBlur=26;x.fillStyle=S.fg;x.fillText(nm,w/2,h/2+6);x.shadowBlur=8}x.fillStyle=S.fg;x.fillText(nm,w/2,h/2+6)});return window[key]=texFromCanvas(cv)}
function shadeHex(h,k){const n=parseInt(h.slice(1),16);const r=Math.round(((n>>16)&255)*k),g=Math.round(((n>>8)&255)*k),b=Math.round((n&255)*k);return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('')}
// Muka, rambut, dan gerakan tangan avatar versi video (mode cine). Web asli tidak berubah.
function __face(r,L,Wm,t,near){const H=window.__HERO,me=H&&r.u&&r.u.toLowerCase()===H.u,TT=me?(H.T||0):t;
 const EX={netral:[0,0,1,0],senyum:[.01,0,.8,1],kaget:[.07,.06,1.3,0],sedih:[.06,-.03,.8,-1],bingung:[.04,0,1,-.3],marah:[-.04,.03,.85,-.6],semangat:[.04,.04,1.1,1],merem:[.01,0,0,.6],ketawa:[.03,.02,0,1],nguap:[.02,.02,0,0],haru:[.06,-.02,.8,.55],bengong:[.05,.04,1.25,-.1],ngantuk:[-.01,-.01,.3,0],lemas:[.05,-.03,.6,-.5],teriak:[-.04,.03,.95,-.3],sakit:[.05,-.03,0,-.8],groove:[-.02,.03,.32,.75],nyanyi:[.05,.03,.45,.6]};
 let k=((!me||!H.ex)&&r.__ex&&EX[r.__ex])?r.__ex:'netral';if(me&&H.ex)for(const x of H.ex)if(TT>=x[0])k=EX[x[1]]?x[1]:k;const e=EX[k];
 const NC={cast:false},hc=L.hc||'#1F1F1F',ph=r.ph||0;const bk=((t*.28+ph*.13)%1)<.04;let op=bk?.08:e[2];if(k==='groove'){const bt=t*(r.__gv||100)/60+ph*.1;const q=.5+.5*Math.cos(bt*6.283);op=q>.82?.04:.2+.22*(1-q)}
 for(const s of [-1,1]){const x=s*.17,y=1.33;
  if(op<.05){const cv=k==='ketawa'?1:.5;for(const d of [-1,1])D(G.sph,Wm(M.chain(M.T(x+d*.035,y+.005*cv,.43),M.RZ(-d*.45*cv),M.S(.045,.012,.02))),'#2A1A12',NC)}
  else{D(G.sph,Wm(M.chain(M.T(x,y,.405),M.S(.078,.085*op,.045))),'#F7F3EC',{em:.15,cast:false});
  if(op>.3){D(G.sph,Wm(M.chain(M.T(x+.012,y-.005,.44),M.S(.046,.05*Math.min(1,op),.02))),'#2A1A12',NC);
   D(G.sph,Wm(M.chain(M.T(x+.03,y+.022,.457),M.S(.013,.013,.008))),'#FFFFFF',{em:1,cast:false})}}
  if(k==='haru'&&op>.3){D(G.sph,Wm(M.chain(M.T(x+.05,y-.075-((t*.4)%1)*.06,.43),M.S(.022,.03,.015))),'#9FD8FF',{em:.6,alpha:.85,cast:false});D(G.sph,Wm(M.chain(M.T(x+.0,y-.03,.452),M.S(.05,.012,.006))),'#CFEFFF',{em:.8,alpha:.7,cast:false})}
  const yi=1.46+e[0],yo=1.455+e[1];D(G.sph,Wm(M.chain(M.T(x,(yi+yo)/2,.4),M.RZ(Math.atan2(yo-yi,.1)*s),M.S(.085,.02,.03))),hc,NC)}
 const RL=r.__role;if(RL==='pemadam'){D(G.sphHi,Wm(M.chain(M.T(0,1.62,-.02),M.S(.56,.36,.54))),'#D7261E',NC);D(G.sphHi,Wm(M.chain(M.T(0,1.55,-.04),M.S(.66,.06,.68))),'#B51E17',NC);D(G.sph,Wm(M.chain(M.T(0,1.72,.42),M.S(.12,.12,.04))),'#F5C542',{em:.4,cast:false})}
 else if(RL==='pilot'){D(G.sphHi,Wm(M.chain(M.T(0,1.72,-.02),M.S(.5,.18,.5))),'#1B2A4A',NC);D(G.sphHi,Wm(M.chain(M.T(0,1.66,.33),M.S(.36,.04,.24))),'#111827',NC);D(G.sph,Wm(M.chain(M.T(0,1.78,.44),M.S(.1,.07,.03))),'#F5C542',{em:.5,cast:false})}
 else if(RL==='kepsek'){for(const sx of [-1,1])D(G.sph,Wm(M.chain(M.T(sx*.17,1.33,.455),M.S(.11,.1,.012))),'#1A1A1A',{alpha:.85,cast:false});D(G.sph,Wm(M.chain(M.T(0,1.35,.46),M.S(.06,.015,.01))),'#1A1A1A',NC)}
 else if(RL==='dokter'){D(G.sph,Wm(M.chain(M.T(0,1.62,.4),M.S(.12,.12,.03))),'#E8EDF2',{em:.5,cast:false});D(G.sph,Wm(M.chain(M.T(0,1.62,.41),M.S(.04,.04,.02))),'#9AA3AD',NC);D(G.sphHi,Wm(M.chain(M.T(0,1.66,0),M.S(.52,.08,.5))),'#DDE3EA',NC)}
 if(!near||(me&&(r.__mo||0)>.05))return;
 if((r.__talkA||0)>.06&&k!=='teriak'&&k!=='ketawa'&&k!=='nyanyi'){const a=Math.min(1,r.__talkA);D(G.sph,Wm(M.chain(M.T(0,1.12,.41),M.S(.045+.02*a,.012+.05*a,.025))),'#3A1A22',NC);if(a>.35)D(G.sph,Wm(M.chain(M.T(0,1.14+.012*a,.428),M.S(.038,.008,.008))),'#FFFFFF',NC);return}
 if(k==='nguap'){D(G.sph,Wm(M.chain(M.T(0,1.11,.41),M.S(.06,.085,.025))),'#3A1A22',NC);return}
 if(k==='teriak'||k==='sakit'){D(G.sph,Wm(M.chain(M.T(0,1.115,.41),M.S(.065,.04+.015*Math.abs(Math.sin(t*9+ph)),.025))),'#3A1A22',NC);D(G.sph,Wm(M.chain(M.T(0,1.145,.427),M.S(.05,.01,.01))),'#FFFFFF',NC);return}
 if(k==='kaget'){D(G.sph,Wm(M.chain(M.T(0,1.12,.41),M.S(.045,.055,.025))),'#3A1A22',NC);return}
 if(k==='ketawa'){D(G.sph,Wm(M.chain(M.T(0,1.125,.41),M.S(.07,.045,.025))),'#3A1A22',NC);D(G.sph,Wm(M.chain(M.T(0,1.155,.428),M.S(.05,.012,.01))),'#FFFFFF',NC);return}
 if(k==='nyanyi'){const mo=.5+.5*Math.sin(t*7.5+ph);D(G.sph,Wm(M.chain(M.T(0,1.12,.41),M.S(.05+.012*mo,.025+.035*mo,.025))),'#3A1A22',NC);D(G.sph,Wm(M.chain(M.T(0,1.145+.004*mo,.428),M.S(.04,.008,.008))),'#FFFFFF',NC);return}
 if(k==='groove'){D(G.sph,Wm(M.chain(M.T(-.03,1.128,.415),M.RZ(.08),M.S(.042,.011,.02))),'#5A2A26',NC);D(G.sph,Wm(M.chain(M.T(.035,1.142,.413),M.RZ(-.5),M.S(.036,.011,.02))),'#5A2A26',NC);return}
 const sm=e[3];for(const s of [-1,1])D(G.sph,Wm(M.chain(M.T(s*.03,1.13+sm*.008,.415),M.RZ(s*sm*.35),M.S(.04,.011,.02))),'#5A2A26',NC)}
// rambut cowok belahan samping (belahan di kiri, poni disisir ke kanan)
function __hairP(Wm,hc){const NC={cast:false},S=G.sphHi,C=M.chain,T=M.T,Sc=M.S;const hl='#3A302A';
 D(S,Wm(C(T(0,1.5,-.08),Sc(.51,.33,.44))),hc,NC);
 D(S,Wm(C(T(.07,1.66,.05),M.RZ(-.12),Sc(.43,.17,.39))),hc,NC);
 D(S,Wm(C(T(.12,1.7,.2),M.RZ(-.22),M.RX(-.25),Sc(.33,.11,.24))),hc,NC);
 D(S,Wm(C(T(-.3,1.62,.12),M.RZ(.35),Sc(.17,.1,.3))),hc,NC);
 for(let i=0;i<4;i++)D(G.sph,Wm(C(T(-.08+i*.1,1.775-i*.012,.2+i*.02),M.RZ(-.3),Sc(.05,.012,.2))),hl,NC);
 for(const s of [-1,1])D(S,Wm(C(T(s*.45,1.36,.12),Sc(.06,.14,.1))),hc,NC)}
// gerakan tangan: a=buka samping, f=angkat depan, e=tekuk siku ke depan, z=tekuk siku ke samping
const __GS={diam:{R:{a:.22},L:{a:.22}},
 tunjuk:{R:{a:.15,f:1.5,pt:1},L:{a:.22}},
 garuk:{R:{a:2.65,z:.95,f:.15},L:{a:.22}},
 angkat:{R:{a:2.25,z:-.35,f:.1},L:{a:.22}},
 lambai:{R:{a:2.55,z:.35,wv:1},L:{a:.22}},
 pinggang:{R:{a:.95,z:-1.9},L:{a:.95,z:-1.9}},
 bingung:{R:{a:.45,f:.35,e:1.3},L:{a:.45,f:.35,e:1.3}},
 semangat:{R:{a:2.25,z:-.35,fist:1},L:{a:2.25,z:-.35,fist:1}},
 dagu:{R:{a:.1,f:.6,e:2.2},L:{a:.35,f:.5,e:1.6}},
 palu:{R:{a:.22,f:1.2,e:.9,hm:1},L:{a:.35,f:.7,e:.7}},
 dada:{R:{a:-.08,f:.75,e:2.05},L:{a:.22}},
 kasih:{R:{a:.05,f:1.25,e:.35},L:{a:.22}},
 tepuk:{R:{a:.05,f:1.0,e:1.2,cl:1},L:{a:.05,f:1.0,e:1.2,cl:1}},
 junjung:{R:{a:.3,f:2.75,e:.35},L:{a:.3,f:2.75,e:.35}},
 dorong:{R:{a:.15,f:1.1,e:.3},L:{a:.15,f:1.1,e:.3}},
 tidur:{R:{a:.05,f:0,e:.1},L:{a:.05,f:0,e:.1}},
 pencet:{R:{a:.1,f:1.45,e:.1,pt:1},L:{a:.22}},
 gitar:{R:{a:.18,f:.55,e:1.25,st:1},L:{a:.12,f:1.05,e:1.25}},
 mic:{R:{a:.05,f:1.35,e:1.75},L:{a:.22}},
 biola:{R:{a:.25,f:1.0,e:1.0,cl:1},L:{a:.35,f:1.45,e:1.7}},
 drum:{R:{a:.2,f:1.0,e:.9,hm:1},L:{a:.2,f:1.0,e:.9,hm:1}},
 kamera:{R:{a:.02,f:1.5,e:1.85},L:{a:.02,f:1.5,e:1.85}},
 tari:{R:{a:1.1,f:.4,e:.4,wv:1},L:{a:1.1,f:.4,e:.4,wv:1}},bass:{R:{a:.2},L:{a:.2}},bass0:{R:{a:.2},L:{a:.2}}};
function __pt(m,v){return [m[0]*v[0]+m[4]*v[1]+m[8]*v[2]+m[12],m[1]*v[0]+m[5]*v[1]+m[9]*v[2]+m[13],m[2]*v[0]+m[6]*v[1]+m[10]*v[2]+m[14]]}
function __seg(P,Q,w,k){const d=[Q[0]-P[0],Q[1]-P[1],Q[2]-P[2]];const n=Math.hypot(d[0],d[1],d[2])||1e-6;const u=d.map(v=>v/n);return M.chain(M.T((P[0]+Q[0])/2,(P[1]+Q[1])/2,(P[2]+Q[2])/2),M.RZ(Math.atan2(-u[0],u[1])),M.RX(Math.asin(Math.max(-1,Math.min(1,u[2])))),M.S(w,n*(k||.62),w))}
function __ik(S,T,l1,l2,pole){let d=[T[0]-S[0],T[1]-S[1],T[2]-S[2]];let n=Math.hypot(d[0],d[1],d[2]);const mx=(l1+l2)*.995;if(n>mx){T=[S[0]+d[0]/n*mx,S[1]+d[1]/n*mx,S[2]+d[2]/n*mx];d=[T[0]-S[0],T[1]-S[1],T[2]-S[2]];n=mx}
 const u=d.map(v=>v/n);const a=(l1*l1-l2*l2+n*n)/(2*n);const h=Math.sqrt(Math.max(0,l1*l1-a*a));const pd=pole[0]*u[0]+pole[1]*u[1]+pole[2]*u[2];let pv=[pole[0]-pd*u[0],pole[1]-pd*u[1],pole[2]-pd*u[2]];const pn=Math.hypot(pv[0],pv[1],pv[2])||1;pv=pv.map(v=>v/pn);
 return {E:[S[0]+u[0]*a+pv[0]*h,S[1]+u[1]*a+pv[1]*h,S[2]+u[2]*a+pv[2]*h],T}}
// bass elektrik + tangan ngikutin (petik & pindah fret sesuai ketukan)
function __armTo(r,L,Wm,s,Tg,pole,l1,l2){const NC={cast:false};const S=[s*.36,.88,0];const R0=__ik(S,Tg,l1||.27,l2||.31,pole);const E=R0.E,T2=R0.T;
 D(G.sph,Wm(__seg(S,E,.09)),L.arm,NC);D(G.sph,Wm(M.chain(M.T(E[0],E[1],E[2]),M.S(.08,.08,.08))),L.arm,NC);D(G.sph,Wm(__seg(E,T2,.08)),L.arm,NC);D(G.sph,Wm(M.chain(M.T(T2[0],T2[1],T2[2]),M.S(.075,.08,.07))),L.skin,NC);return T2}
function __gitarE(r,L,Wm,t,play){const NC={cast:false};const bpm=r.__gv||100,bt=t*bpm/60+(r.ph||0)*.05;const gc=r.__gc||'#E53935';
 const tilt=play?Math.sin(bt*3.1416)*.05:0;const BB=M.chain(M.T(.08,.5,.31),M.RZ(1.2+tilt));const P=v=>__pt(BB,v);const Bm=m=>Wm(M.mul(BB,m));
 D(G.sphHi,Bm(M.chain(M.T(0,0,0),M.S(.17,.17,.05))),gc,NC);D(G.sphHi,Bm(M.chain(M.T(.02,.13,0),M.S(.13,.1,.045))),gc,NC);D(G.sphHi,Bm(M.chain(M.T(-.08,.19,0),M.S(.045,.07,.04))),gc,NC);
 D(G.sph,Bm(M.chain(M.T(.04,.04,.045),M.S(.12,.11,.006))),'#111111',NC);for(const y of [-.02,.06,.13])D(G.box,Bm(M.chain(M.T(0,y,.05),M.S(.07,.02,.012))),'#E8E8E8',NC);D(G.box,Bm(M.chain(M.T(0,-.1,.05),M.S(.075,.025,.015))),'#C9CFD6',NC);
 D(G.box,Bm(M.chain(M.T(0,.5,.02),M.S(.045,.6,.026))),'#C9925A',NC);for(const y of [.35,.48,.6,.72])D(G.sph,Bm(M.chain(M.T(0,y,.034),M.S(.007,.007,.004))),'#222',NC);
 D(G.box,Bm(M.chain(M.T(.01,.86,.02),M.S(.065,.14,.028))),'#C9925A',NC);for(let k=0;k<6;k++)D(G.sph,Bm(M.chain(M.T(.045,.8+k*.024,.02),M.S(.014,.014,.014))),'#C9CFD6',NC);
 for(let k=0;k<6;k++)D(G.box,Bm(M.chain(M.T(-.016+k*.0064,.38,.045),M.S(.0025,.98,.0025))),'#EDEDED',NC);
 const st=play?Math.sin(bt*6.2832*2):0;const ch=[.42,.5,.46,.55][((Math.floor(bt)%4)+4)%4];
 const TR=P([.01+st*.01,.04+st*.06,.09+Math.abs(st)*.02]),TL=P([-.005,play?ch:.48,.075]);
 __armTo(r,L,Wm,1,TR,[1,-.6,-.6]);__armTo(r,L,Wm,-1,TL,[-.3,-1,-.3])}
// rebana (hadroh): tangan kiri pegang, kanan mukul
function __rebana(r,L,Wm,t,play){const NC={cast:false};const bt=t*(r.__gv||100)/60+(r.ph||0)*.05;const C16=G.cyl16||G.cyl8;const cx=-.08,cy=.78,cz=.42;
 D(C16,Wm(M.chain(M.T(cx,cy,cz-.03),M.RX(Math.PI/2),M.S(.22,.07,.22))),'#C9925A',NC);D(C16,Wm(M.chain(M.T(cx,cy,cz+.045),M.RX(Math.PI/2),M.S(.205,.006,.205))),'#F4E8D0',NC);
 for(let k=0;k<5;k++){const a=k/5*6.283;D(G.sph,Wm(M.chain(M.T(cx+Math.cos(a)*.22,cy+Math.sin(a)*.22,cz),M.S(.03,.03,.012))),'#E3B341',{em:.3,cast:false})}
 __armTo(r,L,Wm,-1,[cx-.2,cy-.05,cz],[-1,-.6,-.3]);const hit=play?Math.max(0,Math.sin(bt*6.283*2)):0;__armTo(r,L,Wm,1,[cx+.05,cy+.02+hit*.05,cz+.1+hit*.08],[1,-.8,-.4])}
// talempong: gong kecil di rak, dua stik
function __talempong(r,L,Wm,t,play){const NC={cast:false};const bt=t*(r.__gv||100)/60+(r.ph||0)*.05;const b=(x,y,z,sx,sy,sz,c,o)=>D(G.box,Wm(M.chain(M.T(x,y,z),M.S(sx,sy,sz))),c,o||NC);
 b(0,.0,.45,.05,.55,.05,'#6B4226');b(0,.55,.45,.8,.06,.24,'#8D5A2B');const G5=[];for(let k=0;k<5;k++){const gx=-.32+k*.16;G5.push([gx,.65,.45]);D(G.sphHi,Wm(M.chain(M.T(gx,.64,.45),M.S(.07,.04,.07))),'#E3B341',{em:.35,cast:false});D(G.sph,Wm(M.chain(M.T(gx,.68,.45),M.S(.025,.02,.025))),'#C99A2E',NC)}
 const iR=play?(Math.floor(bt*2)%3)+2:3,iL=play?(Math.floor(bt*2+1)%2):1;const uR=play?.12*((bt*2)%1):.08,uL=play?.12*(((bt*2)+.5)%1):.08;
 for(const [s2,g,u] of [[1,G5[iR],uR],[-1,G5[iL],uL]]){const H=[g[0],g[1]+.12+u,g[2]-.2];const h=__armTo(r,L,Wm,s2,H,[s2,-.7,-.4]);const dd=[g[0]-h[0],g[1]-h[1],g[2]-h[2]];const n=Math.hypot(...dd);D(G.sph,Wm(__seg(h,[h[0]+dd[0]/n*.3,h[1]+dd[1]/n*.3,h[2]+dd[2]/n*.3],.016,.52)),'#E8C27A',NC)}}
// pukul drum milik orang lain (rebutan): target lokal r.__ht
function __hit(r,L,Wm,t){const NC={cast:false};const bt=t*(r.__gv||100)/60+(r.ph||0)*.13;const T0=r.__ht||[.3,.7,.45],T1=r.__ht2||T0;
 for(const [s2,tg,ph] of [[1,T0,0],[-1,T1,.5]]){const q=((bt*2+ph)%1);const up=q<.15?(1-q/.15)*.02:Math.min(1,(q-.15)/.55)*.2;const H=[tg[0]-s2*.06,tg[1]+.06+up,tg[2]-.24];const h=__armTo(r,L,Wm,s2,H,[s2,-.6,-.4]);
  const dd=[tg[0]-h[0],tg[1]+.02-h[1],tg[2]-h[2]];const n=Math.hypot(...dd);D(G.sph,Wm(__seg(h,[h[0]+dd[0]/n*.42,h[1]+dd[1]/n*.42,h[2]+dd[2]/n*.42],.018,.52)),'#E8C27A',NC)}}
// keyboard di stand + tangan main
function __kibor(r,L,Wm,t,play){const NC={cast:false};const bpm=r.__gv||100,bt=t*bpm/60+(r.ph||0)*.05;const b=(x,y,z,sx,sy,sz,c,o)=>D(G.box,Wm(M.chain(M.T(x,y,z),M.S(sx,sy,sz))),c,o||NC);
 const KY=.6,KZ=.46;b(0,KY,KZ,1.0,.07,.26,'#1B1B1F');b(0,KY+.07,KZ+.02,.92,.012,.14,'#F4F4F4');for(let k=0;k<15;k++)if([1,2,4,5,6].includes(k%7))b(-.42+k*.06+.03,KY+.075,KZ-.02,.03,.02,.07,'#111');
 b(0,KY+.07,KZ-.1,.92,.03,.03,'#2A2A30');for(let k=0;k<5;k++)D(G.sph,Wm(M.chain(M.T(-.35+k*.06,KY+.1,KZ-.1),M.S(.012,.012,.012))),['#E53935','#18C77A','#1E88E5','#FFD23F','#fff'][k],{em:.8,cast:false});
 for(const sx of [-1,1]){D(G.box,Wm(M.chain(M.T(sx*.32,0,KZ),M.RZ(sx*.5),M.S(.03,.72,.03))),'#55555E',NC);D(G.box,Wm(M.chain(M.T(sx*.32,0,KZ),M.RZ(-sx*.5),M.S(.03,.72,.03))),'#55555E',NC)}
 const ph=bt*6.2832;const pR=play?Math.max(0,Math.sin(ph*2)):0,pL=play?Math.max(0,Math.sin(ph+1.3)):0;const xR=.14+(play?.08*Math.sin(ph*.5):0),xL=-.2+(play?.05*Math.sin(ph*.25+1):0);
 __armTo(r,L,Wm,1,[xR,KY+.1+pR*.06,KZ-.02],[1,-.8,-.3],.27,.33);__armTo(r,L,Wm,-1,[xL,KY+.1+pL*.06,KZ-.02],[-1,-.8,-.3],.27,.33)}
// drum set (berdiri) + stik
function __drumkit(r,L,Wm,t,play){const NC={cast:false};const bpm=r.__gv||100,bt=t*bpm/60+(r.ph||0)*.05;const gc=r.__gc||'#7E4BE0';const C16=G.cyl16||G.cyl8;
 const cyl=(x,y,z,rad,h,c,o)=>D(C16,Wm(M.chain(M.T(x,y,z),M.S(rad,h,rad))),c,o||NC);
 D(C16,Wm(M.chain(M.T(0,.32,.62),M.RX(Math.PI/2),M.S(.3,.26,.3))),gc,NC);D(C16,Wm(M.chain(M.T(0,.32,.875),M.RX(Math.PI/2),M.S(.27,.01,.27))),'#F4F1E8',NC);D(G.sph,Wm(M.chain(M.T(0,.32,.89),M.S(.12,.12,.01))),'#FFD23F',{em:.4,cast:false});
 cyl(.2,.0,.4,.02,.52,'#9AA3AD');cyl(.2,.52,.4,.15,.09,gc);cyl(.2,.61,.4,.145,.005,'#F4F1E8');
 cyl(-.05,.62,.55,.11,.1,gc);cyl(.22,.66,.6,.12,.11,gc);for(const q of [[-.05,.72,.55,.105],[.22,.77,.6,.115]])cyl(q[0],q[1],q[2],q[3],.005,'#F4F1E8');
 cyl(.45,0,.35,.17,.42,gc);cyl(.45,.42,.35,.165,.005,'#F4F1E8');
 const hh=play&&((bt*2)%1)<.15?-.015:0;cyl(-.32,0,.38,.015,.74,'#9AA3AD');cyl(-.32,.74+hh,.38,.16,.008,'#E3B341',{em:.25,cast:false});cyl(-.32,.76,.38,.16,.008,'#E3B341',{em:.25,cast:false});
 cyl(.5,0,.62,.015,1.02,'#9AA3AD');const cr=play&&Math.floor(bt)%4===0?Math.sin(t*30)*.12*(1-(bt%1)):0;D(C16,Wm(M.chain(M.T(.5,1.02,.62),M.RX(-.35+cr),M.S(.24,.008,.24))),'#E3B341',{em:.3,cast:false});
 // target pukulan
 const e8=(bt*2)%1,hit=q=>q<.12?(1-q/.12)*0:Math.min(1,(q-.12)/.5);const bt4=Math.floor(bt)%4;
 const snare=[.2,.66,.4],hat=[-.32,.8,.38],tom=[.22,.8,.6],flo=[.45,.48,.35];
 let tgR=bt4===3&&(bt%1)>.5?((bt*4)%2<1?tom:flo):snare,tgL=hat;const upR=play?.18*Math.min(1,((bt+.5)%1)*2.2):.1,upL=play?.14*Math.min(1,e8*2.5):.1;
 const HR=[tgR[0]-.05,tgR[1]+.05+upR,tgR[2]-.24],HL=[tgL[0]+.06,tgL[1]+.04+upL,tgL[2]-.24];
 const aR=__armTo(r,L,Wm,1,HR,[1,-.6,-.4]),aL=__armTo(r,L,Wm,-1,HL,[-1,-.6,-.4]);
 for(const [h,tg] of [[aR,tgR],[aL,tgL]]){const d=[tg[0]-h[0],tg[1]+.02-h[1],tg[2]-h[2]];const n=Math.hypot(...d);const e=[h[0]+d[0]/n*.42,h[1]+d[1]/n*.42,h[2]+d[2]/n*.42];D(G.sph,Wm(__seg(h,e,.018,.52)),'#E8C27A',NC)}}
function __bassDraw(r,L,Wm,t,play){const NC={cast:false};const bpm=r.__gv||100,bt=t*bpm/60+(r.ph||0)*.05;const gc=r.__gc||'#1B1B1F';
 const tilt=play?Math.sin(bt*3.1416)*.04:0;const BB=M.chain(M.T(.08,.5,.31),M.RZ(1.12+tilt));const P=v=>__pt(BB,v);const Bm=m=>Wm(M.mul(BB,m));
 D(G.sphHi,Bm(M.chain(M.T(0,0,0),M.S(.2,.21,.055))),gc,NC);D(G.sphHi,Bm(M.chain(M.T(.035,.16,0),M.S(.15,.13,.05))),gc,NC);D(G.sphHi,Bm(M.chain(M.T(-.09,.24,0),M.S(.05,.1,.045))),gc,NC);D(G.sphHi,Bm(M.chain(M.T(.11,.2,0),M.S(.045,.07,.045))),gc,NC);
 D(G.sph,Bm(M.chain(M.T(.03,.07,.05),M.S(.15,.15,.006))),'#F2EEE6',NC);
 for(const y of [.0,.1])D(G.box,Bm(M.chain(M.T(0,y,.058),M.S(.085,.022,.012))),'#151515',NC);D(G.box,Bm(M.chain(M.T(0,-.13,.055),M.S(.08,.03,.016))),'#C9CFD6',NC);
 D(G.box,Bm(M.chain(M.T(0,.66,.02),M.S(.05,.84,.028))),'#5A3A1E',NC);for(const y of [.45,.6,.75,.9])D(G.sph,Bm(M.chain(M.T(0,y,.036),M.S(.008,.008,.004))),'#F4F4F4',NC);
 D(G.box,Bm(M.chain(M.T(.005,1.14,.02),M.S(.075,.16,.03))),'#1A1A1A',NC);for(const k of [0,1,2,3])D(G.sph,Bm(M.chain(M.T(k<2?-.05:.06,1.08+(k%2)*.08,.02),M.S(.02,.02,.02))),'#C9CFD6',NC);
 for(let k=0;k<4;k++)D(G.box,Bm(M.chain(M.T(-.015+k*.01,.5,.05),M.S(.0032,1.26,.003))),'#EDEDED',NC);
 const pl=play?Math.sin(bt*6.2832*2):0;const fseq=[.5,.62,.7,.6];const fb=Math.floor(bt),ff=bt-fb;const f0=fseq[((fb%4)+4)%4],f1=fseq[(((fb+1)%4)+4)%4];const q=Math.min(1,Math.max(0,(ff-.75)/.25));const fr=play?f0+(f1-f0)*q*q*(3-2*q):.6;
 const TR=P([.01,.05+pl*.022,.1+Math.max(0,pl)*.02]),TL=P([-.005,fr,.08]);
 for(const [s,Tg,pole] of [[1,TR,[1,-.6,-.6]],[-1,TL,[-.3,-1,-.3]]]){const S=[s*.36,.88,0];const R0=__ik(S,Tg,.27,.31,pole);const E=R0.E,T2=R0.T;
  D(G.sph,Wm(__seg(S,E,.09)),L.arm,NC);D(G.sph,Wm(M.chain(M.T(E[0],E[1],E[2]),M.S(.08,.08,.08))),L.arm,NC);D(G.sph,Wm(__seg(E,T2,.08)),L.arm,NC);D(G.sph,Wm(M.chain(M.T(T2[0],T2[1],T2[2]),M.S(.075,.08,.07))),L.skin,NC)}}

const __DANCE=[{R:{a:.3,f:2.9,e:.1},L:{a:.3,f:2.9,e:.1}},{R:{a:.1,f:1.5,e:0},L:{a:.15,f:.2,e:1.9}},{R:{a:.15,f:.2,e:1.9},L:{a:.1,f:1.5,e:0}},{R:{a:1.5,f:0,e:0},L:{a:1.5,f:0,e:0}},{R:{a:.3,f:2.8,e:.1},L:{a:.25,f:-.45,e:.2}},{R:{a:.25,f:-.45,e:.2},L:{a:.3,f:2.8,e:.1}},{R:{a:.6,f:2.0,e:.9},L:{a:.6,f:2.0,e:.9}},{R:{a:.7,f:-.3,e:1.9},L:{a:.7,f:-.3,e:1.9}}];
const __OSC={diam:{a:[.05,1.7],e:[.08,1.3]},tunjuk:{f:[.22,7,.2],e:[.15,7,.2]},semangat:{a:[.16,8.5],z:[.12,8.5]},garuk:{e:[.35,15,0],f:[.1,15,0]},dagu:{e:[.1,2.4,.3]},dada:{f:[.08,3,0]},mic:{f:[.06,4,.3]},angkat:{a:[.12,5,.2],z:[.1,5,.2]},pinggang:{a:[.04,1.5]},kasih:{f:[.1,3,.2]},bingung:{e:[.18,2.2],a:[.08,2.2]},junjung:{f:[.18,6],e:[.12,6]},dorong:{f:[.15,4]},tari:{a:[.5,6],z:[.4,6],f:[.3,3]},lambai:{}};
function __arms(r,L,Wm,t,sw){const H=window.__HERO,me=H&&r.u&&r.u.toLowerCase()===H.u,TT=me?(H.T||0):t;const NC={cast:false};if(!me&&r.__ges==='hit'){__hit(r,L,Wm,t);return}if(!me&&r.__ges&&/^(bass|kibor|drumkit|rebana|talempong)0?$/.test(r.__ges)){const pl=!r.__ges.endsWith('0');if(r.__ges.startsWith('rebana'))__rebana(r,L,Wm,t,pl);else if(r.__ges.startsWith('talempong'))__talempong(r,L,Wm,t,pl);else if(r.__ges.startsWith('kibor'))__kibor(r,L,Wm,t,pl);else if(r.__ges.startsWith('drumkit'))__drumkit(r,L,Wm,t,pl);else if(r.__hold==='gitarE')__gitarE(r,L,Wm,t,pl);else __bassDraw(r,L,Wm,t,pl);return}
 let A=__GS.diam,B=__GS.diam,f=1;if((!me||!H.ges)&&r.__ges){const gn=r.__ges;if(r.__gC!==gn){r.__gPv=r.__gC||gn;r.__gC=gn;r.__gTt=t}const q=Math.min(1,(t-(r.__gTt||0))/.32);B=__GS[gn]||__GS.diam;A=q<1?(__GS[r.__gPv]||__GS.diam):B;f=q*q*(3-2*q)}
 if(!me&&r.__ges==='dance'){const P=__DANCE;const bp=t*(r.__gv||118)/60;const k=Math.floor(bp)%P.length;A=P[(k+P.length-1)%P.length];B=P[k];const q=Math.min(1,(bp%1)/.22);f=q*q*(3-2*q)}
 const K3=window.__K3;if(!me&&!r.__ges&&K3&&K3.crowd&&K3.crowd.argue&&sw===0&&r.u&&r.u.startsWith('warga')){const i=Math.round((r.ph||0)/1.7);const g=['semangat','tunjuk','pinggang','tunjuk'][(i+Math.floor(t*1.2+i*.4))%4];A=B=__GS[g];r.__ex=i%2?'marah':'teriak';
  const P0=Wm(M.T(0,2.55,0));const sl=K3.say||[];
  if(i<sl.length){const P1=Wm(M.T(0,1.3,0));D(G.box,M.chain(M.T(P1[12],P1[13],P1[14]),M.S(.03,P0[13]-P1[13],.03)),'#7A5230',{cast:false});__bb(P0[12],P0[13],P0[14],sl[i],.85,'#FFF4C2')}
  else if(i<14&&Math.floor(t*.8+i*.37)%2==0)__bb(P0[12],P0[13],P0[14],['RUMAH!','GEDUNG!','RUMAH DULU!','GEDUNG!!'][i%4],.55,'#FFFFFF')}
 else if(!me&&!r.__ges)r.__ex=null;if(me&&H.ges){let i=-1;for(let k=0;k<H.ges.length;k++)if(TT>=H.ges[k][0])i=k;
  if(i>=0){B=__GS[H.ges[i][1]]||__GS.diam;A=i>0?(__GS[H.ges[i-1][1]]||__GS.diam):(H.ges[0][0]<=0?B:__GS.diam);const q=Math.min(1,(TT-H.ges[i][0])/.3);f=q*q*(3-2*q)}}
 for(const s of [-1,1]){const a=s>0?A.R:A.L,b=s>0?B.R:B.L;const OS=__OSC[r.__ges]||__OSC.diam,php=(r.ph||0)+(s>0?0:1.3);const g=k=>(a[k]||0)+((b[k]||0)-(a[k]||0))*f+(OS[k]?OS[k][0]*Math.sin(t*OS[k][1]+php)*(OS[k].length>2&&s<0?OS[k][2]:1):0);const bb=f>.5?b:a;
  if(me)r.__hold=H.hold||null;const wv=bb.wv?Math.sin(t*9)*.4:bb.cl?Math.sin(t*14+(r.ph||0))*.25*s:bb.st?Math.sin(t*11+(r.ph||0))*.22:0;const hp=bb.hm?Math.sin((t*(r.__sp||1)*4.5+(r.ph||0))*6.283):0;const hs=hp>0?hp:hp*.35;const sh=M.chain(M.T(s*.36,.88,0),M.RZ(s*g('a')),M.RX(-g('f')-s*sw*.8-hs*.55));
  D(G.sph,Wm(M.chain(sh,M.T(0,-.12,0),M.S(.09,.15,.09))),L.arm,NC);
  const el=M.chain(sh,M.T(0,-.24,0),M.RZ(s*(g('z')+wv)),M.RX(-g('e')-hs*.5));
  D(G.sph,Wm(M.chain(sh,M.T(0,-.24,0),M.S(.08,.08,.08))),L.arm,NC);
  D(G.sph,Wm(M.chain(el,M.T(0,-.11,0),M.S(.08,.14,.08))),L.arm,NC);
  if(L.role==='pres')D(G.sph,Wm(M.chain(el,M.T(0,-.22,0),M.S(.07,.03,.07))),'#F6F6F2',NC);
  const hd=M.chain(el,M.T(0,-.29,0));D(G.sph,Wm(M.chain(hd,M.S(.075,.08,.07))),L.skin,NC);
  if(s>0&&r.__hold==='roti'){D(G.sphHi,Wm(M.chain(hd,M.T(0,-.06,.06),M.RZ(1.2),M.S(.17,.085,.09))),'#C98A3E',NC);D(G.sph,Wm(M.chain(hd,M.T(0,-.02,.09),M.RZ(1.2),M.S(.13,.03,.05))),'#E7B66E',NC)}
  if(s>0&&r.__hold==='kuas'){D(G.box,Wm(M.chain(hd,M.T(0,-.02,.0),M.RX(-.5),M.T(0,.25,0),M.S(.05,.6,.05))),'#8A5A2B',NC);D(G.box,Wm(M.chain(hd,M.T(0,-.02,.0),M.RX(-.5),M.T(0,.58,0),M.S(.08,.07,.07))),'#C0C0C0',NC);D(G.box,Wm(M.chain(hd,M.T(0,-.02,.0),M.RX(-.5),M.T(0,.7,0),M.S(.1,.18,.08))),'#E53935',NC)}
  if(s>0&&r.__hold==='trompet'){D(G.box,Wm(M.chain(hd,M.T(0,-.04,.2),M.S(.045,.045,.34))),'#E8B83A',NC);D(G.sphHi,Wm(M.chain(hd,M.T(0,-.04,.4),M.S(.12,.12,.06))),'#F2C94C',NC);D(G.box,Wm(M.chain(hd,M.T(0,.03,.16),M.S(.03,.06,.1))),'#C9962A',NC)}
  if(s>0&&r.__hold==='hp'){const nt=window.__K3&&window.__K3.night;D(G.box,Wm(M.chain(hd,M.T(0,.06,.14),M.RX(-.35),M.S(.34,.6,.05))),'#15151A',NC);D(G.box,Wm(M.chain(hd,M.T(0,.06,.14),M.RX(-.35),M.T(0,0,-.027),M.S(.3,.53,.006))),nt?'#EAF4FF':'#9FD3FF',{em:1,cast:false});D(G.box,Wm(M.chain(hd,M.T(-.08,.25,.14),M.RX(-.35),M.T(0,0,-.031),M.S(.08,.025,.003))),'#E53935',{em:1,cast:false});if(nt)D(G.sph,Wm(M.chain(hd,M.T(0,.12,-.1),M.S(.22,.22,.22))),'#CFE6FF',{em:1,alpha:.16,cast:false})}
  if(s>0&&r.__hold==='kunci'){D(G.box,Wm(M.chain(hd,M.T(0,-.12,.06),M.S(.035,.16,.02))),'#F2C94C',{em:.3,cast:false});D(G.sphHi,Wm(M.chain(hd,M.T(0,-.0,.06),M.S(.07,.07,.02))),'#F2C94C',{em:.3,cast:false});D(G.box,Wm(M.chain(hd,M.T(.03,-.18,.06),M.S(.05,.025,.02))),'#F2C94C',{em:.3,cast:false})}
  if(s>0&&r.__hold==='cangkul'){const Hm=M.chain(hd,M.T(0,-.02,.04),M.RX(-1.05));D(G.box,Wm(M.chain(Hm,M.T(0,-.3,0),M.S(.045,.9,.045))),'#8A5A2B',NC);D(G.box,Wm(M.chain(Hm,M.T(0,.58,-.1),M.RX(.25),M.S(.24,.035,.26))),'#8D949C',NC);D(G.box,Wm(M.chain(Hm,M.T(0,.58,-.23),M.RX(.25),M.S(.24,.03,.02))),'#C9CFD6',NC)}
  if(s>0&&r.__hold==='kentongan'){const Hm=M.chain(hd,M.T(0,-.04,.12),M.RX(-.25));D(G.cyl16||G.cyl8,Wm(M.chain(Hm,M.T(0,-.25,0),M.S(.1,.5,.1))),'#C8A15A',NC);D(G.box,Wm(M.chain(Hm,M.T(0,-.0,.09),M.S(.025,.26,.02))),'#3A2614',NC);for(const q of [-.2,.02,.22])D(G.cyl16||G.cyl8,Wm(M.chain(Hm,M.T(0,q,0),M.S(.105,.018,.105))),'#A57F3E',NC)}
  if(s>0&&r.__hold==='ktw'){const P=Wm(M.chain(hd,M.T(0,-.25,.05)));D(G.box,M.chain(M.T(P[12],P[13],P[14]),M.RY((window.__CAMO||{}).yaw||0),M.S(.32,.21,.0005)),'#FFFFFF',{tex:__bbTex('KTW WARGA LAMA','#E9DFC8'),em:.6,cast:false})}
  {const HA=r.__ha==null?1:r.__ha;if(HA>.01){const NO=HA<.99?{alpha:HA,cast:false}:NC;const hs=r.__hs==null?6:r.__hs;
   if(r.__hold==='stik'){D(G.box,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(0,-.05,0),M.S(.025,.42,.025))),'#E8C27A',NO);D(G.sph,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(0,.37,0),M.S(.035,.035,.035))),'#F2D49A',NO)}
   if(s>0&&r.__hold==='siram'){D(G.box,Wm(M.chain(hd,M.T(0,-.2,.08),M.S(.2,.2,.14))),'#3DA35D',NO);D(G.box,Wm(M.chain(hd,M.T(0,-.06,.08),M.S(.04,.1,.04))),'#2E7D4A',NO);D(G.box,Wm(M.chain(hd,M.T(0,-.14,.18),M.RX(.9),M.S(.035,.22,.035))),'#2E7D4A',NO)}
   if(s>0&&r.__hold==='sabit'){D(G.box,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(0,-.05,0),M.S(.035,.32,.035))),'#8A5A2B',NO);D(G.box,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(0,.27,0),M.RZ(1.2),M.T(.12,0,0),M.S(.26,.04,.012))),'#C9CFD6',NO)}
   if(s>0&&r.__hold==='kapak'){D(G.box,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(0,-.05,0),M.S(.04,.5,.04))),'#8A5A2B',NO);D(G.box,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(.06,.4,0),M.S(.16,.12,.03))),'#9AA3AD',NO)}
   if(s>0&&r.__hold==='palu2'){D(G.box,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(0,-.05,0),M.S(.04,.45,.04))),'#8A5A2B',NO);D(G.box,Wm(M.chain(hd,M.T(0,-.02,.03),M.RX(-1.3),M.T(0,.38,0),M.S(.2,.1,.1))),'#5B5F66',NO)}
   if(s>0&&r.__hold==='benih'){D(G.sphHi,Wm(M.chain(hd,M.T(0,-.12,.06),M.S(.11,.13,.09))),'#E9D8B4',NO);D(G.box,Wm(M.chain(hd,M.T(0,-.02,.06),M.S(.06,.04,.06))),'#C9A27A',NO)}
   if(s>0&&r.__hold==='mic'){D(G.box,Wm(M.chain(hd,M.T(0,-.06,.05),M.RX(-.6),M.T(0,-.05,0),M.S(.04,.2,.04))),'#222',NO);D(G.sphHi,Wm(M.chain(hd,M.T(0,-.06,.05),M.RX(-.6),M.T(0,.2,0),M.S(.07,.07,.07))),'#B8BCC4',NO)}
   if(s>0&&r.__hold==='biola'){D(G.box,Wm(M.chain(hd,M.T(0,-.03,.05),M.RZ(1.2),M.T(0,-.3,0),M.S(.015,.62,.015))),'#D8C7A0',NO)}
   if(s<0&&r.__hold==='gitar')D(G.sph,Wm(M.chain(hd,M.S(.08,.08,.08))),L.skin,NC);
   if(s>0&&r.__hold==='gitar'){const GB=M.chain(M.T(.14,.4,.25),M.RZ(1.0));const gc=r.__gc||'#E07A2E';
    D(G.sphHi,Wm(M.chain(GB,M.T(0,0,0),M.S(.21,.24,.075))),gc,NO);D(G.sphHi,Wm(M.chain(GB,M.T(0,.2,0),M.S(.16,.15,.07))),gc,NO);
    D(G.sph,Wm(M.chain(GB,M.T(0,.08,.07),M.S(.06,.06,.008))),'#2A1A10',NO);D(G.box,Wm(M.chain(GB,M.T(0,-.12,.06),M.S(.13,.03,.02))),'#3A2614',NO);
    D(G.box,Wm(M.chain(GB,M.T(0,.28,.035),M.S(.06,.62,.035))),'#7A4B22',NO);D(G.box,Wm(M.chain(GB,M.T(0,.88,.035),M.S(.085,.14,.04))),'#3A2614',NO);
    for(let k=0;k<Math.round(hs);k++)D(G.box,Wm(M.chain(GB,M.T(-.025+k*.01,-.12,.078),M.S(.004,1.0,.004))),'#F4F4F4',{alpha:HA*.9,cast:false})}
   if(s>0&&r.__hold==='kamera'){D(G.box,Wm(M.chain(M.T(0,1.0,.36),M.S(.34,.2,.16))),'#1E1E22',NO);D(G.cyl16||G.cyl8,Wm(M.chain(M.T(0,1.1,.44),M.RX(1.5708),M.S(.08,.12,.08))),'#3A3A40',NO);D(G.sph,Wm(M.chain(M.T(0,1.1,.565),M.S(.06,.06,.01))),'#6FB7FF',{em:.6,alpha:HA,cast:false});D(G.box,Wm(M.chain(M.T(.11,1.2,.36),M.S(.06,.04,.06))),'#E53935',NO)}
   if(s>0&&r.__hold==='biola'){D(G.sphHi,Wm(M.chain(M.T(-.22,.98,.2),M.RZ(-.9),M.RX(.3),M.S(.08,.15,.035))),'#9C4A1A',NO);D(G.box,Wm(M.chain(M.T(-.22,.98,.2),M.RZ(-.9),M.RX(.3),M.T(0,.1,.02),M.S(.03,.24,.02))),'#2A1A10',NO)}
   if(s>0&&r.__hold==='selendang'){for(const q of [-1,1])D(G.box,Wm(M.chain(M.T(q*.16,.25,.2),M.RZ(q*.08+Math.sin(t*3+q)*.08),M.S(.12,.68,.02))),q>0?'#FF5FA2':'#FFC93C',NO);D(G.sphHi,Wm(M.chain(M.T(0,.9,.05),M.S(.3,.06,.24))),'#FF5FA2',NO)}
  }}
  if(bb.hm&&r.__hold!=='stik'&&!r.__nohm){D(G.sph,Wm(M.chain(hd,M.RX(-1.35),M.T(0,-.14,0),M.S(.028,.17,.028))),'#8A5A2B',NC);D(G.sph,Wm(M.chain(hd,M.RX(-1.35),M.T(0,-.3,0),M.S(.1,.045,.045))),'#5B5F66',NC)}
  if(bb.pt)D(G.sph,Wm(M.chain(hd,M.T(0,-.09,.0),M.S(.025,.07,.025))),L.skin,NC)}}

// kru bangunan: warga + President kerja (palu, angkut, atap), tumpukan bahan, debu tiap pukulan
window.__crewF=function(K,T,t,man,REC){const Bd=K.build;if(K.props)__propsF(K,T,t,man,REC);if(K.spy)__spyF(K,T,t,man,REC);if(K.ppl)__pplF(K,T,t,man,REC);if(K.zzz||K.zz2)__zzzF(K,t);if(Bd&&K.roti)__rotiF(K,T,t);if(!Bd)return;const cl=v=>v<0?0:v>1?1:v;const b=Bd.b0+(Bd.b1-Bd.b0)*cl((T-(Bd.t0||0))/Bd.dur);
 const X=Bd.x,Z=Bd.z,w=4.2,dp=3.4,FB=.14,hg=2.5,NC={cast:false};
 if(b>5.6&&K.plak){const tx=__bbTex(K.plak,'#F4E2C0');D(G.box,M.chain(M.T(X+1.35,FB+.55,Z+dp/2+.1),M.S(1.1,.55,.03)),'#FFFFFF',{tex:tx,em:.6,cast:false})}
 if(!K.crew)return;const sp=K.crew.sp||1;const fr=v=>Math.abs(Math.sin(v)*43758.5453)%1;
 // tumpukan bahan
 const px=X-4.6,pz=Z+2.6;for(let i=0;i<6;i++)D(G.box,M.chain(M.T(px,i*.09,pz),M.RY(fr(i)*.08),M.S(2.2,.08,.32)),['#C49A62','#B9834A'][i%2],{tex:window.__CINE&&window.__cineTexF?window.__cineTexF('wood'):undefined});
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)D(G.box,M.chain(M.T(px+.2+j*.26,i*.12,pz-1.1),M.S(.24,.11,.5)),'#B4523A',NC);
 for(let i=0;i<4;i++)D(G.sphHi,M.chain(M.T(px+1.5+(i%2)*.4,.13+Math.floor(i/2)*.2,pz+1+(i%2)*.1),M.S(.3,.13,.2)),'#D9D4C7',NC);
 const sc=b<2?0:b<5.2?1:1-cl((b-5.2)/.5);const wt=FB+hg*cl((b-3)/1);const lv=(sc>.5&&wt>1.4)?1.1*sc:0;
 const AD=K.crew.aduh;const put=(i,x,z,yw,y,g,hit)=>{const R=REC(i);let yy=y;R.__ex=null;if(AD&&i===40&&T>=AD[0]&&T<AD[1]){g='lambai';R.__ex='sakit';yy=y+Math.abs(Math.sin(T*14))*.18;hit=null;const P=[x,y+1.2,z];__bb(P[0],P[1],P[2],'ADUH! JEMPOL!',.75,'#FFE0E0')}R.__ges=g;R.__sp=sp;man(i,x,z,yw,false,yy,false);
  if(hit){const q=((t*sp*4.5+(R.ph||0))%1);if(q<.35){const a=1-q/.35;for(let k=0;k<4;k++)D(G.sph,M.chain(M.T(hit[0]+(fr(k+i)-.5)*.3,hit[1]+q*.5+fr(k*3)*.1,hit[2]+(fr(k*7)-.5)*.2),M.S(.08+q*.25,.08+q*.2,.08+q*.25)),'#D8C6A6',{alpha:.5*a,cast:false})}}};
 if(b<5.6){
  put(40,X-1.2,Z+dp/2+.62,Math.PI,lv,'palu',[X-1.2,Math.max(.3,wt-.2),Z+dp/2+.12]);
  put(41,X+w/2+.62,Z-.6,-Math.PI/2,lv,'palu',[X+w/2+.12,Math.max(.3,wt-.2),Z-.6]);
  const c=(t*sp*.35)%1,go=c<.5,u=go?c*2:2-c*2;const cx=px+(X-1.6-px)*u,cz=pz+(Z+dp/2+1.3-pz)*u;const R=REC(42);R.__ges=go?'junjung':'diam';man(42,cx,cz,Math.atan2(X-1.6-px,Z+dp/2+1.3-pz)+(go?0:Math.PI),true,Math.abs(Math.sin(t*9))*.06,go);
  if(b>4&&b<5.4)put(43,X+.9,Z+.35,0,FB+hg+.42,'palu',[X+.9,FB+hg+.6,Z+.75])}
 if(K.crew.pres){const H=window.__HERO;if(H){H.keys=[[0,X+1.2,Z+dp/2+.62,K.crew.pyaw!=null?K.crew.pyaw:Math.PI,0,lv]];const N=K.crew.nguap;H.ges=N?[[0,'palu'],[N[0],'garuk'],[N[1],'palu']]:[[0,'palu']];H.ex=N?[[0,'netral'],[N[0],'nguap'],[N[1],'netral']]:[[0,'netral']]}}};
function __spyF(K,T,t,man,REC){const S=K.spy;const R=REC(60);R.col='#1A1A22';R.pk='pusat';R.__ges='dagu';R.__ex=null;R._Lk=null;const pk=Math.max(0,Math.min(1,(T-(S.t0||0))/.6));const x=S.x+S.dx*pk,z=S.z+S.dz*pk;man(60,x,z,S.yaw,false,0,false);
 D(G.sphHi,M.chain(M.T(x,.97,z),M.RY(S.yaw),M.S(.25,.26,.25)),'#141418',{cast:false});D(G.sphHi,M.chain(M.T(x,.86,z),M.RY(S.yaw),M.T(0,0,-.06),M.S(.26,.2,.24)),'#141418',{cast:false})}

// papan/balon teks yang selalu menghadap kamera
function __bbTex(txt,bg){const C=window.__BBT||(window.__BBT={});const k=txt+bg;if(C[k])return C[k];
 const NT=window.__NT||'P';
 if(txt[0]=='@'&&NT=='A'){const cv=signCanvas(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);let fs=70;do{x.font='900 '+fs+'px Inter, sans-serif';fs-=2}while(x.measureText(txt).width>w-40&&fs>22);x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=14;x.strokeStyle='#111';x.strokeText(txt.slice(1),w/2,h/2);x.fillStyle='#fff';x.fillText(txt.slice(1),w/2,h/2)});return C[k]=texFromCanvas(cv)}
 if(txt[0]=='@'&&NT=='B'){const cols=['#E53935','#1E88E5','#43A047','#FB8C00','#8E24AA','#00ACC1','#F4511E'];let hsh=0;for(const ch of txt)hsh=(hsh*31+ch.charCodeAt(0))>>>0;const col=cols[hsh%cols.length];
   const cv=signCanvas(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);let fs=60;do{x.font='800 '+fs+'px Inter, sans-serif';fs-=2}while(x.measureText(txt).width>w-80&&fs>22);const tw=x.measureText(txt.slice(1)).width,pw=tw+60,ph=fs+30,px=(w-pw)/2,py=(h-ph)/2;
   x.fillStyle=col;x.beginPath();x.roundRect(px,py,pw,ph,14);x.fill();x.beginPath();x.moveTo(w/2-14,py+ph);x.lineTo(w/2,py+ph+16);x.lineTo(w/2+14,py+ph);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt.slice(1),w/2,h/2+2)});return C[k]=texFromCanvas(cv)}
 if(txt[0]=='@'&&NT=='D'){const cols=['#E53935','#1E88E5','#2E9E4F','#F57C00','#8E24AA','#0097A7','#D84315'];let hsh=0;for(const ch of txt)hsh=(hsh*31+ch.charCodeAt(0))>>>0;const col=cols[hsh%cols.length];
   const t2=txt.slice(1),mc=document.createElement('canvas').getContext('2d');mc.font='800 64px Inter, sans-serif';const tw=Math.ceil(mc.measureText(t2).width)+64;
   const cv=signCanvas(tw,100,(x,w,h)=>{x.fillStyle=col;x.fillRect(0,0,w,h);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,h-12,w,12);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(0,0,w,6);x.font='800 64px Inter, sans-serif';x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(t2,w/2,h/2-3)});const T=texFromCanvas(cv);T.__ar=tw/100;return C[k]=T}
 if(txt[0]=='@'&&NT=='C'){const cv=signCanvas(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);let fs=52;do{x.font='800 '+fs+'px Inter, sans-serif';fs-=2}while(x.measureText(txt).width>w-150&&fs>20);const tw=x.measureText(txt.slice(1)).width,pw=tw+120,ph=fs+44,px=(w-pw)/2,py=(h-ph)/2;
   x.fillStyle='#FFFFFF';x.beginPath();x.roundRect(px,py,pw,ph,ph/2);x.fill();x.lineWidth=6;x.strokeStyle='#111';x.stroke();const cx=px+ph/2,cy=h/2;x.fillStyle='#FFD23F';x.beginPath();x.arc(cx,cy,ph/2-10,0,7);x.fill();x.stroke();x.fillStyle='#111';x.font='900 '+(fs*.9)+'px Inter';x.textAlign='center';x.textBaseline='middle';x.fillText(txt[1].toUpperCase(),cx,cy+2);x.font='800 '+fs+'px Inter, sans-serif';x.fillText(txt.slice(1),px+ph+ (pw-ph)/2-8,cy+2)});return C[k]=texFromCanvas(cv)}
 if(txt[0]=='@'){const cv=signCanvas(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);let fs=64;do{x.font='800 '+fs+'px Inter, sans-serif';fs-=2}while(x.measureText(txt).width>w-70&&fs>22);
   const tw=x.measureText(txt).width,pw=tw+56,ph=fs+34,px=(w-pw)/2,py=(h-ph)/2;x.fillStyle='rgba(17,17,17,.88)';x.beginPath();x.roundRect(px,py,pw,ph,ph/2);x.fill();x.strokeStyle='#FFD23F';x.lineWidth=5;x.stroke();
   x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+2)});return C[k]=texFromCanvas(cv)}
 const cv=signCanvas(512,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle=bg;x.strokeStyle='#111';x.lineWidth=12;x.lineJoin='round';
  x.beginPath();x.ellipse(w/2,(h-50)/2+6,w/2-14,(h-60)/2,0,0,Math.PI*2);x.fill();x.stroke();
  x.beginPath();x.moveTo(w/2-34,h-62);x.lineTo(w/2-6,h-6);x.lineTo(w/2+22,h-58);x.fill();x.stroke();x.beginPath();x.ellipse(w/2,(h-50)/2+6,w/2-18.5,(h-64)/2,0,0,Math.PI*2);x.fill();
  let nm='',T=txt;const ci=txt.indexOf(': ');if(ci>0){nm=txt.slice(0,ci);T=txt.slice(ci+2)}T=T.toUpperCase();x.fillStyle='#111';x.textAlign='center';x.textBaseline='middle';const cy=(h-50)/2+6;
  if(nm){let f2=40;do{x.font='700 '+f2+'px "Comic Neue", sans-serif';f2-=2}while(x.measureText(nm).width>w-150&&f2>20);x.fillStyle='#555';x.fillText(nm,w/2,cy-48);x.fillStyle='#111'}
  let fs=nm?90:110;do{x.font=fs+'px Bangers, "Comic Neue", sans-serif';fs-=5}while(x.measureText(T).width>w-110&&fs>28);x.fillText(T,w/2,nm?cy+18:cy+4)});
 return C[k]=texFromCanvas(cv)}
function __bb(px,py,pz,txt,sz,bg){const c=window.__CAMO;const yw=c?c.yaw:0;const tg=txt[0]=='@'&&window.__NT=='D';const TX=__bbTex(txt,bg||'#FFFFFF');const hh=sz*.2;D(G.box,M.chain(M.T(px,py+(tg?sz*.12:0),pz),M.RY(yw),M.S(tg?hh*(TX.__ar||4):sz,tg?hh:sz/2,.0005)),'#FFFFFF',{tex:TX,em:1,cast:false})}


// ===== lapisan akting: badan & kepala ikut ekspresi/gestur (HARI 28+) =====
function __act(R,p,P,t){const ph=(p.i||0)*1.731,ex=R.__ex||'',g=R.__ges||'diam';if(R.__exP!==ex){R.__exP=ex;R.__exT=t}if(R.__gP2!==g){R.__gP2=g;R.__gT2=t}const de=t-(R.__exT||0),dg=t-(R.__gT2||0);const S=Math.sin;
 let rx=0,rz=0,ry=0,b=0,hx=0,hz=0,hy=0;
 // napas & lirik pelan untuk semua
 b+=.012*S(t*2.1+ph);ry+=.05*S(t*.7+ph);hy+=.16*S(t*.45+ph*.7);hx+=.05*S(t*1.3+ph);hz+=.04*S(t*.8+ph*1.3);
 // tiap ganti gestur: badan sedikit "masuk" ke gerakan
 if(dg<.35){const q=1-dg/.35;b+=.04*q*S(dg*18);rx+=.06*q}
 const E={teriak:1,marah:1}[ex];
 if(E){rx+=.13+.03*S(t*21+ph);hx+=.12*Math.abs(S(t*6.5+ph));rz+=.04*S(t*11+ph);b+=.02*Math.abs(S(t*13+ph))}
 if(ex==='ketawa'){b+=.045*Math.abs(S(t*9+ph));hx+=-.16+.1*S(t*9+ph);rz+=.07*S(t*4.5+ph);rx+=-.05}
 if(ex==='semangat'){b+=.05*Math.abs(S(t*7+ph));rz+=.06*S(t*3.5+ph);hx+=.08*S(t*7+ph)}
 if(ex==='senyum'){rz+=.035*S(t*1.6+ph);hz+=.08*S(t*1.1+ph)}
 if(ex==='kaget'){const k=Math.exp(-de*4);rx+=-.22*k-.04;b+=.12*k*Math.max(0,S(de*14));hx+=-.18*k-.05;hz+=.06*S(t*3+ph)}
 if(ex==='sedih'){rx+=.12;hx+=.32+.03*S(t*1.2+ph);b+=-.02;hy*=.4}
 if(ex==='bingung'||g==='garuk'||g==='dagu'){hz+=.24*S(t*1.4+ph);hy+=.2*S(t*.8+ph);rz+=.03*S(t*1.4+ph)}
 if(ex==='bengong'){hz+=.18;hx+=.06;hy*=.2;ry*=.3}
 if(ex==='merem'||g==='tidur'){hx+=.36+.12*Math.max(0,S(t*1.1+ph));rx+=.06;hy*=.2}
 if(ex==='groove'||g==='tari'){hx+=.13*S(t*8+ph);rz+=.07*S(t*4+ph);b+=.03*Math.abs(S(t*8+ph))}
 if(ex==='nyanyi'){hx+=-.1+.06*S(t*5+ph);hz+=.08*S(t*2.4+ph)}
 if(g==='tunjuk'||g==='pencet'){rx+=.06;hx+=.06*Math.abs(S(t*7+ph))}
 if(g==='lambai'){rz+=.05*S(t*9);hz+=.08*S(t*4.5)}
 const TA=R.__talkA||0;if(TA>0){hx+=.07*TA+.03*S(t*7+ph)*TA;hz+=.05*S(t*2.3+ph)*TA;hy+=.1*S(t*1.2+ph)}
 if(g==='mic'||P.talk){hx+=.08*Math.abs(S(t*5.5+ph));hz+=.06*S(t*2.2+ph);hy+=.12*S(t*1.1+ph)}
 if(g==='pinggang'){rz+=.05*S(t*1.2+ph);hz+=-.12}
 if(g==='dada'){rx+=-.05;hx+=-.06+.05*S(t*3)}
 if(g==='junjung'||g==='angkat'){b+=.03*Math.abs(S(t*6+ph))}
 R.__hrx=hx;R.__hrz=hz;R.__hry=hy;return {rx,rz,ry,b}}
// orang yang diatur satu per satu: {i,x,z,yaw,ges,ex,role,hold,lama,mv,y,bb,bbz,bbc,t0,t1}
function __pplF(K,T,t,man,REC){for(const p of K.ppl){if(p.t0!=null&&T<p.t0)continue;if(p.t1!=null&&T>p.t1)continue;if(p.owl){__owlSil(p,T,t);continue}const R=REC(p.i);
 if(p.lama&&!R.__lm){R.col=['#8C8577','#7E7466','#958A78','#6F6A60'][p.i%4];R.__lm=1;R._Lk=null}if(p.col&&R.col!==p.col){R.col=p.col;R._Lk=null}
 if(p.pres&&!R.own){R.own=1;R.u=(window.__HERO||{}).u;R._Lk=null}R.__ges=p.ges||'diam';R.__ex=p.ex||null;{const TK=window.__TALK;R.__talkA=0;if(TK&&(p.pres||p.talk)&&!p.mute){const gi=Math.floor((T+TK.off)*TK.fps);const v=TK.env[gi]||0;R.__talkA=v}}R.__role=p.role||null;R.__hold=p.hold||null;const KV=(A,d)=>{if(A==null)return d;if(typeof A=='number')return A;if(T<=A[0][0])return A[0][1];for(let k=1;k<A.length;k++)if(T<A[k][0]){const f=(T-A[k-1][0])/(A[k][0]-A[k-1][0]);return A[k-1][1]+(A[k][1]-A[k-1][1])*f}return A[A.length-1][1]};R.__ha=KV(p.ha,1);R.__hs=p.hs?KV(p.hs,6):6;R.__gc=p.gc||null;R.__gv=p.gv||0;R.__ht=p.ht||null;R.__ht2=p.ht2||null;if(p.gck){let g=p.gck[0][1];for(const q of p.gck)if(T>=q[0])g=q[1];R.__gc=g}if(p.gk){let g=p.gk[0][1];for(const q of p.gk)if(T>=q[0])g=q[1];R.__ges=g}if(p.hk){let g=p.hk[0][1];for(const q of p.hk)if(T>=q[0])g=q[1];R.__hold=g}if(p.ek){let g=p.ek[0][1];for(const q of p.ek)if(T>=q[0])g=q[1];R.__ex=g}
 let x=p.x,z=p.z;let P=p;if(p.orb){const o=p.orb,tt=Math.min(T,o.t1),an=o.a0+o.w*tt,ox=o.cx+o.r*Math.sin(an),oz=o.cz+o.r*Math.cos(an);
  if(T<o.t1){x=ox;z=oz;P=Object.assign({},p,{yaw:an+Math.PI/2*Math.sign(o.w),hop:0});p.__mv=true}
  else{const u=Math.min(1,(T-o.t1)/(p.dw||.35));const tg=p.to||[ox,oz];x=ox+(tg[0]-ox)*u;z=oz+(tg[1]-oz)*u;p.__mv=u<1;P=u<1?Object.assign({},p,{yaw:Math.atan2(tg[0]-ox,tg[1]-oz)}):Object.assign({},p,p.end||{})}
  R.__ges=P.ges||'diam';R.__ex=P.ex||null}
 else if(p.to){const u=Math.min(1,Math.max(0,(T-(p.tw||0))/(p.dw||2)));x=p.x+(p.to[0]-p.x)*u;z=p.z+(p.to[1]-p.z)*u;p.__mv=u<1}
 const bob=(p.__mv?Math.abs(Math.sin(t*9+p.i))*.06:0)+(P.y||0)+(P.hop?Math.abs(Math.sin(t*8+p.i))*.12:0)+(P.lie?.16:0);window.__MRX=P.lie?-Math.PI/2:(P.bend||0)+(p.gv&&(R.__ges==='bass'||R.__ges==='kibor')?.07*Math.pow(Math.abs(Math.sin(Math.PI*(t*p.gv/60))),3):0);window.__MS=p.ms||1;const AC=(p.noact||P.lie)?null:__act(R,p,P,t);if(AC){window.__MRX+=AC.rx;window.__MRZ=AC.rz;window.__MRY=AC.ry}man(p.i,x,z,P.yaw||0,!!p.__mv,bob+(p.y||0)+(AC?AC.b:0),false);window.__MRX=0;window.__MRZ=0;window.__MRY=0;window.__MS=1;
 if(p.lama&&window.__CINE){for(let k=0;k<3;k++){const q=((t*.6+k*.33+p.i*.1)%1);D(G.sph,M.chain(M.T(x+(k-1)*.12,.15+q*.5,z),M.S(.06+q*.1,.06+q*.1,.06+q*.1)),'#BFAF92',{alpha:.35*(1-q),cast:false})}}
 if(p.beret&&(p.beretT==null||T>=p.beretT)){const hy=bob+(p.hy||1.0);D(G.sphHi,M.chain(M.T(x,hy+.02,z),M.RY(P.yaw||0),M.RZ(-.25),M.T(.03,0,0),M.S(.24,.07,.22)),p.beret===1?'#C62828':p.beret);D(G.sphHi,M.chain(M.T(x,hy+.09,z),M.RY(P.yaw||0),M.S(.03,.04,.03)),'#7f1d1d')}
 if(p.helm&&(p.helmT==null||T>=p.helmT)){const hy=bob+(p.hy||1.0);D(G.sphHi,M.chain(M.T(x,hy,z),M.RY(P.yaw||0),M.S(.2,.13,.21)),'#FFC400');D(G.box,M.chain(M.T(x,hy-.01,z),M.RY(P.yaw||0),M.T(0,0,.08),M.S(.36,.025,.34)),'#F2B705')}
 let BBT=p.bb,BBC=p.bbc||'#FFFFFF';if(p.bbk)for(const q of p.bbk)if(T>=q[0]){BBT=q[1];if(q[2])BBC=q[2]}
 if(BBT&&(p.bbt==null||T>=p.bbt))__bb(x,(p.y||0)+(p.bby||1.22),z,BBT,p.bbs||.7,BBC);
 if(p.spk)for(const t0 of p.spk){const d=T-t0;if(d<0||d>1.1)continue;for(let k=0;k<14;k++){const an=k*2.399,rr=.2+d*.9,yy=(p.y||0)+.7+Math.sin(k*1.7)*.35+d*.3;D(G.sph,M.chain(M.T(x+Math.cos(an)*rr*.8,yy,z+Math.sin(an)*rr*.8),M.S(.045,.045,.045)),k%2?'#FFE27A':'#FFFFFF',{em:1,alpha:Math.max(0,1-d/1.1),cast:false})}}}}
function __zTex(){if(window.__ZT)return window.__ZT;const cv=signCanvas(128,128,(x,w,h)=>{x.clearRect(0,0,w,h);x.font='110px Bangers, Impact, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(20,24,60,.85)';x.fillText('Z',w/2+6,h/2+12);x.fillStyle='#FFFFFF';x.fillText('Z',w/2,h/2+6)});return window.__ZT=texFromCanvas(cv)}
function __zzzF(K,t){if(K.zz2){const c=window.__CAMO;const yw=c?c.yaw:0;for(const z of K.zz2)for(let k=0;k<3;k++){const q=((t*.55+z[3]+k/3)%1);const sz=.07+q*.1;D(G.box,M.chain(M.T(z[0]-q*.12+Math.sin(q*7+k)*.03,z[1]+q*.3,z[2]),M.RY(yw),M.S(sz,sz,.0005)),'#FFFFFF',{tex:__zTex(),em:1,alpha:Math.min(1,(1-q)*2.2)*Math.min(1,q*6),cast:false})}}if(!K.zzz)return;for(const z of K.zzz){const q=(t*.5+z[3])%1;__bb(z[0]+Math.sin(q*6)*.15,z[1]+q*1.1,z[2],'Zzz',.35+q*.25,'#E6E9FF')}}
// dekorasi toko roti di atas rumah
function __rotiF(K,T,t){const Bd=K.build,cl=v=>v<0?0:v>1?1:v;const b=Bd.b0+(Bd.b1-Bd.b0)*cl((T-(Bd.t0||0))/Bd.dur);const X=Bd.x,Z=Bd.z,w=4.2,dp=3.4,FB=.14,hg=2.5,NC={cast:false};const fz=Z+dp/2;
 if(b>=4.2){ // cerobong
  D(G.box,M.chain(M.T(X+1.2,FB+hg+.2,Z-.6),M.S(.45,1.3,.45)),'#9C4A36',NC);D(G.box,M.chain(M.T(X+1.2,FB+hg+1.5,Z-.6),M.S(.55,.12,.55)),'#7A3828',NC);
  if(b>=5.5)for(let k=0;k<6;k++){const q=((t*.35+k/6)%1);D(G.sph,M.chain(M.T(X+1.2+Math.sin(q*5+k)*.25,FB+hg+1.7+q*2.2,Z-.6+q*.4),M.S(.18+q*.45,.18+q*.45,.18+q*.45)),'#EDEDED',{alpha:.55*(1-q),cast:false})}}
 if(b<5.6)return;const ap=cl((b-5.6)/.4);
 // tenda garis-garis di atas pintu & jendela
 for(let k=0;k<10;k++){const xx=X-w/2+.21+k*.42;D(G.box,M.chain(M.T(xx,FB+1.75,fz+.45),M.RX(-.45),M.S(.42,.05,1.0*ap)),k%2?'#FFFFFF':'#E5484D',NC)}
 for(let k=0;k<10;k++){const xx=X-w/2+.21+k*.42;D(G.sph,M.chain(M.T(xx,FB+1.52,fz+.88),M.S(.21,.1,.05)),k%2?'#FFFFFF':'#E5484D',NC)}
 // papan nama
 D(G.box,M.chain(M.T(X,FB+2.05,fz+.12),M.S(2.6,.62,.06)),'#FFFFFF',{tex:__bbTex('TOKO ROTI','#FFF2D6'),em:.6,cast:false});
 // meja etalase + roti
 D(G.box,M.chain(M.T(X-1.25,0,fz+.75),M.S(1.3,.55,.6)),'#8A5A2B',NC);D(G.box,M.chain(M.T(X-1.25,.55,fz+.75),M.S(1.36,.05,.66)),'#F4E2C0',NC);
 const nr=(K.rotiT!=null&&T>K.rotiT)?9:(K.rotiN!=null?K.rotiN:10);for(let k=0;k<nr;k++){const c=k%5,rw=Math.floor(k/5);D(G.sphHi,M.chain(M.T(X-1.75+c*.25,.66+rw*.02,fz+.6+rw*.28),M.RY(.4),M.S(.11,.07,.07)),k%3?'#C98A3E':'#D9A25A',NC)}}

// properti adegan: kasur, kamar, isi toko roti, saklar, tepung+jejak, gerobak, papan tulis
function __propsF(K,T,t,man,REC){const NC={cast:false};const bx=(x,y,z,sx,sy,sz,c,o)=>D(G.box,M.chain(M.T(x,y,z),M.S(sx,sy,sz)),c,o||{});
 for(const p of K.props){let X=p.x,Z=p.z;if(p.path){const P=p.path;let o=P[P.length-1];for(let i=1;i<P.length;i++)if(T<P[i][0]){const A=P[i-1],B=P[i],f=(T-A[0])/(B[0]-A[0]);o=[0,A[1]+(B[1]-A[1])*f,A[2]+(B[2]-A[2])*f];break}if(T<P[0][0])o=P[0];X+=o[1];Z+=o[2]}const Y=p.y||0,ry=p.ry||0;const R=m=>M.chain(M.T(X,Y,Z),M.RY(ry),m);const b=(x,y,z,sx,sy,sz,c,o)=>D(G.box,M.chain(R(M.T(x,y,z)),M.S(sx,sy,sz)),c,o||NC);
  if(p.type=='ruko'){const w=p.w||4,d=p.d||3,h=p.h||4,c=p.c||'#E8D8C0',rf=p.rf||'#8E4B3A',lit=p.lit!=null?p.lit:1,LT=lit?{em:1,cast:false}:NC;
   b(0,0,0,w,h,d,c,{});b(0,h,0,w+.3,.22,d+.3,rf,{});b(0,0,d/2+.02,w+.1,.35,.06,shadeHex(c,.8),NC);
   b(-w*.3,0,d/2+.02,w*.2,1.45,.05,'#3A2A22',NC);b(w*.14,.45,d/2+.02,w*.48,1.0,.05,lit?'#FFE0A0':'#5E6B7A',LT);
   const n=8;for(let k=0;k<n;k++)D(G.box,R(M.chain(M.T(-w/2+w*(k+.5)/n,1.62,d/2+.05),M.RX(.5),M.S(w/n,.06,.85))),k%2?'#FFFFFF':(p.aw||'#E53935'),NC);
   if(p.label){const key='__RK_'+p.label+(p.sb||'');const tx=window[key]||(window[key]=texFromCanvas(signCanvas(1024,256,(x,W2,H2)=>{x.fillStyle=p.sb||'#1E1638';x.fillRect(0,0,W2,H2);x.strokeStyle=p.sf||'#FFD23F';x.lineWidth=16;x.strokeRect(8,8,W2-16,H2-16);x.textAlign='center';x.textBaseline='middle';x.font='150px Bangers, Impact';x.fillStyle=p.sf||'#FFD23F';x.fillText(p.label,W2/2,H2/2+8)})));
    D(G.box,R(M.chain(M.T(0,2.05,d/2+.08),M.S(w*.82,.62,.06))),'#FFFFFF',{tex:tx,em:lit?.85:.35,cast:false})}
   const fl=Math.max(1,Math.floor((h-2.6)/1.25));for(let f=0;f<fl;f++)for(let k=0;k<3;k++){const on=lit&&((k*7+f*3+(p.seed||0))%5)!=0;b(-w*.3+k*w*.3,2.95+f*1.25,d/2+.02,w*.17,.72,.05,on?'#FFD98A':'#3E4A5C',on?LT:NC)}}
  if(p.type=='rumah'){const w=p.w||3,d=p.d||3,h=p.h||2.2,c=p.c||'#F3E1C7',rf=p.rf||'#C0392B',lit=p.lit!=null?p.lit:1;
   b(0,0,0,w,h,d,c,{});for(const s2 of [-1,1])D(G.box,R(M.chain(M.T(s2*w*.26,h-.06,0),M.RZ(-s2*.55),M.S(w*.62,.16,d+.4))),rf,{});b(0,h,0,w*.55,w*.12,d*.96,c,{});
   b(0,0,d/2+.02,.6,1.25,.05,'#6A4126',NC);for(const s2 of [-1,1])b(s2*w*.3,.85,d/2+.02,.55,.55,.05,lit?'#FFD98A':'#3E4A5C',lit?{em:1,cast:false}:NC)}
  if(p.type=='lahankosong'){const w=p.w||5,d=p.d||4;b(0,0,0,w,.04,d,'#8A6A48',NC);for(let k=0;k<9;k++){const q=(k*37%10)/10;D(G.sph,R(M.chain(M.T(-w/2+.4+((k*1.7)%(w-.8)),.03,-d/2+.4+((k*2.3)%(d-.8))),M.S(.18+q*.1,.08,.16))),'#6E5236',NC)}
   for(const [cx,cz] of [[-w/2,-d/2],[w/2,-d/2],[-w/2,d/2],[w/2,d/2]])b(cx,0,cz,.08,.7,.08,'#C9A27A',NC);for(const z of [-d/2,d/2])b(0,.55,z,w,.03,.03,'#FFD23F',{em:.4,cast:false});for(const x of [-w/2,w/2])b(x,.55,0,.03,.03,d,'#FFD23F',{em:.4,cast:false});
   if(p.label){const key='__LK_'+p.label;const tx=window[key]||(window[key]=texFromCanvas(signCanvas(1024,384,(x,W2,H2)=>{x.fillStyle='#FFD23F';x.fillRect(0,0,W2,H2);x.strokeStyle='#111';x.lineWidth=22;x.strokeRect(11,11,W2-22,H2-22);x.textAlign='center';x.textBaseline='middle';x.font='170px Bangers, Impact';x.fillStyle='#111';x.fillText(p.label,W2/2,H2/2+10)})));
    b(-.9,0,d/2-.3,.12,2.2,.12,'#7A5230',{});b(.9,0,d/2-.3,.12,2.2,.12,'#7A5230',{});D(G.box,R(M.chain(M.T(0,1.5,d/2-.22),M.S(2.6,.98,.08))),'#FFFFFF',{tex:tx,em:.8,cast:false})}}
  if(p.type=='layar'){b(0,0,0,p.w||30,p.h||20,p.d||.2,p.c||'#00FF00',{em:1,cast:false})}
  if(p.type=='studioband'){const KV=(A,d)=>{if(A==null)return d;if(typeof A=='number')return A;if(T<=A[0][0])return A[0][1];for(let k=1;k<A.length;k++)if(T<A[k][0]){const f=(T-A[k-1][0])/(A[k][0]-A[k-1][0]);return A[k-1][1]+(A[k][1]-A[k-1][1])*f}return A[A.length-1][1]};
   const st=KV(p.st,1),l2=KV(p.l2,0),w=p.w||5,d=p.d||4,h=p.h||3.2;const cl=q=>Math.max(0,Math.min(1,q));const WC='#3B3466',TR='#FFD23F';
   b(0,0,0,w+.8,.04,d+.8,'#8A6A48',NC);
   const f1=cl((st-.04)/.14);if(f1>0)b(0,0,0,w,.25*f1,d,'#A7A9AC',{});
   const f2=cl((st-.2)/.25);if(f2>0){const hh=h*f2;b(0,.25,-d/2+.12,w,hh,.24,WC,NC);for(const sx of [-1,1])b(sx*(w/2-.12),.25,0,.24,hh,d,WC,NC);for(const sx of [-1,1])b(sx*(w/2-.3),.25,d/2-.15,.6,hh,.3,WC,NC);
    if(f2<1)for(const sx of [-1,1])for(const sz of [-1,1])b(sx*(w/2+.35),0,sz*(d/2+.35),.07,h+.4,.07,'#C9A27A',NC)}
   const f3=cl((st-.45)/.1);if(f3>0){b(0,h+.25,0,(w+.4)*(.6+.4*f3),.22,(d+.4)*(.6+.4*f3),'#2A2547',NC);b(0,h+.47,d/2+.05,w+.4,.12,.12,TR,{em:.5,cast:false})}
   const f4=cl((st-.6)/.15);if(f4>0){const C=['#E53935','#FFD23F','#1E88E5','#18C77A','#FF5FA2','#7E4BE0'];let n=0;const N=Math.floor(f4*18);for(let r=0;r<3;r++)for(let c=0;c<6;c++){if(n++>=N)break;b(-w/2+.55+c*((w-1.1)/5),.6+r*.85,-d/2+.26,.62,.62,.08,C[(r*2+c)%6],{})}
    for(let r=0;r<2;r++)for(const sx of [-1,1]){if(n++>=N+2)break;b(sx*(w/2-.26),.9+r*1.0,-.3,.08,.7,1.4,C[(r+3)%6],{})}}
   b(0,.25,0,w-.5,.02,d-.5,'#5B3A2E',NC);
   const f5=cl((st-.78)/.08);if(f5>0&&(p.label!==null)){const lb=p.label||'STUDIO BAND';const key='__SB_'+lb;const tx=window[key]||(window[key]=texFromCanvas(signCanvas(1024,256,(x,W2,H2)=>{x.fillStyle='#16132B';x.fillRect(0,0,W2,H2);x.strokeStyle='#FF5FA2';x.lineWidth=18;x.strokeRect(9,9,W2-18,H2-18);x.textAlign='center';x.textBaseline='middle';x.font='160px Bangers, Impact';x.fillStyle='#FFD23F';x.fillText(lb,W2/2,H2/2+8)})));
    D(G.box,R(M.chain(M.T(0,h+.62,d/2+.08),M.S((w-.4)*f5,.85*f5,.08))),'#FFFFFF',{tex:tx,em:st>.9?1:.5,cast:false})}
   if(p.band){let bt=p.band,t0b=-9;if(Array.isArray(bt)){let c=bt[0];for(const k of bt)if(T>=k[0])c=k;t0b=c[0];bt=c[1]}const lng=bt.length>6;const key='__BN_'+bt;const tx=window[key]||(window[key]=texFromCanvas(signCanvas(lng?1536:1024,256,(x,W2,H2)=>{x.fillStyle=lng?'#0B1033':'#FFFFFF';x.fillRect(0,0,W2,H2);x.strokeStyle=lng?'#9FC5FF':'#111';x.lineWidth=16;x.strokeRect(8,8,W2-16,H2-16);x.textAlign='center';x.textBaseline='middle';let fs=150;x.font=fs+'px Bangers, Impact';while(x.measureText(bt).width>W2-80&&fs>60){fs-=6;x.font=fs+'px Bangers, Impact'}if(lng){x.shadowColor='#7FB2FF';x.shadowBlur=30;x.fillStyle='#FFFFFF'}else x.fillStyle='#E53935';x.fillText(bt,W2/2,H2/2+8)})));
    const dt=T-t0b,pop=dt>=0&&dt<.4?1+.35*Math.sin(dt/.4*Math.PI):1;const bw=(lng?w*.82:w*.5)*pop,bh=(lng?.62:.5)*pop;
    D(G.box,R(M.chain(M.T(0,h-.35-(bh-.5)/2,d/2+.02),M.S(bw,bh,.05))),'#FFFFFF',{tex:tx,em:lng?1:.7,cast:false})}
   if(st>.9){b(0,h+.1,0,w-.8,.06,.3,'#FFF4D6',{em:1,cast:false});for(const sx of [-1,1])b(sx*(w/2+.01),1.4,.6,.03,.8,1.0,'#FFD98A',{em:1,cast:false})}
   if(l2>0){const H2=h+.5;const HC='#7FE0FF';const o={em:1,alpha:.35+.4*l2,cast:false};const hh=2.6*l2;for(const sx of [-1,1])for(const sz of [-1,1])b(sx*(w/2),H2,sz*(d/2),.09,hh,.09,HC,o);
    if(l2>.6){for(const sz of [-1,1])b(0,H2+2.6,sz*d/2,w,.09,.09,HC,o);for(const sx of [-1,1])b(sx*w/2,H2+2.6,0,.09,.09,d,HC,o);b(0,H2,0,w,.04,d,HC,{em:1,alpha:.18,cast:false})}}}
  if(p.type=='lampu'){const H=p.h||3.2;D(G.cyl16||G.cyl8,M.chain(M.T(X,0,Z),M.S(.06,H,.06)),'#2E2E36',NC);D(G.sphHi,M.chain(M.T(X,H+.12,Z),M.S(.2,.2,.2)),'#FFE7A8',{em:1,cast:false});D(G.sph,M.chain(M.T(X,H+.12,Z),M.S(.6,.6,.6)),'#FFD86A',{em:1,alpha:.15,cast:false});D(G.cyl16||G.cyl8,M.chain(M.T(X,H+.28,Z),M.S(.17,.05,.17)),'#2E2E36',NC)}
  if(p.type=='bunting'){const A0=p.a,A1=p.b;const n=p.n||14;const C=['#E53935','#FFD23F','#1E88E5','#18C77A','#FF5FA2','#FF9800'];const pt=u=>[A0[0]+(A1[0]-A0[0])*u,A0[1]+(A1[1]-A0[1])*u-Math.sin(u*Math.PI)*(p.sag==null?.5:p.sag),A0[2]+(A1[2]-A0[2])*u];
   for(let k=0;k<n;k++){const a=pt(k/n),c2=pt((k+1)/n);const dx=c2[0]-a[0],dy=c2[1]-a[1],dz=c2[2]-a[2],Ln=Math.hypot(dx,dy,dz);const ya=Math.atan2(dx,dz),pa=-Math.atan2(dy,Math.hypot(dx,dz));
    D(G.box,M.chain(M.T((a[0]+c2[0])/2,(a[1]+c2[1])/2,(a[2]+c2[2])/2),M.RY(ya),M.RX(pa),M.S(.02,.02,Ln)),'#2B2B2B',NC);
    const q=pt((k+.5)/n);D(G.box,M.chain(M.T(q[0],q[1]-.34,q[2]),M.RY(ya),M.RX(Math.sin(t*3+k)*.15),M.S(.012,.24,Ln*.42)),C[k%6],{em:.35,cast:false})}}
  if(p.type=='panggungfest'){const KV=(A,d)=>{if(A==null)return d;if(typeof A=='number')return A;if(T<=A[0][0])return A[0][1];for(let k=1;k<A.length;k++)if(T<A[k][0]){const f=(T-A[k-1][0])/(A[k][0]-A[k-1][0]);return A[k-1][1]+(A[k][1]-A[k-1][1])*f}return A[A.length-1][1]};
   const lit=KV(p.lit,.07);const full=lit>.97;
   b(0,0,0,9.4,1.0,4.6,'#3A2E5A',{});b(0,1.0,0,9.6,.08,4.8,'#2A2140',{});
   for(let k=0;k<3;k++)b(0,k*.33,2.55+k*.3,2.2,.33,.3,'#4A3C70',{});
   for(const sx of [-1,1]){b(sx*4.75,1.0,-1.9,.38,5.6,.38,'#5B5F66',{});b(sx*4.75,1.0,1.9,.3,5.2,.3,'#5B5F66',{})}
   b(0,6.35,-1.9,9.9,.4,.4,'#5B5F66',{});b(0,6.0,1.9,9.8,.3,.3,'#5B5F66',{});
   for(const sx of [-1,1])b(sx*4.75,6.0,0,.3,.3,3.9,'#5B5F66',{});
   // layar belakang
   D(G.box,R(M.chain(M.T(0,1.3,-2.05),M.S(8.2,4.4,.12))),'#161630',{cast:false});if(full){const C=p.scr||['#7E4BE0','#FF5FA2','#3F7CC4','#FFB74D'];for(let k=0;k<4;k++){const ph=(t*.8+k*.25)%1;D(G.box,R(M.chain(M.T(-3.075+k*2.05,1.4,-1.98),M.S(1.95,4.2,.02))),C[(k+Math.floor(t*1.5))%4],{em:.7,cast:false})}}
   if(full&&!window.__PGS){}
   // papan nama
   const NT=p.nm?__pfSign(p.nm,p.sty||''):(window.__PFN||(window.__PFN=texFromCanvas(signCanvas(1024,192,(x,w,h)=>{x.fillStyle='#1E1638';x.fillRect(0,0,w,h);x.strokeStyle='#FFD23F';x.lineWidth=14;x.strokeRect(7,7,w-14,h-14);x.textAlign='center';x.textBaseline='middle';x.font='120px Bangers, Impact';x.fillStyle='#FFD23F';x.fillText('PANGGUNG FESTIVAL',w/2,h/2+6)}))));
   D(G.box,R(M.chain(M.T(0,6.75,-1.9),M.S(6.4,1.2,.12))),'#FFFFFF',{tex:NT,em:lit>.2?.8:.25,cast:false});
   // bohlam
   const BL=[];for(let k=0;k<26;k++)BL.push([-4.6+k*.368,6.15,2.05]);for(const sx of [-1,1])for(let k=0;k<12;k++)BL.push([sx*4.75,1.4+k*.4,2.12]);for(let k=0;k<22;k++)BL.push([-4.4+k*.42,.9,2.33]);
   const N=BL.length;const ord=BL.map((_,i)=>i).sort((a,c)=>((a*37)%N)-((c*37)%N));
   const on=new Set(ord.slice(0,Math.round(lit*N)));if(p.ting!=null&&T>=p.ting)on.add(ord[Math.round(lit*N)]||0);
   BL.forEach((q,i)=>{const o=on.has(i);D(G.sphHi,R(M.chain(M.T(q[0],q[1],q[2]),M.S(.13,.13,.13))),o?'#FFE27A':'#3C3C48',o?{em:1,cast:false}:{cast:false});if(o&&(p.glow||full))D(G.sph,R(M.chain(M.T(q[0],q[1],q[2]),M.S(.32,.32,.32))),'#FFD86A',{em:1,alpha:.18,cast:false})});
   if(p.ting!=null&&T>=p.ting&&T<p.ting+1.2){const q=BL[ord[Math.round(lit*N)]||0];const d=T-p.ting;D(G.sph,R(M.chain(M.T(q[0],q[1],q[2]),M.S(.4+d*1.2,.4+d*1.2,.4+d*1.2))),'#FFF4C0',{em:1,alpha:Math.max(0,.6-d*.5),cast:false})}
   // lampu sorot saat penuh
   if(full)for(const [sx,c] of [-1,1,-.4,.4].map((v,i)=>[v,(p.beam||['#7FB2FF','#FF7EB6','#FFE27A','#9FE0B0'])[i]])){const sw=Math.sin(t*1.3+sx*2)*.35;D(G.cyl16||G.cyl8,R(M.chain(M.T(sx*4.2,6.2,-1.5),M.RZ(Math.PI+sw*sx),M.RX(-.35),M.S(.6,9,.6))),c,{em:1,alpha:.12,cast:false})}
   // kembang api
   if(p.fw)for(const f0 of p.fw){const d=T-f0;if(d<0||d>1.8)continue;const cx=Math.sin(f0*7.3)*4,cy=9+Math.cos(f0*3.1)*1.5,cz=-3+Math.sin(f0*2.2);const col=['#FF5FA2','#FFD23F','#7FB2FF','#9FE0B0'][Math.floor(f0*10)%4];
    for(let k=0;k<36;k++){const a1=k*2.399,a2=(k%9)/9*Math.PI;const r=d*3.2;const px=cx+Math.cos(a1)*Math.sin(a2)*r,py=cy+Math.cos(a2)*r-d*d*1.2,pz=cz+Math.sin(a1)*Math.sin(a2)*r*.6;D(G.sph,R(M.chain(M.T(px,py,pz),M.S(.09,.09,.09))),col,{em:1,alpha:Math.max(0,1-d/1.8),cast:false})}}}
  if(p.type=='neon'){if(p.on!=null&&T<p.on)continue;let fl=p.fl?(.8+.2*Math.sin(t*p.fl+(p.ph||0))):1;if(p.on!=null&&T<p.on+.45){const q=Math.floor((T-p.on)*22+(p.ph||0)*7);if(q%3==1)continue;fl*=.6}
   const P=p.pts||[p.a,p.b];const w=p.w||.07;for(let i=0;i<P.length-1;i++){const A=P[i],B2=P[i+1];const dx=B2[0]-A[0],dy=B2[1]-A[1],dz=B2[2]-A[2],Ln=Math.hypot(dx,dy,dz);const ya=Math.atan2(dx,dz),pa=-Math.atan2(dy,Math.hypot(dx,dz));
    const mm=M.chain(M.T((A[0]+B2[0])/2,(A[1]+B2[1])/2,(A[2]+B2[2])/2),M.RY(ya),M.RX(pa));D(G.box,M.chain(mm,M.T(0,-w/2,0),M.S(w,w,Ln+w)),p.c||'#FF2FD0',{em:1,cast:false});D(G.box,M.chain(mm,M.T(0,-w*2.5,0),M.S(w*5,w*5,Ln+w*4)),p.c||'#FF2FD0',{em:1,alpha:.2*fl,cast:false})}}
  if(p.type=='langit'){const n=p.n||170,r=p.r||45;for(let k=0;k<n;k++){const h1=Math.abs(Math.sin(k*12.9898)*43758.5453)%1,h2=Math.abs(Math.sin(k*78.233)*12543.11)%1,h3=Math.abs(Math.sin(k*39.3)*9631.7)%1;
    const a=(h1-.5)*(p.spread||2.6)+(p.dir||0),el=.05+h2*1.1;const BXr=p.box;const x=BXr?BXr[0]+h1*(BXr[1]-BXr[0]):X+Math.sin(a)*Math.cos(el)*r,y=BXr?BXr[2]+h2*(BXr[3]-BXr[2]):(p.y0||5)+Math.sin(el)*r*.6,z=BXr?BXr[4]:Z-Math.cos(a)*Math.cos(el)*r;const tw=.5+.5*Math.sin(t*(1.5+h3*4)+k*1.7);const sz=(.09+h3*.17)*(p.ss||1)*(.8+.3*tw);
    D(G.sph,M.chain(M.T(x,y,z),M.S(sz,sz,sz)),h3>.82?'#BFD8FF':(h3>.64?'#FFE9B0':'#FFFFFF'),{em:1,alpha:.45+.55*tw,cast:false,nofog:1});if(h3>.9)D(G.sph,M.chain(M.T(x,y,z),M.S(sz*4,sz*4,sz*4)),'#CFE2FF',{em:1,alpha:.12*tw,cast:false,nofog:1})}
   for(const pl of (p.pl||[])){const[px,py,pz]=pl.p;const rr=pl.r||2;const wob=Math.sin(t*.3+px)*.15;D(G.sphHi,M.chain(M.T(px,py+wob,pz),M.RY(t*.15),M.S(rr,rr,rr)),pl.c,{em:pl.em!=null?pl.em:.55,cast:false,nofog:1});
    D(G.sph,M.chain(M.T(px,py+wob,pz),M.S(rr*1.35,rr*1.35,rr*1.35)),pl.g||pl.c,{em:1,alpha:.12,cast:false,nofog:1});if(pl.band)D(G.sphHi,M.chain(M.T(px,py+wob+rr*.25,pz+.02),M.S(rr*1.01,rr*.16,rr*1.01)),pl.band,{em:.6,cast:false,nofog:1});
    if(pl.ring)D(G.cyl16||G.cyl8,M.chain(M.T(px,py+wob,pz),M.RZ(.38),M.RX(.42),M.T(0,-.02,0),M.S(rr*2.1,.04,rr*2.1)),pl.ring,{em:.7,alpha:.55,cast:false,nofog:1})}
   for(const s0 of (p.sh||[])){const d=(T-s0)%3.2;if(d<0||d>.9)continue;const k0=Math.floor((T-s0)/3.2);const sx=X-18+((k0*13+s0*7)%36),sy=(p.y0||5)+22-((k0*5)%6);const L=4,q=d/.9;const hx=sx+q*14,hy=sy-q*7;
    for(let i=0;i<10;i++){const f=i/10;D(G.sph,M.chain(M.T(hx-f*L,hy+f*L*.5,Z-r*.8),M.S(.22*(1-f),.22*(1-f),.22*(1-f))),'#FFFFFF',{em:1,alpha:(1-f)*(1-q*.6),cast:false,nofog:1})}}}
  if(p.type=='umbul'){const H=p.h||6.5;D(G.cyl16||G.cyl8,M.chain(M.T(X,0,Z),M.S(.06,H,.06)),'#C9A27A',NC);D(G.sphHi,M.chain(M.T(X,H+.05,Z),M.S(.1,.1,.1)),'#FFD23F',{em:.6,cast:false});const C=p.c||['#E53935','#FFD23F','#18C77A'];
   for(let k=0;k<14;k++){const yy=H-.35-k*.32;const sw=Math.sin(t*2.4-k*.45+(p.ph||0))*.045*k;D(G.box,M.chain(M.T(X+.24+sw,yy,Z),M.RY(ry),M.S(.42-k*.016,.33,.025)),C[Math.floor(k/3)%C.length],{em:.35,cast:false})}
   D(G.box,M.chain(M.T(X+.24,H-.35,Z),M.S(.5,.06,.05)),'#7A5230',NC)}
  if(p.type=='muraltembok'){b(0,0,0,4.6,2.6,.3,'#E8DCC6',{});const C=['#FF5FA2','#FFD23F','#7FB2FF','#9FE0B0','#B388FF'];const pr=p.prog==null?1:Math.min(1,Math.max(0,(T-p.prog[0])/(p.prog[1]-p.prog[0])));
   for(let k=0;k<Math.round(9*Math.max(.25,pr));k++){D(G.box,R(M.chain(M.T(-1.8+(k%5)*.85,.5+Math.floor(k/5)*.9,.17),M.RZ((k%3-1)*.3),M.S(.7,.35,.02))),C[k%5],{cast:false})}
   D(G.sphHi,R(M.chain(M.T(1.2,1.7,.17),M.S(.45,.45,.03))),'#FFD23F',{cast:false})}
  if(p.type=='pamerankarya'){const C=[['#7FB2FF','#FFD23F'],['#FF7EB6','#4CAF50'],['#B388FF','#FF8A2A'],['#9FE0B0','#E53935'],['#FFD23F','#3F7CC4'],['#FF5FA2','#7CB342']];
   for(let k=0;k<(p.n||3);k++){const ox=(k-((p.n||3)-1)/2)*1.4;b(ox,0,0,.08,1.2,.08,'#5B3A1E',{});b(ox,1.2,0,1.1,.9,.08,'#8A5A2B',{});b(ox,1.27,.05,.94,.76,.02,C[k%6][0],{});D(G.sphHi,R(M.chain(M.T(ox+.15,1.7,.08),M.S(.18,.18,.02))),C[k%6][1],{cast:false})}}
  if(p.type=='gitarprop'){const KV=(A,d)=>{if(A==null)return d;if(T<=A[0][0])return A[0][1];for(let k=1;k<A.length;k++)if(T<A[k][0]){const f=(T-A[k-1][0])/(A[k][0]-A[k-1][0]);return A[k-1][1]+(A[k][1]-A[k-1][1])*f}return A[A.length-1][1]};
   const HA=KV(p.ha,1),HS=KV(p.hs,6);const GB=R(M.chain(M.T(0,.32,0),M.RX(-(p.lean||.22)),M.S(1.6,1.6,1.6)));const fl=p.flick&&HA<.95?(.75+.25*Math.sin(t*23)):1;const NO={alpha:Math.max(0,HA*fl),cast:false};const gc=p.gc||'#E07A2E';
   if(HA>.01){D(G.sphHi,M.chain(GB,M.S(.21,.24,.075)),gc,NO);D(G.sphHi,M.chain(GB,M.T(0,.2,0),M.S(.16,.15,.07)),gc,NO);D(G.sph,M.chain(GB,M.T(0,.08,.07),M.S(.06,.06,.008)),'#2A1A10',NO);D(G.box,M.chain(GB,M.T(0,-.12,.06),M.S(.13,.03,.02)),'#3A2614',NO);
    D(G.box,M.chain(GB,M.T(0,.28,.035),M.S(.06,.62,.035)),'#7A4B22',NO);D(G.box,M.chain(GB,M.T(0,.88,.035),M.S(.085,.14,.04)),'#3A2614',NO);
    for(let k=0;k<6;k++){const lim=HS-k;if(lim<=0){const brk=Math.min(1,-lim);D(G.box,M.chain(GB,M.T(-.025+k*.01,.62,.078),M.RZ(.4+brk*.5),M.S(.004,.36,.004)),'#F4F4F4',{alpha:HA*.9*(1-brk*.6),cast:false})}else D(G.box,M.chain(GB,M.T(-.025+k*.01,-.12,.078),M.S(.004,1.0,.004)),'#F4F4F4',{alpha:HA*.9,cast:false})}}
   if(p.dust){const[d0,d1]=p.dust;if(T>d0&&T<d1+1.5){for(let k=0;k<40;k++){const q=((T-d0)*.35+k*.025)%1;const an=k*2.399;const Pw=M.chain(GB,M.T(Math.cos(an)*.18,(k%10)*.1-.1,Math.sin(an)*.05));D(G.sph,M.chain(M.T(Pw[12]+Math.cos(an)*q*.4,Pw[13]+q*1.2,Pw[14]+Math.sin(an)*q*.4),M.S(.025,.025,.025)),k%2?'#FFD08A':'#FFFFFF',{em:1,alpha:Math.max(0,(1-q))*Math.min(1,(d1+1.5-T)/1.5),cast:false})}}}}
  if(p.type=='pintu'){const o=p.open?Math.max(0,Math.min(1,(T-p.open[0])/(p.open[1]-p.open[0]))):0;const e=o*o*(3-2*o);b(-.62,0,0,.12,2.3,.18,'#6B4426');b(.62,0,0,.12,2.3,.18,'#6B4426');b(0,2.25,0,1.36,.12,.18,'#6B4426');
   D(G.box,M.chain(R(M.T(-.55,0,0)),M.RY(-e*1.6),M.T(.55,0,0),M.S(1.08,2.2,.06)),p.c||'#A0662E',{});D(G.sphHi,M.chain(R(M.T(-.55,0,0)),M.RY(-e*1.6),M.T(.95,1.05,.06),M.S(.05,.05,.05)),'#F2C94C',NC)}
  if(p.type=='blok')b(0,0,0,p.w||1,p.h||1,p.d||1,p.c||'#EADCC2',{});
  if(p.type=='bangku'){b(0,.38,0,1.6,.08,.45,'#A0662E',{});b(0,.42,-.2,1.6,.4,.06,'#8A5A2B',{});for(const q of [-.7,.7])b(q,0,0,.08,.38,.4,'#5B3A1E',{})}
  if(p.type=='pohon'){D(G.cyl16||G.cyl8,M.chain(R(M.T(0,0,0)),M.S(.14,1.4,.14)),'#7A5230',{});for(const[q,w,y] of [[0,.9,1.8],[.35,.6,1.5],[-.35,.6,1.55]])D(G.sphHi,M.chain(R(M.T(q,y,0)),M.S(w,w*.85,w)),p.c||'#4CAF50',{})}
  if(p.type=='bunga'){for(let k=0;k<(p.n||12);k++){const an=k*2.399,rr=(k%5)*.25+.2;{const fx=Math.cos(an)*rr*(p.w||1),fz=Math.sin(an)*rr*(p.w||1);D(G.box,M.chain(R(M.T(fx,0,fz)),M.S(.015,.14,.015)),'#3E8E41',NC);D(G.sphHi,M.chain(R(M.T(fx,.16,fz)),M.S(.05,.035,.05)),['#FF5FA2','#FFC93C','#B388FF','#FF7043'][k%4],NC)}}}
  if(p.type=='kasur'){b(0,0,0,1.3,.32,2.1,'#7A5230');b(0,.32,0,1.22,.16,2.0,'#F4F1EA');b(0,.48,-.72,.9,.12,.42,'#FFFFFF');b(0,.44,.25,1.26,.1,1.3,p.c||'#5B7FD6')}
  if(p.type=='kamar'){b(0,-.01,0,p.w||6,.02,p.d||6,p.lantai||'#C9A27A');b(0,0,-(p.d||6)/2,p.w||6,3,.1,p.dinding||'#F2E6D0');b(-(p.w||6)/2,0,0,.1,3,p.d||6,p.dinding||'#EADCC2');
   b(.6,1.3,-(p.d||6)/2+.06,1.2,.9,.02,'#BFE6FF',{em:.8,cast:false});b(-1.6,0,-(p.d||6)/2+.35,.9,1.8,.5,'#8A5A2B');}
  if(p.type=='tokodalam'){b(0,-.01,0,p.w||7,.02,p.d||5,'#B98A5A');b(0,0,-(p.d||5)/2,p.w||7,3,.1,'#F6E7CF');b(-(p.w||7)/2,0,0,.1,3,p.d||5,'#EFDCC0');
   for(let k=0;k<3;k++){b(1.6,.5+k*.6,-(p.d||5)/2+.3,2.4,.06,.5,'#8A5A2B');for(let q=0;q<6;q++)D(G.sphHi,M.chain(R(M.T(.7+q*.36,.62+k*.6,-(p.d||5)/2+.3)),M.RY(.4),M.S(.14,.08,.08)),q%2?'#C98A3E':'#D9A25A',NC)}
   D(G.sph,M.chain(R(M.T(0,2.8,0)),M.S(.25,.12,.25)),'#FFE9B0',{em:1,cast:false})}
  if(p.type=='saklar'){b(0,0,0,3,2.6,.1,p.dinding||'#F2E6D0');b(0,.6,.06,.2,.3,.03,'#FFFFFF');const on=(T*1.6)%1<.5;b(0,.66+(on?.0:-.05),.085,.06,.1,.03,'#DDDDDD')}
  if(p.type=='tepung'){for(let k=0;k<7;k++)D(G.sph,M.chain(R(M.T((k%3-1)*.35,.005,(Math.floor(k/3)-1)*.3)),M.S(.45,.01,.38)),'#F7F3EA',NC);
   const n=p.n||9;for(let k=0;k<n;k++){const zz=-.3-k*.3,xx=(k%2?.08:-.08);const col=k<3?'#D9CDB4':'#5A4A38';for(const an of [-.55,0,.55])D(G.sph,M.chain(R(M.T(xx,.015,zz)),M.RY(an),M.T(0,0,-.07),M.S(.012,.005,.07)),col,NC);D(G.sph,M.chain(R(M.T(xx,.015,zz)),M.T(0,0,.05),M.S(.012,.005,.05)),col,NC)}}
  if(p.type=='gerobak'){b(0,.32,0,.7,.32,1.0,'#5D6B7A');b(0,.18,.0,.6,.06,.9,'#4A5563');D(G.sphHi,M.chain(R(M.T(0,.16,.62)),M.RZ(Math.PI/2),M.S(.16,.04,.16)),'#222',NC);
   for(let k=0;k<6;k++)b((k%2-.5)*.28,.64+Math.floor(k/2)*.0,(Math.floor(k/2)-1)*.28,.26,.12,.24,'#B4523A');for(const s of [-1,1])b(s*.25,.45,-.75,.05,.05,.7,'#8A5A2B')}
  if(p.type=='papantulis'){b(0,.8,0,2.6,1.3,.06,'#2F5D46');b(0,.78,0,2.75,.06,.12,'#8A5A2B');D(G.box,M.chain(R(M.T(0,1.05,.04)),M.S(2.2,.8,.0005)),'#FFFFFF',{tex:__bbTex(p.txt||'KOTA SENI','#2F5D46'),em:.6,cast:false})}
  if(p.type=='meja'){for(let r=0;r<(p.rows||2);r++)for(let c=0;c<(p.cols||3);c++)b((c-((p.cols||3)-1)/2)*1.1,0,r*1.0,.8,.45,.5,'#B98A5A')}
  if(p.type=='kursi'){const ry=p.ry||0,C=p.col||'#B5733E',ch=(dx,dy,dz,sx,sy,sz,c)=>D(G.box,M.chain(M.T(X,0,Z),M.RY(ry),M.T(dx,dy,dz),M.S(sx,sy,sz)),c);ch(0,.42,0,.5,.06,.5,C);for(const [lx,lz] of [[-.21,-.21],[.21,-.21],[-.21,.21],[.21,.21]])ch(lx,0,lz,.05,.42,.05,'#8A5530');ch(0,.45,-.23,.5,.55,.05,C);if(p.sign)__bb(X,1.25,Z,p.sign,.55,'#FFD23F')}
  if(p.type=='tiang'){const H=4.6,ilang=(p.ilangT!=null&&T>=p.ilangT)||p.st=='ilang';const ln=(x0,y0,z0,x1,y1,z1,w,c)=>{const dx=x1-x0,dy=y1-y0,dz=z1-z0,L=Math.hypot(dx,dy,dz);D(G.box,M.chain(M.T((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),M.RY(Math.atan2(dx,dz)),M.RX(-Math.atan2(dy,Math.hypot(dx,dz))),M.S(w,w,L)),c,NC)};
   D(G.cyl16||G.cyl8,M.chain(M.T(X,0,Z),M.S(.075,H,.075)),'#6E6A63');b(0,H-.25,0,1.4,.07,.08,'#55504A');
   for(const q of [-.55,0,.55])D(G.sph,M.chain(M.T(X+q,H-.17,Z),M.S(.04,.06,.04)),'#EEEEEE',NC);
   b(0,.62,.08,.3,.4,.06,'#D9D4C8');b(0,.84,.08,.34,.04,.08,'#A9A397');
   if(!ilang){b(0,.64,.115,.18,.18,.015,'#FFFFFF');for(const q of [-1,1])b(q*.035,.68,.125,.018,.05,.008,'#222')}
   else{b(0,.64,.115,.2,.2,.015,'#141414');const sw=Math.sin(t*2.4)*.18;D(G.box,M.chain(R(M.T(.12,.74,.13)),M.RZ(.35+sw),M.T(0,-.12,0),M.S(.09,.24,.008)),'#2B1F3A',NC);D(G.box,M.chain(R(M.T(.16,.7,.135)),M.RZ(-.25+sw),M.T(0,-.08,0),M.S(.055,.17,.008)),'#3D2C55',NC)}
   const mn=p.mn||0;if(mn&&!ilang){for(let k=0;k<mn;k++){const yy=.74+k*.085,dx=Math.sin(k*1.7)*.035,rz=Math.sin(k*2.3)*.06;D(G.box,M.chain(R(M.T(dx,yy,.15)),M.RZ(rz),M.S(.3,.055,.09)),'#F4F4F0');b(dx+.11,yy+.03,.2,.022,.022,.012,'#E53935',{em:.9,cast:false});for(let q=0;q<3;q++){b(dx-.09+q*.07,yy+.03,.2,.035,.012,.035,'#3A3A3A');b(dx-.09+q*.07,yy+.06,.205,.04,.05,.04,['#111','#E8E2D0','#F28C28'][(k+q)%3])}
     const a1=k*2.39,rr2=.55+((k*7)%5)*.12;ln(X+dx+(k%2?.1:-.1),yy,Z+.2,X+Math.sin(a1)*rr2,.02,Z+.25+Math.abs(Math.cos(a1))*rr2,.014,'#222')}
    if(p.spark&&(p.sparkT==null||T>=p.sparkT)){const fr2=v=>Math.abs(Math.sin(v)*43758.5453)%1;const ft=Math.floor(t*18);for(let q=0;q<6;q++){let x0=X+(fr2(q*3.1+ft)-.5)*.3,y0=.7+fr2(q*7.7+ft)*.085*mn,z0=Z+.24;for(let w=0;w<4;w++){const x1=x0+(fr2(q*11+w+ft)-.5)*.22,y1=y0+(fr2(q*5+w*3+ft)-.5)*.2,z1=z0+fr2(q+w*9+ft)*.08;ln(x0,y0,z0,x1,y1,z1,.012,'#E8FBFF');x0=x1;y0=y1;z0=z1}}}
    if(p.spark&&(p.sparkT==null||T>=p.sparkT))for(let q=0;q<16;q++){const f=Math.sin(t*37+q*7.1);if(f<.1)continue;const an=q*.63+t*9,r2=.16+.14*Math.abs(Math.sin(t*23+q));D(G.sph,M.chain(R(M.T(Math.cos(an)*r2,.74+(q%8)*.085*mn/8,.2+Math.sin(an)*r2*.5)),M.S(.045,.045,.045)),q%2?'#FFFFFF':'#FFF07A',{em:1,cast:false})}}
   if(p.lamp&&!(window.__K3&&window.__K3.night&&!p.lampNight)){const on=p.lamp===2?(Math.sin(t*31)>-.3):1;const LY=2.3;b(0,LY+.3,.22,.04,.04,.45,'#55504A');D(G.cone16||G.cone8,M.chain(R(M.T(0,LY,.45)),M.S(.2,.18,.2)),'#2E2B28');D(G.sphHi,M.chain(R(M.T(0,LY-.05,.45)),M.S(.1,.12,.1)),on?'#FFF3B0':'#77736A',{em:on?1:0,cast:false})}
   for(const q of [-.55,.55])ln(X+q,H-.22,Z,X+q,H-1.2,Z-14,.012,'#222')}
  if(p.type=='papanks'){const tilt=(()=>{const tt=p.tt||[0,0];const u=Math.max(0,Math.min(1,(T-tt[0])/Math.max(.01,tt[1]-tt[0])));const e=u*u*(3-2*u);return (p.tilt0||0)*(1-e)})();
   const lt=p.lt?Math.max(0,Math.min(9,Math.floor((T-p.lt[0])/(p.lt[1]-p.lt[0])*9.999))):(p.full?9:0);const RT2=m=>M.chain(M.T(X,0,Z),M.RY(ry),M.RZ(tilt),m);
   for(const q of [-1,1])D(G.box,RT2(M.chain(M.T(q*1.05,0,0),M.S(.12,2.85,.12))),'#6B4423');
   const key='ks'+lt+(p.old?1:0);const C=window.__KST||(window.__KST={});
   if(!C[key]){const cv=signCanvas(1024,320,(x,w,h)=>{x.fillStyle='#B98A55';x.fillRect(0,0,w,h);for(let i=0;i<7;i++){x.fillStyle=i%2?'#A97A47':'#C29360';x.fillRect(0,i*h/7,w,h/7-3)}
     const L='KOTA SENI'.split('');const cols=['#E53935','#FB8C00','#FDD835','#43A047','#00ACC1','#1E88E5','#8E24AA','#D81B60','#F4511E'];x.font='900 190px Bangers, Impact, sans-serif';x.textBaseline='middle';x.textAlign='center';let ci=0;
     const xs=[90,205,320,430,512,600,712,822,920];L.forEach((ch,i)=>{if(ch==' ')return;const on=ci<lt;x.lineWidth=14;x.strokeStyle=on?'#111':'rgba(60,40,20,.5)';x.strokeText(ch,xs[i],h/2+8);x.fillStyle=on?cols[ci]:'rgba(235,225,205,.55)';x.fillText(ch,xs[i],h/2+8);if(!on){x.strokeStyle='rgba(70,45,20,.7)';x.lineWidth=4;for(let k=0;k<3;k++){x.beginPath();x.moveTo(xs[i]-40+k*30,h*.2+k*40);x.lineTo(xs[i]+k*12,h*.5+k*30);x.stroke()}}ci++});
     for(let k=0;k<18;k++){x.fillStyle='rgba(80,50,25,.35)';x.fillRect(Math.random()*w,Math.random()*h,6,30)}});C[key]=texFromCanvas(cv)}
   D(G.box,RT2(M.chain(M.T(0,1.55,0),M.S(2.5,.8,.07))),'#B98A55');D(G.box,RT2(M.chain(M.T(0,1.55,.04),M.S(2.42,.74,.002))),'#FFFFFF',{tex:C[key],em:.35,cast:false});
   if(p.kr&&T>=p.kr[0]&&T<p.kr[1])for(let q=0;q<22;q++){const f=((t*1.7+q*.137)%1);const sx=-1+((q*.618)%1)*2;D(G.box,M.chain(M.T(X+sx*1.0+f*.4*(q%2?1:-1),1.6+f*.6-f*f*1.8,Z+.15+f*.5),M.RX(t*9+q),M.RZ(t*7+q),M.S(.06,.06,.008)),q%3?'#E6D8BC':'#9C7B52',NC)}}
  if(p.type=='tumpuk'){const h=(()=>{if(!p.ht)return p.h||1;const u=Math.max(0,Math.min(1,(T-p.ht[0])/(p.ht[1]-p.ht[0])));return (p.h||1)*(1-u)})();const N=p.n||70;
   for(let q=0;q<N;q++){const a1=q*2.399,r1=.15+((q*.37)%1)*(p.r||.75),hq=((q*.61)%1)*h*(1-r1/1.2);D(G.box,M.chain(M.T(X+Math.cos(a1)*r1,.02+hq,Z+Math.sin(a1)*r1),M.RY(a1*3),M.RX((q%5-2)*.4),M.RZ((q%7-3)*.3),M.S(.24,.012,.16)),'#FFFFFF',NC);if(q%3==0)D(G.box,M.chain(M.T(X+Math.cos(a1)*r1,.03+hq,Z+Math.sin(a1)*r1),M.RY(a1*3),M.RX((q%5-2)*.4),M.RZ((q%7-3)*.3),M.T(0,.008,-.05),M.S(.24,.004,.03)),'#1E88E5',NC)}
   if(p.fall)for(let q=0;q<26;q++){const ph=((T*.55+q*.173)%1);if(p.fallT&&T>p.fallT)continue;const a1=q*1.7;D(G.box,M.chain(M.T(X+Math.cos(a1)*(.3+q%4*.25),3.2-ph*3.0,Z+Math.sin(a1)*(.3+q%3*.2)),M.RY(t*3+q),M.RX(Math.sin(t*4+q)*.8),M.S(.24,.012,.16)),'#FFFFFF',NC)}}
  if(p.type=='kaleng'){const u=p.t0==null?0:Math.max(0,Math.min(1,(T-p.t0)/.35));const x0=p.x,z0=p.z,x1=p.tx??p.x,z1=p.tz??p.z;const xx=x0+(x1-x0)*u,zz=z0+(z1-z0)*u,yy=(p.y0||2.05)+((p.y1||1.25)-(p.y0||2.05))*u*u;const rot=u*3.4;
   D(G.cyl16||G.cyl8,M.chain(M.T(xx,yy,zz),M.RZ(rot),M.T(0,-.11,0),M.S(.13,.22,.13)),'#B0B6BD');D(G.cyl16||G.cyl8,M.chain(M.T(xx,yy,zz),M.RZ(rot),M.T(0,.105,0),M.S(.12,.012,.12)),'#E53935');
   if(u>0&&u<1)for(let q=0;q<8;q++)D(G.sph,M.chain(M.T(xx-Math.sin(rot)*.15*q*.3,yy-.05-q*.06,zz+.03*q),M.S(.05,.05,.05)),['#E53935','#FDD835','#1E88E5'][q%3],NC)}
  if(p.type=='catmuka'&&T>=(p.t0||0)){const cols=['#E53935','#FDD835','#1E88E5','#43A047'];for(let q=0;q<14;q++){const spots=[[-.15,.12],[.13,.15],[-.05,.2],[.17,.02],[-.18,-.02],[.0,.24],[.1,-.1],[-.12,-.12],[.2,.18],[-.2,.18]];if(q>=spots.length)continue;const [sx,sy]=spots[q];const dr=Math.min(1,(T-(p.t0||0))/1.2)*((q%3)*.025);D(G.sphHi,M.chain(M.T(X+sx,(p.hy||.98)+sy-dr*.5,Z+.19),M.S(.035+(q%3)*.01,.03+dr*.6,.012)),cols[q%4],NC)}}
  if(p.type=='router'||p.type=='menara'){const cl=v=>v<0?0:v>1?1:v;let topY=.0;
   if(p.type=='menara'){const H=p.h||4.2;const pr=p.full?1:cl((T-(p.b0||0))/Math.max(.01,(p.b1||1)-(p.b0||0)));const seg=8;const ns=Math.ceil(pr*seg);
    for(let k=0;k<ns;k++){const y0=k/seg*H,y1=(k+1)/seg*H,w0=.55*(1-k/seg*.6),w1=.55*(1-(k+1)/seg*.6);const fr=(k==ns-1&&pr<1)?(pr*seg-(ns-1)):1;
     for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const a=[sx*w0,y0,sz*w0],c=[sx*w1,y0+(y1-y0)*fr,sz*w1];const dx=c[0]-a[0],dy=c[1]-a[1],dz=c[2]-a[2],L=Math.hypot(dx,dy,dz);
      D(G.box,R(M.chain(M.T(a[0],a[1],a[2]),M.RZ(-Math.atan2(dx,dy)),M.RX(Math.atan2(dz,dy)),M.T(0,0,0),M.S(.06,L,.06))),'#9AA3AD',NC)}
     if(fr>=1){for(const [ax,az,bx,bz] of [[-1,-1,1,-1],[-1,1,1,1],[-1,-1,-1,1],[1,-1,1,1]]){const yy=y1-.02;const ww=w1;D(G.box,R(M.chain(M.T((ax+bx)/2*ww,yy,(az+bz)/2*ww),M.RY(ax==bx?Math.PI/2:0),M.S(2*ww,.04,.04))),'#C0392B',NC)}}}
    topY=pr*H;if(pr>=1){b(0,H,0,.5,.05,.5,'#6B7380');topY=H+.05}
    if(pr<1&&p.b0!=null&&T>=p.b0)for(let q=0;q<4;q++){const ph=(t*2+q*.25)%1;D(G.sph,R(M.chain(M.T((q%2?.3:-.3),topY+ph*.3,(q<2?.3:-.3)),M.S(.05,.05,.05))),'#FFD23F',{em:1,alpha:1-ph,cast:false})}}
   const show=p.type=='router'||(p.full||T>=(p.b1||0));
   if(show){const y=p.type=='menara'?topY:(p.y||0);if(p.crate&&y>.05)D(G.box,R(M.chain(M.S(.5,y,.4))),'#A9784A',window.__cineTexF?{tex:window.__cineTexF('wood')}:{});D(G.box,R(M.chain(M.T(0,y,0),M.S(.34,.07,.22))),'#F4F4F4',NC);for(const q of [-.12,0,.12])D(G.box,R(M.chain(M.T(q,y+.07,-.08),M.RZ(q*1.5),M.S(.018,.22,.018))),'#222',NC);
    for(let q=0;q<4;q++){const on=Math.sin(t*9+q*1.7)>0;D(G.sph,R(M.chain(M.T(-.12+q*.06,y+.04,.112),M.S(.014,.014,.006))),on?'#39FF6A':'#164d22',{em:on?1:0,cast:false})}
    const st=p.sig;if(st){const blk=st=='lemah';const rmax=blk?.7:(p.rmax||3);const col=blk?'#FF5A5A':'#5CF2FF';for(let k=0;k<3;k++){const q=((t*.7+k/3)%1);const r=.25+q*rmax;const n=Math.round(14+r*8);for(let j=0;j<n;j++){const an=j/n*Math.PI*2;D(G.sph,R(M.chain(M.T(Math.cos(an)*r,y+.12+Math.sin(an*3+t)*.02,Math.sin(an)*r),M.S(.045,.045,.045))),col,{em:1,alpha:(1-q)*(blk?.9:.8),cast:false})}}}}}
  if(p.type=='hpkecil'){const on=Math.sin(t*6)>-.3;D(G.box,R(M.chain(M.S(.1,.012,.18))),'#15151A',NC);D(G.box,R(M.chain(M.T(0,.013,0),M.S(.085,.002,.16))),on?'#8FE3FF':'#2a4a5a',{em:on?1:.2,cast:false});if(on)D(G.sph,R(M.chain(M.T(0,.05,0),M.S(.35,.05,.35))),'#8FE3FF',{em:1,alpha:.12,cast:false})}
  if(p.type=='kuasjatuh'){D(G.box,R(M.chain(M.T(0,.03,0),M.RZ(Math.PI/2),M.S(.05,.7,.05))),'#8A5A2B',NC);D(G.box,R(M.chain(M.T(.38,.03,0),M.RZ(Math.PI/2),M.S(.09,.14,.07))),'#C9CFD6',NC);D(G.sphHi,R(M.chain(M.T(.5,.04,0),M.S(.1,.06,.08))),p.col||'#E53935',NC)}
  if(p.type=='cctv'){const cl=v=>v<0?0:v>1?1:v;const H=p.h||2.6;const ins=p.ins?cl((T-p.ins[0])/(p.ins[1]-p.ins[0])):1;const WD=window.__cineTexF;
   D(G.cyl16||G.cyl8,R(M.S(.07,H,.07)),'#6B7380',NC);
   const cy=H+(1-ins)*-.9;const ay=(p.aim||0)+(p.swing?Math.sin(t*.8)*.15:0);
   if(ins>0){const C=R(M.chain(M.T(0,cy,0),M.RY(ay),M.RX(.25)));D(G.box,M.chain(C,M.T(0,-.08,0),M.S(.2,.16,.38)),'#F2F2F2',NC);D(G.cyl16||G.cyl8,M.chain(C,M.T(0,0,.19),M.RX(Math.PI/2),M.S(.07,.04,.07)),'#111',NC);D(G.box,M.chain(C,M.T(0,.06,0),M.S(.24,.03,.42)),'#DADADA',NC);
    const on=Math.sin(t*6)>0&&ins>=1;D(G.sph,M.chain(C,M.T(.07,0,.2),M.S(.022,.022,.01)),on?'#FF2B2B':'#5a1515',{em:on?1:0,cast:false})}
   if(p.tangga){D(G.box,R(M.chain(M.T(-.35,0,.3),M.RX(-.25),M.T(-.18,0,0),M.S(.04,2.3,.04))),'#C9A15A',NC);D(G.box,R(M.chain(M.T(-.35,0,.3),M.RX(-.25),M.T(.18,0,0),M.S(.04,2.3,.04))),'#C9A15A',NC);for(let k=1;k<7;k++)D(G.box,R(M.chain(M.T(-.35,0,.3),M.RX(-.25),M.T(0,k*.32,0),M.S(.38,.035,.035))),'#B88F48',NC)}
   if(p.kabel&&ins>.2)D(G.box,R(M.chain(M.T(.08,0,0),M.S(.015,cy-.1,.015))),'#111',NC)}
  if(p.type=='umpan'){const e=p.eat?Math.max(.15,1-Math.max(0,(T-p.eat)/1.2)):1;D(G.cyl16||G.cyl8,R(M.chain(M.S(.32,.04,.32))),'#F4F4F4',NC);D(G.sphHi,R(M.chain(M.T(0,.05,0),M.S(.26*e,.16*e,.16*e))),'#C98A3B',NC);D(G.sphHi,R(M.chain(M.T(0,.12*e,0),M.S(.2*e,.06*e,.12*e))),'#E3AE62',NC);if(p.ting)for(let k=0;k<3;k++){const q=((t*.8+k/3)%1);D(G.sph,R(M.chain(M.T(Math.sin(k*2+t)*.1,.25+q*.5,0),M.S(.03,.03,.03))),'#FFFFFF',{em:.6,alpha:(1-q)*.5,cast:false})}}
  if(p.type=='lahan'){D(G.box,R(M.chain(M.S(3.2,.02,2.4))),'#C9A97A',NC);for(const [q,w] of [[-1.6,0],[1.6,0]])D(G.box,R(M.chain(M.T(q,0,0),M.S(.06,.5,2.4))),'#E9E2D0',NC);for(const q of [-1.2,1.2])D(G.box,R(M.chain(M.T(0,0,q),M.S(3.2,.5,.06))),'#E9E2D0',NC);
   D(G.box,R(M.chain(M.T(-1.2,0,1.2),M.S(.08,1.4,.08))),'#7A5230',NC);D(G.box,R(M.chain(M.T(-1.2,1.15,1.24),M.S(1.3,.55,.04))),'#2B1F14',NC);D(G.box,R(M.chain(M.T(-1.2,1.17,1.265),M.S(1.22,.47,.002))),'#FFFFFF',{tex:__bbTex('LAHAN KOSONG','#FFD23F'),em:.6,cast:false})}
  if(p.type=='ruangband'){const cl=v=>v<0?0:v>1?1:v,ee=q=>q*q*(3-2*q),pr=a=>a?cl((T-a[0])/Math.max(.01,a[1]-a[0])):(p.full?1:0);
   const WD=window.__cineTexF;const wood=WD?{tex:WD('wood')}:{};const BW=3.4,BD=2.8,BH=2.4,hx=BW/2,hz=BD/2;
   const fp=p.full?1:pr(p.bp),wp=p.full?1:ee(pr(p.bd)),rp=p.full?1:ee(pr(p.ba));
   // pondasi
   if(fp>0)b(0,0,0,BW*fp+.2*fp,.08,BD*fp+.2*fp,'#9E9A92');
   const inHit=(p.hit||[]).some(h=>T>=h[0]&&T<h[1]);const lvlNow=(()=>{let L=0;for(const w of (p.waves||[]))if(T>=w[0]&&T<w[1])L=w[2];return L})();
   if(wp>0){const wh=BH*wp,wc='#5B4B8A',ic='#3A3550';
    // dinding belakang (luar ungu, dalam gelap)
    b(0,.08,-hz,BW,wh,.1,wc,wood);b(0,.08,-hz+.06,BW-.2,wh,.02,ic);
    // dinding kiri
    b(-hx,.08,0,.1,wh,BD,wc,wood);b(-hx+.06,.08,0,.02,wh,BD-.2,ic);
    // dinding kanan dengan pintu (z .15..1.05)
    b(hx,.08,-.6,.1,wh,1.6,wc,wood);b(hx,.08,1.25,.1,wh,.3,wc,wood);if(wh>1.95)b(hx,1.95+.08,.6,.1,wh-1.95,.9,wc,wood);b(hx-.06,.08,-.6,.02,wh,1.4,ic);
    // depan kaca
    if(wp>.99){b(0,.08,hz,BW,.12,.1,'#2B2440');b(-hx+.05,.08,hz,.1,BH,.1,'#2B2440');b(hx-.05,.08,hz,.1,BH,.1,'#2B2440');b(0,BH-.04,hz,BW,.12,.1,'#2B2440');
     D(G.box,R(M.chain(M.T(0,.2,hz),M.S(BW-.2,BH-.25,.02))),'#BFE6FF',{alpha:.14,cast:false,em:.2})}
    // pintu + celah bawah
    if(wp>.99){const kr=pr(p.karet);b(hx+.01,.14,.6,.08,1.81,.86,'#8A5A2B',wood);D(G.sph,R(M.chain(M.T(hx+.07,1.0,.3),M.S(.05,.05,.05))),'#E0B84A',NC);
     if(kr>0)b(hx+.06,.08,.6+(.43*(1-kr)),.05,.06,.86*kr,'#151515');
     // ventilasi di dinding belakang (luar)
     const vp=pr(p.vent);b(.9,1.85,-hz-.06,.5,.3,.02,'#222');for(let k=0;k<4;k++)b(.9,1.88+k*.07,-hz-.075,.46,.025,.02,'#AAA');if(vp>0)b(.9,1.83+.34*(1-vp),-hz-.09,.56,.34*vp,.02,'#E9E2D0')}
   }
   if(rp>0){const dy=1.8*(1-rp)*(1-rp);b(0,BH+.08+dy,0,BW+.4,.16,BD+.4,'#3E2F66');for(const sz of [-1,1]){b(0,BH+.08+dy,sz*(BD/2+.2),BW+.44,.18,.04,'#FFD23F');}for(const sx of [-1,1])b(sx*(BW/2+.2),BH+.08+dy,0,.04,.18,BD+.44,'#FFD23F')}
   // isi: busa, karpet, drum
   if(wp>.99){const bu=pr(p.busa);if(bu>0){const N1=18,N2=12;const n1=Math.ceil(bu*(N1+N2));for(let k=0;k<Math.min(n1,N1);k++){const c=k%6,r=Math.floor(k/6);const px=-1.3+c*.52,py=.5+r*.56;const pop=cl((bu*(N1+N2)-k)/1.2);D(G.box,R(M.chain(M.T(px,py,-hz+.08),M.S(.48*pop,.5*pop,.06))),'#2B2B33',NC);for(const [qx,qy] of [[-.12,.12],[.12,.12],[-.12,.36],[.12,.36]])D(G.sph,R(M.chain(M.T(px+qx*pop,py+qy*pop,-hz+.14),M.S(.07*pop,.07*pop,.05))),'#35353F',NC)}
      for(let k=0;k<Math.max(0,n1-N1);k++){const c=k%4,r=Math.floor(k/4);const pz=-.9+c*.55,py=.5+r*.56;const pop=cl((bu*(N1+N2)-N1-k)/1.2);D(G.box,R(M.chain(M.T(-hx+.1,py,pz),M.S(.06,.5*pop,.48*pop))),'#2B2B33',NC);for(const [qz,qy] of [[-.12,.12],[.12,.12],[-.12,.36],[.12,.36]])D(G.sph,R(M.chain(M.T(-hx+.16,py+qy*pop,pz+qz*pop),M.S(.05,.07*pop,.07*pop))),'#35353F',NC)}}
    const kp=pr(p.karpet);if(kp>0){b(-1.3+1.3*kp,.08,-.2,2.6*kp,.035,2.0,'#B23A48');if(kp>.99)b(0,.115,-.2,2.3,.005,1.7,'#C9566A')}
    const ky=kp>.99?.035:0;const dz=-.3;
    // stool (di belakang drum)
    D(G.cyl16||G.cyl8,R(M.chain(M.T(0,.08+ky,dz-.7),M.S(.04,.42,.04))),'#333',NC);D(G.cyl16||G.cyl8,R(M.chain(M.T(0,.5+ky,dz-.7),M.S(.2,.06,.2))),'#222',NC);
    // bass drum, kepala depan ngadep kamera
    const pz=1+(inHit?.04*Math.abs(Math.sin(t*19)):0);D(G.cyl16||G.cyl8,R(M.chain(M.T(0,.42+ky,dz-.2),M.RX(Math.PI/2),M.S(.34*pz,.36,.34*pz))),'#C62828',NC);D(G.cyl16||G.cyl8,R(M.chain(M.T(0,.42+ky,dz+.17),M.RX(Math.PI/2),M.S(.3*pz,.01,.3*pz))),'#F4F1EA',{cast:false,em:.15});
    D(G.box,R(M.chain(M.T(0,.36+ky,dz+.19),M.S(.34,.12,.004))),'#FFFFFF',{tex:__bbTex('KOTA SENI','#E53935'),em:.4,cast:false});
    for(const [dx,dy2,dz2,r,h,c] of [[-.38,.62,-.4,.17,.13,'#F4F1EA'],[.1,.8,-.15,.13,.12,'#C62828'],[.48,.42,-.45,.19,.32,'#C62828']]){D(G.cyl16||G.cyl8,R(M.chain(M.T(dx,ky+.08,dz+dz2),M.S(.015,dy2-.08,.015))),'#888',NC);D(G.cyl16||G.cyl8,R(M.chain(M.T(dx,dy2+ky,dz+dz2),M.S(r,h,r))),c,NC);D(G.cyl16||G.cyl8,R(M.chain(M.T(dx,dy2+h+ky,dz+dz2),M.S(r*.95,.005,r*.95))),'#FFFFFF',NC)}
    for(const [dx,dz2,hy,ph] of [[-.65,-.15,1.05,0],[.7,-.2,1.15,1.7]]){D(G.cyl16||G.cyl8,R(M.chain(M.T(dx,.08+ky,dz+dz2),M.S(.015,hy-.08,.015))),'#888',NC);D(G.cyl16||G.cyl8,R(M.chain(M.T(dx,hy+ky,dz+dz2),M.RZ(.15*Math.sin(t*30+ph)*(inHit?1:0)+.05),M.S(.27,.012,.27))),'#E0B84A',{em:.1})}
    // jadwal di dinding kanan luar
    if(p.jadwal!=null&&T>=p.jadwal){const a=ee(cl((T-p.jadwal)/.35));const C=window.__JDW||(window.__JDW=texFromCanvas(signCanvas(512,384,(x,w,h)=>{x.fillStyle='#2F5D46';x.fillRect(0,0,w,h);x.lineWidth=18;x.strokeStyle='#8A5A2B';x.strokeRect(0,0,w,h);x.textAlign='center';x.fillStyle='#FFD23F';x.font='900 58px Bangers, Impact';x.fillText('JADWAL LATIHAN',w/2,80);x.fillStyle='#F4F1E6';x.font='900 72px Bangers, Impact';x.fillText('16.00 - 20.00',w/2,190);x.fillStyle='#FF8A80';x.font='900 44px Bangers, Impact';x.fillText('LEWAT JAM 20.00 = SENYAP',w/2,300)})));
      D(G.box,R(M.chain(M.T(hx+.07,1.05+(1-a)*.4,-.5),M.RY(Math.PI/2),M.S(1.0*a,.75*a,.03))),'#FFFFFF',{tex:C,em:.5,cast:false})}
    // papan nama
    if(p.nama!=null&&T>=p.nama||p.namaFull){const a=p.namaFull?1:ee(cl((T-p.nama)/.4));D(G.box,R(M.chain(M.T(0,BH+.32,hz+.22),M.S(2.4*a,.5*a,.06))),'#2B1F14',NC);D(G.box,R(M.chain(M.T(0,BH+.35,hz+.26),M.S(2.3*a,.44*a,.002))),'#FFFFFF',{tex:__bbTex('RUANG BAND KOTA SENI','#FFD23F'),em:.6,cast:false})}
    // pita
    if(p.pita){const cut=T>=p.pita;const fall=cut?cl((T-p.pita)/.5):0;for(const sx of [-1,1]){b(sx*1.1,0,hz+.6,.06,.95,.06,'#E0B84A');D(G.box,R(M.chain(M.T(sx*1.1,.85,hz+.6),M.RZ(sx*fall*1.3),M.T(-sx*.55,0,0),M.S(1.1,.08,.02))),'#E53935',NC)}if(!cut)D(G.sph,R(M.chain(M.T(0,.85,hz+.62),M.S(.16,.12,.06))),'#C62828',NC)}
    // lampu malam
    if(window.__K3&&window.__K3.night)D(G.sph,R(M.chain(M.T(0,BH-.2,0),M.S(.18,.08,.18))),'#FFF3C4',{em:1,cast:false});
   }
   // gelombang suara
   if(lvlNow>0){const col=lvlNow>.7?'#FF3B30':lvlNow>.35?'#FFCC00':'#34C759';for(let k=0;k<3;k++){const q=((t*.8+k/3)%1);const r=1.9+q*(1.5+5*lvlNow);const n=Math.round(14+r*6);for(let j=0;j<n;j++){const an=j/n*Math.PI*2;D(G.sph,R(M.chain(M.T(Math.cos(an)*r,1.3+Math.sin(an*3+t*4)*.05,Math.sin(an)*r),M.S(.11,.11,.11))),col,{alpha:(1-q)*.9,em:1,cast:false})}}}
   // x-ray: suara bocor kayak air
   if(p.xray&&T>=p.xray[0]&&T<p.xray[1]){const kr=pr(p.karet),vp=pr(p.vent);for(let k=0;k<14;k++){const q=((t*.7+k/14)%1);
     if(kr<.95){D(G.sph,R(M.chain(M.T(hx+.1+q*1.6,.05+Math.sin(q*3)*.02,.25+((k*.37)%1)*.7),M.S(.09*(1-q*.5),.04,.09*(1-q*.5)))),'#3FA7FF',{alpha:.75*(1-q)*(1-kr),em:.7,cast:false})}
     if(vp<.95){D(G.sph,R(M.chain(M.T(.75+((k*.53)%1)*.3,1.95-q*q*1.8,-hz-.12-q*.9),M.S(.08,.08*(1-q*.4),.08))),'#3FA7FF',{alpha:.75*(1-q)*(1-vp),em:.7,cast:false})}}}
  }
  if(p.type=='posjaga'){const cl=v=>v<0?0:v>1?1:v,ee=q=>q*q*(3-2*q),pr=a=>a?cl((T-a[0])/Math.max(.01,a[1]-a[0])):(p.full?1:0);
   const g=p.full?1:pr(p.gali),tp=ee(pr(p.tiang)),at=ee(pr(p.atap)),mu=pr(p.mural);const WD=window.__cineTexF;const wood=WD?{tex:WD('wood')}:{};
   const CN=[[-.85,.6],[.85,.6],[-.85,-.6],[.85,-.6]];const digA=p.gali&&!p.full&&T>=p.gali[0]&&T<p.gali[1];
   CN.forEach(([cx,cz],k)=>{const gg=g;D(G.cyl16||G.cyl8,R(M.chain(M.T(cx,.004,cz),M.S(.2+.06*gg,.004,.2+.06*gg))),'#2A1D12',NC);
    const sx=cx<0?-1:1;const pile=gg*(1-.55*tp);if(pile>.01){D(G.sphHi,R(M.chain(M.T(cx+sx*.42,0,cz+.05),M.S(.3*pile+.05,.26*pile,.26*pile+.04))),'#7A5A3A',NC);D(G.sphHi,R(M.chain(M.T(cx+sx*.3,0,cz-.12),M.S(.18*pile,.15*pile,.16*pile))),'#8C6A45',NC)}
    if(digA&&k<2)for(let q=0;q<7;q++){const ph=((t*1.9+q*.143+k*.37)%1);const an=q*.9;D(G.sph,R(M.chain(M.T(cx+sx*(.05+ph*.45),.05+Math.sin(ph*Math.PI)*.55,cz+Math.cos(an)*.12),M.S(.05,.04,.05))),q%2?'#7A5A3A':'#5E442A',NC)}
    if(p.tiang||p.full){const ang=(1-tp)*Math.PI/2*sx;{D(G.box,R(M.chain(M.T(cx,.02,cz),M.RZ(ang),M.S(.11,2.0,.11))),'#8A5A2B',wood)}}});
   if(tp>.99){b(0,.42,-.38,1.5,.06,.32,'#A9784A',wood);for(const q of [-.65,.65])b(q,0,-.38,.06,.42,.06,'#7A5230');
    D(G.box,R(M.chain(M.T(0,.1,-.6),M.S(1.7,1.3,.05))),'#E9DBC0',NC);
    if(mu>0){const st=Math.min(12,Math.ceil(mu*12));const C=window.__MUR||(window.__MUR={});if(!C[st]){const cv=signCanvas(512,384,(x,w,h)=>{x.fillStyle='#E9DBC0';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(0,0,w*st/12,h);x.clip();
      const cols=['#E53935','#FB8C00','#FDD835','#43A047','#1E88E5','#8E24AA'];for(let k=0;k<18;k++){x.fillStyle=cols[k%6];x.save();x.translate(w/2,h*.43);x.rotate(k/18*Math.PI*2);x.fillRect(70,-9,150,18);x.restore()}
      x.fillStyle='#FFFFFF';x.lineWidth=12;x.strokeStyle='#111';x.beginPath();x.moveTo(w/2-150,h*.43);x.quadraticCurveTo(w/2,h*.43-120,w/2+150,h*.43);x.quadraticCurveTo(w/2,h*.43+120,w/2-150,h*.43);x.fill();x.stroke();
      const gr=x.createRadialGradient(w/2,h*.43,10,w/2,h*.43,58);gr.addColorStop(0,'#1E88E5');gr.addColorStop(.6,'#43A047');gr.addColorStop(1,'#FDD835');x.fillStyle=gr;x.beginPath();x.arc(w/2,h*.43,58,0,7);x.fill();x.stroke();x.fillStyle='#111';x.beginPath();x.arc(w/2,h*.43,26,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(w/2+14,h*.43-16,10,0,7);x.fill();
      x.font='900 64px Bangers, Impact, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=10;x.strokeStyle='#111';x.strokeText('KOTA SENI AMAN',w/2,h-46);x.fillStyle='#E53935';x.fillText('KOTA SENI AMAN',w/2,h-46);x.restore();
      if(st<12){x.fillStyle='#E53935';const ex=w*st/12;for(let k=0;k<5;k++)x.fillRect(ex-6,40+k*70,10,20+k%3*25)}});C[st]=texFromCanvas(cv)}
     D(G.box,R(M.chain(M.T(0,.78,-.57),M.S(1.6,1.2,.002))),'#FFFFFF',{tex:C[st],em:.4,cast:false})}}
   if(at>0){const dy=1.6*(1-at)*(1-at);for(const sd of [-1,1])D(G.box,R(M.chain(M.T(0,2.18+dy,sd*.42),M.RX(sd*.5),M.S(2.3,.06,1.0))),'#B8473C',WD?{tex:WD('tile')}:{});b(0,2.4+dy,0,2.35,.08,.08,'#7A2E26');
    if(at>.99){D(G.box,R(M.chain(M.T(0,1.6,.66),M.S(1.0,.26,.03))),'#2B1F14',NC);D(G.box,R(M.chain(M.T(0,1.62,.68),M.S(.95,.22,.002))),'#FFFFFF',{tex:__bbTex('POS JAGA','#FFD23F'),em:.6,cast:false})}}
   if(p.kent&&tp>.99){const sw=p.ks&&T>=p.ks[0]&&T<p.ks[1]?Math.sin(t*22)*.35:0;const Km=R(M.chain(M.T(.85,1.7,.7),M.RZ(sw)));D(G.box,M.chain(Km,M.T(0,-.08,0),M.S(.01,.16,.01)),'#222',NC);D(G.cyl16||G.cyl8,M.chain(Km,M.T(0,-.42,0),M.S(.09,.38,.09)),'#C8A15A',NC);D(G.box,M.chain(Km,M.T(0,-.25,.09),M.S(.02,.2,.01)),'#3A2614',NC)}}
  if(p.type=='ember'){D(G.cyl16,M.chain(M.T(X,0,Z),M.S(.34,.32,.34)),p.col||'#3FA7E0');D(G.cyl16,M.chain(M.T(X,.31,Z),M.S(.36,.02,.36)),'#2A7FB0')}
  if(p.type=='bukit'){D(G.sphHi,M.chain(M.T(X,-p.h*.15+(p.dy||0),Z),M.S(p.r,p.h,p.r)),'#6E9A4E',{cast:false});if(p.jalan)for(let k=0;k<9;k++){const a=k/9*1.2;D(G.box,M.chain(M.T(X+Math.sin(p.jalan+a*.0)*(p.r*(.95-k*.1)),(p.dy||0)+p.h*.85-p.h*Math.max(0,(.95-k*.1))**2*.9-.02,Z+Math.cos(p.jalan)*(p.r*(.95-k*.1))),M.RY(p.jalan),M.S(1.2,.05,1.1)),'#B8946A',{cast:false})}}
 }}

// siluet burung hantu kecil (pencuri misterius) — hitam, tanpa muka
function __owlSil(p,T,t){let x=p.x,z=p.z;if(p.to){const u=Math.min(1,Math.max(0,(T-(p.tw||0))/(p.dw||1)));x=p.x+(p.to[0]-p.x)*u;z=p.z+(p.to[1]-p.z)*u}
 if(p.vil||(p.jubah&&p.rev!=null&&T>=p.rev)){const sc=p.sc||.45,NC={cast:false};const mv=!!p.to&&T<(p.tw||0)+(p.dw||1)&&T>(p.tw||0);const hop=mv?Math.abs(Math.sin(t*12))*.06:0;const br=Math.sin(t*2.2)*.02;
  const R=m=>M.chain(M.T(x,hop,z),M.RY(p.yaw||0),M.RX(p.sad?.12:0),M.S(sc,sc,sc),m);const B='#7E4BE0',BD='#5A2FB8',BT='#3B2A6B';
  for(const s2 of [-1,1])D(G.sph,R(M.chain(M.T(s2*.32,.1,.12),M.S(.24,.13,.32))),BD,NC);
  D(G.sphHi,R(M.chain(M.T(0,.95+br,0),M.S(.82,.98+br,.78))),B,NC);D(G.sphHi,R(M.chain(M.T(0,.8,.32),M.S(.5,.55,.5))),'#A47BF2',NC);
  D(G.sphHi,R(M.chain(M.T(.05,1.86,0),M.RZ(-.18),M.S(.62,.16,.58))),BT,NC);D(G.sph,R(M.chain(M.T(.08,2.02,0),M.S(.07,.08,.07))),BT,NC);
  const bl=(Math.sin(t*2.3)>.96)?.15:1;for(const s2 of [-1,1]){D(G.sph,R(M.chain(M.T(s2*.2,1.25,.64),M.S(.15,.17*bl,.08))),'#FFFFFF',NC);D(G.sph,R(M.chain(M.T(s2*.2,1.22+(p.sad?-.04:0),.71),M.S(.07,.08*bl,.04))),'#141018',NC);
   D(G.box,R(M.chain(M.T(s2*.2,1.46,.66),M.RZ(s2*(p.sad?-.35:.15)),M.S(.16,.035,.03))),BT,NC)}
  const md=p.mouth||(p.sad?'sedih':'senyum');
  if(md=='kaget'){D(G.sph,R(M.chain(M.T(0,1.0,.74),M.S(.14,.17,.06))),'#2A1638',NC);D(G.sph,R(M.chain(M.T(0,.94,.77),M.S(.08,.05,.03))),'#E0607A',NC)}
  else{const sg=md=='sedih'?-1:1;for(let k=0;k<7;k++){const u=(k-3)/3;D(G.sph,R(M.chain(M.T(u*.2,1.05+sg*(-.07*(1-u*u)),.86-Math.abs(u)*.06),M.S(.045,.04,.03))),'#2A1638',NC)}}
  D(G.box,R(M.chain(M.T(0,.62,.9),M.RZ(-.7),M.T(-.6,-.1,0),M.S(1.2,.2,.03))),'#C62828',NC);D(G.box,R(M.chain(M.T(0,.62,.92),M.RZ(-.7),M.T(-.32,-.08,0),M.S(.64,.16,.002))),'#FFFFFF',{tex:__bbTex('WALI KOTA','#FFD23F'),em:.5,cast:false});
  for(const s2 of [-1,1])D(G.sph,R(M.chain(M.T(s2*.8,.95,.05),M.RZ(s2*(mv?.9+Math.sin(t*12)*.3:.35)),M.T(0,-.28,0),M.S(.15,.3,.15))),B,NC);
  if(p.kuas){D(G.box,R(M.chain(M.T(.86,.7,.25),M.RZ(-.5),M.S(.05,.6,.05))),'#8A5A2B',NC);D(G.box,R(M.chain(M.T(1.08,1.12,.25),M.RZ(-.5),M.S(.1,.16,.08))),'#C9CFD6',NC);D(G.sphHi,R(M.chain(M.T(1.18,1.3,.25),M.S(.09,.1,.08))),'#E53935',NC)}
  if(p.roti)D(G.sphHi,R(M.chain(M.T(-.6,1.0,.5),M.RY(.4),M.S(.3,.18,.18))),'#C98A3B',NC);
  return}
 if(p.jubah){const sc=p.sc||.5,NC={cast:false},mv=!!p.to&&T<(p.tw||0)+(p.dw||1)&&T>(p.tw||0);const hop=mv?Math.abs(Math.sin(t*13))*.07:0;const R=m=>M.chain(M.T(x,hop,z),M.RY(p.yaw||0),M.RX(mv?.18:0),M.S(sc,sc,sc),m);const C1='#21173A';
  D(G.cone16||G.cone8,R(M.S(.66,1.6,.66)),C1,NC);D(G.sphHi,R(M.chain(M.T(0,1.62,0),M.S(.46,.48,.46))),C1,NC);D(G.sphHi,R(M.chain(M.T(0,1.56,.17),M.S(.33,.33,.31))),'#04020A',NC);
  const bl=(Math.sin(t*2.7+1)>.97)?.12:1;for(const q of [-1,1])D(G.sph,R(M.chain(M.T(q*.12,1.6,.45),M.S(.07,.07*bl,.03))),'#FFE45A',{em:1,cast:false});
  if(p.colok){D(G.box,R(M.chain(M.T(.48,.9,.22),M.S(.28,.28,.07))),'#FFFFFF',NC);for(const q of [-1,1])D(G.box,R(M.chain(M.T(.48+q*.05,.95,.26),M.S(.03,.07,.01))),'#222',NC)}
  return}
 // siluet Vilindo (bentuk sama dengan mascot() di engine.js): badan bulat satu, baret pipih + tonjolan, kaki, tangan kecil
 const sc=p.sc||.4,c=p.col||'#0B0B10',NC={cast:false};const mv=!!p.to;const hop=mv?Math.abs(Math.sin(t*12))*.06:0;const sq=mv?Math.abs(Math.sin(t*12))*.12:0;const sY=1-sq*.25,sX=1+sq*.18;
 const R=m=>M.chain(M.T(x,hop,z),M.RY(p.yaw||0),M.S(sc,sc,sc),m);
 for(const s of [-1,1])D(G.sph,R(M.chain(M.T(s*.32,.1,.12),M.S(.24,.13,.32))),c,NC);
 D(G.sphHi,R(M.chain(M.T(0,.95*sY,0),M.S(.82*sX,.98*sY,.78*sX))),c,NC);
 D(G.sphHi,R(M.chain(M.T(.05,1.86*sY,0),M.RZ(-.18),M.S(.62,.16,.58))),c,NC);D(G.sph,R(M.chain(M.T(.08,2.02*sY,0),M.S(.07,.08,.07))),c,NC);
 for(const s of [-1,1])D(G.sph,R(M.chain(M.T(s*.8,.95*sY,.05),M.RZ(s*(mv?.9+Math.sin(t*12)*.3:.35)),M.T(0,-.28,0),M.S(.15,.3,.15))),c,NC);
 if(p.roti)D(G.sphHi,R(M.chain(M.T(.55,1.0,.55),M.RY(.4),M.S(.3,.18,.18))),'#2A1C10',NC)}
