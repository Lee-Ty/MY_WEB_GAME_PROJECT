"""Rút ngắn cảnh 3 trường hợp đã dựng xong, không viết lại bộ sinh (18/12/2026).
python rut_ngan.py canh.json ra.json [--toi 44] [--chua 1.2] [--khong 1,3]

1. Cắt đầu mỗi trường hợp: mô phỏng bằng chính app, tìm khoảng dài nhất ngay sau mốc chuyển cảnh mà
   - không có sự kiện nào (popup, khung phóng to, hiệu ứng, bong bóng, phanh theo giờ, vật hiện, người chờ, xe khác xuất phát, va chạm), chừa thêm --chua giây trước sự kiện đầu tiên;
   - mọi xe đang chạy nằm trên đoạn thẳng (cách góc lịch trình ≥ 7 m), không đứng chờ, không lùi.
   Xe đang chạy được cho xuất phát ngay tại mốc, từ đúng vị trí và tốc độ của nó ở cuối khoảng cắt (điểm đầu mới + các điểm còn lại); mọi mốc sau lùi lên.
2. Rút khoảng đệm: popup trường hợp 3,4 giây, thẻ trường hợp kế tiếp hiện sớm 0,3 giây; LUẬT NÓI GÌ + KẾT QUẢ còn 6,0 giây.
--toi: chỉ cắt đầu tới khi video (kể cả 1 giây tựa đề) còn chừng ấy giây. --khong: số trường hợp không cắt đầu (ví dụ cảnh có đèn tín hiệu theo chu kỳ).
In ra từng khoảng đã cắt. Sau đó chạy kiem_tra.py và chup_luoi.py như mọi cảnh."""
import sys, json, os, math, argparse, copy
from playwright.sync_api import sync_playwright
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
A = argparse.ArgumentParser(); A.add_argument('canh'); A.add_argument('ra'); A.add_argument('--toi', type=float, default=44.0)
A.add_argument('--chua', type=float, default=1.2); A.add_argument('--khong', default='')
a = A.parse_args()
S = json.load(open(a.canh, encoding='utf8'))
KHONG = {int(x) for x in a.khong.split(',') if x}


def cac_moc(S):
    return sorted((c['t'], c['label']) for c in S['cuts'])


def su_kien(S):
    """Mọi mốc giờ của sự kiện (không tính xuất phát của xe)."""
    out = []
    for p in S['popups']: out.append((p['t'], 'popup ' + p['id']))
    for z in S.get('zooms', []): out.append((z['t'], 'khung ' + z['id']))
    for c in S['camera'].get('cues', []): out.append((c['t'], 'camera'))
    for o in S['objs']:
        if o.get('tOn'): out.append((o['tOn'], 'vật hiện ' + o.get('k', '')))
        if o.get('tOff'): out.append((o['tOff'], 'vật tắt'))
    for v in S['vehicles']:
        for f in v.get('fx') or []: out.append((f['t'], f"{f['type']} của {v['id']}"))
        for k in ('brakeAt', 'brakeTo', 'hideAt', 'hlFrom'):
            if v.get(k): out.append((v[k], f'{k} của {v["id"]}'))
        for p in v['pts']:
            if p.get('go'): out.append((p['go'], f'người chờ {v["id"]}'))
    return out


JS = '''([t,T0,T1])=>{S=JSON.parse(t);migrate();stop();reset();seeking=true;const out={buoc:[],va:[]},seen={};
 while(T<T1+1e-6){step();for(const k in pairHit)if(pairHit[k]&&!seen[k]){seen[k]=1;out.va.push(+T.toFixed(2))}
  if(T<T0-1e-6)continue;const ds=[];
  for(const o of sim){if(!o.path||!o.visible)continue;const m=o.path.marks,i=o.i,n=o.v.pts.length;
   const goc=Math.min(i>0&&i<n-1?o.s-m[i]:99,i+1<n-1?m[i+1]-o.s:99);
   ds.push({id:o.v.id,x:+(at(o.path,o.s).x).toFixed(3),y:+(at(o.path,o.s).y).toFixed(3),sp:+(o.sp*3.6).toFixed(2),i,done:o.done,wait:+(o.waitLeft||0).toFixed(2),goc:+goc.toFixed(2),lui:!!o.rev,h:+o.h.toFixed(4)})}
  out.buoc.push({T:+T.toFixed(3),ds})}
 seeking=false;return out}'''


def mo_phong(S, T0, T1):
    with sync_playwright() as p:
        b = p.chromium.launch(); g = b.new_page(); g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(900)
        r = g.evaluate(JS, [json.dumps(S, ensure_ascii=False), T0, T1]); b.close()
    return r


def doi_gio(S, tu, d):
    """Lùi mọi mốc giờ >= tu đi d giây; mốc nằm trong [tu - d, tu) dồn về tu - d."""
    t0 = tu - d
    f = lambda x: x if not x or x < t0 - 1e-9 else round(max(t0, x - d), 3)
    for p in S['popups']: p['t'] = f(p['t'])
    for z in S.get('zooms', []): z['t'] = f(z['t'])
    for c in S['camera'].get('cues', []): c['t'] = f(c['t'])
    for c in S['cuts']: c['t'] = f(c['t'])
    S['score']['t'] = f(S['score']['t'])
    for o in S['objs']:
        for k in ('tOn', 'tOff', 'hlFrom', 'hlTo'):
            if o.get(k): o[k] = f(o[k])
    for v in S['vehicles']:
        if v['start'] >= tu - 1e-9: v['start'] = round(v['start'] - d, 3)
        for k in ('brakeAt', 'brakeTo', 'hideAt', 'hlFrom', 'hlTo', 'skidFrom', 'skidTo'):
            if v.get(k): v[k] = f(v[k])
        for q in v.get('fx') or []: q['t'] = f(q['t'])
        for p in v['pts']:
            if p.get('go'): p['go'] = f(p['go'])
    S['rec']['to'] = round(S['rec']['to'] - d, 3)


