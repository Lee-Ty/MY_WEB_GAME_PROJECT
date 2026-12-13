---
name: dung-canh-sa-ban
description: Dựng cảnh giao thông (file JSON) cho app Sa Bàn Giao Thông từ kịch bản hoặc caption tiếng Việt, rồi chạy thử, chụp hình kiểm tra và giao file. Dùng skill này mỗi khi người dùng đưa kịch bản, "tình huống mới", "trường hợp 1/2/3", bản thảo reel/TikTok về luật giao thông, hoặc nhờ làm/sửa file json cảnh, thêm biển báo, vẽ bảng chỉ dẫn theo ảnh, cho xe đâm/lùi/quay đầu, đổi chỗ xuất phát, kể cả khi họ không nhắc tới "skill" hay "JSON".
---

# Dựng cảnh Sa Bàn Giao Thông từ kịch bản

Đầu vào: kịch bản tiếng Việt, thường là 3 trường hợp (sai, vẫn sai, đúng). Đầu ra: `data/video_mau/videoN_<ten_khong_dau>.json`, mở được trong app bằng 📂 Mở file. Trả lời người dùng bằng tiếng Việt, ngắn, kèm bảng mốc giờ.

Việc này chỉ thêm JSON, không sửa mã app. Nếu cảnh cần tính năng app chưa có, nói rõ và hỏi trước; sửa app thì theo quy trình trong `CLAUDE.md`.

## Các bước

1. **Hiểu kịch bản.** Tách ra: mỗi trường hợp xe chính làm gì, hậu quả gì, câu nào là điểm bắt người xem tua lại. Chỗ mơ hồ thì chọn cách hợp lý rồi nói ra; chỉ hỏi khi câu trả lời làm đổi hẳn cảnh.
2. **Chọn cảnh gần nhất làm nền** (bảng bên dưới), đọc bộ sinh của nó trước khi viết. Nếu có bản `_2`, `_3` thì đó là bản người dùng tự chỉnh: xem họ đã đổi gì để làm theo ý đó.
3. **Viết bộ sinh** `vN.py` trong thư mục nháp. Chép cả `scripts/*.py` của skill vào đó, đặt `SABAN_ROOT` là đường dẫn gốc dự án (dạng `E:/...`), bắt đầu từ `mau_3_truong_hop.py`. Đọc `references/engine.md` trước khi đặt toạ độ và lịch trình; đọc `references/noi-dung.md` trước khi viết chữ, popup và chia giờ.
4. **Đo và chỉnh** bằng `do_xe.py`: giờ phanh, giờ đâm, giờ dừng. Popup và dấu ✓ ✗ phải khớp lúc sự việc thật sự xảy ra.
5. **Kiểm tra máy** bằng `kiem_tra.py` tới khi ĐẠT, khai báo các cặp va chạm cố ý.
6. **Xem hình bằng mắt**: `chup_luoi.py` ở 12–18 mốc, mở ảnh ra xem. Soi: popup che xe chính, biển bị cắt mép, khung phóng to lệch khỏi vật, vạch gãy, xe đè vật cản. Sửa rồi chụp lại.
7. **Xuất thử** bằng `xuat_thu.py` (vài giây là đủ, cả video nếu cảnh nặng).
8. **Giao**: chép JSON vào `data/video_mau/`, bộ sinh vào `data/video_mau/cong_cu_top6/`, ghi vài dòng vào `00_AI_MEMORY/CURRENT_STATUS.md` (có thêm việc chờ xác nhận thì `TASK_ROADMAP.md`). Không commit hay push khi chưa được yêu cầu.

Khi người dùng nhờ sửa tiếp: kiểm tra họ đã tự chỉnh chưa (so với file đã giao). Nếu đã chỉnh, vá lên bản của họ và lưu thành số kế tiếp (`_3`, `_4`), không ghi đè bản họ lưu.

## Lệnh

```bash
cp .claude/skills/dung-canh-sa-ban/scripts/*.py <thư_mục_nháp>/ && cd <thư_mục_nháp>   # chạy từ gốc dự án
export PYTHONUTF8=1 SABAN_ROOT=E:/duong/dan/toi/du_an
python tim_bien.py "giảm tốc"                  # tìm mã biển có sẵn
python do_xe.py canh.json 5 12 0.25 r1,l1_tk   # vị trí, tốc độ, va chạm
python kiem_tra.py canh.json --va "r1|l1_tk" --toc 80
TW=270 python chup_luoi.py canh.json anh.png 1.5,4,7.2,9 4 [canh_co_nha.json]
python xuat_thu.py canh.json thu.mp4 5 10
```
Tham số cuối của `chup_luoi.py` tự sinh nhà, cây hai bên phố và lưu cảnh đầy đủ: dùng cho cảnh trong phố. Cao tốc thì tự đặt ruộng, hộ lan như `v13.py`, `v18.py`.

## Cảnh làm nền (bộ sinh nằm trong `data/video_mau/`)

| Cần cảnh | Đọc |
|---|---|
| Lối ra cao tốc, lùi xe, quay đầu, đâm đuôi, đâm đối đầu, biển tự vẽ, đi đường dài không lộ vết cắt | `cong_cu_top6/v18.py` |
| Nhập cao tốc, làn tăng tốc, ruộng, hộ lan | `cong_cu_top6/v13.py` |
| Ngã tư có đèn, xe cấp cứu | `cong_cu_top5/v8.py`, `v10.py` |
| Phố một chiều, nhiều đường, ngõ | `cong_cu_top5/v9.py` (xe còn dùng `rec`, đừng chép phần đó) |
| Đỗ xe, ra khỏi chỗ đỗ | `cong_cu_top5/v11.py` |
| Cấm rẽ, quay đầu ở nút giao | `cong_cu_top6/v12.py` |
| Phố hẹp, xe ngược chiều | `cong_cu_top6/v14.py` |
| Trạm xe buýt, đón người | `cong_cu_top6/v15.py` |
| Vòng xuyến | `cong_cu_top6/v16.py` |
| Xe máy, đèn xanh | `cong_cu_top6/v17.py` |

## Những điều người dùng đã chốt

- **Mọi xe đi bằng Lịch trình (`pts`)**, kể cả lùi và quay đầu, không dùng bản ghi lái tay `rec`. Nhờ vậy họ kéo từng điểm trong app được.
- Xe chính trong bộ sinh để màu `#e8503a`, `main=True`; app tự mặc mẫu trắng "Sóng chàm" và cho mọi bản của xe chính có tiếng xi nhan. Vì thế trong lời văn đừng gọi là "xe đỏ".
- Chữ "TRƯỜNG HỢP", không dùng "LẦN". Không ghi mức phạt.
- Xe xuất phát đủ xa để người xem thấy biển trước khi tới chỗ xảy ra chuyện.
- Biển đặt theo thứ tự thật trên đường; cảnh có hai chỗ giống nhau (hai lối ra) thì cả hai đều có đủ biển. Biển ghi khoảng cách chỉ đúng khi đặt cách đó đúng chừng ấy.
- Chất lượng xuất luôn "Rất cao" (20 Mbps), app tự đặt khi mở file.
