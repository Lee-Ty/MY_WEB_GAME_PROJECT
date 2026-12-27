"""Thầy Hiếu, bài riêng số 8 — Chở con nhỏ: ngồi ghế nào? Xe chính là ô tô, phố 2 làn mỗi chiều. Cả ba trường hợp cùng một cú phanh: xe trước phanh vì xe máy tạt sang, xe chính phanh kịp, không va chạm.
Khung 'khoang' (trongxe.js, app lần 151) nhìn trong xe từ trên xuống. TH1 mẹ bế bé ghế trước; TH2 bé ở hàng sau, đứng, không cài gì; TH3 bé ngồi ghế trẻ em ở hàng sau, cài dây. Không vẽ cảnh bé bị thương."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, MCOL

t20.DP = 3.5
GAP3 = 3.75
U = lambda v: v / 3.6
A = 1.75
ROADS = [road('v1', 'v', 0, -230, 190, lanes=2, solid=0, lane='dash', center='double')]
OBJS = [obj(k, x, y, r) for y in (30, -30, -90) for k, x, r in (('S', 1.75, 0), ('S', 5.25, 0), ('S', -1.75, 180), ('S', -5.25, 180))]
V = []
VX = 42


def canh(n, t0, ph, r, ten, noi_, di=0, ok=False):
    """Một trường hợp: ph là giây xe chính phanh. di: giây chạy tiếp (0 = đứng luôn). Trả về giây dừng hẳn."""
    y0 = 24 + U(VX) * (ph - t0)                          # tâm xe chính lúc phanh ở y = 24
    yt = 24 - 4.4 - 9.5                                  # xe trước lúc xe chính phanh (hở 9,5 m), nó đã phanh trước 0,8 giây
    tp = ph - .8
    yt0 = yt + U(VX) * (tp - t0) + (U(VX) * .8 - 4.5 * .64)
    nha = dict(brakeTo=round(di, 2)) if di else dict(brakeTo=0)
    V.append(veh(r, ten, 'car', CHINH, t0, [P(A, y0, VX), P(A, -225, VX)], main=True, keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(ph, 2), **nha, fx=noi_ + [fx('v' if ok else 'x', ph + 3.1, 2.8)]))
    V.append(veh(n + '_t', 'xe trước phanh gấp', 'car', '#2f5fa8', t0, [P(A, yt0, VX), P(A, -225, VX)], keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(tp, 2), brakeTo=round(di - .9, 2) if di else 0, fx=[nhan_phanh(tp, 2.0)]))
    ydung = yt0 - U(VX) * (tp - t0) - quang_phanh(VX)
    ym = ydung - 9.0                                     # xe máy tạt ngang trước đầu xe trước
    V.append(veh(n + '_m', 'xe máy tạt sang', 'moto', '#ef6c00', t0, [P(5.2, ym + 19 + U(34) * (tp - .9 - t0), 34), P(5.2, ym + 19, 34, sig='L'), P(3.4, ym + 9, 32, sig='L'), P(1.7, ym - 2, 26), P(1.5, ym - 12, 28), P(1.6, -225, 40)], keep=False, style='helmet', fx=[fx('horn', tp + .5, .5)]))
    V.extend(dong(n + '_e', t0, 'v', -1.75, 1, 40, -170, 70, 18, ('car', 'pickup', 'car'), xa=185) + dong(n + '_f', t0, 'v', -3.5, 1, 38, -170, 70, 12, lech=.06, xa=185) + dong(n + '_g', t0, 'v', -5.3, 1, 36, -170, 70, 17, ('car', 'moto'), lech=.1, xa=185))
    V.extend(dong(n + '_b', t0, 'v', 5.2, -1, 38, 60, 150, 16, ('car', 'moto', 'car'), lech=.1, xa=185) + [xe(n + '_a', 'xe đi trước', 'car', A, yt0 - 40, A, -225, 48, t0, i=5)])
    for k, (dy, tp_) in enumerate(((15, 'car'), (24, 'car'))):      # xe sau dừng cách xa
        yd = 24 - quang_phanh(VX) + dy; m = U(VX); td = ph + 2.6 + k * .8
        if di: V.append(veh(f'{n}_s{k}', 'xe phía sau', tp_, COL[k + 3], t0, [P(A, yd + m * (td - t0 - m / 8), VX), P(A, yd, VX, go=round(di + 1.2 + k, 2)), P(A, -225, VX)], keep=False))
        else: V.append(veh(f'{n}_s{k}', 'xe phía sau', tp_, COL[k + 3], t0, [P(A, yd + m * (td - t0 - m / 8), VX), P(A, yd, VX)], end='stop', keep=False))
    return ph


T1 = 0
PH1 = 3.2
canh('l1', T1, PH1, 'r1', 'TRƯỜNG HỢP 1: mẹ bế bé ngồi ghế trước', [noi(.6, 'Có mẹ bế rồi', 'say', 'tl', 1.6)])
P1 = round(PH1 + 3.0, 2)
T2 = round(P1 + GAP3, 2)
PH2 = T2 + 3.2
canh('l2', T2, PH2, 'r2', 'TRƯỜNG HỢP 2: bé ở hàng sau, không cài dây', [noi(T2 + .6, 'Con ngồi sau mà', 'say', 'tl', 1.6)])
P2 = round(PH2 + 3.0, 2)
T3 = round(P2 + GAP3, 2)
PH3 = T3 + 3.2
DI3 = PH3 + 4.2
canh('l3', T3, PH3, 'r3', 'TRƯỜNG HỢP 3: bé ngồi ghế trẻ em ở hàng sau', [noi(T3 + .6, 'Cài dây hết chưa?', 'say', 'tl', 1.6)], di=DI3, ok=True)
P3 = round(PH3 + 3.2, 2)
T4 = round(P3 + GAP3, 2)
Z = 37
CUES = [bam(0, Z, 'r1'), bam(T2, Z, 'r2'), bam(T3, Z, 'r3')]


def trong(id, t, dai, xe_, be, ph, chu, chu2, tot=False):
    z = zoom(id, round(t, 2), round(dai, 2), 0, 0, caption=chu, color='#2fd17a' if tot else '#ffd21f', px=50, py=79, size=36, target=xe_)
    z.update(nhin='khoang', be=be, ph=round(ph, 2), chu2=chu2, tieng='' if tot else 'canh'); return z


ZOOMS = [trong('z1', T1 + 1.3, PH1 + 5.6 - 1.3, 'r1', 'me', PH1, 'MẸ BẾ BÉ Ở GHẾ TRƯỚC', 'TAY MẸ KHÔNG GIỮ NỔI'), trong('z2', T2 + 1.3, PH2 + 5.6 - T2 - 1.3, 'r2', 'dung', PH2, 'BÉ NGỒI SAU, KHÔNG CÀI GÌ', 'BÉ LAO VỀ PHÍA TRƯỚC'),
         trong('z3', T3 + 1.3, PH3 + 5.8 - T3 - 1.3, 'r3', 'ghe', PH3, 'GHẾ TRẺ EM, CÀI DÂY', 'CÙNG CÚ PHANH, BÉ NGỒI YÊN', True)]
POPS = [(P1, 'Tay mẹ không giữ nổi con', 'Túi khí ghế trước cũng không làm cho trẻ nhỏ.'),
        (P2, 'Ngồi sau mới đúng một nửa', 'Không có gì giữ bé lại khi xe dừng đột ngột.'),
        (P3, 'Đúng ghế, đúng dây, ngồi sau', 'Cả nhà cài dây rồi hãy lăn bánh.')]
LUAT = ('Trẻ nhỏ ngồi ghế nào?', '• Theo luật, bé dưới 10 tuổi và dưới 1,35 mét không ngồi cùng hàng ghế người lái.\n• Phải dùng thiết bị an toàn phù hợp cho trẻ.\n• Xe một hàng ghế, xe khách có quy định riêng.', 'Luật TTATGTĐB 2024 · Điều 10')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'hong'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'r2', 'r3')


if __name__ == '__main__':
    ket('CHỞ CON NHỎ: NGỒI GHẾ NÀO?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua, offY=-1)
    print('P', P1, P2, P3, 'PH', PH1, PH2, PH3, 'DI3', DI3)
# Sinh nhà cây: bocay.json = [] (không cần bỏ cây nào)
