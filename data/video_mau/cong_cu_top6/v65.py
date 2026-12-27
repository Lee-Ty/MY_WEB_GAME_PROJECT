"""Video 65 — Đỗ sát ngã tư: cách mấy mét? Xe chính là ô tô, chiều đi lên. Đường dọc 2 làn mỗi chiều, đường ngang 1 làn mỗi chiều, không đèn. Mép đường giao nhau ở y = 3,9.
TH1 đỗ ngay góc, đè vạch đi bộ: che khuất, hai xe máy không thấy nhau, đụng nhau. TH2 lùi lại một chút, mới cách mép giao nhau 3 m: xe tải rẽ phải không đủ chỗ, kẹt cả đường.
TH3 đỗ cách hơn 5 m, sát lề: ngã tư thoáng, xe tải rẽ lọt. Luật: không dừng, đỗ nơi đường giao nhau và trong phạm vi 5 m tính từ mép đường giao nhau."""
from chung_xe_may import *
from v54 import toi_dung, U
from t20 import tat_den

ROADS = [road('v1', 'v', 0, -150, 150, lanes=2, solid=0, lane='dash', center='double'), road('h1', 'h', 0, -110, 110, lanes=1, solid=0, center='dash')]
A, XS = 1.75, 6.25
ME = 3.9                                               # mép đường giao nhau
Y1, Y2, Y3 = 7.2, ME + 3.0 + 2.2, ME + 9.0 + 2.2       # tâm xe chính đỗ ở ba trường hợp
OBJS = [obj('S', A, 40), obj('SR', 5.25, 40), obj('S', -A, -36, 180), obj('SR', -5.25, -36, 180)]
V = []


def nen(n, t0, do=(32, 39)):
    ra = [park(f'{n}_d{i}', XS, y, COL[(i * 3 + 1) % 8], start=t0, stopLamp=False, name='xe đỗ sát lề') for i, y in enumerate(do)]
    ra += [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.7, -50, 30, 4, '#6a1b9a'), (8.9, 44, -26, 4, '#ef6c00')))]
    return ra


def toi_do(id, ten, t0, yd, **kw):
    """Xe chính tấp vào đỗ ở yd, đứng hẳn sau khoảng 3,4 giây."""
    return veh(id, ten, 'car', CHINH, t0, [P(3.2, yd + 19, 28), P(4.6, yd + 11, 22, sig='R'), P(6.1, yd + 4, 15, sig='R'), P(XS, yd, 9, sig='R')], end='stop', main=True, keep=False, **kw)


