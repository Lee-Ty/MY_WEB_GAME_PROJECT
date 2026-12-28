"""Vẽ biển tự tạo (bảng chỉ dẫn) bằng PIL thành ảnh nhúng trong JSON.
Dùng khi danh mục biển của app chưa có. Kiểm tra trước: grep mã biển trong src/base/app_v5.html (khối CATALOG).

    B = KhoBien()
    B.them('xloira', 'LỐI RA', 'Bảng lối ra', bang([('LỐI RA', 100, 130), ('EXIT', 74, 245)], mui_ten=True))
    OBJS.append(sign('xloira', '', x, y, 5.0))
    S['custom'], S['signImg'] = B.custom, B.img
"""
import base64, io, math
import pathlib
from PIL import Image, ImageDraw, ImageFont
from gen_common import obj

XANH, XANH_DUONG, VANG = '#0b7a45', '#1f4fb0', '#f5a623'


class KhoBien:
    def __init__(self):
        self.custom, self.img = [], {}

    def them(self, id, code, name, anh):
        """id: chữ thường, không dấu, bắt đầu bằng x."""
        self.custom.append({'id': id, 'g': 'X', 'code': code, 'name': name, 'vars': []})
        self.img[id] = anh


def chu(co, dam=True):
    """Phông DIN của Windows (giống biển thật), không có thì Arial."""
    try:
        f = ImageFont.truetype('C:/Windows/Fonts/bahnschrift.ttf', int(co))
        f.set_variation_by_name('SemiBold' if dam else 'Regular')
        return f
    except Exception:
        for f in ('C:/Windows/Fonts/arialbd.ttf', '/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf'):   # dòng sau: máy cloud
            if pathlib.Path(f).exists():
                return ImageFont.truetype(f, int(co))
        return ImageFont.truetype('DejaVuSans-Bold.ttf', int(co))


def chu_vua(g, t, co, rong):
    """Phông cỡ co, tự thu nhỏ cho chữ t vừa bề rộng (điểm ảnh)."""
    while co > 20 and g.textlength(t, font=chu(co)) > rong:
        co *= .96
    return chu(co)


