"""Video 44 — Phố nhà ống, xe đỗ kín, đỗ ở khoảng trống nào? (reel Lái Lụa 1141781932167705, 58K view)
Phố 2 làn mỗi chiều, làn ngoài bên phải thành dãy xe đỗ. Có 3 khoảng trống:
A (y≈15) ngay trước cửa nhà xe người ta; B (y≈-16) trước nhà cần tới, mép vỉa có vạch vàng nét đứt (cấm đỗ); C (y≈-47) trống hợp lệ.
TH1 đỗ chắn cửa nhà người ta. TH2 đỗ vào B sát lề rất đẹp nhưng vướng vạch vàng sát bó vỉa. TH3 đỗ ở C, để bảng số điện thoại."""
from t20 import *

L1, XS = 1.75, 6.15
ROADS = [road('v1', 'v', 0, -200, 140, lanes=2, solid=0, lane='dash')]
DO = [40, 33, 26, 4, -3, -29, -36, -58, -65, -72]          # tâm các xe đang đỗ
OBJS = [obj('driveway', 9.4, 15, 0, w=6, len=6.5, label='CỬA NHÀ XE', arrow='none'),
        obj('building', 15.5, 15, 0, w=9, len=8, color='#9c8b6e', sign='NHÀ SỐ 12', style='plain'),
        obj('building', 15.5, -16, 0, w=9, len=10, color='#5f86a8', sign='NHÀ CẦN TỚI', style='plain')]
OBJS += [obj('roadtext', 7.05, -16.5, 90, w=21, len=1.2, text='━ ━ ━ ━ ━ ━ ━ ━ ━ ━', size=1.3, color='yellow')]
V = []


def nen(n, t0):
    out = [park(f'{n}_p{i}', XS, y, (COL + MCOL)[(i * 3) % 16], start=t0, stopLamp=False) for i, y in enumerate(DO)]
    out += [xe(f'{n}_c', 'xe ngược chiều', 'car', -L1, -90, -L1, 140, 30, t0, i=0),
            xe(f'{n}_d', 'xe máy ngược chiều', 'moto', -5.6, -60, -5.6, 140, 28, t0 + 1.5, i=4),
            xe(f'{n}_m', 'xe máy cùng chiều', 'moto', 2.6, 70, 2.6, -200, 30, t0 + 1.0, i=1)]
    return out


def chu_nha(id, t0, chu):
    return veh(id, 'chủ nhà', 'ped', '#6a3b2a', t0, [P(11.2, 15, 0, go=t0), P(9.0, 14.5, 4), P(8.3, 14, 3)], end='stop', v0=0, keep=False,
               style='adult', hl=True, hlFrom=t0, hlTo=t0 + 4, hlColor='#ff4d4f', fx=[noi(t0 + .8, chu, 'angry', 'br', 2.6)])


# ---------- TH1: đỗ chắn cửa nhà người ta ----------
V += nen('l1', 0)
S1 = 8.0
V.append(veh('r1', 'TRƯỜNG HỢP 1: đỗ chắn cửa nhà người ta', 'car', CHINH, 0,
             [P(L1, 42, 26), P(L1, 30, 22, sig='R'), P(4.4, 20, 14, sig='R'), P(XS, 15.5, 8, sig='R'), P(XS, 13.5, 5)], end='stop', main=True, keep=False,
             fx=[noi(1.0, 'Chỗ trống đây rồi!', 'say', 'tl'), fx('x', S1 + 3.0, 3.0)]))
