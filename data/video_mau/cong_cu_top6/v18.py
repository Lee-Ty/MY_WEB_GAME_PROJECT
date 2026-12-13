# Video 18 — Lỡ đi quá lối ra trên cao tốc
# TH1 phanh gấp rồi lùi về lối ra, xe tải 80 km/h phía sau phanh không kịp, đâm vào đuôi.
# TH2 tấp lề, quay đầu chạy ngược chiều về lối ra, đâm đối đầu. TH3 chạy tiếp, ra ở lối ra sau.
# Đường như video 13 (2 làn mỗi chiều). Lối ra dựng bằng các vật 'ramp': đoạn vát -> làn giảm tốc (vạch dày đứt -> liền)
#   -> mũi xương cá -> nhánh ra cong phải 30 độ. Hai lối ra giống nhau: mũi A ở y=0, mũi B ở y=NB.
# TH3: "nhảy" 480 m không thấy vết cắt: mỗi xe có một bản chạy song song lệch đúng 480 m (ruộng, đèn lặp theo chu kỳ 480 m),
#   camera đổi từ bản trước sang bản sau ở T3+TJ. Nhờ vậy không cần chuyển cảnh đen và thanh TH 3 không bị ngắt.
import base64, io
from PIL import Image, ImageDraw, ImageFont
from gen_common import *

UP = -math.pi / 2
M = 2.0
L1, L2 = M + 1.75, M + 5.25
XE = M + 7.0                    # vạch mép phải cao tốc
W = 3.5
LA = XE + W / 2                 # tâm làn giảm tốc
SOLID, DASH, TAPER = 25, 80, 30
RL, RANG, RL2 = 90, 30, 110     # nhánh ra: 90 m cong 0->30 độ, rồi 110 m thẳng
D = 480
NA, NB = 0, -757
Y0, Y1 = -1200, 400
S1, S2, S3 = 190, 70, 70       # chỗ xe chính xuất phát ở từng trường hợp (m trước mũi lối ra)
V80 = 80 / 3.6
A1, A2 = (190 - 62) / V80, (70 - 24) / V80   # thời gian chạy thêm do xuất phát xa hơn
ROADS = [road('v1', 'v', 0, Y0, Y1, lanes=2, solid=0, lane='dash', center='none', median='large', medW=2 * M,
              medStyle='hedge')]
OBJS = []


def ramp(x, y, length, r=0, **kw):
    """Vật 'ramp': r=0 thì (x,y) là đầu trên; r=180 thì (x,y) là đầu dưới, dải đi lên."""
    d = dict(w=3.5, len=length, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=0.18, edgeWL=0, shoulder=0,
             verge='none', gore=0, island=False)
    d.update(kw)
    a = math.radians(r)
    return obj('ramp', round(x, 3), round(y + length / 2 * math.cos(a), 3) if r in (0, 180) else y, r, **d)


def rails(P):
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        L = math.hypot(x1 - x0, y1 - y0)
        OBJS.append(obj('rail', round((x0 + x1) / 2, 3), round((y0 + y1) / 2, 3),
                        round(math.degrees(math.atan2(x1 - x0, -(y1 - y0))), 3), w=0.5, len=round(L + .06, 2), post=2))


def exit_xy(s, off=0):
    """Điểm trên tim nhánh ra, cách mũi s mét; off > 0 lệch sang phải. Trả về x, y (mũi ở y=0), góc."""
    n, x, y = 200, LA, 0
    for i in range(n):
        u = (i + .5) / n * s
        ph = math.radians(RANG * min(u, RL) / RL)
        x += math.sin(ph) * s / n
        y -= math.cos(ph) * s / n
    ph = math.radians(RANG * min(s, RL) / RL)
    return round(x + off * math.cos(ph), 3), round(y + off * math.sin(ph), 3)


def taper_edge(u):
    return W * u * u * (3 - 2 * u)            # 0 ở đầu vát, W khi đủ làn


XRAIL = XE + 2.9
for sd in (1, -1):
    OBJS.append(ramp(sd * (M + 0.18 - 0.45), Y0, Y1 - Y0, w=0.9, edgeL='solid' if sd < 0 else 'none',
                     edgeR='solid' if sd > 0 else 'none', edgeW=0.16))
    rails([(sd * (M - 0.85), Y1), (sd * (M - 0.85), Y0)])
