"""Video 53 — Đèn đỏ còn 3 giây: đi luôn? XE CHÍNH LÀ XE MÁY, chiều đi lên, ngã tư đông xe, đèn đếm lùi.
TH1: đồng hồ còn 3 thì vọt đi; đường ngang mới chuyển VÀNG, ô tô chạy vét phanh gấp sát bánh xe chính.
TH2: không đi nhưng nhích dần, đứng đè vạch đi bộ; mẹ con sang đường phải bước vòng ra trước dòng xe.
TH3: dừng sau vạch, xanh rồi nhìn hai bên một nhịp; một xe máy đường ngang vượt đèn đỏ lướt qua, xe chính đi sau đó.
Đèn hai đường ghép đúng pha: 3 giây cuối của đèn đỏ chiều lên = 3 giây vàng của đường ngang."""
from chung_xe_may import *

ROADS = [road('v1', 'v', 0, -110, 120, lanes=2, solid=24), road('h1', 'h', 0, -115, 115, lanes=2, solid=20)]
YV = 14.75                                             # xe máy đứng sau vạch dừng (vạch ở y = 13,2)
COT = [.95, 2.05, 3.15, 4.25, 5.35, 6.45]              # cột xe máy chờ đèn


def cho(id, tp, x, y, chieu, t0, go, mau, ten='xe chờ đèn đỏ', **kw):
    d = -1 if chieu == 'up' else 1
    p = [P(x, y, 0, go=round(go, 2)), P(x, y + d * 6, 22), P(x, d * 105, 30)] if go else [P(x, y, 0), P(x, y + d * .05, 2)]
    if not go: kw['end'] = 'stop'
    return veh(id, ten, tp, mau, t0, p, v0=0, keep=False, style='helmet' if tp == 'moto' else None, stopLamp=tp != 'moto', **kw)


def doan_cho(n, t0, bo_cot, go=0, tre=None):
    """Đoàn xe chờ. bo_cot: cột hàng đầu để trống cho xe chính; go: giờ hàng đầu chạy (0 = đứng mãi); tre: {cột: giây chạy muộn thêm}."""
    V = []; tre = tre or {}
    g = lambda hang, c=None: go + hang * .45 + R0.uniform(0, .12) + tre.get(c, 0) if go else 0
    for h in range(3):
        for c, x in enumerate(COT):
            if h == 0 and c in bo_cot: continue
            V.append(cho(f'{n}_b{h}{c}', 'moto', x + j(.06), YV + h * 2.4 + j(.12), 'up', t0, g(h, c), R0.choice(MCOL)))
    for i, tp in enumerate(['car', 'pickup', 'car', 'car']):
        V.append(cho(f'{n}_c{i}', tp, 1.6, 23.7 + i * 6 + j(.2), 'up', t0, g(3.4 + i * 1.6) + (max(tre.values(), default=0) * 1.25 if go else 0), COL[(i * 3 + 1) % 8]))
        V.append(cho(f'{n}_d{i}', 'car', 5.1, 23.5 + i * 6 + j(.2), 'up', t0, g(3.4 + i * 1.6), COL[(i * 3 + 2) % 8]))
    for i in range(9):
        V.append(cho(f'{n}_e{i}', 'moto', 3.35 + j(.04), 22.6 + i * 2.55 + j(.12), 'up', t0, g(3.2 + i * .75), R0.choice(MCOL)))
    for h in range(3):
        for c, x in enumerate(COT):
            V.append(cho(f'{n}_n{h}{c}', 'moto', -x + j(.06), -(YV + h * 2.4 + j(.12)), 'down', t0, 0, R0.choice(MCOL)))
    for i, x in enumerate((-1.6, -5.1)):
        V.append(cho(f'{n}_m{i}', 'car', x, -23.6, 'down', t0, 0, COL[i * 2]))
    return V


