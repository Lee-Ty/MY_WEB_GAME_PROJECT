"""Video 32 — Trên cầu có được vượt không? (reel Lái Lụa 1144598054644790, 135K view)
Quốc lộ 1 làn mỗi chiều qua cầu sông dài 80 m (y từ -40 tới -120). Tim đường vạch đứt, từ 40 m trước cầu tới 30 m sau cầu là vạch liền,
có biển cấm vượt P.125 và hết cấm vượt DP.133. Xe tải 40 km/h đi trước.
Bản _5 (người dùng yêu cầu 18/12/2026): đoàn xe hai chiều có container, xe tải, xe con; TH1 và TH2 gây kẹt cầu.
TH1 vượt ngay trên cầu: đối đầu container, xe vượt theo chặn sau lưng, xe con phía kia lách ra khóa nốt làn còn lại.
TH2 bắt đầu vượt ở vạch đứt, thấy container thì tạt về làn, quệt xe tải, hai xe chắn ngang cầu.
TH3 bám sau xe tải qua hết cầu, tới đoạn vạch đứt, nhìn rõ phía trước rồi mới vượt."""
from t20 import *

LANE = 1.75
Y0, Y1 = -900, 200
YC0, YC1 = -32, -128             # đầu cầu, cuối cầu (mặt cầu 96 m, sông 84 m)
YS0, YS1 = 14, -165              # đoạn vạch liền
YH0, YH1 = -2, -158              # đường bắt đầu thu hẹp, nở lại hết
RW, RN, LW = 10.4, 6.6, 7.4      # mặt nhựa đường thường, mặt đường trên cầu, bề rộng giữa hai vạch mép


