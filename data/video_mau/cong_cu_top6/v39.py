"""Video 39 — Kẹt xe mà làn BRT trống, sang làn để quay đầu (reel Lái Lụa 3640576449457400, 98K view).
Đường 3 làn mỗi chiều, dải phân cách cỏ. Chiều đi lên: làn trong cùng là làn BRT (vạch vàng liền), chỉ 20 m cuối trước chỗ mở dải phân cách
(y=-40) là vạch vàng đứt. Hai làn thường kẹt, xe bò 12 km/h.
TH1 lách vào làn BRT từ sớm, chạy thẳng tới chỗ quay đầu. TH2 bò theo hàng, tới gần thì cắt ngang vạch liền vào làn BRT.
TH3 bò theo hàng tới đoạn vạch đứt, nhìn gương, chờ xe buýt BRT qua rồi mới sang làn và quay đầu."""
from t20 import *

XB, X2, X3 = 3.25, 6.75, 10.25          # làn BRT, làn thường giữa, làn thường ngoài
YO = -40
ROADS = [road('v1', 'v', 0, -22, 140, lanes=3, solid=0, lane='dash', median='large', medW=3, medStyle='grass', busA='inner', busLine='solid'),
         road('v2', 'v', 0, -220, -16, lanes=3, solid=0, lane='dash', median='large', medW=3, medStyle='grass', busA='inner', busLine='dash',
              medOpen=str(YO), openW=10)]
OBJS = [sign('R.412:abcdefgh', 'a', 13.6, 30, 3.0)]
BRT = '#1f8a4c'
V = []


def hang(n, t0, bo=()):
    """Hai làn thường kẹt, bò 12 km/h. bo: các (làn, y) để trống chỗ cho xe chính."""
    out = []
    for x in (X2, X3):
        for i, y in enumerate(range(64, -80, -8)):
            if (x, y) in bo:
                continue
            out.append(xe(f'{n}_q{int(x)}_{i}', 'xe kẹt', 'car' if (i + int(x)) % 3 else 'moto', x if (i + int(x)) % 3 else x + .6, y, x, -220, 12, t0,
                          i=i + int(x), keep=True))
    out += [xe(f'{n}_d1', 'xe ngược chiều', 'car', -XB, -150, -XB, 140, 26, t0, i=3),
            xe(f'{n}_d2', 'xe ngược chiều', 'car', -X3, -120, -X3, 140, 24, t0 + 1, i=0)]
    return out


def quay(y0):
    return [P(XB - .2, y0 + 4, 14, sig='L'), P(2.0, y0 - 1.5, 14, sig='L'), P(0, y0 - 4, 14, sig='L'), P(-3, y0 - 4.5, 14),
            P(-5.6, y0 - 2, 15), P(-X2, y0 + 3, 18), P(-X2, 140, 28)]


# ---------- TH1: chạy dọc làn BRT ----------
V += hang('l1', 0, bo={(X2, 32)})
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy dọc làn BRT', 'car', CHINH, 0,
             [P(X2, 32, 12), P(X2, 28, 12, sig='L'), P(XB, 18, 22, sig='L'), P(XB, 8, 30), P(XB, YO + 10, 30)] + quay(YO), main=True, keep=False,
             fx=[noi(.8, 'Làn BRT trống trơn, vào thôi!', 'say', 'tr'), camphat(4.0, 'ĐÃ GHI HÌNH: ĐI VÀO LÀN XE BUÝT NHANH'), fx('x', 5.0, 3.0)]))
V.append(xe('l1_bus', 'xe buýt BRT', 'bus', XB, 70, XB, -220, 34, .5, mau=BRT, keep=True,
            fx=[fx('horn', 3.6, .9), noi(3.8, 'Làn BRT không phải đường tắt!', 'angry', 'bl', 2.6)]))
