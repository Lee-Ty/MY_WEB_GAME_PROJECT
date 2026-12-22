"""Các kỹ thuật điều khiển xe bằng LỊCH TRÌNH đã kiểm chứng (video 18). Mọi hàm giả định xe chạy trên đường dọc, chiều đi lên (y giảm dần).
Giờ là giây tuyệt đối của video. Làm xong luôn đo lại bằng do_xe.py, vì app bo góc và làm mượt đường đi nên có thể lệch 0,5–1 m."""
from gen_common import P, veh, fx, obj, zoom, cue

PHANH = 9.0                      # m/s², mức phanh gấp của app (brakeAt)


def chay(y0, v, t0, t):
    """Vị trí y lúc t của xe chạy đều v km/h, ở y0 lúc t0."""
    return y0 - v / 3.6 * (t - t0)


def quang_phanh(v, giay=None):
    """Mét đi được khi phanh gấp từ v km/h: trong `giay` giây, hoặc tới lúc dừng hẳn."""
    u = v / 3.6
    return u * u / 2 / PHANH if giay is None else u * giay - PHANH / 2 * giay * giay


def dam_duoi(id, name, type, color, x, t0, v, t_dam, y_dam, dai_truoc=4.4, dai_sau=7.0, phanh=.9, **kw):
    """Xe phía sau phanh không kịp, đâm đuôi xe trước đúng lúc t_dam. y_dam: tâm xe trước lúc đó.
    Chiều dài thật: ô tô 4,4; xe tải 7; xe máy 2; xe buýt 9 (TYPES trong app)."""
    y = y_dam + dai_truoc / 2 + dai_sau / 2 + quang_phanh(v, phanh) + v / 3.6 * (t_dam - phanh - t0)
    return veh(id, name, type, color, t0, [P(x, y, v), P(x, y - 900, v)], keep=False, skid='on', skidFrom=0, skidTo=0,
               brakeAt=round(t_dam - phanh, 2), brakeTo=0, **kw)


def suyt_dam(id, name, type, color, x, t0, v, t_phanh, y_truoc, ho=3.0, dai_truoc=4.4, dai_sau=7.0, **kw):
    """Xe phía sau phanh gấp, dừng cách đuôi xe trước `ho` mét (nên ≥ 3: hình vẽ phóng to nên nhìn hở ít hơn khoảng 1,7 m).
    Muốn chạy tiếp thì truyền brakeTo=giờ và keep=True."""
    y = y_truoc + dai_truoc / 2 + dai_sau / 2 + ho + quang_phanh(v) + v / 3.6 * (t_phanh - t0)
    kw.setdefault('brakeTo', 0); kw.setdefault('keep', False)
    return veh(id, name, type, color, t0, [P(x, y, v), P(x, y - 900, v)], skid='on', skidFrom=0, skidTo=0,
               brakeAt=round(t_phanh, 2), **kw)


def phanh_roi_lui(id, name, color, x, y0, t0, v, t_phanh, t_lui, lui=9, v_lui=11, **kw):
    """Phanh gấp tới đứng hẳn rồi lùi thẳng. Điểm kế tiếp nằm phía ĐUÔI xe, cùng x: app cho xe lùi và tự sáng đèn lùi.
    Trả về (xe, y lúc dừng). Cách làm: điểm quay chiều xa hơn chỗ dừng ~4,6 m vì app bo góc; chặng cuối 0 km/h và end='hide'
    để xe đứng lại đó (end='stop' làm xe giảm tốc từ rất sớm, mất cú phanh gấp)."""
    y_dung = chay(y0, v, t0, t_phanh) - quang_phanh(v)
    y_cuoi = y_dung + lui
    return veh(id, name, 'car', color, t0,
               [P(x, y0, v), P(x, (y0 + y_dung) / 2, v), P(x, y_dung - 4.6, v), P(x, y_cuoi - 2.6, v_lui), P(x, y_cuoi + 3, 0)],
               end='hide', main=True, keep=False, skid='on', skidFrom=0, skidTo=0, brakeAt=round(t_phanh, 2), brakeTo=round(t_lui, 2),
               revBeep='on', **kw), y_dung


# ---------- khoảng cách, phanh gấp, vật chắn (từ video 19; cần app từ lần 92) ----------
def thuoc(t, dai, toi, mau='do', chu='ĐANG CÁCH', **kw):
    """Thước đo thật từ đầu xe này tới đuôi xe `toi`, số mét tự nhảy. Gắn vào fx của xe PHÍA SAU. mau: 'do' thiếu, 'xanh' đủ, 'vang' mốc phải có."""
    return fx('gap', t, round(dai, 2), to=toi, mau=mau, cap=chu, **kw)


