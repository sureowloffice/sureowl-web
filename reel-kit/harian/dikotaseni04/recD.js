const G=require('./glib'),SC=require('./scn');const OUT='/home/claude/ks5/seg';
(async()=>{const {b,p,W,E,clean}=await G.boot(2.5);await E(`__G.keKota()`);await W(1500);await clean();await E(SC.SETUP);await E(`__hideUI()`);
 const R=(name,sec,setup,each)=>G.rec(p,E,OUT,name,Math.round(sec*24),{0:async()=>{await E(setup)},each:async f=>{if(each)await E(`(()=>{const u=${f}/${Math.round(sec*24)-1},t=${f}/24;${each}})()`)}});
 await E(`window.__fps=24;window.__doff=Date.parse('2026-12-05T12:35:00Z')-Date.now();__G.S.min=930;__G.P.x=20;__G.P.z=40;`);
 await E(`__crowd(70,31,45,3,11,{ges:['tari','tepuk','tari','angkat'],face:-Math.PI/2})`);await W(1200);
 // S10 tampil bareng di panggung
 await E(`__G.OTH.delete('perf');__actor('raka',{x:43.6,z:8.6,tx:43.6,tz:8.6,yaw:-Math.PI/2,col:'#5C6B7A',opt:{hold:'gitar',gc:'#8F8B85',ges:'gitar',ex:'semangat',ha:.7}});__actor('nadia',{x:43.6,z:9.9,tx:43.6,tz:9.9,yaw:-Math.PI/2,col:'#FF9800',opt:{hold:'mic',ges:'mic',ex:'semangat',ha:.7}})`);await W(500);
 await R('s10-tampil',5.4,`__cam(43.4,9.2,6.5,.14,-1.35)`,`const c=__G.cam;c.dist=6.5-2.2*u;const k=Math.min(1,u*2.2);const r=__G.OTH.get('raka'),n=__G.OTH.get('nadia');const g=Math.round(143+(224-143)*k),gg=Math.round(139+(122-139)*k),bb=Math.round(133+(46-133)*k);r.__opt.gc='#'+[g,gg,bb].map(v=>v.toString(16).padStart(2,'0')).join('');r.__opt.ha=.7+.3*k;n.__opt.ha=.7+.3*k`);
 // S11 crowd cheer
 await E(`__crowd(80,30,42,3,14,{ges:['tepuk','angkat','tari'],face:Math.PI/2})`);await W(800);
 await R('s11-sorak',2.8,`__cam(38,9,9,.25,1.3)`,`const c=__G.cam;c.dist=9-1.5*u;c.yaw=1.3-.2*u`);
 // stills: game UI asli
 await E(`__clr();for(const i of ['ctl','hud','topBar'])try{document.getElementById(i).style.display=''}catch(e){};document.body.classList.remove('ovr')`);
 await E(`__G.pilihSeniP()`);await W(1500);await p.screenshot({path:'/home/claude/ks5/raw/ui_seni.png'});
 await E(`document.getElementById('pX')&&document.getElementById('pX').click();__G.S.seni='musik';__G.S.alat={lv:2,n:9,last:__G.S.day-6};__G.S.min=300`);await W(800);
 await E(`__G.panelStudio()`);await W(1500);await p.screenshot({path:'/home/claude/ks5/raw/ui_studio.png'});
 await b.close()})();
