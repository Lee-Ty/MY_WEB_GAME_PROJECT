"""Video 23 — Đang chạy trên cao tốc, có xe khác nhập làn: nhường tốc hay nhường làn? (góc nhìn ngược lại của video 13)
Kịch bản: data/video_mau/KICH_BAN_VIDEO23_NHUONG_XE_NHAP_LAN.md. Xe nhập làn (vàng) chạy y hệt nhau ở cả 4 trường hợp, chỉ khác chỗ sang làn ở TH1 vì bị chặn.
TH1 giữ ga, không nhường: xe kia hết làn phải chen, phanh gấp, xe tải đâm đuôi. TH2 lách trái không nhìn gương: ép xe ở điểm mù.
TH3 làn trái có xe khách: nhả ga sớm 80 -> 68, không phanh. TH4 làn trái trống: gương, xi nhan, ngoái lại, sang trái sớm rồi về lại làn phải."""
from nen23 import *

CHINH, VANG, DO = '#e8503a', '#c9a227', '#b3261e'
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#6b8f71', '#9aa3ad']
V80 = 80 / 3.6
OBJS = [o for o in OBJS if o['k'] != 'gantry' and not (o['k'] == 'tree' and -60 < o['y'] < -20)]   # bỏ giá cũ và cây ở chỗ đặt giá mới
OBJS += [rail(XEDGE + 1.55, Y1, XEDGE + 1.55, 121)]
# --- biển báo như bài 13 bản người dùng chỉnh (_2): bảng nhập làn trên đảo, bảng lối vào cạnh nhánh, giá long môn tối đa/tối thiểu, biển đường hẹp trước khi hết làn ---
B13 = json.load(open(ROOT + '/data/video_mau/video13_nhap_cao_toc_2.json', encoding='utf8'))
B = KhoBien()
for q in B13['custom']:
    B.them(q['id'], q['code'], q['name'], B13['signImg'][q['id']])
B.them('xnhaplan200', 'NHẬP LÀN 200 m', 'Bảng nhập làn, cách 200 m', bien_nhap_lan('200 m'))
YB = G0 + 200                        # bảng báo trước đặt đúng 200 m trước mũi xương cá
YG = -30                             # giá long môn: sau chỗ nhập một đoạn để không che xe đang nhập (bài 13 đặt ở -8)
OBJS += [sign('xnhaplan200', '', 14.1, YB, 6.4), sign('xnhaplan', '', 10.75, 60, 5), sign('xloivao', '', 19.2, 57.25, 7),
         obj('gantry', 7.5, YG, 0, dir='up', span=13, alpha=1, arch=True, stopBack=0, ctrl=False, panels=[]),
         sign('P.127', '', 5.25, YG - 2, 3.2), sign('R.306', '', 9.25, YG - 2, 3.2), sign('W.203:abc', 'c', 15.25, -52, 3.2)]
OBJS[-3]['value'] = '100'; OBJS[-2]['value'] = '60'
# lề phải phía trước nút nhập: nối thẳng với mép đảo cỏ (bo vỉa trắng ở XEDGE + 1, hộ lan ở XEDGE + 1,55)
YL = 121.5
for o in OBJS:
    if o['k'] == 'ramp' and abs(o['x'] - (XEDGE + 1.4)) < .01:
        o.update(y=round((Y0 + YL) / 2, 3), len=YL - Y0)
OBJS.insert(0, ramp_obj(XEDGE + .58, YL - 1, Y1 - YL + 1, w=.86, edgeR='solid', edgeW=.3, verge='grass', vergeW=2.6, vergeSide='right'))


def doi_toc(x, y0, v0, v1, a, buoc=1.5, **kw):
    """Các điểm đổi tốc độ từ từ v0 -> v1 (km/h), gia tốc a (m/s²), chạy thẳng lên từ y0. App tự đổi tốc độ rất nhanh nên phải chia nhỏ."""
    n = max(1, round(abs(v1 - v0) / buoc)); out = []
    for i in range(1, n + 1):
        v = v0 + (v1 - v0) * i / n
        out.append(P(x, y0 - abs((v / 3.6) ** 2 - (v0 / 3.6) ** 2) / 2 / a, round(v, 1), **kw))
    return out