P1 = 9.4
# ---------- TH2: cắt ngang vạch liền gần chỗ quay đầu ----------
T2 = P1 + GAP
V += hang('l2', T2, bo={(X2, 8)})
V.append(veh('r2', 'TRƯỜNG HỢP 2: cắt vạch liền vào làn BRT', 'car', CHINH, T2,
             [P(X2, 8, 12), P(X2, -2, 12, sig='L'), P(X2 - .6, -6, 12, sig='L'), P(XB, -13, 16, sig='L'), P(XB, YO + 10, 18)] + quay(YO),
             main=True, keep=False, fx=[camphat(T2 + 4.4, 'ĐÃ GHI HÌNH: CẮT VẠCH LIỀN LÀN BRT'), fx('x', T2 + 5.4, 3.0)]))
V.append(xe('l2_bus', 'xe buýt BRT', 'bus', XB, 64, XB, -220, 34, T2 + .2, mau=BRT, keep=True,
            fx=[fx('horn', T2 + 4.8, .9), noi(T2 + 5.0, 'Cắt ngang làn BRT à?!', 'angry', 'bl', 2.4)]))
P2 = T2 + 8.6
# ---------- TH3: tới đoạn vạch đứt, chờ BRT qua rồi sang ----------
T3 = P2 + GAP
G3 = T3 + 10.4
V += hang('l3', T3, bo={(X2, 0)})
V.append(veh('r3', 'TRƯỜNG HỢP 3: tới vạch đứt, chờ BRT qua mới sang', 'car', CHINH, T3,
             [P(X2, 0, 12), P(X2, -16, 12, sig='L'), P(X2, -22, 8, sig='L', go=G3), P(X2 - .8, -26, 10, sig='L'), P(XB, -32, 14, sig='L')] + quay(YO)[1:],
             main=True, keep=False, fx=[nhin(G3 - 3.4, 3.0, 'guong', 'left'), fx('v', G3 + 2.6, 3.0)]))
V.append(xe('l3_bus', 'xe buýt BRT', 'bus', XB, 60, XB, -220, 36, T3 + .2, mau=BRT, keep=True))
P3 = G3 + 4.4
T4 = P3 + GAP
CUES = [bam(0, 36, 'r1'), bam(T2, 36, 'r2'), bam(T3, 36, 'r3')]
ZOOMS = [zoom('z1', .5, 2.4, 13.6, 30, mag=2.0, caption='LÀN DÀNH RIÊNG XE BUÝT', color='#ffd21f', px=27, py=32, size=34),
         zoom('z2', T2 + 2.4, 2.4, 4.9, -10, mag=2.0, caption='VẠCH VÀNG LIỀN: KHÔNG ĐƯỢC CẮT', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', T3 + 2.4, 2.4, 4.9, -27, mag=2.0, caption='VẠCH ĐỨT: ĐƯỢC SANG ĐỂ QUAY ĐẦU', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Lách vào làn BRT cho nhanh', 'Làn BRT chỉ dành cho xe buýt nhanh. Chạy dọc trong đó là đi sai làn.'),
        (P2, 'Bò theo hàng rồi cắt vạch liền', 'Đoạn này vạch vàng liền: không được đè, không được cắt sang làn BRT.'),
        (P3, 'Tới đoạn vạch đứt, chờ BRT qua', 'Nhìn gương, nhường xe buýt, rồi mới sang làn ở đoạn vạch đứt và quay đầu.')]
LUAT = ('Làn BRT: chỉ cắt qua chỗ cho phép',
        '• Xe khác không đi vào làn dành riêng cho xe buýt.\n• Chỉ cắt qua ở đoạn vạch đứt, để rẽ hoặc quay đầu.\n• Quan sát, nhường xe buýt trước khi cắt qua.',
        'Luật TTATGTĐB 2024 · Điều 13 · QCVN 41:2024 biển R.412')
ket('LÀN BRT TRỐNG: VÀO QUAY ĐẦU?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v39.json')
