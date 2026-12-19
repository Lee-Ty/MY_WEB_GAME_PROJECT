"""Bài 38: vá bản _4 thành _5 (người dùng yêu cầu 19/12/2026). TH3: xe làn trái qua rồi vẫn CHỜ tới khi cách đủ 55 m mới xi nhan sang làn;
thước đo tới xe làn trái đỏ khi thiếu, xanh khi đủ. Sang làn xong giữ dưới 80 km/h tới khi cách trên 70 m mới tăng tốc (mức 80 – 100 km/h).
TH1, TH2 giữ nguyên; phần LUẬT NÓI GÌ lùi lại đúng bằng quãng TH3 dài thêm.
python va38.py <bản _4.json> <ra.json>"""
import json, sys
from cao_toc import *

S = json.load(open(sys.argv[1], encoding='utf8'))
T3, T4 = [c['t'] for c in S['cuts']][2:4]
G = {v['id']: v for v in S['vehicles']}
v70, v100 = 70 / 3.6, 100 / 3.6
Y0 = G['r3']['pts'][0]['y']
QUA = 3.7                                             # giây xe làn trái ngang xe chính
DU = QUA + (55 + 4.4) / (v100 - v70)                  # giây cách đủ 55 m (đuôi xe kia tới mũi xe mình)
SANG = round(DU + 1.2, 2)                             # nhìn thấy thước xanh một nhịp rồi mới lấn sang
y = lambda t: round(Y0 - v70 * t, 2)
f = G['l3_f']; f['pts'] = [P(L1, round(Y0 + (v100 - v70) * QUA, 2), 100), P(L1, -700, 100)]
r = G['r3']; YG = y(SANG)
r['name'] = 'TRƯỜNG HỢP 3: chờ xe làn trái cách đủ 55 m mới sang làn'
r['pts'] = [P(L2, Y0, 70), P(L2, y(SANG - 2.2), 70, sig='L'), P(L2, YG, 70, sig='L'), P(L1, YG - 32, 76, sig='L'), P(L1, YG - 85, 79), P(L1, YG - 130, 90), P(L1, -700, 92)]
r['fx'] = [thuoc(T3 + .5, 3.0, 'l3_tk', 'xanh', chu='CÁCH XE TẢI'), nhin(T3 + .4, 3.8, 'guong', 'left'),
           thuoc(T3 + QUA + 1.0, DU - QUA - 1.0, 'l3_f', 'do', chu='XE LÀN TRÁI'), thuoc_chuan(T3 + QUA + 2.6, SANG + .1 - QUA - 2.6, 55),
           thuoc(T3 + DU, 1.3, 'l3_f', 'xanh', chu='XE LÀN TRÁI'),
           noi(T3 + QUA + 1.4, 'Qua rồi nhưng còn gần quá, chờ đã.', 'think', 'bl', 2.6), noi(T3 + DU + .1, 'Đủ xa rồi, sang làn.', 'say', 'bl', 2.0),
           fx('v', T3 + SANG + 1.9, 3.0)]
P3 = round(T3 + SANG + 3.6, 2)
d = round(P3 + 3.6 - T4, 2)                           # phần cuối lùi lại bấy nhiêu
PO = {p['id']: p for p in S['popups']}
PO['p3'].update(t=P3, title='Xe làn trái cách 55 m mới sang', body='Xe kia qua rồi vẫn chờ đủ khoảng cách. Xi nhan, nhìn gương, sang làn rồi mới vượt xe tải.')
PO['p4']['t'] = round(PO['p4']['t'] + d, 2)
PO['p4']['body'] = PO['p4']['body'].replace('nhìn gương, xi nhan, đủ khe trống.', 'nhìn gương, xi nhan, cách đủ xa xe bên đó.')
S['cuts'][3]['t'] = round(T4 + d, 2); S['score']['t'] = round(S['score']['t'] + d, 2); S['rec']['to'] = round(S['rec']['to'] + d, 2)
z = next(z for z in S['zooms'] if z['id'] == 'z3'); z.update(t=round(T3 + .4, 2), dur=3.8)
S['camera']['cues'] += [dict(bam(T3 + QUA + .6, 15.5, 'r3'), trans=1.4), dict(bam(T3 + SANG + 1.6, 21, 'r3'), trans=1.4)]
save(S, sys.argv[2]); print(dict(DU=round(T3 + DU, 2), SANG=T3 + SANG, P3=P3, lui=d, END=S['rec']['to']))
