"""Video 27 — Đèn đỏ và ô vàng kẻ lưới ở làn phải (reel Lái Lụa 1915597492762118, 2,5M view).
Ngã tư có đèn. Làn phải trước vạch dừng có vạch mắt võng (ô vàng kẻ lưới) ngay trước cổng đội cứu hỏa.
TH1 nối đuôi hàng xe, đèn đỏ thì đứng luôn trên ô vàng: xe cứu hỏa không ra được.
TH2 thấy ô vàng nên cố vọt qua lúc đèn đã đỏ: vượt đèn đỏ.
TH3 thấy phía trước kẹt, dừng TRƯỚC ô vàng, để ô trống: xe cứu hỏa ra được, đèn xanh thì đi tiếp."""
from t20 import *

L1, L2 = 1.75, 5.25
YB = 27                           # tâm ô vàng (dài 10 m) ngay trước cổng
ROADS = [road('v1', 'v', 0, -160, 160, lanes=2, solid=26, lane='dash'), road('h1', 'h', 0, -110, 110, lanes=2, solid=18)]
OBJS = [obj('yellowbox', L2, YB, 0, w=3.4, len=10), obj('driveway', 10.2, YB, 0, w=6, len=6.5, label='CỨU HỎA', arrow='none'),
        obj('building', 18.5, YB, 0, w=11, len=14, color='#b33a2e', sign='ĐỘI CỨU HỎA', style='plain'),
        obj('S', L1, 44), obj('SR', L2, 44)]
V = []


def den(T2, T3):
    up = [{"t": 0, "c": "Y"}, {"t": 2.6, "c": "R"}, {"t": T2, "c": "G"}, {"t": T2 + 3.0, "c": "Y"},
          {"t": T2 + 5.4, "c": "R"}, {"t": T3, "c": "R"}, {"t": T3 + 11.4, "c": "G"}]
    cr = [{"t": 0, "c": "R"}, {"t": 3.6, "c": "G"}, {"t": T2, "c": "R"}, {"t": T2 + 6.4, "c": "G"}, {"t": T3, "c": "G"},
          {"t": T3 + 8.0, "c": "Y"}, {"t": T3 + 10.4, "c": "R"}]
    L = light(up, up, cr, cr)
    return {"v1_h1": L}


def hang(n, t0, nlead=1, go=None):
    """Hàng xe phía trước (tuân thủ đèn) và xe chiều ngang."""
    V = [xe(f'{n}_t1', 'xe làn trái chờ đèn', 'car', L1, 40, L1, -160, 34, t0, i=2, obey=True, keep=True),
         xe(f'{n}_t2', 'xe làn trái chờ đèn', 'car', L1, 54, L1, -160, 34, t0 + .6, i=0, obey=True, keep=True),
         xe(f'{n}_x1', 'xe chiều ngang', 'car', -90, 1.75, 110, 1.75, 36, t0 + 4.0, i=3, obey=True, keep=True),
         xe(f'{n}_x2', 'xe máy chiều ngang', 'moto', 90, -5.6, -110, -5.6, 30, t0 + 4.4, i=4, obey=True, keep=True)]
    if nlead:
        V.append(veh(f'{n}_p1', 'xe phía trước dừng đèn đỏ', 'car', COL[1], t0, [P(L2, 38, 30), P(L2, 22, 24), P(L2, 16.3, 8, go=go)] + ([P(L2, 4, 24), P(L2, -160, 34)] if go else []), end='hide' if go else 'stop', keep=False))
    return V


def cuu_hoa(id, t0, go, t_coi):
    return veh(id, 'xe cứu hỏa', 'truck', '#c62828', t0,
               [P(12.0, YB, 0, go=go), P(9.0, YB + .6, 10), P(4.0, YB + 1.6, 12), P(-.6, YB + 3.6, 14), P(-3.6, YB + 8, 16), P(-5.25, YB + 16, 22),
                P(-5.25, 160, 40)],
               end='hide', v0=0, keep=False, fx=[fx('siren', t_coi, 8.0)])


