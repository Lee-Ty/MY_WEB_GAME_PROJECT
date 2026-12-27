"""Video 55 — Ổ gà trước mặt: lách sao? XE CHÍNH LÀ XE MÁY, chiều đi lên, đường 2 làn mỗi chiều. Ổ gà (5,3; 0) giữa làn xe máy hay đi, trước miệng có đá dăm rơi vãi.
TH1 tới sát mới thấy, giật tay lái sang trái, chạm ô tô làn bên. TH2 vẫn nhanh, bóp phanh trước ngay trên đá dăm: trượt ngã, xe sau phải tránh.
TH3 nhìn xa, nhả ga sớm, nhìn gương chờ ô tô qua, xi nhan rồi lách nhẹ qua. Hình ổ gà, đá dăm: matduong.js (app lần 151)."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='dash')]
XO = 5.3; XP = 5.35
OBJS = [obj('S', 1.75, 44), obj('S', 5.25, 44), obj('S', -1.75, -34, 180), obj('S', -5.25, -34, 180),
        obj('dadam', XO, 4.6, w=2.6, len=6.4, day=8), obj('oga', XO, 0, w=1.7, len=2.0, da=34, vang=1.0)]
V = []


def nen(n, t0):
    ra = dong(n + '_e', t0, 'v', -1.75, 1, 38, -160, 60, 17, ('car', 'pickup', 'car'), xa=165) + dong(n + '_f', t0, 'v', -3.5, 1, 38, -160, 60, 11, lech=.06, xa=165) + dong(n + '_g', t0, 'v', -5.3, 1, 36, -160, 60, 16, ('moto', 'car', 'moto'), lech=.1, xa=165)
    ra += [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.5, -20, 40, 4, '#6a1b9a'), (8.7, -10, -40, 4, '#ef6c00')))]
    return ra


# ---------- TH1: giật tay lái ----------
T1 = 0
GI = 2.9                                               # giật lái
CH = GI + .5                                           # chạm ô tô (đo bằng do_xe)
V1 = 36
yg = 6.2                                               # chỗ giật lái
V += nen('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: tới sát mới thấy, giật tay lái', 'moto', CHINH, T1, [P(XP, yg + U(V1) * GI, V1), P(XP, yg, V1), P(4.3, yg - 2.6, 34), P(2.6, yg - 5.6, 32), P(2.2, yg - 9, 30), P(2.2, -165, 30)], main=True, keep=False, style='helmet', fall=NGA(1.5, -1.6),
             fx=[noi(GI - .35, 1.1, 'Ổ gà!', 'angry', 'br'), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l1_o', 'ô tô đang đi ở làn bên trái', 'car', '#2f5fa8', T1, [P(1.75, yg - 4.6 + U(41) * CH, 41), P(1.75, -165, 41)], keep=False, **phanh(CH + .02), fx=[fx('horn', CH - .15, .8), noi(CH + .9, 1.8, 'Lách mà không nhìn!', 'angry', 'tl')]))
V += [toi_dung('l1_s1', 'moto', 5.3, 13, CH + 2.4, 34, T1), toi_dung('l1_s2', 'car', 1.75, 11.5, CH + 2.6, 36, T1), toi_dung('l1_s3', 'car', 5.2, 19, CH + 3.2, 34, T1), toi_dung('l1_s4', 'moto', 3.6, 12, CH + 2.6, 34, T1)]
V += [xe('l1_t', 'car', 1.75, 14, 1.75, -165, 40, T1)]
P1 = round(CH + 2.6, 2)
# ---------- TH2: phanh trước trên đá dăm ----------
T2 = round(P1 + 3.9, 2)
PH = T2 + 3.0                                          # bóp phanh
NG = PH + .32                                          # ngã
V2 = 42
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: bóp phanh trước trên đá dăm', 'moto', CHINH, T2, [P(XP, 8.4 + U(V2) * (PH - T2), V2), P(XP, -165, V2)], main=True, keep=False, style='helmet', **phanh(PH), fall=NGA(-1.5, -2.6, 'time', NG),
             fx=[noi(T2 + 1.0, 1.7, 'Chạy qua luôn', 'think', 'br'), fx('x', NG + 1.6, 2.8)]))
V.append(veh('l2_s', 'xe máy phía sau phải tránh', 'moto', '#ef6c00', T2, [P(5.7, 22 + U(38) * (PH - T2), 38), P(5.7, 19, 36), P(6.75, 9, 28), P(6.95, 0, 24), P(6.6, -9, 26), P(5.4, -20, 30), P(5.4, -165, 34)], keep=False, style='helmet', fx=[fx('horn', NG + .3, .7)]))
V += [xe('l2_a', 'car', 1.75, 34, 1.75, -165, 40, T2), xe('l2_b', 'car', 1.75, 8, 1.75, -165, 40, T2), toi_dung('l2_s1', 'car', 1.75, 13.5, NG + 3.2, 36, T2), toi_dung('l2_s2', 'car', 5.2, 16.5, NG + 3.0, 34, T2)]
P2 = round(NG + 2.6, 2)
# ---------- TH3: nhìn xa, nhả ga, nhìn gương, lách nhẹ ----------
T3 = round(P2 + 3.9, 2)
Y3 = 62.0
G3 = T3 + 1.45                                          # nhìn gương
QUA = T3 + 5.0                                         # ô tô bên trái qua mặt
V3 = 26
V += nen('l3', T3)
ys = Y3 - U(34) * 1.4 - U(V3) * (QUA + .5 - T3 - 1.4)     # chỗ bắt đầu lách
yq = Y3 - U(34) * 1.4 - U(V3) * (QUA - T3 - 1.4)
V.append(veh('r3', 'TRƯỜNG HỢP 3: nhìn xa, nhả ga, nhìn gương rồi lách nhẹ', 'moto', CHINH, T3,
             [P(XP, Y3, 34), P(XP, Y3 - U(34) * 1.0, 32), P(XP, Y3 - U(34) * 1.4 - 4, V3), P(XP, yq + 8, V3, sig='L'), P(XP, ys, V3, sig='L'), P(4.4, ys - 7, 24, sig='L'), P(3.65, ys - 13, 22, sig=''), P(3.6, -1, 22), P(3.8, -5, 24, sig='R'), P(XP, -15, 28), P(XP, -165, 34)],
             main=True, keep=False, style='helmet', nhaGa=True, fx=[noi(T3 + .6, 1.7, 'Phía trước có ổ gà', 'think', 'br'), nhin(G3, round(QUA - G3 + .3, 2), 'guong', 'left')]))
DEN = T3 + 1.4 + (Y3 - U(34) * 1.4) / U(V3) + .5         # tới ngang ổ gà
V[-1]['fx'].append(fx('v', DEN + .5, 2.8))
V.append(veh('l3_o', 'ô tô làn trái đi qua', 'car', '#2f5fa8', T3, [P(2.25, yq + U(50) * (QUA - T3), 50), P(2.25, -165, 50)], keep=False))
V += [xe('l3_a', 'car', 1.75, Y3 - 22, 1.75, -165, 50, T3), xe('l3_s', 'moto', 5.4, Y3 + 14, 5.4, 30, 24, T3, end='stop')]
P3 = round(DEN + .9, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Né ổ gà, đâm vào ô tô', 'Đang lách gấp thì không ai kịp nhìn gương.'),
           ('Phanh trước trên đá dăm là ngã', 'Bánh trước gặp đá là mất bám, xe đổ ngay.'),
           ('Nhìn xa thì có thời gian chọn', 'Bên trái có xe thì đi thật chậm, giữ thẳng tay lái.'),
           ('Gặp ổ gà thì làm sao?', ['Theo luật, có chướng ngại vật thì phải giảm tốc.', 'Đường có đất đá rơi vãi cũng phải giảm tốc.', 'Sang làn khác phải báo trước, đủ khoảng cách.']), 'Điều 12, Điều 13')
Z = 40
CUES = [cue(0, 1.8, 8, Z), cue(CH + .5, 1.8, -3, Z, 1.4), cue(T2, 1.8, 12, Z), cue(NG + .4, 1.8, -1, Z, 1.6), cue(T3, 1.8, 46, Z), cue(T3 + 1.2, 1.8, 3, Z, 6.0), cue(round(DEN, 2), 1.8, -12, Z, 1.8)]
ZOOMS = [khung_nguy('z1', .9, 1.8, 'point', 'Ổ GÀ GIỮA ĐƯỜNG', x=XO, y=1.2, mag=1.9, px=25, py=74),
         khung_nguy('z2', PH - .9, 1.5, 'point', 'ĐÁ DĂM RƠI VÃI', x=XO, y=4.6, mag=1.9, px=25, py=74),
         nhin_sau('z3', G3 + .1, round(QUA - G3 + .35, 2), 'l3_o', 'chuyen_trai', 'CÓ Ô TÔ')]
if __name__ == '__main__':
    luu('Ổ GÀ TRƯỚC MẶT: LÁCH SAO?', 'son', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH, 'NG', NG, 'QUA', QUA, 'DEN', DEN)
# Sinh nhà cây: bocay.json = [[7,-20,12,30]]
