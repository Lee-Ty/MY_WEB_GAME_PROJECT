"""Nền cao tốc dùng chung cho các cảnh 33, 38, 41, 42, 45 (rút từ nen23.py, bỏ nút nhập).
2 làn mỗi chiều, dải phân cách 4 m (cây bụi, lề nhựa, hộ lan, đèn hai cần), lề cứng phải, hộ lan, ruộng hai bên."""
import math
from t20 import *
from bien import *

M = 2.0
L1, L2 = M + 1.75, M + 5.25          # 3,75 / 7,25
XEDGE = M + 7.0                      # vạch mép phải 9,0


def ramp_obj(x_top, y_top, length, **kw):
    d = dict(w=3.5, len=length, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=0.18, edgeWL=0, shoulder=0,
             verge='none', gore=0, island=False)
    d.update(kw)
    return obj('ramp', x_top, y_top + length / 2, 0, **d)


def rail(x0, y0, x1, y1):
    L = math.hypot(x1 - x0, y1 - y0)
    r = math.degrees(math.atan2(x1 - x0, -(y1 - y0)))
    return obj('rail', (x0 + x1) / 2, (y0 + y1) / 2, round(r, 3), w=0.5, len=round(L, 2), post=2)


def cao_toc(Y0=-900, Y1=400, le=2.6, gia=(), toc=(100, 60), ruong=True, ray_phai=True):
    """Trả về ROADS, OBJS, B (kho biển tự vẽ). gia: các y đặt giá long môn biển tốc độ (chiều đi lên)."""
    ROADS = [road('v1', 'v', 0, Y0, Y1, lanes=2, solid=0, lane='dash', center='none', median='large', medW=2 * M, medStyle='hedge')]
    O = []
    for sd in (1, -1):
        O.append(ramp_obj(sd * (M + 0.18 - 0.45), Y0, Y1 - Y0, w=0.9, edgeL='solid' if sd < 0 else 'none',
                          edgeR='solid' if sd > 0 else 'none', edgeW=0.16))
        O.append(rail(sd * (M - 0.85), Y0, sd * (M - 0.85), Y1))
        O.append(ramp_obj(sd * (XEDGE + le / 2), Y0, Y1 - Y0, w=le, edgeL='solid' if sd > 0 else 'none', edgeR='solid' if sd < 0 else 'none',
                          edgeW=0.16))
        if ray_phai or sd < 0:
            O.append(rail(sd * (XEDGE + le + .3), Y0, sd * (XEDGE + le + .3), Y1))
    for y in range(Y1 - 20, Y0, -40):
        O.append(obj('lamp', 0, y, 0, w=3, len=1, arms='two'))
    if ruong:
        xf = XEDGE + le + 1.0
        for sd in (1, -1):
            for i, yb in enumerate(range(Y0 + 10, Y1 - 10, 11)):
                for col in range(2):
                    x = sd * (xf + 6 + col * 12.4)
                    O.append(obj('field', round(x, 2), yb + 5.5, 0, w=12, len=11, rows='h', shade=(i + col) % 2, dike=0.4))
    B = KhoBien()
    for k, y in enumerate(gia):
        gx0, gx1 = -(XEDGE + le + 1.0), XEDGE + le + 1.0
        o = bang_ghep(B, f'xtd{k}', 'TỐC ĐỘ', bien_toc_do(*toc), (L1 + L2) / 2, 4.4, (gx0 + gx1) / 2)
        O.append(gia_long_mon(gx0, gx1, y, o))
    return ROADS, O, B
