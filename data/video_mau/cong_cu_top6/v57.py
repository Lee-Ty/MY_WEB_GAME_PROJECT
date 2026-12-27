"""Video 57 — Ô tô đang quay đầu: lách qua à? XE CHÍNH LÀ XE MÁY, chiều đi lên. Ô tô đi lên, quay đầu sang chiều đi xuống, quay một lần không hết nên phải lùi một nhịp.
TH1 lách trước mũi ô tô: mũi xe đang quét ngang, chạm bánh sau xe máy. TH2 luồn sau đuôi vì thấy trống: ô tô hết đường phải lùi, đuôi chạm xe máy.
TH3 dừng cách khoảng 5 m, ô tô lùi, quay xong, cảm ơn; xe chính đi tiếp.
Lề bên trái có ô tô đỗ nên ô tô không đủ chỗ quay một lần. Tim đường vạch vàng ĐỨT (được quay đầu)."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='dash')]
OBJS = [obj('S', 1.75, 36), obj('S', 5.25, 36), obj('S', -1.75, -30, 180), obj('S', -5.25, -30, 180)]
MAU = '#2f5fa8'
V = []


# Đường quay đầu ba nhịp, dò bằng do_duong_quay_dau.py: đầu xe nằm ngang hẳn trước khi lùi nên lúc lùi bánh trước lệch tối đa 6,3 độ.
# Hai điểm đổi chiều (thứ 6, thứ 7) đặt vượt xa chỗ xe thật sự đổi chiều 3,8 m và 0,75 m vì app làm mượt đường đi. Đừng sửa lẻ từng điểm.
QD = [(5, 9.5, 18.9), (5, 6.4, 17.55), (4.13, 1.92, 14.85), (1.24, -.4, 13.5), (-2.4, .56, 12.15), (-8.14, -.04, 10.8), (.95, .98, 9.45), (-1.46, .26, 10.8), (-2.93, 5.22, 14.85), (-3.7, 8.5, 16), (-3.5, 15, 24), (-3.4, 165, 34)]
DOI = 4.26                                             # giây sau mốc: ô tô ngang đường, dừng (tâm x = -4,2); nghỉ rồi lùi 5 m


def quay_dau(id, t0, nghi=.5, doi=0, **kw):
    """Ô tô quay đầu ba nhịp: ngang đường, dừng `nghi` giây, lùi thẳng, đánh lái đi xuống.
    doi: xê giờ đạp phanh vài phần trăm giây khi kiem_tra.py báo bánh lái giật đúng khung hình đổi chiều."""
    return veh(id, 'ô tô quay đầu', 'car', MAU, t0, [P(x, y, v, sig='L' if k < 9 else '') for k, (x, y, v) in enumerate(QD)], keep=False, end='hide', revBeep='on', revVol=.3, brakeAt=round(t0 + DOI + doi, 2), brakeTo=round(t0 + DOI + nghi, 2), **kw)


def nen(n, t0, xuong_den=-24):
    """Xe chiều đi xuống dừng chờ phía trên; vài xe chiều đi lên đã qua trước."""
    ra = [veh(f'{n}_x{k}', 'xe ngược chiều dừng nhường', tp, (MCOL if tp == 'moto' else COL)[k + 1], t0, [P(x, y - U(26) * 1.6, 26), P(x, y, 22)], end='stop', keep=False, style='helmet' if tp == 'moto' else None)
           for k, (tp, x, y) in enumerate((('moto', -3.5, -12.2), ('car', -1.75, -14.0), ('moto', -6.6, -11.8), ('car', -5.1, -14.6), ('moto', -3.45, -15.4), ('car', -1.75, -20.4), ('car', -5.1, -21.0)))]
    ra += dong(n + '_u', t0, 'v', 5.0, -1, 34, -120, -9, 12, ('car', 'moto', 'moto'), lech=.1, xa=165) + dong(n + '_v', t0, 'v', 1.8, -1, 36, -120, -14, 17, ('car', 'pickup'), xa=165)
    ra += dong(n + '_w', t0, 'v', -3.4, 1, 32, 20, 120, 11, ('moto', 'car', 'moto'), lech=.1, xa=165)
    return ra


# ---------- TH1: lách trước mũi ----------
T1 = 0
CH1 = 3.25                                              # lúc chạm (đo bằng do_xe)
V += nen('l1', T1)
V.append(quay_dau('l1_q', T1, fx=[fx('horn', CH1 - .5, .8), noi(CH1 + .8, 2.0, 'Lách kiểu gì vậy?!', 'angry', 'br')]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: lách trước mũi ô tô', 'moto', CHINH, T1, [P(3.0, 27.6, 30), P(2.7, 18, 30), P(.2, 9.5, 30), P(-2.6, 3.4, 29), P(-3.4, -1.2, 28), P(-3.0, -7, 28), P(2.6, -20, 30), P(3.4, -165, 34)],
             main=True, keep=False, style='helmet', fall=NGA(-.9, -2.0), fx=[noi(.7, 1.6, 'Lách qua cho lẹ', 'think', 'bl'), fx('x', CH1 + 1.6, 2.8)]))
V += [toi_dung('l1_s1', 'moto', 3.0, 11.5, 5.4, 32, T1), toi_dung('l1_s2', 'moto', 4.7, 9.6, 5.0, 32, T1), toi_dung('l1_s3', 'car', 5.1, 16.4, 6.4, 32, T1), toi_dung('l1_s4', 'car', 1.8, 18.0, 6.9, 32, T1)]
P1 = round(CH1 + 2.7, 2)
V += [toi_dung(f'l1_z{k}', tp, x, y, 7.2 + k * .35, 30, T1) for k, (tp, x, y) in enumerate((('moto', 3.4, 14.6), ('moto', 6.6, 13.2), ('moto', 3.4, 17.6), ('moto', 6.75, 17.0), ('moto', 3.45, 20.6), ('car', 5.1, 22.4)))]
# ---------- TH2: luồn sau đuôi ----------
T2 = round(P1 + 3.9, 2)
CH2 = T2 + 6.65
V += nen('l2', T2)
V.append(quay_dau('l2_q', T2, doi=-.03, fx=[noi(CH2 + .8, 2.0, 'Đang lùi mà!', 'angry', 'tl')]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: luồn sau đuôi ô tô', 'moto', CHINH, T2, [P(3.7, 1.2 + U(26) * (CH2 - T2), 26), P(3.6, 15, 26), P(2.0, 6, 26), P(1.75, 0, 25), P(3.2, -10, 28), P(3.4, -165, 32)],
             main=True, keep=False, style='helmet', fall=NGA(2.0, -1.4), fx=[noi(T2 + 3.4, 1.7, 'Phía sau trống mà', 'think', 'bl'), fx('x', CH2 + 1.6, 2.8)]))
V += [toi_dung('l2_s1', 'moto', 4.9, 8.6, T2 + 5.2, 30, T2), toi_dung('l2_s2', 'moto', 3.4, 12.6, T2 + 7.6, 30, T2), toi_dung('l2_s3', 'car', 5.1, 14.4, T2 + 6.2, 30, T2), toi_dung('l2_s4', 'car', 1.8, 17.4, T2 + 8.4, 30, T2)]
P2 = round(CH2 + 2.6, 2)
V += [toi_dung(f'l2_z{k}', tp, x, y, T2 + 7.4 + k * .35, 30, T2) for k, (tp, x, y) in enumerate((('moto', 6.6, 10.4), ('moto', 3.45, 15.8), ('moto', 6.75, 14.4), ('moto', 3.45, 18.8), ('moto', 6.75, 17.6), ('car', 5.1, 20.4)))]
# ---------- TH3: dừng cách 5 m ----------
T3 = round(P2 + 3.9, 2)
DI3 = T3 + 9.0                                   # ô tô quay xong, xe chính đi
YD = 8.9
V += nen('l3', T3)
V.append(quay_dau('l3_q', T3, fx=[noi(T3 + 7.8, 2.0, 'Cảm ơn nhé!', 'say', 'bl')]))
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng cách ô tô khoảng 5 mét', 'moto', CHINH, T3, [P(3.5, 34, 28), P(3.4, YD, 24, go=round(DI3, 2)), P(3.2, 0, 24), P(3.4, -12, 30), P(3.4, -165, 34)], main=True, keep=False, style='helmet',
             fx=[nhin(T3 + 3.0, 1.6, 'truoc'), fx('gap', T3 + 4.6, 2.8, len=5, mau='xanh', cap='CHỪA RA'), fx('v', DI3 + 1.2, 2.8)]))


def cho_di(id, tp, x, yd, td, di, mau=0):
    v = 28; m = U(v); y0 = yd + m * (td - T3 - m / 8)
    return veh(id, 'xe phía sau cùng chờ', tp, (MCOL if tp == 'moto' else COL)[mau], T3, [P(x, round(y0, 2), v), P(x, yd, v, go=round(di, 2)), P(x, yd - 9, 22), P(x, -165, 32)], keep=False, style='helmet' if tp == 'moto' else None)


V += [cho_di('l3_s1', 'moto', 4.9, 9.8, T3 + 4.0, DI3 + .4, 1), cho_di('l3_s2', 'moto', 2.2, 11.4, T3 + 4.4, DI3 + .8, 3), cho_di('l3_s3', 'car', 5.1, 15.6, T3 + 5.0, DI3 + 1.3, 2), cho_di('l3_s4', 'car', 1.8, 17.0, T3 + 5.4, DI3 + 1.7, 5)]
V += [cho_di(f'l3_z{k}', tp, x, y, T3 + 5.6 + k * .3, DI3 + 1.4 + k * .35, k % 8) for k, (tp, x, y) in enumerate((('moto', 6.5, 10.6), ('moto', 3.45, 13.4), ('moto', 6.75, 13.6), ('moto', 3.45, 16.4), ('moto', 6.75, 16.6), ('moto', 3.45, 19.4), ('car', 5.1, 21.8)))]
P3 = round(DI3 + 1.5, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Trước mũi xe là chỗ xe sắp tới', 'Ô tô đang bẻ hết lái, mũi xe quét ngang rất rộng.'),
           ('Đuôi xe trống chưa phải là an toàn', 'Quay không hết thì ô tô sẽ lùi. Sát đuôi xe là điểm mù.'),
           ('Chờ vài giây là đường trống', 'Dừng xa một chút, tài xế mới nhìn thấy bạn.'),
           ('Gặp ô tô đang quay đầu?', ['Theo luật, xe trước báo xin đường thì xe sau phải giảm tốc.', 'Người quay đầu cũng phải nhường, chỉ quay khi an toàn.', 'Hai bên cùng chờ một nhịp thì không ai bị đụng.']), 'Điều 12, Điều 15')
Z = 43
CUES = [cue(0, .3, 5.5, Z), cue(CH1 + 1.2, .3, -4, Z, trans=1.2), cue(T2, .3, 5.5, Z), cue(CH2 + 1.0, .3, -4, Z, trans=1.2), cue(T3, .3, 5.5, Z), cue(round(DI3 + .4, 2), .3, -5, Z, trans=1.6)]
ZOOMS = [khung_nguy('z1', 1.7, 1.5, 'l1_q', 'MŨI XE ĐANG QUÉT NGANG', mag=1.6, px=25, py=26),
         khung_nguy('z2', T2 + DOI + .5, 1.7, 'l2_q', 'ĐÈN LÙI ĐÃ SÁNG', mag=1.6, px=77, py=26)]
if __name__ == '__main__':
    luu('Ô TÔ QUAY ĐẦU: LÁCH QUA À?', 'son', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH1, CH2, 'DI3', DI3)
# Sinh nhà cây: chup_bo_cay.py canh.json n.png 1 1 day.json (không cần bỏ cây nào)