for y in range(Y1 - 20, Y0, -40):
    OBJS.append(obj('lamp', 0, y, 0, w=3, len=1, arms='two'))
OBJS.append(ramp(XE + 0.1 + 1.3, Y0, Y1 - Y0, w=2.6))            # lề cứng


def build_exit(N):
    yS, yD, yT = N + SOLID, N + SOLID + DASH, N + SOLID + DASH + TAPER
    h = TAPER / 2
    th = math.degrees(W / 2 / h * 2)
    ew = W + .36
    # nền nhựa rộng hơn (lề phải 1 m)
    OBJS.append(ramp(LA + .6, N, SOLID + DASH, w=ew + 1.2))
    OBJS.append(ramp(LA + .6, yD, h, w=ew + 1.2, ang0=0, ang=-th))
    OBJS.append(ramp(XE + W / 2 - (2.2 / 2 - .18) + .6, yD + h, h, w=3.4, ang0=-th, ang=0))
    OBJS.append(ramp(LA, N, RL, r=180, w=ew + 2.2, ang0=0, ang=-RANG))
    ex, ey = exit_xy(RL)
    a = math.radians(RANG)
    cx, cy = ex + RL2 / 2 * math.sin(a), N + ey - RL2 / 2 * math.cos(a)
    for w, e, d in ((ew + 1.2, 'none', .6), (ew, 'solid', 0)):
        OBJS.append(obj('ramp', round(cx + d * math.cos(a), 3), round(cy + d * math.sin(a), 3), RANG, **dict(w=w, len=RL2, ang0=0, ang=0, edgeL=e, edgeR=e,
                    edgeW=.18, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)))
    # nhánh ra + xương cá + đảo cỏ
    OBJS.append(ramp(LA, N, RL, r=180, w=ew, ang0=0, ang=-RANG, edgeL='solid', edgeR='solid', gore=34,
                     goreSide='right', island=True, islandIn=2.6))
    # làn giảm tốc
    OBJS.append(ramp(LA, N, SOLID, w=ew, edgeL='solid', edgeR='solid', edgeWL=.4))
    OBJS.append(ramp(LA, yS, DASH, w=ew, edgeL='dash', edgeR='solid', edgeWL=.4))
    # đoạn vát: hai cung nối tiếp, vạch mép liền
    OBJS.append(ramp(XE + W - (3.5 / 2 - .18), yD, h, w=3.5, ang0=0, ang=-th, edgeR='solid'))
    OBJS.append(ramp(XE + W / 2 - (2.2 / 2 - .18), yD + h, h, w=2.2, ang0=-th, ang=0, edgeR='solid'))
    OBJS.append(obj('R', LA, N + 22, 0)); OBJS.append(obj('R', LA, N + 56, 0))
    for s in (14, 40):
        x, y = exit_xy(s)
        OBJS.append(obj('S', x, N + y, round(RANG * s / RL, 1)))
    # hộ lan phải: lề cứng -> theo đoạn vát -> theo nhánh ra
    P = [(XRAIL + (XE + W + 1.5 - XRAIL) * taper_edge(i / 6) / W, yT - i * TAPER / 6) for i in range(7)]
    P += [(XE + W + 1.5, N)] + [(lambda q: (q[0], N + q[1]))(exit_xy(s, W / 2 + 1.5)) for s in range(10, RL + RL2 + 1, 10)]
    rails(P)
    # hộ lan trên đảo, dọc cao tốc
    rails([(XRAIL, N - 52), (XRAIL, N - 120)])


build_exit(NA)
build_exit(NB)
rails([(XRAIL, Y1), (XRAIL, NA + SOLID + DASH + TAPER)])
rails([(XRAIL, NA - 120), (XRAIL, NB + SOLID + DASH + TAPER)])
rails([(XRAIL, NB - 120), (XRAIL, Y0)])


# ---------- biển ----------
def font(sz):
    return ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', sz)


