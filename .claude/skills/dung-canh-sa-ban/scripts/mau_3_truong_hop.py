"""KHUNG MẪU chạy được ngay: 3 trường hợp + LUẬT NÓI GÌ. Chép ra thư mục nháp, đổi tên, sửa nội dung.
Khung này dài 47,3 giây (xuất ra 48,3), dưới 55 nên dùng được, nhưng dài hơn mức nhắm 30–45: khi dựng bài thật phải bớt đoạn chạy tới, popup 3,3 s, bảng luật 2–3 dòng (references/kenh.md mục 5).
Ví dụ: đang chạy thì có điện thoại, dừng xe ở đâu? (đường 2 làn mỗi chiều có lề cứng)"""
from gen_common import *
from ky_thuat import *

L1, L2, LE = 1.75, 5.25, 9.2      # tâm làn trong, làn ngoài, lề phải (chiều đi lên)
CHINH = '#e8503a'                 # màu gốc của xe chính; app tự mặc mẫu trắng "Sóng chàm" khi mở
COL = ['#f2f3f5', '#7d8590', '#2f5fa8', '#22252b', '#c9a227']
ROADS = [road('v1', 'v', 0, -420, 260, lanes=2, solid=0, lane='dash')]
OBJS = [obj('ramp', 9.1, -80, 0, w=3.4, len=680, ang0=0, ang=0, edgeL='none', edgeR='solid', edgeW=.15, edgeWL=0, shoulder=0,
            verge='none', gore=0, island=False),                                # lề phải trải nhựa
        sign('P.130', '', 12.6, 40, 3.2), sign('DP.135', '', 12.6, -78, 3.2)]    # cấm dừng, đỗ -> hết lệnh cấm
OBJS += [obj('tree', 14.5 + 2 * (i % 2), y, size=.9) for i, y in enumerate(range(150, -300, -17)) if abs(y - 40) > 9 and abs(y + 78) > 9]


def nen(n, t0):
    """Xe nền: phải tạo lại cho TỪNG trường hợp vì chuyển cảnh xoá hết xe cũ."""
    return [veh(f'{n}_a', 'xe làn trong', 'car', COL[2], t0, [P(L1, 70, 50), P(L1, -410, 50)], keep=False),
            veh(f'{n}_b', 'xe chiều ngược lại', 'car', COL[0], t0, [P(-L1, -120, 50), P(-L1, 250, 50)], keep=False),
            veh(f'{n}_c', 'xe tải chiều ngược lại', 'truck', COL[1], t0, [P(-L2, -190, 45), P(-L2, 250, 45)], keep=False)]


V = []
# ---------- TH1: dừng ngay giữa làn, xe sau đâm ----------
T1 = 0
V += nen('l1', T1)
y1 = chay(80, 50, 0, 4.2) - quang_phanh(50)
V.append(veh('r1', 'TRƯỜNG HỢP 1: dừng ngay giữa làn', 'car', CHINH, T1, [P(L2, 80, 50), P(L2, -400, 50)], main=True, keep=False,
             skid='on', brakeAt=4.2, brakeTo=0, fx=[fx('talk', 2.9, 1.8, text='A lô, tôi nghe!', style='say', side='tr', size=1, dx=0, dy=0),
                                                    fx('x', 7.7, 3.2)]))
V.append(dam_duoi('l1_tk', 'xe tải phía sau', 'truck', '#1f62c4', L2, T1, 50, 7.2, y1,
                  fx=[fx('horn', 6.2, 1.0), fx('talk', 7.9, 2.2, text='Sao dừng giữa đường?!', style='angry', side='bl', size=1, dx=0, dy=0)]))
P1 = 8.6
# ---------- TH2: tấp lề nhưng ngay chỗ cấm dừng ----------
T2 = P1 + 3.7
V += nen('l2', T2)
V.append(veh('r2', 'TRƯỜNG HỢP 2: tấp lề dưới biển cấm dừng', 'car', CHINH, T2,
             [P(L2, 80, 50), P(L2, 36, 45, sig='R'), P(LE, 12, 34, sig='R'), P(LE, -6, 30, sig='H')], end='stop', main=True, keep=False,
             fx=[fx('x', T2 + 8.2, 3.0)]))
