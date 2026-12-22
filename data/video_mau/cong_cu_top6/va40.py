"""Bài 40 bản 9, vá từ bản 8 (22/12/2026, theo yêu cầu người dùng):
- bỏ cây xăng (lối vào + tòa nhà), trồng cây vào chỗ trống; xe máy TH3 đi thẳng, không rẽ vào cây xăng;
- thêm nhiều xe ngược chiều ở cả 3 trường hợp (ô tô, xe tải, xe khách ở làn ô tô; xe máy ở làn xe máy);
- TH2: lấn làn ngay sau một xe ngược chiều, xe ngược chiều tiếp theo nháy đèn, còi, phanh gấp, né sang phải;
  xe chính chui về làn sát đầu xe tải, xe tải phải phanh. TH3 và phần sau lùi 1,2 giây.
Chạy: python va40.py vao.json ra.json"""
import json, sys, copy

S = json.load(open(sys.argv[1], encoding='utf8'))
D = 1.2            # TH2 dài thêm
TU = 20.0          # mọi mốc >= TU lùi D

# ---------- dời giờ TH3 và phần sau ----------
f = lambda x: x if not x or x < TU else round(x + D, 3)
for p in S['popups']: p['t'] = f(p['t'])
for z in S['zooms']: z['t'] = f(z['t'])
for c in S['camera']['cues']: c['t'] = f(c['t'])
for c in S['cuts']: c['t'] = f(c['t'])
S['score']['t'] = f(S['score']['t'])
for v in S['vehicles']:
    v['start'] = f(v['start'])
    for k in ('brakeAt', 'brakeTo', 'hideAt', 'hlFrom', 'hlTo', 'skidFrom', 'skidTo'):
        if v.get(k): v[k] = f(v[k])
    for q in v.get('fx') or []: q['t'] = f(q['t'])
S['rec']['to'] = round(S['rec']['to'] + D, 3)
T3 = next(c['t'] for c in S['cuts'] if c['id'] == 'c3')

# ---------- bỏ cây xăng ----------
S['objs'] = [o for o in S['objs'] if not (o['k'] in ('driveway', 'building'))]
mau_cay = next(o for o in S['objs'] if o['k'] == 'tree')
for i, (x, y, s) in enumerate([(13.5, -64, 1.04), (21, -71, .92), (16.5, -79, 1.16), (27, -66, .8), (30, -80, 1.0)]):
    c = copy.deepcopy(mau_cay); c.update(id=f'otree_x{i}', x=x, y=y, size=s); S['objs'].append(c)

VE = {v['id']: v for v in S['vehicles']}
mau_ng = VE['l1_ng']


def P(x, y, v, sig=''):
    return dict(x=x, y=y, v=v, wait=0, sig=sig)


def ng(id, t0, y0, v=50, type='car', color='#f2f3f5', x=-1.75, pts=None, fx=None, **kw):
    """Xe ngược chiều (đi về phía y dương)."""
    d = copy.deepcopy(mau_ng)
    d.update(id=id, name='xe ngược chiều', type=type, color=color, start=t0, v0kmh=v, fx=fx or [],
             pts=pts or [P(x, y0, v), P(x, 200, v)])
    d.update(kw)
    return d


def fxx(type, t, dur, **kw):
    d = dict(type=type, t=round(t, 2), dur=dur, snd=''); d.update(kw); return d


MOTO = -4.4
moi = []
# ---------- TH1: dòng xe ngược chiều ----------
moi += [ng('l1_ng2', .35, -93.3, 50, 'car', '#2b2f36'),
        ng('l1_ng3', .35, -124.8, 40, 'moto', '#3f6fb5', MOTO),
        ng('l1_ng4', .35, -175.6, 45, 'truck', '#4f7a5a'),
        ng('l1_ng5', .35, -264.9, 38, 'moto', '#b23b3b', MOTO),
        ng('l1_ng6', .35, -330, 45, 'bus', '#e0a526')]
# l1_ng cũ (ô tô trắng) gặp xe chính ở giây 9,7

# ---------- TH2: lấn làn, suýt đối đầu ----------
T2 = 11.4
del VE['l2_ng']['fx'][:]
VE['l2_ng'].update(id='l2_ngA', skid='off', brakeAt=0, brakeTo=0)   # xe vừa qua thì lấn ra
VE['l2_ng']['pts'] = [P(-1.75, -8, 50), P(-1.75, 200, 50)]
B = ng('l2_ng', T2, -193.9, 50, 'car', '#c9ccd2',
       pts=[P(-1.75, -193.9, 50), P(-1.75, -124, 50), P(-3.6, -110, 48), P(-3.6, -96, 30), P(-1.75, -72, 40), P(-1.75, 200, 45)],
       skid='on', skidFrom=0, skidTo=0, brakeAt=17.3, brakeTo=19.7,
       fx=[fxx('flash', 16.3, 1.9, mode='high', bright=1), fxx('horn', 16.5, 1.7),
           fxx('phanh', 17.3, 1.35, text='PHANH GẤP!'),
           fxx('talk', 19.0, 1.8, text='Suýt đâm nhau rồi!', style='angry', side='tl', size=1, dx=0, dy=0)])
moi += [B,
        ng('l2_ngC', T2, -224, 50, 'car', '#30343b', skid='on', skidFrom=0, skidTo=0, brakeAt=17.5, brakeTo=19.9),
        ng('l2_ngD', T2, -300, 45, 'bus', '#e0a526'),
        ng('l2_ngE', T2, -120, 40, 'moto', '#3f6fb5', MOTO),
        ng('l2_ngF', T2, -330, 38, 'moto', '#6d4fa0', MOTO)]
tk = VE['l2_tk']
tk.update(skid='off', brakeAt=18.35, brakeTo=18.95)
tk['fx'] = [fxx('horn', 18.5, 1.0)]
r2 = VE['r2']
for q in r2['fx']:
    if q['type'] == 'x': q['t'] = 18.4
P2 = 19.8
p2 = next(p for p in S['popups'] if p['id'] == 'p2')
p2.update(t=P2, title='Đè vạch liền kép, suýt đối đầu',
          body='Vạch liền kép không được đè. Lấn sang chiều ngược lại, suýt đâm trực diện xe tới.')

# ---------- TH3: xe máy đi thẳng, thêm xe ngược chiều ----------
VE['l3_m']['pts'] = [P(4.35, -26, 50), P(4.35, -900, 50)]
VE['l3_m']['v0kmh'] = 50
moi += [ng('l3_ng2', T3, -88.6, 50, 'car', '#2b2f36'),
        ng('l3_ng3', T3, -120, 40, 'moto', '#3f6fb5', MOTO),
        ng('l3_ng4', T3, -169.5, 45, 'truck', '#7a5a3c'),
        ng('l3_ng5', T3, -245.4, 50, 'car', '#8a2f2f'),
        ng('l3_ng6', T3, -265, 40, 'moto', '#b23b3b', MOTO),
        ng('l3_ng7', T3, -387.5, 45, 'bus', '#e0a526')]
# l3_ng cũ gặp xe chính ở giây 35,8

S['vehicles'] += moi
json.dump(S, open(sys.argv[2], 'w', encoding='utf8'), ensure_ascii=False, indent=1)
print('T3', T3, 'rec.to', S['rec']['to'], 'xe', len(S['vehicles']))
