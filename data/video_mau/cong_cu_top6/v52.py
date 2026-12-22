"""Video 52 — Trời mưa, xe máy cách xe trước bao xa? XE CHÍNH LÀ XE MÁY, ô tô phía trước dừng gấp vì có người qua đường.
TH1 bám cách 5 m: đâm đuôi. TH2 cách 12 m nhưng vẫn chạy nhanh, bóp phanh cứng: trượt ngã. TH3 giảm tốc, cách xa, phanh sớm: dừng êm."""
from chung_xe_may import *

ROADS = [road('v1', 'v', 0, -230, 240, lanes=2, solid=0, lane='dash')]
X = 5.0
YV = -30                                              # vạch đi bộ
OBJS = [obj('crosswalk', 0, YV, 90, w=3.6, len=14.2), sign('I.423:ab', 'a', 9.6, YV + 5, 2.8), sign('W.224', '', 9.6, 22, 3.0)] + [obj('S', x, y) for x in (1.75, 5.25) for y in (60, 10)] + \
       [obj('S', -x, y, 180) for x in (1.75, 5.25) for y in (-70, 0)]
YT = YV + 5.4                                         # tâm ô tô trước lúc dừng
V = []


def nen(n, t0, tp, go=0):
    """Dòng xe hai chiều. Làn trái chiều đi lên và chiều ngược lại dừng nhường ở vạch từ giây tp."""
    V = []
    for i, (t, x, y) in enumerate([('car', 1.5, 0), ('moto', 3.1, 2.4), ('moto', .9, 5.2), ('car', 1.5, 10.2), ('moto', 3.15, 9.6), ('car', 1.5, 17), ('moto', 3.1, 16.6), ('moto', 2.2, 22)]):
        ys = YV + 3.4 + DAI[t] / 2 + y; v = 34 / 3.6; te = tp - t0 + .2 + i * .25      # chạy đều rồi dừng êm ở ys
        V.append(veh(f'{n}_t{i}', 'xe làn trái', t, R0.choice(MCOL if t == 'moto' else COL), t0, [P(x, ys + v * te + 8, 34), P(x, ys, 34, **({'go': round(go + .3 * i, 2)} if go else {}))] + ([P(x, -225, 28)] if go else []),
                     end='hide' if go else 'stop', keep=False, style='helmet' if t == 'moto' else None))
    for i, (t, x, y) in enumerate([('moto', 1.0, 0), ('car', 1.6, 4.4), ('moto', 3.4, .6), ('car', 5.0, 1.2), ('moto', 3.4, 5), ('moto', 6.7, 3), ('car', 1.6, 11), ('car', 5.0, 8), ('moto', 3.4, 10)]):
        ys = YV - 3.4 - DAI[t] / 2 - y; v = 34 / 3.6; te = tp - t0 - .5 + i * .2
        V.append(veh(f'{n}_d{i}', 'xe chiều ngược lại', t, R0.choice(MCOL if t == 'moto' else COL), t0, [P(-x, ys - v * te - 8, 34), P(-x, ys, 34, **({'go': round(tp + 13.6 + .4 * i, 2)} if go else {}))] + ([P(-x, 225, 28)] if go else []),
                     end='hide' if go else 'stop', keep=False, style='helmet' if t == 'moto' else None))
    # xe ngược chiều đã qua vạch từ trước
    for k, (x, v) in enumerate(((-1.6, 34), (-3.4, 35), (-4.9, 34), (-6.75, 34))):
        V += dong(f'{n}_x{k}', t0, 'v', x, 1, v, YV + 4 - 34 / 3.6 * 1.2 + k * 2, YV + 85, 13 if k in (0, 2) else 8.5, ('car', 'moto') if k == 2 else ('car',) if k == 0 else ('moto',), xa=230, lech=.06)
    return V


def nguoi(n, t0, tp, ve=99):
    """Người qua đường: bước xuống làn phải đúng lúc ô tô phanh."""
    return [bo(f'{n}_p1', [(10.2, YV + .2, 5), (-9.6, YV + .2, 5)], tp - 1.3, 'nonla', '#7d5a3c'), bo(f'{n}_p2', [(10.9, YV - .7, 5), (-9.6, YV - .7, 5)], tp - 1.2, 'child', '#d7574b')]


def oto(id, t0, v, tp, go=0, **kw):
    """Ô tô phía trước: chạy đều v, phanh gấp lúc tp, dừng ở YT. Trả về (xe, y lúc t0)."""
    y0 = YT + quang_phanh(v) + v / 3.6 * (tp - t0)
    return veh(id, 'ô tô phía trước', 'car', '#2f5fa8', t0, [P(X, y0, v), P(X, -225, v)], keep=False, **phanh(tp, go), **kw), y0


