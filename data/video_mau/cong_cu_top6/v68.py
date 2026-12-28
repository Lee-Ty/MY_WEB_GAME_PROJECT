"""Video 68 — Quên tắt xi nhan: có sao đâu? XE CHÍNH LÀ XE MÁY, chiều đi lên, hẻm BÊN PHẢI (tim y = -8). Bài kỹ năng: SAI CÁCH / ĐÚNG CÁCH (luật không có câu riêng về quên tắt xi nhan).
TH1 xi nhan phải còn nháy mà đi thẳng: xe máy ở hẻm tưởng sắp rẽ vào, chạy ra, đụng nhau. TH2 xi nhan trái còn nháy: ô tô phía sau tưởng rẽ trái nên vượt bên phải, đúng lúc xe chính dạt sang phải, bị quệt.
TH3 sang làn xong tắt xi nhan ngay: xe ở hẻm biết là đi thẳng nên đứng chờ."""
from chung_xe_may import *
from v54 import toi_dung, U, NHUA

ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='double')]
YH, XP, XT = -8.0, 5.7, 3.3
OBJS = [obj('ramp', 23.4, YH, 90, w=4.4, len=32, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='side', vergeW=1.1, vergeSide='both', gore=0, island=False),
        obj('ramp', 7.05, YH, 0, w=1, len=4.4, **NHUA), obj('S', 1.75, 34), obj('S', 5.25, 34), obj('S', -1.75, -32, 180), obj('S', -5.25, -32, 180), obj('S', 1.75, -36), obj('S', 5.25, -36)]
V = []
VX = 32


def nen(n, t0):
    ra = dong(n + '_e', t0, 'v', -1.75, 1, 36, -160, 60, 17, ('car', 'pickup', 'car'), xa=165) + dong(n + '_f', t0, 'v', -3.5, 1, 35, -160, 60, 11, lech=.06, xa=165) + dong(n + '_g', t0, 'v', -5.3, 1, 34, -160, 60, 14, ('moto', 'car', 'moto'), lech=.1, xa=165)
    return ra + [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.7, -30, 40, 4, '#6a1b9a'), (8.8, 40, -30, 4, '#ef6c00')))]


# ---------- TH1: xi nhan phải còn nháy ----------
T1 = 0
CH = 5.0
V += nen('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: đi thẳng mà xi nhan phải còn nháy', 'moto', CHINH, T1, [P(XP, YH + 1.7 + U(VX) * CH, VX, sig='R'), P(XP, YH + 6, VX, sig='R'), P(XP, -165, VX, sig='R')], main=True, keep=False, style='helmet', fall=NGA(-1.0, -2.2), fx=[noi(.8, 1.7, 'Đi thẳng về nhà thôi', 'think', 'tl'), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l1_b', 'xe máy từ hẻm ra, tưởng xe chính sắp rẽ vào', 'moto', '#ef6c00', T1, [P(9.0, YH, 0, go=CH - 1.25), P(7.6, YH - .1, 10, sig='R'), P(6.2, YH - .8, 12, sig='R'), P(5.7, YH - 4, 16), P(5.7, -165, 28)], v0=0, keep=False, style='helmet', fall=NGA(1.0, -1.0),
             fx=[noi(CH - 2.7, 1.5, 'Rẽ vào đây rồi', 'think', 'br'), noi(CH + 1.0, 1.7, 'Xi nhan mà đi thẳng?!', 'angry', 'br')]))
V += [toi_dung('l1_s1', 'car', 5.2, YH + 12.5, CH + 2.6, 32, T1), toi_dung('l1_s2', 'moto', 3.5, YH + 8.8, CH + 2.2, 32, T1), xe('l1_a', 'car', 1.75, 6, 1.75, -165, 36, T1), xe('l1_c', 'car', 1.75, 34, 1.75, -165, 36, T1), xe('l1_d', 'moto', 3.4, 10, 3.4, -165, 34, T1)]
P1 = round(CH + 2.6, 2)
# ---------- TH2: xi nhan trái còn nháy ----------
T2 = round(P1 + 3.9, 2)
CH2 = T2 + 5.0
yc = -4.0
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: xi nhan trái còn nháy, dạt sang phải', 'moto', CHINH, T2, [P(XT, yc + U(28) * (CH2 - T2), 28, sig='L'), P(XT, yc + 7.5, 28, sig='L'), P(XT + .35, yc + 3.5, 28, sig='L'), P(XT + 1.3, yc - 1.5, 27, sig='L'), P(XP, yc - 9, 26, sig='L'), P(XP, -165, 26, sig='L')], main=True, keep=False, style='helmet', fall=NGA(-1.3, -1.6),
             fx=[noi(T2 + .9, 1.8, 'Dạt vô lề phải chút', 'think', 'tl'), fx('x', CH2 + 1.6, 2.8)]))
