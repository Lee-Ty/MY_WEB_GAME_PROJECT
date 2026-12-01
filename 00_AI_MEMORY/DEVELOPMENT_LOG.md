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

## 01/12/2026: khung hình đăng dọc/ngang (bản trước lưu `history/app_v9.html`)
- `render.js`: `FRAMES`, `frameDim()`, `frameLock`, `syncOut()`. Xuất và quay khoá cỡ khung bằng `frameLock`.
- Cỡ chữ, mưa, khung phóng to tính theo **cạnh ngắn** (`Math.min(W,H)`), nên khung dọc không đổi. Popup đặt "trên" ở khung ngang hạ xuống dưới tiêu đề.
- Máy Windows: `patch.py` ghi ra CRLF, phải `tr -d ''` trước khi so sánh hoặc giao. Cần `PYTHONUTF8=1`.

## 01/12/2026: chế độ Khung xuất, vị trí riêng từng khung (bản trước lưu `history/app_v10.html`)
- `render.js`: `renderFrameView`, `frameViewOn`, `frameFree`, `frameCam`, `switchFrame`/`swapLayout`, `drawPathLine`, `mapRects`; `renderVideo(preview,{cam,edit})`. `events.js`: `saveFrameCue`, thanh `#frameBar`, kéo tiêu đề. `patch.py`: nút `#bFrame`.
- Cách làm vị trí riêng: trường đang dùng (`dx`, `px`, `size`…) luôn là của khung đang chọn, khung kia cất trong `.layouts`; nên mã đọc/ghi cũ không phải đổi. Thêm trường vị trí mới thì bổ sung vào `LAYKEYS`.
- Lỗi đã sửa khi thử: thẻ popup đang chọn hiện thêm để chỉnh đã che khung phóng to.

## 01/12/2026: container, lên xe buýt (bản trước lưu `history/app_v11.html`)
- Module mới `trailer.js` (sau `actors.js`): `trailStep`, `boxesOf`, `reachOf`, `tailPt`, `MODEL.container`, `boardCheck`, `boardSkip`, `aheadSkip`, `holdBus`.
- Xe nhiều hộp: va chạm, giữ khoảng cách, khung camera phạt nguội dùng `boxesOf()`. Thêm tính năng xét hình dạng xe thì dùng hàm này, đừng chỉ dùng `TYPES[...].l`.
- Có sẵn từ trước (chưa sửa): `playCrash` lỗi nếu va chạm xảy ra khi `AC` chưa được tạo.

## 01/12/2026: thoại, ✓/✗ trên đèn, bóng đổ, vệt đường đi, bán tải (bản trước `history/app_v12.html`)
- Quyết định của người dùng: dấu ✓/✗ nằm trên đèn tín hiệu (né cụm đèn bằng `dodgeLamps`).
- `scenefx.js`: `drawShadow`, `drawBubbles`, `drawMarks`, `drawPathGuides`, `futurePoses` (chạy thử `followPath` trên bản sao xe).

## 01/12/2026: bong bóng vẽ lại, popup mẹo đẹp hơn (bản trước `history/app_v13.html`)
- Bong bóng: `inkFill(g,u,parts)` là cách viền chung; mỗi hình là một hàm dựng đường đi. Thêm kiểu mới thì thêm một `parts.push`.
- Popup: `PTHEME` có thêm `d` (màu đậm cho gradient) và `soft` (nền khối luật). `rrPath` (scenefx.js) dùng để vẽ viền card.
- Lỗi đã sửa khi thử: kích thước đám mây bị tính sai làm chữ tràn; nhãn lặp trên popup.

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
