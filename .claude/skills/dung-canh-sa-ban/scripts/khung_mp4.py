"""Trích khung hình từ MP4 đã xuất (máy này không có ffmpeg): python khung_mp4.py thu.mp4 anh.png 0,.5,1.1,19.2 [số cột]
Giờ là giờ của FILE: cảnh có tựa đề thì bằng giờ trong cảnh + 1. Phải chờ sau khi tua, nếu không trình duyệt trả về khung cũ."""
import sys, os, io, base64
from PIL import Image
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf8')
ts = [float(x) for x in sys.argv[3].split(',')]; cot = int(sys.argv[4]) if len(sys.argv) > 4 else 6; w = int(os.environ.get('TW', 270))
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge'); g = b.new_page(); g.set_content('<input type=file id=f>'); g.set_input_files('#f', sys.argv[1])
    dai = g.evaluate('''async()=>{window.v=document.createElement('video');v.muted=true;v.preload='auto';v.style='width:40px';document.body.append(v);v.src=URL.createObjectURL(f.files[0]);await new Promise((r,j)=>{v.onloadeddata=r;v.onerror=()=>j('không mở được MP4')});return v.duration}''')
    A = []
    for t in ts:
        if t > dai: print(f'bỏ qua {t}: file chỉ dài {dai:.1f} giây'); continue
        u = g.evaluate('''async([t,w])=>{v.currentTime=t+.001;await new Promise(r=>v.onseeked=r);await new Promise(r=>setTimeout(r,400));const c=document.createElement('canvas');c.width=w;c.height=Math.round(w*v.videoHeight/v.videoWidth);c.getContext('2d').drawImage(v,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.92)}''', [t, w])
        A.append(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))))
    b.close()
W, H = A[0].size; im = Image.new('RGB', ((W + 6) * min(cot, len(A)), (H + 6) * -(-len(A) // cot)), 'white')
for i, a in enumerate(A): im.paste(a, (i % cot * (W + 6), i // cot * (H + 6)))
im.save(sys.argv[2]); print(f'dài {dai:.2f} giây, {len(A)} khung')
