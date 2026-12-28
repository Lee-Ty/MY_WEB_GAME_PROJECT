# sosanh.py: so từng điểm ảnh vài bài cũ giữa app trong repo và app thử (APP), hai kênh
import os,subprocess,sys
from PIL import Image,ImageChops
V=os.environ['SABAN_ROOT']+'/data/video_mau/'; Q=[]; J=[('video23*','8,20'),('video32*','6,18'),('video46*','5,20'),('video49*','4,20'),('video48*','17,30')]
import glob
for i,(f,t) in enumerate(J):
    p=sorted(glob.glob(V+f+'.json'))[-1]
    for th in ('chup_luoi.py','chup_th.py'):
        for a,app in (('cu',os.environ['SABAN_ROOT']+'/app/sa-ban-giao-thong.html'),('moi',os.environ['APP'])): Q.append((f'ss_{i}{th[5]}_{a}.png',[sys.executable,th,p,f'ss_{i}{th[5]}_{a}.png',t,'2'],app))
R=[]
while Q or R:
    while Q and len(R)<4: o,c,app=Q.pop(0); R.append(subprocess.Popen(c,env={**os.environ,'APP':app,'TW':'400'},stdout=subprocess.DEVNULL))
    R.pop(0).wait()
for i in range(len(J)):
    for k in 'lt':
        a,b=[Image.open(f'ss_{i}{k}_{x}.png').convert('RGB') for x in ('cu','moi')]; print(J[i][0],k,'GIỐNG' if ImageChops.difference(a,b).getbbox() is None else 'KHÁC')
