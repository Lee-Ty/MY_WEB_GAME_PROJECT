# PROJECT OVERVIEW

## Sản phẩm
- **Tên**: Sa Bàn Giao Thông (thẻ `<title>` của app).
- **Dạng**: web app offline trong **một file HTML** (~296 KB). CSS và JS nhúng sẵn, không thư viện ngoài, không gọi mạng. Mở bằng Chrome hoặc Edge (bấm đúp file).
- **Công dụng chính**: dựng tình huống giao thông Việt Nam nhìn từ trên xuống rồi **xuất video dọc 1080×1920 (60 hoặc 30 hình/giây)** đăng Reels/TikTok, giải thích luật giao thông.
- **Công dụng phụ**: tự lái bằng bàn phím hoặc nút cảm ứng; lượt lái được ghi lại và dùng làm lịch trình cho xe.
- **Công nghệ**: Canvas 2D (vẽ), WebAudio (âm thanh tự tổng hợp), WebCodecs + bộ ghép MP4 tự viết (xuất video), MediaRecorder (quay trực tiếp), localStorage (tự lưu).

## Nguồn gốc
1. Người dùng gửi một video Facebook Reels về tình huống giao thông (`reference_from_user/85e2bf1c-1000011779.mp4`), hỏi cách làm nhanh.
2. Làm thử bằng Python (`deliverables/make.py`: PIL + numpy + ffmpeg) → `video_mau_chuyen_lan.mp4`.
3. Người dùng muốn dùng lại cho nhiều video, tự điều khiển được → chuyển sang web app.
4. Phát triển qua 8 giai đoạn (`history/app_v1..v8.html`) tới bản hiện tại. Xem `DEVELOPMENT_LOG.md`.

## Chủ dự án
- Nói **tiếng Việt**, không phải lập trình viên chuyên sâu.
- Muốn **"mọi thứ đều có option tuỳ chọn"** và **giống thực tế**.
- Muốn AI **chủ động đề xuất** ý hay hơn, nhưng đề xuất phải để ở dạng đề xuất, không tự làm.
- Muốn tiết kiệm chi phí: hay nhờ viết lại yêu cầu thô thành prompt gọn, xác nhận ("đúng", "làm đi") rồi mới làm.
- Thích câu trả lời ngắn, rõ, có bảng "đã thêm / chỗ chỉnh", nêu giới hạn thật.

## Yêu cầu đã được chủ dự án xác nhận
- Giao diện, thông báo, nội dung luật: tiếng Việt.
- Biển báo: "Cứ vẽ cho tôi các hình biển báo, tôi sẽ tự check lại rồi báo bạn sửa nếu có sai sót". App có chức năng duyệt ✓/✗ và xuất danh sách cần sửa.
- Xe: bánh bị thân xe che, chỉ lộ phần đánh lái; bánh trước bám đường, bánh sau không trượt; rẽ mượt như video tham khảo.
- **Thứ tự lớp** (quyết định mới nhất): tiêu đề, popup mẹo, khung phóng to trên cùng → đèn tín hiệu → hiệu ứng → xe.
- Nút "▶ Xem thử" tự đổi thành "⏹ Dừng", không thêm nút riêng.
- Hiệu ứng va chạm phải tuỳ chỉnh được.

## Phạm vi pháp lý
- Biển báo và vạch kẻ theo **QCVN 41:2024/BGTVT** (còn hiệu lực lúc tra cứu; đã có dự thảo thay thế năm 2026).
- Nội dung luật trong app là **tóm tắt, không phải nguyên văn**, **không có mức phạt**. Phần chấm lỗi được đơn giản hoá, không dùng làm căn cứ pháp lý.
- Số liệu đo từ app: 375 biến thể biển; 134 có nội dung luật tóm tắt theo mô tả tra được, 241 viết theo tên biển (chưa đối chiếu, đánh dấu ⚠).
- Nguồn đã dùng khi tra cứu (ghi trong tài liệu gốc `01_PROJECT_OVERVIEW.md`): luatvietnam.vn, hethongphapluat.com, bienbaogiaothong.com, voh.com.vn, baoxaydung.vn.

## Cấu trúc thư mục
| Đường dẫn | Nội dung |
|---|---|
| `00_AI_MEMORY/` | Bộ nhớ dự án cho AI (bộ này) và `tools/quick_check.js` |
| `CLAUDE.md` | Chỉ dẫn ngắn cho Claude Code, trỏ về bộ nhớ này |
| `00_…07_*.md`, `CODE_INDEX.md`, `MANIFEST.md` | Bộ tài liệu bàn giao gốc (vẫn đúng, chi tiết hơn) |
| `app/sa-ban-giao-thong.html` | Bản chạy mới nhất (file được sinh ra) |
| `src/base/app_v5.html` | Bản nền để dựng |
| `src/build/patch.py` | Script dựng |
| `src/modules/*.js` | 19 module đang dùng |
| `src/legacy_modules/` | Bản nháp cũ (6 JS + 2 PY), **không dùng khi dựng** |
| `history/app_v1..v8.html` | Bản lưu từng giai đoạn |
| `data/samples/*.json` | 5 cảnh mẫu; `data/constants_snapshot.json`: hằng số và mặc định chụp từ app |
| `tests/` | 34 script Playwright (Python), `helpers/` (wav, json, png), `screenshots/` (~100 ảnh) |
| `deliverables/` | Mọi thứ đã giao người dùng: HTML, 3 MP4, ảnh PNG, PDF, `make.py` |
| `reference_from_user/` | 2 video + 2 ảnh tham khảo người dùng gửi |
| `docs_assets/` | PDF bảng kiểm tra biển báo (trùng với bản trong `deliverables/`) |
