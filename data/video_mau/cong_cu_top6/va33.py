"""Bài 33: vá bản _4 thành _5 (người dùng yêu cầu 18/12/2026). Xe, nhịp, popup giữ nguyên.
1. Lỗi map: làn khẩn cấp hết ngay đầu đoạn vát nên lộ nền lề màu be; thêm mặt nhựa nở dần theo hộ lan.
2. Bộ biển lối ra theo bài 18: bảng LỐI RA, cự ly 100 m, GIẢM TỐC ĐỘ, tối đa 60 rồi 40 (biển phụ LỐI RA), biển LỐI RA ở mũi.
python va33.py <bản _4.json> <ra.json>"""
import json, sys
from gen_common import *
from bien import KhoBien, bang, bang_loi_ra, bien_cu_ly

S = json.load(open(sys.argv[1], encoding='utf8'))
O = S['objs']
yT, yD = 135, 105                       # đầu đoạn vát, hết đoạn vát (mũi lối ra ở y=0)
nhua = obj('ramp', 10.875, 120, 2.0, w=4.6, w1=2.5, len=30.6, ang0=0, ang=0, edgeL='none', edgeR='none', edgeW=.18, edgeWL=0,
           shoulder=0, verge='none', gore=0, island=False)
nhua['id'] = 'va_nhua'
i = next(k for k, o in enumerate(O) if o['k'] == 'ramp' and abs(o['w'] - 5.06) < .01)      # lớp nền của làn giảm tốc
O.insert(i, nhua)

B = KhoBien()
B.them('xbenluc', 'LỐI RA', 'Bảng chỉ dẫn lối ra', bang_loi_ra('BẾN LỨC', ['TT. BẾN LỨC', 'TT. ĐỨC HÒA']))
B.them('xcl100', '100 m', 'Cự ly 100 m', bien_cu_ly('100 m'))
B.them('xloira', 'LỐI RA', 'Lối ra', bang([('LỐI RA', 104, 140), ('EXIT', 84, 250)], mui_ten=True))
S['custom'] = (S.get('custom') or []) + B.custom
S['signImg'] = {**(S.get('signImg') or {}), **B.img}
BIEN = [('xbenluc', 16.3, 262, 7.8, {}), ('xcl100', 15.2, yT + 100, 4.8, {}), ('IE.473', 15.7, 215, 5.8, {}),
        ('P.127', 15.0, 195, 4.2, dict(value='60', plate='LỐI RA')), ('P.127', 16.4, 74, 4.2, dict(value='40', plate='LỐI RA')),
        ('xloira', 16.4, 22, 5.6, {})]
for k, (sid, x, y, c, kw) in enumerate(BIEN):
    o = sign(sid, '', x, y, c); o.update(kw); o['id'] = f'va_bien{k}'
    O.append(o)
S['zooms'] += [zoom('z4', 14.9, 2.1, 16.4, 75, mag=1.45, caption='LỐI RA: TỐI ĐA 40', color='#ffd21f', px=27, py=30, size=32),
               zoom('z5', 36.6, 2.2, 15.0, 196, mag=1.45, caption='LỐI RA: TỐI ĐA 60', color='#ffd21f', px=27, py=30, size=32)]
json.dump(S, open(sys.argv[2], 'w', encoding='utf8'), ensure_ascii=False)
