"""Bản 2 (22/12/2026, góp ý người dùng): TH1 hai xe sau rẽ theo cũng sai; xe rẽ không cán lề (soát bằng soat_le.py); người đi bộ đi trong vạch (y 7,3–11);
đèn chính dời lên, biển xe 02 bánh to hơn nằm dưới đèn; đèn xe máy chỉ còn MỘT mặt đèn đổi màu, cặp bên phải đèn chính.

Video 47 — Đèn đỏ, xe máy muốn rẽ phải ở ngã tư đông xe. XE CHÍNH LÀ XE MÁY.
TH1: chỉ có đèn đỏ tròn, không biển, không đèn riêng; bị xe sau giục nên rẽ: SAI (đèn đỏ là cấm đi, kể cả rẽ phải).
TH2: có biển phụ "xe 02 bánh được phép rẽ phải khi đèn đỏ": chờ người đi bộ, chờ khoảng trống rồi rẽ. Ô tô vẫn chờ.
TH3: có đèn hình xe 2 bánh: đang đỏ thì chờ, xanh mới rẽ, vẫn nhường người đi bộ.
Cuối: đèn chính xanh, cả đoàn xe đi. Đèn hình xe 2 bánh là ảnh tự vẽ (den_xe_may), đổi đỏ/xanh bằng tOn/tOff."""
import math, random
from gen_common import *
from ky_thuat import *
from bien import KhoBien, ma_hoa
from PIL import Image, ImageChops, ImageDraw, ImageFilter

CHINH = '#e8503a'
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad', '#5b6b4f', '#8c2f39']
MCOL = ['#1d4fa3', '#2e7d32', '#b71c1c', '#6a1b9a', '#ef6c00', '#00897b', '#37474f', '#ad1457', '#212121', '#0277bd']
BOX = 7.4                                             # làn chờ xe 2 bánh dài 7,4 m
R0 = random.Random(47)
j = lambda a: R0.uniform(-a, a)
ROADS = [road('v1', 'v', 0, -110, 120, lanes=2, solid=24, stopStyle='motoBox', boxLen=BOX),
         road('h1', 'h', 0, -115, 115, lanes=2, solid=20, stopStyle='motoBox', boxLen=BOX)]


# ---------- đèn hình xe 2 bánh ----------
# vị trí 124 chấm LED lấy đúng từ ảnh đèn thật người dùng gửi (gốc ở tâm mặt đèn, đơn vị = bán kính mặt đèn)
CHAM = [(0.292, -0.822), (0.39, -0.783), (0.526, -0.73), (0.417, -0.704), (0.292, -0.636), (0.531, -0.625), (-0.419, -0.623), (-0.309, -0.623),
        (0.211, -0.623), (0.386, -0.623), (-0.513, -0.614), (0.118, -0.61), (-0.213, -0.596), (0.035, -0.581), (-0.379, -0.561), (0.436, -0.544),
        (-0.044, -0.535), (-0.548, -0.522), (-0.697, -0.513), (0.601, -0.502), (-0.414, -0.489), (-0.112, -0.485), (0.384, -0.474), (0.743, -0.471),
        (0.469, -0.456), (-0.811, -0.454), (-0.32, -0.434), (-0.182, -0.43), (0.333, -0.408), (-0.61, -0.393), (0.575, -0.39), (-0.493, -0.364),
        (0.693, -0.364), (-0.246, -0.362), (0.467, -0.36), (-0.721, -0.357), (0.259, -0.351), (0.191, -0.329), (-0.325, -0.294), (0.529, -0.289),
        (-0.419, -0.279), (0.772, -0.279), (-0.798, -0.276), (0.39, -0.274), (-0.548, -0.268), (0.241, -0.25), (-0.61, -0.171), (-0.373, -0.171),
        (0.575, -0.171), (0.8, -0.171), (0.254, -0.169), (-0.836, -0.167), (0.355, -0.167), (-0.507, -0.118), (-0.292, -0.092), (0.221, -0.088),
        (-0.204, -0.083), (-0.112, -0.07), (-0.803, -0.059), (0.384, -0.059), (-0.033, -0.057), (0.774, -0.057), (-0.412, -0.048), (0.057, -0.048),
        (0.149, -0.042), (0.474, 0.022), (0.691, 0.024), (-0.493, 0.026), (-0.719, 0.029), (0.575, 0.053), (-0.61, 0.057), (0.268, 0.182),
        (0.357, 0.243), (0.259, 0.268), (0.456, 0.3), (0.263, 0.357), (0.557, 0.36), (0.208, 0.395), (-0.779, 0.397), (-0.485, 0.397),
        (-0.283, 0.397), (-0.178, 0.397), (0.364, 0.397), (-0.68, 0.399), (-0.579, 0.399), (-0.386, 0.399), (-0.086, 0.399), (0.011, 0.399),
        (0.114, 0.399), (0.474, 0.399), (0.66, 0.417), (0.75, 0.476), (-0.349, 0.531), (-0.785, 0.535), (-0.649, 0.535), (-0.5, 0.535),
        (0.241, 0.535), (0.845, 0.535), (-0.206, 0.537), (-0.057, 0.537), (0.09, 0.537), (0.366, 0.537), (0.691, 0.537), (0.526, 0.539),
        (0.752, 0.596), (0.66, 0.656), (-0.583, 0.673), (-0.48, 0.673), (-0.083, 0.673), (-0.684, 0.675), (-0.388, 0.675), (0.118, 0.675),
        (0.215, 0.675), (-0.281, 0.678), (-0.189, 0.678), (0.02, 0.678), (0.366, 0.678), (0.48, 0.678), (0.27, 0.711), (0.559, 0.713),
        (0.461, 0.774), (0.265, 0.8), (0.36, 0.829), (0.263, 0.89),]


