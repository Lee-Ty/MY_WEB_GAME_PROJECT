# 6 reels thịnh hành tiếp theo của trang "Lái Xe Dễ Hiểu" → video 12–17

Ngày lấy số liệu: 10/12/2026, chưa đăng nhập Facebook. Đã quét lại 33 reel. Bỏ qua các chủ đề đã làm: tiểu đảo (video 3), mắt võng (video 2), quay đầu mũi tên trái (video 4). Bỏ cả bài sa hình thi bằng (không phải tình huống trên đường).

| # | Reel | Lượt xem | Cảm xúc | Chủ đề | File | Dài |
|---|---|---|---|---|---|---|
| 1 | 1901609877857843 | 90K | 533 | Biển cấm rẽ trái, cần quay lại | `video12_cam_re_trai_quay_dau.json` | 39,8 s |
| 2 | 1693940575461227 | 88K | 556 | Từ đường nhánh nhập cao tốc | `video13_nhap_cao_toc.json` | 38,9 s |
| 3 | 1167032835794925 | 81K | 418 | Phố hẹp, xe đỗ chắn một bên | `video14_pho_hep_nhuong_duong.json` | 40,8 s |
| 4 | 1674459614304936 | 78K | 573 | Đón người ở trạm xe buýt | `video15_don_nguoi_tram_xe_buyt.json` | 40,2 s |
| 5 | 1965163054857928 | 71K | 442 | Vào vòng xuyến | `video16_vong_xuyen.json` | 46,8 s |
| 6 | 29102518702703284 | 68K | 341 | Đèn xanh, xe máy trước cứ đứng yên | `video17_xe_may_dung_yen_den_xanh.json` | 35,6 s |

## Tính năng mới trong app (bản này)
- **Thanh tiến độ trường hợp** (tab Camera > "📊 Thanh tiến độ trường hợp", trường `S.caseBar`):
  - Thanh 3 đoạn kiểu story nằm sát mép trên video. Đoạn đang chạy đầy dần. Đoạn đã xong tô đỏ (sai) hoặc xanh (đúng) theo bảng KẾT QUẢ.
  - Nhãn "TRƯỜNG HỢP 2/3" ở góc trên phải, tự ẩn khi tiêu đề đang hiện.
  - Các đoạn lấy từ mốc chuyển cảnh có nhãn "TRƯỜNG HỢP n". File cũ mặc định tắt.
  - Lý do: người xem biết còn bao nhiêu đoạn nên ở lại xem tới "trường hợp đúng".
- **Vòng xuyến** (tab Map > Công trình > "Vòng xuyến"):
  - Mặt đường vòng, đảo giữa có cỏ và cây, vạch chia 2 làn, vạch nhường đường (răng cá) ở làn đi vào, mũi tên chiều chạy ngược chiều kim đồng hồ.
  - Chỉnh được đường kính, bán kính đảo, bề rộng nhánh.
  - Đặt tâm vào chỗ hai đường giao nhau.

- **Đoạn đường nhánh, cong được** (tab Map > Công trình > "Đoạn đường nhánh (cong được)"): dải mặt đường thẳng hoặc cong dần (góc ở đầu dưới), vạch mép trái/phải liền/đứt/không kẻ, lề một hoặc hai bên. Video 13 dùng để vẽ nhánh nhập cao tốc và làn tăng tốc.

- **Hộ lan tôn sóng, ruộng lúa, đèn hai cần, cỡ cây, dải phân cách "cây bụi dày"** (11/12/2026): thêm để video 13 khớp cảnh cao tốc trong video mẫu.

## Cả 6 cảnh dùng chung
- Chữ **"TRƯỜNG HỢP"**: chuyển cảnh "TRƯỜNG HỢP 1/2/3", popup "✗ TRƯỜNG HỢP 1 SAI"… Bảng điểm ghi "TH 1/2/3". Không còn chữ "LẦN".
- Tiêu đề dạng câu hỏi, tối đa 30 ký tự để nằm trên 1 dòng. Khung phóng to vào chi tiết then chốt ngay từ giây 0,6.
- TH1 sai → TH2 "tưởng đúng mà vẫn sai" (có khung đỏ chỉ lỗi khó thấy) → TH3 đúng → "LUẬT NÓI GÌ?" (luật tóm tắt, không có mức phạt) → bảng KẾT QUẢ.
- Kiểm chứng trên bản app mới: **0 lỗi JS** ở cả 6 file. Va chạm chỉ có ở video 16 (TH1 6,65 s; TH2 21,8 s, đều cố ý). Các video khác dùng "suýt va" (phanh gấp, vệt bánh, còi, bong bóng). **Chưa xuất MP4.**

## Đánh giá kiểu editor và chỗ đã chỉnh
| Tiêu chí giữ chân người xem | Đã làm |
|---|---|
| Hook 1–2 giây đầu | Tiêu đề câu hỏi 1 dòng, khung phóng to vào biển, đèn hoặc người cần đón |
| Biết còn bao lâu | Thanh tiến độ 3 đoạn + nhãn "TRƯỜNG HỢP n/3" |
| Nhịp nhanh | Mỗi trường hợp khoảng 9–13 s. Video 16 cắt từ 49 s xuống 46,8 s (bỏ 2 s chờ ở TH2) |
| Nhìn rõ trên điện thoại | Video 14 tăng zoom 40 → 46 (con phố hẹp, xe nhỏ), ẩn tên tòa nhà vì "NHÀ THUỐC" lặp lại |
| Popup không che hành động | Video 16 hạ khung camera để vòng xuyến nằm nửa dưới. Các cảnh khác đặt điểm tình huống ở 50–65% chiều cao |
| Cảm xúc ở khoảnh khắc sai | Còi, bong bóng thoại, vệt phanh, dấu ✗ trước khi hiện popup |

Còn có thể làm tốt hơn (chưa làm):
- Video 13: camera bám xe nên không thấy chiều ngược lại.
- Video 13: vạch liền dày hơn vạch đứt một chút.
- Video 14: trường hợp 3 dài 13 s.
- Video 12: người đi bộ chỉ đứng chờ ở hai đầu vạch, vì đèn chiều dọc đang xanh.
- Video 16: dài nhất (46,8 s).

## Sinh lại cảnh
Bộ sinh nằm ở `cong_cu_top6/`:
- File `v12.py` tới `v17.py`, `BRIEF_TOP6.md` (hướng dẫn cho người dựng), `gen_common.py`, `probe.py`, `sheet.py`, kèm ảnh kiểm tra.
- Lưu ý video 14: zoom 46 và ẩn tên tòa nhà được sửa thẳng trong file JSON, `v14.py` chưa có hai thay đổi này.
- Lưu ý video 15: chạy thêm `python v15.py final` sau `sheet.py` để bỏ cây che chỗ đón người.
- Lưu ý video 13: chạy thêm `python v13.py --post` để bỏ nhà phố tự sinh (cao tốc).
