// helper code injected into page
exports.SETUP=`
window.__C=['#E53935','#1E88E5','#18C77A','#FF9800','#7E4BE0','#FF5FA2','#00ACC1','#FDD835','#8D6E63','#26A69A'];
window.__H=['gitar','kuas','kamera','mic','stik','biola','selendang'];
window.__crowd=(n,x0,x1,z0,z1,o)=>{o=o||{};const O=__G.OTH;for(const k of [...O.keys()])if(k.startsWith('c'))O.delete(k);
 for(let k=0;k<n;k++){const x=x0+Math.random()*(x1-x0),z=z0+Math.random()*(z1-z0);const walk=o.walk&&Math.random()<o.walk;
  const tx=walk?x+(Math.random()-.5)*8:x,tz=walk?z+(Math.random()-.5)*8:z;
  O.set('c'+k,{u:'c'+k,x,z,yaw:o.face!=null?o.face+(Math.random()-.5)*.6:Math.random()*6,ph:Math.random()*6,tx,tz,ty:o.face!=null?o.face:Math.random()*6,col:__C[k%10],
   __opt:{hold:o.nohold?null:__H[k%7],ex:o.ex||'senyum',ges:o.ges?(Array.isArray(o.ges)?o.ges[k%o.ges.length]:o.ges):'diam',ga:Math.random()*3}})}};
window.__actor=(id,p)=>{const O=__G.OTH;let r=O.get(id);if(!r){r={u:id,ph:0};O.set(id,r)}Object.assign(r,p);if(p.x!=null&&p.tx==null){r.tx=p.x;r.tz=p.z}if(p.yaw!=null)r.ty=p.yaw;r.__opt=Object.assign({},r.__opt||{},p.opt||{});return r};
window.__clr=()=>{const O=__G.OTH;for(const k of [...O.keys()])O.delete(k)};
window.__cam=(x,z,dist,pitch,yaw)=>{__G.setIntro({x,z,k:60});const c=__G.cam;c.dist=dist;c.pitch=pitch;c.yaw=yaw};
window.__hideUI=()=>{for(const i of ['ctl','tags','hud','miniMap','tutCard','babCard','chatBox','topBar','hotbar','toast'])try{const e=document.getElementById(i);if(e)e.style.display='none'}catch(e){};document.body.classList.add('ovr')};
`;
