# Nội dung, nhịp và chữ trên video

## Khung video
| Phần | Giờ | Ghi chú |
|---|---|---|
| Móc câu | 0–3 s | Tiêu đề câu hỏi ≤ 30 ký tự, khung phóng to vào chi tiết then chốt từ giây ~1 |
| TRƯỜNG HỢP 1, sai rõ | 9–20 s | Chuyện xảy ra, còi, bong bóng thoại, ✗, rồi popup `chSai` 3,3 s |
| TRƯỜNG HỢP 2, tưởng đúng mà vẫn sai | 9–18 s | Khung đỏ chỉ đúng lỗi khó thấy |
| TRƯỜNG HỢP 3, đúng | 9–22 s | Làm từng bước đúng luật, ✓, popup `chDung` |
| LUẬT NÓI GÌ? + KẾT QUẢ | ~6,4 s | Popup `dark` 3 gạch đầu dòng, bảng điểm TH 1/2/3 |

Tổng 40–60 giây là đẹp; tới 80 giây khi người dùng ưu tiên dễ hiểu. Dài hơn 60 thì báo người dùng và nêu chỗ có thể cắt. Cách chia nhịp: `bien-tap.md`.

## Chữ
- Nhãn popup: `✗ TRƯỜNG HỢP 1 SAI`, `✓ TRƯỜNG HỢP 3 ĐÚNG`. Thân popup tối đa 2 câu ngắn, nói hậu quả vật lý (quãng phanh, điểm mù, tốc độ cộng lại) thay vì doạ.
- Nếu kịch bản nhắc "xem kỹ ..." thì cảnh phải có đúng chi tiết đó, đủ lâu để thấy.
- Chân popup và `LAWNOTE` lấy từ `gen_common.py`.

## Luật
- Chỉ tóm tắt, không ghi mức phạt, không ghi điểm trừ.
- Số điều phải đối chiếu văn bản gốc trước khi ghi. Nguồn đọc được chữ: Luật 36/2024/QH15 đăng Công báo, bản hợp nhất trên datafiles.chinhphu.vn (tải PDF rồi `pdftotext -enc UTF-8 -layout`). Kết quả tóm tắt của công cụ tìm kiếm từng trả về số điều của bản dự thảo, đừng dùng.
- Đã đối chiếu (13/12/2026): Điều 15 chuyển hướng, khoản 4 các nơi cấm quay đầu (có cao tốc, đường một chiều); Điều 16 lùi xe, khoản 2 các nơi cấm lùi; Điều 18 dừng, đỗ xe; Điều 25 đường cao tốc (làn tăng tốc, làn giảm tốc, không chạy ở làn khẩn cấp).
- Đối chiếu qua trang thứ cấp, chưa mở được bản gốc (14/12/2026): Thông tư 38/2024/TT-BGTVT Điều 11, khoảng cách tối thiểu 60 km/h 35 m; trên 60–80: 55 m; trên 80–100: 70 m; trên 100–120: 100 m; mưa, sương mù, đường trơn phải xa hơn.
- Chưa tìm được chữ gốc thì ghi chung "Luật TTATGTĐB 2024" và báo người dùng là chưa đối chiếu.
- Con số tự ước tính (ví dụ 80 km/h cần khoảng 60 m để dừng) phải nói với người dùng là ước tính.

## Báo cáo khi giao
Link file, bảng mốc giờ từng trường hợp, kết quả kiểm tra (lỗi, va chạm cố ý, đã xuất thử chưa), chỗ tự quyết định, chỗ cần người dùng xem. Không nhắc chuyện kỹ thuật bên trong trừ khi họ cần chỉnh.
