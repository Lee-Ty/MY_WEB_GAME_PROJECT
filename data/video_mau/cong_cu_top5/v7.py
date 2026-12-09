# Video 7 — Làn phải (rẽ phải) mà muốn đi thẳng: Lần 1 camera chụp, Lần 2 sang làn ở vạch liền, Lần 3 đúng
from gen_common import *

STOP = 13.2   # vạch dừng chiều đi lên (đường ngang 2 làn)
SOLID = 25    # đoạn vạch liền trước ngã tư
ROADS = [road('v1', 'v', 0, -120, 140, lanes=2, solid=SOLID, centerNear=True),
         road('h1', 'h', 0, -90, 90, lanes=2, solid=15)]
G, R = [{"t": 0, "c": "G"}], [{"t": 0, "c": "R"}]
LIGHTS = {"v1_h1": light(G, G, R, R)}
OBJS = []
for y in (21, 46, 74, 102):
    OBJS += [obj('S', 1.75, y), obj('R', 5.25, y)]
for y in (-22, -48):
    OBJS += [obj('S', -1.75, y, 180), obj('S', -5.25, y, 180)]

COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']


def bg(n, t0):
    """Xe nền cho mỗi lần: xe máy rẽ phải ở làn phải, xe đi ngược chiều, xe ngang chờ đèn đỏ."""
    V = []
    # xe chờ đèn đỏ ở hai nhánh ngang
    V += [park(f'{n}_hw1', -14.5, 1.75, COL[0], 'right', start=t0), park(f'{n}_hw2', -20.3, 1.75, COL[2], 'right', start=t0),
          park(f'{n}_hw3', -14.2, 5.4, MCOL[1], 'right', 'moto', start=t0), park(f'{n}_hw4', -14.2, 4.6, MCOL[3], 'right', 'moto', start=t0),
          park(f'{n}_he1', 14.5, -1.75, COL[1], 'left', start=t0), park(f'{n}_he2', 14.2, -5.4, MCOL[4], 'left', 'moto', start=t0),
          park(f'{n}_he3', 14.2, -4.5, MCOL[6], 'left', 'moto', start=t0)]
    # xe đi ngược chiều (đi xuống)
    for i, (x, y, vv, tp) in enumerate([(-1.75, -30, 36, 'car'), (-5.6, -22, 32, 'moto'), (-4.8, -45, 30, 'moto'),
                                         (-1.75, -70, 36, 'car'), (-5.5, -60, 31, 'moto'), (-1.75, -105, 36, 'car')]):
        V.append(veh(f'{n}_d{i}', 'xe ngược chiều', tp, (COL if tp == 'car' else MCOL)[i % 5], t0,
                     [P(x, y, vv), P(x, 140, vv)]))
    # xe máy rẽ phải ở làn phải
    for i, (y, x, st) in enumerate([(24, 5.9, 0), (88, 6.0, 0.6)]):
        V.append(veh(f'{n}_mr{i}', 'xe máy rẽ phải', 'moto', MCOL[(i + 2) % 8], t0 + st,
                     [P(x, y, 28, sig='R'), P(x, STOP - 2, 22, sig='R'), P(9.6, 5.3, 18, sig=''), P(95, 5.3, 30)]))
    return V


V = []
# ---------- LẦN 1: đi thẳng từ làn rẽ phải, bị camera ghi hình ----------
V += bg('l1', 0)
V += [veh('l1_trai1', 'xe con làn trái', 'car', '#f2f3f5', 0, [P(1.75, 34, 32), P(1.75, -120, 34)]),
      veh('l1_trai2', 'xe con làn trái 2', 'car', '#2f5fa8', 1.2, [P(1.75, 70, 34), P(1.75, -120, 34)]),
      veh('r1', 'TRƯỜNG HỢP 1: đi thẳng từ làn rẽ phải', 'car', '#e8503a', 0,
          [P(5.25, 62, 35), P(5.25, -120, 35)], main=True,
          fx=[fx('cam', 4.7, 3.4, loc='NGÃ TƯ CAMERA SỐ 03', when='10/12/2026 07:42:18', snap=1.2,
                 label='KHÔNG ĐI ĐÚNG LÀN', verdict='ĐÃ GHI HÌNH VI PHẠM', dots=True),
              fx('x', 6.9, 2.6)])]
