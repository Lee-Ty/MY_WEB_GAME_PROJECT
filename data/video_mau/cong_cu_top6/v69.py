"""Video 69 — Kẹt xe: leo vỉa hè à? XE CHÍNH LÀ XE MÁY, chiều đi lên, đường 2 làn mỗi chiều đang kẹt, cả dòng nhích 5 km/h. Vỉa hè bên phải từ x = 7,4.
TH1 chạy trên vỉa hè: người đi bộ từ trong nhà bước ra, phanh gấp (KHÔNG chạm). TH2 đi vỉa hè một đoạn rồi lao xuống lại: cắt đầu xe máy đang nhích, quệt nhau.
TH3 ở lại làn, nhích theo dòng, hết kẹt thì đi. Xe chính lên vỉa hè cố ý ở TH1, TH2 (soat_le --le "r1,r2")."""
from chung_xe_may import *
from v54 import U

ROADS = [road('v1', 'v', 0, -190, 190, lanes=2, solid=0, lane='dash', center='double')]
XV = 9.0                                               # chạy giữa vỉa hè
VK = 5                                                 # km/h, dòng xe kẹt
OBJS = [obj('S', 1.75, 30), obj('S', 5.25, 30), obj('S', -1.75, -36, 180), obj('S', -5.25, -36, 180), obj('S', 1.75, -30), obj('S', 5.25, -30)]
V = []


def nguoc(n, t0):
    return dong(n + '_e', t0, 'v', -1.75, 1, 34, -170, 70, 19, ('car', 'pickup', 'car'), xa=185) + dong(n + '_f', t0, 'v', -3.5, 1, 33, -170, 70, 13, lech=.06, xa=185) + dong(n + '_g', t0, 'v', -5.3, 1, 32, -170, 70, 17, ('moto', 'car', 'moto'), lech=.1, xa=185)


def ket_xe(n, t0, tan=0, trong=(), dung_=0):
    """Dòng kẹt nhích đều VK km/h, mọi xe cùng tốc độ nên không chạm nhau. tan: giờ hết kẹt (0 = kẹt mãi). trong: [(cột, từ, tới)] để trống lúc t0."""
    ra = []
    for c, (x, b, l) in enumerate(((1.75, 7.2, ('car', 'car', 'pickup')), (3.5, 3.6, ('moto',)), (5.25, 7.4, ('car', 'pickup', 'car')), (6.85, 3.4, ('moto',)))):
        y, i = -42.0 + c * .9, 0
        while y < 46:
            tp = l[i % len(l)]; yy = y + (j(.25) if tp == 'moto' else 0)
            if not any(c == q[0] and q[1] < yy < q[2] for q in trong):
                d = U(VK) * ((tan or 60) - t0); m = MCOL if tp == 'moto' else COL
                ra.append(veh(f'{n}_k{c}_{i}', 'xe đang kẹt', tp, m[(i * 3 + c) % len(m)], t0, [P(x, yy, VK), P(x, yy - d, VK)] + ([P(x, yy - d - 14, 16), P(x, -185, 30)] if tan else []), v0=VK, keep=False, style='helmet' if tp == 'moto' else None, **(dict(brakeAt=round(dung_ + .02 * i, 2), brakeTo=0, squeal='off') if dung_ else {})))
            y += b; i += 1
    return ra


def bo_via(n, t0, them=()):
    return [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, s, c) for k, (x, y, d, v, s, c) in enumerate(((-8.8, -30, 60, 4, 'adult', '#6a1b9a'), (-9.2, 26, -60, 4, 'nonla', '#7d5a3c')) + tuple(them))]


# ---------- TH1: chạy trên vỉa hè ----------
T1 = 0
PH = 3.6                                               # phanh gấp
YN = -9.5                                              # người đi bộ
y0 = YN + 3.4 + quang_phanh(24) + U(24) * (PH - 1.6) + 9
V += nguoc('l1', T1) + ket_xe('l1', T1, trong=[(3, y0 - 8.5, y0 + 2.6)]) + bo_via('l1', T1)
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy trên vỉa hè', 'moto', CHINH, T1, [P(6.85, y0, 12), P(6.9, y0 - 2.4, 14, sig='R'), P(8.1, y0 - 5.6, 17), P(XV, y0 - 9, 20), P(XV, YN + 6, 24), P(XV, -180, 24)], main=True, keep=False, style='helmet', **phanh(PH),
             fx=[noi(.7, 1.7, 'Vỉa hè trống kìa', 'think', 'tl'), fx('horn', PH - .5, .7), fx('x', PH + 2.0, 2.8)]))
