"""Video 41 — Bị xe khác tạt đầu trên cao tốc (reel Lái Lụa 1482780523730367, 88K view).
Cao tốc 2 làn mỗi chiều, tối đa 100. Xe chính chạy 90 ở làn phải; xe trắng từ làn trái vượt lên, tạt vào ngay trước mặt, chỉ còn cách chừng 15–18 m.
TH1 tức, áp sát xe trắng, bấm còi nháy đèn: không giữ khoảng cách. TH2 vượt lên tạt đầu lại, phanh dằn mặt: xe trắng phanh gấp.
TH3 nhả ga từ từ, khoảng cách giãn lại tới mức phải có, đi tiếp bình tĩnh."""
from cao_toc import *

ROADS, OBJS, B = cao_toc(Y0=-800, Y1=300, gia=(-215,))
for y in range(-60, -760, -50):                       # vạch chữ V giữ khoảng cách mỗi 50 m ở làn phải
    OBJS += vach_v(L2, y)
TR = '#f2f3f5'
V = []


def tat_dau(id, t0):
    """Xe trắng 115 km/h vượt từ làn trái rồi tạt vào làn phải, trước đầu xe chính khoảng 15 m."""
    return veh(id, 'xe trắng tạt đầu', 'car', TR, t0, [P(L1, -2, 115), P(L1, -86, 115, sig='R'), P(L2, -118, 100), P(L2, -800, 92)], keep=False)


def nguoc(n, t0):
    return [xe(f'{n}_n{i}', 'xe chiều ngược lại', 'car', -L2 if i % 2 else -L1, -260 - 70 * i, -L2 if i % 2 else -L1, 300, 90, t0, i=i) for i in range(3)]


# ---------- TH1: áp sát, còi, nháy đèn ----------
V += nguoc('l1', 0)
V.append(tat_dau('l1_w', 0))
V.append(veh('r1', 'TRƯỜNG HỢP 1: áp sát xe tạt đầu', 'car', CHINH, 0, [P(L2, 0, 90), P(L2, -80, 92), P(L2, -130, 97), P(L2, -170, 92), P(L2, -800, 92)], main=True, keep=False,
             fx=[fx('horn', 4.2, .8), fx('horn', 5.2, .8), fx('flash', 4.4, 1.6, mode='high', bright=1), noi(4.6, 'Dám tạt đầu à, bám cho biết!', 'angry', 'tl'),
                 thuoc(5.2, 4.0, 'l1_w'), thuoc_chuan(6.6, 2.6, 70), camphat(8.4, 'ĐÃ GHI HÌNH: KHÔNG GIỮ KHOẢNG CÁCH'), fx('x', 9.2, 3.0)]))
P1 = 10.6
# ---------- TH2: vượt lên tạt đầu lại, phanh dằn mặt ----------
T2 = P1 + GAP
V += nguoc('l2', T2)
V.append(veh('l2_w', 'xe trắng tạt đầu', 'car', TR, T2, [P(L1, -2, 115), P(L1, -86, 115, sig='R'), P(L2, -118, 100), P(L2, -800, 90)], keep=True,
             skid='on', skidFrom=0, skidTo=0, fx=[fx('horn', T2 + 12.0, 1.0), noi(T2 + 12.2, 'Phanh dằn mặt, điên à?!', 'angry', 'bl', 2.4)]))
V.append(veh('r2', 'TRƯỜNG HỢP 2: tạt đầu lại, phanh dằn mặt', 'car', CHINH, T2,
             [P(L2, 0, 90), P(L2, -100, 90), P(L2, -112, 92, sig='L'), P(L1, -140, 110), P(L1, -300, 116, sig='R'), P(L2, -332, 100), P(L2, -800, 96)],
             main=True, keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 11.8, brakeTo=T2 + 12.9,
             fx=[noi(T2 + 4.6, 'Để tao tạt lại cho biết!', 'angry', 'tl'), fx('x', T2 + 13.2, 3.0)]))
P2 = T2 + 14.6
# ---------- TH3: nhả ga, giãn khoảng cách ----------
T3 = P2 + GAP
V += nguoc('l3', T3)
V.append(tat_dau('l3_w', T3))
V.append(veh('r3', 'TRƯỜNG HỢP 3: nhả ga, giãn khoảng cách', 'car', CHINH, T3,
             [P(L2, 0, 90), P(L2, -80, 90), P(L2, -100, 86), P(L2, -120, 82), P(L2, -140, 78), P(L2, -800, 76)], main=True, keep=False, nhaGa=True,
             fx=[noi(T3 + 4.6, 'Nhả ga, cho nó đi trước.', 'think', 'tl'), thuoc(T3 + 4.6, 8.4, 'l3_w', 'xanh'), thuoc_chuan(T3 + 6.6, 6.4, 55),
                 fx('v', T3 + 12.4, 3.0)]))
P3 = T3 + 13.8
T4 = P3 + GAP
ZM = 24
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [khung_nguy('z1', 3.0, 2.0, 'l1_w', 'XE TRẮNG TẠT ĐẦU, SÁT MẶT', px=27, py=30),
         khung_nguy('z2', T2 + 3.0, 2.0, 'l2_w', 'XE TRẮNG TẠT ĐẦU, SÁT MẶT', px=27, py=30),
         khung_nguy('z3', T3 + 3.0, 2.0, 'l3_w', 'XE TRẮNG TẠT ĐẦU, SÁT MẶT', px=27, py=30)]
POPS = [(P1, 'Bị tạt đầu, tức quá áp sát', 'Ở 90 km/h cần cách xe trước 70 m. Áp sát vài chục mét là tự đưa mình vào thế đâm đuôi.'),
        (P2, 'Vượt lên tạt đầu lại, phanh dằn mặt', 'Vượt quá tốc độ, cắt đầu rồi phanh gấp trên cao tốc: xe sau rất dễ đâm.'),
        (P3, 'Nhả ga, để khoảng cách giãn lại', 'Không phanh gấp, không đua. Nhả ga vài giây là đủ khoảng cách an toàn trở lại.')]
LUAT = ('Bị tạt đầu: giãn khoảng cách, đừng đua',
        '• Trên 80 – 100 km/h: cách xe trước tối thiểu 70 m.\n• Không phanh gấp, không cản trở xe phía sau.\n• Không chạy quá tốc độ tối đa trên biển.',
        'Thông tư 38/2024/TT-BGTVT · Điều 11 · Luật TTATGTĐB 2024')
ket('BỊ TẠT ĐẦU CAO TỐC: LÀM GÌ?', ROADS, {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v41.json', B=B)