def board(lines, arrow=False, size=(640, 360), bg='#0b7a45'):
    k = 2
    w, h = size[0] * k, size[1] * k
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    g = ImageDraw.Draw(im)
    g.rounded_rectangle((0, 0, w - 1, h - 1), 36 * k, fill=bg)
    g.rounded_rectangle((12 * k, 12 * k, w - 12 * k, h - 12 * k), 26 * k, outline='white', width=7 * k)
    tw = w - (210 * k if arrow else 0)
    for t, sz, yy in lines:
        g.text((tw / 2 + (14 * k if arrow else 0), yy * k), t, font=font(sz * k), fill='white', anchor='mm')
    if arrow:
        x0, y0, x1, y1 = w - 190 * k, h * .72, w - 70 * k, h * .30
        g.line((x0, y0, x1, y1), fill='white', width=30 * k)
        L = math.hypot(x1 - x0, y1 - y0); ux, uy = (x1 - x0) / L, (y1 - y0) / L
        tip = (x1 + ux * 34 * k, y1 + uy * 34 * k); b = (x1 - ux * 34 * k, y1 - uy * 34 * k)
        g.polygon([tip, (b[0] - uy * 52 * k, b[1] + ux * 52 * k), (b[0] + uy * 52 * k, b[1] - ux * 52 * k)], fill='white')
    im = im.resize(size, Image.LANCZOS).quantize(64)
    f = io.BytesIO(); im.save(f, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(f.getvalue()).decode()


def board_benluc(km=''):
    """Bảng chỉ dẫn lối ra vẽ theo ảnh mẫu người dùng gửi (13/12/2026): ô vàng LỐI RA/EXIT, tên lối ra, mũi tên tách phải, địa danh."""
    k, w, h = 2, 860, 556
    im = Image.new('RGBA', (w * k, h * k), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    G, Wt = '#04a64f', 'white'
    rr = lambda a, b, c, d, r, **q: g.rounded_rectangle((a * k, b * k, c * k, d * k), r * k, **q)
    ft = lambda z: (lambda f: (f.set_variation_by_name('SemiBold'), f)[1])(ImageFont.truetype('C:/Windows/Fonts/bahnschrift.ttf', int(z * k)))
    tx = lambda t, x, y, z, col=Wt, an='ls': g.text((x * k, y * k), t, font=ft(z), fill=col, anchor=an)
    rr(0, 0, w - 1, h - 1, 14, fill=G); rr(5, 5, w - 6, h - 6, 16, fill=Wt)
    rr(12, 12, w - 13, 231, 14, fill=G); rr(12, 242, w - 13, h - 13, 14, fill=G)
    rr(38, 36, 250, 206, 12, fill='#fff200'); rr(43, 41, 245, 201, 12, outline='#1a1a1a', width=6 * k)
    tx('LỐI RA', 144, 120, 56, '#111', 'ms'); tx('EXIT', 144, 180, 50, '#111', 'ms')
    tx('BẾN LỨC', 298, 151 if km else 155, 78 if km else 92)      # không ghi km thì chữ to hơn
    if km:
        n, u = km.split(' '); tx(n, 662, 151, 78); tx(u, 724, 151, 62)
    tx('TT. BẾN LỨC', 298, 352, 76); tx('TT. ĐỨC HÒA', 298, 464, 76)
    P = lambda *q: g.polygon([(x * k, y * k) for x, y in q], fill=Wt)
    P((38, 266), (68, 266), (68, 428), (205, 291), (227, 313), (68, 472), (68, 520), (38, 520))
    P((250, 268), (235, 338), (212, 318), (200, 306), (180, 283))
    f = io.BytesIO(); im.resize((w, h), Image.LANCZOS).quantize(96).save(f, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(f.getvalue()).decode()


CUSTOM, IMG = [], {}


def custom(id, code, name, img):
    CUSTOM.append({'id': id, 'g': 'X', 'code': code, 'name': name, 'vars': []}); IMG[id] = img


custom('xloira', 'LỐI RA', 'Bảng chỉ dẫn lối ra cao tốc (Exit)', board([('LỐI RA', 100, 130), ('EXIT', 74, 245)], True))
custom('xbenluc', 'LỐI RA BẾN LỨC', 'Bảng chỉ dẫn lối ra Bến Lức', board_benluc())
custom('xloiratiep', 'LỐI RA TIẾP THEO', 'Bảng khoảng cách tới lối ra tiếp theo',
       board([('LỐI RA TIẾP THEO', 62, 105), ('2 km', 124, 235)]))
SGN = dict(bang=139, ra=40, cham=112, v60=72, v40=8)      # vị trí biển, tính từ mũi lối ra (m)
for N in (NA, NB):
    OBJS.append(sign('xbenluc', '', 15.4, N + SGN['bang'], 6.4))      # bảng lớn trước lối ra
    OBJS.append(sign('xloira', '', 15.9, N + SGN['ra'], 5.0))
    OBJS.append(sign('IE.473', '', 15.6, N + SGN['cham'], 4.8))
    for k, val in (('v60', '60'), ('v40', '40')):
        OBJS.append(sign('P.127', '', 16.0, N + SGN[k], 3.8)); OBJS[-1].update(value=val, plate='LỐI RA')
OBJS.append(sign('P.127', '', 13.8, NA + 178, 3.4)); OBJS[-1]['value'] = '80'
OBJS.append(sign('xloiratiep', '', 15.8, NA - 66, 6.8))


# ---------- ruộng, cây ----------
def right_limit(y0, y1):
    m = XRAIL + .7
    for N in (NA, NB):
        if y0 < N + SOLID + DASH + TAPER + 2 and y1 > N - 12:
            m = max(m, XE + W + 2.3)
        for s in range(0, RL + RL2 + 12, 3):
            x, y = exit_xy(s, W / 2 + 2.3)
            if y0 - 3 < N + y < y1 + 3:
                m = max(m, x)
    return m


XF = XE + W + 2.4
for i, yb in enumerate(range(-1200, 231, 11)):
    if not (-230 < yb < 232 or -1030 < yb < -450):
        continue
    for side in (1, -1):
        for col in range(2 if side > 0 else 1):
            x0 = XF + col * 12.4
            if side > 0 and yb > -632 and yb < -190:      # chỗ đổi camera ở TH3: hai nơi phải giống nhau
                continue
            if side > 0 and right_limit(yb, yb + 11) > x0 + .2:
                continue
            OBJS.append(obj('field', round(side * (x0 + 6), 2), yb + 5.5, 0, w=12, len=11, rows='h', shade=(i + col) % 2, dike=.4))
for y in (222, 160, -668):
    if right_limit(y - 2, y + 2) < XF + .3:
        OBJS.append(obj('tree', XF + .2, y, 0, size=.55))
for (x, y, s) in ((22.5, -88, .7), (24, -98, .9), (27, -112, .8)):      # cây trên đảo cỏ
    for N in (NA, NB):
        OBJS.append(obj('tree', x, N + y, 0, size=s))

# ---------- xe ----------
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
TRUCK = '#1f62c4'
RED = '#e8503a'


def line(id, x, y, v, t0, color, type='car', name='xe trên cao tốc', down=False, **kw):
    kw.setdefault('keep', False)
    return veh(id, name, type, color, t0, [P(x, y, v), P(x, (Y1 - 2) if down else Y0 + 2, v)], **kw)


def downs(n, t0, sh=0):
    """Dòng xe chiều ngược lại, bên kia dải phân cách."""
    return [line(f'{n}_d{k}', x, y + sh, vv, t0, COL[(k + 2) % 6], 'truck' if k == 2 else 'car',
                 'xe chiều ngược lại', True)
            for k, (x, y, vv) in enumerate([(-L1, -40, 80), (-L2, -95, 76), (-L2, -190, 76), (-L1, -150, 80),
                                            (-L1, -265, 80), (-L2, -300, 76),
                                            (-L1, -400, 80), (-L2, -430, 76)])]


def red(id, name, t0, pts, fxs, **kw):
    """Xe chính đi theo LỊCH TRÌNH (không dùng bản ghi lái tay). Lùi xe: điểm sau nằm ngay phía đuôi xe, cùng x."""
    kw.setdefault('keep', False)
    return veh(id, name, 'car', RED, t0, pts, main=True, fx=fxs, **kw)


CRASH_T, CRASH_Y = 10.3 + A2, -32.0
V = []
# ---------- TH1 ----------
YSTART = S1
YTIP = -42.85                     # điểm quay chiều tiến -> lùi (app bo góc nên xe dừng sớm hơn 3 m)
TR = round(6.3 + A1, 2)                         # nhả phanh, bắt đầu lùi (brakeTo)
YEND = -30.6                     # tâm xe khi lùi xong
TI, YI = round(TR + 2.5, 2), -32.2   # lúc xe tải đâm và tâm xe đỏ lúc đó (đo bằng probe.py)
TBR = round(TI - .9, 2)          # xe tải phanh, không kịp
V += downs('l1', 0, 60)
V.append(line('l1_a', L1, 40 + S1 - 62, 80, 0, COL[1])); V.append(line('l1_b', L1, 132 + S1 - 62, 80, 0, COL[0]))
V.append(red('r1', 'TRƯỜNG HỢP 1: phanh gấp rồi lùi trên cao tốc', 0,
             [P(L2, YSTART, 80), P(L2, -8, 80), P(L2, YTIP, 80), P(L2, YEND - 2.6, 11), P(L2, YEND + 3, 0)],      # chặng cuối 0 km/h = đứng lại tại đó
             [fx('talk', 3.1 + A1, 2.2, text='Ơ, lố lối ra rồi!', style='say', side='tr', size=1, dx=0, dy=0),
              fx('x', TI + .5, 3.6)], end='hide', skid='on', skidFrom=0, skidTo=0, brakeAt=round(3.3 + A1, 2), brakeTo=TR, revBeep='on'))
YT0 = YI + 2.2 + 3.5 + (V80 * .9 - 4.5 * .81) + V80 * TBR      # chỗ xuất phát của xe tải để đâm đúng lúc TI
V.append(line('l1_tk', L2, round(YT0, 2), 80, 0, TRUCK, 'truck', 'xe tải đang chạy 80 km/h', skid='on',
              skidFrom=0, skidTo=0, brakeAt=round(TBR, 2), brakeTo=0,
              fx=[fx('flash', TBR - .9, 1.0, mode='two', bright='mid'), fx('horn', TBR - .5, 1.4),
                  fx('talk', TI + .6, 2.4, text='Lùi trên cao tốc à?!', style='angry', side='bl', size=1, dx=0, dy=0)]))
P1 = round(TI + 1.4, 1)
# ---------- TH2 ----------
T2 = round(P1 + 3.6, 1)
XS, XN = 10.35, 3.3              # lề cứng -> làn trong
YQ = -42.0
TQ = round(4.3 + A2, 2)                         # bắt đầu quay đầu
V += downs('l2', T2)
V.append(line('l2_a', L1, S2 - 32, 80, T2, COL[4]))
V.append(line('l2_tk', L2, S2 + 38, 80, T2, TRUCK, 'truck', 'xe tải chạy qua', fx=[fx('horn', T2 + 2.9 + A2, .9)]))
V.append(red('r2', 'TRƯỜNG HỢP 2: quay đầu chạy ngược chiều về lối ra', T2,
             [P(L2, S2, 80), P(L2, -6, 80), P(XS, -27, 70, sig='R'), P(XS, YQ, 50, sig='L', go=round(T2 + TQ, 2)),
              P(XS, YQ - 8, 14, sig='L'), P(XN, YQ - 8, 15, sig='L'), P(XN, YQ + 2, 22, sig='L'), P(L1, YQ + 12, 32),
              P(L1, 60, 34)],
             [fx('path', T2 + TQ - .4, 4.2, color='#ff4d4f', len=34, area=False, wheels=True, arrows=True, tag=False, tagText=''),
              fx('x', T2 + 10.7 + A2, 3.2)], skid='on', skidFrom=0, skidTo=0))
TC, YC = T2 + CRASH_T, CRASH_Y    # giờ và chỗ va chạm (đo bằng probe.py)
yw = YC + 4.4 + (V80 * .9 - 4.5 * .81) + V80 * (TC - .9 - T2)
V.append(line('l2_w', L1, round(yw, 2), 80, T2, '#f2f3f5', 'car', 'xe đi đúng chiều, không kịp tránh', skid='on', skidFrom=0, skidTo=0,
              brakeAt=round(TC - .9, 2), brakeTo=0,
              fx=[fx('flash', TC - 1.8, 1.0, mode='two', bright='mid'), fx('horn', TC - 1.5, 1.6)]))
V.append(line('l2_w2', L2, round(yw + 34, 2), 80, T2, COL[2], 'car', 'xe phía sau phanh theo', skid='on', skidFrom=0,
              skidTo=0, brakeAt=round(TC + .2, 2), brakeTo=0))
P2 = round(TC + 1.0, 1)
# ---------- TH3: mỗi xe hai bản, bản sau lệch đúng 480 m ----------
T3 = round(P2 + 3.7, 1)
TJ = round((S3 + 102.7) / V80, 2)      # lúc đổi camera sang bản sau
tb = lambda y: T3 + (S3 - D - y) / V80   # giờ bản sau chạy tới y (khi còn 80 km/h)
for tag, sh in (('a', 0), ('b', -D)):
    V += downs('l3' + tag, T3, sh)
    V.append(line(f'l3{tag}_c', L1, S3 - 22 + sh, 80, T3, COL[0]))
    V.append(line(f'l3{tag}_tk', L2, S3 + 42 + sh, 74, T3, TRUCK, 'truck', 'xe tải phía sau, giữ khoảng cách'))
V.append(veh('r3a', 'TRƯỜNG HỢP 3: lỡ lối ra, chạy tiếp', 'car', RED, T3, [P(L2, S3, 80), P(L2, -330, 80)], main=True,
             keep=False, fx=[fx('talk', T3 + S3 / V80 - .2, 2.2, text='Lỡ rồi, đi tiếp thôi!', style='say', side='tr', size=1, dx=0, dy=0)]))
ye = NB + SOLID + DASH + TAPER    # đầu đoạn vát lối ra B
T60, T40 = tb(NB + SGN['v60']) + .3, tb(NB + SGN['v60']) + .3 + (SGN['v60'] - SGN['v40']) / (51 / 3.6)   # giờ qua biển 60, biển 40
ex = [(lambda q: P(q[0], NB + q[1], 40, sig='R'))(exit_xy(s)) for s in (12, 26, 40, 55, 70, 85)]
ex += [P(*(lambda q: (q[0], NB + q[1]))(exit_xy(s)), 40) for s in (120, 190)]
V.append(veh('r3', 'TRƯỜNG HỢP 3: ra ở lối ra tiếp theo', 'car', RED, T3,
             [P(L2, S3 - D, 80), P(L2, ye + 22, 80, sig='R'), P(L2, ye - 6, 80, sig='R'), P(L2 + .55, ye - 16, 80, sig='R'),
              P(LA - .55, ye - 34, 79, sig='R'), P(LA, NB + 91, 74, sig='R'), P(LA, NB + 82, 67, sig='R'),
              P(LA, NB + SGN['v60'], 60, sig='R'), P(LA, NB + 38, 58, sig='R'), P(LA, NB + 22, 49, sig='R'),
              P(LA, NB + SGN['v40'], 40, sig='R'), P(LA, NB + 1, 40, sig='R')] + ex, main=True, keep=False,
             fx=[fx('look', tb(ye) - 1.6, 1.7, side='right'),
                 fx('path', tb(ye) - .8, 7.4, color='#37d67a', len=40, area=False, wheels=True, arrows=True, tag=False, tagText=''),
                 fx('v', T40 + 1.2, 3.4)]))
P3 = round(T40 + 1.6, 1)
T4 = round(P3 + 3.9, 1)
END = round(T4 + 6.4, 1)

POPS = [
    pop('p1', P1, 3.3, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Phanh gấp rồi lùi trên cao tốc',
        'Xe tải chạy 80 km/h cần khoảng 60 m mới dừng được. Xe trước lùi lại làm khoảng cách ngắn đi, không kịp tránh.'),
    pop('p2', P2, 3.3, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Quay đầu, chạy ngược chiều về lối ra',
        'Hai xe lao vào nhau, tốc độ cộng lại. Xe đi đúng chiều không ngờ có xe ngược đầu nên không kịp tránh.'),
    pop('p3', P3, 3.7, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Chạy tiếp, ra ở lối ra sau',
        'Tới lối ra sau: xi nhan phải, vào hẳn làn giảm tốc, rồi giảm còn 60, 40 theo biển.'),
    pop('p4', T4 + .4, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Lỡ lối ra cao tốc: đi tiếp',
        '• Không lùi xe trên đường cao tốc.\n• Không quay đầu xe trên đường cao tốc.\n• Muốn ra: chuyển dần sang phải, vào làn giảm tốc rồi mới ra.',
        law='Luật TTATGTĐB 2024 · Điều 15, Điều 16, Điều 25' + LAWNOTE),
]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 0, 0, 48, mode='follow', vid='r1'), cue(round(TR - .6, 2), 5.5, YI + 6, 64, 1.0), cue(round(TI + .3, 2), 5.5, YI - 2, 50, .9),
        cue(T2, 0, 0, 48, mode='follow', vid='r2'), cue(round(T2 + TQ - .6, 2), 5.5, YQ + 6, 46, 1.0),
        cue(T3, 0, 0, 48, mode='follow', vid='r3a'), cue(T3 + TJ, 0, 0, 48, mode='follow', vid='r3')]
ZOOMS = [zoom('z1', 1.1, 1.9, 15.5, NA + SGN['bang'] + .5, mag=1.5, caption='LỐI RA CẦN RẼ', color='#ffd21f', px=31, py=27, size=56),
         zoom('z1b', round((S1 - SGN['v60']) / V80 - 1, 2), 1.7, 16, NA + SGN['v60'] + .5, mag=2, caption='TỐC ĐỘ Ở LỐI RA', color='#ffd21f', px=25, py=30, size=36),
         zoom('z2', round(TI - 2.1, 2), 2.0, 0, 0, mag=1.5, caption='KHÔNG KỊP DỪNG!', color='#ff4d4f', px=22, py=42, size=36, target='l1_tk'),
         zoom('z3', round(TC - 1.9, 2), 1.7, 0, 0, mag=1.8, caption='NGƯỢC CHIỀU!', color='#ff4d4f', px=74, py=30, size=36, target='r2'),
         zoom('z4', round(T3 + (S3 + 44) / V80, 2), 2.0, 15.8, NA - 65.5, mag=1.5, caption='CÒN LỐI RA SAU', color='#2fd17a', px=25, py=30, size=46),
         zoom('z5', round(tb(NB + SGN['cham']) - 1.0, 2), 1.6, 15.6, NB + SGN['cham'] + .5, mag=1.7, caption='VÀO LÀN RỒI GIẢM TỐC', color='#ffd21f', px=26, py=30, size=40),
         zoom('z6', round(T60 - .9, 2), 1.8, 16, NB + SGN['v60'] + .5, mag=2, caption='GIẢM CÒN 60', color='#2fd17a', px=25, py=30, size=36),
         zoom('z7', round(T40 - 1.3, 2), 1.9, 16, NB + SGN['v40'] + .5, mag=2, caption='GIẢM TIẾP CÒN 40', color='#2fd17a', px=25, py=30, size=36)]
S = scene('LỠ LỐI RA CAO TỐC, LÀM SAO?', 'r1', ROADS, {}, OBJS, V, POPS, CUTS,
          (T4 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END)
ZOOMS[0]['shape'] = 'rect'       # khung chữ nhật để thấy trọn bảng lối ra
S['camera']['offY'] = 3
S['caseBar'] = {'on': True}
S['custom'], S['signImg'] = CUSTOM, IMG
S['map'].update({'tiles': False, 'sideColor': '#5a5d63', 'groundColor': '#9a9b6e', 'hideNames': True, 'autoScene': False})
assert not any(v['rec'] for v in V)      # mọi xe đi theo Lịch trình
save(S, 'raw/video18.json')
print('xe', len(V), 'vật', len(OBJS), dict(TR=TR, TBR=TBR, P1=P1, T2=T2, TQ=T2 + TQ, TC=TC, P2=P2, T3=T3, P3=P3, T4=T4, TJ=T3 + TJ, T60=T60, T40=T40, END=END))
