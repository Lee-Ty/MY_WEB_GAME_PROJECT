"""Video 67 — Xe đạp phía trước: vượt sát à? Xe chính là ô tô, chiều đi lên, đường 1 làn mỗi chiều, tim đường vạch vàng ĐỨT. Phía trước là bác đi xe đạp đội nón lá.
TH1 vượt sát 0,5 m: gió và giật mình làm xe đạp loạng choạng, ngã (ô tô KHÔNG chạm). TH2 vượt đúng lúc có xe ngược chiều: kẹt ở giữa, hai ô tô phanh gấp đối đầu.
TH3 đi chậm phía sau, chờ xe ngược chiều qua, xi nhan, vượt cách khoảng 1,5 m. Mốc 1,5 m là lời khuyên, không phải số trong luật."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -230, 170, lanes=1, solid=0, center='dash')]
XD, VD = 3.05, 12                                      # xe đạp đi sát lề
OBJS = [obj('S', 1.75, 44), obj('S', -1.75, -40, 180)]
V = []


def dap(id, t0, y0, **kw):
    return veh(id, 'bác đi xe đạp', 'bike', '#2f7d4f', t0, [P(XD, y0, VD), P(XD, -225, VD)], keep=False, style='nonla', **kw)


def nen(n, t0, bo_e=()):
    ra = dong(n + '_e', t0, 'v', -2.3, 1, 32, -190, 60, 15, ('moto', 'car', 'moto', 'moto'), lech=.1, xa=165, bo_qua=bo_e)
    ra += [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-5.4, -20, 40, 4, '#6a1b9a'), (5.3, -30, -40, 4, '#ef6c00'), (5.6, 30, 40, 4, '#3d7e8c')))]
    return ra


# ---------- TH1: vượt sát ----------
T1 = 0
Q1 = 3.6                                               # ngang xe đạp
yd = 6.0                                               # xe đạp ở đây lúc đó
V += nen('l1', T1, [(-60, 30)])
V.append(veh('r1', 'TRƯỜNG HỢP 1: vượt sát xe đạp, không giảm tốc', 'car', CHINH, T1, [P(1.75, yd + U(44) * Q1, 44), P(1.7, yd + 14, 44), P(1.2, yd + 4, 44), P(1.2, yd - 8, 44), P(1.7, -30, 44), P(1.75, -225, 44)], main=True, keep=False, brakeAt=round(Q1 + .9, 2), brakeTo=0, skid='off',
             fx=[noi(.7, 1.7, 'Lọt mà, vượt luôn', 'think', 'tl'), fx('x', Q1 + 2.4, 2.8)]))
V.append(dap('l1_d', T1, yd + U(VD) * Q1, brakeAt=round(Q1 + .35, 2), brakeTo=0, squeal='off', fall=NGA(.5, -.6, 'time', Q1 + .4), fx=[noi(Q1 + .7, 1.8, 'Ối!', 'angry', 'tr')]))
V.append(toi_dung('l1_s', 'moto', 2.6, yd + 7, Q1 + 2.6, 30, T1))
P1 = round(Q1 + 2.9, 2)
# ---------- TH2: vượt lúc có xe ngược chiều ----------
T2 = round(P1 + 3.9, 2)
LAN = T2 + 2.0                                         # lấn sang trái
PH = T2 + 3.5                                          # hai xe cùng phanh
y2 = 1.0                                               # xe chính lúc phanh
V += nen('l2', T2, [(-190, 30)])
V.append(veh('r2', 'TRƯỜNG HỢP 2: vượt khi đang có xe ngược chiều', 'car', CHINH, T2, [P(1.75, y2 + U(40) * (PH - T2), 40), P(1.75, y2 + U(40) * (PH - LAN), 40, sig='L'), P(.2, y2 + 6, 40, sig='L'), P(-.2, y2, 40, sig='L'), P(-.2, -225, 40)], main=True, keep=False, **phanh(PH),
             fx=[noi(T2 + .7, 1.6, 'Kịp mà', 'think', 'tl'), fx('x', PH + 2.0, 2.8)]))
yn = y2 - quang_phanh(40) - 2.2 - 2.6 - 2.2 - quang_phanh(40)
V.append(veh('l2_n', 'ô tô ngược chiều phanh gấp', 'car', '#2f5fa8', T2, [P(-1.5, yn - U(40) * (PH - T2), 40), P(-1.5, 165, 40)], keep=False, **phanh(PH), fx=[fx('horn', PH - .3, 1.2), noi(PH + .9, 1.9, 'Vượt kiểu gì vậy?!', 'angry', 'tl')]))
V.append(dap('l2_d', T2, -4.5 + U(VD) * (PH - T2)))
V += [toi_dung('l2_s', 'car', 1.75, 9, PH + 2.8, 34, T2), veh('l2_n2', 'xe ngược chiều dừng theo', 'car', '#7d8590', T2, [P(-1.75, yn - 9 - U(34) * (PH + 1.6 - T2 - U(34) / 8), 34), P(-1.75, yn - 1.5, 34)], end='stop', keep=False)]
P2 = round(PH + 2.6, 2)
# ---------- TH3: chờ rồi vượt cách 1,5 m ----------
T3 = round(P2 + 3.9, 2)
QUA = T3 + 3.4                                         # xe ngược chiều qua hết
SA = QUA + .6                                          # bắt đầu sang
NG = SA + 3.3                                          # ngang xe đạp
Yd = 34.0
V += nen('l3', T3, [(-190, 80)])
yds = lambda t: Yd - U(VD) * (t - T3)
ysa = yds(SA) + 9.5
V.append(veh('r3', 'TRƯỜNG HỢP 3: chờ xe ngược chiều qua, vượt cách 1,5 mét', 'car', CHINH, T3, [P(1.75, Yd + 9.5, VD), P(1.75, yds(SA - 1.6) + 9.5, VD, sig='L'), P(1.75, ysa, VD, sig='L'), P(.3, ysa - 9, 22, sig='L'), P(.2, ysa - 30, 30, sig='L'), P(.4, ysa - 38, 34, sig='R'), P(1.7, ysa - 52, 36, sig='R'), P(1.75, -225, 38)], main=True, keep=False, v0=VD, nhaGa=True,
             fx=[noi(T3 + .8, 1.8, 'Chờ xe kia qua đã', 'say', 'tl'), nhin(SA - 1.2, 1.1, 'guong', 'left'), fx('v', NG + 1.6, 2.8)]))
V += [xe('l3_n1', 'car', -1.75, yds(QUA) + 6 - U(38) * (QUA - T3) + 13, -1.75, 165, 38, T3, ten='xe ngược chiều'), xe('l3_n2', 'pickup', -1.75, yds(QUA) + 6 - U(38) * (QUA - T3), -1.75, 165, 38, T3, ten='xe ngược chiều')]
V.append(dap('l3_d', T3, Yd))
P3 = round(NG + 2.0, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Vượt sát là đủ làm người ta ngã', 'Xe đạp nhẹ, chỉ cần giật mình là loạng choạng.'),
           ('Không đủ chỗ cho ba xe', 'Có xe ngược chiều thì chờ, đừng chen.'),
           ('Chờ trống, vượt cách 1,5 mét', 'Xi nhan, sang trái, qua hẳn rồi mới về làn.'),
           ('Vượt xe đạp thế nào?', ['Theo luật, có xe ngược chiều thì không vượt.', 'Vượt về bên trái, giữ khoảng cách an toàn.', 'Chưa đủ chỗ thì đi chậm phía sau.']), 'Điều 14')
Z = 40
CUES = [cue(0, .6, 14, Z), cue(1.8, .6, 0, Z, 2.4), cue(T2, .6, 16, Z), cue(T2 + 1.4, .6, -4, Z, 2.2), bam(T3, Z, 'l3_d'), bam(NG + .8, Z, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', Q1 - 1.0, 1.8, 'l1_d', 'HỞ CÓ NỬA MÉT', mag=2.0, px=77, py=79),
         khung_nguy('z2', PH - 1.6, 1.6, 'l2_n', 'XE NGƯỢC CHIỀU', mag=1.5, px=77, py=79),
         zoom('z3', NG - .9, 1.9, 0, 0, mag=2.0, caption='CÁCH KHOẢNG 1,5 MÉT', color='#2fd17a', px=77, py=79, size=36, target='l3_d')]
if __name__ == '__main__':
    luu('XE ĐẠP PHÍA TRƯỚC: VƯỢT SÁT?', 'dem', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'QUA', QUA, 'NG', NG)
# Sinh nhà cây: bocay.json = [[3.8,-60,8,40]]
