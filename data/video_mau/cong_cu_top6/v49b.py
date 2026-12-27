"""Video 49 — Xe phía trước dừng trước vạch đi bộ, xe máy có vượt lên không? XE CHÍNH LÀ XE MÁY.
TH1 thấy làn trái trống, phóng vượt xe buýt: người đi bộ từ sau đầu xe buýt bước ra, phanh gấp, ngã.
TH2 bóp còi, đi chậm nhưng vẫn cắt trước mặt người đang qua đường. TH3 dừng ngang xe buýt, chờ người qua hết."""
from chung_xe_may import *

ROADS = [road('v1', 'v', 0, -130, 140, lanes=2, solid=0, lane='dash')]
XM = 2.0                                              # xe chính chạy làn trái
OBJS = [obj('crosswalk', 0, 0, 90, w=3.6, len=14.2), sign('W.224', '', 9.6, 5.2, 3.0), sign('W.224', '', -9.6, -5.2, 3.0), sign('W.224', '', 9.6, 44, 3.0),
        obj('S', 1.75, 34), obj('S', 5.25, 34), obj('S', -1.75, -34, 180), obj('S', -5.25, -34, 180)]
V = []


def nen(n, t0, go):
    """Xe buýt và dòng xe sau nó đã dừng nhường; chiều ngược lại cũng dừng. go: giờ mọi người đi tiếp (0 = đứng)."""
    g = lambda h: go + h if go else 0
    V = [dung(f'{n}_bus', 'bus', 5.2, 8.4, 'up', t0, g(.3), ten='xe buýt dừng nhường người đi bộ', mau='#2f8f5b')]
    for i, (tp, x, y, h) in enumerate([('car', 5.1, 17.2, 1.2), ('moto', 6.75, 15.2, .9), ('moto', 6.8, 18.4, 1.3), ('car', 5.1, 23.4, 2), ('moto', 6.75, 22, 1.8), ('pickup', 5.1, 30, 2.8), ('moto', 6.8, 27, 2.4),
                                       ('car', 5.1, 36.4, 3.6), ('moto', 6.7, 33, 3)]):
        V.append(dung(f'{n}_u{i}', tp, x, y, 'up', t0, g(h)))
    for i, (tp, x, y, h) in enumerate([('moto', .8, 3.7, 0), ('moto', 1.9, 3.9, 0), ('moto', 3.0, 3.6, 0), ('moto', 4.2, 3.8, 0), ('moto', 5.3, 3.7, 0), ('moto', 6.4, 3.9, 0), ('moto', 3.3, 6.3, .6), ('moto', 3.4, 9, 1),
                                       ('car', 1.6, 7.9, .8), ('car', 5.1, 8, .8), ('car', 1.6, 14, 1.8), ('pickup', 5.1, 14.4, 1.8), ('moto', 3.35, 12, 1.4), ('moto', 6.75, 11, 1.2)]):
        V.append(dung(f'{n}_d{i}', tp, -x, -y, 'down', t0, t0 + 14.6 + h if go else 0))
    # xe đã qua vạch, đang chạy xa dần
    V += [xe(f'{n}_q0', 'car', 1.7, -7, 1.7, -125, 26, t0), xe(f'{n}_q1', 'moto', 4.6, -5, 4.6, -125, 26, t0), xe(f'{n}_q2', 'moto', 5.9, -9, 5.9, -125, 26, t0), xe(f'{n}_q3', 'car', 5.2, -16, 5.2, -125, 26, t0),
          xe(f'{n}_q4', 'moto', -5.8, 6, -5.8, 125, 26, t0), xe(f'{n}_q5', 'car', -1.8, 11, -1.8, 125, 26, t0), xe(f'{n}_q6', 'moto', -3.6, 15, -3.6, 125, 26, t0), xe(f'{n}_q7', 'car', -5.0, 21, -5.0, 125, 26, t0),
          xe(f'{n}_q8', 'moto', -3.4, 24, -3.4, 125, 26, t0), xe(f'{n}_q9', 'car', -1.8, 29, -1.8, 125, 26, t0)]
    return V


# ---------- TH1 ----------
T1 = 0
V += nen('l1', T1, 0); GN = 2.05                       # GN: giờ mở góc nhìn của người lái xe máy
VX = 36; YP = 7.2; TP = 5.4                          # tốc độ, chỗ và giờ bắt đầu phanh
V.append(veh('r1', 'TRƯỜNG HỢP 1: phóng vượt xe đang dừng nhường', 'moto', CHINH, T1, [P(XM, YP + VX / 3.6 * TP, VX), P(XM, -125, VX)], main=True, keep=False, style='helmet', **phanh(TP),
             fall=NGA(-1.6, -3.4, 'time', TP + .45), fx=[fx('x', TP + 1.8, 2.8)]))
V += [bo('l1_p1', [(8.7, .2, 4.6), (3.75, .2, 4.6, 99), (3.6, .2, 3)], T1 + TP - 3.75, 'nonla', '#7d5a3c', fx=[noi(TP + 1.05, 1.7, 'Á! Đang qua mà!', 'angry', 'tr')]),
      bo('l1_p2', [(8.6, -.7, 4.6), (4.6, -.7, 4.6, 99), (4.4, -.7, 3)], T1 + TP - 3.2, 'child', '#d7574b'), bo('l1_p3', [(.6, .6, 4.6), (-9.6, .6, 4.6)], T1, 'adult', '#8c4a6b')]
