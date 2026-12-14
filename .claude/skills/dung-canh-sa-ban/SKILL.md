---
name: dung-canh-sa-ban
description: Dựng cảnh giao thông (file JSON) cho app Sa Bàn Giao Thông từ kịch bản hoặc caption tiếng Việt, biên tập nhịp, hình minh hoạ và âm thanh, rồi chạy thử, tự chấm và giao file. Dùng skill này mỗi khi người dùng đưa kịch bản, "tình huống mới", "trường hợp 1/2/3", bản thảo reel/TikTok về luật giao thông, hoặc nhờ làm/sửa file json cảnh, thêm biển báo, vẽ bảng chỉ dẫn theo ảnh, cho xe đâm/lùi/quay đầu, đổi chỗ xuất phát, vẽ thước đo khoảng cách, thêm tiếng phanh, tiếng máy, tiếng vụt ting, làm tựa đề mở đầu clip có logo, xin vài mẫu để chọn, "đóng vai editor", "làm cho dễ hiểu hơn", "tự đánh giá rồi sửa", kể cả khi họ không nhắc tới "skill" hay "JSON".
---

# Dựng cảnh Sa Bàn Giao Thông từ kịch bản

Đầu vào: kịch bản tiếng Việt, thường là 3 trường hợp (sai, vẫn sai, đúng). Đầu ra: `data/video_mau/videoN_<ten_khong_dau>.json`, mở được trong app bằng 📂 Mở file. Trả lời người dùng bằng tiếng Việt, ngắn, kèm bảng mốc giờ.

Người dùng xin vài mẫu để chọn (tiếng, hình, tựa đề), hoặc một việc có nhiều hướng: đọc `references/lam-mau.md` trước.

Việc này chỉ thêm JSON, không sửa mã app. Nếu cảnh cần tính năng app chưa có, nói rõ và hỏi trước; sửa app thì theo quy trình trong `CLAUDE.md`.

## Các bước

1. **Hiểu kịch bản.** Tách ra: mỗi trường hợp xe chính làm gì, hậu quả gì, câu nào là điểm bắt người xem tua lại. Chỗ mơ hồ thì chọn cách hợp lý rồi nói ra; chỉ hỏi khi câu trả lời làm đổi hẳn cảnh.
2. **Chọn cảnh gần nhất làm nền** (bảng bên dưới), đọc bộ sinh của nó trước khi viết. Nếu có bản `_2`, `_3` thì đó là bản người dùng tự chỉnh: xem họ đã đổi gì để làm theo ý đó.
3. **Viết bộ sinh** `vN.py` trong thư mục nháp. Chép cả `scripts/*.py` của skill vào đó, đặt `SABAN_ROOT` là đường dẫn gốc dự án (dạng `E:/...`), bắt đầu từ `mau_3_truong_hop.py`. Đọc `references/engine.md` trước khi đặt toạ độ và lịch trình; đọc `references/noi-dung.md` trước khi viết chữ, popup; đọc `references/bien-tap.md` trước khi chia nhịp, đặt thước, trộn âm.
4. **Đo và chỉnh** bằng `do_xe.py`: giờ phanh, giờ đâm, giờ dừng. Popup và dấu ✓ ✗ phải khớp lúc sự việc thật sự xảy ra.
5. **Kiểm tra máy** bằng `kiem_tra.py` tới khi ĐẠT, khai báo các cặp va chạm cố ý.
6. **Xem hình bằng mắt**: `chup_luoi.py` ở 16–24 mốc (dày hơn quanh lúc phanh, đâm, đổi camera), mở ảnh ra xem. Soi: popup che xe chính, biển bị cắt mép, khung phóng to lệch khỏi vật, vạch gãy, xe đè vật cản. Sửa rồi chụp lại.
   Xem riêng tựa đề mở đầu bằng `chup_tua_de.py`: chữ có kịp đọc không, có lấn logo không.
7. **Nghe bằng số**: gọi `tron_am(S)` trong bộ sinh, chạy `nghe_canh.py`, sửa các điểm NHẮC.
8. **Tự đánh giá** theo mục dưới đây, dùng 8 câu ở mục 6 của `references/bien-tap.md`; ít nhất hai vòng.
9. **Xuất thử** bằng `xuat_thu.py` rồi đo bằng `nghe_mp4.py`, xem khung hình bằng `khung_mp4.py` (vài giây là đủ, cả video nếu cảnh nặng hoặc đổi âm thanh). Lộ lỗi thì sửa và quay lại bước 8.
10. **Giao**: chép JSON vào `data/video_mau/`, bộ sinh vào `data/video_mau/cong_cu_top6/`, ghi vài dòng vào `00_AI_MEMORY/CURRENT_STATUS.md` (có thêm việc chờ xác nhận thì `TASK_ROADMAP.md`). Không commit hay push khi chưa được yêu cầu.

