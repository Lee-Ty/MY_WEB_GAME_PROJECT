"""Thầy Hiếu, bài riêng số 14 — Dừng đèn đỏ: cách xe trước bao xa? Xe chính là ô tô đi lên, ngã tư 2 làn mỗi chiều, đèn đỏ, đường hơi dốc lên.
TH1 dừng sát đuôi, hở nửa mét: xe trước tụt dốc, lùi trúng. TH2 dừng sát: xe sau húc, xe mình không còn chỗ để nhích. TH3 thấy được bánh sau xe trước (khoảng 4 m): xe trước hỏng, xi nhan, nhìn gương, lách ra đi tiếp.
Mốc "thấy bánh sau xe trước" là mẹo lái xe, không phải số trong luật. Nhãn SAI CÁCH, ĐÚNG CÁCH."""
from thc import *

ROADS = [road('v1', 'v', 0, -150, 150, lanes=2, solid=0, lane='dash'), road('h1', 'h', 0, -110, 110, lanes=2, solid=22)]
A, B = 1.75, 5.25
OBJS = [obj('S', A, 44), obj('SR', B, 44), obj('S', -A, -34, 180), obj('SR', -B, -34, 180)]
V = []
YT = 15.9                                              # xe đầu hàng, sau vạch dừng (13,2)


def ngang(n, t0, het=99.0):
    """Đường ngang đang đèn xanh."""
    ra = dong(n + '_ha', t0, 'h', A, 1, 34, -105, 90, 17, ('car', 'pickup', 'car'), xa=108) + dong(n + '_hb', t0, 'h', 3.5, 1, 34, -105, 90, 12, lech=.05, xa=108) + dong(n + '_hc', t0, 'h', -A, -1, 34, -90, 105, 18, ('car', 'car', 'pickup'), xa=108) + dong(n + '_hd', t0, 'h', -4.9, -1, 32, -90, 105, 13, ('moto', 'moto', 'car'), lech=.1, xa=108)
    return [v for v in ra if True] if het > 90 else [v for v in ra if not het_(v, t0, het)]


def het_(v, t0, het):
    """Xe chưa qua ngã tư lúc đèn ngang hết xanh thì bỏ."""
    p, q = v['pts'][0], v['pts'][1]; d = 1 if q['x'] > p['x'] else -1
    return p['x'] * d + U(p['v']) * (het - t0) < 12