def den_xe_may(xanh):
    """Đèn cho xe máy rẽ phải, vẽ theo đúng ảnh mẫu: hộp đen, vành che hắt sáng có hai khe, mặt kính tối, chấm LED lõi trắng quầng màu. Một mặt đèn, đổi màu đỏ/xanh."""
    k, w = 2, 560; W = w * k; c = W / 2; r = c * .752                                  # r: bán kính mặt kính (ảnh mẫu 114 / 151,5)
    sang, dam, toi, giua = ((0, 255, 205), (0, 190, 140), '#03251c', (0, 110, 84)) if xanh else ((255, 62, 48), (215, 20, 14), '#2a0605', (120, 16, 12))
    im = Image.new('RGBA', (W, W), (0, 0, 0, 0)); g = ImageDraw.Draw(im); o = lambda R: (c - R, c - R, c + R, c + R)
    g.rounded_rectangle((0, 0, W - 1, W - 1), 18 * k, fill='#e9ecef'); g.rounded_rectangle((8 * k, 8 * k, W - 8 * k, W - 8 * k), 12 * k, fill='#1b1e26')
    # vành che: dải sáng phía trên, hai khe, gờ xám chạy xuống hai bên rồi gập vào
    g.arc(o(r * 1.262), 128, 412, fill='#6a6d74', width=int(r * .022))
    for a in (128, 52):
        x, y = c + r * 1.25 * math.cos(math.radians(a)), c + r * 1.25 * math.sin(math.radians(a)); d = 1 if x < c else -1
        g.line((x, y, x + d * r * .1, y + r * .012), fill='#6a6d74', width=int(r * .022))
    g.arc(o(r * 1.24), 174, 366, fill=sang + (255,), width=int(r * .118))
    for a in (233.5, 306.5):
        q = math.radians(a); g.line([(c + r * R * math.cos(q), c + r * R * math.sin(q)) for R in (1.1, 1.25)], fill='#14161b', width=int(r * .03))
    g.ellipse(o(r * 1.12), fill='#0a0b0e')
    # mặt kính: sáng nhẹ ở giữa
    kinh = Image.new('RGBA', (W, W), (0, 0, 0, 0)); h = ImageDraw.Draw(kinh); h.ellipse(o(r), fill=toi)
    m = Image.new('L', (W, W), 0); ImageDraw.Draw(m).ellipse((c - r * .8, c - r * .62, c + r * .8, c + r * .72), fill=150); m = m.filter(ImageFilter.GaussianBlur(r * .2))
    mat = Image.new('L', (W, W), 0); ImageDraw.Draw(mat).ellipse(o(r), fill=255)
    kinh.paste(Image.new('RGBA', (W, W), giua + (255,)), (0, 0), ImageChops.multiply(m, mat)); im.alpha_composite(kinh)
    # chấm LED: quầng rộng, quầng sát, lõi trắng
    for R, mau, mo in ((.105, dam + (190,), .034), (.066, sang + (255,), .014), (.027, (255, 255, 255, 255), .004)):
        q = Image.new('RGBA', (W, W), mau[:3] + (0,)); d = ImageDraw.Draw(q)
        for x, y in CHAM: d.ellipse((c + (x - R) * r, c + (y - R) * r, c + (x + R) * r, c + (y + R) * r), fill=mau)
        im.alpha_composite(q.filter(ImageFilter.GaussianBlur(r * mo)))
    return ma_hoa(im, (w, w), 255)


