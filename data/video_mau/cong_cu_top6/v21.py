"""Video 21 — Lùi xe trong hẻm: xe tải giao hàng chặn phía trước nên xe chính phải lùi, xe máy chạy từ sau tới.
TH1 lùi nhanh, không quan sát: đâm xe máy. TH2 có người xi nhan nhưng đứng trước đầu xe, vẫn lùi nhanh: xe máy phanh ngã.
TH3 nhìn gương + camera, người xi nhan đứng phía sau, lùi chậm từng chút, dừng nhường xe máy rồi lùi tiếp."""
from gen_common import *
from ky_thuat import *
import random

CHINH = '#e8503a'
X = .95                              # tâm xe chính trong hẻm (lệch phải, chừa khoảng trống bên trái)
RONG = 2.85                          # nửa bề rộng hẻm
ROADS = [road('v1', 'v', 0, -120, 130, lanes=.7, center='none', solid=0)]
OBJS = [obj('ramp', 0, 5, 0, w=2 * RONG - .1, len=240, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='none',
            gore=0, island=False)]   # phủ nhựa trơn: hẻm không có vạch mép
R_ = random.Random(21)
MAI = ['#c9694f', '#6f8fa8', '#d9c58f', '#8b9db0', '#b5533c', '#a9b48a', '#cbb9a0']
BIEN = {-1: {2: 'TẠP HÓA', 6: 'SỬA XE'}, 1: {4: 'CÀ PHÊ', 8: 'BÁNH MÌ'}}
for side in (-1, 1):
    y, i = -44, 0
    while y < 62:
        L = R_.uniform(5.5, 8.5); D = 11
        OBJS.append(obj('building', round(side * (RONG + .15 + D / 2), 2), round(y + L / 2, 2), 0, w=D, len=round(L, 2), color=MAI[(i * 3 + (side > 0)) % 7],
                        sign=BIEN[side].get(i, ''), style='', front=0))
        y += L + .35; i += 1
MCOL = ['#1d4fa3', '#2e7d32', '#ef6c00', '#6a1b9a']
YT = -15.5                           # xe tải giao hàng
YD = -6.6                            # xe chính dừng sau xe tải


def noi(t, dai, chu, kieu='say', ben='tl'):
    return fx('talk', t, dai, text=chu, style=kieu, side=ben, size=1, dx=0, dy=0)


def nen(n, t0):
    """Xe tải giao hàng chặn hẻm, xe máy dựng sát tường, người dân."""
    return [park(f'{n}_tai', .75, YT, '#3d6f9e', 'up', 'truck', start=t0, stopLamp=False, name='xe tải giao hàng chặn hẻm', fx=[fx('hazard', t0 + .1, 60)], hzIcon=False),
            park(f'{n}_d1', -2.35, 17.5, MCOL[1], 'up', 'moto', start=t0, stopLamp=False, name='xe máy dựng sát tường'),
            park(f'{n}_d2', 2.4, 24.5, MCOL[3], 'up', 'moto', start=t0, stopLamp=False, name='xe máy dựng sát tường'),
            veh(f'{n}_bx', 'người bốc hàng', 'ped', '#d98a1f', t0, [P(1.9, YT + 4.1, 2), P(.9, YT + 4.4, 2), P(.1, YT + 4.1, 1.5)], end='stop', keep=False)]


OBJS += [obj('building', x, y, r, w=w, len=w, color=c, sign='', style='plain') for x, y, w, c, r in
         ((-2.3, YT - 3.2, .95, '#b98645', 8), (-2.2, YT - 4.4, .8, '#a06d35', -12), (-2.35, YT - 2.2, .7, '#c99a5b', 20))]


def xe_lui(id, ten, t0, v_lui, y_cuoi, cho, cuoi=None, y0=4, quay=YD - 3.4, v_toi=12, **kw):
    """Xe chính chạy tới sau xe tải, dừng `cho` giây rồi lùi thẳng (điểm kế tiếp nằm phía đuôi, cùng x)."""
    tp = t0 + (y0 + 4.35) * 3.6 / v_toi   # phanh đúng lúc tới điểm xa nhất nên xe đứng yên hẳn, chưa nhích lùi
    return veh(id, ten, 'car', CHINH, t0, [P(X, y0, v_toi), P(X, quay, v_toi)] + (cuoi or [P(X, y_cuoi - 6, v_lui), P(X, y_cuoi, v_lui)]),
               end='hide', main=True, keep=False, revBeep='on', revVol=.3, squeal='off', brakeAt=round(tp, 2), brakeTo=round(tp + cho, 2), **kw)


V = []
# ---------- TH1 ----------
T1 = 0
V += nen('l1', T1)
V.append(xe_lui('r1', 'TRƯỜNG HỢP 1: lùi nhanh, không quan sát', T1, 17, 40, 2.1, fx=[noi(3.0, 1.7, 'Lùi lẹ ra thôi!', 'say', 'tl'), fx('x', 8.4, 3.0)]))
V.append(veh('m1', 'xe máy chạy trong hẻm', 'moto', MCOL[0], T1, [P(X - .1, 62, 27), P(X - .1, -100, 27)], keep=False, style='helmet', skid='on', skidFrom=0, skidTo=0,
             brakeAt=6.9, brakeTo=0, fall={'mode': 'crash', 't': 0, 'dx': -1.5, 'dy': 2.2, 'slide': .6, 'spin': .8, 'rider': '#3d7e8c'},
             fx=[fx('horn', 6.5, .7)]))
P1 = 9.2
# ---------- TH2 ----------
T2 = round(P1 + 3.7, 2)
V += nen('l2', T2)
V.append(xe_lui('r2', 'TRƯỜNG HỢP 2: có người xi nhan nhưng vẫn lùi ẩu', T2, 15, 40, 2.9, [P(X, 1.2, 15, wait=60), P(X, 40, 15)],
                fx=[fx('x', T2 + 8.8, 3.0)]))
