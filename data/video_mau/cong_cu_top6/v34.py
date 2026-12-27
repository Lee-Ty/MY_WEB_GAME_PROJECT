"""Video 34 — Biển 1 gạch hay 2 gạch? Ghé lấy ly cà phê (reel Lái Lụa 1142190131645584, 102K view).
Phố 2 làn mỗi chiều. Biển P.130 (2 gạch: cấm dừng và đỗ) ở đầu dãy quán, biển P.131a (1 gạch: cấm đỗ) ở đoạn sau.
TH1 dừng ngay cửa quán, trong đoạn 2 gạch. TH2 dừng đoạn 1 gạch nhưng tắt máy, khóa xe, vào quán ngồi chờ: không giới hạn thời gian nên thành ĐỖ xe.
TH3 dừng đoạn 1 gạch, nổ máy, kéo phanh tay, tài xế xuống mở cửa nhận túi cà phê rồi đi ngay (Điều 18 khoản 1 cho rời ghế lái để mở cửa, xếp dỡ hàng)."""
from t20 import *

L1, L2 = 1.75, 5.25
XS = 6.2                       # tâm xe khi dừng sát lề (lề ở 7,4)
YQ = -12                       # tâm quán cà phê; cửa quán ở y khoảng -15
CUA = (9.9, -15.0)
YD = -24                       # chỗ dừng ở đoạn 1 gạch
ROADS = [road('v1', 'v', 0, -260, 160, lanes=2, solid=0, lane='dash')]
OBJS = [sign('P.130', '', 8.9, 10, 2.6), sign('P.131:abc', 'a', 8.9, -18, 2.6),
        obj('building', 13.8, YQ, 0, w=7.6, len=14, color='#8d5a3b', sign='CÀ PHÊ', style='plain'),
        obj('S', L1, 50), obj('S', L2, 50)]
V = []


def nen(n, t0):
    return [xe(f'{n}_a', 'xe cùng chiều làn trong', 'car', L1, 70, L1, -260, 32, t0, i=2),
            xe(f'{n}_b', 'xe máy cùng chiều', 'moto', 2.6, 30, 2.6, -260, 34, t0, i=1),
            xe(f'{n}_c', 'xe ngược chiều', 'car', -L1, -90, -L1, 160, 38, t0, i=0),
            xe(f'{n}_d', 'xe máy ngược chiều', 'moto', -5.3, -73.3, -5.3, 160, 32, t0, i=4),
            xe(f'{n}_e', 'xe ngược chiều', 'car', -L1, -120, -L1, 160, 38, t0 + 4, i=3)]


def nguoi(id, ten, mau, t0, pts, an, hl='#ffd21f'):
    return veh(id, ten, 'ped', mau, t0, pts, end='hide', v0=0, keep=False, style='adult', hideAt=an,
               hl=True, hlFrom=t0, hlTo=an, hlColor=hl)


def den_cho(y0, yd, go=None):
    """Xe chính tấp lề, dừng hẳn ở yd."""
    p = P(XS, yd, 6, sig='H')
    if go is not None:
        p['go'] = go
    return [P(L2, y0, 34), P(L2, yd + 24, 32, sig='R'), P(XS, yd + 10, 22, sig='R'), P(XS, yd + 2, 16, sig='R'), p]


# ---------- TH1: dừng ngay cửa quán, trong đoạn 2 gạch ----------
S1 = 6.9                                     # giờ dừng hẳn (đo bằng dung.py)
V += nen('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: dừng trong đoạn cấm dừng', 'car', CHINH, 0, den_cho(34, -7), end='stop', main=True, keep=False,
             fx=[noi(4.6, 'Ghé lấy ly cà phê thôi!', 'say', 'tl'), camphat(S1 + .3, 'ĐÃ GHI HÌNH: DỪNG XE NƠI CẤM DỪNG'), fx('x', S1 + 1.3, 3.0)]))
V.append(nguoi('l1_k', 'người đi cùng', '#2b2f3a', S1 + .3, [P(8.4, -7, 0, go=S1 + .3), P(9.2, -9, 8), P(CUA[0], CUA[1], 8)], S1 + 2.2))
P1 = S1 + 2.8
# ---------- TH2: dừng đoạn 1 gạch, nhưng tắt máy, khóa xe, vào quán ngồi chờ: thành ĐỖ xe ----------
T2 = P1 + GAP
S2 = T2 + 6.8
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: tắt máy, bỏ xe vào quán ngồi chờ', 'car', CHINH, T2, den_cho(16, YD)[:-1] + [P(XS, YD, 6)], end='stop', main=True, keep=False,
             fx=[noi(S2 - .6, 'Tắt máy, vào quán ngồi chờ pha.', 'say', 'tl'), noi(S2 + 4.0, '⏱ 10 phút sau, xe vẫn đứng đó...', 'think', 'tl', 2.4),
                 camphat(S2 + 4.4, 'ĐÃ GHI HÌNH: ĐỖ XE NƠI CẤM ĐỖ'), fx('x', S2 + 5.4, 3.0)]))
