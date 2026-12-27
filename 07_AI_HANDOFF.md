# 07 — BÀN GIAO CHO AI TIẾP QUẢN

## Hiểu nhanh trong 30 giây
- **Sản phẩm**: "Sa Bàn Giao Thông", một web app offline trong **một file HTML**. Dùng để dựng cảnh giao thông Việt Nam nhìn từ trên xuống và **xuất video dọc 1080×1920 / 60 hình/giây** dạy luật giao thông; có thêm chế độ tự lái.
- **Chủ dự án** nói tiếng Việt, không phải lập trình viên chuyên sâu. Họ muốn mọi thứ có tuỳ chọn, giống thực tế, và muốn được đề xuất thêm ý hay.
- **Giai đoạn hiện tại**: bản đã dùng được, đầy đủ tính năng (xem 05). Không có việc làm dở. Đang chờ người dùng phản hồi bản cuối và có thể gửi danh sách biển cần sửa.

## Bắt đầu làm việc
1. Nếu người dùng gửi kèm file `sa-ban-giao-thong.html`, đó là nguồn chuẩn. Đối chiếu với `app/` trong gói này (giống hệt nếu họ chưa sửa).
2. Dựng môi trường:
   ```bash
   mkdir build && cp src/base/app_v5.html src/build/patch.py src/modules/*.js data/video_mau/CAPTION_T{ONG_HOP,HAY_HIEU}.md tests/*.py tests/helpers/* build/
   cd build && python3 patch.py && node --check combined.js
   ```
3. Sửa trong `src/modules/*.js` (hoặc thêm `sub()` vào patch.py khi cần sửa phần nền), dựng lại, rồi chạy kiểm thử: `python3 smoke.py`, `uit.py`, `beh.py`, `t7.py`, `t11.py`, `t12.py`, và `exp.py priority 0 6 60 out.mp4` nếu đụng tới video.
4. Giao `build/app.html` dưới tên `sa-ban-giao-thong.html`. Lưu bản trước thành `app_vN.html` để dự phòng.

> Có thể sửa thẳng `app/sa-ban-giao-thong.html` cho việc nhỏ. Nhưng khi đó `src/` không còn khớp. Nên sửa trong `src/` rồi dựng lại.

## Những điều bắt buộc nhớ
- **Thứ tự lớp**: tiêu đề, popup mẹo, khung phóng to ở trên cùng → đèn tín hiệu → hiệu ứng → xe. Popup tốc độ phải né cụm đèn.
- **Không truyền kết quả `shade()` vào `paint()`**, vì xe sẽ bị đen. `paint()` chỉ nhận hex 6 chữ số.
- Tên `redo` đã dùng trong ui.js (nghĩa: lưu và chạy lại cảnh). Hàm làm lại thao tác là `redo_`.
- `S` được gán lại khi mở file, mở map mẫu hoặc hoàn tác. Đừng giữ tham chiếu cũ; luôn gọi `migrate()` sau khi gán, và giữ thư viện bằng `keepLib()`.
- Thêm trường mới vào dự án: đặt mặc định bằng hàm `xxxCfg()` hoặc trong `migrate()`, để file cũ vẫn mở được.
- Ô chỉnh không cần chạy lại cảnh thì truyền tham số `after` (ví dụ `soft`), để không bị đưa về giây 0.
- Âm thanh trong lúc xuất từng khung phải đi qua `playBuf()` (để được ghi vào `capture`).
- Mọi hình vẽ phụ thuộc thời gian dùng `T` và hàm băm (`h1`, `rng`), không dùng `Math.random()`, để video xuất ra giống lúc xem.
- Xe ưu tiên: dùng `isPrio(vehicle)` (xe quân sự chỉ là ưu tiên khi `prio=true`).
- Giao diện, thông báo và nội dung luật bằng tiếng Việt. Nội dung luật là tóm tắt; luôn nhắc người dùng đối chiếu QCVN 41:2024 và không đưa mức phạt.
- Không biến đề xuất thành "đã làm". Báo rõ chỗ chưa kiểm chứng.

## Phong cách làm việc người dùng ưa thích
- Trả lời ngắn, rõ, bằng tiếng Việt. Có bảng tóm tắt "đã thêm / chỗ chỉnh". Nêu giới hạn thật.
- Khi người dùng nhờ "viết thành prompt": viết prompt gọn trong khối code, nêu rõ chỗ phải tự hiểu, rồi chờ họ xác nhận.
- Mơ hồ thì nêu cách hiểu ngắn gọn. Người dùng thường trả lời "đúng" hoặc "làm đi".
- Đã khuyên người dùng mở phiên mới cho các lần sau để đỡ tốn chi phí.

## Việc nên làm tiếp (theo 06)
1. Nhận phản hồi về bản cuối và sửa.
2. Sửa biển báo theo danh sách người dùng gửi (định dạng do app xuất: `MÃ: ghi chú`, mỗi biển một dòng). Hình biển vẽ trong `DRAW[...]` của phần biển báo ở bản nền; thêm `sub()` vào patch.py hoặc cho người dùng nạp ảnh thay.
3. Chế độ đố vui (đề xuất chưa làm).

## Bản đồ tệp nhanh
- Bảng điều khiển: `ui.js` (từng tab là một hàm `xxxPanel`). Sự kiện: `events.js`. Vẽ tổng: `render.js`.
- Đèn: `signals.js`. Đường và vạch: `roads.js`. Vật trên map, giá long môn: `areas.js`. Thời tiết: `env.js`. Xe ưu tiên: `prio.js`. Phạt nguội: `camfx.js`. Va chạm, xe quân sự, đèn pha: `extra.js`. Hoàn tác, khung phóng to: `extra2.js`. Xuất MP4: `export.js`. Thanh thời gian: `timeline.js`. Map mẫu: `templates.js`. Âm thanh: `audio2.js`. Popup: `popups.js`. Luật biển: `law.js`.
- Mô phỏng (`reset`, `step`, `stepAuto`, `judge`, `ahead`), mô hình xe và biển báo vẫn nằm ở bản nền `src/base/app_v5.html`, được sửa bởi `patch.py`. Tra `CODE_INDEX.md` để tìm tên hàm.
