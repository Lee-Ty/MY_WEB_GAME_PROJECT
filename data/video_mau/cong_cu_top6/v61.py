"""Video 61 — Hai lon bia: chạy chậm nhé? Xe chính là ô tô, phố buổi tối, ra khỏi quán.
TH1 lái về như thường: xe trước phanh nhường người đi bộ, xe chính phản xạ trễ thêm nửa giây (tổng 1,5 giây), đâm đuôi.
TH2 ngồi nghỉ 30 phút rồi chạy 25 km/h: xe trôi dần sang trái qua tim đường, xe máy ngược chiều phải tránh.
TH3 để xe lại quán, gọi xe về, ngồi ghế sau. Mức trễ nửa giây là ví dụ, không phải số đo."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='dash')]
A, XS = 1.75, 6.2
YC = -20.0                                             # vạch đi bộ
YQ = 22.0                                              # cửa quán
OBJS = [obj('crosswalk', 0, YC, 90, w=3.6, len=14.2), sign('W.224', '', 8.9, YC + 6, 2.6), sign('W.224', '', -8.9, YC - 6, 2.6),
        obj('building', 14.2, YQ, w=8, len=14, color='#b5533c', sign='QUÁN BIA', front=-1, style=''),
        obj('S', A, 44), obj('S', -A, -44, 180), obj('S', -5.25, -44, 180), obj('S', 5.25, 44)]
DO = [36.0, 43.0, -40.0, -47.0]                  # xe đỗ trước quán; chừa chỗ xe chính ở TH3 (y = 25)
V = []


def nen(n, t0, tren=True):
    ra = [park(f'{n}_d{i}', XS, y, (COL + MCOL)[(i * 5 + 1) % 8], start=t0, stopLamp=False, name='xe đỗ sát lề', lights='off') for i, y in enumerate(DO)]
    ra += dong(n + '_f', t0, 'v', -5.0, 1, 30, -150, 40, 26, ('car', 'moto', 'moto'), lech=.1, xa=165)
    ra += [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.5, -30, 40, 4, '#6a1b9a'), (-9.0, 20, -40, 4.2, '#ef6c00'), (8.6, 4, -40, 3.8, '#3d7e8c')))]
    return ra


# ---------- TH1: phản xạ trễ ----------
T1 = 0
TB = 2.7                                               # xe trước phanh
TRE = 1.5                                              # xe chính đạp phanh sau 1,5 giây
YT = YC + 5.2                                          # tâm xe trước lúc đứng hẳn
HO = 14.0                                              # hở giữa hai xe lúc đang chạy 40 km/h
yt0 = YT + quang_phanh(40) + U(40) * TB
CH = TB + TRE + .46                                    # đo bằng do_xe
V += nen('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: uống hai lon, lái về như thường', 'car', CHINH, T1, [P(A, yt0 + 4.4 + HO, 40), P(A, -165, 40)], main=True, keep=False, **phanh(TB + TRE),
             fx=[noi(.6, 1.7, 'Có hai lon, tỉnh mà', 'think', 'tl'), fx('x', CH + 1.4, 2.8)]))
V.append(veh('l1_t', 'xe trước phanh nhường người đi bộ', 'car', '#2f5fa8', T1, [P(A, yt0, 40), P(A, -165, 40)], keep=False, **phanh(TB), fx=[nhan_phanh(TB, 1.6)]))
V += [bo('l1_p1', [(8.8, YC, 5), (-9.5, YC, 5)], TB - .9, 'nonla', '#7d5a3c'), bo('l1_p2', [(9.8, YC + .7, 5), (-9.5, YC + .6, 5)], TB - .9, 'adult', '#8c4a6b')]
V += [toi_dung('l1_m', 'moto', 4.4, YC + 3.6, TB + 1.6, 34, T1), toi_dung('l1_s', 'car', A, YT + 19, CH + 3.2, 34, T1), xe('l1_a', 'car', A, yt0 - 34, A, -165, 42, T1)]
V += [veh('l1_o', 'xe ngược chiều dừng nhường', 'car', '#c9a227', T1, [P(-A, YC - 5 - U(34) * (TB + 1.2 - U(34) / 8), 34), P(-A, YC - 5, 34)], end='stop', keep=False)]
V = [v for v in V if not v['id'].startswith('l1_f')] + [veh(f'l1_g{i}', 'xe ngược chiều dừng nhường', tp, MCOL[i], T1, [P(x, YC - d - U(32) * (TB + 1.4 - U(32) / 8), 32), P(x, YC - d, 32)], end='stop', keep=False, style='helmet') for i, (tp, x, d) in enumerate((('moto', -4.6, 3.8), ('moto', -6.0, 4.4)))]
P1 = round(CH + 2.5, 2)
# ---------- TH2: chạy chậm, xe trôi ----------
T2 = round(P1 + 3.9, 2)
GAP2 = T2 + 5.0                                        # xe máy ngang xe chính
Y2 = 34.0; V2 = 25
y2 = lambda t: Y2 - U(V2) * (t - T2)
yg = y2(GAP2)
V += [v for v in nen('l2', T2) if not v['id'].startswith('l2_f')]
V.append(veh('r2', 'TRƯỜNG HỢP 2: nghỉ 30 phút rồi chạy chậm', 'car', CHINH, T2, [P(A, Y2, V2), P(A, y2(T2 + 1.6), V2), P(.6, y2(T2 + 3.0), V2), P(-1.0, y2(T2 + 4.4), V2), P(-1.5, yg, V2), P(-.6, yg - 5, 22), P(1.6, yg - 12, 20), P(A, yg - 18, 20), P(A, -165, 20)], main=True, keep=False,
             fx=[noi(T2 + .7, 2.0, 'Nghỉ nửa tiếng, chạy chậm thôi', 'think', 'tl'), noi(T2 + 3.2, 1.5, 'Zzz…', 'think', 'tr'), fx('x', GAP2 + 1.2, 2.8)]))
V.append(veh('l2_m', 'xe máy ngược chiều phải tránh', 'moto', '#ef6c00', T2, [P(-2.0, yg - U(34) * (GAP2 - T2), 34), P(-2.0, yg - 17, 34), P(-3.9, yg - 7, 32), P(-4.7, yg, 30), P(-4.4, yg + 8, 28), P(-3.4, 165, 30)], keep=False, style='helmet', fx=[fx('horn', GAP2 - 1.5, 1.2), noi(GAP2 + .3, 1.7, 'Lái kiểu gì vậy?!', 'angry', 'bl')]))
V += [xe('l2_a', 'moto', -6.0, -40, -6.0, 165, 30, T2), xe('l2_b', 'car', -5.0, -74, -5.0, 165, 30, T2), xe('l2_c', 'moto', 4.4, 0, 4.4, -165, 32, T2)]
P2 = round(GAP2 + 2.3, 2)
# ---------- TH3: để xe lại, gọi xe về ----------
T3 = round(P2 + 3.9, 2)
YX = 26.0                                              # xe chính để lại trước quán
YD = 7.6                                               # xe đón khách đứng ở đây
TOI = T3 + 2.7                                         # xe đón tới nơi
LEN = T3 + 5.6                                         # khách lên xe
DI3 = LEN + 1.7
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: để xe lại quán, mai quay lại lấy', 'car', CHINH, T3, [P(XS, YX, 0), P(XS, YX - .05, 2)], end='stop', v0=0, main=True, keep=False, stopLamp=False, lights='off'))
V.append(veh('l3_x', 'xe công nghệ tới đón', 'car', '#2e9e5b', T3, [P(A, YD + 34, 38), P(2.2, YD + 21, 34, sig='R'), P(4.4, YD + 9, 26, sig='R'), P(5.9, YD + 3.4, 19, sig='R'), P(6.1, YD, 14, sig='R', go=round(DI3 - 1.0, 2)), P(6.1, YD - .03, 1, sig='L', go=DI3), P(6.1, YD - 2.6, 10, sig='L'), P(5.0, YD - 7, 16, sig='L'), P(2.1, YD - 18, 26, sig='L'), P(A, YD - 28, 30), P(A, -165, 32)], keep=False,
             door=[dict(t=round(LEN - .8, 2), side='right', pos='rear', open=.4, hold=1.4, angle=60, hit=False, warn=False)], fx=[noi(TOI + .2, 1.6, 'Mời anh lên xe', 'say', 'tl'), fx('v', DI3 + .6, 2.8)]))
V += [bo('l3_k', [(8.7, 14.8, 5.4), (8.6, 9.8, 5.4), (7.5, 8.6, 4.4)], T3, 'adult', '#1b3a6b', end='stop', hideAt=round(LEN + .6, 2), fx=[noi(T3 + 1.0, 1.9, 'Mai quay lại lấy xe', 'say', 'br')])]
V += dong('l3_a', T3, 'v', -A, 1, 34, -150, 40, 30, ('car', 'pickup'), xa=165)
P3 = round(DI3 + 1.2, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Trễ nửa giây, đi thêm gần 6 mét', 'Ở 40 km/h. Thấy mình tỉnh, chân phanh vẫn trễ.'),
           ('Chạy chậm không làm hết cồn', 'Cà phê, nước chanh, ngồi nghỉ cũng vậy.'),
           ('Để xe lại, mai quay lại lấy', 'Chọn người lái trước khi nâng ly thì càng tốt.'),
           ('Uống ít thì lái được không?', ['Theo luật, có nồng độ cồn là không được lái xe.', 'Không có mức "uống ít thì được".', 'Đã uống thì gọi xe, hoặc nhờ người không uống.']), 'Điều 9')
Z = 34
CUES = [cue(0, 2.5, 4, Z), cue(TB + .3, 1.5, -11, Z, 1.6), cue(T2, 1, 20, Z), cue(T2 + 1.6, 0, yg + 2, Z, 3.2), bam(GAP2 + 1.0, Z, 'r2', 1.6), cue(T3, 3.5, 15, Z), cue(DI3 + .3, 3, 2, Z, 1.6), bam(DI3 + 2.4, Z, 'l3_x', 1.6)]
ZOOMS = [khung_nguy('z1', TB + .05, 1.6, 'l1_t', 'ĐÈN PHANH ĐÃ SÁNG', mag=1.6, px=77, py=78),
         khung_nguy('z2', T2 + 3.1, 1.8, 'r2', 'XE TRÔI SANG TRÁI', mag=1.5, px=77, py=80)]
if __name__ == '__main__':
    luu('HAI LON BIA: CHẠY CHẬM NHÉ?', 'tim', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z, env=dict(time='dusk', rain='none', slow=False, lights=True, lamps=True))
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .42; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH)
# Sinh nhà cây: bocay.json = [[7,-30,12,50]]
