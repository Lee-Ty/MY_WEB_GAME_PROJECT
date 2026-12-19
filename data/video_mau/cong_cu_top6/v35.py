"""Video 35 — Ghé trạm xe buýt "một xíu thôi" (reel Lái Lụa 1805490310717278, 102K view).
Phố 2 làn mỗi chiều, trạm xe buýt bên phải (vạch dừng xe buýt y từ -8 tới 8).
TH1 dừng ngay trong vạch trạm: xe buýt tới không vào được. TH2 dừng sát ngay sau trạm: xe buýt vào được nhưng không ra được.
TH3 qua hẳn trạm một đoạn rồi mới dừng: xe buýt vào, ra thoải mái."""
from t20 import *

L1, L2, XS = 1.75, 5.25, 6.1
ROADS = [road('v1', 'v', 0, -220, 160, lanes=2, solid=0, lane='dash')]
OBJS = [dict(obj('busstop', 5.9, 0), w=3, len=16, shelter=True, name='TRẠM XE BUÝT'), sign('I.434a', '', 9.2, 10, 2.6),
        obj('S', L1, 40), obj('S', L2, 40)]
V = []


def nen(n, t0):
    return [xe(f'{n}_a', 'xe cùng chiều làn trong', 'car', L1, 60, L1, -220, 34, t0, i=2),
            xe(f'{n}_m', 'xe máy cùng chiều', 'moto', 2.7, 30, 2.7, -220, 32, t0 + .5, i=1),
            xe(f'{n}_c', 'xe ngược chiều', 'car', -L1, -90, -L1, 160, 36, t0, i=0),
            xe(f'{n}_d', 'xe máy ngược chiều', 'moto', -6.2, -70, -6.2, 160, 32, t0 + 1.4, i=4),
            xe(f'{n}_e', 'xe ngược chiều', 'car', -L2, -130, -L2, 160, 36, t0 + 3, i=3)]


def tap_le(y0, yd, go=None):
    p = P(XS, yd, 6, sig='H')
    if go is not None:
        p['go'] = go
    return [P(L2, y0, 34), P(L2, yd + 24, 32, sig='R'), P(XS, yd + 10, 22, sig='R'), P(XS, yd + 2, 16, sig='R'), p]


def nguoi(id, t0, pts, an):
    return veh(id, 'người xuống xe', 'ped', '#2b2f3a', t0, pts, end='hide', v0=0, keep=False, style='adult', hideAt=an,
               hl=True, hlFrom=t0, hlTo=an, hlColor='#ffd21f')


BUS = '#1f8a4c'
# ---------- TH1: dừng trong vạch trạm ----------
S1 = 5.0
V += nen('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: dừng trong vạch trạm xe buýt', 'car', CHINH, 0, tap_le(24, 0), end='stop', main=True, keep=False,
             fx=[noi(3.0, 'Ghé một xíu thôi mà!', 'say', 'tl'), camphat(S1 + 3.4, 'ĐÃ GHI HÌNH: DỪNG TRONG PHẠM VI TRẠM XE BUÝT'), fx('x', S1 + 4.4, 3.0)]))
V.append(nguoi('l1_k', S1 + .4, [P(8.2, 0, 0, go=S1 + .4), P(9.6, 1.5, 5), P(11, 3, 5)], S1 + 2.6))
V.append(veh('l1_bus', 'xe buýt', 'bus', BUS, 0, [P(L2, 52, 34), P(L2, 26, 26), P(L2, 15.5, 10)], end='stop', keep=False,
             fx=[fx('horn', S1 + 2.4, .9), fx('horn', S1 + 3.4, .9), noi(S1 + 2.6, 'Chiếm trạm rồi, khách lên sao?', 'angry', 'bl', 2.6)]))
