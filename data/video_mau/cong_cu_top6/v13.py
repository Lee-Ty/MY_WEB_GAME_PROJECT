# Video 13 — Từ đường nhánh nhập cao tốc (dựng theo reel mẫu 1693940575461227, đo trên khung 540×960 ≈ 21 px/m)
# Bố cục (theo mẫu):
#  - Cao tốc 2 làn mỗi chiều (làn 3,5 m). Dải phân cách 4 m giữa hai vạch mép trắng: lề nhựa 0,8 m, hộ lan hai bên,
#    dải cỏ trồng cây bụi dày; cột đèn hai cần ở giữa, cách 40 m.
#  - Nhánh nhập 1 làn vào từ dưới phải, xiên 9° ở chỗ nhập, lề nhựa 1 m; vùng xương cá tam giác 16 m + đảo cỏ mũi tròn;
#    hộ lan dọc mép cao tốc cạnh đảo.
#  - Làn tăng tốc: vạch dày 0,4 m LIỀN 35 m → vạch dày ĐỨT 95 m (nét 2,6 m, chu kỳ 5,5 m) → vát chéo 40 m hết làn;
#    bên phải: vạch mép mảnh, lề nhựa 1 m, hộ lan (đi theo cả đoạn vát), bờ đất, ruộng lúa chia ô có bờ.
#  - Giá long môn biển xanh "TP. HỒ CHÍ MINH ↑ 35 km" bắc qua cả hai chiều, ngay sau chỗ nhập.
# TH1 nhập ngay qua vạch liền khi còn chậm (~35 km/h); TH2 đã tăng tốc (~75) + xi nhan nhưng vẫn qua vạch liền;
# TH3 chạy tiếp, để xe tải vượt, nhập ở vạch đứt. Mọi xe ≤ 80 km/h. Không xe nào đè vùng xương cá.
from gen_common import *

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
Y0, Y1 = -700, 230              # đầu, cuối cao tốc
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
                         "sid": "", "variant": "", "value": "", "text": "TP. HỒ CHÍ MINH\n↑ 35 km", "bg": "green",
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

COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
TRUCK = '#1f62c4'


def bg(n, t0):
    """Dòng xe trên cao tốc (≤ 80 km/h): chiều đi lên làn trong, chiều đi xuống hai làn."""
    V = []
    for k, (y, vv) in enumerate([(95, 80), (25, 80), (-45, 80), (-125, 80)]):
        V.append(veh(f'{n}_u{k}', 'xe chạy làn trong cao tốc', 'car', COL[(k * 2 + 1) % 6], t0,
                     [P(L1, y, vv), P(L1, Y0, vv)], keep=False))
    for k, (x, y, vv) in enumerate([(-L1, -120, 80), (-L2, -60, 76), (-L1, -10, 80), (-L2, 40, 76)]):
        V.append(veh(f'{n}_d{k}', 'xe chiều ngược lại', 'car' if k != 1 else 'truck', COL[(k + 2) % 6], t0,
                     [P(x, y, vv), P(x, Y1, vv)], keep=False))
    return V


def truck(id, t0, y0, fxs, keep=False, **kw):
    return veh(id, 'xe tải đang chạy 80 km/h', 'truck', TRUCK, t0, [P(L2, y0, 80), P(L2, Y0, 80)], keep=keep,
               fx=fxs, **kw)


V = []
# ---------- TH1: vừa tới chỗ nhập đã cắt qua vạch liền, còn chậm ----------
V += bg('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: nhập ngay khi còn chậm, qua vạch liền', 'car', '#e8503a', 0,
             [P(*ramp_xy(34), 52), P(*ramp_xy(12), 50), P(LA, G0 - 1, 44), P(LA, G0 - 7, 38), P(L2, G0 - 22, 35),
              P(L2, G0 - 40, 40), P(L2, G0 - 80, 60), P(L2, Y0, 80)], main=True, keep=False, fx=[fx('x', 6.2, 3.0)]))
V.append(truck('l1_tk', 0, 152, [fx('horn', 5.3, 1.0),
                                  fx('talk', 5.6, 2.4, text='Nhập kiểu gì thế!!!', style='angry', side='tl', size=1,
                                     dx=0, dy=0)], skid='on', skidFrom=0, skidTo=0, brakeAt=5.2, brakeTo=5.9,
               keep=True))   # sau khi nhả phanh giữ khoảng cách với xe đỏ đang chạy chậm phía trước
