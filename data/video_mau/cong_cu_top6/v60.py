"""Video 60 — Xe đỗ kín lề: chạy bao nhiêu? Xe chính là ô tô, đường khu dân cư 2 làn mỗi chiều, làn ngoài hai bên kín xe đỗ. Quả bóng lăn ra khi mũi xe chính còn cách 15 m, đứa trẻ chạy theo sau 1 giây.
TH1 chạy 50: chưa kịp đạp phanh thì dừng hình. TH2 chạy 40, bấm còi thay vì phanh: dừng hình. TH3 chạy 30, chân sẵn trên phanh: dừng kịp, còn gần 2 m.
KHÔNG BAO GIỜ để xe chạm đứa trẻ. "Dừng hình": đúng giây Tf, xe, bóng, đứa trẻ được thay bằng bản đứng yên ở cùng chỗ (dong_bang).
Số ước tính: phản xạ 1 giây, phanh 7 m/s2, đường khô: 50 km/h 27,7 m; 40 km/h 19,9 m; 30 km/h 13,3 m."""
from chung_xe_may import *
from v54 import U
import subprocess, sys

ROADS = [road('v1', 'v', 0, -170, 170, lanes=2, solid=0, lane='none', center='dash')]
XM, XD = 2.7, 6.15
YB = -4.0                                              # đường bóng lăn và em nhỏ chạy
Y0 = YB + 15 + 2.2                                     # tâm xe chính lúc thấy bóng (mũi xe cách 15 m)
OBJS = [sign('R.420', '', 60, 100, 2)]
DO = [y for y in range(-60, 60, 7)]
V = []
MAUBE = '#d7574b'


def nen(n, t0):
    ra = []
    for i, y in enumerate([3.4, 9.9, 16.6, 23.2, 30, 36.8, 43.5, -8.6, -15.2, -22, -28.6, -35.4, -42, -49]):
        ra.append(park(f'{n}_d{i}', XD, y, (COL + MCOL)[(i * 5 + 2) % 8], start=t0, stopLamp=False, name='xe đỗ sát lề', type='pickup' if i in (2, 9) else 'car'))
    for i, y in enumerate([Y0 + 2.2, 5.6, -1.7, -9.6, -16.4, -23.2, -30, -37, 22.4, 29.2, 36, 43]):
        ra.append(park('%s_%s' % (n, 'moc' if i == 0 else f'b{i}'), -XD, y, (COL + MCOL)[(i * 3 + 1) % 8], 'down', start=t0, stopLamp=False, name='xe đỗ sát lề bên kia'))
    ra += [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-8.6, -18, 40, 4, '#6a1b9a'), (8.7, 26, 40, 3.8, '#3d7e8c')))]
    ra += [xe(f'{n}_o', 'moto', -2.2, 8, -2.2, 165, 30, t0)]
    return ra


def bong_be(n, tb):
    """Bóng ló ra giữa hai xe đỗ lúc tb, đứa trẻ theo sau 1 giây."""
    u = 11 / 3.6
    return [bo(f'{n}_bong', [(8.6, YB, 0, round(tb - (8.6 - 5.0) / u - .25, 2)), (5.0, YB, 11), (-1.2, YB - .3, 11), (-4.1, YB - .5, 10)], tb - 1.9, 'bong', '#1f62c4', end='stop'),
            bo(f'{n}_be', [(9.3, YB + .1, 0, round(tb + 1.0 - (9.3 - 5.0) / u - .3, 2)), (5.0, YB, 11), (-1.0, YB - .2, 10), (-2.9, YB - .4, 6)], tb - 1.9, 'child', MAUBE, end='stop')]


def chinh(id, ten, v, t0, tb, **kw):
    return veh(id, ten, 'car', CHINH, t0, [P(XM, Y0 + U(v) * (tb - t0), v), P(XM, -165, v)], main=True, keep=False, **kw)


