# Bộ công cụ dựng nhanh trên máy cloud (28/12/2026)

Chép vào một thư mục nháp cùng với `scripts/*` của skill, `cong_cu_top6/*.py`, `thay_hieu/cong_cu/*.py`. Đặt `SABAN_ROOT` là gốc dự án, `PYTHONUTF8=1`. Máy cloud: `pip install pillow numpy playwright==<bản của npm ls -g playwright>` (Chromium có sẵn); xuất được MP4.

- `bash lam.sh v63 "l2_m|l2_o" "" [loc]`: chạy bộ sinh, sinh nhà cây theo `bocay.json`, chạy song song `kiem_tra.py`, `soat_le.py`, `soat_dau.py`, `nghe_canh.py`. Kết quả ở `canh.json`.
- `TW=240 python chup.py canh.json a.png 1,3,5 8 [th]`: chụp song song 4 tiến trình; thêm `th` là kênh Thầy Hiếu.
- `bash dungthu.sh <thư mục>` rồi `APP=<thư mục>/app.html python sosanh.py`: sửa app thì so từng điểm ảnh bài cũ.
- `bash chay.sh v69 "r2|l2_m" "r1,r2" "[[7,-30,11,40]]" 1.5,3,5 5 [th]`: như `lam.sh` + `chup.py` nhưng mỗi bài một thư mục riêng `../d_v69`, nên chạy hai, ba bài cùng lúc được. Rồi `bash xuat.sh v69 [th]` xuất trọn MP4 và đo âm; mỗi lần chạy hai bài song song.
- `giao.py` (mẫu dùng: `mau_giao.py`): chép cảnh, bộ sinh, thêm caption, dựng app, lưu `history/`, ghi sổ. Chạy `soat_caption.py`, `quick_check.js` rồi mới commit.

Bẫy đã gặp: xem các mục lần 149 – 152 trong `00_AI_MEMORY/DEVELOPMENT_LOG.md`.