# ---------- LẦN 2: xi nhan, sang làn ở đoạn vạch liền ----------
T2 = 11.0
V += bg('l2', T2)
V += [veh('l2_trai1', 'xe con làn trái phía trước', 'car', '#7d8590', T2, [P(1.75, 18, 30), P(1.75, -120, 34)]),
      veh('l2_trai2', 'xe con làn trái phía sau', 'car', '#22252b', T2 + 1.6, [P(1.75, 80, 34), P(1.75, -120, 34)]),
      veh('r2', 'TRƯỜNG HỢP 2: xi nhan nhưng sang làn ở vạch liền', 'car', '#e8503a', T2,
          [P(5.25, 62, 35), P(5.25, 36, 30, sig='L'), P(1.75, 24, 28, sig='L'), P(1.75, STOP + 1, 30), P(1.75, -120, 35)],
          main=True, fx=[fx('x', T2 + 5.0, 2.6)])]
# ---------- LẦN 3: nhìn mũi tên từ xa, sang làn ở đoạn vạch đứt ----------
T3 = 22.8
V += bg('l3', T3)
V += [veh('l3_trai1', 'xe con làn trái phía trước', 'car', '#f2f3f5', T3, [P(1.75, 50, 32), P(1.75, -120, 34)]),
      veh('l3_trai2', 'xe con làn trái phía sau', 'car', '#2f5fa8', T3 + 2.4, [P(1.75, 118, 34), P(1.75, -120, 34)]),
      veh('r3', 'TRƯỜNG HỢP 3: sang làn sớm ở đoạn vạch đứt', 'car', '#e8503a', T3,
          [P(5.25, 104, 35), P(5.25, 88, 32, sig='L'), P(1.75, 70, 30, sig='L'), P(1.75, 58, 32), P(1.75, -120, 35)],
          main=True, fx=[fx('v', T3 + 7.6, 3.0)])]

POPS = [
    pop('p1', 7.5, 3.3, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Đi thẳng từ làn chỉ được rẽ phải',
        'Mũi tên trên mặt đường là lệnh của làn. Làn rẽ phải mà đi thẳng là đi sai làn, camera ghi hình.'),
    pop('p2', T2 + 6.0, 3.6, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Có xi nhan, nhưng sang làn ở đoạn vạch liền',
        'Gần ngã tư vạch chia làn đã chuyển thành nét liền: không được đè vạch, không được chuyển làn nữa.'),
    pop('p3', T3 + 8.4, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Nhìn mũi tên từ xa, sang làn ở đoạn vạch đứt',
        'Xi nhan, quan sát gương, chuyển sang làn đi thẳng khi vạch còn đứt. Tới ngã tư đã ở đúng làn.'),
    pop('p4', 35.6, 5.4, 'dark', 'LUẬT NÓI GÌ?', 'Đi đúng làn theo mũi tên, chỉ chuyển làn ở vạch đứt',
        '• Làn có mũi tên rẽ phải: chỉ được rẽ phải.\n• Vạch liền: không đè vạch, không chuyển làn.\n• Muốn đi thẳng: xi nhan, sang làn sớm khi vạch còn đứt.',
        law='Luật TTATGTĐB 2024 · Điều 13 (sử dụng làn đường) · QCVN 41:2024 (vạch kẻ, mũi tên)' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 35.2, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 3.2, 20, 34), cue(T2, 3.2, 22, 34), cue(T3, 3.2, 62, 34), cue(T3 + 3.2, 3.2, 22, 34, trans=2.6)]
ZOOMS = [zoom('z1', 2.2, 2.2, 5.25, 21, caption='MŨI TÊN RẼ PHẢI', color='#ffd21f'),
         zoom('z2', T2 + 2.5, 2.4, 3.5, 30, caption='VẠCH LIỀN', color='#ff4d4f'),
         zoom('z3', T3 + 0.9, 2.2, 3.5, 82, caption='VẠCH ĐỨT: ĐƯỢC SANG', color='#2fd17a')]
S = scene('LÀN PHẢI MÀ MUỐN ĐI THẲNG? · LẦN 3 MỚI ĐÚNG', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (35.8, [('TRƯỜNG HỢP 1', False), ('TRƯỜNG HỢP 2', False), ('TRƯỜNG HỢP 3', True)]), CUES, ZOOMS, 41.5)
save(S, 'raw/video7.json')
print('ok', len(V))
