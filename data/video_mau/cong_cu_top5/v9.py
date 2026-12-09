# Video 9 — Phố một chiều, lỡ đi quá ngõ: Lần 1 lùi nhanh, Lần 2 tấp lề bật khẩn cấp lùi chậm, Lần 3 đi vòng khối nhà
from gen_common import *

UP = -math.pi / 2
XL = 1.9           # làn phải của phố một chiều đi lên (v1)
YN = -14           # đầu ngõ, bên phải v1
ROADS = [road('v1', 'v', 0, -80, 70, lanes=1, center='none'),
         road('v2', 'v', 34, -80, 70, lanes=1, center='none'),
         road('h1', 'h', -46, -40, 75, lanes=1, center='none'),
         road('h3', 'h', 22, -40, 75, lanes=1, center='none')]
OFF = {"on": False, "box": False, "gv": 10, "gh": 10, "y": 3, "ar": 1, "off": 0, "num": False}
LIGHTS = {k: dict(OFF) for k in ['v1_h1', 'v1_h3', 'v2_h1', 'v2_h3']}
OBJS = [sign('I.407:abc', 'a', 5.4, 30, 3.0), sign('I.407:abc', 'a', 5.4, -30, 2.6),
        sign('I.407:abc', 'a', 28.6, 0, 2.6),
        obj('driveway', 5.35, YN, 0, w=4.6, len=3.0, label='NGÕ 12', arrow='in',
            hl=True, hlFrom=0, hlTo=0, hlColor='#ff3b3b', hlRate=1.6, hlW=0.3, hlGlow=0.8, hlGlowA=2)]
# mũi tên một chiều trên mặt đường
for y in (8, -32, 50):
    OBJS.append(obj('S', 0, y))
for x in (14, 54):
    OBJS.append(obj('S', x, -46, 90))
for y in (-24, 40):
    OBJS.append(obj('S', 34, y, 180))
for x in (14, 54):
    OBJS.append(obj('S', x, 22, 270))
OBJS.append(obj('S', 0, -60))
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']


def parked(n, t0):
    """Xe đỗ sát lề trái phố một chiều."""
    return [park(f'{n}_p{i}', -2.75, y, COL[i % 5], 'up', start=t0, stopLamp=False)
            for i, y in enumerate([-30, -24, 4, 10, 32])]


def others(n, t0):
    """Xe khác cùng chiều ở các phố quanh khối nhà."""
    V = [veh(f'{n}_o1', 'xe máy cùng chiều', 'moto', MCOL[1], t0 + 0.5, [P(-1.0, 40, 30), P(-1.0, -80, 30)]),
         veh(f'{n}_o2', 'xe cùng chiều phố bên', 'car', COL[2], t0, [P(32.1, -70, 30), P(32.1, 75, 30)]),
         veh(f'{n}_o3', 'xe máy phố trên', 'moto', MCOL[4], t0 + 1, [P(-35, -44.5, 30), P(75, -44.5, 30)]),
         veh(f'{n}_o4', 'xe máy phố dưới', 'moto', MCOL[6], t0 + 2, [P(75, 20.5, 30), P(-35, 20.5, 30)])]
    return V


def recveh(id, name, color, t0, segs, fxs, **kw):
    v = veh(id, name, 'car', color, t0, [P(segs[0][0], segs[0][1], 25), P(segs[0][0], segs[0][1] - 1, 25)],
            end='stop', main=True, fx=fxs, **kw)
    v['rec'] = rec_track(segs)
    v['recHz'] = 60
    return v


V = []
# ---------- LẦN 1: dừng giữa đường, lùi nhanh về ngõ ----------
V += parked('l1', 0) + others('l1', 0)
s1 = [(XL, 26, XL, -12, 5.4, UP, '', 'lin'), (XL, -12, XL, -24, 3.4, UP, '', 'dec'),
      (XL, -24, XL, -24, 0.5, UP, '', 'lin'), (XL, -24, XL, -9, 3.0, UP, '', 'io')]
V.append(recveh('r1', 'TRƯỜNG HỢP 1: lỡ ngõ, lùi nhanh giữa đường', '#e8503a', 0, s1, [fx('x', 11.4, 3.0)]))
V.append(veh('l1_xemay', 'xe máy phía sau', 'moto', '#2e7d32', 6.2, [P(2.4, 26, 32), P(2.4, -80, 32)],
             keep=False, style='helmet', fx=[fx('horn', 9.9, 0.7)]))
# ---------- LẦN 2: tấp lề, bật khẩn cấp, lùi thật chậm ----------
T2 = 14.6
V += parked('l2', T2) + others('l2', T2)
s2 = [(XL, 26, XL, -12, 5.4, UP, '', 'lin'), (XL, -12, 2.7, -24, 3.4, UP, 'R', 'dec'),
      (2.7, -24, 2.7, -24, 1.0, UP, 'H', 'lin'), (2.7, -24, 2.7, -18, 4.6, UP, 'H', 'io'),
      (2.7, -18, 2.7, -18, 2.0, UP, 'H', 'lin')]
