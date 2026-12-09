# Video 8 — Đèn đỏ, xe cấp cứu hú còi sau lưng: Lần 1 đứng im, Lần 2 vượt đèn đỏ, Lần 3 nhích lên chếch sang
from gen_common import *

STOP = 13.2
XI, XO = 3.25, 6.75          # tâm làn trong / làn ngoài chiều đi lên (có dải phân cách lớn 3 m)
YCAR = STOP + 2.4            # tâm ô tô đỏ dừng sát vạch
ROADS = [road('v1', 'v', 0, -120, 120, lanes=2, solid=20, median='large', medW=3, medStyle='grass'),
         road('h1', 'h', 0, -100, 100, lanes=2, solid=15)]
R_, G_ = [{"t": 0, "c": "R"}, {"t": 45, "c": "G"}], [{"t": 0, "c": "G"}, {"t": 42, "c": "Y"}, {"t": 45, "c": "R"}]
LIGHTS = {"v1_h1": light(R_, R_, G_, G_, num=True)}
OBJS = [obj('S', XI, 24), obj('SR', XO, 24), obj('S', XI, 52), obj('SR', XO, 52)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457', '#d9a400']


def motos(n, t0):
    """Xe máy dồn kín làn ngoài, đứng chờ đèn đỏ."""
    V, k = [], 0
    for row in range(11):
        y = STOP + 1.2 + row * 2.35
        for x in (5.35, 6.75, 8.1):
            if row == 0 and x == 5.35:
                continue
            V.append(park(f'{n}_m{k}', x + (0.12 if row % 2 else -0.1), y, MCOL[(k * 5 + row) % 9], 'up', 'moto',
                          start=t0, style='helmet', stopLamp=False))
            k += 1
    return V


def cross(n, t0, until=None, stopAt=None):
    """Dòng xe đi ngang (đèn xanh). stopAt: giờ các xe ngang dừng ở vạch nhường xe cấp cứu tới until."""
    V = []
    east = [(-40, 1.75, 'car', 40, 0.0), (-25, 5.6, 'moto', 34, 0.6), (-75, 1.75, 'car', 40, 1.5),
            (-62, 5.4, 'moto', 33, 2.8), (-110, 1.75, 'car', 40, 3.4), (-95, 5.5, 'moto', 34, 5.0)]
    west = [(45, -1.75, 'car', 40, 0.0), (30, -5.6, 'moto', 34, 1.0), (80, -1.75, 'car', 40, 2.0),
            (70, -5.5, 'moto', 33, 3.2), (115, -1.75, 'car', 40, 4.2)]
    for i, (x, y, tp, vv, st) in enumerate(east):
        pts = [P(x, y, vv), P(120, y, vv)]
        if stopAt:
            pts = [P(x, y, vv), P(-15.6 if tp == 'car' else -14.2, y, vv, go=until), P(120, y, vv)]
        V.append(veh(f'{n}_e{i}', 'xe đi ngang', tp, (COL if tp == 'car' else MCOL)[i % 6], t0 + st, pts))
    for i, (x, y, tp, vv, st) in enumerate(west):
        pts = [P(x, y, vv), P(-120, y, vv)]
        if stopAt:
            pts = [P(x, y, vv), P(15.6 if tp == 'car' else 14.2, y, vv, go=until), P(-120, y, vv)]
        V.append(veh(f'{n}_w{i}', 'xe đi ngang', tp, (COL if tp == 'car' else MCOL)[(i + 2) % 6], t0 + st, pts))
    return V


def down(n, t0):
    return [park(f'{n}_dn1', -3.25, -STOP - 2.4, COL[1], 'down', start=t0),
            park(f'{n}_dn2', -6.6, -STOP - 1.2, MCOL[2], 'down', 'moto', start=t0),
            park(f'{n}_dn3', -3.25, -STOP - 8.6, COL[3], 'down', start=t0)]


def amb(id, t0, pts, fxs, name='xe cấp cứu đang làm nhiệm vụ'):  # noqa
    return veh(id, name, 'ambulance', '#ffffff', t0, pts, end='stop', beacon='on', keep=False,
               fx=[fx('siren', t0, 30)] + fxs)


V = []
# ---------- LẦN 1: đứng im chặn xe cấp cứu ----------
V += motos('l1', 0) + cross('l1', 0) + down('l1', 0)
V += [park('r1', XI, YCAR, '#e8503a', 'up', showSpeed=True, fx=[fx('x', 6.4, 3.2)], name='TRƯỜNG HỢP 1: đứng im, chặn xe cấp cứu'),
      amb('a1', 0.4, [P(XI, 52, 40), P(XI, YCAR + 6.6, 25)],
          [fx('horn', 4.6, 0.8), fx('horn', 5.8, 0.8),
           fx('talk', 5.0, 2.2, text='Cho qua với!!!', style='angry', side='tl', size=1, dx=0, dy=0)])]
# ---------- LẦN 2: vượt đèn đỏ cho xe cấp cứu qua ----------
T2 = 11.5
V += motos('l2', T2) + down('l2', T2)
V += cross('l2', T2)
V += [veh('r2', 'TRƯỜNG HỢP 2: vượt đèn đỏ để nhường', 'car', '#e8503a', T2,
          [P(XI, YCAR, 0, wait=3.4), P(XI, 6, 26), P(XI, -120, 34)], v0=0, main=True,
          fx=[fx('x', T2 + 6.6, 3.0)]),
      amb('a2', T2 + 0.3, [P(XI, 52, 40), P(XI, YCAR + 6.6, 25)], [fx('horn', T2 + 3.0, 0.8)])]
# xe ngang canh đúng lúc ô tô đỏ lao ra
V.append(veh('l2_xe_ngang', 'xe đi ngang đúng đèn xanh', 'car', '#2f5fa8', T2 + 0.45,
             [P(-60, 5.25, 40), P(120, 5.25, 40)], keep=False, fx=[fx('horn', T2 + 5.2, 0.8)]))
# ---------- LẦN 3: bật khẩn cấp, nhích qua vạch, chếch sang phải chừa khe ----------
T3 = 23.5
V += motos('l3', T3) + down('l3', T3)
V += cross('l3', T3, until=T3 + 12.5, stopAt=True)
V += [veh('r3', 'TRƯỜNG HỢP 3: nhích lên, chếch sang, bật khẩn cấp', 'car', '#e8503a', T3,
          [P(XI, YCAR, 0, wait=3.0, sig='H'), P(XI + 0.3, 12.4, 5, sig='H'), P(5.6, 9.3, 5, sig='H')],
          end='stop', v0=0, main=True, fx=[fx('v', T3 + 9.6, 3.2)]),
      amb('a3', T3 + 0.3, [P(XI, 52, 40), P(XI, YCAR + 6.6, 25, wait=0.1, go=T3 + 6.6), P(2.55, 10, 18),
                            P(2.55, -20, 30), P(2.55, -120, 45)],
          [fx('horn', T3 + 3.0, 0.8)])]

POPS = [
    pop('p1', 7.4, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Đứng im, chặn đường xe cấp cứu',
        'Xe cấp cứu đang làm nhiệm vụ mà xe phía trước không nhường dù còn cách là cản trở xe ưu tiên.'),
    pop('p2', T2 + 7.2, 3.6, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Lao qua đèn đỏ để nhường đường',
        'Nhường xe ưu tiên không có nghĩa là lao qua ngã tư. Xe đi ngang đang đúng đèn xanh, rất dễ đâm nhau.'),
    pop('p3', T3 + 10.4, 3.8, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Nhích lên, chếch sang, bật khẩn cấp',
        'Hết chỗ tấp: nhích qua vạch vừa đủ chừa khe cho xe cấp cứu, không lao qua nút. Xe ưu tiên qua rồi thì đứng chờ đèn.'),
    pop('p4', 38.6, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Nghe còi ưu tiên: nhanh chóng tránh, nhường đường',
        '• Giảm tốc, tránh hoặc dừng sát lề phải để nhường xe ưu tiên.\n• Không gây cản trở, nhưng cũng không tạo thêm nguy hiểm.\n• Bật khẩn cấp để xe sau và xe ưu tiên biết bạn đang nhường.',
        law='Luật TTATGTĐB 2024 · Điều 27 (quyền ưu tiên của một số loại xe)' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 38.2, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 4.6, 16, 38), cue(T2, 4.6, 14, 38), cue(T3, 4.6, 16, 38)]
ZOOMS = [zoom('z1', 2.6, 2.4, XI, YCAR + 5, caption='XE CẤP CỨU PHÍA SAU', color='#ff4d4f'),
         zoom('z3', T3 + 4.2, 2.6, 4.6, 10.5, caption='MŨI XE CHẾCH SANG PHẢI', color='#2fd17a')]
S = scene('XE CẤP CỨU HÚ CÒI SAU LƯNG, ĐÈN ĐỎ · LÀM SAO?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (38.8, [('TRƯỜNG HỢP 1', False), ('TRƯỜNG HỢP 2', False), ('TRƯỜNG HỢP 3', True)]), CUES, ZOOMS, 44.8)
save(S, 'raw/video8.json')
print('ok', len(V))
