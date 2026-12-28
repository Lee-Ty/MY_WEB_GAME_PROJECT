---
name: dung-canh-sa-ban
description: Dựng cảnh giao thông (file JSON) cho app Sa Bàn Giao Thông từ kịch bản hoặc caption tiếng Việt, biên tập nhịp, hình minh hoạ và âm thanh, rồi chạy thử, tự chấm và giao file. Dùng skill này mỗi khi người dùng đưa kịch bản, "tình huống mới", "trường hợp 1/2/3", bản thảo reel/TikTok về luật giao thông, hoặc nhờ làm/sửa file json cảnh, thêm biển báo, vẽ bảng chỉ dẫn theo ảnh, cho xe đâm/lùi/quay đầu, đổi chỗ xuất phát, vẽ thước đo khoảng cách, thêm tiếng phanh, tiếng máy, tiếng vụt ting, làm tựa đề mở đầu clip có logo, viết caption, tiêu đề, hashtag cho Facebook/TikTok/YouTube, làm sao để nền tảng hiểu đúng chủ đề và đưa clip tới đúng người xem, xin vài mẫu để chọn, "đóng vai editor", "làm cho dễ hiểu hơn", "tự đánh giá rồi sửa", kể cả khi họ không nhắc tới "skill" hay "JSON".
---

# Dựng cảnh Sa Bàn Giao Thông từ kịch bản

Đầu vào: kịch bản tiếng Việt, thường là 3 trường hợp (sai, vẫn sai, đúng). Đầu ra: `data/video_mau/videoN_<ten_khong_dau>.json`, (bài riêng của kênh Thầy Hiếu: `data/video_mau/thay_hieu/thayhieuN_<ten>.json`, số riêng từ 1, kịch bản ở `thay_hieu/KICH_BAN.md`), mở được trong app bằng 📂 Mở file, kèm caption cho Facebook, TikTok, YouTube.

**Mục tiêu kênh**: đưa kiến thức lái xe an toàn (luật, tình huống nguy hiểm, cách xử lý đúng, cho ô tô và xe máy) tới người cần nó. Nền tảng từng xếp trang vào nhóm "Du lịch & Khám phá" vì hình toàn đường xá. Vì vậy mọi cảnh và caption phải cho **nhãn popup SAI LUẬT / ĐÚNG LUẬT, popup cuối "Theo luật, ...", chữ LUẬT đứng ở dòng đầu caption, dùng hashtag học luật, không dùng hashtag địa danh**, và clip nhắm 30–45 giây, dưới 55 giây thì không cần sửa. Chi tiết: `references/kenh.md`. Trả lời người dùng bằng tiếng Việt, ngắn, kèm bảng mốc giờ.

Người dùng xin vài mẫu để chọn (tiếng, hình, tựa đề), hoặc một việc có nhiều hướng: đọc `references/lam-mau.md` trước.

Việc này chỉ thêm JSON, không sửa mã app. Nếu cảnh cần tính năng app chưa có, nói rõ và hỏi trước; sửa app thì theo quy trình trong `CLAUDE.md`.

## Các bước

1. **Hiểu kịch bản.** Tách ra: mỗi trường hợp xe chính làm gì, hậu quả gì, câu nào là điểm bắt người xem tua lại. Chỗ mơ hồ thì chọn cách hợp lý rồi nói ra; chỉ hỏi khi câu trả lời làm đổi hẳn cảnh.
2. **Chọn cảnh gần nhất làm nền** (bảng bên dưới), đọc bộ sinh của nó trước khi viết. Nếu có bản `_2`, `_3` thì đó là bản người dùng tự chỉnh: xem họ đã đổi gì để làm theo ý đó.
3. **Viết bộ sinh** `vN.py` trong thư mục nháp. Chép cả `scripts/*.py` của skill vào đó, đặt `SABAN_ROOT` là đường dẫn gốc dự án (dạng `E:/...`), bắt đầu từ `mau_3_truong_hop.py`. Đọc `references/engine.md` trước khi đặt toạ độ và lịch trình; đọc `references/noi-dung.md` và `references/kenh.md` mục 4–5 trước khi đặt tiêu đề, viết chữ, popup, chia độ dài; đọc `references/bien-tap.md` trước khi chia nhịp, đặt thước, trộn âm.
4. **Đo và chỉnh** bằng `do_xe.py`: giờ phanh, giờ đâm, giờ dừng. Popup và dấu ✓ ✗ phải khớp lúc sự việc thật sự xảy ra.
5. **Kiểm tra máy** bằng `kiem_tra.py` tới khi ĐẠT, khai báo các cặp va chạm cố ý; nó bắt cả lỗi bánh trước bẻ lái khi lùi.
6. **Xem hình bằng mắt**: `chup_luoi.py` ở 16–24 mốc (dày hơn quanh lúc phanh, đâm, đổi camera), mở ảnh ra xem. Soi: popup che xe chính, biển bị cắt mép, khung phóng to lệch khỏi vật, vạch gãy, xe đè vật cản. Sửa rồi chụp lại.
   Xem riêng tựa đề mở đầu bằng `chup_tua_de.py`: chữ có kịp đọc không, có lấn logo không.
