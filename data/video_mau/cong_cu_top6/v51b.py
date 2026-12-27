"""Video 51 — Đi ngược chiều "chỉ 50 mét". XE CHÍNH LÀ XE MÁY, ra từ hẻm bên phải, muốn tới chỗ mở dải phân cách phía dưới (nam).
TH1 chạy ngược chiều sát lề, vòng qua ô tô đỗ thì gặp xe máy đi đúng chiều. TH2 né xuống vỉa hè, suýt đụng người đi bộ.
TH3 rẽ phải theo chiều đi, quay đầu ở chỗ mở dải phân cách phía trước."""
from chung_xe_may import *

M = 1.0                                               # nửa dải phân cách
YQ = -44                                              # chỗ mở dải phân cách phía trước
ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', median='large', medW=2 * M, medStyle='tree', medOpen=f'{YQ},52', openW=9)]
A, B_, C, D = M + 1.6, M + 3.4, M + 5.0, M + 6.3        # tim các dòng xe
YH = -.9
OBJS = [obj('ramp', 24.4, 0, 90, w=4.4, len=32, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='side', vergeW=1.1, vergeSide='both', gore=0, island=False),
        sign('R.302:abc', 'a', 0, YQ + 8, 2.0), obj('S', M + 1.75, 30), obj('S', M + 5.25, 30), obj('S', M + 1.75, -24), obj('S', M + 5.25, -24), obj('S', -M - 1.75, -20, 180), obj('S', -M - 5.25, -20, 180)]
V = []
YO = 17.5                                             # ô tô đỗ sát lề


def nen(n, t0, ngoai=(), trong=(), nguoc=(), xa=150, giua=()):
    V = dong(n + '_a', t0, 'v', A, -1, 32, -60, xa, 13.5, ('car', 'car', 'pickup'), xa=165, bo_qua=trong) + dong(n + '_b', t0, 'v', B_, -1, 33, -60, xa, 8.5, lech=.06, xa=165, bo_qua=giua or trong) + \
        dong(n + '_c', t0, 'v', C - .5, -1, 32, -60, xa, 8, lech=.1, xa=165, bo_qua=ngoai)
    V += dong(n + '_e', t0, 'v', -A, 1, 32, -xa, 40, 13.5, ('car', 'pickup', 'car'), xa=165, bo_qua=nguoc) + dong(n + '_f', t0, 'v', -B_, 1, 33, -xa, 40, 8, lech=.06, xa=165, bo_qua=nguoc) + \
        dong(n + '_g', t0, 'v', -C, 1, 32, -xa, 40, 7.4, lech=.12, xa=165) + dong(n + '_h', t0, 'v', -D, 1, 32, -xa, 40, 9.5, lech=.08, xa=165)
    V.append(dung(f'{n}_do', 'car', M + 6.0, YO, 'up', t0, ten='ô tô đỗ sát lề', mau='#7d8590', stopLamp=False))
    return V


U = 32 / 3.6
# ---------- TH1 ----------
T1 = 0
TG = 4.9                                              # lúc hai xe suýt đối đầu
V += nen('l1', T1, ngoai=[(4, 200)], giua=[(4, 200)])
V.append(veh('r1', 'TRƯỜNG HỢP 1: đi ngược chiều sát lề', 'moto', CHINH, T1, [P(12.4, YH, 14), P(9.4, YH + .1, 14, sig='L'), P(D + .3, 2, 16, sig='L'), P(D + .2, 6, 20), P(C - .7, 11.4, 21), P(C - .8, 14, 22), P(C - .8, 120, 24)], main=True, keep=False,
             style='helmet', **phanh(TG), fx=[noi(.9, 1.9, 'Có 50 mét thôi mà', 'think', 'tr'), fx('x', TG + 1.7, 2.8)]))
YG = 28.6
V.append(veh('l1_m', 'xe máy đi đúng chiều phanh gấp, ngã', 'moto', '#ef6c00', T1, [P(C - .8, YG + quang_phanh(34, .5) + 34 / 3.6 * TG, 34), P(C - .8, -160, 34)], keep=False, style='helmet', **phanh(TG),
             fall=NGA(-.7, -2.2, 'time', TG + .5), fx=[fx('horn', TG - .2, .8), noi(TG + 1.2, 2.0, 'Sao chạy ngược chiều?!', 'angry', 'bl')]))
