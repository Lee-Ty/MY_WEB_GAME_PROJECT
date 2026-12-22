# GAME DESIGN — Tính năng và cơ chế

Mọi mục dưới đây đều **có trong bản hiện tại** (`app/sa-ban-giao-thong.html`). Tên hằng số trong ngoặc là tên thật trong mã. Các giá trị liệt kê đã được đối chiếu trực tiếp với mã.

## Màn hình
- **Thanh công cụ** (`#top`): ▶ Chạy/⏸ Dừng · ⟲ Về đầu · ↶ Hoàn tác · ↷ Làm lại · 🎮 Tự lái · ⏺ Quay video (quay trực tiếp) · 🎥 Theo xe + ô chọn xe (`#camSel`) · 🕒 Thời gian · ⛶ Toàn map · 🏷 Tốc độ · đồng hồ giây · dòng thông báo (`say()`).
- **Map**: canvas `#cv`, nhìn từ trên xuống, đơn vị mét.
- **Thanh thời gian**: canvas `#tl`, cao 104 px, có thể ẩn (localStorage `sabanTl`).
- **Bảng điều khiển** bên phải (bên dưới khi màn hình ≤ 760 px), 7 tab (`TABS`): **Xe · Map · Đèn · Mẹo · Camera · Âm thanh · File/Video**.
- **Phím tắt**: Space chạy/dừng (trừ khi đang tự lái hoặc đang gõ chữ); hết timeline thì tự về giây 0 và dừng; Ctrl+Z hoàn tác; Ctrl+Y hoặc Ctrl+Shift+Z làm lại.
- **Tự lái** (`KM`): mũi tên hoặc WASD; Q/E xi nhan trái/phải; X đèn khẩn cấp; H bóp còi. Nút cảm ứng (`#pad`): ◀ ▶ ⇦💡 💡⇨ ⚠ 📢 Phanh Ga.

## Loại xe (`TYPES`, kích thước dài × rộng, mét)
car Ô tô 4,4×1,9 · moto Xe máy 2×0,8 · truck Xe tải 7×2,4 · bus Xe buýt 9×2,5 · bike Xe đạp 1,75×0,65 · ped Người đi bộ 0,6×0,65 · army Xe quân sự 6,8×2,4 · police Xe công an 4,7×1,9 · ambulance Xe cứu thương 5,4×2,05 · fire Xe cứu hỏa 8,4×2,5.
- Xe ưu tiên (`PRIO`): police, ambulance, fire. Xe quân sự là ưu tiên khi `prio=true`. Luôn kiểm tra bằng `isPrio(vehicle)`.

## Tab Xe
- Hiệu ứng **💬 Thoại** và **🛞 Vệt đường đi**; **Bóng đổ của xe** (Vừa / Nhẹ / Tắt); loại xe **bán tải** (`pickup`).
- **Xe container** (`container`): thùng 20/40 feet, màu thùng riêng; rơ-moóc cắt vào trong cua; tăng tốc và phanh chậm hơn.
- **Lên xe buýt** (người đi bộ): chọn xe buýt; khi xe dừng và người tới cửa bên phải thì biến vào xe, không tính va chạm.
- Mỗi xe: tên, loại, màu, giây xuất phát (`start`), tự dừng đèn đỏ/vàng (`obey`), giữ khoảng cách và nhường người đi bộ (`keep`), hết lịch trình thì đứng lại hoặc biến mất (`end:'stop'|'hide'`). Có đặt xe chính ★ (`S.mainId`), nhân bản, xoá.
- **Lịch trình** `pts:[{x,y,v (km/h),wait (giây),sig}]`. Kéo số trên map để sửa điểm. `sig`: tắt / trái / phải / khẩn cấp. Có thể thay lịch trình bằng lượt tự lái đã ghi (`rec`, `recHz=60`).
- Người đi bộ và xe đạp có kiểu (`PEDSTYLE`): người lớn, nón lá, trẻ em, mũ bảo hiểm. Vẽ to 1,3 lần (chỉnh được, chỉ ảnh hưởng hình).
- Đèn pha/hậu: tự bật khi tối hoặc mưa / luôn bật / luôn tắt.
- Xi nhan và đèn khẩn cấp: nhịp nháy, cỡ quầng sáng, tiếng riêng, khẩn cấp suốt, biểu tượng ⚠.
- Xe ưu tiên: đèn ưu tiên luôn nháy / chỉ khi hú còi / tắt. **Khi đang hú còi, xe được qua đèn đỏ và không bị chấm lỗi.**
- **Hiệu ứng đi theo xe** (`FXT`): `focus` Highlight · `x` ✗ SAI · `v` ✓ ĐÚNG · `horn` 📢 Bóp còi · `hazard` ⚠ Đèn khẩn cấp · `cam` 📸 Camera phạt nguội · `siren` 🚨 Còi hú (chỉ xe ưu tiên). Mỗi hiệu ứng có giây bắt đầu, thời lượng, âm thanh, nút Xem thử/Dừng.
- Hiển thị chung: popup tốc độ (tắt / xe chính / tất cả / từng xe), cỡ popup tốc độ, cỡ người và xe đạp, độ đậm hiệu ứng còi, tự hiện ✗ khi xe chính mắc lỗi.
- **Va chạm** (`crashCfg`): bật/tắt hiệu ứng, độ mạnh, rung khung hình, tiếng (có sẵn / tệp / tắt), âm lượng, xe dừng sau va chạm, tự phanh tránh xe cắt ngang (thử nghiệm, **mặc định tắt**).

