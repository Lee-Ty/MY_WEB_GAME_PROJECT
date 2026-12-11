# Video 17 — Đèn đi thẳng xanh, xe máy phía trước đứng yên chờ mũi tên trái:
# TH1 bấm còi liên tục, TH2 bấm còi rồi lách qua vạch liền, TH3 chọn làn đi thẳng từ đoạn vạch đứt
from gen_common import *

STOP = 13.2
XL, XR = 1.75, 5.25          # làn trái (rẽ trái + đi thẳng) / làn phải (đi thẳng + rẽ phải) chiều đi lên
YM = 14.5                    # xe máy chờ ở vạch dừng làn trái
YC = 19.4                    # ô tô đỏ dừng sau xe máy
ROADS = [road('v1', 'v', 0, -160, 130, lanes=2, solid=20), road('h1', 'h', 0, -110, 110, lanes=2, solid=18)]
G, R = [{"t": 0, "c": "G"}], [{"t": 0, "c": "R"}]
LIGHTS = {"v1_h1": light(G, G, R, R)}
UPH = LIGHTS["v1_h1"]["heads"]["up"]
UPH["L"] = lamp('manual', R)          # mũi tên rẽ trái riêng: đỏ suốt cảnh
UPH["dark"] = 'red'
UPH["arrSide"] = 'left'
OBJS = [obj('SL', XL, 24), obj('SR', XR, 24), obj('SL', XL, 50), obj('SR', XR, 50),
        obj('SL', -XL, -24, 180), obj('SR', -XR, -24, 180)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']


def flow(n, t0, specs, y0=62):
    """Dòng xe đi thẳng ở làn phải. specs: (loại, giờ xuất phát tương đối, km/h)."""
    V = []
    for i, sp in enumerate(specs):
        tp, st, vv = sp[:3]
        yy = sp[3] if len(sp) > 3 else y0
        V.append(veh(f'{n}_f{i}', 'xe đi thẳng làn phải', tp, (COL if tp == 'car' else MCOL)[(i * 3) % 6], t0 + st,
                     [P(XR, yy, vv), P(XR, -120, vv)], style='helmet' if tp == 'moto' else None))
    return V


def scenery(n, t0):
    """Xe máy chờ mũi tên trái, xe chờ đèn đỏ ở đường ngang, xe đi ngược chiều."""
    V = [veh(f'{n}_xm', 'xe máy chờ mũi tên rẽ trái (đúng luật)', 'moto', MCOL[0], t0,
             [P(XL, YM, 0, sig='L'), P(XL, YM - .05, 2, sig='L')], end='stop', v0=0, style='helmet'),
         park(f'{n}_hw1', -16.2, 1.75, COL[3], 'right', start=t0, stopLamp=False),
         park(f'{n}_hw2', -14.6, 5.4, MCOL[2], 'right', 'moto', start=t0, stopLamp=False),
         park(f'{n}_he1', 16.2, -1.75, COL[1], 'left', start=t0, stopLamp=False),
         park(f'{n}_he2', 14.6, -5.4, MCOL[5], 'left', 'moto', start=t0, stopLamp=False)]
    for i, (x, tp, st) in enumerate([(-XL, 'car', 0.0), (-5.6, 'moto', 1.2), (-XL, 'car', 3.4), (-5.4, 'moto', 5.0),
                                     (-XL, 'car', 6.8)]):
        V.append(veh(f'{n}_d{i}', 'xe đi ngược chiều', tp, (COL if tp == 'car' else MCOL)[(i + 2) % 6], t0 + st,
                     [P(x, -50, 34), P(x, 130, 34)], style='helmet' if tp == 'moto' else None))
    return V


V = []
byid = lambda i: next(v for v in V if v['id'] == i)
# ---------- TRƯỜNG HỢP 1: bấm còi liên tục giục xe máy ----------
V += scenery('l1', 0) + flow('l1', 0, [('car', 0.0, 36), ('moto', 1.3, 34), ('car', 2.6, 36), ('car', 4.4, 36),
                                       ('moto', 5.8, 34), ('car', 7.0, 36)])
V.append(veh('r1', 'TRƯỜNG HỢP 1: bấm còi liên tục giục xe máy', 'car', '#e8503a', 0,
             [P(XL, 34, 26), P(XL, YC, 16)], end='stop', main=True, keep=False,
             fx=[fx('horn', 2.6, 0.5), fx('horn', 3.3, 0.5), fx('horn', 4.0, 0.6), fx('horn', 4.8, 0.7),
                 fx('talk', 3.0, 2.8, text='💢 #@!', style='angry', side='tl', size=1, dx=0, dy=0),
                 fx('x', 5.8, 3.0)]))
byid('l1_xm')['fx'] = [fx('talk', 4.3, 2.4, text='???', style='think', side='tr', size=1, dx=0, dy=0)]
# ---------- TRƯỜNG HỢP 2: bấm còi rồi lách gấp qua vạch liền ----------
T2 = 9.8
V += scenery('l2', T2) + flow('l2', T2, [('car', 0.0, 36, 34), ('moto', 0.0, 34, 24), ('car', 6.2, 36)])
V.append(veh('r2', 'TRƯỜNG HỢP 2: bấm còi rồi lách qua vạch liền', 'car', '#e8503a', T2,
             [P(XL, YC, 0, wait=1.9), P(2.3, YC - 2.0, 10, sig='R'), P(4.4, YC - 5.0, 14, sig='R'),
              P(XR, YC - 9, 18), P(XR, -120, 34)], main=True, keep=False, v0=0,
             fx=[fx('horn', T2 + 0.6, 0.5), fx('horn', T2 + 1.2, 0.5),
                 fx('talk', T2 + 0.8, 1.6, text='💢 Đi đi!', style='angry', side='tl', size=1, dx=0, dy=0),
                 fx('x', T2 + 4.2, 3.0)]))
V.append(veh('l2_sau', 'xe đi thẳng làn phải phải phanh gấp', 'car', '#f2f3f5', T2 + 0.55,
             [P(XR, 58, 40), P(XR, -120, 36)], keep=False, skid='on', skidFrom=0, skidTo=0,
             brakeAt=T2 + 3.35, brakeTo=T2 + 5.4,
             fx=[fx('horn', T2 + 3.4, 1.0),
                 fx('talk', T2 + 3.6, 2.4, text='Lách ẩu thế!', style='angry', side='tr', size=1, dx=0, dy=0)]))
# ---------- TRƯỜNG HỢP 3: chọn làn đi thẳng từ đoạn vạch đứt ----------
T3 = 19.2
V += scenery('l3', T3) + flow('l3', T3, [('car', 0.0, 36, 38), ('moto', 2.4, 32, 64), ('car', 4.4, 36)])
V.append(veh('r3', 'TRƯỜNG HỢP 3: chọn làn đi thẳng từ đoạn vạch đứt', 'car', '#e8503a', T3,
             [P(XL, 64, 30), P(XL, 58, 30, sig='R'), P(XR, 46, 30, sig='R'), P(XR, 40, 30), P(XR, -160, 36)],
             main=True, keep=False,
             fx=[fx('look', T3 + 0.4, 1.8, side='right'),
                 fx('path', T3 + 0.2, 4.0, color='#37d67a', len=40, area=False, wheels=True, arrows=True, tag=False,
                    tagText=''),
                 fx('v', T3 + 5.4, 3.0)]))
LAW_T = 29.6
POPS = [
    pop('p1', 6.2, 3.2, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Bấm còi liên tục giục xe máy',
        'Xe máy xi nhan trái, đang chờ mũi tên trái: họ đứng đúng luật. Bấm còi giục chỉ gây ồn và căng thẳng.'),
    pop('p2', T2 + 5.4, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Lách gấp sang làn phải qua vạch liền',
        'Sát vạch dừng là vạch liền, không được chuyển làn. Xe làn phải phải phanh gấp, suýt va chạm.'),
    pop('p3', T3 + 6.0, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Muốn đi thẳng: vào làn phải từ đoạn vạch đứt',
        'Thấy xe máy chờ rẽ trái thì xi nhan, sang làn phải từ xa. Lỡ đứng sau rồi thì kiên nhẫn chờ, không còi giục.'),
    pop('p4', LAW_T, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Đi đúng làn, dùng còi đúng lúc',
        '• Xe máy chờ mũi tên trái ở làn rẽ trái là đúng luật.\n• Không bấm còi liên tục, chỉ dùng còi để báo hiệu khi cần.\n• Chỉ chuyển làn ở vạch đứt, có xi nhan, không cắt mặt xe sau.',
        law='Luật TTATGTĐB 2024 · Điều 13 (sử dụng làn đường) · quy định về sử dụng còi' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', LAW_T - 0.4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 3.5, 6, 38), cue(T2, 3.5, 6, 38), cue(T3, 3.5, 34, 36), cue(T3 + 2.4, 3.5, 8, 36, trans=2.2),
        cue(T3 + 4.6, 0, 0, 36, trans=1.4, mode='follow', vid='r3')]
ZOOMS = [zoom('z1', 0.6, 2.0, 8.8, 12.6, mag=2.4, caption='ĐI THẲNG XANH, RẼ TRÁI ĐỎ', color='#ffd21f'),
         zoom('z1b', 2.7, 1.8, XL, YM, mag=2.0, caption='XE MÁY XI NHAN TRÁI', color='#ffd21f'),
         zoom('z2', T2 + 2.5, 2.0, 3.3, YC - 3.0, mag=1.8, caption='LÁCH QUA VẠCH LIỀN', color='#ff4d4f'),
         zoom('z3', T3 + 0.3, 1.4, 3.5, 54, mag=1.6, caption='SANG LÀN Ở VẠCH ĐỨT', color='#2fd17a')]
S = scene('ĐÈN XANH MÀ XE TRƯỚC KHÔNG ĐI?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (LAW_T + 0.2, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, LAW_T + 6.0, camzoom=38)
S['caseBar'] = {'on': True}
S['camera']['offY'] = 9
save(S, 'raw/video17.json')
print('ok', len(V))
