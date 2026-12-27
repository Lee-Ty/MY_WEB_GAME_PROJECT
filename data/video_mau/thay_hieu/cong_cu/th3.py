"""Thầy Hiếu, bài riêng số 3 — Kẹt xe trên cao tốc: đi làn khẩn cấp à? Xe chính là ô tô, làn phải, kẹt cứng.
TH1 tách ra chạy làn khẩn cấp, bám sau một xe khác cũng đi như vậy; xe đó lách về làn, lộ ra xe hỏng đang đỗ, không phanh kịp.
TH2 chờ xe cứu thương qua rồi bám theo; tới hiện trường thì mắc sau xe cứu thương thứ nhất, chặn mất xe cứu thương thứ hai.
TH3 ở nguyên trong làn, làn khẩn cấp trống, hai xe cứu thương đi thẳng tới hiện trường.
Hiện trường (TH2, TH3): hai xe va nhau ở làn trái; làn trái đứng im, làn phải nhích 4 km/h qua chỗ hẹp."""
import random
import t20
from cao_toc import *

t20.DP = 3.5
GAP3 = 3.75
LE = 3.2
XK, XR = XEDGE + LE / 2, XEDGE + LE + .3               # tâm làn khẩn cấp 10,6; hộ lan phải 12,5
ROADS, OBJS, B = cao_toc(Y0=-420, Y1=300, le=LE)
for y in (24, -30, -84): OBJS.append(obj('roadtext', XK, y, -90, w=12, len=2.2, text='LÀN KHẨN CẤP', size=1.0))
R0 = random.Random(3)
DAI = {'car': 4.4, 'pickup': 5.2, 'bus': 9, 'truck': 7}
TEN = {'car': 'ô tô', 'pickup': 'xe bán tải', 'bus': 'xe khách', 'truck': 'xe tải'}
NHICH = 4                                              # km/h: hàng xe kẹt nhích từng chút
V = []


def hang_xe(n, x, t0, v, tren, duoi, trong=()):
    """Hàng xe kẹt ở làn x, đuôi sát đầu nhau, cùng nhích v km/h (0 = đứng im), có sẵn trong quãng tren..duoi (y) lúc t0. trong: các quãng y để trống."""
    y, i, ra = tren, 0, []
    ds = ['car', 'pickup', 'car', 'truck', 'car', 'car', 'bus', 'car', 'pickup', 'car']
    k = R0.randrange(10)
    while y < duoi:
        tp = ds[(i + k) % 10]; L = DAI[tp]; c = y + L / 2; i += 1
        q = next((b for a, b in trong if a < y + L + 1.2 and y - 1.2 < b), None)
        if q is not None: y = q + 1.3; continue
        kw = dict(stopLamp=True) if v == 0 else {}
        p = [P(x, c, v), P(x, c - 260, v)] if v else [P(x, c, 0), P(x, c - .05, 2)]
        ra.append(veh(f'{n}{i}', TEN[tp] + ' kẹt xe', tp, R0.choice(COL), t0, p, keep=False, v0=v, end='hide' if v else 'stop', **kw))
        y += L + R0.uniform(2.0, 2.9)
    return ra


def nguoc(n, t0):
    """Chiều ngược lại vẫn chạy."""
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car' if i % 3 else 'truck', -L2 if i % 2 else -L1, -20 - 42 * i + (18 if i % 2 else 0), -L2 if i % 2 else -L1, 300, 80 if i % 2 else 88, t0, i=i) for i in range(8)]


def cuu_thuong(id, t0, y0, v, y_dung, ten, coi_tat=0, **kw):
    """Xe cứu thương chạy làn khẩn cấp, hú còi, dừng ở y_dung (tâm xe)."""
    f = kw.pop('fx', [])
    return veh(id, ten, 'ambulance', '#ffffff', t0, [P(XK, y0, v), P(XK, y_dung + 16, v), P(XK, y_dung + 5, v * .5), P(XK, y_dung, 14)], end='stop', beacon='on', keep=False,
               fx=[fx('siren', t0, coi_tat or 9)] + f, **kw)


