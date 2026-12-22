"""Bài 39: vá bản _5 (hoặc mới hơn) theo yêu cầu 19/12/2026: vạch làn xe buýt màu TRẮNG (app chỉ kẻ màu vàng).
Đặt lên vạch vàng một dải `ramp` có mép trái trắng: liền ở đoạn cấm cắt, đứt ở đoạn được sang. Chữ "vạch vàng liền" đổi thành "vạch liền".
python va39b.py <bản vào.json> <ra.json>"""
import json, sys
from gen_common import *

S = json.load(open(sys.argv[1], encoding='utf8'))
va = []
R = sorted((r for r in S['roads'] if r['busA'] == 'inner'), key=lambda r: r['a'])      # v2 (vạch đứt) ở trên, v1 (vạch liền) ở dưới
dut, lien = R[0], R[1]
u = lien['medW'] / 2 + 3.5                                                             # tim vạch làn xe buýt
for a, b, kieu in ((dut['a'], lien['a'], 'dash'), (lien['a'], lien['b'], 'solid')):
    va.append(obj('ramp', u + .32, (a + b) / 2, 0, w=1, len=b - a, ang0=0, ang=0, edgeL=kieu, edgeR='none', edgeW=.3, edgeWL=0, shoulder=0,
                  verge='none', gore=0, island=False))
    va[-1]['id'] = f'va_buyt_{kieu}'
S['objs'] = va + [o for o in S['objs'] if not o['id'].startswith('va_buyt')]
for z in S['zooms']:
    z['caption'] = z['caption'].replace('VẠCH VÀNG LIỀN', 'VẠCH LIỀN')
for p in S['popups']:
    p['body'] = p['body'].replace('vạch vàng liền', 'vạch liền')
save(S, sys.argv[2])
