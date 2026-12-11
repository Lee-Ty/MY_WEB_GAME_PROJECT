# Video 14 — Phố hẹp, bên mình ô tô đỗ kín: TH1 cố lách khi xe ngược chiều tới,
# TH2 có dừng nhưng đầu xe đã lấn sang làn ngược chiều, TH3 dừng sau xe đỗ, trong làn mình, chờ trống rồi mới đi
from gen_common import *

XU, XD = 1.75, -1.75          # tâm làn đi lên (xe đỏ) / đi xuống
XP = 2.25                     # tâm hàng ô tô đỗ sát lề phải
PARK_Y = [-7, -12.2, -17.4, -22.6, -27.8]      # hàng xe đỗ dài ~25 m
ROADS = [road('v1', 'v', 0, -160, 120, lanes=1, center='dash', solid=0)]
LIGHTS = {}
OBJS = [obj('S', XU, 16), obj('S', XD, -45, 180), obj('S', XU, -52), obj('S', XD, 20, 180)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad', '#6b4f3a']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']
CY = -12                      # tâm camera


def parked(n, t0):
    return [park(f'{n}_p{i}', XP + (0.08 if i % 2 else 0), y, COL[(i * 3 + 1) % 7], 'up', start=t0, stopLamp=False,
                 name='ô tô đỗ sát lề') for i, y in enumerate(PARK_Y)]


def samedir(n, t0, ys=(11, 16)):
    """Vài xe máy đi lên cùng chiều, len qua khe giữa hàng xe đỗ và vạch tim."""
    return [veh(f'{n}_su{i}', 'xe máy đi cùng chiều', 'moto', MCOL[(i * 3 + 2) % 8], t0,
                [P(0.3, y, 28), P(0.3, -160, 28)], keep=False, style='helmet') for i, y in enumerate(ys)]


def moto_down(n, t0, specs):
    """Xe máy đi xuống (ngược chiều) sát lề trái của họ."""
    return [veh(f'{n}_md{i}', 'xe máy ngược chiều', 'moto', MCOL[(i * 5 + 1) % 8], t0 + st,
                [P(x, -60, 26), P(x, 120, 26)], keep=False, style='helmet') for i, (x, st) in enumerate(specs)]


V = []
# ---------- TH1: cố lách qua đoạn xe đỗ khi xe ngược chiều đang tới -> đối đầu, kẹt ----------
V += parked('l1', 0) + samedir('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: cố lách khi xe ngược chiều đang tới', 'car', '#e8503a', 0,
             [P(XU, 20, 25), P(XU, 2, 24), P(-0.25, -7, 20), P(-0.35, -11.5, 10)], end='stop',
             main=True, keep=False, fx=[fx('x', 5.8, 3.0)]))
V.append(veh('l1_c1', 'ô tô ngược chiều', 'car', COL[0], 0, [P(XD + 0.2, -50, 28), P(XD + 0.2, -28, 28), P(XD + 0.3, -18.2, 10)],
             end='stop', keep=False,
             fx=[fx('horn', 5.0, 1.0), fx('talk', 5.3, 1.6, text='Lùi lại đi!!!', style='angry', side='tl', size=1,
                                         dx=0, dy=0)]))
V.append(veh('l1_c2', 'ô tô ngược chiều', 'car', COL[3], 1.2, [P(XD + 0.2, -60, 28), P(XD + 0.2, -36, 28), P(XD + 0.3, -25.6, 10)],
             end='stop', keep=False))
V += moto_down('l1', 0, [(-3.2, 1.0), (-3.1, 2.6)])
# ---------- TH2: có dừng nhường nhưng đầu xe đã thò sang làn ngược chiều ----------
T2 = 10.4
V += parked('l2', T2) + samedir('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: dừng nhường nhưng đầu xe lấn làn ngược chiều', 'car', '#e8503a', T2,
             [P(XU, 20, 25), P(XU, 5, 25), P(0.9, -1, 18), P(-0.15, -6.6, 9)], end='stop',
             main=True, keep=False, fx=[fx('x', T2 + 6.6, 3.0)]))
