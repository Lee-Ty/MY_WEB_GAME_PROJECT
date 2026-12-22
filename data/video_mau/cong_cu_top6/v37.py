"""Video 37 — Sót biển cấm rẽ trái ở ngã tư (reel Lái Lụa 2750291355385775, 100K view; cam hành trình nhắc biển).
Đường có dải phân cách giữa (cỏ 3 m), 2 làn mỗi chiều. Ngã tư có đèn, biển P.123a cấm rẽ trái. Sau ngã tư 34 m có chỗ mở dải phân cách để quay đầu.
TH1 không thấy biển, rẽ trái luôn. TH2 biết cấm, đi thẳng rồi quay đầu từ LÀN PHẢI, cắt ngang đầu xe làn trái.
TH3 cam hành trình nhắc từ xa: đi làn trái, qua ngã tư, quay đầu ở chỗ mở dải phân cách, quay lại rẽ phải."""
from t20 import *

XI, XO = 3.25, 6.75
YO = -34                         # chỗ mở dải phân cách
ROADS = [road('v1', 'v', 0, -200, 140, lanes=2, solid=20, median='large', medW=3, medStyle='grass', medOpen=str(YO), openW=9),
         road('h1', 'h', 0, -120, 120, lanes=2, solid=18)]
G, R = [{"t": 0, "c": "G"}], [{"t": 0, "c": "R"}]
LIGHTS = {"v1_h1": light(G, G, R, R)}
OBJS = [sign('P.123:ab', 'a', 11.0, 18, 3.0), obj('S', XI, 24), obj('SR', XO, 24), obj('S', XI, 46), obj('SR', XO, 46),
        obj('S', -XI, -24, 180), obj('SR', -XO, -24, 180),
        obj('building', -30, -16, 0, w=12, len=10, color='#7a9bb5', sign='NHÀ BẠN', style='plain')]
V = []


def nen(n, t0):
    return [park(f'{n}_w1', -17.2, 1.75, COL[3], 'right', start=t0, stopLamp=False),
            park(f'{n}_w2', 17.2, -1.75, COL[1], 'left', start=t0, stopLamp=False),
            park(f'{n}_w3', 17.6, -5.4, MCOL[5], 'left', 'moto', start=t0, stopLamp=False),
            xe(f'{n}_d1', 'xe ngược chiều', 'car', -XI, -120, -XI, 140, 36, t0, i=0),
            xe(f'{n}_d2', 'xe máy ngược chiều', 'moto', -7.4, -90, -7.4, 140, 30, t0 + 1, i=4)]


def quay_dau(x0, x1, yo, v=13, go=None):
    """Quay đầu ở chỗ mở dải phân cách tâm yo: từ làn x0 (đi lên) sang làn -x1 (đi xuống)."""
    p0 = P(x0 - .3, yo + 3, v, sig='L')
    if go:
        p0['go'] = go
    return [p0, P(x0 - 1.8, yo - 1.6, v, sig='L'), P(0, yo - 3.4, v, sig='L'), P(-x1 + 2.2, yo - 2.2, v),
            P(-x1, yo + 2.2, 16), P(-x1, yo + 12, 22)]


# ---------- TH1: rẽ trái luôn ----------
V += nen('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: rẽ trái nơi cấm', 'car', CHINH, 0,
             [P(XI, 46, 32), P(XI, 15, 26, sig='L'), P(2.8, 5, 20, sig='L'), P(-1.5, -1.0, 20, sig='L'), P(-10, -1.75, 24), P(-120, -1.75, 32)],
             main=True, keep=False,
             fx=[noi(.9, 'Rẽ trái là tới nhà rồi!', 'say', 'tl'), camphat(7.0, 'ĐÃ GHI HÌNH: RẼ TRÁI NƠI CẤM'), fx('x', 8.0, 3.0)]))
