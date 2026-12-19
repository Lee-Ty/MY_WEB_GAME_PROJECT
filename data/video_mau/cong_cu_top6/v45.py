"""Video 45 — Nổ lốp ở 75 km/h, cao tốc không có làn khẩn cấp (reel Lái Lụa 1015566904914457, 46K view).
Cao tốc 2 làn mỗi chiều, lề phải chỉ 0,6 m nên xe dừng vẫn lấn vào làn phải. Xe tải 80 km/h tới phía sau ở làn phải.
TH1 bật khẩn cấp, cả nhà ngồi yên trong xe, không đặt biển: xe tải phát hiện muộn, phanh gấp sát đuôi.
TH2 xuống đặt tam giác ngay sau đuôi xe vài mét, người đứng trên làn: xe tải vẫn thấy muộn.
TH3 bật khẩn cấp, mọi người ra sau hộ lan, đặt tam giác thật xa phía sau: xe tải thấy sớm, xi nhan sang làn trái từ xa."""
from cao_toc import *

LE = .6
ROADS, OBJS, B = cao_toc(Y0=-500, Y1=520, le=LE, gia=())
XR = XEDGE + LE + .3                      # hộ lan phải
XD = 8.25                                 # tâm xe khi dừng sát mép (vẫn lấn làn phải)
YS = -10                                  # chỗ dừng
TK = '#1f62c4'
V = []


def xe_chinh(id, ten, t0, **kw):
    return veh(id, ten, 'car', CHINH, t0, [P(L2, 36, 75), P(L2, 28, 72, sig='H'), P(L2, 17, 46, sig='H'), P(XD - .4, 4, 26, sig='H'),
                                          P(XD, YS + 3, 12, sig='H'), P(XD, YS, 6, sig='H')], end='stop', main=True, keep=False, **kw)


def nguoi(id, t0, pts, an=0, mau='#2b2f3a', hl=None):
    kw = dict(hl=True, hlFrom=t0, hlTo=t0 + 4, hlColor=hl) if hl else {}
    return veh(id, 'người trên xe', 'ped', mau, t0, pts, end='stop' if not an else 'hide', v0=0, keep=False, style='adult', hideAt=an, **kw)


def tam_giac(t, y):
    s = sign('W.233', '', L2 + .2, y, 1.5)
    s['tOn'] = round(t, 2)
    return s


def nguoc(n, t0):
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car', -L2 if i % 2 else -L1, -200 - 70 * i, -L2 if i % 2 else -L1, 520, 90, t0, i=i) for i in range(3)]


# ---------- TH1: ngồi trong xe, không đặt biển ----------
S1 = 7.6
V += nguoc('l1', 0)
V.append(xe_chinh('r1', 'TRƯỜNG HỢP 1: ngồi yên trong xe, không đặt biển', 0,
                  fx=[noi(1.2, 'BỤP! Nổ lốp rồi!', 'angry', 'tl', 1.8), noi(S1 + .6, 'Bật khẩn cấp là đủ rồi.', 'think', 'tl'), fx('x', S1 + 3.8, 3.0)]))
V.append(suyt_dam('l1_tk', 'xe tải 80 km/h', 'truck', TK, L2, 0, 80, S1 + 2.6, YS, ho=2.6,
                  fx=[fx('horn', S1 + 2.2, 1.4), noi(S1 + 3.2, 'Suýt đâm! Không biển báo gì!', 'angry', 'bl', 2.4)]))
P1 = S1 + 5.0
# ---------- TH2: đặt tam giác ngay sau đuôi xe ----------
T2 = P1 + GAP
S2 = T2 + 7.6
V += nguoc('l2', T2)
V.append(xe_chinh('r2', 'TRƯỜNG HỢP 2: đặt tam giác ngay sau đuôi xe', T2, fx=[noi(T2 + 1.2, 'BỤP! Nổ lốp rồi!', 'angry', 'tl', 1.8), fx('x', S2 + 4.8, 3.0)]))
V.append(nguoi('l2_p', S2 + .6, [P(XD - 1.6, YS + 1, 0, go=S2 + .6), P(XD - 1.6, YS + 5, 5), P(L2 + .4, YS + 7.4, 5)], hl='#ff4d4f'))
OBJS.append(tam_giac(S2 + 2.2, YS + 8))
V.append(suyt_dam('l2_tk', 'xe tải 80 km/h', 'truck', TK, L2, T2, 80, S2 + 3.6, YS + 8, ho=3.4, dai_truoc=1.0,
                  fx=[fx('horn', S2 + 3.2, 1.4), noi(S2 + 4.0, 'Biển sát vậy sao kịp thấy!', 'angry', 'bl', 2.4)]))
