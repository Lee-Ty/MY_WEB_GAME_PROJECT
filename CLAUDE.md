# CLAUDE.md — Sa Bàn Giao Thông

Web app offline trong **một file HTML**: dựng cảnh giao thông Việt Nam nhìn từ trên xuống và xuất video dọc 1080×1920, 60 hình/giây, dạy luật giao thông. Chủ dự án dùng **tiếng Việt**: trả lời, viết giao diện và thông báo bằng tiếng Việt.

## Đọc trước khi làm bất cứ việc gì
1. `00_AI_MEMORY/START_HERE.md` (bản đồ nhanh, lệnh cần nhớ)
2. `00_AI_MEMORY/AI_HANDOFF.md` (kiến trúc, quy trình sửa, **quy tắc bắt buộc**)
3. Các file còn lại trong `00_AI_MEMORY/` khi cần: PROJECT_OVERVIEW, GAME_DESIGN, CURRENT_STATUS, TASK_ROADMAP, DEVELOPMENT_LOG.

## Quy tắc cốt lõi
- `app/sa-ban-giao-thong.html` là **file được sinh ra**. Không sửa tay. Sửa `src/modules/*.js`, hoặc thêm `sub()`/`cut()` vào `src/build/patch.py` cho phần bản nền `src/base/app_v5.html`.
- Dựng trong thư mục tạm, không dựng trong repo:
  ```bash
  B=$(mktemp -d) && cp src/base/app_v5.html src/build/patch.py src/modules/*.js "$B"/ && (cd "$B" && python3 patch.py && node --check combined.js)
  ```
  Chưa sửa gì thì `cmp "$B/app.html" app/sa-ban-giao-thong.html` phải giống hệt.
- Kiểm tra nhanh: `NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/quick_check.js "$B/app.html"` (phải 0 lỗi JS).
- Mọi hàm và biến là **toàn cục**: grep trùng tên trước khi thêm.
- Thứ tự lớp (người dùng đổi 01/12/2026, cập nhật 02/12/2026): tiêu đề, popup mẹo, khung phóng to > bong bóng thoại > dấu ✓/✗ và nhãn đầu xe > cây > đèn tín hiệu > hiệu ứng khác > biển báo và giá long môn > nhà (tòa nhà) > đèn đường (cột, cần, bóng đèn; bóng cột ở mặt đất) > xe và người đi bộ > vệt đường đi > mặt đường. Bóng râm cây vẽ ngay trên mặt đường, dưới xe. Cây được vẽ trong `drawTop` (render.js), sau đèn tín hiệu. Ban đêm: cột đèn đường nằm trên quầng sáng của nó; cây bị phủ tối như vật khác và được đèn đường chiếu sáng.
- Không truyền `shade()` vào `paint()`. Hàm làm lại thao tác là `redo_` (`redo` là "chạy lại cảnh").
- Trường mới trong `S`: đặt mặc định trong `migrate()` để file cũ vẫn mở được.
- Hình vẽ theo thời gian dùng `T` và hàm băm, không dùng `Math.random()`. Âm thanh phải đi qua `playBuf()`.
- Kiểu hình vẽ (13/12/2026): cách thêm kiểu mới ghi ở đầu `src/modules/styles.js`. Sửa hình gốc thì kiểm tra cả kiểu `goc` và `dongho`. Kiểu Đông Hồ không vẽ hoa trên xe.
- Tiếng máy xe chính mặc định là mẫu 3 "V6 êm" (`tiengmay.js`, `S.may`), bật ở mọi cảnh; tắt khi popup tổng kết cuối cùng hiện lên.
- Tựa đề mở đầu clip (`tuade.js`, `S.tuaDe`): mẫu "Mặt trời" có logo Lái Cứng, 1 giây, màu ngẫu nhiên mỗi clip trong 8 bộ `TDMAU` (lưu ở `S.tuaDe.mau`); cảnh mới từ bộ sinh tự bật, cảnh cũ mặc định tắt. Thời gian cảnh `T` đứng yên khi tựa đề chạy.
- Xe chính luôn ưu tiên mẫu trắng "Sóng chàm" (mẫu 6, `skin.js`), người dùng vẫn tự đổi được. Xe chính là xe máy cũng mặc mẫu này (14/12/2026).
- Xe chính có quầng sáng xanh lam nhạt (`quang.js`, `S.view.quang`), vẽ trên mặt đường, dưới mọi xe và vật để không che gì; bật mặc định.
- Khung nhìn ra sau như gương thật (`guong.js`, `z.nhin` trong `S.zooms`): gương cửa trái, phải, gương trong xe, camera lùi; chỉ dùng khi tài xế đang quan sát, mỗi trường hợp tối đa một khung, giữ tới khi xe phía sau qua hẳn; ảnh trong khung lật ngang (`S.view.guongLat`), góc nhìn cố định. Chùm nhìn (`look`, `f.kieu`): nhìn gương thì từ chiếc gương, đứng yên; chỉ nhìn phía trước mới quét.
- Dựng cảnh JSON từ kịch bản: dùng skill `dung-canh-sa-ban` (`.claude/skills/dung-canh-sa-ban/SKILL.md`). Mọi xe trong cảnh đi bằng Lịch trình (`pts`), không dùng `rec`.
- Giữ offline: không thêm CDN hay gọi mạng.
- Không tự làm đề xuất khi chưa được đồng ý. Nội dung luật là tóm tắt, không có mức phạt.
- Không xoá, đổi tên hay di chuyển file trong `history/`, `deliverables/`, `reference_from_user/`.

## Sau mỗi lần thay đổi
Giao bản mới:
1. Lưu bản cũ thành `history/app_vN.html` (dùng số trống kế tiếp trong `history/`; bản kế tiếp là v127).
2. Copy bản dựng vào `app/` và `deliverables/`.
3. Cập nhật `00_AI_MEMORY/CURRENT_STATUS.md`, `DEVELOPMENT_LOG.md`, `TASK_ROADMAP.md`.
