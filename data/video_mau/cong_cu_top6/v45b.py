"""Video 45 làm lại (18/12/2026, góp ý người dùng): nổ lốp trên cao tốc CÓ làn dừng khẩn cấp.
TH1 nổ lốp, dừng ngay giữa làn phải, ngồi yên trong xe, không đặt biển: xe tải 80 km/h phanh gấp sát đuôi.
TH2 tấp vào làn khẩn cấp chưa hết (còn lấn làn phải), đặt tam giác chỉ cách đuôi 8 m, người đứng trên làn: xe tải vẫn thấy muộn.
TH3 vào hẳn làn khẩn cấp, bật khẩn cấp, mọi người ra sau hộ lan; một người đi ngoài hộ lan ra sau đặt biển cách đuôi xe 150 m
    (khuyến cáo của Cục CSGT; luật bắt buộc 150 m khi xe không vào được làn khẩn cấp). Thước 'domet' chạy theo người, tam giác chỉ hiện khi người tới nơi.
    Đi bộ thật 150 m mất gần 2 phút nên chiếu nhanh, có nhãn "Tua nhanh".
Hiệu ứng nổ lốp 'nolop' và thước 'domet': module nolop.js (app lần 106).
Chạy: python v45b.py  → v45b.json; rồi python dong45.py để đóng gói thành data/video_mau/video45_no_lop_cao_toc_3.json"""
import t20
from cao_toc import *

t20.DP = 3.4
GAP3 = 3.5
LE = 3.2
ROADS, OBJS, B = cao_toc(Y0=-520, Y1=560, le=LE, gia=())
XK = XEDGE + LE / 2                      # tâm làn khẩn cấp 10,6
XR = XEDGE + LE + .3                     # hộ lan phải 12,5
YS = -10                                 # chỗ dừng (tâm xe)
TK = '#1f62c4'
OBJS.append(obj('roadtext', XK, 40, -90, w=12, len=2.2, text='LÀN KHẨN CẤP', size=1.0))
OBJS.append(obj('roadtext', XK, 200, -90, w=12, len=2.2, text='LÀN KHẨN CẤP', size=1.0))
V = []


def xe_chinh(id, ten, t0, xd, gan=False, chay=0, **kw):
    """Nổ lốp ở 75 km/h rồi tấp vào x = xd, dừng ở YS. gan: bắt đầu ngay lúc nổ lốp, xe đã giảm còn 60 km/h (TH2, TH3; đoạn chạy tới đã thấy ở TH1).
    chay: chạy đều 60 km/h thêm chừng ấy giây trước khi nổ (TH1: chờ thẻ TRƯỜNG HỢP 1 tan rồi mới nổ)."""
    dau = ([P(L2, round(16 + 60 / 3.6 * chay, 1), 60)] if chay else []) + [P(L2, 16, 60, sig='H')] if gan else [P(L2, 40, 75), P(L2, 30, 72, sig='H'), P(L2, 12, 55, sig='H')]
    return veh(id, ten, 'car', CHINH, t0, dau + [P((L2 + xd) / 2, 0, 38, sig='H'), P(xd, YS + 6, 24, sig='H'), P(xd, YS, 16, sig='H')],
               end='stop', main=True, keep=False, **kw)


def nguoi(id, t0, pts, an=0, mau='#2b2f3a', **kw):
    return veh(id, 'người trên xe', 'ped', mau, t0, pts, end='stop' if not an else 'hide', v0=0, keep=False, style='adult', hideAt=an, **kw)


def tam_giac(t, x, y):
    s = sign('W.233', '', x, y, 1.5)
    s['tOn'] = round(t, 2)
    return s


def nguoc(n, t0):
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car', -L2 if i % 2 else -L1, -200 - 70 * i, -L2 if i % 2 else -L1, 560, 90, t0, i=i) for i in range(3)]


NO = .5                                  # nổ lốp sau mốc trường hợp
DUNG = 4.95
DUNG_G = 3.5                             # TH2, TH3 (bắt đầu lúc nổ lốp)
NO_G = .15                              # xe dừng hẳn sau mốc (đo bằng dung.py)

# ---------- TH1: dừng giữa làn, ngồi yên ----------
T1 = 0
CHAY1 = 1.0
S1 = T1 + DUNG_G + CHAY1
V += nguoc('l1', T1)
V.append(xe_chinh('r1', 'TRƯỜNG HỢP 1: dừng giữa làn, ngồi yên trong xe', T1, L2, gan=True, chay=CHAY1,
                  fx=[fx('nolop', T1 + CHAY1, 1.6, banh='sp'), noi(T1 + CHAY1 + .3, 'BỤP! Nổ lốp rồi!', 'angry', 'tl', 1.6),
                      noi(S1 + .2, 'Bật khẩn cấp là đủ rồi.', 'think', 'bl', 1.8), fx('x', S1 + 2.6, 3.0)]))
