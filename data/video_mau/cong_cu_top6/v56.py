"""Video 56 — Lỡ vào cao tốc: quay đầu? XE CHÍNH LÀ XE MÁY. Chỗ tách nhánh: đi thẳng là lên cao tốc (cấm xe máy), nhánh phải là đường gom.
TH1 nghe bản đồ, đi thẳng lên cao tốc: xe tải 80 km/h lướt sát bên, xe chính chao tay lái. TH2 biết mình nhầm, quay đầu chạy ngược ra: ô tô vừa rẽ vào nhánh phanh gấp trước mặt.
TH3 đọc biển từ xa, giảm tốc, xi nhan phải, đi vào đường gom.
Nền đường lấy nguyên phần dựng lối ra của v33.py (vát, vạch dày, mũi xương cá, nhánh cong 30 độ), đổi chữ và biển. Mũi tách nhánh ở y = 0."""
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
OBJS += [gia_long_mon(GX0, GX1, YB, O_), sign('I.437', '', 0, -20, 2.8), sign('P.104', '', 0, -8, 2.8)]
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
V += nen('l1', T1, trai=(262, 196, 30, -30, -88))
Y1_ = 62; V1 = 45
TQ1 = 6.5                                              # xe tải ngang hông xe chính
yq = Y1_ - U(V1) * TQ1
lac = [P(XM + dx, yq + 4 - 4.5 * k, V1 - 3 * (k > 1)) for k, dx in enumerate((.1, .75, .1, .85, .35, .7, .55))]
V.append(veh('r1', 'TRƯỜNG HỢP 1: nghe bản đồ, đi thẳng lên cao tốc', 'moto', CHINH, T1, [P(XM, Y1_, V1), P(XM, yq + 9, V1)] + lac + [P(XM + .6, -480, 40)], main=True, keep=False, style='helmet',
             fx=[noi(.7, '📱 Bản đồ bảo đi thẳng', 'think', 'bl', 2.2), fx('x', TQ1 + 1.4, 2.8)]))
V.append(veh('l1_tai', 'xe tải lướt sát bên', 'truck', '#1f62c4', T1, [P(6.1, yq + U(80) * TQ1, 80), P(5.35, yq + 14, 80), P(5.35, yq - 30, 80), P(6.4, yq - 70, 80), P(6.6, -495, 80)], keep=False, fx=[fx('horn', TQ1 - 1.2, 1.6)]))
V += [gom('l1_g1', 'moto', -26, 38, T1, i=2, lech=.5), gom('l1_g2', 'moto', 18, 38, T1, i=5, lech=-.3), gom('l1_g3', 'car', 48, 40, T1, i=1), gom('l1_g4', 'moto', -58, 38, T1, i=7), gom('l1_g5', 'moto', -84, 38, T1, i=3, lech=.4)]
P1 = round(TQ1 + 2.5, 2)
# ---------- TH2: quay đầu chạy ngược ra ----------
T2 = round(P1 + GAP3, 2)
V += nen('l2', T2, trai=(230, 170, 100, 46, -20, -76))
YU = -19.0                                             # chỗ quay đầu
XN = 10.35                                             # chạy ngược trên lề
GAP2 = T2 + 7.35                                        # hai xe chạm mặt
YG2 = 1.5                                              # đầu xe máy lúc dừng
V.append(veh('r2', 'TRƯỜNG HỢP 2: quay đầu chạy ngược ra', 'moto', CHINH, T2,
             [P(XM - .4, 2, 34), P(XM - .5, YU + 7, 28), P(XM - .3, YU + 1.5, 14, sig='R'), P(XM + .8, YU - .8, 12, sig='R'), P(XN - .5, YU - .6, 12, sig='R'), P(XN + .1, YU + 2.2, 14), P(XN, YU + 8, 24), P(XN, -2, 27), P(XN + .15, 40, 26)],
             main=True, keep=False, style='helmet', **phanh(GAP2 - .35), fx=[noi(T2 + .7, 'Chết, lên cao tốc rồi!', 'angry', 'br', 1.8), fx('x', GAP2 + 1.4, 2.8)]))
