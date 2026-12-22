"""Video 48 — Xe container rẽ phải, xe máy đứng ở đâu? XE CHÍNH LÀ XE MÁY.
TH1 đèn xanh, xe container đang xi nhan phải, xe máy vẫn chui vào bên phải: rơ-moóc cắt góc cua, quệt ngã.
TH2 đèn đỏ, xe máy lách lên đứng sát mũi xe: tài xế ngồi cao không thấy, đèn xanh xe nhích tới là đụng.
TH3 đứng phía sau, cách xa đuôi xe, chờ xe rẽ xong rồi mới đi."""
from chung_xe_may import *

ROADS = [road('v1', 'v', 0, -120, 130, lanes=2, solid=24), road('h1', 'h', 0, -120, 120, lanes=2, solid=20)]
XT = 4.88                                              # tim xe container
RE = [(4.88, 6.5, 13), (4.88, -.5, 12), (8.4, -1.6, 12), (12.4, .7, 13), (19, 2.2, 16), (110, 2.2, 26)]   # giữ trong làn tới hết vạch liền, vào ngã tư mới ôm rộng để đuôi thùng 40 feet không cán góc lề
LUI = 19.5                                            # ô tô đầu hàng ở làn sát tim đường ngang dừng lùi lại, chừa chỗ cho thùng 40 feet ôm cua
V = []


def cont(id, t0, y0, v0, go=0, sig0='', **kw):
    p = [P(XT, y0, v0, sig=sig0)]
    if go: p[0]['go'] = round(go, 2)
    else: p.append(P(XT, 16, 15, sig='R'))
    p += [P(XT, 10.5, 12, sig='R')] + [P(x, y, v, sig='R' if x < 17 else '') for x, y, v in RE]
    return veh(id, 'xe container rẽ phải', 'container', '#f2f4f6', t0, p, cont='40', cab='us', boxColor='#2f6fa8', keep=False, end='hide', **({'v0': 0} if go else {}), **kw)


def ngang_dung(n, t0, go=0):
    """Đường ngang đèn đỏ: hai hàng chờ mỗi bên."""
    V = []
    for d, h in ((-1, 'right'), (1, 'left')):
        s = -d                                        # xe đứng bên x = d*..., đi về phía s
        for i, (dx, y) in enumerate([(14.9, 5.9), (14.7, 4.6), (17.4, 5.5), (17.2, 3.4), (19.9, 6), (20, 4.4), (14.8, 3.3)]):
            V.append(dung(f'{n}_n{h[0]}{i}', 'moto', d * dx, -d * y, h, t0))
        V.append(dung(f'{n}_no{h[0]}', 'car', d * (LUI if d > 0 else 16.1), -d * 1.5, h, t0)); V.append(dung(f'{n}_np{h[0]}', 'car', d * (LUI + 6.1 if d > 0 else 22.2), -d * 1.6, h, t0))
        V.append(dung(f'{n}_nq{h[0]}', 'car', d * 25, -d * 5.1, h, t0))
    return V


def xuong(n, t0, tu=-85):
    """Chiều ngược lại đang đi (cùng đèn xanh)."""
    return dong(n + '_xa', t0, 'v', -1.6, 1, 30, tu, 34, 12, ('car', 'pickup', 'car')) + dong(n + '_xb', t0, 'v', -3.4, 1, 32, tu, 34, 7.5, lech=.06) + \
        dong(n + '_xc', t0, 'v', -5.0, 1, 31, tu, 34, 6.5, lech=.1) + dong(n + '_xd', t0, 'v', -6.3, 1, 31, tu, 34, 8.5, lech=.08)


def ngang_chay(n, t0, het):
    """Đường ngang đang xanh tới giây `het`, sau đó xe tới sau dừng ở vạch."""
    V = []
    for ten, y, d, v, buoc, loai in (('a', 1.55, 1, 24, 10.5, ('car', 'car', 'pickup')), ('b', 3.35, 1, 26, 5.8, ('moto',)), ('c', 4.8, 1, 25, 5.2, ('moto',)), ('e', 6.1, 1, 25, 6.4, ('moto',)),
                                     ('f', -1.55, -1, 24, 11, ('car', 'pickup', 'car')), ('g', -3.4, -1, 26, 5.6, ('moto',)), ('h', -4.8, -1, 25, 5.4, ('moto',)), ('i', -6.1, -1, 25, 6.8, ('moto',))):
        s, i, q = -34, 0, 0
        while s < 100:                                # s: quãng còn cách tâm ngã tư theo chiều đi (dương = chưa tới)
            tp = loai[i % len(loai)]; u = v / 3.6; s0 = s + j(.5)
            if t0 + (s0 - 13.2) / u > het and s0 > 13.2:
                q = max(q, 14.9 if tp == 'moto' else LUI if ten == 'f' else 16.0)
                if s0 > q + 6: V.append(veh(f'{n}_{ten}{i}', 'xe đường ngang', tp, R0.choice(MCOL if tp == 'moto' else COL), t0, [P(-d * s0, y, v), P(-d * q, y, v)], end='stop', keep=False,
                                            style='helmet' if tp == 'moto' else None, stopLamp=tp != 'moto'))
                q += 2.6 if tp == 'moto' else 6.2
                if q > 27: break
            else: V.append(xe(f'{n}_{ten}{i}', tp, -d * s0, y, d * 112, y, v, t0))
            s += buoc + (.9 if tp == 'pickup' else 0); i += 1
    return V


