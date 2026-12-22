import json
files = [
 'data/video_mau/video24_buon_ngu_tren_cao_toc.json',
 'data/video_mau/video25_lan_sap_ket_thuc.json',
 'data/video_mau/video26_den_xanh_phia_truoc_un.json',
]
errors=[]
for f in files:
    s=json.load(open(f,encoding='utf-8-sig'))
    ids=[v['id'] for v in s['vehicles']]
    if len(ids)!=len(set(ids)): errors.append(f+' duplicate vehicle IDs')
    if s['mainId'] not in ids: errors.append(f+' missing main vehicle')
    if len(s['title'])>30: errors.append(f+' title too long')
    if any(p['t']+p['dur']>s['rec']['to']+.05 for p in s['popups']): errors.append(f+' popup after end')
    if len([c for c in s['cuts'] if c['label'].startswith('TRƯỜNG HỢP')])!=3: errors.append(f+' wrong case count')
    if any(v.get('rec') for v in s['vehicles']): errors.append(f+' has manual record')
    print(f, '|', len(ids),'xe |',len(s['objs']),'vật |',s['rec']['to'],'giây |',s['title'])
print('STATIC:', 'PASS' if not errors else 'FAIL '+repr(errors))
