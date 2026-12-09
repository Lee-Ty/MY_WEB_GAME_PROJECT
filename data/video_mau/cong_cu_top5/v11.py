# Video 11 — Đỗ ven phố giờ tan tầm, xe máy kín làn: Lần 1 tạt ra luôn, Lần 2 xi nhan rồi ra ngay, Lần 3 chờ khoảng trống
from gen_common import *

XR, XL = 6.3, -6.3       # ô tô đỗ sát lề phải / trái
ROADS = [road('v1', 'v', 0, -150, 160, lanes=2, center='dash', lane='dash', solid=0)]
LIGHTS = {}
OBJS = []
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#2e9e5b', '#9aa3ad']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457', '#d9a400']
YE = 30.0                 # mốc tính giờ: xe máy qua y=0 lúc tau = y0 / v


def parked(n, t0):
    V = []
    for i, y in enumerate([-35.5, -29, -22.5, -16, -10.2, 7.4, 13.8, 20.2, 26.6, 33]):
        V.append(park(f'{n}_pr{i}', XR, y, COL[i % 7], 'up', start=t0, stopLamp=False))
    for i, y in enumerate([-32, -25.6, -19.2, -12.8, -6.4, 0, 6.4, 12.8, 19.2, 25.6, 32]):
        V.append(park(f'{n}_pl{i}', XL, y, COL[(i + 3) % 7], 'down', start=t0, stopLamp=False))
    return V


def stream(n, t0, taus, gaps=None):
    """Dòng xe máy đi lên ở 3 cột. taus: khoảng giờ (tính từ t0) xe máy qua y=0. gaps: {x: (a,b)} bỏ xe qua y=0 trong (a,b)."""
    V, k = [], 0
    cols = [(1.2, 33, -2.6, 1.05), (2.4, 31, -2.1, 1.25), (3.6, 34, -2.9, 1.15)]
    for ci, (x, vv, tau, sp) in enumerate(cols):
        j = 0
        while tau < taus:
            g = (gaps or {}).get(x)
            if not (g and g[0] < tau < g[1]):
                v = vv
                y0 = v / 3.6 * tau
                V.append(veh(f'{n}_m{k}', 'xe máy giờ tan tầm', 'moto', MCOL[(k * 4 + ci) % 9], t0,
                             [P(x + ((j * 3) % 3 - 1) * 0.12, y0, v), P(x, -150, v)],
                             style='helmet', stopLamp=False))
                k += 1
            tau += sp * (1 + 0.18 * ((j * 5) % 3 - 1))
            j += 1
    return V


def oncoming(n, t0):
    return [veh(f'{n}_d{i}', 'ô tô ngược chiều', 'car', COL[(i + 1) % 7], t0 + st, [P(-2.2, -60, 32), P(-2.2, 160, 32)])
            for i, st in enumerate([0.5, 4.0, 7.5])]


def red(id, name, t0, wait, sig, fxs, go=None, path=None):
    p0 = P(XR, 0, 0, wait=wait, sig=sig)
    if go is not None:
        p0['go'] = go
    pts = [p0] + (path or [P(XR, -0.6, 6, sig=sig), P(6.1, -1.9, 10, sig=sig), P(5.0, -4.6, 14, sig=sig), P(3.5, -9.5, 20),
                           P(3.2, -24, 28), P(3.2, -150, 32)])
    return veh(id, name, 'car', '#e8503a', t0, pts, end='hide', main=True, v0=0, keep=False, fx=fxs)


V = []
# ---------- LẦN 1: tạt ra luôn, không xi nhan ----------
V += parked('l1', 0) + oncoming('l1', 0) + stream('l1', 0, 12)
V.append(red('r1', 'TRƯỜNG HỢP 1: tạt ra luôn không xi nhan', 0, 3.0, '', [fx('x', 6.2, 3.0)]))
# ---------- LẦN 2: xi nhan rồi ra ngay ----------
T2 = 11.0
V += parked('l2', T2) + oncoming('l2', T2) + stream('l2', T2, 12)
V.append(red('r2', 'TRƯỜNG HỢP 2: xi nhan rồi ra ngay', T2, 3.6, 'L', [fx('x', T2 + 6.6, 3.0)]))
# ---------- LẦN 3: xi nhan, nhìn gương, chờ khoảng trống ----------
T3 = 22.6
V += parked('l3', T3) + oncoming('l3', T3) + stream('l3', T3, 14, gaps={2.4: (6.4, 11.2), 3.6: (5.9, 11.6)})
V.append(red('r3', 'TRƯỜNG HỢP 3: xi nhan, nhìn gương, chờ khoảng trống', T3, 0.5, 'L',
             [fx('look', T3 + 1.2, 3.6, side='left'), fx('v', T3 + 10.4, 3.0)], go=T3 + 6.4))

POPS = [
    pop('p1', 7.0, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Tạt ra luôn, không xi nhan, không nhìn gương',
        'Xe máy phía sau đang chạy nhanh, không kịp biết ô tô sắp ra. Không có khoảng trống thì không được ra.'),
    pop('p2', T2 + 7.4, 3.6, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Xi nhan rồi ra ngay: xi nhan chưa đủ',
        'Xi nhan chỉ là báo trước, không phải xin đường. Dòng xe máy phía sau còn kín thì phải chờ khoảng trống.'),
    pop('p3', T3 + 11.0, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Xi nhan, nhìn gương, chờ khoảng trống rồi mới ra',
        'Bật xi nhan sớm, nhìn gương và quay đầu kiểm tra điểm mù. Đợi hết cụm xe máy rồi mới nhập làn.'),
    pop('p4', 37.6, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Ra khỏi chỗ đỗ: xi nhan, nhìn gương, chờ khoảng trống',
        '• Báo hiệu bằng xi nhan trước khi cho xe chuyển bánh.\n• Quan sát gương, điểm mù, bảo đảm an toàn.\n• Nhường xe đang chạy trên làn, có khoảng trống mới nhập làn.',
        law='Luật TTATGTĐB 2024 · Điều 13, Điều 18' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 37.2, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 2.5, -2, 38), cue(T2, 2.5, -2, 38), cue(T3, 2.5, -2, 38)]
ZOOMS = [zoom('z1', T2 + 1.6, 2.6, 3.0, 12, caption='DÒNG XE MÁY PHÍA SAU', color='#ff4d4f'),
         zoom('z2', T3 + 5.4, 2.2, 3.0, 9, caption='CHỜ CÓ KHOẢNG TRỐNG', color='#2fd17a')]
S = scene('ĐỖ VEN PHỐ, XE MÁY KÍN LÀN · RA THẾ NÀO?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (37.8, [('TRƯỜNG HỢP 1', False), ('TRƯỜNG HỢP 2', False), ('TRƯỜNG HỢP 3', True)]), CUES, ZOOMS, 43.6)
save(S, 'raw/video11.json')
print('ok', len(V))
