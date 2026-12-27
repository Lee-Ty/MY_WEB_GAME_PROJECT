"""Video 40 — Xe tải bò làn trái, bên phải có xe máy (reel Lái Lụa 2151729228802073, 89K view).
Quốc lộ 2 làn mỗi chiều, tim đường vạch liền kép. Xe tải 45 km/h chiếm làn trái, xe máy 35 km/h đi làn phải. Phía trước bên phải có cây xăng.
TH1 vượt bên phải, lách giữa xe tải và xe máy. TH2 đè vạch liền kép, lấn sang chiều ngược lại để vượt bên trái.
TH3 nháy đèn xin vượt; xe máy rẽ vào cây xăng, xe tải xi nhan nhường sang phải; xe chính vượt bên trái trong làn của mình."""
from t20 import *

L1, L2 = 1.75, 5.25
Y0, Y1 = -900, 200
YX = -70                      # cổng cây xăng


def ramp(x, y, length, **kw):
    d = dict(w=14.4, len=length, ang0=0, ang=0, edgeL='solid', edgeR='solid', edgeW=0.15, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
    d.update(kw)
    return obj('ramp', x, y + length / 2, 0, **d)


OBJS = [ramp(0, Y0, Y1 - Y0, shoulder=.8), ramp(-.17, Y0, Y1 - Y0, w=.02, edgeL='solid', edgeR='none', edgeW=.14),
        ramp(.17, Y0, Y1 - Y0, w=.02, edgeL='solid', edgeR='none', edgeW=.14),
        ramp(3.5, Y0, Y1 - Y0, w=.02, edgeL='dash', edgeR='none', edgeW=.14), ramp(-3.5, Y0, Y1 - Y0, w=.02, edgeL='dash', edgeR='none', edgeW=.14),
        obj('driveway', 10.6, YX, 0, w=7, len=7, label='CÂY XĂNG', arrow='in'),
        obj('building', 20, YX - 2, 0, w=12, len=14, color='#2e7d5b', sign='CÂY XĂNG', style='plain')]
for k in range(220):
    y = Y1 - (k * 41 % (Y1 - Y0))
    sd = 1 if k % 2 else -1
    if sd > 0 and YX - 14 < y < YX + 10:
        continue
    OBJS.append(obj('tree', sd * (10 + (k * 7 % 22)), y, 0, size=round(.8 + (k % 5) * .12, 2)))
TK = '#6b4f2a'
V = []


def nguoc(n, t0, y0=-300, v=50, **kw):
    return veh(f'{n}_ng', 'xe ngược chiều', 'car', COL[0], t0, [P(-L1, y0, v), P(-L1, Y1, v)], keep=False, **kw)


def may(id, t0, y0, vao=False):
    pts = [P(6.2, y0, 35), P(6.2, YX + 12, 32, sig='R' if vao else ''), P(8.6, YX + 2, 20, sig='R'), P(13, YX - 2, 14), P(18, YX - 3, 10)] if vao \
        else [P(6.2, y0, 35), P(6.2, Y0, 35)]
    return veh(id, 'xe máy làn phải', 'moto', MCOL[4], t0, pts, keep=False, style='helmet')


# ---------- TH1: vượt bên phải ----------
V += [xe('l1_tk', 'xe tải bò làn trái', 'truck', L1, 0, L1, Y0, 45, 0, mau=TK), may('l1_m', 0, -18), nguoc('l1', .5, -260)]
V[-2]['fx'] = [fx('horn', 4.4, .8), noi(4.6, 'Ơ, lách phải sát vậy!', 'angry', 'br', 2.4)]
V.append(veh('r1', 'TRƯỜNG HỢP 1: vượt bên phải', 'car', CHINH, 0,
             [P(L1, 17, 45), P(L1, 6, 45, sig='R'), P(4.2, -12, 56), P(4.25, -96, 60, sig='L'), P(L1, -122, 56), P(L1, Y0, 52)], main=True, keep=False,
             fx=[noi(.8, 'Xe tải chiếm làn trái, lách phải thôi!', 'say', 'tl'), fx('x', 6.2, 3.0)]))
P1 = 7.8
# ---------- TH2: đè vạch liền kép, vượt bên trái ----------
T2 = P1 + GAP
V += [xe('l2_tk', 'xe tải bò làn trái', 'truck', L1, 0, L1, Y0, 45, T2, mau=TK), may('l2_m', T2, -18)]
V.append(nguoc('l2', T2 + .3, -250, 50, skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 4.6, brakeTo=T2 + 6.6,
               fx=[fx('flash', T2 + 4.2, 1.6, mode='high', bright=1), fx('horn', T2 + 4.4, 1.2), noi(T2 + 4.8, 'Lấn sang làn tôi à?!', 'angry', 'tl', 2.4)]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: đè vạch liền kép, lấn làn ngược chiều', 'car', CHINH, T2,
             [P(L1, 17, 45), P(L1, 6, 45, sig='L'), P(-L1, -12, 58), P(-L1, -84, 62, sig='R'), P(L1, -110, 58), P(L1, Y0, 52)], main=True, keep=False,
             fx=[camphat(T2 + 2.4, 'ĐÃ GHI HÌNH: ĐÈ VẠCH LIỀN, LẤN LÀN'), fx('x', T2 + 5.6, 3.0)]))
P2 = T2 + 7.2
# ---------- TH3: xin vượt, xe tải nhường, vượt bên trái ----------
T3 = P2 + GAP
V += [veh('l3_tk', 'xe tải nhường sang phải', 'truck', TK, T3, [P(L1, 0, 45), P(L1, YX - 4, 45, sig='R'), P(L2, YX - 26, 42), P(L2, Y0, 42)], keep=False),
      may('l3_m', T3, -26, vao=True), nguoc('l3', T3 + .4, -320)]
V.append(veh('r3', 'TRƯỜNG HỢP 3: xin vượt, chờ xe tải nhường', 'car', CHINH, T3,
             [P(L1, 17, 45), P(L1, YX + 4, 45), P(L1, YX - 30, 58, sig='L'), P(L1, Y0, 60)], main=True, keep=False,
             fx=[fx('flash', T3 + 1.2, 1.4, mode='high', bright=1), noi(T3 + 1.4, 'Nháy đèn xin vượt.', 'say', 'tl'), fx('v', T3 + 9.4, 3.0)]))
P3 = T3 + 11.0
T4 = P3 + GAP
ZM = 28
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [khung_nguy('z1', 3.4, 2.4, 'l1_m', 'XE MÁY NGAY BÊN PHẢI', px=27, py=30),
         zoom('z2', T2 + 1.4, 2.4, 0, -6, mag=2.2, caption='VẠCH LIỀN KÉP: KHÔNG ĐƯỢC ĐÈ', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z3', T3 + 5.4, 2.6, 0, 0, mag=1.6, caption='XE TẢI NHƯỜNG, VƯỢT BÊN TRÁI', color='#2fd17a', px=27, py=30, size=32, target='l3_tk')]
POPS = [(P1, 'Vượt bên phải, lách sát xe máy', 'Xe tải và xe máy không ngờ có xe chen lên bên phải. Chỉ cần ai đó lệch nhẹ là va chạm.'),
        (P2, 'Đè vạch liền kép để vượt trái', 'Vạch liền kép giữa đường không được đè. Lấn sang chiều ngược lại là đối đầu.'),
        (P3, 'Xin vượt, chờ xe tải nhường', 'Nháy đèn, chờ xe tải xi nhan sang phải. Vượt bên trái trong làn của mình.')]
LUAT = ('Vượt xe: bên trái, khi được nhường',
        '• Vượt bên trái; chỉ vượt bên phải khi xe trước báo hoặc đang rẽ trái.\n• Không đè vạch liền, không lấn làn ngược chiều.\n• Xe chậm phải đi làn bên phải, nhường khi có xe xin vượt.',
        'Luật TTATGTĐB 2024 (quy định vượt xe, sử dụng làn đường) · Điều 13, 14')
ket('XE TẢI BÒ LÀN TRÁI: VƯỢT SAO?', [], {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v40.json',
    sua=lambda S: S['map'].update({'groundColor': '#8dbb7f', 'tiles': False}))
