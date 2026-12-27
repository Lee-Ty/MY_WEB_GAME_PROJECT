"""Video 58 — Tan trường: đi hàng ba à? XE CHÍNH LÀ XE MÁY ĐIỆN của học sinh, đi cùng hai bạn, đường trước cổng trường, một làn mỗi chiều.
TH1 ba xe dàn ngang nói chuyện: ô tô phía sau bấm còi, hai tay lái chạm nhau, một bạn ngã nhẹ (ô tô dừng từ xa, KHÔNG chạm học sinh).
TH2 còn hai xe đi ngang, xe chính ở ngoài cùng, sát tim đường: xe tải ngược chiều phải đánh lái tránh.
TH3 đi hàng một, sát bên phải, cách nhau hai thân xe: ô tô vượt qua thoải mái."""
# ĐANG DỞ (28/12/2026), chưa giao. Còn phải sửa sau lần chụp đầu:
# 1. noi() ở đây là của chung_xe_may: noi(giây, KÉO DÀI, chữ, kiểu, bên). Đang gọi thiếu số giây kéo dài nên bong bóng hiện chữ "say", "angry". Sửa mọi lời gọi.
# 2. Va chạm ngoài ý muốn: học sinh đi bộ h0 với g1 (dời g ra trước hoặc đổi vỉa hè); xe ngược chiều l1_x_3..5 với bạn ngã (để trống quãng đó sau giây NG).
# 3. Tòa nhà TRƯỜNG HỌC: chữ bị cắt mép phải khung (tâm x 15,2): dời gần đường hoặc xoay biển để đọc trọn "TRƯỜNG HỌC" ở giây 1 của cả ba trường hợp.
# 4. Cây ở x = 5,5 – 6 che học sinh và biển W.225: dùng bocay.json.
from chung_xe_may import *
from v54 import U

ROADS = [road('v1', 'v', 0, -170, 170, lanes=1, solid=0, center='dash')]
VX = 19                                                # km/h, học sinh đi xe điện
V = []
BAN1, BAN2 = '#1d4fa3', '#ad1457'
OBJS = [obj('building', 15.2, 14, w=13, len=30, color='#d9a441', sign='TRƯỜNG HỌC', front=-1, style=''), sign('W.225', '', 5.6, 46, 2.6), sign('W.225', '', -5.6, -18, 2.6)]


def hs(id, x, y0, t0, ten='bạn học đi cùng', mau=BAN1, pts=None, **kw):
    """Học sinh đi xe máy điện."""
    return veh(id, ten, 'moto', mau, t0, pts or [P(x, y0, VX), P(x, -165, VX)], keep=False, style='helmet', **kw)


def nen(n, t0, xuong=()):
    """Học sinh đi bộ trên vỉa hè, phụ huynh chờ sát lề, xe ngược chiều."""
    ra = [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'child', c) for k, (x, y, d, v, c) in enumerate(((5.3, 20, -40, 4, '#d7574b'), (5.9, 23, -40, 4, '#2f5fa8'), (5.2, 6, -40, 3.6, '#2e7d32'), (-5.4, -8, 40, 4, '#6a1b9a'), (-5.9, -4, 40, 4.2, '#ef6c00'), (5.6, -14, -40, 4, '#c9a227')))]
    ra += [bo(f'{n}_g{k}', [(x, y, 3.5), (5.3, y + 1.5, 3.5), (5.4, y - 24, 4)], t0 + .3 * k, 'child', c) for k, (x, y, c) in enumerate(((8.4, 13, '#00897b'), (8.6, 15, '#d7574b')))]
    ra += dong(n + '_x', t0, 'v', -1.9, 1, 28, -130, 40, 17, ('moto', 'car', 'moto', 'moto'), lech=.15, xa=165, bo_qua=xuong)
    ra += dong(n + '_t', t0, 'v', 2.0, -1, 24, -120, -12, 15, ('moto', 'moto', 'car'), lech=.3, xa=165)
    return ra


# ---------- TH1: ba xe dàn ngang ----------
T1 = 0
Y1_ = 25
COI = 3.0                                              # ô tô bấm còi
NG = COI + .75                                         # hai tay lái chạm nhau, một bạn ngã
y1 = lambda t: Y1_ - U(VX) * t
V += nen('l1', T1)
V.append(hs('r1', 1.75, 0, T1, 'TRƯỜNG HỢP 1: ba xe dàn hàng ngang', CHINH, [P(1.8, Y1_, VX), P(1.8, y1(COI), VX), P(1.55, y1(COI + .45), VX), P(1.5, y1(NG), VX), P(2.2, y1(NG + .7), VX - 4), P(2.3, y1(NG) - 60, VX)], main=True, **phanh(NG + .35),
            fx=[noi(.8, 'Tối nay học gì ta?', 'say', 'br', dy=0), fx('x', NG + 1.5, 2.8)]))
