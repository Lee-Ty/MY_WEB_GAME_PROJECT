# 02 — THIẾT KẾ: TÍNH NĂNG VÀ CƠ CHẾ

Mọi mục dưới đây **đã có trong bản mới nhất** (`app/sa-ban-giao-thong.html`) và đã chạy qua kiểm thử tự động trên Chromium, trừ chỗ ghi khác.

## Màn hình
- Thanh công cụ: ▶ Chạy/⏸ Dừng · ⟲ Về đầu · ↶ Hoàn tác · ↷ Làm lại · 🎮 Tự lái · ⏺ Quay video (quay trực tiếp) · 🎥 Theo xe + ô chọn xe được theo · 🕒 Thời gian (ẩn/hiện thanh thời gian) · ⛶ Toàn map · 🏷 Tốc độ (bật/tắt popup tốc độ) · đồng hồ giây · dòng thông báo.
- Map vẽ trên canvas, nhìn từ trên xuống, đơn vị mét. Bên dưới là **thanh thời gian kéo thả** cao 104 px. Bên phải (hoặc phía dưới trên điện thoại) là bảng điều khiển có 7 tab: **Xe · Map · Đèn · Mẹo · Camera · Âm thanh · File/Video**.
- Phím tắt: Space chạy/dừng; Ctrl+Z hoàn tác; Ctrl+Y hoặc Ctrl+Shift+Z làm lại. Khi tự lái: mũi tên/WASD để lái, Q/E xi nhan trái/phải, X đèn khẩn cấp, H bóp còi. Có nút cảm ứng ◀ ▶ ⇦💡 💡⇨ ⚠ 📢 Phanh Ga.

## Tab Xe
- Loại xe (`TYPES`): car (Ô tô), moto (Xe máy), truck (Xe tải), bus (Xe buýt), bike (Xe đạp), ped (Người đi bộ), army (Xe quân sự), police (Xe công an), ambulance (Xe cứu thương), fire (Xe cứu hỏa).
- Mỗi xe có: tên, loại, màu, giây xuất phát, tự dừng đèn đỏ/vàng (`obey`), tự giữ khoảng cách và nhường người đi bộ (`keep`), hết lịch trình thì đứng lại hoặc biến mất. Đặt xe chính (★), nhân bản, xoá.
- **Lịch trình**: danh sách điểm `{x,y,v km/h,wait giây,sig xi nhan}`. Kéo các số trên map để sửa. Cột xi nhan có Tắt/Trái/Phải/Khẩn cấp. Có thể thay lịch trình bằng **lượt tự lái đã ghi** (`rec`).
- Người đi bộ và xe đạp có kiểu người: người lớn, đội nón lá, trẻ em, đội mũ bảo hiểm. Vẽ to hơn thật 1,3 lần (chỉnh được, chỉ ảnh hưởng hình vẽ).
- Đèn pha/đèn hậu: tự bật khi tối hoặc mưa / luôn bật / luôn tắt.
- Đèn xi nhan, khẩn cấp: số lần nháy mỗi giây, cỡ quầng sáng, tiếng tích tắc riêng, bật khẩn cấp suốt, biểu tượng ⚠.
- Xe ưu tiên (công an, cứu thương, cứu hỏa; xe quân sự khi bật "Là xe ưu tiên"): đèn đỏ/xanh luôn nháy, chỉ nháy khi hú còi, hoặc tắt. **Khi đang hú còi, xe được đi qua đèn đỏ và không bị chấm lỗi.**
- **Hiệu ứng đi theo xe** (`FXT`): Highlight, ✗ SAI, ✓ ĐÚNG, 📢 Bóp còi, ⚠ Đèn khẩn cấp, 📸 Camera phạt nguội, 🚨 Còi hú (chỉ xe ưu tiên). Mỗi hiệu ứng có giây bắt đầu, thời lượng, âm thanh và nút Xem thử/Dừng.
- Hiển thị chung: popup tốc độ (tắt / xe chính / tất cả / từng xe), cỡ popup tốc độ, cỡ người và xe đạp, độ đậm hiệu ứng còi (mặc định 0,6), tự hiện ✗ khi xe chính mắc lỗi.
- **Va chạm** (mục Va chạm): bật/tắt hiệu ứng (chớp sáng, vòng sóng, tia lửa, mảnh vỡ), độ mạnh, độ rung khung hình, tiếng va (có sẵn / tệp riêng / tắt), âm lượng, xe dừng lại sau va chạm, xe tự phanh khi có xe cắt ngang (thử nghiệm, mặc định tắt).

