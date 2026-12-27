"""Bài 34: vá bản _5 (người dùng tự lưu) thành _6 theo yêu cầu 18/12/2026: đường thật đông; TH1, TH2 gây kẹt; TH3 xe sau chuyển làn đi qua.
Giữ nguyên xe chính, người, giờ, popup; thay toàn bộ xe nền. TH1: làn phải đứng sau xe chính, làn trái nhích 4 km/h.
TH2: xe buýt lách ra kẹt chéo, khóa cả hai làn. TH3: xe làn phải xi nhan, nhập làn trái xen kẽ, qua xe chính rồi về làn.
python va34.py <bản _5.json> <ra.json>"""
import json, sys
from t20 import *

S = json.load(open(sys.argv[1], encoding='utf8'))
G = {v['id']: v for v in S['vehicles']}
L1, L2 = 1.75, 5.25
T2, T3 = [c['t'] for c in S['cuts']][1:3]
DAI = {'car': 4.4, 'truck': 7, 'bus': 9, 'moto': 2, 'pickup': 5.3}
TEN = {'car': 'xe con', 'truck': 'xe tải', 'bus': 'xe buýt', 'moto': 'xe máy', 'pickup': 'xe bán tải'}
V, _i = [], [0]


def mau(tp):
    _i[0] += 1
    return (MCOL if tp == 'moto' else COL)[(_i[0] * 3) % 8]


def them(n, tp, t0, pts, **kw):
    if tp == 'moto':
        kw.setdefault('style', 'helmet')
    kw.setdefault('keep', False)
    V.append(veh(f'{n}{len(V)}', TEN[tp], tp, mau(tp), t0, pts, **kw))
    return V[-1]


def day(ds, y, ho):
    """Toạ độ tâm của dãy xe nối nhau từ y trở xuống (y tăng dần), cách nhau `ho` mét."""
    for tp in ds:
        yield tp, y + DAI[tp] / 2
        y += DAI[tp] + ho


def nguoc(n, t0, dai, v=30):
    """Hai làn ngược chiều đông xe, vẫn chạy được."""
    for x, ds, y0, ho in ((-L1, ['car', 'car', 'truck', 'car', 'pickup', 'car', 'bus', 'car'], 50, 8), (-L2, ['moto', 'car', 'moto', 'moto', 'pickup', 'car', 'moto', 'truck'], 44, 7)):
        y, k = y0, 0
        while y > -(40 + v / 3.6 * dai):
            tp = ds[k % len(ds)]
            them(f'{n}_n', tp, t0, [P(x - (.5 if tp == 'moto' else 0), round(y - DAI[tp] / 2, 2), v), P(x - (.5 if tp == 'moto' else 0), 160, v)])
            y -= DAI[tp] + ho; k += 1


def truoc(n, t0, y):
    """Xe phía trước xe chính, chạy thoát trước khi xe chính dừng."""
    for x, ds, yy, v in ((L2, ['car', 'moto', 'truck', 'car', 'car'], y, 36), (L1, ['moto', 'car', 'car', 'pickup', 'car'], y + 5, 36)):
        for k, tp in enumerate(ds):
            yy -= DAI[tp] + 6
            them(f'{n}_t', tp, t0, [P(x, round(yy, 2), v), P(x, -260, v)])


def dung(n, tp, x, yd, td, t0, v, **kw):
    """Đứng hẳn ở yd lúc td, giảm tốc êm."""
    m = v / 3.6
    return them(n, tp, t0, [P(x, round(yd + m * (td - t0 - m / 8), 2), v), P(x, round(yd, 2), v)], end='stop', **kw)


def coi(*t):
    return [fx('horn', round(x, 2), .8) for x in t]


# ---------- TH1 ----------
nguoc('l1', 0, 14); truoc('l1', 0, 26)
S1 = 6.9
for k, (tp, y) in enumerate(day(['car', 'truck', 'car', 'bus', 'car', 'pickup'], -2.4, 1.9)):
    kw = {0: dict(fx=[*coi(8.0, 11.2), noi(10.4, 'Dừng giữa đường vậy trời?!', 'angry', 'bl', 2.6)]), 3: dict(fx=coi(9.2, 12.2))}.get(k, {})
    dung('l1_p', tp, L2, y, S1 + .6 + k * .3, 0, 26, **kw)
    V[-1]['pts'][-1]['sig'] = 'L'
for k, (tp, y) in enumerate(day(['car', 'car', 'truck', 'car', 'car', 'bus', 'car', 'car'], 24, 2.6)):      # làn trái: nhích từng chút
    ts = 6.4 + k * .12
    them('l1_c', tp, 0, [P(L1, round(y, 2), 26), P(L1, round(y - 26 / 3.6 * ts, 2), 26), P(L1, -260, 4)])
for k, y in enumerate((24, 33, 47, 58)):                                                                      # xe máy luồn giữa hai làn
    them('l1_m', 'moto', 0, [P(3.5, y, 26), P(3.5, y - 7.2 * 6, 26), P(3.5, -260, 7)])
