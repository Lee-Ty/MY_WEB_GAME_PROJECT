"""Video 22 — Mở cửa xe đỗ sát lề. TH1 mở hết cửa không nhìn: xe máy đâm cửa. TH2 mở hé nhưng không nhìn gương: xe máy lách gấp, ô tô phía sau phanh gấp.
TH3 kiểu Hà Lan: nhìn gương, ngoái lại, chờ xe máy qua, mở hé bằng tay xa cửa, nhìn lần nữa rồi mới mở hẳn, xuống xe, đóng cửa."""
from gen_common import *
from ky_thuat import *

CHINH = '#e8503a'
XD = 6.25                            # tâm xe chính đỗ sát lề phải (đường 2 làn mỗi chiều)
YD = 4
XM = 4.35                            # xe máy chạy sát hàng xe đỗ
ROADS = [road('v1', 'v', 0, -150, 160, lanes=2, solid=0, center='dash', lane='dash')]
OBJS = [sign('I.408', '', 8.9, -9.5, 2.2)]
COL = ['#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#b5533c', '#6b8f71']
MCOL = ['#1d4fa3', '#2e7d32', '#ef6c00', '#6a1b9a', '#00897b', '#c62828']


def noi(t, dai, chu, kieu='say', ben='tr'):
    return fx('talk', t, dai, text=chu, style=kieu, side=ben, size=1, dx=0, dy=0)


def cua(t, goc, giu=99, mo=.25, bao=True, **kw):
    return {**kw, 't': round(t, 2), 'side': 'left', 'pos': 'front', 'open': mo, 'hold': giu, 'angle': goc, 'hit': True, 'warn': bao}


def nen(n, t0, dai=16):
    """Xe đỗ trước, sau xe chính; xe ngược chiều. Xe cùng chiều khai riêng từng trường hợp."""
    V = [park(f'{n}_d{i}', XD + dx, YD + dy, COL[i], 'up', start=t0, stopLamp=False, name='xe đỗ sát lề') for i, (dx, dy) in enumerate([(.05, -6.6), (-.03, 7.0), (.04, 13.6)])]
    i, t = 0, 0
    while t < dai:
        tp, x, v = [('car', -1.75, 36), ('moto', -5.3, 30), ('moto', -4.4, 32), ('car', -1.75, 34)][i % 4]
        V.append(veh(f'{n}_n{i}', 'xe ngược chiều', tp, (COL if tp == 'car' else MCOL)[(i * 2 + 1) % 6], round(t0 + max(0, t), 2), [P(x, -32 if t else -12, v), P(x, 150, v)],
                     keep=False, style='helmet' if tp == 'moto' else None))
        i += 1; t += [1.3, 1.9, 2.3][i % 3]
    return V


def chinh(id, ten, t0, door, **kw):
    v = park(id, XD, YD, CHINH, 'up', start=t0, name=ten, main=True, stopLamp=False, **kw)
    v.update(door=[door], showSpeed=False)
    return v


def xm(id, t0, t_toi, v=30, x=XM, mau=0, pts=None, **kw):
    """Xe máy chạy sát hàng xe đỗ, tới ngang cửa trước xe chính (y = YD - 0,5) lúc t_toi."""
    y0 = YD - .5 + v / 3.6 * (t_toi - t0)
    return veh(id, 'xe máy chạy tới', 'moto', MCOL[mau], t0, [P(x, y0, v)] + (pts or [P(x, -140, v)]), keep=False, style='helmet', **kw)


V = []
# ---------- TH1 ----------
T1 = 0
V += nen('l1', T1, 14)
TM1 = 4.9
V.append(chinh('r1', 'TRƯỜNG HỢP 1: mở hết cửa, không quan sát', T1, cua(TM1, 72), fx=[noi(3.0, 1.6, 'Tới nơi rồi!', 'say', 'br'), fx('x', TM1 + 2.0, 3.0)]))
V.append(xm('m1', T1, TM1 + .55, fall={'mode': 'crash', 't': 0, 'dx': -2.3, 'dy': -2.4, 'slide': .7, 'spin': .9, 'rider': '#3d7e8c'}, fx=[fx('horn', TM1 + .05, .5)]))
V.append(suyt_dam('c1', 'ô tô phía sau phanh gấp', 'car', COL[1], 1.75, T1, 38, TM1 + 1.1, YD - 3.8, ho=4.8, dai_truoc=1.5, dai_sau=4.4))
V.append(xm('m1b', T1, 1.2, 32, 3.4, 2))
P1 = round(TM1 + 3.0, 2)
# ---------- TH2 ----------
T2 = round(P1 + 3.7, 2)
V += nen('l2', T2, 14)
TM2 = T2 + 4.6
V.append(chinh('r2', 'TRƯỜNG HỢP 2: mở hé nhưng không nhìn gương', T2, cua(TM2, 34, mo=.3), fx=[noi(T2 + 2.6, 1.7, 'Mở hé thôi!', 'say', 'br'), fx('x', TM2 + 2.4, 3.0)]))
V.append(xm('m2', T2, TM2 + .95, 30, mau=4, pts=[P(XM, YD + 7.6, 30), P(XM - 1.4, YD + 3.2, 27), P(1.7, YD - 2, 26), P(1.6, YD - 12, 26), P(3.6, -22, 28), P(3.8, -140, 30)],
            fx=[fx('horn', TM2 + .3, .6), noi(TM2 + 1.7, 1.7, 'Giật cả mình!', 'angry', 'tl')]))
