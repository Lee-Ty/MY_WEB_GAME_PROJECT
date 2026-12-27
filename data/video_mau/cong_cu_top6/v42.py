"""Video 42 — Buồn ngủ trên cao tốc (reel Lái Lụa 1842896220467314, 86K view).
Cao tốc 2 làn mỗi chiều, tối đa 100, tối thiểu 60, có làn dừng khẩn cấp; phía trước có lối vào trạm dừng nghỉ.
TH1 díp mắt, chạy chậm 45 km/h ở làn phải: dưới tốc độ tối thiểu, xe sau phanh gấp.
TH2 tấp vào làn dừng khẩn cấp ngủ một lát: làn khẩn cấp chỉ dùng khi xe gặp sự cố.
TH3 thấy biển trạm dừng nghỉ, xi nhan, vào trạm nghỉ rồi mới ngủ."""
from cao_toc import *

LE = 3.0
ROADS, OBJS, B = cao_toc(Y0=-600, Y1=360, le=LE, gia=(40,), toc=(100, 60), ray_phai=False)
XK = XEDGE + LE / 2                 # tâm làn dừng khẩn cấp
XR = XEDGE + LE + .3
XN = 16.5                           # làn vào trạm nghỉ
YV0, YV1 = -70, -190                # đoạn mở hộ lan cho lối vào trạm
ROADS.append(road('v2', 'v', XN, -230, YV0 + 8, lanes=1, solid=0, lane='none', center='none'))
OBJS = [o for o in OBJS if not (o['k'] == 'field' and o['x'] > 0 and -260 < o['y'] < -40)]
OBJS += [rail(XR, 360, XR, YV0), rail(XR, YV1, XR, -600)]
OBJS += [obj('parking', 34, -150, 0, w=22, len=60, slot='car', fill=45, gate='left', gatePos=10, barrier='open', name='TRẠM DỪNG NGHỈ'),
         sign('I.431', '', XR + 2.0, 150, 3.2), sign('I.431', '', XR + 2.0, 0, 3.2),
         obj('roadtext', XN, -150, 0, w=4.5, len=3, text='TRẠM NGHỈ', size=.8)]
V = []


def nguoc(n, t0):
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car', -L2 if i % 2 else -L1, -300 - 70 * i, -L2 if i % 2 else -L1, 360, 90, t0, i=i) for i in range(3)]


ZZ = lambda t, d=2.4: noi(t, 'Díp mắt quá... Zzz', 'think', 'tl', d)
# ---------- TH1: chạy chậm 45 km/h ----------
V += nguoc('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: buồn ngủ, chạy chậm 45 km/h', 'car', CHINH, 0,
             [P(L2, 90, 85), P(L2, 70, 80), P(L2, 52, 60), P(6.6, 38, 48), P(7.8, 20, 45), P(6.8, 0, 45), P(L2, -30, 45), P(L2, -600, 45)], main=True, keep=False,
             fx=[ZZ(.6), camphat(5.6, 'ĐÃ GHI HÌNH: DƯỚI TỐC ĐỘ TỐI THIỂU 60'), fx('x', 6.6, 3.0)]))
V.append(veh('l1_s', 'xe phía sau 90 km/h', 'car', COL[2], 0, [P(L2, 157, 90), P(L2, -600, 90)], keep=True,
             skid='on', skidFrom=0, skidTo=0, brakeAt=4.4, brakeTo=5.6, fx=[fx('horn', 4.4, 1.2), noi(4.8, 'Cao tốc mà chạy 45 à?!', 'angry', 'bl', 2.4)]))
