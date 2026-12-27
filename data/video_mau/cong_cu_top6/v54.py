"""Video 54 — Xi nhan rồi: rẽ luôn à? XE CHÍNH LÀ XE MÁY, chiều đi lên, đang chạy sát lề phải, hẻm nhà ở BÊN TRÁI đường.
TH1 bật xi nhan và bẻ lái cùng lúc: ô tô phía sau phanh không kịp, chạm đuôi. TH2 xi nhan trước 3 giây nhưng không nhìn gương: xe máy đang vượt bên trái quệt vào.
TH3 xi nhan sớm, nhìn gương trái chờ xe sau qua, ngoái đầu, sang dần sát tim đường, chờ xe ngược chiều rồi rẽ; xe sau đi qua bên phải.
Tim đường vạch vàng ĐỨT nên được cắt qua; miệng hẻm không có vạch mép trắng."""
from chung_xe_may import *

ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='dash')]
YH = -8.0                                              # tim hẻm
XP = 6.0                                              # xe chính chạy sát lề phải
NHUA = dict(ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.1, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
OBJS = [obj('ramp', -23.4, YH, 90, w=4.4, len=32, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='side', vergeW=1.1, vergeSide='both', gore=0, island=False),
        obj('ramp', -7.05, YH, 0, w=1, len=4.4, **NHUA), obj('roadtext', -11.6, YH, 0, w=6, len=2, text='HẺM NHÀ', size=1.0),
        obj('S', 1.75, 34), obj('S', 5.25, 34), obj('S', -1.75, -32, 180), obj('S', -5.25, -32, 180)]
U = lambda v: v / 3.6


def toi_dung(id, tp, x, yd, td, v, t0, ten='xe phía sau dừng lại', mau=None, **kw):
    """Xe chiều đi lên chạy v km/h rồi giảm tốc êm, đứng ở y = yd lúc td."""
    m = U(v); y0 = yd + m * (td - t0 - m / 8)
    return veh(id, ten, tp, mau or R0.choice(MCOL if tp == 'moto' else COL), t0, [P(x, round(y0, 2), v), P(x, yd, v)], end='stop', keep=False, style='helmet' if tp == 'moto' else None, **kw)


def xuong(n, t0, trong=()):
    """Dòng xe ngược chiều (đi xuống). trong: quãng vị trí lúc t0 để trống cho xe chính cắt qua."""
    return dong(n + '_e', t0, 'v', -1.7, 1, 36, -150, 34, 14, ('car', 'pickup', 'car'), xa=165, bo_qua=trong) + dong(n + '_f', t0, 'v', -3.5, 1, 36, -150, 34, 9, lech=.06, xa=165, bo_qua=trong) + \
        dong(n + '_g', t0, 'v', -5.0, 1, 35, -150, 34, 10, lech=.1, xa=165, bo_qua=trong) + dong(n + '_h', t0, 'v', -6.4, 1, 34, -150, 34, 12, lech=.06, xa=165, bo_qua=trong)


def len_(n, t0, a=(), b=(), c=(), d=()):
    """Dòng xe cùng chiều (đi lên), chia theo cột; mỗi cột một danh sách quãng để trống."""
    return dong(n + '_a', t0, 'v', 1.7, -1, 40, -50, 150, 15, ('car', 'car', 'pickup'), xa=165, bo_qua=a) + dong(n + '_b', t0, 'v', 3.45, -1, 40, -50, 150, 10, lech=.06, xa=165, bo_qua=b) + \
        dong(n + '_c', t0, 'v', 5.0, -1, 40, -50, 150, 11, lech=.08, xa=165, bo_qua=c) + dong(n + '_d', t0, 'v', 6.4, -1, 38, -50, 150, 13, lech=.05, xa=165, bo_qua=d)


V = []
VP = 28                                                # tốc độ xe chính
# ---------- TH1: bật xi nhan và cắt ngang cùng một lúc ----------
T1 = 0
RE1 = 2.7                                              # bắt đầu bẻ lái
YR1 = 9.0
TB1 = 3.45                                             # ô tô phía sau đạp phanh
YO1 = 1.6                                              # tâm ô tô nếu đứng hẳn
V += len_('l1', T1, a=[(-6, 200)], b=[(-6, 200)], c=[(2, 200)], d=[(8, 200)]) + xuong('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: vừa bật xi nhan vừa cắt ngang', 'moto', CHINH, T1, [P(XP, YR1 + U(VP) * RE1, VP), P(XP, YR1, VP, sig='L'), P(4.4, 4.6, 24, sig='L'), P(1.6, .2, 22, sig='L'), P(-2.5, -4.6, 21, sig='L'), P(-7.6, YH, 18, sig='L'), P(-36, YH, 16)],
             main=True, keep=False, style='helmet', fall=NGA(-1.5, -1.6), fx=[noi(.9, 1.7, 'Tới hẻm nhà rồi', 'think', 'tl'), fx('x', TB1 + 1.9, 2.8)]))
