"""Thầy Hiếu, bài riêng số 7 — Ban đêm: khi nào bật pha? Xe chính là ô tô đi lên, đường 1 làn mỗi chiều.
TH1 (phố có đèn đường, y khoảng -10) để pha: xe máy ngược chiều chói mắt, lệch sang phía người đi bộ, phanh kịp.
TH2 (đoạn tối, y khoảng -400) bị pha vào mặt thì bật pha trả lại: hai xe cùng chói, cùng lấn tim đường, suýt đối đầu.
TH3 (đoạn tối) vắng thì bật pha, thấy xe ngược chiều thì hạ từ xa, tránh nhau êm, qua rồi bật pha lại.
Sau khi sinh nhà cây phải chạy: python th7.py loc canh.json   (bỏ nhà và đèn đường ở đoạn tối, thêm ruộng)."""
import sys
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, MCOL

t20.DP = 3.5
GAP3 = 3.75
U = lambda v: v / 3.6
A = 1.75
ROADS = [road('v1', 'v', 0, -620, 150, lanes=1, solid=0, center='dash')]
OBJS = [obj('S', A, 22), obj('S', -A, -40, 180)]
OBJS += [obj('field', s * 27, y, 0, w=40, len=90, rows=1) for s in (-1, 1) for y in (-215, -305, -395, -485, -575)]
V = []
PHA = lambda t, dai, sang='mid': fx('flash', t, dai, mode='on', bright=sang)
# ---------- TH1: để pha trong phố ----------
T1 = 0
GAP_ = 3.6                                             # lúc hai xe ngang nhau
V.append(veh('r1', 'TRƯỜNG HỢP 1: để đèn pha trong phố', 'car', CHINH, T1, [P(A, 26, 38), P(A, -600, 38)], main=True, keep=False, brakeAt=GAP_ + .5, brakeTo=0, squeal='off',
             fx=[PHA(0, 12, 'mid'), noi(.8, 'Bật pha cho sáng', 'think', 'tl', 1.7), fx('x', GAP_ + 1.4, 2.8)]))
ym = 26 - U(38) * GAP_                                  # chỗ hai xe gặp nhau
V.append(veh('l1_m', 'xe máy ngược chiều bị chói', 'moto', '#ef6c00', T1, [P(-1.8, ym - U(32) * GAP_, 32), P(-1.8, ym - 11.5, 32), P(-2.9, ym - 4.5, 29), P(-3.1, ym + 1, 26), P(-3.1, 145, 26)], keep=False, style='helmet', **phanh(GAP_ - .75),
             fx=[noi(GAP_ - 1.5, 'Chói quá!', 'angry', 'tl', 1.8), fx('horn', GAP_ + .1, .6)]))
V += [bo('l1_p', [(-3.3, ym - 1.4, 3.2), (-3.4, ym + 26, 3.2)], T1, 'nonla', '#7d5a3c')]
V += [xe('l1_a', 'xe đi trước', 'car', A, 26 - 34, A, -600, 40, T1, i=1), xe('l1_b', 'xe máy đi trước', 'moto', 2.6, 26 - 24, 2.6, -600, 40, T1, i=2)]
V += [xe(f'l1_o{i}', 'xe ngược chiều', tp, x, y, x, 145, 32, T1, i=i + 3) for i, (tp, x, y) in enumerate((('car', -A, 12), ('moto', -2.4, 30), ('car', -A, 40)))]
V += [xe('l1_z', 'xe ngược chiều phía sau', 'car', -A, ym - U(30) * GAP_ - 34, -A, ym - 13, 30, T1, i=5, end='stop')]
V += [bo(f'l1_h{i}', [(x, y, 3.8), (x, y + d, 3.8)], T1, 'adult', c) for i, (x, y, d, c) in enumerate(((5.4, 10, -40, '#3d7e8c'), (-5.6, 4, 40, '#8c4a6b')))]
P1 = round(GAP_ + 2.2, 2)
# ---------- TH2: pha trả lại ----------
T2 = round(P1 + GAP3, 2)
Y2 = -330.0                                            # chỗ hai xe gặp nhau
G2 = T2 + 4.0
X2 = lambda s, ph: [P(s * A, Y2 + s * U(60) * 4.0, 60), P(s * A, Y2 + s * U(60) * 1.45, 60), P(s * 1.12, Y2 + s * 9, 60), P(s * 1.12, Y2 + s * 3.5, 58), P(s * 2.35, Y2 - s * 11, 50), P(s * A, Y2 - s * 26, 42), P(s * A, Y2 - s * 270, 40)]
V.append(veh('r2', 'TRƯỜNG HỢP 2: bị pha thì pha trả lại', 'car', CHINH, T2, X2(1, 0), main=True, keep=False,
             fx=[noi(T2 + .9, 'Pha à? Pha lại nè!', 'angry', 'tl', 1.7), PHA(T2 + 1.5, 4.2, 'high'), fx('horn', G2 - .5, .8), fx('x', G2 + 1.1, 2.8)]))