# ---------- TH1: vượt cả hàng xe trên làn khẩn cấp ----------
T1 = 0
YH = -62.0                                             # xe hỏng đỗ trong làn khẩn cấp
TL = 4.0                                              # xe đi trước lách về làn (tới YH + 17)
VK = 42                                                # km/h trên làn khẩn cấp
TB1 = 6.28                                             # xe chính đạp phanh, muộn
V += hang_xe('l1_a', L1, T1, NHICH, -150, 60) + hang_xe('l1_b', L2, T1, NHICH, -150, 60, trong=[(-14, 3.2), (YH - 2, YH + 23)]) + nguoc('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy vượt trên làn khẩn cấp', 'car', CHINH, T1, [P(L2, 0, 6), P(L2, -2.5, 12, sig='R'), P(XK, -13, 26, sig='R'), P(XK, -24, VK), P(XK, -400, VK)], main=True, keep=False,
             **phanh(TB1), fx=[noi(.9, 'Làn này trống, đi thôi!', 'think', 'bl', 2.0), fx('x', TB1 + 1.5, 2.8)]))
V.append(veh('l1_d', 'xe khác cũng chạy làn khẩn cấp, lách về làn', 'car', '#22252b', T1, [P(XK, YH + 17 + VK / 3.6 * TL, VK), P(XK, YH + 17, VK), P(L2, YH + 6.5, 26, sig='L'), P(L2, YH + 3.5, 9), P(L2, YH - 200, NHICH)], keep=False))
V.append(veh('l1_h', 'xe hỏng dừng trong làn khẩn cấp', 'car', '#c9a227', T1, [P(XK, YH, 0, sig='H'), P(XK, YH - .05, 2, sig='H')], end='stop', v0=0, keep=False))
V.append(veh('l1_p', 'người trên xe hỏng, đứng ngoài hộ lan', 'ped', '#3d7e8c', T1, [P(XR + 1.5, YH - 3, 0), P(XR + 1.5, YH - 3.05, 1)], end='stop', v0=0, keep=False, style='adult'))
P1 = round(TB1 + 2.6, 2)
# ---------- hiện trường tai nạn cho TH2, TH3 ----------
YA = -46.0


def hien_truong(n, t0):
    ra = []
    for i, (x, y, dx, dy, mau) in enumerate(((L1 + .1, YA, -.03, -.05, '#8c2f39'), (L1 - .35, YA - 5.6, .035, -.045, '#f2f3f5'))):
        ra.append(veh(f'{n}_tn{i}', 'xe bị tai nạn', 'car', mau, t0, [P(x, y, 0, sig='H'), P(x + dx, y + dy, 2, sig='H')], end='stop', v0=0, keep=False))
    return ra


# ---------- TH2: bám theo xe cứu thương ----------
T2 = round(P1 + GAP3, 2)
V += hang_xe('l2_a', L1, T2, 0, YA + 5, 60) + hang_xe('l2_b', L2, T2, NHICH, -150, 60, trong=[(-13, 3.2)]) + nguoc('l2', T2) + hien_truong('l2', T2)
VC = 52
V.append(cuu_thuong('l2_c1', T2, 22, VC, YA - 1, 'xe cứu thương thứ nhất', 7.5))
D2 = T2 + 1.5                                          # xe chính tách ra
V.append(veh('r2', 'TRƯỜNG HỢP 2: bám theo sau xe cứu thương', 'car', CHINH, T2, [P(L2, 0, NHICH), P(L2, -2.0, NHICH, sig='R', go=D2), P(XK, -12, 24, sig='R'), P(XK, -24, 34), P(XK, YA + 9.2, 20)], end='stop', main=True, keep=False,
             fx=[noi(T2 + .9, 'Bám theo xe này là nhanh nhất', 'think', 'bl', 2.2), fx('x', T2 + 8.5, 2.8)]))