V.append(veh('l1_s', 'xe máy phía sau dừng lại', 'moto', MCOL[4], T1, [P(1.4, 82, 34), P(1.4, 17, 28)], end='stop', keep=False, style='helmet'))
P1 = round(TP + 2.5, 2)
# ---------- TH2 ----------
T2 = round(P1 + 3.9, 2)
V += nen('l2', T2, 0)
TC = T2 + 4.4                                         # lúc xe chính cắt ngang vạch
V.append(veh('r2', 'TRƯỜNG HỢP 2: bóp còi, đi chậm nhưng vẫn cắt mặt người đi bộ', 'moto', CHINH, T2, [P(XM, 21.5, 18), P(XM, 10, 17), P(XM - .2, 3, 15), P(XM - .6, -3, 16), P(XM, -10, 22), P(XM, -125, 30)], main=True,
             keep=False, style='helmet', fx=[fx('horn', T2 + 1.7, .35), fx('horn', T2 + 2.3, .35), fx('horn', T2 + 2.9, .5), fx('x', TC + 1.0, 2.8)]))
V += [bo('l2_p1', [(7.6, .1, 4.6), (3.3, .1, 4.6, TC + 1.4), (-9.6, .1, 4.8)], T2, 'adult', '#8c4a6b', fx=[noi(TC - .6, 2.0, 'Đang qua vạch mà!', 'angry', 'tr')]),
      bo('l2_p2', [(8.7, -.7, 4.6), (4.3, -.7, 4.6, TC + 1.5), (-9.6, -.7, 4.8)], T2, 'child', '#d7574b'), bo('l2_p3', [(-1.6, .7, 4.6), (-9.6, .7, 4.6)], T2, 'nonla', '#7d5a3c')]
P2 = round(TC + 1.7, 2)
# ---------- TH3 ----------
T3 = round(P2 + 3.9, 2)
DI3 = T3 + 7.3
V += nen('l3', T3, DI3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: dừng trước vạch, chờ người qua hết', 'moto', CHINH, T3, [P(XM, 32, 30), P(XM, 18, 24), P(XM, 4.6, 16, go=DI3), P(XM, -6, 18), P(XM, -125, 30)], main=True, keep=False, style='helmet',
             fx=[nhin(T3 + 3.6, 2.2, 'truoc'), fx('v', DI3 + 1.2, 3.0)]))
V += [bo('l3_p1', [(9.0, .1, 4.8), (-9.6, .1, 4.8)], T3, 'nonla', '#7d5a3c', fx=[noi(T3 + 3.7, 1.9, 'Cảm ơn nha!', 'say', 'tl')]), bo('l3_p2', [(10.0, -.7, 4.8), (-9.6, -.7, 4.8)], T3, 'child', '#d7574b'),
      bo('l3_p3', [(1.2, .7, 4.8), (-9.6, .7, 4.8)], T3, 'adult', '#8c4a6b')]
V += [veh(f'l3_s{i}', 'xe phía sau cũng dừng', tp, c, T3, [P(x, y0, 30), P(x, y0 - 14, 24), P(x, y, 16, go=DI3 + h), P(x, y - 8, 18), P(x, -125, 28)], keep=False, style='helmet' if tp == 'moto' else None, fx=[fx('horn', T3 + 4.7, .5)] if i == 2 else [])
      for i, (tp, c, x, y0, y, h) in enumerate([('moto', MCOL[1], .9, 38, 7.6, .5), ('moto', MCOL[4], 2.3, 43, 10.6, .9), ('car', COL[2], 1.7, 53, 16.5, 1.4)])]
P3 = round(DI3 + 1.9, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Xe trước dừng, mình phóng lên', 'Xe buýt che khuất người đang qua đường. Thấy được thì đã không kịp phanh.'),
           ('Bóp còi, đi chậm: vẫn sai', 'Người đi bộ đang trên vạch thì phải nhường, không bấm còi để giành đường.'),
           ('Xe trước dừng, mình cũng dừng', 'Dừng trước vạch, chờ người qua khỏi phần đường của mình rồi mới đi.'),
           ('Tới vạch người đi bộ', ['Theo luật, phải quan sát, giảm tốc hoặc dừng lại.', 'Không vượt xe khi có người đang qua đường.', 'Xe trước dừng: coi chừng có người phía trước.']), 'Điều 12, Điều 14')
Z = 38
CUES = [cue(0, 2.5, 15, Z), cue(GN - .5, 2.5, -6.2, 30, trans=.8), cue(TP + 1.0, 2.5, 6, Z + 4, trans=.5), cue(T2, 2.5, 7, Z + 2), cue(T3, 2.5, 9, Z)]
ZOOMS = [ghe_xe_may('z1', GN, round(TP + .95 - GN, 2), 'r1', ['l1_p1', 'l1_p2'], 'LÀN TRỐNG, PHÓNG LÊN?', 'XE BUÝT CHE NGƯỜI ĐI BỘ', 'THẤY THÌ KHÔNG KỊP PHANH!')]
luu('XE TRƯỚC DỪNG: VƯỢT LÊN LUÔN?', 'la', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
import json
S = json.load(open('canh.json', encoding='utf8')); S['titleDur'] = 2   # tiêu đề tắt trước khi mở góc nhìn
json.dump(S, open('canh.json', 'w', encoding='utf8'), ensure_ascii=False)
# Sinh nhà cây: chup_bo_cay.py với bocay.json = [[7, -6, 11, 14]] (bỏ cây che xe, mỗi ô x0, y0, x1, y1)
