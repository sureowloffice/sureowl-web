const {chromium}=require('playwright');const fs=require('fs');
exports.boot=async(dsf=2.5)=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:432,height:768},deviceScaleFactor:dsf,isMobile:true,hasTouch:true});p.setDefaultTimeout(30000);
await p.addInitScript(()=>{const rn=performance.now.bind(performance);let vt=rn();performance.now=()=>vt;const dn=Date.now.bind(Date);let cbs=[];window.requestAnimationFrame=cb=>{cbs.push(cb);return cbs.length};
 const RDN=Date.now.bind(Date);window.__doff=0;Date.now=()=>RDN()+window.__doff;window.__step=ms=>{vt+=ms;const c=cbs;cbs=[];for(const f of c){try{f(vt)}catch(e){console.error(e)}}};window.__pump=setInterval(()=>window.__step(16.7),17);window.__stop=()=>clearInterval(window.__pump);window.__go=()=>{clearInterval(window.__pump);window.__pump=setInterval(()=>window.__step(16.7),17)}});
const W=ms=>p.waitForTimeout(ms);const E=s=>p.evaluate(s).catch(e=>console.log('EV',e.message.slice(0,140)));
await p.goto('http://localhost:8811/main/',{waitUntil:'load'});await W(2500);await p.click('#gTamu');await W(1500);
for(let i=0;i<10;i++){if(await p.$('#bAva:visible'))break;await p.mouse.click(216,600);await W(700)}
await p.click('#bAva').catch(()=>{});await W(1500);
const clean=async()=>{for(let i=0;i<14;i++){const r=await p.evaluate(`(()=>{const G=__G;let a=0;if(G.UI.dlg){G.dlgNext();a=1}const pn=document.getElementById('panel');if(pn&&!pn.classList.contains('hide')){const d=[...document.querySelectorAll('#panel button')].find(b=>b.innerText.trim()==='12');if(d){d.click();document.getElementById('bBd')&&document.getElementById('bBd').click()}else{const x=document.getElementById('pX');x&&x.click()}a=1}return a})()`).catch(()=>0);if(!r)break;await W(250)}};
await clean();await W(500);await clean();
return {b,p,W,E,clean}};
exports.rec=async(p,E,out,name,N,plan)=>{fs.mkdirSync(out,{recursive:true});await E('__stop()');for(let f=0;f<N;f++){if(plan&&plan[f])await plan[f]();if(plan&&plan.each)await plan.each(f);await E('__step(1000/(window.__fps||30))');await p.screenshot({path:`${out}/${name}_${String(f).padStart(4,'0')}.jpg`,type:'jpeg',quality:90})}await E('__go()');console.log(name,N)};
