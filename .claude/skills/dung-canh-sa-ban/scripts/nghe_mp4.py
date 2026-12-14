"""Đo âm thanh của MP4 đã xuất (máy này không có ffmpeg): python nghe_mp4.py thu.mp4 -> độ dài, đỉnh, các quãng im."""
import sys, re, base64, numpy as np
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf8')
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.set_content('<input type=file id=f>'); g.set_input_files('#f', sys.argv[1])
    s = g.evaluate('''async()=>{const c=new OfflineAudioContext(1,1,24000),a=await c.decodeAudioData(await f.files[0].arrayBuffer()),d=a.getChannelData(0),u=new Uint8Array(d.buffer,d.byteOffset,d.byteLength);let o='';for(let i=0;i<u.length;i+=30000)o+=String.fromCharCode(...u.subarray(i,i+30000));return btoa(o)}''')
    b.close()
d = np.frombuffer(base64.b64decode(s), np.float32); h = 2400
e = ''.join('0' if np.sqrt((d[i:i + h] ** 2).mean()) < .002 else '1' for i in range(0, len(d) - h, h))
print(f'dài {len(d) / 24000:.1f} giây, đỉnh {abs(d).max():.2f}' + (' -> VỠ TIẾNG' if abs(d).max() > 1 else ''))
if '1' not in e: print('LỖI: video không có tiếng')
for m in re.finditer('0+', e):
    if m.end() - m.start() >= 15: print(f'im {m.start() / 10:.1f} -> {m.end() / 10:.1f}')