P1 = S1 + 5.6
# ---------- TH2: dừng sát ngay sau trạm ----------
T2 = P1 + GAP
S2 = T2 + 5.3
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: dừng sát ngay sau trạm', 'car', CHINH, T2, tap_le(14, -12.5), end='stop', main=True, keep=False,
             fx=[camphat(S2 + 5.4, 'ĐÃ GHI HÌNH: DỪNG CHẮN LỐI RA TRẠM XE BUÝT'), fx('x', S2 + 6.4, 3.0)]))
V.append(nguoi('l2_k', S2 + .4, [P(8.2, -12.5, 0, go=S2 + .4), P(9.6, -11, 5), P(11, -9, 5)], S2 + 2.6))
V.append(veh('l2_bus', 'xe buýt', 'bus', BUS, T2 + .05, [P(L2, 36, 34), P(L2, 24, 26), P(XS, 10, 16), P(XS, 2.6, 6)], end='stop', keep=False,
             fx=[fx('horn', S2 + 4.6, .9), fx('horn', S2 + 5.6, .9), noi(S2 + 4.8, 'Đứng sát vậy, xe buýt ra sao được!', 'angry', 'bl', 2.6)]))
P2 = S2 + 7.6
# ---------- TH3: qua hẳn trạm rồi mới dừng ----------
T3 = P2 + GAP
YD = -34
S3 = T3 + 5.4
G3 = S3 + 6.0
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: qua hẳn trạm rồi mới dừng', 'car', CHINH, T3,
             tap_le(-6, YD, go=G3) + [P(XS, YD - 6, 12, sig='L'), P(L2, YD - 22, 26), P(L2, -220, 34)], main=True, keep=False,
             fx=[nhin(G3 - 1.4, 1.4, 'guong', 'left'), fx('v', G3 + .6, 3.0)]))
V.append(nguoi('l3_k', S3 + .4, [P(8.2, YD, 0, go=S3 + .4), P(9.6, YD + 1.5, 5), P(11, YD + 3, 5)], S3 + 2.6))
V.append(veh('l3_bus', 'xe buýt', 'bus', BUS, T3 + .05,
             [P(L2, 56, 34), P(L2, 24, 26), P(XS, 10, 16), P(XS, 0, 8, go=S3 + 6.8), P(XS, -6, 12, sig='L'), P(L2, -22, 24), P(L2, -220, 34)], keep=False))
P3 = G3 + 2.2
T4 = P3 + GAP
CUES = [bam(0, 40, 'r1'), bam(T2, 40, 'r2'), bam(T3, 40, 'r3'), cue(S3 + .4, 2, -17, 30, 1.4), bam(G3 + .3, 40, 'r3', 1.2)]
ZOOMS = [zoom('z1', .8, 2.4, 5.9, 0, mag=1.7, caption='VẠCH TRẠM XE BUÝT', color='#ffd21f', px=27, py=32, size=34),
         zoom('z2', S2 + 4.4, 2.6, 6, -7, mag=1.7, caption='XE BUÝT KHÔNG RA ĐƯỢC', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', S3 + 3.4, 2.4, 6, -15, mag=1.4, caption='CHỪA TRỌN LỐI CHO XE BUÝT', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Dừng ngay trong vạch trạm', 'Vạch trạm là chỗ của xe buýt. Xe buýt phải đứng giữa làn trả khách, rất nguy hiểm.'),
        (P2, 'Dừng sát ngay sau trạm', 'Xe buýt vào được mà không ra được, phải lấn làn hoặc đứng chờ.'),
        (P3, 'Qua hẳn trạm một đoạn rồi dừng', 'Chừa trọn lối vào, ra cho xe buýt. Dừng sát lề, xi nhan, xong thì đi.')]
LUAT = ('Trạm xe buýt: chừa chỗ cho xe buýt',
        '• Không dừng, đỗ trong phạm vi điểm dừng xe buýt.\n• Không dừng chắn lối xe buýt vào, ra trạm.\n• Dừng sát lề phải, đúng chỗ được dừng.',
        'Luật TTATGTĐB 2024 · Điều 18 (dừng xe, đỗ xe)')
ket('GHÉ TRẠM XE BUÝT: DỪNG ĐÂU?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v35.json')
