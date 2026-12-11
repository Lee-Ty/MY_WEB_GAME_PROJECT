# Tải khung hình video mẫu (reel Facebook công khai) về máy: python grabref.py <reel_id> <tên> [số_khung]
# Lưu: ref/<tên>/t_XX.X.jpg (540x960) và ref/<tên>/sheet.jpg (lưới 15 khung)
import sys, os, base64
from playwright.sync_api import sync_playwright
rid, name = sys.argv[1], sys.argv[2]
N = int(sys.argv[3]) if len(sys.argv) > 3 else 24
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ref', name)
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 900, 'height': 960})
    pg.goto(f'https://www.facebook.com/reel/{rid}/', wait_until='domcontentloaded')
    pg.wait_for_timeout(5000)
    dur = pg.evaluate('''async()=>{document.querySelectorAll('[role=dialog]').forEach(d=>d.remove());const v=document.querySelector('video');
      if(!v)return -1;v.muted=true;try{await v.play()}catch(e){}await new Promise(r=>setTimeout(r,1500));v.pause();return v.duration}''')
    print('thời lượng', dur)
    if dur and dur > 0:
        ts = [round(0.3 + i * (dur - 0.6) / (N - 1), 2) for i in range(N)]
        for t in ts:
            d = pg.evaluate('''async t=>{const v=document.querySelector('video');v.pause();v.currentTime=t;await new Promise(r=>v.addEventListener('seeked',r,{once:true}));
              await new Promise(r=>setTimeout(r,450));const c=document.createElement('canvas');c.width=540;c.height=960;c.getContext('2d').drawImage(v,0,0,540,960);return c.toDataURL('image/jpeg',.85)}''', t)
            open(os.path.join(out, f't_{t:05.1f}.jpg'), 'wb').write(base64.b64decode(d.split(',')[1]))
        # lưới 15 khung để xem nhanh
        d = pg.evaluate('''async n=>{const v=document.querySelector('video'),dur=v.duration,W=180,H=320,cols=5,ts=[];for(let i=0;i<n;i++)ts.push(.3+i*(dur-.6)/(n-1));
          const c=document.createElement('canvas');c.width=W*cols;c.height=H*Math.ceil(n/cols);const g=c.getContext('2d');
          for(let i=0;i<n;i++){v.currentTime=ts[i];await new Promise(r=>v.addEventListener('seeked',r,{once:true}));await new Promise(r=>setTimeout(r,350));
            g.drawImage(v,(i%cols)*W,Math.floor(i/cols)*H,W,H);g.fillStyle='#ff0';g.font='bold 20px sans-serif';g.fillText(ts[i].toFixed(1),(i%cols)*W+4,Math.floor(i/cols)*H+20)}
          return c.toDataURL('image/jpeg',.8)}''', 15)
        open(os.path.join(out, 'sheet.jpg'), 'wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
print('xong', out)