V.append(cuu_thuong('l2_c2', T2, 88, VC, YA + 18.6, 'xe cứu thương thứ hai, bị chặn', 11.5, fx=[fx('horn', T2 + 7.2, 1.2), noi(T2 + 8.15, 'Tránh đường giúp!', 'angry', 'bl', 2.2)]))
P2 = round(T2 + 9.4, 2)
# ---------- TH3: giữ làn ----------
T3 = round(P2 + GAP3, 2)
V += hang_xe('l3_a', L1, T3, 0, YA + 5, 60) + hang_xe('l3_b', L2, T3, NHICH, -150, 60, trong=[(-5, 3.2)]) + nguoc('l3', T3) + hien_truong('l3', T3)
V.append(cuu_thuong('l3_c1', T3, 30, VC, YA - 6, 'xe cứu thương thứ nhất', 7.0))
V.append(cuu_thuong('l3_c2', T3, 52, VC, YA + 2.5, 'xe cứu thương thứ hai', 7.0))
V.append(veh('r3', 'TRƯỜNG HỢP 3: ở nguyên trong làn, chừa làn khẩn cấp', 'car', CHINH, T3, [P(L2, 0, NHICH), P(L2, -260, NHICH)], main=True, keep=False,
             fx=[noi(T3 + 1.0, 'Chừa đường cho họ đi', 'say', 'bl', 2.2), fx('v', T3 + 5.4, 2.8)]))
P3 = round(T3 + 6.6, 2)
T4 = round(P3 + GAP3, 2)
# camera dời ngang để không trống ruộng một phần ba khung (kiểu bám xe luôn đặt xe ở giữa)
CUES = [cue(0, 3.5, -5, 36), cue(2.2, 3.5, -31, 36, 2.7), cue(4.9, 3.5, -60, 36, 2.1), cue(T2, 2.5, -8, 32), cue(T2 + 3.4, 2.5, -38, 32, 1.8),
        cue(T3, 2, -10, 30), cue(T3 + 2.6, 2, -22, 27, 1.8), cue(T4, 2, -27, 27, 1.2)]
ZOOMS = [khung_nguy('z1', TL + 1.2, 1.7, 'l1_h', 'XE HỎNG ĐANG ĐỖ', mag=1.7, px=25, py=27),
         khung_nguy('z2', T2 + 6.2, 2.0, 'l2_c2', 'XE CỨU THƯƠNG BỊ CHẶN', mag=1.6, px=25, py=27),
         zoom('z3', T3 + 4.0, 2.4, 0, 0, mag=1.5, caption='TỚI NƠI KỊP LÚC', color='#2fd17a', px=25, py=30, size=36, target='l3_c1')]
POPS = [(P1, 'Làn trống nhưng không phải làn chạy', 'Xe hỏng dừng ở đó, bạn thấy được thì đã gần.'),
        (P2, 'Bám đuôi xe cứu thương vẫn là sai', 'Phía sau có thể còn một xe cứu thương nữa. Bạn chặn mất đường cứu người.'),
        (P3, 'Bạn chờ vài phút, người bị nạn được cứu', 'Hiện trường dọn sớm thì đường thông sớm.')]
LUAT = ('Kẹt xe, đi làn khẩn cấp được không?',
        '• Theo luật, không được chạy xe ở làn dừng khẩn cấp và lề đường.\n• Chỉ dừng ở đó khi xe hỏng hoặc bất khả kháng, và bật đèn khẩn cấp.\n• Kẹt xe thì giữ làn, đừng lạng qua lạng lại.',
        'Luật TTATGTĐB 2024 · Điều 25')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'la'
    S['siren']['vol'] = .17                            # mặc định .45: hai xe cùng hú to gấp 2–3 lần mọi tiếng khác, lấn lời đọc
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1',)


ket('KẸT XE: ĐI LÀN KHẨN CẤP À?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', B=B, sua=sua)
print('P', P1, P2, P3)
# Chạy: chép cong_cu_top6/*.py rồi scripts/*.py của skill vào cùng thư mục nháp; dùng t20.py, cao_toc.py. Cao tốc có ruộng sẵn, không cần sinh nhà cây.