Khi người dùng nhờ sửa tiếp: kiểm tra họ đã tự chỉnh chưa (so với file đã giao). Nếu đã chỉnh, vá lên bản của họ và lưu thành số kế tiếp (`_3`, `_4`), không ghi đè bản họ lưu.

## Tự đánh giá sau mỗi việc (bắt buộc)

Áp dụng cho MỌI việc người dùng giao, kể cả một lần sửa nhỏ, không chỉ khi dựng cảnh mới. Làm xong chưa phải là xong: đổi vai thành chuyên gia của đúng việc đó, coi đầu ra như của người khác, tìm chỗ chưa đạt rồi sửa trước khi báo.

1. **Đọc lại yêu cầu gốc**, đánh dấu từng ý: đã làm, làm lệch, bỏ sót.
2. **Chọn vai** và nhìn đầu ra thật, không chấm theo trí nhớ:

| Việc | Vai | Bằng chứng phải mở ra xem |
|---|---|---|
| Cảnh, nhịp, popup | Editor, rồi người xem khó tính | Ảnh nhiều mốc, 8 câu ở `bien-tap.md` mục 6 |
| Biển, thước, hình vẽ | Hoạ sĩ minh hoạ | Ảnh cỡ thật cắt từng góc, đặt cạnh ảnh mẫu người dùng gửi |
| Âm thanh | Người trộn âm | `nghe_canh.py`, `nghe_mp4.py` |
| Lời văn, con số | Giáo viên dạy lái, người soát luật | Văn bản nguồn, phép tính vật lý |
| Sửa app | Người kiểm thử | Không lỗi JS, cảnh cũ không đổi ngoài ý muốn, bấm thử nút mới |
| Skill, tài liệu | Người mới đọc lần đầu | Làm theo đúng từng bước xem có chạy không |

3. **Kể ra ít nhất ba điểm yếu nhất**, xếp theo mức người xem bị ảnh hưởng. Chưa thấy gì thì xem kỹ hơn: phóng to hơn, thêm mốc, thử trường hợp khó (chữ dài, khoảng cách ngắn, hai thứ cùng hiện). Tìm đủ rồi mà thật sự không có thì nói vậy, đừng bịa lỗi cho đủ số.
4. **Sửa rồi kiểm tra lại** chỗ đã sửa và những gì nó có thể làm hỏng. Việc nhỏ một vòng; cảnh mới, hình mới, tiếng mới ít nhất hai vòng. Dừng khi vòng cuối chỉ còn lỗi người xem không nhận ra.
5. **Giữ đúng phạm vi**: tự sửa mọi thứ thuộc việc được giao. Ý hay nằm ngoài phạm vi thì đề xuất một câu, chờ đồng ý. Không đổi điều người dùng đã chốt.
6. **Báo ngắn gọn**: đã tự chê gì, sửa gì, còn gì chưa kiểm được và cần mắt, tai của người dùng. Góp ý nào của người dùng là quy tắc dùng lâu dài thì ghi vào mục "Những điều người dùng đã chốt".

## Lệnh

```bash
cp .claude/skills/dung-canh-sa-ban/scripts/*.py <thư_mục_nháp>/ && cd <thư_mục_nháp>   # chạy từ gốc dự án
export PYTHONUTF8=1 SABAN_ROOT=E:/duong/dan/toi/du_an
python tim_bien.py "giảm tốc"                  # tìm mã biển có sẵn
python do_xe.py canh.json 5 12 0.25 r1,l1_tk   # vị trí, tốc độ, va chạm
python kiem_tra.py canh.json --va "r1|l1_tk" --toc 80
TW=270 python chup_luoi.py canh.json anh.png 1.5,4,7.2,9 4 [canh_co_nha.json]
python nghe_canh.py canh.json                   # liệt kê mọi tiếng, bắt tiếng vọt lên, sát nhau, quãng im
python xuat_thu.py canh.json thu.mp4 5 10
python nghe_mp4.py thu.mp4                      # độ dài, đỉnh, quãng im của file đã xuất
python chup_tua_de.py canh.json tua.png "TIÊU ĐỀ: THỬ KHÁC?"   # tựa đề mở đầu, so nhiều tiêu đề
python khung_mp4.py thu.mp4 khung.png 0,.5,1.1,19.2   # khung hình trong MP4 (giờ của file = giờ cảnh + 1)
TW=1080 python chup_luoi.py canh.json to.png 14.2,17.1 2   # ảnh cỡ thật để cắt góc ra soi
```
Tham số cuối của `chup_luoi.py` tự sinh nhà, cây hai bên phố và lưu cảnh đầy đủ: dùng cho cảnh trong phố. Cao tốc thì tự đặt ruộng, hộ lan như `v13.py`, `v18.py`.