V.append(suyt_dam('l1_tk', 'xe tải 80 km/h', 'truck', TK, L2, T1, 80, S1 + 1.4, YS, ho=2.6,
                  fx=[fx('horn', S1 + 1.0, 1.4), noi(S1 + 2.2, 'Suýt đâm! Không biển báo gì!', 'angry', 'bl', 2.0)]))
P1 = S1 + 3.0
# ---------- TH2: vào làn khẩn cấp chưa hết, tam giác sát đuôi ----------
T2 = round(P1 + GAP3, 2)
S2 = T2 + DUNG_G
TOI2 = S2 + 3.6                          # người tới chỗ đặt (đo bằng dung.py)
XD2 = XEDGE + .45                        # thân xe còn lấn vạch mép khoảng nửa mét
V += nguoc('l2', T2)
V.append(xe_chinh('r2', 'TRƯỜNG HỢP 2: lấn làn, tam giác sát đuôi xe', T2, XD2, gan=True,
                  fx=[fx('nolop', T2 + NO_G, 1.6, banh='sp'), noi(T2 + NO_G + .3, 'BỤP! Nổ lốp rồi!', 'angry', 'tl', 1.6), fx('x', TOI2 + 1.6, 3.0)]))
YT2 = YS + 2.2 + 8                       # tam giác cách đuôi 8 m
V.append(nguoi('l2_p', S2 + .3, [P(XD2 - 1.5, YS + 1, 0, go=S2 + .3), P(XD2 - 1.5, YS + 4, 11), P(XD2 - 1.2, YT2 - .8, 11)], hl=True, hlFrom=S2 + .3, hlTo=S2 + 3.5, hlColor='#ff4d4f'))
OBJS.append(tam_giac(TOI2 + .1, XD2 - .3, YT2))
TG2 = OBJS[-1]                           # tắt ở mốc TH3 (vật không tự mất khi chuyển cảnh)
V.append(suyt_dam('l2_tk', 'xe tải 80 km/h', 'truck', TK, L2, T2, 80, TOI2 + .5, YT2, ho=3.4, dai_truoc=1.0,
                  fx=[fx('horn', TOI2 + .1, 1.4), noi(TOI2 + 1.0, 'Biển sát vậy sao kịp thấy!', 'angry', 'bl', 2.0)]))
P2 = TOI2 + 2.4
# ---------- TH3: vào hẳn làn khẩn cấp, biển cách 150 m ----------
T3 = round(P2 + GAP3, 2)
TG2['tOff'] = T3
S3 = T3 + DUNG_G
YT3 = YS + 2.2 + 150                     # tam giác cách đuôi xe 150 m
V += nguoc('l3', T3)
V.append(xe_chinh('r3', 'TRƯỜNG HỢP 3: vào hẳn làn khẩn cấp, biển cách 150 m', T3, XK, gan=True,
                  fx=[fx('nolop', T3 + NO_G, 1.6, banh='sp'), noi(T3 + NO_G + .3, 'BỤP! Nổ lốp rồi!', 'angry', 'tl', 1.6)]))
for k, dx in enumerate((0, .9)):
    V.append(nguoi(f'l3_p{k}', S3 + .3 + .7 * k, [P(XK + 1.65, YS + .5 - dx, 0, go=S3 + .3 + .7 * k), P(XR + 1.1, YS + 1 - dx, 5), P(XR + 1.4 + .9 * k, YS + 9 - 3 * k, 5)],
                   mau=['#7a3b8f', '#b04a2b'][k]))
# người đặt biển: bước ra sau hộ lan (đi thường), rồi "tua nhanh" đi 150 m ngoài hộ lan
DI = S3 + .3
V.append(nguoi('l3_ra', DI, [P(XK + 1.65, YS + 1.5, 0, go=DI), P(XR + 1.2, YS + 3.5, 12), P(XR + 1.2, YS + 4.5, 12)], an=DI + 1.0, mau='#1b3a6b'))
TUA = DI + 1.0
V.append(veh('l3_bien', 'người đặt biển (tua nhanh)', 'ped', '#1b3a6b', TUA,
             [P(XR + 1.2, YS + 4.5, 130), P(XR + 1.2, YT3 - 72, 130), P(XR + 1.2, YT3 - 7, 40), P(XR + 1.2, YT3 + 20, 0)], end='hide', v0=130,  # chặng cuối 0 km/h: hãm ở cuối rồi đứng lại cạnh biển keep=False, style='adult',
             hl=True, hlFrom=TUA, hlTo=TUA + 5, hlColor='#2fd17a',
             fx=[noi(TUA + .2, '⏩ Tua nhanh: đi ngoài hộ lan', 'think', 'tl', 2.4), fx('domet', TUA, 99, to='r3', need=150, cap='CÁCH ĐUÔI XE', off=-1.4)]))
