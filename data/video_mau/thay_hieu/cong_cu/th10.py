"""Thầy Hiếu, bài riêng số 10 — Đạp nhầm chân ga: tránh sao? Xe chính là ô tô số tự động, rẽ phải từ phố vào chỗ đỗ trước cửa hàng (xe chạy sang phải, y = 0). Trước cửa có hàng chậu hoa, không có người.
Khung 'bandap' (trongxe.js, app lần 151): chân và hai bàn đạp. TH1 xoay người, gót rời sàn, bàn chân lệch sang ga: xe chồm lên húc chậu hoa. TH2 lái hai chân, giật mình đạp cả hai: xe vẫn vọt tới, dừng sát chậu hoa.
TH3 gót giữ ở phanh, rà phanh cho xe tự bò, dừng êm, về P. Bài kỹ năng: ghi SAI CÁCH, ĐÚNG CÁCH, không gắn điều luật."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, MCOL

t20.DP = 3.5
GAP3 = 3.75
U = lambda v: v / 3.6
ROADS = [road('v1', 'v', 0, -150, 150, lanes=1, solid=0, center='dash')]
XC, XT = 19.2, 21.6                                    # hàng chậu hoa, mặt tiền cửa hàng
OBJS = [obj('driveway', 11.9, 0, 0, w=16.4, len=15, label='', arrow='none'),
        obj('building', 24.3, 0, w=5.2, len=19, color='#5f86a8', sign='CỬA HÀNG', front=-1, style='plain'),
        obj('S', 1.75, 34), obj('S', -1.75, -30, 180)]
OBJS.append(sign('I.408', '', 9.6, 9.6, 2.2))
V = []


def nen(n, t0):
    ra = [veh(f'{n}_c{k}', 'chậu hoa', 'ped', c, t0, [P(XC, y, 0), P(XC, y + .02, 1)], end='stop', v0=0, keep=False, style='chau') for k, (y, c) in enumerate(((-6.6, '#d7574b'), (-4.4, '#e8a13a'), (-2.2, '#c2479b'), (0, '#d7574b'), (2.2, '#e8a13a'), (4.4, '#c2479b'), (6.6, '#d7574b')))]
    ra += [park(f'{n}_d1', 14.6, -4.0, COL[1], 'right', start=t0, stopLamp=False, name='xe đang đỗ'), park(f'{n}_d2', 14.6, 4.0, COL[4], 'right', start=t0, stopLamp=False, name='xe đang đỗ')]
    ra += dong(n + '_x', t0, 'v', -1.8, 1, 30, -140, 60, 15, ('car', 'moto', 'moto', 'pickup'), lech=.1, xa=145) + dong(n + '_u', t0, 'v', 1.8, -1, 32, -140, -14, 15, ('moto', 'car'), lech=.1, xa=145)
    return ra


VAO = [(1.9, 5.6, 17), (2.9, 1.9, 15), (5.6, .2, 13), (8.4, 0, 11)]      # rẽ phải vào chỗ đỗ
Y0 = 13.0


def vao(id, ten, t0, cuoi, **kw):
    return veh(id, ten, 'car', CHINH, t0, [P(1.75, Y0, 22), P(1.75, 9.5, 20, sig='R')] + [P(x, y, v, sig='R') for x, y, v in VAO] + cuoi, main=True, keep=False, squeal='off', **kw)


T1 = 0
G1 = 4.2                                               # xe chồm lên (tới x khoảng 10,5)
V += nen('l1', T1)
V.append(vao('r1', 'TRƯỜNG HỢP 1: gót chân rời chỗ, đạp nhầm ga', T1, [P(11.5, 0, 16), P(14.5, 0, 27), P(30, 0, 30)], fx=[noi(1.2, 'Ngoái lại xem đã', 'say', 'tl', 1.7), fx('x', G1 + 2.6, 2.8)]))
P1 = round(G1 + 3.2, 2)
T2 = round(P1 + GAP3, 2)
G2 = T2 + 4.2
V += nen('l2', T2)
V.append(vao('r2', 'TRƯỜNG HỢP 2: lái bằng hai chân, đạp cả hai', T2, [P(11.5, 0, 14), P(13.8, 0, 19), P(30, 0, 19)], brakeAt=round(G2 + 1.3, 2), brakeTo=0, fx=[noi(T2 + 1.2, 'Hai chân cho lẹ', 'think', 'tl', 1.7), noi(G2 + .1, 'Giật cả mình!', 'angry', 'tl', 1.6), fx('x', G2 + 2.7, 2.8)]))
V.append(veh('l2_ho', 'xe máy ngoài đường bóp còi', 'moto', '#ef6c00', T2, [P(2.4, 14 + U(30) * (G2 - .6 - T2), 30), P(2.4, -140, 30)], keep=False, style='helmet', fx=[fx('horn', G2 - .7, .9)]))
P2 = round(G2 + 3.4, 2)
T3 = round(P2 + GAP3, 2)
D3 = T3 + 7.4
V += nen('l3', T3)
V.append(vao('r3', 'TRƯỜNG HỢP 3: gót giữ ở phanh, rà phanh cho xe bò', T3, [P(11.5, 0, 8), P(14.9, 0, 6)], end='stop', fx=[noi(T3 + 1.2, 'Gót chân giữ yên', 'say', 'tl', 1.8), noi(D3 + .3, 'Về P, kéo phanh tay', 'say', 'tl', 2.0), fx('v', D3 + 1.0, 2.8)]))
P3 = round(D3 + 1.6, 2)
T4 = round(P3 + GAP3, 2)
Z = 39
CUES = [cue(t, 12.8, 5.5, Z) for t in (0, T2, T3)]


def dap(id, t, dai, xe_, moc, chu, chu2='', t2=None, tot=False):
    z = zoom(id, round(t, 2), round(dai, 2), 0, 0, caption=chu, color='#2fd17a' if tot else '#ffd21f', px=50, py=79, size=36, target=xe_)
    z.update(nhin='bandap', moc=[[round(a, 2), b, c] for a, b, c in moc], chu2=chu2, tot=tot, tieng='' if tot else 'canh', line=True)
    if t2: z['t2'] = round(t2, 2)
    return z


ZOOMS = [dap('z1', T1 + 1.2, P1 + 2.6 - 1.2, 'r1', [[0, 'phanh', .5], [G1 - 1.2, 'nhac', 0], [G1 - .3, 'lech', .5], [G1 + .5, 'lech', 1]], 'XOAY NGƯỜI NHÌN SAU', 'TƯỞNG PHANH, ĐANG ĐẠP GA', G1 - .2),
         dap('z2', T2 + 1.2, P2 + 2.6 - T2 - 1.2, 'r2', [[0, 'hai', .15], [G2 - .1, 'hai', 1]], 'MỖI CHÂN MỘT BÀN ĐẠP', 'GIẬT MÌNH: ĐẠP CẢ HAI', G2),
         dap('z3', T3 + 1.2, P3 + 2.6 - T3 - 1.2, 'r3', [[0, 'ga', .35], [T3 + 3.0, 'phanh', .25], [D3 - .8, 'phanh', .8]], 'GÓT Ở PHANH, MŨI XOAY SANG GA', 'NHẢ GA LÀ VỀ PHANH NGAY', T3 + 3.1, True)]
POPS = [(P1, 'Gót rời sàn là mất phương hướng', 'Càng hoảng càng đạp mạnh, mà đang đạp ga.'),
        (P2, 'Hai chân, hoảng là đạp cả hai', 'Xe số tự động chỉ dùng chân phải.'),
        (P3, 'Gót ở phanh, mũi xoay sang ga', 'Không đạp ga thì chân phải chờ sẵn trên phanh.')]
LUAT = ('Vào chỗ đỗ: đặt chân thế nào?', '• Gót chân đặt thẳng bàn phanh, không nhấc khỏi sàn.\n• Rà phanh cho xe tự bò vào, không cần ga.\n• Dừng xong về P, kéo phanh tay, rồi mới quay người.', 'Kỹ năng lái xe số tự động')


def sua(S):
    for p, k in zip(S['popups'], ('✗ TRƯỜNG HỢP 1 · SAI CÁCH', '✗ TRƯỜNG HỢP 2 · SAI CÁCH', '✓ TRƯỜNG HỢP 3 · ĐÚNG CÁCH')): p['kicker'] = k
    S['popups'][-1].update(dur=5.6, law='', kicker='LUẬT NÓI GÌ?')
    S['tuaDe']['mau'] = 'dem'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'r2', 'r3')


if __name__ == '__main__':
    ket('ĐẠP NHẦM CHÂN GA: TRÁNH SAO?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .42; save(S, 'canh.json')
    print('P', P1, P2, P3, 'G', G1, G2, 'D3', D3)
# Sinh nhà cây: bocay.json = [[4,-10,22,12]]
