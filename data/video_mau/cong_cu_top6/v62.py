"""Video 62 — Va quẹt nhẹ: xuống xe làm gì? Xe chính là ô tô, phố 2 làn mỗi chiều. Xe chính (x = 4,3) và ô tô kia (x = 6,45) vừa quẹt hông, không ai bị thương.
TH1 đứng cãi nhau giữa làn, không bật đèn, không đặt biển: xe sau tới nhanh, đâm đuôi xe chính (KHÔNG chạm người). TH2 bỏ đi luôn, xe kia đuổi theo, ép đầu, hai xe phanh gấp.
TH3 dừng, bật khẩn cấp, hỏi thăm, đặt biển cảnh báo phía sau, chụp ảnh, đứng vào lề, gọi công an; xe sau thấy biển từ xa, sang làn đi qua."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -190, 170, lanes=2, solid=0, lane='dash', center='double')]
A = 1.6
XC, XK = 4.35, 6.4                                     # xe chính, ô tô kia: hông sát nhau
YK = -.9
KIA = '#2f5fa8'
YB = 14.5                                              # biển cảnh báo của TH3
OBJS = [obj('S', 1.75, 48), obj('SR', 5.25, 48), obj('S', 1.75, -46), obj('SR', 5.25, -46), obj('S', -1.75, -44, 180), obj('SR', -5.25, -44, 180)]
V = []


def nen(n, t0, a=True, bo_a=(), den=150):
    ra = dong(n + '_e', t0, 'v', -1.75, 1, 36, -165, 60, 18, ('car', 'pickup', 'car'), xa=165) + dong(n + '_f', t0, 'v', -3.5, 1, 36, -165, 60, 12, lech=.06, xa=165) + dong(n + '_g', t0, 'v', -5.3, 1, 34, -165, 60, 17, ('car', 'moto'), lech=.1, xa=165)
    if a: ra += dong(n + '_a', t0, 'v', A, -1, 32, -150, den, 19, ('car', 'moto', 'car'), xa=165, bo_qua=bo_a)
    ra += [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.4, -20, 40, 4, '#6a1b9a'), (-9.3, 24, -40, 4.2, '#ef6c00'), (8.9, -14, -40, 4, '#c9a227')))]
    return ra


def dung_yen(id, ten, x, y, mau, t0, main=False, **kw):
    """Xe đứng tại chỗ vừa quẹt."""
    return veh(id, ten, 'car', mau, t0, [P(x, y, 0), P(x, y - .05, 2)], end='stop', v0=0, main=main, keep=False, stopLamp=False, **kw)


# ---------- TH1: đứng cãi giữa làn ----------
T1 = 0
CH = 4.7                                               # xe sau đâm đuôi
V += nen('l1', T1)
V.append(dung_yen('r1', 'TRƯỜNG HỢP 1: đứng cãi giữa làn, không cảnh báo', XC, 0, CHINH, T1, main=True, fx=[fx('x', CH + 1.4, 2.8)]))
V.append(dung_yen('l1_k', 'ô tô vừa quẹt', XK, YK, KIA, T1))
V += [bo('l1_n1', [(4.5, -4.6, 0), (4.55, -4.65, 2)], T1, 'adult', '#1b3a6b', end='stop', fx=[noi(.6, 1.9, 'Anh quẹt tôi trước!', 'angry', 'tl')]),
      bo('l1_n2', [(6.0, -4.9, 0), (5.95, -4.85, 2)], T1, 'adult', '#8c2f39', end='stop', fx=[noi(2.3, 1.9, 'Anh lấn sang tôi!', 'angry', 'tr')])]
V.append(veh('l1_s', 'xe phía sau tới nhanh, phanh không kịp', 'car', '#c9a227', T1, [P(XC + .1, 4.4 + quang_phanh(45, .55) + U(45) * (CH - .55), 45), P(XC + .1, -165, 45)], keep=False, **phanh(CH - .55), fx=[fx('horn', CH - .7, .6)]))
V += [toi_dung('l1_s2', 'car', 5.2, 15.0, CH + 2.6, 34, T1)]
P1 = round(CH + 2.4, 2)
# ---------- TH2: bỏ đi luôn ----------
T2 = round(P1 + 3.9, 2)
DI2 = T2 + 1.7                                         # xe chính bỏ đi
PH2 = T2 + 6.8                                         # hai xe phanh gấp
V += nen('l2', T2, a=False)
V.append(veh('r2', 'TRƯỜNG HỢP 2: quẹt xong bỏ đi luôn', 'car', CHINH, T2, [P(XC, 0, 0, go=DI2), P(XC, -2.6, 14), P(3.2, -8, 24), P(2.3, -20, 28), P(2.2, -34, 29), P(2.0, -60, 29), P(A, -185, 29)], v0=0, main=True, keep=False, **phanh(PH2 + .25),
             fx=[noi(T2 + .6, 1.8, 'Quẹt tí mà, đi luôn', 'think', 'tl'), fx('x', PH2 + 1.6, 2.8)]))
V.append(veh('l2_k', 'ô tô kia đuổi theo, ép đầu', 'car', KIA, T2, [P(XK, YK, 0, go=DI2 + .35), P(XK, YK - 3, 20), P(6.0, -10, 42), P(5.7, -20, 50), P(5.4, -33, 50), P(3.9, -41, 46), P(2.8, -47, 40), P(2.4, -58, 36), P(A, -185, 36)], v0=0, keep=False, **phanh(PH2),
             fx=[noi(DI2 + .3, 1.7, 'Đứng lại!', 'angry', 'tr'), fx('horn', DI2 + 2.6, 1.0)]))
V += [xe('l2_a1', 'car', A, -64, A, -185, 36, T2), xe('l2_a2', 'moto', 3.4, -78, 3.4, -185, 36, T2), toi_dung('l2_s', 'car', 5.0, 16, T2 + 3.0, 32, T2), xe('l2_a3', 'car', A, 44, A, -20, 30, T2, end='stop')]
P2 = round(PH2 + 2.4, 2)
# ---------- TH3: làm đủ bước ----------
T3 = round(P2 + 3.9, 2)
DAT = T3 + 6.0                                         # đặt biển xong
V += nen('l3', T3, den=24)
V.append(dung_yen('r3', 'TRƯỜNG HỢP 3: bật khẩn cấp, đặt biển, chụp ảnh, vào lề, gọi công an', XC, 0, CHINH, T3, main=True, fx=[fx('hazard', T3 + .5, 40), fx('v', DAT + 2.4, 2.8)]))
V.append(dung_yen('l3_k', 'ô tô vừa quẹt', XK, YK, KIA, T3, fx=[fx('hazard', T3 + .9, 40)]))
V += [bo('l3_n1', [(8.5, 1.5, 6.4), (8.5, 9, 6.4), (5.6, YB - .5, 6.4), (5.5, YB - .6, 0)], T3 + .2, 'adult', '#1b3a6b', hideAt=round(DAT + .9, 2), fx=[noi(T3 + .7, 1.8, 'Có ai đau không?', 'say', 'br')]),
      bo('l3_n1b', [(5.6, YB - .6, 5.5), (8.6, 10.5, 5.5), (8.7, 5, 5.5)], DAT + .9, 'adult', '#1b3a6b', end='stop', fx=[noi(DAT + 2.0, 2.2, '📞 Báo công an', 'say', 'br')]),
      bo('l3_n2', [(6.2, -6.2, 0, round(T3 + 5.4, 2)), (8.6, -5.0, 5), (8.7, 2.4, 5)], T3, 'adult', '#8c2f39', end='stop', fx=[noi(T3 + 2.9, 2.0, '📷 Chụp lại đã', 'say', 'tr')])]
OBJS += [sign('W.233', '', 60, 120, 1.5)]
bien = sign('W.233', '', 5.2, YB, 1.7); bien['tOn'] = round(DAT, 2); OBJS.append(bien)
for i, (tp, y0) in enumerate((('car', 62), ('moto', 74), ('car', 87), ('car', 104), ('moto', 118))):      # xe sau thấy biển từ xa, xi nhan sang làn trái
    V.append(veh(f'l3_q{i}', 'xe sau thấy biển, sang làn đi qua', tp, (MCOL if tp == 'moto' else COL)[i + 1], T3, [P(5.2, y0 + 24, 34), P(5.2, 44, 34, sig='L'), P(5.0, 38, 32, sig='L'), P(A + .1, 24, 28, sig='L'), P(A, 14, 26), P(A, -8, 28), P(A, -185, 34)], keep=False, style='helmet' if tp == 'moto' else None))
P3 = round(DAT + 3.0, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Vụ sau thường nặng hơn vụ trước', 'Người đứng giữa làn không có gì che chắn.'),
           ('Bỏ đi: lỗi nhỏ thành lỗi lớn', 'Đúng hay sai cũng phải dừng lại.'),
           ('Đèn, biển, ảnh, rồi mới nói', 'Người đứng vào lề, đừng đứng giữa hai xe.'),
           ('Va quẹt nhẹ: làm gì trước?', ['Theo luật, dừng ngay và cảnh báo nguy hiểm.', 'Giữ nguyên hiện trường, giúp người bị nạn.', 'Báo công an và ở lại tới khi công an đến.']), 'Điều 80')
Z = 37
CUES = [cue(0, 3, 3, Z), cue(T2, 3, -2, Z), cue(DI2 + 1.0, 2.5, -40, Z, 4.2), cue(T3, 3, -1, Z)]
ZOOMS = [khung_nguy('z1', CH - 2.0, 1.9, 'l1_s', 'KHÔNG AI CẢNH BÁO', mag=1.5, px=23, py=80),
         khung_nguy('z2', T2 + .3, 1.4, 'point', 'QUẸT NHẸ HÔNG XE', x=5.4, y=-.4, mag=1.9, px=23, py=76),
         zoom('z3', DAT + .1, 2.0, 5.2, YB, mag=1.7, caption='BIỂN BÁO PHÍA SAU', color='#2fd17a', px=23, py=80, size=36)]
if __name__ == '__main__':
    luu('VA QUẸT NHẸ: XUỐNG XE LÀM GÌ?', 'dem', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .42; save(S, 'canh.json')
    print('P', P1, P2, P3, 'PH2', PH2, 'DAT', DAT)
# Sinh nhà cây: bocay.json = [[7,-20,12,40]]
