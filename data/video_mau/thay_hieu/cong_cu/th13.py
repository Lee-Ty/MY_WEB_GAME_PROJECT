"""Thầy Hiếu, bài riêng số 13 — Đổ đèo dài: rà phanh suốt à? Xe chính là ô tô số tự động, đường đèo 1 làn mỗi chiều đang xuống dốc (đi lên trên màn hình), tim đường vàng liền kép, hộ lan bên phải, rừng hai bên.
TH1 rà phanh liên tục: phanh nóng, mất dần tác dụng, xe nhanh lên, đâm đuôi xe tải đi trước. TH2 về N cho đỡ xăng: xe trôi nhanh dần, không ghì được, lấn sang trái gặp xe ngược chiều.
TH3 về số thấp cho động cơ ghì, phanh từng nhịp rồi nhả: tốc độ đều. Bài kỹ năng, không gắn điều luật."""
from thc import *

ROADS = [road('v1', 'v', 0, -420, 200, lanes=1, solid=0, center='double')]
A = 1.75
OBJS = [obj('rail', 5.0, -110, 0, w=.5, len=620, post=2), sign('W.219', '', 7.2, 24, 3.0), sign('W.219', '', 7.2, -70, 3.0), obj('S', A, 40), obj('S', -A, -30, 180)]
for i in range(150):
    s = -1 if i % 2 else 1; y = 195 - i * 4.05; q = (i * 37 % 100) / 100
    OBJS.append(obj('tree', round(s * (9.2 + 1.6 * q), 1), round(y, 1), size=round(.95 + .35 * q, 2)))
    OBJS.append(obj('tree', round(s * (13.4 + 2.2 * (1 - q)), 1), round(y - 1.8, 1), size=round(1.0 + .4 * (1 - q), 2)))
OBJS = [o for o in OBJS if o['k'] != 'tree' or all(math.hypot(o['x'] - 7.2, o['y'] - y) > 5 for y in (24, -70))]      # cây không che biển
V = []


def nen(n, t0, bo_=()):
    return dong(n + '_e', t0, 'v', -A, 1, 34, -300, 60, 42, ('truck', 'car', 'moto', 'car'), xa=195, bo_qua=bo_)