def ngang(n, t0, het, dong_nam=(), trong=None):
    """Dòng xe đường ngang đang đèn xanh. het: giây tuyệt đối đèn ngang chuyển vàng; xe tới vạch sau lúc đó thì dừng ở vạch.
    dong_nam: xe làn ngoài chiều sang phải [(loại, y, giây qua x=6 tính từ t0)]. trong: (a, b) quãng giờ tới vạch của chiều sang phải để trống xe."""
    V, hang = [], {}

    def xe_(id, tp, y, v, d, tqua):
        u = v / 3.6; x0 = 6 * d - d * u * tqua
        if abs(x0) > 108 or x0 * d > 40: return
        tv = t0 + (-13.2 - x0 * d) / u                 # giờ tới vạch dừng
        if d > 0 and trong and trong[0] < tv < trong[1]: return
        st = 'helmet' if tp == 'moto' else None; mau = R0.choice(MCOL if tp == 'moto' else COL)
        if x0 * d < -13.2 and tv > het - .3:
            k = (d, round(y)); q = max(hang.get(k, 0), 14.8 if tp == 'moto' else 13.2 + {'bus': 4.9}.get(tp, 2.7)); hang[k] = q + {'moto': 2.5, 'bus': 9.5}.get(tp, 6)
            if x0 * d > -q - 8: return
            V.append(veh(id, 'xe đường ngang dừng đèn', tp, mau, t0, [P(x0, y, v), P(-d * q, y, v)], end='stop', keep=False, style=st))
        else:
            V.append(veh(id, 'xe đường ngang', tp, mau, t0, [P(x0, y, v), P(d * 105, y, v)], keep=False, style=st))
    for i in range(11): xe_(f'{n}_ea{i}', 'car' if i % 4 else 'pickup', 1.6, 24, 1, -2.6 + i * 1.5)
    for i in range(20): xe_(f'{n}_eb{i}', 'moto', 3.35 + j(.05), 26, 1, -2.4 + i * .75 + j(.14))
    for i, (tp, y, tq) in enumerate(dong_nam): xe_(f'{n}_ec{i}', tp, y, 25, 1, tq)
    for i in range(10): xe_(f'{n}_wa{i}', 'bus' if i == 3 else 'car', -1.65, 23, -1, -2.4 + i * 1.6 + (.6 if i > 3 else 0) + (.3 if i == 3 else 0))
    for i in range(20): xe_(f'{n}_wb{i}', 'moto', -3.4 + j(.05), 26, -1, -2.5 + i * .75 + j(.14))
    for i in range(24): xe_(f'{n}_wc{i}', 'moto', -(4.7 if i % 2 else 5.8) + j(.1), 25, -1, -2.6 + i * .62 + j(.08))
    for i, (tp, x, y) in enumerate([('car', -1.7, 17.5), ('moto', -3.6, 15.5), ('moto', -5.2, 14.6), ('moto', -6.2, 17), ('car', -5.1, 22), ('moto', -3.5, 21), ('moto', -3.6, 25.5), ('car', -1.6, 26.5),
                                    ('moto', -5.6, 28), ('moto', -4.6, 29.5), ('car', -5, 35), ('moto', -3.4, 33), ('car', -1.6, 37)]):
        V.append(veh(f'{n}_x{i}', 'xe vừa qua ngã tư', tp, R0.choice(MCOL if tp == 'moto' else COL), t0, [P(x, y, 13), P(x, 112, 13)], keep=False, style='helmet' if tp == 'moto' else None))
    return V


V = []
# ---------- TRƯỜNG HỢP 1: còn 3 giây đã vọt đi ----------
T1 = 0
X1 = 6.2                                               # đèn chiều lên chuyển xanh
VG1 = X1 - 3                                           # đường ngang chuyển vàng
DI1 = VG1 + .15
TPH = 4.85                                             # ô tô chạy vét đạp phanh
TPM = 5.55                                             # xe chính đạp phanh
XO = -2.25                                             # tâm ô tô lúc đứng hẳn: mũi xe sát bánh xe chính (x = 0,95)
V += doan_cho('l1', T1, (0,), go=9.0)
V += ngang('l1', T1, VG1, [('moto', 4.7, -2.2), ('moto', 5.8, -1.9), ('car', 5.1, -.6), ('moto', 4.7, .9), ('moto', 5.8, 1.2)], trong=(VG1 - 2.6, VG1 + 2.2))
V.append(veh('r1', 'TRƯỜNG HỢP 1: đèn đỏ còn 3 giây đã vọt đi', 'moto', CHINH, T1, [P(COT[0], YV, 0, go=DI1), P(COT[0], 9, 32), P(COT[0], 0, 32), P(COT[0], -110, 32)], v0=0, main=True, keep=False, style='helmet',
             **phanh(TPM, 8.3), fx=[fx('x', TPH + 1.5, 2.6)]))
