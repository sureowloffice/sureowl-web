import json,os,glob,shutil,subprocess
from PIL import Image
d=json.load(open('tl.json'));FPS=30;N=int(round(d['TOT']*FPS))
for n in d['S']:
    src='h19-'+n
    od='fr_'+n;shutil.rmtree(od,ignore_errors=True);os.makedirs(od)
    subprocess.run(['ffmpeg','-loglevel','error','-i','c/%s.mp4'%src,'-q:v','2',od+'/%04d.jpg'],check=True)
shutil.rmtree('bg',ignore_errors=True);os.makedirs('bg')
for f in range(N):
    t=f/FPS;n=[k for k,(a,b) in d['S'].items() if a<=t<b];n=n[0] if n else list(d['S'])[-1];a=d['S'][n][0]
    L=sorted(glob.glob('fr_'+n+'/*.jpg'));k=min(len(L)-1,int((t-a)*FPS))
    im=Image.open(L[k]).convert('RGB')
    if im.size!=(1080,1920):im=im.resize((1080,1920),Image.LANCZOS)
    im.save('bg/%05d.jpg'%(f+1),quality=90)
print('bg',N)