# ---------- xe nền ----------
def xm(id, x, y, t0, sig='', **kw):
    return veh(id, 'xe máy chờ đèn đỏ', 'moto', R0.choice(MCOL), t0, [P(x, y, 0, sig=sig), P(x, y - .05, 2, sig=sig)], end='stop', v0=0, style='helmet', keep=False, **kw)


def doan_cho(n, t0, go=0):
    """Đoàn xe chờ đèn đỏ chiều đi lên và chiều đối diện. go: giờ đèn xanh, cả đoàn chạy (0 = đứng mãi). Cột sát lề phải để trống cho xe rẽ phải."""
    V = []

    def dat(id, tp, x, y, chieu, hang, mau, sig=''):
        d = -1 if chieu == 'up' else 1
        if go:
            g = round(go + .25 + hang * .42 + R0.uniform(0, .12), 2)
            pts = [P(x, y, 0, go=g, sig=sig), P(x, y + d * 6, 22), P(x, d * 105, 30)]
            V.append(veh(id, 'xe chờ rồi đi khi đèn xanh', tp, mau, t0, pts, v0=0, keep=False, style='helmet' if tp == 'moto' else None, stopLamp=tp != 'moto'))
        else:
            V.append(veh(id, 'xe chờ đèn đỏ', tp, mau, t0, [P(x, y, 0, sig=sig), P(x, y + d * .05, 2, sig=sig)], end='stop', v0=0, keep=False, style='helmet' if tp == 'moto' else None, stopLamp=tp != 'moto'))
    # xe máy trong làn chờ: 3 hàng x 5 cột
    for h in range(3):
        for c in range(5):
            dat(f'{n}_b{h}{c}', 'moto', .85 + c * 1.1 + j(.07), 14.75 + h * 2.35 + j(.13), 'up', h, R0.choice(MCOL))
    # ô tô hai làn, xe máy chen giữa hai làn
    for i, tp in enumerate(['car', 'pickup', 'car', 'car']):
        dat(f'{n}_c{i}', tp, 1.55, 23.6 + i * 6 + j(.2), 'up', 3 + i * 1.6, COL[(i * 3 + 1) % 8])
    for i, tp in enumerate(['car', 'car', 'car', 'pickup']):
        dat(f'{n}_d{i}', tp, 5.0, 23.4 + i * 6 + j(.2), 'up', 3 + i * 1.6, COL[(i * 3 + 2) % 8], sig='R' if i == 0 and not go else '')
    for i in range(9):
        dat(f'{n}_e{i}', 'moto', 3.28 + j(.04), 22.4 + i * 2.55 + j(.12), 'up', 3 + i * .75, R0.choice(MCOL))
    # chiều đối diện (chỉ thấy hai hàng đầu)
    for h in range(3):
        for c in range(6):
            dat(f'{n}_n{h}{c}', 'moto', -(.85 + c * 1.1 + j(.07)), -(14.75 + h * 2.35 + j(.13)), 'down', h, R0.choice(MCOL))
    for i, x in enumerate((-1.6, -5.1)):
        dat(f'{n}_m{i}', 'car', x, -23.6, 'down', 3, COL[i * 2])
    return V


