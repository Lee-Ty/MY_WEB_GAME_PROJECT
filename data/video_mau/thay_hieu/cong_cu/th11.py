"""Thầy Hiếu, bài riêng số 11 — Trước khi lùi: nhìn những đâu? Xe chính là ô tô đỗ trong sân, đầu xe quay vào nhà (sang phải), lùi ra đường (sang trái). Một em nhỏ ngồi chơi sát sau đuôi xe.
TH1 lên xe lùi luôn: dừng hình trước khi chạm. TH2 chỉ nhìn camera lùi: em nhỏ ngồi ở góc khuất cạnh đuôi, dừng hình. TH3 đi một vòng quanh xe, thấy em nhỏ, đưa em vào hiên, rồi mới lùi chậm.
KHÔNG BAO GIỜ để xe chạm em nhỏ (dừng hình như v60.py)."""
from thc import *
from v60 import vi_tri

ROADS = [road('v1', 'v', 0, -140, 140, lanes=1, solid=0, center='dash')]
U_ = U
XX, YS = 14.6, 0.0                                     # tâm xe đỗ trong sân; đuôi xe ở x = 12,4
OBJS = [obj('driveway', 12.0, YS, 0, w=16.2, len=9.5, label='', arrow='none'), obj('building', 22.6, YS, w=6, len=15, color='#c9694f', sign='NHÀ', front=-1, style=''),
        obj('tree', 9.6, -7.6, size=.8), obj('S', 1.75, 34), obj('S', -1.75, -34, 180)]
V = []


def nen(n, t0, trong=()):
    return dong(n + '_x', t0, 'v', -1.8, 1, 32, -135, 50, 17, ('car', 'moto', 'moto'), lech=.1, xa=138) + dong(n + '_u', t0, 'v', 1.8, -1, 32, -60, 135, 18, ('moto', 'car', 'moto'), lech=.1, xa=138, bo_qua=trong) + [park(f'{n}_xm', 17.2, 3.6, MCOL[1], 'right', 'moto', start=t0, stopLamp=False, name='xe máy dựng trong sân')]


def em(n, t0, x, y, **kw):
    return veh(f'{n}_em', 'em nhỏ ngồi chơi sau xe', 'ped', '#e8a13a', t0, [P(x, y, 0), P(x - .02, y, 1)], end='stop', v0=0, keep=False, style='child', **kw)


def lui(id, ten, t0, tl, v=9, xa=9, **kw):
    """Xe đỗ đầu quay vào nhà, lùi thẳng ra đường từ giây tl. Nhích tới nửa mét trong lúc màn hình còn tối để app biết đầu xe hướng nào, rồi điểm kế tiếp nằm phía đuôi thì xe lùi (engine.md mục 3)."""
    return veh(id, ten, 'car', CHINH, t0, [P(XX - .55, YS, 9), P(XX + 3.4, YS, 9), P(XX - xa + 5, YS, v), P(XX - xa - 4, YS, v)], main=True, keep=False, revBeep='on', revVol=.3, squeal='off', brakeAt=round(t0 + .2, 2), brakeTo=round(tl, 2), **kw)


