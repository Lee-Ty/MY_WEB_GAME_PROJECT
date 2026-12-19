"""Video 38 — Xe tải bò 70 km/h trên cao tốc, rình vượt (reel Lái Lụa 1155235820180154, 99K view).
Cao tốc 2 làn mỗi chiều, tối đa 100, tối thiểu 60. Xe tải chạy 70 ở làn phải, làn trái xe nối đuôi chạy nhanh.
TH1 bám đuôi xe tải 12 m chờ khe vượt: camera đo khoảng cách. TH2 giữ xa hơn nhưng lách trái không nhìn gương, cắt đầu xe làn trái.
TH3 cách 55 m, nhìn gương trái, chờ xe làn trái qua hẳn, xi nhan rồi mới sang làn vượt."""
from cao_toc import *

ROADS, OBJS, B = cao_toc(Y0=-700, Y1=300, gia=(-100,))
TK = '#7d8590'
V = []


def nen_trai(n, t0, ys):
    return [xe(f'{n}_f{i}', 'xe làn trái chạy nhanh', 'car', L1, y, L1, -700, 95, t0, i=i + 2) for i, y in enumerate(ys)]


def nguoc(n, t0):
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car', -L2 if i % 2 else -L1, -240 - 60 * i, -L2 if i % 2 else -L1, 300, 90, t0, i=i) for i in range(3)]


# ---------- TH1: bám đuôi 12 m ----------
V += nguoc('l1', 0) + nen_trai('l1', 0, (40, 6, -30))
V.append(xe('l1_tk', 'xe tải bò 70 km/h', 'truck', L2, 0, L2, -700, 70, 0, mau=TK))
V.append(veh('r1', 'TRƯỜNG HỢP 1: bám đuôi xe tải 12 m', 'car', CHINH, 0, [P(L2, 17.7, 70), P(L2, -700, 70)], main=True, keep=False,
             fx=[thuoc(1.0, 7.4, 'l1_tk'), thuoc_chuan(3.0, 5.4, 55), noi(1.4, 'Bám sát, có khe là vượt!', 'think', 'tl'),
                 camphat(6.0, 'ĐÃ GHI HÌNH: KHÔNG GIỮ KHOẢNG CÁCH'), fx('x', 7.0, 3.0)]))
P1 = 8.6
# ---------- TH2: lách trái không nhìn gương ----------
T2 = P1 + GAP
V += nguoc('l2', T2) + nen_trai('l2', T2, (10, -40))
V.append(xe('l2_tk', 'xe tải bò 70 km/h', 'truck', L2, 0, L2, -700, 70, T2, mau=TK))
V.append(veh('l2_f', 'xe làn trái đang tới', 'car', COL[2], T2, [P(L1, 86, 100), P(L1, -700, 100)], keep=True,
             skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 3.3, brakeTo=T2 + 4.6, fx=[fx('horn', T2 + 3.2, 1.2), noi(T2 + 3.4, 'Lách không nhìn à?!', 'angry', 'bl', 2.4)]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: lách trái không nhìn gương', 'car', CHINH, T2,
             [P(L2, 37.7, 70), P(L2, -12, 70, sig='L'), P(L1, -40, 76), P(L1, -700, 84)], main=True, keep=False,
             fx=[fx('x', T2 + 5.0, 3.0)]))
P2 = T2 + 7.0
# ---------- TH3: cách 55 m, nhìn gương, chờ xe qua mới sang ----------
T3 = P2 + GAP
G3 = T3 + 5.8
YG = 60.7 - 70 / 3.6 * (G3 - T3)
V += nguoc('l3', T3) + nen_trai('l3', T3, (-60,))
V.append(xe('l3_tk', 'xe tải bò 70 km/h', 'truck', L2, 0, L2, -700, 70, T3, mau=TK))
V.append(xe('l3_f', 'xe làn trái đang tới', 'car', L1, 102.5, L1, -700, 100, T3, i=4))
V.append(veh('r3', 'TRƯỜNG HỢP 3: giữ 55 m, nhìn gương, chờ xe qua', 'car', CHINH, T3,
             [P(L2, 60.7, 70), P(L2, YG, 70, sig='L'), P(L2, YG - 14, 72, sig='L'), P(L1, YG - 40, 82), P(L1, -700, 98)], main=True, keep=False,
             fx=[thuoc(T3 + .6, 4.6, 'l3_tk', 'xanh'), thuoc_chuan(T3 + 2.4, 2.8, 55), nhin(T3 + 1.2, 4.6, 'guong', 'left'), fx('v', G3 + 2.6, 3.0)]))
P3 = G3 + 4.2
T4 = P3 + GAP
ZM = 25
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [khung_nguy('z2', T2 + 2.2, 2.4, 'l2_f', 'XE LÀN TRÁI ĐANG TỚI 100 KM/H', px=27, py=30),
         nhin_sau('z3', T3 + 1.2, 4.6, 'l3_f', 'chuyen_trai', 'CÓ XE TỚI')]
POPS = [(P1, 'Bám đuôi xe tải 12 m chờ vượt', 'Ở 70 km/h phải cách xe trước ít nhất 55 m. Bám sát còn che hết tầm nhìn phía trước.'),
        (P2, 'Lách trái mà không nhìn gương', 'Xe làn trái chạy nhanh hơn 30 km/h, phải phanh gấp vì bị cắt đầu.'),
        (P3, 'Giữ 55 m, nhìn gương, chờ xe qua', 'Khe trống rồi mới xi nhan, sang làn trái, vượt trong tốc độ cho phép.')]
LUAT = ('Muốn vượt: giữ khoảng cách trước đã',
        '• 60 – 80 km/h: cách xe trước tối thiểu 55 m.\n• Trước khi sang làn: nhìn gương, xi nhan, đủ khe trống.\n• Vượt bên trái, không quá tốc độ tối đa.',
        'Thông tư 38/2024/TT-BGTVT · Điều 11 · Luật TTATGTĐB 2024 · Điều 13')
ket('XE TẢI BÒ CAO TỐC: VƯỢT SAO?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v38.json', B=B)
