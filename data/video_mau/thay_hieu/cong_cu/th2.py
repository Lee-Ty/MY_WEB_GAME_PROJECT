"""Thầy Hiếu, bài riêng số 2 — Mưa to: bật đèn khẩn cấp à? Cao tốc, trời mưa to, xẩm tối. Xe chính là ô tô, làn phải, phía trước có xe tải chạy chậm nên phải sang làn trái.
TH1 bật khẩn cấp chạy rồi chuyển làn: hai đèn cùng nháy nên xe sau không biết xe chính sang bên nào, phanh gấp. (Luật KHÔNG cấm bật khẩn cấp khi đang chạy; cái sai là chuyển làn mà không có tín hiệu báo hướng.)
TH2 không bật đèn nào: xe sau tới sát mới thấy, phanh gấp. TH3 đèn chiếu gần, chạy chậm lại, cách xa xe trước, nhìn gương, xi nhan rồi mới sang.
Camera bám một xe dẫn ở làn trái chạy cùng tốc độ xe chính để thấy cả phía sau lẫn phía trước, không trống ruộng."""
import t20
from cao_toc import *

t20.DP = 3.5
GAP3 = 3.75
LE = 3.2
ROADS, OBJS, B = cao_toc(Y0=-900, Y1=420, le=LE)
U = lambda v: v / 3.6
V = []


def nguoc(n, t0):
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car' if i % 3 else 'truck', -L2 if i % 2 else -L1, -560 + 46 * i + (15 if i % 2 else 0), -L2 if i % 2 else -L1, 415, 62 if i % 2 else 68, t0, i=i) for i in range(16)]


def dan(n, t0, y, v):
    """Xe dẫn ở làn trái, cùng tốc độ xe chính; camera bám xe này."""
    return xe(f'{n}_dan', 'xe chạy trước ở làn trái', 'car', L1, y, L1, -890, v, t0, i=3)


# ---------- TH1: bật khẩn cấp chạy, rồi chuyển làn ----------
T1 = 0
V1 = 60; Y1_ = 150
SA1 = 3.5                                              # bắt đầu lấn sang trái
ys = Y1_ - U(V1) * SA1
V += nguoc('l1', T1) + [dan('l1', T1, Y1_ - 15, V1)]
V.append(veh('r1', 'TRƯỜNG HỢP 1: bật khẩn cấp chạy rồi chuyển làn', 'car', CHINH, T1, [P(L2, Y1_, V1, sig='H'), P(L2, ys, V1, sig='H'), P((L1 + L2) / 2, ys - 13, V1, sig='H'), P(L1, ys - 27, V1, sig='H'), P(L1, -890, V1, sig='H')], main=True, keep=False,
             fx=[noi(.8, 'Mưa to, bật khẩn cấp cho chắc', 'think', 'bl', 2.0), fx('x', SA1 + 2.9, 2.8)]))
V.append(xe('l1_tai', 'xe tải chạy chậm phía trước', 'truck', L2, ys - 34 + U(44) * SA1, L2, -890, 44, T1, mau='#1f62c4'))
VS = 82
TPH1 = SA1 + .75                                       # xe sau phanh
ysau = ys - U(V1) * .75 + 4.4 + 9.5                    # chỗ xe sau lúc bắt đầu phanh
V.append(veh('l1_s', 'xe phía sau ở làn trái phanh gấp', 'car', '#8c2f39', T1, [P(L1, ysau + U(VS) * TPH1, VS), P(L1, ysau - 24, VS), P(L1, -890, V1 - 1)], keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(TPH1, 2), brakeTo=round(TPH1 + 1.15, 2),
             fx=[noi(SA1 - 1.0, 'Đèn vậy là đi đâu?', 'think', 'bl', 1.9), fx('horn', TPH1 + .1, 1.2)]))
V.append(xe('l1_s2', 'xe tải phía sau', 'truck', L2, Y1_ + 34, L2, -890, 58, T1, mau='#2e7d5b'))
P1 = round(SA1 + 4.0, 2)
# ---------- TH2: không bật đèn nào ----------
T2 = round(P1 + GAP3, 2)
V2 = 62; Y2_ = 150
TPH2 = T2 + 4.3
V += nguoc('l2', T2) + [dan('l2', T2, Y2_ - 15, V2)]
V.append(veh('r2', 'TRƯỜNG HỢP 2: chạy trong mưa mà không bật đèn', 'car', CHINH, T2, [P(L2, Y2_, V2), P(L2, -890, V2)], main=True, keep=False, lights='off', stopLamp=False,
             fx=[noi(T2 + 1.0, 'Mình vẫn thấy đường mà', 'think', 'bl', 2.0), fx('x', TPH2 + 2.0, 2.8)]))
