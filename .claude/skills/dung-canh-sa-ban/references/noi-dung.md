# Nội dung, nhịp và chữ trên video

## Khung video
| Phần | Giờ | Ghi chú |
|---|---|---|
| Móc câu | 0–3 s | Tiêu đề câu hỏi ≤ 30 ký tự, khung phóng to vào chi tiết then chốt từ giây ~1 |
| TRƯỜNG HỢP 1, sai rõ | ~9 s | Chuyện xảy ra, còi, bong bóng thoại, ✗, rồi popup `chSai` 3,3 s |
| TRƯỜNG HỢP 2, tưởng đúng mà vẫn sai | ~10 s | Khung đỏ chỉ đúng lỗi khó thấy |
| TRƯỜNG HỢP 3, đúng | ~10 s | Làm từng bước đúng luật, ✓, popup `chDung` |
| LUẬT NÓI GÌ? + KẾT QUẢ | ~5 s | Popup `dark` 2–3 gạch đầu dòng, dòng đầu "Theo luật, ...", bảng điểm TH 1/2/3 |

Video xuất ra 30–45 giây (kể cả 1 giây tựa đề), nhắm 38–40 (người dùng, 18/12/2026; trước đó 40–60). Dưới 55 giây thì không cần sửa (người dùng chốt 18/12/2026); từ 55 giây trở lên phải rút. Cách thu ngắn: `kenh.md` mục 5. Cách chia nhịp: `bien-tap.md`.

## Chữ
- Nhãn popup: `✗ TRƯỜNG HỢP 1 · SAI LUẬT`, `✓ TRƯỜNG HỢP 3 · ĐÚNG LUẬT` (chữ LUẬT để nền tảng đọc ra chủ đề). Thân popup tối đa 2 câu ngắn, nói hậu quả vật lý (quãng phanh, điểm mù, tốc độ cộng lại) thay vì doạ.
- Nếu kịch bản nhắc "xem kỹ ..." thì cảnh phải có đúng chi tiết đó, đủ lâu để thấy.
- Chân popup và `LAWNOTE` lấy từ `gen_common.py`.

