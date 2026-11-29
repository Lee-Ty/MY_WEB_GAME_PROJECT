# 04 — NHẬT KÝ PHÁT TRIỂN

Tất cả diễn ra ngày **29/11/2026** (giờ Việt Nam). Phần đầu cuộc trò chuyện chỉ còn lại qua **bản tóm tắt** (do giới hạn ngữ cảnh), nên các mốc giai đoạn đầu ít chi tiết hơn. Chỗ nào chưa chắc chắn đều ghi "chưa xác nhận".

## Giai đoạn 0: Phân tích video và làm thử bằng Python
- Người dùng hỏi video Reels (link Facebook, sau đó gửi file `reference_from_user/85e2bf1c-1000011779.mp4`) làm thủ công hay bằng AI, và làm sao làm nhanh.
- "Hay làm thử cho tôi xem" → `deliverables/make.py` (vẽ khung hình bằng PIL, ghép bằng ffmpeg, 1080×1920, 60 hình/giây) → `video_mau_chuyen_lan.mp4`.
- Người dùng muốn dùng lại thiết kế cho nhiều video, hoặc làm web game offline tự điều khiển → chuyển sang web.

## Giai đoạn 1: Web app cơ bản (app_v1 → app_v3; nội dung chi tiết từng bản chưa xác nhận)
- Yêu cầu: tự chỉnh map; đèn có số đếm, tự chuyển theo cài đặt; mọi xe chạy theo lịch trình tuỳ biến.
- Thêm biển báo Việt Nam theo QCVN 41:2024 ("tất cả các loại biển báo ở Việt Nam"). Người dùng: "Cứ vẽ... tôi sẽ tự check lại". Tạo `bang_kiem_tra_bien_bao.pdf` để duyệt; thêm chức năng duyệt ✓/✗ và nạp ảnh biển trong app.
- Thẻ `<title>` của app_v1 là "Sa Bàn Giao Thông 3"; của app_v2 và app_v3 là "Sa Bàn Giao Thông 5" (ghi nhận từ file).

## Giai đoạn 2: Mô hình xe có góc lái, popup tốc độ (→ app_v4)
- Vẽ lại các loại xe, thấy rõ bánh trước khi đánh lái (`mau_xe_goc_lai.png`); thêm bật/tắt popup tốc độ.

## Giai đoạn 3: Làm theo video tham khảo (app_v4 → app_v5, đã giao)
- Video tham khảo: `reference_from_user/5dea9ec7-...1080p.mp4`.
- Bánh xe bị thân che, chỉ lộ phần đánh lái. Lái mượt, không trượt: mô hình xe đạp, trục trước bám đường, trục sau kéo theo, đường đi được làm mượt Gauss. Kết quả (cmp.py): góc xoay tối đa mỗi khung 4,36° → 0,16°; trượt bánh sau 2,3% → 0,001%; ở 144 Hz không còn khung bị đứng.
- Hiệu ứng đi theo xe: highlight, ✗ SAI, ✓ ĐÚNG, sóng còi trước đầu xe. Âm thanh tuỳ chọn và có trong video quay.
- Tệp giao: `video_mau_xe_re_moi.mp4`, `hieu_ung_moi.png`, `mau_xe_moi.png`.

## Giai đoạn 4: Đợt nâng cấp lớn thứ nhất (app_v5 → app_v6, đã giao)
Yêu cầu (có 2 ảnh tham khảo: camera giao thông "LÀN CHỜ XE 02 BÁNH" và giá long môn có đèn theo làn): còi theo loại xe; chỉnh cỡ popup tốc độ, đèn và số đếm; người đi bộ, xe đạp; camera theo xe tuỳ chỉnh; nội dung luật cho biển; mọi loại vạch (mắt võng, xương cá, làn buýt, vạch vàng đứt/liền các kiểu, vạch trắng các kiểu, trạm buýt, vạch dừng xe máy/ô tô, dải phân cách); map thành phố, bãi giữ xe, lối rẽ; giá long môn; đèn luôn nằm trên cùng; đèn đơn lẻ, nhiều đèn, đèn rẽ chạy tự động hoặc thủ công, có hoặc không có số; popup mẹo có bố cục rõ (tiêu đề, luật, biển); tuỳ chỉnh đèn khẩn cấp; tiếng ting tong xi nhan.
- Cách làm: viết module riêng (law, signals, roads, areas, actors, camera, popups, audio2, ui, templates, events, render), rồi ghép bằng `patch.py` lên app_v5.
- Kết quả giao: `sa-ban-giao-thong.html`, `tinh_nang_moi.png`.

## Giai đoạn 5: Đợt nâng cấp lớn thứ hai (app_v6 → app_v7, đã giao)
Yêu cầu: tự dời cảnh vật khi đổi dải phân cách; chỉnh vị trí mẹo; khoảng giây bắt đầu và kết thúc quay, bấm quay thì xe chạy lại; camera phạt nguội có chớp chụp và bật/tắt tiếng; xe ưu tiên có đèn và còi hú; mưa, ban đêm; bật/tắt đèn khi tối và mưa; xuất 60 hình/giây theo từng khung; thanh thời gian kéo thả.
- Module mới: env.js, prio.js, camfx.js, more.js, export.js, timeline.js. Map mẫu "Xe ưu tiên, đêm mưa, phạt nguội".
- Giao: `video_mau_xe_uu_tien_60fps.mp4` (29,6 giây, 1.778 khung), `dem_mua_phat_nguoi.png`.

