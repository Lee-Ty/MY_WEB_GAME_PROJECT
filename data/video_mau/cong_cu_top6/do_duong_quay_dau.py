"""Dò đường quay đầu ba nhịp (ngang đường, lùi, vòng xuống) sao cho lúc lùi bánh trước lệch dưới 8 độ. Dùng cho v57.py (28/12/2026).
python do_duong_quay_dau.py <hạt giống> <số lần thử>; chạy 4 hạt giống song song, mỗi lượt 260 lần mất chừng 10 giây.
G là phương án tốt đang có, W là biên độ xê dịch quanh nó; đổi bề rộng đường thì nới W rồi thu dần. In: độ lệch bánh khi lùi, quãng lùi (m), x hai đầu, góc bánh lớn nhất, hướng xe."""
import sys, json, random
from playwright.sync_api import sync_playwright
from gen_common import *
sys.stdout.reconfigure(encoding='utf8'); R = random.Random(int(sys.argv[1])); N = int(sys.argv[2]); u = R.uniform
def q(a):
    return veh('q', 'ô tô', 'car', '#2f5fa8', 0, [P(5, 9.5, 14, sig='L'), P(5, 6.4, 13, sig='L'), P(a[0], a[1], 11, sig='L'), P(a[2], a[3], 10, sig='L'), P(a[4], a[5], 9, sig='L'), P(-4.3 - a[6], a[7], 8, sig='L'), P(.2 + a[8], a[9], 7, sig='L'), P(a[10], a[11], 8, sig='L'), P(a[12], a[13], 11, sig='L'), P(-3.7, 8.5, 16), P(-3.5, 15, 24), P(-3.4, 165, 34)], keep=False, end='hide', main=True)
G = [4.03, 2.04, 1.29, -0.17, -2.26, 0.48, 3.78, -0.3, 0.6, 1.1, -1.75, 0.14, -3.02, 4.98]; W = [.15, .25, .25, .25, .35, .25, .3, .4, .5, .35, .3, .2, .2, .3]
A = [[g + u(-w, w) for g, w in zip(G, W)] for _ in range(N)]
S = scene('X', 'q', [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='dash')], {}, [], [q(A[0])], [], [], (99, []), [], [], 16)
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('file:///' + ROOT + '/app/sa-ban-giao-thong.html'); g.wait_for_timeout(900)
    r = g.evaluate('''([t,V])=>{const D=180/Math.PI,out=[];for(const v of V){S=JSON.parse(t);S.vehicles=[v];migrate();stop();reset();seeking=true;let mw=0,x1=9,x2=-9,y1=0,rev=0,seen=0,fw=0,hd=0,xf=0;
      while(T<16){const q=sim[0],px=q.x,py=q.y;step();const o=sim[0];if(!o.visible)break;const d=(o.x-px)*Math.cos(o.h)+(o.y-py)*Math.sin(o.h),w=Math.abs(wrapA(o.wheel||0))*D;
        if(d<-.02*DT){seen=1;rev-=d;mw=Math.max(mw,w>90?180-w:w);if(o.x<x1){x1=o.x;hd=o.h*D}x2=o.x;y1=o.y}else fw=Math.max(fw,w)}
      seeking=false;out.push([+mw.toFixed(1),+rev.toFixed(1),+x1.toFixed(1),+x2.toFixed(1),+y1.toFixed(1),+fw.toFixed(0),+hd.toFixed(0)])}return out}''', [json.dumps(S), [q(a) for a in A]])
    b.close()
K = sorted(((m[0] + max(0, 3.6 - m[1]) * 8 + max(0, m[1] - 4.8) * 8 + max(0, m[5] - 42) * 1.5 + max(0, abs(m[2] + 4.2) - .4) * 10, m, [round(x, 2) for x in a]) for m, a in zip(r, A) if m[1] > 1.5), key=lambda k: k[0])
for k in K[:4]: print(round(k[0], 1), dict(zip(('banh_lui', 'lui_m', 'x_trai', 'x_phai', 'y', 'banh_max', 'huong'), k[1])), k[2])
