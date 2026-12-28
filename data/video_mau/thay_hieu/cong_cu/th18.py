"""Thầy Hiếu, bài riêng số 18 — Bấm còi: khi nào thì được? Xe chính là ô tô, phố 1 làn mỗi chiều, vạch đi bộ ở y = -30.
TH1 bấm còi liên tục sau lưng xe máy: người lái giật mình, loạng choạng, ngã (ô tô phanh kịp, không chạm). TH2 bấm còi thay cho phanh khi có người qua đường: hai người khựng lại giữa đường, xe phanh cháy đường, dừng sát.
TH3 nhả ga từ xa, dừng nhường người đi bộ, sau đó bấm một tiếng ngắn báo xe máy phía trước rồi mới vượt."""
from thc import *

ROADS = [road('v1', 'v', 0, -230, 190, lanes=1, solid=0, center='dash')]
A = 1.75
YC = -30.0
OBJS = [obj('crosswalk', 0, YC, 90, w=3.6, len=7.2), sign('W.224', '', 5.6, YC + 8, 2.6), sign('W.224', '', -5.6, YC - 8, 2.6), obj('S', A, 42), obj('S', -A, -60, 180), obj('S', A, -62)]
V = []


def nguoc1(n, t0, bo_=(), v=32):
    ra = dong(n + '_e', t0, 'v', -1.85, 1, v, -215, 60, 16, ('car', 'moto', 'moto', 'car'), lech=.1, xa=185, bo_qua=bo_)
    return ra + [bo(f'{n}_h{k}', [(x, y, q), (x, y + d, q)], t0, 'adult', c) for k, (x, y, d, q, c) in enumerate(((-5.4, 10, -30, 4, '#6a1b9a'), (5.4, 34, -40, 4, '#ef6c00')))]


# ---------- TH1: còi liên tục ----------
T1 = 0
VM = 24
NG = 4.6                                               # xe máy ngã
Y1 = 22.0
y1 = lambda t: Y1 - U(VM) * t
V += nguoc1('l1', T1)
V.append(veh('l1_m', 'xe máy phía trước giật mình', 'moto', '#ef6c00', T1, [P(2.2, Y1, VM), P(2.2, y1(2.2), VM), P(1.6, y1(3.0), VM), P(2.8, y1(3.8), VM), P(1.9, y1(NG), VM - 4), P(2.0, -220, VM - 4)], keep=False, style='helmet', brakeAt=NG, brakeTo=0, squeal='off', fall=NGA(.9, -.8, 'time', NG + .05), fx=[noi(2.3, 'Gì vậy, gì vậy!', 'angry', 'tr', 1.6)]))
V.append(veh('r1', 'TRƯỜNG HỢP 1: bấm còi liên tục sau lưng xe máy', 'car', CHINH, T1, [P(A, Y1 + 8.6, VM + 1), P(A, y1(NG) + 7.6, VM + 1), P(A, -220, VM)], main=True, keep=False, brakeAt=round(NG + .15, 2), brakeTo=0, skid='on', skidFrom=0, skidTo=0, fx=[noi(.7, 'Tránh ra coi!', 'angry', 'tl', 1.5)] + [fx('horn', 1.2 + .85 * i, .7) for i in range(4)] + [fx('x', NG + 1.7, 2.8)]))
V.append(toi('l1_s', 'car', A, y1(NG) + 19, NG + 2.6, 26, T1, 4))
P1 = round(NG + 2.6, 2)
# ---------- TH2: còi thay phanh ----------
T2 = round(P1 + GAP3, 2)
PH = T2 + 4.0
V2 = 44
YS = YC + 1.8 + 2.2 + 1.7                              # đứng sát người đi bộ
V += nguoc1('l2', T2, [(-215, YC + 4)])
V.append(veh('r2', 'TRƯỜNG HỢP 2: bấm còi thay cho phanh', 'car', CHINH, T2, [P(A, YS + quang_phanh(V2) + U(V2) * (PH - T2), V2), P(A, -220, V2)], main=True, keep=False, **phanh(PH), fx=[noi(T2 + .8, 'Bấm còi là họ tránh', 'think', 'tl', 1.8), fx('horn', T2 + 2.3, 1.6), fx('horn', PH + .1, 1.0), fx('x', PH + 2.4, 2.8)]))
V += [bo('l2_p1', [(5.2, YC, 5), (1.9, YC, 5), (1.8, YC, 1)], T2 + 1.3, 'nonla', '#7d5a3c', end='stop', fx=[noi(PH + .8, 'Trời ơi!', 'angry', 'tr', 1.7)]), bo('l2_p2', [(6.1, YC + .7, 5), (2.8, YC + .7, 5), (2.7, YC + .7, 1)], T2 + 1.3, 'adult', '#8c4a6b', end='stop')]
V += [toi('l2_s', 'car', A, YS + 13, PH + 3.0, 32, T2, 5), veh('l2_o', 'xe ngược chiều dừng nhường', 'car', '#c9a227', T2, [P(-A, YC - 5.4 - U(30) * (PH - T2 - U(30) / 8), 30), P(-A, YC - 5.4, 30)], end='stop', keep=False)]
P2 = round(PH + 2.8, 2)
# ---------- TH3: phanh trước, còi sau ----------
T3 = round(P2 + GAP3, 2)
D3 = T3 + 3.6                                          # đứng nhường
DI = T3 + 6.6
YD = YC + 7.6
V += nguoc1('l3', T3, [(-215, YC + 4)])
V.append(veh('l3_o', 'xe ngược chiều dừng nhường', 'car', '#c9a227', T3, [P(-A, YC - 5.4 - U(30) * (3.0 - U(30) / 8), 30), P(-A, YC - 5.4, 26, go=round(DI + 1.7, 2)), P(-A, 0, 24), P(-A, 185, 32)], keep=False))
V += [bo('l3_p1', [(5.2, YC, 5), (-5.4, YC, 5)], T3 + 1.3, 'nonla', '#7d5a3c'), bo('l3_p2', [(6.0, YC + .7, 5), (-5.6, YC + .7, 5)], T3 + 1.3, 'adult', '#8c4a6b')]
m = U(34)
V.append(veh('r3', 'TRƯỜNG HỢP 3: giảm tốc trước, còi một tiếng ngắn', 'car', CHINH, T3, [P(A, YD + m * (3.6 - m / 8), 34), P(A, YD, 30, go=round(DI, 2)), P(A, YD - 11, 20), P(1.2, YC - 15, 20, sig='L'), P(.7, YC - 21, 22, sig='L'), P(.7, YC - 32, 26, sig='R'), P(A, YC - 44, 30), P(A, -220, 32)], main=True, keep=False,
             fx=[noi(T3 + .8, 'Có người: nhả ga trước', 'say', 'tl', 1.9), fx('horn', DI + 2.3, .35), noi(DI + 2.4, 'Một tiếng ngắn thôi', 'say', 'tl', 1.7), fx('v', DI + 3.4, 2.8)]))
