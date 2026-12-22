"""Vá bài 45 bản 4 → bản 5 (22/12/2026, góp ý người dùng): thêm dấu hiệu cao tốc (giá long môn CT.01 và tốc độ 100/60, biển Đường cao tốc, biển số điện thoại khẩn cấp),
vệt bánh phanh gấp khi nổ lốp, bỏ chữ BỤP trong bong bóng. Thước xéo và ngôi sao BỤP sửa trong app (nolop.js).
Chạy: python va45.py [ra.json]"""
import sys, json
from gen_common import *
from bien import *

S = json.load(open(ROOT + '/data/video_mau/video45_no_lop_cao_toc_4.json', encoding='utf8'))
B = KhoBien()
R, YG, YG2 = 13.2, -25, 214                          # nửa bề rộng giá; giá ngay trước chỗ xe dừng; giá phía dưới (thấy khi camera hạ xuống ở TH3)
moi = [gia_long_mon(-R, R, YG, bang_ghep(B, 'xct45', 'CT.01', bien_cao_toc(), 4.6, 8.8, 0)),
       gia_long_mon(-R, R, YG2, bang_ghep(B, 'xtd45', 'TỐI ĐA 100, TỐI THIỂU 60', bien_toc_do(), 5.5, 7.4, 0)),
       sign('I.437', '', 14.8, -3, 3.4), sign('IE.470', '', 14.8, 24, 3.4)]
for i, o in enumerate(moi): o['id'] = f'o45m{i}'
S['objs'] += moi
S['custom'], S['signImg'] = (S.get('custom') or []) + B.custom, dict(S.get('signImg') or {}, **B.img)
for v in S['vehicles']:
    if v['id'] not in ('r1', 'r2', 'r3'): continue
    no = next(f for f in v['fx'] if f['type'] == 'nolop')
    v['skid'], v['skidFrom'], v['skidTo'] = 'on', round(no['t'], 2), 0
    for f in v['fx']:
        if f['type'] == 'talk': 
            if 'BỤP! ' in f['text']: f['text'], f['dx'] = f['text'].replace('BỤP! ', ''), -50
json.dump(S, open(sys.argv[1] if len(sys.argv) > 1 else 'canh.json', 'w', encoding='utf8'), ensure_ascii=False)
