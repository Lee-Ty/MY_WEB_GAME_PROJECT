"""Video 64 — Làn ô tô trống: xe máy đi nhờ? XE CHÍNH LÀ XE MÁY, chiều đi lên, mỗi chiều một làn ô tô (trong) và một làn xe máy (ngoài), giữa hai làn là vạch trắng LIỀN.
Làn xe máy đông, nhích chậm; làn ô tô trống. TH1 lấn sang làn ô tô: ô tô phía sau tới nhanh, phanh gấp sát đuôi. TH2 chạy ngay trên vạch giữa hai làn: ô tô đi ngang quệt tay lái.
TH3 giữ làn, đi chậm cùng dòng xe, qua chỗ đông thì đường lại thoáng."""
from chung_xe_may import *
from v54 import toi_dung, U

ROADS = [road('v1', 'v', 0, -190, 190, lanes=2, solid=0, lane='solid', center='double')]
A = 1.75
OBJS = []
for y in (26, -22, -70): OBJS += [obj('roadtext', A, y, 0, w=3, len=3, text='Ô TÔ', size=.95), obj('roadtext', 5.25, y, 0, w=3, len=3, text='XE\nMÁY', size=.85)]
for y in (-14, -62): OBJS += [obj('roadtext', -A, y, 180, w=3, len=3, text='Ô TÔ', size=.95), obj('roadtext', -5.25, y, 180, w=3, len=3, text='XE\nMÁY', size=.85)]
V = []
VK = 14                                                # làn xe máy nhích chậm


def nen(n, t0, bo_k=(), truoc=-150):
    """bo_k: các ô (cột, hàng) để trống cho xe chính."""
    ra = dong(n + '_e', t0, 'v', -A, 1, 42, -180, 70, 22, ('car', 'pickup', 'car'), xa=185) + dong(n + '_f', t0, 'v', -4.4, 1, 30, -170, 70, 8, lech=.08, xa=185) + dong(n + '_g', t0, 'v', -5.7, 1, 28, -170, 70, 9, lech=.1, xa=185) + dong(n + '_h', t0, 'v', -6.7, 1, 27, -170, 70, 12, lech=.05, xa=185)
    for c, x in enumerate((4.25, 5.3, 6.35)):
        for h in range(26):
            y = 46 - h * 3.3 - c * 1.1
            if (c, h) in bo_k: continue
            ra.append(xe(f'{n}_k{c}_{h}', 'moto', x + j(.06), y + j(.2), x, -185, VK, t0, ten='xe máy đi chậm trong làn'))
    return ra


# ---------- TH1: lấn sang làn ô tô ----------
T1 = 0
RA = 1.7
PH = 4.3
Y1 = 46 - 5 * 3.3
V += nen('l1', T1, [(0, 5), (0, 6)])
V.append(veh('r1', 'TRƯỜNG HỢP 1: lấn sang làn ô tô cho nhanh', 'moto', CHINH, T1, [P(4.25, Y1, VK), P(4.25, Y1 - U(VK) * RA, VK, sig='L'), P(2.6, Y1 - U(VK) * RA - 6, 26, sig='L'), P(1.9, Y1 - U(VK) * RA - 12, 34), P(1.8, -185, 36)], main=True, keep=False, style='helmet',
             fx=[noi(.5, 1.4, 'Bên kia trống trơn', 'think', 'tl'), fx('x', PH + 2.0, 2.8)]))
V.append(veh('l1_o', 'ô tô phía sau phanh gấp', 'car', '#2f5fa8', T1, [P(A, 12.2 + U(60) * PH, 60), P(A, -185, 60)], keep=False, **phanh(PH), fx=[fx('horn', PH + .15, 1.0), noi(PH + 1.1, 1.8, 'Đây là làn ô tô!', 'angry', 'bl')]))
V.append(xe('l1_a', 'car', A, -30, A, -185, 50, T1))
V.append(toi_dung('l1_s', 'car', A, 9.5, PH + 4.2, 48, T1))
P1 = round(PH + 2.4, 2)
# ---------- TH2: chạy trên vạch ----------
T2 = round(P1 + 3.9, 2)
CH = T2 + 4.3
Y2 = 46 - 5 * 3.3
V += nen('l2', T2, [(0, k) for k in range(3, 15)] + [(1, k) for k in range(0, 15)])
V.append(veh('r2', 'TRƯỜNG HỢP 2: chạy ngay trên vạch giữa hai làn', 'moto', CHINH, T2, [P(4.0, Y2, 20), P(3.6, Y2 - 8, 26), P(3.45, Y2 - 18, 28), P(3.2, -2, 28), P(3.0, -8, 28), P(3.0, -185, 28)], main=True, keep=False, style='helmet', fall=NGA(1.3, -1.8),
             fx=[noi(T2 + .8, 1.8, 'Đi trên vạch thôi mà', 'think', 'tl'), fx('x', CH + 1.6, 2.8)]))