## Luật
- Chỉ tóm tắt, không ghi mức phạt, không ghi điểm trừ.
- Số điều phải đối chiếu văn bản gốc trước khi ghi. Nguồn đọc được chữ: Luật 36/2024/QH15 đăng Công báo, bản hợp nhất trên datafiles.chinhphu.vn (tải PDF rồi `pdftotext -enc UTF-8 -layout`). Kết quả tóm tắt của công cụ tìm kiếm từng trả về số điều của bản dự thảo, đừng dùng.
- Đã đối chiếu (13/12/2026): Điều 15 chuyển hướng, khoản 4 các nơi cấm quay đầu (có cao tốc, đường một chiều); Điều 16 lùi xe, khoản 2 các nơi cấm lùi; Điều 18 dừng, đỗ xe; Điều 25 đường cao tốc (làn tăng tốc, làn giảm tốc, không chạy ở làn khẩn cấp).
- Đã đối chiếu bản hợp nhất 55/VBHN-VPQH, đọc chữ gốc (17/12/2026): Điều 18 khoản 1 dừng xe là đứng yên tạm thời trong thời gian cần thiết (người lên xuống, xếp dỡ hàng, kiểm tra kỹ thuật, hoạt động khác); khi dừng không tắt máy, không rời vị trí lái, TRỪ khi rời để đóng mở cửa, xếp dỡ hàng, kiểm tra kỹ thuật và phải kéo phanh đỗ. Khoản 2 đỗ xe là đứng yên không giới hạn thời gian. Khoản 4 các nơi không được dừng, đỗ (có phần đường người đi bộ qua, nơi giao nhau và 5 m quanh đó, điểm đón trả khách, 5 m hai bên cổng cơ quan, đường dành riêng xe buýt, chỗ xe chữa cháy lấy nước). Khoản 6 bánh xe cách lề không quá 0,25 m. Khoản 7 xe sự cố đỗ chiếm đường phải bật đèn khẩn cấp hoặc đặt biển cảnh báo phía sau. Vì vậy đừng viết "tài xế xuống xe = đỗ xe" (người dùng sửa ở bài 34).
- Đã đối chiếu bản hợp nhất 55/VBHN-VPQH (14/12/2026): Điều 12 khoản 3 nơi phải giảm tốc (có nơi giao nhau), Điều 19 mở cửa xe (chỉ mở khi đã dừng, đỗ; quan sát trước, sau, bên phía mở cửa).
- Đối chiếu qua trang thứ cấp (LuatVietnam, VietnamPlus dẫn Cục CSGT; 18/12/2026), chưa đọc chữ gốc: Điều 25 khoản 2 xe gặp sự cố trên cao tốc được dừng ở làn dừng khẩn cấp cùng chiều, bật đèn khẩn cấp; không vào được làn khẩn cấp thì bật đèn khẩn cấp, đặt biển hoặc đèn cảnh báo phía sau xe cách tối thiểu 150 m, báo CSGT hoặc cơ quan quản lý cao tốc. Đứng ngoài hộ lan là khuyến cáo của CSGT, không phải chữ luật.
- Đối chiếu qua trang thứ cấp, chưa mở được bản gốc (14/12/2026): Thông tư 38/2024/TT-BGTVT Điều 11, khoảng cách tối thiểu 60 km/h 35 m; trên 60–80: 55 m; trên 80–100: 70 m; trên 100–120: 100 m; mưa, sương mù, đường trơn phải xa hơn.
- Đã đọc toàn văn (hoatieu.vn, 18/12/2026): Thông tư 38/2024/TT-BGTVT Điều 6 Bảng 1, khu đông dân cư: đường đôi hoặc một chiều từ 2 làn cơ giới 60; đường hai chiều hoặc một chiều 1 làn cơ giới 50. "Đường đôi" là có dải phân cách giữa; "đường hai chiều" là không có.
- Đã đọc chữ gốc bản hợp nhất 55/VBHN-VPQH (27/12/2026, khi viết kịch bản 53 – 72): Điều 9 khoản 2 (có nồng độ cồn là cấm lái, không có mức cho phép), khoản 6 (cấm dùng tay cầm và sử dụng điện thoại khi xe đang di chuyển); Điều 10 khoản 3 (trẻ dưới 10 tuổi và cao dưới 1,35 m, bản sửa có hiệu lực 1/7/2026); Điều 13 khoản 2 (mỗi lần chỉ sang một làn liền kề); Điều 20 (18 giờ tới 6 giờ bật đèn; khi nào hạ đèn chiếu gần); Điều 22 (không vòng xuyến nhường bên phải, vòng xuyến nhường bên trái); Điều 25 khoản 1c, 3 (không chạy làn khẩn cấp; xe máy không vào cao tốc); Điều 31, 33 (không dàn hàng ngang, xe đạp điện đi hàng một); Điều 59 (16 tuổi lái xe gắn máy); Điều 80 (va chạm: dừng ngay, cảnh báo, giữ nguyên hiện trường). Luật KHÔNG có câu cấm bật đèn khẩn cấp khi đang chạy, đừng viết là cấm. Tự thỏa thuận khi va chạm nhẹ mới là đề xuất (12/2026).
- Đối chiếu qua trang thứ cấp, chưa mở được chữ gốc (28/12/2026, thuvienphapluat.vn, VnExpress): Điều 18 khoản 4 có "gầm cầu vượt, trừ nơi được phép"; Điều 14 vượt bên trái, không vượt khi có xe ngược chiều.
- Đối chiếu qua trang thứ cấp, chưa mở được chữ gốc (28/12/2026): Điều 33 không dùng thiết bị âm thanh, trừ thiết bị trợ thính (VOH, Luật Minh Khuê); không kéo, đẩy xe khác (PLO); xe máy không chạy trên vỉa hè, trừ đi qua để vào nhà, cơ quan (cổng Hà Tĩnh, Tiền Phong); đỗ trên dốc phải chèn bánh (Luật Minh Khuê); không bấm còi 22 giờ – 5 giờ trong khu đông dân cư (Điều 21); đèn vàng nhấp nháy được đi, phải giảm tốc, quan sát, nhường người đi bộ.
- Chưa tìm được chữ gốc thì ghi chung "Luật TTATGTĐB 2024" và báo người dùng là chưa đối chiếu.
- Con số tự ước tính (ví dụ 80 km/h cần khoảng 60 m để dừng) phải nói với người dùng là ước tính.

## Báo cáo khi giao
Link file, bảng mốc giờ từng trường hợp, kết quả kiểm tra (lỗi, va chạm cố ý, đã xuất thử chưa), chỗ tự quyết định, chỗ cần người dùng xem. Không nhắc chuyện kỹ thuật bên trong trừ khi họ cần chỉnh.