V.append(hs('l1_b1', .7, 0, T1, mau=BAN1, pts=[P(.65, Y1_ + .3, VX), P(.65, y1(COI), VX), P(.68, y1(NG), VX), P(.65, -165, VX)], brakeAt=round(NG + .05, 2), brakeTo=0, fall=NGA(-.9, -1.0, 'time', NG + .12), fx=[noi(.8 + 1.5, 'Học toán!', 'say', 'tl', dy=0), noi(NG + .5, 'Á!', 'angry', 'tl')]))
V.append(hs('l1_b2', 2.9, Y1_ - .2, T1, mau=BAN2, **phanh(NG + .6)))
YO = y1(NG) + 11.5                                     # ô tô đứng cách các em chừng 8 m
V.append(veh('l1_o', 'ô tô phía sau bấm còi, dừng từ xa', 'car', '#f2f3f5', T1, [P(1.8, YO + quang_phanh(24) + U(24) * (NG + .3 - 2.0) + U(38) * 2.0, 38), P(1.8, YO + quang_phanh(24) + U(24) * (NG + .3 - 2.0), 36), P(1.8, -165, 24)], keep=False, brakeAt=round(NG + .3, 2), brakeTo=0,
             fx=[fx('horn', COI, .9)]))
P1 = round(NG + 2.7, 2)
# ---------- TH2: hai xe đi ngang, xe ngoài sát tim đường ----------
T2 = round(P1 + 3.9, 2)
GAP2 = T2 + 4.0                                        # xe tải ngang hông xe chính
Y2_ = 25
y2 = lambda t: Y2_ - U(VX) * (t - T2)
V += nen('l2', T2, xuong=[(-75, -12)])
yg = y2(GAP2)
V.append(hs('r2', .45, 0, T2, 'TRƯỜNG HỢP 2: đi hàng hai, lấn sát tim đường', CHINH, [P(.55, Y2_, VX), P(.4, yg + 6, VX), P(.42, yg + 1.5, VX), P(1.05, yg - 2.5, VX - 3), P(.8, yg - 6, VX - 4), P(1.1, yg - 10, VX - 3), P(1.1, -165, VX)], main=True,
            fx=[noi(T2 + 1.0, 'Đi hàng hai thôi mà', 'say', 'bl'), fx('x', GAP2 + 1.2, 2.8)]))
V.append(hs('l2_b1', 1.75, Y2_ + .2, T2, mau=BAN2, pts=[P(1.75, Y2_ + .2, VX), P(1.75, yg, VX), P(2.3, yg - 5, VX - 2), P(2.4, -165, VX - 1)]))
V.append(hs('l2_b2', 1.5, Y2_ + 5.5, T2, mau=BAN1))
V.append(veh('l2_tai', 'xe tải ngược chiều đánh lái tránh', 'truck', '#1f62c4', T2, [P(-1.55, yg - U(36) * (GAP2 - T2), 36), P(-1.55, yg - 12, 36), P(-2.15, yg - 3, 34), P(-2.2, yg + 6, 32), P(-1.7, yg + 18, 34), P(-1.7, 165, 38)], keep=False, fx=[fx('horn', GAP2 - 1.3, 1.6)]))
P2 = round(GAP2 + 2.3, 2)
# ---------- TH3: hàng một ----------
T3 = round(P2 + 3.9, 2)
Y3_ = 21
V += nen('l3', T3, xuong=[(-110, 20)])
V.append(hs('r3', 2.95, Y3_, T3, 'TRƯỜNG HỢP 3: đi hàng một, sát bên phải', CHINH, main=True, fx=[noi(T3 + 1.0, 'Tới nơi rồi nói', 'say', 'bl'), fx('gap', T3 + 3.4, 2.6, to='l3_b1', mau='xanh', cap='CÁCH NHAU'), fx('v', T3 + 6.2, 2.8)]))
V.append(hs('l3_b1', 3.0, Y3_ - 6, T3, mau=BAN2)); V.append(hs('l3_b2', 2.9, Y3_ + 6, T3, mau=BAN1))
YV = Y3_ + 26                                          # ô tô vượt: lấn nhẹ qua tim vạch đứt khi phía trước trống
V.append(veh('l3_o', 'ô tô vượt qua, còn chừa khoảng trống', 'car', '#f2f3f5', T3, [P(1.7, YV, 34), P(1.7, YV - 7, 34, sig='L'), P(.35, YV - 20, 34, sig='L'), P(.35, YV - 60, 34), P(1.7, YV - 78, 34, sig='R'), P(1.8, -165, 34)], keep=False))
P3 = round(T3 + 6.8, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Tay lái chạm nhau là ngã cả nhóm', 'Đi sát nhau thì không còn chỗ để tránh.'),
           ('Hàng hai vẫn là dàn hàng ngang', 'Bạn đi ngoài cùng là người gặp nguy hiểm nhất.'),
           ('Hàng một, chuyện để tới nơi hãy nói', 'Người đi trước phanh, người sau còn chỗ dừng.'),
           ('Đi xe về cùng bạn thế nào?', ['Theo luật, xe máy không được dàn hàng ngang.', 'Xe đạp, xe đạp điện chỉ được đi hàng một.', 'Đủ 16 tuổi mới được lái xe gắn máy, kể cả xe điện.']), 'Điều 31, 33, 59')
Z = 44
CUES = [bam(0, Z, 'r1'), bam(T2, Z, 'r2'), bam(T3, Z, 'r3')]
ZOOMS = [khung_nguy('z1', COI - .5, 1.5, 'l1_o', 'Ô TÔ PHÍA SAU', mag=1.6, px=77, py=74),
         khung_nguy('z2', T2 + 2.0, 1.7, 'l2_tai', 'XE TẢI NGƯỢC CHIỀU', mag=1.4, px=77, py=74)]
if __name__ == '__main__':
    luu('TAN TRƯỜNG: ĐI HÀNG BA À?', 'ngoc', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['camera']['offY'] = 3; S['crash']['vol'] = .4; save(S, 'canh.json')
    print('P', P1, P2, P3)
