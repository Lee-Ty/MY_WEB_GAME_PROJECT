"""Video 66 — Xe buýt ghé trạm: lách phải à? XE CHÍNH LÀ XE MÁY, chiều đi lên, trạm xe buýt bên phải (y = 0), xe buýt đứng cách lề hơn 1 m.
TH1 lách vào khe giữa xe buýt và lề: khách bước xuống, phanh gấp, ngã (KHÔNG chạm khách). TH2 vọt sang trái không nhìn: ô tô làn trong quệt phải.
TH3 giảm tốc phía sau xe buýt, nhìn gương, chờ ô tô qua, xi nhan rồi vượt bên trái, chừa khoảng cách."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='double')]
A, XB = 1.75, 4.95                                     # xe buýt: hông phải cách lề 1,2 m
OBJS = [obj('busstop', 5.9, 0, w=3, len=18, shelter=True, name='TRẠM XE BUÝT'), obj('S', A, 38), obj('S', 5.25, 38), obj('S', -A, -36, 180), obj('S', -5.25, -36, 180), obj('S', A, -40), obj('S', 5.25, -40)]
V = []


def nen(n, t0, di=0, khach=0):
    """Xe buýt đứng ở trạm; di: giờ chạy tiếp (0 = đứng mãi). khach: giờ khách bước xuống."""
    ra = [dung(f'{n}_bus', 'bus', XB, 0, 'up', t0, go=di, v=26, ten='xe buýt đón trả khách', mau='#2e9e5b', xa=165)]
    ra += dong(n + '_e', t0, 'v', -A, 1, 36, -160, 60, 18, ('car', 'pickup', 'car'), xa=165) + dong(n + '_f', t0, 'v', -3.5, 1, 34, -160, 60, 12, lech=.06, xa=165) + dong(n + '_g', t0, 'v', -5.3, 1, 33, -160, 60, 16, ('moto', 'car', 'moto'), lech=.1, xa=165)
    ra += [bo(f'{n}_c{k}', [(x, y, 0), (x + .02, y, 1)], t0, s, c, end='stop') for k, (x, y, s, c) in enumerate(((9.3, -2.2, 'adult', '#6a1b9a'), (9.1, .8, 'nonla', '#7d5a3c'), (8.6, -4.6, 'adult', '#3d7e8c')))]
    return ra


def khach(n, t, dung_=False):
    """Hai khách bước từ cửa xe buýt (hông phải) xuống lề."""
    e = 'stop' if dung_ else 'hide'
    return [bo(f'{n}_k1', [(6.62, 2.2, 2), (7.0, 2.1, 2)] + ([] if dung_ else [(8.3, 1.9, 4), (8.4, 26, 4.5)]), t, 'adult', '#d7574b', end=e)] + ([] if dung_ else [bo(f'{n}_k2', [(6.62, 2.4, 2), (7.3, 2.5, 3), (8.8, 2.7, 4), (9.2, 30, 4.5)], t + 2.0, 'nonla', '#1b3a6b')])


# ---------- TH1: lách khe bên phải ----------
T1 = 0
KH = 3.2                                               # khách bước xuống
PH = KH + .25
V += nen('l1', T1) + khach('l1', KH, True)
V.append(veh('r1', 'TRƯỜNG HỢP 1: lách vào khe bên phải xe buýt', 'moto', CHINH, T1, [P(6.0, 9.7 + U(28) * PH, 28), P(6.0, 18, 28), P(6.75, 11, 28), P(6.8, -165, 28)], main=True, keep=False, style='helmet', **phanh(PH), fall=NGA(.1, 1.2, 'time', PH + .45),
             fx=[noi(.8, 1.7, 'Có khe kìa, lách vô', 'think', 'bl'), fx('x', PH + 2.2, 2.8)]))
next(v for v in V if v['id'] == 'l1_k1')['fx'] = [noi(PH + .4, 1.8, 'Trời ơi!', 'angry', 'tr')]
V += [xe('l1_a', 'car', A, 24, A, -165, 36, T1), xe('l1_b', 'car', A, 46, A, -165, 36, T1), toi_dung('l1_s', 'moto', 5.6, 14, PH + 3, 26, T1), xe('l1_c', 'moto', 2.9, 60, 2.9, -165, 32, T1)]
P1 = round(PH + 2.7, 2)
# ---------- TH2: vọt sang trái không nhìn ----------
T2 = round(P1 + 3.9, 2)
CH = T2 + 4.0
V += nen('l2', T2) + khach('l2', T2 + 1.2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: vọt sang trái, không nhìn', 'moto', CHINH, T2, [P(5.4, 5.6 + U(30) * (CH - T2), 30), P(5.4, 14, 30), P(4.0, 9.6, 28), P(2.75, 5.8, 28), P(2.4, 1, 28), P(2.4, -165, 28)], main=True, keep=False, style='helmet', fall=NGA(1.2, -1.4),
             fx=[noi(T2 + 1.0, 1.7, 'Vượt trái cho lẹ', 'think', 'tl'), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l2_o', 'ô tô làn trong quệt phải', 'car', '#c9a227', T2, [P(A - .15, 7.6 + U(42) * (CH - T2), 42), P(A - .15, -165, 42)], keep=False, **phanh(CH + .02), fx=[fx('horn', CH - .4, .9), noi(CH + .9, 1.8, 'Ra mà không báo!', 'angry', 'tl')]))
V += [toi_dung('l2_s1', 'car', A, 20, CH + 2.8, 34, T2), toi_dung('l2_s2', 'moto', 3.6, 16, CH + 2.4, 32, T2), toi_dung('l2_s3', 'car', 5.2, 18.6, CH + 3.0, 30, T2)]
P2 = round(CH + 2.6, 2)
# ---------- TH3: chờ, nhìn gương, vượt bên trái ----------
T3 = round(P2 + 3.9, 2)
D3 = T3 + 3.0                                          # tới sau xe buýt
G3 = T3 + 2.2
QUA = T3 + 5.2                                         # ô tô qua mặt
DI3 = QUA + .8
YD = 12.6
V += nen('l3', T3) + khach('l3', T3 + 1.4)
m = U(26)
V.append(veh('r3', 'TRƯỜNG HỢP 3: chờ, nhìn gương, xi nhan rồi vượt bên trái', 'moto', CHINH, T3, [P(4.9, YD + m * (D3 - T3 - m / 8), 26), P(4.9, YD, 24, go=round(DI3, 2), sig='L'), P(4.5, YD - 2.6, 12, sig='L'), P(2.9, YD - 7, 18, sig='L'), P(2.2, 0, 24, sig='L'), P(2.3, -9, 26, sig='R'), P(4.6, -20, 28, sig='R'), P(5.2, -30, 30), P(5.2, -165, 32)], main=True, keep=False, style='helmet',
             fx=[noi(T3 + .8, 1.7, 'Có khách lên xuống', 'say', 'br'), nhin(G3, round(QUA - G3 + .3, 2), 'guong', 'left'), fx('v', DI3 + 3.0, 2.8)]))
V.append(xe('l3_o', 'car', A, YD + U(38) * (QUA - T3), A, -165, 38, T3, ten='ô tô làn trong đi qua', mau='#2f5fa8'))
V += [xe('l3_a', 'car', A, -14, A, -165, 38, T3), toi_dung('l3_s', 'car', 5.2, 19.5, T3 + 5.6, 26, T3)]
P3 = round(DI3 + 3.4, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Khe bên phải là lối khách xuống', 'Khách bước ra ngay trước bánh xe của bạn.'),
           ('Vượt trái cũng phải nhìn gương', 'Ô tô làn trong không kịp tránh.'),
           ('Chờ, nhìn, báo, rồi vượt trái', 'Chỉ mất vài giây, không ai phải phanh.'),
           ('Xe buýt đang đón khách?', ['Theo luật, vượt xe thì vượt về bên trái.', 'Phải quan sát, báo hiệu, đủ khoảng cách.', 'Có khách lên xuống thì giảm tốc, chờ một nhịp.']), 'Điều 14')
Z = 40
CUES = [cue(0, 2.4, 10, Z), cue(PH + .4, 2.4, 1, Z, 1.6), cue(T2, 2.4, 14, Z), cue(T2 + 2.6, 2.4, 2, Z, 1.8), cue(T3, 2.4, 14, Z), cue(DI3 + .3, 2.4, -5, Z, 2.4), bam(DI3 + 3.4, Z, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', KH - .5, 1.7, 'l1_k1', 'KHÁCH ĐANG BƯỚC XUỐNG', mag=1.9, px=24, py=80),
         khung_nguy('z2', CH - 1.8, 1.7, 'l2_o', 'Ô TÔ LÀN TRONG', mag=1.5, px=24, py=80),
         nhin_sau('z3', G3 + .1, round(QUA - G3 + .35, 2), 'l3_o', 'chuyen_trai', 'CÓ Ô TÔ')]
if __name__ == '__main__':
    luu('XE BUÝT GHÉ TRẠM: LÁCH PHẢI?', 'ngoc', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH)
# Sinh nhà cây: bocay.json = [[7,-24,14,30]]