def thuoc_chuan(t, dai, met, chu='PHẢI CÁCH'):
    """Thước vàng dài cố định, app tự đặt cạnh thước thật. Cho hiện SAU thước thật khoảng 2 giây để người xem kịp so."""
    return fx('gap', t, round(dai, 2), len=met, mau='vang', cap=chu, at=.8)


def nhan_phanh(t, dai=2.2, chu='PHANH GẤP!'):
    """Nhãn cạnh xe trước đúng lúc phanh, kèm đèn phanh rực hơn. Chỉ là hình: xe vẫn phải có brakeAt."""
    return fx('phanh', t, dai, text=chu)


def phanh(t, nha=0):
    """Phanh gấp có vệt bánh: veh(..., **phanh(16.0)). nha: giờ nhả phanh để đi tiếp, 0 = đứng luôn."""
    return dict(skid='on', skidFrom=0, skidTo=0, brakeAt=round(t, 2), brakeTo=round(nha, 2))


def hang_roi(x, y_dung, t0, t1=0):
    """Ba thùng hàng chắn làn x (chiều đi lên), thùng gần nhất cách đầu xe dừng ở tâm y_dung khoảng 4 m. Hiện từ t0 tới t1 (0 = tới hết). Trả về danh sách vật.
    Cho hiện đúng lúc xe tải phía trước vừa đi qua chỗ đó, khoảng 1 giây trước khi xe sau nó phanh."""
    out = []
    for dx, dy, w, c, r in ((-.35, -7.6, 1.7, '#b98645', 12), (.75, -9.3, 1.4, '#a06d35', -18), (-.9, -10.2, 1.3, '#c99a5b', 34)):
        out.append(obj('building', x + dx, round(y_dung + dy, 2), r, w=w, len=w, color=c, sign='', style='plain'))
        out[-1].update(tOn=round(t0, 2), tOff=round(t1, 2))
    return out


def vach_v(x, y):
    """Một cặp vạch chữ V (cách nhau 5 m) ở tim làn x, chiều đi lên. Chữ '>' lệch khỏi tâm ô chữ 0,38 m nên phải bù."""
    return [obj('roadtext', round(x + .38, 2), y + d, -90, w=3, len=3, text='>', size=3.7, color='white') for d in (0, -5)]


def khung_nguy(id, t, dai, dich, chu, x=0, y=0, mag=1.9, px=22, py=21):
    """Khung phóng to báo sự cố: tiếng gõ báo nguy thay cho ting. dich: id xe hoặc 'point' (kèm x, y)."""
    z = zoom(id, round(t, 2), dai, x, y, mag=mag, caption=chu, color='#ffd21f', px=px, py=py, size=34, target=dich)
    z['tieng'] = 'canh'
    return z


def nhin(t, dai, kieu='guong', ben='left'):
    """Tài xế nhìn (fx 'look'). 'guong': chùm nhìn từ chính chiếc gương bên đó, đứng yên. 'ngoai': ngoái lại nhìn điểm mù, từ ghế lái, đứng yên.
    'truoc': nhìn phía trước, có quét. Chỉ nhìn phía trước mới quét (người dùng chốt 15/12/2026). ben: 'left' | 'right' | 'both'."""
    a0, a1, wide, far = {'guong': (14, 14, 28, 14), 'ngoai': (50, 50, 50, 9), 'truoc': (115, 165, 34, 12)}[kieu]
    return fx('look', t, round(dai, 2), side=ben, kieu=kieu, a0=a0, a1=a1, wide=wide, far=far)


# ---------- nhìn ra phía sau như thật (cần app từ lần 97) ----------
NHIN = {'lui': 'cam',                                                     # đang lùi: màn hình camera lùi
        'mo_cua': 'trai', 'chuyen_trai': 'trai', 're_trai': 'trai', 'ra_le': 'trai',   # gương cửa trái
        'mo_cua_phai': 'phai', 'chuyen_phai': 'phai', 're_phai': 'phai', 'tap_le': 'phai',
        'bam_duoi': 'trong', 'phanh': 'trong'}                             # xe ngay sau lưng: gương trong xe