P1 = 9.4
# ---------- TH2: quay đầu từ làn phải ----------
T2 = P1 + GAP
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: quay đầu từ làn phải', 'car', CHINH, T2,
             [P(XO, 30, 32), P(XO, YO + 22, 30), P(XO, YO + 14, 22, sig='L'), P(XO - .6, YO + 7, 16, sig='L')] + quay_dau(XO - 1.2, XO, YO)
             + [P(-XO, 140, 32)], main=True, keep=False,
             fx=[noi(T2 + 1.0, 'À, cấm rẽ trái! Quay đầu vậy.', 'think', 'tl'), fx('x', T2 + 11.0, 3.0)]))
V.append(veh('l2_k', 'xe làn trái bị cắt đầu', 'car', COL[2], T2, [P(XI, 62, 30), P(XI, -200, 30)], keep=False,
             skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 9.4, brakeTo=0,
             fx=[fx('horn', T2 + 9.3, 1.0), noi(T2 + 9.6, 'Ơ, quay đầu từ làn phải à?!', 'angry', 'bl', 2.4)]))
P2 = T2 + 12.6
# ---------- TH3: cam nhắc từ xa, làn trái, quay đầu chỗ mở, rẽ phải ----------
T3 = P2 + GAP
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: qua ngã tư, quay đầu, quay lại rẽ phải', 'car', CHINH, T3,
             [P(XI, 8, 32), P(XI, YO + 22, 30), P(XI, YO + 10, 22, sig='L')] + quay_dau(XI, XO, YO, 15, go=T3 + 9.2)
             + [P(-XO, -16, 24, sig='R'), P(-XO, -10, 18, sig='R'), P(-8.2, -6.6, 16, sig='R'), P(-12, -5.25, 16), P(-120, -5.25, 30)],
             main=True, keep=False,
             fx=[noi(T3 + .5, 'CAM HÀNH TRÌNH: phía trước cấm rẽ trái!', 'say', 'tl', 2.6), nhin(T3 + 2.8, 1.4, 'guong', 'left'), nhin(T3 + 7.0, 2.0, 'truoc', 'left'),
                 fx('v', T3 + 15.0, 3.0)]))
P3 = T3 + 16.6
T4 = P3 + GAP
CUES = [bam(0, 38, 'r1'), bam(T2, 38, 'r2'), bam(T3, 36, 'r3')]
ZOOMS = [zoom('z1', .6, 2.4, 11.0, 18, mag=2.2, caption='BIỂN CẤM RẼ TRÁI', color='#ff4d4f', px=27, py=32, size=34),
         zoom('z2', T2 + 9.0, 2.4, 3.5, YO - 1, mag=1.7, caption='QUAY ĐẦU TỪ LÀN PHẢI', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', T3 + 3.8, 2.4, 0, YO, mag=1.7, caption='CHỖ ĐƯỢC QUAY ĐẦU', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Không để ý biển, rẽ trái luôn', 'Biển P.123a cấm rẽ trái ở ngã tư này. Camera ghi hình ngay lúc rẽ.'),
        (P2, 'Biết cấm rẽ, nhưng quay đầu sai làn', 'Quay đầu từ làn phải là cắt ngang đầu xe làn trái. Phải vào làn trong cùng từ sớm.'),
        (P3, 'Đi thẳng, quay đầu đúng chỗ, rẽ phải', 'Nghe nhắc biển từ xa nên kịp vào làn trái, quay đầu ở chỗ mở dải phân cách.')]
LUAT = ('Cấm rẽ trái: đi vòng cho đúng',
        '• Biển P.123a cấm rẽ trái, không cấm quay đầu.\n• Muốn quay đầu: vào làn trong cùng từ sớm, xi nhan.\n• Nhường xe đi cùng chiều và ngược chiều khi quay đầu.',
        'Luật TTATGTĐB 2024 · Điều 13, Điều 15 · QCVN 41:2024 biển P.123a')
ket('SÓT BIỂN CẤM RẼ TRÁI: SAO GIỜ?', ROADS, LIGHTS, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v37.json')
