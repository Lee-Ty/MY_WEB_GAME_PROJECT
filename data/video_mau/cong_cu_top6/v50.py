"""Video 50 — Từ hẻm ra đường lớn: ai nhường ai? XE CHÍNH LÀ XE MÁY, hẻm ở bên phải đường.
TH1 phóng thẳng ra, ô tô trên đường lớn phanh gấp. TH2 chỉ nhìn một bên rồi băng qua vạch liền kép: xe chiều kia phanh gấp.
TH3 dừng ở miệng hẻm, nhìn hai bên, chờ trống, rẽ phải theo chiều xe chạy."""
from chung_xe_may import *

ROADS = [road('v1', 'v', 0, -130, 140, lanes=2, solid=0, lane='dash', center='double')]
YH = -.9                                              # làn đi ra của hẻm (bên phải khi đi sang trái)
OBJS = [obj('ramp', 23.4, 0, 90, w=4.4, len=32, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='side', vergeW=1.1, vergeSide='both', gore=0, island=False),
        sign('W.208', '', 11.6, -4.6, 3.0), obj('S', 1.75, 30), obj('S', 5.25, 30), obj('S', -1.75, -30, 180), obj('S', -5.25, -30, 180)]
V = []


def nen(n, t0, ngoai, xuong_=()):
    """Dòng xe đường lớn. ngoai: quãng y lúc t0 để trống ở nửa phải làn đi lên; xuong_: quãng để trống ở làn trong chiều đi xuống."""
    V = dong(n + '_a', t0, 'v', 1.6, -1, 32, -30, 112, 13, ('car', 'car', 'pickup')) + dong(n + '_b', t0, 'v', 3.4, -1, 33, -30, 112, 8, lech=.06, bo_qua=ngoai) + \
        dong(n + '_c', t0, 'v', 5.0, -1, 32, -30, 112, 7, lech=.12, bo_qua=ngoai) + dong(n + '_d', t0, 'v', 6.3, -1, 32, -30, 112, 9, lech=.08, bo_qua=ngoai)
    V += dong(n + '_e', t0, 'v', -1.6, 1, 32, -112, 32, 13, ('car', 'pickup', 'car'), bo_qua=xuong_) + dong(n + '_f', t0, 'v', -3.4, 1, 33, -112, 32, 7.6, lech=.06, bo_qua=xuong_) + \
        dong(n + '_g', t0, 'v', -5.0, 1, 32, -112, 32, 7.2, lech=.12) + dong(n + '_h', t0, 'v', -6.3, 1, 32, -112, 32, 9, lech=.08)
    V += [dung(f'{n}_k1', 'moto', 14.5, 2.75, 'right', t0, ten='xe máy dựng sát tường'), xe(f'{n}_k2', 'moto', 11, 1.0, 38, 1.0, 14, t0, ten='xe máy vào hẻm')]
    return V


# ---------- TH1 ----------
T1 = 0
TR = 3.7                                              # xe chính ra tới mép đường
U = 32 / 3.6
V += nen('l1', T1, [(12, 200)])
V.append(veh('r1', 'TRƯỜNG HỢP 1: phóng thẳng từ hẻm ra', 'moto', CHINH, T1, [P(8.6 + 27 / 3.6 * TR, YH, 27), P(9.4, YH, 26, sig='R'), P(6.6, -1.7, 22, sig='R'), P(5.3, -4.6, 21, sig='R'), P(5.0, -9, 24), P(5.0, -125, 32)],
             main=True, keep=False, style='helmet', fx=[fx('x', TR + 2.3, 2.8)]))
TPH = TR - .15; YD = 5.0                              # ô tô phanh; tâm ô tô lúc đứng
V.append(veh('l1_o', 'ô tô trên đường lớn phanh gấp', 'car', '#8c2f39', T1, [P(5.1, YD + quang_phanh(32) + U * TPH, 32), P(5.1, -125, 30)], keep=False, **phanh(TPH, TPH + 3.6),
             fx=[fx('horn', TPH + .3, 1.0), noi(TPH + .9, 2.0, 'Ra không nhìn hả?!', 'angry', 'bl')]))
