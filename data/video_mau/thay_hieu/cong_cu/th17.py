"""Thầy Hiếu, bài riêng số 17 — Đi chậm: ở làn trái được không? Xe chính là ô tô, cao tốc 2 làn mỗi chiều.
TH1 chạy 60 km/h ở làn trái: hàng xe phía sau dồn lại, xe đầu nháy đèn, một xe vượt bên phải. TH2 thấy xe sau nháy đèn, sang phải ngay mà không nhìn: xe làn phải 80 km/h phanh gấp.
TH3 nhìn gương phải, chờ xe làn phải qua, xi nhan, sang làn phải; hàng xe phía sau đi qua."""
from cao_toc import *
from thc import *
from th15 import nguoc_ct

LE = 3.2
ROADS, OBJS, B_ = cao_toc(Y0=-900, Y1=420, le=LE)
OBJS += [obj('S', x, y) for x in (L1, L2) for y in (60, -60, -180)]
V = []
VC = 60
y = lambda t, y0, t0, v: y0 - U(v) * (t - t0)


def don(id, i, t0, y0, tdon, ho, v=84, t_di=0, **kw):
    """Xe làn trái chạy v, tới sau lưng thì giảm về VC lúc tdon, cách nhau đều. Trả về xe."""
    yc = y(tdon, y0, t0, VC) + ho                       # tâm lúc đã giảm xong
    p = [P(L1, yc + 14 + U(v) * (tdon - t0 - 14 / U(72)), v), P(L1, yc + 14, v), P(L1, yc, 72), P(L1, yc - 6, VC)]
    if t_di: q = yc - U(VC) * (t_di - tdon); p += [P(L1, q, VC), P(L1, q - 25, 76), P(L1, -890, 88)]
    else: p += [P(L1, -890, VC)]
    return veh(id, 'xe làn trái bị dồn', 'car', COL[(i * 3 + 1) % 8], t0, p, v0=v, keep=False, **kw)


# ---------- TH1: ôm làn trái ----------
T1 = 0
Y1 = 40.0
V += nguoc_ct('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy 60 km/h ở làn trái', 'car', CHINH, T1, [P(L1, Y1, VC), P(L1, -890, VC)], main=True, keep=False, fx=[noi(.8, 'Đi chậm cho an toàn', 'think', 'tl', 1.9), fx('x', 6.4, 2.8)]))
V += [don('l1_a', 0, T1, Y1, 1.6, 15, fx=[fx('flash', 3.0, 1.4, mode='two', bright='mid'), noi(3.2, 'Cho xin đường với', 'angry', 'tl', 1.8)]), don('l1_b', 1, T1, Y1, 2.3, 28), don('l1_c', 2, T1, Y1, 3.1, 41)]
V.append(veh('l1_v', 'xe sốt ruột vượt bên phải', 'car', '#c9a227', T1, [P(L2, Y1 + 62, 82), P(L2, -890, 84)], keep=False, fx=[fx('horn', 5.2, .8)]))
P1 = 7.0
# ---------- TH2: sang phải không nhìn ----------
T2 = round(P1 + GAP3, 2)
RE = T2 + 3.4
PH = RE + .5
Y2 = 40.0
V += nguoc_ct('l2', T2)
yr = y(RE, Y2, T2, VC)
V.append(veh('r2', 'TRƯỜNG HỢP 2: nhường nhưng sang phải không nhìn', 'car', CHINH, T2, [P(L1, Y2, VC), P(L1, yr, VC, sig='R'), P(L1 + 1.8, yr - 11, VC, sig='R'), P(L2, yr - 24, VC, sig='R'), P(L2, yr - 40, 62), P(L2, -890, 62)], main=True, keep=False, fx=[noi(T2 + 1.9, 'Rồi, tránh liền đây', 'think', 'tl', 1.7), fx('x', PH + 2.2, 2.8)]))
V += [don('l2_a', 0, T2, Y2, T2 + 1.2, 14, t_di=RE + 2.2, fx=[fx('flash', T2 + 1.5, 1.4, mode='two', bright='mid')]), don('l2_b', 1, T2, Y2, T2 + 1.8, 27, t_di=RE + 2.8)]
V.append(veh('l2_p', 'xe làn phải phanh gấp', 'car', '#c9a227', T2, [P(L2, y(PH, Y2, T2, VC) + 10.5 + U(84) * (PH - T2), 84), P(L2, -890, 84)], keep=False, **phanh(PH, PH + 1.7), fx=[fx('horn', PH, 1.3), noi(PH + 1.0, 'Tạt đầu vậy trời!', 'angry', 'br', 1.9)]))
P2 = round(PH + 2.7, 2)
# ---------- TH3: nhìn gương, chờ, sang phải ----------
T3 = round(P2 + GAP3, 2)
Y3 = 40.0
G3 = T3 + 1.5
QUA = T3 + 4.6                                         # xe làn phải qua mặt
SA = QUA + 1.0
V += nguoc_ct('l3', T3)
ys = y(SA, Y3, T3, VC)
V.append(veh('r3', 'TRƯỜNG HỢP 3: nhìn gương, xi nhan, về làn phải', 'car', CHINH, T3, [P(L1, Y3, VC), P(L1, y(G3 + .6, Y3, T3, VC), VC, sig='R'), P(L1, ys, VC, sig='R'), P(L1 + 1.75, ys - 17, VC, sig='R'), P(L2, ys - 36, VC, sig='R'), P(L2, ys - 44, VC), P(L2, -890, VC)], main=True, keep=False,
             fx=[noi(T3 + .3, 'Chậm thì về phải', 'say', 'tl', 1.4), nhin(G3, round(QUA - G3 + .25, 2), 'guong', 'right'), fx('v', SA + 3.0, 2.8)]))