def cho(n, t0, bo_=(), go=0):
    """Các xe khác chờ đèn đỏ."""
    ra = []
    for i, (tp, x, y, h) in enumerate((('car', B, YT, 'up'), ('moto', 3.5, 14.6, 'up'), ('moto', 6.9, 14.6, 'up'), ('pickup', B, YT + 7.4, 'up'), ('moto', 3.5, 17.4, 'up'), ('car', B, YT + 15, 'up'), ('car', -A, -YT, 'down'), ('car', -B, -YT, 'down'), ('moto', -3.5, -14.6, 'down'))):
        if i in bo_: continue
        ra.append(dung(f'{n}_d{i}', tp, x, y, h, t0, go=round(go + .5 + (i // 3) * .6, 2) if go else 0, v=34, ten='xe chờ đèn đỏ', mau=(MCOL if tp == 'moto' else COL)[(i * 3 + 1) % 8], xa=140))
    return ra


# ---------- TH1: xe trước tụt dốc ----------
T1 = 0
TU = 4.0                                               # xe trước bắt đầu tụt
YR = YT + 4.4 + .6
V += ngang('l1', T1) + cho('l1', T1)
V.append(toi('r1', 'car', A, YR, 2.9, 30, T1, ten='TRƯỜNG HỢP 1: dừng sát đuôi xe trước', main=True, fx=[noi(.7, 'Nhích sát lên cho gọn', 'think', 'tl', 1.8), fx('x', TU + 2.2, 2.8)])); V[-1]['color'] = CHINH
V.append(veh('l1_t', 'xe trước tụt dốc', 'car', '#2f5fa8', T1, [P(A, YT - 3, 0, go=TU), P(A, YT + .4, 3), P(A, YT + 6, 3)], v0=0, keep=False, squeal='off', fx=[noi(TU + .1, 'Ơ, xe đang trôi!', 'angry', 'tl', 1.7)]))
V[-1]['pts'][0]['y'] = YT
V.append(toi('l1_s', 'car', A, YR + 9, 5.0, 30, T1, 5))
P1 = round(TU + 2.8, 2)
# ---------- TH2: bị húc từ phía sau ----------
T2 = round(P1 + GAP3, 2)
CH = T2 + 5.0
V += ngang('l2', T2) + cho('l2', T2)
V.append(dung('l2_t', 'car', A, YT, 'up', T2, ten='xe trước chờ đèn đỏ', mau='#2f5fa8'))
V.append(toi('r2', 'car', A, YR, T2 + 2.6, 30, T2, ten='TRƯỜNG HỢP 2: dừng sát, bị xe sau húc', main=True, fx=[noi(T2 + 2.9, 'Đứng yên là an toàn mà', 'think', 'tl', 1.7), fx('x', CH + 1.5, 2.8)])); V[-1]['color'] = CHINH
V.append(veh('l2_s', 'xe phía sau phanh không kịp', 'car', '#c9a227', T2, [P(A, YR + 4.4 + quang_phanh(42, .6) + U(42) * (CH - .6 - T2), 42), P(A, -140, 42)], keep=False, **phanh(CH - .6), fx=[fx('horn', CH - .8, .7), noi(CH + .9, 'Phanh không kịp!', 'angry', 'tl', 1.8)]))
P2 = round(CH + 2.3, 2)
# ---------- TH3: thấy bánh sau xe trước ----------
T3 = round(P2 + GAP3, 2)
XANH = T3 + 4.0
G3 = XANH + .3
LACH = XANH + 3.3
YC3 = YT + 4.4 + 4.0
V += ngang('l3', T3, XANH - 2.0) + cho('l3', T3, (3, 5), go=XANH)
V.append(dung('l3_t', 'car', A, YT, 'up', T3, ten='xe trước chết máy khi đèn xanh', mau='#2f5fa8', fx=[fx('hazard', XANH + .5, 30), noi(XANH + .7, 'Xe hỏng rồi!', 'say', 'tl', 1.8)]))
m = U(28)
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng cách, còn thấy bánh sau xe trước', 'car', CHINH, T3, [P(A, YC3 + m * (2.9 - m / 8), 28), P(A, YC3, 26)], end='stop', main=True, keep=False, hideAt=round(LACH, 2),
             fx=[fx('gap', T3 + 2.9, 3.2, to='l3_t', mau='xanh', cap='CÒN THẤY BÁNH SAU'), nhin(G3 + .6, 2.0, 'guong', 'right'), noi(XANH + 1.9, 'Còn chỗ để lách ra', 'say', 'bl', 1.4)]))
# bản nối tiếp đúng chỗ, để lúc đứng chờ xe thẳng hàng (một lịch trình thì app làm mượt đường, xe chéo ngay lúc còn đứng)
V.append(veh('r3b', 'TRƯỜNG HỢP 3: lách ra sau xe hỏng', 'car', CHINH, LACH, [P(A, YC3, 5, sig='R'), P(A + .1, YC3 - 1.2, 8, sig='R'), P(A + 1.5, YC3 - 3.6, 9, sig='R'), P(4.6, YC3 - 6.6, 11, sig='R'), P(5.4, YC3 - 10.5, 16, sig='R'), P(B, YC3 - 16, 24), P(B, -145, 34)], v0=0, v0kmh=0, main=True, keep=False, fx=[fx('v', LACH + 2.2, 2.8)]))
V.append(toi('l3_s', 'car', A, YC3 + 10, T3 + 5.5, 26, T3, 5))
P3 = round(LACH + 2.4, 2)
T4 = round(P3 + GAP3, 2)
LIGHTS = {'v1_h1': light(k((0, 'R'), (XANH, 'G')), k((0, 'R'), (XANH, 'G')), k((0, 'G'), (XANH - 3, 'Y'), (XANH - .0, 'R')), k((0, 'G'), (XANH - 3, 'Y'), (XANH - .0, 'R')))}
Z = 40
CUES = [cue(0, 2.2, 17, Z), cue(T2, 2.2, 19, Z), cue(T3, 2.2, 17, Z), cue(LACH + .8, 2.4, 5, Z, 2.4), bam(LACH + 3.6, Z, 'r3b', 1.8)]
ZOOMS = [khung_nguy('z1', 2.7, 1.9, 'point', 'HỞ CÓ NỬA MÉT', x=A, y=(YT + YR) / 2, mag=2.0, px=77, py=79),
         khung_nguy('z2', CH - 1.9, 1.7, 'l2_s', 'XE SAU KHÔNG KỊP PHANH', mag=1.5, px=77, py=79)]
POPS = [(P1, 'Dừng sát thì xe trước tụt là trúng', 'Đường dốc, xe số sàn dễ trôi lùi lúc khởi hành.'), (P2, 'Bị húc mà không còn chỗ nhích', 'Xe bạn dồn luôn vào đuôi xe trước.'), (P3, 'Còn thấy bánh sau xe trước', 'Khoảng 4 mét: xe trước hỏng vẫn lách ra được.')]
LUAT = ('Dừng sau xe khác, cách bao xa?', '• Dừng sao cho còn thấy bánh sau của xe trước.\n• Đường dốc thì chừa xa hơn, giữ chân phanh.\n• Liếc gương trong xe tới khi xe sau dừng hẳn.', 'Kỹ năng')
if __name__ == '__main__':
    ket('DỪNG ĐÈN ĐỎ: CÁCH BAO XA?', ROADS, LIGHTS, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('la', CACHK, toc=False)); xong(.4)
    print('P', P1, P2, P3, 'XANH', XANH, 'LACH', LACH)
# Sinh nhà cây: bocay.json = [[7,7,14,44]]
