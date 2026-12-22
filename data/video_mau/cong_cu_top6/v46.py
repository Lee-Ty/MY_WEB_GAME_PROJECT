"""Video 46 — Quốc lộ vắng, xe phía sau nháy đèn bấm còi xin vượt (reel Lái Lụa 3454686864704731, 44K view).
Quốc lộ 1 làn mỗi chiều, tim đường vạch đứt (được vượt). Xe chính là xe BỊ vượt. Xe xanh phía sau chạy nhanh hơn, xin vượt.
TH1 cứ chạy giữa đường, đè tim: xe xanh không vượt được. TH2 đã về làn nhưng thấy bị vượt lại đạp ga: xe xanh kẹt ở làn ngược chiều.
TH3 xi nhan phải, giảm tốc, đi sát bên phải: xe xanh vượt gọn."""
import math
from t20 import *

LANE = 1.75
XANH = '#1f62c4'


def ramp(x, y, length, **kw):
    d = dict(w=7.2, len=length, ang0=0, ang=0, edgeL='solid', edgeR='solid', edgeW=0.15, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
    d.update(kw)
    return obj('ramp', x, y + length / 2, 0, **d)


Y0, Y1 = -1100, 200
OBJS = [ramp(0, Y0, Y1 - Y0, shoulder=1.0), ramp(-.01, Y0, Y1 - Y0, w=.02, edgeL='dash', edgeR='none', edgeW=.16)]
for k in range(260):
    y = Y1 - (k * 37 % (Y1 - Y0))
    sd = 1 if k % 2 else -1
    OBJS.append(obj('tree', sd * (8 + (k * 13 % 30)), y, 0, size=round(.8 + (k % 5) * .12, 2)))
for i, yb in enumerate(range(Y0, Y1, 11)):
    OBJS.append(obj('field', 13.5, yb + 5.5, 0, w=12, len=11, rows='h', shade=i % 2, dike=.4))
V = []


def nguoc(n, t0, y0=-420, v=70, **kw):
    return veh(f'{n}_ng', 'xe tải ngược chiều', 'truck', '#7d8590', t0, [P(-LANE, y0, v), P(-LANE, Y1, v)], keep=False, **kw)


def xin(t):
    return [fx('flash', t, 1.4, mode='high', bright=1), fx('horn', t + .2, .6), fx('horn', t + 1.0, .6)]


# ---------- TH1: chạy giữa đường ----------
V.append(veh('r1', 'TRƯỜNG HỢP 1: chạy giữa đường, không nhường', 'car', CHINH, 0, [P(.5, 0, 60), P(.5, Y0, 60)], main=True, keep=False,
             fx=[noi(4.2, 'Đường của tôi, cứ chạy!', 'think', 'tl'), fx('x', 7.6, 3.0)]))
V.append(veh('l1_x', 'xe xanh xin vượt', 'car', XANH, 0, [P(LANE, 34, 80), P(LANE, -46, 62), P(LANE, Y0, 60)], keep=False,
             fx=xin(2.6) + xin(5.2) + [noi(5.6, 'Chạy giữa đường, vượt kiểu gì!', 'angry', 'bl', 2.4)]))
V.append(nguoc('l1', 2.0))
P1 = 9.2
# ---------- TH2: về làn nhưng tăng tốc khi bị vượt ----------
T2 = P1 + GAP
V.append(veh('r2', 'TRƯỜNG HỢP 2: bị vượt thì đạp ga', 'car', CHINH, T2,
             [P(LANE, 0, 60), P(LANE, -60, 60), P(LANE, -80, 70), P(LANE, -110, 80), P(LANE, Y0, 80)], main=True, keep=False,
             fx=[noi(T2 + 4.0, 'Vượt tôi à? Đâu dễ!', 'angry', 'tl'), fx('x', T2 + 8.8, 3.0)]))
V.append(veh('l2_x', 'xe xanh xin vượt', 'car', XANH, T2,
             [P(LANE, 30, 80), P(LANE, -30, 80, sig='L'), P(-LANE, -52, 82, sig='L'), P(-LANE, -150, 84), P(-LANE, -178, 66, sig='R'), P(LANE, -205, 56),
              P(LANE, Y0, 70)], keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=T2 + 6.4, brakeTo=T2 + 7.6,
             fx=xin(T2 + 1.6) + [noi(T2 + 6.6, 'Nó còn đạp ga, xe tới rồi!', 'angry', 'bl', 2.4)]))
V.append(nguoc('l2', T2 + .6, -450, 72, fx=[fx('flash', T2 + 6.0, 1.6, mode='high', bright=1), fx('horn', T2 + 6.2, 1.2)]))
P2 = T2 + 10.4
# ---------- TH3: xi nhan phải, giảm tốc, nhường ----------
T3 = P2 + GAP
V.append(veh('r3', 'TRƯỜNG HỢP 3: xi nhan phải, giảm tốc, nhường', 'car', CHINH, T3,
             [P(LANE, 0, 60), P(LANE, -40, 60, sig='R'), P(2.5, -60, 52, sig='R'), P(2.6, -90, 48), P(2.5, -150, 50), P(LANE, -190, 60), P(LANE, Y0, 62)],
             main=True, keep=False, fx=[nhin(T3 + .6, 4.2, 'guong', 'left'), fx('v', T3 + 7.6, 3.0)]))
V.append(veh('l3_x', 'xe xanh xin vượt', 'car', XANH, T3,
             [P(LANE, 30, 80), P(LANE, -32, 80, sig='L'), P(-LANE, -54, 82, sig='L'), P(-LANE, -98, 84, sig='R'), P(LANE, -124, 82), P(LANE, Y0, 80)], keep=False,
             fx=xin(T3 + 1.6) + [noi(T3 + 6.4, 'Cảm ơn nhé!', 'say', 'bl', 2.0)]))
V.append(nguoc('l3', T3 + 2.6, -520, 70))
P3 = T3 + 9.4
T4 = P3 + GAP
ZM = 26
CUES = [bam(0, ZM, 'r1'), bam(T2, ZM, 'r2'), bam(T3, ZM, 'r3')]
ZOOMS = [khung_nguy('z1', 2.8, 2.2, 'l1_x', 'XE SAU NHÁY ĐÈN, XIN VƯỢT', px=27, py=30),
         khung_nguy('z2', T2 + 5.0, 2.4, 'l2_ng', 'XE NGƯỢC CHIỀU ĐANG TỚI', px=27, py=30),
         nhin_sau('z3', T3 + .6, 4.2, 'l3_x', 'chuyen_trai', 'XE XIN VƯỢT')]
POPS = [(P1, 'Cứ chạy giữa đường, không nhường', 'Đè tim đường thì xe sau không có chỗ vượt, dễ bị ép vượt ẩu hoặc bám đuôi.'),
        (P2, 'Bị vượt thì đạp ga lên', 'Xe xin vượt bị kẹt ở làn ngược chiều, xe tải lao tới: suýt đối đầu.'),
        (P3, 'Xi nhan phải, giảm tốc, đi sát phải', 'Xe sau vượt gọn trong vài giây. Mình không mất gì, cả hai đều an toàn.')]
LUAT = ('Có xe xin vượt: nhường đường',
        '• Đi về bên phải phần đường xe chạy.\n• Giảm tốc độ, không gây trở ngại cho xe xin vượt.\n• Không tăng tốc khi đang bị vượt.',
        'Luật TTATGTĐB 2024 (quy định vượt xe)')
ket('QUỐC LỘ, XE SAU XIN VƯỢT?', [], {}, OBJS, V, CUES, ZOOMS, T2, T3, T4, POPS, LUAT, 'v46.json',
    sua=lambda S: S['map'].update({'groundColor': '#8dbb7f', 'tiles': False}))