VS2 = 85
y2p = Y2_ - U(V2) * (TPH2 - T2) + 5.7 + 6.6            # xe tải phía sau lúc phanh, cách đuôi xe chính chừng 6,6 m
V.append(veh('l2_s', 'xe tải phía sau tới sát mới thấy', 'truck', '#1f62c4', T2, [P(L2, y2p + U(VS2) * (TPH2 - T2), VS2), P(L2, y2p - 22, VS2), P(L2, -890, V2 - 1)], keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(TPH2, 2), brakeTo=round(TPH2 + 1.0, 2),
             fx=[fx('horn', TPH2 + .1, 1.3), noi(TPH2 + .8, 'Không đèn, sao thấy?!', 'angry', 'bl', 2.0)]))
V.append(xe('l2_t', 'xe chạy trước', 'car', L2, Y2_ - 40, L2, -890, V2, T2, i=1))
P2 = round(TPH2 + 3.0, 2)
# ---------- TH3: chiếu gần, chậm lại, xi nhan ----------
T3 = round(P2 + GAP3, 2)
V3 = 54; Y3_ = 150
XI = T3 + 3.3                                          # xi nhan
SA3 = XI + 2.1                                         # sang làn, xi nhan đã nháy hơn 2 giây
V += nguoc('l3', T3) + [dan('l3', T3, Y3_ - 26, V3)]
y3 = lambda t: Y3_ - U(V3) * (t - T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: đèn chiếu gần, giãn khoảng cách, xi nhan', 'car', CHINH, T3, [P(L2, Y3_, V3), P(L2, y3(XI), V3, sig='L'), P(L2, y3(SA3), V3, sig='L'), P((L1 + L2) / 2, y3(SA3) - 16, V3, sig='L'), P(L1, y3(SA3) - 32, V3, sig='L'), P(L1, y3(SA3) - 40, V3), P(L1, -890, V3)], main=True, keep=False,
             fx=[thuoc(T3 + .5, 3.0, 'l3_tai', 'xanh', 'CÁCH XA RA'), nhin(T3 + 1.5, 2.3, 'guong', 'left'), fx('v', SA3 + 2.1, 2.8)]))
V.append(xe('l3_tai', 'xe tải chạy chậm phía trước', 'truck', L2, Y3_ - 52, L2, -890, 46, T3, mau='#1f62c4'))
V.append(xe('l3_s2', 'xe phía sau còn xa, thấy xi nhan thì chừa chỗ', 'car', L1, Y3_ + 44, L1, -890, V3, T3, mau='#8c2f39'))
V.append(xe('l3_s3', 'xe khách phía sau', 'bus', L2, Y3_ + 30, L2, -890, V3 - 6, T3, i=4))
P3 = round(SA3 + 2.4, 2)
T4 = round(P3 + GAP3, 2)
Z = 31
f = lambda t, n, tr=0, z=Z: cue(round(t, 2), 0, 0, z, tr, mode='follow', vid=f'{n}_dan')
CUES = [f(0, 'l1'), f(T2, 'l2'), f(T3, 'l3', 0, 27)]
ZOOMS = [khung_nguy('z1', 1.6, 2.6, 'r1', 'HAI ĐÈN CÙNG NHÁY', mag=1.8, px=25, py=27),
         khung_nguy('z2', T2 + 3.1, 2.3, 'l2_s', 'XE SAU ĐANG TỚI NHANH', mag=1.4, px=25, py=27),
         nhin_sau('z3', T3 + 1.5, 2.4, 'l3_s2', 'chuyen_trai', 'XE CÒN XA'),
         zoom('z4', XI + .75, 1.9, 0, 0, mag=1.8, caption='CHỈ NHÁY MỘT BÊN', color='#2fd17a', px=25, py=27, size=36, target='r3')]
POPS = [(P1, 'Hai đèn cùng nháy thì mất xi nhan', 'Xe sau tưởng bạn đang hỏng xe, không ngờ bạn sang làn.'),
        (P2, 'Bạn thấy đường, người khác không thấy bạn', 'Mưa to thì đèn là để người ta nhìn ra mình.'),
        (P3, 'Đèn chiếu gần, chậm lại, cách xa ra', 'Đèn khẩn cấp để dành cho lúc xe phải dừng.')]
LUAT = ('Mưa to, bật đèn nào?', '• Theo luật, trời mưa hạn chế tầm nhìn phải bật đèn chiếu sáng.\n• Chuyển làn phải báo trước, đừng để đèn khẩn cấp che xi nhan.\n• Mưa quá to thì tìm chỗ an toàn dừng lại, lúc đó mới bật khẩn cấp.', 'Luật TTATGTĐB 2024 · Điều 12, 13, 20')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'dem'
    S['camera']['offY'] = -9                           # xe dẫn ở trên tâm khung, xe chính ở dưới
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r3',)


ket('MƯA TO: BẬT ĐÈN KHẨN CẤP À?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', B=B, sua=sua, env={'rain': 'heavy', 'slow': False, 'time': 'dusk', 'thunder': False, 'rainVol': .35})
print('P', P1, P2, P3)
# Cao tốc có ruộng sẵn, không cần sinh nhà cây.