TD = lambda n, t, dai: fx('domet', t, round(dai, 2), to=n + '_moc', need=999, cap='THẤY BÓNG RỒI ĐI', off=-7.4)
# ---------- TH1: 50 km/h ----------
T1 = 0
B1 = 2.5
F1 = B1 + 1.0                                          # dừng hình: mũi xe còn cách chừng 1,1 m
V += nen('l1', T1) + bong_be('l1', B1)
V.append(chinh('r1', 'TRƯỜNG HỢP 1: chạy 50 vì đường vắng', 50, T1, B1, fx=[noi(.6, 1.6, 'Đường vắng mà', 'think', 'tl'), TD('l1', B1, F1 - B1)]))
P1 = round(F1 + 2.4, 2)
# ---------- TH2: 40 km/h, bấm còi ----------
T2 = round(P1 + 3.9, 2)
B2 = T2 + 2.6
F2 = B2 + 1.22
V += nen('l2', T2) + bong_be('l2', B2)
V.append(chinh('r2', 'TRƯỜNG HỢP 2: giảm còn 40, bấm còi thay vì phanh', 40, T2, B2, fx=[noi(T2 + .8, 1.6, 'Bấm còi là được', 'think', 'tl'), fx('horn', B2 + .45, .75), TD('l2', B2, F2 - B2)]))
P2 = round(F2 + 2.4, 2)
# ---------- TH3: 30 km/h ----------
T3 = round(P2 + 3.9, 2)
B3 = T3 + 2.8
PH3 = B3 + 1.12
DI3 = PH3 + 5.6                                        # em nhỏ nhặt bóng, vào lề, xe chính đi tiếp
V += nen('l3', T3)
u = 11 / 3.6
V += [bong_be('l3', B3)[0], bo('l3_be', [(9.3, YB + .1, 0, round(B3 + 1.0 - 4.3 / u - .3, 2)), (5.0, YB, 11), (-1.0, YB - .4, 11), (-2.6, YB - .9, 8, round(PH3 + 3.4, 2)), (-8.4, YB - 1.7, 8)], B3 - 1.9, 'child', MAUBE)]
next(v for v in V if v['id'] == 'l3_bong')['hideAt'] = round(PH3 + 3.35, 2)
V.append(chinh('r3', 'TRƯỜNG HỢP 3: chạy 30, chân sẵn trên phanh', 30, T3, B3, **phanh(PH3, DI3), fx=[noi(T3 + .7, 1.9, 'Xe đỗ kín, đi chậm thôi', 'say', 'tl'), noi(PH3 + 1.0, 1.6, 'Có bóng là có trẻ', 'say', 'br'), fx('v', PH3 + 1.9, 2.8), TD('l3', B3, PH3 + 4.2 - B3)]))
P3 = round(PH3 + 2.6, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Cần 28 mét, chỉ còn 15', 'Trẻ thấp hơn capô, bạn không thấy trước được.'),
           ('Còi không rút ngắn quãng phanh', 'Ở 40 km/h cần 20 mét. Trẻ không nghe còi.'),
           ('Thấy bóng là phanh ngay', 'Ở 30 km/h cần 13 mét. Dừng kịp, còn gần 2 mét.'),
           ('Xe đỗ kín, chạy bao nhiêu?', ['Theo luật, tầm nhìn bị che thì phải giảm tốc.', 'Khu dân cư, gần trường học cũng phải giảm.', 'Biển 50 là mức cao nhất, không phải nên chạy.']), 'Điều 12')
Z = 42
CUES = [cue(0, 1.2, 9, Z), cue(B1 - .4, 1.2, 2, Z, 1.2), cue(T2, 1.2, 9, Z), cue(B2 - .4, 1.2, 2, Z, 1.2), cue(T3, 1.2, 9, Z), cue(B3 - .4, 1.2, 1, Z, 1.2), cue(DI3 + .2, 1.2, -14, Z, 3.0), bam(T4 + 1.6, Z, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', B1 + .1, 3.0, 'point', 'BÓNG RA TRƯỚC, TRẺ RA SAU', x=5.0, y=YB, mag=1.7, px=25, py=78),
         khung_nguy('z2', B2 + .1, 3.2, 'point', 'TRẺ KHÔNG NGHE CÒI', x=4.8, y=YB, mag=1.7, px=25, py=75)]


def vi_tri(f, t, ids):
    r = subprocess.run([sys.executable, 'vitri.py', f, str(t)] + ids, capture_output=True, text=True, check=True).stdout
    return json.loads(r)


def dong_bang(S, tf, n, r, b):
    """Từ giây tf: xe chính, bóng, đứa trẻ, xe ngược chiều đứng yên tại chỗ (bản sao), bản đang chạy thì ẩn."""
    ids = [r, n + '_bong', n + '_be', n + '_o']; save(S, '_db.json'); q = vi_tri('_db.json', tf, ids)
    for v in [v for v in S['vehicles'] if v['id'] in ids]:
        x, y, h = q[v['id']]; w = json.loads(json.dumps(v)); w['id'] = v['id'] + 'f'; w['start'] = round(tf, 2); v['hideAt'] = round(tf, 2); v['showSpeed'] = v['id'] == r
        w['pts'] = [P(x, y, 0), P(x + math.cos(h) * .06, y + math.sin(h) * .06, 1)]; w.update(end='stop', v0=0, v0kmh=0, stopLamp=False, fx=[], showSpeed=False, name=v['name'] + ' (dừng hình)')
        if v['id'] == r: w['fx'] = [fx('x', tf + .9, 2.8), TD(n, tf, 3.2)]
        S['vehicles'].append(w)


if __name__ == '__main__':
    luu('XE ĐỖ KÍN LỀ: CHẠY BAO NHIÊU?', 'cham', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8'))
    dong_bang(S, F1, 'l1', 'r1', T2); dong_bang(S, F2, 'l2', 'r2', T3)
    next(v for v in S['vehicles'] if v['id'] == 'r3')['showSpeed'] = True
    for z in S['zooms']: z['line'] = False
    S['camera']['offY'] = 3; save(S, 'canh.json'); print('P', P1, P2, P3, 'B', B1, B2, B3, 'F', F1, F2, 'PH3', PH3, 'DI3', DI3)
# Sinh nhà cây: bocay.json = [[7,-30,12,40],[-12,-20,-7,10]]