def cho_trai(n, t0, go):
    """Xe chờ ở làn trái chiều đi lên, và chiều đối diện."""
    V = [dung(f'{n}_t{i}', tp, x, y, 'up', t0, go + .3 + h * .5) for i, (tp, x, y, h) in enumerate(
        [('moto', .8, 14.7, 0), ('moto', 1.9, 14.9, 0), ('moto', 1.0, 17.2, 1), ('moto', 2.0, 17.4, 1), ('car', 1.45, 21.4, 2), ('car', 1.45, 27.4, 3.2), ('pickup', 1.45, 33.8, 4.4), ('car', 1.45, 40, 5.6)])]
    V += [dung(f'{n}_s{i}', tp, -x, -y, 'down', t0, go + .3 + h * .5) for i, (tp, x, y, h) in enumerate(
        [('moto', .8, 14.7, 0), ('moto', 1.9, 14.9, 0), ('moto', 3.2, 14.6, 0), ('moto', 4.4, 14.8, 0), ('moto', 5.6, 14.7, 0), ('moto', 6.5, 14.9, 0), ('car', 1.6, 18.8, 1.5), ('car', 5.1, 18.9, 1.5),
         ('moto', 3.35, 17.4, 1), ('car', 1.6, 24.9, 2.8), ('car', 5.1, 25, 2.8)])]
    return V


# ---------- TH1 ----------
T1 = 0
V += ngang_dung('l1', T1) + xuong('l1', T1)
V += [xe('l1_a', 'car', 1.45, 27, 1.45, -115, 30, T1), xe('l1_b', 'moto', 1.0, 37, 1.0, -115, 30, T1), xe('l1_c', 'car', 1.45, 45, 1.45, -115, 29, T1), xe('l1_d', 'moto', 1.7, 53, 1.7, -115, 29, T1),
      xe('l1_e', 'car', 1.45, 61, 1.45, -115, 29, T1)]
V.append(cont('l1_ct', T1, 33, 17, fx=[fx('path', 1.4, 5.4, color='#ff3b30', len=30, area=True, wheels=False, arrows=False, tag=False, tagText='')]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: chui vào bên phải xe đang rẽ phải', 'moto', CHINH, T1, [P(6.62, 53, 27), P(6.62, 30, 24), P(6.62, 16, 17), P(6.62, -100, 20)], main=True, keep=False, style='helmet',
             fall=NGA(2.6, 1.6), fx=[fx('x', 8.2, 2.8)]))
V.append(veh('l1_s1', 'xe máy phía sau', 'moto', MCOL[1], T1, [P(5.6, 64, 24), P(5.6, 34, 20), P(5.4, 27, 12)], end='stop', keep=False, style='helmet', fx=[fx('horn', 5.0, .8), noi(7.3, 1.8, 'Trời ơi, coi chừng!', 'angry', 'bl')]))
P1 = 8.7
# ---------- TH2 ----------
T2 = round(P1 + 3.9, 2)
X2 = T2 + 6.9                                         # đèn xanh
V += ngang_chay('l2', T2, X2 - 2.6) + cho_trai('l2', T2, X2)
V.append(cont('l2_ct', T2, 17.1, 0, go=X2 + .5, sig0='R', fx=[noi(X2 + .1, 1.6, 'Trống rồi, đi thôi', 'think', 'br')]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: đứng sát mũi xe container', 'moto', CHINH, T2, [P(6.5, 13.0, 5), P(5.7, 12.7, 5), P(4.8, 12.5, 4, go=X2 + 6), P(3.9, 11.4, 10), P(3.9, -80, 24)], main=True,
             keep=False, style='helmet', fall=NGA(1.2, -2.6), fx=[fx('x', X2 + 1.8, 2.8)]))
