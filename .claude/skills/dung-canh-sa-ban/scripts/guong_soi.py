"""Cắt riêng khung gương, camera lùi theo từng mốc giờ để soi xe có hiện liền mạch không: python guong_soi.py canh.json ra.png <id khung> <từ giây> <tới giây> <bước>"""
import sys,os,io,base64
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright
from gen_common import ROOT
f,ra,zid,a,b_,st=sys.argv[1:7];a,b_,st=float(a),float(b_),float(st);n=int((b_-a)/st+1.01)
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.goto('file:///'+os.environ.get('APP',ROOT+'/app/sa-ban-giao-thong.html'));g.wait_for_timeout(900)
    L=g.evaluate('''([t,id,a,st,n])=>{S=JSON.parse(t);migrate();stop();reset();seeking=true;const R=[],c=document.createElement('canvas');for(let i=0;i<n;i++){const q=a+i*st;while(T<q-DT/2)step();renderVideo(false);const r=popRects.find(r=>r.id==id);if(!r){R.push(null);continue}const [x,y,w,h]=r.box;c.width=w+60;c.height=h+60;c.getContext('2d').drawImage(out,-x+30,-y+30);R.push(c.toDataURL('image/jpeg',.9))}return R}''',[open(f,encoding='utf8').read(),zid,a,st,n]);b.close()
I=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB') if u else None for u in L];w,h=next(i.size for i in I if i);k=320/w;W=Image.new('RGB',(5*324,-(-n//5)*(int(h*k)+4)),'white');d=ImageDraw.Draw(W)
for i,m in enumerate(I):
    x,y=i%5*324,i//5*(int(h*k)+4)
    if m: W.paste(m.resize((320,int(h*k))),(x,y))
    d.text((x+6,y+4),f'{a+i*st:.2f}',fill='red')
W.save(ra)
