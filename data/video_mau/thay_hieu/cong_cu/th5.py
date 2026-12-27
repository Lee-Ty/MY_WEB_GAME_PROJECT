"""Thầy Hiếu, bài riêng số 5 — Rẽ phải: sót xe máy ở đâu? Xe chính là ô tô đi lên, ngã tư 2 làn mỗi chiều, đèn đang xanh cho xe chính.
TH1 rẽ phải từ làn trong (làn có mũi tên đi thẳng): cắt đầu xe máy đi thẳng, xe máy phanh gấp, ngã (ô tô không chạm).
TH2 có xi nhan nhưng chạy cách lề 1,5 m, chỉ nhìn phía trước: xe máy chui vào khe, bị ép vào lề lúc đánh lái.
TH3 xi nhan sớm, nhìn gương phải, xe máy sang trái qua mặt, xe chính nép dần sát lề, ngoái đầu, nhường người đi bộ rồi rẽ."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, dung, MCOL, NGA

t20.DP = 3.5
GAP3 = 3.75
ROADS = [road('v1', 'v', 0, -120, 120, lanes=2, solid=22), road('h1', 'h', 0, -120, 120, lanes=2, solid=22)]
U = lambda v: v / 3.6
k = lambda *a: [{"t": t, "c": c} for t, c in a]
LIGHTS = {'v1_h1': light(k((0, 'G')), k((0, 'G')), k((0, 'R')), k((0, 'R')))}
OBJS = [obj('S', 1.75, 30), obj('SR', 5.25, 30), obj('S', 1.75, 50), obj('SR', 5.25, 50), obj('S', -1.75, -30, 180), obj('SR', -5.25, -30, 180)]
V = []
RE = [(12.5, 5.4, 17), (20, 5.25, 26)]                  # nhập vào làn ngoài của đường ngang


def toi(id, tp, x, yd, td, v, t0, i=0, ten='xe phía sau dừng lại', **kw):
    """Xe chiều đi lên chạy v km/h rồi giảm tốc êm, đứng ở y = yd lúc td."""
    m = U(v); y0 = yd + m * (td - t0 - m / 8)
    return veh(id, ten, tp, (MCOL if tp == 'moto' else COL)[i % 8], t0, [P(x, round(y0, 2), v), P(x, yd, v)], end='stop', keep=False, style='helmet' if tp == 'moto' else None, **kw)


def nen(n, t0, trong=()):
    """Đường ngang đứng chờ đèn đỏ hai phía; chiều đối diện đang xanh, đi thẳng."""
    ra = []
    for i, (x, y, h, tp) in enumerate(((15.9, -1.75, 'left', 'car'), (15.9, -5.1, 'left', 'car'), (14.7, -3.45, 'left', 'moto'), (21.9, -1.75, 'left', 'pickup'), (21.6, -5.1, 'left', 'car'), (17.3, -3.45, 'left', 'moto'), (14.7, -6.75, 'left', 'moto'),
                                      (-15.9, 1.75, 'right', 'car'), (-15.9, 5.1, 'right', 'pickup'), (-14.7, 3.45, 'right', 'moto'), (-14.7, 6.75, 'right', 'moto'), (-22, 1.75, 'right', 'car'))):
        ra.append(dung(f'{n}_c{i}', tp, x, y, h, t0, ten='xe chờ đèn đỏ', mau=(MCOL if tp == 'moto' else COL)[i % 8]))
    ra += dong(n + '_e', t0, 'v', -1.75, 1, 34, -115, 60, 17, ('car', 'pickup', 'car'), xa=118) + dong(n + '_f', t0, 'v', -3.5, 1, 34, -115, 60, 11, lech=.05, xa=118) + dong(n + '_g', t0, 'v', -5.3, 1, 32, -115, 60, 12, ('moto', 'moto', 'car'), lech=.1, xa=118)
    ra += [bo(f'{n}_p1', [(11.4, 20, 4), (11.4, 9.4, 4)], t0, 'nonla', '#7d5a3c', end='stop')] if n != 'l3' else []
    return ra


# ---------- TH1: rẽ từ làn trong ----------
T1 = 0
RE1 = 2.9                                              # bắt đầu tạt sang phải
YR1 = 14.5
PH1 = RE1 + .55                                        # xe máy phanh
V += nen('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: rẽ phải từ làn trong', 'car', CHINH, T1, [P(1.75, YR1 + U(30) * RE1, 30), P(1.75, YR1, 28, sig='R'), P(3.4, 9.8, 23, sig='R'), P(6.6, 6.7, 19, sig='R'), P(10, 5.5, 17, sig='R'), P(15.5, 5.25, 14)], end='stop', main=True, keep=False,
             fx=[noi(.8, 'Tới chỗ rẽ rồi', 'think', 'tl', 1.8), fx('x', RE1 + 3.2, 2.8)]))
V.append(veh('l1_m', 'xe máy đi thẳng phải phanh gấp, ngã', 'moto', '#ef6c00', T1, [P(5.5, 13.0 + quang_phanh(34) + U(34) * PH1, 34), P(5.5, -118, 34)], keep=False, style='helmet', **phanh(PH1), fall=NGA(1.0, -1.3, 'time', PH1 + .75),
             fx=[fx('horn', PH1 - .1, .7), noi(PH1 + 1.5, 'Rẽ kiểu gì vậy?!', 'angry', 'bl', 2.0)]))
V += [toi('l1_s1', 'car', 5.2, 21.5, PH1 + 2.6, 32, T1, 2), toi('l1_s2', 'moto', 3.5, 18.4, PH1 + 2.4, 32, T1, 1), toi('l1_s3', 'moto', 6.7, 18.2, PH1 + 2.3, 32, T1, 5), toi('l1_s4', 'car', 1.75, 19.6, PH1 + 2.9, 32, T1, 4)]
P1 = round(RE1 + 3.6, 2)
# ---------- TH2: hở lề 1,5 m ----------
T2 = round(P1 + GAP3, 2)
RE2 = T2 + 3.9
YR2 = 13.6
CH2 = RE2 + .95                                        # đo bằng do_xe
XK = 4.95                                              # hông phải cách lề 1,5 m
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: có xi nhan nhưng hở lề 1,5 mét', 'car', CHINH, T2, [P(XK, YR2 + U(24) * (RE2 - T2), 24), P(XK, YR2 + U(24) * 2.9, 24, sig='R'), P(XK, YR2, 22, sig='R'), P(5.5, 9.6, 17, sig='R'), P(7.4, 6.8, 15, sig='R'), P(10, 5.6, 16, sig='R'), P(20, 5.25, 24), P(116, 5.25, 30)], main=True, keep=False,
             fx=[noi(T2 + 1.3, 'Xi nhan rồi mà', 'think', 'tl', 1.8), nhin(T2 + 1.6, 2.6, 'truoc'), fx('x', CH2 + 1.4, 2.8)]))
V.append(veh('l2_m', 'xe máy chui vào khe bên phải', 'moto', '#ef6c00', T2, [P(6.65, 9.9 + U(33) * (CH2 - T2), 33), P(6.65, -118, 33)], keep=False, style='helmet', fall=NGA(.55, 1.6), fx=[fx('horn', CH2 - .5, .7)]))
V += [toi('l2_s1', 'car', 5.1, 21.5, CH2 + 2.6, 28, T2, 3), toi('l2_s2', 'moto', 6.7, 17.6, CH2 + 2.2, 28, T2, 1)]
V += dong('l2_a', T2, 'v', 1.75, -1, 34, -60, 115, 16, ('car', 'pickup', 'car'), xa=118) + dong('l2_b', T2, 'v', 3.2, -1, 34, -60, 115, 12, lech=.04, xa=118, bo_qua=[(8, 200)])
P2 = round(CH2 + 2.2, 2)
# ---------- TH3: nép dần, nhìn gương, nhường người đi bộ ----------
T3 = round(P2 + GAP3, 2)
Y3 = 62.0
XN3 = T3 + .5
G3 = T3 + .8                                          # nhìn gương phải
QUA = T3 + 4.3                                         # xe máy phía sau qua mặt ở bên trái
DI3 = T3 + 8.8                                         # người đi bộ qua hết thì rẽ tiếp
V += nen('l3', T3)
yq = Y3 - U(30) * (QUA - T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: nép sát lề, nhìn gương, nhường rồi mới rẽ', 'car', CHINH, T3,
             [P(5.0, Y3, 30), P(5.0, Y3 - U(30) * .5, 30, sig='R'), P(5.0, yq - 1, 30, sig='R'), P(6.05, yq - 9, 23, sig='R'), P(6.1, 13.8, 14, sig='R', go=round(DI3, 2)), P(5.95, 10.4, 12, sig='R'), P(6.35, 7.0, 13, sig='R'), P(8.8, 5.0, 15, sig='R'), P(12.5, 5.0, 18, sig='R'), P(20, 5.25, 26), P(116, 5.25, 32)],
             main=True, keep=False, fx=[nhin(G3, round(QUA - G3 + .3, 2), 'guong', 'right'), nhin(QUA + 1.6, 1.3, 'ngoai', 'right'), noi(DI3 - 1.9, 'Mời mọi người qua trước', 'say', 'bl', 1.9), fx('v', DI3 + 3.1, 2.8)]))
V.append(veh('l3_m', 'xe máy thấy xi nhan, sang trái vượt qua', 'moto', '#ef6c00', T3, [P(6.5, Y3 + 19, 46), P(6.5, Y3 + 19 - U(46) * 2.45, 46, sig='L'), P(3.3, Y3 + 19 - U(46) * 3.45, 46, sig='L'), P(3.3, 10, 46), P(3.3, -118, 46)], keep=False, style='helmet'))
V += dong('l3_a', T3, 'v', 1.75, -1, 34, -60, 115, 16, ('car', 'pickup', 'car'), xa=118) + dong('l3_b', T3, 'v', 3.4, -1, 32, 84, 115, 9, lech=.04, xa=118)
V.append(toi('l3_s1', 'car', 5.2, 22.0, T3 + 9.0, 28, T3, 2, ten='xe phía sau chờ'))
V += [bo('l3_p1', [(9.6, 12.5, 4.6), (9.4, 8, 4.6), (9.2, -20, 4.6)], T3 + 3.4, 'nonla', '#7d5a3c'), bo('l3_p2', [(10.4, 13.6, 4.6), (10.2, 8, 4.6), (10, -20, 4.6)], T3 + 3.4, 'child', '#d7574b')]
P3 = round(DI3 + 3.0, 2)
T4 = round(P3 + GAP3, 2)
Z = 35
CUES = [cue(0, 3.5, 12, Z), cue(RE1 + .8, 4.5, 6, Z, 1.6), cue(T2, 3.5, 14, Z), cue(RE2 + .3, 4.5, 5, Z, 1.8), cue(T3, 3, 48, Z), cue(T3 + 1.0, 4, 10, Z, 5.2), cue(DI3 + .3, 5, 3, Z, 1.6), bam(DI3 + 3.0, Z, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', 1.3, 1.7, 'l1_m', 'XE MÁY ĐI THẲNG', mag=1.7, px=76, py=72),
         khung_nguy('z2', RE2 - 1.5, 2.3, 'l2_m', 'KHE 1,5 MÉT', mag=1.7, px=77, py=80),
         nhin_sau('z3', G3 + .1, round(QUA - G3 + .35, 2), 'l3_m', 're_phai', 'CÓ XE MÁY')]
POPS = [(P1, 'Rẽ từ làn trong là cắt đầu xe khác', 'Xe máy đi thẳng không đoán được bạn sắp rẽ.'),
        (P2, 'Khe 1,5 mét đủ cho một xe máy', 'Lúc bánh trước bẻ, hông xe ép dần vào lề.'),
        (P3, 'Nép sát lề thì không còn khe', 'Gương thấy một phần, ngoái đầu thấy nốt phần còn lại.')]
LUAT = ('Rẽ phải thế nào cho đúng?', '• Theo luật, chuyển dần sang làn gần hướng rẽ rồi mới rẽ.\n• Xi nhan liên tục từ trước tới lúc rẽ xong.\n• Gặp vạch đi bộ có người thì dừng nhường.', 'Luật TTATGTĐB 2024 · Điều 15')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'cham'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'r2', 'r3')


if __name__ == '__main__':
    ket('RẼ PHẢI: SÓT XE MÁY Ở ĐÂU?', ROADS, LIGHTS, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .45; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH2', CH2, 'DI3', DI3)
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [[7,7,14,70],[7,-14,14,-7],[-14,7,-7,16]]
