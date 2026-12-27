"""Video 59 — Cổng trường: đỗ hàng hai? Xe chính là ô tô đón con, chiều đi lên. Đường 2 làn mỗi chiều, sát lề phải kín xe đỗ, cổng trường ở bên phải (y = -10).
TH1 dừng song song với xe đang đỗ, bật khẩn cấp: xe sau dồn lại, xe máy tràn sang phần đường ngược chiều.
TH2 tấp ngay trước cổng: chắn ô tô đang ra, một em bước ra từ trước mũi xe, xe máy phanh gấp (KHÔNG chạm em).
TH3 đỗ xa cổng, sát lề, dắt con đi trên vỉa hè, con lên xe từ phía vỉa hè; xi nhan, nhìn gương rồi ra."""
from chung_xe_may import *
from v54 import toi_dung, U

YG = -10.0                                             # tim cổng trường
XS = 6.2                                               # xe đỗ sát lề (mép đường 7,4)
YX = -37.0                                             # chỗ đỗ đúng của TH3
ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='dash')]
OBJS = [obj('driveway', 12.9, YG, 0, w=13.5, len=6.5, label='CỔNG TRƯỜNG', arrow='none'),
        obj('building', 14.4, -22.5, w=8, len=16, color='#d9a441', sign='TRƯỜNG HỌC', front=-1, style=''),
        sign('W.225', '', 8.9, 7.5, 2.4), sign('I.408', '', 8.9, -31.5, 2.4),
        obj('S', 1.75, 40), obj('S', 1.75, -62), obj('S', -1.75, -52, 180), obj('S', -5.25, -52, 180)]
DO = [2.8, 9.8, 16.8, 23.8, 30.8, 37.8, -21.0, -28.0, -51.5, -58.5, -65.5]      # xe đỗ: chừa cổng và 5 m mỗi bên
V = []


def nen(n, t0, xuong=(), hoc=True):
    ra = [park(f'{n}_d{i}', XS, y, (COL + MCOL)[(i * 5 + 1) % 8], start=t0, stopLamp=False, name='xe đỗ sát lề chờ đón con') for i, y in enumerate(DO)]
    ra += dong(n + '_e', t0, 'v', -5.1, 1, 32, -150, 40, 15, ('car', 'moto', 'moto'), lech=.1, xa=165) + dong(n + '_f', t0, 'v', -3.5, 1, 32, -150, 40, 12, lech=.06, xa=165)
    ra += [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'child', c) for k, (x, y, d, v, c) in enumerate(((8.4, -3.5, 38, 4, '#d7574b'), (9.1, -1.5, 38, 4, '#2f5fa8'), (8.5, 14, 38, 3.6, '#2e7d32'), (-8.5, -30, 40, 4, '#6a1b9a'), (-9.0, -26, 40, 4.2, '#ef6c00')))]
    return ra


# ---------- TH1: dừng song song xe đang đỗ ----------
T1 = 0
S1 = 3.7                                               # xe chính đứng hẳn
Y1 = 7.0
V += nen('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: dừng song song với xe đang đỗ', 'car', CHINH, T1, [P(1.9, 27.5, 28), P(2.2, 19, 22, sig='R'), P(3.45, 11, 13, sig='R'), P(3.5, Y1, 6, sig='H')], end='stop', main=True, keep=False,
             fx=[fx('hazard', S1, 12), noi(S1 - .4, 1.9, 'Dừng hai phút thôi', 'think', 'tr'), fx('x', S1 + 2.9, 2.8)]))
V += [toi_dung('l1_s1', 'car', 1.8, 14.2, 5.2, 30, T1), toi_dung('l1_s2', 'pickup', 1.8, 21.0, 6.0, 30, T1), toi_dung('l1_s3', 'car', 1.8, 27.6, 6.8, 30, T1), toi_dung('l1_s4', 'bus', 1.8, 36.6, 7.8, 30, T1)]
for k, (y0, x) in enumerate(((46, -.75), (52, -.7), (59, -.8), (70, -.7), (77, -.75))):      # xe máy tràn sang phần đường ngược chiều
    V.append(veh(f'l1_m{k}', 'xe máy tràn sang bên kia', 'moto', MCOL[k + 1], T1, [P(x, y0, 32), P(x, 14, 28), P(x, 4.5, 26), P(1.2, -2.6, 26), P(1.75, -9, 28), P(1.75, -165, 34)], keep=False, style='helmet'))