V.append(veh('l2_c1', 'ô tô ngược chiều phải lách', 'car', COL[0], T2,
             [P(XD, -56, 28), P(XD, -26, 28), P(XD, -17, 14), P(-2.75, -12, 9), P(-2.75, 0, 10), P(XD, 6, 14), P(XD, 120, 26)],
             keep=False,
             fx=[fx('horn', T2 + 5.6, 1.0), fx('talk', T2 + 5.9, 1.5, text='Chiếm hết đường rồi!', style='angry',
                                              side='tl', size=1, dx=0, dy=0)]))
V.append(veh('l2_c2', 'ô tô ngược chiều', 'car', COL[2], T2 + 1.4,
             [P(XD, -60, 28), P(XD, -34, 28), P(XD, -22, 10), P(XD, -21, 2)], end='stop', keep=False))
# ---------- TH3: dừng sau xe đỗ, trong làn mình, chờ bên kia đi hết rồi nháy còi ngắn, đi chậm qua ----------
T3 = 21.4
GO = T3 + 6.4
V += parked('l3', T3) + samedir('l3', T3, (12,))
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng sau xe đỗ, chờ bên kia đi hết', 'car', '#e8503a', T3,
             [P(XU, 20, 25), P(XU, 9, 22), P(XU, 3, 10, go=GO), P(0.0, -2.5, 12), P(-0.25, -6, 14), P(-0.25, -9, 18),
              P(-0.25, -29, 18), P(XU, -37, 18), P(XU, -160, 30)],
             main=True, keep=False,
             fx=[fx('look', T3 + 3.0, 2.0, side='left'), fx('horn', GO - 0.5, 0.25), fx('v', GO + 2.4, 3.0)]))
for i, (tp, st, x) in enumerate([('car', 0.0, XD), ('moto', 0.4, -3.1), ('car', 1.0, XD), ('moto', 1.6, -3.0),
                                 ('moto', 2.6, -3.1)]):
    V.append(veh(f'l3_o{i}', 'xe ngược chiều', tp, (COL if tp == 'car' else MCOL)[(i * 2 + 1) % 7], T3 + st,
                 [P(x, -40, 30 if tp == 'car' else 28), P(x, 120, 30)], keep=False,
                 style='helmet' if tp == 'moto' else None))

POPS = [
    pop('p1', 6.9, 3.2, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Cố lách khi xe ngược chiều đang tới',
        'Làn mình bị xe đỗ chắn thì mình phải nhường. Cố lách là đối đầu, cả hai cùng kẹt.'),
    pop('p2', T2 + 7.4, 3.2, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Có dừng, nhưng đầu xe đã lấn làn ngược chiều',
        'Dừng nhường mà mũi xe chắn ngang làn bên kia thì xe ngược chiều vẫn không có đường đi.'),
    pop('p3', GO + 2.8, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Dừng sau xe đỗ, chờ trống rồi mới đi',
        'Dừng hẳn trong làn mình, chừa đường cho xe bên kia đi hết. Nháy còi ngắn rồi đi chậm qua.'),
    pop('p4', 34.8, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Bên nào có xe đỗ chắn, bên đó nhường',
        '• Làn mình có vật cản: nhường xe đi ngược chiều đi trước.\n• Dừng trước chỗ hẹp, hoàn toàn trong làn của mình.\n• Đường trống mới đi, đi chậm, quan sát.',
        law='Luật TTATGTĐB 2024 · quy định tránh xe đi ngược chiều' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 34.4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 0, CY, 40), cue(T2, 0, CY, 40), cue(T3, 0, CY + 4, 40), cue(GO + 1.5, 0, -20, 40, trans=2.0)]
ZOOMS = [zoom('z1', 0.6, 2.2, 0.6, -14, caption='CHỈ LỌT MỘT XE', color='#ffd21f'),
         zoom('z2', T2 + 5.0, 2.4, -0.2, -8.6, caption='ĐẦU XE LẤN LÀN NGƯỢC CHIỀU', color='#ff4d4f'),
         zoom('z3', T3 + 3.4, 2.4, 0, 0, caption='DỪNG TRONG LÀN MÌNH', color='#2fd17a', target='r3')]
S = scene('PHỐ HẸP, AI PHẢI NHƯỜNG AI?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (35.0, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, 40.8)
S['caseBar'] = {'on': True}
save(S, 'raw/video14.json')
print('ok', len(V))