def ramp(x, y, length, **kw):
    d = dict(w=7.2, len=length, ang0=0, ang=0, edgeL='solid', edgeR='solid', edgeW=0.15, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
    d.update(kw)
    return obj('ramp', x, y + length / 2, 0, **d)


def tim(kieu, a, b):
    return ramp(-.01, b, a - b, w=.02, edgeL=kieu, edgeR='none', edgeW=.16)


def doan(a, b, w, w1=0, lw=LW, lw1=0):
    """Đoạn đường từ y=a (phía sau) tới y=b (phía trước): mặt nhựa + làn có vạch mép; w ở đầu b, w1 ở đầu a."""
    return [ramp(0, b, a - b, w=w, w1=w1, edgeL='none', edgeR='none'), ramp(0, b, a - b, w=lw, w1=lw1)]


OBJS = [obj('river', 0, (YC0 + YC1) / 2, 0, w=320, len=84, bank=6, flow=1.0),
        obj('bridge', 0, (YC0 + YC1) / 2, 0, w=RN + 2.6, len=YC0 - YC1, shadow=2.2, piers=3, apron=YH0 - YC0, flare=1.5, name='CẦU PHÚ THỨ'),
        *doan(Y1, YH0, RW), *doan(YH0, YC0, RN, RW, RN, LW), *doan(YC0, YC1, RN, lw=RN), *doan(YC1, YH1, RW, RN, LW, RN), *doan(YH1, Y0, RW),
        tim('dash', Y1, YS0), tim('solid', YS0, YS1), tim('dash', YS1, Y0),
        sign('W.212', '', 6.4, 44, 2.8), sign('P.125', '', 6.4, 22, 2.8), sign('DP.133', '', 6.4, YS1 - 4, 2.8)]
for k in range(240):
    y = Y1 - (k * 43 % (Y1 - Y0))
    sd = 1 if k % 2 else -1
    x = sd * (8 + (k * 11 % 30))
    if -126 < y < -34 or (-36 < y < -24 and 0 < x < 22) or (sd > 0 and abs(y - 44) < 4 or abs(y - 22) < 4) and abs(x) < 11:
        continue
    OBJS.append(obj('tree', x, y, 0, size=round(.8 + (k % 5) * .12, 2)))
TK = '#6b4f2a'
MAUC = ['#b8442f', '#2f5fa8', '#2e7d5b', '#c9a227']
DAU = {'car': 2.2, 'truck': 3.5, 'pickup': 2.65, 'bus': 4.5, 'container': 3.1}       # tâm xe tới đầu xe
DUOI = {'car': 2.2, 'truck': 3.5, 'pickup': 2.65, 'bus': 4.5, 'container': 12.82}    # tâm xe tới đuôi xe (container tính cả rơ moóc)
TEN = {'car': 'xe con', 'truck': 'xe tải', 'pickup': 'xe bán tải', 'bus': 'xe khách', 'container': 'xe container'}
V = []


def mx(tp, i):
    return dict(mau=COL[i % 8]) if tp != 'container' else dict(mau=COL[(i + 1) % 8], boxColor=MAUC[i % 4])


def duoi(tp, cont='40'):
    return 7.42 if tp == 'container' and cont == '20' else DUOI[tp]


def toi_dung(id, tp, x, yd, td, v, t0, i=0, **kw):
    """Xe chạy đều v km/h từ xa tới, giảm tốc êm rồi đứng hẳn ở y=yd lúc td (giây tuyệt đối). x<0: chiều ngược lại."""
    m, a, h = v / 3.6, (2.4 if tp == 'container' else 4), (-1 if x > 0 else 1)
    y0 = yd - h * m * (td - t0 - m / (2 * a))
    return veh(id, TEN[tp], tp, mx(tp, i)['mau'], t0, [P(x, round(y0, 2), v), P(x, round(yd, 2), v)], end='stop', keep=False,
               **{k: w for k, w in mx(tp, i).items() if k != 'mau'}, **kw)


def hang(n, x, y_dau, t_dau, v, t0, ds, gio=.75, ho=2.6):
    """Hàng xe nối nhau dừng lại. y_dau: chỗ đầu xe thứ nhất dừng; mỗi xe sau dừng trễ hơn `gio` giây, cách đuôi xe trước `ho` mét."""
    h, y, ra = (-1 if x > 0 else 1), y_dau, []
    for k, (tp, kw) in enumerate(ds):
        tre = v / 3.6 * (1 / 4.8 - 1 / 8) if tp == 'container' else 0      # container phanh êm hơn nên đứng hẳn trễ hơn
        ra.append(toi_dung(f'{n}{k}', tp, x, y - h * DAU[tp], t_dau + k * gio + tre, v, t0, i=k + len(n), **kw))
        y = y - h * (DAU[tp] + duoi(tp, kw.get('cont', '40')) + ho)
    return ra


def chay(id, tp, x, y0, v, t0, i=0, **kw):
    """Xe chạy thẳng đều, không dừng."""
    d = mx(tp, i); d.update(kw)
    return xe(id, TEN[tp], tp, x, y0, x, Y0 if x > 0 else Y1, v, t0, i=i, **d)


def coi(*ts):
    return [fx('horn', round(t, 2), .9) for t in ts]


# ---------- TH1: vượt trên cầu, hai đoàn xe khóa nhau ----------
YK = -78.0                       # mũi xe chính dừng ở đây
TK1 = 10.2                       # lúc xe chính đứng hẳn
for k, (tp, y0) in enumerate([('car', 22), ('truck', -8), ('car', -40), ('pickup', -62)]):      # xe ngược chiều qua trước, đường đang đông
    V.append(chay(f'l1_q{k}', tp, -LANE, y0, 45, 0, i=k + 2))
V.append(veh('l1_tk', 'xe tải', 'truck', TK, 0, [P(LANE, 33, 45), P(LANE, -26, 45), P(LANE, YK + 4.6 + 3.5, 29)], end='stop', keep=False))
V.append(veh('r1', 'TRƯỜNG HỢP 1: vượt ngay trên cầu', 'car', CHINH, 0,
             [P(LANE, 50, 45), P(LANE, -22, 45, sig='L'), P(LANE, -29, 45, sig='L'), P(-LANE, -46, 54, sig='L'), P(-LANE, -300, 56)], main=True, keep=False,
             brakeAt=8.6, brakeTo=0, skid='on', skidFrom=0, skidTo=0,
             fx=[noi(4.6, 'Xe tải chậm quá, vượt luôn!', 'say', 'bl'), fx('x', TK1 + 1.4, 3.0)]))
V.append(veh('l1_b', 'xe con vượt theo', 'car', COL[2], 0,
             [P(LANE, 61, 45), P(LANE, -22, 45, sig='L'), P(LANE, -27, 45, sig='L'), P(-LANE, -44, 50), P(-LANE, YK + 4.4 + 2.4 + 2.2, 50)], end='stop', keep=False))
V += hang('l1_s', LANE, YK + 4.6 + 7 + 2.6, 12.6, 45, 0, [('container', {}), ('car', {}), ('truck', {})])
V += hang('l1_n', -LANE, YK - 2.6, TK1 - 1.0, 45, 0, [('container', {'fx': [fx('flash', 8.4, 1.8, mode='high', bright=1), *coi(8.6, 12.4), noi(TK1 + .9, 'Vượt trên cầu à?!', 'angry', 'tl', 2.4)]})])
V += hang('l1_m', -LANE, YK - 2.6 - 15.92 - 2.6, TK1 + 1.8, 45, 0, [('truck', {'fx': coi(13.0)}), ('car', {}), ('container', {'cont': '20'})])
# xe con phía đối diện sốt ruột, lách sang làn bên này, đối đầu xe tải: khóa nốt làn còn lại
V.append(veh('l1_k', 'xe con lách ra', 'car', COL[4], 0,
             [P(-LANE, -208, 45), P(-LANE, -126, 45, sig='L'), P(-LANE, -120, 45, sig='L'), P(LANE, -103, 34, sig='L'), P(LANE, YK + 4.6 - 2.6 - 2.2, 26)], end='stop', keep=False))
P1 = TK1 + 3.2
# ---------- TH2: bắt đầu ở vạch đứt, tạt về làn trên cầu, quệt xe tải ----------
T2 = round(P1 + 3.5, 2)
V.append(chay('l2_a0', 'pickup', LANE, -22, 42, T2, i=3))
V.append(veh('l2_tk', 'xe tải', 'truck', TK, T2, [P(LANE, 19, 40), P(LANE, -38, 40), P(LANE, -50, 30), P(LANE, -300, 24)], keep=False,
             fx=[noi(T2 + 7.2, 'Tạt đầu kiểu gì vậy?!', 'angry', 'tr', 2.4)]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: bắt đầu ở vạch đứt, vượt trên cầu', 'car', CHINH, T2,
             [P(LANE, 44, 45), P(LANE, 35, 45, sig='L'), P(LANE, 29, 45, sig='L'), P(-LANE, 12, 56, sig='L'), P(-LANE, -43, 58, sig='L'), P(-LANE, -49, 36, sig='R'),
              P(LANE, -58, 24), P(LANE, -300, 24)], main=True, keep=False,
             fx=[noi(T2 + .5, 'Còn vạch đứt, vượt kịp mà!', 'say', 'bl'), fx('x', T2 + 7.4, 3.0)]))
V += hang('l2_s', LANE, -43.2, T2 + 10.2, 40, T2, [('car', {}), ('container', {}), ('truck', {})])
V += hang('l2_n', -LANE, -57.5, T2 + 8.0, 45, T2, [('container', {'fx': [fx('flash', T2 + 5.6, 1.8, mode='high', bright=1), *coi(T2 + 5.8, T2 + 10.2)]}),
                                                 ('car', {'fx': coi(T2 + 11)}), ('truck', {}), ('container', {'cont': '20'})])
P2 = round(T2 + 10.4, 2)
# ---------- TH3: theo hàng qua hết cầu, tới vạch đứt mới vượt ----------
T3 = round(P2 + 3.5, 2)
V.append(chay('l3_a0', 'container', LANE, -165, 44, T3, i=2))
for id, tp, y0, i in (('l3_tk', 'truck', -106, 0), ('l3_s0', 'car', -74, 2), ('l3_s1', 'container', -57, 3)):      # xe tải giảm tốc nhường, xe sau giảm theo
    V.append(chay(id, tp, LANE, y0, 40, T3, i=i, **(dict(mau=TK) if id == 'l3_tk' else {})))
    V[-1]['pts'] = [P(LANE, y0, 40), P(LANE, YS1 - 4, 40), P(LANE, YS1 - 14, 28), P(LANE, YS1 - 46, 28), P(LANE, YS1 - 60, 38), P(LANE, Y0, 38)]
for k, (tp, y0) in enumerate([('container', -115), ('car', -146), ('truck', -164), ('car', -190), ('container', -210)]):
    V.append(chay(f'l3_n{k}', tp, -LANE, y0, 45, T3, i=k + 1))
V.append(veh('r3', 'TRƯỜNG HỢP 3: qua hết cầu mới vượt', 'car', CHINH, T3,
             [P(LANE, -90, 40), P(LANE, YS1 + 18, 40, sig='L'), P(LANE, YS1 - 5, 40, sig='L'), P(-LANE, YS1 - 21, 54, sig='L'), P(-LANE, YS1 - 66, 60, sig='R'), P(LANE, YS1 - 86, 54), P(LANE, Y0, 43)],
             main=True, keep=False, fx=[noi(T3 + .6, 'Trên cầu là vạch liền, theo hàng đã.', 'think', 'bl'), nhin(T3 + 5.0, 1.6, 'truoc', 'left'),
                                        fx('v', T3 + 11.2, 2.8)]))
P3 = round(T3 + 12.2, 2)
T4 = round(P3 + 3.5, 2)
ZM = 26
CUES = [bam(0, ZM, 'r1'), cue(TK1 - .4, 0, YK - 4, 22, 1.6), bam(T2, ZM, 'r2'), cue(T2 + 7.0, 0, -56, 22, 1.4), bam(T3, ZM, 'r3')]
ZOOMS = [zoom('z1a', .5, 1.6, 6.4, 44, mag=2.2, caption='BIỂN BÁO CẦU HẸP', color='#ffd21f', px=27, py=30, size=32),
         zoom('z1b', 2.2, 1.7, 6.4, 22, mag=2.2, caption='BIỂN CẤM VƯỢT TRƯỚC CẦU', color='#ff4d4f', px=27, py=30, size=32),
         khung_nguy('z0', 7.4, 2.2, 'l1_n0', 'CONTAINER ĐANG TỚI', px=76, py=26),
         zoom('z2', T2 + 1.9, 2.2, 0, 6, mag=2.0, caption='ĐÃ SANG ĐOẠN VẠCH LIỀN', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z3', T3 + 3.6, 2.2, 6.4, YS1 - 4, mag=2.2, caption='HẾT CẤM VƯỢT, VẠCH ĐỨT', color='#2fd17a', px=27, py=30, size=32)]
POPS = [(P1, 'Vượt trên cầu, kẹt cứng hai chiều', 'Trước mặt là container, sau lưng có xe bám theo. Tiến không được, lùi không xong, cả cầu đứng im.'),
        (P2, 'Tạt đầu về làn, quệt xe tải', 'Bắt đầu ở vạch đứt nhưng chưa vượt xong đã lên cầu. Hai xe chắn ngang, cả hai chiều kẹt theo.'),
        (P3, 'Qua hết cầu rồi mới vượt', 'Trên cầu cứ đi theo hàng. Hết cấm vượt, vạch đứt, phía trước trống mới xi nhan và vượt.')]
LUAT = ('Trên cầu có được vượt không?',
        '• Theo luật, không vượt trên cầu hẹp có một làn xe mỗi chiều.\n• Không vượt nơi có vạch liền, biển cấm vượt P.125.\n• Chỉ vượt khi phía trước đủ xa, không có xe ngược chiều.',
        'Luật TTATGTĐB 2024 (quy định vượt xe) · QCVN 41:2024 biển P.125')


def sua(S):
    S['map'].update({'groundColor': '#8dbb7f', 'tiles': False})
    for p in S['popups'][:3]:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        p['dur'] = 3.3


if __name__ == '__main__':
    ket('TRÊN CẦU CÓ ĐƯỢC VƯỢT KHÔNG?', [], {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v32.json', sua=sua)