V += [veh('l1_o', 'ô tô ngược chiều phải dừng lại', 'car', '#2f5fa8', T1, [P(-1.75, -10.5 - U(32) * 3.2, 32), P(-1.75, -10.5, 28)], end='stop', keep=False, fx=[fx('horn', 4.9, .8), noi(5.0, 2.0, 'Hết đường đi rồi!', 'angry', 'tl')]),
      veh('l1_o2', 'ô tô ngược chiều dừng theo', 'car', '#c9a227', T1, [P(-1.75, -17.6 - U(32) * 4.0, 32), P(-1.75, -17.6, 28)], end='stop', keep=False)]
P1 = round(S1 + 3.5, 2)
# ---------- TH2: tấp ngay trước cổng ----------
T2 = round(P1 + 3.9, 2)
S2 = T2 + 4.6                                          # xe chính đứng trước cổng
EM = S2 + .3                                           # em nhỏ bắt đầu bước ra
YE = YG - 5.3                                          # đường em đi, trước mũi xe chính
PH2 = EM + 1.35                                        # xe máy phanh
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: tấp ngay trước cổng trường', 'car', CHINH, T2, [P(1.9, 20.5, 30), P(2.6, 9, 26, sig='R'), P(3.6, 1, 19, sig='R'), P(4.7, -4, 15, sig='R'), P(5.95, -8.2, 11, sig='R'), P(6.1, YG - 1.7, 6, sig='R')], end='stop', main=True, keep=False,
             fx=[noi(T2 + 1.2, 1.9, 'Con ơi, ba tới rồi!', 'say', 'tl'), fx('x', PH2 + 1.6, 2.8)]))
V.append(dung('l2_g', 'car', 11.2, YG, 'left', T2, ten='ô tô trong trường không ra được', mau='#c9a227', fx=[fx('horn', S2 + .5, .6), noi(S2 + .2, 1.8, 'Cho tôi ra với!', 'angry', 'br')]))
V.append(bo('l2_em', [(8.6, YE + .2, 5), (4.75, YE, 5)], EM, 'child', '#d7574b', end='stop'))
V.append(veh('l2_m', 'xe máy phanh gấp', 'moto', '#ef6c00', T2, [P(3.7, YE + 3.0 + quang_phanh(30) + U(30) * (PH2 - T2), 30), P(3.7, -165, 30)], keep=False, style='helmet', **phanh(PH2), fx=[noi(PH2 + .5, 1.6, 'Hết hồn!', 'angry', 'bl')]))
V += dong('l2_a', T2, 'v', 1.75, -1, 33, -120, 8, 17, ('car', 'pickup', 'car'), xa=165) + [toi_dung('l2_s1', 'car', 1.8, -6.4, PH2 + 2.0, 30, T2), toi_dung('l2_s2', 'moto', 3.8, 2.4, PH2 + 2.2, 30, T2), toi_dung('l2_s3', 'car', 1.8, .8, PH2 + 2.8, 30, T2)]
V += dong('l2_o', T2, 'v', -1.75, 1, 34, -150, 40, 17, ('car', 'car', 'pickup'), xa=165)
P2 = round(PH2 + 2.4, 2)
# ---------- TH3: đỗ xa cổng, đi bộ tới đón ----------
T3 = round(P2 + 3.9, 2)
LEN = T3 + 6.6                                         # con lên xe
DI3 = T3 + 9.7
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: đỗ xa cổng, sát lề, đi bộ tới đón', 'car', CHINH, T3, [P(XS, YX, 0, go=round(DI3 - 1.7, 2)), P(XS, YX - .03, 1, sig='L', go=DI3), P(XS, YX - 2.6, 9, sig='L'), P(5.2, YX - 6.2, 14, sig='L'), P(3.6, YX - 10.5, 20, sig='L'), P(2.1, YX - 18, 26, sig='L'), P(1.75, YX - 28, 30), P(1.75, -165, 30)], v0=0, main=True, keep=False,
             door=[dict(t=round(LEN - .7, 2), side='right', pos='rear', open=.4, hold=1.5, angle=62, hit=False, warn=False)], fx=[nhin(DI3 - 1.6, 1.5, 'guong', 'left'), fx('v', LEN + 1.0, 2.8)]))
