"""Các kỹ thuật điều khiển xe bằng LỊCH TRÌNH đã kiểm chứng (video 18). Mọi hàm giả định xe chạy trên đường dọc, chiều đi lên (y giảm dần).
Giờ là giây tuyệt đối của video. Làm xong luôn đo lại bằng do_xe.py, vì app bo góc và làm mượt đường đi nên có thể lệch 0,5–1 m."""
from gen_common import P, veh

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