# ---------- TH1 ----------
T1 = 0
L1_ = 2.6
F1 = L1_ + 1.5
V += nen('l1', T1) + [em('l1', T1, 9.0, .3)]
V.append(lui('r1', 'TRƯỜNG HỢP 1: lên xe là lùi luôn', T1, L1_, fx=[noi(.7, 'Trễ rồi, lùi luôn', 'think', 'tr', 1.7)]))
P1 = round(F1 + 2.6, 2)
# ---------- TH2 ----------
T2 = round(P1 + GAP3, 2)
L2_ = T2 + 3.4
F2 = L2_ + 1.5
V += nen('l2', T2) + [em('l2', T2, 9.1, 1.15)]
V.append(lui('r2', 'TRƯỜNG HỢP 2: chỉ nhìn camera lùi', T2, L2_, fx=[noi(T2 + 1.0, 'Camera thấy trống mà', 'think', 'tr', 1.9)]))
P2 = round(F2 + 2.6, 2)
# ---------- TH3 ----------
T3 = round(P2 + GAP3, 2)
THAY = T3 + 3.5                                        # tài xế đi vòng ra sau, thấy em nhỏ
L3_ = T3 + 8.6
V += nen('l3', T3, [(U_(32) * (L3_ + .5 - T3) - 6, U_(32) * (L3_ + 7 - T3))])
V = [v for v in V if not (v['id'].startswith('l3_x_') and -12 < v['pts'][0]['y'] + U_(32) * (L3_ + 3 - T3) < 0)]
V.append(veh('l3_em', 'em nhỏ ngồi chơi sau xe', 'ped', '#e8a13a', T3, [P(9.0, .3, 0, go=round(THAY + .8, 2)), P(9.6, -2.5, 5), P(14, -2.8, 5.5), P(18.6, -2.6, 5.5)], end='stop', v0=0, keep=False, style='child'))
V.append(bo('l3_tx', [(13.8, 2.0, 5), (12.0, 2.1, 5.2), (8.3, 1.8, 5), (7.6, .9, 4, round(THAY + 1.9, 2)), (9.0, -1.8, 5), (14.8, -1.75, 5.5), (15.1, -1.6, 4)], T3 + .2, 'adult', '#1b3a6b', hideAt=round(L3_ - 1.2, 2), fx=[noi(THAY + .1, 'Con vào hiên chơi nha', 'say', 'tl', 2.0)]))
V.append(lui('r3', 'TRƯỜNG HỢP 3: đi một vòng quanh xe rồi mới lùi', T3, L3_, v=2.6, xa=10, fx=[nhin(L3_ - 1.0, 1.0, 'guong', 'right'), fx('v', L3_ + 1.0, 2.8)]))
P3 = round(L3_ + 1.6, 2)
T4 = round(P3 + GAP3, 2)
Z = 44
CUES = [cue(t, 11.8, 3.2, Z) for t in (0, T2, T3)]
ZOOMS = [khung_nguy('z1', 1.0, F1 + 1.4 - 1.0, 'l1_em', 'EM NHỎ NGỒI SAU ĐUÔI XE', mag=1.7, px=30, py=77),
         khung_nguy('z2', T2 + 2.4, F2 + 1.4 - T2 - 2.4, 'l2_em', 'GÓC CAMERA KHÔNG THẤY', mag=1.7, px=30, py=77),
         zoom('z3', T3 + 1.5, 2.6, 9.8, .6, mag=1.4, caption='ĐI MỘT VÒNG QUANH XE', color='#2fd17a', px=30, py=77, size=38)]
POPS = [(P1, 'Trẻ ngồi thấp hơn kính sau', 'Trên ghế lái, bạn không có cách nào thấy được.'), (P2, 'Camera chỉ thấy một phần', 'Sát góc đuôi xe là chỗ camera bỏ sót.'), (P3, 'Đi một vòng, chỉ mất mười giây', 'Thấy trống cả bốn phía rồi mới lên xe, lùi chậm.')]
LUAT = ('Trước khi lùi, nhìn những đâu?', '• Theo luật, phải quan sát phía sau và báo lùi.\n• Chỉ lùi khi thấy không có gì nguy hiểm.\n• Nhà có trẻ nhỏ: đi một vòng quanh xe trước.', 'Luật TTATGTĐB 2024 · Điều 16')


def dong_bang(S, tf, n, r):
    ids = [r]; save(S, '_db.json'); q = vi_tri('_db.json', tf, ids)
    v = next(v for v in S['vehicles'] if v['id'] == r); x, y, h = q[r]; w = json.loads(json.dumps(v)); w['id'] = r + 'f'; w['start'] = round(tf, 2); v['hideAt'] = round(tf, 2)
    w['pts'] = [P(x, y, 0), P(x + math.cos(h) * .06, y + math.sin(h) * .06, 1)]; w.update(end='stop', v0=0, v0kmh=0, stopLamp=True, revBeep='off', fx=[fx('x', tf + .8, 2.8)], name=v['name'] + ' (dừng hình)'); S['vehicles'].append(w)


if __name__ == '__main__':
    ket('TRƯỚC KHI LÙI: NHÌN NHỮNG ĐÂU?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('tim', toc=False)); xong()
    S = json.load(open('canh.json', encoding='utf8')); dong_bang(S, F1, 'l1', 'r1'); dong_bang(S, F2, 'l2', 'r2')
    for z in S['zooms']: z['line'] = False
    save(S, 'canh.json'); print('P', P1, P2, P3, 'F', F1, F2, 'L3', L3_)
# Sinh nhà cây: bocay.json = [[4,-10,22,10]]
