"""Hàm chung cho loạt bài an toàn xe máy 48–52: phố đông, xe nền chạy đều (không va nhau), người đi bộ, popup, lưu cảnh."""
import random
from gen_common import *
from ky_thuat import *

CHINH = '#e8503a'                                     # xe chính (xe máy), app tự mặc Sóng chàm
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad', '#5b6b4f', '#8c2f39']
MCOL = ['#1d4fa3', '#2e7d32', '#b71c1c', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457', '#212121', '#0277bd']
R0 = random.Random(48)
j = lambda a: R0.uniform(-a, a)
DAI = {'moto': 2, 'car': 4.4, 'pickup': 5.2, 'bus': 9, 'truck': 7}


def noi(t, dai, chu, kieu='say', ben='tr', **kw):
    return fx('talk', t, dai, text=chu, style=kieu, side=ben, size=1, dx=kw.get('dx', 0), dy=kw.get('dy', 0))


def bo(id, pts, t0, kieu='adult', mau='#3d7e8c', **kw):
    """Người đi bộ. pts: [(x, y, km/h[, giờ đi tiếp])]"""
    p = [P(q[0], q[1], q[2], go=q[3]) if len(q) > 3 else P(*q) for q in pts]
    return veh(id, 'người đi bộ', 'ped', mau, t0, p, keep=False, style=kieu, **kw)


def xe(id, tp, x0, y0, x1, y1, v, t0, ten='xe đi đường', mau=None, **kw):
    """Xe chạy thẳng đều."""
    kw.setdefault('keep', False)
    return veh(id, ten, tp, mau or R0.choice(MCOL if tp == 'moto' else COL), t0, [P(x0, y0, v), P(x1, y1, v)], style='helmet' if tp == 'moto' else None, **kw)


def dung(id, tp, x, y, huong, t0, go=0, v=26, ten='xe dừng chờ', mau=None, xa=110, **kw):
    """Xe đứng chờ, quay mặt theo huong ('up' 'down' 'left' 'right'); go: giờ chạy tiếp (0 = đứng mãi)."""
    dx, dy = {'up': (0, -1), 'down': (0, 1), 'left': (-1, 0), 'right': (1, 0)}[huong]
    if go:
        p = [P(x, y, 0, go=round(go, 2)), P(x + dx * 7, y + dy * 7, v * .8), P(x + dx * xa, y + dy * xa, v)]
        kw.setdefault('end', 'hide')
    else:
        p = [P(x, y, 0), P(x + dx * .05, y + dy * .05, 2)]; kw['end'] = 'stop'
    kw.setdefault('stopLamp', tp != 'moto'); kw.setdefault('keep', False)
    return veh(id, ten, tp, mau or R0.choice(MCOL if tp == 'moto' else COL), t0, p, v0=0, style='helmet' if tp == 'moto' else None, **kw)


def dong(n, t0, truc, c, chieu, v, tu, den, buoc, loai=('moto',), lech=0, xa=118, bo_qua=()):
    """Một dòng xe đều tốc độ v, có sẵn trong khung lúc t0. truc 'v': cột x=c, chieu -1 đi lên, +1 đi xuống; truc 'h': hàng y=c, chieu +1 sang phải.
    tu..den: vị trí dọc trục lúc t0 (m), cách nhau buoc. bo_qua: [(a, b)] quãng vị trí để trống."""
    V, s, i = [], tu, 0
    while s <= den:
        tp = loai[i % len(loai)]
        s0 = s + j(buoc * .1)
        if not any(a <= s0 <= b for a, b in bo_qua) and abs(s0) < xa:
            cc = c + (j(lech) if tp == 'moto' else 0)
            V.append(xe(f'{n}_{i}', tp, cc, s0, cc, chieu * xa, v, t0) if truc == 'v' else xe(f'{n}_{i}', tp, s0, cc, chieu * xa, cc, v, t0))
        s += buoc + max(0, DAI[tp] - 4.4); i += 1
    return V


def the(P1, P2, P3, T4, a, b, c, luat, dieu):
    """Bốn popup. a, b, c: (tiêu đề, thân); luat: (tiêu đề, 3 gạch đầu dòng)."""
    return [pop('p1', P1, 3.5, 'chSai', '✗ TRƯỜNG HỢP 1 · SAI LUẬT', *a), pop('p2', P2, 3.5, 'chSai', '✗ TRƯỜNG HỢP 2 · SAI LUẬT', *b),
            pop('p3', P3, 3.5, 'chDung', '✓ TRƯỜNG HỢP 3 · ĐÚNG LUẬT', *c),
            pop('p4', T4 + .4, 5.6, 'dark', 'LUẬT NÓI GÌ?', luat[0], '\n'.join('• ' + x for x in luat[1]), law='Luật TTATGTĐB 2024 · ' + dieu + LAWNOTE)]


def moc(T2, T3, T4):
    return [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]


def luu(title, mau, ROADS, LIGHTS, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, camzoom=38, B=None, **kw):
    END = round(T4 + 6.4, 1)
    S = scene(title, 'r1', ROADS, LIGHTS, OBJS, V, POPS, moc(T2, T3, T4), (T4 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END, camzoom=camzoom, **kw)
    S['tuaDe']['mau'] = mau
    if B: S['custom'], S['signImg'] = B.custom, B.img
    S['caseBar'] = {'on': True}
    for v in V: v['showSpeed'] = False
    tron_am(S)
    assert not any(v['rec'] for v in V)
    save(S, 'canh.json')
    print(title, len(title), 'ký tự | xe', len(V), dict(T2=T2, T3=T3, T4=T4, END=END))


NGA = lambda dx, dy, mode='crash', t=0, **k: dict({'mode': mode, 't': t, 'dx': dx, 'dy': dy, 'slide': .7, 'spin': .7, 'rider': '#3d7e8c'}, **k)