V.append(veh('l2_o', 'ô tô phía sau tưởng rẽ trái, vượt bên phải', 'car', '#c9a227', T2, [P(5.55, yc + 1.2 + U(42) * (CH2 - T2), 42), P(5.55, -165, 42)], keep=False, **phanh(CH2 + .05), fx=[noi(CH2 - 2.6, 1.5, 'Rẽ trái à, vượt phải', 'think', 'br'), fx('horn', CH2 - .4, .8)]))
V += [toi_dung('l2_s1', 'moto', 3.5, yc + 10, CH2 + 2.3, 30, T2), toi_dung('l2_s2', 'car', 5.3, yc + 13, CH2 + 2.8, 32, T2), xe('l2_a', 'car', 1.6, 2, 1.6, -165, 36, T2), xe('l2_b', 'moto', 5.9, -4, 5.9, -165, 32, T2)]
P2 = round(CH2 + 2.5, 2)
# ---------- TH3: sang làn xong tắt ngay ----------
T3 = round(P2 + 3.9, 2)
Y3 = 42.0
y3 = lambda t: Y3 - U(30) * (t - T3)
TAT = T3 + 2.9                                         # tắt xi nhan
QUA = T3 + (Y3 - YH) / U(30)                           # ngang miệng hẻm
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: sang làn xong tắt xi nhan ngay', 'moto', CHINH, T3, [P(XT, Y3, 30, sig='R'), P(XT, y3(T3 + 1.3), 30, sig='R'), P(XP, y3(T3 + 2.5), 30, sig='R'), P(XP, y3(TAT), 30, sig=''), P(XP, -165, 32)], main=True, keep=False, style='helmet',
             fx=[nhin(T3 + .5, 1.0, 'guong', 'right'), noi(TAT + .1, 1.8, 'Sang làn xong, tắt liền', 'say', 'tl'), fx('v', QUA + .5, 2.8)]))
V.append(veh('l3_b', 'xe máy ở hẻm đứng chờ', 'moto', '#ef6c00', T3, [P(9.0, YH, 0, go=round(QUA + 1.7, 2)), P(7.6, YH - .1, 10, sig='R'), P(6.4, YH - 1.2, 12, sig='R'), P(5.9, YH - 5, 18), P(5.9, -165, 28)], v0=0, keep=False, style='helmet', fx=[noi(QUA - 1.7, 1.8, 'Đi thẳng, mình chờ', 'say', 'br')]))
V += [xe('l3_a', 'car', 1.75, 20, 1.75, -165, 34, T3), xe('l3_c', 'car', 1.75, 52, 1.75, -165, 30, T3), xe('l3_d', 'moto', 3.4, 62, 3.4, -165, 28, T3)]
P3 = round(QUA + 1.2, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Đèn nói rẽ, xe lại đi thẳng', 'Người ta tin xi nhan của bạn nên mới chạy ra.'),
           ('Xi nhan sai còn tệ hơn không bật', 'Ô tô phía sau tưởng bạn rẽ trái nên vượt bên phải.'),
           ('Sang làn xong là tắt ngay', 'Xe máy không tự tắt xi nhan như ô tô.'),
           ('Quên tắt xi nhan, nguy ở đâu?', ['Theo luật, xi nhan là để báo hướng rẽ, chuyển làn.', 'Rẽ xong, sang làn xong thì gạt tắt ngay.', 'Chờ ở hẻm: thấy xe giảm tốc hẳn mới ra.']), 'x')
for p, q in zip(POPS, ('✗ TRƯỜNG HỢP 1 · SAI CÁCH', '✗ TRƯỜNG HỢP 2 · SAI CÁCH', '✓ TRƯỜNG HỢP 3 · ĐÚNG CÁCH')): p['kicker'] = q
POPS[-1]['law'] = ''
Z = 40
CUES = [cue(0, 2.8, 20, Z), cue(1.6, 2.8, -4, Z, 3.0), cue(T2, 2.8, 26, Z), cue(T2 + 1.2, 2.8, 0, Z, 3.6), cue(T3, 2.8, 32, Z), cue(T3 + 1.4, 2.8, -6, Z, 3.8), bam(QUA + .9, Z, 'r3', 1.4)]
ZOOMS = [khung_nguy('z1', 1.4, 2.4, 'r1', 'XI NHAN PHẢI CÒN NHÁY', mag=2.6, px=24, py=30), khung_nguy('z2', T2 + 1.2, 2.4, 'r2', 'XI NHAN TRÁI CÒN NHÁY', mag=2.6, px=77, py=30),
         zoom('z3', TAT, 1.9, 0, 0, mag=2.6, caption='ĐÃ TẮT XI NHAN', color='#2fd17a', px=77, py=30, size=36, target='r3')]
if __name__ == '__main__':
    luu('QUÊN TẮT XI NHAN: CÓ SAO ĐÂU?', 'cham', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH, CH2, 'QUA', QUA)
# Sinh nhà cây: bocay.json = [[7,-24,16,30]]
