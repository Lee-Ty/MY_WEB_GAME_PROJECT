"""Video 56, bản 2 (người dùng góp ý 28/12/2026: sắp xếp chưa hợp lý, trường hợp 2 quay đầu không đúng). XE CHÍNH LÀ XE MÁY.
Chỗ tách nhánh: đi thẳng là lên cao tốc (cấm xe máy), nhánh phải là đường gom. Mũi tách nhánh ở y = 0, hai biển I.437, P.104 đứng ở đảo giữa cao tốc và đường gom, nhắc lại bên phải cao tốc.
TH1 nghe bản đồ, đi thẳng qua mũi tách nhánh lên hẳn cao tốc: xe tải 80 km/h lướt sát bên. TH2 đã ở trên cao tốc (y -130 trở đi), tấp làn khẩn cấp, quay đầu sang TRÁI, chạy ngược chiều ở làn phải: ô tô 80 km/h phanh gấp đối đầu, không chạm.
TH3 đọc biển từ xa, giảm tốc, xi nhan phải, đi vào đường gom.
Nền đường lấy nguyên phần dựng lối ra của v33.py, đổi chữ và biển. Ảnh bảng xanh trên giá long môn lấy lại từ bản 1 (máy cloud không có phông bahnschrift)."""
exec(open('v33.py', encoding='utf8').read().split('# ---------- đường đi của hàng chờ')[0])
import chung_xe_may as cx
from chung_xe_may import MCOL, NGA
from PIL import Image, ImageDraw
from bien import chu, chu_vua, XANH

import t20
t20.DP = 3.5
GAP3 = 3.75
U = lambda v: v / 3.6
OBJS[:] = [o for o in OBJS if not (o['k'] == 'roadtext')]
OBJS += [obj('roadtext', LA, 66, -90, w=12, len=2.2, text='ĐƯỜNG GOM', size=1.05), obj('S', L1, 58), obj('S', L2, 58), obj('S', L1, -18), obj('S', L2, -18)]


def bang_huong(d1, d2, cheo):
    """Bảng xanh 2:1 trên giá long môn: hai dòng chữ và mũi tên (thẳng hoặc chéo phải). Trả về ảnh PIL cho bang_ghep."""
    w, h = 1200, 600
    im = Image.new('RGBA', (w, h), XANH); g = ImageDraw.Draw(im); g.rectangle((16, 16, w - 17, h - 17), outline='white', width=12)
    x, rong = w * .395, 800                             # chữ thu vừa bề rộng, cách mép bảng và mũi tên
    if d2: g.text((x, h * .34), d1, font=chu_vua(g, d1, 170, rong), fill='white', anchor='mm'); g.text((x, h * .69), d2, font=chu_vua(g, d2, 130, rong), fill='#ffe25a', anchor='mm')
    else: g.text((x, h * .5), d1, font=chu_vua(g, d1, 178, rong), fill='white', anchor='mm')
    a = ((w * .80, h * .78), (w * .80 + 95, h * .45)) if cheo else ((w * .84, h * .78), (w * .84, h * .38))
    g.line((*a[0], *a[1]), fill='white', width=54); L = math.hypot(a[1][0] - a[0][0], a[1][1] - a[0][1]); ux, uy = (a[1][0] - a[0][0]) / L, (a[1][1] - a[0][1]) / L
    p, q = (a[1][0] + ux * 96, a[1][1] + uy * 96), (a[1][0] - ux * 20, a[1][1] - uy * 20)
    g.polygon([p, (q[0] - uy * 92, q[1] + ux * 92), (q[0] + uy * 92, q[1] - ux * 92)], fill='white')
    return im


YB = 30                                                # giá long môn trước mũi tách nhánh
GX0, GX1 = 1.0, 18.6
gx = (GX0 + GX1) / 2
O_ = bang_ghep(B, 'xct', 'CAO TỐC', bang_huong('CAO TỐC', '', False), 4.0, 5.4, gx) + bang_ghep(B, 'xgom', 'ĐƯỜNG GOM', bang_huong('ĐƯỜNG GOM', 'XE MÁY', True), 14.0, 6.4, gx)
O_.append(dict(O_[0], u=round(8.55 - gx, 3), sid='P.104', w=2.7, h=2.7))
OBJS += [gia_long_mon(GX0, GX1, YB, O_), sign('I.437', '', 14.3, -51, 2.9), sign('P.104', '', 13.7, -46, 2.7), sign('P.104', '', 13.6, -139, 2.9), sign('I.437', '', 13.6, -145, 2.9)]
OBJS += [obj('roadtext', L2, -72, -90, w=10, len=2.2, text='CAO TỐC', size=1.05), obj('S', L1, -122), obj('S', L2, -122), obj('S', L1, -176), obj('S', L2, -176)]
_x, _y = exit_xy(62)
OBJS.append(obj('roadtext', _x, _y, round(-90 + RANG * 62 / RL, 1), w=12, len=2.2, text='ĐƯỜNG GOM', size=1.05))
XM = 7.7                                               # xe máy chạy giữa làn phải
OBJS += [obj('field', 23.5 + 12.4 * c, y + 5.5, 0, w=12, len=11, rows='h', shade=(k + c) % 2, dike=.4) for k, y in enumerate(range(4, 146, 11)) for c in (0, 1)]
V = []