V.append(veh('l1_vet', 'ô tô đường ngang chạy vét đèn vàng, phanh gấp', 'car', '#f2f3f5', T1, [P(XO - quang_phanh(46) - 46 / 3.6 * TPH, 5.1, 46), P(108, 5.1, 46)], keep=False, **phanh(TPH),
             fx=[fx('horn', TPH - .1, 1.1), noi(TPH + 1.2, 1.9, 'Đèn đỏ mà cũng chạy?!', 'angry', 'bl')]))
V.append(bo('l1_p1', [(1.5, 9.0, 4.5), (-9.5, 9.0, 4.5)], T1, 'nonla', '#7d5a3c'))
P1 = round(TPH + 2.6, 2)
# ---------- TRƯỜNG HỢP 2: nhích quá vạch ----------
T2 = round(P1 + 3.9, 2)
T3 = round(T2 + 10.4, 2)
X3 = round(T3 + 3.7, 2)
VG3 = round(X3 - 3, 2)
N2 = T2 + 1.1                                          # bắt đầu nhích
V += doan_cho('l2', T2, (3, 4), go=0)
V += ngang('l2', T2, 999, [('moto', 4.7, -2.0), ('moto', 5.8, -1.7), ('car', 5.1, -.4), ('moto', 4.7, 1.0), ('moto', 5.8, 1.4)])
nhich = lambda x, y1, y2, y3, t: [P(x, YV, 0, go=round(t, 2)), P(x, y1, 7, go=round(t + 1.1, 2)), P(x, y2, 7, go=round(t + 2.1, 2)), P(x, y3, 7)]
V.append(veh('r2', 'TRƯỜNG HỢP 2: nhích dần, đè lên vạch đi bộ', 'moto', CHINH, T2, nhich(COT[3], 12.9, 11.1, 9.2, N2), end='stop', v0=0, main=True, keep=False, style='helmet', fx=[fx('x', N2 + 5.0, 2.8)]))
V.append(veh('l2_n', 'xe máy bên cạnh nhích theo', 'moto', MCOL[0], T2, nhich(COT[4], 13.3, 11.9, 10.2, N2 + .5), end='stop', v0=0, keep=False, style='helmet'))
D2 = [(10.2, 9.3), (7.7, 9.2), (6.1, 6.75), (2.6, 6.65), (.6, 9.0), (-9.5, 9.2)]
CHO2 = round(N2 + 2.6, 2)                              # đứng ngập ngừng ở mép vạch rồi mới vòng ra
q2 = lambda dx, dy: [(x + dx, y + dy, 5.2) + ((CHO2 + dx * .3,) if i == 1 else ()) for i, (x, y) in enumerate(D2)]
V.append(bo('l2_me', q2(0, 0), T2 + .6, 'adult', '#8c4a6b', fx=[noi(N2 + 3.2, 2.1, 'Chắn hết lối đi rồi!', 'angry', 'br')]))
V.append(bo('l2_con', q2(1.0, .3), T2 + .6, 'child', '#d7574b'))
TO2 = N2 + 3.4                                         # ô tô đường ngang phanh vì mẹ con bước ra
V.append(veh('l2_o', 'ô tô đường ngang phanh vì người bước ra', 'car', '#2f5fa8', T2, [P(-.9 - quang_phanh(30) - 30 / 3.6 * (TO2 - T2), 5.1, 30), P(108, 5.1, 26)], keep=False, **phanh(TO2), fx=[fx('horn', TO2 + .3, .9)]))
P2 = round(T3 - 3.9, 2)
# ---------- TRƯỜNG HỢP 3: đứng sau vạch, xanh rồi nhìn một nhịp ----------
DI3 = X3 + 1.35
V += doan_cho('l3', T3, (1, 3), go=DI3 + .1, tre={1: 1.9})
V += ngang('l3', T3, VG3, [('moto', 4.7, -2.3), ('moto', 5.8, -2.0), ('car', 5.1, -.6)])
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng sau vạch, xanh rồi nhìn thêm một nhịp', 'moto', CHINH, T3, [P(COT[3], YV, 0, go=DI3), P(COT[3], YV - 6, 20), P(COT[3], -110, 31)], v0=0, main=True, keep=False, style='helmet',
             fx=[nhin(X3 + .05, 1.4, 'truoc'), fx('v', DI3 + 2.0, 2.6)]))
