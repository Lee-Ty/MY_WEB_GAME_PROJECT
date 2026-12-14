# Làm mẫu cho người dùng chọn, rồi gắn vào app

Đọc khi người dùng xin "5 mẫu", "thiết kế cho tôi", "cho tôi chọn", hoặc khi một việc về hình, tiếng có nhiều hướng. Rút từ tiếng phanh, tiếng máy và tựa đề mở đầu (14/12/2026). Ví dụ đầy đủ, có mã: `history/dot_tieng_may_tua_de_2026-12-14/` (đọc `DOC_TRUOC.txt` trước).

## 1. Làm mẫu
- Chưa sửa app, chưa sửa JSON. Mã thử nạp thêm vào app đang chạy (`page.add_script_tag`) hoặc viết riêng; để trong thư mục nháp.
- Mẫu phải nằm trong **chính cảnh thật** của bài đang làm, không phải nền trống: tiếng phát cùng các tiếng khác của video, hình đặt đúng khung 1080×1920.
- Các mẫu phải khác nhau rõ. Tiếng thì đo phổ từng mẫu, cân cùng độ to theo thang A; hai mẫu có phổ gần như nhau thì sửa cho khác hẳn.
- Dùng đồ nghề kiểu Đông Hồ có sẵn: `STK` (`box`, `ell`, `shape`, `fill`, `edge`, `dash`, `put`) và `DH` (màu, `may`, `bui`…). `DH.song` tính theo mét, phóng to ở đơn vị điểm ảnh thì bị bệt: dùng hàm `vay` trong `tuade.js`.
- Thử với chữ dài nhất trong các video cũ, không chỉ tiêu đề của bài đang làm.

## 2. Trang xem mẫu
- Một file HTML bấm là chạy, để ở `deliverables/<tên>/`: mỗi mẫu có số, tên, một câu mô tả. Có nút nhảy tới đoạn dễ phân biệt nhất và cách so với "không có".
- Tiếng: đổi mẫu được ngay khi video đang chạy, có thanh to nhỏ để người dùng báo lại số %. Trang: `tieng_may/nghe_thu.html`.
- Hình: đoạn MP4 ngắn có tiếng cho từng mẫu, có nút chạy chậm, kèm một ảnh tổng hợp gửi trong chat. Trang: `tua_de/xem_thu.html`.
- Nói rõ mình nghiêng về mẫu nào, vì sao, và việc chưa kiểm được (âm sắc thì cần tai người dùng).

## 3. Sau khi người dùng chọn
- Viết module riêng trong `src/modules/`, chỉ giữ mẫu được chọn; các mẫu còn lại nằm trong `history/`. Làm theo quy trình giao bản trong `CLAUDE.md`.
- Cảnh cũ: chỉ bật sẵn khi người dùng nói là mặc định. Thứ làm đổi độ dài hay nội dung video thì cảnh cũ để tắt.
- Cảnh mới: bật trong `gen_common.scene()`, rồi ghi vào mục "Những điều người dùng đã chốt".
- Thử đủ: bấm Chạy, dừng giữa chừng, chạy tiếp, tua, về 0, xem cả map, xuất MP4, mở một cảnh cũ. Rồi mở MP4 ra xem khung hình và đo tiếng.
- Gom mẫu, mã thử, ảnh chụp mã nguồn vào `history/dot_<việc>_<ngày>/` kèm `DOC_TRUOC.txt` khi người dùng yêu cầu gom.

## 4. Lỗi đã gặp
- Tiếng đổi theo tốc độ: mọi vòng lặp phải bắt đầu cùng lúc (`luc` của `playBuf`) và chứa số chu kỳ nguyên, không thì lệch pha. Sang xe chính của trường hợp khác phải tính lại từ đầu, không thì tua vọt lên.
- Tiếng đổi theo thời gian mà muốn có trong MP4 thì ghi vào `auto` của tay cầm `playBuf` trả về (xem `mayDat`).
- Thêm đoạn trước cảnh: cho `T` đứng yên và dùng đồng hồ riêng (`tdT`), đừng dời mọi mốc giờ của cảnh.
- Ảnh trông y như lần chụp trước thì xem lại lệnh có lỗi không, đừng vội kết luận là sửa không ăn.
