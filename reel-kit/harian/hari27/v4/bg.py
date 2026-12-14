import json,os,glob,shutil,subprocess,numpy as np,cv2
d=json.load(open('tl.json'));FPS=30;N=int(round(d['TOT']*FPS))
x=np.linspace(0,1,256);s=lambda v,k:1/(1+np.exp(-k*(v-.5)));S=lambda v,k:(s(v,k)-s(0,k))/(s(1,k)-s(0,k))
base=.55*S(x,5.5)+.45*x
R=np.clip(base*1.07+.02,0,1);G=np.clip(base*1.02+.015,0,1);B=np.clip(base*.9+.06*(1-x)**2*1.2+.02,0,1)
LUT=np.stack([(B*255),(G*255),(R*255)],-1).astype(np.uint8).reshape(256,1,3)
h,w=1920,1080;yy,xx=np.mgrid[0:h,0:w];dd=np.sqrt(((xx-w/2)/(w*.75))**2+((yy-h/2)/(h*.75))**2);V=(np.clip(1-.25*dd**2.2,.65,1)*255).astype(np.uint8);V=cv2.merge([V,V,V])
DOF={'teriak':(.5,.5,.34,.26,.5),'komen':(.5,.55,.32,.26,.45),'drummer':(.5,.55,.3,.24,.45),'sadar':(.5,.55,.3,.24,.45),'lawas':(.5,.52,.3,.24,.45),'aneh':(.5,.52,.3,.24,.45),'kapan':(.5,.52,.3,.24,.45),'sanesha':(.5,.45,.32,.26,.45),'dance':(.5,.55,.36,.26,.45),'ribut':(.5,.42,.55,.25,.4),'dewa':(.5,.42,.55,.25,.4),'naik':(.5,.38,.6,.24,.35),'tiga':(.5,.38,.6,.24,.35),'cta':(.5,.38,.6,.24,.35),'reality':(.5,.5,.4,.26,.4),'pilih':(.5,.5,.4,.26,.4),'segel':(.5,.65,.32,.26,.4),'space':(.5,.62,.32,.26,.4)}
TOD={'reality':'sore','drummer':'sore','lawas':'sore','aneh':'sore','kapan':'sore','naik':'sore','tiga':'sore','sanesha':'sore','segel':'sore','pilih':'sore','cta':'sore','space':'malam'}
MK={}
def dmask(n):
    if n in MK:return MK[n]
    fx,fy,rx,ru,rd=DOF[n];yy,xx=np.mgrid[0:1920,0:1080].astype(np.float32);dx=(xx/1080-fx)/rx;dy=(yy/1920-fy);dy=np.where(dy<0,dy/ru,dy/rd);d=np.sqrt(dx*dx+dy*dy)
    m=np.clip(1.6-d*1.0,0,1);m=cv2.GaussianBlur(m,(0,0),25);MK[n]=cv2.merge([m,m,m]);return MK[n]
rng=np.random.default_rng(3);GR=[rng.normal(0,1.4,(h,w)).astype(np.int16) for _ in range(4)]
for n in d['S']:
    od='fr_'+n;shutil.rmtree(od,ignore_errors=True);os.makedirs(od)
    subprocess.run(['ffmpeg','-loglevel','error','-i','c/h27-%s.mp4'%n,'-q:v','2',od+'/%04d.jpg'],check=True)
shutil.rmtree('bg',ignore_errors=True);os.makedirs('bg')
for f in range(N):
    t=f/FPS;nn=[k for k,(a,b) in d['S'].items() if a<=t<b];n=nn[0] if nn else list(d['S'])[-1];a=d['S'][n][0]
    L=sorted(glob.glob('fr_'+n+'/*.jpg'));k=min(len(L)-1,int((t-a)*FPS))
    im=cv2.imread(L[k])
    if im.shape[:2]!=(1920,1080):im=cv2.resize(im,(1080,1920),interpolation=cv2.INTER_LANCZOS4)
    hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);hsv[...,1]=cv2.convertScaleAbs(hsv[...,1],alpha=1.12);im=cv2.cvtColor(hsv,cv2.COLOR_HSV2BGR)
    bl2=cv2.GaussianBlur(im,(0,0),1.6);im=cv2.addWeighted(im,1.7,bl2,-.7,0)
    if n in DOF:
        sm=cv2.resize(im,(270,480),interpolation=cv2.INTER_AREA);sm=cv2.GaussianBlur(sm,(0,0),3.2);bl=cv2.resize(sm,(1080,1920),interpolation=cv2.INTER_LINEAR);m=dmask(n);im=(im.astype(np.float32)*m+bl.astype(np.float32)*(1-m)).astype(np.uint8)
    g4=cv2.resize(im,(270,480),interpolation=cv2.INTER_AREA);gr=cv2.cvtColor(g4,cv2.COLOR_BGR2GRAY);_,hm=cv2.threshold(gr,205,255,cv2.THRESH_TOZERO);bm=cv2.GaussianBlur(cv2.merge([hm,hm,hm]),(0,0),9);im=cv2.add(im,cv2.resize(cv2.multiply(bm,np.array([.35,.38,.42])*0+.38,dtype=cv2.CV_8U) if False else (bm*.38).astype(np.uint8),(1080,1920)))
    td=TOD.get(n,'siang')
    if td=='sore':im=cv2.multiply(im,np.full(im.shape,(222,240,255),np.uint8),scale=1/255)
    if td=='malam':im=cv2.multiply(im,np.full(im.shape,(255,235,215),np.uint8),scale=1/255)
    im=cv2.LUT(im,LUT);im=cv2.multiply(im,V,scale=1/255)
    g=GR[f%4];im=np.clip(im.astype(np.int16)+g[...,None],0,255).astype(np.uint8)
    cv2.imwrite('bg/%05d.jpg'%(f+1),im,[cv2.IMWRITE_JPEG_QUALITY,90])
print('bg',N)