TOI3 = TUA + 6.0                         # người tới 150 m (đo bằng dung.py)
OBJS.append(tam_giac(TOI3 + .1, XK, YT3))   # trong làn khẩn cấp, sau xe 150 m
Y0TK = round(YT3 + 55 + 80 / 3.6 * (TOI3 + 1.0 - T3), 1)   # tới chỗ xi nhan lúc camera đã hạ xuống
V.append(veh('l3_tk', 'xe tải 80 km/h', 'truck', TK, T3, [P(L2, Y0TK, 80), P(L2, YT3 + 55, 80, sig='L'), P(L1, YT3 + 15, 78), P(L1, -520, 78)], keep=False))
P3 = TOI3 + 2.9
T4 = round(P3 + GAP3, 2)
ZOOMS = [khung_nguy('z1', S1 - .6, 2.0, 'l1_tk', 'XE TẢI 80 KM/H PHÍA SAU', px=27, py=22),
         zoom('z2', TOI2 + .2, 2.6, XD2 - .3, YT2 - 3, mag=1.9, caption='LẤN LÀN, BIỂN SÁT ĐUÔI', color='#ff4d4f', px=27, py=22, size=32),
         zoom('z3', TOI3 + .1, 1.6, XK, YT3, mag=2.2, caption='BIỂN CÁCH XE 150 M', color='#2fd17a', px=27, py=22, size=32)]
RONG = 7.5                               # khung thấy cao 1920/7,5 = 256 m: xe ở khoảng 9% khung, biển 150 m ở khoảng 68% (trên dải LUẬT)
CUES = [bam(0, 34, 'r1'), cue(S1 - .6, 4, YS + 8, 22, 1.0), bam(T2, 34, 'r2'), cue(S2 - .6, 6, YS + 6, 22, 1.0),
        bam(T3, 34, 'r3'), cue(round(TUA - .2, 2), 6, YS - 23 + 128, RONG, 1.2),
        cue(round(TOI3 + .4, 2), 6, YT3 + 34, 14, 1.0)]   # hạ camera: biển ở 25% khung, xe tải sang làn giữa popup và dải LUẬT
POPS = [(P1, 'Dừng giữa làn, ngồi yên trong xe', 'Có làn khẩn cấp mà không vào, không đặt biển. Xe tải 80 km/h phát hiện quá muộn.'),
        (P2, 'Vào làn khẩn cấp chưa hết, biển sát đuôi', 'Xe còn lấn làn phải, tam giác chỉ cách 8 m. Người đứng trên làn càng nguy hiểm.'),
        (P3, 'Vào hẳn làn khẩn cấp, biển cách 150 m', 'Bật khẩn cấp, mọi người ra sau hộ lan. Xe sau thấy biển từ rất xa, kịp sang làn.')]
LUAT = ('Xe hỏng trên cao tốc phải làm gì?',
        '• Theo luật, xe hỏng phải dừng ở làn dừng khẩn cấp, bật đèn khẩn cấp.\n• Không vào được làn khẩn cấp: đặt biển cảnh báo cách sau xe tối thiểu 150 m.\n'
        '• Mọi người ra ngoài hộ lan, báo cảnh sát giao thông hoặc đơn vị quản lý cao tốc.',
        'Luật TTATGTĐB 2024 · Điều 25 khoản 2 (đối chiếu qua trang thứ cấp)')


def sua(S):
    for p in S['popups']:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
        if p['theme'] == 'dark':
            p['dur'] = 5.6
    S['rec']['to'] = round(T4 + 6.0, 1)
    S['luatDai'] = {'on': False, 'chu': 'XE HỎNG: VÀO LÀN KHẨN CẤP, BẬT KHẨN CẤP', 'y': 79, 'size': 1}


ket('NỔ LỐP TRÊN CAO TỐC: LÀM GÌ?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v45b.json', B=B, sua=sua)
print('dài video', round(T4 + 6.0 + 1, 1), 'giây kể cả tựa đề')
