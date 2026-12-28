"""Thầy Hiếu, bài riêng số 19 — Vượt xong: khi nào về làn? Xe chính là ô tô, quốc lộ 1 làn mỗi chiều, tim đường vàng ĐỨT, xe tải phía trước chạy 50 km/h.
TH1 vừa qua đầu xe tải đã tạt về: xe tải phanh gấp (không chạm). TH2 qua xe tải rồi vẫn chạy ở làn ngược chiều: gặp ô tô đối diện, hai xe phanh gấp (không chạm).
TH3 vượt, nhìn gương giữa thấy trọn đầu xe tải mới xi nhan phải, về làn."""
from thc import *

ROADS = [road('v1', 'v', 0, -620, 220, lanes=1, solid=0, center='dash')]
A = 1.75
OBJS = [obj('S', A, y) for y in (40, -60, -160)] + [obj('S', -A, y, 180) for y in (-20, -120, -220)]
for i in range(196):
    s = -1 if i % 2 else 1; q = (i * 37 % 100) / 100; yy = 215 - i * 4.2
    OBJS.append(obj('tree', round(s * (8.6 + 1.6 * q), 1), round(yy, 1), size=round(.9 + .3 * q, 2)))
OBJS += [obj('field', s * 19, y, 0, w=14, len=11, rows='h', shade=k % 2, dike=.4) for k, y in enumerate(range(-610, 215, 11)) for s in (-1, 1)]
V = []
VT, VX = 50, 78
XL = -1.6


def tai_(n, t0, y0, **kw):
    kw.setdefault('fx', [])
    return veh(f'{n}_t', 'xe tải bị vượt', 'truck', '#1f62c4', t0, [P(A, y0, VT), P(A, -610, VT)], keep=False, **kw)


def sau(n, t0, y0):
    return [xe(f'{n}_s{i}', 'xe đi sau xe tải', tp, A, y0 + d, A, -610, VT, t0, i=i + 2) for i, (tp, d) in enumerate((('car', 17), ('car', 31)))]