V.append(veh('c2', 'ô tô phía sau phanh gấp', 'car', '#b3261e', T2, [P(1.75, YD + 9.5 + 40 / 3.6 * (TM2 + .55 - T2), 40), P(1.75, -140, 40)], keep=False,
             **phanh(TM2 + .55, TM2 + 4.2), fx=[fx('horn', TM2 + .9, .8), dict(nhan_phanh(TM2 + .55, 1.9), ben='trai')]))
P2 = round(TM2 + 3.4, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.7, 2)
V += nen('l3', T3, 20)
TM3 = T3 + 8.8                       # mở hé
V.append(chinh('r3', 'TRƯỜNG HỢP 3: kiểu Hà Lan, nhìn rồi mới mở', T3, cua(TM3, 70, giu=3.6, mo=.9, bao=False, he=.34, heGiu=1.7),
               fx=[nhin(T3 + 2.2, 5.0), nhin(T3 + 7.3, 1.3, 'ngoai'),
                   noi(T3 + 4.4, 2.6, 'Chờ xe máy!', 'think', 'br'), nhin(TM3 + .2, 1.8), fx('v', TM3 + 4.2, 3.0)]))
V.append(xm('m3', T3, T3 + 5.7, 28, mau=0))
V.append(xm('m3b', T3, T3 + 7.0, 28, 3.9, mau=2))
V.append(veh('c3', 'ô tô đi qua', 'car', COL[1], T3, [P(1.75, 52, 38), P(1.75, -140, 38)], keep=False))
V.append(veh('c3b', 'ô tô đi qua', 'car', COL[5], T3 + 1, [P(1.75, 91, 34), P(1.75, -140, 34)], keep=False))
V.append(veh('tx', 'tài xế xuống xe', 'ped', '#2f6190', TM3 + 2.9, [P(XD - 1.45, YD + .55, 2), P(XD - 1.65, YD + 1.6, 3.4), P(XD - 1.7, YD + 3.5, 4.2), P(XD + .2, YD + 3.5, 4.2), P(9.0, YD + 3.4, 4.2), P(9.2, YD - 4, 4.6), P(9.2, -60, 4.6)],
             keep=False, v0=0))
P3 = round(TM3 + 4.9, 2)
T4 = round(P3 + 3.9, 2)
END = round(T4 + 6.6, 1)

POPS = [pop('p1', P1, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Mở hết cửa, không quan sát', 'Cánh cửa chắn ngang đường xe máy chỉ trong tích tắc, không ai kịp tránh.'),
        pop('p2', P2, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Mở hé mà không nhìn gương', 'Xe máy giật mình lách ra giữa làn, ngay trước đầu ô tô phía sau.'),
        pop('p3', P3, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Mở cửa kiểu Hà Lan', 'Dùng tay xa cửa để người tự xoay, nhìn gương, ngoái lại. Mở hé rồi mới mở hẳn.'),
        pop('p4', T4 + .4, 5.9, 'dark', 'LUẬT NÓI GÌ?', 'Trước khi mở cửa xe', '• Chỉ mở cửa khi xe đã dừng, đỗ.\n• Quan sát trước, sau và bên phía mở cửa.\n• Thấy an toàn mới mở và ra khỏi xe.',
            law='Luật TTATGTĐB 2024 · Điều 19' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
Z = 58
CUES = [cue(t, 3.6, 2.5, Z) for t in (0, T2, T3)]
ZOOMS = [khung_nguy('z1', 3.4, 1.5, 'm1', 'XE MÁY ĐANG TỚI!', px=22, py=60),
         zoom('z2', TM2 - .1, 1.7, XD - 1.1, YD - .4, mag=1.9, caption='MỞ HÉ, KHÔNG NHÌN', color='#ff4d4f', px=22, py=30, size=34),
         nhin_sau('z3', T3 + 3.1, 4.3, ['m3', 'm3b'], 'mo_cua'),
         zoom('z3b', round(TM3 + .3, 2), 1.9, XD - 1.1, YD - .4, mag=1.9, caption='MỞ HÉ, NHÌN LẦN NỮA', color='#2fd17a', px=22, py=34, size=34)]
S = scene('MỞ CỬA XE: SAO CHO ĐÚNG?', 'r1', ROADS, {}, OBJS, V, POPS, CUTS,
          (T4 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END, camzoom=Z, view={'style': 'dongho'})
S['camera']['offY'] = 3
S['score']['pos'] = 'bottom'
S['caseBar'] = {'on': True}
tron_am(S)
S['crash'].update(strength=1, vol=.4)
assert not any(v['rec'] for v in V)
save(S, 'canh22.json')
print('xe', len(V), dict(T2=T2, T3=T3, T4=T4, P1=P1, P2=P2, P3=P3, END=END))
