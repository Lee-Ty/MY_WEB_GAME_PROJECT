# Video 15 — Đón người ở trạm xe buýt: TH1 dừng trong vùng xe buýt, TH2 dừng xa lề, TH3 dừng sau trạm sát lề
from gen_common import *

CURB = 7.4                      # mép lề phải (đường 2 làn mỗi chiều)
ROADS = [road('v1', 'v', 0, -130, 130, lanes=2, solid=0)]
OBJS = [dict(obj('busstop', 5.9, 0), w=3, len=16, shelter=True, name='TRẠM XE BUÝT'),
        obj('S', 1.75, 30), obj('S', 5.25, 40), obj('S', -1.75, -40, 180), obj('S', -5.25, -40, 180)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457', '#d9a400']
RED = '#ff3b3b'


def bg(n, t0, up_last=9.0):
    """Xe nền: chiều ngược lại (đi xuống) và xe cùng chiều ở làn trong."""
    V = []
    down = [(-1.75, 'car', 38, -0.8), (-5.4, 'moto', 32, -0.4), (-4.4, 'moto', 30, 0.9), (-1.75, 'car', 38, 1.8),
            (-5.6, 'moto', 33, 2.6), (-4.6, 'moto', 31, 3.9), (-1.75, 'car', 38, 4.6), (-5.3, 'moto', 32, 5.6),
            (-4.5, 'moto', 30, 6.8), (-1.75, 'car', 38, 7.6), (-5.5, 'moto', 32, 8.6), (-4.6, 'moto', 31, 9.6)]
    for i, (x, tp, vv, st) in enumerate(down):
        if t0 + st < 0:
            y0 = -45 + vv / 3.6 * (-st)
            st = 0
        else:
            y0 = -45
        V.append(veh(f'{n}_d{i}', 'xe chiều ngược lại', tp, (COL if tp == 'car' else MCOL)[i % 6], t0 + st,
                     [P(x, y0, vv), P(x, 130, vv)], keep=False, style='helmet' if tp == 'moto' else None))
    up = [(1.4, 'car', 36, 0.3), (2.85, 'moto', 30, 1.2), (1.4, 'car', 36, 3.0), (2.85, 'moto', 31, 4.4),
          (1.4, 'car', 36, 6.2), (2.85, 'moto', 30, 7.4), (1.4, 'car', 36, 8.8)]
    for i, (x, tp, vv, st) in enumerate(up):
        if st > up_last:
            continue
        V.append(veh(f'{n}_u{i}', 'xe đi cùng chiều', tp, (COL if tp == 'car' else MCOL)[(i + 3) % 6], t0 + st,
                     [P(x, 34, vv), P(x, -130, vv)], keep=False, style='helmet' if tp == 'moto' else None))
    return V


def guest(n, t0, pts, hide, talk=True):
    f = [fx('talk', t0 + 0.5, 2.3, text='Mình ở đây!', style='say', side='tr', size=1, dx=0, dy=0)] if talk else []
    return veh(f'{n}_khach', 'người cần đón', 'ped', '#2b2f3a', t0, pts, end='hide', v0=0, keep=False,
               style='adult', hl=True, hlFrom=t0, hlTo=hide, hlColor=RED, hideAt=hide, fx=f)


V = []
# ---------- TH1: dừng ngay trong vùng dừng xe buýt ----------
T1 = 0.0
V += bg('t1', T1)
V.append(guest('t1', T1, [P(8.3, -5, 0, go=T1 + 4.3), P(7.9, -2.4, 5), P(7.6, -0.6, 4)], T1 + 7.4))
V.append(veh('r1', 'TRƯỜNG HỢP 1: dừng trong vùng xe buýt', 'car', '#e8503a', T1,
             [P(5.25, 22, 30), P(5.25, 11, 26, sig='R'), P(5.8, 3, 20, sig='R'), P(5.95, -1.0, 10, go=T1 + 30)],
             end='stop', main=True, keep=False, fx=[fx('x', T1 + 7.0, 3.0)]))
V.append(veh('t1_bus', 'xe buýt', 'bus', '#1f8a4c', T1 + 1.4,
             [P(5.25, 48, 36), P(5.25, 24, 30), P(5.1, 9.6, 18)], end='stop', keep=False,
             fx=[fx('horn', T1 + 6.5, 0.9), fx('horn', T1 + 7.5, 0.9),
                 fx('talk', T1 + 6.7, 2.6, text='Chiếm chỗ xe buýt rồi!', style='angry', side='tl', size=1, dx=0, dy=0)]))
# ---------- TH2: dừng ngoài vùng xe buýt nhưng cách lề xa ----------
T2 = 11.0
V += bg('t2', T2)
V.append(guest('t2', T2, [P(8.3, -7, 0, go=T2 + 1.8), P(8.3, -10.8, 5), P(6.8, -12.0, 5, go=T2 + 8.0),
                          P(6.0, -12.4, 3)], T2 + 8.8))
V.append(veh('r2', 'TRƯỜNG HỢP 2: dừng xa lề, chéo giữa làn', 'car', '#e8503a', T2,
             [P(5.25, 18, 30), P(5.25, 4, 28, sig='R'), P(4.2, -10.2, 18, sig='R'), P(4.85, -13.2, 10, go=T2 + 30)],
             end='stop', main=True, keep=False, fx=[fx('x', T2 + 7.6, 3.0)]))
V.append(veh('t2_moto', 'xe máy lách sát lề', 'moto', '#1d4fa3', T2 + 2.0,
             [P(6.6, 36, 34), P(6.6, -60, 34)], keep=False, style='helmet', brakeAt=T2 + 6.35, brakeTo=0, skid='on',
             fx=[fx('horn', T2 + 6.35, 0.8), fx('talk', T2 + 6.5, 2.4, text='Ối! Suýt tông!', style='angry', side='tl',
                                                size=1, dx=0, dy=0)]))
# ---------- TH3: dừng sau trạm, sát lề, bật đèn khẩn cấp ----------
T3 = T2 + 11.6
V += bg('t3', T3)
V.append(guest('t3', T3, [P(8.3, -7, 0, go=T3 + 1.8), P(8.25, -12.4, 5), P(7.75, -13.4, 3, go=T3 + 6.0)], T3 + 7.0))
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng sau trạm, sát lề phải', 'car', '#e8503a', T3,
             [P(5.25, 14, 30), P(5.25, 4, 28, sig='R'), P(6.15, -8.5, 18, sig='R'), P(6.42, -14.0, 10, go=T3 + 8.8), P(6.4, -14.35, 3, sig='L', go=T3 + 9.8),
              P(5.7, -20, 14, sig='L'), P(5.25, -28, 22, sig='L'), P(5.25, -130, 34)],
             main=True, keep=False, fx=[fx('hazard', T3 + 4.6, 4.0), fx('v', T3 + 7.0, 3.0)]))