V.append(veh('l1_o2', 'xe máy sau ô tô phanh theo', 'moto', MCOL[4], T1, [P(5.3, YD + 6.4 + quang_phanh(32) + U * (TPH + .4), 32), P(5.3, -125, 30)], keep=False, style='helmet', **phanh(TPH + .4, TPH + 4.1)))
P1 = round(TR + 3.2, 2)
# ---------- TH2 ----------
T2 = round(P1 + 3.9, 2)
DI2 = T2 + 2.9
TQ = DI2 + 2.0                                        # lúc xe chính tới tim đường
V += nen('l2', T2, [(6, 68)], [(-200, -17)])
V[:] = [v for v in V if not (v['id'].startswith('l2_a') and 6 < v['pts'][0]['y'] < 68)]
V.append(veh('r2', 'TRƯỜNG HỢP 2: chỉ nhìn một bên, băng qua đường', 'moto', CHINH, T2, [P(17, YH, 16), P(8.9, YH, 13, go=DI2), P(4, -.7, 17, sig='L'), P(0, .3, 19, sig='L'), P(-1.7, 3.6, 18, sig='L'), P(-1.8, 9, 22), P(-1.8, 125, 32)],
             main=True, keep=False, style='helmet', fx=[nhin(T2 + 1.9, 1.3, 'truoc', 'left'), fx('x', TQ + 1.5, 2.8)]))
TPH2 = TQ - .35; YD2 = -4.6
V.append(veh('l2_o', 'ô tô chiều kia phanh gấp', 'car', '#e4e7ec', T2, [P(-1.65, YD2 - quang_phanh(32) - U * (TPH2 - T2), 32), P(-1.65, 125, 30)], keep=False, **phanh(TPH2, TPH2 + 3.4),
             fx=[fx('horn', TPH2 + .3, 1.0), noi(TPH2 + .9, 2.0, 'Vạch liền kép mà!', 'angry', 'tl')]))
V.append(veh('l2_o2', 'xe máy sau ô tô phanh theo', 'moto', MCOL[1], T2, [P(-1.9, YD2 - 6.6 - quang_phanh(32) - U * (TPH2 + .4 - T2), 32), P(-1.9, 125, 30)], keep=False, style='helmet', **phanh(TPH2 + .4, TPH2 + 3.9)))
P2 = round(TQ + 2.2, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.9, 2)
DI3 = T3 + 5.0
s0 = U * (DI3 - T3)
V += nen('l3', T3, [(s0 - 2, s0 + 40)])
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng, nhìn hai bên, chờ trống rồi rẽ phải', 'moto', CHINH, T3, [P(18, YH, 15), P(9.0, YH, 12, sig='R', go=DI3), P(7.0, -1.9, 12, sig='R'), P(6.2, -5, 16, sig='R'), P(6.1, -10, 22, sig='R'), P(6.1, -125, 32)],
             main=True, keep=False, style='helmet', fx=[nhin(T3 + 2.6, 1.9, 'truoc', 'both'), fx('v', DI3 + 1.6, 3.0)]))
P3 = round(DI3 + 2.3, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Phóng thẳng từ hẻm ra', 'Tường nhà che khuất đường lớn. Xe đang chạy thấy bạn thì đã quá gần.'),
           ('Nhìn một bên rồi băng qua', 'Còn xe từ chiều kia. Băng qua vạch vàng liền kép cũng là sai luật.'),
           ('Dừng, nhìn hai bên, rẽ phải', 'Chờ đường trống rồi đi theo chiều xe chạy. Muốn qua bên kia thì tìm chỗ được quay đầu.'),
           ('Từ hẻm ra đường lớn', ['Theo luật, xe từ đường nhánh phải nhường.', 'Nhường xe trên đường chính từ mọi hướng.', 'Tới miệng hẻm: dừng hẳn, nhìn trái, phải, trái.']), 'Điều 22')
Z = 40
CUES = [cue(0, 9.5, 5, Z), cue(3.1, 5, 1, Z, trans=1.3), cue(T2, 6.5, 2, Z), cue(round(DI2 + .3, 2), 1.5, 1, Z, trans=1.6), cue(T3, 6.5, 3, Z), cue(round(DI3 + .4, 2), 5, -2, Z, trans=1.8)]
ZOOMS = [khung_nguy('z1', 1.1, 2.1, 'l1_o', 'XE TỚI, TƯỜNG CHE KHUẤT', mag=1.5, px=24, py=30), zoom('z3', T3 + .9, 1.9, 11.6, -4.6, mag=2.4, caption='GIAO VỚI ĐƯỜNG ƯU TIÊN', color='#2fd17a', px=24, py=27, size=34)]
luu('RA KHỎI HẺM: AI NHƯỜNG AI?', 'tim', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [] (bỏ cây che xe, mỗi ô x0, y0, x1, y1)