# ---------- TH1: rà phanh suốt ----------
T1 = 0
CH = 6.4
yc = -44.0                                             # tâm xe tải lúc bị đâm
V += nen('l1', T1)
V.append(veh('l1_tk', 'xe tải xuống dốc chậm', 'truck', '#1f62c4', T1, [P(A, yc + U(26) * CH, 26), P(A, -415, 26)], keep=False))
d = (U(38) * 3.0, U(44) * 1.6, U(52) * (CH - 4.6))
y1 = yc + 3.5 + 2.2
V.append(veh('r1', 'TRƯỜNG HỢP 1: rà phanh suốt đường đèo', 'car', CHINH, T1, [P(A, y1 + sum(d), 38), P(A, y1 + d[1] + d[2], 38), P(A, y1 + d[2], 44), P(A, y1, 52), P(A, -415, 52)], main=True, keep=False, nhaGa=True, fx=[noi(.8, 'Rà phanh cho chắc', 'think', 'tl', 1.8), noi(CH - 2.0, 'Phanh không ăn nữa!', 'angry', 'tl', 1.8), fx('horn', CH - .9, .8), fx('x', CH + 1.3, 2.8)]))
P1 = round(CH + 2.0, 2)
# ---------- TH2: về N ----------
T2 = round(P1 + GAP3, 2)
PH = T2 + 5.8
y2 = -40.0
V += nen('l2', T2, [(-300, 60)])
V.append(veh('l2_tk', 'xe tải xuống dốc chậm', 'truck', '#1f62c4', T2, [P(A, y2 - 1 + U(26) * (PH - T2), 26), P(A, -415, 26)], keep=False))
e = (U(40) * 2.4, U(54) * 1.8, U(66) * (PH - T2 - 4.2))
V.append(veh('r2', 'TRƯỜNG HỢP 2: về N cho xe trôi đỡ xăng', 'car', CHINH, T2, [P(A, y2 + 4 + sum(e), 40), P(A, y2 + 4 + e[1] + e[2], 40), P(A, y2 + 4 + e[2] - 4, 54), P(-1.0, y2 + 10, 66), P(-1.4, y2 + 4, 66), P(-1.4, -415, 66)], main=True, keep=False, **phanh(PH), nhaGa=True, fx=[noi(T2 + .8, 'Về N cho đỡ xăng', 'think', 'tl', 1.8), noi(PH - 1.9, 'Nhanh quá, ghì không nổi!', 'angry', 'tl', 1.7), fx('x', PH + 2.6, 2.8)]))
yn = y2 + 4 - quang_phanh(66) - 2.2 - 3.4 - 2.2 - quang_phanh(34)
V.append(veh('l2_n', 'xe ngược chiều phanh gấp', 'car', '#c9a227', T2, [P(-A, yn - U(34) * (PH - T2), 34), P(-A, 195, 34)], keep=False, **phanh(PH), fx=[fx('horn', PH - .4, 1.4)]))
P2 = round(PH + 3.0, 2)
# ---------- TH3: số thấp, phanh nhịp ----------
T3 = round(P2 + GAP3, 2)
V += nen('l3', T3)
V.append(veh('l3_tk', 'xe tải xuống dốc chậm', 'truck', '#1f62c4', T3, [P(A, 0, 28), P(A, -415, 28)], keep=False))
V.append(veh('r3', 'TRƯỜNG HỢP 3: số thấp, phanh từng nhịp rồi nhả', 'car', CHINH, T3, [P(A, 26, 30), P(A, 26 - U(30) * 2.4, 30), P(A, 26 - U(30) * 2.4 - U(33) * 1.4, 33), P(A, 26 - U(30) * 2.4 - U(33) * 1.4 - U(28) * 1.4, 28), P(A, -30, 31), P(A, -40, 28), P(A, -415, 28)], main=True, keep=False, fx=[noi(T3 + .8, 'Về số thấp trước đã', 'say', 'tl', 1.9), fx('gap', T3 + 3.0, 3.4, to='l3_tk', mau='xanh', cap='CÁCH XE TRƯỚC'), fx('v', T3 + 6.6, 2.8)]))
P3 = round(T3 + 7.0, 2)
T4 = round(P3 + GAP3, 2)
Z = 36
CUES = [bam(0, Z, 'r1'), bam(T2, Z, 'r2'), bam(T3, Z, 'r3')]
ZOOMS = [dap('z1', 1.2, P1 + 2.4 - 1.2, 'r1', [[0, 'phanh', .45], [CH - 2.2, 'phanh', .8], [CH - 1.4, 'phanh', 1]], 'RÀ PHANH LIÊN TỤC', 'PHANH NÓNG, ĐẠP KHÔNG ĂN', CH - 2.0),
         dap('z2', T2 + 1.2, P2 + 2.4 - T2 - 1.2, 'r2', [[0, 'phanh', 0], [PH - 1.6, 'phanh', .7], [PH, 'phanh', 1]], 'SỐ N: MÁY KHÔNG GHÌ XE', 'CHỈ CÒN MỖI CHÂN PHANH', PH - 1.6),
         dap('z3', T3 + 1.2, P3 + 2.4 - T3 - 1.2, 'r3', [[0, 'phanh', 0], [T3 + 3.8, 'phanh', .6], [T3 + 4.8, 'phanh', 0], [T3 + 6.6, 'phanh', .6], [T3 + 7.4, 'phanh', 0]], 'SỐ THẤP (L, 2): MÁY GHÌ XE', 'PHANH MỘT NHỊP, RỒI NHẢ', T3 + 3.8, True)]
POPS = [(P1, 'Rà phanh suốt là phanh cháy', 'Má phanh quá nóng thì đạp hết cũng không ăn.'), (P2, 'Về N là bỏ mất phanh động cơ', 'Xe trôi mỗi lúc một nhanh, phanh gánh hết.'), (P3, 'Số thấp ghì xe, phanh từng nhịp', 'Phanh có lúc nghỉ thì mới còn nguội.')]
LUAT = ('Đổ đèo dài thì đi thế nào?', '• Về số thấp ngay từ đỉnh dốc.\n• Phanh một nhịp cho chậm lại, rồi nhả hẳn.\n• Có mùi khét: dừng chỗ an toàn cho nguội.', 'Kỹ năng')
if __name__ == '__main__':
    ket('ĐỔ ĐÈO DÀI: RÀ PHANH SUỐT À?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('son', CACHK)); xong(.42, -1)
    S = json.load(open('canh.json', encoding='utf8')); S['map'].update(tiles=False, sideColor='#a99a72'); save(S, 'canh.json')      # lề đất, không phải vỉa hè phố
    print('P', P1, P2, P3, 'CH', CH, 'PH', PH)
# Không sinh nhà cây (đường đèo có rừng sẵn)