V.append(veh('l1_o', 'ô tô phía sau phanh không kịp', 'car', '#f2f3f5', T1, [P(1.9, YO1 + quang_phanh(40) + U(40) * TB1, 40), P(1.9, -165, 40)], keep=False, **phanh(TB1), fx=[fx('horn', TB1 + .1, .9), noi(TB1 + 1.0, 2.0, 'Rẽ mà không báo?!', 'angry', 'bl')]))
V += [toi_dung('l1_s1', 'moto', 3.6, 10.5, 6.0, 38, T1), toi_dung('l1_s2', 'car', 1.8, 13.6, 7.0, 38, T1), toi_dung('l1_s3', 'moto', 4.9, 12.8, 6.8, 36, T1), toi_dung('l1_s4', 'car', 5.0, 19.6, 8.4, 36, T1)]
P1 = round(TB1 + 2.9, 2)
# ---------- TH2: có xi nhan sớm nhưng không nhìn gương ----------
T2 = round(P1 + 3.9, 2)
XN2 = T2 + 1.0                                         # bật xi nhan
RE2 = T2 + 4.1                                         # bẻ lái, đã nháy hơn 3 giây
YR2 = 9.0
CH2 = RE2 + .75                                        # lúc hai xe chạm nhau (đo bằng do_xe)
V += len_('l2', T2, a=[(8, 200)], b=[(-30, 200)], c=[(-30, 200)], d=[(8, 200)]) + xuong('l2', T2)
Y02 = YR2 + U(VP) * (RE2 - T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: có xi nhan, không nhìn gương', 'moto', CHINH, T2, [P(XP, Y02, VP), P(XP, YR2 + U(VP) * (RE2 - XN2), VP, sig='L'), P(XP, YR2, VP, sig='L'), P(4.4, 4.6, 24, sig='L'), P(1.6, .2, 22, sig='L'), P(-2.5, -4.6, 21, sig='L'), P(-7.6, YH, 18, sig='L'), P(-36, YH, 16)],
             main=True, keep=False, style='helmet', fall=NGA(1.1, -2.2), fx=[noi(XN2 + .1, 1.5, 'Bật xi nhan rồi mà', 'think', 'tl'), fx('x', CH2 + 1.5, 2.8)]))
V.append(veh('l2_m', 'xe máy đang vượt bên trái', 'moto', '#ef6c00', T2, [P(4.55, 5.6 + U(46) * (CH2 - T2), 46), P(4.55, -165, 46)], keep=False, style='helmet', fall=NGA(-1.3, -3.0), fx=[fx('horn', CH2 - .55, .7)]))
V += [toi_dung('l2_s1', 'car', 4.9, 17.0, T2 + 7.2, 38, T2), toi_dung('l2_s2', 'moto', 3.4, 12.6, T2 + 6.6, 38, T2), toi_dung('l2_s3', 'car', 1.8, 15.0, T2 + 7.4, 38, T2)]
P2 = round(CH2 + 2.4, 2)
# ---------- TH3: báo, nhìn, sang dần, chờ, rồi rẽ ----------
T3 = round(P2 + 3.9, 2)
XN3 = T3 + .9
G3 = T3 + 1.5                                          # nhìn gương trái
QUA = T3 + 4.3                                         # xe máy phía sau qua mặt
SANG = QUA + .75                                       # bắt đầu sang dần vào trong
DI3 = T3 + 9.7                                         # hết xe ngược chiều thì rẽ
Y03 = 62.0
YS = Y03 - U(VP) * (SANG - T3)                         # chỗ bắt đầu sang
V += len_('l3', T3, a=[(-8, 200)], b=[(-8, 200)], c=[(4, 200)], d=[(30, 200)])
HET = lambda v: YH - 2 - U(v) * (DI3 + .7 - T3)        # xe ngược chiều sau vị trí này sẽ tới hẻm lúc xe chính đang cắt qua
V += xuong('l3', T3, trong=[(-200, HET(36)), (-99, -79)])
V.append(veh('r3', 'TRƯỜNG HỢP 3: báo, nhìn, sang dần, rồi mới rẽ', 'moto', CHINH, T3,
             [P(XP, Y03, VP), P(XP, Y03 - U(VP) * (XN3 - T3), VP, sig='L'), P(XP, YS, VP, sig='L'), P(4.2, YS - 9, 25, sig='L'), P(1.5, YS - 18, 22, sig='L'), P(1.35, -.6, 16, sig='L', go=DI3), P(.5, -3.2, 13, sig='L'), P(-2.6, -6.6, 15, sig='L'), P(-7.4, YH + .1, 17, sig='L'), P(-36, YH, 16)],
             main=True, keep=False, style='helmet', fx=[nhin(G3, 3.0, 'guong', 'left'), nhin(QUA + .3, .9, 'ngoai', 'left'), noi(DI3 - 2.4, 2.0, 'Chờ xe kia qua đã', 'say', 'br'), fx('v', DI3 + 1.9, 2.8)]))