V.append(veh('l1_m2', 'ô tô phía sau dừng lại', 'car', COL[2], T1, [P(C, 95, 30), P(C, 38, 26)], end='stop', keep=False))
P1 = round(TG + 2.4, 2)
# ---------- TH2 ----------
T2 = round(P1 + 3.9, 2)
V += nen('l2', T2)
XV = M + 8.3                                          # chạy trên vỉa hè
T2G = T2 + 4.7
V.append(veh('r2', 'TRƯỜNG HỢP 2: chạy trên vỉa hè', 'moto', CHINH, T2, [P(13.5, YH, 13), P(10.4, YH + .5, 12, sig='L'), P(XV, 3, 14, sig='L'), P(XV, 8, 19), P(XV, 120, 20)], main=True, keep=False, style='helmet', **phanh(T2G),
             fx=[fx('x', T2G + 1.6, 2.8)]))
V += [bo('l2_p1', [(M + 12.2, 24.2, 4.4), (M + 8.7, 24.2, 4.4, 999), (M + 8.5, 24.2, 3)], T2 + 1.9, 'adult', '#8c4a6b', fx=[noi(T2G + .3, 2.0, 'Đây là vỉa hè mà!', 'angry', 'bl')]),
      bo('l2_p2', [(M + 8.1, 36, 4.2), (M + 8.1, 26.6, 4.2, 999), (M + 8.1, 26.4, 3)], T2, 'child', '#d7574b')]
P2 = round(T2G + 2.3, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.9, 2)
DI3 = T3 + 1.5
s0 = U * 1.5
V += nen('l3', T3, ngoai=[(4, 60)], trong=[(-3, 48)], nguoc=[(-175, -92)])
V.append(veh('r3', 'TRƯỜNG HỢP 3: đi đúng chiều, quay đầu ở chỗ mở', 'moto', CHINH, T3,
             [P(11.5, YH, 13), P(9.3, YH, 11, sig='R', go=DI3), P(7.6, -1.3, 13, sig='R'), P(6.9, -3.6, 15, sig='R'), P(D - .5, -7, 22, sig='R'), P(C - .3, -13, 32, sig='L'), P(A + .4, -26, 34, sig='L'), P(A - .4, YQ + 7, 24, sig='L'), P(M + .6, YQ + .8, 13, sig='L'),
              P(0, YQ - .8, 12, sig='L'), P(-M - 2, YQ + .4, 13, sig='L'), P(-A - 1.2, YQ + 5, 18), P(-B_ + .2, YQ + 14, 30), P(-B_ + .2, 160, 33)], main=True, keep=False, style='helmet',
             fx=[fx('path', DI3 + .1, 4.6, color='#37d67a', len=70, area=False, wheels=True, arrows=True, tag=False, tagText=''), fx('v', DI3 + 9.0, 3.0)]))
P3 = round(DI3 + 9.4, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Chỉ 50 mét, vẫn là ngược chiều', 'Hai xe lao vào nhau, tốc độ cộng lại. Vòng qua ô tô đỗ thì không ai kịp thấy ai.'),
           ('Né lên vỉa hè cũng sai', 'Vỉa hè là của người đi bộ. Người từ trong nhà bước ra không ngờ có xe.'),
           ('Đi đúng chiều rồi quay đầu', 'Vòng thêm chưa tới 100 mét, mất khoảng 10 giây, không ai phải tránh bạn.'),
           ('Đi ngược chiều cho gần?', ['Theo luật, đi bên phải theo chiều của mình.', 'Vỉa hè là chỗ của người đi bộ, không phải xe.', 'Quay đầu ở chỗ cho phép, nhớ nhường xe.']), 'Điều 10, Điều 33')
Z = 38
CUES = [cue(0, 6.5, 9, Z), cue(1.9, 6, 20, Z, trans=1.5), cue(T2, 7, 10, Z), cue(T2 + 2.4, 7, 17, Z, trans=1.8), cue(T3, 5, -3, Z), cue(round(DI3 + .5, 2), 0, 0, Z - 3, trans=1.4, mode='follow', vid='r3')]
ZOOMS = [khung_nguy('z1', 3.2, 1.6, 'l1_m', 'XE ĐANG TỚI, BỊ CHE KHUẤT', mag=1.9, px=24, py=30)]
luu('NGƯỢC CHIỀU 50 MÉT: CÓ SAO?', 'ngoc', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [[7, -8, 12, 45]] (bỏ cây che xe, mỗi ô x0, y0, x1, y1)