def cat_dau(S, Ti, d, trang):
    """Cắt [Ti, Ti+d): xe đang chạy lúc Ti+d xuất phát tại Ti từ vị trí đó."""
    st = {x['id']: x for x in trang}
    for v in S['vehicles']:
        if not (Ti - 1e-6 <= v['start'] < Ti + d - 1e-6): continue
        x = st.get(v['id'])
        if x is None:          # chưa hiện hoặc đã ẩn: cho xuất phát muộn hẳn
            v['start'] = 99999; continue
        P0 = dict(v['pts'][x['i']]); P0.update(x=x['x'], y=x['y'], wait=0); P0.pop('go', None)
        if x['done']:
            h = x['h']; v['pts'] = [dict(P0, v=0), dict(P0, x=round(x['x'] + .05 * math.cos(h), 3), y=round(x['y'] + .05 * math.sin(h), 3), v=2)]
            v['end'] = 'stop'; v['v0kmh'] = 0
        else:
            v['pts'] = [P0] + v['pts'][x['i'] + 1:]; v['v0kmh'] = x['sp']
        v['start'] = Ti
    doi_gio(S, Ti + d, d)


def dai(S):
    return S['rec']['to'] + ((S.get('tuaDe') or {}).get('dai', 1) if (S.get('tuaDe') or {}).get('on') else 0)


bao = []
# --- 2. khoảng đệm: popup trường hợp 3,4 s, thẻ kế tiếp sớm 0,3 s, phần cuối 6,0 s
moc = cac_moc(S)
for (t, n), (t1, _) in reversed(list(zip(moc, moc[1:]))):
    pp = [p for p in S['popups'] if p['theme'] != 'dark' and t < p['t'] < t1]
    if pp and t1 - (pp[-1]['t'] + 3.4) > .45:
        for p in pp: p['dur'] = min(p['dur'], 3.4)
        doi_gio(S, t1, .3); bao.append(f'đệm trước {_} -0,3 s')
cuoi = [p for p in S['popups'] if p['theme'] == 'dark']
T4 = max(c['t'] for c in S['cuts'])
if cuoi and S['rec']['to'] > T4 + 6.0:
    cuoi[-1]['dur'] = min(cuoi[-1]['dur'], round(T4 + 6.0 - cuoi[-1]['t'], 2)); bao.append(f"phần cuối {S['rec']['to'] - T4:.1f} -> 6,0 s"); S['rec']['to'] = round(T4 + 6.0, 2)
# --- 1. cắt đầu các trường hợp, từ trường hợp sau ra trước
moc = [(t, n) for t, n in cac_moc(S) if n.startswith('TRƯỜNG HỢP')]
moc[0] = (0.0, moc[0][1]) if moc[0][0] < .5 else moc[0]
for k in range(len(moc) - 1, -1, -1):
    if dai(S) <= a.toi + .05: break
    Ti, ten = moc[k]
    if (k + 1) in KHONG: bao.append(f'{ten}: bỏ qua theo --khong'); continue
    sk = [t for t, _ in su_kien(S) if t > Ti + .05] + [v['start'] for v in S['vehicles'] if v['start'] > Ti + .05]
    han = min(sk) - a.chua - Ti if sk else 0
    if han < .3: bao.append(f'{ten}: không cắt được (sự kiện đầu tiên ở giây {min(sk) - Ti:.1f} sau mốc)'); continue
    r = mo_phong(S, Ti, Ti + han)
    va = [t for t in r['va'] if Ti <= t <= Ti + han]
    if va: han = min(han, min(va) - Ti - a.chua)
    tot = None
    for b in r['buoc']:
        d = b['T'] - Ti
        if d > han + 1e-6 or d < .3: continue
        if all(x['goc'] >= 7 and not x['wait'] and not x['lui'] and (not x['done'] or True) for x in b['ds']): tot = (d, b['ds'])
    can = dai(S) - a.toi
    if not tot: bao.append(f'{ten}: không có lúc nào mọi xe cùng chạy thẳng'); continue
    d, ds = tot
    if d > can + .05:        # chỉ cắt vừa đủ
        b = min((b for b in r['buoc'] if b['T'] - Ti >= can - 1e-6), key=lambda b: b['T'])
        if all(x['goc'] >= 7 and not x['wait'] and not x['lui'] for x in b['ds']): d, ds = b['T'] - Ti, b['ds']
    d = round(d, 3)
    cat_dau(S, Ti, d, ds)
    bao.append(f'{ten}: cắt đầu {d:.1f} s (giới hạn {han:.1f} s)')
json.dump(S, open(a.ra, 'w', encoding='utf8'), ensure_ascii=False)
for x in bao: print(x)
print(f'video xuất ra {dai(S):.1f} giây')
