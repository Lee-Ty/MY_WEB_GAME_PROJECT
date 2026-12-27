"""Đo âm của MP4 không cần numpy: giải mã trong Chromium. python am.py f.mp4 (chạy trong thư mục chứa file)"""
import sys, os, http.server, threading, functools
from playwright.sync_api import sync_playwright
sys.stdout.reconfigure(encoding='utf8'); d, f = os.path.split(os.path.abspath(sys.argv[1]))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=d)); threading.Thread(target=s.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto(f'http://127.0.0.1:{s.server_port}/khong_co', wait_until='commit')
    print(f, g.evaluate('''async f=>{const a=await (await fetch('/'+f)).arrayBuffer(),c=new OfflineAudioContext(2,48000,48000),b=await c.decodeAudioData(a),n=b.sampleRate;let pk=0,vo=0,im=[],t0=-1;const R=[];
      for(let s=0;s*n<b.length;s++){let e=0,m=0;for(let ch=0;ch<b.numberOfChannels;ch++){const x=b.getChannelData(ch);for(let i=s*n;i<Math.min(b.length,(s+1)*n);i++){const v=Math.abs(x[i]);e+=v*v;if(v>m)m=v;if(v>=.999)vo++}}pk=Math.max(pk,m);R.push(+Math.sqrt(e/n/b.numberOfChannels).toFixed(3))}
      return `dài ${b.duration.toFixed(1)} s | đỉnh ${pk.toFixed(2)} | mẫu chạm trần ${vo} | to từng giây: ${R.join(' ')}`}''', f)); b.close()
