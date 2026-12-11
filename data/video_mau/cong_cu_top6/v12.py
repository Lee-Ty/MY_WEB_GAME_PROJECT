# Video 12 — Ngã tư cấm rẽ trái mà cần quay lại: TH1 rẽ trái luôn, TH2 quay đầu trên vạch đi bộ, TH3 quay đầu trong nút
from gen_common import *

STOP = 13.2
XI, XO = 3.25, 6.75          # làn trong / làn ngoài chiều đi lên (dải phân cách cỏ 3 m)
YN = -10.1                   # tâm vạch người đi bộ nhánh phía bắc
ROADS = [road('v1', 'v', 0, -120, 120, lanes=2, solid=20, median='large', medW=3, medStyle='grass'),
         road('h1', 'h', 0, -110, 110, lanes=2, solid=18)]
G, R = [{"t": 0, "c": "G"}], [{"t": 0, "c": "R"}]
LIGHTS = {"v1_h1": light(G, G, R, R)}
OBJS = [sign('P.123:ab', 'a', 11.0, 17.5, 3.0),
        obj('SU', XI, 22), obj('SR', XO, 22), obj('SU', XI, 46), obj('SR', XO, 46),
        obj('S', -XI, -22, 180), obj('SR', -XO, -22, 180)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']


def oncoming(n, t0, specs, y0=-45):
    """Xe đi thẳng ngược chiều (đi xuống). specs: (x, loại, km/h, giờ xuất phát tương đối)."""
    V = []
    for i, sp in enumerate(specs):
        x, tp, vv, st = sp[:4]
        yy = sp[4] if len(sp) > 4 else y0
        V.append(veh(f'{n}_d{i}', 'xe đi thẳng ngược chiều', tp, (COL if tp == 'car' else MCOL)[i % 6], t0 + st,
                     [P(x, yy, vv), P(x, 120, vv)], style='helmet' if tp == 'moto' else None))
    return V


def waiting(n, t0):
    """Xe chờ đèn đỏ ở hai nhánh ngang, xe máy đi thẳng ở làn ngoài cùng chiều."""
    return [park(f'{n}_hw1', -17.2, 1.75, COL[3], 'right', start=t0, stopLamp=False),
            park(f'{n}_hw2', -15.6, 5.4, MCOL[2], 'right', 'moto', start=t0, stopLamp=False),
            park(f'{n}_hw3', -23.6, 1.75, COL[0], 'right', start=t0, stopLamp=False),
            park(f'{n}_he1', 17.2, -1.75, COL[1], 'left', start=t0, stopLamp=False),
            park(f'{n}_he2', 15.6, -5.4, MCOL[5], 'left', 'moto', start=t0, stopLamp=False),
            veh(f'{n}_cp', 'xe máy đi thẳng làn ngoài', 'moto', MCOL[0], t0 + 0.4, [P(7.1, 30, 30), P(7.1, -120, 32)],
                style='helmet')]


def peds(n, t0, hl0):
    """Người đi bộ chờ ở hai đầu vạch đi bộ nhánh phía bắc."""
    out = []
    for i, (x, y, col, st) in enumerate([(-10.4, YN - 1.0, '#2b2f3a', 'adult'), (-10.6, YN + 0.9, '#7a3b8f', 'nonla'),
                                         (10.4, YN + 0.4, '#b04a2b', 'adult')]):
        out.append(park(f'{n}_ped{i}', x, y, col, 'right' if x < 0 else 'left', 'ped', start=t0,
                        name='người đi bộ chờ qua đường', style=st, hl=True, hlFrom=hl0, hlTo=hl0 + 3.2,
                        hlColor='#ffd21f'))
    return out


V = []
byid = lambda i: next(v for v in V if v['id'] == i)
# ---------- TRƯỜNG HỢP 1: rẽ trái luôn, vi phạm biển cấm ----------
V += oncoming('l1', 0, [(-XI, 'car', 36, 0.0, -38), (-6.9, 'moto', 30, 0.0, -28), (-XI, 'car', 36, 5.6)]) + waiting('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: rẽ trái nơi có biển cấm', 'car', '#e8503a', 0,
             [P(XI, 31, 30), P(XI, 15, 26, sig='L'), P(2.8, 5, 20, sig='L'), P(-1.5, -1.0, 20, sig='L'),
              P(-10, -1.75, 24), P(-120, -1.75, 32)], main=True, keep=False,
             fx=[fx('cam', 2.8, 3.6, loc='NGÃ TƯ CAMERA SỐ 03', when='10/12/2026 08:12:40', snap=1.2, label='',
                    verdict='ĐÃ GHI HÌNH: RẼ TRÁI NƠI CẤM', dots=True), fx('x', 4.6, 3.0)]))
