# 05 — HIỆN TRẠNG (29/11/2026, sau đợt bổ sung cuối)

## Phiên bản
- Bản mới nhất: `app/sa-ban-giao-thong.html` (giống hệt `deliverables/sa-ban-giao-thong.html`, đã giao người dùng).
- Dựng lại được từ `src/` và cho ra đúng từng byte (đã kiểm tra).
- Giai đoạn: **công cụ đã dùng được và có nhiều tính năng**. Đang trong vòng người dùng gửi yêu cầu bổ sung rồi mình làm theo. Không có tính năng nào đang làm dở.

## Đã hoàn thành và đã kiểm thử tự động (Chromium headless)
Mọi tính năng ở `02_GAME_DESIGN.md`. Lần chạy cuối:
- smoke.py: 4 cảnh chạy 45 giây, không lỗi JS, không va chạm.
- uit.py, beh.py (các tình huống luật cho kết quả đúng như dự kiến), t7.py, t9.py, t11.py, t12.py: đạt.
- Xuất MP4 60 hình/giây: đủ khung, H.264 + âm thanh, ffmpeg giải mã không lỗi.
- Hoàn tác/làm lại, Space, kéo popup và khung phóng to, mẫu vị trí: đạt.

## Chưa được người dùng xác nhận bằng mắt
Bản cuối (va chạm, đèn pha hình thang, khung phóng to, hoàn tác...) đã giao nhưng người dùng **chưa phản hồi**.

## Giới hạn và vấn đề đã biết
- Chỉ thử trên Chromium. Xuất từng khung cần Chrome, Edge hoặc Safari bản mới (WebCodecs). AAC có trên Chrome Windows và Mac; nơi không có thì dùng Opus trong MP4 (VLC và trình duyệt phát được, một số phần mềm cũ thì không).
- Quay trực tiếp có thể giật trên máy chậm (khoảng 30 hình/giây).
- Cảnh đêm mưa tốn khoảng 20 ms mỗi khung khi xem trước; máy yếu có thể giật (video xuất từng khung thì không bị ảnh hưởng).
- Xe khác **không tự tránh sang lề** khi xe ưu tiên tới; phải tự đặt lịch trình.
- Tự phanh tránh va chạm là bản thử: có thể làm các xe cùng đứng chờ nhau ở giao lộ.
- Popup "Tự động: né xe chính" có thể nhảy giữa trên và dưới khi kéo.
- Đang ở khung 9:16 và đã chạy giữa chừng thì không chọn được điểm phóng to trên map.
- Hoàn tác không gồm tệp âm thanh và ảnh biển.
- Chấm lỗi đơn giản hoá (ví dụ: quay về làn mình chỉ xét xi nhan phải).
- Nội dung luật: 134/375 mục tóm tắt theo mô tả; 241 mục viết theo tên biển, chưa đối chiếu. Hình biển: khoảng 249 biến thể đánh dấu ⚠ là hình đoán, cần người dùng duyệt.
- QCVN 41:2024 còn hiệu lực lúc tra cứu, nhưng đã có dự thảo thay thế.
- Trên điện thoại, thanh thời gian chiếm một phần map (ẩn bằng nút 🕒).
- Kéo popup và khung phóng to dùng phần trăm của khung đang xem. Ở chế độ xem thường (không phải 9:16), vị trí sẽ hơi khác so với video.