V.append(nguoi('l2_tx', 'tài xế khóa xe, vào quán', '#1b3a6b', S2 + .5,
               [P(4.6, YD + .3, 0, go=S2 + .5), P(4.4, YD + 3.6, 6), P(8.6, YD + 4.2, 8), P(CUA[0], CUA[1], 8)], S2 + 4.2, hl='#ff4d4f'))
P2 = S2 + 6.6
# ---------- TH3: dừng đoạn 1 gạch, nổ máy, kéo phanh tay, tài xế xuống nhận túi cà phê rồi đi ngay ----------
T3 = P2 + GAP
S3 = T3 + 6.8
G3 = S3 + 6.6                  # giờ xe đi tiếp
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: nổ máy, kéo phanh tay, xuống nhận hàng rồi đi', 'car', CHINH, T3,
             den_cho(16, YD, go=G3) + [P(XS, YD - 6, 12, sig='L'), P(L2, YD - 22, 26), P(L2, -260, 36)],
             main=True, keep=False,
             fx=[noi(S3 - .8, 'Đặt trước rồi, ghé nhận túi thôi.', 'say', 'tl'), nhin(G3 - 1.4, 1.4, 'guong', 'left'), fx('v', G3 + .4, 3.0)]))
V.append(nguoi('l3_tx', 'tài xế xuống mở cửa sau nhận hàng', '#1b3a6b', S3 + .5,
               [P(4.6, YD + .3, 0, go=S3 + .4), P(4.4, YD - 3.4, 11), P(8.3, YD - 3.4, 11), P(8.5, YD + 1.4, 10, go=S3 + 4.2), P(8.3, YD - 3.4, 11),
                P(4.4, YD - 3.4, 11), P(4.6, YD - .2, 10)], S3 + 6.4, hl='#2fd17a'))
V.append(nguoi('l3_nv', 'nhân viên quán mang túi cà phê ra', '#8d5a3b', S3 + .6,
               [P(CUA[0], CUA[1], 0, go=S3 + .5), P(9.4, YD + 4.4, 9), P(9.5, YD + 2, 6, go=S3 + 4.0), P(9.4, YD + 5, 8), P(CUA[0], CUA[1], 8)], S3 + 7.6,
               hl='#ffd21f'))
P3 = G3 + 2.0
T4 = P3 + GAP
CUES = [bam(0, 44, 'r1'), bam(T2, 44, 'r2'), bam(T3, 44, 'r3')]
ZOOMS = [zoom('z1', .7, 2.2, 8.9, 10, mag=2.2, caption='2 GẠCH: CẤM DỪNG VÀ ĐỖ', color='#ff4d4f', px=27, py=32, size=34),
         zoom('z2', 3.1, 2.2, 8.9, -18, mag=2.2, caption='1 GẠCH: CHỈ CẤM ĐỖ', color='#ffd21f', px=27, py=32, size=34),
         zoom('z3', S2 + 3.8, 2.6, XS, YD, mag=1.9, caption='TẮT MÁY, BỎ XE = ĐỖ XE', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z4', S3 + 2.6, 2.6, 7.6, YD + 1, mag=1.9, caption='NỔ MÁY, PHANH TAY, NHẬN HÀNG', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Dừng ngay trong đoạn 2 gạch', 'Biển 2 gạch cấm cả dừng lẫn đỗ. Dừng 1 phút cũng là vi phạm.'),
        (P2, 'Đúng đoạn 1 gạch, nhưng bỏ xe vào quán', 'Tắt máy, khóa xe, ngồi chờ không biết bao lâu: đó là ĐỖ xe, mà đoạn này cấm đỗ.'),
        (P3, 'Dừng tạm, xuống nhận hàng rồi đi ngay', 'Máy vẫn nổ, kéo phanh tay, chỉ xuống mở cửa nhận túi hàng. Xong là lên xe đi.')]
LUAT = ('Dừng xe khác đỗ xe',
        '• Biển 2 gạch (P.130) cấm dừng và đỗ; 1 gạch (P.131a) chỉ cấm đỗ.\n• Dừng xe: đứng yên tạm thời, không tắt máy.\n• Chỉ rời ghế lái để mở cửa, xếp dỡ hàng, phải kéo phanh đỗ.',
        'Luật TTATGTĐB 2024 · Điều 18 khoản 1, 2 · QCVN 41:2024 biển P.130, P.131a')
ket('1 GẠCH HAY 2 GẠCH: DỪNG ĐÂU?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v34.json')
