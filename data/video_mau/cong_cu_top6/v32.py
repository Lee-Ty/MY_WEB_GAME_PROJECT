"""Video 32 — Trên cầu có được vượt không? (reel Lái Lụa 1144598054644790, 135K view)
Quốc lộ 1 làn mỗi chiều qua cầu sông dài 80 m (y từ -40 tới -120). Tim đường vạch đứt, từ 40 m trước cầu tới 30 m sau cầu là vạch liền,
có biển cấm vượt P.125 và hết cấm vượt DP.133. Xe tải 40 km/h đi trước.
TH1 vượt ngay trên cầu: xe ngược chiều phải phanh gấp. TH2 bắt đầu vượt ở cuối đoạn vạch đứt, nhưng phần lớn quãng vượt nằm trên cầu.
TH3 bám sau xe tải qua hết cầu, tới đoạn vạch đứt, nhìn rõ phía trước rồi mới vượt."""
from t20 import *

LANE = 1.75
Y0, Y1 = -900, 200
YC0, YC1 = -32, -128             # đầu cầu, cuối cầu (mặt cầu 96 m, sông 84 m)
YS0, YS1 = 14, -165              # đoạn vạch liền
YH0, YH1 = -2, -158              # đường bắt đầu thu hẹp, nở lại hết
RW, RN, LW = 10.4, 6.6, 7.4      # mặt nhựa đường thường, mặt đường trên cầu, bề rộng giữa hai vạch mép


