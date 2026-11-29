# DEVELOPMENT LOG

Theo tài liệu gốc, giai đoạn 0–7 đều diễn ra ngày 29/11/2026 (giờ Việt Nam). Phần đầu cuộc trò chuyện gốc chỉ còn qua bản tóm tắt, nên giai đoạn 1 ít chi tiết. Chỗ chưa chắc chắn ghi "chưa xác nhận".

## Dòng thời gian
| Giai đoạn | Bản | Nội dung chính | Module mới |
|---|---|---|---|
| 0 | `deliverables/make.py` | Làm thử video bằng Python (PIL + ffmpeg) → `video_mau_chuyen_lan.mp4` | — |
| 1 | app_v1 → v3 | Web app cơ bản: chỉnh map, đèn có số đếm, lịch trình xe; biển báo QCVN 41:2024; PDF duyệt biển, chức năng duyệt ✓/✗. Chi tiết từng bản **chưa xác nhận**. | — |
| 2 | → v4 | Mô hình xe có góc lái; bật/tắt popup tốc độ | — |
| 3 | v4 → v5 | Theo video tham khảo `reference_from_user/5dea9ec7-…mp4`: bánh bị thân che; mô hình xe đạp và làm mượt Gauss (góc xoay tối đa mỗi khung 4,36° → 0,16°, trượt 2,3% → 0,001%); hiệu ứng highlight/✗/✓/còi; âm thanh | (gộp vào bản nền) |
| 4 | v5 → v6 | Nâng cấp lớn: còi theo loại xe; người đi bộ, xe đạp; camera; luật cho biển; mọi loại vạch; map thành phố, bãi xe; giá long môn; đèn luôn trên cùng; đèn riêng, mũi tên; popup có bố cục; tiếng xi nhan. **Bắt đầu kiến trúc `patch.py` + module.** | law, signals, roads, areas, actors, camera, popups, audio2, ui, templates, events, render |
| 5 | v6 → v7 | Tự dời cảnh vật; vị trí mẹo; khoảng quay; camera phạt nguội; xe ưu tiên; mưa và đêm; xuất 60 hình/giây từng khung; thanh thời gian; map mẫu "Xe ưu tiên, đêm mưa, phạt nguội" | env, prio, camfx, more, export, timeline |
| 6 | v7 → v8 | Va chạm tuỳ chỉnh (kèm tự phanh thử nghiệm); bảng hiệu sáng khi tối; đèn pha hình thang; Xem thử → Dừng; vị trí tiêu đề; xe quân sự; kéo popup; mẫu vị trí popup | extra |
| 7 | v8 → bản hiện tại | Tiêu đề, mẹo và khung phóng to nằm trên cùng; xi nhan xe máy nhỏ lại; quầng xi nhan đêm 70%; hoàn tác/làm lại; Space chạy/dừng; khung phóng to | extra2 |
| — | (phiên tiếp quản) | Lập `00_AI_MEMORY/` và `CLAUDE.md`. **Không đổi mã game.** | — |
| — | (phiên tiếp quản) | Dựng cảnh JSON theo video mẫu "Đèn đỏ, mũi tên rẽ phải xanh" (`reference_from_user/5dea9ec7-…mp4`) → `deliverables/den_do_mui_ten_re_phai.json`, script dựng `00_AI_MEMORY/tools/scenes/den_do_mui_ten_re_phai.js`. Đã nạp qua nút Mở file và xuất MP4 39,2 giây 60 hình/giây, không lỗi, không va chạm. **Không đổi mã game.** | — |

