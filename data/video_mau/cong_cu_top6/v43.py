"""Video 43 — Kẹt sau xe tải trên đèo (reel Lái Lụa 1644336497229991, 73K view).
Đường đèo 2 làn: đoạn thẳng đi lên -> khúc cua trái 90 độ bán kính 50 m quanh vách núi -> đoạn thẳng sang trái (tây).
Tim đường: đứt ở xa, liền từ trước cua tới hết đoạn sau cua 40 m (có biển cấm vượt), rồi đứt lại (biển hết cấm vượt).
TH1 vượt ngay trong khúc cua khuất tầm nhìn: gặp xe ngược chiều, hai xe đứng sững mặt đối mặt.
TH2 qua cua rồi mới vượt nhưng tim đường vẫn là vạch liền. TH3 bám theo tới đoạn vạch đứt, nhìn rõ phía trước, xi nhan, vượt."""
import math
from t20 import *

R = 50.0
S1, LC = 140.0, R * math.pi / 2                     # đoạn thẳng đầu, chiều dài cung
SB, SE = 110.0, S1 + LC + 40                         # tim liền từ SB tới SE
LANE = 1.75


def C(s, off=0.0):
    """Điểm trên đường cách đầu s mét, lệch off mét sang phải theo chiều đi lên (âm = làn ngược chiều)."""
    if s < S1:
        return off, 200 - s
    if s < S1 + LC:
        f = (s - S1) / R
        return -R + R * math.cos(f) + off * math.cos(f), 60 - R * math.sin(f) - off * math.sin(f)
    return -R - (s - S1 - LC), 10 - off


