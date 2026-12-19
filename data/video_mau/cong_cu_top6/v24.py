"""Video 24 — Buồn ngủ trên cao tốc: nghỉ đúng nơi an toàn."""
from gen_common import *
from ky_thuat import *

L1, L2, LTRAM = 3.75, 7.25, 13.0
ROADS = [road('v1', 'v', 0, -260, 320, lanes=2, solid=0, lane='dash', center='none', median='large', medW=2, medStyle='hedge'),
         road('v2', 'v', 11.25, -260, 320, lanes=1, solid=0, lane='none', center='none')]
OBJS = [obj('rail', -2.85, 30, 0, w=.5, len=580, post=2), obj('rail', 9.7, 30, 0, w=.5, len=580, post=2),
        obj('roadtext', 13.0, 36, 0, w=4.8, len=4, text='TRẠM DỪNG NGHỈ', size=.8),
        obj('roadtext', 7.25, 168, 0, w=5, len=3, text='ĐƯỜNG CAO TỐC', size=.75),
        sign('I.431', '', 11.7, 255, 3.0), sign('I.431', '', 11.7, 155, 3.0)]
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227', '#9aa3ad']
V = []
T2, T3 = 12.8, 26.2

def traffic(n, t0):
    return [veh(f'{n}_a', 'xe chạy làn trong', 'car', COL[2], t0, [P(L1, 145, 74), P(L1, -240, 74)], keep=False),
            veh(f'{n}_b', 'xe tải phía sau', 'truck', COL[1], t0, [P(L2, 220, 76), P(L2, -240, 76)], keep=False),
            veh(f'{n}_d', 'xe chiều ngược lại', 'car', COL[4], t0, [P(-L1, -100, 72), P(-L1, 280, 72)], keep=False)]

# TH1: chạy tiếp dù đã mệt; chao sang làn trong và va vào xe đang đi.
V += traffic('l1', 0)
V.append(veh('r1', 'TRƯỜNG HỢP 1: buồn ngủ vẫn cố chạy', 'car', '#e8503a', 0,
             [P(L2, 130, 78), P(L2, 62, 78), P(5.9, 35, 72), P(4.4, 4, 68), P(L1, -170, 68)],
             main=True, keep=False, fx=[fx('talk', 2.7, 2.0, text='Mắt díp quá...', style='think', side='tr'), fx('horn', 6.0, .8), fx('x', 7.2, 3.0)]))
V.append(veh('l1_hit', 'xe làn trong bị chao quệt', 'car', '#1d4fa3', 0,
             [P(L1, 80, 72), P(L1, -190, 72)], keep=False, skid='on', skidFrom=0, skidTo=0,
             brakeAt=6.2, brakeTo=0, fx=[fx('horn', 6.0, .8)]))
P1 = 8.7

# TH2: tấp vào làn khẩn cấp để chợp mắt; xe tải lướt sát bên.
V += traffic('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: dừng ngủ trên làn khẩn cấp', 'car', '#e8503a', T2,
             [P(L2, 125, 72), P(L2, 48, 68), P(9.9, 32, 38, sig='R'), P(10.7, 12, 14, sig='R'), P(10.7, 6, 0, sig='H')],
             end='stop', main=True, keep=False, fx=[fx('look', T2 + 4.1, 1.6, side='right'), fx('x', T2 + 7.0, 3.0)]))
V.append(veh('l2_t', 'xe tải chạy sát làn dừng', 'truck', '#1f62c4', T2,
             [P(L2, 10, 80), P(L2, -230, 80)], keep=False, fx=[fx('horn', T2 + 6.0, .9)]))
P2 = T2 + 9.3

# TH3: thấy báo trạm, chuyển dần sang nhánh nghỉ và dừng hẳn ngoài dòng xe.
V += traffic('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: giảm tốc, vào trạm nghỉ', 'car', '#e8503a', T3,
             [P(L2, 180, 74), P(L2, 120, 74), P(L2, 78, 65, sig='R'), P(8.9, 55, 56, sig='R'),
              P(10.4, 39, 45, sig='R'), P(LTRAM, 20, 34, sig='R'), P(LTRAM, -5, 28, sig='R'), P(LTRAM, -20, 0)],
             end='stop', main=True, keep=False, fx=[fx('look', T3 + 1.5, 1.4, side='right'), fx('v', T3 + 10.0, 3.0)]))
P3 = T3 + 11.2
T4 = P3 + 3.8
END = round(T4 + 6.2, 1)

POPS = [pop('p1', P1, 3.3, 'chSai', '✗ TRƯỜNG HỢP 1 SAI', 'Buồn ngủ vẫn cố chạy', 'Mất tập trung khiến xe chao làn, người đi cạnh không kịp tránh.'),
        pop('p2', P2, 3.3, 'chSai', '✗ TRƯỜNG HỢP 2 SAI', 'Làn khẩn cấp không phải chỗ ngủ', 'Xe tốc độ cao vẫn lướt sát bên. Hãy tìm điểm dừng nghỉ đúng nơi.'),
        pop('p3', P3, 3.5, 'chDung', '✓ TRƯỜNG HỢP 3 ĐÚNG', 'Rời cao tốc vào trạm nghỉ', 'Báo hiệu, giảm tốc và vào khu dừng nghỉ trước khi quá mệt.'),
        pop('p4', T4 + .4, 5.5, 'dark', 'LUẬT NÓI GÌ?', 'Mệt thì dừng nghỉ an toàn', '• Không cố lái khi buồn ngủ.\n• Quan sát biển trạm dừng từ sớm.\n• Chỉ dừng ở nơi được phép, tránh dòng xe tốc độ cao.', law='Luật TTATGTĐB 2024 · Điều 25' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 0, 0, 46, mode='follow', vid='r1'), cue(T2, 0, 0, 46, mode='follow', vid='r2'), cue(T3, 0, 0, 46, mode='follow', vid='r3')]
ZOOMS = [zoom('z1', .8, 2.1, 0, 0, mag=1.7, caption='BUỒN NGỦ, CỐ LÁI?', color='#ff4d4f', px=27, py=30, size=36, target='r1'),
         zoom('z2', T2 + 5.1, 2.0, 0, 0, mag=1.8, caption='XE LƯỚT SÁT BÊN', color='#ff4d4f', px=72, py=35, size=34, target='r2'),
         zoom('z3', T3 + 4.2, 2.0, 13, 18, mag=1.8, caption='VÀO KHU DỪNG NGHỈ', color='#2fd17a', px=72, py=30, size=34),
         zoom('z4', T3 + .8, 1.9, 11.7, 255, mag=1.7, caption='BIỂN TRẠM DỪNG NGHỈ', color='#2fd17a', px=27, py=30, size=34)]
S = scene('BUỒN NGỦ TRÊN CAO TỐC, LÀM GÌ?', 'r1', ROADS, {}, OBJS, V, POPS, CUTS,
          (T4 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END)
S['camera']['offY'] = 3; S['caseBar'] = {'on': True}
save(S, ROOT + '/data/video_mau/video24_buon_ngu_tren_cao_toc.json')
print('video24', len(V), 'xe; mốc', T2, T3, T4, END)