## Giai đoạn 6: Đợt bổ sung (app_v7 → app_v8, đã giao)
Người dùng nhờ viết lại yêu cầu thành prompt tiết kiệm chi phí, rồi xác nhận: va chạm tuỳ chỉnh được; nút Xem thử tự đổi thành Dừng.
- Hiệu ứng va chạm có tuỳ chọn (kèm tự phanh thử nghiệm), bảng hiệu sáng khi tối, đèn pha hình thang, xi nhan sáng hơn khi tối, Xem thử → Dừng, còi trong suốt hơn, vị trí tiêu đề và lưu mặc định, xe quân sự, kéo popup bằng chuột, mẫu vị trí popup. Module: extra.js.

## Giai đoạn 7: Đợt bổ sung (app_v8 → bản mới nhất, đã giao)
Prompt được viết lại và người dùng xác nhận ("đúng"): tiêu đề, mẹo và khung phóng to hiện trên cùng; xi nhan xe máy nhỏ lại; quầng xi nhan đêm còn 70%; hoàn tác/làm lại; Space chạy/dừng; khung phóng to. Module: extra2.js.

## Quyết định thiết kế đã thống nhất
- Một file HTML offline; giao diện tiếng Việt; mọi thứ có tuỳ chọn.
- Thứ tự lớp: tiêu đề, mẹo, khung phóng to > đèn tín hiệu > xe và hiệu ứng. (Ở giai đoạn 3, đèn từng được đặt dưới xe để không che xe đang rẽ. Đến giai đoạn 4 người dùng yêu cầu đèn luôn trên cùng. Đến giai đoạn 7 thì tiêu đề và mẹo lên trên đèn.)
- Popup tốc độ tự né cụm đèn (`dodgeLamps`) vì đèn nằm trên.
- Nút Xem thử tự đổi thành Dừng, không thêm nút riêng.
- Xe ưu tiên đang hú còi được qua đèn đỏ và không bị chấm lỗi.
- Tự phanh tránh va chạm mặc định tắt, vì có thể làm hai xe cùng đứng chờ nhau.
- Popup "Mẹo cuối video" cũ (`S.tip`) chuyển thành popup `atEnd`.
- Xuất từng khung là cách khuyên dùng. Quay trực tiếp vẫn giữ để tự lái hoặc bấm đèn tay khi quay.
- Tiếng có sẵn được tổng hợp bằng mã để app chạy offline, không cần tệp.

## Phương án đã thử nhưng bị bỏ hoặc thay
- Quay video theo thời gian thực (MediaRecorder): trên máy chậm hoặc headless chỉ được khoảng 30 hình/giây và bị giật → thêm xuất từng khung bằng WebCodecs (giai đoạn 5).
- Đặt đèn dưới xe (giai đoạn 3) → bị thay bằng đèn luôn trên cùng (giai đoạn 4).
- Vẽ lớp tối ban đêm đủ độ phân giải: khoảng 23 ms mỗi khung → vẽ ở độ phân giải 0,4 và chỉ xử lý vật trong khung nhìn (khoảng 20 ms; phần chậm còn lại là bước phóng ảnh).
- Đọc trang thuvienphapluat.vn bằng WebFetch thất bại → dùng các nguồn khác (xem 01).

## Lỗi đã gặp và cách sửa
| Lỗi | Nguyên nhân hoặc cách sửa |
|---|---|
| "VIEW is not defined", "shade is not defined" | Khi thay khối vẽ xe đã xoá nhầm; thêm lại VIEW, shade, qp. |
| Sóng còi mờ, bị bảng tốc độ che; ✗ quá nhỏ | Tăng độ đậm; bảng tốc độ nâng lên khi có còi; ✗ cỡ 2,8 × zoom. |
| Âm thanh Opus bị hở khi im lặng | Thêm dao động 40 Hz rất nhỏ vào `recDest`. |
| Tiếng mặc định của focus không thống nhất | Mặc định 'none'. |
| Phát lại bản ghi 60 Hz lệch 1 khung | Bù −1 khi có `recHz` (sai số 0,001 m). |
| Chữ "LÀN CHỜ / XE 02 BÁNH" đảo dòng khi nhìn từ người lái | Đổi vị trí hai dòng. |
| Bảng tốc độ bị cụm đèn che | `dodgeLamps` dịch bảng sang ngang. |
| Trùng hàm `shiftForMedian` (roads.js và more.js) | Xoá bản cũ trong roads.js. |
| Xe cứu hỏa, rồi xe quân sự bị vẽ thân đen | `paint()` chỉ nhận màu hex, mà `shade()` trả về `rgb()` → tô màu gốc rồi phủ lớp tối. **Không truyền kết quả `shade()` vào `paint()`.** Màu hex 3 chữ số (#d33) cũng bị đen. |
| Hiệu ứng va chạm quá nhỏ | Bán kính tối thiểu theo khung hình (34 × k). |
| Thanh thời gian quá thấp | Tăng lên 104 px. |
| Thử nghiệm cũ hỏng sau khi gom mục thu gọn hoặc đổi nút | Cập nhật bộ chọn trong test (t7.py: Xem thử; mục 📢 → `.hrow select`). |
| Headless Chromium không mã hoá AAC | Tự chuyển sang Opus. |