def ma_hoa(im, size, mau=96):
    f = io.BytesIO()
    im.resize(size, Image.LANCZOS).quantize(mau).save(f, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(f.getvalue()).decode()


def bang(dong, mui_ten=False, size=(640, 360), nen=XANH, muc='white'):
    """Bảng chữ nhật. dong: [(chữ, cỡ, y tâm)], mui_ten: mũi tên chéo phải ở nửa phải."""
    k = 2
    w, h = size[0] * k, size[1] * k
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    g = ImageDraw.Draw(im)
    g.rounded_rectangle((0, 0, w - 1, h - 1), 36 * k, fill=nen)
    g.rounded_rectangle((12 * k, 12 * k, w - 12 * k, h - 12 * k), 26 * k, outline=muc, width=7 * k)
    tw = w - (210 * k if mui_ten else 0)
    for t, co, y in dong:
        g.text((tw / 2 + (14 * k if mui_ten else 0), y * k), t, font=chu(co * k), fill=muc, anchor='mm')
    if mui_ten:
        x0, y0, x1, y1 = w - 190 * k, h * .72, w - 70 * k, h * .30
        g.line((x0, y0, x1, y1), fill=muc, width=30 * k)
        L = math.hypot(x1 - x0, y1 - y0)
        ux, uy = (x1 - x0) / L, (y1 - y0) / L
        a, b = (x1 + ux * 34 * k, y1 + uy * 34 * k), (x1 - ux * 34 * k, y1 - uy * 34 * k)
        g.polygon([a, (b[0] - uy * 52 * k, b[1] + ux * 52 * k), (b[0] + uy * 52 * k, b[1] - ux * 52 * k)], fill=muc)
    return ma_hoa(im, size, 64)


def bang_loi_ra(ten, dia_danh, km=''):
    """Bảng chỉ dẫn lối ra cao tốc theo mẫu người dùng gửi: ô vàng LỐI RA/EXIT + tên, mũi tên tách phải + tối đa 2 địa danh.
    Chỉ ghi km khi bảng đặt cách lối ra đúng chừng đó; đặt sát lối ra thì để trống."""
    k, w, h = 2, 860, 556
    im = Image.new('RGBA', (w * k, h * k), (0, 0, 0, 0))
    g = ImageDraw.Draw(im)
    G, T = '#04a64f', 'white'

    def rr(a, b, c, d, r, **q):
        g.rounded_rectangle((a * k, b * k, c * k, d * k), r * k, **q)

    def tx(t, x, y, co, mau=T, neo='ls', rong=None):
        f = chu(co * k)
        while rong and g.textlength(t, font=f) > rong * k and co > 30:
            co -= 2
            f = chu(co * k)
        g.text((x * k, y * k), t, font=f, fill=mau, anchor=neo)
    rr(0, 0, w - 1, h - 1, 14, fill=G); rr(5, 5, w - 6, h - 6, 16, fill=T)
    rr(12, 12, w - 13, 231, 14, fill=G); rr(12, 242, w - 13, h - 13, 14, fill=G)
    rr(38, 36, 250, 206, 12, fill='#fff200'); rr(43, 41, 245, 201, 12, outline='#1a1a1a', width=6 * k)
    tx('LỐI RA', 144, 120, 56, '#111', 'ms'); tx('EXIT', 144, 180, 50, '#111', 'ms')
    tx(ten + ('  ' + km if km else ''), 298, 155, 78 if km else 92, rong=530)
    for i, d in enumerate(dia_danh[:2]):
        tx(d, 298, (352 if len(dia_danh) > 1 else 410) + 112 * i, 76, rong=530)
    for P in ([(38, 266), (68, 266), (68, 428), (205, 291), (227, 313), (68, 472), (68, 520), (38, 520)],
              [(250, 268), (235, 338), (212, 318), (200, 306), (180, 283)]):
        g.polygon([(x * k, y * k) for x, y in P], fill=T)
    return ma_hoa(im, (w, h))


# ---------- bảng treo trên giá long môn, biển cự ly (từ video 19) ----------
O_TRONG = dict(icons=[], arrow='S', variant='', value='', text='', bg='green', light='none')


def bien_cu_ly(t):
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


def bien_nhap_lan(cach=''):
    """Bảng xanh NHẬP LÀN / MERGE LANE như bảng `xnhaplan` người dùng dùng ở bài 13. cach='200 m': thêm dòng cự ly, chỉ ghi khi bảng đặt cách chỗ nhập đúng chừng đó."""
    k, w, h = 3, 328, 545 if cach else 467
    im = Image.new('RGBA', (w * k, h * k), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    X, D = '#0f7050', '#2148d8'
    g.rounded_rectangle((0, 0, w * k - 1, h * k - 1), 10 * k, fill=X); g.rounded_rectangle((6 * k, 6 * k, (w - 7) * k, (h - 7) * k), 7 * k, outline='white', width=3 * k)
    Q = lambda P: [(x * k, y * k) for x, y in P]
    g.polygon(Q([(48, 50), (174, 50), (184, 88), (282, 190), (282, 280), (175, 165), (175, 285), (48, 285)]), fill=D)
    for P in ([(48, 50), (48, 285)], [(174, 50), (184, 88), (282, 190)], [(282, 280), (175, 165), (175, 285)]):
        g.line(Q(P), fill='white', width=3 * k, joint='curve')
    for y in range(52, 285, 26):
        g.line(Q([(110, y), (110, min(285, y + 15))]), fill='white', width=3 * k)
    for x in (80, 142):
        g.polygon(Q([(x, 197), (x + 24, 230), (x + 7, 230), (x + 7, 285), (x - 7, 285), (x - 7, 230), (x - 24, 230)]), fill='#e6e6e6')
    g.line(Q([(262, 212), (212, 168)]), fill='#e8852a', width=14 * k); g.polygon(Q([(196, 154), (228, 160), (203, 187)]), fill='#e8852a')
    for t, co, y in (('NHẬP LÀN', 54, 341), ('MERGE LANE', 37, 402)) + (((cach, 76, 480),) if cach else ()):
        g.text((w * k / 2, y * k), t, font=chu_vua(g, t, co * k, 272 * k), fill='white', anchor='mm')
    return ma_hoa(im, (w * 2, h * 2), 96)


def bien_cao_toc(so="CT.01", ten="CẦU GIẼ - NINH BÌNH", huong="NINH BÌNH"):
    """Bảng trên giá long môn: số hiệu CT.01, tên cao tốc, hướng đi."""
    k, w, h = 2, 1100, 550
    im = Image.new('RGBA', (w * k, h * k), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    rr = lambda a, b, c, d, r, **q: g.rounded_rectangle((a * k, b * k, c * k, d * k), r * k, **q)
    tx = lambda t, x, y, z, col='white', rong=1010: g.text((x * k, y * k), t, font=chu_vua(g, t, z * k, rong * k), fill=col, anchor='mm')
    rr(0, 0, w - 1, h - 1, 24, fill=XANH); rr(12, 12, w - 13, h - 13, 18, outline='white', width=8 * k)
    rr(44, 44, 296, 158, 14, fill='#fff200', outline='#111', width=5 * k); tx(so, 170, 101, 84, '#111', 226)
    tx('CAO TỐC', 690, 101, 104)
    tx(ten, w / 2, 250, 100)
    g.line((44 * k, 328 * k, (w - 44) * k, 328 * k), fill='white', width=5 * k)
    tx(huong, 640, 434, 124, rong=780)
    g.line((170 * k, 502 * k, 170 * k, 412 * k), fill='white', width=26 * k)
    g.polygon([(x * k, y * k) for x, y in ((170, 358), (112, 430), (228, 430))], fill='white')
    return im


def bien_toc_do(toi_da=100, toi_thieu=60):
    """Một bảng xanh: tối đa (viền đỏ) và tối thiểu (tròn xanh dương) cạnh nhau, theo ảnh người dùng gửi."""
    k, w, h = 2, 1100, 550
    im = Image.new('RGBA', (w * k, h * k), XANH); g = ImageDraw.Draw(im)
    g.rectangle((10 * k, 10 * k, (w - 11) * k, (h - 11) * k), outline='white', width=8 * k)
    tron = lambda x, R, c: g.ellipse(((x - R) * k, (275 - R) * k, (x + R) * k, (275 + R) * k), fill=c)
    tron(290, 215, '#d71920'); tron(290, 166, 'white'); tron(810, 215, 'white'); tron(810, 207, '#0b57a8')
    g.text((290 * k, 279 * k), str(toi_da), font=chu(178 * k), fill='#111', anchor='mm')
    g.text((810 * k, 279 * k), str(toi_thieu), font=chu(250 * k), fill='white', anchor='mm')
    return im


def bien_vang(dong1="GIỮ KHOẢNG CÁCH AN TOÀN", dong2="SAFE STOPPING DISTANCE"):
    """Bảng vàng chữ đen hai dòng (tỉ lệ 4:1), theo ảnh người dùng gửi."""
    k, w, h = 2, 1280, 320
    im = Image.new('RGBA', (w * k, h * k), '#e5a11c'); g = ImageDraw.Draw(im)
    g.rounded_rectangle((12 * k, 12 * k, (w - 13) * k, (h - 13) * k), 22 * k, outline='#1a2233', width=6 * k)
    for t, z, y in ((dong1, 88, 124), (dong2, 68, 226)):
        g.text((w * k / 2, y * k), t, font=chu_vua(g, t, z * k, (w - 90) * k), fill='#1a2233', anchor='mm')
    return im


def bang_ghep(B, id, ten, im, x, rong, gx):
    """B: KhoBien; x: tâm bảng trên đường (m); rong: bề rộng (m); gx: tâm giá long môn. Trả về danh sách ô cho gia_long_mon.
    Bảng rộng trên giá long môn = nhiều ô vuông sát nhau (app vẽ bóng bảng theo khung vuông nên một ảnh rộng sẽ có mảng bóng thừa)."""
    n = round(im.width / im.height); c = im.height; o = rong / n; out = []
    for i in range(n):
        B.them(f'{id}{i + 1}', f'{ten} {i + 1}/{n}', f'{ten}, mảnh {i + 1}', ma_hoa(im.crop((i * c, 0, i * c + c, c)), (c // 2, c // 2), 64))
        d = round(o / .96 - .2 + .02, 3)      # app vẽ ảnh bằng 96% khung (w + 0,2 m)
        out.append(dict(O_TRONG, u=round(x - rong / 2 + o * (i + .5) - gx, 3), kind='sign', sid=f'{id}{i + 1}', w=d, h=d))
    return out


def gia_long_mon(x_trai, x_phai, y, o, huong='up'):
    """Một giá bắc từ x_trai tới x_phai. o: danh sách ô, thường là bang_ghep(..., gx=(x_trai + x_phai) / 2)."""
    return obj('gantry', (x_trai + x_phai) / 2, y, 0, dir=huong, span=round(x_phai - x_trai, 2), alpha=1, arch=True, stopBack=0, ctrl=False, panels=o)


XANH_LAM = '#0058a8'          # xanh lam của biển chỉ dẫn (R.4xx, I.4xx)


def bien_khu_dan_cu(het=False, anh=False):
    """R.420 Bắt đầu khu đông dân cư (het=False) / R.421 Hết khu đông dân cư (het=True): nền xanh lam, viền trắng,
    hình dãy nhà trắng; R.421 thêm vạch đỏ chéo từ góc dưới trái lên góc trên phải. anh=True trả về ảnh PIL để xem thử."""
    k, w, h = 2, 640, 440
    im = Image.new('RGBA', (w * k, h * k), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    g.rounded_rectangle((0, 0, w * k - 1, h * k - 1), 30 * k, fill=XANH_LAM)
    g.rounded_rectangle((14 * k, 14 * k, (w - 14) * k, (h - 14) * k), 22 * k, outline='white', width=10 * k)
    T = 'white'; d = lambda *p: [(x * k, y * k) for x, y in p]
    nen = 340                                                    # mặt đất
    g.polygon(d((92, nen), (92, 150), (196, 150), (196, nen)), fill=T)                       # nhà cao tầng bên trái
    for r in range(4):
        for c in range(3):
            x, y = 108 + c * 30, 168 + r * 40
            g.rectangle((x * k, y * k, (x + 16) * k, (y + 22) * k), fill=XANH_LAM)
    g.polygon(d((214, nen), (214, 222), (300, 150), (386, 222), (386, nen)), fill=T)           # nhà mái dốc ở giữa
    g.polygon(d((346, 186), (346, 140), (368, 140), (368, 204)), fill=T)                      # ống khói
    g.rectangle((282 * k, 268 * k, 318 * k, nen * k), fill=XANH_LAM)                          # cửa
    g.rectangle((236 * k, 240 * k, 266 * k, 268 * k), fill=XANH_LAM); g.rectangle((334 * k, 240 * k, 364 * k, 268 * k), fill=XANH_LAM)
    g.polygon(d((404, nen), (404, 236), (476, 180), (548, 236), (548, nen)), fill=T)           # nhà nhỏ bên phải
    g.rectangle((458 * k, 276 * k, 494 * k, nen * k), fill=XANH_LAM)
    g.rectangle((70 * k, nen * k, 570 * k, (nen + 14) * k), fill=T)                           # vạch mặt đất
    if het:
        g.line(d((60, 392), (580, 48)), fill='#d71920', width=40 * k)
    return im if anh else ma_hoa(im, (w, h), 64)