V += [don('l3_a', 0, T3, Y3, T3 + 2.2, 17, t_di=SA + 2.4), don('l3_b', 1, T3, Y3, T3 + 3.0, 31, t_di=SA + 3.0), don('l3_c', 2, T3, Y3, T3 + 3.8, 45, t_di=SA + 3.6)]
V.append(veh('l3_p', 'xe làn phải đi qua trước', 'car', '#c9a227', T3, [P(L2, y(QUA, Y3, T3, VC) + 1 + U(84) * (QUA - T3), 84), P(L2, -890, 84)], keep=False))
P3 = round(SA + 3.4, 2)
T4 = round(P3 + GAP3, 2)
Z = 27
CUES = [bam(0, 24, 'r1'), bam(T2, Z, 'r2'), bam(T3, Z, 'r3')]
ZOOMS = [khung_nguy('z1', 2.8, 2.2, 'l1_a', 'XE SAU NHÁY ĐÈN', mag=1.6, px=77, py=80), khung_nguy('z2', RE - 1.0, 1.8, 'l2_p', 'XE LÀN PHẢI 80 KM/H', mag=1.6, px=77, py=80),
         nhin_sau('z3', G3 + .1, round(QUA - G3 + .25, 2), 'l3_p', 'chuyen_phai', 'CÓ Ô TÔ', px=25)]
POPS = [(P1, 'Đi chậm ở làn trái là cản đường', 'Xe sau phải vượt bên phải, dễ đâm nhau.'), (P2, 'Nhường vội mà không nhìn', 'Nhường xe sau lại cắt đầu xe bên cạnh.'), (P3, 'Nhìn gương, xi nhan, về bên phải', 'Vượt xong cũng về phải, đừng ở mãi làn trái.')]
LUAT = ('Đi chậm thì đi làn nào?', '• Theo luật, đi chậm hơn thì đi về bên phải.\n• Mỗi lần chỉ chuyển sang một làn liền kề.\n• Xi nhan, đủ khoảng cách an toàn mới sang.', 'Luật TTATGTĐB 2024 · Điều 13')
if __name__ == '__main__':
    ket('ĐI CHẬM: Ở LÀN TRÁI ĐƯỢC À?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', B=B_, sua=sua_('cham')); xong(.42, 0)
    print('P', P1, P2, P3, 'RE', RE, 'SA', SA)
# Không sinh nhà cây (cao tốc có ruộng sẵn)
