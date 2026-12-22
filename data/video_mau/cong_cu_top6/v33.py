"""Video 33 — Kẹt ở lối ra cao tốc (reel Lái Lụa 1721536049535621, 123K view).
Lối ra dựng như bài 18 (làn giảm tốc: vát -> vạch dày đứt -> liền -> mũi xương cá -> nhánh ra cong phải). Hàng xe chờ ra kín làn giảm tốc
và tràn ngược ra làn phải cao tốc, bò 5 km/h. Làn trái vẫn chạy 85.
TH1 chạy trên làn dừng khẩn cấp vượt cả hàng chờ rồi chen vào. TH2 chạy làn trái lên sát lối ra rồi đứng chờ chen: dừng giữa làn cao tốc.
TH3 xi nhan phải từ sớm, nối vào cuối hàng ở làn phải, bò theo hàng vào làn giảm tốc."""
import math
from cao_toc import *

XE, W = XEDGE, 3.5
LA = XE + W / 2                 # tâm làn giảm tốc 10,75
XK = XE + 1.3                   # tâm làn dừng khẩn cấp (lề cứng 2,6 m)
SOLID, DASH, TAPER = 25, 80, 30
RL, RANG, RL2 = 90, 30, 110
XRAIL = XE + 2.9
ROADS, OBJS, B = cao_toc(Y0=-500, Y1=520, le=2.6, gia=(), ruong=False, ray_phai=False)


