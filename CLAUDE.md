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
  B=$(mktemp -d) && cp src/base/app_v5.html src/build/patch.py src/modules/*.js data/video_mau/CAPTION_T{ONG_HOP,HAY_HIEU}.md "$B"/ && (cd "$B" && python3 patch.py && node --check combined.js)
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
- Hai kênh Chính (Lái Cứng, mặc định) và Thầy Hiếu (19/12/2026, `thayhieu.js`, nút `#bKenh` trên thanh công cụ): tách biệt, chỉ dùng chung file cảnh. Kênh là cài đặt của app, không ghi vào file cảnh. Chữ nào mang tên kênh thì cho đi qua `kenhChu()`. Kiểu Thầy Hiếu: xe ngọc trai viền vàng, logo chỉ có trên xe chính, không đặt trên xe phụ. Thêm loại xe mới thì vẽ cả trong `THXE`.
- Bảng đào tạo kênh Thầy Hiếu (20/12/2026, `bangDT`, chữ ở `DT_TH`, `thayhieu.js`): mẫu 2 "Cột đỏ trái", người dùng chọn; hiện cùng thẻ tổng kết cuối video, giữa thẻ và bảng KẾT QUẢ, không đè lên hai bảng đó; hạng bằng ghi A1 – A – B – C, 5 dòng thông tin theo ảnh người dùng gửi (đã chốt).
- Thẻ tổng kết kênh Thầy Hiếu (người dùng chốt 20/12/2026): nhãn "LUẬT NÓI GÌ?", "GHI NHỚ", "BẠN NGHĨ SAO?" hiện thành "THẦY DẶN" (`thayDan`), bảng KẾT QUẢ và tiếng của nó ẩn mặc định (`kqAn`, `S.view.kqTH`). File cảnh vẫn ghi "LUẬT NÓI GÌ?" và vẫn có `score` cho kênh Chính.
- Cảnh vật kênh Thầy Hiếu: kiểu "Sa bàn ngọc trai" (19/12/2026, `style_ngoctrai.js`), không nét mực, không logo trên cảnh vật. Thêm vật mới trên map thì vẽ cho cả kiểu này.
- Kênh Thầy Hiếu (người dùng chốt 19/12/2026): không hiện camera phạt nguội; logo luôn đủ chữ HIEUPHAN; số điện thoại 0945 614 614 (`SDT_TH`) có ở nhãn góc video (mẫu 1 "Dải số đỏ", đã chốt) và tựa đề mở đầu, không ghi lên xe (20/12/2026); chân thẻ mẹo là "Follow Thầy Hiếu để lái xe an toàn"; tựa đề mở đầu là mẫu "Đèn tín hiệu" (mặc định, đã chốt), còn mẫu phụ Vành logo, phong cách ít màu, chữ lớn, không viền vàng.
- Nút chép caption (19/12/2026, `caption.js`, nhóm `#bCap` cạnh nút kênh): caption sinh lúc dựng từ `data/video_mau/CAPTION_TONG_HOP.md` (Chính) và `CAPTION_THAY_HIEU.md` (Thầy Hiếu). Kênh Thầy Hiếu có khuôn riêng "Thầy ơi / Thầy trả lời / THẦY DẶN" (`kenh.md` mục 6b), không dùng khuôn kênh Chính. Sửa hay thêm caption thì sửa hai file này rồi dựng lại và giao bản mới. Số bài lấy từ tên file `videoN_...` lúc mở, nhớ ở `S.bai`. Thiếu caption thì báo, không lấy của kênh hay bài khác.
- Số bài riêng của Thầy Hiếu (27/12/2026, người dùng yêu cầu): bài viết riêng cho kênh này đánh số từ 1, không nối vào số video chung. File `data/video_mau/thay_hieu/thayhieuN_<ten>.json`, kịch bản `thay_hieu/KICH_BAN.md`, caption `## Bài riêng N: ...` trong `CAPTION_THAY_HIEU.md` (`S.baiTH`, khoá `rN`). `videoN_` là của kênh Chính (video 1 – 52 dùng chung cảnh).
- Xe chính luôn ưu tiên mẫu trắng "Sóng chàm" (mẫu 6, `skin.js`), người dùng vẫn tự đổi được. Xe chính là xe máy cũng mặc mẫu này (14/12/2026).
- Xe chính có quầng sáng xanh lam nhạt (`quang.js`, `S.view.quang`), vẽ trên mặt đường, dưới mọi xe và vật để không che gì; bật mặc định. Kênh Thầy Hiếu: không có quầng sáng; nền thẻ tốc độ trên đầu xe trong còn 50%, số giữ rõ (`theMo`, `thayhieu.js`); chuyển cảnh không hiện thẻ "TRƯỜNG HỢP n" giữa màn tối; vệt gió là mẫu 1 "Gạch gió rời" (`windGach`, `wind.js`, người dùng chọn 20/12/2026): vài gạch ngắn trôi về sau rồi tan, không đứng yên, không chạm đuôi xe, rõ dần theo tốc độ, chạy chậm gần như không thấy (người dùng chốt 19/12/2026).
- Khung nhìn ra sau như gương thật (`guong.js`, `z.nhin` trong `S.zooms`): gương cửa trái, phải, gương trong xe, camera lùi; chỉ dùng khi tài xế đang quan sát, mỗi trường hợp tối đa một khung, giữ tới khi xe phía sau qua hẳn; ảnh trong khung lật ngang (`S.view.guongLat`), góc nhìn cố định. Chùm nhìn (`look`, `f.kieu`): nhìn gương thì từ chiếc gương, đứng yên; chỉ nhìn phía trước mới quét.
- Góc nhìn từ ghế tài xế (22/12/2026, `ghelai.js`, `z.nhin='ghe'`): khung lớn vẽ kiểu thật từ mắt tài xế xe lớn; capô che theo hình học, xe chính trong điểm mù hiện thành bóng x-ray, cỡ 70% (`z.xs`, người dùng chọn 23/12/2026). Hai bàn tay và vô lăng vẽ 2D, mẫu 2 "Phẳng, không viền" (`taylai.js`, người dùng chọn 23/12/2026, không dùng khối 3D). Bài 48 trường hợp 2 dùng; container bài này là đầu Mỹ trắng, thùng 40 feet (người dùng chốt).
- Góc nhìn của người lái xe máy (23/12/2026, cùng `z.nhin='ghe'`, `z.target` là xe máy): người đi bộ trong `z.them` bị xe lớn che thì hiện bóng x-ray, ló ra tới đâu bóng tan tới đó; bài 49 trường hợp 1 dùng. Biển ở vạch đi bộ bài 49 là W.224 (người dùng chốt).
- Hình thêm ngày 28/12/2026 (người dùng đồng ý vẽ): ổ gà, đá dăm, vùng ngập, quả bóng, chậu hoa, cầu vượt ở `matduong.js`; khung khoang xe và bàn đạp (`z.nhin='khoang'`, `'bandap'`) ở `trongxe.js`. Vẽ cho cả ba kiểu hình; bài không dùng thì hình không đổi. Không để xe chạm trẻ em: dùng dừng hình (`dong_bang` trong `v60.py`).
- Vùng quét của container (`fx path`, `area`) là MỘT vùng gộp đầu kéo và rơ-moóc, không tách hai dải (`quetGop`, `scenefx.js`, người dùng chốt 22/12/2026).
- Dựng cảnh JSON từ kịch bản: dùng skill `dung-canh-sa-ban` (`.claude/skills/dung-canh-sa-ban/SKILL.md`). Mọi xe trong cảnh đi bằng Lịch trình (`pts`), không dùng `rec`.
- Mọi bài (22/12/2026): xe không cán lề, leo vỉa hè nếu kịch bản không yêu cầu; người đi bộ qua đường đi trong vạch kẻ; dấu ✓ ✗ nằm trên xe. Soát bằng `soat_le.py`, `soat_dau.py` của skill trước khi giao.
- Màu vạch đường (19/12/2026): trắng phân làn cùng chiều, vàng phân hai chiều xe chạy. Tim đường ghép bằng `ramp` phải có `edgeCol="yellow"`.
- Thư mục mở sẵn (22/12/2026, `thumuc.js`): Export kênh Chính vào `drive_car\ExportVideo`, kênh Thầy Hiếu vào `ExportVideo\ThayHieu`, Mở file ở `data\video_mau`; người dùng chọn thư mục `drive_car` một lần, app nhớ.
- `drawScene` bỏ qua vật nằm hẳn ngoài khung (`NGOAI`, `render.js`). Thêm loại vật có hình vươn xa chân vật thì đừng đưa vào `NGOAI`; sửa chỗ này phải so từng điểm ảnh với bản trước.
- Giữ offline: không thêm CDN hay gọi mạng.
- Không tự làm đề xuất khi chưa được đồng ý. Nội dung luật là tóm tắt, không có mức phạt.
- Không xoá, đổi tên hay di chuyển file trong `history/`, `deliverables/`, `reference_from_user/`.

## Sau mỗi lần thay đổi
Giao bản mới:
1. Lưu bản cũ thành `history/app_vN.html` (dùng số trống kế tiếp trong `history/`; bản kế tiếp là v171).
2. Copy bản dựng vào `app/` và `deliverables/`.
3. Cập nhật `00_AI_MEMORY/CURRENT_STATUS.md`, `DEVELOPMENT_LOG.md`, `TASK_ROADMAP.md`.
