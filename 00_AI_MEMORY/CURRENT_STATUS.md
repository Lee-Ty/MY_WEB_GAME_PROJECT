# CURRENT STATUS (29/11/2026)

## Phiên bản
- Bản mới nhất: `app/sa-ban-giao-thong.html` (296.440 byte), **giống hệt** `deliverables/sa-ban-giao-thong.html` (đã giao người dùng).
- Đây là kết quả giai đoạn 7, mới hơn `history/app_v8.html`. **Chưa lưu thành `history/app_v9.html`.**
- Giai đoạn: **công cụ đã dùng được, nhiều tính năng, không có việc làm dở**. Đang chờ người dùng phản hồi bản cuối.

## Kiểm chứng trong phiên tiếp quản (cloud, 29/11/2026)
| Hạng mục | Kết quả |
|---|---|
| Dựng lại từ `src/` | Giống hệt từng byte bản trong `app/`. `node --check combined.js` không báo lỗi. |
| Chạy trong Chromium headless (`tools/quick_check.js`) | 7 tab; 4 map mẫu tua tới giây 20; **0 lỗi JS, 0 va chạm**; số xe khớp file mẫu. |
| Dữ liệu JSON (`data/`, `tests/helpers/`) | 12/12 file hợp lệ. |
| Video trong `deliverables/` | 3 file H.264 1080×1920 60 hình/giây (2 file AAC, file xe ưu tiên dùng Opus). |
| `MANIFEST.md` | 217/218 file khớp mã băm. `00_START_HERE.md` đã sửa sau khi lập manifest (3130 so với 3038 byte). |
| Bộ test Python `tests/*.py` | **Chưa chạy được ở cloud**: thiếu gói `playwright` cho Python. Kết quả "đạt" bên dưới là theo tài liệu gốc. |
| Xuất MP4 | **Chưa chạy lại** trong phiên này. |

## Cảnh JSON đã giao trong phiên tiếp quản
| File | Nội dung | Kiểm chứng |
|---|---|---|
| `deliverables/den_do_mui_ten_re_phai.json` | Cảnh theo video mẫu "Đèn đỏ, mũi tên rẽ phải xanh", 39,2 giây. Phần 1: xe xanh bóp còi, lách làn, vượt đèn đỏ (✗). Phần 2: xe xanh chờ, đèn xanh mới rẽ phải. Ô tô đỏ được ✓. Có khung phóng to đèn và popup luật cuối. | Nạp qua nút Mở file: 20 xe, 0 va chạm, 0 lỗi JS. Xuất MP4 1080×1920 60 hình/giây, 2.352 khung, H.264 + Opus. **Người dùng chưa xem.** |

Tạo lại hoặc chỉnh cảnh: `NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/scenes/den_do_mui_ten_re_phai.js`.

## Kết quả test lần cuối (theo tài liệu gốc, chưa chạy lại)
smoke.py (4 cảnh chạy 45 giây, không lỗi, không va chạm); uit.py, beh.py, t7.py, t9.py, t11.py, t12.py đạt; xuất MP4 60 hình/giây đủ khung, ffmpeg giải mã không lỗi.

## Người dùng chưa xác nhận bằng mắt
Bản cuối gồm va chạm, đèn pha hình thang, khung phóng to, hoàn tác/làm lại, tiêu đề và mẹo trên cùng. Đã giao nhưng **chưa có phản hồi**.

## Giới hạn và vấn đề đã biết
- Chỉ thử trên Chromium. Xuất từng khung cần WebCodecs (Chrome/Edge, hoặc Safari bản mới). Không có AAC thì dùng Opus trong MP4; một số phần mềm cũ không phát được.
- Quay trực tiếp có thể giật trên máy chậm (~30 hình/giây). Xuất từng khung không bị.
- Cảnh đêm mưa tốn ~20 ms mỗi khung khi xem trước.
- Xe khác **không tự tránh** xe ưu tiên; phải tự đặt lịch trình.
- Tự phanh tránh va chạm là bản thử; có thể làm các xe cùng đứng chờ nhau ở giao lộ.
- Popup "tự động né xe chính" có thể nhảy giữa trên và dưới khi kéo.
- Ở khung 9:16 và đã chạy giữa chừng thì không chọn được điểm phóng to trên map.
- Hoàn tác không gồm tệp âm thanh và ảnh biển (tối đa 50 bước).
- Chấm lỗi đơn giản hoá (ví dụ: về làn chỉ xét xi nhan phải).
- Luật: 134/375 mục tóm tắt theo nguồn, 241 mục viết theo tên biển, chưa đối chiếu. 249 biến thể hình biển là hình đoán (⚠), cần người dùng duyệt.
- QCVN 41:2024 đã có dự thảo thay thế.
- Trên điện thoại, thanh thời gian chiếm một phần map (ẩn bằng 🕒).
- Kéo popup và khung phóng to dùng phần trăm của khung đang xem; ở chế độ xem thường, vị trí hơi khác so với video.

## Tình trạng repo
- Git: 1 commit gốc ("Initial commit") trên `main`. Không dùng Git LFS. Repo khoảng 113 MB, chủ yếu là video (`video_mau_xe_uu_tien_60fps.mp4` 45 MB).
- File trùng lặp: PDF biển báo có ở cả `deliverables/` và `docs_assets/`; `tests/helpers/w227.png` = `tests/helpers/zzz.png` = `tests/screenshots/sheet.png`.
- `src/legacy_modules/` là mã chết đối với bản dựng hiện tại.
