"""Video 31 — Khu đông dân cư, biển tối đa 40 (reel Lái Lụa 1020443394456170, 196K view).
Đường 2 làn mỗi chiều. Đầu đoạn: R.420 bắt đầu khu đông dân cư + P.127 40. Ngã tư ở y=-40; sau ngã tư có biển 40 nhắc lại;
y=-120 có R.421 hết khu đông dân cư. Xe tải chậm 25 km/h đi làn phải.
TH1 sốt ruột vượt xe tải, đạp lên 56 km/h. TH2 kiên nhẫn bám theo, qua ngã tư tưởng hết biển nên đạp lên 58.
TH3 giữ 40 qua ngã tư tới biển hết khu đông dân cư rồi mới tăng tốc."""
from t20 import *

L1, L2 = 1.75, 5.25
YJ, YH = -40, -122
ROADS = [road('v1', 'v', 0, -260, 140, lanes=2, solid=0, lane='dash'), road('h1', 'h', YJ, -90, 90, lanes=1, solid=10)]


def bien40(x, y, sz=2.8):
    s = sign('P.127', '', x, y, sz)
    s['value'] = '40'
    return s


OBJS = [sign('R.420', '', 9.4, 40, 3.0), bien40(9.4, 33), bien40(9.4, YJ - 18), sign('R.421', '', 9.4, YH, 3.0)]
V = []


def nen(n, t0, y_tai=44):
    return [xe(f'{n}_tk', 'xe tải chạy chậm', 'truck', L2, y_tai, L2, -260, 25, t0, mau='#7d8590'),
            xe(f'{n}_c', 'xe ngược chiều', 'car', -L1, -150, -L1, 140, 38, t0, i=0),
            xe(f'{n}_d', 'xe máy ngược chiều', 'moto', -6.2, -110, -6.2, 140, 34, t0 + 1.5, i=4),
            xe(f'{n}_e', 'xe ngược chiều', 'car', -L2, -220, -L2, 140, 38, t0 + 3, i=3),
            ]


def bang_toc(t, chu, mau):
    return fx('talk', round(t, 2), 2.4, text=chu, style='angry' if mau == 'do' else 'say', side='tr', size=1, dx=0, dy=0)


# ---------- TH1: vượt xe tải, đạp lên 56 ----------
V += nen('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: vượt xe chậm, quá 40', 'car', CHINH, 0,
             [P(L2, 62, 30), P(L2, 54, 26), P(L2, 46, 25, sig='L'), P(L1, 30, 34, sig='L'), P(L1, 18, 48), P(L1, 4, 56), P(L1, -60, 56), P(L1, -260, 56)],
             main=True, keep=False,
             fx=[noi(.9, 'Xe tải bò chậm quá!', 'think', 'tl'), camphat(6.0, 'ĐÃ GHI HÌNH: 56 KM/H, TỐI ĐA 40'), fx('x', 7.0, 3.0)]))
P1 = 8.6
# ---------- TH2: bám theo, qua ngã tư mới tăng tốc ----------
T2 = P1 + GAP
V += nen('l2', T2, -9)
V.append(veh('r2', 'TRƯỜNG HỢP 2: qua ngã tư tưởng hết biển', 'car', CHINH, T2,
             [P(L2, 8, 25), P(L2, YJ - 2, 25), P(L2, YJ - 6, 25, sig='L'), P(L1, YJ - 20, 40, sig='L'), P(L1, YJ - 34, 52), P(L1, YJ - 48, 58),
              P(L1, -260, 58)], main=True, keep=False,
             fx=[noi(T2 + 5.2, 'Qua ngã tư là hết biển 40 rồi!', 'say', 'tl'), camphat(T2 + 11.4, 'ĐÃ GHI HÌNH: 58 KM/H, TỐI ĐA 40'),
                 fx('x', T2 + 12.4, 3.0)]))
P2 = T2 + 13.6
# ---------- TH3: giữ 40 tới biển hết khu đông dân cư ----------
T3 = P2 + GAP
V += [v for v in nen('l3', T3, -400) if not v['id'].endswith('_tk')]
V.append(veh('r3', 'TRƯỜNG HỢP 3: giữ 40 tới biển hết khu đông dân cư', 'car', CHINH, T3,
             [P(L2, 2, 39), P(L2, YJ, 39), P(L2, YH + 4, 39), P(L2, YH - 14, 54), P(L2, YH - 30, 62), P(L2, -260, 62)], main=True, keep=False,
             fx=[noi(T3 + 2.6, 'Qua ngã tư biển 40 vẫn còn.', 'think', 'tl'), fx('v', T3 + 12.8, 3.0)]))
P3 = T3 + 14.4
T4 = P3 + GAP
CUES = [bam(0, 38, 'r1'), bam(T2, 38, 'r2'), bam(T3, 38, 'r3')]
ZOOMS = [zoom('z1', 1.0, 2.6, 9.4, 33, mag=2.2, caption='KHU ĐÔNG DÂN CƯ: TỐI ĐA 40', color='#ffd21f', px=27, py=32, size=34),
         zoom('z2', T2 + 7.4, 2.6, 9.4, YJ - 18, mag=2.0, caption='SAU NGÃ TƯ: BIỂN 40 NHẮC LẠI', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', T3 + 8.4, 2.6, 9.4, YH, mag=2.0, caption='HẾT KHU ĐÔNG DÂN CƯ', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Sốt ruột vượt, đạp lên 56 km/h', 'Biển tối đa 40 tính cả lúc vượt xe. Muốn vượt cũng không được quá 40.'),
        (P2, 'Qua ngã tư tưởng hết biển 40', 'Ngay sau ngã tư đã có biển 40 nhắc lại. Còn trong khu đông dân cư là còn giữ 40.'),
        (P3, 'Giữ 40 tới biển hết khu đông dân cư', 'Gặp biển hết khu đông dân cư mới tăng tốc theo tốc độ cho phép của đoạn sau.')]
LUAT = ('Biển tốc độ có hiệu lực tới đâu?',
        '• Không chạy quá số ghi trên biển, kể cả khi vượt.\n• Qua nơi giao nhau, để ý biển nhắc lại phía sau.\n• Hết khu đông dân cư (R.421) mới tăng tốc.',
        'Luật TTATGTĐB 2024 · QCVN 41:2024 biển P.127, R.420, R.421')
ket('BIỂN 40: QUA NGÃ TƯ CHẠY MẤY?', ROADS, tat_den('v1_h1'), OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v31.json')