7. **Nghe bằng số**: gọi `tron_am(S)` trong bộ sinh, chạy `nghe_canh.py`, sửa các điểm NHẮC.
8. **Tự đánh giá** theo mục dưới đây, dùng 8 câu ở mục 6 của `references/bien-tap.md`; ít nhất hai vòng.
9. **Xuất thử** bằng `xuat_thu.py` rồi đo bằng `nghe_mp4.py`, xem khung hình bằng `khung_mp4.py` (vài giây là đủ, cả video nếu cảnh nặng hoặc đổi âm thanh). Lộ lỗi thì sửa và quay lại bước 8.
10. **Viết caption** theo `references/kenh.md` mục 6 (Facebook, TikTok, YouTube Shorts, bình luận ghim), ghi nhóm người xem A/B/C, chạy `soat_caption.py` tới khi ĐẠT.
11. **Giao**: chép JSON vào `data/video_mau/`, caption vào `data/video_mau/CAPTION_VIDEO<N>.md`, bộ sinh vào `data/video_mau/cong_cu_top6/`, ghi vài dòng vào `00_AI_MEMORY/CURRENT_STATUS.md` (có thêm việc chờ xác nhận thì `TASK_ROADMAP.md`). Không commit hay push khi chưa được yêu cầu.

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
| Tiêu đề, caption, hashtag, độ dài | Chuyên gia xây kênh FB/TikTok/YouTube, đạo diễn, biên tập bố cục, người xem short đang lướt | Bảng 4 vai ở `kenh.md` mục 7, `soat_caption.py`, ảnh 3 giây đầu |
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
python soat_le.py canh.json [--le "r2"]        # xe cán lề, leo vỉa hè; --le: xe lên lề cố ý
python soat_dau.py canh.json                    # dấu ✓ ✗ bị app đẩy khỏi xe vì gần đèn tín hiệu (in ra {giây: số điểm ảnh lệch}; không in gì là tốt)
TW=270 python chup_luoi.py canh.json anh.png 1.5,4,7.2,9 4 [canh_co_nha.json]
python nghe_canh.py canh.json                   # liệt kê mọi tiếng, bắt tiếng vọt lên, sát nhau, quãng im
python xuat_thu.py canh.json thu.mp4 5 10
python nghe_mp4.py thu.mp4                      # độ dài, đỉnh, quãng im của file đã xuất
python chup_th.py canh.json anh.png 1.5,4 2       # như chup_luoi.py nhưng ở kênh Thầy Hiếu
bash chup3.sh chup_luoi.py canh.json 1,2,3 9,10,11 20,22,24   # chụp ba nhóm giây song song, ghép vào a.png
python xuat_th.py canh.json thu.mp4 0 5          # như xuat_thu.py (từ giây, TỚI giây) nhưng ở kênh Thầy Hiếu
python do_am.py thu.mp4                          # đo âm không cần numpy: đỉnh, mẫu chạm trần, độ to từng giây
python chup_tua_de.py canh.json tua.png "Ô VÀNG: DỪNG Ở ĐÂU?"   # tựa đề mở đầu, so nhiều tiêu đề
python soat_caption.py data/video_mau/CAPTION_VIDEO47.md   # dòng đầu LUẬT, hashtag đúng bộ, không tag địa danh
python rut_ngan.py canh.json ra.json --toi 44   # cảnh đã dựng: cắt đầu trường hợp + rút khoảng đệm (bớt được khoảng 1–6 giây, không đổi nội dung)
python khung_mp4.py thu.mp4 khung.png 0,.5,1.1,19.2   # khung hình trong MP4 (giờ của file = giờ cảnh + 1)
python guong_soi.py canh.json guong.png z3 26.7 30.6 0.2   # cắt riêng khung gương từng 0,2 giây, xem xe có liền mạch không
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
| Xe máy là xe chính, tạt đầu, đánh lái né quệt xe bên | `cong_cu_top6/v20.py` |
| Xe hỏng, nổ lốp trên cao tốc có làn khẩn cấp, đặt biển 150 m có thước, camera kéo xa thấy trọn quãng | `cong_cu_top6/v45b.py` |
| Đường khu dân cư 1 làn ô tô + 1 làn xe máy hẹp, tim vàng nét đứt, vượt xe tải đúng cách (báo trước, xe tải nhường) | `cong_cu_top6/v31b.py` |
| Đang trên cao tốc, xe khác nhập làn, 4 trường hợp, nhả ga từ từ, xe khách vượt thấy trong gương | `cong_cu_top6/v23.py` (đường: `nen23.py`) |
| Cầu hẹp, đoàn xe hai chiều (container, xe tải, xe con), kẹt cứng; hàm `hang()` cho hàng xe nối nhau dừng lại không chồng lên nhau | `cong_cu_top6/v32b.py` |
| Phố thật đông xe, hàng xe kẹt sau xe dừng sai, xe sau nhập làn xen kẽ đi qua; đổi xe nền của cảnh có sẵn mà giữ xe chính | `cong_cu_top6/va34.py` |
| Ngã tư đèn đỏ rất đông xe máy, biển phụ rẽ phải, đèn hình xe 2 bánh tự vẽ | `cong_cu_top6/v47c.py` |
| Xe máy là xe chính trong phố đông (container rẽ, vạch đi bộ, ra khỏi hẻm, ngược chiều, mưa); hàm chung `chung_xe_may.py` | `cong_cu_top6/v48.py` … `v52.py` |
| Ngã tư đèn đếm lùi, đèn hai đường ghép đúng pha, chạy vét đèn vàng, vượt đèn đỏ, người đi bộ phải vòng ra | `cong_cu_top6/v53.py` |
| Xe máy rẽ trái từ sát lề vào hẻm bên trái, xe sau đâm, gương xe máy, sang dần rồi chờ xe ngược chiều | `cong_cu_top6/v54.py` |
| Thước chạy theo xe đang đi ("không nhìn đường 42 m"), kẹt xe trong phố nhích từng chút, tấp vào chỗ đỗ rồi ra lại | `thay_hieu/cong_cu/th1.py` |
| Ô tô quay đầu ba nhịp có lùi (điểm đã dò sẵn), xe máy chờ phía sau | `cong_cu_top6/v57.py`, dò đường: `do_duong_quay_dau.py` |
| Mưa to, xẩm tối, đèn khẩn cấp, xe không bật đèn, chuyển làn có gương | `thay_hieu/cong_cu/th2.py` |
| Chỗ tách nhánh cao tốc / đường gom, biển cấm xe máy trên giá long môn, quay đầu rồi chạy ngược chiều trên cao tốc | `cong_cu_top6/v56b.py` |
| Ngã tư nhỏ không đèn, nhường bên phải, nháy pha | `thay_hieu/cong_cu/th4.py` |
| Cao tốc kẹt cứng (hàng xe nhích), làn khẩn cấp, xe cứu thương, hiện trường tai nạn | `thay_hieu/cong_cu/th3.py` |
| Dàn hàng ngang, tay lái chạm nhau, học sinh, xe tải tránh | `cong_cu_top6/v58.py` |
| Cổng trường, xe đỗ kín lề, dừng hàng hai, dắt con lên xe phía vỉa hè | `cong_cu_top6/v59.py` |
| Ổ gà, đá dăm, xe máy trượt ngã | `cong_cu_top6/v55.py` |
| Trẻ chạy theo bóng, dừng hình trước khi chạm, thước quãng phanh | `cong_cu_top6/v60.py` |
| Phố buổi tối, xe trôi làn, gọi xe về | `cong_cu_top6/v61.py` |
| Va quẹt, đứng cãi giữa đường, đuổi theo ép đầu, đặt biển cảnh báo trong phố | `cong_cu_top6/v62.py` |
| Rẽ phải ở ngã tư, nép lề, gương phải, nhường người đi bộ | `thay_hieu/cong_cu/th5.py` |
| Phố 3 làn mỗi chiều, sang từng làn, điểm mù | `thay_hieu/cong_cu/th6.py` |
| Ban đêm, đèn pha, đường tối ngoài phố | `thay_hieu/cong_cu/th7.py` |
| Khoang xe nhìn từ trên, bé ngồi ghế nào | `thay_hieu/cong_cu/th8.py` |
| Đường ngập, sóng nước, quay đầu một nhịp | `thay_hieu/cong_cu/th9.py` |
| Vào chỗ đỗ trước cửa hàng, bàn chân và bàn đạp | `thay_hieu/cong_cu/th10.py` |
| Cầu vượt bắc ngang, trú mưa dưới gầm | `cong_cu_top6/v63.py` |
| Làn xe máy đông kín, làn ô tô trống, vạch liền | `cong_cu_top6/v64.py` |
| Đỗ gần ngã tư, thước 5 m, xe tải rẽ phải | `cong_cu_top6/v65.py` |
| Xe buýt ở trạm, khách bước xuống, vượt bên trái | `cong_cu_top6/v66.py` |
| Vượt xe đạp trên đường 1 làn mỗi chiều | `cong_cu_top6/v67.py` |
| Xe đỗ trong sân lùi ra, trẻ ngồi sau xe | `thay_hieu/cong_cu/th11.py` |
| Đường đèo thẳng có rừng, xuống dốc, bàn phanh theo nhịp | `thay_hieu/cong_cu/th13.py` |
| Dừng đèn đỏ sát nhau, xe tụt dốc, lách ra sau xe hỏng | `thay_hieu/cong_cu/th14.py` |
| Cao tốc, chạy cạnh xe container, điểm mù | `thay_hieu/cong_cu/th15.py` |
| Hẻm bên phải, xe từ hẻm ra, xi nhan sai | `cong_cu_top6/v68.py` |
| Dòng xe kẹt nhích đều, chạy trên vỉa hè | `cong_cu_top6/v69.py` |
| Hai xe máy đi sát nhau, đậu lề rồi đi tiếp | `cong_cu_top6/v70.py` |
| Xe cứu thương bị chắn, nép phải nhường | `cong_cu_top6/v71.py` |
| Chập tối, xe không bật đèn, ô tô rẽ trái cắt mặt | `cong_cu_top6/v72.py` |
| Đỗ trên dốc, xe tự trôi, chèn bánh | `thay_hieu/cong_cu/th16.py` |
| Cao tốc, hàng xe dồn sau lưng, về làn phải | `thay_hieu/cong_cu/th17.py` |
| Bấm còi, người đi bộ khựng lại | `thay_hieu/cong_cu/th18.py` |
| Quốc lộ hai chiều, vượt xe tải rồi về làn | `thay_hieu/cong_cu/th19.py` |
| Ngã tư đèn vàng nhấp nháy ban đêm | `thay_hieu/cong_cu/th20.py` |
| Hẻm hẹp, lùi xe có người xi nhan, xe máy ngã | `cong_cu_top6/v21.py` |
| Mở cửa xe, cửa dừng ở nấc hé, tài xế xuống xe | `cong_cu_top6/v22.py` |

