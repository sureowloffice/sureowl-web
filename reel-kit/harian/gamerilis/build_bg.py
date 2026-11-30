import json,os,glob,shutil
from PIL import Image
d=json.load(open('tl.json'));FPS=30;TOT=d['TOT'];N=int(round(TOT*FPS))
DY=json.load(open('demoy.json'))['y']
shutil.rmtree('bg',ignore_errors=True);os.makedirs('bg')
seg=lambda n:sorted(glob.glob(f'seg/{n}_*.jpg'))
SEG={'s1-hook':('kota',0,None),'s2-ava':('ava',10,None),'s3-lahan':('lahan',0,None),'s5-plaza':('plaza',0,None),'s7-follow':('over',0,4.0),'s8-cta':('cta',0,None)}
STILL={'s4-seni':('raw/seni.png',1.0,1.0,(540,900)),'s6-demo':('raw/login.png',1.0,1.05,(540,DY))}
cache={}
def load(p):
    if p not in cache:cache[p]=Image.open(p).convert('RGB').resize((1080,1920),Image.LANCZOS)
    return cache[p]
def zoom(im,z,c):
    if z<=1.0001:return im
    w,h=1080/z,1920/z;cx,cy=c;x0=min(max(cx-w*(cx/1080),0),1080-w);y0=min(max(cy-h*(cy/1920),0),1920-h)
    return im.crop((x0,y0,x0+w,y0+h)).resize((1080,1920),Image.LANCZOS)
for f in range(N):
    t=f/FPS;sh=[s for s in d['S'] if s[1]<=t<s[2]] or [d['S'][-1]];n,a,b=sh[0];u=(t-a)/(b-a)
    if n in SEG:
        nm,s0,dur=SEG[n];L=seg(nm)[s0:]
        if dur:k=min(len(L)-1,int((t-a)/dur*(len(L)-1)));z=1+.06*max(0,(t-a-dur)/(b-a-dur))
        else:k=min(len(L)-1,int(u*(len(L)-1)));z=1
        im=zoom(load(L[k]),z,(540,960))
        if len(cache)>40:cache.clear()
    else:
        p,z0,z1,c=STILL[n];im=zoom(load(p),z0+(z1-z0)*u,c)
    im.save('bg/%05d.jpg'%(f+1),quality=92)
print('bg',N)
