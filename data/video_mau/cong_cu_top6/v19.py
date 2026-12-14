# Video 19 — Giữ khoảng cách trên cao tốc (lấy cảm hứng từ CT.01 Cầu Giẽ - Ninh Bình, tối đa 100 km/h)
# Thông tư 38/2024/TT-BGTVT Điều 11: trên 80 tới 100 km/h phải cách xe trước tối thiểu 70 m.
# TH1 bám đuôi 15 m, đâm đuôi. TH2 cách 35 m, phanh không yên tâm, lách sang trái suýt gây tai nạn. TH3 cách 72 m, dừng êm.
# Vạch chữ V trên đường: từng cặp cách nhau 5 m, các cặp cách nhau 50 m, thẳng hàng biển 0/50/100/150/200 m (theo hình người dùng gửi).
# Cần app từ lần 94 (hiệu ứng 'gap', 'phanh', tiếng nhịp S.nhip, tiếng máy S.may, tựa đề mở đầu S.tuaDe do gen_common bật). Chạy lại: chép file này vào thư mục nháp cùng .claude/skills/dung-canh-sa-ban/scripts/*.py, đặt SABAN_ROOT, python v19.py -> canh.json
from gen_common import *
from ky_thuat import *
from bien import *

M = 2.0
L1, L2 = M + 1.75, M + 5.25
XE = M + 7.0
LE = 3.2                         # làn khẩn cấp
XRAIL = XE + LE + .4
Y0, Y1 = -1250, 430
V100 = 100 / 3.6
SAN = 70                         # m tối thiểu ở 100 km/h
G1, G2 = 15, 35                  # khoảng hở (đuôi xe trước -> đầu xe chính)
G3 = 72
DC = 36                          # xe làn trái chạy trước xe chính 36 m: camera góc rộng bám xe này nên thấy trọn 70 m phía trước
RED, TRUCK = '#e8503a', '#1f62c4'
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad', '#8c2f39', '#3f7d5a']
ROADS = [road('v1', 'v', 0, Y0, Y1, lanes=2, solid=0, lane='dash', center='none', median='large', medW=2 * M, medStyle='hedge')]
OBJS = []


