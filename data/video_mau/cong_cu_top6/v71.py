"""Video 71 — Đeo tai nghe: còn nghe còi? XE CHÍNH LÀ XE MÁY, chiều đi lên, đường 2 làn mỗi chiều.
TH1 đeo hai tai nghe, nhạc to: xe tải phía sau bấm còi mà không biết, dạt sang trái trước đầu xe tải, xe tải phanh gấp (không chạm). TH2 đeo một bên: xe cứu thương hú còi phía sau, xe chính vẫn chạy chậm giữa làn, xe cứu thương phải bò theo.
TH3 cất tai nghe: nghe còi từ xa, xi nhan, nép phải, xe cứu thương đi qua. Luật: người lái xe máy không dùng thiết bị âm thanh, trừ thiết bị trợ thính."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -230, 230, lanes=2, solid=0, lane='dash', center='double')]
OBJS = [obj('S', x, y) for x in (1.75, 5.25) for y in (44, -20, -84)] + [obj('S', -x, y, 180) for x in (1.75, 5.25) for y in (-40, 20)]
V = []


def nguoc(n, t0):
    return dong(n + '_e', t0, 'v', -1.75, 1, 36, -215, 60, 18, ('car', 'pickup', 'car'), xa=225) + dong(n + '_f', t0, 'v', -3.5, 1, 35, -215, 60, 12, lech=.06, xa=225) + dong(n + '_g', t0, 'v', -5.3, 1, 34, -215, 60, 16, ('moto', 'car', 'moto'), lech=.1, xa=225) + \
        [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.8, -60, 80, 4, '#6a1b9a'), (8.9, 30, -60, 4, '#ef6c00')))]


# ---------- TH1: hai tai nghe ----------
T1 = 0
V1 = 30
DAT = 3.6                                              # dạt sang trái
Y1 = 30.0
y1 = lambda t: Y1 - U(V1) * t
PH = DAT + .55
V += nguoc('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: đeo hai tai nghe, nhạc to', 'moto', CHINH, T1, [P(4.6, Y1, V1), P(4.6, y1(DAT), V1), P(3.4, y1(DAT + .8), V1), P(2.2, y1(DAT + 1.7), V1), P(2.0, y1(DAT + 4), V1), P(2.0, -220, V1)], main=True, keep=False, style='helmet',
             fx=[noi(.6, 1.8, '🎵 Là la la…', 'say', 'bl'), noi(2.5, 1.5, '🎵 Lá la là…', 'say', 'bl'), fx('x', PH + 1.7, 2.8)]))
yt = y1(PH) + 1 + 3.5 + 4.0                            # tâm xe tải lúc đạp phanh
V.append(veh('l1_t', 'xe tải bấm còi, phanh gấp', 'truck', '#1f62c4', T1, [P(1.85, yt + U(44) * PH, 44), P(1.85, -220, 44)], keep=False, **phanh(PH - .1), fx=[fx('horn', 2.1, 1.1), fx('horn', PH - .4, 1.3), noi(PH + 1.0, 1.9, 'Bấm còi không nghe à?!', 'angry', 'tl')]))
V += [xe('l1_a', 'car', 5.2, -16, 5.2, -225, 36, T1), xe('l1_b', 'moto', 6.6, 6, 6.6, -225, 33, T1), xe('l1_c', 'car', 1.75, -30, 1.75, -225, 46, T1), toi_dung('l1_s', 'car', 1.8, yt - quang_phanh(44) + 14, PH + 3.4, 38, T1)]
P1 = round(PH + 2.6, 2)
# ---------- TH2: một tai nghe, chắn xe cứu thương ----------
T2 = round(P1 + 3.9, 2)
V2 = 24
Y2 = 26.0
y2 = lambda t: Y2 - U(V2) * (t - T2)
BAM = T2 + 3.0                                         # xe cứu thương tới sát sau lưng
V += nguoc('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: đeo một bên tai, không nghe còi', 'moto', CHINH, T2, [P(2.6, Y2, V2), P(2.6, -220, V2)], main=True, keep=False, style='helmet', fx=[noi(T2 + .8, 1.8, 'Đeo một bên thôi mà', 'think', 'bl'), fx('x', T2 + 5.9, 2.8)]))
yc = lambda t: y2(t) + 1 + 2.7 + 3.4
V.append(veh('l2_c', 'xe cứu thương bị chắn', 'ambulance', '#ffffff', T2, [P(2.0, yc(BAM) + 4 + U(48) * (BAM - T2 - .9) + U(34) * .9, 48), P(2.0, yc(BAM) + 4 + U(34) * .9, 48), P(2.0, yc(BAM) + 1.5, 34), P(2.0, -220, V2)], keep=False, beacon='on', fx=[fx('siren', T2, 11), noi(T2 + 4.2, 1.8, 'Tránh đường giúp với!', 'angry', 'tl')]))
# xe làn phải nép vào, đứng nhường
V += [toi_dung(f'l2_p{i}', tp, x, y, T2 + 2.4 + .2 * i, 24, T2, ten='xe nép phải nhường đường') for i, (tp, x, y) in enumerate((('car', 5.95, 12), ('moto', 6.75, 4), ('car', 5.95, -6), ('moto', 6.75, -15), ('pickup', 5.95, -24), ('moto', 6.75, -34), ('car', 5.95, -44)))]
P2 = round(T2 + 6.6, 2)
# ---------- TH3: cất tai nghe, nép phải ----------
T3 = round(P2 + 3.9, 2)
V3 = 28
Y3 = 32.0
y3 = lambda t: Y3 - U(V3) * (t - T3)
NEP = T3 + 2.1
QUA = T3 + 5.4
V += nguoc('l3', T3)
yq = 3.0
V.append(veh('r3', 'TRƯỜNG HỢP 3: cất tai nghe, nghe còi thì nép phải', 'moto', CHINH, T3, [P(3.0, Y3, V3), P(3.0, y3(NEP - .7), V3, sig='R'), P(3.0, y3(NEP), V3, sig='R'), P(5.2, y3(NEP) - 8, 24, sig='R'), P(6.5, y3(NEP) - 15, 18, sig='R'), P(6.6, y3(NEP) - 21, 13), P(6.6, y3(NEP) - 32, 13), P(6.2, y3(NEP) - 46, 26), P(5.6, -220, 30)], main=True, keep=False, style='helmet',
             fx=[noi(T3 + .8, 1.9, 'Có tiếng còi cứu thương', 'say', 'bl'), nhin(NEP - .5, 1.6, 'guong', 'right'), fx('v', QUA + .7, 2.8)]))
V.append(veh('l3_c', 'xe cứu thương đi qua', 'ambulance', '#ffffff', T3, [P(2.0, y3(NEP) - 26 + U(46) * (QUA - T3), 46), P(2.0, -222, 46)], keep=False, beacon='on', fx=[fx('siren', T3, 9), noi(QUA + .6, 1.6, 'Cảm ơn nhé!', 'say', 'tl')]))
V += [toi_dung(f'l3_p{i}', tp, x, y, T3 + 3.2 + .2 * i, 24, T3, ten='xe nép phải nhường đường') for i, (tp, x, y) in enumerate((('car', 5.95, 24), ('moto', 6.75, 18)))] + [xe('l3_a', 'car', 5.9, -36, 5.9, -225, 26, T3), xe('l3_b', 'moto', 6.7, -50, 6.7, -225, 26, T3)]
P3 = round(QUA + 1.3, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Nhạc to, còi xe tải cũng mất', 'Bạn không nghe thì phải nhìn gương, mà bạn cũng không nhìn.'),
           ('Đeo một bên vẫn là đeo', 'Còi cứu thương ngay sau lưng mà không hay.'),
           ('Cất tai nghe, nghe được từ xa', 'Nghe còi ưu tiên thì xi nhan, nép phải, giảm tốc.'),
           ('Chạy xe máy đeo tai nghe?', ['Theo luật, lái xe máy không dùng thiết bị âm thanh.', 'Đeo một bên hay hai bên đều không được.', 'Chỉ trừ thiết bị trợ thính.']), 'Điều 33')
Z = 38
CUES = [bam(0, Z, 'r1'), cue(PH + .5, 2.2, yt - 12, Z, 1.4), bam(T2, Z, 'r2'), bam(T3, Z, 'r3')]
ZOOMS = [khung_nguy('z1', 1.7, 2.0, 'l1_t', 'XE TẢI BẤM CÒI', mag=1.4, px=77, py=80), khung_nguy('z2', T2 + 2.2, 2.2, 'l2_c', 'XE CỨU THƯƠNG PHÍA SAU', mag=1.5, px=77, py=80)]
if __name__ == '__main__':
    luu('ĐEO TAI NGHE: CÒN NGHE CÒI?', 'hong', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 1; S['siren']['vol'] = .17; save(S, 'canh.json')
    print('P', P1, P2, P3, 'PH', PH, 'BAM', BAM, 'QUA', QUA)
# Sinh nhà cây: bocay.json = [[7,-70,10,40]]
