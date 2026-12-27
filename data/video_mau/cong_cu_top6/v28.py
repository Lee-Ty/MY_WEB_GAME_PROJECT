"""Video 28 — Biển cấm quay đầu (reel Lái Lụa 1521223456591399, 1,8M view).
Đường 2 làn mỗi chiều, vạch vàng liền đôi ở giữa. Ngã tư J1 (y=0) có biển P.124a cấm quay đầu; ngã tư J2 (y=-80) không cấm.
TH1 quay đầu ngay ở J1 dưới biển cấm. TH2 qua J1 rồi quay đầu giữa đường, cắt vạch vàng liền đôi.
TH3 tới J2 rẽ phải vào đường ngang, quay đầu ở đoạn tim vạch đứt, ra ngã tư rẽ trái (người dùng chọn, 17/12/2026)."""
from t20 import *

L1, L2 = 1.75, 5.25
J2 = -80
ROADS = [road('v1', 'v', 0, -240, 160, lanes=2, solid=40, lane='dash'),
         road('h1', 'h', 0, -80, 80, lanes=1, solid=10), road('h2', 'h', J2, -80, 80, lanes=2, solid=12, center='dash')]
OBJS = [sign('P.124:abcdef', 'a', 9.4, 11.5, 3.0),
        obj('SL', L1, 26), obj('S', L2, 26)]
V = []


def quay(x0, yj, v=15):
    """Các điểm quay đầu trong nút ở tâm yj: từ làn trong (1,75) sang làn ngoài chiều ngược lại (-5,25)."""
    return [P(1.6, yj + 2, v, sig='L'), P(0.6, yj - 2.5, v, sig='L'), P(-1.8, yj - 4.6, v, sig='L'), P(-4.3, yj - 3, v),
            P(-5.25, yj + 2, 16), P(-5.25, yj + 30, 28), P(-5.25, 200, 34)]


def nen(n, t0, dl=0):
    return [xe(f'{n}_a', 'xe cùng chiều làn ngoài', 'car', L2, 40, L2, -240, 34, t0, i=2),
            xe(f'{n}_b', 'xe máy cùng chiều', 'moto', 6.3, 70, 6.3, -240, 32, t0, i=1),
            xe(f'{n}_c', 'xe ngược chiều', 'car', -L1, -140, -L1, 160, 38, t0 + dl, i=0),
            xe(f'{n}_d', 'xe máy ngược chiều', 'moto', -6.2, -120, -6.2, 160, 32, t0 + dl, i=4),
            xe(f'{n}_e', 'xe ngược chiều', 'car', -L2, -150, -L2, 160, 38, t0 + dl, i=3)]


# ---------- TH1: quay đầu ngay dưới biển cấm ----------
V += nen('l1', 0, 4)
V.append(veh('r1', 'TRƯỜNG HỢP 1: quay đầu dưới biển cấm', 'car', CHINH, 0,
             [P(L1, 40, 34), P(L1, 16, 26, sig='L'), P(L1, 6, 16, sig='L')] + quay(L1, 0), main=True, keep=False,
             fx=[noi(1.4, 'Quay đầu về luôn cho nhanh!', 'say', 'tr'), camphat(7.5, 'ĐÃ GHI HÌNH: QUAY ĐẦU NƠI CẤM'), fx('x', 8.5, 3.0)]))
P1 = 10.2
# ---------- TH2: qua ngã tư rồi quay đầu giữa đường ----------
T2 = P1 + GAP
YU = -34
V += nen('l2', T2, 6)
V.append(veh('r2', 'TRƯỜNG HỢP 2: quay đầu giữa đường, cắt vạch liền đôi', 'car', CHINH, T2,
             [P(L1, 22, 34), P(L1, 4, 32), P(L1, YU + 12, 24, sig='L'), P(L1, YU + 5, 16, sig='L')] + quay(L1, YU), main=True, keep=False,
             fx=[noi(T2 + 1.2, 'Qua ngã tư rồi, quay đầu được rồi!', 'say', 'tr'), camphat(T2 + 9.4, 'ĐÃ GHI HÌNH: ĐÈ VẠCH LIỀN ĐÔI'),
                 fx('x', T2 + 10.4, 3.0)]))
P2 = T2 + 12.0
# ---------- TH3: tới ngã tư sau, rẽ phải vào đường ngang, quay đầu ở đoạn tim vạch đứt, ra rẽ trái ----------
T3 = P2 + GAP
V += nen('l3', T3, 0)[2:4]
J = J2
V.append(veh('r3', 'TRƯỜNG HỢP 3: rẽ phải, quay đầu ở đoạn vạch đứt, ra rẽ trái', 'car', CHINH, T3,
             [P(L2, -40, 34), P(L2, J + 24, 30, sig='R'), P(L2, J + 11, 20, sig='R'), P(5.9, J + 7.4, 16, sig='R'), P(7.6, J + 5.8, 16, sig='R'),
              P(11, J + 5.25, 20), P(30, J + 5.25, 26), P(34, J + 5.25, 18, sig='L'), P(38.4, J + 4.7, 14, sig='L'), P(41.2, J + 1.9, 14, sig='L'),
              P(39.4, J - 1.3, 14), P(35.5, J - 1.75, 18), P(16, J - 1.75, 24, sig='L'), P(8.6, J - 1.75, 18, sig='L'), P(3.2, J - .9, 16, sig='L'),
              P(-.4, J + 2.6, 16), P(-1.75, J + 9, 20), P(-1.75, 200, 34)], main=True, keep=False,
             fx=[noi(T3 + .6, 'Ngã tư này rẽ phải được, vòng lại!', 'say', 'tl'), nhin(T3 + 7.6, 1.4, 'guong', 'left'), fx('v', T3 + 12.6, 3.0)]))
P3 = T3 + 14.2
T4 = P3 + GAP
CUES = [bam(0, 40, 'r1'), bam(T2, 40, 'r2'), bam(T3, 40, 'r3')]
ZOOMS = [zoom('z1', .7, 2.4, 9.4, 11.5, mag=2.2, caption='BIỂN CẤM QUAY ĐẦU', color='#ff4d4f', px=27, py=32, size=34),
         zoom('z2', T2 + 7.4, 2.6, 0, YU - 2, mag=1.8, caption='CẮT VẠCH VÀNG LIỀN ĐÔI', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', T3 + 8.6, 2.6, 34, J2 + 1.5, mag=1.6, caption='TIM ĐƯỜNG VẠCH ĐỨT: ĐƯỢC QUAY', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Quay đầu ngay dưới biển cấm', 'Biển P.124a cấm quay đầu ở nút giao này, dù đường vắng.'),
        (P2, 'Qua ngã tư rồi quay giữa đường', 'Giữa đường là vạch vàng liền đôi: không được đè, không được cắt qua.'),
        (P3, 'Rẽ phải, quay đầu ở đoạn vạch đứt', 'Vào đường ngang, qua hết đoạn vạch liền, quay đầu ở chỗ tim đường vạch đứt, ra ngã tư rẽ trái.')]
LUAT = ('Muốn quay đầu: tìm chỗ được quay',
        '• Biển P.124a: cấm quay đầu ở nơi đặt biển.\n• Không đè, cắt vạch liền giữa đường để quay đầu.\n• Quay đầu nơi được phép: xi nhan, quan sát, nhường xe.',
        'Luật TTATGTĐB 2024 · Điều 15 · QCVN 41:2024 biển P.124a')
ket('BIỂN CẤM QUAY ĐẦU: LÀM SAO?', ROADS, tat_den('v1_h1', 'v1_h2'), OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v28.json')
