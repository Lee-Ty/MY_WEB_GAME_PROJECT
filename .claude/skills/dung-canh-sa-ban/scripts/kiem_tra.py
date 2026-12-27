"""Kiểm tra cảnh trước khi giao. python kiem_tra.py canh.json [--va "r1|xe_tai,r2|xe_con"] [--toc 80]
--va: các cặp xe ĐƯỢC PHÉP va chạm (cố ý); không ghi thì không được có va chạm nào. --toc: tốc độ tối đa cho phép (km/h).
Thoát mã 1 nếu có mục LỖI."""
import sys, json, argparse, re, os
from playwright.sync_api import sync_playwright
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
A = argparse.ArgumentParser(); A.add_argument('canh'); A.add_argument('--va', default=''); A.add_argument('--toc', type=float, default=0)
a = A.parse_args()
txt = open(a.canh, encoding='utf8').read(); S = json.loads(txt)
loi, nhac = [], []
rec = [v['id'] for v in S['vehicles'] if v.get('rec')]
if rec: loi.append(f'xe dùng bản ghi lái tay (rec), phải đổi sang Lịch trình: {rec}')
for p in S['popups']:
    t = ' '.join(str(p.get(k, '')) for k in ('title', 'body', 'law'))
    if re.search(r'(phạt|tước)\D{0,25}\d|\d[\d.]*\s*(đồng|triệu)|trừ \d+ điểm', t, re.I): loi.append(f"popup {p['id']} có vẻ ghi mức phạt")
    if p['t'] + p['dur'] > S['rec']['to'] + .05: loi.append(f"popup {p['id']} kéo dài quá lúc hết video")
nhan = [c['label'] for c in S.get('cuts', [])]
if any('LẦN' in n for n in nhan): loi.append('nhãn chuyển cảnh dùng "LẦN", phải là "TRƯỜNG HỢP"')
segs = sorted((c['t'], c['label']) for c in S.get('cuts', []))
for (t0, n), (t1, _) in zip(segs, segs[1:]):
    if n.startswith('TRƯỜNG HỢP') and t1 - t0 > 24: nhac.append(f'{n} dài {t1 - t0:.1f} giây')
if len(S.get('title', '')) > 30: nhac.append(f"tiêu đề {len(S['title'])} ký tự, nên ≤ 30")
# Tín hiệu luật cho nền tảng (references/kenh.md)
ld = S.get('luatDai') or {}
if ld.get('on'): loi.append('còn bật dải LUẬT dưới khung (luatDai): người dùng đã bỏ từ 18/12/2026')
if S.get('title', '').upper().startswith('LUẬT'): nhac.append('tiêu đề không nên mở bằng LUẬT: chữ LUẬT nằm ở nhãn popup và caption')
dai = S['rec']['to'] + ((S.get('tuaDe') or {}).get('dai', 1) if (S.get('tuaDe') or {}).get('on') else 0)
if dai >= 55: nhac.append(f"video xuất ra {dai:.1f} giây, phải dưới 55 (nhắm 30–45, kenh.md mục 5)")
elif dai < 29.5: nhac.append(f"video xuất ra {dai:.1f} giây, ngắn hơn 30")
for p in S['popups']:
    k = p.get('kicker', '')
    if re.match(r'[✗✓]\s*TRƯỜNG HỢP', k) and 'LUẬT' not in k: nhac.append(f"popup {p['id']}: nhãn \"{k}\" nên có chữ SAI LUẬT / ĐÚNG LUẬT")
cuoi = [p for p in S['popups'] if p.get('theme') == 'dark']
if cuoi and 'theo luật' not in (cuoi[-1].get('body', '') + cuoi[-1].get('title', '')).lower(): nhac.append(f"popup cuối {cuoi[-1]['id']} chưa có câu \"Theo luật, ...\"")
if S['rec'].get('rate') != 20: nhac.append('rec.rate khác 20 (app tự nâng lên 20 khi mở)')
thieu = {o['sid'] for o in S['objs'] if o['k'] == 'sign' and o['sid'].startswith('x')} - set(S.get('signImg') or {})
if thieu: loi.append(f'biển tự tạo thiếu ảnh: {thieu}')
# Màu vạch: trắng phân làn cùng chiều, vàng phân hai chiều (người dùng chốt 19/12/2026). Xét vạch dọc ghép bằng ramp mảnh:
# cộng quãng đường xe chạy lên / xuống ở dải 3,8 m mỗi bên; hai bên ngược chiều nhau thì vạch là tim đường
def dong_xe(x0, x1, y0, y1):
    t = 0
    for v in S['vehicles']:
        if v['type'] == 'ped': continue
        for p, q in zip(v['pts'], v['pts'][1:]):
            if x0 < p['x'] < x1 and x0 < q['x'] < x1 and abs(q['x'] - p['x']) < 1: t += max(y0, min(y1, q['y'])) - max(y0, min(y1, p['y']))
    return t