def nhap(id, t0, y_sang=-6, **kw):
    """Xe nhập làn: nhánh 58 km/h, tăng dần tới 80 (2 m/s²) trong làn tăng tốc, xi nhan trái, bắt đầu sang làn ở y_sang."""
    p = [P(*ramp_xy(88), 58), P(*ramp_xy(62), 58), P(*ramp_xy(40), 58), P(*ramp_xy(20), 58), P(LA, G0 - 1, 60)]
    p += [q for q in doi_toc(LA, G0 - 1, 60, 80, 2.0, sig='L') if q['y'] > y_sang + 3]
    p += [P(LA, y_sang, max(p[-1]['v'], 76), sig='L'), P(L2, y_sang - 24, 80, sig='L'), P(L2, y_sang - 40, 80), P(L2, Y0, 80)]
    return veh(id, 'xe nhập làn', 'car', VANG, t0, p, keep=False, **kw)


def noi(t, dai, chu, kieu='say', ben='tl'):
    return fx('talk', t, dai, text=chu, style=kieu, side=ben, size=1, dx=0, dy=0)


def nen(n, t0, trai=(), y_doi=0):
    """Xe nền: trai = (y lúc t0, km/h) ở làn trái cùng chiều; chiều ngược lại hai làn."""
    V = [veh(f'{n}_t{k}', 'xe làn trái', 'car', COL[(k * 2 + 1) % 6], t0, [P(L1, y, v), P(L1, Y0, v)], keep=False) for k, (y, v) in enumerate(trai)]
    for k, (x, y, v) in enumerate([(-L1, -140, 90), (-L2, -90, 76), (-L1, -40, 90), (-L2, 10, 76), (-L1, 60, 90), (-L2, 110, 76), (-L1, 150, 90)]):
        V.append(veh(f'{n}_d{k}', 'xe chiều ngược lại', 'truck' if k in (1, 5) else 'car', COL[(k + 2) % 6], t0, [P(x, y + y_doi, v), P(x, Y1 - 5, v)], keep=False))
    return V


V = []
YA = 168.5 + 2.6                     # xe chính chạy đều 80 mà ở đây lúc xe nhập xuất hiện thì hai xe ngang hông nhau trong làn tăng tốc
DT0 = .3                             # xe nhập xuất hiện sau đầu trường hợp (TH1, TH2)
# ---------- TH1: giữ ga, không nhường ----------
T1 = 0
Y1A = 266                            # TH1 xuất phát trước bảng 200 m để người xem thấy bảng ngay đầu bài
D1 = (Y1A - (YA + V80 * DT0)) / V80
TB = round(11.55 + D1, 2)                           # xe chính phanh gấp
y0 = YA + V80 * DT0
V += nen('l1', T1, [(Y1A - 52, 80), (Y1A + 70, 80)], 60)
V.append(nhap('x1', T1 + DT0 + D1, -90, fx=[noi(7.6 + D1, 1.7, 'Cho vào với!', 'say', 'br')]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: giữ ga, không nhường', 'car', CHINH, T1, [P(L2, Y1A, 80), P(L2, Y0, 80)], main=True, keep=False, **phanh(TB),
             fx=[noi(3.9 + D1, 2.2, 'Đường mình mà!', 'say', 'tl'), fx('horn', TB - .35, .8), nhan_phanh(TB, 1.9), fx('x', TB + 3.1, 3.0)]))
YS = chay(Y1A, 80, T1, TB) - quang_phanh(80)
TD = TB + 2.3
V.append(dam_duoi('l1_tk', 'xe tải bám sát phía sau', 'truck', '#1f62c4', L2, T1, 80, TD, YS + .2, fx=[noi(TD + .5, 2.0, 'Phanh kiểu gì vậy?!', 'angry', 'bl')]))
P1 = round(TB + 3.6, 2)
# ---------- TH2: lách trái không nhìn gương ----------
T2 = round(P1 + 3.7, 2)
TS = T2 + 6.5                        # bắt đầu đánh lái
ys = chay(y0, 80, T2, TS)
V += nen('l2', T2, [(y0 - 60, 80)])
V.append(nhap('x2', T2 + DT0))
V.append(veh('r2', 'TRƯỜNG HỢP 2: lách trái không nhìn gương', 'car', CHINH, T2,
             [P(L2, y0, 80), P(L2, ys, 80), P((L1 + L2) / 2, ys - 13, 80, sig='L'), P(L1, ys - 26, 80, sig='L'), P(L1, ys - 60, 80), P(L1, Y0, 80)], main=True, keep=False,
             fx=[noi(TS - .5, 1.9, 'Nhường cho nè!', 'say', 'tr'), fx('x', TS + 2.4, 3.0)]))
