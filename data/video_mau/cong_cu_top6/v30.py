"""Video 30 — Vòng xuyến, muốn quay về con hẻm ngay sau lối ra (reel Lái Lụa 1022353560918502, 395K view).
Xe chính đi lên từ phía nam. Con hẻm nằm bên trái đường vừa đi (phía tây, y=30), sát lối ra phía nam của vòng xuyến.
TH1 quay đầu ngay trước vòng xuyến, cắt vạch liền vào thẳng hẻm. TH2 vào vòng rẽ trái tắt, đi ngược chiều vòng xuyến.
TH3 vào vòng, đi đúng chiều hết 3/4 vòng, ra lối phía nam rồi rẽ phải vào hẻm."""
import math
from t20 import *

R0, RO, RI = 17.0, 13.6, 9.6
YH = 32                                   # tâm con hẻm (phía tây)
ROADS = [road('v1', 'v', 0, -110, 120, lanes=2, solid=14), road('h1', 'h', 0, -70, 70, lanes=2, solid=12)]
HEM = [obj('ramp', -38.7, YH, 90, w=4.4, len=62.6, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='side', vergeW=1.2,
           vergeSide='both', gore=0, island=False),
       obj('roadtext', -18, YH, 0, w=6, len=2, text='HẺM 12', size=.9, color='white')]
OBJS = HEM + [obj('roundabout', 0, 0, w=2 * R0, len=2 * R0, isl=7, arm=7.4, lanes2=True, arrows=True, grass=True, **{'yield': True}),
        sign('R.303', '', 9.6, 22, 2.6), sign('W.206', '', 9.6, 56, 2.6),
        obj('building', -30, YH + 9, 0, w=10, len=8, color='#7a9bb5', sign='NHÀ TRONG HẺM', style='plain')]
D = math.pi / 180


def arc(r, a0, a1, v, step=24, sig=''):
    n = max(1, int(abs(a0 - a1) / step))
    return [P(r * math.cos((a0 + (a1 - a0) * i / n) * D), r * math.sin((a0 + (a1 - a0) * i / n) * D), v, sig=sig) for i in range(n + 1)]


VAO = [P(5.25, 48, 30), P(5.25, R0 + 4, 22)]
V = []


def nen(n, t0):
    return [veh(f'{n}_w', 'xe từ phía tây vào vòng', 'car', COL[1], t0 + 1.0,
                [P(-60, 5.25, 30), P(-R0 - 2, 5.25, 24)] + arc(RO, 160, -80, 24) + [P(5.25, -R0 - 3, 26), P(5.25, -110, 32)], keep=False),
            xe(f'{n}_m', 'xe máy ra khỏi vòng', 'moto', -5.6, 20, -5.6, 120, 28, t0 + .5, i=1)]


# ---------- TH1: quay đầu trước vòng xuyến, cắt vạch liền vào hẻm ----------
V += nen('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: quay đầu cắt vạch liền vào hẻm', 'car', CHINH, 0,
             [P(5.25, 66, 30), P(4.6, 46, 22, sig='L'), P(2.2, 40, 14, sig='L'), P(-1.5, 36, 12, sig='L'), P(-5.0, 33.5, 12, sig='L'),
              P(-9, YH, 14), P(-70, YH, 18)], main=True, keep=False,
             fx=[noi(.8, 'Hẻm ngay kia, quay đầu luôn!', 'say', 'tr'), camphat(4.6, 'ĐÃ GHI HÌNH: QUAY ĐẦU, ĐÈ VẠCH LIỀN'), fx('x', 5.6, 3.0)]))
P1 = 7.8
# ---------- TH2: vào vòng rẽ trái tắt, đi ngược chiều ----------
T2 = P1 + GAP
V += [v for v in nen('l2', T2) if v['id'].endswith('_m')]
V.append(veh('r2', 'TRƯỜNG HỢP 2: rẽ trái tắt, đi ngược chiều vòng xuyến', 'car', CHINH, T2,
             VAO + [P(3.4, R0 - 2.6, 16, sig='L'), P(0, RI + 1.4, 14, sig='L'), P(-3.4, R0 - 2.6, 14, sig='L'), P(-5.25, R0 + 4, 16),
                    P(-5.25, YH - 5, 14, sig='R'), P(-6.8, YH - 1.2, 12, sig='R'), P(-10, YH, 14), P(-70, YH, 18)],
             main=True, keep=False, fx=[camphat(T2 + 7.2, 'ĐÃ GHI HÌNH: ĐI NGƯỢC CHIỀU VÒNG XUYẾN'), fx('x', T2 + 8.2, 3.0)]))
