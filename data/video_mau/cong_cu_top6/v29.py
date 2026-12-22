"""Video 29 — Biển cấm ô tô đầu phố, thả người ở đâu? (reel Lái Lụa 2604002876768957, 495K view)
Phố chính 2 làn mỗi chiều chạy dọc; phố nhỏ rẽ phải ở y=0, đầu phố có biển P.103a cấm ô tô.
TH1 rẽ vào phố cấm để thả người. TH2 dừng ngay góc ngã ba (trong 5 m), chắn xe máy rẽ phải.
TH3 qua hẳn ngã ba, dừng sát lề, người xuống đi bộ vào phố, xe đi tiếp."""
from t20 import *

L1, L2, XS = 1.75, 5.25, 6.2
ROADS = [road('v1', 'v', 0, -220, 160, lanes=2, solid=12, lane='dash'),
         road('h1', 'h', 0, 0, 90, lanes=1, solid=8)]
OBJS = [sign('P.103:abc', 'a', 9.6, 6.6, 2.8), obj('building', 30, -12, 0, w=10, len=9, color='#7a9bb5', sign='NHÀ BẠN', style='plain')]
V = []


def nen(n, t0):
    return [xe(f'{n}_a', 'xe cùng chiều làn trong', 'car', L1, 60, L1, -220, 34, t0, i=2),
            xe(f'{n}_c', 'xe ngược chiều', 'car', -L1, -90, -L1, 160, 36, t0, i=0),
            xe(f'{n}_d', 'xe máy ngược chiều', 'moto', -5.3, -70, -5.3, 160, 32, t0 + 1.2, i=4),
            xe(f'{n}_e', 'xe ngược chiều', 'car', -L1, -130, -L1, 160, 36, t0 + 3, i=3),
            veh(f'{n}_f', 'xe máy trong phố nhỏ', 'moto', MCOL[5], t0 + 1, [P(60, -1.75, 26), P(14, -1.75, 22), P(6, -3, 16), P(-1.5, -9, 18), P(-1.75, 160, 30)],
                keep=False, style='helmet')]


def nguoi(id, ten, t0, pts, an):
    return veh(id, ten, 'ped', '#2b2f3a', t0, pts, end='hide', v0=0, keep=False, style='adult', hideAt=an,
               hl=True, hlFrom=t0, hlTo=an, hlColor='#ffd21f')


# ---------- TH1: rẽ vào phố cấm ô tô ----------
V += nen('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy vào phố cấm ô tô', 'car', CHINH, 0,
             [P(L2, 46, 34), P(L2, 14, 24, sig='R'), P(6.6, 4.6, 16, sig='R'), P(10.5, 1.9, 16), P(19, 1.75, 18), P(23, 1.75, 12, sig='H'),
              P(25, 1.75, 6, sig='H')], end='stop', main=True, keep=False,
             fx=[noi(1.6, 'Thả em ở đầu phố nhé!', 'say', 'tl'), camphat(5.0, 'ĐÃ GHI HÌNH: Ô TÔ ĐI VÀO ĐƯỜNG CẤM'), fx('x', 6.2, 3.0)]))
P1 = 9.2
# ---------- TH2: dừng ngay góc ngã ba ----------
T2 = P1 + GAP
S2 = T2 + 6.6
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: dừng sát góc ngã ba', 'car', CHINH, T2,
             [P(L2, 46, 34), P(L2, 24, 30, sig='R'), P(XS, 14, 20, sig='R'), P(XS, 9.5, 14, sig='R'), P(XS, 7.4, 6, sig='H')], end='stop', main=True, keep=False,
             fx=[fx('x', S2 + 3.2, 3.0)]))
V.append(nguoi('l2_k', 'người xuống xe', T2 + S2 - T2 + .5, [P(8.4, 7.4, 0, go=S2 + .5), P(9.0, 5, 5), P(12.5, 3.6, 5), P(20, 3.6, 5)], S2 + 6))
V.append(suyt_dam('l2_m', 'xe máy muốn rẽ phải', 'moto', MCOL[0], 6.0, T2 + 1.0, 30, S2 + .8, 7.4, ho=2.6, dai_sau=2, style='helmet',
                  fx=[fx('horn', S2 + 1.6, .8), noi(S2 + 1.7, 'Chắn ngay lối rẽ!', 'angry', 'bl', 2.4)]))
P2 = S2 + 4.4
# ---------- TH3: qua hẳn ngã ba rồi mới dừng ----------
T3 = P2 + GAP
YD = -26
S3 = T3 + 7.6
G3 = S3 + 5.0
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: qua ngã ba, dừng sát lề', 'car', CHINH, T3,
             [P(L2, 20, 34), P(L2, YD + 26, 32, sig='R'), P(XS, YD + 10, 22, sig='R'), P(XS, YD + 2, 16, sig='R'), P(XS, YD, 6, sig='H', go=G3),
              P(XS, YD - 6, 12, sig='L'), P(L2, YD - 22, 26), P(L2, -220, 36)], main=True, keep=False,
             fx=[nhin(G3 - 1.4, 1.4, 'guong', 'left'), fx('v', G3 + .4, 3.0)]))
V.append(nguoi('l3_k', 'người xuống xe đi bộ vào phố', S3 + .5, [P(8.4, YD, 0, go=S3 + .5), P(9.0, YD + 3, 5), P(9.0, -6, 5.5), P(12.5, -3.6, 5), P(22, -3.6, 5)], S3 + 9))
P3 = G3 + 2.2
T4 = P3 + GAP
CUES = [bam(0, 40, 'r1'), bam(T2, 40, 'r2'), bam(T3, 40, 'r3')]
ZOOMS = [zoom('z1', .7, 2.4, 9.6, 6.6, mag=2.2, caption='CẤM Ô TÔ ĐI VÀO', color='#ff4d4f', px=27, py=32, size=34),
         zoom('z2', S2 + .9, 2.4, 7.0, 3.5, mag=1.7, caption='ĐÈ VẠCH ĐI BỘ, SÁT NGÃ BA', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', S3 + .6, 2.6, 9, YD + 8, mag=1.6, caption='QUA NGÃ BA, SÁT LỀ', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Chạy vào phố có biển cấm ô tô', 'Biển cấm ô tô áp dụng cả khi chỉ vào thả người rồi ra ngay.'),
        (P2, 'Dừng ngay góc ngã ba, đè vạch đi bộ', 'Xe dừng sát chỗ giao nhau chắn lối rẽ, che tầm nhìn của xe khác và người qua đường.'),
        (P3, 'Qua hẳn ngã ba, dừng sát lề phải', 'Người xuống phía vỉa hè, đi bộ vào phố. Xe xi nhan rồi đi tiếp.')]
LUAT = ('Biển cấm ô tô: thả người đúng chỗ',
        '• Biển P.103a: ô tô không được đi vào.\n• Không dừng xe trên vạch đi bộ, sát nơi giao nhau.\n• Dừng sát lề phải, xi nhan, cho người xuống phía vỉa hè.',
        'Luật TTATGTĐB 2024 · Điều 18 · QCVN 41:2024 biển P.103a')
ket('BIỂN CẤM Ô TÔ: THẢ NGƯỜI ĐÂU?', ROADS, tat_den('v1_h1'), OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v29.json')