V.append(veh('l2_do', 'ô tô ở điểm mù làn trái', 'car', DO, T2, [P(L1, ys + 11.5 + 100 / 3.6 * (TS - T2), 100), P(L1, ys - 60, 100), P(L1, Y0, 78)], keep=False,
             **phanh(TS + .6, TS + 2.3), fx=[fx('horn', TS + .8, 1.0), nhan_phanh(TS + .6, 1.8), noi(TS + 2.5, 2.0, 'Nhìn gương chứ!', 'angry', 'bl')]))
P2 = round(TS + 3.3, 2)
# ---------- TH3: làn trái có xe -> nhường tốc ----------
T3 = round(P2 + 3.7, 2)
YX = 300                             # xuất phát trước biển nhập làn
TM = (YX - YA) / V80                 # xe nhập xuất hiện đúng nhịp như TH1, TH2 nếu xe chính cứ giữ 80
V += nen('l3', T3, [(YX - 70, 92)], 40)
V.append(nhap('x3', T3 + TM, fx=[noi(T3 + TM + 8.9, 1.9, 'Cảm ơn!', 'say', 'br')]))
NHA = 186
V.append(veh('r3', 'TRƯỜNG HỢP 3: làn trái có xe, nhả ga sớm', 'car', CHINH, T3,
             [P(L2, YX, 80), P(L2, NHA, 80)] + doi_toc(L2, NHA, 80, 68, .8) + [P(L2, -55, 68)] + doi_toc(L2, -55, 68, 78, .8) + [P(L2, Y0, 78)], main=True, keep=False, nhaGa=True,
             fx=[nhin(T3 + 1.5, 1.4, 'truoc', 'right'), nhin(T3 + 3.1, 5.2), noi(T3 + 5.4, 2.4, 'Trái bận, nhả ga', 'think', 'br'),
                 thuoc(T3 + 13.0, 4.2, 'x3', 'xanh', 'CHỖ TRỐNG'), fx('v', T3 + 15.6, 3.0)]))
V.append(veh('l3_kh', 'xe khách làn trái', 'bus', '#3f8f86', T3, [P(L1, YX + 46, 98), P(L1, Y0, 98)], keep=False))
P3 = round(T3 + 16.6, 2)
# ---------- TH4: làn trái trống -> nhường làn ----------
Y4 = 262; D4 = (YX - Y4) / V80       # vào sớm hơn TH3 vì biển đã giới thiệu rồi
T4 = round(P3 + 3.7, 2)
V += nen('l4', T4, [(Y4 + 62, 80)])
V.append(nhap('x4', T4 + TM - D4))
V.append(veh('r4', 'TRƯỜNG HỢP 4: làn trái trống, sang trái sớm', 'car', CHINH, T4,
             [P(L2, Y4, 80), P(L2, 190, 80, sig='L'), P(L2, 132, 80, sig='L'), P(L1, 98, 80, sig='L'), P(L1, 84, 80), P(L1, 20, 80)] + doi_toc(L1, 20, 80, 98, 1.3)
             + [P(L1, -150, 98, sig='R'), P(L1, -186, 98, sig='R'), P(L2, -232, 96, sig='R'), P(L2, -250, 95), P(L2, Y0, 90)], main=True, keep=False, nhaGa=True,
             fx=[nhin(T4 + 1.0, 2.7), nhin(T4 + 4.2, 1.3, 'ngoai'), fx('v', T4 + 12.0, 3.0)]))
P4 = round(T4 + 12.8, 2)
T5 = round(P4 + 3.9, 2)
END = round(T5 + 6.8, 1)

