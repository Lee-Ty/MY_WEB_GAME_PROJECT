# Video 10 — Đèn xanh tròn, rẽ trái: Lần 1 rẽ luôn, Lần 2 chờ xe ngược chiều nhưng ép người đi bộ, Lần 3 nhường cả hai
from gen_common import *

STOP = 13.2
XW = -10.3          # tâm vạch người đi bộ nhánh phía tây
ROADS = [road('v1', 'v', 0, -120, 120, lanes=2, solid=18), road('h1', 'h', 0, -110, 110, lanes=2, solid=18)]
G, R = [{"t": 0, "c": "G"}], [{"t": 0, "c": "R"}]
LIGHTS = {"v1_h1": light(G, G, R, R)}
OBJS = [obj('SL', 1.75, 22), obj('SR', 5.25, 22), obj('SL', 1.75, 46), obj('SR', 5.25, 46),
        obj('SL', -1.75, -22, 180), obj('SR', -5.25, -22, 180)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']


def oncoming(n, t0, last=6.0):
    """Dòng xe đi thẳng ngược chiều (đi xuống), chạy tới khoảng t0+last."""
    V, specs = [], [(-1.75, 'car', 36, 0.0), (-5.6, 'moto', 32, 0.4), (-4.6, 'moto', 30, 1.6), (-1.75, 'car', 36, 2.1),
                    (-5.5, 'moto', 31, 3.0), (-1.75, 'car', 36, 4.2), (-5.0, 'moto', 32, 5.0)]
    for i, (x, tp, vv, st) in enumerate(specs):
        if st > last:
            continue
        V.append(veh(f'{n}_d{i}', 'xe đi thẳng ngược chiều', tp, (COL if tp == 'car' else MCOL)[i % 5], t0 + st,
                     [P(x, -40, vv), P(x, 120, vv)], style='helmet' if tp == 'moto' else None))
    return V


def waiting(n, t0):
    """Xe chờ đèn đỏ ở hai nhánh ngang và xe đi cùng chiều ở làn phải."""
    return [park(f'{n}_hw1', -STOP - 2.2, 1.75, COL[3], 'right', start=t0, stopLamp=False),
            park(f'{n}_hw2', -STOP - 1.0, 5.4, MCOL[2], 'right', 'moto', start=t0, stopLamp=False),
            park(f'{n}_he1', STOP + 2.2, -1.75, COL[1], 'left', start=t0, stopLamp=False),
            park(f'{n}_he2', STOP + 1.0, -5.4, MCOL[5], 'left', 'moto', start=t0, stopLamp=False),
            veh(f'{n}_cp', 'xe máy đi thẳng làn phải', 'moto', MCOL[0], t0 + 0.6, [P(5.6, 34, 30), P(5.6, -120, 32)],
                style='helmet')]


def peds(n, t0, tw):
    """Người đi bộ băng qua vạch ở nhánh phía tây (nơi xe rẽ trái sẽ đi vào), bắt đầu bước lúc tw."""
    out = []
    for i, (dx, y0, col) in enumerate([(-0.7, -8.6, '#2b2f3a'), (0.6, -9.4, '#7a3b8f'), (-0.1, -10.2, '#b04a2b')]):
        out.append(veh(f'{n}_ped{i}', 'người đi bộ qua đường', 'ped', col, t0,
                       [P(XW + dx, y0, 0, wait=0, go=tw + i * 0.35), P(XW + dx, 9.5, 6), P(XW + dx, 14, 6)],
                       style='adult', v0=0, hl=True, hlFrom=tw, hlTo=tw + 3, hlColor='#ffd21f'))
    return out


V = []
# ---------- LẦN 1: rẽ trái luôn, không nhường xe ngược chiều ----------
V += oncoming('l1', 0) + waiting('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: rẽ trái luôn', 'car', '#e8503a', 0,
             [P(1.75, 34, 30), P(1.75, 15, 26, sig='L'), P(1.2, 6, 20, sig='L'), P(-3.5, -1.4, 20, sig='L'),
              P(-9, -1.75, 24), P(-120, -1.75, 30)], main=True, keep=False, fx=[fx('x', 7.4, 3.0)]))
