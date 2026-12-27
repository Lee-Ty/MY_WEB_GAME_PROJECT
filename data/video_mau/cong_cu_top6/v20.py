"""Video 20 — Xe máy tạt đầu ô tô khi đèn xanh. XE CHÍNH LÀ XE MÁY (mẫu Sóng chàm), ô tô đỏ là xe đi thẳng cùng chiều ở làn trái.
TH1: xe máy ở làn phải tạt ngang rẽ trái, không xi nhan; ô tô phanh dúi dụi, xe sau suýt dồn đuôi.
TH2: xe máy có xi nhan nhưng vẫn cắt ngang sát giao lộ; ô tô đánh lái sang phải tránh, quệt xe làn bên.
TH3: xe máy xi nhan, sang làn trái từ xa, nhường xe ngược chiều rồi rẽ; ô tô giữ làn, giảm tốc, nhường xe đã vào giao lộ trước."""
from gen_common import *
from ky_thuat import *

CHINH, DO = '#e8503a', '#b3261e'
XL, XR = 1.75, 5.25
ROADS = [road('v1', 'v', 0, -170, 190, lanes=2, solid=20), road('h1', 'h', 0, -110, 110, lanes=2, solid=18)]
G, R = [{"t": 0, "c": "G"}], [{"t": 0, "c": "R"}]
LIGHTS = {"v1_h1": light(G, G, R, R)}
OBJS = [obj('SL', XL, 25), obj('SR', XR, 25), obj('SL', XL, 52), obj('SR', XR, 52), obj('SL', -XL, -25, 180), obj('SR', -XR, -25, 180)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b']


def noi(t, dai, chu, kieu='angry', ben='tr', **kw):
    return fx('talk', t, dai, text=chu, style=kieu, side=ben, size=1, dx=0, dy=0, **kw)


def nen(n, t0, nguoc):
    """Xe chờ đèn đỏ ở đường ngang, xe ngược chiều. nguoc: (x, loại, giờ, km/h, y xuất phát)."""
    V = [park(f'{n}_w1', -16.2, 1.75, COL[3], 'right', start=t0, stopLamp=False),
         park(f'{n}_w2', -14.8, 5.3, MCOL[1], 'right', 'moto', start=t0, stopLamp=False, style='helmet'),
         park(f'{n}_e1', 16.2, -1.75, COL[1], 'left', start=t0, stopLamp=False),
         park(f'{n}_e2', 14.8, -5.4, MCOL[4], 'left', 'moto', start=t0, stopLamp=False, style='helmet'),
         park(f'{n}_e3', 17.4, -4.6, MCOL[0], 'left', 'moto', start=t0, stopLamp=False, style='nonla' if n == 'l2' else 'helmet')]
    for i, (x, tp, st, v, y) in enumerate(nguoc):
        V.append(veh(f'{n}_n{i}', 'xe ngược chiều', tp, (COL if tp != 'moto' else MCOL)[(i * 2 + 1) % 6], t0 + st,
                     [P(x, y, v), P(x, 185, v)], keep=False, style='helmet' if tp == 'moto' else None))
    return V


V = []
VO, VM = 45, 30                      # km/h: ô tô, xe máy
TAT = 4.6                            # giây (tính từ đầu trường hợp) xe máy bắt đầu tạt sang trái
Y_TAT = 15.5                         # xe máy rời làn phải ở đây


def xm_tat(id, ten, t0, sig, **kw):
    """Xe máy chính: chạy thẳng làn phải rồi cắt ngang đầu ô tô để rẽ trái."""
    y0 = Y_TAT + VM / 3.6 * TAT
    p = [P(XR - .3, y0, VM), P(XR - .3, Y_TAT + 4, VM, sig=sig), P(XR - .5, Y_TAT, VM, sig=sig), P(XL, 5.2, 27, sig=sig), P(-3.2, -2.6, 27, sig=sig),
         P(-10, -5.1, 27), P(-100, -5.25, 32)]
    return veh(id, ten, 'moto', CHINH, t0, p, main=True, keep=False, style='helmet', **kw)


# ---------- TH1 ----------
T1 = 0
V += nen('l1', T1, [(-XL, 'car', 0, 38, -22), (-XR, 'moto', .4, 34, -30), (-XR, 'moto', 5.6, 34, -62), (-XL, 'car', 6.6, 38, -70)])
V.append(xm_tat('r1', 'TRƯỜNG HỢP 1: tạt ngang rẽ trái, không xi nhan', T1, '', fx=[fx('x', TAT + 2.0, 3.0)]))
YD1 = 11.6                           # tâm ô tô lúc đứng hẳn
TP1 = TAT + .35
V.append(veh('c1', 'ô tô đi thẳng: phanh dúi dụi', 'car', DO, T1, [P(XL, YD1 + quang_phanh(VO) + VO / 3.6 * TP1, VO), P(XL, -160, VO)], keep=False,
             **phanh(TP1, TP1 + 5.2), fx=[fx('horn', TP1 + .5, .8), nhan_phanh(TP1, 1.9), noi(TP1 + 1.95, 1.9, 'Tạt đầu kiểu gì vậy?!', ben='tl')]))
V.append(suyt_dam('c1s', 'xe sau suýt dồn đuôi', 'car', COL[2], XL, T1, VO, TP1 + .75, YD1, ho=3.0, dai_sau=4.4))
V.append(veh('c1p', 'xe máy đi thẳng làn phải', 'moto', MCOL[1], T1, [P(XR + .5, Y_TAT + 8.3 * TAT + 15, 28), P(XR + .5, -160, 30)], keep=False, style='helmet'))
P1 = round(TAT + 4.2, 2)
# ---------- TH2 ----------
T2 = round(P1 + 3.7, 2)
V += nen('l2', T2, [(-XL, 'car', 0, 38, -16), (-XR, 'moto', .2, 34, -26), (-XR, 'moto', 6.4, 34, -62), (-XL, 'car', 7, 38, -75)])
V.append(xm_tat('r2', 'TRƯỜNG HỢP 2: có xi nhan nhưng vẫn cắt ngang sát giao lộ', T2, 'L', fx=[fx('x', T2 + TAT + 1.9, 3.0)]))
Y2 = 27.5 + VO / 3.6 * TAT          # ô tô ở y = 27,5 đúng lúc xe máy bắt đầu tạt
V.append(veh('c2', 'ô tô đi thẳng: đánh lái tránh, quệt xe làn bên', 'car', DO, T2,
             [P(XL, Y2, VO), P(XL, 21, VO), P(XL + .5, 17, 42), P(XR - 1, 8, 38), P(XR, 1, 34), P(XR, -120, 30)], keep=False,
             fx=[noi(T2 + TAT + 1.9, 1.9, 'Tôi né xe máy mà!', ben='tl'), fx('x', T2 + TAT + 3.1, 2.6)]))
V.append(veh('c2p', 'xe làn bên bị quệt', 'car', COL[4], T2, [P(XR + .1, Y2 + 2.2, VO), P(XR + .1, -120, VO)], keep=False,
             fx=[fx('horn', T2 + TAT + .7, .9), noi(T2 + TAT + 2.9, 2.0, 'Ê, làn của tôi!', ben='br')]))
P2 = round(T2 + TAT + 4.6, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.7, 2)
V += nen('l3', T3, [(-XL, 'car', 2.6, 38, -62), (-XR, 'moto', 2.0, 34, -58), (-XR, 'moto', 12, 34, -62)])
V.append(veh('r3', 'TRƯỜNG HỢP 3: xi nhan, sang làn trái từ xa, nhường rồi mới rẽ', 'moto', CHINH, T3,
             [P(XR - .3, 66, VM), P(XR - .3, 58, VM, sig='L'), P(XR - .4, 49, 28, sig='L'), P(XL - .2, 34, 30, sig='L'), P(XL - .3, 14, 30, sig='L'),
              P(1.0, 4.2, 22, wait=.8, sig='L'), P(-1.6, -1.6, 16, sig='L'), P(-7, -4.9, 22, sig='L'), P(-14, -5.2, 26), P(-100, -5.25, 32)],
             main=True, keep=False, style='helmet',
             fx=[nhin(T3 + 1.0, 2.0), fx('v', T3 + 9.6, 3.2)]))
V.append(veh('c3', 'ô tô đi thẳng: giữ làn, giảm tốc, nhường', 'car', DO, T3,
             [P(XL, 92, VO), P(XL, 62, VO), P(XL, 46, 34), P(XL, 16.6, 26, go=T3 + 10.4), P(XL, 4, 24), P(XL, -160, 42)], keep=False, showSpeed=True,
             fx=[noi(T3 + 7.3, 2.2, 'Mời bạn đi trước', 'say', 'tr'), fx('v', T3 + 10.6, 2.6)]))
V.append(veh('c3p', 'xe máy đi thẳng làn phải', 'moto', MCOL[1], T3, [P(XR + .6, 104, 32), P(XR + .6, -160, 32)], keep=False, style='helmet'))
P3 = round(T3 + 10.8, 2)
T4 = round(P3 + 3.9, 2)
END = round(T4 + 6.6, 1)

POPS = [pop('p1', P1, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Tạt ngang, không xi nhan', 'Làn phải chỉ đi thẳng, rẽ phải. Ô tô phanh dúi dụi, xe phía sau suýt dồn đuôi.'),
        pop('p2', P2, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Xi nhan rồi cắt ngang: vẫn sai', 'Ô tô đánh lái né cũng sai: lấn sang làn bên và quệt xe đang đi thẳng.'),
        pop('p3', P3, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Vào làn trái từ xa rồi mới rẽ', 'Ô tô giữ làn, giảm tốc quan sát, nhường cho xe đã vào giao lộ trước.'),
        pop('p4', T4 + .4, 5.9, 'dark', 'LUẬT NÓI GÌ?', 'Rẽ trái ở giao lộ đèn xanh', '• Báo hiệu, chuyển dần sang làn gần hướng rẽ.\n• Nhường xe đi ngược chiều, an toàn mới rẽ.\n• Ô tô tới giao lộ: giảm tốc, giữ làn, quan sát.',
            law='Luật TTATGTĐB 2024 · Điều 12, Điều 15' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
CX, CY, Z = 1.2, 4, 43
CUES = []
for t0 in (T1, T2):
    CUES += [bam(t0, Z, 'r1' if t0 == T1 else 'r2'), cue(round(t0 + TAT - .7, 2), CX, CY, Z, trans=1.5)]
CUES += [bam(T3, Z, 'r3'), cue(round(T3 + 5.6, 2), CX, CY, Z, trans=1.8), bam(T4 + .2, Z, 'r3', 1.2)]
ZOOMS = [zoom('z1', 1.5, 2.4, 0, 0, mag=2.1, caption='LÀN PHẢI, KHÔNG XI NHAN', color='#ff4d4f', px=24, py=30, size=32, target='r1'),
         zoom('z2', T2 + 1.5, 2.4, 0, 0, mag=2.1, caption='XI NHAN, NHƯNG SAI LÀN', color='#ff4d4f', px=24, py=30, size=32, target='r2'),
         zoom('z3', T3 + 3.2, 2.6, 0, 0, mag=2.1, caption='XI NHAN, SANG LÀN TRÁI', color='#2fd17a', px=76, py=30, size=32, target='r3')]
S = scene('ĐÈN XANH: XE MÁY TẠT ĐẦU?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (T4 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END, camzoom=Z, view={'style': 'dongho'})
S['camera']['offY'] = 3
S['score']['pos'] = 'bottom'
S['caseBar'] = {'on': True}
tron_am(S)
assert not any(v['rec'] for v in V)
save(S, 'canh20.json')
print('xe', len(V), dict(T2=T2, T3=T3, T4=T4, P1=P1, P2=P2, P3=P3, END=END))
