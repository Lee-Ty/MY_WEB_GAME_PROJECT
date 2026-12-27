"""Thầy Hiếu, bài riêng số 15 — Chạy cạnh xe container: sao nguy? Xe chính là ô tô, cao tốc 2 làn mỗi chiều. Xe container đầu Mỹ, thùng 40 feet ở làn phải (L2), xe chính ở làn trái (L1).
TH1 chạy song song cạnh thùng rất lâu: tài xế không thấy, container sang trái, xe chính phanh gấp. TH2 container đã xi nhan mà vẫn tăng tốc chen lên: bị ép, quệt hông.
TH3 ở phía sau, giữ khoảng cách, chờ container sang xong và ổn định, xi nhan, vượt dứt khoát bằng làn trống. """
from cao_toc import *
from thc import *

LE = 3.2
ROADS, OBJS, B_ = cao_toc(Y0=-900, Y1=420, le=LE)
V = []
VC = 60


def nguoc_ct(n, t0):
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car' if i % 3 else 'truck', -L2 if i % 2 else -L1, -560 + 46 * i + (15 if i % 2 else 0), -L2 if i % 2 else -L1, 415, 72 if i % 2 else 78, t0, i=i) for i in range(16)]


def cont(id, t0, pts, **kw):
    return veh(id, 'xe container', 'container', '#f2f4f6', t0, pts, cont='40', cab='us', boxColor='#2f6fa8', keep=False, **kw)


# ---------- TH1: chạy song song trong điểm mù ----------
T1 = 0
S1 = 3.6                                               # container bắt đầu sang trái
Y1 = 60.0
y = lambda t, y0, t0, v: y0 - U(v) * (t - t0)
ys = y(S1, Y1, T1, VC)
V += nguoc_ct('l1', T1)
V.append(cont('l1_c', T1, [P(L2, Y1, VC), P(L2, ys + 8, VC, sig='L'), P(L2, ys, VC, sig='L'), P(5.0, ys - 24, VC, sig='L'), P(L1, ys - 46, VC, sig='L'), P(L1, -890, VC)]))
PH1 = S1 + .55
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy song song cạnh thùng xe container', 'car', CHINH, T1, [P(L1, Y1 + 12.5, VC), P(L1, -890, VC)], main=True, keep=False, **phanh(PH1), fx=[noi(.8, 'Đi song song cho an tâm', 'think', 'tl', 1.9), fx('horn', PH1 + .1, 1.2), fx('x', PH1 + 2.2, 2.8)]))
V += [xe('l1_a', 'xe đi trước', 'car', L1, Y1 - 60, L1, -890, 66, T1, i=3)]
P1 = round(PH1 + 2.6, 2)
# ---------- TH2: đang xi nhan mà vẫn chen ----------
T2 = round(P1 + GAP3, 2)
S2 = T2 + 3.0
CH = T2 + 5.2
Y2 = 60.0
ys2 = y(S2, Y2, T2, VC)
V += nguoc_ct('l2', T2)
V.append(cont('l2_c', T2, [P(L2, Y2, VC), P(L2, y(T2 + 1.2, Y2, T2, VC), VC, sig='L'), P(L2, ys2, VC, sig='L'), P(5.2, ys2 - 24, VC, sig='L'), P(L1, ys2 - 46, VC, sig='L'), P(L1, -890, VC)], **phanh(CH + .1), fx=[fx('horn', CH - .6, 1.2)]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: xe container đang xi nhan mà vẫn tăng tốc chen', 'car', CHINH, T2, [P(L1 - .1, y(CH, Y2, T2, VC) + 5 + U(76) * (CH - T2), 76), P(L1 - .1, -890, 76)], main=True, keep=False, fx=[noi(T2 + 1.5, 'Vượt nhanh là kịp', 'think', 'tl', 1.8), fx('x', CH + 1.4, 2.8)]))
P2 = round(CH + 2.3, 2)
# ---------- TH3: ở phía sau, chờ, vượt dứt khoát ----------
T3 = round(P2 + GAP3, 2)
Y3 = 60.0
S3 = T3 + 1.6                                          # container sang trái vượt xe tải chậm rồi về phải
ON = T3 + 5.4                                          # container đã nằm hẳn làn phải
VU = ON + .6                                           # vượt
a3 = lambda t: y(t, Y3, T3, VC)
V += nguoc_ct('l3', T3)
V.append(cont('l3_c', T3, [P(L1, Y3, VC, sig='R'), P(L1, a3(S3), VC, sig='R'), P(5.6, a3(S3) - 26, VC, sig='R'), P(L2, a3(S3) - 50, VC, sig='R'), P(L2, a3(S3) - 60, VC), P(L2, -890, VC)]))
yr = Y3 + 12.2 + 2.2 + 26
V.append(veh('r3', 'TRƯỜNG HỢP 3: giữ khoảng cách phía sau, vượt dứt khoát', 'car', CHINH, T3, [P(L1, yr, VC), P(L1, yr - U(VC) * (VU - T3), VC), P(L1, yr - U(VC) * (VU - T3) - 30, 84), P(L1, -890, 90)], main=True, keep=False, nhaGa=True,
             fx=[thuoc(T3 + .8, 3.2, 'l3_c', 'xanh', chu='CÁCH XE CONTAINER'), noi(T3 + 1.4, 'Chờ xe lớn về làn đã', 'say', 'tl', 2.0), fx('flash', ON + .1, 1.0, mode='two', bright='mid'), noi(ON + .5, 'Vượt một mạch', 'say', 'tl', 1.8), fx('v', VU + 3.4, 2.8)]))
P3 = round(VU + 3.8, 2)
T4 = round(P3 + GAP3, 2)
Z = 27
CUES = [bam(0, Z, 'r1'), bam(T2, Z, 'l2_c'), bam(T3, 21, 'r3'), bam(VU + .4, 24, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', 1.6, 1.8, 'r1', 'TÀI XẾ KHÔNG THẤY BẠN', mag=1.7, px=77, py=80),
         khung_nguy('z2', T2 + 1.4, 2.2, 'l2_c', 'XI NHAN TRÁI RỒI', mag=1.5, px=77, py=80)]
POPS = [(P1, 'Cạnh thùng xe là chỗ khuất nhất', 'Không thấy gương xe kia là họ không thấy bạn.'), (P2, 'Xe lớn xi nhan thì nhường', 'Thùng dài, đang sang làn khó dừng lại.'), (P3, 'Ở hẳn phía sau, hoặc vượt hẳn', 'Đừng chạy song song với xe lớn.')]
LUAT = ('Chạy gần xe container thế nào?', '• Theo luật, chỉ chuyển làn khi đủ khoảng cách an toàn.\n• Không chạy song song trong điểm mù của xe lớn.\n• Thấy xe lớn xi nhan thì giảm tốc, nhường chỗ.', 'Luật TTATGTĐB 2024 · Điều 13')
if __name__ == '__main__':
    ket('CHẠY CẠNH CONTAINER: SAO NGUY?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', B=B_, sua=sua_('ngoc')); xong(.42, 2)
    print('P', P1, P2, P3, 'CH', CH, 'VU', VU)
# Không sinh nhà cây (cao tốc có ruộng sẵn)