P2 = T2 + 9.0
# ---------- TH3: đi tiếp qua biển hết cấm rồi mới tấp lề ----------
T3 = P2 + 3.7
V += nen('l3', T3)
V.append(veh('r3', 'TRƯỜNG HỢP 3: qua chỗ cấm, tấp lề, bật khẩn cấp', 'car', CHINH, T3,
             [P(L2, -10, 50), P(L2, -72, 50), P(L2, -86, 45, sig='R'), P(LE, -112, 34, sig='R'), P(LE, -130, 30, sig='H')], end='stop',
             main=True, keep=False, fx=[fx('look', T3 + 3.8, 1.6, side='right'), fx('v', T3 + 11.6, 3.2)]))
P3 = T3 + 12.0
T4 = P3 + 3.9
END = round(T4 + 6.4, 1)

POPS = [pop('p1', P1, 3.3, 'chSai', '✗ TRƯỜNG HỢP 1 · SAI LUẬT', 'Dừng ngay giữa làn', 'Xe sau không ngờ bạn dừng đột ngột nên không kịp tránh.'),
        pop('p2', P2, 3.3, 'chSai', '✗ TRƯỜNG HỢP 2 · SAI LUẬT', 'Đã tấp lề, vẫn sai chỗ', 'Đoạn này có biển cấm dừng, cấm đỗ. Bật đèn khẩn cấp không làm việc dừng thành đúng.'),
        pop('p3', P3, 3.6, 'chDung', '✓ TRƯỜNG HỢP 3 · ĐÚNG LUẬT', 'Đi tiếp, hết đoạn cấm mới dừng', 'Quan sát, xi nhan phải, tấp sát lề rồi mới nghe máy.'),
        pop('p4', T4 + .4, 5.6, 'dark', 'LUẬT NÓI GÌ?', 'Dừng xe đúng chỗ', '• Theo luật, không dừng xe nơi có biển cấm dừng.\n• Báo tín hiệu trước khi dừng.\n• Dừng sát lề phải theo chiều đi.',
            law='Luật TTATGTĐB 2024 · Điều 18' + LAWNOTE)]
CUTS = [cut('c1', .35, 'TRƯỜNG HỢP 1', clear=False), cut('c2', T2, 'TRƯỜNG HỢP 2'), cut('c3', T3, 'TRƯỜNG HỢP 3'), cut('c4', T4, 'LUẬT NÓI GÌ?', clear=False)]
CUES = [cue(0, 0, 0, 44, mode='follow', vid='r1'), cue(T2, 0, 0, 44, mode='follow', vid='r2'), cue(T3, 0, 0, 44, mode='follow', vid='r3')]
ZOOMS = [zoom('z1', .9, 1.8, 12.6, 40, mag=2, caption='CẤM DỪNG, CẤM ĐỖ', color='#ffd21f', px=25, py=30, size=36),
         zoom('z2', T2 + 2.0, 2.2, 12.6, 40, mag=2, caption='VẪN TRONG ĐOẠN CẤM', color='#ff4d4f', px=25, py=30, size=36),
         zoom('z3', T3 + 3.2, 2.0, 12.6, -78, mag=2, caption='HẾT ĐOẠN CẤM', color='#2fd17a', px=25, py=30, size=36)]
S = scene('CÓ ĐIỆN THOẠI: DỪNG XE Ở ĐÂU?', 'r1', ROADS, {}, OBJS, V, POPS, CUTS,
          (T4 + .6, [('TH 1', False), ('TH 2', False), ('TH 3', True)]), CUES, ZOOMS, END)
S['camera']['offY'] = 3
S['caseBar'] = {'on': True}
tron_am(S)                       # trộn âm dễ nghe
assert not any(v['rec'] for v in V)
save(S, 'canh.json')
print('xe', len(V), 'mốc', dict(T2=T2, T3=T3, T4=T4, END=END))
