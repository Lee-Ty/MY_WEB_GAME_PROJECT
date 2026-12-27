# Nạp JSON vào app, chạy mô phỏng, ghi va chạm và chụp tấm lưới khung hình video.
# python chup_luoi.py canh.json anh.png t1,t2,... [số cột] [canh_day_du.json]
#  Biến môi trường TW = chiều rộng mỗi ô (mặc định 270; 540 để soi chữ). Có tham số cuối thì tự sinh nhà, cây hai bên đường (cityFill) rồi lưu cảnh.
import sys, json, base64
from playwright.sync_api import sync_playwright
import os
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
html = os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')
js, outp, times = sys.argv[1], sys.argv[2], [float(x) for x in sys.argv[3].split(',')]
cols = int(sys.argv[4]) if len(sys.argv) > 4 else 4
save = sys.argv[5] if len(sys.argv) > 5 else ''
scene = open(js, encoding='utf8').read()
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1200, 'height': 800})
    errs = []
    pg.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
    pg.on('console', lambda m: errs.append('CONSOLE ' + m.text) if m.type == 'error' else None)
    pg.on('dialog', lambda d: d.accept())
    pg.goto('file:///' + html.replace('\\', '/'))
    pg.wait_for_timeout(1200)
    pg.evaluate("window.__W="+str(__import__("os").environ.get("TW","270")))
    pg.evaluate('t=>{S=JSON.parse(t);migrate();stop();reset();renderVideo(false)}',scene);pg.wait_for_timeout(1200) # PRELOAD ảnh biển
    res = pg.evaluate('''([txt,times,cols,fill])=>{
      S=JSON.parse(txt);migrate();if(fill){const keep=S.objs.slice();cityFill('laicung');S.objs=S.objs.filter(o=>!(o.gen&&o.k=='tree'&&BO.some(b=>o.x>b[0]&&o.x<b[2]&&o.y>b[1]&&o.y<b[3])));}const saved=JSON.stringify(S);stop();reset();
      const W=+(window.__W||180),H=W*16/9,rows=Math.ceil(times.length/cols),sh=document.createElement('canvas');sh.width=W*cols;sh.height=H*rows;
      const g=sh.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,sh.width,sh.height);
      const log=[];let seen={};
      const snapPairs=()=>{for(const k in pairHit)if(pairHit[k]&&!seen[k]){seen[k]=1;log.push(T.toFixed(2)+' '+k)}};
      seeking=true;
      times.forEach((t,i)=>{if(T>t+DT){reset();seen={}}while(T<t-DT/2){step();snapPairs()}
        renderVideo(false);g.drawImage(out,(i%cols)*W,Math.floor(i/cols)*H,W,H);
        g.fillStyle='#ff0';g.font='bold 20px sans-serif';g.fillText(t.toFixed(1),(i%cols)*W+4,Math.floor(i/cols)*H+20)});
      seeking=false;
      return {img:sh.toDataURL('image/png'),crash:log,json:saved}}'''.replace('BO.some',(open('bocay.json').read() if os.path.exists('bocay.json') else '[]')+'.some'), [scene, times, cols, bool(save)])
    open(outp, 'wb').write(base64.b64decode(res['img'].split(',')[1]))
    if save: open(save,'w',encoding='utf8').write(res['json'])
    print('va chạm:', res['crash'])
    print('lỗi JS:', len(errs)); [print(' ', e) for e in errs[:10]]
    b.close()