# ---------- TH2 ----------
nguoc('l2', T2, 17); truoc('l2', T2, 0)
S2 = T2 + 5.9
yb = -14.4
b = them('l2_bus', 'bus', T2, [P(L2, 24, 24), P(L2, yb + 10.5, 24, sig='L'), P(3.75, yb, 12, sig='L')], end='stop',
         fx=[*coi(S2 + 2.6, S2 + 6.2), noi(S2 + 7.4, 'Lách không nổi, kẹt cứng rồi!', 'angry', 'bl', 2.6)])
for k, (tp, y) in enumerate(day(['car', 'truck', 'car', 'pickup', 'car'], yb + 7.4, 1.8)):
    dung('l2_p', tp, L2, y, S2 + 2.6 + k * .3, T2, 26, fx=coi(S2 + 4.2) if k == 1 else [])
for k, (tp, y) in enumerate(day(['car', 'car', 'truck', 'car', 'pickup', 'car'], yb + 3.0, 1.8)):
    dung('l2_c', tp, L1, y, S2 + 2.0 + k * .3, T2, 26, fx=coi(S2 + 3.2, S2 + 7.0) if k == 0 else [])
for k, y in enumerate((yb + 10.5, yb + 13.2, yb + 21, yb + 24)):
    dung('l2_m', 'moto', 3.5, y, S2 + 3.0 + k * .3, T2, 24)
# ---------- TH3: hai làn nhập một, đi qua xe chính ----------
nguoc('l3', T3, 22); truoc('l3', T3, 0)
G3 = next(p['go'] for p in G['r3']['pts'] if p.get('go'))
v3, m3 = 20, 20 / 3.6
ds = [('car', 1), ('car', 2), ('moto', 1), ('truck', 2), ('car', 1), ('moto', 2), ('car', 2), ('pickup', 1), ('car', 2), ('moto', 1), ('car', 2), ('car', 1), ('truck', 2), ('car', 1), ('car', 2), ('car', 1)]
for (tp, y), (_, lan) in zip(day([t for t, _ in ds], 12, 3.7), ds):
    y = round(y, 2)
    if lan == 1:
        them('l3_c', tp, T3, [P(L1, y, v3), P(L1, -34, v3), P(L1, -260, 30)])
        continue
    ve = y - m3 * (G3 - T3) < -32                         # đã qua hẳn xe chính trước lúc xe chính đi tiếp thì về làn phải
    pts = [P(L2, y, v3)] + ([P(L2, 14, v3, sig='L')] if y > 16 else []) + [P(L2, 4, v3, sig='L'), P(L1, -9, v3)]
    pts += [P(L1, -33, v3, sig='R'), P(L2, -47, 26), P(L2, -260, 38)] if ve else [P(L1, -34, v3), P(L1, -260, 30)]
    them('l3_p', tp, T3, pts)

S['vehicles'] = [v for v in S['vehicles'] if not (v['id'][:3] in ('l1_', 'l2_', 'l3_') and v['type'] != 'ped')] + V
# ---------- máy quay: lùi ra cho thấy cả hàng xe phía sau ----------
S['camera']['cues'] = [bam(0, 40, 'r1'), cue(S1 + .1, 1.5, -4, 27, 1.5), bam(T2, 40, 'r2'), cue(S2 + 1.2, 1.5, -20, 27, 1.5),
                       bam(T3, 40, 'r3'), cue(T3 + 5.4, 1.5, -18, 30, 1.4), dict(bam(G3 + 1.2, 32, 'r3'), trans=1.4)]
for z in S['zooms']:
    if z['id'] == 'z4':
        z['px'] = 30
bien = [(o['x'], o['y']) for o in S['objs'] if o['k'] == 'sign']
S['objs'] = [o for o in S['objs'] if not (o['k'] == 'tree' and o['x'] > 0 and (any(abs(o['y'] - y) < 5 for _, y in bien) or -32 < o['y'] < -17))]
for f in G['r2']['fx']:
    if '1 giờ sau' in f.get('text', ''):
        f['side'], f['dy'] = 'tr', -2.6                                   # tránh khung phóng to
TH = {p['id']: p for p in S['popups']}
TH['p1']['body'] = 'Biển 2 gạch cấm cả dừng lẫn đỗ. Dừng 1 phút cũng đủ làm cả hàng xe phía sau kẹt lại.'
TH['p2']['body'] = 'Tắt máy, khóa xe, ngồi chờ là ĐỖ xe, mà đoạn này cấm đỗ. Một xe đỗ sai, cả phố kẹt theo.'
TH['p3']['body'] = 'Máy vẫn nổ, kéo phanh tay, nhận túi hàng rồi đi. Xe sau chuyển làn đi qua, đường vẫn thông.'
assert len({v['id'] for v in S['vehicles']}) == len(S['vehicles'])
save(S, sys.argv[2])
print(len(S['vehicles']), 'xe và người', dict(T2=T2, S2=S2, T3=T3, G3=G3))