V.append(veh('l3_voi', 'xe máy bên cạnh chạy ngay, phải phanh gấp', 'moto', MCOL[4], T3, [P(COT[1], YV, 0, go=X3 + .1), P(COT[1], YV - 6, 24), P(COT[1], -110, 30)], v0=0, keep=False, style='helmet',
             **phanh(X3 + 1.55, X3 + 3.1), fx=[noi(X3 + 1.7, 1.7, 'Úi, suýt nữa!', 'angry', 'tl')]))
UV = 44 / 3.6
V.append(veh('l3_do', 'xe máy đường ngang vượt đèn đỏ', 'moto', '#212121', T3, [P(3 - UV * (X3 + 2.0 - T3), 4.9, 44), P(108, 4.9, 44)], keep=False, style='helmet', fx=[fx('horn', X3 + 1.2, .8)]))
V.append(bo('l3_p1', [(6.4, 9.2, 4.7), (-9.5, 9.2, 4.7)], T3, 'nonla', '#7d5a3c'))
P3 = round(DI3 + 2.2, 2)
T4 = round(P3 + 3.9, 2)

# ---------- đèn: hai đường ghép pha ----------
k = lambda *a: [{"t": t, "c": c} for t, c in a]
UP = k((0, 'R'), (X1, 'G'), (T2, 'R'), (X3, 'G'))
NG = k((0, 'G'), (VG1, 'Y'), (X1, 'R'), (T2, 'G'), (VG3, 'Y'), (X3, 'R'))
LIGHTS = {"v1_h1": light(UP, UP, NG, NG, num=True)}
LIGHTS['v1_h1']['heads']['up'].update(ox=1.0, oy=-.4)
OBJS = [obj('S', 1.75, 48), obj('SR', 5.25, 48), obj('S', -1.75, -48, 180), obj('SR', -5.25, -48, 180)]
POPS = the(P1, P2, P3, T4, ('Ba giây cuối là lúc xe bên kia chạy vét', 'Đèn mình còn đỏ thì đường ngang thường mới vàng. Hai bên cùng vội, gặp nhau giữa ngã tư.'),
           ('Nhích lên một chút cũng sai', 'Đứng quá vạch dừng là chiếm chỗ người đi bộ. Họ phải bước ra giữa dòng xe.'),
           ('Xanh rồi, nhìn thêm một nhịp', 'Một giây nhìn hai bên tránh được người vượt đèn đỏ.'),
           ('Còn 3 giây, đi được chưa?', ['Theo luật, đèn đỏ là cấm đi, còn 1 giây cũng là đỏ.', 'Dừng trước vạch dừng, chừa vạch cho người đi bộ.', 'Đèn xanh vẫn phải nhường người còn ở lòng đường.']), 'Điều 11')
Z = 38
CUES = [cue(0, 4.6, 10.5, Z), cue(DI1 + .4, 2.6, 5.5, Z, trans=1.3), cue(T2, 4.6, 9.5, Z), cue(T3, 4.6, 10.5, Z), bam(DI3 + .9, Z - 2, 'r3', 1.6)]
ZOOMS = [zoom('z1', .9, 3.25, 9.8, 10.4, mag=1.75, caption='ĐÈN MÌNH: VẪN ĐỎ', color='#ff4d4f', px=77, py=27, size=36),
         zoom('z2', 4.2, 1.75, -11.8, 7.8, mag=1.75, caption='ĐƯỜNG NGANG: MỚI VÀNG', color='#ffd21f', px=77, py=27, size=36),
         zoom('z3', N2 + 1.15, 2.0, 5.2, 9.3, mag=1.7, caption='ĐÈ LÊN VẠCH ĐI BỘ', color='#ff4d4f', px=25, py=30, size=38),
         khung_nguy('z4', X3 + .55, 1.75, 'l3_do', 'VƯỢT ĐÈN ĐỎ', mag=1.8, px=77, py=27)]
luu('ĐÈN ĐỎ CÒN 3 GIÂY: ĐI LUÔN?', 'cham', ROADS, LIGHTS, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
print('X3', X3, 'P', P1, P2, P3)
S = json.load(open('canh.json', encoding='utf8')); S['camera']['offY'] = 2.5; save(S, 'canh.json')      # xe chính nằm dưới thẻ khi camera bám
# Sinh nhà cây: chup_bo_cay.py canh.json n.png 1 1 day.json (không cần bỏ cây nào)