def dong_ngang(n, t0, lan2, het=99, tv=0):
    """Dòng xe đường ngang đang đèn xanh, cả hai chiều. lan2: xe làn ngoài chiều sang phải [(loại, y, giây qua x=6)], giây tính từ t0.
    het: giây tuyệt đối đèn ngang hết xanh; xe chưa qua vạch lúc đó thì dừng ở vạch."""
    V = []; hang = {}

    def xe(id, tp, y, v, d, tqua, kho=0):
        """d=1 sang phải. tqua: giây (từ t0) xe qua x = 6d."""
        u = v / 3.6
        x0 = 6 * d - d * u * tqua
        if abs(x0) > 108 or x0 * d > 40: return
        t_vach = t0 + (-13.2 - x0 * d) / u                       # giờ xe tới vạch dừng chiều của nó
        nm = 'xe đường ngang (đèn xanh)'; st = 'helmet' if tp == 'moto' else None; mau = R0.choice(MCOL if tp == 'moto' else COL)
        if x0 * d < -13.2 and t_vach > het - .3:
            dau = 14.8 if tp == 'moto' else 13.2 + BOX + {'bus': 4.9}.get(tp, 2.7)
            q = hang.get((d, round(y)), 0); q = max(q, dau); hang[(d, round(y))] = q + {'moto': 2.5, 'bus': 9.5}.get(tp, 6)
            if x0 * d > -q - 8: return
            V.append(veh(id, nm, tp, mau, t0, [P(x0, y, v), P(-d * q, y, v)], end='stop', keep=False, style=st))
        else:
            V.append(veh(id, nm, tp, mau, t0, [P(x0, y, v), P(d * 105, y, v)], keep=False, style=st))
    # chiều sang phải: làn trong ô tô, khe giữa xe máy
    for i in range(11):
        xe(f'{n}_ea{i}', 'car' if i % 4 else 'pickup', 1.55, 24, 1, -2.6 + i * 1.5)
    for i in range(20):
        xe(f'{n}_eb{i}', 'moto', 3.3 + j(.05), 26, 1, -2.4 + i * .75 + j(.14))
    for i, (tp, y, tq) in enumerate(lan2):
        xe(f'{n}_ec{i}', tp, y, 25, 1, tq)
    # xe vừa rẽ xong, chạy xuống ở phần đường bên trái (có sẵn trong khung lúc bắt đầu)
    for i, (tp, x, y) in enumerate([('car', -1.7, 17.5), ('moto', -3.6, 15.5), ('moto', -5.2, 14.6), ('moto', -6.2, 17), ('car', -5.1, 22), ('moto', -3.5, 21), ('moto', -3.6, 25.5), ('car', -1.6, 26.5),
                                    ('moto', -5.6, 28), ('moto', -4.6, 29.5), ('car', -5, 35), ('moto', -3.4, 33), ('car', -1.6, 37)]):
        V.append(veh(f'{n}_x{i}', 'xe vừa qua ngã tư', tp, R0.choice(MCOL if tp == 'moto' else COL), t0, [P(x, y, 13), P(x, 112, 13)], keep=False, style='helmet' if tp == 'moto' else None))
    # chiều sang trái
    for i in range(10):
        xe(f'{n}_wa{i}', 'bus' if i == 3 else 'car', -1.6, 23, -1, -2.4 + i * 1.6 + (.6 if i > 3 else 0) + (.3 if i == 3 else 0))
    for i in range(20):
        xe(f'{n}_wb{i}', 'moto', -3.4 + j(.05), 26, -1, -2.5 + i * .75 + j(.14))
    for i in range(24):
        xe(f'{n}_wc{i}', 'moto', -(4.7 if i % 2 else 5.8) + j(.1), 25, -1, -2.6 + i * .62 + j(.08))
    return V


def bo(id, x0, x1, y, t0, v=4.5, kieu='adult', mau='#3d7e8c', cho=None, **kw):
    """Người đi bộ qua vạch (đang được đi). cho: (x, giờ) đứng lại ở x tới giờ đó."""
    p = [P(x0, y, v)] + ([P(cho[0], y, v, go=cho[1])] if cho else []) + [P(x1, y, v)]
    return veh(id, 'người đi bộ', 'ped', mau, t0, p, keep=False, style=kieu, **kw)


def noi(t, dai, chu, kieu='say', ben='tr', **kw):
    return fx('talk', t, dai, text=chu, style=kieu, side=ben, size=1, dx=kw.get('dx', 0), dy=kw.get('dy', 0))


XC, YV = 6.45, 14.75                                   # xe chính đứng sát lề phải, sau vạch dừng (y = 13,2)
DUONG_RE = [(XC, 12.6, 9), (6.3, 10.4, 11), (6.45, 8.6, 12), (7.4, 6.9, 13), (9.3, 6.15, 14), (12.5, 6.1, 16), (20, 6.2, 22), (100, 6.2, 25)]   # cách góc bo lề (tâm 9,6; 9,6, bán kính 2,2) hơn 1 m