# ---------- TH2: đã tăng tốc, đã xi nhan, nhưng sang làn khi vạch còn LIỀN ----------
T2 = 11.0
V += bg('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: tăng tốc, xi nhan nhưng nhập qua vạch liền', 'car', '#e8503a', T2,
             [P(*ramp_xy(20), 62), P(LA, G0 - 1, 66), P(LA, G0 - 14, 74, sig='L'), P(LA, G0 - 20, 75, sig='L'),
              P(L2, G0 - 34, 75), P(L2, Y0, 80)], main=True, keep=False, fx=[fx('x', T2 + 4.6, 3.0)]))
V.append(truck('l2_tk', T2, 100, [fx('horn', T2 + 3.4, 1.0),
                                   fx('talk', T2 + 3.7, 2.4, text='Vạch liền mà!', style='angry', side='tl', size=1,
                                      dx=0, dy=0)], skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 3.2,
               brakeTo=T2 + 4.1))
# ---------- TH3: chạy tiếp trong làn tăng tốc, để xe tải vượt, nhập ở đoạn vạch ĐỨT ----------
T3 = 22.0
V += bg('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: chạy hết vạch liền, nhường xe tải, nhập ở vạch đứt', 'car', '#e8503a', T3,
             [P(*ramp_xy(20), 60), P(LA, G0 - 1, 64), P(LA, Y_SOLID, 68), P(LA, -30, 72, sig='L'),
              P(LA, -45, 76, sig='L'), P(L2, -62, 78, sig='L'), P(L2, -80, 80), P(L2, Y0, 80)],
             main=True, keep=False, fx=[fx('look', T3 + 3.0, 2.4, side='left'), fx('v', T3 + 7.4, 3.0)]))
V.append(truck('l3_tk', T3, 58, []))

POPS = [
    pop('p1', 7.0, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Nhập ngay qua vạch liền khi còn chậm',
        'Xe trên cao tốc đang chạy 80 km/h. Chen vào với 35 km/h buộc xe tải phía sau phải phanh gấp.'),
    pop('p2', T2 + 5.4, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Đã tăng tốc, đã xi nhan, vẫn nhập qua vạch liền',
        'Vạch dày liền là chưa được nhập. Chen trước xe tải đang ở ngay bên là ép xe đang có quyền đi.'),
    pop('p3', T3 + 7.8, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Chạy hết vạch liền, nhường xe tải, nhập ở vạch đứt',
        'Tăng tốc bằng dòng xe, xi nhan, để xe tải qua trước, tới đoạn vạch đứt mới nhập vào phía sau.'),
    pop('p4', 34.2, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Nhập cao tốc: chạy hết làn tăng tốc',
        '• Xi nhan, tăng tốc trong làn tăng tốc cho bằng dòng xe.\n• Nhường xe đang chạy trên cao tốc.\n• Chỉ nhập ở đoạn vạch đứt, không đè vạch liền, không đè xương cá.',
        law='Luật TTATGTĐB 2024 · quy định về đường cao tốc' + LAWNOTE),
]
CUTS = [cut('c1', 0.35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'),
        cut('c4', 33.8, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 0, 0, 42, mode='follow', vid='r1'), cue(T2, 0, 0, 42, mode='follow', vid='r2'),
        cue(T3, 0, 0, 42, mode='follow', vid='r3')]
ZOOMS = [zoom('z1', 0.6, 2.4, XEDGE + 0.8, G0 + 6, caption='XƯƠNG CÁ: KHÔNG ĐƯỢC ĐÈ', color='#ffd21f'),
         zoom('z2', T2 + 2.4, 2.4, 0, 0, caption='VẠCH LIỀN', color='#ff4d4f', target='r2'),
         zoom('z3', T3 + 5.0, 2.4, 0, 0, caption='VẠCH ĐỨT: ĐƯỢC NHẬP', color='#2fd17a', target='r3')]
S = scene('LÊN CAO TỐC, NHẬP LÀN LÚC NÀO?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (34.4, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, 40.2)
S['camera']['offY'] = 3
S['caseBar'] = {'on': True}
S['map'].update({'tiles': False, 'sideColor': '#5a5d63', 'groundColor': '#9a9b6e', 'hideNames': True, 'autoScene': False})
save(S, 'raw/video13.json')
print('ok', len(V), 'vật', len(OBJS))
# Cảnh này dựng đủ cảnh vật bằng tay (ruộng, hộ lan, đèn, cây): KHÔNG chạy cityFill. Bản cuối = raw/video13.json.