POPS = [pop('p1', P1, 3.4, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Đúng quyền, vẫn gặp nạn', 'Xe nhập hết làn thì phải chen. Phanh gấp lúc đó, xe sau không kịp dừng.'),
        pop('p2', P2, 3.4, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Có lòng nhường, vẫn sai', 'Né một xe mà ép xe khác. Xi nhan lúc đã lách thì không còn là báo trước.'),
        pop('p3', P3, 3.4, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Trái bận: nhường tốc', 'Nhả ga sớm từ xa, khoảng trống tự mở ra. Không ai phải phanh gấp.'),
        pop('p4', P4, 3.5, 'chDung', '✓ TRƯỜNG HỢP 4 ĐÚNG', 'Trái trống: nhường làn', 'Nhìn gương, xi nhan, sang trái sớm. Qua chỗ nhập thì về lại làn phải.'),
        pop('p5', T5 + .4, 6.1, 'dark', 'LUẬT NÓI GÌ?', 'Gặp xe nhập làn cao tốc', '• Xe nhập phải xi nhan, nhường xe trên cao tốc.\n• Chuyển làn: báo trước, đủ khoảng cách an toàn.\n• Không né vào làn khẩn cấp.',
            law='Luật TTATGTĐB 2024 · Điều 13, Điều 25' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'TRƯỜNG HỢP 4'), cut('c5', T5, 'LUẬT NÓI GÌ?', clear=False)]
Z = 34
CUES = [bam(0, Z, 'r1'), cue(round(TB + 1.2, 2), 6.5, YS + 1, 38, trans=1.0), bam(T2, Z, 'r2'), bam(T3, Z, 'r3'), bam(T3 + 11.6, 28, 'r3', 1.8), bam(T4, Z, 'r4')]
ZOOMS = [zoom('z0', 1.0, 2.2, 14.1, YB - .2, mag=1.75, caption='BÁO TRƯỚC 200 M', color='#ffd21f', px=24, py=30, size=40),
         zoom('z1', round(1.8 + D1 - .9, 2), 2.2, 0, 0, mag=1.9, caption='XE SẮP NHẬP LÀN', color='#ffd21f', px=22, py=30, size=34, target='x1'),
         khung_nguy('z1b', 9.4 + D1, 2.3, 'x1', 'SẮP HẾT LÀN!', mag=1.35, px=24, py=30),
         khung_nguy('z2', T2 + 4.1, 2.2, 'l2_do', 'ĐIỂM MÙ: CÓ XE!', px=78, py=72),
         zoom('z3', T3 + .9, 1.9, 14.1, YB - .2, mag=1.75, caption='CÒN 200 M: QUYẾT ĐỊNH!', color='#ffd21f', px=26, py=30, size=40),
         nhin_sau('g3', T3 + 3.1, 5.2, 'l3_kh', 'chuyen_trai', 'CÓ XE KHÁCH'),
         nhin_sau('g4', T4 + 1.1, 2.6, 'l4_t0', 'chuyen_trai', 'XE CÒN XA')]
ZOOMS[2]['color'] = '#ff4d4f'; ZOOMS[3]['color'] = '#ff4d4f'
S = scene('CAO TỐC: NHƯỜNG TỐC HAY LÀN?', 'r1', ROADS, LIGHTS, OBJS, V, POPS, CUTS,
          (T5 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True), ('TH 4', True)]), CUES, ZOOMS, END, camzoom=Z, view={'style': 'dongho'})
S['custom'], S['signImg'] = B.custom, B.img
S['camera']['offY'] = 3
S['score']['pos'] = 'bottom'
S['caseBar'] = {'on': True}
S['map'].update({'tiles': False, 'sideColor': '#5a5d63', 'groundColor': '#9a9b6e', 'hideNames': True, 'autoScene': False})
tron_am(S)
assert not any(v['rec'] for v in V)
save(S, 'canh23.json')
print('xe', len(V), dict(T2=T2, T3=T3, T4=T4, T5=T5, P1=P1, P2=P2, P3=P3, P4=P4, TB=TB, TD=TD, TS=TS, END=END), S['tuaDe']['mau'])