## Tab Map
- Đường dọc (`dir:'v'`) hoặc ngang (`'h'`). Mỗi đường có tim, hai đầu, 1–4 làn mỗi chiều. Các tuỳ chọn:
  - **Vạch vàng chia hai chiều**: đôi liền, đơn liền, đứt, đứt một bên liền một bên (2 kiểu), không kẻ. Có thể chuyển thành liền khi gần giao lộ.
  - **Vạch trắng chia làn**: đứt và chuyển liền gần giao lộ, đứt toàn bộ, hoặc liền toàn bộ.
  - **Vạch dừng**: chung / làn chờ xe hai bánh ("LÀN CHỜ XE 02 BÁNH") / làn ngoài cho xe máy.
  - **Làn xe buýt** từng chiều, vạch liền hoặc đứt, tô nền.
  - **Dải phân cách**: con lươn hoặc lớn; bê tông, rào sắt, cỏ, cỏ và cây; có chỗ mở.
- **Tự dời cảnh vật** khi đổi số làn hoặc dải phân cách (`shiftForMedian`, `pushOutScene`). Nút 🧹 đẩy vật đang đè ra khỏi đường.
- **Vật đặt lên map** (`objs[].k`): tree, house, mũi tên S/L/R/SL/SR, sign, signal, gantry, yellowbox (mắt võng), chevron (xương cá), crosswalk, roadtext, busstop, parking, driveway, building, lamp.
- **Giá long môn** (`newGantry`): bảng làn, biển hoặc chữ; đèn riêng hoặc mượn đèn khác; tự chia bảng theo làn.
- **Map mẫu** (`TEMPLATES`): `city` Ngã tư thành phố · `boulevard` Đại lộ (làn buýt, giá long môn) · `parking` Phố có bãi giữ xe · `priority` Xe ưu tiên, đêm mưa, phạt nguội. Có tạo cảnh phố tự động (`cityFill`, vật có `gen:true`) và xoá cảnh tự tạo.
- **Thời tiết** (`envCfg`): ban ngày / chiều tối / ban đêm; không mưa / mưa nhỏ / mưa to (sấm chớp). Tuỳ chọn đèn xe, đèn đường, cửa sổ sáng, biển sáng, xe chậm và giữ xa hơn khi mưa/đêm, tiếng mưa, sấm.
- **Thư viện biển báo**: 207 mẫu, 375 biến thể, nhóm P/W/R/I/S/IE và nhóm tự tạo X. Tìm không dấu, chọn biến thể, số trên biển, biển phụ, cỡ. Duyệt ✓/✗ kèm ghi chú (`S.review`), lọc theo ⚠/✗/✓, chép danh sách cần sửa (định dạng `MÃ: ghi chú`). Nạp ảnh thay biển (`S.signImg`), tự tạo biển từ ảnh (`S.custom`). Nội dung luật sửa được (`S.lawEdit`), có nút tạo popup luật từ biển.