V.append(recveh('r2', 'TRƯỜNG HỢP 2: tấp lề, khẩn cấp, lùi chậm', '#e8503a', T2, s2, [fx('x', T2 + 13.4, 2.8)]))
V.append(veh('l2_xetrang', 'xe con phía sau phanh gấp', 'car', '#f2f3f5', T2 + 9.2,
             [P(1.6, 26, 36), P(1.6, -80, 36)], keep=False, skid='on', skidFrom=0, skidTo=0,
             brakeAt=T2 + 12.3, brakeTo=0,
             fx=[fx('horn', T2 + 12.4, 1.2), fx('talk', T2 + 12.7, 2.4, text='Lùi ngược chiều à?!', style='angry',
                                                 side='tl', size=1, dx=0, dy=0)]))
# ---------- LẦN 3: đi tiếp, vòng khối nhà, quay lại ngõ ----------
T3 = 33.0
V += parked('l3', T3) + others('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: đi vòng một khối nhà rồi vào ngõ', 'car', '#e8503a', T3,
             [P(XL, -18, 30), P(XL, -37, 40, sig='R'), P(XL, -41.5, 18, sig='R'), P(6.5, -44.1, 18),
              P(27.5, -44.1, 40, sig='R'), P(32.1, -40.5, 18), P(32.1, 15, 44, sig='R'), P(28.5, 20.1, 18),
              P(6.5, 20.1, 40, sig='R'), P(XL, 15.5, 18), P(XL, YN + 6, 32, sig='R'), P(XL + 0.4, YN + 2.2, 10, sig='R'),
              P(5.2, YN - 0.4, 7, sig='R')], end='stop', v0=30, main=True,
             fx=[fx('path', T3 + 0.5, 22, color='#37d67a', len=60, area=False, wheels=True, arrows=True, tag=False,
                    tagText=''), fx('v', T3 + 22.8, 3.2)]))
POPS = [
    pop('p1', 12.0, 3.2, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Dừng giữa phố rồi lùi nhanh về ngõ',
        'Xe máy phía sau không ngờ có ô tô lao lùi về phía mình. Phố một chiều không được lùi ngược chiều.'),
    pop('p2', T2 + 14.0, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Tấp lề, khẩn cấp, lùi chậm: vẫn là lùi ngược chiều',
        'Bật khẩn cấp không biến việc lùi trên phố một chiều thành đúng. Xe sau vẫn bất ngờ, vẫn phải phanh gấp.'),
    pop('p3', T3 + 23.2, 3.8, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Lỡ ngõ thì đi vòng một khối nhà',
        'Không lùi, không quay đầu. Đi tiếp, rẽ phải vòng khối nhà rồi quay lại đầu ngõ. Chậm hơn 1 phút nhưng an toàn.'),
    pop('p4', 60.8, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Phố một chiều: lỡ ngõ thì đi vòng',
        '• Biển I.407: chỉ được đi theo chiều mũi tên.\n• Không lùi, không quay đầu ngược chiều trên đường một chiều.\n• Lỡ ngõ: đi tiếp, vòng khối nhà rồi quay lại.',
        law='Luật TTATGTĐB 2024 · Điều 15 (chuyển hướng), Điều 16 (lùi xe) · QCVN 41:2024 biển I.407' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 60.4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 2.5, -4, 36), cue(T2, 2.5, -4, 36), cue(T3, 2.5, -18, 36),
        cue(T3 + 1.2, 0, 0, 30, trans=1.2, mode='follow', vid='r3'),
        cue(T3 + 16.0, 3.0, YN + 2, 36, trans=1.6)]
ZOOMS = [zoom('z1', 0.9, 2.2, 5.4, 30, mag=2.2, caption='ĐƯỜNG MỘT CHIỀU', color='#4da3ff'),
         zoom('z2', 3.4, 2.0, 5.35, YN, mag=1.8, caption='NGÕ NHÀ', color='#ff4d4f'),
         zoom('z3', T2 + 11.4, 2.2, 2.4, -20.5, mag=1.6, caption='XE SAU KHÔNG NGỜ', color='#ffd21f')]
S = scene('PHỐ MỘT CHIỀU, LỠ ĐI QUÁ NGÕ NHÀ · LÀM SAO?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (61.0, [('TRƯỜNG HỢP 1', False), ('TRƯỜNG HỢP 2', False), ('TRƯỜNG HỢP 3', True)]), CUES, ZOOMS, 66.8)
save(S, 'raw/video9.json')
print('ok', len(V))