yqua = Y03 - U(VP) * (QUA - T3)                        # xe chính ở đây lúc bị qua mặt
V.append(veh('l3_m', 'xe máy phía sau vượt qua', 'moto', '#ef6c00', T3, [P(4.6, yqua + U(50) * (QUA - T3), 50), P(4.6, -165, 50)], keep=False, style='helmet'))
for k, (tp, x, t) in enumerate((('moto', 6.4, DI3 - .6), ('car', 4.9, DI3 + .15), ('moto', 4.7, DI3 + 1.2), ('car', 5.0, DI3 + 2.3), ('moto', 6.4, DI3 + 3.0), ('moto', 3.6, DI3 + 3.4))):      # xe sau đi qua bên phải lúc xe chính đứng ở tim đường
    V.append(xe(f'l3_q{k}', tp, x, -.6 + U(36) * (t - T3), x, -165, 36, T3, ten='xe sau đi qua bên phải'))
V.append(xe('l3_c', 'car', -1.8, -.6 - U(34) * (DI3 - .35 - T3), -1.8, 165, 34, T3, ten='xe ngược chiều cuối cùng', mau='#c9a227'))
P3 = round(DI3 + 2.3, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Vừa báo vừa rẽ là chưa báo', 'Ở 40 km/h, ô tô phía sau đi hơn 11 mét mỗi giây.'),
           ('Xi nhan không mở đường cho bạn', 'Đèn chỉ báo ý định. Xe đang vượt bên trái không kịp tránh.'),
           ('Báo, nhìn, sang dần, rồi mới rẽ', 'Đủ bốn bước chỉ mất vài giây.'),
           ('Xi nhan rồi, rẽ được chưa?', ['Theo luật, phải quan sát và báo rẽ trước khi chuyển hướng.', 'Giảm tốc, chuyển dần sang làn gần hướng rẽ.', 'Nhường người đi bộ, xe thô sơ, xe ngược chiều.']), 'Điều 15')
Z = 36
CUES = [cue(0, -1, 9, Z), cue(TB1 + 1.6, -1, -1.5, Z, trans=1.2), cue(T2, -1, 21, Z), cue(T2 + 1.6, -1, 6, Z, trans=2.6), cue(CH2 + 1.3, -1, 0, Z, trans=1.2),
        cue(T3, -1, 50, Z), cue(T3 + 1.4, -1, 0, Z, trans=6.4), cue(round(DI3 + .7, 2), -1, -15, Z, trans=1.5)]
ZOOMS = [khung_nguy('z1', RE1 + .15, 1.5, 'l1_o', 'Ô TÔ NGAY PHÍA SAU', mag=1.7, px=25, py=26),
         khung_nguy('z2', T2 + 2.5, 2.1, 'l2_m', 'XE MÁY ĐANG VƯỢT', mag=1.9, px=25, py=26),
         nhin_sau('z3', G3 + .1, round(QUA - G3 + .35, 2), 'l3_m', 're_trai', 'CÓ XE MÁY')]
if __name__ == '__main__':                             # v57.py mượn toi_dung, U của file này
    luu('XI NHAN RỒI: RẼ LUÔN À?', 'hong', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    print('P', P1, P2, P3, 'CH2', CH2, 'DI3', DI3)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; save(S, 'canh.json')      # mặc định .65: xe đâm và xe ngã kêu cùng lúc, cộng lại vỡ tiếng
# Sinh nhà cây: chup_bo_cay.py canh.json n.png 1 1 day.json (không cần bỏ cây nào)