V.append(chu_nha('l1_ch', S1 + 1.0, 'Đỗ chắn cửa, tôi ra xe kiểu gì?'))
P1 = S1 + 4.4
# ---------- TH2: lùi vào trước nhà cần tới, vướng vạch vàng ----------
T2 = P1 + GAP
V += nen('l2', T2)
YB = -16
S2 = T2 + 8.7
V.append(veh('r2', 'TRƯỜNG HỢP 2: đỗ sát lề, ngay vạch vàng', 'car', CHINH, T2,
             [P(L1, 18, 26), P(L1, YB + 18, 22, sig='R'), P(4.4, YB + 8, 14, sig='R'), P(XS, YB + 3.5, 8, sig='R'), P(XS, YB + 1.5, 5)], end='stop', main=True, keep=False,
             fx=[noi(T2 + 1.0, 'Ngay trước nhà cần tới, sát lề đẹp!', 'say', 'tl'), camphat(S2 + .6, 'ĐÃ GHI HÌNH: ĐỖ XE NƠI CÓ VẠCH CẤM ĐỖ'),
                 fx('x', S2 + 1.6, 3.0)]))
P2 = S2 + 3.0
# ---------- TH3: đỗ ở khoảng trống hợp lệ ----------
T3 = P2 + GAP
V += nen('l3', T3)
YC = -47
S3 = T3 + 7.9
V.append(veh('r3', 'TRƯỜNG HỢP 3: đỗ đúng chỗ, để số điện thoại', 'car', CHINH, T3,
             [P(L1, -22, 26), P(L1, YC + 14, 22, sig='R'), P(4.4, YC + 4, 14, sig='R'), P(XS, YC - .5, 8, sig='R'), P(XS, YC - 2.5, 5)], end='stop',
             main=True, keep=False, fx=[noi(S3 + .4, 'Để bảng số điện thoại trên taplo.', 'say', 'tl', 2.6), fx('v', S3 + 3.2, 3.0)]))
V.append(veh('l3_tx', 'tài xế đi bộ về nhà cần tới', 'ped', '#1b3a6b', S3 + 3.0, [P(8.6, YC, 0, go=S3 + 3.0), P(9.2, YC + 4, 5), P(9.4, YB - 4, 5.5), P(10.6, YB, 5)],
             end='hide', v0=0, keep=False, style='adult', hideAt=S3 + 9, hl=True, hlFrom=S3 + 3.0, hlTo=S3 + 9, hlColor='#2fd17a'))
P3 = S3 + 4.6
T4 = P3 + GAP
CUES = [bam(0, 40, 'r1'), bam(T2, 40, 'r2'), bam(T3, 40, 'r3')]
ZOOMS = [zoom('z1', S1 + .2, 2.4, 8.6, 15, mag=1.8, caption='CỬA NHÀ XE NGƯỜI TA', color='#ff4d4f', px=27, py=32, size=34),
         zoom('z2', S2 - 1.6, 2.6, 7.5, YB - 2, mag=2.2, caption='VẠCH VÀNG SÁT BÓ VỈA: CẤM ĐỖ', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', S3 + .4, 2.4, 7.5, YC, mag=1.8, caption='KHÔNG VẠCH, KHÔNG CHẮN CỬA', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Đỗ ngay trước cửa nhà xe người ta', 'Chắn lối ra vào của nhà khác: chủ nhà không lấy xe ra được.'),
        (P2, 'Sát lề đẹp, nhưng đúng chỗ vạch vàng', 'Vạch vàng nét đứt sát bó vỉa là cấm đỗ. Đỗ khéo mấy vẫn sai.'),
        (P3, 'Khoảng trống hợp lệ, đi bộ thêm vài bước', 'Không vạch cấm, không chắn cửa ai. Để số điện thoại để người khác gọi khi cần.')]
LUAT = ('Đỗ xe trên phố: nhìn cả mép vỉa',
        '• Không đỗ chắn lối ra vào nhà, cơ quan.\n• Vạch vàng sát bó vỉa: không được đỗ.\n• Đỗ sát lề phải, theo chiều đi của làn.',
        'Luật TTATGTĐB 2024 · Điều 18 · QCVN 41:2024 vạch cấm đỗ')
ket('PHỐ KÍN XE: ĐỖ CHỖ NÀO?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v44.json')
