# TASK ROADMAP

Quy tắc: chỉ chuyển một mục sang "đã làm" khi đã dựng lại, chạy test và người dùng đã nhận. Đề xuất phải hỏi người dùng trước khi làm.

## A. Đang chờ người dùng
- [ ] Phản hồi về bản cuối (va chạm, khung phóng to, hoàn tác, đèn pha, tiêu đề và mẹo trên cùng).
- [ ] **Danh sách biển báo cần sửa**. Người dùng lấy bằng nút "📋 Lấy danh sách cần sửa" trong app (định dạng `MÃ: ghi chú`, mỗi biển một dòng), hoặc duyệt bằng `docs_assets/bang_kiem_tra_bien_bao.pdf`.
  - Cách sửa: hình biển nằm trong `DRAW[...]` ở phần "biển báo" của `src/base/app_v5.html`. Thêm `sub()` vào `patch.py` (không sửa bản nền trực tiếp), hoặc hướng dẫn người dùng nạp ảnh thay.

## B. Đề xuất đã đưa ra nhưng CHƯA làm
- [ ] **Chế độ đố vui**: dừng hình, hiện đáp án A/B/C, đếm ngược rồi giải đáp. Đã được nêu là mục nên làm trước. **Cần người dùng xác nhận chi tiết trước khi làm.**

## B2. Đề xuất rút ra khi dựng cảnh theo video "Đèn đỏ, mũi tên rẽ phải xanh" (đã gửi người dùng, CHƯA làm)
- [ ] **Chấm lỗi theo mũi tên làn**: xe rẽ phải từ làn chỉ được đi thẳng hoặc rẽ trái hiện **không bị chấm lỗi vượt đèn đỏ**, vì `effState` thấy mũi tên phải xanh. Ngoài ra chưa có lỗi "đi sai làn theo mũi tên".
- [ ] **Phân đoạn và phát lại trong một video**: "phần 1 làm sai → chuyển cảnh → phần 2 làm đúng". Hiện phải giả lập bằng hai xe và đèn đỏ kéo dài.
- [ ] **Hiệu ứng chuyển cảnh**: tối dần, chớp trắng.
- [ ] **Bong bóng chữ trên xe**: "?!", "#@!", lời thoại.
- [ ] **Highlight làm tối toàn khung** trừ xe được chọn.
- [ ] **Xe chính đổi theo mốc thời gian**, để app tự chấm lỗi cho từng phần.
- [ ] **Tuỳ chọn ẩn dải báo lỗi** trong video.
- [ ] **Kiểu popup tối**, nhãn tự đặt (ví dụ "LUẬT NÓI GÌ?") và dòng chân trang.
- [ ] **Kiểu vỉa hè lát gạch, đảo bo tròn đầu vạch đi bộ**.

## C. Hướng cải thiện (chưa ai yêu cầu; chỉ đề xuất)
- [ ] Xe tự tránh sang lề hoặc dừng khi xe ưu tiên hú còi tới gần.
- [ ] Tự phanh tránh va chạm thông minh hơn, có thứ tự ưu tiên ở giao lộ.
- [ ] Đối chiếu nguyên văn QCVN 41:2024 cho 241 mục luật còn ⚠.
- [ ] Tối ưu vẽ ban đêm cho máy yếu.
- [ ] Thử trên Safari và Firefox.

## D. Việc kỹ thuật nội bộ (đề xuất, không ảnh hưởng game)
- [ ] Lưu bản hiện tại thành `history/app_v9.html` trước lần giao tiếp theo (quy ước: lưu bản trước thành `app_vN.html`).
- [ ] Cập nhật `MANIFEST.md`: `00_START_HERE.md` đã thay đổi; chưa có `00_AI_MEMORY/`, `CLAUDE.md`.
- [ ] Cân nhắc Git LFS cho video lớn (> 40 MB), hoặc đưa video ra ngoài repo.
- [ ] Môi trường cloud: cài `pip install playwright` để chạy được `tests/*.py`. Các script này gọi `chromium.launch()` không có đường dẫn, nên có thể cần chỉnh `executablePath='/opt/pw-browsers/chromium'`. Chưa thử.

## Cách người dùng thường gửi yêu cầu
1. Gửi danh sách ý thô bằng tiếng Việt.
2. Có khi nhờ "viết thành prompt hoàn chỉnh để bạn dễ hiểu và đỡ tốn chi phí nhất". Khi đó viết prompt gọn trong khối code, nêu chỗ phải tự hiểu, rồi chờ xác nhận.
3. Người dùng trả lời "đúng" hoặc "làm đi" thì mới làm.
4. Chỗ nào mơ hồ: nêu cách hiểu ngắn gọn và hỏi.
