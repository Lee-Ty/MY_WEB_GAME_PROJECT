"""Thầy Hiếu, bài riêng số 16 — Đỗ xe trên dốc: cần những gì? Xe chính là ô tô, phố dốc lên (đi lên trên màn hình), đỗ sát lề phải.
TH1 về N rồi xuống xe, quên kéo phanh tay: xe trôi lùi, húc xe đỗ phía sau. TH2 chỉ kéo phanh tay, bánh để thẳng: phanh nhả dần, xe trôi lùi, xe máy phía sau phanh gấp, tránh (không chạm).
TH3 phanh tay, đánh lái vào lề, chèn bánh. Luật: đỗ trên dốc phải chèn bánh (đối chiếu qua trang thứ cấp, ghi chung tên luật)."""
from thc import *

ROADS = [road('v1', 'v', 0, -195, 195, lanes=2, solid=0, lane='dash', center='double')]
XS = 6.2
OBJS = [sign('W.220', '', 9.0, -9, 2.8), obj('S', 1.75, 34), obj('S', 5.25, 40), obj('S', -1.75, -36, 180), obj('S', -5.25, -36, 180), obj('S', 1.75, -34),
        obj('roadtext', 1.75, 6, -90, w=9, len=2.2, text='DỐC LÊN', size=1.0)]
V = []


def nen(n, t0, sau=True):
    ra = nguoc(n, t0, 34) + [park(f'{n}_d{i}', XS, y, COL[(i * 3 + 2) % 8], start=t0, stopLamp=False, name='xe đỗ sát lề') for i, y in enumerate((-13.5, -20.5) + ((12.6,) if sau else ()))]
    return ra + [xe(f'{n}_a{i}', 'xe đi đường', tp, x, y, x, -165, 32, t0, i=i) for i, (tp, x, y) in enumerate((('car', 1.75, 20), ('car', 1.75, 34), ('car', 1.75, 46), ('moto', 3.2, -10)))]


def vao(id, ten, t0, tdo, **kw):
    """Tấp vào chỗ đỗ, đứng hẳn sau khoảng 3 giây."""
    return veh(id, ten, 'car', CHINH, t0, [P(3.9, 19, 24, sig='R'), P(3.9, 9.5, 21, sig='R'), P(5.3, 4.4, 14, sig='R'), P(6.1, 1.4, 9), P(XS, 0, 6)], end='stop', main=True, keep=False, hideAt=round(tdo, 2), **kw)


def tai(n, t, noi_=(), dich=((4.9, -4.0), (8.9, -4.4))):
    """Tài xế bước ra từ cửa trái, vòng trước mũi xe lên vỉa hè."""
    return bo(f'{n}_tx', [(4.75, -.5, 4), (4.8, -3.4, 4), (7.6, -3.7, 4), (9.0, -4.2, 4), (9.0, -4.3, 1)], t, 'adult', '#3d7e8c', end='stop', fx=list(noi_))


