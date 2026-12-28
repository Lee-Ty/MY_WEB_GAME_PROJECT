"""Video 72 — Chập tối: cần bật đèn chưa? XE CHÍNH LÀ XE MÁY, chiều đi lên, đường 1 làn mỗi chiều, trời chập tối. Hẻm bên phải (tim y = -8).
TH1 không bật đèn: ô tô từ hẻm ra không thấy, đụng nhau. TH2 thấy đèn đường sáng nên không bật: ô tô ngược chiều rẽ trái vào hẻm, cắt mặt, xe chính phanh gấp, ngã (không chạm).
TH3 bật đèn: ô tô ở hẻm thấy từ xa, đứng chờ. Luật: từ 18 giờ tới 6 giờ hôm sau phải bật đèn."""
from chung_xe_may import *
from v54 import toi_dung, U, NHUA

ROADS = [road('v1', 'v', 0, -190, 190, lanes=1, solid=0, center='dash')]
YH = -8.0
OBJS = [obj('ramp', 19.9, YH, 90, w=5.4, len=32, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='side', vergeW=1.1, vergeSide='both', gore=0, island=False),
        obj('ramp', 3.55, YH, 0, w=1, len=5.4, **NHUA), obj('S', 1.75, 32), obj('S', -1.75, -36, 180), obj('S', 1.75, -40)]
V = []
XP = 2.3
VX = 34


def nen(n, t0, trong=()):
    """Xe ngược chiều đều bật đèn; vài người đi bộ."""
    ra = dong(n + '_e', t0, 'v', -1.85, 1, 34, -175, 60, 17, ('car', 'moto', 'moto', 'car'), lech=.1, xa=185, bo_qua=trong)
    return ra + [bo(f'{n}_h{k}', [(x, y, v), (x, y + d, v)], t0, 'adult', c) for k, (x, y, d, v, c) in enumerate(((-5.4, -36, 60, 4, '#6a1b9a'), (5.3, 36, -30, 4, '#ef6c00')))]


