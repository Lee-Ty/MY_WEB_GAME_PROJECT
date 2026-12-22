"""Video 36 — Từ đường nhánh lên cao tốc, xe tải đang tới phía sau (reel Lái Lụa 1125022980492649, 102K view).
Nền đường, nút nhập và bộ biển giống bài 13 bản _2 / bài 23 (nen23.py). Xe tải 80 km/h ở làn phải.
TH1 tranh thủ nhập sớm, cắt vạch liền ngay sau mũi xương cá. TH2 nhập ở đoạn vạch đứt nhưng chỉ 50 km/h: dưới tối thiểu, xe tải phanh gấp.
TH3 tăng tốc hết làn tăng tốc lên 80, nhìn gương trái, xi nhan, nhập ở đoạn vạch đứt với khoảng cách đủ xa."""
import json
from nen23 import *
from t20 import CHINH, GAP, camphat, noi, ket, xe

OBJS = [o for o in OBJS if o['k'] != 'gantry' and not (o['k'] == 'tree' and -60 < o['y'] < -20)]
OBJS += [rail(XEDGE + 1.55, Y1, XEDGE + 1.55, 121)]
B13 = json.load(open(ROOT + '/data/video_mau/video13_nhap_cao_toc_2.json', encoding='utf8'))
B = KhoBien()
for q in B13['custom']:
    B.them(q['id'], q['code'], q['name'], B13['signImg'][q['id']])
B.them('xnhaplan200', 'NHẬP LÀN 200 m', 'Bảng nhập làn, cách 200 m', bien_nhap_lan('200 m'))
YB = G0 + 200
YG = -30
OBJS += [sign('xnhaplan200', '', 14.1, YB, 6.4), sign('xnhaplan', '', 10.75, 60, 5), sign('xloivao', '', 19.2, 57.25, 7),
         obj('gantry', 7.5, YG, 0, dir='up', span=13, alpha=1, arch=True, stopBack=0, ctrl=False, panels=[]),
         sign('P.127', '', 5.25, YG - 2, 3.2), sign('R.306', '', 9.25, YG - 2, 3.2), sign('W.203:abc', 'c', 15.25, -52, 3.2)]
OBJS[-3]['value'] = '100'; OBJS[-2]['value'] = '60'
YL = 121.5
for o in OBJS:
    if o['k'] == 'ramp' and abs(o['x'] - (XEDGE + 1.4)) < .01:
        o.update(y=round((Y0 + YL) / 2, 3), len=YL - Y0)
OBJS.insert(0, ramp_obj(XEDGE + .58, YL - 1, Y1 - YL + 1, w=.86, edgeR='solid', edgeW=.3, verge='grass', vergeW=2.6, vergeSide='right'))
TK = '#1f62c4'


def doi_toc(x, y0, v0, v1, a, buoc=1.5, **kw):
    n = max(1, round(abs(v1 - v0) / buoc)); out = []
    for i in range(1, n + 1):
        v = v0 + (v1 - v0) * i / n
        out.append(P(x, y0 - abs((v / 3.6) ** 2 - (v0 / 3.6) ** 2) / 2 / a, round(v, 1), **kw))
    return out


NHANH = [P(*ramp_xy(56), 55), P(*ramp_xy(36), 55), P(*ramp_xy(18), 55)]
V = []


def nen(n, t0):
    return [xe(f'{n}_f{i}', 'xe làn trái', 'car', L1, y, L1, Y0, 92, t0, i=i + 2) for i, y in enumerate((60, -40))]


# ---------- TH1: nhập sớm, cắt vạch liền ----------
V += nen('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: nhập sớm, cắt vạch liền', 'car', CHINH, 0,
             NHANH + [P(LA, G0 - 2, 56, sig='L'), P(L2, G0 - 22, 60, sig='L'), P(L2, Y0, 64)], main=True, keep=False,
             fx=[noi(.6, 'Tranh thủ nhập sớm cho nhanh!', 'say', 'tl'), camphat(4.6, 'ĐÃ GHI HÌNH: ĐÈ VẠCH LIỀN NHẬP LÀN'), fx('x', 5.6, 3.0)]))