for o in S['objs']:
    if o['k'] != 'ramp' or float(o.get('w', 9)) > .1 or o.get('r') or o.get('ang') or o.get('ang0') or (o.get('edgeL') == 'none' and o.get('edgeR') == 'none'): continue
    x, y0, y1 = o['x'], o['y'] - o['len'] / 2, o['y'] + o['len'] / 2
    tr, ph = dong_xe(x - 3.8, x, y0, y1), dong_xe(x, x + 3.8, y0, y1)
    if min(abs(tr), abs(ph)) < 30: continue
    if tr * ph < 0 and o.get('edgeCol') != 'yellow': loi.append(f"vạch {o.get('id', '')} ở x={x} chia hai chiều xe chạy mà màu trắng, phải đặt edgeCol='yellow'")
    if tr * ph > 0 and o.get('edgeCol') == 'yellow': loi.append(f"vạch {o.get('id', '')} ở x={x} phân làn cùng chiều mà màu vàng, phải để trắng")
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); er = []
    g.on('pageerror', lambda e: er.append(str(e))); g.on('dialog', lambda d: d.accept())
    g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(900)
    r = g.evaluate('''t=>{S=JSON.parse(t);migrate();stop();reset();renderVideo(false);seeking=true;const va=[],seen={},mx={},xe={},m=[],NZ=(S.zooms||[]).filter(z=>z.on&&['trai','phai','trong','cam'].includes(z.nhin)),GZ=(S.zooms||[]).filter(z=>z.on&&z.nhin=='ghe'),lo={},cx={},nh={},qua={},giat=[],tr={};for(const z of NZ)nh[z.id]=[0,0];
      const lui={};const bien=S.objs.filter(o=>o.k=='sign'&&!signDef(o)).map(o=>o.sid);
      while(T<S.rec.to){const pv=sim.map(o=>[o,o.x,o.y]);step();for(const [o,x,y] of pv){if(!o.visible||o.crashed)continue;const d=(o.x-x)*Math.cos(o.h)+(o.y-y)*Math.sin(o.h);if(d<-.02*DT){const w=Math.abs(wrapA(o.wheel||0))*180/Math.PI,e=lui[o.v.id]||(lui[o.v.id]={n:0,s:0,m:0,t:+T.toFixed(1)});e.n++;if(w>8)e.s++;e.m=Math.max(e.m,w)}}for(const z of GZ)if(T>=z.t&&T<=z.t+z.dur){const o=sim.find(o=>o.v.id==z.target&&o.visible),q=nhinXe();if(o&&twoWheel(o.v)){const g=T-z.t-(z.xr??1.3),N=(z.them||[]).map(i=>sim.find(p=>p.v.id==i&&p.visible));const c=N.filter(Boolean).map(p=>GHE.phanChe(o,p));if(g>=0&&g<DT*1.5)cx[z.id]=[c.length&&c.every(v=>v>.9),0];if(cx[z.id]&&c.some(v=>v<.1))cx[z.id][1]=1}else if(!o||!q||!GHE.khuat(o,q))lo[z.id]=(lo[z.id]||0)+DT}for(const z of NZ)if(T>=z.t&&T<=z.t+z.dur){const o=nhinXe(),M=o?GUONG.hien(z,o):[],P=tr[z.id]||null,ro=r=>r.al>.35&&Math.abs(r.u)<.45;if(P){for(const r of M)if(ro(r)&&!P.some(p=>p.id==r.id))giat.push(z.id+': '+r.id+' hiện ra đột ngột giây '+T.toFixed(1));for(const p of P)if(ro(p)&&!M.some(r=>r.id==p.id))giat.push(z.id+': '+p.id+' biến mất đột ngột giây '+T.toFixed(1))}for(const r of M){const v=S.vehicles.find(v=>v.id==r.id);if(+v.start>z.t&&T-v.start<.05&&r.dd<55&&Math.abs(r.u)<.5)giat.push(z.id+': '+r.id+' xuất phát ngay trong tầm gương giây '+T.toFixed(1)+', cho xuất phát sớm và xa hơn')}tr[z.id]=M;nh[z.id][1]++;if(nhinThay(z))nh[z.id][0]++}for(const z of NZ)if(T>=z.t&&T<z.t+z.dur+3&&qua[z.id]===undefined){const o=nhinXe(),q=sim.find(q=>q.v.id==z.target&&q.visible);if(o&&q&&(q.x-o.x)*Math.cos(o.h)+(q.y-o.y)*Math.sin(o.h)>0)qua[z.id]=T>z.t+z.dur+.05?+T.toFixed(1):0}for(const k in pairHit)if(pairHit[k]&&!seen[k]){seen[k]=1;va.push([+T.toFixed(2),k])}
        for(const o of sim)if(o.visible){mx[o.v.id]=Math.max(mx[o.v.id]||0,Math.round(o.sp*3.6));xe[o.v.id]=1}}
      seeking=false;return{va,lo,cx,mx,nh,qua,giat,bien,lui,an:S.vehicles.filter(v=>!xe[v.id]).map(v=>v.id)}}''', txt)
    b.close()