## Tab Map
- Thêm đường dọc hoặc ngang. Mỗi đường có: tim, hai đầu, số làn mỗi chiều (1–4), và các mục:
  - **Vạch vàng chia hai chiều**: đôi liền, đơn liền, một vạch đứt, đứt một bên liền một bên (hai kiểu), không kẻ; tuỳ chọn chuyển thành liền khi gần giao lộ.
  - **Vạch trắng chia làn**: đứt và chuyển liền gần giao lộ / đứt toàn bộ / liền toàn bộ; độ dài đoạn liền.
  - **Vạch dừng**: một vạch chung / làn chờ xe hai bánh phía trước ô tô (chữ "LÀN CHỜ XE 02 BÁNH") / làn ngoài cho xe máy dừng trước.
  - **Làn xe buýt** cho từng chiều (làn ngoài hoặc trong), vạch liền hoặc đứt, tô màu nền.
  - **Dải phân cách cứng**: nhỏ (con lươn) hoặc lớn, bề rộng, kiểu (bê tông, rào sắt, cỏ, cỏ và cây), chỗ mở, rộng chỗ mở.
- **Tự dời cảnh vật** khi đổi số làn hoặc dải phân cách (mặc định bật): đẩy nhà, cây, bãi xe, vạch, đèn và điểm lịch trình ra hai bên, không đè vỉa hè. Có nút 🧹 đẩy vật đang đè ra khỏi đường.
- Vật đặt lên map (bấm nút rồi bấm map): vạch mắt võng, vạch xương cá (chữ V hoặc gạch chéo, trắng/vàng), vạch đi bộ, chữ trên đường, mũi tên làn (S/L/R/SL/SR), trạm xe buýt (có nhà chờ), bãi giữ xe (ô đỗ ô tô/xe máy, tỉ lệ đã đỗ, cổng, thanh chắn tự nâng), lối rẽ vào bãi, tòa nhà (bảng hiệu), cột đèn đường, cây, nhà nhỏ, **giá long môn** (bảng làn, biển báo hoặc chữ; đèn riêng hoặc mượn đèn khác; nút tự chia bảng theo làn).
- Map mẫu: Ngã tư thành phố · Đại lộ (làn buýt, giá long môn) · Phố có bãi giữ xe · Xe ưu tiên, đêm mưa, phạt nguội. Có nút tạo cảnh phố tự động (nhà, cây, cột đèn) và xoá cảnh tự tạo; lát gạch vỉa hè.
- **Thời tiết, ngày đêm**: ban ngày / chiều tối / ban đêm; không mưa / mưa nhỏ / mưa to có sấm chớp. Tuỳ chọn: xe tự bật đèn, đèn đường sáng, cửa sổ sáng, biển báo và bảng hiệu sáng hơn khi tối, xe chạy chậm và giữ xa hơn (mưa nhỏ chậm 10%, mưa to chậm 22% và cách xa thêm 2 m, đêm chậm thêm 10%), tiếng mưa và âm lượng, chớp và sấm.
- **Thư viện biển báo** theo QCVN 41:2024: 207 mẫu, 375 biến thể, nhóm P/W/R/I/S/IE và nhóm tự tạo X. Có tìm kiếm không dấu, chọn biến thể, số trên biển, biển phụ, cỡ biển. Duyệt ✓/✗ kèm ghi chú và lọc (⚠ hình đoán, ✗ cần sửa, ✓ đã duyệt). Chép danh sách cần sửa; nạp ảnh thay cho từng biển hoặc nhiều ảnh một lần (tên file theo mã); tự tạo biển từ ảnh. **Nội dung luật** của từng biển sửa được, có nút tạo popup luật từ biển.

