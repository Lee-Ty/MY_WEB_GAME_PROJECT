# Top 5 reels thịnh hành của trang mẫu "Lái Xe Dễ Hiểu" → 5 file JSON

Ngày lấy số liệu: 10/12/2026, chưa đăng nhập Facebook. Đã quét **40 reel** trên trang `facebook.com/laixedehieu/reels`. Lượt xem và lượt cảm xúc lấy từ thẻ meta của từng reel. Bình luận và chia sẻ không đọc được khi chưa đăng nhập.

## 1. Cách chọn
Xếp theo lượt xem và lượt cảm xúc, rồi cộng hai thứ hạng lại. Ba video đầu đứng đầu ở cả hai bảng. Hai suất cuối chọn video có tổng hạng tốt nhất.

| # | Reel | Lượt xem | Cảm xúc | Chủ đề | File JSON |
|---|---|---|---|---|---|
| 1 | 1610102004133531 | 597K | 6,4K | Làn phải (rẽ phải) mà muốn đi thẳng | `video7_lan_phai_muon_di_thang.json` |
| 2 | 4310172109127713 | 489K | 7,6K | Đèn đỏ, xe cấp cứu hú còi sau lưng | `video8_xe_cap_cuu_den_do.json` |
| 3 | 1138537155452131 | 134K | 1,6K | Phố một chiều, lỡ đi quá ngõ nhà | `video9_pho_mot_chieu_lo_ngo.json` |
| 4 | 1722987315802943 | 89K | 586 | Đèn xanh tròn, muốn rẽ trái | `video10_re_trai_den_xanh_tron.json` |
| 5 | 1829641195045838 | 83K | 702 | Đang đỗ ven phố, ra khỏi chỗ đỗ | `video11_ra_khoi_cho_do.json` |

Sát nút, không chọn: 1901609877857843 (90K view, 533 cảm xúc, cấm rẽ trái cần quay đầu), 1693940575461227 (88K, 556, nhập cao tốc).

## 2. Khung chung của cả 5 cảnh
- Tiêu đề 3 giây → chuyển cảnh **LẦN 1 / LẦN 2 / LẦN 3**. Mỗi lần xoá sạch xe của lần trước (`clear: true`).
- Lần 1, Lần 2: dấu ✗ và popup `chSai`. Lần 3: dấu ✓ và popup `chDung`.
- Cuối: chuyển cảnh **LUẬT NÓI GÌ?**, popup `dark` có dòng luật (tóm tắt, ghi "đối chiếu văn bản gốc", không có mức phạt), bảng **KẾT QUẢ** (Sai / Sai / Đúng).
- Khung phóng to tròn để chỉ chỗ cần nhìn. Thẻ tốc độ chỉ hiện trên xe chính.
- Nhà và cây do `cityFill` của app tự sinh, nên mở file ra là có cảnh phố đầy đủ.

## 3. Kịch bản từng video
### Video 7: Làn phải mà muốn đi thẳng (≈41,5 s)
- Lần 1: đi thẳng từ làn có mũi tên rẽ phải. Hiệu ứng camera phạt nguội chụp đúng lúc qua vạch dừng.
- Lần 2: có xi nhan, nhưng sang làn ở đoạn vạch liền (khung đỏ "VẠCH LIỀN").
- Lần 3: nhìn mũi tên từ xa, sang làn ở đoạn vạch đứt (khung xanh "VẠCH ĐỨT: ĐƯỢC SANG"), camera lia theo tới ngã tư.

### Video 8: Xe cấp cứu sau lưng, đèn đỏ (≈44,8 s)
- Đèn đỏ có đếm ngược. Bên trái là dải phân cách cỏ, bên phải 3 hàng xe máy kín làn.
- Lần 1: đứng im, xe cấp cứu bấm còi, bong bóng "Cho qua với!!!".
- Lần 2: lao qua đèn đỏ, xe đi ngang đúng đèn xanh đâm vào (va chạm lúc 17,35 s).
- Lần 3: bật khẩn cấp, nhích qua vạch, chếch mũi sang phải. Xe cấp cứu lách qua khe bên trái. Xe ngang dừng nhường.

