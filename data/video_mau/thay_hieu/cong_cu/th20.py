"""Thầy Hiếu, bài riêng số 20 — Đèn vàng nhấp nháy: đi sao? Xe chính là ô tô, 23 giờ, ngã tư đèn chỉ nháy vàng cả bốn hướng, đường 1 làn mỗi chiều.
TH1 giữ nguyên 45 km/h: đụng xe từ bên phải. TH2 dừng hẳn giữa ngã tư để nhìn: xe phía sau phanh gấp (không chạm).
TH3 giảm tốc từ xa, dừng nhường người đi bộ trước vạch, nhìn hai bên, rồi đi qua."""
from thc import *

ROADS = [road('v1', 'v', 0, -190, 190, lanes=1, solid=0, center='dash'), road('h1', 'h', 0, -130, 130, lanes=1, solid=0, center='dash')]
A = 1.75
YV = 11.6                                              # tâm xe dừng nhường trước vạch
OBJS = [obj('S', A, 34), obj('S', -A, -34, 180)]
L_ = light([], [], [], [])
for h in L_['heads'].values(): h['main']['mode'] = 'flash'
LIGHTS = {'v1_h1': L_}
V = []


def nen(n, t0, xa=()):
    ra = [bo(f'{n}_h{k}', [(x, y, q), (x, y + d, q)], t0, 'adult', c) for k, (x, y, d, q, c) in enumerate(((-6.0, 44, -26, 4, '#6a1b9a'),))]
    return ra + [xe(f'{n}_e{i}', 'xe ngược chiều', tp, -A, y, -A, 185, 32, t0, i=i) for i, (tp, y) in enumerate(xa)]