P2 = S2 + 6.0
# ---------- TH3: ra sau hộ lan, đặt tam giác thật xa ----------
T3 = P2 + GAP
S3 = T3 + 7.6
YT = YS + 64                                     # tam giác đặt xa phía sau
V += nguoc('l3', T3)
V.append(xe_chinh('r3', 'TRƯỜNG HỢP 3: ra sau hộ lan, đặt tam giác thật xa', T3, fx=[noi(T3 + 1.2, 'BỤP! Nổ lốp rồi!', 'angry', 'tl', 1.8), fx('v', S3 + 5.6, 3.0)]))
for k, dx in enumerate((0, .9, 1.8)):
    V.append(nguoi(f'l3_p{k}', S3 + .5 + .9 * k, [P(XD + 1.45, YS + 1 - dx, 0, go=S3 + .5 + .9 * k), P(XR + 1.2, YS + 1.5 - dx, 4), P(XR + 1.4 + .9 * k, YS + 12 - 3 * k, 4)],
                   mau=['#2b2f3a', '#7a3b8f', '#b04a2b'][k]))
V.append(nguoi('l3_bien', S3 + 2.4, [P(XR + 1.2, YT - 6, 0, go=S3 + 2.4), P(XR + 1.2, YT - 2, 4)], hl='#2fd17a', mau='#1b3a6b'))
OBJS.append(tam_giac(S3 + 2.6, YT))
V.append(veh('l3_tk', 'xe tải 80 km/h', 'truck', TK, T3, [P(L2, 280, 80), P(L2, YT + 54, 80, sig='L'), P(L1, YT + 14, 76), P(L1, -500, 76)], keep=False))
P3 = S3 + 6.8
T4 = P3 + GAP
ZOOMS = [khung_nguy('z1', S1 + 1.0, 2.0, 'l1_tk', 'XE TẢI 80 KM/H PHÍA SAU', px=27, py=22),
         zoom('z2', S2 + 2.4, 2.6, L2, YS + 8, mag=2.2, caption='TAM GIÁC SÁT ĐUÔI XE', color='#ff4d4f', px=27, py=22, size=32),
         zoom('z3', S3 + 2.8, 2.6, L2, YT, mag=2.0, caption='TAM GIÁC ĐẶT THẬT XA', color='#2fd17a', px=27, py=22, size=32)]
CUES = [bam(0, 34, 'r1'), cue(S1 - .4, 4, -16, 22, 1.2), bam(T2, 34, 'r2'), cue(S2 - .4, 4, -16, 22, 1.2), bam(T3, 34, 'r3'), cue(S3 - .4, 4, -9, 13, 1.4)]
POPS = [(P1, 'Chỉ bật khẩn cấp, ngồi yên trong xe', 'Xe tải 80 km/h cần rất xa mới dừng kịp. Không có biển cảnh báo thì phát hiện quá muộn.'),
        (P2, 'Có đặt tam giác, nhưng sát đuôi xe', 'Biển chỉ cách vài mét thì cũng như không. Người đứng trên làn còn nguy hiểm hơn.'),
        (P3, 'Ra sau hộ lan, đặt tam giác thật xa', 'Xe phía sau thấy từ xa, kịp xi nhan sang làn khác. Người đứng ngoài hộ lan an toàn.')]
LUAT = ('Xe hỏng trên cao tốc phải làm gì?',
        '• Bật đèn khẩn cấp, đưa xe sát lề phải nhất có thể.\n• Đặt biển cảnh báo phía sau xe, đủ xa để xe sau kịp xử lý.\n• Mọi người ra khỏi xe, đứng ngoài hộ lan.',
        'Luật TTATGTĐB 2024 · Điều 25 (đường cao tốc)')
ket('NỔ LỐP TRÊN CAO TỐC: LÀM GÌ?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v45.json', B=B)