## Tab Đèn
- Cỡ cụm đèn, cỡ số đếm giây.
- Mỗi giao lộ: bật đèn, kẻ mắt võng giữa giao lộ, pha chung (xanh dọc, xanh ngang, vàng, đỏ cả hai hướng, lệch pha, hiện số).
- Chỉnh riêng từng hướng (`L.heads[up|down|left|right]`): loại đèn 3 màu / 2 màu / 1 vàng / người đi bộ; lắp dọc hoặc ngang; đèn chính theo `MAINMODE` (theo pha, hẹn giờ riêng, thủ công theo mốc giây, xanh liên tục, đỏ liên tục, vàng nháy, tắt, không có). Mũi tên trái/thẳng/phải theo `ARRMODE` (không lắp, xanh liên tục, cùng màu đèn chính, xanh khi hướng cắt ngang xanh, hẹn giờ riêng, thủ công, đỏ liên tục). Khi mũi tên không xanh: tắt hoặc sáng mũi tên đỏ. Có dịch vị trí, ẩn hình.
- Đèn đặt riêng: 3 màu, 2 màu, vàng nháy, người đi bộ; đặt tại vạch dừng, chọn chiều, bề rộng điều khiển, có kẻ vạch dừng hay không.
- Đèn thủ công: khi đang chạy, bấm vào đèn trên map để đổi màu; mỗi lần bấm được ghi thành một mốc.

## Tab Mẹo (popup)
- Bật/tắt mọi popup. Mỗi popup có kiểu (`PTHEME`: mẹo xanh lá, luật xanh dương, cảnh báo đỏ), hiện theo giây hoặc khi xe chính đi hết lịch trình, thời lượng (0 = đến hết), thanh đếm, vị trí (tự động né xe chính / dưới / giữa / trên), dịch ngang, dịch dọc, độ rộng, cỡ chữ.
- Bố cục tách rõ: **1. Tiêu đề · 2. Biển báo (chọn từ thư viện) · 3. Nội dung luật (tự lấy theo biển hoặc tự nhập) · 4. Mẹo/lưu ý**.
- Kéo popup bằng chuột trên màn hình xem trước. **Mẫu vị trí**: lưu vị trí và cỡ thành mẫu có tên, áp cho popup khác (lưu trong trình duyệt và file dự án).
- Bấm × trên popup lúc xem trước để tắt nó (× không xuất hiện trong video).
- **🔍 Khung phóng to**: phóng một điểm cố định hoặc bám theo xe; mức phóng 2–8 lần, tròn hoặc chữ nhật, cỡ, vị trí, màu viền, đường nối, chú thích, giây bắt đầu, thời lượng. Kéo được trên màn hình, hiện trên thanh thời gian.

## Tab Camera
- Camera mặc định của video: theo xe nào, độ phóng (mặc định 36), nhìn trước xe (mặc định 6 m).
- Kịch bản camera theo giây (`CAMMODE`): theo một xe / dừng theo / chuyển tới khung đã chọn, có thời gian chuyển cảnh.
- Chọn nhanh xe được theo (ô cạnh nút 🎥). Xem đúng khung 9:16 khi chạy. Đang quay mà bấm 🎥 thì camera trong video đứng lại, bấm lần nữa thì theo tiếp.

