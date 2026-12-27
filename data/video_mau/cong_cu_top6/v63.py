"""Video 63 — Mưa to: trú gầm cầu à? XE CHÍNH LÀ XE MÁY, trời mưa to, phố 2 làn mỗi chiều, cầu vượt bắc ngang (y từ -15 tới -5).
TH1 dừng giữa làn dưới gầm cầu cùng đám đông trú mưa: ô tô từ ngoài mưa vào phanh gấp, dừng sát. TH2 đứng nép sát lề dưới gầm: vẫn chiếm làn, xe máy phía sau phải vòng ra, bị ô tô quệt.
TH3 thấy mây đen thì tấp vào chỗ được dừng trước cầu, mặc áo mưa rồi đi tiếp, qua gầm cầu không dừng. Cầu vượt: building style 'cauvuot' (matduong.js, app lần 152)."""
from chung_xe_may import *
from v54 import toi_dung, U

YC, LC = -10.0, 11.0
ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='dash', center='dash')]
YX = 27.0                                              # chỗ dừng của TH3
OBJS = [obj('building', 0, YC, w=90, len=LC, color='#8a8577', sign='CẦU VƯỢT', style='cauvuot'),
        sign('I.408', '', 8.9, YX - 5.5, 2.4),
        obj('S', 1.75, 40), obj('S', -1.75, -36, 180), obj('S', -5.25, -36, 180)]
V = []


def nguoc(n, t0):
    return dong(n + '_e', t0, 'v', -1.75, 1, 32, -150, 60, 18, ('car', 'pickup', 'car'), xa=165) + dong(n + '_f', t0, 'v', -3.5, 1, 30, -150, 60, 13, lech=.06, xa=165) + dong(n + '_g', t0, 'v', -5.3, 1, 30, -150, 60, 17, ('moto', 'car', 'moto'), lech=.1, xa=165)


def dam(n, t0, cho, tre=0):
    """Đám người đứng trú mưa dưới gầm cầu: cho = [(x, y)]"""
    return [dung(f'{n}_t{i}', 'moto', x, y, 'up', t0, ten='xe máy trú mưa', mau=MCOL[(i * 3 + 1) % 10]) for i, (x, y) in enumerate(cho)]


# ---------- TH1 ----------
T1 = 0
D1 = 3.0                                               # xe chính dừng
PH = 5.0                                               # ô tô phía sau phanh
V += nguoc('l1', T1) + dam('l1', T1, [(6.7, -12.6), (5.7, -12.2), (4.6, -12.8), (6.5, -9.8), (5.3, -9.2), (3.4, -12.6), (4.2, -9.7), (6.7, -7.0)])
V.append(toi_dung('r1', 'moto', 4.9, -6.6, D1, 28, T1, ten='TRƯỜNG HỢP 1: dừng giữa làn dưới gầm cầu', mau=CHINH, main=True, fx=[noi(1.0, 1.9, 'Vào gầm cầu trú đã', 'say', 'br'), fx('x', PH + 2.2, 2.8)]))
V.append(veh('l1_o', 'ô tô từ ngoài mưa vào, phanh gấp', 'car', '#2f5fa8', T1, [P(4.9, -6.6 + 1 + 2.2 + 1.7 + quang_phanh(42) + U(42) * PH, 42), P(4.9, -165, 42)], keep=False, **phanh(PH), fx=[fx('horn', PH + .2, 1.0), noi(PH + 1.0, 1.9, 'Đứng giữa đường à?!', 'angry', 'bl')]))
V += [xe('l1_a', 'car', 1.75, 22, 1.75, -165, 34, T1), xe('l1_b', 'pickup', 1.75, 42, 1.75, -165, 34, T1), toi_dung('l1_s', 'moto', 3.4, 7, PH + 2.6, 30, T1), toi_dung('l1_s2', 'car', 5.0, 14.5, PH + 3.6, 32, T1), xe('l1_c', 'car', 1.75, 66, 1.75, -165, 34, T1)]
P1 = round(PH + 2.6, 2)
# ---------- TH2 ----------
T2 = round(P1 + 3.9, 2)
D2 = T2 + 2.8
CH = T2 + 5.0                                          # quệt nhau
V += nguoc('l2', T2) + dam('l2', T2, [(6.9, -13.2), (6.9, -10.9), (6.0, -12.1), (6.0, -9.7)])
V.append(toi_dung('r2', 'moto', 6.75, -7.6, D2, 26, T2, ten='TRƯỜNG HỢP 2: nép sát lề dưới gầm cầu', mau=CHINH, main=True, fx=[noi(T2 + 1.0, 1.9, 'Nép vào lề là được', 'think', 'tl'), fx('x', CH + 1.7, 2.8)]))
V.append(veh('l2_m', 'xe máy phía sau phải vòng ra', 'moto', '#ef6c00', T2, [P(6.2, -4.5 + U(32) * (CH - T2), 32), P(6.2, 7, 32), P(4.9, 1, 32, sig='L'), P(3.0, -5, 32, sig='L'), P(2.9, -165, 32)], keep=False, style='helmet', fall=NGA(1.6, -1.0)))
V.append(veh('l2_o', 'ô tô làn bên quệt phải', 'car', '#c9a227', T2, [P(1.75, -2.6 + U(38) * (CH - T2), 38), P(1.75, -165, 38)], keep=False, **phanh(CH + .02), fx=[fx('horn', CH - .4, .9), noi(CH + .9, 1.8, 'Sao tạt ra vậy?!', 'angry', 'tl')]))
V += [toi_dung('l2_s1', 'car', 1.75, 8, CH + 2.8, 32, T2), toi_dung('l2_s2', 'moto', 3.6, 6, CH + 2.6, 30, T2), toi_dung('l2_s3', 'car', 5.2, 11, CH + 3.2, 30, T2)]
P2 = round(CH + 2.8, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.9, 2)
D3 = T3 + 2.7
DI3 = T3 + 6.3
V += nguoc('l3', T3)
m = U(28)
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng chỗ được phép, mặc áo mưa rồi đi tiếp', 'moto', CHINH, T3, [P(5.4, YX + m * (D3 - T3 - m / 8) + .2, 28), P(5.6, YX + 12, 26, sig='R'), P(6.75, YX + 3, 16, sig='R'), P(6.75, YX, 12, go=round(DI3, 2)), P(6.75, YX - 2, 10, sig='L'), P(5.4, YX - 9, 22, sig='L'), P(5.3, YX - 16, 30), P(5.3, -165, 32)], main=True, keep=False, style='helmet',
             fx=[noi(T3 + 1.0, 1.7, 'Sắp mưa to rồi', 'think', 'bl'), noi(D3 + .5, 2.3, 'Mặc áo mưa đã', 'say', 'bl'), nhin(DI3 - 1.2, 1.1, 'guong', 'left'), fx('v', DI3 + 3.4, 2.8)]))