V.append(veh('l3_m', 'xe máy dừng sát lề, nghe còi thì đứng yên chờ', 'moto', '#ef6c00', T3, [P(3.1, YC - 26, 0), P(3.1, YC - 26.05, 1)], v0=0, end='stop', keep=False, style='helmet', fx=[noi(DI + 3.7, 'Qua đi bạn', 'say', 'tr', 1.5)]))
V[-1]['pts'][0]['sig'] = 'L'; V[-1]['pts'][1]['sig'] = 'L'
P3 = round(DI + 3.9, 2)
T4 = round(P3 + GAP3, 2)
Z = 40
CUES = [bam(0, Z, 'r1'), cue(T2, 0, 16, Z), cue(T2 + .6, 0, YC + 5, Z, 3.4), cue(T3, 0, YD + 14, Z), cue(T3 + 1.0, 0, YC + 4, Z, 2.8), bam(DI + .3, Z, 'r3', 1.8)]
ZOOMS = [khung_nguy('z1', 1.6, 2.0, 'l1_m', 'GIẬT MÌNH, LOẠNG CHOẠNG', mag=2.0, px=77, py=80), khung_nguy('z2', PH - 1.9, 1.8, 'l2_p1', 'NGƯỜI ĐI BỘ KHỰNG LẠI', mag=2.0, px=77, py=80)]
POPS = [(P1, 'Còi liên tục làm người ta ngã', 'Xe máy giật mình là tay lái chao ngay.'), (P2, 'Còi không thay được phanh', 'Nghe còi, người đi bộ thường đứng khựng lại.'), (P3, 'Chân phanh trước, còi sau', 'Một tiếng ngắn, từ xa, đủ để báo có xe.')]
LUAT = ('Bấm còi thế nào cho đúng?', '• Theo luật, còi để báo nguy hiểm, báo sắp vượt.\n• Không bấm còi liên tục để giục người khác.\n• 22 giờ tới 5 giờ: không bấm còi trong khu dân cư.', 'Luật TTATGTĐB 2024')
if __name__ == '__main__':
    ket('BẤM CÒI: KHI NÀO THÌ ĐƯỢC?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'canh.json', sua=sua_('hoe')); xong(.4)
    print('P', P1, P2, P3, 'NG', NG, 'PH', PH, 'DI', DI)
# Sinh nhà cây: bocay.json = [[3.8,-60,8,30],[-8,-44,-4,-16]]
