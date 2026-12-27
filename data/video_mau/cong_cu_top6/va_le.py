"""Vá bài 7 và 40 (22/12/2026): xe máy không cán góc lề, không chạy lấn mép cỏ. python va_le.py → b7.json, b40.json"""
import json, copy
from gen_common import ROOT
V = ROOT + '/data/video_mau/'
S = json.load(open(V + 'video7_lan_phai_muon_di_thang_3.json', encoding='utf8'))
for v in S['vehicles']:
    if v['id'] in ('l1_mr0', 'l2_mr0', 'l3_mr0', 'l3_mr1'):
        i = next(i for i, p in enumerate(v['pts']) if abs(p['x'] - 9.6) < .1); g = v['pts'][i]
        v['pts'][i:i + 1] = [dict(copy.deepcopy(g), x=x, y=y, v=t) for x, y, t in ((6.1, 8.6, 20), (7.4, 6.2, 18), (10, 5.3, 18))]
json.dump(S, open('b7.json', 'w', encoding='utf8'), ensure_ascii=False)
S = json.load(open(V + 'video40_xe_tai_bo_lan_trai_9.json', encoding='utf8'))
for v in S['vehicles']:
    if v['id'] == 'l1_m':
        for p in v['pts']:
            if abs(p['x'] - 6) < .1: p['x'] = 5.6
json.dump(S, open('b40.json', 'w', encoding='utf8'), ensure_ascii=False)