# ---------- TH1 ----------
T1 = 0
VN = 40; G1 = 5; TP1 = 4.3
V += nen('l1', T1, TP1) + nguoi('l1', T1, TP1)
o, y0 = oto('l1_o', T1, VN, TP1); V.append(o)
u = VN / 3.6
V.append(veh('r1', 'TRƯỜNG HỢP 1: bám sát đuôi ô tô', 'moto', CHINH, T1, [P(X, y0 + 2.2 + 1 + G1, VN), P(X, -225, VN)], main=True, keep=False, style='helmet', **phanh(TP1 + .7),
             fall=NGA(2.0, .8), fx=[thuoc(.8, 4.2, 'l1_o', 'do'), fx('x', TP1 + 2.6, 2.8)]))
P1 = round(TP1 + 3.1, 2)
# ---------- TH2 ----------
T2 = round(P1 + 3.9, 2)
G2 = 12; TP2 = T2 + 3.9
V += nen('l2', T2, TP2) + nguoi('l2', T2, TP2)
o, y0 = oto('l2_o', T2, VN, TP2); V.append(o)
V.append(veh('r2', 'TRƯỜNG HỢP 2: vẫn chạy nhanh, bóp phanh cứng', 'moto', CHINH, T2, [P(X, y0 + 2.2 + 1 + G2, VN), P(X, -225, VN)], main=True, keep=False, style='helmet', **phanh(TP2 + .7),
             fall=NGA(1.7, -3.4, 'time', TP2 + 1.35), fx=[thuoc(T2 + .7, 3.2, 'l2_o', 'do'), noi(TP2 + .8, 1.6, 'Trượt rồi!', 'angry', 'bl'), fx('x', TP2 + 2.6, 2.8)]))
P2 = round(TP2 + 3.1, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.9, 2)
V3 = 30; G3 = 24; TP3 = T3 + 3.7; GO = TP3 + 6.6
V += nen('l3', T3, TP3, go=GO + .2) + nguoi('l3', T3, TP3)
o, y0 = oto('l3_o', T3, V3, TP3, go=GO); V.append(o)
YD3 = YT + 2.2 + 1 + 6                                # xe chính dừng cách đuôi ô tô 6 m
V.append(veh('r3', 'TRƯỜNG HỢP 3: chậm lại, cách xa, phanh sớm', 'moto', CHINH, T3, [P(X, y0 + 2.2 + 1 + G3, V3), P(X, YD3 + 13, V3), P(X, YD3 + 5, 20), P(X, YD3, 11, go=GO + 1.0), P(X, YD3 - 10, 20), P(X, -225, 28)], main=True, keep=False, style='helmet',
             fx=[thuoc(T3 + .7, 3.0, 'l3_o', 'xanh'), fx('v', TP3 + 3.8, 3.0)]))
P3 = round(TP3 + 4.4, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Bám sát đuôi trên đường ướt', 'Chạy 40 km/h, mỗi giây đi 11 mét. Cách 5 mét thì chưa kịp bóp phanh đã đụng.'),
           ('Có cách xa hơn, vẫn quá nhanh', 'Đường ướt mà bóp phanh cứng thì bánh trượt. Khoảng cách này chưa đủ để phanh từ từ.'),
           ('Chậm lại, cách xa, phanh sớm', 'Thấy đèn phanh xe trước là nhả ga, phanh đều cả hai tay. Xe dừng êm, còn dư chỗ.'),
           ('Chạy xe máy trời mưa', ['Theo luật, giữ khoảng cách an toàn với xe trước.', 'Trời mưa, đường trơn: phải giảm tốc độ.', 'Mưa làm hạn chế tầm nhìn: bật đèn chiếu sáng.']), 'Điều 12, Điều 20')
Z = 38
CUES = []
for t0, tp, r, o in ((T1, TP1, 'r1', 'l1_o'), (T2, TP2, 'r2', 'l2_o'), (T3, TP3, 'r3', 'l3_o')):
    CUES += [bam(t0, Z - (4 if r == 'r3' else 0), r), cue(round(tp + .3, 2), 3.5, YT + (3 if r != 'r3' else 5), Z, trans=1.2)]
ZOOMS = [khung_nguy('z1', TP1 - .6, 1.7, 'point', 'NGƯỜI QUA ĐƯỜNG', x=8, y=YV + .4, mag=1.7, px=24, py=27)]
luu('MƯA: CÁCH XE TRƯỚC BAO XA?', 'hoe', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z, env={'rain': 'light', 'slow': False, 'time': 'day', 'thunder': False})
S = json.load(open('canh.json', encoding='utf8')); S['camera']['offY'] = -4; save(S, 'canh.json')
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [[7, -33, 11, -12]] (bỏ cây che xe, mỗi ô x0, y0, x1, y1)