# ---------- TH1: quên phanh tay ----------
T1 = 0
TR = 5.3                                               # xe bắt đầu trôi
V += nen('l1', T1)
V.append(vao('r1', 'TRƯỜNG HỢP 1: quên kéo phanh tay', T1, TR - 1.9, fx=[noi(1.6, 'Ghé mua ly cà phê', 'think', 'tl', 1.7)]))
V.append(tai('l1', 3.4, [noi(TR + 1.2, 'Ơ, xe tôi trôi!', 'angry', 'tr', 1.9)]))
troi = lambda id, ten, t, y1, fx_, vc=12, **kw: veh(id, ten, 'car', CHINH, round(t - 1.9, 2), [P(XS, 0, 0, go=round(t, 2)), P(XS, .5, 3), P(XS, 1.6, 5), P(XS, 3.4, 8), P(XS, y1, vc)], v0=0, v0kmh=0, main=True, keep=False, revLamp='off', revTag='off', squeal='off', lights='off', fx=fx_, **kw)
V.append(troi('r1b', 'TRƯỜNG HỢP 1: xe trôi lùi', TR, 14, [fx('x', TR + 4.4, 2.8)]))
P1 = round(TR + 5.0, 2)
# ---------- TH2: chỉ phanh tay ----------
T2 = round(P1 + GAP3, 2)
TR2 = T2 + 5.4
PH = TR2 + 2.4
V += nen('l2', T2, False)
V.append(vao('r2', 'TRƯỜNG HỢP 2: chỉ kéo phanh tay, bánh để thẳng', T2, TR2 - 1.9, fx=[noi(T2 + 1.6, 'Kéo phanh tay là đủ', 'think', 'tl', 1.8)]))
V.append(tai('l2', T2 + 3.4))
V.append(troi('r2b', 'TRƯỜNG HỢP 2: phanh tay nhả dần, xe trôi', TR2, 60, [fx('x', PH + 2.3, 2.8)], vc=8))
V.append(veh('l2_m', 'xe máy phía sau phanh gấp, lách ra', 'moto', '#ef6c00', T2, [P(5.9, 17.4 + quang_phanh(30) + U(30) * (PH - T2), 30), P(5.9, 17.3, 30), P(5.6, 16.0, 12, sig='L'), P(4.1, 13.2, 14, sig='L'), P(3.5, 9.5, 18), P(3.5, -185, 28)], keep=False, style='helmet', **phanh(PH, PH + 1.5), fx=[fx('horn', PH - .3, 1.2), noi(PH + .8, 'Xe không người lái kìa!', 'angry', 'tl', 1.9)]))
P2 = round(PH + 2.8, 2)
# ---------- TH3: phanh tay, đánh lái, chèn bánh ----------
T3 = round(P2 + GAP3, 2)
V += nen('l3', T3)
CB = T3 + 5.6                                          # chèn bánh
V.append(veh('r3', 'TRƯỜNG HỢP 3: phanh tay, đánh lái vào lề, chèn bánh', 'car', CHINH, T3, [P(3.9, 19, 24, sig='R'), P(3.9, 9.5, 21, sig='R'), P(5.3, 4.4, 14, sig='R'), P(5.9, 1.4, 9), P(XS - .1, 0, 6)], end='stop', stopLamp=False, main=True, keep=False,
             fx=[noi(T3 + 1.7, 'Phanh tay, đánh lái vào lề', 'say', 'tl', 2.0), fx('v', CB + 1.8, 2.8)]))
V.append(bo('l3_tx', [(4.35, -.8, 4), (4.3, 2.9, 4), (4.75, 3.3, 3, round(CB + .9, 2)), (4.7, 3.7, 4), (6.3, 4.5, 4), (9.0, 4.6, 4), (9.0, -6, 4)], T3 + 3.7, 'adult', '#3d7e8c', fx=[noi(CB - .2, 'Chèn thêm cục này', 'say', 'bl', 1.8)]))
OBJS += [obj('building', XS + dx, 2.55, 0, w=.42, len=.4, color='#f5a623', sign='', style='plain', tOn=round(CB, 2), tOff=0) for dx in (-.68, .78)]
P3 = round(CB + 2.6, 2)
T4 = round(P3 + GAP3, 2)
Z = 46
CUES = [cue(0, 3.4, 3, Z), cue(T2, 3.4, 3, Z), cue(TR2 + 1.0, 3.4, 8, Z, 2.4), cue(PH + 2.0, 3.4, 15, Z, 5), cue(T3, 3.4, 2, Z)]
ZOOMS = [khung_nguy('z1', TR - .3, 2.0, 'r1b', 'CHƯA KÉO PHANH TAY', mag=1.5, px=24, py=77), khung_nguy('z2', TR2 - .4, 2.2, 'r2b', 'PHANH TAY NHẢ DẦN', mag=1.5, px=24, py=77),
         zoom('z3', CB - .3, 2.8, XS, 2.5, mag=2.6, caption='CHÈN BÁNH SAU', color='#2fd17a', px=24, py=77, size=36)]
POPS = [(P1, 'Quên phanh tay là xe tự lùi', 'Xe nặng hơn một tấn, đã trôi thì không ai giữ nổi.'), (P2, 'Chỉ phanh tay thì chưa chắc', 'Dây phanh mòn, xe chở nặng thì vẫn trôi.'), (P3, 'Phanh tay, đánh lái, chèn bánh', 'Lỡ có trôi thì bánh cũng tì vào lề.')]
LUAT = ('Đỗ xe trên dốc làm gì?', '• Theo luật, đỗ xe trên dốc phải chèn bánh.\n• Kéo phanh tay trước, về P hoặc cài số sau.\n• Đánh lái cho bánh trước hướng vào lề.', 'Luật TTATGTĐB 2024')
if __name__ == '__main__':
    ket('ĐỖ XE TRÊN DỐC: CẦN NHỮNG GÌ?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('tim', toc=False)); xong(.4)
    print('P', P1, P2, P3, 'TR', TR, TR2, 'PH', PH, 'CB', CB)
# Sinh nhà cây: bocay.json = [[7,-22,14,24]]
