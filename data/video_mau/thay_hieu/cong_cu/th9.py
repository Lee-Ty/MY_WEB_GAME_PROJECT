"""Thầy Hiếu, bài riêng số 9 — Đường ngập: qua hay quay lại? Xe chính là ô tô gầm thấp, trời mưa to, phố 2 làn mỗi chiều, vùng ngập kín mặt đường (y từ -25 tới 9).
TH1 lao vào 40 km/h: nước dội lên đầu xe, sóng xô ngã xe máy bên cạnh, xe chết máy. TH2 bám theo xe bán tải gầm cao, chết máy, đề lại, xe tắt hẳn.
TH3 dừng trước mép nước, xem xe khác đi qua, thấy ngập nửa bánh thì quay đầu đi đường khác. Hình nước: AREA.ngap (matduong.js, app lần 151).
Mốc nửa bánh xe là lời khuyên kỹ thuật, không phải số trong luật: nhãn TH2 là VẪN SAI, TH3 là ĐÚNG CÁCH."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, MCOL, NGA
from th5 import toi, U

t20.DP = 3.5
GAP3 = 3.75
A, B = 1.75, 5.25
ROADS = [road('v1', 'v', 0, -190, 170, lanes=2, solid=0, lane='dash', center='dash')]
YN, LN = -8.0, 34.0                                    # tâm, chiều dài vùng ngập
OBJS = [obj('S', A, 34), obj('S', B, 34), obj('S', -A, -44, 180), obj('S', -B, -44, 180), obj('ngap', 0, YN, w=14.7, len=LN, sau=.75)]
V = []


def nen(n, t0, xuong=True):
    """Chiều đi xuống: vài xe lội chậm; xe đỗ trên bờ; người đứng nhìn."""
    ra = [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'nonla', c) for k, (x, y, d, v, c) in enumerate(((-8.6, 14, -30, 3, '#6a1b9a'), (8.8, 22, 30, 3, '#ef6c00')))]
    if xuong: ra += [xe(f'{n}_x{i}', 'xe ngược chiều lội chậm', tp, x, y, x, 165, 11, t0, i=i + 1) for i, (tp, x, y) in enumerate((('truck', -A, -20), ('bus', -B, -2), ('pickup', -A, 22), ('pickup', -B, -38)))]
    return ra


# ---------- TH1: lao vào cho nhanh ----------
T1 = 0
VAO = 2.5                                              # mũi xe chạm mép nước
V += nen('l1', T1)
y0 = 11.5 + U(42) * VAO
V.append(veh('r1', 'TRƯỜNG HỢP 1: lao vào nước 40 km/h', 'car', CHINH, T1, [P(A, y0, 42), P(A, 6, 42), P(A, -4, 34), P(A, -11, 22), P(A, -30, 12)], main=True, keep=False, nhaGa=True, squeal='off', brakeAt=round(VAO + 3.3, 2), brakeTo=0,
             fx=[noi(.6, 'Chạy nhanh cho qua', 'think', 'tl', 1.7), noi(VAO + 3.6, 'Chết máy rồi!', 'angry', 'tl', 2.0), fx('x', VAO + 4.0, 2.8)]))
V.append(veh('l1_m', 'xe máy bị sóng xô ngã', 'moto', '#ef6c00', T1, [P(5.0, -1.4 + U(12) * (VAO + 1.5), 12), P(5.0, -170, 12)], keep=False, style='helmet', brakeAt=round(VAO + 1.55, 2), brakeTo=0, squeal='off', fall=NGA(1.2, -.5, 'time', VAO + 1.6), fx=[noi(VAO + 2.2, 'Á!', 'angry', 'br', 1.2)]))
V += [toi('l1_s1', 'car', A, 17, VAO + 4.4, 34, T1, 4), toi('l1_s2', 'moto', 3.6, 14.5, VAO + 4.0, 32, T1, 1), toi('l1_s3', 'car', B, 16.4, VAO + 4.6, 32, T1, 2), toi('l1_s4', 'moto', 6.8, 14, VAO + 4.4, 30, T1, 5)]
P1 = round(VAO + 4.5, 2)
# ---------- TH2: bám theo xe bán tải ----------
T2 = round(P1 + GAP3, 2)
V += nen('l2', T2)
CM2 = T2 + 3.4                                         # tắt máy
V.append(veh('r2', 'TRƯỜNG HỢP 2: bám theo xe gầm cao', 'car', CHINH, T2, [P(A, 13.5, 17), P(A, -2, 15), P(A, -30, 9)], main=True, keep=False, nhaGa=True, squeal='off', brakeAt=round(CM2 + .5, 2), brakeTo=0,
             fx=[noi(T2 + .8, 'Xe trước qua được mà', 'think', 'tl', 1.8), noi(CM2 + 1.2, 'Đề lại xem nào…', 'think', 'tl', 1.8), fx('hazard', CM2 + 3.0, 40), fx('x', CM2 + 3.2, 2.8)]))
V.append(veh('l2_bt', 'xe bán tải gầm cao đi qua được', 'pickup', '#2f5fa8', T2, [P(A, 3.0, 17), P(A, -30, 17), P(A, -185, 30)], keep=False))
V += [toi('l2_s1', 'car', A, 15.5, T2 + 5.6, 26, T2, 4), toi('l2_s2', 'moto', 5.0, 13.2, T2 + 4.8, 26, T2, 1), toi('l2_s3', 'car', B + .1, 18.4, T2 + 6.2, 26, T2, 2)]
P2 = round(CM2 + 4.0, 2)
# ---------- TH3: dừng xem rồi quay đầu ----------
T3 = round(P2 + GAP3, 2)
DUNG = T3 + 2.4
QD = T3 + 5.9                                          # quay đầu
V += nen('l3', T3, xuong=False) + [xe('l3_x0', 'xe ngược chiều lội chậm', 'truck', -A, 24, -A, 165, 14, T3, mau='#1f62c4'), xe('l3_x1', 'xe ngược chiều lội chậm', 'bus', -B, 36, -B, 165, 14, T3, i=2)]
V.append(veh('l3_n', 'ô tô phía trước, nước tới nửa bánh', 'car', '#c9a227', T3, [P(B - .2, 1.5, 6), P(B - .2, -185, 6)], keep=False))
m = U(32); YD = 17.0
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng trước mép nước, xem rồi quay lại', 'car', CHINH, T3,
             [P(2.2, YD + m * (DUNG - T3 - m / 8), 32), P(2.2, YD, 30, go=round(QD, 2)), P(2.2, YD - .03, 1, sig='L'), P(2.0, YD - 2.2, 9, sig='L'), P(.6, YD - 5.0, 11, sig='L'), P(-1.9, YD - 6.0, 12, sig='L'), P(-4.3, YD - 4.4, 13, sig='L'), P(-5.2, YD - .8, 15), P(-5.2, YD + 6, 22), P(-5.0, 165, 30)],
             main=True, keep=False, fx=[nhin(DUNG + .1, 2.2, 'truoc'), noi(DUNG + .3, 'Xem xe khác đi đã', 'say', 'tl', 1.9), noi(QD - .9, 'Ngập nửa bánh, quay lại', 'say', 'tl', 1.9), fx('v', QD + 3.6, 2.8)]))
V += [toi('l3_s1', 'car', A, 31, T3 + 5.4, 28, T3, 4), toi('l3_s2', 'moto', 5.0, 15, T3 + 4.2, 26, T3, 1)]
P3 = round(QD + 4.0, 2)
T4 = round(P3 + GAP3, 2)
Z = 38
CUES = [cue(0, .8, 13, Z), cue(VAO - .3, .8, -1, Z, 1.8), cue(VAO + 3.0, .8, -14, Z, 1.5), cue(T2, .8, 4, Z), cue(T2 + 1.5, .8, -4, Z, 2.4), cue(T3, .8, 12, Z), cue(QD + 1.4, .6, 18, Z, 1.8), cue(QD + 4.4, .6, 38, Z, 4.5)]
ZOOMS = [khung_nguy('z1', VAO + .25, 1.5, 'r1', 'NƯỚC DỘI LÊN ĐẦU XE', mag=1.7, px=76, py=79),
         khung_nguy('z2', T2 + 1.0, 1.9, 'l2_bt', 'XE NÀY GẦM CAO', mag=1.7, px=76, py=80),
         zoom('z3', DUNG + .2, 2.3, 0, 0, mag=2.0, caption='NƯỚC TỚI NỬA BÁNH', color='#ffd21f', px=76, py=80, size=36, target='l3_n')]
POPS = [(P1, 'Chạy nhanh là đẩy nước vào máy', 'Sóng của bạn còn xô ngã người đi xe máy.'),
        (P2, 'Chết máy mà đề lại là hỏng thêm', 'Nước đã vào máy, đề nữa có thể cong tay biên.'),
        (P3, 'Ngập tới nửa bánh thì quay lại', 'Nông hơn thì đi chậm, ga đều, cách xa xe trước.')]
LUAT = ('Gặp đường ngập thì làm gì?', '• Theo luật, tốc độ phải hợp đường và thời tiết.\n• Mưa, đường trơn: giảm tốc hoặc dừng lại.\n• Lỡ chết máy: đừng đề lại, gọi cứu hộ.', 'Luật TTATGTĐB 2024 · Điều 12')


def sua(S):
    for p, k in zip(S['popups'], ('✗ TRƯỜNG HỢP 1 · SAI LUẬT', '✗ TRƯỜNG HỢP 2 · VẪN SAI', '✓ TRƯỜNG HỢP 3 · ĐÚNG CÁCH')): p['kicker'] = k
    S['popups'][-1]['dur'] = 5.6
    S['tuaDe']['mau'] = 'ngoc'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'r2', 'r3')


if __name__ == '__main__':
    ket('ĐƯỜNG NGẬP: QUA HAY QUAY LẠI?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua, env=dict(time='day', rain='heavy', slow=False, lights=True, thunder=False))
    print('P', P1, P2, P3, 'QD', QD)
# Sinh nhà cây: bocay.json = [] (không cần bỏ cây nào)
