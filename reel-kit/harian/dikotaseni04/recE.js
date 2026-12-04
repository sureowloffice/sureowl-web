const G=require('./glib'),SC=require('./scn');const OUT='/home/claude/ks5/seg';
(async()=>{const {b,p,W,E,clean}=await G.boot(2.5);await E(`__G.keKota()`);await W(1500);await clean();await E(SC.SETUP);await E(`__hideUI();window.__fps=24;__G.P.x=20;__G.P.z=40;`);
 const R=(name,sec,setup,each)=>G.rec(p,E,OUT,name,Math.round(sec*24),{0:async()=>{await E(setup)},each:async f=>{if(each)await E(`(()=>{const u=${f}/${Math.round(sec*24)-1},t=${f}/24;${each}})()`)}});
 const DUST=`const mix=(a,b,k)=>'#'+[0,1,2].map(i=>Math.round(parseInt(a.substr(1+i*2,2),16)*(1-k)+parseInt(b.substr(1+i*2,2),16)*k).toString(16).padStart(2,'0')).join('');`;
 // ---- DAY
 await E(`__G.S.min=600;__clr();__crowd(40,30,46,-1,4,{walk:.4})`);await W(1000);
 await E(`['gitar','kuas','kamera','mic'].forEach((h,i)=>__actor('a'+i,{x:42.6,z:5.9+i*1.05,yaw:-1.35,col:__C[i*2],opt:{hold:h,ex:'senyum',ges:{gitar:'gitar',kuas:'kasih',kamera:'kamera',mic:'mic'}[h]}}))`);await W(800);
 await R('s3-alat',2.6,`__cam(42.6,7.5,4.6,.2,-1.25)`,`const c=__G.cam;c.dist=4.6-1*u;c.yaw=-1.25+.2*u`);
 await E(`__clr();__crowd(35,30,46,-1,4,{walk:.4});__actor('rule',{x:42.4,z:7.2,yaw:-1.3,col:'#1E88E5',opt:{hold:'gitar',ex:'senyum',ges:'gitar',gc:'#E07A2E',ha:1}})`);await W(1000);
 await R('s4-aturan',7.0,`__cam(42.4,7.2,3.1,.2,-1.3)`,`${DUST}const r=__G.OTH.get('rule');const d=Math.min(7,1+Math.floor(u*7.6));const g=Math.min(1,(d-1)/5);r.__opt.gc=mix('#E07A2E','#96928C',g);r.__opt.ges=d<3?'gitar':'diam';r.__opt.ex=d<3?'senyum':d<6?'sedih':'kaget';r.__opt.ha=d>=7?Math.max(0,1-(u*7.6-6)*2):1;const c=__G.cam;c.dist=3.1-.5*u`);
 // ---- NIGHT
 await E(`__clr();__G.S.min=930;__crowd(30,30,46,-1,4,{walk:.6});__actor('raka',{x:42.4,z:5.9,tx:42.4,tz:5.9,yaw:0,col:'#5C6B7A',opt:{hold:'gitar',gc:'#8F8B85',ex:'lemas',ges:'diam'}})`);await W(800);
 await R('s5-raka',3.4,`__cam(42.4,7.2,4.2,.24,-1.35)`,`const r=__G.OTH.get('raka');r.z=5.9+3.4*u;r.tz=r.z+.15;r.x=r.tx=42.4;r.yaw=r.ty=0;r.mv=true;__G.setIntro({x:42.4,z:r.z,k:60})`);
 await E(`__actor('raka',{x:42.4,z:7.2,tx:42.4,tz:7.2,mv:false,yaw:-1.3,opt:{hold:'gitar',gc:'#8F8B85',ex:'sedih',ges:'diam',ha:.7}})`);await W(600);
 await R('s6a-sedih',3.2,`__cam(42.4,7.2,3.0,.2,-1.3)`,`const c=__G.cam;c.dist=3.0-.6*u;__G.OTH.get('raka').__opt.ha=.62+.12*Math.sin(t*9)`);
 await R('s6b-besok',3.6,`__cam(42.4,7.2,2.3,.05,-.75)`,`const c=__G.cam;c.dist=2.3-.4*u;c.yaw=-.75-.3*u;const r=__G.OTH.get('raka');r.__opt.ges=u>.4?'dagu':'diam';r.__opt.ha=Math.max(.35,.7-.35*u)`);
 // ---- FESTIVAL
 await E(`window.__doff=Date.parse('2026-12-05T12:35:00Z')-Date.now();__crowd(55,33.5,39.5,5,11,{ges:['tari','tepuk','angkat']})`);await W(1200);
 await E(`__actor('raka',{x:42.4,z:7.2,yaw:-1.0,opt:{hold:'gitar',gc:'#8F8B85',ex:'sedih',ges:'diam',ha:.5}})`);
 await R('s8-pinggir',2.7,`__cam(42.4,7.2,3.4,.2,-1.0)`,`const c=__G.cam;c.dist=3.4-.5*u`);
 await E(`__crowd(45,33.5,38.3,5,11,{ges:['tari','tepuk','angkat']});__actor('raka',{x:42.4,z:7.0,yaw:-1.2});__actor('nadia',{x:42.6,z:8.3,yaw:-1.2,col:'#FF9800',opt:{hold:'mic',ex:'sedih',ges:'diam',ha:.5}})`);await W(800);
 await R('s9-nadia',5.4,`__cam(42.5,7.65,3.6,.18,-1.3)`,`const r=__G.OTH.get('raka'),n=__G.OTH.get('nadia');if(u>.35){r.yaw=r.ty=0;n.yaw=n.ty=Math.PI}if(u>.6){r.__opt.ex='senyum';n.__opt.ex='senyum'}const c=__G.cam;c.dist=3.6-.9*u`);
 await E(`__crowd(55,33.5,38.6,5,11,{ges:['tepuk','angkat','tari'],face:Math.PI/2});__actor('raka',{x:42.4,z:7.0,yaw:-1.35,opt:{hold:'gitar',gc:'#8F8B85',ges:'gitar',ex:'semangat',ha:.6}});__actor('nadia',{x:42.6,z:8.3,yaw:-1.35,opt:{hold:'mic',ges:'mic',ex:'semangat',ha:.6}})`);await W(800);
 await R('s10-tampil',4.6,`__cam(42.5,7.65,5.6,.3,-1.3)`,`${DUST}const c=__G.cam;c.dist=5.6-2.0*u;const k=Math.min(1,u*2);const r=__G.OTH.get('raka'),n=__G.OTH.get('nadia');r.__opt.gc=mix('#96928C','#E07A2E',k);r.__opt.ha=.6+.4*k;n.__opt.ha=.6+.4*k`);
 await b.close()})();
