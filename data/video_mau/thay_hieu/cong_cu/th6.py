"""Thầy Hiếu, bài riêng số 6 — Chuyển làn: hai làn một lúc? Xe chính là ô tô đi lên, phố 3 làn mỗi chiều, sắp tới ngã tư cần rẽ phải.
TH1 cắt chéo từ làn trái sang làn phải: xe làn giữa phanh gấp, xe làn phải bấm còi, phanh.
TH2 xi nhan, nhìn gương một lần rồi sang liền hai làn: xe làn phải nằm trong điểm mù, quệt hông.
TH3 sang làn giữa, chạy thẳng, nhìn gương lại, chờ xe làn phải qua, sang tiếp; xe phía sau giãn ra."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, dung, MCOL
from th5 import k, U, toi

t20.DP = 3.5
GAP3 = 3.75
YT = -118.0                                            # tim ngã tư
ROADS = [road('v1', 'v', 0, -260, 190, lanes=3, solid=24), road('h1', 'h', YT, -90, 90, lanes=1, solid=16)]
LIGHTS = {'v1_h1': light(k((0, 'G')), k((0, 'G')), k((0, 'R')), k((0, 'R')))}
A, B, C = 1.75, 5.25, 8.75                             # làn trái, giữa, phải
OBJS = [obj('S', A, -92), obj('S', B, -92), obj('R', C, -92), obj('S', A, -66), obj('S', B, -66), obj('R', C, -66), obj('S', A, 24), obj('S', B, 24), obj('SR', C, 24)]
V = []
VX = 36


def nguoc(n, t0):
    ra = []
    for i, (x, v, l, b) in enumerate(((-A, 44, ('car', 'pickup', 'car'), 19), (-B, 42, ('car', 'moto', 'car'), 17), (-7.2, 38, ('moto',), 13), (-9.2, 36, ('moto', 'car', 'moto'), 15))):
        ra += dong(f'{n}_n{i}', t0, 'v', x, 1, v, -150, 60, b, l, lech=.1, xa=185)
    return ra


def sau(n, t0, y, v=VX):
    """Vài xe chạy phía sau cho có phố, cùng tốc độ nên không đuổi kịp."""
    return [xe(f'{n}_s{i}', 'xe đi phía sau', tp, x, y + d, x, -250, v, t0, i=i + 1) for i, (tp, x, d) in enumerate((('car', A, 24), ('moto', 3.5, 19), ('car', B, 44), ('moto', 7.0, 36), ('car', C, 46), ('car', A, 42), ('moto', 10.4, 33)))]


RE = [(8.85, -100, 24), (9.0, -107.5, 18), (9.15, -112.9, 16), (10.9, -116.2, 17), (14, -116.7, 20), (19, -116.3, 24), (88, -116.25, 32)]      # rẽ phải ở ngã tư, cách góc bo hơn 1 m
re = lambda: [P(x, y, v, sig='R' if x < 16 else '') for x, y, v in RE]


def truoc(n, t0, y, v=VX):
    return [xe(f'{n}_t{i}', 'xe đi phía trước', tp, x, y - d, x, -250, v, t0, i=i + 3) for i, (tp, x, d) in enumerate((('car', A, 20), ('moto', 3.5, 14), ('car', B, 27), ('pickup', C, 34), ('moto', 7.0, 20), ('car', A, 38)))]


# ---------- TH1: cắt chéo hai làn ----------
T1 = 0
RE1 = 2.6
Y1 = 30.0
y1 = lambda t: Y1 - U(VX) * t
PH1 = RE1 + .55
V += nguoc('l1', T1) + sau('l1', T1, Y1) + truoc('l1', T1, Y1)
YR = y1(RE1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: cắt chéo từ làn trái sang làn phải', 'car', CHINH, T1, [P(A, Y1, VX), P(A, YR, VX, sig='R'), P(B, YR - 9.5, 34, sig='R'), P(C - .1, YR - 20, 32, sig='R'), P(C, YR - 30, 32), P(C, -250, 34)], main=True, keep=False,
             fx=[noi(.8, 'Ơ, sắp tới chỗ rẽ!', 'think', 'tl', 1.7), fx('x', RE1 + 2.7, 2.8)]))
V.append(veh('l1_g', 'xe làn giữa phanh gấp', 'car', '#2f5fa8', T1, [P(B, Y1 + 8.8, 38), P(B, -250, 38)], keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(RE1 + .25, 2), brakeTo=round(RE1 + 1.35, 2), fx=[fx('horn', RE1 + .5, .8)]))
V.append(veh('l1_p', 'xe làn phải bấm còi, phanh', 'car', '#c9a227', T1, [P(C, Y1 + 9.0, 40), P(C, -250, 40)], keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(PH1 + .15, 2), brakeTo=round(PH1 + 1.3, 2), fx=[fx('horn', PH1 + .75, .7), noi(PH1 + 1.1, 'Từ đâu ra vậy?!', 'angry', 'bl', 2.0)]))
P1 = round(RE1 + 3.2, 2)
# ---------- TH2: nhìn một lần, sang liền hai làn ----------
T2 = round(P1 + GAP3, 2)
Y2 = 34.0
y2 = lambda t: Y2 - U(VX) * (t - T2)
G2 = T2 + 1.2
RE2 = T2 + 3.6
CH2 = RE2 + 2.05                                       # quệt hông (đo bằng do_xe)
YR2 = y2(RE2)
V += nguoc('l2', T2) + [v for v in sau('l2', T2, Y2 + 8) if v['id'] in ('l2_s0', 'l2_s1', 'l2_s5')] + truoc('l2', T2, Y2)
yc = y2(CH2)
V += [toi('l2_z1', 'car', B, yc + 11.5, CH2 + 2.4, 36, T2, 3), toi('l2_z2', 'car', C, yc + 13.5, CH2 + 2.7, 36, T2, 5), toi('l2_z3', 'moto', 7.0, yc + 9.5, CH2 + 2.2, 36, T2, 2), toi('l2_z4', 'moto', 10.3, yc + 12, CH2 + 2.5, 36, T2, 4)]
V.append(veh('r2', 'TRƯỜNG HỢP 2: nhìn gương một lần, sang liền hai làn', 'car', CHINH, T2, [P(A, Y2, VX), P(A, y2(T2 + .9), VX, sig='R'), P(A, YR2, VX, sig='R'), P(B, YR2 - 15, VX, sig='R'), P(C, YR2 - 30, VX, sig='R'), P(C, -250, VX)], main=True, keep=False,
             fx=[nhin(G2, 2.0, 'guong', 'right'), noi(RE2 - .1, 'Trống rồi, sang luôn', 'think', 'tl', 1.8), fx('x', CH2 + 1.5, 2.8)]))
V.append(veh('l2_p', 'xe làn phải nằm trong điểm mù', 'car', '#c9a227', T2, [P(C, y2(CH2) + 2.6 + U(41) * (CH2 - T2), 41), P(C, -250, 41)], keep=False, fx=[fx('horn', CH2 - .45, .7), noi(CH2 + 1.0, 'Tôi ở đây nãy giờ!', 'angry', 'br', 2.0)]))
P2 = round(CH2 + 2.4, 2)
# ---------- TH3: từng làn một ----------
T3 = round(P2 + GAP3, 2)
Y3 = 34.0
y3 = lambda t: Y3 - U(VX) * (t - T3)
RE3 = T3 + 1.9                                         # sang làn giữa
G3 = T3 + 3.5                                          # nhìn gương lần nữa
QUA = T3 + 8.6                                         # xe làn phải qua mặt
SA3 = QUA + .9                                         # sang làn phải
V += nguoc('l3', T3) + sau('l3', T3, Y3 + 4) + truoc('l3', T3, Y3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: sang từng làn, mỗi làn nhìn lại từ đầu', 'car', CHINH, T3,
             [P(A, Y3, VX), P(A, y3(T3 + .7), VX, sig='R'), P(A, y3(RE3), VX, sig='R'), P(B, y3(RE3) - 17, VX, sig='R'), P(B, y3(RE3) - 21, VX, sig=''), P(B, y3(G3 + .4), VX, sig='R'), P(B, y3(SA3), VX, sig='R'), P(C, y3(SA3) - 17, VX, sig='R'), P(C, y3(SA3) - 21, 32)] + re(),
             main=True, keep=False, fx=[nhin(T3 + .9, 1.3, 'guong', 'right'), noi(RE3 + .1, 'Một làn thôi đã', 'say', 'bl', 1.8), nhin(G3, round(QUA - G3 + .3, 2), 'guong', 'right'), fx('v', SA3 + 1.9, 2.8)]))
V.append(veh('l3_p', 'xe làn phải đi qua trước', 'car', '#c9a227', T3, [P(C, y3(QUA) + U(50) * (QUA - T3), 50), P(C, -88, 50)] + re(), keep=False))
V = [v for v in V if v['id'] not in ('l3_s4', 'l2_s4', 'l3_t3', 'l3_s6')]
V += [dung(f'l3_w{i}', tp, x, y, h, T3, ten='xe chờ đèn đỏ', mau=COL[i]) for i, (tp, x, y, h) in enumerate((('car', 20.5, YT - 1.75, 'left'), ('car', 26.5, YT - 1.75, 'left'), ('car', -20.5, YT + 1.75, 'right')))]
P3 = round(SA3 + 2.3, 2)
T4 = round(P3 + GAP3, 2)
Z = 34
CUES = [bam(0, Z, 'r1'), bam(T2, Z, 'r2'), bam(T3, Z, 'r3')]
ZOOMS = [khung_nguy('z1', RE1 - 1.2, 1.7, 'l1_p', 'XE Ở LÀN PHẢI', mag=1.5, px=24, py=76),
         khung_nguy('z2', RE2 + .5, 1.6, 'l2_p', 'XE TRONG ĐIỂM MÙ', mag=1.5, px=24, py=78),
         nhin_sau('z3', G3 + .1, round(QUA - G3 + .35, 2), 'l3_p', 'chuyen_phai', 'CÓ XE')]
POPS = [(P1, 'Một cú tạt, hai làn xe phải phanh', 'Không ai ở làn phải ngờ có xe từ làn trái sang.'),
        (P2, 'Nhìn một lần chỉ đủ cho một làn', 'Sang tới làn giữa thì điểm mù đã là chỗ khác.'),
        (P3, 'Từng làn một, nhìn lại từ đầu', 'Không kịp thì đi thẳng, quay lại sau.')]
LUAT = ('Sang hai làn thì làm thế nào?', '• Theo luật, mỗi lần chỉ được sang một làn liền kề.\n• Phải báo trước và đủ khoảng cách an toàn.\n• Lỡ chỗ rẽ thì đi tiếp, đừng tạt.', 'Luật TTATGTĐB 2024 · Điều 13')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'son'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'r2', 'r3')


if __name__ == '__main__':
    ket('CHUYỂN LÀN: HAI LÀN MỘT LÚC?', ROADS, LIGHTS, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .45; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH2', CH2, 'SA3', SA3, 'y cuối', y3(SA3), y3(T4 + 6.4))