def dai(x, w, **kw):
    d = dict(w=w, len=Y1 - Y0, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.16, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
    d.update(kw)
    OBJS.append(obj('ramp', round(x, 3), (Y0 + Y1) / 2, 0, **d))


def rail(x):
    OBJS.append(obj('rail', x, (Y0 + Y1) / 2, 0, w=.5, len=Y1 - Y0, post=2))


# ---------- mặt đường ----------
for sd in (1, -1):
    dai(sd * (M + .18 - .45), .9, edgeL='solid' if sd < 0 else 'none', edgeR='solid' if sd > 0 else 'none')
    rail(sd * (M - .85))
    dai(sd * (XE + .1 + LE / 2), LE)
    rail(sd * XRAIL)
for y in range(Y1 - 20, Y0, -40):
    OBJS.append(obj('lamp', 0, y, 0, w=3, len=1, arms='two'))
VACH = [0, -50, -100, -150, -200]
for y in VACH:
    for x in (L1, L2):
        for dy in (0, -5):
            OBJS.append(obj('roadtext', round(x + .38, 2), y + dy, -90, w=3, len=3, text='>', size=3.7, color='white'))      # chữ '>' xoay 90° = vạch chữ V; +0,38 m vì nét chữ lệch khỏi tâm ô chữ (đã đo)


# ---------- biển ----------
def bien_m(t):
    """Bảng xanh '50 m' trên hai cột sọc trắng đỏ, theo ảnh người dùng gửi."""
    k, w, h = 2, 640, 600
    im = Image.new('RGBA', (w * k, h * k), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    for x in (150, 466):
        for i in range(5):
            g.rectangle((x * k, (360 + i * 48) * k, (x + 26) * k, (360 + i * 48 + 48) * k), fill='#d71920' if i % 2 == 0 else 'white')
    g.rounded_rectangle((0, 0, w * k - 1, 364 * k), 22 * k, fill=XANH)
    g.rounded_rectangle((12 * k, 12 * k, (w - 12) * k, 352 * k), 18 * k, outline='white', width=9 * k)
    g.text((w * k / 2, 186 * k), t, font=chu(220 * k), fill='white', anchor='mm')
    return ma_hoa(im, (w, h), 64)


def bien_cao_toc():
    """Bảng trên giá long môn: số hiệu CT.01, tên cao tốc, hướng đi."""
    k, w, h = 2, 1100, 550
    im = Image.new('RGBA', (w * k, h * k), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    rr = lambda a, b, c, d, r, **q: g.rounded_rectangle((a * k, b * k, c * k, d * k), r * k, **q)
    tx = lambda t, x, y, z, col='white': g.text((x * k, y * k), t, font=chu(z * k), fill=col, anchor='mm')
    rr(0, 0, w - 1, h - 1, 24, fill=XANH); rr(12, 12, w - 13, h - 13, 18, outline='white', width=8 * k)
    rr(44, 44, 296, 158, 14, fill='#fff200', outline='#111', width=5 * k); tx('CT.01', 170, 101, 84, '#111')
    tx('CAO TỐC', 690, 101, 104)
    tx('CẦU GIẼ - NINH BÌNH', w / 2, 250, 100)
    g.line((44 * k, 328 * k, (w - 44) * k, 328 * k), fill='white', width=5 * k)
    tx('NINH BÌNH', 620, 434, 124)
    g.line((170 * k, 502 * k, 170 * k, 412 * k), fill='white', width=26 * k)
    g.polygon([(x * k, y * k) for x, y in ((170, 358), (112, 430), (228, 430))], fill='white')
    return im


def bien_giu_khoang_cach():
    """Bảng vàng GIỮ KHOẢNG CÁCH AN TOÀN / SAFE STOPPING DISTANCE, theo ảnh người dùng gửi."""
    k, w, h = 2, 1280, 320
    im = Image.new('RGBA', (w * k, h * k), '#e5a11c'); g = ImageDraw.Draw(im)
    g.rounded_rectangle((12 * k, 12 * k, (w - 13) * k, (h - 13) * k), 22 * k, outline='#1a2233', width=6 * k)
    for t, z, y in (('GIỮ KHOẢNG CÁCH AN TOÀN', 88, 124), ('SAFE STOPPING DISTANCE', 68, 226)):
        g.text((w * k / 2, y * k), t, font=chu(z * k), fill='#1a2233', anchor='mm')
    return im


def bien_toc_do():
    """Một bảng xanh: tối đa 100 (viền đỏ) và tối thiểu 60 (tròn xanh dương) cạnh nhau, theo ảnh người dùng gửi."""
    k, w, h = 2, 1100, 550
    im = Image.new('RGBA', (w * k, h * k), XANH); g = ImageDraw.Draw(im)
    g.rectangle((10 * k, 10 * k, (w - 11) * k, (h - 11) * k), outline='white', width=8 * k)
    tron = lambda x, R, c: g.ellipse(((x - R) * k, (275 - R) * k, (x + R) * k, (275 + R) * k), fill=c)
    tron(290, 215, '#d71920'); tron(290, 166, 'white'); tron(810, 215, 'white'); tron(810, 207, '#0b57a8')
    g.text((290 * k, 279 * k), '100', font=chu(178 * k), fill='#111', anchor='mm')
    g.text((810 * k, 279 * k), '60', font=chu(250 * k), fill='white', anchor='mm')
    return im


def bang_ghep(id, ten, im, x, rong):
    """Bảng rộng trên giá long môn = nhiều ô vuông sát nhau (app vẽ bóng bảng theo khung vuông nên một ảnh rộng sẽ có mảng bóng thừa)."""
    n = round(im.width / im.height); c = im.height; o = rong / n; out = []
    for i in range(n):
        B.them(f'{id}{i + 1}', f'{ten} {i + 1}/{n}', f'{ten}, mảnh {i + 1}', ma_hoa(im.crop((i * c, 0, i * c + c, c)), (c // 2, c // 2), 64))
        d = round(o / .96 - .2 + .02, 3)      # app vẽ ảnh bằng 96% khung (w + 0,2 m)
        out.append(dict(P0, u=round(x - rong / 2 + o * (i + .5) - GX, 3), kind='sign', sid=f'{id}{i + 1}', w=d, h=d))
    return out


def gia(y, panels, arch=True):
    OBJS.append(obj('gantry', GX, y, 0, dir='up', span=SPAN, alpha=1, arch=arch, stopBack=0, ctrl=False, panels=panels))


B = KhoBien()
for y in VACH:
    B.them(f'xm{-y}', f'{-y} m', f'Biển cự ly {-y} m', bien_m(f'{-y} m'))
    OBJS.append(sign(f'xm{-y}', '', 18.5, y - 2.5, 6.4))
YG1, YG2, YK = 202, 144, 86      # cách nhau ~2 giây chạy để đọc kịp từng biển
P0 = dict(icons=[], arrow='S', variant='', value='', text='', bg='green', light='none')
GX = (0.2 + XRAIL + .8) / 2; SPAN = round(XRAIL + .6, 2)
XL = (L1 + L2) / 2
gia(YG1, bang_ghep('xcaotoc', 'CT.01', bien_cao_toc(), XL, 10))
gia(YG2, bang_ghep('xtocdo', 'TỐI ĐA 100, TỐI THIỂU 60', bien_toc_do(), XL, 8.4))
gia(YK, bang_ghep('xgiukc', 'GIỮ KHOẢNG CÁCH', bien_giu_khoang_cach(), XL + .6, 10.4))
OBJS.append(sign('P.127', '', 16.2, YK - .5, 3.6)); OBJS[-1]['value'] = '100'      # như ảnh: biển tốc độ cạnh cột

# ---------- ruộng, cây ----------
XF = XRAIL + .8
for i, yb in enumerate(range(-620, Y1 - 10, 11)):
    for side in (1, -1):
        for col in range(2):
            OBJS.append(obj('field', round(side * (XF + col * 12.4 + 6), 2), yb + 5.5, 0, w=12, len=11, rows='h', shade=(i + col) % 2, dike=.4))
for i, y in enumerate(range(400, -610, -46)):
    sd = 1 if i % 2 else -1
    if sd < 0 or all(abs(y - q) > 12 for q in VACH + [YK]):
        OBJS.append(obj('tree', sd * (XF + (7.5 if sd > 0 else 1.2)), y, 0, size=.6 + .15 * (i % 3)))


# ---------- xe ----------
def xe(id, x, y, v, t0, color, type='car', name='xe trên cao tốc', down=False, **kw):
    kw.setdefault('keep', False)
    return veh(id, name, type, color, t0, [P(x, y, v), P(x, (Y1 - 2) if down else Y0 + 2, v)], **kw)


def nen(n, t0, sh=0):
    """Chiều ngược lại: dòng xe dày, vẫn giữ khoảng cách."""
    out = []
    for k in range(20):
        out.append(xe(f'{n}_d{k}', -L1, 60 + sh - k * 86 + (k * 37 % 13), 100, t0, COL[(k * 3 + 1) % 8], 'car', 'xe chiều ngược lại', True))
    ty = ['truck', 'car', 'bus', 'car', 'container', 'car']
    for k in range(19):
        out.append(xe(f'{n}_e{k}', -L2, 20 + sh - k * 84 - (k * 29 % 11), 80, t0, [TRUCK, COL[0], '#c9a227', COL[2], '#b8442f', COL[5]][k % 6], ty[k % 6],
                      'xe chiều ngược lại', True))
    return [v for v in out if Y0 + 5 < v['pts'][0]['y'] < Y1 - 5]


def phanh(t, **kw):
    return dict(skid='on', skidFrom=0, skidTo=0, brakeAt=round(t, 2), brakeTo=0, **kw)


def chinh(id, name, t0, pts, f, **kw):
    return veh(id, name, 'car', RED, t0, pts, main=True, keep=False, fx=f, **kw)


noi = lambda t, d, s, style='say', side='tr': fx('talk', t, d, text=s, style=style, side=side, size=1, dx=0, dy=0)
do = lambda t, d, to, mau, cap='ĐANG CÁCH', **kw: fx('gap', t, round(d, 2), to=to, mau=mau, cap=cap, **kw)      # thước đo tới xe trước
can = lambda t, d: fx('gap', t, round(d, 2), len=SAN, mau='vang', cap='PHẢI CÁCH', at=.8)      # thước 70 m, app tự đặt cạnh thước thật
pg = lambda t, d=2.2: fx('phanh', t, d, text='PHANH GẤP!')
haz = lambda t, d=20: fx('hazard', t, d)
V = []
def hang_roi(t0, t1, y_dung):
    """Ba thùng hàng rơi từ xe tải phía trước, nằm chắn làn phải; xe trước dừng (tâm y_dung) cách thùng gần nhất khoảng 4 m. Chỉ hiện trong trường hợp này."""
    for dx, dy, w, c, r in ((-.35, -7.6, 1.7, '#b98645', 12), (.75, -9.3, 1.4, '#a06d35', -18), (-.9, -10.2, 1.3, '#c99a5b', 34)):
        OBJS.append(obj('building', L2 + dx, round(y_dung + dy, 2), r, w=w, len=w, color=c, sign='', style='plain'))
        OBJS[-1].update(tOn=round(t0, 2), tOff=round(t1, 2))


# ---------- TH1: bám đuôi 15 m ----------
S1, F1 = 255, 16.0               # chỗ xuất phát; giờ xe trước phanh
V += nen('l1', 0, 300)
V.append(xe('l1_g', L2, S1 - G1 - 4.4 - 82, 100, 0, TRUCK, 'truck', 'xe tải phía trước, chạy tiếp'))
V.append(xe('l1_f', L2, S1 - G1 - 4.4, 100, 0, COL[2], 'car', 'xe trước gặp sự cố, bật đèn khẩn cấp', **phanh(F1), fx=[haz(F1 - .3, 30), pg(F1 + .05, 1.95)]))
V.append(chinh('r1', 'TRƯỜNG HỢP 1: bám đuôi 15 m ở 100 km/h', 0, [P(L2, S1, 100), P(L2, Y0 + 2, 100)],
               [noi(9.3, 1.6, 'Bám sát cho khỏi bị chen!', side='bl'), do(9.6, F1 + 2.05 - 9.6, 'l1_f', 'do'), can(12.4, 3.0), fx('x', F1 + 2.7, 4)], **phanh(F1 + 1)))
V.append(xe('l1_s', L2, S1 + 78, 100, 0, COL[0], 'car', 'xe sau giữ đúng khoảng cách, dừng kịp', **phanh(F1 + 1.9), fx=[haz(F1 + 3)]))
for k, y in enumerate((S1 - DC, S1 + 45, S1 + 130, S1 - 122)):
    V.append(xe(f'l1_u{k}', L1, y, 100, 0, COL[(k * 2 + 1) % 8]))
P1 = round(F1 + 3.6, 1)
# ---------- TH2: cách 35 m, lách gấp sang trái ----------
T2 = round(P1 + 4.7, 1)
S2, F2 = 130, T2 + 8.0
V += nen('l2', T2, 190)
YB2 = chay(S2, 100, T2, F2 + 1)
V.append(xe('l2_g', L2, S2 - G2 - 4.4 - 82, 100, T2, TRUCK, 'truck', 'xe tải phía trước làm rơi hàng'))
YF2 = chay(S2 - G2 - 4.4, 100, T2, F2) - quang_phanh(100)
V.append(xe('l2_f', L2, S2 - G2 - 4.4, 100, T2, COL[2], 'car', 'xe trước phanh gấp vì hàng rơi chắn đường', **phanh(F2), fx=[pg(F2 + .05, 2.6), haz(F2 + 3.4, 30)]))
V.append(chinh('r2', 'TRƯỜNG HỢP 2: cách 35 m, lách gấp sang trái', T2,
               [P(L2, S2, 100), P(L2, YB2 - 10, 100), P(L1, YB2 - 33, 100), P(L1, Y0 + 2, 100)],
               [noi(T2 + .9, 1.9, 'Cách vậy là xa rồi!', side='bl'), do(T2 + 2.2, 7.1, 'l2_f', 'do'), can(T2 + 4.2, 3.4), fx('x', F2 + 6.2, 4)], **phanh(F2 + 1)))
YD2 = YB2 - quang_phanh(100)
V.append(suyt_dam('l2_c', 'xe làn trái bị tạt đầu, phanh gấp', 'truck', TRUCK, L1, T2, 100, F2 + 1.9, YD2, ho=3.2,
                  fx=[fx('flash', F2 + 1.5, 1.0, mode='two', bright='mid'), fx('horn', F2 + 1.7, 1.8), do(F2 + 4.3, 1.9, 'r2', 'do', 'CHỈ CÒN'),
                      noi(F2 + 6.3, 3.4, 'Tạt đầu thế à?!', 'angry', 'bl')]))
V.append(xe('l2_s', L2, S2 + 80, 100, T2, COL[3], 'car', 'xe sau giữ đúng khoảng cách', **phanh(F2 + 2), fx=[haz(F2 + 3.2)]))
for k, y in enumerate((S2 - DC, S2 - 122)):      # u0: camera góc rộng bám xe này
    V.append(xe(f'l2_u{k}', L1, y, 100, T2, COL[k * 2 + 5]))
P2 = round(F2 + 6.8, 1)
hang_roi(F2 - 1.0, P2 + 4.7, YF2)
# ---------- TH3: cách 72 m ----------
T3 = round(P2 + 4.7, 1)
S3, F3 = 150, T3 + 8.4
V += nen('l3', T3, 200)
R3 = F3 + 9.3                    # hết quan sát, có xi nhan rồi mới đi
P3 = round(R3 + 4.2, 1)
T4 = round(P3 + 4.9, 1)
YF3 = chay(S3 - G3 - 4.4, 100, T3, F3) - quang_phanh(100)
END = round(T4 + 9.4, 1)
hang_roi(F3 - 1.0, 0, YF3)
V.append(xe('l3_g', L2, S3 - G3 - 4.4 - 84, 100, T3, TRUCK, 'truck', 'xe tải phía trước làm rơi hàng'))
V.append(xe('l3_f', L2, S3 - G3 - 4.4, 100, T3, COL[2], 'car', 'xe trước phanh gấp vì hàng rơi chắn đường', **phanh(F3), fx=[pg(F3 + .05, 2.6), haz(F3 + 3.4, 30)]))
YD3 = chay(S3, 100, T3, F3 + 1.1) - quang_phanh(100)      # chỗ xe chính dừng
V.append(chinh('r3', 'TRƯỜNG HỢP 3: giữ khoảng cách trên 70 m', T3, [P(L2, S3, 100), P(L2, YD3 + 2, 100, sig='L'), P(L2, YD3 - 5, 25, sig='L'), P(L1, YD3 - 24, 35, sig='L'), P(L1, YD3 - 34, 45), P(L1, YD3 - 90, 65), P(L1, Y0 + 2, 80)],
               [do(T3 + 1.8, F3 + 4.2 - T3 - 1.8, 'l3_f', 'xanh'), can(T3 + 4.0, 3.8), do(F3 + 4.25, 2.1, 'l3_f', 'xanh', 'VẪN CÒN DƯ'), haz(F3 + 3.2, 4.8),      # tắt khẩn cấp thì xi nhan trái hiện ra
                fx('look', F3 + 6.6, 2.3, side='left'), noi(F3 + 8.6, 2.0, 'Trống rồi, xi nhan trái!', side='tr'), fx('v', P3 - .2, 4.2)],
               **dict(phanh(F3 + 1.1), brakeTo=round(R3, 2))))
V.append(xe('l3_s', L2, S3 + 80, 100, T3, COL[4], 'car', 'xe sau giữ khoảng cách', **phanh(F3 + 2.1), fx=[haz(F3 + 5.4, 30)]))
for k, y in enumerate((S3 - DC, S3 + 45, S3 + 152, S3 - 122)):
    V.append(xe(f'l3_u{k}', L1, y, 100, T3, COL[(k * 3 + 1) % 8]))

POPS = [
    pop('p1', P1, 4.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Cách 15 m: không kịp phanh',
        '100 km/h là gần 28 m mỗi giây. Chân chưa chạm phanh thì 15 m đã hết.'),
    pop('p2', P2, 4.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Cách 35 m: chỉ đủ khi chạy 60',
        'Phanh không kịp nên lách sang trái, suýt bị xe tải đâm vào đuôi.'),
    pop('p3', P3, 4.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Cách trên 70 m: dừng kịp, còn dư',
        'Quan sát, xi nhan rồi mới chuyển làn đi tiếp. Mẹo: 70 m gần bằng một khoảng rưỡi giữa hai biển.'),
    pop('p4', T4 + .4, 8.6, 'dark', 'LUẬT NÓI GÌ?', 'Chạy càng nhanh, cách càng xa',
        '• 60 km/h: 35 m\n• Trên 60 đến 80 km/h: 55 m\n• Trên 80 đến 100 km/h: 70 m\n• Trên 100 đến 120 km/h: 100 m\n• Mưa, sương mù, đường trơn: phải giữ xa hơn.',
        law='Thông tư 38/2024/TT-BGTVT · Điều 11' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
fl = lambda t, z, vid, tr=0: cue(round(t, 2), 0, 0, z, tr, mode='follow', vid=vid)
# khung thấy cao 1920/zoom mét, ngang 1080/zoom mét (zoom càng lớn càng gần)
RONG = 18.5
YC1 = chay(S1, 100, 0, F1 + 2.15)
CUES = [fl(0, 45, 'r1'), fl(6.7, RONG, 'l1_u0', .9), fl(9.1, 36, 'r1', .9), fl(11.7, RONG, 'l1_u0', .9), fl(F1 - .5, 36, 'r1', .9),
        fl(T2, RONG, 'l2_u0'), fl(F2 + .9, 25, 'r2', .9), cue(round(F2 + 3.9, 2), L2 - .6, YD2 + 1, 36, 1.0),
        fl(T3, RONG, 'l3_u0'), cue(round(F3 + 1.3, 2), L2 - 1, chay(S3, 100, T3, F3 + 1.1) - quang_phanh(100) - 18, 22, 1.5), fl(F3 + 6.2, 34, 'r3', 1.0)]
XV = 13
ZOOMS = [zoom('z1', 1.0, 1.8, XL, YG1 - 3.1, mag=1.2, caption='ĐANG Ở CAO TỐC CT.01', color='#ffd21f', px=50, py=79, size=62),
         zoom('z2', 3.1, 1.8, XL, YG2 - 2.2, mag=1.4, caption='TỐI ĐA 100, TỐI THIỂU 60', color='#ffd21f', px=50, py=79, size=62),
         zoom('zb', 5.1, 1.6, XL + .6, YK - 1.6, mag=1.2, caption='BIỂN NHẮC GIỮ KHOẢNG CÁCH', color='#ffd21f', px=50, py=79, size=62),
         zoom('z3', 7.1, 2.0, XV, -4, mag=1.5, caption='BIỂN VÀ VẠCH CÁCH NHAU 50 M', color='#ffd21f', px=28, py=68, size=46),
         zoom('n1', round(F1 - .15, 2), 1.9, 0, 0, mag=1.9, caption='XE TRƯỚC GẶP SỰ CỐ!', color='#ffd21f', px=22, py=21, size=34, target='l1_f'),
         zoom('n2', round(F2 - .9, 2), 2.2, L2, YF2 - 8.6, mag=3, caption='HÀNG RƠI CHẮN ĐƯỜNG!', color='#ffd21f', px=24, py=24, size=36),
         zoom('n3', round(F3 - .9, 2), 2.2, L2, YF3 - 8.6, mag=3, caption='HÀNG RƠI CHẮN ĐƯỜNG!', color='#ffd21f', px=24, py=24, size=36)]
for z in ZOOMS[:4]:
    z['shape'] = 'rect'
for z in ZOOMS:
    if z['id'] in ('n1', 'n2', 'n3'):
        z['tieng'] = 'canh'          # sự cố, hàng rơi: gõ báo nguy thay cho ting
for z in ZOOMS[:3]:
    z['line'] = False            # đường nối sẽ đè lên xe chính
S = scene('CAO TỐC: GIỮ CÁCH BAO NHIÊU?', 'r1', ROADS, {}, OBJS, V, POPS, CUTS, (T4 + 1.7, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END)
S['camera']['offY'] = 3
S['nhip'] = {'sai': .35, 'dung': .6, 'coi': .55}          # dấu ✗ ✓ và còi gốc to gấp 3–4 lần tiếng phanh, hạ cho dễ chịu
S['may'] = {'on': True, 'vol': 1}         # tiếng máy V6 êm của xe chính, theo tua máy
S['blink']['vol'] = .35             # đèn khẩn cấp + xi nhan kêu 11 giây liền ở TH3
S['crash']['vol'] = .65
S['score']['pos'] = 'bottom'     # bảng luật 5 dòng che mất bảng kết quả nếu cùng ở trên
S['caseBar'] = {'on': True}
S['custom'], S['signImg'] = B.custom, B.img
S['map'].update({'tiles': False, 'sideColor': '#5a5d63', 'groundColor': '#9a9b6e', 'hideNames': True, 'autoScene': False})
S['view']['style'] = 'dongho'     # người dùng đang dùng kiểu Tranh Đông Hồ (video 18 bản 2, 3)
assert not any(v['rec'] for v in V)
save(S, 'canh.json')
print('xe', len(V), 'vật', len(OBJS), dict(F1=F1, P1=P1, T2=T2, F2=F2, P2=P2, T3=T3, F3=F3, P3=P3, T4=T4, END=END))