## Tab Âm thanh
- Còi theo loại xe (`HORNS`: car1, car2, moto1, moto2, truck1, truck2, bus1, bell), còi hú (`SIRENS`: wail, yelp, hilo) và âm lượng, tiếng camera phạt nguội, tiếng xi nhan (ting tong / tích tắc rơ-le / tắt; phát cho xe chính / xe đang theo / tất cả; âm lượng), tiếng hiệu ứng focus/✗/✓.
- Tải tệp âm thanh của bạn lên (dưới 12 MB, lưu dạng base64 trong dự án) và đặt đoạn lời đọc hoặc nhạc nền theo giây, có âm lượng và lặp.
- Mọi tiếng có sẵn đều tự tổng hợp bằng mã (`synth`), không cần tệp ngoài.

## Tab File/Video
- Tiêu đề trên video, thời gian hiện (0 = suốt video), **vị trí tiêu đề** (trên/giữa/dưới, dịch ngang/dọc, cỡ chữ, nút lưu làm mặc định).
- Lưu file / Mở file (JSON), Cảnh mẫu, Map trống. Dùng lượt vừa tự lái cho xe chính.
- Quay video: bấm quay thì xe chạy lại từ đầu (tuỳ chọn), giây bắt đầu, giây kết thúc (0 = tự dừng khi xe chính xong và popup đã hiện).
- **🎞 Xuất MP4 từng khung** (khuyên dùng): 60 hoặc 30 hình/giây, 8/12/20 Mbps, H.264 + AAC (hoặc Opus nếu máy không có AAC). Luôn mượt, không phụ thuộc tốc độ máy.
- ⏺ Quay trực tiếp (MediaRecorder): dùng khi muốn tự lái hoặc bấm đèn bằng tay lúc đang quay.
- Danh sách lỗi của xe chính.

## Thanh thời gian
Gồm các hàng Camera / Mẹo (popup và khung phóng to) / Hiệu ứng / Âm thanh, cùng hai mốc xanh bắt đầu và kết thúc quay. Kéo khối để đổi giây; bấm vào thanh để tua; bấm vào khối để mở đúng mục chỉnh.

## Cơ chế mô phỏng
- Bước cố định `DT=1/60` giây; khi vẽ thì nội suy giữa hai bước (`renderSmooth`).
- Đi theo đường: đường đi bo góc rồi làm mượt Gauss; xe theo mô hình xe đạp (bicycle model), trục trước bám đường, trục sau bị kéo theo, độ trượt ngang khoảng 0,001%. Người đi bộ đi thẳng theo đường làm mượt nhẹ.
- Tốc độ đích: tốc độ điểm kế tiếp × hệ số thời tiết; giảm tốc để dừng ở điểm chờ hoặc điểm cuối (phanh `envBR()`, mặc định 4 m/s²); dừng đèn đỏ hoặc vàng khi còn kịp; vàng nháy ≤ 20 km/h; giữ khoảng cách với xe trước (`ahead`), nhường người đi bộ sắp vào làn.
- Đèn xét theo hướng rẽ dự đoán của xe (`turnOf`) và tín hiệu hiệu lực (`effState`): mũi tên xanh cho đi hướng đó; mũi tên đỏ (kiểu "dark=red") cấm hướng đó.
- Ô tô dừng lùi sau làn chờ xe hai bánh (`setback`).
- **Lỗi được chấm cho xe chính** (`judge`): đè vạch liền chia hai chiều; lấn sang chiều ngược lại không bật xi nhan trái; trở về làn không bật xi nhan phải; chuyển làn đè vạch liền; chuyển làn không bật đúng xi nhan; đi đè dải phân cách; vào làn xe buýt (xe không phải buýt, quá 1,2 giây, vạch liền); dừng trên vạch mắt võng quá 1 giây; đè vạch kênh hoá; vượt đèn đỏ (kể cả khi qua vạch dừng ô tô); người đi bộ sang đường khi đèn đỏ; va chạm. Xe ưu tiên đang hú còi không bị chấm vượt đèn đỏ.
- Va chạm (mọi cặp xe trừ hai người đi bộ): tạo hiệu ứng, có thể làm cả hai xe dừng.