V.append(veh('t3_bus', 'xe buýt', 'bus', '#1f8a4c', T3 + 2.0,
             [P(5.25, 48, 36), P(5.25, 22, 30), P(5.85, 8, 20), P(5.9, 0.5, 10)], end='stop', keep=False))

LAW = T3 + 11.4
POPS = [
    pop('p1', T1 + 7.6, 3.2, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Dừng ngay trong vùng dừng xe buýt',
        'Vạch vàng chữ BUS dành cho xe buýt. Xe con đỗ vào, xe buýt phải dừng giữa làn.'),
    pop('p2', T2 + 8.0, 3.2, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Đúng chỗ người ra hiệu, nhưng cách lề quá xa',
        'Xe đứng chéo, xa lề gần 1 m. Người được đón phải bước xuống lòng đường.'),
    pop('p3', T3 + 7.3, 3.4, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Dừng sau trạm, sát lề phải, bật khẩn cấp',
        'Bánh xe cách lề không quá 25 cm. Người bước thẳng từ vỉa hè lên xe.'),
    pop('p4', LAW + 0.4, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Đón người ngoài vùng điểm dừng xe buýt, dừng sát lề phải',
        '• Không dừng, đỗ xe trong phạm vi điểm dừng xe buýt.\n• Dừng sát lề phải, bánh xe cách lề không quá 0,25 m.\n• Xi nhan, bật đèn khẩn cấp; đón xong xi nhan rồi mới đi.',
        law='Luật TTATGTĐB 2024 · Điều 18 (dừng xe, đỗ xe)' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', LAW, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 2.0, -6, 38), cue(T2, 2.0, -16, 38), cue(T3, 2.0, -16, 38)]
ZOOMS = [zoom('z0', 0.6, 2.0, 8.3, -5, mag=2.6, caption='NGƯỜI CẦN ĐÓN', color='#ff4d4f', px=30, py=50),
         zoom('z1', T1 + 4.6, 2.0, 5.9, 3.5, mag=2.0, px=30, py=50, caption='VÙNG DỪNG XE BUÝT', color='#ff4d4f'),
         zoom('z2', T2 + 5.4, 2.6, 6.6, -12.6, mag=2.6, px=30, py=37, caption='CÁCH LỀ GẦN 1 MÉT', color='#ff4d4f'),
         zoom('z3', T3 + 4.8, 2.4, 7.1, -14.0, mag=2.6, px=30, py=37, caption='SÁT LỀ ≤ 25 CM', color='#2fd17a')]
S = scene('DỪNG ĐÂU ĐỂ ĐÓN NGƯỜI Ở TRẠM?', 'r1', ROADS, {}, OBJS, V, POPS, CUTS,
          (LAW + 0.6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, round(LAW + 6.2, 2))
S['caseBar'] = {'on': True}
save(S, 'raw/video15.json')
print('ok', len(V))


# Bước cuối: sau khi sheet.py chạy cityFill và lưu out/final.json, bỏ cây trên vỉa hè phải chỗ xe đón người
# (tán cây vẽ đè lên xe) rồi lưu vào data/video_mau.
import sys
if len(sys.argv) > 1 and sys.argv[1] == 'final':
    F = json.load(open('out/final.json', encoding='utf8'))
    F['objs'] = [o for o in F['objs'] if not (o['k'] == 'tree' and o['x'] > 0 and -28 < o['y'] < -4)]
    save(F, ROOT + '/data/video_mau/video15_don_nguoi_tram_xe_buyt.json')
    print('đã lưu bản cuối', sum(o['k'] == 'tree' for o in F['objs']), 'cây')