## Tab Đèn
- Cỡ cụm đèn, cỡ số đếm giây.
- Mỗi giao lộ (`S.lights[key]`): bật đèn, kẻ mắt võng giữa giao lộ, pha chung (`gv` xanh dọc, `gh` xanh ngang, `y` vàng, `ar` đỏ cả hai, `off` lệch pha, `num` hiện số).
- **Chỉnh riêng từng hướng** (`heads[up|down|left|right]`): kiểu 3 màu / 2 màu / 1 vàng / người đi bộ; lắp dọc hoặc ngang.
  - Đèn chính (`MAINMODE`): auto theo pha · own hẹn giờ riêng · manual thủ công theo mốc giây · green · red · flash vàng nháy · off · none.
  - Mũi tên trái/thẳng/phải (`ARRMODE`): none · green · with (cùng màu đèn chính) · cross (xanh khi hướng cắt ngang xanh) · own · manual · red (cấm hướng). Khi mũi tên không xanh: tắt hoặc sáng đỏ (`dark`).
- Đèn đặt riêng (`objs` k=signal): 3 màu, 2 màu, vàng nháy, người đi bộ; đặt tại vạch dừng, có bề rộng điều khiển.
- **Đèn thủ công**: khi đang chạy, bấm đèn trên map để đổi màu (`tapSignal`); mỗi lần bấm thành một mốc trong `plan`.

## Tab Mẹo (popup) và khung phóng to
- Kiểu popup (`PTHEME`): tip 💡 "MẸO GHI NHỚ" (xanh lá) · law § "GIẢI THÍCH" (xanh dương) · warn ! "LƯU Ý" (đỏ).
- Hiện theo giây hoặc khi xe chính đi hết lịch trình (`atEnd`). Có thời lượng (0 = tới hết), thanh đếm, vị trí (auto né xe chính / bottom / middle / top), dịch ngang/dọc, độ rộng, cỡ chữ.
- Bố cục 4 phần: **Tiêu đề · Biển báo · Nội dung luật (tự lấy theo biển hoặc tự nhập) · Mẹo/lưu ý**.
- Kéo popup bằng chuột. **Mẫu vị trí** (`popPresets`, localStorage `sabanPopPresets`). Nút × để tắt popup khi xem trước (không có trong video).
- **🔍 Khung phóng to** (`zooms`): phóng một điểm hoặc bám theo xe; 1–8 lần; tròn hoặc chữ nhật; màu viền, đường nối, chú thích, giây bắt đầu, thời lượng; kéo được.

## Tab Camera
- Camera mặc định của video: theo xe nào, độ phóng (mặc định 36 px/m), nhìn trước xe (mặc định 6 m).
- Kịch bản camera theo giây (`CAMMODE`): follow theo một xe · hold dừng theo · point chuyển tới khung đã chọn, có thời gian chuyển cảnh.
- Xem đúng khung 9:16 khi chạy. Đang quay mà bấm 🎥 thì camera đứng lại; bấm lần nữa để theo tiếp.

## Tab Âm thanh
- Còi theo loại xe (`HORNS`): car1 còi đôi, car2 bíp bíp, moto1 tít, moto2 tít tít, truck1 còi hơi trầm, truck2 còi hơi hai hồi, bus1 hai nốt, bell chuông xe đạp.
- Còi hú (`SIRENS`): wail, yelp, hilo, none. Có âm lượng.
- Tiếng camera phạt nguội; tiếng xi nhan (ting tong / tích tắc rơ-le / tắt; xe chính luôn có tiếng; thêm xe đang theo / tất cả); tiếng hiệu ứng focus/✗/✓.
- Nạp tệp âm thanh riêng (dưới 12 MB, lưu base64 trong dự án) và đặt theo giây (`tracks`), có âm lượng và lặp.
- Mọi tiếng có sẵn đều **tổng hợp bằng mã** (`synth` trong `audio2.js`), không cần tệp ngoài.

## Tab Map (cập nhật 01/12/2026)
- **Màu vỉa hè** (`S.map.sideColor`): ô màu và 4 màu mẫu.