V += dong('l3_a', T3, 'v', 1.75, -1, 34, -140, 120, 19, ('car', 'pickup', 'car'), xa=165) + dong('l3_b', T3, 'v', 5.2, -1, 30, -140, YX - 20, 17, ('moto', 'car'), lech=.1, xa=165) + [xe('l3_c', 'moto', 4.6, YX + 26, 4.6, -165, 32, T3)]
P3 = round(DI3 + 3.7, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Gầm cầu tối, xe sau không kịp', 'Đang chạy trong mưa, mắt chưa quen chỗ tối.'),
           ('Nép vào lề vẫn là chiếm làn', 'Xe sau phải vòng ra giữa dòng ô tô.'),
           ('Mặc áo mưa trước khi mưa to', 'Tấp vào chỗ được dừng, xong thì đi tiếp.'),
           ('Mưa to thì dừng ở đâu?', ['Theo luật, không dừng xe dưới gầm cầu vượt.', 'Chỉ dừng ở chỗ được phép, sát lề bên phải.', 'Mưa to thì giảm tốc, giữ khoảng cách xa hơn.']), 'Điều 18, Điều 12')
Z = 38
CUES = [cue(0, 1.8, 3, Z), cue(D1 + .1, 1.8, -7, Z, 1.6), cue(T2, 1.8, 3, Z), cue(T2 + 2.0, 1.8, -8, Z, 2.0), cue(T3, 1.8, 32, Z), cue(DI3 + .4, 1.8, -4, Z, 3.6), bam(T4 - 1.0, Z, 'r3', 1.8)]
ZOOMS = [khung_nguy('z1', PH - 1.6, 1.7, 'l1_o', 'Ô TÔ TỪ NGOÀI MƯA VÀO', mag=1.5, px=24, py=80),
         khung_nguy('z2', CH - 1.7, 1.6, 'l2_m', 'XE SAU PHẢI VÒNG RA', mag=1.6, px=77, py=80),
         zoom('z3', D3 + .1, 2.2, 8.4, YX - 4.4, mag=1.6, caption='CHỖ ĐƯỢC DỪNG', color='#2fd17a', px=77, py=79, size=36)]
if __name__ == '__main__':
    luu('MƯA TO: TRÚ GẦM CẦU À?', 'la', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z, env=dict(time='day', rain='heavy', slow=False, lights=True, thunder=False))
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH)
# Sinh nhà cây: bocay.json = [[7,-20,12,34],[-12,-20,-7,0]]