TEN_NHIN = {'cam': 'CAMERA LÙI', 'trai': 'GƯƠNG TRÁI', 'phai': 'GƯƠNG PHẢI', 'trong': 'GƯƠNG GIỮA'}


def nhin_sau(id, t, dai, xe, canh, chu='CÓ XE MÁY', px=None, py=None, nguy=False):
    """Khung gương hoặc camera lùi đúng ngữ cảnh, nhìn từ xe chính. xe: id xe cần chú ý; canh: khoá trong NHIN.
    CHỈ dùng khi tài xế thật sự đang nhìn (cùng lúc fx 'look', đang lùi, sắp mở cửa, sắp chuyển làn). Tài xế không quan sát thì dùng khung_nguy.
    GIỮ KHUNG tới khi xe cần chú ý qua hẳn xe chính (xe máy qua mặt thì khung mới tắt); nhiều xe nối nhau thì `xe` là danh sách id theo thứ tự tới, ví dụ ['m3', 'm3b']; khung tự nhấn từng chiếc.
    Xe nào chạy vào gương cũng phải xuất phát trước đó, từ xa trên 60 m hoặc ngoài khung, để không hiện ra đột ngột.
    nguy=True: viền đỏ, tiếng báo nguy. Để ít nhất 2 giây; mỗi trường hợp tối đa một khung."""
    ds = [xe] if isinstance(xe, str) else list(xe)
    k = NHIN[canh]
    x, y = {'trong': (50, 17), 'phai': (75, 33)}.get(k, (25, 33))
    z = zoom(id, round(t, 2), dai, 0, 0, caption=f'{TEN_NHIN[k]}: {chu}', color='#ff4d4f' if nguy else '#2fd17a', px=px or x, py=py or y, size=34, target=ds[-1])
    z['nhin'] = k
    if len(ds) > 1:
        z['them'] = ds[:-1]
    if nguy:
        z['tieng'] = 'canh'
    return z


def ghe_lai(id, t, dai, xe, chu, chu2='', nhan='', xr=1.5, px=50, py=28):
    """Góc nhìn từ ghế tài xế của xe lớn `xe` (app từ lần 140, ghelai.js). Xe chính lọt dưới nắp capô thì tự khuất, sau `xr` giây hiện thành bóng x-ray.
    chu: chữ lúc đầu; chu2: chữ khi bóng hiện; nhan: nhãn cạnh bóng. Khung rộng gần hết video, cao 820: dời camera để xe lớn nằm nửa dưới. Để từ 4 giây.
    kiem_tra.py báo LỖI nếu xe chính vẫn lộ ra trong kính lái (chưa đứng đủ sát mũi xe)."""
    z = zoom(id, round(t, 2), dai, 0, 0, caption=chu, color='#ffd21f', px=px, py=py, size=34, target=xe)
    z.update(nhin='ghe', chu2=chu2, chuXe=nhan, xr=xr, tieng='canh')
    return z


def ghe_xe_may(id, t, dai, xe, che, chu, chu2='', chu3='', nhan='NGƯỜI ĐI BỘ', xr=1.0, px=50, py=28):
    """Góc nhìn của người lái xe máy `xe` (app từ lần 144): chạy đúng tốc độ, phanh thì chúi, ngã thì đổ nghiêng. che: danh sách id người đi bộ bị xe lớn (buýt, tải) che,
    hiện bóng x-ray sau `xr` giây, tan dần khi ló ra. chu: lúc đầu; chu2: khi hiện bóng; chu3: khi người ló ra. Nên mở khoảng 3 – 4 giây trước lúc phanh, giữ tới lúc ngã.
    kiem_tra.py báo LỖI nếu lúc hiện bóng người chưa bị che, hoặc khung tắt trước khi họ ló ra."""
    z = ghe_lai(id, t, dai, xe, chu, chu2, nhan, xr, px, py)
    z.update(them=list(che), chu3=chu3)
    return z


def bam(t, z, vid, tr=0):
    """Camera bám xe. Khung thấy cao 1920/z mét, ngang 1080/z mét (z càng lớn càng gần)."""
    return cue(round(t, 2), 0, 0, z, tr, mode='follow', vid=vid)


def tron_am(S):
    """Trộn âm dễ nghe (đã đo ở video 19): dấu, còi, va chạm, xi nhan gốc to gấp 2–4 lần tiếng phanh."""
    S['nhip'] = {'sai': .35, 'dung': .6, 'coi': .55}
    S['crash']['vol'] = .65
    S['blink']['vol'] = .35