## Cảnh làm nền (bộ sinh nằm trong `data/video_mau/`)

| Cần cảnh | Đọc |
|---|---|
| Lối ra cao tốc, lùi xe, quay đầu, đâm đuôi, đâm đối đầu, biển tự vẽ, đi đường dài không lộ vết cắt | `cong_cu_top6/v18.py` |
| Giữ khoảng cách cao tốc, vạch chữ V 50 m, biển 0–200 m, giá long môn biển tự vẽ, camera góc rộng | `cong_cu_top6/v19.py` |
| Nhập cao tốc, làn tăng tốc, ruộng, hộ lan | `cong_cu_top6/v13.py` |
| Ngã tư có đèn, xe cấp cứu | `cong_cu_top5/v8.py`, `v10.py` |
| Phố một chiều, nhiều đường, ngõ | `cong_cu_top5/v9.py` (xe còn dùng `rec`, đừng chép phần đó) |
| Đỗ xe, ra khỏi chỗ đỗ | `cong_cu_top5/v11.py` |
| Cấm rẽ, quay đầu ở nút giao | `cong_cu_top6/v12.py` |
| Phố hẹp, xe ngược chiều | `cong_cu_top6/v14.py` |
| Trạm xe buýt, đón người | `cong_cu_top6/v15.py` |
| Vòng xuyến | `cong_cu_top6/v16.py` |
| Xe máy, đèn xanh | `cong_cu_top6/v17.py` |

## Hàm có sẵn, đừng viết lại
- `ky_thuat.py`: `dam_duoi`, `suyt_dam`, `phanh_roi_lui`, `phanh`, `thuoc`, `thuoc_chuan`, `nhan_phanh`, `hang_roi`, `vach_v`, `khung_nguy`, `bam`, `tron_am`.
- `bien.py`: `bang`, `bang_loi_ra`, `bien_cu_ly` (50 m, 100 m…), `bien_cao_toc`, `bien_toc_do` (tối đa + tối thiểu một bảng), `bien_vang`, `bang_ghep` + `gia_long_mon`.
- Cách ghép tất cả trong một cảnh: `data/video_mau/cong_cu_top6/v19.py` (file này viết trước khi tách hàm nên còn bản riêng của chúng).

## Những điều người dùng đã chốt

- **Mọi xe đi bằng Lịch trình (`pts`)**, kể cả lùi và quay đầu, không dùng bản ghi lái tay `rec`. Nhờ vậy họ kéo từng điểm trong app được.
- Xe chính trong bộ sinh để màu `#e8503a`, `main=True`; app tự mặc mẫu trắng "Sóng chàm" và cho mọi bản của xe chính có tiếng xi nhan. Vì thế trong lời văn đừng gọi là "xe đỏ".
- Chữ "TRƯỜNG HỢP", không dùng "LẦN". Không ghi mức phạt.
- Xe xuất phát đủ xa để người xem thấy biển trước khi tới chỗ xảy ra chuyện.
- Biển đặt theo thứ tự thật trên đường; cảnh có hai chỗ giống nhau (hai lối ra) thì cả hai đều có đủ biển. Biển ghi khoảng cách chỉ đúng khi đặt cách đó đúng chừng ấy.
- Không vẽ gì che phần đường giữa hai xe và đèn phanh của xe trước. Thước đo đặt cạnh xe (mẫu A), mũi tên không đè vạch gióng.
- Xe trước phanh gấp phải có lý do nhìn thấy được: xe hỏng bật đèn khẩn cấp, hoặc có vật chắn.
- Nhiều biển tốc độ thì một bảng trên một giá long môn, không tách hai giá.
- Trường hợp đúng kết thúc khi xe vẫn chạy, không đứng im.
- Tiếng phanh gấp là mẫu "Két dài tự nhiên", âm lượng 0,3; tiếng vụt, ting bật sẵn.
- Tiếng máy xe chính là mẫu 3 "V6 êm", app tự bật (`S.may`), chỉ khi xe chính là ô tô, tự tắt khi popup tổng kết cuối (kiểu `dark`) hiện lên; không cần khai trong bộ sinh.
- Đầu clip có 1 giây tựa đề "Mặt trời" kèm logo Lái Cứng, `scene()` tự bật (`S["tuaDe"]`). Đặt tiêu đề dạng `NHÃN NGẮN: CÂU HỎI NGẮN` (phần sau dấu hai chấm khoảng 4–6 chữ) để đọc kịp trong 1 giây. Mọi mốc giờ trong bộ sinh vẫn tính từ giây 0 của cảnh; video xuất ra dài thêm 1 giây.
- Chất lượng xuất luôn "Rất cao" (20 Mbps), app tự đặt khi mở file.
