"""Chụp tựa đề mở đầu clip: python chup_tua_de.py canh.json anh.png ["TIÊU ĐỀ THỬ 1" "TIÊU ĐỀ THỬ 2" ...]
Hàng đầu là tiêu đề của cảnh, mỗi tiêu đề thử thêm một hàng. Cột: giây 0, .1, .5, .95 của tựa đề, rồi khung đầu tiên của cảnh. TW = rộng mỗi ô (270)."""
import sys, os, io, base64
from PIL import Image
from playwright.sync_api import sync_playwright
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
w = int(os.environ.get('TW', 270)); h = w * 16 // 9; G = [0, .1, .5, .95, 1.1]; thu = [''] + sys.argv[3:]
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1200, 'height': 800}); er = []
    g.on('pageerror', lambda e: er.append(str(e))); g.on('dialog', lambda d: d.accept())
    g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(1200)
    bat = g.evaluate('t=>{S=JSON.parse(t);migrate();stop();reset();return S.tuaDe.on&&!!tdChu()}', open(sys.argv[1], encoding='utf8').read())
    if not bat: print('NHẮC: cảnh này chưa bật tựa đề (S["tuaDe"]["on"]) hoặc chưa có tiêu đề; ảnh dưới đây là bật thử')
    print('bộ màu:', g.evaluate('TDMAU[S.tuaDe.mau].n'))
    im = Image.new('RGB', ((w + 6) * len(G), (h + 6) * len(thu)), 'white')
    for j, t in enumerate(thu):
        for i, s in enumerate(G):
            u = g.evaluate('''([t,s])=>{S.tuaDe.on=true;if(t)S.tuaDe.chu=t;S.rec.frame='doc';stop();reset();const d=tdDai(),q=s<1?s*d:d;playing=true;while(tdT<q-DT/2&&tdCho())step();if(s>=1)for(let k=0;k<(s-1)*60;k++)step();renderVideo(false);playing=false;return out.toDataURL('image/jpeg',.92)}''', [t, s])
            im.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((w, h), Image.LANCZOS), (i * (w + 6), j * (h + 6)))
        chu = g.evaluate('tdChu()'); lon = next((chu.split(d, 1)[1] for d in (': ', ' · ', ', ') if d in chu), chu)      # tách nhãn giống app
        print(f'{chu}  ->  chữ lớn {len(lon.split())} tiếng' + ('  NHẮC: khó đọc kịp trong 1 giây, nên rút còn 4–6' if len(lon.split()) > 7 else ''))
    b.close()
im.save(sys.argv[2]); print('lỗi JS:', er)