yt = lambda t, y0, t0: y0 - U(VT) * (t - t0)
# ---------- TH1: tạt về ngay ----------
T1 = 0
Y1 = 14.0
VE = 3.3                                               # bắt đầu tạt về
PH = VE + .55
yv = yt(VE, Y1, T1) - 6.6                              # đuôi xe chính vừa qua đầu xe tải chưa tới 1 m
V.append(tai_('l1', T1, Y1, brakeAt=PH, brakeTo=0, skid='on', skidFrom=0, skidTo=0, fx=[fx('horn', PH, 1.7), noi(PH + 1.1, 'Cắt đầu vậy trời!', 'angry', 'tl', 1.9)]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: vừa qua đầu xe tải đã tạt về', 'car', CHINH, T1, [P(XL, yv + U(VX) * VE, VX), P(XL, yv, VX, sig='R'), P(.3, yv - 10, 70, sig='R'), P(A, yv - 21, 58, sig='R'), P(A, yv - 30, 44), P(A, yv - 38, 34), P(A, -610, 32)], main=True, keep=False, fx=[noi(.8, 'Qua đầu rồi, về luôn', 'think', 'tl', 1.9), fx('x', PH + 1.2, 2.8)]))
V += [toi(f'l1_s{i}', 'car', A, yt(PH, Y1, T1) - quang_phanh(VT) + d, PH + 2.6 + .3 * i, VT, T1, i + 2) for i, d in enumerate((14, 23))]
P1 = round(PH + 2.7, 2)
# ---------- TH2: ở lì làn trái ----------
T2 = round(P1 + GAP3, 2)
Y2 = 14.0
PH2 = T2 + 5.4
y2 = yt(T2 + 1.6, Y2, T2) - U(VX) * (PH2 - T2 - 1.6)       # xe chính lúc phanh (1,6 giây: ngang đầu xe tải)
V.append(tai_('l2', T2, Y2))
V += sau('l2', T2, Y2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: vượt xong vẫn chạy ở làn trái', 'car', CHINH, T2, [P(XL, y2 + U(VX) * (PH2 - T2), VX), P(XL, -610, VX)], main=True, keep=False, **phanh(PH2), fx=[noi(T2 + 1.7, 'Đường trống, chạy luôn', 'think', 'tl', 1.9), fx('x', PH2 + 2.5, 2.8)]))
yn = y2 - quang_phanh(VX) - 2.2 - 3.6 - 2.2 - quang_phanh(64)
V.append(veh('l2_n', 'xe ngược chiều phanh gấp', 'car', '#c9a227', T2, [P(-A, yn - U(64) * (PH2 - T2), 64), P(-A, 215, 64)], keep=False, **phanh(PH2), fx=[fx('horn', PH2 - .2, 1.8), noi(PH2 + 1.6, 'Lấn làn kìa!', 'angry', 'tl', 1.8)]))
P2 = round(PH2 + 2.9, 2)
# ---------- TH3: thấy trọn đầu xe tải trong gương ----------
T3 = round(P2 + GAP3, 2)
Y3 = 14.0
QUA = T3 + 1.7                                         # ngang đầu xe tải
G3 = QUA + .9
SA = QUA + 3.1                                         # xe tải đã ở sau chừng 20 m
ys = yt(QUA, Y3, T3) - U(VX) * (SA - QUA)
V.append(tai_('l3', T3, Y3)); V += sau('l3', T3, Y3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: thấy trọn đầu xe tải trong gương mới về', 'car', CHINH, T3, [P(XL, ys + U(VX) * (SA - T3), VX), P(XL, ys + U(VX) * 1.2, VX, sig='R'), P(XL, ys, VX, sig='R'), P(.1, ys - 22, VX, sig='R'), P(A, ys - 42, VX, sig='R'), P(A, ys - 52, 72), P(A, -610, 66)], main=True, keep=False,
             fx=[nhin(G3, round(SA - G3 + .2, 2), 'guong', 'both'), noi(SA + .1, 'Thấy trọn đầu xe rồi', 'say', 'tl', 1.9), fx('v', SA + 2.6, 2.8)]))
V.append(xe('l3_n', 'xe ngược chiều còn xa', 'car', -A, ys - 42 - 52 - U(60) * (SA + 1.9 - T3), -A, 215, 60, T3, i=4))
P3 = round(SA + 3.0, 2)
T4 = round(P3 + GAP3, 2)
Z = 30
CUES = [bam(0, Z, 'r1'), cue(PH + .6, .5, yt(PH, Y1, T1) - 26, 26, 2.2), bam(T2, 26, 'r2'), bam(T3, 26, 'r3')]
ZOOMS = [khung_nguy('z1', VE - .9, 1.9, 'l1_t', 'SÁT ĐẦU XE TẢI', mag=1.4, px=77, py=80), khung_nguy('z2', PH2 - 1.8, 1.8, 'l2_n', 'XE NGƯỢC CHIỀU', mag=1.6, px=77, py=80),
         nhin_sau('z3', G3 + .1, round(SA - G3 + .6, 2), 'l3_t', 'bam_duoi', 'CÓ XE TẢI', px=26, py=33)]
POPS = [(P1, 'Vừa qua đầu đã về là quá sớm', 'Xe tải nặng, phanh lâu hơn xe con nhiều.'), (P2, 'Vượt xong mà ở lại làn trái', 'Hai xe lao vào nhau gần 40 mét mỗi giây.'), (P3, 'Thấy trọn đầu xe rồi hãy về', 'Nhìn gương giữa, xi nhan phải, về làn từ từ.')]
LUAT = ('Vượt xe rồi về làn lúc nào?', '• Theo luật, có xe ngược chiều thì không được vượt.\n• Thấy trọn đầu xe bị vượt trong gương mới về.\n• Xi nhan phải, về làn từ từ, không phanh gấp.', 'Luật TTATGTĐB 2024')
if __name__ == '__main__':
    ket('VƯỢT XONG: KHI NÀO VỀ LÀN?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('la')); xong(.42, 0)
    S = json.load(open('canh.json', encoding='utf8')); S['map'].update(tiles=False, sideColor='#a99a72'); save(S, 'canh.json')      # lề đất
    print('P', P1, P2, P3, 'PH', PH, PH2, 'SA', SA)
# Không sinh nhà cây (có cây, ruộng sẵn)
