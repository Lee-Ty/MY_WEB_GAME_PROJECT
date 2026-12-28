# chup.py canh.json ra.png t1,t2,... cột [th]: chụp song song 4 tiến trình rồi ghép lưới. TW: bề rộng ô
import sys,os,subprocess
from PIL import Image
f,o,ts,c=sys.argv[1:5]; ts=ts.split(','); c=int(c); s='chup_th.py' if len(sys.argv)>5 else 'chup_luoi.py'
n=min(4,len(ts)); k=-(-len(ts)//n); G=[ts[i:i+k] for i in range(0,len(ts),k)]; W=int(os.environ.setdefault('TW','340'))
Q=[subprocess.Popen([sys.executable,s,f,f'_{o}{i}.png',','.join(g),str(len(g))],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True) for i,g in enumerate(G)]
T=set(); [T.update(q.communicate()[0].splitlines()) for q in Q]; print('\n'.join(sorted(T)))
H=W*16//9; im=Image.new('RGB',(W*c,H*-(-len(ts)//c))); j=0
for i,g in enumerate(G):
    a=Image.open(f'_{o}{i}.png').convert('RGB')
    for x in range(len(g)): im.paste(a.crop((x*W,0,x*W+W,H)),(j%c*W,j//c*H)); j+=1
im.save(o)