### Video 9: Phố một chiều, lỡ ngõ (≈66,8 s)
- Có biển I.407a, mũi tên một chiều trên mặt đường, đầu ngõ "NGÕ 12" nhấp nháy đỏ.
- Lần 1: dừng giữa phố, lùi nhanh, xe máy phía sau đâm vào (10,72 s). Cảnh lùi dựng bằng bản ghi chuyển động `rec`.
- Lần 2: tấp lề, bật khẩn cấp, lùi chậm. Xe con phía sau phanh gấp (có vệt bánh), bóp còi, bong bóng "Lùi ngược chiều à?!".
- Lần 3: đi tiếp, rẽ phải 4 lần vòng khối nhà rồi vào ngõ. Camera bám xe, có vệt đường đi phía trước.

### Video 10: Rẽ trái ở đèn xanh tròn (≈54,6 s)
- Lần 1: rẽ luôn, đâm xe đi thẳng ngược chiều (4,22 s).
- Lần 2: chờ xe ngược chiều qua hết rồi rẽ nhanh, phải phanh gấp cách người đi bộ trên vạch khoảng 2 m (không va chạm). Bong bóng "Ơ kìa!!!".
- Lần 3: chờ xe ngược chiều, tiến vào nút, hiệu ứng nhìn sang trái, chờ người đi bộ qua hết mới đi.

### Video 11: Ra khỏi chỗ đỗ, xe máy kín làn (≈43,6 s)
- Ô tô đỗ kín hai bên lề, dòng xe máy dày ở giữa.
- Lần 1: tạt ra, không xi nhan → va chạm xe máy (5,23 s).
- Lần 2: xi nhan rồi ra ngay → vẫn va chạm (16,20 s). Khung phóng to "DÒNG XE MÁY PHÍA SAU".
- Lần 3: xi nhan, nhìn gương, chờ đúng khoảng trống mới nhập làn.

## 4. Đã kiểm chứng
Nạp từng file vào `app/sa-ban-giao-thong.html` bằng Chromium không giao diện, chạy hết cảnh, chụp lưới khung video 1080×1920 (ảnh trong `cong_cu_top5/anh_kiem_tra/`):
- **0 lỗi JS** ở cả 5 file.
- Va chạm chỉ xảy ra đúng chỗ kịch bản muốn, không có va chạm dây chuyền.
- **Chưa xuất MP4** và chưa nghe thử âm thanh.

## 5. Chỉnh lại hoặc sinh lại
Mở file JSON trong app rồi chỉnh như mọi cảnh khác. Muốn sinh lại từ đầu thì dùng bộ sinh trong `cong_cu_top5/`. Chạy từ một thư mục làm việc có thư mục con `raw/` và `out/`:
```
python v7.py                      # tạo raw/video7.json
python probe.py raw/video7.json 0 12 0.5 r1          # in vị trí xe và va chạm theo giờ
python sheet.py <app.html> raw/video7.json out/a.png 2,6,14 6 out/video7.json   # chụp lưới + chạy cityFill + lưu bản cuối
```

## 6. Đề xuất tùy chọn mới cho engine (chưa làm, chờ đồng ý)
1. ~~**Đèn lùi**~~: **đã làm 10/12/2026** (module `reverse.js`, tab Xe > "Đèn lùi"). Xe lùi tự sáng đèn trắng ở đuôi, hiện chữ "LÙI", có thể bật tiếng bíp.
2. **Đường một chiều** (`road.oneway`): tự vẽ mũi tên một chiều trên mặt đường, tự đặt biển I.407, và cảnh báo khi xe chạy ngược chiều.
3. **Phản ứng người đi bộ**: khi xe phanh gấp gần người đi bộ, người đó khựng lại hoặc lùi một bước, không cần tự thêm bong bóng.
4. **Mốc theo sự kiện**: popup và dấu ✗ tự canh theo lúc xảy ra va chạm, không phải nhập giây bằng tay.
5. **Thẻ "Xe máy trong điểm mù"**: tô vùng điểm mù sau gương, dùng cho video 11 và video mở cửa xe.
