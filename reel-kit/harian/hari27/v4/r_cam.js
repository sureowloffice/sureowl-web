
// ===== kamera virtual 2D: zoom in/out, snap zoom, geser, handheld =====
function __cam(t,S){const C=(window.P.CAM)||{};let nm=null;for(const n in S)if(t>=S[n][0]&&t<S[n][1])nm=n;const r={z:1,fx:.5,fy:.5,sx:0,sy:0,rot:0};if(!nm||!C[nm])return r;const a=S[nm][0],b=S[nm][1],u=Math.max(0,Math.min(1,(t-a)/(b-a))),e=u*u*(3-2*u);
 for(const op of C[nm]){const k=op[0];
  if(k==='in')r.z*=1+(op[1]||.12)*e;
  if(k==='out')r.z*=1+(op[1]||.14)*(1-e);
  if(k==='snap'){const t0=a+op[1],d=t-t0;if(d>0){const q=Math.min(1,d/.14),qq=1-Math.pow(1-q,3);r.z*=1+(op[2]-1)*qq;r.fx+=((op[3]??.5)-.5)*qq;r.fy+=((op[4]??.5)-.5)*qq}}
  if(k==='pan'){r.sx+=(op[1]||80)*(e-.5)*2;r.z*=1.08}
  if(k==='tilt'){r.sy+=(op[1]||80)*(e-.5)*2;r.z*=1.08}
  if(k==='hand'){const m=op[1]||1;r.sx+=(Math.sin(t*1.7)*7+Math.sin(t*3.1)*4)*m;r.sy+=(Math.cos(t*1.3)*6+Math.sin(t*2.6)*3)*m;r.rot+=Math.sin(t*1.1)*.006*m;r.z*=1.03}
  if(k==='crash'){const t0=a+op[1],d=t-t0;if(d>0&&d<.5){const q=d<.08?d/.08:Math.exp(-(d-.08)*5);r.z*=1+.25*q}}
 }return r}
