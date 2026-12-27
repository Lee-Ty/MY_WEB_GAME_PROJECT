"""Thầy Hiếu, bài riêng số 12 — Chai nước lăn: kẹt chân phanh? Xe chính là ô tô, phố 2 làn mỗi chiều, phía trước có vạch đi bộ (y = -30).
TH1 chai nước để dưới sàn lăn vào gầm bàn phanh: xe trước dừng nhường người đi bộ, xe chính đạp không xuống, đâm đuôi. TH2 vừa chạy vừa cúi nhặt chai: xe lệch sang phải, xe máy phải phanh tránh.
TH3 dọn sàn trước khi lăn bánh: đạp phanh êm. Khung bàn đạp có chai nước (z.chai, z.ket, app lần 152). Bài kỹ năng, không gắn điều luật."""
from thc import *

ROADS = [road('v1', 'v', 0, -190, 200, lanes=2, solid=0, lane='dash', center='double')]
A, B = 1.75, 5.25
YC = -30.0
OBJS = [obj('crosswalk', 0, YC, 90, w=3.6, len=14.2), sign('W.224', '', 9.0, YC + 7, 2.6), sign('W.224', '', -9.0, YC - 7, 2.6), obj('S', A, 34), obj('S', B, 34), obj('S', -A, -62, 180), obj('S', -B, -62, 180), obj('S', A, -58), obj('S', B, -58)]
V = []
VX = 40


def qua(n, t):
    return [bo(f'{n}_p1', [(8.8, YC, 5), (-9.5, YC, 5)], t, 'nonla', '#7d5a3c'), bo(f'{n}_p2', [(9.8, YC + .7, 5), (-9.5, YC + .6, 5)], t, 'adult', '#8c4a6b')]


def ngung(n, t0, td):
    """Xe hai chiều dừng nhường người đi bộ lúc td."""
    ra = [veh(f'{n}_o{i}', 'xe ngược chiều dừng nhường', tp, (MCOL if tp == 'moto' else COL)[i + 1], t0, [P(x, YC - d - U(34) * (td + .3 * i - t0 - U(34) / 8), 34), P(x, YC - d, 34)], end='stop', keep=False, style='helmet' if tp == 'moto' else None) for i, (tp, x, d) in enumerate((('car', -A, 5), ('moto', -3.5, 4), ('car', -B, 5.2), ('car', -A, 11.5)))]
    ra += [toi(f'{n}_b{i}', tp, x, YC + d, td + .2 * i, 34, t0, i + 2) for i, (tp, x, d) in enumerate((('moto', 3.6, 4.2), ('car', B, 5.2), ('moto', 6.8, 4.4), ('car', B, 12)))]
    return ra