byid('l1_hw1')['fx'] = [fx('horn', 3.6, 0.7),
                        fx('talk', 3.8, 2.2, text='Cấm rẽ trái mà!', style='angry', side='tr', size=1, dx=0, dy=0)]
# ---------- TRƯỜNG HỢP 2: quay đầu nhưng cán lên vạch người đi bộ ----------
T2 = 9.4
V += oncoming('l2', T2, [(-XI, 'car', 36, 0.0), (-6.9, 'moto', 30, 0.6), (-XI, 'car', 36, 1.6)]) + waiting('l2', T2)
V += peds('l2', T2, T2 + 4.4)
V.append(veh('r2', 'TRƯỜNG HỢP 2: quay đầu trên vạch người đi bộ', 'car', '#e8503a', T2,
             [P(XI, 27, 30), P(XI, 15, 28, sig='L'), P(XI, -4, 24, sig='L'), P(2.6, -8.8, 14, sig='L'),
              P(0.2, -10.9, 12, sig='L'), P(-2.5, -9.4, 12, sig='L'), P(-XI, -5, 16), P(-XI, 10, 22),
              P(-XI, 120, 32)], main=True, keep=False,
             fx=[fx('x', T2 + 6.2, 3.0)]))
byid('l2_ped0')['fx'] = [fx('talk', T2 + 4.8, 2.4, text='Ơ, quay đầu trên vạch!', style='angry', side='tl', size=1,
                            dx=0, dy=0)]
# ---------- TRƯỜNG HỢP 3: quay đầu trong nút giao, nhường xe ngược chiều ----------
T3 = 20.2
V += oncoming('l3', T3, [(-XI, 'car', 34, 0.2), (-6.9, 'moto', 30, 0.9), (-XI, 'car', 34, 1.5),
                         (-6.9, 'moto', 30, 2.4)], y0=-32) + waiting('l3', T3) + peds('l3', T3, 0)
V.append(veh('r3', 'TRƯỜNG HỢP 3: quay đầu trong nút, nhường xe ngược chiều', 'car', '#e8503a', T3,
             [P(XI, 28, 30), P(XI, 15, 24, sig='L'), P(3.0, 5, 16, sig='L'), P(2.6, 0.4, 10, sig='L', go=T3 + 5.4),
              P(1.4, -3.4, 12, sig='L'), P(-1.3, -4.2, 12, sig='L'), P(-3.0, -1.8, 14), P(-XI, 5, 18),
              P(-XI, 120, 30)], main=True, keep=False,
             fx=[fx('look', T3 + 3.2, 2.4, side='left'), fx('v', T3 + 8.8, 3.0)]))
LAW_T = 33.8
POPS = [
    pop('p1', 5.4, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Rẽ trái ngay dưới biển cấm rẽ trái',
        'Biển P.123a cấm rẽ trái ở ngã tư này. Muốn quay lại hướng cũ thì quay đầu, không rẽ trái.'),
    pop('p2', T2 + 6.9, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Được quay đầu, nhưng quay trên vạch đi bộ',
        'Đi quá sâu rồi mới quay, bánh xe cán lên vạch người đi bộ. Không được quay đầu trên phần đường này.'),
    pop('p3', T3 + 9.2, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Quay đầu trong nút, trước vạch đi bộ',
        'Xi nhan trái, chờ xe ngược chiều qua hết, quay đầu gọn trong phạm vi nút giao rồi đi vào làn của mình.'),
    pop('p4', LAW_T, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Cấm rẽ trái KHÔNG cấm quay đầu',
        '• Biển P.123a cấm rẽ trái, nhưng không cấm quay đầu xe.\n• Quay đầu: xi nhan, nhường xe ngược chiều.\n• Không quay đầu trên phần đường dành cho người đi bộ qua đường.',
        law='Luật TTATGTĐB 2024 · Điều 15 (chuyển hướng) · QCVN 41:2024 biển P.123a' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', LAW_T - 0.4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 0, -6, 36), cue(T2, 0, -4, 36), cue(T2 + 2.4, 0, -13, 40, trans=1.8), cue(T3, 0, -6, 38)]
ZOOMS = [zoom('z1', 0.6, 2.2, 11.0, 17.5, mag=2.2, caption='BIỂN CẤM RẼ TRÁI', color='#ffd21f'),
         zoom('z2', T2 + 5.0, 2.6, 0.2, YN, mag=1.8, caption='BÁNH XE TRÊN VẠCH ĐI BỘ', color='#ff4d4f'),
         zoom('z3', T3 + 6.2, 2.4, 0, -3, mag=1.6, caption='QUAY ĐẦU TRONG NÚT', color='#2fd17a')]
S = scene('CẤM RẼ TRÁI MÀ CẦN QUAY LẠI?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (LAW_T + 0.2, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, LAW_T + 6.0)
S['caseBar'] = {'on': True}
save(S, 'raw/video12.json')
print('ok', len(V))