def nen(n, t0, trai=(210, 150, 96, 36, -24, -80), nguoc_=True):
    ra = [xe(f'{n}_t{i}', 'xe lên cao tốc', 'car' if i % 3 != 2 else 'truck', L1, y, L1, -495, 78, t0, i=i) for i, y in enumerate(trai)]
    ra += [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car' if i % 3 else 'truck', -L2 if i % 2 else -L1, -330 + 44 * i + (16 if i % 2 else 0), -L2 if i % 2 else -L1, 510, 80 if i % 2 else 88, t0, i=i + 2) for i in range(12)]
    return ra


def gom(id, tp, s0, v, t0, ten='xe đi đường gom', i=0, lech=0.0, **kw):
    """Xe đi vào nhánh đường gom. s0: quãng từ mũi tách nhánh (m), âm = còn trước mũi."""
    p = [P(LA + lech, -s0, v)] if s0 < 0 else []
    p += [P(*exit_xy(s, lech), v) for s in range(max(0, int(s0)), RL + RL2 - 10, 12)]
    return veh(id, ten, tp, (MCOL if tp == 'moto' else COL)[i % 8], t0, p, keep=False, style='helmet' if tp == 'moto' else None, **kw)


# ---------- TH1: nghe bản đồ, đi thẳng ----------
T1 = 0
V += nen('l1', T1, trai=(262, 196, 26, -34, -92))
Y1_ = 52; V1 = 45
TQ1 = 8.0                                              # xe tải ngang hông xe chính
yq = Y1_ - U(V1) * TQ1
lac = [P(XM + dx, yq + 4 - 4.5 * k, V1 - 3 * (k > 1)) for k, dx in enumerate((.1, .75, .1, .85, .35, .7, .55))]
V.append(veh('r1', 'TRƯỜNG HỢP 1: nghe bản đồ, đi thẳng lên cao tốc', 'moto', CHINH, T1, [P(XM, Y1_, V1), P(XM, yq + 9, V1)] + lac + [P(XM + .6, -480, 40)], main=True, keep=False, style='helmet',
             fx=[noi(.5, '📱 Bản đồ bảo đi thẳng', 'think', 'bl', 1.6), fx('x', TQ1 + 1.4, 2.8)]))
V.append(veh('l1_tai', 'xe tải lướt sát bên', 'truck', '#1f62c4', T1, [P(6.1, yq + U(80) * TQ1, 80), P(5.35, yq + 14, 80), P(5.35, yq - 30, 80), P(6.4, yq - 70, 80), P(6.6, -495, 80)], keep=False, fx=[fx('horn', TQ1 - 1.2, 1.6)]))
V += [gom('l1_g1', 'moto', -26, 38, T1, i=2, lech=.5), gom('l1_g2', 'moto', 18, 38, T1, i=5, lech=-.3), gom('l1_g3', 'car', 48, 40, T1, i=1), gom('l1_g4', 'moto', -58, 38, T1, i=7), gom('l1_g5', 'moto', -84, 38, T1, i=3, lech=.4)]
P1 = round(TQ1 + 2.5, 2)
# ---------- TH2: đã ở trên cao tốc, quay đầu sang trái, chạy ngược chiều ----------
T2 = round(P1 + GAP3, 2)
V += nen('l2', T2, trai=(150, 84, 20, -96, -150, -205))
XK_ = 10.35                                            # làn khẩn cấp
YU = -156.0                                            # chỗ dừng rồi quay đầu
QD = T2 + 3.6                                          # bắt đầu quay đầu
GAP2 = T2 + 8.1                                        # hai xe chạm mặt
YG2 = -145.0                                           # xe máy lúc đứng
V.append(veh('r2', 'TRƯỜNG HỢP 2: quay đầu, chạy ngược chiều trên cao tốc', 'moto', CHINH, T2,
             [P(XM, YU + 30, 42), P(XM, YU + 21, 40, sig='R'), P(XK_ - .3, YU + 9, 32, sig='R'), P(XK_, YU + 3, 24, sig='R'), P(XK_, YU, 14, go=round(QD, 2), sig='L'),
              P(XK_ - .05, YU - 2.4, 13, sig='L'), P(XK_ - .9, YU - 4.6, 14, sig='L'), P(XK_ - 2.4, YU - 5.5, 14, sig='L'), P(XK_ - 3.9, YU - 4.6, 15, sig='L'), P(XK_ - 4.3, YU - 2.2, 17), P(7.0, YU + 3, 24), P(L2, YU + 8, 28), P(L2, -60, 30)],
             main=True, keep=False, style='helmet', **phanh(GAP2 - .45), fx=[noi(T2 + .8, 'Chết, lên cao tốc rồi!', 'angry', 'tl', 1.8), noi(QD - 1.0, 'Quay lại chắc kịp', 'think', 'tl', 1.7), fx('x', GAP2 + 1.3, 2.8)]))
YD = YG2 + 7.4                                         # tâm ô tô lúc đứng
TB2 = GAP2 - 2.25
V.append(veh('l2_o', 'ô tô đang chạy trên cao tốc, phanh gấp', 'car', '#8c2f39', T2, [P(L2, YD + quang_phanh(80) + U(80) * (TB2 - T2), 80), P(L2, -400, 80)], keep=False, **phanh(TB2),
             fx=[fx('horn', TB2 + .1, 1.5), noi(GAP2 + .5, 'Chạy ngược chiều à?!', 'angry', 'bl', 2.0)]))
P2 = round(GAP2 + 2.4, 2)
# ---------- TH3: đọc biển, đi đường gom ----------
T3 = round(P2 + GAP3, 2)
V += nen('l3', T3, trai=(240, 180, 118, 54, -6, -66))
Y3 = 70; V3 = 40
V.append(veh('r3', 'TRƯỜNG HỢP 3: đọc biển, đi vào đường gom', 'moto', CHINH, T3,
             [P(XM, Y3, V3), P(XM + .2, Y3 - 12, V3 - 2, sig='R'), P(XM + .5, Y3 - 24, 36, sig='R'), P(LA - .4, Y3 - 42, 34, sig='R'), P(LA + .1, 26, 34, sig='R'), P(LA + .2, 10, 34)] + [P(*exit_xy(s, .2), 36) for s in range(0, RL + RL2 - 10, 12)],
             main=True, keep=False, style='helmet', fx=[noi(T3 + .9, 'Biển cấm xe máy kìa', 'say', 'bl', 2.0), nhin(T3 + 1.6, 1.4, 'guong', 'right'), fx('v', T3 + 7.0, 2.8)]))
V.append(xe('l3_tai', 'xe tải lên cao tốc', 'truck', L2, 178, L2, -495, 80, T3, mau='#1f62c4'))
V += [gom('l3_g1', 'moto', -28, 36, T3, i=2, lech=.4), gom('l3_g2', 'moto', 10, 36, T3, i=5, lech=-.3), gom('l3_g3', 'car', 44, 38, T3, i=1), gom('l3_g4', 'moto', -50, 36, T3, i=6, lech=-.2)]
P3 = round(T3 + 7.7, 2)
T4 = round(P3 + GAP3, 2)
Z = 31
CUES = [cue(0, 7, 36, Z), cue(1.3, 8, -58, Z, 7.0), cue(T2, 6, -146, Z), cue(QD + 1.2, 6, -131, Z, 2.4), cue(T3, 7, 50, Z), cue(T3 + 1.8, 10, -52, Z, 9.0)]
ZOOMS = [zoom('z1', .9, 2.5, 8.55, YB - 1.5, mag=1.9, caption='BIỂN CẤM XE MÁY', color='#ff4d4f', px=20, py=27, size=34),
         khung_nguy('z2', TB2 - 1.3, 1.9, 'l2_o', 'Ô TÔ ĐANG CHẠY 80 KM/H', mag=1.6, px=24, py=30),
         zoom('z3', T3 + 1.9, 2.8, 14.0, YB - 1.4, mag=1.35, caption='ĐƯỜNG GOM: XE MÁY', color='#2fd17a', px=26, py=27, size=40)]
POPS = [(P1, 'Bản đồ không chịu trách nhiệm thay bạn', 'Xe tải nhanh gần gấp đôi, tới sau lưng rất nhanh.'),
        (P2, 'Sửa sai kiểu này nguy hiểm hơn', 'Hai xe lao vào nhau, tốc độ cộng lại hơn 100 km/h.'),
        (P3, 'Tin biển trước, tin bản đồ sau', 'Mở bản đồ thì chọn chế độ xe máy trước khi đi.')]
LUAT = ('Bản đồ chỉ xe máy lên cao tốc?', '• Theo luật, xe máy không được đi trên đường cao tốc.\n• Không được quay đầu xe trên đường cao tốc.\n• Đọc biển từ xa, còn kịp rẽ sang đường gom.', 'Luật TTATGTĐB 2024 · Điều 15, Điều 25')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'la'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'l1_tai', 'l2_o')


if __name__ == '__main__':
    cu = json.load(open(next(f for f in (ROOT + '/data/video_mau/old/video56_lo_vao_cao_toc.json', ROOT + '/data/video_mau/video56_lo_vao_cao_toc.json') if os.path.exists(f)), encoding='utf8'))
    B.img.update(cu['signImg'])
    ket('LỠ VÀO CAO TỐC: QUAY ĐẦU?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', B=B, sua=sua)
    print('P', P1, P2, P3, 'QD', QD, 'GAP2', GAP2)
# Có ruộng sẵn, không cần sinh nhà cây.