# ---------- TH1: không bật đèn, ô tô từ hẻm ra ----------
T1 = 0
CH = 4.7
V += nen('l1', T1, [(-75, -14)])
V.append(veh('r1', 'TRƯỜNG HỢP 1: chập tối không bật đèn', 'moto', CHINH, T1, [P(XP, YH + 1.6 + U(VX) * CH, VX), P(XP, -185, VX)], main=True, keep=False, style='helmet', lights='off', fall=NGA(-1.2, -1.4), fx=[noi(.7, 1.8, 'Còn thấy đường mà', 'think', 'tl'), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l1_o', 'ô tô từ hẻm ra, không thấy xe máy', 'car', '#c9a227', T1, [P(7.4, YH, 0, go=CH - 1.75), P(5.6, YH, 9, sig='L'), P(3.6, YH - .1, 12, sig='L'), P(.4, YH + .9, 14, sig='L'), P(-1.7, YH + 5, 18), P(-1.8, 185, 30)], v0=0, keep=False, fx=[noi(CH - 1.9, 1.4, 'Trống rồi', 'think', 'br'), noi(CH + 1.0, 1.8, 'Có thấy xe nào đâu!', 'angry', 'br')]))
V += [toi_dung('l1_s1', 'car', 1.8, YH + 15, CH + 2.6, 32, T1), xe('l1_a', 'moto', 2.4, 4, 2.4, -185, 36, T1)]
P1 = round(CH + 2.5, 2)
# ---------- TH2: ỷ có đèn đường ----------
T2 = round(P1 + 3.9, 2)
RE = T2 + 3.7                                          # ô tô bắt đầu rẽ trái cắt mặt
PH = RE + .35
YS = YH + 5.6                                          # xe chính đứng lại
V += nen('l2', T2, [(-175, 4)])
V.append(veh('r2', 'TRƯỜNG HỢP 2: ỷ có đèn đường, không bật đèn xe', 'moto', CHINH, T2, [P(XP, YS + quang_phanh(VX) + U(VX) * (PH - T2), VX), P(XP, -185, VX)], main=True, keep=False, style='helmet', lights='off', **phanh(PH), fall=NGA(.5, -.9, 'time', PH + .8),
             fx=[noi(T2 + .8, 1.8, 'Có đèn đường rồi', 'think', 'tl'), fx('x', PH + 2.3, 2.8)]))
V.append(veh('l2_o', 'ô tô ngược chiều rẽ trái vào hẻm', 'car', '#2f5fa8', T2, [P(-1.7, YH - 6 - U(26) * (RE - T2), 26, sig='L'), P(-1.7, YH - 6, 24, sig='L'), P(-.9, YH - 2.6, 17, sig='L'), P(1.4, YH - .4, 15, sig='L'), P(4.6, YH, 14, sig='L'), P(12, YH, 12), P(33, YH, 12)], keep=False, brakeAt=round(RE + 2.0, 2), brakeTo=0, squeal='off', fx=[noi(PH + 1.4, 1.9, 'Xe ở đâu ra vậy?', 'angry', 'tr')]))
V += [toi_dung('l2_s1', 'car', 1.8, YS + 10, PH + 2.6, 30, T2), veh('l2_n', 'xe ngược chiều dừng theo', 'car', '#7d8590', T2, [P(-1.75, YH - 8 - U(30) * (PH + 2.4 - T2 - U(30) / 8), 30), P(-1.75, YH - 8, 30)], end='stop', keep=False)]
P2 = round(PH + 2.7, 2)
# ---------- TH3: bật đèn ----------
T3 = round(P2 + 3.9, 2)
V3 = 32
QUA = T3 + 4.9
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: 18 giờ là bật đèn', 'moto', CHINH, T3, [P(XP, YH + U(V3) * (QUA - T3), V3), P(XP, -185, V3)], main=True, keep=False, style='helmet', lights='on', fx=[noi(T3 + .7, 1.8, '18 giờ rồi, bật đèn', 'say', 'tl'), fx('v', QUA + .6, 2.8)]))
V.append(veh('l3_o', 'ô tô ở hẻm thấy đèn, đứng chờ', 'car', '#c9a227', T3, [P(7.4, YH, 0, sig='R'), P(7.35, YH, 2, sig='R')], v0=0, end='stop', keep=False, fx=[noi(QUA - 2.0, 1.9, 'Có đèn xe tới, chờ đã', 'say', 'br')]))
V += [xe('l3_a', 'car', 1.75, 10, 1.75, -185, 36, T3)]
P3 = round(QUA + 1.2, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Họ không thấy bạn', 'Chập tối, xe máy không đèn chìm vào mặt đường.'),
           ('Đèn đường không thay đèn xe', 'Xe rẽ trái tìm đèn của bạn để biết có người tới.'),
           ('Có đèn là thấy từ xa', 'Bật đèn trước hết là để người khác thấy mình.'),
           ('Mấy giờ phải bật đèn xe?', ['Theo luật, từ 18 giờ tới 6 giờ sáng hôm sau.', 'Trời mưa, sương mù, khói bụi cũng phải bật.', 'Trong phố có đèn đường thì dùng đèn chiếu gần.']), 'Điều 20')
Z = 42
CUES = [cue(0, 1.5, 22, Z), cue(1.2, 1.5, -5, Z, 3.0), cue(T2, 1.2, 14, Z), cue(T2 + 1.4, 1.2, -6, Z, 2.4), cue(T3, 1.5, 22, Z), cue(T3 + 1.2, 1.5, -7, Z, 3.2), bam(QUA + .7, Z, 'r3', 1.6)]
ZOOMS = [khung_nguy('z1', 1.0, 1.7, 'r1', 'KHÔNG BẬT ĐÈN', mag=2.4, px=77, py=30), khung_nguy('z2', RE - 1.3, 1.7, 'l2_o', 'XE NGƯỢC CHIỀU RẼ TRÁI', mag=1.5, px=77, py=80),
         zoom('z3', T3 + 1.2, 2.0, 0, 0, mag=2.2, caption='ĐÃ BẬT ĐÈN CHIẾU GẦN', color='#2fd17a', px=77, py=30, size=36, target='r3')]
if __name__ == '__main__':
    luu('CHẬP TỐI: CẦN BẬT ĐÈN CHƯA?', 'dem', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z, env=dict(time='dusk', rain='none', slow=False, lights=True, lamps=True))
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH, 'PH', PH, 'QUA', QUA)
# Sinh nhà cây: bocay.json = [[3,-26,12,28]]