def ramp(x, y, length, **kw):
    d = dict(w=7.2, len=length, ang0=0, ang=0, edgeL='solid', edgeR='solid', edgeW=0.15, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
    d.update(kw)
    return obj('ramp', x, y + length / 2, 0, **d)


def tim(kieu, a, b):
    return ramp(-.01, b, a - b, w=.02, edgeL=kieu, edgeR='none', edgeW=.16)


def doan(a, b, w, w1=0, lw=LW, lw1=0):
    """Đoạn đường từ y=a (phía sau) tới y=b (phía trước): mặt nhựa + làn có vạch mép; w ở đầu b, w1 ở đầu a."""
    return [ramp(0, b, a - b, w=w, w1=w1, edgeL='none', edgeR='none'), ramp(0, b, a - b, w=lw, w1=lw1)]


OBJS = [obj('river', 0, (YC0 + YC1) / 2, 0, w=320, len=84, bank=6, flow=1.0),
        obj('bridge', 0, (YC0 + YC1) / 2, 0, w=RN + 2.6, len=YC0 - YC1, shadow=2.2, piers=3, apron=YH0 - YC0, flare=1.5, name='CẦU PHÚ THỨ'),
        *doan(Y1, YH0, RW), *doan(YH0, YC0, RN, RW, RN, LW), *doan(YC0, YC1, RN, lw=RN), *doan(YC1, YH1, RW, RN, LW, RN), *doan(YH1, Y0, RW),
        tim('dash', Y1, YS0), tim('solid', YS0, YS1), tim('dash', YS1, Y0),
        sign('W.212', '', 6.4, 44, 2.8), sign('P.125', '', 6.4, 22, 2.8), sign('DP.133', '', 6.4, YS1 - 4, 2.8)]
for k in range(240):
    y = Y1 - (k * 43 % (Y1 - Y0))
    sd = 1 if k % 2 else -1
    x = sd * (8 + (k * 11 % 30))
    if -126 < y < -34 or (-36 < y < -24 and 0 < x < 22) or (sd > 0 and abs(y - 44) < 4 or abs(y - 22) < 4) and abs(x) < 11:
        continue
    OBJS.append(obj('tree', x, y, 0, size=round(.8 + (k % 5) * .12, 2)))
TK = '#6b4f2a'
V = []


def tai(id, t0, y0=0):
    return xe(id, 'xe tải 40 km/h', 'truck', LANE, y0, LANE, Y0, 40, t0, mau=TK)


# ---------- TH1: vượt trên cầu ----------
D = 4.8                          # xuất phát sớm hơn bản đầu 4,8 giây (60 m), trước biển cầu hẹp và cấm vượt
V.append(tai('l1_tk', 0, round(-20 + D * 40 / 3.6, 2)))
V.append(veh('l1_ng', 'xe ngược chiều', 'car', COL[0], .6 + D, [P(-LANE, -274, 55), P(-LANE, Y1, 55)], keep=False, skid='on', skidFrom=0, skidTo=0,
             brakeAt=6.6 + D, brakeTo=9.6 + D, fx=[fx('flash', 6.2 + D, 1.6, mode='high', bright=1), fx('horn', 6.4 + D, 1.2), noi(6.7 + D, 'Vượt trên cầu à?!', 'angry', 'tl', 2.4)]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: vượt ngay trên cầu', 'car', CHINH, 0,
             [P(LANE, 2 + D * 12.5, 45), P(LANE, -40, 45, sig='L'), P(-LANE, -58, 58), P(-LANE, -150, 62, sig='R'), P(LANE, -172, 58), P(LANE, Y0, 52)], main=True, keep=False,
             fx=[noi(4.3, 'Cầu vắng, vượt nhanh thôi!', 'say', 'tl'), fx('x', 7.2 + D, 3.0)]))
P1 = 8.8 + D
# ---------- TH2: bắt đầu ở vạch đứt, vượt xong trên cầu ----------
T2 = P1 + GAP
V.append(tai('l2_tk', T2, 28))
V.append(veh('r2', 'TRƯỜNG HỢP 2: bắt đầu ở vạch đứt, vượt trên cầu', 'car', CHINH, T2,
             [P(LANE, 56, 45), P(LANE, 34, 45, sig='L'), P(-LANE, 18, 58), P(-LANE, -80, 62, sig='R'), P(LANE, -102, 58), P(LANE, Y0, 52)], main=True, keep=False,
             fx=[noi(T2 + .8, 'Còn vạch đứt, vượt kịp mà!', 'say', 'tl'), camphat(T2 + 3.8, 'ĐÃ GHI HÌNH: VƯỢT XE NƠI VẠCH LIỀN'), fx('x', T2 + 5.6, 3.0)]))
P2 = T2 + 7.4
# ---------- TH3: qua hết cầu, tới vạch đứt mới vượt ----------
T3 = P2 + GAP
V.append(tai('l3_tk', T3, -91))
V.append(xe('l3_ng', 'xe ngược chiều', 'car', -LANE, -231, -LANE, Y1, 55, T3 + .4, i=2))
V.append(veh('r3', 'TRƯỜNG HỢP 3: qua hết cầu mới vượt', 'car', CHINH, T3,
             [P(LANE, -75, 40), P(LANE, YS1 - 2, 40, sig='L'), P(-LANE, YS1 - 20, 56), P(-LANE, YS1 - 118, 62, sig='R'), P(LANE, YS1 - 140, 56), P(LANE, Y0, 52)],
             main=True, keep=False, fx=[noi(T3 + .8, 'Trên cầu là vạch liền, bám theo đã.', 'think', 'tl'), nhin(T3 + 6.6, 1.6, 'truoc', 'left'),
                                        fx('v', T3 + 10.4, 3.0)]))
P3 = T3 + 12.0
T4 = P3 + GAP
ZM = 26
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [khung_nguy('z0', 5.6 + D, 2.2, 'l1_ng', 'XE NGƯỢC CHIỀU ĐANG TỚI', px=27, py=30),
         zoom('z1a', .5, 1.7, 6.4, 44, mag=2.2, caption='BIỂN BÁO CẦU HẸP', color='#ffd21f', px=27, py=30, size=32),
         zoom('z1b', 2.3, 1.8, 6.4, 22, mag=2.2, caption='BIỂN CẤM VƯỢT TRƯỚC CẦU', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z2', T2 + 2.6, 2.4, 0, 6, mag=2.0, caption='ĐÃ SANG ĐOẠN VẠCH LIỀN', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z3', T3 + 5.2, 2.4, 6.4, YS1 - 4, mag=2.2, caption='HẾT CẤM VƯỢT, VẠCH ĐỨT', color='#2fd17a', px=27, py=30, size=32)]
POPS = [(P1, 'Vượt ngay trên cầu', 'Cầu hẹp, lan can hai bên, không có chỗ tránh. Xe ngược chiều phải phanh gấp.'),
        (P2, 'Bắt đầu ở vạch đứt, vượt xong trên cầu', 'Cả quãng vượt phải nằm trong đoạn được vượt. Vượt đè lên vạch liền trên cầu vẫn là sai.'),
        (P3, 'Bám theo qua hết cầu rồi mới vượt', 'Hết biển cấm vượt, vạch đứt, phía trước thông thoáng: xi nhan, vượt, về làn.')]
LUAT = ('Trên cầu có được vượt không?',
        '• Không vượt trên cầu hẹp có một làn xe mỗi chiều.\n• Không vượt nơi có vạch liền, biển cấm vượt P.125.\n• Chỉ vượt khi phía trước đủ xa, không có xe ngược chiều.',
        'Luật TTATGTĐB 2024 (quy định vượt xe) · QCVN 41:2024 biển P.125')
ket('TRÊN CẦU CÓ ĐƯỢC VƯỢT KHÔNG?', [], {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v32.json',
    sua=lambda S: S['map'].update({'groundColor': '#8dbb7f', 'tiles': False}))
