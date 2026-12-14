"""Nghe bằng số: liệt kê mọi tiếng trong cảnh và tự bắt lỗi trộn âm. python nghe_canh.py canh.json [--het]   (--het: in cả xi nhan)
Mỗi dòng: giờ, tên, dài (giây), độ to thật (RMS × âm lượng), đỉnh. Dùng thay tai khi không nghe được; âm sắc vẫn phải nhờ người dùng nghe duyệt."""
import sys, os
from playwright.sync_api import sync_playwright
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
het = '--het' in sys.argv
with sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); g = b.new_page(); er = []
    g.on('pageerror', lambda e: er.append(str(e))); g.on('dialog', lambda d: d.accept())
    g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(700)
    r, dai, may = g.evaluate('''t=>{S=JSON.parse(t);migrate();audioInit();stop();reset();capture=[];capFrom=0;seeking=false;const end=+S.rec.to||60;while(T<end)step();const tat=capture;capture=null;const may=tat.filter(e=>e.auto),ev=tat.filter(e=>!e.auto&&e.td==null), // giờ theo cảnh, không tính tiếng của tựa đề mở đầu
     nhom={};for(const e of may)(nhom[e.at.toFixed(2)]=nhom[e.at.toFixed(2)]||[]).push(e);const M=Object.values(nhom).map(L=>{const n=L[0].auto.length,to=[];for(let i=0;i<n;i++)to.push(.06*L.reduce((s,e)=>s+(e.auto[i]||[0,0,0])[2],0));return[L[0].at,L[0].auto[n-1][0],to.reduce((a,b)=>a+b,0)/n,Math.max(...to)]});
     const ten=new Map();for(const k in synthCache)ten.set(synthCache[k],k);for(const [k,v] of squealBufs)ten.set(v,'PHANH '+k.split('|')[0]);for(const [k,v] of NHIPBUF)ten.set(v,'nhip '+k);
     return [ev.map(e=>{const d=e.buf.getChannelData(0);let s=0,m=0;for(const v of d){s+=v*v;m=Math.max(m,Math.abs(v))}return[e.at,ten.get(e.buf)||'tep rieng',e.dur??e.buf.duration,Math.sqrt(s/d.length)*e.vol,m*e.vol]}),end,M]}''', open(sys.argv[1], encoding='utf8').read())
    b.close()
r.sort(); xn = [q for q in r if q[1] in ('ting', 'tong', 'tick', 'tock')]; khac = [q for q in r if q not in xn]
for t, n, d, to, pk in (r if het else khac): print(f'{t:6.2f}  {n:<16} dài {d:4.2f}  to {to:.3f}  đỉnh {pk:.2f}')
for a, z, tb, mx in may: print(f'tiếng máy xe chính: {a:.1f} -> {z:.1f} s, to khoảng {tb:.3f}, lúc to nhất {mx:.3f}')
if xn: print(f'xi nhan, khẩn cấp: {len(xn)} tiếng, {xn[0][0]:.1f} -> {xn[-1][0]:.1f} s, to {xn[0][3]:.3f}')
nhac = []
for t, n, d, to, pk in khac:
    if n != 'crash' and to > .1: nhac.append(f'giây {t:.1f}: {n} to {to:.3f}, vọt hẳn lên (nên ≤ 0,09)')
    if pk > 1: nhac.append(f'giây {t:.1f}: {n} đỉnh {pk:.2f}, dễ vỡ tiếng')
if xn and xn[0][3] > .035 and len(xn) > 18: nhac.append('xi nhan kêu dài mà to, hạ S["blink"]["vol"] còn .35')
vut = [q[0] for q in khac if q[1].startswith('nhip vut')]
for a, c in zip(vut, vut[1:]):
    if c - a < .9: nhac.append(f'giây {a:.1f} và {c:.1f}: hai tiếng vụt sát nhau')
cuoi = 0
for t, n, d, to, pk in r + [[dai, '', 0, 0, 0]]:
    if t - cuoi > 4 and not any(a <= cuoi + .5 and z >= t - .5 for a, z, _, _ in may): nhac.append(f'im từ giây {cuoi:.1f} tới {t:.1f}: ổn nếu có lời đọc, không thì cần nhạc nền')
    cuoi = max(cuoi, t + d)
for x in nhac: print('NHẮC:', x)
if er: print('LỖI JS:', er[:3])
print('Không có gì phải chỉnh' if not nhac else f'{len(nhac)} điểm cần xem')