T2 = 14.7
T3 = 31.2
LIGHTS = den(T2, T3)
# ---------- TH1: nối đuôi, đứng luôn trên ô vàng ----------
V += hang('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: đứng chờ đèn trên ô vàng', 'car', CHINH, 0, [P(L2, 58, 32), P(L2, 36, 24), P(L2, YB + 1, 8)], end='stop',
             main=True, keep=False, fx=[noi(5.6, 'Kẹt rồi, đứng đây chờ vậy.', 'think', 'tl'), camphat(8.6, 'ĐÃ GHI HÌNH: DỪNG TRONG VẠCH MẮT VÕNG'),
                                       fx('x', 9.6, 3.0)]))
V.append(veh('l1_ch', 'xe cứu hỏa bị chắn', 'truck', '#c62828', 0, [P(13.0, YB, 0), P(12.9, YB, 2)], end='stop', v0=0, keep=False,
             fx=[fx('siren', 5.4, 6.0), fx('horn', 6.6, .9), noi(6.4, 'Tránh ra, đi chữa cháy!', 'angry', 'br', 2.6)]))
P1 = 10.8
# ---------- TH2: cố vọt qua lúc đèn đã đỏ ----------
V += hang('l2', T2, 0)
V.append(veh('r2', 'TRƯỜNG HỢP 2: vọt qua lúc đèn đỏ', 'car', CHINH, T2, [P(L2, 70, 30), P(L2, 34, 30), P(L2, 20, 40), P(L2, -160, 44)],
             main=True, keep=False, fx=[noi(T2 + 3.2, 'Vàng rồi, vọt cho khỏi đứng ô vàng!', 'say', 'tl'),
                                        camphat(T2 + 6.3, 'ĐÃ GHI HÌNH: VƯỢT ĐÈN ĐỎ'), fx('x', T2 + 7.3, 3.0)]))
P2 = T2 + 8.6
# ---------- TH3: dừng trước ô vàng, để trống cổng ----------
G3 = T3 + 11.8
V += hang('l3', T3, go=T3 + 11.5)
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng trước ô vàng, chừa lối ra', 'car', CHINH, T3,
             [P(L2, 60, 32), P(L2, 46, 22), P(L2, YB + 9.2, 8, go=G3), P(L2, 20, 20), P(L2, -160, 34)], main=True, keep=False,
             fx=[noi(T3 + 3.0, 'Phía trước kẹt, chờ ngoài ô vàng.', 'think', 'tl'), fx('v', G3 - 2.4, 3.0)]))
V.append(cuu_hoa('l3_ch', T3, T3 + 7.4, T3 + 6.6))
P3 = G3 + 1.4
T4 = P3 + GAP
CUES = [bam(0, 40, 'r1'), bam(T2, 40, 'r2'), bam(T3, 40, 'r3')]
ZOOMS = [zoom('z1', .7, 2.4, L2, YB, mag=1.9, caption='Ô VÀNG: CẤM DỪNG TRONG Ô', color='#ffd21f', px=27, py=32, size=34),
         zoom('z2', T2 + 5.5, 2.0, 7.5, 11, mag=1.8, caption='ĐÈN ĐÃ ĐỎ', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', T3 + 7.6, 2.6, L2, YB, mag=1.6, caption='Ô TRỐNG: XE CỨU HỎA RA ĐƯỢC', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Đứng chờ đèn ngay trên ô vàng', 'Ô vàng kẻ lưới cấm dừng xe. Đứng trong ô là chắn lối ra của xe cứu hỏa.'),
        (P2, 'Né ô vàng bằng cách vượt đèn đỏ', 'Đèn đỏ đã bật trước khi qua vạch dừng. Sửa lỗi này bằng một lỗi nặng hơn.'),
        (P3, 'Dừng trước ô vàng, chừa ô trống', 'Thấy phía trước kẹt thì chờ ngoài ô. Đèn xanh, ô trống mới đi qua.')]
LUAT = ('Ô vàng kẻ lưới: cấm dừng trong ô',
        '• Vạch mắt võng: không dừng, đỗ xe trong ô.\n• Phía trước kẹt thì chờ ngoài ô, không lấn vào.\n• Chấp hành đèn: đèn vàng phải dừng trước vạch.',
        'Luật TTATGTĐB 2024 · Điều 18 · QCVN 41:2024 vạch mắt võng')
ket('Ô VÀNG KẺ LƯỚI: CHỜ ĐÈN ĐÂU?', ROADS, LIGHTS, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v27.json')