V.append(veh('l1_tk', 'xe tải 80 km/h', 'truck', TK, 0, [P(L2, 148, 80), P(L2, Y0, 80)], keep=True,
             skid='on', skidFrom=0, skidTo=0, brakeAt=4.0, brakeTo=5.4, fx=[fx('horn', 3.9, 1.2), noi(4.0, 'Ẩu thế! Vạch liền mà!', 'angry', 'bl', 2.4)]))
P1 = 7.6
# ---------- TH2: nhập đoạn vạch đứt nhưng chỉ 50 km/h ----------
T2 = P1 + GAP
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: nhập đúng chỗ nhưng chỉ 50 km/h', 'car', CHINH, T2,
             [P(*ramp_xy(56), 50), P(*ramp_xy(18), 50), P(LA, G0 - 2, 50), P(LA, -8, 50, sig='L'), P(L2, -32, 50, sig='L'), P(L2, Y0, 52)],
             main=True, keep=False, fx=[noi(T2 + .6, 'Lần này nhập ở vạch đứt, chuẩn rồi!', 'say', 'tl'), fx('x', T2 + 9.0, 3.0)]))
V.append(veh('l2_tk', 'xe tải 80 km/h', 'truck', TK, T2, [P(L2, 166, 80), P(L2, Y0, 80)], keep=True,
             skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 6.8, brakeTo=T2 + 8.4, fx=[fx('horn', T2 + 6.8, 1.2), noi(T2 + 7.2, 'Lên cao tốc mà chạy 50?!', 'angry', 'bl', 2.4)]))
P2 = T2 + 10.6
# ---------- TH3: tăng tốc lên 80, nhìn gương, nhập với khoảng cách đủ ----------
T3 = P2 + GAP
V += nen('l3', T3)
p = NHANH + [P(LA, G0 - 2, 60)] + [q for q in doi_toc(LA, G0 - 2, 60, 80, 2.4, sig='L') if q['y'] > -16]
p += [P(LA, -16, 80, sig='L'), P(L2, -42, 80, sig='L'), P(L2, -60, 82), P(L2, Y0, 82)]
V.append(veh('r3', 'TRƯỜNG HỢP 3: tăng tốc lên 80, nhìn gương, nhập vạch đứt', 'car', CHINH, T3, p, main=True, keep=False,
             fx=[nhin(T3 + 4.4, 3.2, 'guong', 'left'), fx('v', T3 + 8.4, 3.0)]))
V.append(xe('l3_tk', 'xe tải 80 km/h', 'truck', L2, 176, L2, Y0, 80, T3, mau=TK))
P3 = T3 + 10.0
T4 = P3 + GAP
ZM = 28
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [zoom('z1', 2.6, 2.2, 9.4, 26, mag=2.0, caption='VẠCH LIỀN: CHƯA ĐƯỢC NHẬP', color='#ff4d4f', px=27, py=30, size=32),
         khung_nguy('z2', T2 + 5.4, 2.2, 'r2', 'CHỈ 50 KM/H, DƯỚI TỐI THIỂU 60', px=27, py=30),
         nhin_sau('z3', T3 + 4.4, 3.2, 'l3_tk', 'chuyen_trai', 'XE TẢI CÒN XA')]
POPS = [(P1, 'Tranh thủ nhập sớm, cắt vạch liền', 'Ngay sau mũi xương cá là vạch liền: chưa được sang. Xe tải không kịp đoán.'),
        (P2, 'Đúng chỗ, nhưng nhập chỉ 50 km/h', 'Làn tăng tốc là để lên gần tốc độ dòng xe. Nhập 50 km/h làm xe tải 80 phải phanh gấp.'),
        (P3, 'Tăng tốc lên 80, nhìn gương, nhập vạch đứt', 'Bằng tốc độ dòng xe, khoảng cách đủ xa: xe tải không phải giảm tốc.')]
LUAT = ('Vào cao tốc qua làn tăng tốc',
        '• Chỉ nhập làn ở đoạn vạch đứt, có xi nhan.\n• Tăng tốc trên làn tăng tốc, không nhập khi quá chậm.\n• Nhường xe đang chạy trên cao tốc.',
        'Luật TTATGTĐB 2024 · Điều 25 · QCVN 41:2024 vạch kẻ đường')
ket('NHẬP CAO TỐC, XE TẢI PHÍA SAU?', ROADS, LIGHTS, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v36.json', B=B)