# ---------- TH1 ----------
T1 = 0
TB = 3.3                                               # xe trước giảm tốc
YT = YC + 5.4
CH = 5.6
V += qua('l1', TB - 1.0) + ngung('l1', T1, TB + 2.0) + dong('l1_e', T1, 'v', -A, 1, 40, YC + 4, 70, 18, ('car', 'pickup'), xa=185)
V.append(toi('l1_t', 'car', A, YT, TB + 1.8, VX, T1, 2, ten='xe trước dừng nhường người đi bộ'))
V.append(veh('r1', 'TRƯỜNG HỢP 1: chai nước kẹt dưới bàn phanh', 'car', CHINH, T1, [P(A, YT + 4.5 + U(VX) * 3.2 + U(26) * (CH - 3.2), VX), P(A, YT + 4.5 + U(26) * (CH - 3.2), VX), P(A, -185, 26)], main=True, keep=False, nhaGa=True, fx=[noi(.7, 'Tiếng gì lăn dưới sàn?', 'think', 'tl', 1.8), noi(CH - 1.7, 'Phanh không xuống!', 'angry', 'tl', 1.6), fx('horn', CH - 1.0, 1.0), fx('x', CH + 1.4, 2.8)]))
P1 = round(CH + 2.0, 2)
# ---------- TH2 ----------
T2 = round(P1 + GAP3, 2)
CU = T2 + 1.8                                          # cúi nhặt
NE = T2 + 4.1                                          # xe máy phanh tránh
y0 = 34.0
y = lambda t: y0 - U(38) * (t - T2)
V += nguoc('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: vừa chạy vừa cúi nhặt chai', 'car', CHINH, T2, [P(A, y0, 38), P(A, y(CU + .3), 38), P(3.4, y(CU + 1.6), 38), P(5.0, y(NE), 38), P(5.0, y(NE) - 5, 34), P(3.4, y(NE) - 14, 32), P(1.9, y(NE) - 24, 32), P(A, -185, 34)], main=True, keep=False, fx=[noi(T2 + .7, 'Cúi nhặt cái đã', 'think', 'tl', 1.7), fx('x', NE + 1.7, 2.8)]))
V.append(veh('l2_m', 'xe máy bên phải phanh tránh', 'moto', '#ef6c00', T2, [P(5.2, y(NE) + 8.5 + U(42) * (NE - .35 - T2), 42), P(5.2, y(NE) + 9, 42), P(6.7, y(NE) + 3, 34), P(6.7, -185, 34)], keep=False, style='helmet', **phanh(NE - .35), fx=[fx('horn', NE - .3, 1.1), noi(NE + .8, 'Lái kiểu gì vậy?!', 'angry', 'br', 1.8)]))
V += [toi('l2_s1', 'car', B, y(NE) + 15, NE + 2.6, 36, T2, 4), xe('l2_a', 'xe đi trước', 'car', A, y0 - 26, A, -185, 42, T2, i=3), xe('l2_b', 'xe đi sau', 'car', A, y0 + 24, A, -185, 28, T2, i=5)]
P2 = round(NE + 2.5, 2)
# ---------- TH3 ----------
T3 = round(P2 + GAP3, 2)
TB3 = T3 + 3.3
V += qua('l3', TB3 - 1.0) + ngung('l3', T3, TB3 + 2.0) + dong('l3_e', T3, 'v', -A, 1, 40, YC + 4, 70, 18, ('car', 'pickup'), xa=185)
DI3 = TB3 + 5.8
V.append(toi('l3_t', 'car', A, YT, TB3 + 1.8, VX, T3, 2, ten='xe trước dừng nhường người đi bộ'))
V.append(toi('r3', 'car', A, YT + 8.2, TB3 + 2.7, VX, T3, ten='TRƯỜNG HỢP 3: dọn sàn trước khi lăn bánh', main=True, fx=[noi(T3 + .7, 'Chai để hộc cửa rồi', 'say', 'tl', 1.8), fx('v', TB3 + 3.4, 2.8)]))
V[-1]['color'] = CHINH
V.append(toi('l3_s', 'car', A, YT + 17, TB3 + 3.6, 36, T3, 5))
P3 = round(TB3 + 3.8, 2)
T4 = round(P3 + GAP3, 2)
Z = 37
CUES = [cue(0, 2, 12, Z), cue(1.4, 2, -21, Z, 3.8), cue(T2, 2, 34, Z), cue(T2 + 1.0, 2, y(NE) + 4, Z, 3.0), cue(NE + .6, 2, y(NE) - 14, Z, 2.6), cue(T3, 2, 12, Z), cue(T3 + 1.4, 2, -20, Z, 3.8)]
ZOOMS = [dap('z1', 1.2, P1 + 2.6 - 1.2, 'r1', [[0, 'ga', .4], [TB + .3, 'phanh', .1], [CH - 1.6, 'phanh', .1]], 'CHAI NƯỚC LĂN DƯỚI SÀN', 'BÀN PHANH BỊ CHÈN CỨNG', TB + .9, chai=[[0, 660, 800], [2.0, 560, 640], [TB, 380, 424]], ket=round(TB + .6, 2)),
         dap('z2', T2 + 1.2, P2 + 2.4 - T2 - 1.2, 'r2', [[0, 'ga', .4], [CU + .4, 'nhac', 0]], 'CÚI XUỐNG NHẶT CHAI', 'MẮT KHÔNG NHÌN ĐƯỜNG', CU + .6, chai=[[0, 560, 640], [CU + .2, 520, 600], [CU + 1.4, 380, 424]]),
         dap('z3', T3 + 1.2, P3 + 2.6 - T3 - 1.2, 'r3', [[0, 'ga', .4], [TB3 - .2, 'phanh', .55], [TB3 + 1.8, 'phanh', .8]], 'SÀN XE TRỐNG, KHÔNG CÓ GÌ LĂN', 'ĐẠP PHANH ĂN NGAY', TB3, True)]
POPS = [(P1, 'Một cái chai, kẹt chân phanh', 'Bị chèn thì đạp mạnh mấy cũng không xuống.'), (P2, 'Cúi xuống một giây là lệch làn', 'Ở 38 km/h, mỗi giây xe đi hơn 10 mét.'), (P3, 'Dọn sàn trước khi lăn bánh', 'Chai nước, dép, đồ chơi: để xa chân người lái.')]
LUAT = ('Đồ rơi dưới sàn thì làm sao?', '• Dưới chân người lái không để chai, dép, đồ chơi.\n• Có đồ lăn thì tấp vào, dừng hẳn rồi mới nhặt.\n• Thảm lót sàn phải có móc giữ, không trượt.', 'Kỹ năng lái xe an toàn')
if __name__ == '__main__':
    ket('CHAI NƯỚC LĂN: KẸT CHÂN PHANH?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('hoe', CACHK)); xong()
    print('P', P1, P2, P3, 'CH', CH, 'NE', NE)
# Sinh nhà cây: bocay.json = [[7,-44,12,20]]