## Ghi chú khi dựng cảnh JSON theo video (bài học)
- Dựng cảnh bằng chính hàm của app trong Playwright (`newHead`, `lamp`, `newPopup`, `newZoom`), rồi `S=keepLib(cảnh_mới); migrate(); reset()`. **`keepLib(n)` sửa và trả về chính `n`**: gọi `keepLib(S)` sẽ trả về cảnh cũ.
- Sau `migrate()`, đọc lại object qua `S.lights[...]`, không giữ tham chiếu cũ.
- Gọi `step()` trực tiếp khi chưa khởi tạo âm thanh thì `synth` lỗi `sampleRate`. Đặt `seeking=true` như `seek()` khi mô phỏng trong script.
- Nút "Mở file" (`#fin`) chỉ có khi tab File/Video đang mở.
- Đèn ngã tư: chu kỳ = `gv+gh+2y+2ar`; hướng dọc đỏ từ `gv+y` đến hết chu kỳ. Ví dụ `gv30 gh26 y3 ar1 off33` → hướng đi lên đỏ 31 giây đầu rồi xanh.
- Cụm đèn hướng đi lên tại vạch dừng `y=11,9` được vẽ lệch khỏi toạ độ điều khiển (8,8; 11,9); mũi tên phải nằm khoảng (10,5; 13,2). Khung phóng to nhắm (9,6; 11,6), phóng 2 lần.
- Đường đi được làm mượt nên xe ôm cua sớm. Muốn lách gắt thì phải chừa quãng dài hơn và để cách xe khác ≥ 0,5 m, nếu không sẽ va chạm.
- Dải báo lỗi đỏ (`flash`) luôn hiện trong video khi **xe chính** phạm lỗi. Muốn không có dải này thì đặt xe chính là xe không phạm lỗi, rồi gắn ✗ bằng hiệu ứng tay.

## Quyết định thiết kế đã thống nhất
- Một file HTML offline; giao diện tiếng Việt; mọi thứ có tuỳ chọn.
- Thứ tự lớp: tiêu đề, mẹo, khung phóng to > đèn tín hiệu > hiệu ứng > xe. Lịch sử: giai đoạn 3 đèn nằm dưới xe → giai đoạn 4 đèn trên cùng → giai đoạn 7 tiêu đề và mẹo lên trên đèn.
- Popup tốc độ tự né cụm đèn (`dodgeLamps`).
- Nút Xem thử tự đổi thành Dừng.
- Xe ưu tiên đang hú còi được qua đèn đỏ, không bị chấm lỗi.
- Tự phanh tránh va chạm mặc định tắt.
- Popup "Mẹo cuối video" cũ (`S.tip`) được `migrate()` chuyển thành popup `atEnd`.
- Xuất từng khung (WebCodecs) là cách khuyên dùng. Quay trực tiếp giữ lại cho tự lái hoặc bấm đèn tay.
- Tiếng có sẵn tổng hợp bằng mã để chạy offline.

## Phương án đã thử rồi bỏ
- Quay theo thời gian thực bằng MediaRecorder: máy chậm chỉ được ~30 hình/giây và giật → thêm xuất từng khung.
- Đặt đèn dưới xe → thay bằng đèn trên cùng.
- Vẽ lớp tối ban đêm đủ độ phân giải (~23 ms) → vẽ ở 0,4 độ phân giải, chỉ xử lý vật trong khung (~20 ms).
- Đọc thuvienphapluat.vn bằng WebFetch thất bại → dùng nguồn khác.

## Lỗi đã gặp và cách sửa (bài học cho lần sau)
| Lỗi | Nguyên nhân / cách sửa |
|---|---|
| "VIEW is not defined", "shade is not defined" | Thay khối vẽ xe đã xoá nhầm → thêm lại `VIEW`, `shade`, `qp`. **Bài học: khi `cut()` một khối, kiểm tra các hàm khác còn dùng gì trong khối đó.** |
| Xe cứu hỏa, xe quân sự bị thân đen | `paint()` chỉ nhận hex 6 chữ số; `shade()` trả `rgb()`. **Không truyền `shade()` vào `paint()`**; không dùng hex 3 chữ số. |
| Trùng hàm `shiftForMedian` (roads.js và more.js) | Mọi thứ là toàn cục → xoá bản cũ. **Kiểm tra trùng tên trước khi thêm hàm.** |
| Âm thanh Opus bị hở khi im lặng | Thêm dao động 40 Hz rất nhỏ vào `recDest`. |
| Phát lại bản ghi 60 Hz lệch 1 khung | Bù −1 khi có `recHz`. |
| Headless Chromium không mã hoá AAC | Tự chuyển sang Opus. |
| Bảng tốc độ bị cụm đèn che | `dodgeLamps` dịch bảng sang ngang. |
| Sóng còi mờ; ✗ quá nhỏ | Tăng độ đậm; ✗ cỡ 2,8 × zoom. |
| Hiệu ứng va chạm quá nhỏ | Bán kính tối thiểu theo khung (34 × k). |
| Chữ "LÀN CHỜ / XE 02 BÁNH" đảo dòng | Đổi vị trí hai dòng. |
| Test cũ hỏng sau khi gom mục thu gọn | Cập nhật bộ chọn trong test (xem ghi chú test ở `AI_HANDOFF.md`). |
