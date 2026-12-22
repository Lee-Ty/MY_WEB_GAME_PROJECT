"""Đường cao tốc và nút nhập làn của video 13, kéo dài thêm cho video 23 (xem chú thích bố cục ở v13.py)."""
from gen_common import *
from ky_thuat import *
from bien import *

M = 2.0                         # nửa dải phân cách (medW 4)
L1, L2 = M + 1.75, M + 5.25     # tâm làn trong / làn ngoài chiều đi lên (3,75 / 7,25)
XEDGE = M + 7.0                 # vạch mép phải cao tốc = 9,0
W, SH = 3.5, 1.0                # rộng làn tăng tốc / nhánh (giữa hai tim vạch), lề nhựa phải
LA = XEDGE + W / 2              # tâm làn tăng tốc
XRAIL = XEDGE + W + SH + 0.3    # hộ lan bên phải làn tăng tốc
XFIELD = XRAIL + 0.7            # mép trái dãy ruộng
G0 = 40                         # mũi vùng xương cá = chỗ nhánh chập vào
Y_SOLID = 5                     # hết vạch dày LIỀN (35 m)
Y_DASH = -90                    # hết vạch dày ĐỨT (95 m)
TAPER = 40                      # đoạn vát chéo hết làn tăng tốc
RLEN, RA0, RA1 = 90, 9, 24      # nhánh nhập: dài 90 m, góc 9° ở chỗ nhập, 24° ở đầu xa
Y0, Y1 = -900, 400              # đầu, cuối cao tốc
ROADS = [road('v1', 'v', 0, Y0, Y1, lanes=2, solid=0, lane='dash', center='none', median='large', medW=2 * M,
              medStyle='hedge')]
LIGHTS = {}


def ramp_obj(x_top, y_top, length, **kw):
    """Vật 'ramp' có đầu trên ở (x_top, y_top) khi thẳng đứng."""
    d = dict(w=3.5, len=length, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=0.18, edgeWL=0, shoulder=0,
             verge='none', gore=0, island=False)
    d.update(kw)
    return obj('ramp', x_top, y_top + length / 2, 0, **d)


def ramp_xy(s):
    """Điểm trên tim nhánh nhập, s = quãng đường tính từ mũi xương cá (XEDGE, G0) đi xuống theo mép trái nhánh.
    Giống mergeGeo() trong src/modules/merge.js: mép trái nhánh có hướng đổi đều RA0 → RA1; tâm làn lệch W/2 sang phải."""
    n, s = 400, min(s, RLEN)
    x, y = XEDGE, G0
    for i in range(n):
        u = (i + 0.5) / n * s
        ph = math.radians(RA0 + (RA1 - RA0) * u / RLEN)
        x += math.sin(ph) * s / n
        y += math.cos(ph) * s / n
    ph = math.radians(RA0 + (RA1 - RA0) * s / RLEN)
    return round(x + W / 2 * math.cos(ph), 3), round(y - W / 2 * math.sin(ph), 3)


def rail(x0, y0, x1, y1):
    """Hộ lan thẳng từ (x0,y0) tới (x1,y1)."""
    L = math.hypot(x1 - x0, y1 - y0)
    r = math.degrees(math.atan2(x1 - x0, -(y1 - y0)))     # 0° = dọc đứng
    return obj('rail', (x0 + x1) / 2, (y0 + y1) / 2, round(r, 3), w=0.5, len=round(L, 2), post=2)


OBJS = []
# --- dải phân cách: lề nhựa 0,8 m + vạch mép trắng phía làn xe (đè lên mép dải phân cách), hộ lan hai bên ---
for sd in (1, -1):
    OBJS.append(ramp_obj(sd * (M + 0.18 - 0.45), Y0, Y1 - Y0, w=0.9, edgeL='solid' if sd < 0 else 'none',
                         edgeR='solid' if sd > 0 else 'none', edgeW=0.16))
    OBJS.append(rail(sd * (M - 0.85), Y0, sd * (M - 0.85), Y1))
# --- cột đèn hai cần giữa dải phân cách ---
for y in range(Y1 - 20, Y0, -40):
    OBJS.append(obj('lamp', 0, y, 0, w=3, len=1, arms='two'))
# --- NÚT NHẬP: một vật 'merge' vẽ liền nhánh nhập, xương cá, đảo cỏ, làn tăng tốc (vạch dày liền → đứt), đoạn vát,
#     lề nhựa và hộ lan bên phải từ MỘT đường mép cong liền (không ghép mảnh nên vạch không gãy) ---
RAIL_TOP = 2.4                    # sau khi hết làn: hộ lan cách vạch mép cao tốc 2,4 m (lề cứng)
# lề cứng bên phải cao tốc: phủ nhựa cùng màu mặt đường (che vạch mép vỉa hè mặc định của đường), vẽ trước nút nhập
OBJS.append(ramp_obj(XEDGE + 0.1 + 1.3, Y0, Y1 - Y0, w=2.6))
OBJS.append(obj('merge', XEDGE, G0, 0, w=8, len=8, W=W, sh=SH, solid=G0 - Y_SOLID, dash=Y_SOLID - Y_DASH, taper=TAPER,
                thick=0.4, a0=RA0, a1=RA1, rlen=RLEN, gore=16, island=True, islandIn=1.0, rail=True, railTop=RAIL_TOP,
                railIsland=True))
OBJS.append(rail(XEDGE + RAIL_TOP, Y_DASH - TAPER, XEDGE + RAIL_TOP, Y0))   # hộ lan tiếp tục dọc lề cứng
# --- giá long môn bắc qua cả hai chiều, ngay sau chỗ nhập ---
GX0, GX1 = -(M + 7.4 + 2.6), XRAIL + 0.6
OBJS.append(obj('gantry', (GX0 + GX1) / 2, G0 - 48, 0, dir='up', span=round(GX1 - GX0, 2), alpha=1, arch=True,
                stopBack=0, ctrl=False,
                panels=[{"u": round((L1 + L2) / 2 - (GX0 + GX1) / 2, 2), "kind": "text", "icons": [], "arrow": "S",
                         "sid": "", "variant": "", "value": "", "text": "CẦN THƠ\n↑ 62 km", "bg": "green",
                         "w": 6.2, "h": 2.4, "light": "none"}]))
# --- ruộng lúa chia ô (12 × 11 m) bên phải; tránh nhánh nhập ---
def ramp_right_x(y):
    """Mép phải xa nhất của nhánh (gồm lề) quanh độ cao y; None nếu ngoài đoạn nhánh."""
    best = None
    for k in range(0, RLEN + 1, 2):
        x, yy = ramp_xy(k)
        if abs(yy - y) < 6:
            best = max(best or -1e9, x + W / 2 + SH)
    return best


i = 0
for yb in range(-270, Y1 - 10, 11):
    for col in range(3):
        x0 = XFIELD + col * 12.4
        xr = ramp_right_x(yb + 5.5)
        if yb + 11 > G0 + 2 and xr is not None and x0 < xr + 3:
            continue                                   # chỗ nhánh nhập đi qua
        if yb + 11 > G0 + 2 and xr is None and yb < G0 + RLEN + 10:
            continue
        OBJS.append(obj('field', round(x0 + 6, 2), yb + 5.5, 0, w=12, len=11, rows='h', shade=(i + col) % 2, dike=0.4))
    i += 1
# --- vài cây trên bờ ruộng sát hộ lan ---
for y in (-230, -160, -95, -30, 25):
    OBJS.append(obj('tree', XFIELD + 0.2, y, 0, size=0.55))