def re_phai(id, t0, y_vao, y_cho, di, main=False, mau=None, ten='xe máy rẽ phải', **kw):
    """Xe máy chạy sát lề tới y_cho, chờ tới giây `di` rồi rẽ phải."""
    p = [P(6.85 if y_vao > 21 else XC, y_vao, 16, sig='R')]
    if y_vao > 24: p.append(P(6.85, 22, 16, sig='R'))
    p += [P(XC, y_cho + .8 if y_vao > y_cho + 2 else y_cho, 12, sig='R')] if y_vao > y_cho + 2 else []
    p += [P(XC, y_cho, 10, sig='R', go=di)]
    p += [P(x, y, v, sig='R' if x < 12 else '') for x, y, v in DUONG_RE]
    return veh(id, ten, 'moto', mau or R0.choice(MCOL), t0, p, main=main, keep=False, style='helmet', stopLamp=main, **kw)


V = []
# ---------- TRƯỜNG HỢP 1: chỉ có đèn đỏ tròn, bị giục nên rẽ ----------
T1 = 0
DI1 = 4.3
V += doan_cho('l1', T1)
V += dong_ngang('l1', T1, [('moto', 4.7, -2.2), ('moto', 5.8, -1.9), ('car', 5.1, -.6), ('moto', 4.7, .9), ('moto', 5.8, 1.2), ('moto', 4.7, 1.9), ('moto', 5.8, 2.3),
                           ('car', 5.1, 3.6)])
V.append(veh('r1', 'TRƯỜNG HỢP 1: không có biển, không có đèn cho phép mà vẫn rẽ', 'moto', CHINH, T1,
             [P(6.85, 27, 18, sig='R'), P(6.85, 21, 17, sig='R'), P(XC, 16.2, 12, sig='R'), P(XC, YV, 10, sig='R', go=DI1), P(6.35, 12.4, 13, sig='R'), P(6.2, 10.2, 15, sig='R'),
              P(6.5, 8.3, 16, sig='R'), P(7.7, 6.6, 16, sig='R'), P(9.8, 5.95, 17, sig='R'), P(13, 5.9, 19), P(100, 5.9, 25)], main=True, keep=False, style='helmet',
             fx=[fx('x', DI1 + 2.95, 2.6)]   # muộn hơn: gần cụm đèn thì app đẩy dấu X sang bên (dodgeLamps)
             ))
V.append(re_phai('l1_h', T1, 31.5, 17.6, DI1 + .8, ten='xe máy phía sau bấm còi giục, rồi rẽ theo: cũng sai', fx=[fx('horn', 2.7, .35), fx('horn', 3.3, .5), noi(2.8, 1.7, 'Rẽ đi bạn ơi!', 'angry', 'br')]))
V.append(re_phai('l1_h2', T1, 35, 20.4, DI1 + 1.4, ten='xe máy phía sau rẽ theo: cũng sai'))
# ---------- đo xe bị cắt mặt: đang xanh, phanh gấp ----------
XD = 4.9                                               # tâm ô tô lúc đứng hẳn
TPH = DI1 + 1.25
V.append(veh('l1_ca', 'ô tô đường ngang phanh gấp', 'car', '#2f5fa8', T1, [P(XD - quang_phanh(25) - 25 / 3.6 * TPH, 5.0, 25), P(100, 5.0, 24)], keep=False, **phanh(TPH),
             fx=[fx('horn', TPH + .35, .9)]))
V.append(bo('l1_p1', 11.6, -9.5, 9.0, T1 + 2.4, kieu='nonla', mau='#7d5a3c', cho=(8.7, 99), fx=[noi(DI1 + .5, 2.0, 'Ơ, đèn đỏ mà!', 'angry', 'tr')]))
V.append(bo('l1_p2', 2.6, -9.5, 8.7, T1, mau='#8c4a6b'))
V.append(bo('l1_p3', 4.0, -9.5, 9.7, T1, kieu='child', mau='#d7574b'))
P1 = round(DI1 + 3.7, 2)
# ---------- TRƯỜNG HỢP 2: có biển phụ cho xe 02 bánh ----------
T2 = round(P1 + 3.9, 2)
DI2 = T2 + 4.3
V += doan_cho('l2', T2)
V += dong_ngang('l2', T2, [('moto', 4.7, -2.0), ('moto', 5.8, -1.7), ('car', 5.1, -.4), ('moto', 4.7, 1.0), ('moto', 5.8, 1.4), ('car', 5.1, 2.7), ('moto', 4.7, 4.0), ('moto', 5.8, 4.3),
                           ('moto', 4.6, 6.4), ('moto', 4.7, 7.5), ('moto', 4.6, 8.6), ('moto', 4.7, 9.9), ('moto', 4.7, 11.1)])