def ramp(x, y, length, r=0, **kw):
    d = dict(w=7.2, len=length, ang0=0, ang=0, edgeL='solid', edgeR='solid', edgeW=0.15, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
    d.update(kw)
    a = math.radians(r)
    return obj('ramp', round(x, 3), round(y + length / 2 * math.cos(a), 3) if r in (0, 180) else y, r, **d)


def tim(kieu, s0, s1):
    """Vạch tim từ s0 tới s1 (trong cùng một đoạn) bằng một dải mảnh."""
    k = dict(w=.02, edgeL=kieu, edgeR='none', edgeW=.16)
    if s1 <= S1:
        return ramp(-.01, 200 - s1, s1 - s0, **k)
    if s0 >= S1 + LC:
        x0, _ = C(s0); x1, _ = C(s1)
        return obj('ramp', round((x0 + x1) / 2, 2), 10 - .01, 90, **dict(k, len=s1 - s0, ang0=0, ang=0, shoulder=0, verge='none', gore=0, island=False, edgeWL=0))
    return ramp(-.01, 60, LC, r=180, ang0=0, ang=90, **k)


Y_W = -460
OBJS = [ramp(0, 60, S1 + 40), ramp(0, 60, LC, r=180, ang0=0, ang=90),
        obj('ramp', round((-R + Y_W) / 2, 2), 10, 90, **dict(w=7.2, len=round(-R - Y_W, 2), ang0=0, ang=0, edgeL='solid', edgeR='solid', edgeW=.15,
                                                             edgeWL=0, shoulder=0, verge='none', gore=0, island=False)),
        tim('dash', -40, SB), tim('solid', SB, S1), tim('solid', S1, S1 + LC), tim('solid', S1 + LC, SE), tim('dash', SE, S1 + LC + 420)]
sx, sy = C(SB - 8, 5.6)
OBJS += [sign('P.125', '', sx, sy, 2.8), sign('W.201:ab', 'a', *C(SB - 28, 5.6), 2.8)]
ex, ey = C(SE + 2, 5.6)
OBJS += [sign('DP.133', '', ex, ey, 2.8)]
for (x, y, w, l) in ((-30, 40, 16, 14), (-40, 26, 12, 10), (-22, 52, 10, 10), (-44, 46, 12, 12)):
    OBJS.append(obj('building', x, y, 0, w=w, len=l, color='#8a8478', sign='', style='plain'))
OBJS.append(obj('roadtext', -34, 40, 0, w=12, len=4, text='VÁCH NÚI', size=1.6, color='white'))
for k in range(40):
    a = k * 2.399
    r_ = 62 + (k * 37 % 30)
    x, y = -50 + r_ * math.cos(a), 60 - r_ * abs(math.sin(a))
    if y < 5 or (x > -6 and y > 60):
        continue
    OBJS.append(obj('tree', round(x, 1), round(y, 1), 0, size=round(.8 + (k % 4) * .15, 2)))
for k, y in enumerate(range(195, 60, -12)):
    OBJS += [obj('tree', -9 - (k % 2) * 2, y, 0, size=.9), obj('tree', 9 + (k % 2) * 2, y - 6, 0, size=.9)]
for k in range(160):                                  # rừng thưa hai bên đoạn thẳng phía tây
    x = -60 - (k * 53 % 400)
    y = (-8 - (k * 29 % 70)) if k % 2 else (26 + (k * 31 % 60))
    OBJS.append(obj('tree', x, y, 0, size=round(.8 + (k % 5) * .12, 2)))
for k, x in enumerate(range(-70, -460, -13)):
    OBJS += [obj('tree', x, 1 - (k % 2) * 2, 0, size=.9), obj('tree', x - 6, 19 + (k % 2) * 2, 0, size=.9)]


def duong(ds, v=None, buoc=8):
    """ds: danh sách (s, off, v, sig) mốc; nội suy off tuyến tính, lấy điểm mỗi `buoc` m."""
    out = []
    for (s0, o0, v0, g0), (s1, o1, v1, g1) in zip(ds, ds[1:]):
        n = max(1, int((s1 - s0) / buoc))
        for i in range(n):
            s = s0 + (s1 - s0) * i / n
            o = o0 + (o1 - o0) * i / n
            out.append(P(*C(s, o), v1 if i else v0, sig=g0))
    s, o, v_, g = ds[-1]
    out.append(P(*C(s, o), v_, sig=g))
    return out


TK = '#6b4f2a'
V = []


def tai(id, s0, t0):
    return veh(id, 'xe tải chở hàng lên đèo', 'truck', TK, t0, duong([(s0, LANE, 30, ''), (S1 + LC + 600, LANE, 30, '')]), keep=False)


def nguoc(id, s0, t0, v=45, **kw):
    """Xe ngược chiều đi xuống đèo (s giảm dần)."""
    pts = []
    s = s0
    while s > 0:
        pts.append(P(*C(s, -LANE), v)); s -= 8
    return veh(id, 'xe ngược chiều', 'car', COL[2], t0, pts, keep=False, **kw)


# ---------- TH1: vượt trong khúc cua ----------
V.append(tai('l1_tk', 112, 0))
V.append(nguoc('l1_ng', 222, 2.6, skid='on', skidFrom=0, skidTo=0, brakeAt=5.6, brakeTo=0,
               fx=[fx('horn', 5.9, 1.4), noi(6.2, 'Vượt trong cua à?!', 'angry', 'tl', 2.4)]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: vượt trong khúc cua', 'car', CHINH, 0,
             duong([(88, LANE, 30, ''), (118, LANE, 32, 'L'), (134, -LANE, 44, 'L'), (S1 + LC, -LANE, 48, '')]), main=True, keep=False,
             skid='on', skidFrom=0, skidTo=0, brakeAt=5.7, brakeTo=0,
             fx=[noi(.6, 'Xe tải bò chậm quá, vượt luôn!', 'say', 'tr'), fx('x', 7.4, 3.0)]))
P1 = 9.0
# ---------- TH2: qua cua rồi vượt, vẫn vạch liền ----------
T2 = P1 + GAP
V.append(tai('l2_tk', S1 + 30, T2))
V.append(veh('r2', 'TRƯỜNG HỢP 2: qua cua vượt luôn, vẫn vạch liền', 'car', CHINH, T2,
             duong([(S1 + 10, LANE, 30, ''), (S1 + LC - 6, LANE, 30, 'L'), (S1 + LC + 8, -LANE, 46, 'L'), (S1 + LC + 92, -LANE, 50, 'R'),
                    (S1 + LC + 110, LANE, 46, ''), (S1 + LC + 400, LANE, 42, '')]), main=True, keep=False,
             fx=[noi(T2 + 1.0, 'Qua cua rồi, thẳng rồi, vượt!', 'say', 'tr'), camphat(T2 + 5.6, 'ĐÃ GHI HÌNH: VƯỢT XE NƠI VẠCH LIỀN'), fx('x', T2 + 6.6, 3.0)]))
P2 = T2 + 8.4
# ---------- TH3: tới vạch đứt, nhìn rõ mới vượt ----------
T3 = P2 + GAP
V.append(tai('l3_tk', S1 + LC - 18, T3))
V.append(nguoc('l3_ng', S1 + LC + 150, T3))
V.append(veh('r3', 'TRƯỜNG HỢP 3: chờ tới vạch đứt mới vượt', 'car', CHINH, T3,
             duong([(S1 + LC - 36, LANE, 30, ''), (SE + 8, LANE, 30, 'L'), (SE + 24, -LANE, 46, 'L'), (SE + 104, -LANE, 50, 'R'), (SE + 122, LANE, 46, ''),
                    (S1 + LC + 400, LANE, 42, '')]), main=True, keep=False,
             fx=[noi(T3 + .8, 'Chưa thấy gì trong cua, chờ đã.', 'think', 'tr'), nhin(T3 + 6.4, 1.6, 'truoc', 'left'), fx('horn', T3 + 7.6, .5),
                 fx('v', T3 + 12.4, 3.0)]))
P3 = T3 + 14.0
T4 = P3 + GAP
ZM = 22
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [zoom('z1', .6, 2.4, sx, sy, mag=2.2, caption='BIỂN CẤM VƯỢT, VẠCH LIỀN', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z2', T2 + 4.6, 2.6, *C(S1 + LC + 20, 0), mag=2.0, caption='VẪN LÀ VẠCH LIỀN', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z3', T3 + 4.4, 2.6, ex, ey, mag=2.2, caption='HẾT CẤM VƯỢT, VẠCH ĐỨT', color='#2fd17a', px=27, py=30, size=32)]
POPS = [(P1, 'Vượt ngay trong khúc cua', 'Cua khuất sau vách núi, không thấy xe ngược chiều. Gặp nhau giữa cua là hết đường lùi.'),
        (P2, 'Qua cua rồi vượt, vẫn vạch liền', 'Đường đã thẳng nhưng tim đường vẫn là vạch liền, còn trong đoạn cấm vượt.'),
        (P3, 'Chờ tới vạch đứt, nhìn rõ mới vượt', 'Hết biển cấm vượt, tầm nhìn thông thoáng: xi nhan, báo hiệu, vượt gọn rồi về làn.')]
LUAT = ('Đèo dốc: vượt đúng chỗ',
        '• Không vượt ở đường cong, đầu dốc, nơi tầm nhìn hạn chế.\n• Không vượt nơi có vạch liền, biển cấm vượt P.125.\n• Vượt bên trái, có báo hiệu, khi phía trước thông thoáng.',
        'Luật TTATGTĐB 2024 (quy định vượt xe) · QCVN 41:2024 biển P.125, DP.133')
ket('KẸT SAU XE TẢI TRÊN ĐÈO: VƯỢT?', [], {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v43.json',
    env=None, sua=lambda S: S['map'].update({'groundColor': '#7fa86a', 'tiles': False}))
