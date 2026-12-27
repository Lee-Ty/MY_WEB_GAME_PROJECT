"""Thầy Hiếu, bài riêng số 4 — Ngã tư không đèn, không biển: ai đi trước? Xe chính là ô tô đi lên, khu dân cư, mỗi đường một làn mỗi chiều.
Theo khoản 2 Điều 22: không có vòng xuyến thì nhường xe đến từ BÊN PHẢI. Xe bên phải của xe chính là xe đi từ phải sang trái (y = -1,75).
TH1 nghĩ đi thẳng là đi trước: đụng góc với xe bên phải. TH2 nháy pha xin đường rồi đi luôn, xe bên phải cũng nháy: cả hai cùng đi, phanh sát nhau.
TH3 giảm tốc, nhìn phải, nhường; xe bên trái lại phải nhường xe chính; xe chính qua."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, MCOL

t20.DP = 3.5
GAP3 = 3.75
ROADS = [road('v1', 'v', 0, -120, 120, lanes=1, solid=0, center='dash', stopStyle='none'), road('h1', 'h', 0, -120, 120, lanes=1, solid=0, center='dash', stopStyle='none')]
U = lambda v: v / 3.6
L = 1.75
OBJS = []
V = []
DEN = '#2f5fa8'


def di(id, ten, tp, mau, t0, huong, s_giua, v, t_giua, **kw):
    """Xe chạy đều, tâm xe qua điểm cách tâm ngã tư s_giua (m, âm = chưa tới) lúc t_giua. huong: 'len' 'xuong' 'phai' (sang phải) 'trai' (sang trái)."""
    s0 = s_giua - U(v) * (t_giua - t0)
    f = {'len': lambda s: (L, -s), 'xuong': lambda s: (-L, s), 'phai': lambda s: (s, L), 'trai': lambda s: (-s, -L)}[huong]
    return veh(id, ten, tp, mau, t0, [P(*f(s0), v), P(*f(115), v)], keep=False, style='helmet' if tp == 'moto' else None, **kw)


def nen(n, t0, dai=10):
    """Vài xe vừa qua ngã tư và người đi bộ trên vỉa hè cho có phố."""
    ra = []
    ra += [di(f'{n}_m1', 'xe máy đi trước', 'moto', MCOL[0], t0, 'len', 12, 30, t0), di(f'{n}_m2', 'xe máy đi xuống', 'moto', MCOL[1], t0, 'xuong', 18, 28, t0), di(f'{n}_m3', 'xe máy đi xuống', 'moto', MCOL[4], t0, 'xuong', 25, 28, t0),
           di(f'{n}_m4', 'xe máy sang phải', 'moto', MCOL[5], t0, 'phai', 9, 28, t0), di(f'{n}_m5', 'xe máy sang trái', 'moto', MCOL[3], t0, 'trai', 10, 28, t0), di(f'{n}_c1', 'ô tô đi xuống', 'car', COL[4], t0, 'xuong', 11, 28, t0)]
    ra += [bo(f'{n}_b1', [(5.6, 34, 4), (5.6, 9, 4)], t0, 'nonla', '#7d5a3c'), bo(f'{n}_b2', [(-5.6, -30, 4), (-5.6, -8, 4)], t0, 'adult', '#8c4a6b')]
    return ra


def theo(id, tp, huong, s_dung, t_dung, t0, v=28, go=0, x=0.0, i=0):
    """Xe chạy sau, giảm tốc êm, dừng cách tâm ngã tư s_dung (m); go: giờ đi tiếp. x: lệch ngang trong làn."""
    m = U(v); f = {'len': lambda s: (L + x, -s), 'xuong': lambda s: (-L + x, s), 'trai': lambda s: (-s, -L + x), 'phai': lambda s: (s, L + x)}[huong]
    p = [P(*f(-s_dung - m * (t_dung - t0 - m / 8)), v), P(*f(-s_dung), v, **(dict(go=round(go, 2)) if go else {}))]
    if go: p += [P(*f(-s_dung + 8), 20), P(*f(110), 30)]
    return veh(id, 'xe phía sau', tp, (MCOL if tp == 'moto' else COL)[i % 8], t0, p, end='hide' if go else 'stop', keep=False, style='helmet' if tp == 'moto' else None)


# ---------- TH1: đi thẳng là đi trước? ----------
T1 = 0
CH = 3.75                                              # đụng nhau
V += nen('l1', T1)
V.append(di('r1', 'TRƯỜNG HỢP 1: giữ tốc độ, đi thẳng qua', 'car', CHINH, T1, 'len', -.9, 40, CH, main=True, **phanh(CH - .28), fx=[noi(.9, 'Mình đi thẳng mà', 'think', 'bl', 1.9), fx('x', CH + 1.4, 2.8)]))
V.append(di('l1_p', 'xe đi tới từ bên phải', 'car', DEN, T1, 'trai', -3.4, 36, CH, **phanh(CH - .4), fx=[fx('horn', CH - .6, .9), noi(CH + .8, 'Bên phải đi trước!', 'angry', 'tr', 2.0)]))
V += [theo('l1_s1', 'moto', 'len', 12.6, 6.4, T1, x=.7, i=2), theo('l1_s2', 'moto', 'len', 13.6, 6.8, T1, x=-.5, i=6), theo('l1_s3', 'car', 'len', 18.4, 7.6, T1, i=5), theo('l1_s4', 'moto', 'trai', 13, 6.6, T1, x=-.6, i=4), theo('l1_s5', 'car', 'phai', 11.8, 5.6, T1, i=3), theo('l1_s6', 'moto', 'xuong', 11.4, 5.4, T1, x=-.7, i=7), theo('l1_s7', 'car', 'xuong', 14.8, 6.2, T1, x=.1, i=0)]
P1 = round(CH + 2.5, 2)
# ---------- TH2: nháy pha rồi đi luôn ----------
T2 = round(P1 + GAP3, 2)
V += nen('l2', T2)
DUNG2 = 11.6                                            # hai xe dừng cách tâm ngã tư
DI2 = T2 + 3.7                                         # cả hai cùng đi


def nhay(id, ten, mau, huong, v, ph, **kw):
    """Chạy tới, dừng trước ngã tư, nháy pha, rồi nhích ra và phanh gấp lúc ph."""
    f = {'len': lambda s: (L, -s), 'trai': lambda s: (-s, -L)}[huong]
    s0 = -DUNG2 - U(v) * 1.75
    return veh(id, ten, 'car', mau, T2, [P(*f(s0), v), P(*f(-DUNG2), v * .8, go=round(DI2, 2)), P(*f(0), 26), P(*f(110), 34)], keep=False, **phanh(ph), **kw)


V.append(nhay('r2', 'TRƯỜNG HỢP 2: nháy đèn pha rồi đi luôn', CHINH, 'len', 30, DI2 + 2.0, main=True, fx=[fx('flash', T2 + 2.2, 1.2, mode='two', bright='mid'), noi(T2 + 2.0, 'Nháy đèn: mình đi trước', 'think', 'bl', 2.0), fx('x', DI2 + 3.4, 2.8)]))
V.append(nhay('l2_p', 'xe bên phải cũng nháy đèn', DEN, 'trai', 30, DI2 + 1.9, fx=[fx('flash', T2 + 2.7, 1.2, mode='two', bright='mid'), noi(T2 + 2.9, 'Họ nháy là nhường mình', 'think', 'tr', 1.9), fx('horn', DI2 + 1.95, 1.0)]))
V += [theo('l2_s1', 'moto', 'len', 16.2, T2 + 3.4, T2, x=.7, i=2), theo('l2_s2', 'moto', 'len', 16.9, T2 + 3.8, T2, x=-.5, i=6), theo('l2_s3', 'car', 'len', 21.4, T2 + 4.6, T2, i=5), theo('l2_s4', 'moto', 'trai', 16.4, T2 + 3.6, T2, x=-.6, i=4), theo('l2_s5', 'car', 'phai', 11.8, T2 + 4.0, T2, i=3), theo('l2_s6', 'moto', 'xuong', 11.4, T2 + 3.4, T2, x=-.7, i=7)]
P2 = round(DI2 + 4.4, 2)
# ---------- TH3: nhường bên phải ----------
T3 = round(P2 + GAP3, 2)
V += nen('l3', T3)
DI3 = T3 + 5.3                                         # xe chính đi, sau khi xe bên phải qua hết
V.append(veh('r3', 'TRƯỜNG HỢP 3: giảm tốc, nhường xe bên phải', 'car', CHINH, T3, [P(L, 34, 34), P(L, 19, 26), P(L, 11.6, 16, go=round(DI3, 2)), P(L, 0, 20), P(L, -14, 28), P(L, -115, 34)], main=True, keep=False,
             fx=[nhin(T3 + 1.7, 2.2, 'truoc', 'right'), noi(T3 + 2.9, 'Mời bên phải đi trước', 'say', 'bl', 2.0), fx('v', DI3 + 2.4, 2.8)]))
V.append(di('l3_p', 'xe bên phải đi trước', 'car', DEN, T3, 'trai', 0, 30, T3 + 4.0))
V.append(di('l3_p2', 'xe máy bên phải cũng qua', 'moto', MCOL[2], T3, 'trai', 0, 28, T3 + 4.75))
V.append(veh('l3_t', 'xe bên trái dừng nhường xe chính', 'car', '#c9a227', T3, [P(-40, L, 32), P(-11.6, L, 30, go=round(DI3 + 2.7, 2)), P(0, L, 20), P(110, L, 32)], keep=False, fx=[noi(DI3 + .1, 'Giờ tới lượt bạn', 'say', 'tl', 2.0)]))
V += [theo('l3_s1', 'moto', 'len', 16.2, T3 + 4.2, T3, x=.7, go=DI3 + .7, i=2), theo('l3_s2', 'moto', 'len', 16.9, T3 + 4.5, T3, x=-.5, go=DI3 + 1.0, i=6), theo('l3_s3', 'car', 'len', 21.6, T3 + 5.0, T3, go=DI3 + 6, i=5), theo('l3_s4', 'moto', 'phai', 16.2, T3 + 5.0, T3, x=.6, go=DI3 + 3.6, i=4)]
P3 = round(DI3 + 2.8, 2)
T4 = round(P3 + GAP3, 2)
Z = 38
CUES = [cue(0, .5, 8, Z), cue(CH + .9, .5, -4, Z, 1.2), cue(T2, .5, 7, Z), cue(DI2 + 2.6, .5, -4, Z, 1.2), cue(T3, .5, 8, Z), cue(DI3 + 1.2, .5, -5, Z, 1.8)]
ZOOMS = [khung_nguy('z1', 1.9, 1.7, 'l1_p', 'XE TỪ BÊN PHẢI TỚI', mag=1.6, px=77, py=72),
         khung_nguy('z2', DI2 + 1.7, 1.6, 'l2_p', 'CẢ HAI CÙNG ĐI', mag=1.5, px=77, py=74),
         zoom('z3', T3 + 2.4, 1.8, 0, 0, mag=1.5, caption='NHÌN BÊN PHẢI', color='#2fd17a', px=77, py=74, size=36, target='l3_p')]
POPS = [(P1, 'Đi thẳng không có nghĩa là đi trước', 'Không đèn, không biển thì xét bên phải.'),
        (P2, 'Nháy đèn không đổi được quyền đi trước', 'Người ta có khi hiểu là bạn đang nhường.'),
        (P3, 'Nhường bên phải, rồi tới lượt mình', 'Xe bên trái lại phải nhường bạn.')]
LUAT = ('Ngã tư không đèn: ai đi trước?', '• Theo luật, nơi giao nhau không có vòng xuyến thì nhường xe từ bên phải.\n• Từ đường nhánh ra thì nhường xe trên đường chính, đường ưu tiên.\n• Vào vòng xuyến thì ngược lại, nhường xe từ bên trái.', 'Luật TTATGTĐB 2024 · Điều 22')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'hoe'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1',)


if __name__ == '__main__':
    ket('NGÃ TƯ KHÔNG ĐÈN: AI ĐI TRƯỚC?', ROADS, tat_den('v1_h1'), OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .45; save(S, 'canh.json')      # mặc định .65 cộng tiếng còi thì chạm trần
    print('P', P1, P2, P3)
# Sinh nhà cây: chup_bo_cay.py canh.json n.png 1 1 day.json (không cần bỏ cây nào)