## Hàm có sẵn, đừng viết lại
- Hiệu ứng app lần 106: `fx('nolop', t, 1.6, banh='sp')` nổ lốp (chớp, mảnh cao su, khói, tiếng nổ; người dùng đã bỏ sao BỤP!, nhớ bật `skid` từ lúc nổ để có vệt phanh); `fx('domet', t, dai, to='<id xe hỏng>', need=150, cap='CÁCH ĐUÔI XE')` gắn vào NGƯỜI đi đặt biển: thước từ đuôi xe tới người, đỏ tới khi đủ `need` mét thì xanh ✓. Tấm biển (`sign` có `tOn`) phải hiện đúng lúc người tới nơi (đo bằng `dung.py`), và tắt (`tOff`) ở mốc trường hợp sau. Mẫu: `cong_cu_top6/v45b.py`.
- Người đi bộ đi xa mà muốn đi nhanh rồi đứng lại: chặng cuối 0 km/h và `end='hide'` (với `end='stop'` app phanh đều 4 m/s² từ đầu quãng, người bò rất chậm).
- Điểm mù của xe lớn: `ghe_lai(...)` trong `ky_thuat.py`, góc nhìn từ ghế tài xế, xe chính khuất dưới capô rồi hiện bóng x-ray (app lần 140). Dời camera để xe lớn nằm nửa dưới khung hình. Mẫu: `cong_cu_top6/v48d.py`. Container đầu Mỹ: `cab='us'`, `cont='40'`.
- Xe lớn che người đi bộ, nhìn từ người lái xe máy: `ghe_xe_may(...)` trong `ky_thuat.py` (app lần 144). Mẫu: `cong_cu_top6/v49b.py`.
- `ky_thuat.py`: `dam_duoi`, `suyt_dam`, `phanh_roi_lui`, `phanh`, `thuoc`, `thuoc_chuan`, `nhan_phanh`, `hang_roi`, `vach_v`, `khung_nguy`, `nhin`, `nhin_sau`, `bam`, `tron_am`.
- `bien.py`: `bang`, `bang_loi_ra`, `bien_cu_ly` (50 m, 100 m…), `bien_cao_toc`, `bien_toc_do` (tối đa + tối thiểu một bảng), `bien_vang`, `bang_ghep` + `gia_long_mon`.
- Cách ghép tất cả trong một cảnh: `data/video_mau/cong_cu_top6/v19.py` (file này viết trước khi tách hàm nên còn bản riêng của chúng).