P2 = round(X2 + 2.3, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.9, 2)
X3 = T3 + 2.6
DI3 = X3 + 5.4
V += ngang_chay('l3', T3, X3 - 2.4) + cho_trai('l3', T3, X3)
V.append(cont('l3_ct', T3, 17.1, 0, go=X3 + .4, sig0='R', fx=[fx('path', X3 + .2, 5.0, color='#ff3b30', len=30, area=True, wheels=False, arrows=False, tag=False, tagText='')]))
V.append(veh('r3', 'TRƯỜNG HỢP 3: chờ phía sau, cách xa đuôi xe', 'moto', CHINH, T3, [P(4.9, 47, 16), P(4.9, 36.2, 14, go=DI3), P(4.9, 24, 18), P(4.9, -100, 28)], main=True, keep=False, style='helmet',
             fx=[noi(X3 + .9, 2.3, 'Chờ xe lớn rẽ xong', 'think', 'br'), fx('v', DI3 + 1.4, 3.0)]))
V += [dung('l3_sau1', 'moto', 6.1, 38, 'up', T3, DI3 + 1.8, fx=[fx('horn', X3 + 1.0, .5)]), dung('l3_sau2', 'moto', 3.9, 39.4, 'up', T3, DI3 + 1.2), dung('l3_sau3', 'moto', 6.3, 41, 'up', T3, DI3 + 2.4), dung('l3_sau4', 'moto', 4.9, 44, 'up', T3 + 3.2, DI3 + 1.9)]
P3 = round(DI3 + 2.0, 2)
T4 = round(P3 + 3.9, 2)

k = lambda *a: [{"t": round(t, 2), "c": c} for t, c in a]
UP = k((0, 'G'), (T2 - .01, 'R'), (X2, 'G'), (T3 - .01, 'R'), (X3, 'G'))
NG = k((0, 'R'), (T2 - .01, 'G'), (X2 - 2.6, 'Y'), (X2 - 1, 'R'), (T3 - .01, 'G'), (X3 - 2.4, 'Y'), (X3 - 1, 'R'))
LIGHTS = {"v1_h1": light(UP, UP, NG, NG)}
LIGHTS['v1_h1']['heads']['up'].update(ox=1.6, oy=2.2)      # xa chỗ xe ngã, kẻo app đẩy dấu X sang bên để né đèn
OBJS = [obj('S', 1.75, 46), obj('SR', 5.25, 46), obj('S', -1.75, -46, 180), obj('SR', -5.25, -46, 180)]
POPS = the(P1, P2, P3, T4, ('Chui vào bên phải xe đang rẽ', 'Thùng xe cắt góc cua sát lề. Vùng đỏ là chỗ xe sẽ quét qua.'),
           ('Đứng sát mũi xe lớn', 'Tài xế ngồi cao, không nhìn thấy bạn. Đèn xanh, xe nhích tới là đụng.'),
           ('Đứng sau, chờ xe rẽ xong', 'Giữ khoảng cách với đuôi xe, thấy được gương của tài xế, đường trống mới đi.'),
           ('Đi gần xe lớn', ['Theo luật, giữ khoảng cách an toàn với xe trước.', 'Xe trước xi nhan phải: không chen vào bên phải.', 'Không thấy gương xe lớn là họ không thấy bạn.']), 'Điều 12, Điều 14')
Z = 34
GHE = round(T2 + 2.4, 2)                              # mở góc nhìn từ ghế tài xế, lúc xe máy đã đứng yên sát mũi xe
CUES = [cue(0, 4.5, 23, Z), cue(3.0, 5.5, 10, Z + 3, trans=2.2), cue(T2, 4.5, 12, Z + 3), cue(GHE - .7, 4.5, 6.6, Z + 3, trans=1), cue(T3, 4.5, 23, Z), cue(round(DI3 + .2, 2), 4.5, 12, Z, trans=2)]
ZOOMS = [khung_nguy('z1', 1.0, 2.3, 'l1_ct', 'XE XI NHAN PHẢI', mag=1.5, px=24, py=31), ghe_lai('z2', GHE, 5.0, 'l2_ct', 'CÓ AI ĐỨNG SÁT MŨI XE KHÔNG?', 'CÓ! TÀI XẾ KHÔNG THẤY ĐƯỢC', 'XE MÁY Ở ĐÂY', px=50, py=28)]
luu('XE TẢI RẼ PHẢI: ĐỨNG Ở ĐÂU?', 'cham', ROADS, LIGHTS, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [[7, 10, 11, 40]] (bỏ cây che xe, mỗi ô x0, y0, x1, y1)
