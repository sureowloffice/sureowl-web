import numpy as np,sys,glob
from PIL import Image
x=np.linspace(0,1,256)
s=lambda v,k:1/(1+np.exp(-k*(v-.5)));S=lambda v,k:(s(v,k)-s(0,k))/(s(1,k)-s(0,k))
base=.55*S(x,5.5)+.45*x
R=np.clip(base*1.07+.02,0,1);G=np.clip(base*1.02+.015,0,1);B=np.clip(base*.9+.06*(1-x)**2*1.2+.02,0,1)
LUT=[(np.array(c)*255).astype(np.uint8) for c in (R,G,B)]
V=None
def grade(p,o):
    global V
    a=np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
    h,w,_=a.shape
    if V is None:
        yy,xx=np.mgrid[0:h,0:w];d=np.sqrt(((xx-w/2)/(w*.75))**2+((yy-h/2)/(h*.75))**2);V=np.clip(1-.25*d**2.2,.65,1)[...,None]
    l=a.mean(2,keepdims=True);a=l+(a-l)*1.12
    a=np.clip(a,0,255).astype(np.uint8)
    out=np.stack([LUT[i][a[...,i]] for i in range(3)],-1).astype(np.float32)*V
    out+=np.random.normal(0,3,(h,w,1))
    Image.fromarray(np.clip(out,0,255).astype(np.uint8)).save(o,quality=92)
if __name__=='__main__':
    fs=sys.argv[1:]
    for f in fs:grade(f,f)