def ramp(x, y, length, r=0, **kw):
    d = dict(w=3.5, len=length, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=0.18, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
    d.update(kw)
    a = math.radians(r)
    return obj('ramp', round(x, 3), round(y + length / 2 * math.cos(a), 3) if r in (0, 180) else y, r, **d)


def rails(Pp):
    for (x0, y0), (x1, y1) in zip(Pp, Pp[1:]):
        L = math.hypot(x1 - x0, y1 - y0)
        OBJS.append(obj('rail', round((x0 + x1) / 2, 3), round((y0 + y1) / 2, 3), round(math.degrees(math.atan2(x1 - x0, -(y1 - y0))), 3),
                        w=0.5, len=round(L + .06, 2), post=2))


def exit_xy(s, off=0):
    n, x, y = 200, LA, 0
    for i in range(n):
        u = (i + .5) / n * s
        ph = math.radians(RANG * min(u, RL) / RL)
        x += math.sin(ph) * s / n
        y -= math.cos(ph) * s / n
    ph = math.radians(RANG * min(s, RL) / RL)
    return round(x + off * math.cos(ph), 3), round(y + off * math.sin(ph), 3)


def taper_edge(u):
    return W * u * u * (3 - 2 * u)


N = 0
yS, yD, yT = N + SOLID, N + SOLID + DASH, N + SOLID + DASH + TAPER
h = TAPER / 2
th = math.degrees(W / 2 / h * 2)
ew = W + .36
OBJS.append(ramp(LA + .6, N, SOLID + DASH, w=ew + 1.2))
OBJS.append(ramp(LA + .6, yD, h, w=ew + 1.2, ang0=0, ang=-th))
OBJS.append(ramp(XE + W / 2 - (2.2 / 2 - .18) + .6, yD + h, h, w=3.4, ang0=-th, ang=0))
OBJS.append(ramp(LA, N, RL, r=180, w=ew + 2.2, ang0=0, ang=-RANG))
ex, ey = exit_xy(RL)
a = math.radians(RANG)
cx, cy = ex + RL2 / 2 * math.sin(a), N + ey - RL2 / 2 * math.cos(a)
for w_, e, d in ((ew + 1.2, 'none', .6), (ew, 'solid', 0)):
    OBJS.append(obj('ramp', round(cx + d * math.cos(a), 3), round(cy + d * math.sin(a), 3), RANG, **dict(w=w_, len=RL2, ang0=0, ang=0, edgeL=e, edgeR=e,
                edgeW=.18, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)))
OBJS.append(ramp(LA, N, RL, r=180, w=ew, ang0=0, ang=-RANG, edgeL='solid', edgeR='solid', gore=34, goreSide='right', island=True, islandIn=2.6))
OBJS.append(ramp(LA, N, SOLID, w=ew, edgeL='solid', edgeR='solid', edgeWL=.4))
OBJS.append(ramp(LA, yS, DASH, w=ew, edgeL='dash', edgeR='solid', edgeWL=.4))
OBJS.append(ramp(XE + W - (3.5 / 2 - .18), yD, h, w=3.5, ang0=0, ang=-th, edgeR='solid'))
OBJS.append(ramp(XE + W / 2 - (2.2 / 2 - .18), yD + h, h, w=2.2, ang0=-th, ang=0, edgeR='solid'))
# vạch mép phải cao tốc (liền) chỉ có trước đoạn vát và sau mũi lối ra; trong đoạn lối ra để làn giảm tốc tự kẻ vạch đứt / liền của nó
for o in [o for o in OBJS if o['k'] == 'ramp' and abs(o['x'] - (XE + 1.3)) < .01]:
    OBJS.remove(o)
    OBJS += [ramp(XE + 1.3, yT, 520 - yT, w=2.6, edgeL='solid', edgeW=.16), ramp(XE + 1.3, -500, 500 + N, w=2.6, edgeL='solid', edgeW=.16)]
OBJS += [obj('R', LA, N + 22, 0), obj('R', LA, N + 56, 0), obj('roadtext', XK, 300, -90, w=12, len=2.2, text='LÀN KHẨN CẤP', size=1.0)]
Pr = [(XRAIL + (XE + W + 1.5 - XRAIL) * taper_edge(i / 6) / W, yT - i * TAPER / 6) for i in range(7)]
Pr += [(XE + W + 1.5, N)] + [(lambda q: (q[0], N + q[1]))(exit_xy(s, W / 2 + 1.5)) for s in range(10, RL + RL2 + 1, 10)]
rails(Pr)
rails([(XRAIL, N - 52), (XRAIL, -500)])
rails([(XRAIL, 520), (XRAIL, yT)])
for i, yb in enumerate(range(-500, 510, 11)):
    OBJS.append(obj('field', -(XE + 2.6 + 7), yb + 5.5, 0, w=12, len=11, rows='h', shade=i % 2, dike=.4))
    if yb > yT + 4 or yb < -150:
        OBJS.append(obj('field', XE + 2.6 + 7, yb + 5.5, 0, w=12, len=11, rows='h', shade=(i + 1) % 2, dike=.4))
OBJS.append(sign('I.4', '', 0, 0, 1) if False else obj('roadtext', LA, 70, 0, w=4, len=2.4, text='RA', size=1.0))

# ---------- đường đi của hàng chờ: làn phải -> vát -> làn giảm tốc -> nhánh ra ----------
TUYEN = [(L2, 520), (L2, yT - 2), (LA - 1.2, yT - 24), (LA, yD - 12), (LA, N)] + [(lambda q: (q[0], N + q[1]))(exit_xy(s)) for s in range(15, 200, 15)]


def tu(d0, v):
    """Các điểm của TUYEN tính từ quãng d0 (m) trở đi, tốc độ v."""
    out, acc = [], 0
    for (x0, y0), (x1, y1) in zip(TUYEN, TUYEN[1:]):
        L = math.hypot(x1 - x0, y1 - y0)
        if acc + L >= d0:
            u = max(0, (d0 - acc) / L)
            if not out:
                out.append(P(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, v))
            out.append(P(x1, y1, v))
        acc += L
    return out


def toa_do(d):
    p = tu(d, 0)[0]
    return p['x'], p['y']


VQ = 5
D_DAU = 560                   # quãng của xe đầu hàng lúc bắt đầu
HANG = [D_DAU - 8 * k for k in range(0, 34)]          # 34 xe cách nhau 8 m
COLQ = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad', '#2e7d5b', '#8d5a3b']


def hang(n, t0, bo=()):
    out = []
    for k, d in enumerate(HANG):
        if k in bo:
            continue
        out.append(veh(f'{n}_h{k}', 'xe xếp hàng ra', 'truck' if k % 7 == 3 else 'car', COLQ[k % 8], t0, tu(d, VQ), keep=False, stopLamp=True))
    return out


def trai(n, t0):
    return [xe(f'{n}_t{i}', 'xe làn trái', 'car', L1, y, L1, -500, 85, t0, i=i) for i, y in enumerate((420, 330, 230))]


D_DUOI = HANG[-1]
X_DUOI, Y_DUOI = toa_do(D_DUOI)            # đuôi hàng (làn phải)
V = []
# ---------- TH1: chạy làn khẩn cấp vượt hàng ----------
V += hang('l1', 0) + trai('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy làn khẩn cấp vượt hàng', 'car', CHINH, 0,
             [P(L2, Y_DUOI + 60, 60), P(L2, Y_DUOI + 26, 50, sig='R'), P(XK, Y_DUOI + 6, 44), P(XK, yT + 34, 44), P(XK, yT + 14, 26, sig='L'),
              P(LA, yT - 6, 10), P(LA, yD - 20, VQ)], main=True, keep=False,
             fx=[noi(.8, 'Kẹt quá, đi làn khẩn cấp cho nhanh!', 'say', 'tl'), camphat(4.6, 'ĐÃ GHI HÌNH: ĐI VÀO LÀN DỪNG KHẨN CẤP'), fx('x', 5.6, 3.0)]))