## Những điều người dùng đã chốt

- **Xe không được cán lề, leo vỉa hè ở mọi bài**, trừ khi kịch bản yêu cầu (người dùng, 22/12/2026, bài 47). Chạy `soat_le.py` trước khi giao. Ngã tư 2 làn: góc bo tâm (9,6; 9,6), bán kính 2,2 m, đường rẽ phải cách góc hơn 1 m (mẫu `DUONG_RE` trong `v47c.py`). Script báo nhầm ở làn rẽ riêng, nhánh nhập làn, lối vào, đầu mút đường: xem ảnh rồi mới kết luận.
- **Người đi bộ qua đường phải đi trong vạch kẻ** (người dùng, 22/12/2026): ngã tư 2 làn, vạch phía nam ở y khoảng 7,3 đến 11.
- **Dấu ✓ ✗ phải nằm trên xe** (người dùng, 22/12/2026): gần cụm đèn thì app đẩy dấu sang bên (`dodgeLamps`). Chạy `soat_dau.py`; lệch thì cho dấu hiện muộn hơn hoặc dời đèn.
- **Đèn cho xe 2 bánh rẽ phải là MỘT mặt đèn** đổi màu đỏ/xanh, vẽ đúng ảnh người dùng gửi (`den_xe_may` trong `v47c.py`), đặt sát bên phải đèn chính; biển phụ xe 02 bánh đặt ngay dưới đèn chính (22/12/2026).
- Người dùng gửi ảnh mẫu thì lấy hình, vị trí ngay từ ảnh, đừng tự nghĩ ra hình khác.
- **Khe mở dải phân cách (chỗ quay đầu) kẻ vạch vàng NÉT ĐỨT; miệng hẻm KHÔNG có vạch mép trắng chạy ngang** (người dùng, 19/12 và 27/12/2026, bài 39, 51). App tự kẻ liền ở cả hai chỗ, phải vá trong cảnh: `cong_cu_top6/va51.py`.
- Màu vạch đường (19/12/2026): **trắng phân làn cùng chiều, vàng phân hai chiều xe chạy**. Tim đường ghép bằng `ramp` phải có `edgeCol='yellow'` (engine.md mục toạ độ, vật). Lời trong cảnh, caption nếu nhắc màu vạch thì nói đúng như vậy.
- **Mọi xe đi bằng Lịch trình (`pts`)**, kể cả lùi và quay đầu, không dùng bản ghi lái tay `rec`. Nhờ vậy họ kéo từng điểm trong app được.
- **Biển R.420 / R.421 (khu đông dân cư) tự vẽ nền xanh lam chuẩn** bằng `bien_khu_dan_cu(het)` trong `bien.py`, không dùng biểu tượng nhỏ của app (người dùng, 17/12/2026).
- **Luật dừng, đỗ phải theo chữ gốc Điều 18** (`references/noi-dung.md`): tài xế ĐƯỢC xuống xe khi dừng để mở cửa, xếp dỡ hàng nếu kéo phanh tay; thành "đỗ" là khi đứng yên không giới hạn thời gian (người dùng, 17/12/2026).
- **Xe nền hiện ra cùng lúc xe chính ở mốc chuyển cảnh** (người dùng, 16/12/2026, bài 27): xe nằm trong khung hình lúc chuyển cảnh phải có `start` đúng giờ mốc, đừng cộng thêm vài phần mười giây, không thì nó hiện ra đột ngột sau thẻ TRƯỜNG HỢP. Xe xuất phát muộn hơn thì phải chạy vào từ ngoài khung.
- **Không để khoảng trống giữa các trường hợp**: thẻ TRƯỜNG HỢP kế tiếp nối ngay sau popup của trường hợp trước (T kế = giờ popup + khoảng 3,9 giây). Tính T từ giờ popup, đừng gõ cứng con số (bài 27 từng trống 4 giây vì gõ cứng).
- **Bảng KẾT QUẢ đặt ở dưới** (`S['score']['pos']='bottom'`, mặc định của `scene()`) để không che bảng LUẬT NÓI GÌ.
- **Khu vực đội cứu hỏa thì xe ra vào phải là xe cứu hỏa** (`veh(..., 'fire', ...)`), không dùng xe tải tô đỏ: người xem không hiểu vì sao phải nhường (người dùng, 16/12/2026; lỗi ở bài 27, họ đã tự sửa file). Xe ưu tiên khác cũng dùng đúng loại `ambulance`, `police`.
- **Lùi xe thì bánh trước phải thẳng**, không được bẻ lái sang một bên (người dùng, 16/12/2026; lỗi đã lọt ở bài 18, 21 vì không ai để ý). App đã sửa từ lần 102; `kiem_tra.py` vẫn tự bắt lỗi này, chi tiết ở `references/engine.md` mục 3. Cảnh có xe lùi thì soi thêm ảnh cỡ thật (`TW=1080`) đúng lúc lùi, nhìn bánh trước.
- Xe chính trong bộ sinh để màu `#e8503a`, `main=True`; app tự mặc mẫu trắng "Sóng chàm" và cho mọi bản của xe chính có tiếng xi nhan. Vì thế trong lời văn đừng gọi là "xe đỏ".
- Xe chính có quầng sáng nhẹ xanh lam nhạt, app tự bật (`S.view.quang`); người dùng đã duyệt màu và độ sáng, đừng đổi. Xe chính là xe máy: `veh(..., 'moto', '#e8503a', main=True)`, app tự mặc Sóng chàm; xe khác đừng dùng màu này. Bảng tốc độ của xe khác không được đè lên xe chính.
- Cảnh có xe phía sau mà tài xế ĐANG QUAN SÁT thì vẽ như nhìn gương thật, bằng `nhin_sau(...)` trong `ky_thuat.py`, đúng ngữ cảnh (người dùng chọn 3 loại, 14/12/2026): mở cửa, chuyển làn, rẽ → gương cửa phía đó; xe bám ngay sau, sắp phanh → gương trong xe; đang lùi → camera lùi. Đủ và không rối: mỗi trường hợp tối đa một khung, ít nhất 2 giây, không hiện cùng khung phóng to khác. Tài xế KHÔNG nhìn (trường hợp sai) thì dùng `khung_nguy` nhìn từ trên xuống, không vẽ gương. Chi tiết: `references/engine.md` mục 5.
- Gương, camera lùi phải hiện tới khi xe phía sau QUA HẲN xe chính rồi mới tắt (người dùng, 15/12/2026); nhiều xe nối nhau thì chờ chiếc cuối. `kiem_tra.py` báo LỖI khi tắt sớm.
- Ảnh trong gương và camera lùi LẬT NGANG (`S.view.guongLat`, mặc định bật, người dùng yêu cầu 15/12/2026); góc nhìn trong khung cố định, không tự phóng hay trôi.
- Xe trong gương phải hiện LIỀN MẠCH, đúng thứ tự như thật: từ xa tới, lớn dần, qua hẳn ra mép rồi mới tới chiếc sau; không được hiện rồi tắt vô cớ (người dùng, 15/12/2026). Nhiều xe thì đưa danh sách id theo thứ tự tới vào `nhin_sau`. Soi bằng `guong_soi.py` trước khi giao.
- Chùm nhìn của tài xế dùng `nhin(...)`: nhìn gương thì chùm xuất phát từ chính chiếc gương bên đó và ĐỨNG YÊN; chỉ nhìn phía trước mới quét qua lại (người dùng, 15/12/2026).
- Vệt bánh khi phanh đậm dần về phía chỗ dừng, app tự vẽ.
- Chữ "TRƯỜNG HỢP", không dùng "LẦN". Không ghi mức phạt.
- **Biển cảnh báo chỉ hiện khi người đã đặt xuống**, không hiện trước khi người tới nơi; khoảng cách đặt phải đúng luật và có thước chỉ ra (người dùng, 18/12/2026, bài 45). Xe hỏng trên cao tốc có làn khẩn cấp thì trường hợp đúng là vào HẲN làn khẩn cấp, bật khẩn cấp, người ra ngoài hộ lan, biển đặt trong làn khẩn cấp cách đuôi 150 m.
- **Tín hiệu luật cho nền tảng** (người dùng, 18/12/2026, theo góp ý của trợ lý Trang Facebook): nhãn popup `✗ TRƯỜNG HỢP N · SAI LUẬT`, `✓ TRƯỜNG HỢP 3 · ĐÚNG LUẬT`; popup cuối mở bằng "Theo luật, ..." đúng một điều luật; video xuất ra nhắm 30–45 giây, dưới 55 giây chấp nhận được (người dùng chốt 18/12/2026) (clip 56K dài 30–45 giây giữ chân 37%, clip 48–52 giây chỉ 20–25%); hashtag `#LaiCung #LaiXeAnToan #HocLuatLaiXe #LuatGiaoThong` + tối đa 1 tag chủ đề luật, không tag địa danh như `#CaoToc #VongXuyen #HemNho`; xoay đều 3 nhóm người xem trong tuần. Chi tiết `references/kenh.md`.
- **KHÔNG dùng dải LUẬT dưới khung** (`S['luatDai']`): người dùng chê xấu, chiếm chỗ, đã bỏ ở mọi bài từ 31 (18/12/2026). `kiem_tra.py` báo LỖI nếu còn bật. Chữ luật chỉ nằm ở nhãn popup, popup cuối và caption.
- **Chữ dài trên mặt đường thì xếp dọc**, mỗi từ một dòng, từ trước ở trên, từ sau ở dưới: `text='XE\nMÁY'` (người dùng, 18/12/2026). Chữ ngắn như `Ô TÔ` để một dòng. Chữ phải nằm gọn trong làn.
- **Làn xe máy hẹp hơn làn ô tô** (khoảng 2,3 m, làn ô tô 3,5 m). Cách vẽ trên `road`: `engine.md` mục 1, mẫu `cong_cu_top6/v31b.py` (người dùng, 18/12/2026).
- **Vượt xe đúng cách phải thấy đủ bước**: xi nhan trái ít nhất 2 giây và nháy đèn báo TRƯỚC khi lấn sang, xe bị vượt giảm tốc, nép phải nhường, rồi mới vượt; xi nhan trái GIỮ SUỐT lúc còn ở phần đường ngược chiều (người dùng tự chỉnh ở bài 31 `_6`: đặt `sig='L'` ở mọi điểm trước khi về làn); xi nhan phải, về làn; xe ngược chiều còn xa (người dùng, 18/12/2026, bài 31 TH3).
- Xe xuất phát đủ xa để người xem thấy biển trước khi tới chỗ xảy ra chuyện.
- Biển đặt theo thứ tự thật trên đường; cảnh có hai chỗ giống nhau (hai lối ra) thì cả hai đều có đủ biển. Biển ghi khoảng cách chỉ đúng khi đặt cách đó đúng chừng ấy.
- **Cảnh có lối ra cao tốc phải đủ bộ biển** như bài 18: bảng LỐI RA + địa danh, cự ly, GIẢM TỐC ĐỘ (IE.473), tối đa 60 rồi 40 kèm biển phụ LỐI RA, biển LỐI RA ở mũi (người dùng nhắc lại ở bài 33, 18/12/2026).
- **Chuyển làn đúng cách phải đủ khoảng cách với xe ở làn sắp sang** (người dùng, 19/12/2026, bài 38 TH3): xe bên đó qua rồi vẫn chờ tới khi cách đủ mức theo tốc độ (60–80 km/h: 55 m), có thước đỏ tăng dần rồi chuyển xanh, sau đó mới lấn sang. Mẫu: `cong_cu_top6/va38.py`.
- Không vẽ gì che phần đường giữa hai xe và đèn phanh của xe trước. Thước đo đặt cạnh xe (mẫu A), mũi tên không đè vạch gióng.
- **Xe lớn rẽ: giữ trọn trong làn, không đè vạch liền, tới khi cả thùng qua hết vạch**; vào ngã tư mới ôm cua. Xe máy đi sát bên phải lúc đó mới bị ép (người dùng, 22/12/2026, bài 48; thùng 40 feet: `RE` trong `v48d.py`).
- Xe trước phanh gấp phải có lý do nhìn thấy được: xe hỏng bật đèn khẩn cấp, hoặc có vật chắn.
- Nút nhập cao tốc có đủ bộ biển như bài 13 bản `_2` người dùng chỉnh: bảng xanh NHẬP LÀN / MERGE LANE trên đảo, cùng bảng có "200 m" đặt đúng 200 m trước chỗ nhập (`bien_nhap_lan('200 m')` trong `bien.py`), bảng LỐI VÀO, giá long môn tối đa + tối thiểu, biển đường hẹp W.203c trước khi hết làn. Không dùng IE.467 hình vàng của app. Cách đặt: `v23.py`.
- Người dùng bảo "giống bài N" thì lấy theo bản họ tự chỉnh (`_2`, `_3`), không theo bộ sinh cũ.
- Nhiều biển tốc độ thì một bảng trên một giá long môn, không tách hai giá.
- Trường hợp đúng kết thúc khi xe vẫn chạy, không đứng im.
- Tiếng phanh gấp là mẫu "Két dài tự nhiên", âm lượng 0,3; tiếng vụt, ting bật sẵn.
- Tiếng máy xe chính là mẫu 3 "V6 êm", app tự bật (`S.may`), chỉ khi xe chính là ô tô, tự tắt khi popup tổng kết cuối (kiểu `dark`) hiện lên; không cần khai trong bộ sinh.
- Màu tựa đề mở đầu phải NGẪU NHIÊN mỗi clip cho sinh động (người dùng, 14/12/2026): `scene()` tự chọn một trong 8 bộ màu, tránh màu của 3 clip gần nhất. Đừng cố định một màu. Người dùng muốn màu khác thì đặt `S["tuaDe"]["mau"]` (`son cham la tim ngoc hoe hong dem`) hoặc bấm 🎲 ở tab Tệp & xuất. Báo cáo khi giao nhớ nêu màu của clip.
- Đầu clip có 1 giây tựa đề "Mặt trời" kèm logo Lái Cứng, `scene()` tự bật (`S["tuaDe"]`). Tiêu đề dạng `NHÃN NGẮN: CÂU HỎI NGẮN` (phần sau dấu hai chấm 3–6 chữ) để đọc kịp trong 1 giây. KHÔNG đặt chữ LUẬT ở đầu tiêu đề. Mọi mốc giờ trong bộ sinh vẫn tính từ giây 0 của cảnh; video xuất ra dài thêm 1 giây.
- Chất lượng xuất luôn "Rất cao" (20 Mbps), app tự đặt khi mở file.
