"""Video 70 — Xe bạn hết xăng: đẩy chân à? XE CHÍNH LÀ XE MÁY, chiều đi lên, đường 2 làn mỗi chiều.
TH1 chạy phía sau, đạp chân đẩy xe bạn: hai xe chiếm hết làn, vướng tay lái, cả hai ngã; ô tô phía sau dừng từ xa, không chạm. TH2 đổi sang nắm tay kéo đi song song: ô tô trước dừng ở vạch đi bộ, xe bạn không phanh kịp, đâm đuôi.
TH3 đưa xe bạn vào sát lề, bạn ở lại, xe chính xi nhan, nhìn gương, chạy đi mua xăng ở cây xăng phía trước."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -190, 170, lanes=2, solid=0, lane='dash', center='double')]
YC = -22.0
OBJS = [obj('crosswalk', 0, YC, 90, w=3.6, len=14.2), sign('W.224', '', 8.9, YC + 6, 2.6), sign('W.224', '', -8.9, YC - 6, 2.6), obj('building', 14.6, -52, w=8.4, len=16, color='#c9372c', sign='CÂY XĂNG', front=-1, style=''),
        obj('S', 1.75, 36), obj('S', 5.25, 36), obj('S', -1.75, -50, 180), obj('S', -5.25, -50, 180)]
V = []
BAN = '#2e7d32'


def nguoc(n, t0, bq=()):
    return dong(n + '_e', t0, 'v', -1.75, 1, 36, -160, 60, 18, ('car', 'pickup', 'car'), xa=165, bo_qua=bq) + dong(n + '_f', t0, 'v', -3.5, 1, 35, -160, 60, 12, lech=.06, xa=165, bo_qua=bq) + dong(n + '_g', t0, 'v', -5.3, 1, 34, -160, 60, 16, ('moto', 'car', 'moto'), lech=.1, xa=165, bo_qua=bq)


def bo_via(n, t0):
    return [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.8, -44, 60, 4, '#6a1b9a'), (8.9, 30, -30, 4, '#ef6c00')))]


# ---------- TH1: đạp chân đẩy ----------
T1 = 0
VD = 22
NG = 4.4                                               # vướng tay lái
yn = 2.0
y1 = lambda t: yn + U(VD) * (NG - t)
V += nguoc('l1', T1) + bo_via('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: đạp chân đẩy xe bạn', 'moto', CHINH, T1, [P(4.35, y1(0) + 1.5, VD), P(4.35, y1(1.4) + 1.5, VD), P(4.2, y1(2.2) + 1.5, VD), P(4.4, y1(3.2) + 1.5, VD), P(4.45, y1(NG) + 1.5, VD), P(4.4, -160, VD)], main=True, keep=False, style='helmet', brakeAt=round(NG + .15, 2), brakeTo=0, fall=NGA(-1.0, -.8, 'time', NG + .15),
             fx=[noi(.7, 1.6, 'Để tui đẩy cho', 'say', 'bl'), fx('x', NG + 1.7, 2.8)]))
V.append(veh('l1_b', 'xe bạn hết xăng', 'moto', BAN, T1, [P(5.35, y1(0), VD), P(5.35, y1(1.4), VD), P(5.6, y1(2.4), VD), P(5.3, y1(3.4), VD), P(5.45, y1(NG), VD), P(5.6, -160, VD)], keep=False, style='helmet', brakeAt=round(NG + .05, 2), brakeTo=0, squeal='off', fall=NGA(1.0, -.9, 'time', NG + .08),
             fx=[noi(NG - 1.5, 1.3, 'Từ từ, chao rồi!', 'angry', 'tr')]))
V.append(veh('l1_o', 'ô tô phía sau dừng từ xa', 'car', '#c9a227', T1, [P(5.1, yn + 11 + quang_phanh(30) + U(30) * (NG + .3), 30), P(5.1, -165, 30)], keep=False, **phanh(NG + .3), fx=[fx('horn', NG + .3, .9)]))
V += [xe('l1_a', 'car', 1.75, 2, 1.75, -185, 38, T1), xe('l1_c', 'car', 1.75, 40, 1.75, -185, 38, T1), xe('l1_e1', 'car', 5.25, -14, 5.25, -185, 34, T1)]
P1 = round(NG + 2.6, 2)
# ---------- TH2: nắm tay kéo ----------
T2 = round(P1 + 3.9, 2)
TB = T2 + 3.4                                          # ô tô trước phanh
YT = YC + 5.4                                          # ô tô trước đứng
V2 = 26
CH = TB + 1.15                                         # đo bằng do_xe
yo = lambda t: YT + quang_phanh(V2) + U(V2) * (TB - t)
V += [v for v in nguoc('l2', T2) if v['id'][-3:] and False]
V += [veh(f'l2_n{i}', 'xe ngược chiều dừng nhường', tp, (MCOL if tp == 'moto' else COL)[i + 1], T2, [P(x, YC - d - U(32) * (TB + .8 + .3 * i - T2 - U(32) / 8), 32), P(x, YC - d, 32)], end='stop', keep=False, style='helmet' if tp == 'moto' else None) for i, (tp, x, d) in enumerate((('car', -1.75, 5), ('moto', -3.5, 4), ('car', -5.25, 5.2), ('car', -1.75, 11.6), ('moto', -3.5, 7.5)))]
V += dong('l2_e', T2, 'v', -1.75, 1, 34, YC + 6, 60, 18, ('car', 'pickup'), xa=165) + dong('l2_g', T2, 'v', -5.2, 1, 34, YC + 2, 60, 15, ('moto', 'car'), xa=165) + bo_via('l2', T2)
V.append(veh('l2_o', 'ô tô trước dừng nhường người đi bộ', 'car', '#2f5fa8', T2, [P(5.25, yo(T2), V2), P(5.25, -185, V2)], keep=False, **phanh(TB), fx=[nhan_phanh(TB, 1.6)]))
HO = 5.4
V.append(veh('r2', 'TRƯỜNG HỢP 2: nắm tay kéo xe bạn', 'moto', CHINH, T2, [P(3.75, yo(T2) + 2.2 + 1 + HO, V2), P(3.75, -185, V2)], main=True, keep=False, style='helmet', **phanh(TB + .75), fx=[noi(T2 + .8, 1.7, 'Nắm tay tui kéo', 'say', 'bl'), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l2_b', 'xe bạn tắt máy, không phanh kịp', 'moto', BAN, T2, [P(4.8, yo(T2) + 2.2 + 1 + HO + .3, V2), P(4.8, -185, V2)], keep=False, style='helmet', fall=NGA(1.3, .9), fx=[noi(CH + 1.0, 1.7, 'Không kịp phanh!', 'angry', 'br')]))
V += [bo('l2_p1', [(8.8, YC, 5), (-9.5, YC, 5)], TB - 1.0, 'nonla', '#7d5a3c'), bo('l2_p2', [(9.8, YC + .7, 5), (-9.5, YC + .6, 5)], TB - 1.0, 'adult', '#8c4a6b')]
V += [toi_dung('l2_t1', 'car', 1.75, YC + 5.2, TB + 1.2, 32, T2), toi_dung('l2_s1', 'car', 5.2, YT + 20, CH + 2.6, 28, T2)]
P2 = round(CH + 2.5, 2)
# ---------- TH3: tấp vào lề, đi mua xăng ----------
T3 = round(P2 + 3.9, 2)
YD = 4.0
G3 = T3 + 2.6
QUA = T3 + 5.1
DI = QUA + .7
V += nguoc('l3', T3) + bo_via('l3', T3)
V.append(dung('l3_b', 'moto', 6.85, YD - 5.6, 'up', T3, ten='xe bạn đậu sát lề, bật khẩn cấp', mau=BAN, fx=[fx('hazard', T3, 40), noi(DI + .5, 1.8, 'Tui đợi ở đây', 'say', 'tr')]))
V.append(veh('r3', 'TRƯỜNG HỢP 3: đứng dừng sát lề', 'moto', CHINH, T3, [P(5.4, YD + 14, 20, sig='R'), P(6.4, YD + 6, 14, sig='R'), P(6.6, YD, 8, sig='R')], end='stop', main=True, keep=False, style='helmet', hideAt=round(DI, 2),
             fx=[noi(T3 + .6, 2.0, 'Đợi đây, tui đi mua xăng', 'say', 'tl'), nhin(G3, round(QUA - G3 - .1, 2), 'guong', 'left')]))
V.append(veh('r3b', 'TRƯỜNG HỢP 3: nhìn gương, xi nhan, đi mua xăng', 'moto', CHINH, DI, [P(6.6, YD, 5, sig='L'), P(6.5, YD - .8, 8, sig='L'), P(5.5, YD - 3.6, 14, sig='L'), P(5.0, YD - 8, 20), P(5.0, YC + 4, 26), P(5.2, -185, 30)], v0=0, v0kmh=0, main=True, keep=False, style='helmet', fx=[fx('v', DI + 1.8, 2.8)]))
V += [xe('l3_o', 'car', 4.9, YD + U(38) * (QUA - T3) - 3, 4.9, -185, 38, T3, ten='ô tô đi qua', mau='#c9a227'), xe('l3_a', 'car', 1.75, 10, 1.75, -185, 36, T3), xe('l3_c', 'car', 1.75, 50, 1.75, -185, 36, T3)]
P3 = round(DI + 2.4, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Đẩy chân là hai xe cùng chao', 'Một chân rời xe, tay lái nặng về một bên.'),
           ('Nắm tay kéo thì ai phanh?', 'Một người phanh, người kia vẫn lao tới.'),
           ('Để xe sát lề, đi mua xăng về', 'Chậm hơn mười phút, không ai phải ngã.'),
           ('Giúp xe hết xăng thế nào?', ['Theo luật, xe máy không được kéo, đẩy xe khác.', 'Đưa xe hỏng vào sát lề, bật xi nhan báo hiệu.', 'Một người đợi, một người đi mua xăng.']), 'x')
POPS[-1]['law'] = 'Luật TTATGTĐB 2024' + LAWNOTE
Z = 44
CUES = [cue(0, 3.6, y1(0) - 2, Z), cue(.8, 3.6, yn + 1, Z, 3.6), cue(T2, 3.2, yo(T2) + 2, Z), cue(T2 + .8, 3.2, YT + 4, Z, 3.4), cue(T3, 4.2, YD, Z), bam(DI + .4, Z, 'r3b', 1.6)]
ZOOMS = [zoom('z1', 1.7, 2.2, 0, 0, mag=2.6, caption='ĐẨY BẰNG CHÂN', color='#ff4d4f', px=24, py=30, size=36, target='l1_b'), khung_nguy('z2', TB - .5, 1.6, 'l2_o', 'XE TRƯỚC DỪNG', mag=1.5, px=77, py=80),
         nhin_sau('z3', G3 + .1, round(QUA - G3 - .1, 2), 'l3_o', 'ra_le', 'CÓ Ô TÔ')]
if __name__ == '__main__':
    luu('XE HẾT XĂNG: ĐẨY CHÂN À?', 'son', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'NG', NG, 'CH', CH, 'DI', DI)
# Sinh nhà cây: bocay.json = [[7,-46,12,24]]