P1 = 8.2
# ---------- TH2: dừng ngủ trên làn khẩn cấp ----------
T2 = P1 + GAP
S2 = T2 + 8.6
V += nguoc('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: dừng ngủ ở làn khẩn cấp', 'car', CHINH, T2,
             [P(L2, 62, 80), P(L2, 46, 76, sig='R'), P(XK, 24, 55, sig='R'), P(XK, 8, 30, sig='H'), P(XK, -2, 12, sig='H'), P(XK, -6, 6, sig='H')],
             end='stop', main=True, keep=False,
             fx=[ZZ(T2 + .6), noi(S2 + .4, 'Chợp mắt 15 phút thôi...', 'think', 'tl'), camphat(S2 + 2.6, 'ĐÃ GHI HÌNH: DỪNG XE Ở LÀN KHẨN CẤP'),
                 fx('x', S2 + 3.6, 3.0)]))
V.append(xe('l2_tk', 'xe tải lướt sát', 'truck', L2, 130, L2, -600, 85, T2 + 2.6, mau='#1f62c4', fx=[fx('horn', S2 + 1.4, 1.0)]))
P2 = S2 + 5.0
# ---------- TH3: vào trạm dừng nghỉ ----------
T3 = P2 + GAP
V += nguoc('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: vào trạm dừng nghỉ', 'car', CHINH, T3,
             [P(L2, 40, 85), P(L2, YV0 + 40, 80, sig='R'), P(L2, YV0 + 22, 70, sig='R'), P(XK, YV0 + 2, 55, sig='R'), P(XN - .6, YV0 - 22, 42, sig='R'),
              P(XN, YV0 - 40, 34), P(XN, -150, 26, sig='R'), P(XN + 6, -170, 16), P(28, -172, 12), P(40, -172, 10)], main=True, keep=False,
             fx=[noi(T3 + .4, 'Buồn ngủ rồi, vào trạm nghỉ thôi.', 'think', 'tl'), nhin(T3 + 2.0, 1.4, 'guong', 'right'), fx('v', T3 + 8.4, 3.0)]))
V.append(xe('l3_f', 'xe làn trái', 'car', L1, 70, L1, -600, 92, T3 + .3, i=3))
P3 = T3 + 10.0
T4 = P3 + GAP
ZM = 28
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [zoom('z1', 1.6, 2.4, (L1 + L2) / 2, 40, mag=1.6, caption='TỐI THIỂU 60 KM/H', color='#ffd21f', px=27, py=30, size=32),
         zoom('z2', S2 + .2, 2.2, XK, -6, mag=1.6, caption='LÀN KHẨN CẤP: KHI SỰ CỐ', color='#ff4d4f', px=27, py=30, size=32),
         zoom('z3', T3 + .8, 2.2, XR + 2.0, 0, mag=2.0, caption='BIỂN TRẠM DỪNG NGHỈ', color='#2fd17a', px=27, py=30, size=32)]
POPS = [(P1, 'Buồn ngủ, chạy chậm 45 km/h', 'Dưới tốc độ tối thiểu 60 km/h. Xe sau 90 km/h tới rất nhanh, phải phanh gấp.'),
        (P2, 'Tấp vào làn khẩn cấp để ngủ', 'Làn khẩn cấp chỉ dùng khi xe gặp sự cố. Xe tải lướt sát bên, cực kỳ nguy hiểm.'),
        (P3, 'Vào trạm dừng nghỉ rồi mới ngủ', 'Thấy biển trạm nghỉ thì xi nhan, giảm tốc trong làn vào trạm, nghỉ cho tỉnh rồi đi tiếp.')]
LUAT = ('Buồn ngủ trên cao tốc: vào trạm nghỉ',
        '• Không chạy dưới tốc độ tối thiểu ghi trên biển.\n• Làn dừng khẩn cấp chỉ dùng khi xe gặp sự cố.\n• Mệt, buồn ngủ: vào trạm dừng nghỉ hoặc ra khỏi cao tốc.',
        'Luật TTATGTĐB 2024 · Điều 25 (đường cao tốc)')
ket('BUỒN NGỦ TRÊN CAO TỐC: LÀM GÌ?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v42.json', B=B)