cho = {tuple(sorted(x.split('|'))) for x in a.va.split(',') if x}; co = {tuple(sorted(k.split('|'))) for _, k in r['va']}
for t, k in r['va']: print(f'va chạm giây {t}: {k}')
if co - cho: loi.append(f'va chạm ngoài ý muốn: {sorted(co - cho)}')
if cho - co: loi.append(f'va chạm cố ý KHÔNG xảy ra: {sorted(cho - co)}')
if a.toc:
    q = {k: v for k, v in r['mx'].items() if v > a.toc + 1}
    if q: loi.append(f'xe vượt {a.toc:.0f} km/h: {q}')
for k, e in r['lui'].items():
    if e['s']: loi.append(f"xe {k} lùi (từ giây {e['t']}) nhưng bánh trước bị vẽ bẻ lái sang một bên (góc tính ra {e['m']:.0f}°), xem engine.md mục 3")
if r['bien']: loi.append(f"mã biển không có trong app: {set(r['bien'])}")
if r['giat']: loi.append(f"xe trong gương hiện hoặc mất vô cớ: {r['giat'][:6]}")
for k, (che, lo_) in r['cx'].items():
    if not che: loi.append(f'góc nhìn xe máy {k}: lúc hiện bóng x-ray mà người đi bộ chưa bị xe lớn che hẳn')
    if not lo_: loi.append(f'góc nhìn xe máy {k}: khung tắt trước khi người đi bộ ló ra')
for k, s in r['lo'].items():
    if s > .05: loi.append(f'góc nhìn từ ghế tài xế {k}: xe chính vẫn lộ ra trong kính lái {s:.1f} giây, phải đứng sát mũi xe hơn hoặc mở khung muộn hơn')
for z in [z for z in S.get('zooms', []) if z.get('nhin') in ('trai', 'phai', 'trong', 'cam')]:
    a1, b1 = r['nh'].get(z['id'], [0, 0])
    if not b1 or a1 < .5 * b1: loi.append(f"khung nhìn sau {z['id']} ({z['nhin']}): chỉ thấy xe {z['target']} {100 * a1 / max(1, b1):.0f}% thời gian, đổi loại gương hoặc giờ")
    if r['qua'].get(z['id']): loi.append(f"khung nhìn sau {z['id']} tắt sớm (giây {z['t'] + z['dur']:.1f}): xe {z['target']} tới giây {r['qua'][z['id']]} mới qua mặt xe chính, phải giữ khung tới lúc đó")
    if z['dur'] < 1.8: nhac.append(f"khung nhìn sau {z['id']} hiện {z['dur']} giây, nên từ 2 giây")
    for q in S['zooms']:
        if q is not z and q['t'] < z['t'] + z['dur'] and z['t'] < q['t'] + q['dur']: nhac.append(f"khung nhìn sau {z['id']} hiện cùng lúc với khung {q['id']}: dễ rối")
if r['an']: nhac.append(f"xe không bao giờ hiện ra: {r['an']}")
if er: loi.append(f'lỗi JS: {er[:5]}')
print(f"{len(S['vehicles'])} xe, {len(S['objs'])} vật, {S['rec']['to']} giây, các mốc: {segs}")
for x in nhac: print('NHẮC:', x)
for x in loi: print('LỖI:', x)
print('ĐẠT' if not loi else 'CHƯA ĐẠT'); sys.exit(bool(loi))