# ---------- TH1: đỗ ngay góc ----------
T1 = 0
CH = 6.2                                               # hai xe máy đụng nhau
V += nen('l1', T1) + dong('l1_e', T1, 'v', -A, 1, 34, -120, -40, 18, ('car', 'pickup'), xa=145)
V.append(toi_do('r1', 'TRƯỜNG HỢP 1: đỗ ngay góc ngã tư', T1, Y1, fx=[noi(.8, 1.8, 'Đỗ đây cho gần', 'think', 'tl'), fx('x', CH + 1.8, 2.8)]))
V.append(veh('l1_a', 'xe máy đi thẳng, bị xe đỗ che khuất', 'moto', '#ef6c00', T1, [P(4.35, -1.4 + U(30) * CH, 30), P(4.35, -145, 30)], keep=False, style='helmet', **phanh(CH - .3), fall=NGA(-1.4, -1.0)))
V.append(veh('l1_b', 'xe máy từ bên phải ra, bị xe đỗ che khuất', 'moto', '#2e7d32', T1, [P(5.4 + U(26) * CH, -1.75, 26), P(-105, -1.75, 26)], keep=False, style='helmet', **phanh(CH - .25), fall=NGA(1.2, -1.2), fx=[noi(CH + 1.0, 1.7, 'Có thấy gì đâu!', 'angry', 'tr')]))
V += [toi_dung('l1_s1', 'car', A, 13.6, CH + 2.4, 32, T1), toi_dung('l1_s2', 'moto', 3.6, 12.4, CH + 2.0, 30, T1), xe('l1_t', 'car', A, 9, A, -145, 34, T1)]
V += [veh('l1_c', 'ô tô từ bên trái dừng lại', 'car', '#c9a227', T1, [P(-14 - U(28) * (CH + 1.4 - U(28) / 8), 1.75, 28), P(-14, 1.75, 28)], end='stop', keep=False)]
P1 = round(CH + 2.6, 2)
# ---------- TH2: cách 3 mét ----------
T2 = round(P1 + 3.9, 2)
KT = T2 + 6.0                                          # xe tải kẹt
V += nen('l2', T2)
V.append(toi_do('r2', 'TRƯỜNG HỢP 2: lùi lại một chút, cách 3 mét', T2, Y2, fx=[noi(T2 + .8, 1.8, 'Lùi lại chút là được', 'think', 'tl'), fx('gap', T2 + 3.7, 5.2, len=3.0, mau='do', cap='CÁCH NGÃ TƯ'), fx('x', KT + 1.6, 2.8)]))
V.append(veh('l2_tai', 'xe tải rẽ phải không lọt', 'truck', '#1f62c4', T2, [P(2.6, 13.8 + U(22) * (KT - T2 - U(22) / 8), 22), P(2.3, 14, 20, sig='R'), P(2.9, 9.8, 12, sig='R'), P(3.7, 7.6, 8, sig='R')], end='stop', keep=False, fx=[fx('horn', KT + .4, 1.2), noi(KT + .5, 2.0, 'Vướng xe này rồi!', 'angry', 'tl')]))
V += [toi_dung('l2_s1', 'car', A + .2, 18.6, KT + 1.6, 26, T2), toi_dung('l2_s2', 'moto', 3.9, 17.0, KT + 1.3, 24, T2), toi_dung('l2_s3', 'car', A + .1, 25.4, KT + 2.3, 26, T2), toi_dung('l2_s4', 'moto', 3.8, 20.6, KT + 1.9, 24, T2)]
V += dong('l2_e', T2, 'v', -A, 1, 32, -130, 60, 19, ('car', 'pickup', 'car'), xa=145) + dong('l2_f', T2, 'v', -5.2, 1, 30, -130, 60, 15, ('moto', 'car', 'moto'), lech=.1, xa=145)
P2 = round(KT + 2.4, 2)
# ---------- TH3: cách hơn 5 mét ----------
T3 = round(P2 + 3.9, 2)
RE = T3 + 5.6
V += nen('l3', T3)
V.append(toi_do('r3', 'TRƯỜNG HỢP 3: đỗ cách ngã tư hơn 5 mét, sát lề', T3, Y3, fx=[noi(T3 + .8, 1.8, 'Xa ngã tư chút nữa', 'say', 'tl'), fx('gap', T3 + 3.7, 6.0, len=9.0, mau='xanh', cap='CÁCH NGÃ TƯ'), fx('v', T3 + 6.6, 2.8)]))
V.append(veh('l3_tai', 'xe tải rẽ phải lọt', 'truck', '#1f62c4', T3, [P(2.4, 9.0 + U(26) * (RE - T3), 26), P(2.4, 15, 24, sig='R'), P(2.9, 7.5, 16, sig='R'), P(4.6, 2.6, 14, sig='R'), P(8.0, 1.1, 14, sig='R'), P(13, 1.7, 18), P(105, 1.75, 30)], keep=False))
V += [toi_dung('l3_s1', 'car', A, 17.5, RE + 1.2, 28, T3)][:0] + [xe('l3_a', 'moto', 4.3, 12 + U(28) * (RE + 2.6 - T3), 4.3, -145, 28, T3), xe('l3_b', 'car', A, 16 + U(28) * (RE + 3.4 - T3), A, -145, 28, T3)]
V += dong('l3_e', T3, 'v', -A, 1, 32, -130, 60, 19, ('car', 'pickup', 'car'), xa=145) + dong('l3_f', T3, 'v', -5.2, 1, 30, -130, 60, 15, ('moto', 'car', 'moto'), lech=.1, xa=145)
P3 = round(T3 + 7.0, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Xe bạn che mất tầm nhìn', 'Hai xe từ hai đường không thấy nhau.'),
           ('Cách 3 mét vẫn là quá gần', 'Xe lớn cần chỗ để ôm cua.'),
           ('Cách hơn 5 mét, sát lề', 'Ngã tư thoáng, xe nào rẽ cũng lọt.'),
           ('Đỗ gần ngã tư, cách bao xa?', ['Theo luật, không dừng, đỗ nơi đường giao nhau.', 'Phải cách mép đường giao nhau hơn 5 mét.', 'Không đỗ đè lên vạch đi bộ.']), 'Điều 18')
Z = 38
CUES = [cue(0, 2, 12, Z), cue(3.4, 2, 1, Z, 1.8), cue(T2, 2, 13, Z), cue(T2 + 3.0, 2, 4, Z, 1.8), cue(T3, 2, 16, Z), cue(T3 + 3.2, 2, 3, Z, 1.8)]
ZOOMS = [khung_nguy('z1', CH - 2.1, 1.9, 'l1_b', 'XE TỪ BÊN PHẢI RA', mag=1.6, px=24, py=80)]
if __name__ == '__main__':
    luu('ĐỖ SÁT NGÃ TƯ: CÁCH MẤY MÉT?', 'hoe', ROADS, tat_den('v1_h1'), OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH, 'KT', KT, 'RE', RE)
# Sinh nhà cây: bocay.json = [[7,3,16,34],[7,-14,14,-3]]
