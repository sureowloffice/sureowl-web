import json,os,glob,shutil
from PIL import Image,ImageEnhance
d=json.load(open('tl.json'));FPS=30;N=int(round(d['TOT']*FPS))
shutil.rmtree('bg',ignore_errors=True);os.makedirs('bg')
NIGHT={'s5','s6a','s6b','s7','s11a','s8','s9','s10','s11b'}
cache={}
def frames(p):
    if p not in cache:cache[p]=sorted(glob.glob(p+'/*.jpg')) if os.path.isdir(p) else sorted(glob.glob(p+'_*.jpg'))
    return cache[p]
def load(p):
    im=Image.open(p).convert('RGB')
    if im.size!=(1080,1920):
        w,h=im.size;sc=max(1080/w,1920/h);im=im.resize((int(w*sc+.5),int(h*sc+.5)),Image.LANCZOS);w,h=im.size;im=im.crop(((w-1080)//2,(h-1920)//2,(w-1080)//2+1080,(h-1920)//2+1920))
    return im
last=None
for f in range(N):
    t=f/FPS;sh=[s for s in d['S'] if s[1]<=t<s[2]] or [d['S'][-1]];n,a,b=sh[0];u=(t-a)/(b-a)
    src,fps,off=d['SRC'][n]
    if src.endswith('.png'):
        im=load(src);z=1+.06*u;w,h=1080/z,1920/z;cx,cy=540,900;im=im.crop((cx-w/2,cy-h/2*(900/960),cx+w/2,cy-h/2*(900/960)+h)).resize((1080,1920),Image.LANCZOS)
    else:
        L=frames(src)
        if off==-1:L=L[::-1];off=0
        k=off+int(u*(len(L)-1-off));im=load(L[min(k,len(L)-1)])
    if n in NIGHT:
        im=ImageEnhance.Brightness(im).enhance(.78);b2=Image.new('RGB',im.size,(20,30,80));im=Image.blend(im,b2,.16)
    if n.startswith('k'):
        im=ImageEnhance.Brightness(im).enhance(.82)
    im.save('bg/%05d.jpg'%(f+1),quality=90)
print('bg',N)