V.append(re_phai('r2', T2, 21.5, YV, DI2, main=True, mau=CHINH, ten='TRƯỜNG HỢP 2: có biển phụ, nhường rồi mới rẽ',
                 fx=[nhin(T2 + 2.6, 1.7, 'truoc'), fx('v', DI2 + 3.5, 2.4)]))
V.append(re_phai('l2_s1', T2, 24.6, 17.3, DI2 + .8))
V.append(re_phai('l2_s2', T2, 27.7, 19.9, DI2 + 1.6))
V.append(re_phai('l2_s3', T2, 31.0, 22.6, DI2 + 2.5))
V.append(bo('l2_p1', 9.6, -9.5, 9.6, T2, v=4.6, kieu='adult', mau='#8c4a6b'))
V.append(bo('l2_p2', 10.7, -9.5, 9.0, T2, v=4.6, kieu='child', mau='#d7574b'))
V.append(bo('l2_p3', -1.5, -9.5, 9.1, T2, mau='#3d7e8c'))
next(v for v in V if v['id'] == 'l2_d0')['fx'] = [noi(DI2 + .6, 2.6, 'Ô tô: chờ đèn xanh', 'think', 'bl')]
P2 = round(DI2 + 3.0, 2)
# ---------- TRƯỜNG HỢP 3: có đèn hình xe 2 bánh ----------
T3 = round(P2 + 3.9, 2)
XANH = T3 + 3.3                                        # đèn xe 2 bánh chuyển xanh
DI3 = XANH + 1.5
P3 = round(DI3 + 3.0, 2)
T4 = round(P3 + 3.9, 2)
VANG, DO, DXANH = round(T4 - 2.2, 2), round(T4 + .6, 2), round(T4 + 1.4, 2)
V += doan_cho('l3', T3, go=DXANH)
V += dong_ngang('l3', T3, [('moto', 4.7, -2.3), ('moto', 5.8, -2.0), ('moto', 4.7, -.9), ('car', 5.1, .4), ('moto', 4.7, 1.8), ('moto', 5.8, 2.1), ('car', 5.1, 3.5), ('moto', 4.7, 4.8),
                           ('moto', 4.6, 6.6), ('moto', 4.7, 7.7), ('moto', 4.6, 8.9), ('moto', 4.7, 10.2), ('car', 5.1, 16), ('moto', 5.8, 15)], het=VANG)
V.append(re_phai('r3', T3, 21.5, YV, DI3, main=True, mau=CHINH, ten='TRƯỜNG HỢP 3: đèn xe 2 bánh xanh mới rẽ',
                 fx=[nhin(XANH + .1, 1.5, 'truoc'), fx('v', DI3 + 3.5, 2.4)]))
V.append(re_phai('l3_s1', T3, 24.6, 17.3, DI3 + .8))
V.append(re_phai('l3_s2', T3, 27.7, 19.9, DI3 + 1.6))
V.append(re_phai('l3_s3', T3, 31.0, 22.6, DI3 + 2.5))
V.append(bo('l3_p1', 10.4, -9.5, 9.4, T3 + .3, v=4.5, kieu='nonla', mau='#7d5a3c'))
V.append(bo('l3_p2', 1.0, -9.5, 8.8, T3, mau='#3d7e8c'))
V.append(bo('l3_p3', -3.4, -9.5, 9.7, T3, kieu='child', mau='#d7574b'))
END = round(T4 + 6.4, 1)

