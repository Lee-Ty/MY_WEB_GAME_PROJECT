"""Rút bài 37 (_3 -> _4) dưới 55 giây: TH3 bớt 1,8 giây xe chờ quay đầu (18/12/2026).
Xe ngược chiều l3_d1, l3_d2 xuất phát xa hơn 1,8 giây đường, xe chính quay đầu sớm 1,8 giây; mọi mốc sau lùi lên."""
import json, sys, re
D = 1.8
src, dst = sys.argv[1], sys.argv[2]
S = json.load(open(src, encoding='utf8'))
code = open(sys.argv[3], encoding='utf8').read()
exec(re.search(r'(def doi_gio.*?)\n\n\n', code, re.S).group(1))
V = {v['id']: v for v in S['vehicles']}
go = next(p['go'] for p in V['r3']['pts'] if p.get('go'))
doi_gio(S, go, D)
for vid in ('l3_d1', 'l3_d2'):
    p = V[vid]['pts'][0]; p['y'] = round(p['y'] + D * V[vid]['v0kmh'] / 3.6, 3)
for q in V['r3']['fx']:
    if q['type'] == 'look' and q.get('kieu') == 'truoc': q['t'] = round(q['t'] - D, 3)
z3 = next(z for z in S['zooms'] if z['id'] == 'z3'); z3['t'] = round(z3['t'] - .6, 3); z3['dur'] = 2.0
json.dump(S, open(dst, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('go', go, '->', go - D, 'rec.to', S['rec']['to'])
