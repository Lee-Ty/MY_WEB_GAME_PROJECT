"""Bài 37: vá bản _6 thành _7 (người dùng yêu cầu 18/12/2026): chỗ mở dải phân cách để quay đầu có vạch vàng ĐỨT.
App kẻ hai vạch vàng liền cạnh dải phân cách chạy suốt qua chỗ mở; phủ các miếng nhựa ngắn lên để vạch thành nét đứt.
Chạy trong thư mục cong_cu_top6: python va37.py <bản _6.json> <ra.json>"""
import json, sys
from gen_common import *

S = json.load(open(sys.argv[1], encoding='utf8'))
NET, SO = 1.5, 3                                   # dài mỗi nét (m), số nét trong chỗ mở
r = next(r for r in S['roads'] if r['id'] == 'v1')
yo, W, u = float(r['medOpen']), r['openW'], r['medW'] / 2 + .17      # u: vị trí vạch vàng (roads.js)
ho = (W - NET * SO) / (SO + 1)
for sd in (-1, 1):
    for i in range(SO + 1):
        o = obj('ramp', round(r['c'] + sd * u, 3), round(yo - W / 2 + ho / 2 + i * (ho + NET), 3), 0, w=1, w1=0, len=round(ho, 3), ang0=0, ang=0,
                edgeL='none', edgeR='none', edgeW=.15, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
        o['id'] = f"va_dut{'p' if sd > 0 else 't'}{i}"
        S['objs'].append(o)
json.dump(S, open(sys.argv[2], 'w', encoding='utf8'), ensure_ascii=False)