# ---------- TH1: giữ nguyên tốc độ ----------
T1 = 0
CH = 5.0
V += nen('l1', T1, (('moto', 10), ('car', 34)))
V.append(veh('r1', 'TRƯỜNG HỢP 1: đèn nháy vàng, giữ nguyên tốc độ', 'car', CHINH, T1, [P(A, 1.0 + U(45) * CH, 45), P(A, -185, 45)], main=True, keep=False, **phanh(CH - .22), fx=[noi(.8, 'Khuya rồi, chạy luôn', 'think', 'tl', 1.9), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l1_p', 'ô tô từ bên phải tới', 'car', '#c9a227', T1, [P(3.4 + U(40) * CH, -A, 40), P(-125, -A, 40)], keep=False, **phanh(CH - .15), fx=[fx('horn', CH - .4, .8), noi(CH + 1.1, 'Tưởng bên đó dừng chứ!', 'angry', 'tr', 1.8)]))
P1 = round(CH + 2.5, 2)
# ---------- TH2: dừng hẳn giữa ngã tư ----------
T2 = round(P1 + GAP3, 2)
D2 = T2 + 4.2                                          # xe chính đứng ở y = 1
PH2 = D2 - .3
V += nen('l2', T2, (('car', 26),))
m = U(36)
V.append(veh('r2', 'TRƯỜNG HỢP 2: dừng hẳn giữa ngã tư để nhìn', 'car', CHINH, T2, [P(A, 1.0 + m * (D2 - T2 - m / 14), 36), P(A, -185, 36)], main=True, keep=False, brakeAt=round(D2 - m / 9, 2), brakeTo=0, squeal='off', fx=[noi(D2 - .5, 'Khoan, để nhìn đã', 'think', 'tl', 1.8), fx('x', PH2 + 2.6, 2.8)]))
V.append(veh('l2_s', 'xe phía sau phanh gấp', 'car', '#2f5fa8', T2, [P(A, 1.0 + 4.4 + 3.2 + quang_phanh(44) + U(44) * (PH2 - T2), 44), P(A, -185, 44)], keep=False, **phanh(PH2), fx=[fx('horn', PH2 + .1, 1.4), noi(PH2 + 1.5, 'Sao dừng giữa đường?!', 'angry', 'bl', 1.8)]))
V.append(toi('l2_p', 'car', 0, 0, D2 + 1.6, 30, T2, 4)); V[-1]['pts'] = [P(9.0 + U(30) * (D2 + 1.6 - T2 - U(30) / 8), -A, 30), P(9.0, -A, 30)]
P2 = round(PH2 + 3.0, 2)
# ---------- TH3: giảm tốc, nhường, rồi đi ----------
T3 = round(P2 + GAP3, 2)
D3 = T3 + 4.4
DI = T3 + 7.8
V += nen('l3', T3, (('moto', 18),))
V.append(veh('r3', 'TRƯỜNG HỢP 3: giảm tốc từ xa, nhường, rồi mới đi', 'car', CHINH, T3, [P(A, YV + 9 + 15 + U(40) * 1.9, 40), P(A, YV + 9 + 15, 40), P(A, YV + 9, 26), P(A, YV, 15, go=round(DI, 2)), P(A, 4, 14), P(A, -10, 24), P(A, -185, 36)], main=True, keep=False, nhaGa=False,
             fx=[noi(T3 + .7, 'Nháy vàng: nhả ga đã', 'say', 'tl', 1.9), nhin(DI - 1.2, 1.4, 'truoc'), noi(DI - .9, 'Hai bên trống, đi', 'say', 'tl', 1.7), fx('v', DI + 2.2, 2.8)]))
V += [bo('l3_p1', [(6.0, 7.0, 4.6), (-6.2, 7.0, 4.6)], T3 + 1.4, 'nonla', '#7d5a3c')]
V.append(veh('l3_x', 'xe máy từ bên phải đi qua trước', 'moto', '#ef6c00', T3, [P(4 + U(30) * (D3 + .9 - T3), -A, 30), P(-125, -A, 30)], keep=False, style='helmet'))
P3 = round(DI + 2.8, 2)
T4 = round(P3 + GAP3, 2)
Z = 38
CUES = [cue(0, 1, 26, Z), cue(1.2, 1, 5, Z, 3.2), cue(T2, 1, 24, Z), cue(T2 + 1.0, 1, 7, Z, 2.8), cue(T3, 1, 28, Z), cue(T3 + 1.0, 1, 7, Z, 3.2), bam(DI + 1.6, Z, 'r3', 1.8)]
ZOOMS = [zoom('z1', 1.5, 2.2, 5.35, 8.3, mag=2.0, caption='ĐÈN VÀNG NHẤP NHÁY', color='#ffd21f', px=24, py=38, size=36), khung_nguy('z2', PH2 - 1.4, 1.7, 'l2_s', 'XE PHÍA SAU', mag=1.6, px=77, py=82)]
POPS = [(P1, 'Nháy vàng không phải đèn xanh', 'Bên kia cũng nháy vàng, ai cũng tưởng mình đi trước.'), (P2, 'Nhìn từ trước, đừng dừng ở giữa', 'Đứng giữa ngã tư là chắn cả bốn hướng.'), (P3, 'Giảm tốc, nhìn, nhường, rồi đi', 'Có người đi bộ thì dừng trước vạch.')]
LUAT = ('Đèn vàng nhấp nháy là sao?', '• Theo luật, được đi nhưng phải quan sát.\n• Giảm tốc độ, nhường đường cho người đi bộ.\n• Xe từ bên phải tới thì nhường, trừ khi có biển.', 'Luật TTATGTĐB 2024')
if __name__ == '__main__':
    ket('ĐÈN VÀNG NHẤP NHÁY: ĐI SAO?', ROADS, LIGHTS, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('son'), env=dict(time='night', rain='none', slow=False, lights=True, lamps=True)); xong(.42)
    print('P', P1, P2, P3, 'CH', CH, 'D2', D2, 'DI', DI)
# Sinh nhà cây: bocay.json = [[3,3,10,20],[4,-12,12,-3],[-12,3,-3,12]]
