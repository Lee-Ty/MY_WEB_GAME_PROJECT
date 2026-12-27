"""Video 31 bản _7 (gồm chỉnh tay của người dùng ở _6: đảo hai biển, xi nhan trái giữ suốt lúc vượt, video 48 giây) — Hết biển 40 nhưng vẫn trong khu đông dân cư (người dùng yêu cầu 18/12/2026).
Không còn biển tối đa 40; đầu đoạn có R.420 và DP.134 (hết 40). Đường hai chiều, mỗi chiều 1 làn ô tô + 1 làn xe máy, tim đường
một vạch vàng nét đứt, không dải phân cách giữa: tối đa 50. Không có ngã tư (vượt ở nơi giao nhau là lỗi khác).
Qua xe tải chậm phải sang phần đường ngược chiều nên gọi là VƯỢT.
TH1 tưởng hết biển là hết giới hạn, vượt và phóng 72. TH2 tưởng khu dân cư được 60, vượt rồi giữ 60.
Bản _5: làn xe máy hẹp 2,3 m, chữ XE / MÁY xếp dọc, bỏ dải LUẬT; TH3 xi nhan, nháy đèn trước rồi xe tải giảm tốc nhường mới vượt.
TH3 vượt cũng không quá 50, giữ 50 tới biển hết khu đông dân cư mới tăng tốc."""
from t20 import *
from PIL import Image, ImageDraw
from bien import KhoBien, bien_khu_dan_cu, chu, ma_hoa


