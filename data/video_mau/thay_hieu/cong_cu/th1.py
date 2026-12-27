"""Thầy Hiếu, bài riêng số 1 — Điện thoại: 3 giây đi bao xa? Xe chính là ô tô.
TH1 cầm máy đọc tin nhắn ở 50 km/h: thước 'domet' chạy theo xe từ chỗ bắt đầu cúi xuống, 0 → 42 m; xe trước đã phanh nhường người đi bộ, xe chính đâm đuôi.
TH2 kẹt xe, vừa nhích vừa trả lời tin nhắn: xe trước dừng, xe chính nhích tiếp, chạm đuôi.
TH3 có cuộc gọi: xi nhan, tấp vào chỗ có biển nơi đỗ xe, dừng hẳn rồi mới nghe; xong thì nhìn gương, ra lại làn.
Thước: mốc đo là đuôi xe 'l1_moc' đỗ sát lề bên kia, quay mặt xuống; need=999 để thước luôn đỏ."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo

t20.DP = 3.5
GAP3 = 3.75
ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='double')]
U = lambda v: v / 3.6
XT, XN = 1.75, 5.1                                     # làn trong, làn ngoài
Yf = -30.0                                             # xe trước đứng ở đây (tâm)
YC = Yf - 6.6                                          # vạch đi bộ
YP = -84.0                                             # chỗ tấp vào ở TH3
OBJS = [obj('crosswalk', 0, YC, 90, w=3.6, len=14.2), sign('W.224', '', 9.4, YC + 6, 2.8), sign('W.224', '', -9.4, YC - 6, 2.8), sign('I.408', '', 9.2, YP - 1, 3.0),
        obj('S', 1.75, 34), obj('S', 5.25, 34), obj('S', -1.75, -62, 180), obj('S', -5.25, -62, 180), obj('S', 1.75, -62), obj('S', 5.25, -62)]
V = []


def toi(id, tp, x, chieu, yd, td, v, t0, ten='xe dừng nhường người đi bộ', i=0, **kw):
    """Xe chạy v km/h rồi giảm tốc êm, đứng ở y = yd lúc td. chieu -1 đi lên, 1 đi xuống."""
    m = U(v); y0 = yd - chieu * m * (td - t0 - m / 8)
    return veh(id, ten, tp, (MCOL if tp == 'moto' else COL)[i % 8], t0, [P(x, round(y0, 2), v), P(x, yd, v)], end='stop', keep=False, style='helmet' if tp == 'moto' else None, **kw)


# ---------- TH1: 3 giây không nhìn đường ----------
T1 = 0
TG = 2.3                                               # cúi xuống đọc
CHAM = TG + 3.02                                       # đâm đuôi: xe đã đi 42 m
YG = Yf + 4.4 + U(50) * 3.02                           # xe chính ở đây lúc cúi xuống
TB = TG + .9                                           # xe trước phanh
V.append(veh('r1', 'TRƯỜNG HỢP 1: cầm máy đọc tin nhắn', 'car', CHINH, T1, [P(XT, YG + U(50) * TG, 50), P(XT, -168, 50)], main=True, keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(CHAM - .12, 2), brakeTo=0,
             fx=[noi(TG - .5, '📱 Ai nhắn gì đây…', 'think', 'br', 2.0), fx('domet', TG, 9.5, to='l1_moc', need=999, cap='KHÔNG NHÌN ĐƯỜNG', off=-9.9), fx('x', CHAM + 1.0, 2.8)]))
V.append(veh('l1_t', 'xe trước phanh nhường người đi bộ', 'car', '#2f5fa8', T1, [P(XT, Yf + quang_phanh(50) + U(50) * TB, 50), P(XT, -168, 50)], keep=False, skid='off', brakeAt=TB, brakeTo=0))
V.append(veh('l1_moc', 'ô tô đỗ sát lề bên kia (mốc của thước)', 'car', '#9aa3ad', T1, [P(-6.35, YG + 2.2, 0), P(-6.35, YG + 2.25, 2)], end='stop', v0=0, keep=False, stopLamp=False))
V += [bo('l1_p1', [(9.0, YC, 4.8), (-10, YC, 4.8)], TB - .6, 'nonla', '#7d5a3c'), bo('l1_p2', [(10.2, YC + .7, 4.8), (-10, YC + .6, 4.8)], TB - .6, 'child', '#d7574b')]
V += [toi('l1_a1', 'moto', 4.3, -1, YC + 4.0, TB + 1.6, 40, T1, i=1), toi('l1_a2', 'car', XN + .1, -1, YC + 9.6, TB + 2.3, 40, T1, i=5), toi('l1_a3', 'moto', 3.5, -1, YC + 6.6, TB + 2.4, 38, T1, i=3), toi('l1_a4', 'moto', 6.5, -1, YC + 4.4, TB + 1.9, 38, T1, i=6),
      toi('l1_a5', 'car', XN, -1, YC + 16.4, TB + 3.6, 38, T1, i=2)]
V += [toi('l1_b1', 'car', -XT, 1, YC - 5.0, TB + 3.0, 40, T1, i=0), toi('l1_b2', 'moto', -3.6, 1, YC - 4.0, TB + 2.8, 40, T1, i=2), toi('l1_b3', 'car', -XN, 1, YC - 5.2, TB + 3.4, 40, T1, i=4), toi('l1_b4', 'car', -XT, 1, YC - 11.5, TB + 4.0, 40, T1, i=6), toi('l1_b5', 'moto', -6.5, 1, YC - 4.2, TB + 3.3, 38, T1, i=5)]
for n, x, b, l in (('e', -XT, 15, ('car', 'pickup', 'car')), ('f', -3.5, 9, ('moto',)), ('g', -4.55, 8, ('moto',))):
    V += dong(f'l1_{n}', T1, 'v', x, 1, 42, YC + 6, 70, b, l, lech=.05, xa=165)
V += dong('l1_u', T1, 'v', 4.6, -1, 45, -120, YC - 4, 12, ('moto', 'moto', 'car'), lech=.05, xa=165) + dong('l1_w', T1, 'v', XT, -1, 48, -120, YC - 12, 17, ('car', 'pickup'), xa=165)
P1 = round(CHAM + 2.0, 2)
# ---------- TH2: nhích trong kẹt xe ----------
T2 = round(P1 + GAP3, 2)
Y2 = 14.0; VN = 7                                       # chỗ xe chính lúc T2; tốc độ nhích
DUNG2 = T2 + 3.0                                       # cả hàng dừng
V.append(veh('r2', 'TRƯỜNG HỢP 2: vừa nhích vừa trả lời tin nhắn', 'car', CHINH, T2, [P(XT, Y2, VN), P(XT, Y2 - 150, VN)], main=True, keep=False, v0=VN,
             fx=[noi(T2 + 1.0, '📱 Nhích chút thôi mà', 'think', 'bl', 2.4), fx('x', T2 + 6.2, 2.8)]))
di = U(VN) * (DUNG2 - T2)


def nhich(id, tp, x, y, i, tre=0.0, ten='xe kẹt trong hàng'):
    """Xe trong hàng kẹt: nhích VN km/h rồi đứng lại lúc DUNG2 + tre."""
    t = DUNG2 + tre; q = U(VN) * (t - T2)
    return veh(id, ten, tp, (MCOL if tp == 'moto' else COL)[i % 8], T2, [P(x, y, VN), P(x, y - 150, VN)], keep=False, v0=VN, brakeAt=round(t, 2), brakeTo=0, style='helmet' if tp == 'moto' else None)


DAI = {'car': 4.4, 'pickup': 5.2, 'bus': 9, 'truck': 7}
HO2 = 2.9                                              # hở trước mũi xe chính lúc đầu
y = Y2 - 2.2 - HO2
for k, tp in enumerate(('car', 'pickup', 'car', 'bus', 'car', 'car', 'truck')):
    V.append(nhich('l2_t' if k == 0 else f'l2_t{k}', tp, XT, y - DAI[tp] / 2, k + 2, tre=-.0 - .12 * k)); y -= DAI[tp] + 2.4
y = Y2 + 2.2 + 3.4
for k, tp in enumerate(('car', 'truck', 'car', 'pickup')):
    V.append(nhich(f'l2_s{k}', tp, XT, y + DAI[tp] / 2, k + 5, tre=.2 + .35 * k)); y += DAI[tp] + 3.2
y = Y2 + 22
for k, tp in enumerate(('car', 'truck', 'car', 'car', 'pickup', 'car', 'bus', 'car', 'car')):
    V.append(nhich(f'l2_n{k}', tp, XN + .15, y - DAI[tp] / 2, k + 1, tre=.5 - .1 * k)); y -= DAI[tp] + 2.6
for k in range(16):
    V.append(nhich(f'l2_m{k}', 'moto', 3.45, Y2 + 24 - k * 3.4, k, tre=.4))
for n, x, b, l in (('e', -XT, 14, ('car', 'pickup', 'car')), ('f', -3.5, 8, ('moto',)), ('g', -5.25, 13, ('car', 'pickup')), ('h', -6.75, 13, ('moto',))):
    V += dong(f'l2_{n}', T2, 'v', x, 1, 34, -110, 60, b, l, lech=.05, xa=165)
P2 = round(T2 + 7.2, 2)
# ---------- TH3: tấp vào, dừng hẳn, rồi nghe ----------
T3 = round(P2 + GAP3, 2)
Y3 = YP + 50.0
XI = T3 + 1.7                                          # bật xi nhan phải
RA = T3 + 9.6                                          # nghe xong, ra lại làn
V.append(veh('r3', 'TRƯỜNG HỢP 3: tấp vào chỗ được đỗ rồi mới nghe', 'car', CHINH, T3,
             [P(XN, Y3, 40), P(XN, Y3 - U(40) * 1.7, 38, sig='R'), P(XN + .2, YP + 14, 26, sig='R'), P(6.35, YP + 6, 16, sig='R'), P(6.35, YP, 10, sig='R', go=round(RA - 1.6, 2)), P(6.35, YP - .02, 1, sig='L', go=RA), P(5.9, YP - 6, 14, sig='L'), P(XN, YP - 13, 24, sig='L'), P(XN, YP - 22, 34), P(XN, -168, 40)],
             main=True, keep=False, fx=[noi(T3 + .8, '📞 Có cuộc gọi', 'say', 'bl', 1.8), noi(T3 + 6.6, 'Alo, mình nghe đây', 'say', 'bl', 2.2), fx('v', T3 + 6.4, 2.8), nhin(RA - 1.4, 1.3, 'guong', 'left')]))
V += dong('l3_a', T3, 'v', XT, -1, 42, -160, 70, 14, ('car', 'pickup', 'car'), xa=168) + dong('l3_b', T3, 'v', 3.45, -1, 42, -160, 70, 9, lech=.05, xa=168)
V += dong('l3_c', T3, 'v', 4.45, -1, 40, -160, 90, 8, ('moto',), lech=.05, xa=168, bo_qua=[(Y3 - 9, Y3 + 46), (YP + U(40) * (RA - T3) - 12, YP + U(40) * (RA - T3) + 32)])
for n, x, b, l in (('e', -XT, 14, ('car', 'pickup', 'car')), ('f', -3.5, 8, ('moto',)), ('g', -5.25, 13, ('car', 'pickup')), ('h', -6.75, 13, ('moto',))):
    V += dong(f'l3_{n}', T3, 'v', x, 1, 38, -168, 10, b, l, lech=.05, xa=168)
P3 = round(T3 + 7.6, 2)
T4 = round(P3 + GAP3, 2)
CUES = [cue(0, 0, -2, 25), cue(CHAM + .5, 0, -31, 29, 1.3), cue(T2, 0, 8, 34), cue(T2 + 3.2, 0, 3.5, 38, 1.4), cue(T3, 0, YP + 34, 32), cue(T3 + 1.2, 0, YP - 1, 34, 3.4), cue(T4, 0, YP - 30, 32, 1.5)]
ZOOMS = [khung_nguy('z1', TB + .15, 1.7, 'l1_t', 'XE TRƯỚC ĐÃ PHANH', mag=1.5, px=77, py=25),
         khung_nguy('z2', T2 + 3.3, 2.6, 'l2_t', 'XE TRƯỚC DỪNG RỒI', mag=1.5, px=77, py=26),
         zoom('z3', T3 + 4.6, 1.9, 9.2, YP - 1, mag=1.5, caption='CHỖ ĐƯỢC ĐỖ XE', color='#2fd17a', px=25, py=27, size=36)]
POPS = [(P1, '42 mét không ai lái', 'Ngẩng lên mới đạp phanh thì đã hết đường.'),
        (P2, 'Xe còn lăn bánh là còn đang lái', 'Kẹt xe thì càng phải nhìn đèn phanh xe trước.'),
        (P3, 'Dừng hẳn rồi nghe', 'Chỉ đường thì cài xong trước khi lăn bánh.')]
LUAT = ('Dùng điện thoại khi lái xe?', '• Theo luật, xe đang chạy thì không cầm tay và dùng điện thoại.\n• Cài chỉ đường, bật nhạc xong mới lăn bánh.\n• Có việc gấp thì tấp vào chỗ được phép dừng.', 'Luật TTATGTĐB 2024 · Điều 9')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'tim'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'r2')


ket('ĐIỆN THOẠI: 3 GIÂY ĐI BAO XA?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua)
print('P', P1, P2, P3, 'YG', YG)
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [[7,-94,12,-74],[7,-36,12,-24],[-12,-50,-7,-36]] (bỏ cây che biển)
