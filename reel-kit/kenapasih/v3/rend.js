const {chromium}=require('/opt/npm-tools/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--disable-web-security']});const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/k.html');await p.waitForFunction(()=>window.__ready);await p.evaluate(()=>document.fonts.load('80px Bangers'));await p.evaluate(()=>document.fonts.load('900 70px Inter'));
const list=process.argv[2]?process.argv[2].split(',').map(Number):null;const TOT=JSON.parse(fs.readFileSync(__dirname+'/tl.json')).TOT;const N=Math.round(TOT*30);
fs.mkdirSync(__dirname+'/fr',{recursive:true});const fr=list?list.map(t=>Math.round(t*30)):[...Array(N).keys()];
for(const f of fr){const d=await p.evaluate(f=>{window.draw(f/30);return document.getElementById('c').toDataURL('image/jpeg',.9)},f);fs.writeFileSync(__dirname+'/fr/'+(list?'p_':'')+String(f+1).padStart(5,'0')+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
await b.close()})();
