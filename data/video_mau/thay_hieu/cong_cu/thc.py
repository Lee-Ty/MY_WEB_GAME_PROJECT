"""Hàm chung cho bài riêng 11 – 15 của Thầy Hiếu: khung bàn đạp, nhãn popup, xe nền phố, lưu cảnh."""
import t20
from t20 import *
import chung_xe_may as cx
from chung_xe_may import dong, bo, dung, MCOL, NGA
from th5 import toi, U, k

t20.DP = 3.5
GAP3 = 3.75
LUATK = ('✗ TRƯỜNG HỢP 1 · SAI LUẬT', '✗ TRƯỜNG HỢP 2 · SAI LUẬT', '✓ TRƯỜNG HỢP 3 · ĐÚNG LUẬT')
CACHK = ('✗ TRƯỜNG HỢP 1 · SAI CÁCH', '✗ TRƯỜNG HỢP 2 · SAI CÁCH', '✓ TRƯỜNG HỢP 3 · ĐÚNG CÁCH')


def sua_(mau, nhan=LUATK, toc=True, vol=.42):
    def f(S):
        for p, q in zip(S['popups'], nhan): p['kicker'] = q
        S['popups'][-1]['dur'] = 5.6
        if nhan is CACHK: S['popups'][-1]['law'] = ''
        S['tuaDe']['mau'] = mau
        for v in S['vehicles']: v['showSpeed'] = toc and v['id'] in ('r1', 'r2', 'r3')
    return f


def xong(vol=.42, offY=3):
    S = json.load(open('canh.json', encoding='utf8')); S['crash']['vol'] = vol; S['camera']['offY'] = offY; save(S, 'canh.json')


def nguoc(n, t0, v=38, tu=-170, den=70):
    """Ba dòng xe ngược chiều trên đường 2 làn mỗi chiều."""
    return dong(n + '_e', t0, 'v', -1.75, 1, v, tu, den, 18, ('car', 'pickup', 'car'), xa=185) + dong(n + '_f', t0, 'v', -3.5, 1, v - 2, tu, den, 12, lech=.06, xa=185) + dong(n + '_g', t0, 'v', -5.3, 1, v - 3, tu, den, 17, ('car', 'moto'), lech=.1, xa=185)


def dap(id, t, dai, xe_, moc, chu, chu2='', t2=None, tot=False, px=50, py=79, **kw):
    z = zoom(id, round(t, 2), round(dai, 2), 0, 0, caption=chu, color='#2fd17a' if tot else '#ffd21f', px=px, py=py, size=36, target=xe_)
    z.update(nhin='bandap', moc=[[round(a, 2), b, c] for a, b, c in moc], chu2=chu2, tot=tot, tieng='' if tot else 'canh', **kw)
    if t2 is not None: z['t2'] = round(t2, 2)
    return z
