"""Khung chung cho 20 cảnh top Lái Lụa (video 27–46): 3 trường hợp + LUẬT NÓI GÌ + KẾT QUẢ."""
from gen_common import *
from ky_thuat import *

CHINH = '#e8503a'
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad', '#2e7d5b', '#8d5a3b']
MCOL = ['#1d4fa3', '#2e7d32', '#c62828', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457']
DP = 3.7          # popup trường hợp hiện bao lâu
GAP = 3.9         # popup -> thẻ trường hợp kế tiếp


def xe(id, ten, tp, x0, y0, x1, y1, v, t0, mau=None, i=0, **kw):
    """Xe chạy thẳng từ (x0,y0) tới (x1,y1) đều v km/h."""
    mau = mau or (COL if tp in ('car', 'truck', 'bus') else MCOL)[i % 8]
    if tp == 'moto':
        kw.setdefault('style', 'helmet')
    kw.setdefault('keep', False)
    return veh(id, ten, tp, mau, t0, [P(x0, y0, v), P(x1, y1, v)], **kw)


def camphat(t, chu, loc='CAMERA GIÁM SÁT SỐ 07', dai=2.4):
    """Hiệu ứng camera phạt nguội chụp xe chính."""
    return fx('cam', round(t, 2), dai, loc=loc, when='16/12/2026 08:12:40', snap=1.1, label='', verdict=chu, dots=True)


def noi(t, chu, kieu='say', ben='tr', dai=2.2):
    return fx('talk', round(t, 2), dai, text=chu, style=kieu, side=ben, size=1, dx=0, dy=0)


def ket(title, roads, lights, objs, V, cues, zooms, T2, T3, T4, pops, luat, out, offY=3, score_pos='bottom', env=None, B=None, sua=None):
    """pops: [(giờ, tiêu đề, thân)] x3. luat: (tiêu đề, 3 dòng, căn cứ)."""
    P = [pop('p1', pops[0][0], DP, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', pops[0][1], pops[0][2]),
         pop('p2', pops[1][0], DP, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', pops[1][1], pops[1][2]),
         pop('p3', pops[2][0], DP, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', pops[2][1], pops[2][2]),
         pop('p4', round(T4 + .4, 2), 5.6, 'dark', 'LUẬT NÓI GÌ?', luat[0], luat[1], law=luat[2] + LAWNOTE)]
    C = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', round(T2, 2), 'TRƯỜNG HỢP 2'),
         cut('c3', round(T3, 2), 'TRƯỜNG HỢP 3'), cut('c4', round(T4, 2), 'LUẬT NÓI GÌ?', clear=False)]
    END = round(T4 + 6.4, 1)
    S = scene(title, 'r1', roads, lights, objs, V, P, C, (round(T4 + .6, 2), [('TH 1', False), ('TH 2', False), ('TH 3', True)]),
              cues, zooms, END, env=env)
    S['camera']['offY'] = offY
    S['caseBar'] = {'on': True}
    S['score']['pos'] = score_pos
    if B is not None:
        S['custom'], S['signImg'] = B.custom, B.img
    if sua:
        sua(S)
    tron_am(S)
    assert not any(v['rec'] for v in V)
    assert len(title) <= 30, (len(title), title)
    save(S, out)
    print(out, 'xe', len(V), 'mốc', dict(T2=T2, T3=T3, T4=T4, END=END))
    return S


TAT_DEN = {"on": False, "box": False, "gv": 10, "gh": 10, "y": 3, "ar": 1, "off": 0, "num": False}


def tat_den(*ids):
    """Ngã tư, ngã ba không có đèn tín hiệu."""
    return {k: dict(TAT_DEN) for k in ids}