V.append(veh('l2_o', 'ô tô đi ngang, quệt tay lái xe máy', 'car', '#c9a227', T2, [P(A, -2.0 + U(48) * 4.3, 48), P(A, 8, 48), P(A + .15, -185, 48)], keep=False, **phanh(CH + .02), fx=[fx('horn', CH - .4, .9), noi(CH + .9, 1.8, 'Sao đi vào đây?!', 'angry', 'tl')]))
V.append(toi_dung('l2_s', 'car', A, 8, CH + 3, 42, T2))
# ---------- TH3: giữ làn ----------
P2 = round(CH + 2.6, 2)
T3 = round(P2 + 3.9, 2)
Y3 = 46 - 9 * 3.3 - 1.1
V += nen('l3', T3, [(1, 9)])
for v in V:                                            # qua chỗ đông: từ y = -14 dòng xe máy chạy nhanh dần
    if v['id'].startswith('l3_k'): v['pts'] = [v['pts'][0]] + ([P(v['pts'][1]['x'], -14, VK)] if v['pts'][0]['y'] > -12 else []) + [P(v['pts'][1]['x'], min(-24, v['pts'][0]['y'] - 6), 22), P(v['pts'][1]['x'], -185, 30)]
V.append(veh('r3', 'TRƯỜNG HỢP 3: giữ làn, đi chậm cùng dòng xe', 'moto', CHINH, T3, [P(5.3, Y3, VK), P(5.3, -14, VK), P(5.3, -24, 22), P(5.3, -185, 30)], main=True, keep=False, style='helmet', fx=[noi(T3 + 1.0, 2.0, 'Chậm chút cũng tới', 'say', 'br'), fx('v', T3 + 5.4, 2.8)]))
V += dong('l3_a', T3, 'v', A, -1, 50, -150, 180, 30, ('car', 'pickup', 'car'), xa=185)
P3 = round(T3 + 5.8, 2)
T4 = round(P3 + 3.9, 2)
POPS = the(P1, P2, P3, T4, ('Làn trống là làn xe chạy nhanh', 'Ô tô tới sau lưng nhanh hơn bạn tưởng.'),
           ('Đi trên vạch là không ở làn nào', 'Ô tô hay xe máy đều không chừa chỗ cho bạn.'),
           ('Giữ làn, chậm mà chắc', 'Qua chỗ đông là đường lại thoáng.'),
           ('Làn bên trống, có được sang?', ['Theo luật, xe phải đi đúng làn quy định.', 'Vạch liền: không lấn làn, không đè vạch.', 'Chỉ chuyển làn ở nơi cho phép, có báo trước.']), 'Điều 13')
Z = 40
CUES = [cue(0, 1.8, 24, Z), cue(1.6, 1.8, 9, Z, 2.8), cue(PH + .8, 1.8, 1, Z, 1.4), cue(T2, 1.8, 24, Z), cue(T2 + 1.2, 1.8, 2, Z, 3.0), cue(CH + .3, 1.8, -6, Z, 1.2), bam(T3, Z, 'r3')]
ZOOMS = [khung_nguy('z1', PH - 1.5, 1.6, 'l1_o', 'Ô TÔ TỚI RẤT NHANH', mag=1.4, px=24, py=80),
         khung_nguy('z2', CH - 2.2, 1.9, 'r2', 'CHẠY TRÊN VẠCH LIỀN', mag=2.0, px=24, py=80)]
if __name__ == '__main__':
    luu('LÀN Ô TÔ TRỐNG: XE MÁY ĐI NHỜ?', 'tim', ROADS, {}, OBJS, V, POPS, T2, T3, T4, CUES, ZOOMS, Z)
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = .4; S['camera']['offY'] = 3; save(S, 'canh.json')
    print('P', P1, P2, P3, 'CH', CH)
# Sinh nhà cây: bocay.json = []