V += [bo('l1_n1', [(10.9, YN - .6, 3.5), (9.3, YN - .2, 3.5), (9.2, YN, 1)], PH - 1.5, 'nonla', '#7d5a3c', end='stop', fx=[noi(PH + .5, 1.8, 'Trời ơi, đi vậy luôn!', 'angry', 'tl')]), bo('l1_n2', [(9.9, -34, 4), (10.0, YN - 5, 4)], T1, 'adult', '#2f5fa8', end='stop')]
P1 = round(PH + 2.7, 2)
# ---------- TH2: lao xuống lại ----------
T2 = round(P1 + 3.9, 2)
CH = T2 + 4.8
yc = -6.0                                              # chỗ quệt
ym = yc + U(VK) * (CH - T2)
V += nguoc('l2', T2) + ket_xe('l2', T2, dung_=CH + .25, trong=[(3, ym - 9.5, ym + 3.2)]) + bo_via('l2', T2, ((9.9, -36, 14, 4, 'adult', '#2f5fa8'),))
V.append(veh('r2', 'TRƯỜNG HỢP 2: đi vỉa hè rồi lao xuống lại', 'moto', CHINH, T2, [P(XV, yc + 2.0 + U(20) * (CH - T2) + .4, 20), P(XV, yc + 7.5, 20), P(8.5, yc + 4.0, 18, sig='L'), P(7.5, yc + .6, 17, sig='L'), P(6.7, yc - 2.4, 15, sig='L'), P(6.7, -180, 12)], main=True, keep=False, style='helmet', fall=NGA(1.2, -1.2),
             fx=[noi(T2 + .8, 1.8, 'Đi một đoạn rồi xuống', 'think', 'tl'), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l2_m', 'xe máy đang nhích theo dòng', 'moto', '#ef6c00', T2, [P(6.75, ym, VK), P(6.75, -180, VK)], v0=VK, keep=False, style='helmet', fx=[fx('horn', CH - .3, .7), noi(CH + .9, 1.8, 'Ở đâu lao ra vậy?!', 'angry', 'bl')]))
P2 = round(CH + 2.5, 2)
# ---------- TH3: nhích theo dòng ----------
T3 = round(P2 + 3.9, 2)
TAN = T3 + 4.4
V += nguoc('l3', T3) + ket_xe('l3', T3, TAN, trong=[(3, 6.5, 13.0)]) + bo_via('l3', T3, ((9.2, -14, 40, 4, 'nonla', '#7d5a3c'), (9.8, -20, 40, 4, 'child', '#d7574b')))
y3, d3 = 9.8, U(VK) * (TAN - T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: ở lại làn, nhích theo dòng xe', 'moto', CHINH, T3, [P(6.75, y3, VK), P(6.75, y3 - d3, VK), P(6.75, y3 - d3 - 14, 16), P(6.75, -185, 30)], v0=VK, main=True, keep=False, style='helmet',
             fx=[noi(T3 + .9, 2.0, 'Nhích chút là tới', 'say', 'tl'), fx('v', TAN + 1.6, 2.8)]))
P3 = round(TAN + 2.1, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Vỉa hè là đường của người đi bộ', 'Họ bước từ trong nhà ra, không nhìn xe.'),
           ('Lao xuống là cắt đầu xe khác', 'Người đang nhích dưới đường không ngờ có bạn.'),
           ('Nhích theo dòng, vài phút thôi', 'Vỉa hè thoáng thì người đi bộ khỏi bước xuống đường.'),
           ('Kẹt xe, leo vỉa hè được không?', ['Theo luật, không chạy xe trên vỉa hè.', 'Chỉ băng qua vỉa hè để vào nhà, cơ quan.', 'Băng qua thì đi chậm, nhường người đi bộ.']), 'x')
POPS[-1]['law'] = 'Luật TTATGTĐB 2024' + LAWNOTE
Z = 42
CUES = [cue(0, 4, y0 - 8, Z), cue(1.6, 4, YN + 5, Z, 2.4), cue(T2, 4, yc + 18, Z), cue(T2 + 1.6, 4, yc + 4, Z, 2.8), cue(T3, 4, 5, Z), bam(TAN + .4, Z, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', PH - 1.2, 1.5, 'l1_n1', 'NGƯỜI TỪ TRONG NHÀ RA', mag=2.0, px=24, py=30), khung_nguy('z2', CH - 1.9, 1.7, 'l2_m', 'XE MÁY ĐANG NHÍCH', mag=2.0, px=24, py=30)]
if __name__ == '__main__':
    luu('KẸT XE: LEO VỈA HÈ À?', 'la', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'PH', PH, 'CH', CH, 'TAN', TAN)
# Sinh nhà cây: bocay.json = [[7,-30,11,40]]
