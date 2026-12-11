# Video 16 — Vào vòng xuyến: TH1 không nhường, TH2 nhường đúng nhưng ra sai, TH3 đúng
from gen_common import *

R0 = 17.0                      # bán kính ngoài vòng xuyến
RO, RI = 13.6, 9.6            # tâm làn ngoài / làn trong trên vòng
ROADS = [road('v1', 'v', 0, -110, 110, lanes=2, solid=12), road('h1', 'h', 0, -70, 70, lanes=2, solid=12)]
LIGHTS = {"v1_h1": {"on": False, "box": False, "gv": 10, "gh": 10, "y": 3, "ar": 1, "off": 0, "num": False}}
OBJS = [obj('roundabout', 0, 0, w=2 * R0, len=2 * R0, isl=7, arm=7.4, lanes2=True, arrows=True, grass=True, **{'yield': True}),
        sign('R.303', '', 9.6, 22, 2.6), sign('R.303', '', -9.6, -22, 2.6), sign('W.206', '', 9.6, 52, 2.6),
        obj('S', 1.75, 34), obj('S', 5.25, 34), obj('S', 1.75, 58), obj('S', 5.25, 58)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']
D = math.pi / 180


def arc(r, a0, a1, v, step=28, sig=''):
    """Điểm quanh vòng từ góc a0 tới a1 (độ, giảm dần = ngược chiều kim đồng hồ trên màn hình)."""
    n = max(1, int(abs(a0 - a1) / step))
    return [P(r * math.cos((a0 + (a1 - a0) * i / n) * D), r * math.sin((a0 + (a1 - a0) * i / n) * D), v, sig=sig)
            for i in range(n + 1)]


def entry_south(x=5.25):  # đi lên từ phía nam vào vòng
    return [P(x, 60, 30), P(x, R0 + 4, 26)]


def exit_north(x=5.25, sig=''):
    return [P(x, -R0 - 3, 26, sig=''), P(x, -110, 32)]


def ringcar(id, name, tp, col, t0, a_from, a_to, lane=RO, enter=None, leave=None, v=26, **kw):
    pts = (enter or []) + arc(lane, a_from, a_to, v) + (leave or [])
    return veh(id, name, tp, col, t0, pts, keep=False, **kw)


def bg(n, t0):
    """Xe đi vòng phía trên và nhánh khác (không cắt đường xe chính)."""
    V = [ringcar(f'{n}_a', 'xe từ phía tây ra phía bắc', 'car', COL[1], t0 + 0.5, 190, 95 - 360 + 360 - 360 + 360, lane=RO,
                 enter=[P(-60, 5.25, 32), P(-R0 - 3, 5.25, 26)], leave=[]),
         veh(f'{n}_d1', 'xe đi xuống ra khỏi vòng', 'moto', MCOL[0], t0, [P(-4.8, 30, 28), P(-4.8, 110, 30)], style='helmet'),
         veh(f'{n}_d2', 'xe đi xuống ra khỏi vòng', 'car', COL[3], t0 + 1.2, [P(-1.75, 26, 30), P(-1.75, 110, 32)])]
    return V[1:]


V = []
# ---------- TRƯỜNG HỢP 1: vào luôn, không nhường xe đang chạy trên vòng (tới từ bên trái) ----------
V += bg('l1', 0)
V.append(veh('l1_trang', 'xe trắng đang chạy trên vòng', 'car', '#f2f3f5', 0.6,
             [P(-42, 5.25, 34), P(-R0 - 2, 5.25, 28)] + arc(RO, 160, -80, 28) + [P(5.25, -R0 - 3, 28), P(5.25, -110, 34)],
             keep=False, fx=[fx('horn', 5.0, 0.9)]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: vào vòng luôn, không nhường', 'car', '#e8503a', 0,
             entry_south() + arc(RO, 72, -72, 26) + exit_north(), main=True, keep=False,
             fx=[fx('x', 7.0, 3.0)]))
# ---------- TRƯỜNG HỢP 2: nhường đúng chỗ, nhưng ra từ làn trong cắt ngang xe máy làn ngoài ----------
T2 = 11.2
V += bg('l2', T2)
V.append(veh('l2_trang', 'xe trắng đang chạy trên vòng', 'car', '#f2f3f5', T2 + 0.2,
             [P(-24, 5.25, 34), P(-R0 - 2, 5.25, 28)] + arc(RO, 160, -80, 28) + [P(5.25, -R0 - 3, 28), P(5.25, -110, 34)],
             keep=False))
V.append(veh('l2_xemay', 'xe máy vào vòng sau, chạy làn ngoài', 'moto', '#2e7d32', T2 + 2.6,
             [P(5.6, 60, 38), P(5.6, R0 + 3, 34)] + arc(RO + 0.6, 70, -150, 36) + [P(-R0 - 3, -5.25, 32), P(-70, -5.25, 34)],
             keep=False, style='helmet', fx=[fx('horn', T2 + 9.6, 0.9)]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: nhường đúng, nhưng ra cắt ngang làn ngoài', 'car', '#e8503a', T2,
             [P(1.75, 40, 30), P(1.75, R0 + 2.2, 24, wait=0.1, go=T2 + 4.4), P(3.2, R0 - 2.5, 18)] + arc(RI, 72, -58, 24)
             + [P(3.2, -R0 - 2, 26), P(3.2, -110, 32)], main=True, keep=False,
             fx=[fx('look', T2 + 2.6, 1.8, side='left'), fx('x', T2 + 11.0, 3.0)]))
# ---------- TRƯỜNG HỢP 3: nhường xe bên trái, vào làn ngoài, xi nhan phải trước khi ra ----------
T3 = 26.2
V += bg('l3', T3)
V.append(veh('l3_trang', 'xe trắng đang chạy trên vòng', 'car', '#f2f3f5', T3 + 0.2,
             [P(-28, 5.25, 34), P(-R0 - 2, 5.25, 28)] + arc(RO, 160, -80, 28) + [P(5.25, -R0 - 3, 28), P(5.25, -110, 34)],
             keep=False))
V.append(veh('r3', 'TRƯỜNG HỢP 3: nhường bên trái, xi nhan phải khi ra', 'car', '#e8503a', T3,
             [P(5.25, 40, 30), P(5.25, R0 + 2.2, 24, wait=0.1, go=T3 + 4.6)] + arc(RO, 72, -40, 24)
             + arc(RO, -40, -72, 24, sig='R') + [P(5.25, -R0 - 3, 26, sig='R'), P(5.25, -110, 32)], main=True, keep=False,
             fx=[fx('look', T3 + 3.0, 2.4, side='left'), fx('v', T3 + 9.6, 3.2)]))

POPS = [
    pop('p1', 7.6, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Lao vào vòng, không nhường xe đang chạy trên vòng',
        'Xe đang chạy trên vòng (tới từ bên trái bạn) được đi trước. Vào luôn là cắt mặt họ.'),
    pop('p2', T2 + 11.4, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Nhường đúng, nhưng ra khỏi vòng từ làn trong',
        'Muốn ra phải về làn ngoài sớm và xi nhan phải. Cắt ngang từ làn trong là ép xe máy đang đi làn ngoài.'),
    pop('p3', T3 + 10.2, 3.8, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Nhường bên trái, đi làn ngoài, xi nhan phải rồi ra',
        'Dừng ở vạch nhường đường chờ xe trên vòng qua, vào làn ngoài, gần lối ra thì bật xi nhan phải.'),
    pop('p4', 40.8, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Vòng xuyến: nhường xe tới từ bên TRÁI',
        '• Xe đang chạy trên vòng được đi trước.\n• Chạy vòng theo chiều mũi tên (ngược chiều kim đồng hồ).\n• Sắp ra: về làn ngoài, xi nhan phải, chú ý xe máy bên phải.',
        law='Luật TTATGTĐB 2024 · Điều 22 (nhường đường tại nơi giao nhau) · QCVN 41:2024 biển R.303' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 40.4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 0, -9, 28), cue(T2, 0, -9, 28), cue(T3, 0, -9, 28)]
ZOOMS = [zoom('z1', 0.8, 2.2, -RO * 0.75, RO * 0.62, caption='XE TRÊN VÒNG ĐANG TỚI', color='#ffd21f'),
         zoom('z2', T2 + 9.0, 2.6, 6, -11, caption='CẮT NGANG LÀN NGOÀI', color='#ff4d4f'),
         zoom('z3', T3 + 3.2, 2.4, 3.5, R0 + 1.5, caption='CHỜ Ở VẠCH NHƯỜNG', color='#2fd17a')]
S = scene('VÀO VÒNG XUYẾN: AI ĐI TRƯỚC?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (41.0, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, 46.8)
S['caseBar'] = {'on': True}
save(S, 'raw/video16.json')
print('ok', len(V))