V.append(veh('n2', 'người xi nhan đứng trước đầu xe', 'ped', '#2e8b57', T2, [P(-1.2, YD - 3.2, 1), P(-1.2, YD - 3.1, 1)], end='stop', keep=False, v0=0,
             fx=[noi(T2 + 3.2, 2.2, 'Lùi đi, lùi đi!', 'say', 'bl'), noi(T2 + 6.9, 1.8, 'Á! Dừng lại!', 'angry', 'bl')]))
V.append(veh('m2', 'xe máy chạy trong hẻm', 'moto', MCOL[2], T2, [P(X - .6, 66, 27), P(X - .6, -100, 27)], keep=False, style='helmet', skid='on', skidFrom=0, skidTo=0,
             brakeAt=T2 + 6.9, brakeTo=0, fall={'mode': 'time', 't': T2 + 7.5, 'dx': -1.3, 'dy': -.6, 'slide': .6, 'spin': .6, 'rider': '#b8552f'},
             fx=[fx('horn', T2 + 6.6, .6)]))
P2 = round(T2 + 9.6, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.7, 2)
V += nen('l3', T3)
V.append(xe_lui('r3', 'TRƯỜNG HỢP 3: gương + camera + người xi nhan, lùi từng chút', T3, 0, 0, 4.0, [P(X, YD + 2.6, 4, go=T3 + 12.2), P(X, 12, 6), P(X, 40, 6)], y0=.6, quay=-8.1, v_toi=8,
             fx=[nhin(T3 + 2.4, 1.5), nhin(T3 + 3.9, 1.5, ben='right'), fx('v', T3 + 12.8, 3.0)]))
V.append(veh('n3', 'người xi nhan đứng phía sau, trong tầm gương', 'ped', '#2e8b57', T3, [P(2.35, 5.6, 1), P(2.35, 5.8, 1, go=T3 + 12.0), P(2.35, 21, 5.4)], end='stop', keep=False, v0=0,
             fx=[noi(T3 + 5.6, 1.9, 'Lùi từ từ…', 'say', 'br'), noi(T3 + 7.7, 1.9, 'Dừng! Có xe máy', 'angry', 'br'), noi(T3 + 12.2, 1.8, 'Trống rồi, lùi tiếp', 'say', 'br')]))
V.append(veh('m3', 'xe máy được nhường qua trước', 'moto', MCOL[0], T3, [P(X - .6, 70, 27), P(X - .7, 24, 24), P(-1.3, 10, 18), P(-1.35, -4, 16), P(-1.1, -24, 20), P(-.5, -100, 26)], keep=False, style='helmet',
             fx=[noi(T3 + 12.5, 1.5, 'Cảm ơn!', 'say', 'tl')]))
P3 = round(T3 + 13.4, 2)
T4 = round(P3 + 3.9, 2)
END = round(T4 + 6.6, 1)

POPS = [pop('p1', P1, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Lùi nhanh, không quan sát', 'Phía sau có điểm mù. Xe máy trong hẻm không còn chỗ tránh.'),
        pop('p2', P2, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Có người xi nhan, vẫn lùi ẩu', 'Người xi nhan đứng trước đầu xe nên không thấy phía sau. Lùi nhanh thì nghe báo cũng trễ.'),
        pop('p3', P3, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Lùi chậm từng chút', 'Nhìn gương và camera, người xi nhan đứng phía sau. Có xe tới thì dừng, nhường rồi lùi tiếp.'),
        pop('p4', T4 + .4, 5.9, 'dark', 'LUẬT NÓI GÌ?', 'Lùi xe an toàn', '• Quan sát hai bên, phía sau và có tín hiệu lùi.\n• Chỉ lùi khi bảo đảm an toàn.\n• Không lùi nơi bị che khuất, nơi giao nhau.',
            law='Luật TTATGTĐB 2024 · Điều 16' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
Z = 58
CUES = [cue(0, 0, -5, Z), cue(3.4, 0, 4, Z, trans=1.6), cue(T2, 0, -5, Z), cue(round(T2 + 4.6, 2), 0, 1.5, Z, trans=1.6), cue(T3, 0, -4, Z), cue(round(T3 + 5, 2), 0, 1.5, Z, trans=1.6),
        bam(T4 + .2, Z, 'r3', 1.4)]
ZOOMS = [zoom('z1', 1.3, 1.9, .75, YT, mag=1.5, caption='XE TẢI CHẶN HẺM', color='#ffd21f', px=19, py=66, size=34),
         khung_nguy('z1b', 4.9, 1.7, 'm1', 'XE MÁY ĐANG TỚI!', px=19, py=64),
         zoom('z2', T2 + 2.0, 2.6, -1.2, YD - 3.2, mag=1.8, caption='ĐỨNG TRƯỚC ĐẦU XE', color='#ff4d4f', px=19, py=62, size=34),
         nhin_sau('z3', T3 + 7.5, 4.9, 'm3', 'lui', px=25, py=60)]
S = scene('LÙI XE TRONG HẺM: ĐÚNG CÁCH?', 'r1', ROADS, {}, OBJS, V, POPS, CUTS,
          (T4 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END, camzoom=Z, view={'style': 'dongho'})
S['camera']['offY'] = 3
S['score']['pos'] = 'bottom'
S['caseBar'] = {'on': True}
tron_am(S)
assert not any(v['rec'] for v in V)
save(S, 'canh21.json')
print('xe', len(V), dict(T2=T2, T3=T3, T4=T4, P1=P1, P2=P2, P3=P3, END=END))