## Tab File/Video
- **🖼 Khung xuất** (thanh công cụ): xem và sửa ngay trên khung sẽ xuất. Vị trí/cỡ mẹo, khung phóng to, tiêu đề nhớ riêng cho dọc và ngang.
- **Khung hình đăng** (`S.rec.frame`, `FRAMES`): Dọc 9:16 1080×1920 (mặc định) hoặc Ngang 16:9 1920×1080. Áp dụng cho xem trước, xuất MP4 và quay trực tiếp.
- Tiêu đề video, thời gian hiện (0 = suốt video), vị trí tiêu đề (trên/giữa/dưới, dịch, cỡ, lưu mặc định vào localStorage `sabanTitle`).
- 💾 Lưu file / 📂 Mở file (JSON), Cảnh mẫu, Map trống. "Dùng lượt vừa lái cho xe chính".
- Quay: chạy lại từ đầu (tuỳ chọn), giây bắt đầu, giây kết thúc (0 = tự dừng).
- **🎞 Xuất MP4 từng khung** (khuyên dùng): 60 hoặc 30 hình/giây; 8/12/20 Mbps; H.264 + AAC (hoặc Opus nếu máy không có AAC).
- ⏺ Quay trực tiếp (MediaRecorder): dùng khi muốn tự lái hoặc bấm đèn tay lúc quay.
- Danh sách lỗi của xe chính.

## Thanh thời gian (`timeline.js`)
Các hàng: Camera / Mẹo (popup, khung phóng to) / Hiệu ứng / Âm thanh, cùng hai mốc xanh bắt đầu và kết thúc quay. Kéo khối để đổi giây; bấm thanh để tua; bấm khối để mở đúng mục chỉnh.

## Cơ chế mô phỏng
- Bước cố định `DT=1/60` giây; khi vẽ thì nội suy giữa hai bước (`renderSmooth`).
- Đường đi bo góc, làm mượt Gauss. Xe theo **mô hình xe đạp**: trục trước bám đường, trục sau bị kéo theo (trượt ~0,001%). Người đi bộ đi theo đường làm mượt nhẹ.
- Tốc độ đích = tốc độ điểm kế tiếp × hệ số thời tiết (`envSpeed`). Phanh để dừng ở điểm chờ hoặc điểm cuối (`envBR()`, mặc định 4 m/s²). Dừng đèn đỏ/vàng nếu kịp; qua vàng nháy ≤ 20 km/h; giữ khoảng cách xe trước (`ahead`); nhường người đi bộ.
- Đèn xét theo hướng rẽ dự đoán (`turnOf`) và tín hiệu hiệu lực (`effState`): mũi tên xanh cho đi hướng đó; mũi tên đỏ cấm hướng đó. Ô tô dừng lùi sau làn chờ xe hai bánh (`setback`).
- **Chấm lỗi xe chính** (`judge`):
  - đè vạch liền chia hai chiều;
  - lấn chiều ngược không bật xi nhan trái; về làn không bật xi nhan phải;
  - chuyển làn đè vạch liền hoặc không bật đúng xi nhan;
  - đè dải phân cách;
  - vào làn buýt quá 1,2 giây;
  - dừng trên mắt võng quá 1 giây;
  - đè vạch kênh hoá;
  - vượt đèn đỏ; người đi bộ sang đường khi đèn đỏ;
  - va chạm.

  Xe ưu tiên đang hú còi không bị chấm lỗi vượt đèn đỏ.
- **Va chạm** (`detectCrash`): mọi cặp xe trừ hai người đi bộ. Tạo hiệu ứng và có thể làm cả hai xe dừng.

## Thứ tự lớp vẽ (đã đối chiếu `render.js`)
- **Video** (`renderVideo`): `drawScene` (đường → vạch, bãi xe, mũi tên → nhà, cây → cột đèn → người đi bộ → xe → biển → giá long môn) → `drawEnv` → `drawFx` → `drawCrash` → `speedTags` → **`drawTop`** (đèn tín hiệu) → `drawFlash` → `drawCamFx` → **`drawZooms` → `drawTitle` → `drawPopups`**.
- **Xem trước** (`render`): tương tự nhưng không vẽ tiêu đề; thêm `drawEdit`, dải báo lỗi, HUD tự lái.