V += [bo('l3_ba', [(8.1, -24.1, 5.6), (8.1, -33.6, 5.6)], T3, 'adult', '#1b3a6b', end='hide', hideAt=round(LEN + 2.4, 2), fx=[noi(T3 + 1.2, 2.0, 'Đi bộ một đoạn cho thoáng', 'say', 'bl')]),
      bo('l3_con', [(9.1, -23.2, 5.6), (9.1, -34.8, 5.6), (7.75, -36.2, 4)], T3, 'child', '#d7574b', hideAt=round(LEN + .75, 2))]
V.append(veh('l3_g', 'ô tô trong trường ra thoải mái', 'car', '#c9a227', T3, [P(11.6, YG, 0, go=round(T3 + 1.6, 2)), P(8.2, YG - .1, 10, sig='R'), P(5.6, YG - 2.2, 13, sig='R'), P(4.1, YG - 6.5, 18, sig='R'), P(1.9, YG - 17, 28), P(1.75, -165, 36)], v0=0, keep=False))
V += dong('l3_a', T3, 'v', 1.75, -1, 34, -140, -30, 17, ('car', 'pickup', 'car'), xa=165) + dong('l3_a2', T3, 'v', 1.75, -1, 34, 48, 160, 17, ('car', 'pickup'), xa=165, bo_qua=[(54, 108)])
V += dong('l3_b', T3, 'v', 3.8, -1, 30, -80, -12, 13, lech=.06, xa=165)
V += dong('l3_o', T3, 'v', -1.75, 1, 34, -150, 40, 17, ('car', 'car', 'pickup'), xa=165)
P3 = round(LEN + 1.6, 2)
T4 = round(max(P3 + 3.9, DI3 + 2.6), 2)
POPS = the(P1, P2, P3, T4, ('Bật đèn vẫn là đỗ hàng hai', 'Một xe dừng hai phút, cả đường tắc theo.'),
           ('Trước cổng là chỗ dễ khuất nhất', 'Xe bạn che mất các em nhỏ đang sang đường.'),
           ('Đi bộ một đoạn, cả đường thông', 'Con lên xe từ phía vỉa hè là an toàn nhất.'),
           ('Đón con: dừng xe ở đâu?', ['Theo luật, không dừng song song xe đang đỗ.', 'Tránh cổng có xe ra vào và 5 mét hai bên.', 'Dừng sát lề phải, bánh cách lề tối đa 0,25 m.']), 'Điều 18')
Z = 36
CUES = [cue(0, 3, 9, Z), cue(T2, 3, -2, Z), cue(T2 + 2.2, 3, -9, Z, 1.8), cue(T3, 3, -27, Z), cue(T3 + 4.2, 3, -43, Z, 2.2), cue(DI3 + 1.0, 3, -50, Z, 2.0), bam(T4, Z, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', S1 + .1, 2.0, 'r1', 'DỪNG HÀNG HAI', mag=1.6, px=77, py=80),
         khung_nguy('z2', EM - .1, 1.9, 'l2_em', 'EM NHỎ BỊ XE CHE', mag=1.8, px=77, py=80),
         zoom('z3', T3 + 1.3, 2.0, 8.9, -31.8, mag=1.6, caption='CHỖ ĐƯỢC ĐỖ XE', color='#2fd17a', px=25, py=27, size=36)]
if __name__ == '__main__':
    luu('CỔNG TRƯỜNG: ĐỖ HÀNG HAI?', 'hoe', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    print('P', P1, P2, P3, 'S2', S2, 'PH2', PH2, 'DI3', DI3)
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [[7,-60,11,46]]
