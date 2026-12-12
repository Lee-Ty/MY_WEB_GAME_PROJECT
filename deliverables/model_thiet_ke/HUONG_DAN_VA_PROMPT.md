# Đưa model Sa Bàn Giao Thông qua ChatGPT thiết kế lại

## Trong gói có gì
| Thư mục, file | Nội dung |
|---|---|
| `bang_tong_hop/` | 12 ảnh tổng hợp. **Gửi các ảnh này trước** để ChatGPT nắm toàn bộ |
| `png/` | 60 model riêng lẻ, nền trong suốt |
| `svg/` | 60 model đó dạng vector, sửa được từng nét |
| `kich_thuoc.json` | Cỡ ảnh, tỉ lệ, tâm xoay của từng model và kích thước thật của xe, người |

Cảnh quan trong gói theo bản thử màu "Đô thị Việt Nam đương đại" (chưa chốt). Màu cũ nằm ở `bang_tong_hop/04b_canh_quan_mau_cu.png`. Hình xe ở hai bản giống nhau.

## Cách làm
1. Mở cuộc trò chuyện mới, gửi `01`, `02`, `04`, `05`, `08` và một ảnh bối cảnh (`09`–`11`), kèm logo của bạn nếu có.
2. Dán **Prompt 1**, điền các chỗ trong ngoặc vuông. Chốt phong cách trước, chưa vẽ cả bộ.
3. Ưng rồi thì dán **Prompt 2**, gửi kèm file SVG của từng nhóm, mỗi lần 2–4 model.
4. Đưa các file SVG nhận được lại cho Claude để ghép vào app.

---

## Prompt 1: chốt phong cách

```
Bạn là giám đốc nghệ thuật. Tôi có một web app dựng video dạy luật giao thông Việt Nam, nhìn thẳng từ trên xuống, xuất video dọc 1080×1920 đăng Reels và TikTok. Các ảnh đính kèm là toàn bộ model hiện tại.

Tôi muốn thiết kế lại thành một bộ nhận diện riêng, nhìn vào là nhận ra kênh của tôi.

Thương hiệu:
- Tên kênh: [điền]
- Tính cách: [ví dụ: gần gũi, dứt khoát, hơi hài hước]
- Màu thương hiệu: [mã màu, hoặc "hãy đề xuất"]
- Người xem: [ví dụ: người mới lái xe ở Việt Nam, 20–45 tuổi]
- Phong cách thích / không thích: [điền]

Hãy đề xuất 3 hướng thiết kế khác hẳn nhau. Mỗi hướng gồm:
1. Tên và ý tưởng chính trong 2 câu.
2. Bảng màu có mã hex: thân xe, kính, lốp, mặt đường, vỉa hè, cây, mái nhà, nền, màu nhấn.
3. Quy tắc tạo hình: độ bo góc, độ dày viền, kiểu đổ bóng, mức chi tiết.
4. Một chi tiết nhận diện lặp lại trên mọi xe.
5. Một ảnh mẫu gồm ô tô con, xe máy có người lái, xe tải, cây và một đoạn đường, nhìn thẳng từ trên xuống.

Bắt buộc:
- Nhìn thẳng từ trên xuống, không phối cảnh, không nghiêng.
- Xe chỉ dài khoảng 170 px trong video, nên phải phân biệt được loại xe khi thu nhỏ.
- Xe phải nổi rõ trên mặt đường xám.
- Không đổi màu, hình dạng của biển báo, vạch kẻ đường và đèn đỏ, vàng, xanh vì đó là quy chuẩn giao thông.
- Không dùng logo hay dấu hiệu của hãng xe có thật.

Chưa vẽ cả bộ. Đợi tôi chọn hướng.
```

## Prompt 2: vẽ từng nhóm model

```
Tôi chọn hướng [số]. Hãy thiết kế lại các model trong file SVG đính kèm theo đúng hướng đó.

Trả về mỗi model một file SVG, theo đúng các quy tắc sau để ghép lại được vào app:
- Giữ nguyên tên file và viewBox của file gốc.
- Đầu xe hướng lên trên. Giữ nguyên vị trí tâm và chiều dài, chiều rộng của thân xe. Tỉ lệ là 100 px = 1 mét (xe hai bánh và người: 400 px = 1 mét; cảnh quan: 60 px = 1 mét).
- Nền trong suốt. Không vẽ bóng đổ xuống đường vì app tự vẽ.
- Chỉ dùng path, rect, circle, ellipse và linearGradient. Không dùng filter, mask, ảnh nhúng, font ngoài.
- Đặt id cho từng nhóm: "than" (thân xe), "kinh" (kính), "noc" (nóc), "den-truoc", "den-sau", "guong", "chi-tiet".
- Thân xe dùng đúng một màu gốc #E8503A, các mảng sáng tối là lớp đen hoặc trắng trong suốt đè lên, vì app cho đổi màu xe.
- Bánh trước tách riêng thành id "banh-truoc-trai" và "banh-truoc-phai", nằm dưới thân xe, vì app xoay bánh khi đánh lái.
- Xe container: tách "dau-keo" và "ro-mooc" thành hai nhóm riêng, vì rơ-moóc xoay quanh khớp nối.
- Xe máy, xe đạp: tách nhóm "co-lai" (bánh trước, tay lái, gương), vì nhóm này xoay khi rẽ.
- Xe ưu tiên: tách "den-uu-tien-trai" và "den-uu-tien-phai" để app nhấp nháy. Giữ màu dễ nhận biết của xe cứu thương, cứu hỏa, công an.

Làm lần lượt [tên các model]. Sau mỗi model, ghi lại các mã màu đã dùng.
```

## Những thứ không nên đổi
- **Biển báo, vạch kẻ đường** (ảnh `06`, `07`): chỉ gửi để tham khảo. Đổi màu hay hình là sai quy chuẩn, người học sẽ nhớ nhầm.
- **Màu đèn tín hiệu**: có thể đổi vỏ đèn và khung số giây, không đổi đỏ, vàng, xanh.
- **Kích thước xe**: app tính va chạm theo kích thước thật trong `kich_thuoc.json`.

## Lưu ý
- Ảnh ChatGPT tự vẽ (PNG) hợp để chốt phong cách, nhưng thường lệch tỉ lệ và không tách lớp được. Để ghép vào app nên lấy **SVG**.
- Cần xuất lại gói này sau khi app thay đổi: chạy `00_AI_MEMORY/tools/xuat_model.js`.