V.append(veh('l2_o', 'xe ngược chiều để pha', 'car', '#c9a227', T2, X2(-1, 0), keep=False, fx=[PHA(T2, 12, 'high'), noi(G2 + .6, 'Hú hồn!', 'angry', 'bl', 1.6)]))
P2 = round(G2 + 1.9, 2)
# ---------- TH3: vắng thì pha, có xe thì hạ ----------
T3 = round(P2 + GAP3, 2)
Y3 = -430.0
G3 = T3 + 5.4
HA = T3 + 2.5                                          # hạ đèn khi còn cách nhau chừng 80 m
V.append(veh('r3', 'TRƯỜNG HỢP 3: đường tối thì pha, có xe thì hạ', 'car', CHINH, T3, [P(A, Y3 + U(50) * (G3 - T3), 50), P(A, -615, 50)], main=True, keep=False,
             fx=[PHA(T3, round(HA - T3, 2), 'high'), noi(T3 + .8, 'Đường tối, vắng: bật pha', 'say', 'tl', 1.6), noi(HA + .1, 'Có xe: hạ đèn', 'say', 'tl', 2.0), fx('v', G3 + .5, 2.8), PHA(G3 + .9, 14, 'high')]))
V.append(veh('l3_o', 'xe ngược chiều cũng hạ đèn', 'car', '#c9a227', T3, [P(-A, Y3 - U(50) * (G3 - T3), 50), P(-A, 145, 50)], keep=False, fx=[PHA(T3, round(HA + .5 - T3, 2), 'high'), noi(G3 - 1.1, 'Cảm ơn nhé!', 'say', 'tl', 1.7)]))
P3 = round(G3 + 1.4, 2)
T4 = round(P3 + GAP3, 2)
CUES = [cue(0, 0, -7, 36), cue(GAP_ + .3, 0, ym - 6, 38, 1.4), cue(T2, 0, Y2 + 4, 17), cue(T2 + 2.2, 0, Y2, 30, 1.9), bam(G2 + .5, 30, 'r2', 1.3), cue(T3, 0, Y3 + 8, 16), cue(G3 - 2.0, 0, Y3 - 6, 27, 2.4), bam(G3 + 1.0, 30, 'r3', 1.4)]
ZOOMS = [khung_nguy('z1', GAP_ - .9, 1.7, 'l1_p', 'NGƯỜI ĐI BỘ', mag=1.7, px=77, py=74),
         khung_nguy('z2', G2 - 1.2, 1.4, 'l2_o', 'CẢ HAI CÙNG CHÓI', mag=1.3, px=77, py=78),
         zoom('z3', HA - .1, 1.9, 0, 0, mag=2.4, caption='HẠ ĐÈN TỪ XA', color='#2fd17a', px=77, py=78, size=36, target='r3')]
POPS = [(P1, 'Phố đã sáng, pha làm người chói', 'Bị chói rồi, mắt cần vài giây mới nhìn lại được.'),
        (P2, 'Pha trả lại là hai xe cùng mù', 'Cùng chạy 60 km/h, mỗi giây gần nhau 33 mét.'),
        (P3, 'Vắng thì pha, có người thì hạ', 'Bị chói thì giảm tốc, nhìn mép đường bên phải.')]
LUAT = ('Ban đêm dùng đèn nào?', '• Theo luật, khu dân cư có đèn đường: chiếu gần.\n• Gặp xe ngược chiều, người qua đường: hạ đèn.\n• Rẽ ở nơi giao nhau cũng phải hạ đèn.', 'Luật TTATGTĐB 2024 · Điều 20')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark': p['dur'] = 5.6
    S['tuaDe']['mau'] = 'la'
    for v in S['vehicles']: v['showSpeed'] = v['id'] in ('r1', 'r2', 'r3')


def loc(f):
    """Đoạn y < -140 là đường tối ngoài phố: bỏ nhà, đèn đường, vỉa hè tự sinh."""
    S = json.load(open(f, encoding='utf8')); n = len(S['objs'])
    S['objs'] = [o for o in S['objs'] if not (o.get('gen') and o['y'] < -140 and (o['k'] != 'tree' or int(abs(o['y'])) % 3))]
    save(S, f); print('lọc', n, '->', len(S['objs']))


if __name__ == '__main__':
    if len(sys.argv) > 1: loc(sys.argv[2]); sys.exit()
    ket('BAN ĐÊM: KHI NÀO BẬT PHA?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua, env=dict(time='night', rain='none', slow=False, lights=True, lamps=True))
    print('P', P1, P2, P3, 'G2', G2, 'G3', G3)
# Sinh nhà cây: bocay.json = [[-7,-30,-4,20]], rồi python th7.py loc canh.json