V.append(veh('l2_ng', 'xe đang vào vòng', 'car', COL[2], T2 + 1.8, [P(-60, 5.25, 30), P(-R0 - 2, 5.25, 26)] + arc(RO, 160, 60, 26)
             + [P(5.25, R0 + 3, 26), P(5.25, 66, 30)][:0] + arc(RO, 60, -80, 26) + [P(5.25, -R0 - 3, 26), P(5.25, -110, 32)], keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 6.4, brakeTo=T2 + 9.0,
             fx=[fx('horn', T2 + 6.6, .9), noi(T2 + 6.8, 'Đi ngược chiều vòng xuyến à?!', 'angry', 'tl', 2.4)]))
P2 = T2 + 10.0
# ---------- TH3: đi đúng chiều 3/4 vòng, ra lối nam, rẽ phải vào hẻm ----------
T3 = P2 + GAP
V += [v for v in nen('l3', T3) if v['id'].endswith('_m')]
V.append(veh('r3', 'TRƯỜNG HỢP 3: đi hết vòng, ra lối phía nam, rẽ phải vào hẻm', 'car', CHINH, T3,
             [P(5.25, 48, 32), P(5.25, R0 + 4, 26)] + arc(RO, 72, -252, 28) + [P(-5.25, R0 + 3, 24, sig='R'), P(-5.25, YH - 6, 16, sig='R'), P(-6.8, YH - 1.2, 12, sig='R'),
                                            P(-10, YH, 14), P(-70, YH, 18)],
             main=True, keep=False, fx=[nhin(T3 + 2.6, 1.6, 'truoc', 'left'), fx('v', T3 + 16.6, 3.0)]))
P3 = T3 + 18.2
T4 = P3 + GAP
CAM = cue(0, -2, 12, 27)
CUES = [CAM, dict(CAM, t=T2), dict(CAM, t=T3)]
ZOOMS = [zoom('z1', .6, 2.6, -12, YH, mag=1.7, caption='HẺM CẦN VÀO: NGAY SAU LỐI RA', color='#ffd21f', px=27, py=24, size=32),
         zoom('z2', T2 + 4.2, 2.6, 0, 12, mag=1.7, caption='RẼ TRÁI TẮT: NGƯỢC CHIỀU', color='#ff4d4f', px=73, py=24, size=32),
         zoom('z3', T3 + 7.0, 2.6, 0, -6, mag=1.5, caption='ĐI ĐÚNG CHIỀU VÒNG XUYẾN', color='#2fd17a', px=73, py=24, size=32)]
POPS = [(P1, 'Quay đầu ngay trước vòng xuyến', 'Đoạn sát vòng xuyến là vạch liền. Quay đầu cắt vạch để chui vào hẻm là sai.'),
        (P2, 'Vào vòng nhưng rẽ trái tắt', 'Vòng xuyến chỉ đi một chiều, ngược chiều kim đồng hồ. Rẽ tắt là đâm đầu xe đang chạy vòng.'),
        (P3, 'Đi đúng chiều, ra lối nam, rẽ phải', 'Đi thêm 3/4 vòng chỉ mất vài giây. Ra đúng lối rồi xi nhan phải vào hẻm.')]
LUAT = ('Vòng xuyến: luôn đi một chiều',
        '• Đi vòng ngược chiều kim đồng hồ, nhường xe bên trái.\n• Không đè, cắt vạch liền để quay đầu.\n• Muốn quay lại: đi hết vòng rồi ra lối cần ra.',
        'Luật TTATGTĐB 2024 · Điều 15, Điều 22 · QCVN 41:2024 biển R.303')
ket('VÒNG XUYẾN: QUAY VỀ HẺM SAO?', ROADS, tat_den('v1_h1'), OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v30.json', offY=0)
