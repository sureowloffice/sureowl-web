import json,os,glob,shutil,subprocess,numpy as np,cv2
d=json.load(open('tl.json'));FPS=30;N=int(round(d['TOT']*FPS))
x=np.linspace(0,1,256);s=lambda v,k:1/(1+np.exp(-k*(v-.5)));S=lambda v,k:(s(v,k)-s(0,k))/(s(1,k)-s(0,k))
base=.55*S(x,5.5)+.45*x
R=np.clip(base*1.07+.02,0,1);G=np.clip(base*1.02+.015,0,1);B=np.clip(base*.9+.06*(1-x)**2*1.2+.02,0,1)
LUT=np.stack([(B*255),(G*255),(R*255)],-1).astype(np.uint8).reshape(256,1,3)
h,w=1920,1080;yy,xx=np.mgrid[0:h,0:w];dd=np.sqrt(((xx-w/2)/(w*.75))**2+((yy-h/2)/(h*.75))**2);V=(np.clip(1-.25*dd**2.2,.65,1)*255).astype(np.uint8);V=cv2.merge([V,V,V])
rng=np.random.default_rng(3);GR=[rng.normal(0,3,(h,w)).astype(np.int16) for _ in range(4)]
for n in d['S']:
    od='fr_'+n;shutil.rmtree(od,ignore_errors=True);os.makedirs(od)
    subprocess.run(['ffmpeg','-loglevel','error','-i','c/h25-%s.mp4'%n,'-q:v','2',od+'/%04d.jpg'],check=True)
shutil.rmtree('bg',ignore_errors=True);os.makedirs('bg')
for f in range(N):
    t=f/FPS;nn=[k for k,(a,b) in d['S'].items() if a<=t<b];n=nn[0] if nn else list(d['S'])[-1];a=d['S'][n][0]
    L=sorted(glob.glob('fr_'+n+'/*.jpg'));k=min(len(L)-1,int((t-a)*FPS))
    im=cv2.imread(L[k])
    if im.shape[:2]!=(1920,1080):im=cv2.resize(im,(1080,1920),interpolation=cv2.INTER_LANCZOS4)
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);hsv[...,1]=cv2.convertScaleAbs(hsv[...,1],alpha=1.12);im=cv2.cvtColor(hsv,cv2.COLOR_HSV2BGR)
    im=cv2.LUT(im,LUT);im=cv2.multiply(im,V,scale=1/255)
    g=GR[f%4];im=np.clip(im.astype(np.int16)+g[...,None],0,255).astype(np.uint8)
    cv2.imwrite('bg/%05d.jpg'%(f+1),im,[cv2.IMWRITE_JPEG_QUALITY,90])
print('bg',N)