def bien_het(so='40'):
    """DP.134 hết tốc độ tối đa: như biển của app nhưng số to, đậm hơn để đọc được trên điện thoại."""
    k, n = 2, 480
    im = Image.new('RGBA', (n * k, n * k), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    g.ellipse((0, 0, n * k - 1, n * k - 1), fill='#20242b'); g.ellipse((16 * k, 16 * k, (n - 16) * k, (n - 16) * k), fill='white')
    g.text((n * k / 2, n * k / 2), so, font=chu(270 * k), fill='#6d747d', anchor='mm')
    for d in (-34, 0, 34):
        g.line(((118 + d) * k, (362 + d) * k, (362 + d) * k, (118 + d) * k), fill='#20242b', width=10 * k)
    return ma_hoa(im, (n, n), 64)


L, M = 1.75, 4.65                # tim làn ô tô, làn xe máy
XB = 9.4
YH = -92                         # biển hết khu đông dân cư, chỉ có ở TH3
ROADS = [road('v1', 'v', 0, -300, 160, lanes=2, solid=0, lane='solid', center='dash')]
B = KhoBien()
B.them('xr420', 'R.420', 'Bắt đầu khu đông dân cư', bien_khu_dan_cu())
B.them('xr421', 'R.421', 'Hết khu đông dân cư', bien_khu_dan_cu(True))
B.them('xdp134', 'DP.134', 'Hết tốc độ tối đa 40', bien_het())
OBJS = [sign('xr420', '', XB - .15, 34.5, 3.6), sign('xdp134', '', XB - .15, 38.25, 3.2),
        sign('xr421', '', XB, -296, 3.6)]      # tấm cuối ở ngoài khung: để app nạp sẵn ảnh biển R.421 từ đầu
# làn xe máy hẹp: phủ lề lát lên phần ngoài của làn ngoài (đường của app chia làn đều 3,5 m), còn 3,6 → 5,9 m
for sd, r in ((1, 0), (-1, 180)):
    OBJS.append(obj('ramp', sd * 4.75, -70, r, w=2.3, len=460, ang0=0, ang=0, edgeL='none', edgeR='solid', edgeW=.15, edgeWL=0,
                    shoulder=0, verge='side', vergeW=1.75, vergeSide='right', gore=0, island=False))
for y in (52, 8, -36, -80, -124, -168):
    OBJS += [obj('roadtext', M, y, 0, w=2, len=3, text='XE\nMÁY', size=.74, color='white'),
             obj('roadtext', L, y - 6, 0, w=3, len=3, text='Ô TÔ', size=.95, color='white'),
             obj('roadtext', -M, y - 14, 180, w=2, len=3, text='XE\nMÁY', size=.74, color='white'),
             obj('roadtext', -L, y - 8, 180, w=3, len=3, text='Ô TÔ', size=.95, color='white')]
V = []


D = 1.66                         # TH2, TH3 vào cảnh khi đã chạy được 1,66 giây, bớt đoạn bám đuôi lặp lại


def nen(n, t0, y_nguoc, d=0):
    """pts_tai: lịch trình riêng của xe tải (TH3 nhường). Xe tải chậm cùng chiều, xe máy đi đúng làn xe máy hai chiều, ô tô ngược chiều chỉ tới sau khi xe chính đã về làn."""
    return [xe(f'{n}_tk', 'xe tải chạy chậm', 'truck', L, round(42 - 25 / 3.6 * d, 2), L, -300, 25, t0, mau='#7d8590'),
            xe(f'{n}_m', 'xe máy cùng chiều', 'moto', M + .2, round(50 - 32 / 3.6 * d, 2), M + .2, -300, 32, t0, i=1),
            xe(f'{n}_d', 'xe máy ngược chiều', 'moto', -M - .2, round(-20 + 34 / 3.6 * d, 2), -M - .2, 160, 34, t0, i=4),
            xe(f'{n}_d2', 'xe máy ngược chiều', 'moto', -M, round(-88 + 10 * d, 2), -M, 160, 36, t0, i=2),
            xe(f'{n}_c', 'xe ngược chiều', 'car', -L, y_nguoc, -L, 160, 45, t0, i=0)]


# ---------- TH1: tưởng hết biển 40 là hết giới hạn ----------
V += nen('l1', 0, -190)
V.append(veh('r1', 'TRƯỜNG HỢP 1: hết giới hạn là phóng', 'car', CHINH, 0,
             [P(L, 60, 26), P(L, 30, 26), P(L, 26, 30, sig='L'), P(-L, 12, 46, sig='L'), P(-L, 0, 60, sig='L'), P(-L, -22, 70, sig='R'),
              P(L, -44, 72), P(L, -300, 72)], main=True, keep=False,
             fx=[noi(2.9, 'Hết giới hạn rồi, phóng thôi!', 'say', 'bl'), camphat(7.6, 'ĐÃ GHI HÌNH: 72 KM/H, TỐI ĐA 50'), fx('x', 8.6, 2.6)]))
P1 = 10.1
# ---------- TH2: tưởng khu dân cư được 60 ----------
T2 = round(P1 + GAP, 2)
V += nen('l2', T2, -210, D)
V.append(veh('r2', 'TRƯỜNG HỢP 2: tưởng khu dân cư được 60', 'car', CHINH, T2,
             [P(L, 48, 26), P(L, 36, 26, sig='L'), P(L, 26, 28, sig='L'), P(-L, 11, 42, sig='L'), P(-L, -2, 54, sig='L'), P(-L, -24, 60, sig='R'),
              P(L, -44, 60), P(L, -300, 60)], main=True, keep=False,
             fx=[noi(T2 + 1.0, 'Trong khu dân cư được 60 mà!', 'say', 'bl'), camphat(T2 + 7.0, 'ĐÃ GHI HÌNH: 60 KM/H, TỐI ĐA 50'), fx('x', T2 + 8.0, 2.6)]))
P2 = round(T2 + 9.6, 2)
# ---------- TH3: vượt cũng không quá 50 ----------
T3 = round(P2 + GAP, 2)
V += nen('l3', T3, -245, D)
V.append(veh('r3', 'TRƯỜNG HỢP 3: vượt cũng không quá 50', 'car', CHINH, T3,
             [P(L, 48, 26), P(L, 42, 26, sig='L'), P(L, 22, 26, sig='L'), P(-L, 8, 40, sig='L'), P(-L, -4, 49, sig='L'), P(-L, -26, 49, sig='R'),
              P(L, -43, 49), P(L, YH - 2, 49), P(L, YH - 16, 58), P(L, YH - 34, 68), P(L, -300, 68)], main=True, keep=False,
             fx=[noi(T3 + .3, 'Không dải phân cách: tối đa 50.', 'think', 'bl'), nhin(T3 + 1.0, 1.4, 'truoc', 'left'), fx('flash', T3 + 1.9, 1.4, mode='high', bright=1), fx('v', T3 + 11.9, 2.6)]))
tai = next(v for v in V if v['id'] == 'l3_tk')          # thấy xe sau xi nhan, nháy đèn: giảm tốc, nép phải nhường, bị vượt xong mới chạy lại
tai['pts'] = [P(L, tai['pts'][0]['y'], 25), P(L, 11, 25), P(L + .25, 4, 15), P(L + .25, -14, 15), P(L, -26, 25), P(L, -300, 25)]
tai['fx'] = [noi(T3 + 2.9, 'Xe sau xin vượt, giảm tốc nhường!', 'say', 'tr', 2.4)]
OBJS.append(sign('xr421', '', XB, YH, 3.6))
OBJS[-1]['tOn'] = T3
P3 = round(T3 + 13.4, 2)
T4 = round(P3 + GAP, 2)
CUES = [bam(0, 38, 'r1'), bam(T2, 38, 'r2'), bam(T3, 38, 'r3')]
ZOOMS = [zoom('z1', .7, 2.1, XB, 36.4, mag=1.6, caption='HẾT GIỚI HẠN, VẪN KHU DÂN CƯ', color='#ffd21f', px=29, py=31, size=42),
         zoom('z2', T2 + 3.6, 2.5, 0, -6, mag=1.5, caption='KHÔNG CÓ DẢI PHÂN CÁCH', color='#ff4d4f', px=27, py=30, size=34),
         zoom('z3', T3 + 9.3, 2.4, XB, YH, mag=2.0, caption='HẾT KHU ĐÔNG DÂN CƯ', color='#2fd17a', px=27, py=30, size=34)]
POPS = [(P1, 'Hết giới hạn là phóng 72 km/h', 'Hết biển giới hạn nhưng vẫn trong khu đông dân cư: đường này tối đa 50.'),
        (P2, 'Tưởng khu dân cư được chạy 60', '60 là khi có dải phân cách giữa. Ở đây tim đường chỉ là vạch sơn: tối đa 50.'),
        (P3, 'Vượt đúng cách, không quá 50', 'Xi nhan, nháy đèn báo trước, xe tải giảm tốc nhường rồi mới vượt. Hết khu đông dân cư mới tăng tốc.')]
LUAT = ('Hết giới hạn, vẫn khu dân cư',
        '• Theo luật, trong khu đông dân cư, đường hai chiều không có dải phân cách giữa: tối đa 50 km/h.\n• Có dải phân cách giữa: tối đa 60 km/h.\n• Đang vượt xe cũng không được quá tốc độ.',
        'Điều 6 Thông tư 38/2024/TT-BGTVT · QCVN 41:2024 biển DP.134, R.420, R.421')


def sua(S):
    S['map']['hideNames'] = True
    S['rec']['to'] = 48
    S['title'] = 'HẾT GIỚI HẠN TỐC ĐỘ: TRONG KHU DÂN CƯ CHẠY MẤY?'   # người dùng yêu cầu ghi đủ ý, dài hơn mức 30 ký tự
    for p in S['popups'][:3]:
        p['kicker'] = p['kicker'].replace(' SAI', ' · SAI LUẬT').replace(' ĐÚNG', ' · ĐÚNG LUẬT')
    S['popups'][0]['dur'] = S['popups'][1]['dur'] = S['popups'][2]['dur'] = DP


if __name__ == '__main__':
    ket('HẾT BIỂN 40: ĐƯỢC CHẠY MẤY?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v31.json', B=B, sua=sua)
