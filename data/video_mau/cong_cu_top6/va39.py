"""Bài 39: vá bản _4 thành _5 (người dùng yêu cầu 19/12/2026): chỗ quay đầu là nét đứt.
App kẻ vạch vàng sát dải phân cách liền qua cả khe mở (medOpen). Phủ nhựa lên đoạn đó rồi kẻ lại từng nét đứt bằng vật `chevron` vàng rất hẹp.
python va39.py <bản _4.json> <ra.json>"""
import json, sys
from gen_common import *

S = json.load(open(sys.argv[1], encoding='utf8'))
r = next(r for r in S['roads'] if r.get('medOpen'))
Y, W = float(r['medOpen']), r['openW']
X = r['medW'] / 2 + .17                                  # tim vạch vàng sát dải phân cách
va = []
for sd in (1, -1):
    va.append(obj('ramp', sd * (X - .43), Y, 0, w=1, len=W - .3, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.1, edgeWL=0, shoulder=0,
                  verge='none', gore=0, island=False))
    va += [obj('chevron', sd * X, round(Y - W / 2 + 1.25 + 2.5 * k, 2), 0, w=.02, w2=.02, len=1.3, style='slash', color='yellow') for k in range(int(W / 2.5))]
for k, o in enumerate(va):
    o['id'] = f'va_net{k}'
S['objs'] = va + S['objs']
for z in S['zooms']:
    if z['id'] == 'z2': z['px'] = 31
    if z['id'] == 'z3': z['px'] = 32
save(S, sys.argv[2])
