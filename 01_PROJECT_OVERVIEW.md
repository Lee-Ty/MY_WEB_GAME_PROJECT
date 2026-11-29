# 01 — TỔNG QUAN DỰ ÁN

## Nguồn gốc (theo lịch sử hội thoại)
1. Người dùng gửi một video Facebook Reels về tình huống giao thông và hỏi video đó làm thủ công hay bằng AI.
2. Người dùng gửi file video, hỏi cách nhanh nhất để làm video chất lượng tương tự, rồi nhờ **làm thử**. Kết quả là `deliverables/make.py`: script Python (PIL + numpy + ffmpeg) vẽ cảnh nhìn từ trên xuống, xuất `video_mau_chuyen_lan.mp4` (1080×1920, 60 hình/giây).
3. Người dùng hỏi có thể dùng lại thiết kế để tiết kiệm token không, hoặc làm thành **web game offline tự điều khiển** được không. Từ đó chuyển sang web app.
4. Yêu cầu cốt lõi của bản web: tự chỉnh map; đèn tín hiệu có số đếm và tự chuyển đèn theo cài đặt; mọi xe (xe chính, xe phụ, xe máy) chạy theo lịch trình tuỳ chỉnh.
5. Sau đó lần lượt thêm: đủ biển báo Việt Nam, mô hình xe có góc lái, popup tốc độ, hiệu ứng như video tham khảo, rồi nhiều đợt nâng cấp lớn (xem `04_DEVELOPMENT_LOG.md`).

## Mục tiêu sản phẩm
- Dựng nhanh cảnh giao thông và **xuất video dọc 1080×1920** để đăng mạng xã hội, giải thích luật giao thông Việt Nam.
- Chạy **offline trong một file HTML**, mở bằng trình duyệt.
- **Mọi thứ đều có tuỳ chọn** (lời người dùng: "mọi thứ đều có option tuỳ chọn") và **giống thực tế**.
- Có chế độ tự lái bằng bàn phím hoặc nút cảm ứng, và dùng lại được lượt lái làm lịch trình.

## Quy tắc và mong muốn người dùng đã đặt ra (đã xác nhận)
- Trả lời và làm giao diện bằng tiếng Việt.
- Điều chỉnh cho phù hợp và giống thực tế; chủ động **đề xuất thêm option hay hơn** (nhưng đề xuất thì để ở dạng đề xuất).
- Biển báo: "Cứ vẽ cho tôi các hình biển báo, tôi sẽ tự check lại rồi báo bạn sửa nếu có sai sót". App có chức năng duyệt biển (✓/✗ kèm ghi chú) và nút xuất danh sách cần sửa. **Người dùng có thể sẽ gửi danh sách biển cần sửa.**
- Xe: bánh xe bị thân xe che, chỉ lộ phần đánh lái; bánh trước bám đường, bánh sau không trượt; rẽ mượt như video tham khảo.
- Thứ tự lớp hiển thị (quyết định mới nhất, 29/11/2026): **tiêu đề, popup mẹo và khung phóng to nằm trên cùng**; ngay dưới là đèn tín hiệu, đèn luôn nằm trên xe và hiệu ứng.
- Nút "▶ Xem thử" tự đổi thành "⏹ Dừng" khi đang chạy, không thêm nút riêng.
- Hiệu ứng va chạm phải tuỳ chỉnh được.
- Người dùng muốn tiết kiệm chi phí: hay nhờ viết lại yêu cầu thành prompt gọn rồi mới làm. Đã được khuyên mở phiên mới cho các lần sau vì cuộc trò chuyện quá dài.

## Phạm vi pháp lý và độ chính xác
- Biển báo và vạch kẻ theo **QCVN 41:2024/BGTVT** (đang hiệu lực lúc tra cứu; đã có dự thảo thay thế năm 2026).
- Nội dung luật trong app là **tóm tắt, không phải nguyên văn**: 134 mục tóm tắt theo mô tả tra được, 241 mục viết theo tên biển, **chưa đối chiếu** (đánh dấu ⚠). Không có mức phạt.
- Phần chấm lỗi đã được đơn giản hoá, không dùng làm căn cứ pháp lý.

## Nguồn đã dùng khi tra cứu
- https://luatvietnam.vn/giao-thong/quy-chuan-qcvn-412024-bgtvt-bao-hieu-duong-bo-376856-d3.html
- https://hethongphapluat.com/quy-chuan-ky-thuat-quoc-gia-qcvn-41-2024-bgtvt-ve-bao-hieu-duong-bo/dieu-6
- https://bienbaogiaothong.com/vach-ke-duong/
- https://voh.com.vn/giao-thong/hieu-them-ve-quy-dinh-vach-mat-vong-va-cam-re-phai-tu-nam-2025-576810.html
- https://baoxaydung.vn/du-thao-quy-chuan-bao-hieu-duong-bo-nhieu-diem-moi-ve-bien-bao-den-tin-hieu-192261013162603402.htm