YD = YG2 + 6.3                                         # tâm ô tô lúc đứng
V.append(veh('l2_o', 'ô tô vừa rẽ vào nhánh, phanh gấp', 'car', '#8c2f39', T2, [P(LA, YD + quang_phanh(48) + U(48) * (GAP2 - .75 - T2), 48), P(LA, 0, 48), P(LA + .5, -30, 48)], keep=False, sig='', **phanh(GAP2 - .75),
             fx=[fx('horn', GAP2 - .7, 1.2), noi(GAP2 + .5, 'Sao chạy ngược?!', 'angry', 'br', 2.0)]))
V += [gom('l2_g1', 'moto', 14, 38, T2, i=2, lech=.4), gom('l2_g2', 'car', 40, 40, T2, i=5), gom('l2_g3', 'moto', -20, 38, T2, i=6, lech=.5)]
P2 = round(GAP2 + 2.5, 2)
# ---------- TH3: đọc biển, đi đường gom ----------
T3 = round(P2 + GAP3, 2)
V += nen('l3', T3, trai=(240, 180, 118, 60, 4, -60))
Y3 = 78; V3 = 40
V.append(veh('r3', 'TRƯỜNG HỢP 3: đọc biển, đi vào đường gom', 'moto', CHINH, T3,
             [P(XM, Y3, V3), P(XM + .2, Y3 - 12, V3 - 2, sig='R'), P(XM + .5, Y3 - 24, 36, sig='R'), P(LA - .4, Y3 - 42, 34, sig='R'), P(LA + .1, 26, 34, sig='R'), P(LA + .2, 10, 34)] + [P(*exit_xy(s, .2), 36) for s in range(0, RL + RL2 - 10, 12)],
             main=True, keep=False, style='helmet', fx=[noi(T3 + .9, 'Biển cấm xe máy kìa', 'say', 'bl', 2.0), nhin(T3 + 1.6, 1.4, 'guong', 'right'), fx('v', T3 + 7.0, 2.8)]))
V.append(xe('l3_tai', 'xe tải lên cao tốc', 'truck', L2, 178, L2, -495, 80, T3, mau='#1f62c4'))
V += [gom('l3_g1', 'moto', -28, 36, T3, i=2, lech=.4), gom('l3_g2', 'moto', 10, 36, T3, i=5, lech=-.3), gom('l3_g3', 'car', 44, 38, T3, i=1), gom('l3_g4', 'moto', -50, 36, T3, i=6, lech=-.2)]
P3 = round(T3 + 7.7, 2)
T4 = round(P3 + GAP3, 2)
Z = 31
CUES = [cue(0, 6, 40, Z), bam(2.6, Z, 'r1', 2.0), cue(T2, 6, -8, 33), cue(T2 + 3.2, 6, 3, 33, 2.2), cue(T3, 7, 56, Z), bam(T3 + 2.4, Z, 'r3', 2.0)]
ZOOMS = [zoom('z1', .9, 2.5, 8.55, YB - 1.5, mag=1.9, caption='BIỂN CẤM XE MÁY', color='#ff4d4f', px=20, py=27, size=34),
         khung_nguy('z2', T2 + 6.0, 1.45, 'l2_o', 'Ô TÔ VỪA RẼ VÀO', mag=1.6, px=25, py=26),
         zoom('z3', T3 + 1.9, 2.8, 14.0, YB - 1.4, mag=1.35, caption='ĐƯỜNG GOM: XE MÁY', color='#2fd17a', px=26, py=27, size=40)]
POPS = [(P1, 'Bản đồ không chịu trách nhiệm thay bạn', 'Xe tải nhanh gần gấp đôi, tới sau lưng rất nhanh.'),
        (P2, 'Sửa sai kiểu này nguy hiểm hơn', 'Hai xe lao vào nhau, tốc độ cộng lại.'),
        (P3, 'Tin biển trước, tin bản đồ sau', 'Mở bản đồ thì chọn chế độ xe máy trước khi đi.')]
LUAT = ('Bản đồ chỉ xe máy lên cao tốc?', '• Theo luật, xe máy không được đi trên đường cao tốc.\n• Không được quay đầu xe trên đường cao tốc.\n• Đọc biển từ xa, còn kịp rẽ sang đường gom.', 'Luật TTATGTĐB 2024 · Điều 15, Điều 25')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'la'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'l1_tai')


if __name__ == '__main__':
    ket('LỠ VÀO CAO TỐC: QUAY ĐẦU?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', B=B, sua=sua)
    print('P', P1, P2, P3)
# Có ruộng sẵn, không cần sinh nhà cây.
