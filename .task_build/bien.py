"""Vẽ biển tự tạo (bảng chỉ dẫn) bằng PIL thành ảnh nhúng trong JSON.
Dùng khi danh mục biển của app chưa có. Kiểm tra trước: grep mã biển trong src/base/app_v5.html (khối CATALOG).

    B = KhoBien()
    B.them('xloira', 'LỐI RA', 'Bảng lối ra', bang([('LỐI RA', 100, 130), ('EXIT', 74, 245)], mui_ten=True))
    OBJS.append(sign('xloira', '', x, y, 5.0))
    S['custom'], S['signImg'] = B.custom, B.img
"""
import base64, io, math
from PIL import Image, ImageDraw, ImageFont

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
        return ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', int(co))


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
