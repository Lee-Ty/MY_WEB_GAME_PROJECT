"""Bài 51: vá bản _2 thành _3 (người dùng yêu cầu 27/12/2026):
- hai khe mở dải phân cách (medOpen): vạch vàng hai bên là NÉT ĐỨT, app vẫn kẻ liền qua khe;
- miệng hẻm không có vạch mép đường trắng chạy ngang.
Phủ nhựa (`ramp`) lên đoạn vạch sai, ở khe mở thì kẻ lại từng nét đứt. Vật hẻm (`ramp` xoay 90 độ) phải đứng trước miếng phủ.
python va51.py <bản _2.json> <ra.json>"""
import json, sys
from gen_common import *

S = json.load(open(sys.argv[1], encoding='utf8'))
r = next(r for r in S['roads'] if r.get('medOpen'))
hem = next(o for o in S['objs'] if o['k'] == 'ramp' and o['r'] == 90)
NHUA = dict(ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.1, edgeWL=0, shoulder=0, verge='none', gore=0, island=False)
W, X = r['openW'], r['medW'] / 2 + .17                   # bề rộng khe; tim vạch vàng sát dải phân cách
DAI, NET, N = W - .3, 1.3, 3                             # đoạn phủ nhựa; mỗi nét dài 1,3 m; 3 nét, khoảng hở đều nhau
BUOC = NET + (DAI - N * NET) / (N + 1)
va = []
for y in (float(v) for v in r['medOpen'].split(',')):
    for sd in (1, -1):
        va.append(obj('ramp', sd * X, y, 0, w=1, len=DAI, **NHUA))
        # nét đứt = vạch mép phải của một dải ngắn, dày .13 như vạch app kẻ (vạch mép nằm cách tim dải .32)
        va += [obj('ramp', round(sd * X - .32, 3), round(y + (k - (N - 1) / 2) * BUOC, 2), 0, w=1, len=NET, **dict(NHUA, edgeR='solid', edgeW=.13, edgeCol='yellow')) for k in range(N)]
MEP = r['medW'] / 2 + r['lanes'] * 3.5 + .4 - .35        # tim vạch mép trắng bên phải
va.append(obj('ramp', MEP, hem['y'], 0, w=1, len=hem['w'], **NHUA))
for k, o in enumerate(va):
    o['id'] = f'va_vach{k}'
i = S['objs'].index(hem) + 1
S['objs'][i:i] = va
save(S, sys.argv[2])
