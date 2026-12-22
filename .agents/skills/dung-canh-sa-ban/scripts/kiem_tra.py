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
if S['rec'].get('rate') != 20: nhac.append('rec.rate khác 20 (app tự nâng lên 20 khi mở)')
thieu = {o['sid'] for o in S['objs'] if o['k'] == 'sign' and o['sid'].startswith('x')} - set(S.get('signImg') or {})
if thieu: loi.append(f'biển tự tạo thiếu ảnh: {thieu}')
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); er = []
    g.on('pageerror', lambda e: er.append(str(e))); g.on('dialog', lambda d: d.accept())
    g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(900)
    r = g.evaluate('''t=>{S=JSON.parse(t);migrate();stop();reset();renderVideo(false);seeking=true;const va=[],seen={},mx={},xe={},m=[];
      const bien=S.objs.filter(o=>o.k=='sign'&&!signDef(o)).map(o=>o.sid);
      while(T<S.rec.to){step();for(const k in pairHit)if(pairHit[k]&&!seen[k]){seen[k]=1;va.push([+T.toFixed(2),k])}
        for(const o of sim)if(o.visible){mx[o.v.id]=Math.max(mx[o.v.id]||0,Math.round(o.sp*3.6));xe[o.v.id]=1}}
      seeking=false;return{va,mx,bien,an:S.vehicles.filter(v=>!xe[v.id]).map(v=>v.id)}}''', txt)
    b.close()
cho = {tuple(sorted(x.split('|'))) for x in a.va.split(',') if x}; co = {tuple(sorted(k.split('|'))) for _, k in r['va']}
for t, k in r['va']: print(f'va chạm giây {t}: {k}')
if co - cho: loi.append(f'va chạm ngoài ý muốn: {sorted(co - cho)}')
if cho - co: loi.append(f'va chạm cố ý KHÔNG xảy ra: {sorted(cho - co)}')
if a.toc:
    q = {k: v for k, v in r['mx'].items() if v > a.toc + 1}
    if q: loi.append(f'xe vượt {a.toc:.0f} km/h: {q}')
if r['bien']: loi.append(f"mã biển không có trong app: {set(r['bien'])}")
if r['an']: nhac.append(f"xe không bao giờ hiện ra: {r['an']}")
if er: loi.append(f'lỗi JS: {er[:5]}')
print(f"{len(S['vehicles'])} xe, {len(S['objs'])} vật, {S['rec']['to']} giây, các mốc: {segs}")
for x in nhac: print('NHẮC:', x)
for x in loi: print('LỖI:', x)
print('ĐẠT' if not loi else 'CHƯA ĐẠT'); sys.exit(bool(loi))