P1 = 7.4
# ---------- TH2: chạy làn trái lên sát lối ra, đứng chờ chen ----------
T2 = P1 + GAP
V += hang('l2', T2)
S2 = T2 + 10.9
TB2 = T2 + 9.5                                           # giờ phanh (đo: xe tới y = yS + 9 lúc này)
V.append(veh('r2', 'TRƯỜNG HỢP 2: đứng ở làn giữa chờ chen vào', 'car', CHINH, T2,
             [P(L1, yT + 30, 70), P(L1, yT, 60, sig='R'), P(L2, yT - 28, 50, sig='R'), P(L2, -500, 46, sig='R')], main=True, keep=False,
             brakeAt=TB2, brakeTo=0, squeal='off',
             fx=[noi(S2 - 1.0, 'Đứng đây chờ khe chen vào.', 'think', 'tl'), fx('x', S2 + 3.0, 3.0)]))
YS_S = yS + 4.4 + 5 + quang_phanh(80)                      # chỗ xe sau bắt đầu phanh
V.append(veh('l2_s', 'xe phía sau 80 km/h', 'car', COL[2], T2, [P(L1, YS_S + 80 / 3.6 * (S2 + .6 - T2) + 3, 80), P(L1, yT + 10, 80), P(L2, yT - 25, 80), P(L2, -500, 80)],
             keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=S2 + .6, brakeTo=0, fx=[fx('horn', S2 + .6, 1.2), noi(S2 + 1.2, 'Dừng giữa làn cao tốc à?!', 'angry', 'bl', 2.4)]))
P2 = S2 + 4.6
# ---------- TH3: nối vào cuối hàng ở làn phải ----------
T3 = P2 + GAP
V += hang('l3', T3) + trai('l3', T3)
G3 = T3 + 7.6
Y3 = Y_DUOI + 8 - VQ / 3.6 * 7.6           # chỗ dừng sau đuôi hàng (đuôi hàng đã nhích lên)
V.append(veh('r3', 'TRƯỜNG HỢP 3: xi nhan sớm, nối đuôi hàng chờ', 'car', CHINH, T3,
             [P(L2, Y3 + 72, 60, sig='R'), P(L2, Y3 + 26, 48, sig='R'), P(L2, Y3 + 8, 22, sig='R'), P(L2, Y3, 8, sig='R', go=G3)] + tu(D_DUOI + 2, VQ)[1:],
             main=True, keep=False, fx=[noi(T3 + .8, 'Kẹt thì xếp hàng, nhích dần.', 'think', 'tl'), fx('v', G3 + 1.0, 3.0)]))
P3 = G3 + 2.6
T4 = P3 + GAP
ZM = 24
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [zoom('z1', 2.2, 2.4, XK, Y_DUOI - 4, mag=1.8, caption='LÀN DỪNG KHẨN CẤP', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z2', S2 - .4, 2.4, L2, yS, mag=1.6, caption='ĐỨNG CHỜ GIỮA LÀN CAO TỐC', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z3', T3 + 3.0, 2.4, L2, Y_DUOI - 4, mag=1.6, caption='NỐI VÀO CUỐI HÀNG', color='#2fd17a', px=27, py=30, size=32)]
POPS = [(P1, 'Đi làn khẩn cấp vượt cả hàng chờ', 'Làn dừng khẩn cấp chỉ dành cho xe gặp sự cố, xe cứu thương, cứu hộ. Không phải đường tắt.'),
        (P2, 'Đứng ở làn giữa chờ chen vào', 'Dừng xe trên làn cao tốc đang chạy 80 km/h: xe phía sau phải phanh gấp, rất dễ đâm đuôi.'),
        (P3, 'Xi nhan sớm, nối vào cuối hàng', 'Chậm vài phút nhưng không chen, không chặn ai. Nhích theo hàng vào làn giảm tốc.')]
LUAT = ('Kẹt ở lối ra: xếp hàng từ sớm',
        '• Không chạy vào làn dừng khẩn cấp khi xe không gặp sự cố.\n• Không dừng xe trên làn đường cao tốc.\n• Muốn ra: chuyển sang làn phải từ sớm, vào làn giảm tốc.',
        'Luật TTATGTĐB 2024 · Điều 25 (đường cao tốc)')
ket('KẸT LỐI RA CAO TỐC: LÀM SAO?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v33.json', B=B)
print('đuôi hàng', X_DUOI, Y_DUOI)