# ---------- LẦN 2: chờ xe ngược chiều, rồi rẽ nhanh ép người đi bộ ----------
T2 = 11.6
V += oncoming('l2', T2, 3.5) + waiting('l2', T2) + peds('l2', T2, T2 + 7.0)
V.append(veh('r2', 'TRƯỜNG HỢP 2: chờ xe ngược chiều nhưng ép người đi bộ', 'car', '#e8503a', T2,
             [P(1.75, 34, 30), P(1.75, 12, 22, sig='L'), P(1.5, 5.6, 10, sig='L', go=T2 + 8.0),
              P(-3.5, -1.3, 22, sig='L'), P(-7.4, -1.75, 24), P(-120, -1.75, 30)], main=True, keep=False,
             skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 10.3, brakeTo=0,
             fx=[fx('x', T2 + 11.2, 3.0), fx('horn', T2 + 10.3, 0.6)]))
V[-1 - 0]['fx'].append(fx('talk', T2 + 10.6, 2.4, text='Ơ kìa!!!', style='angry', side='tl', size=1, dx=0, dy=0))
# ---------- LẦN 3: chờ xe ngược chiều, rồi chờ người đi bộ qua hết ----------
T3 = 27.0
V += oncoming('l3', T3, 3.5) + waiting('l3', T3) + peds('l3', T3, T3 + 7.0)
V.append(veh('r3', 'TRƯỜNG HỢP 3: nhường xe ngược chiều và người đi bộ', 'car', '#e8503a', T3,
             [P(1.75, 34, 30), P(1.75, 12, 22, sig='L'), P(1.5, 5.6, 10, sig='L', go=T3 + 8.0),
              P(-3.4, -1.2, 12, sig='L', go=T3 + 14.6), P(-7.4, -1.75, 20), P(-120, -1.75, 30)], main=True, keep=False,
             fx=[fx('look', T3 + 10.0, 2.6, side='left'), fx('v', T3 + 16.6, 3.0)]))
POPS = [
    pop('p1', 8.0, 3.2, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Rẽ trái luôn, không nhường xe đi thẳng ngược chiều',
        'Đèn xanh tròn cho cả hai chiều cùng đi. Xe rẽ trái phải chờ xe đi thẳng ngược chiều qua hết.'),
    pop('p2', T2 + 11.7, 3.2, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Chờ được xe ngược chiều, lại ép người đi bộ',
        'Đường bạn rẽ vào có người đang đi trên vạch. Rẽ nhanh cho kịp là ép người đi bộ, phải phanh gấp.'),
    pop('p3', T3 + 17.0, 3.8, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Nhường xe ngược chiều, rồi nhường người đi bộ',
        'Tiến vào giữa nút chờ xe đi thẳng qua hết, nhìn vạch đi bộ phía sẽ rẽ vào, người qua hết mới đi.'),
    pop('p4', 48.6, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Rẽ trái: nhường xe ngược chiều VÀ người đi bộ',
        '• Đèn xanh tròn: được rẽ trái nhưng không được ưu tiên.\n• Nhường xe đi thẳng ngược chiều.\n• Nhường người đi bộ trên vạch ở đường sắp rẽ vào.',
        law='Luật TTATGTĐB 2024 · Điều 15 (chuyển hướng xe)' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 48.2, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, -2.5, -5, 34), cue(T2, -2.5, -5, 34), cue(T3, -2.5, -5, 34)]
ZOOMS = [zoom('z1', 2.0, 2.2, -1.75, -14, caption='XE ĐI THẲNG NGƯỢC CHIỀU', color='#ffd21f'),
         zoom('z2', T2 + 9.0, 2.4, XW, -4, caption='NGƯỜI ĐI BỘ TRÊN VẠCH', color='#ff4d4f'),
         zoom('z3', T3 + 11.0, 2.4, XW, -1, caption='CHỜ NGƯỜI QUA HẾT', color='#2fd17a')]
S = scene('ĐÈN XANH TRÒN, MUỐN RẼ TRÁI · LẦN 3 MỚI ĐÚNG', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (48.8, [('TRƯỜNG HỢP 1', False), ('TRƯỜNG HỢP 2', False), ('TRƯỜNG HỢP 3', True)]), CUES, ZOOMS, 54.6)
save(S, 'raw/video10.json')
print('ok', len(V))