# ---------- đèn, biển ----------
k = lambda *a: [{"t": t, "c": c} for t, c in a]
UP, NG = k((0, 'R'), (DXANH, 'G')), k((0, 'G'), (VANG, 'Y'), (DO, 'R'))
LIGHTS = {"v1_h1": light(UP, UP, NG, NG)}
LIGHTS['v1_h1']['heads']['up'].update(ox=1.0, oy=-.4)          # sau vạch dừng, trên biển phụ; người đi bộ ở y 8,7–9,7 không bị che
B = KhoBien()
B.them('xdenxmdo', 'ĐÈN XE 2 BÁNH', 'Đèn tín hiệu hình xe 2 bánh rẽ phải: đỏ', den_xe_may(False))
B.them('xdenxmxanh', 'ĐÈN XE 2 BÁNH', 'Đèn tín hiệu hình xe 2 bánh rẽ phải: xanh', den_xe_may(True))
XB, YB = 12.4, 17.2                                  # biển xe 02 bánh: ngay dưới đèn chính
XD2, YD2 = 12.4, 11.4                                # đèn xe máy: cặp bên phải đèn chính
hen = lambda o, a, b: (o.update(tOn=round(a, 2), tOff=round(b, 2)), o)[1]
OBJS = [obj('S', 1.75, 48), obj('SR', 5.25, 48), obj('S', -1.75, -48, 180), obj('SR', -5.25, -48, 180),
        hen(sign('S.RP2', '', XB, YB, 6.4), T2, T3), hen(sign('xdenxmdo', '', XD2, YD2, 3.3), T3, XANH), hen(sign('xdenxmxanh', '', XD2, YD2, 3.3), XANH, 0),
        sign('xdenxmdo', '', 60, 90, 2), sign('xdenxmxanh', '', 64, 90, 2)]

POPS = [pop('p1', P1, 3.5, 'chSai', '✗ TRƯỜNG HỢP 1 · SAI LUẬT', 'Chỉ có đèn đỏ: không được rẽ', 'Không biển, không đèn cho phép mà rẽ là vượt đèn đỏ. Hai xe rẽ theo cũng sai.'),
        pop('p2', P2, 3.5, 'chDung', '✓ TRƯỜNG HỢP 2 · ĐÚNG LUẬT', 'Có biển cho xe 02 bánh rẽ phải', 'Nhường người đi bộ và xe đang có đèn xanh, rồi mới rẽ. Ô tô vẫn phải chờ.'),
        pop('p3', P3, 3.5, 'chDung', '✓ TRƯỜNG HỢP 3 · ĐÚNG LUẬT', 'Đèn xe 2 bánh xanh mới rẽ', 'Đèn hình xe 2 bánh còn đỏ thì chờ. Xanh rồi vẫn nhường người đang qua đường.'),
        pop('p4', T4 + .4, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Đèn đỏ, xe máy rẽ phải?',
            '• Theo luật, đèn đỏ là cấm đi, kể cả rẽ phải.\n• Chỉ rẽ khi có biển phụ hoặc đèn cho phép.\n• Được rẽ vẫn phải nhường người đi bộ.',
            law='Luật TTATGTĐB 2024 · Điều 11, Điều 15 · QCVN 41:2024' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
Z, CX, CY = 38, 4.6, 10.5
CUES = []
for t0, di in ((T1, DI1), (T2, DI2), (T3, DI3)):
    CUES += [cue(t0, CX, CY, Z), cue(round(di + .6, 2), CX + 3.2, CY - 1.5, Z, trans=1.6)]
CUES.append(cue(T4, CX, CY + 1, Z))
ZOOMS = [zoom('z1', 1.0, 2.2, 9.8, 11.4, mag=2.2, caption='CHỈ CÓ ĐÈN ĐỎ TRÒN', color='#ff4d4f', px=25, py=31, size=36),
         zoom('z2', T2 + 1.0, 2.7, XB, YB + .7, mag=1.5, caption='BIỂN CHO XE 02 BÁNH', color='#2fd17a', px=25, py=27, size=40),
         zoom('z3', T3 + 1.0, 2.1, 11.5, 11.4, mag=2.0, caption='ĐÈN XE 2 BÁNH: ĐỎ, CHỜ', color='#ff4d4f', px=25, py=27, size=40),
         zoom('z4', XANH + .05, 2.2, 11.5, 11.4, mag=2.0, caption='XANH: ĐƯỢC RẼ PHẢI', color='#2fd17a', px=25, py=27, size=40)]
S = scene('ĐÈN ĐỎ: XE MÁY ĐƯỢC RẼ PHẢI?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (T4 + .6, [('TH 1', False), ('TH 2', True), ('TH 3', True)]), CUES, ZOOMS, END, camzoom=Z)
S['custom'], S['signImg'] = B.custom, B.img
S['caseBar'] = {'on': True}
for v in V: v['showSpeed'] = False          # thẻ tốc độ đè đúng người đi bộ trước mũi xe; cảnh này không nói về tốc độ
tron_am(S)
assert not any(v['rec'] for v in V)
save(S, 'canh.json')
print('xe', len(V), dict(T2=T2, T3=T3, T4=T4, P1=P1, P2=P2, P3=P3, XANH=XANH, END=END))
