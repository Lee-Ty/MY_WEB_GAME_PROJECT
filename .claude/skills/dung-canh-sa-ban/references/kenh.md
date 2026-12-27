# Xây kênh: để nền tảng hiểu đúng và đưa clip tới đúng người xem

Đọc trước khi đặt tiêu đề cảnh, viết chữ popup, chia độ dài, và **bắt buộc** trước khi viết caption, hashtag (Facebook, TikTok, YouTube Shorts). Rút từ góp ý của trợ lý Trang Facebook và số liệu kênh của người dùng (18/12/2026).

Mục lục: 1 Vì sao bị hiểu lệch · 2 Tệp người xem · 3 Từ khoá · 4 Chữ trên hình · 5 Độ dài · 6 Caption từng nền tảng · 7 Bốn vai tự chấm · 8 Theo dõi kết quả

## 1. Vì sao trang bị gắn nhãn "Du lịch & Khám phá"
Mục tiêu kênh: đưa **kiến thức lái xe an toàn** (luật, biển, vạch, nhường đường, tình huống nguy hiểm, cách xử lý đúng, cho cả ô tô và xe máy) tới người cần nó. Đầu tháng 12/2026 Facebook gắn trang vào nhóm *Travel & Exploration*, nên clip bị đưa tới người thích xem đường xá. Nhóm đó không ở lại nghe phân tích luật, tỉ lệ giữ chân tụt.

Nền tảng không đọc được ý định, chỉ đọc tín hiệu lặp lại nhiều nhất:
- **Hình**: cảnh của mình toàn đường, xe chạy, cao tốc, hẻm. Không đổi được, và cũng không nên đổi.
- **Chữ trên hình**: được đọc mạnh, nhất là 3 giây đầu. Đây là chỗ bù lại cho hình.
- **Lời nói** (nếu có lồng tiếng), **caption, hashtag**: dòng đầu caption có sức nặng nhất.
- **Hành vi người xem**: ai xem hết, ai bình luận gì. Meta công bố là Reels xếp hạng theo mức chủ đề clip khớp với chủ đề người xem hay xem, có tính độ dài clip và thời gian người khác xem.

Hai việc nền tảng xác nhận chính thức: so khớp chủ đề, và tính thời gian xem. Chuyện "máy đọc chữ trên hình, coi trọng 3 giây đầu" là điều giới làm nội dung quan sát và trợ lý Facebook khẳng định, nền tảng chưa công bố. Vẫn làm, vì làm không mất gì. Nhãn của trang không đổi bằng tay được: chỉ đổi dần khi 5–7 clip liền nhau đều gửi cùng một tín hiệu.

## 2. Ba nhóm người xem, xoay đều trong tuần
| Nhóm | Họ thích | Chủ đề |
|---|---|---|
| A. Mới học lái, sắp thi bằng | Biển, vạch, câu hỏi kiểu đề thi | Biển cấm, vạch kẻ, quay đầu, ô vàng, đèn tín hiệu |
| B. Tài xế chạy hằng ngày trong phố, hẻm | Tình huống gặp mỗi ngày | Mở cửa, lùi xe, dừng thả người, đỗ xe, xe máy tạt đầu |
| C. Tài xế đường dài, cao tốc | Tình huống nguy hiểm tốc độ cao | Nhập làn, khoảng cách, lối ra, xe hỏng, buồn ngủ |

- Không ra liền 2–3 clip cùng một nhóm. Một tuần mỗi nhóm ít nhất 2 clip; xe máy là xe chính khoảng 1 trong 4 clip để tệp gồm cả người đi xe máy.
- Khi giao cảnh, ghi rõ nhóm A, B hay C trong báo cáo và trong file caption, để người dùng xếp lịch đăng.
- Lịch người dùng đang giữ: 6 giờ sáng và 6 giờ tối mỗi ngày. Đừng đổi.

## 3. Từ khoá: lặp từ luật, đừng để từ địa danh dẫn đầu
**Từ nên lặp** (ở tiêu đề, chữ trên hình, dòng đầu caption): luật, luật giao thông, đúng luật, sai luật, biển báo, biển cấm, vạch kẻ đường, nhường đường, quyền ưu tiên, dừng xe, đỗ xe, khoảng cách an toàn, điểm mù, quan sát gương, xi nhan, phạt nguội (chỉ nói "dễ bị phạt", không ghi mức phạt), thi bằng lái, lái xe an toàn.

**Từ chỉ được làm bối cảnh, không bao giờ đứng đầu câu hay làm hashtag**: cao tốc, hẻm, vòng xuyến, đèo, quốc lộ, phố cổ, cầu, tên tỉnh, tên đường, "hành trình", "khám phá", "đi phượt", "review đường".
- Viết **"Luật nhập làn cao tốc"**, đừng viết "Từ đường nhánh lên cao tốc".
- Viết **"Biển cấm quay đầu: quay đầu ở đâu?"**, đừng viết "Đi quá nhà muốn quay lại".

## 4. Chữ trên hình
Mọi chữ dưới đây nằm trong JSON cảnh, máy đọc được và người xem tắt tiếng vẫn hiểu.

| Lúc | Chữ | Cách đặt trong bộ sinh |
|---|---|---|
| 0–1 s, tựa đề "Mặt trời" | Tiêu đề cảnh, dạng câu hỏi tự nhiên | `scene(title=...)` |
| 0–3 s, tiêu đề trên cảnh | Cùng tiêu đề, chữ to | tự có (`titleDur` 3) |
| Popup trường hợp sai | Nhãn `✗ TRƯỜNG HỢP 1 · SAI LUẬT` | `pop(..., kicker=...)` |
| Popup trường hợp đúng | Nhãn `✓ TRƯỜNG HỢP 3 · ĐÚNG LUẬT` | như trên |
| Popup cuối `LUẬT NÓI GÌ?` | Gạch đầu dòng đầu tiên bắt đầu bằng **"Theo luật, ..."**, đúng một điều luật, khớp với câu chốt trong caption | `pop(..., 'dark', 'LUẬT NÓI GÌ?', ...)` |

**Không dùng dải LUẬT dưới khung** (người dùng bỏ ngày 18/12/2026 vì xấu, chiếm chỗ; áp dụng từ bài 31). Chữ luật trên hình chỉ còn ở nhãn popup, popup cuối; phần còn lại dựa vào dòng đầu caption và hashtag.

**Tiêu đề cảnh** (≤ 30 ký tự): `NHÃN NGẮN: CÂU HỎI NGẮN`, phần sau dấu hai chấm 3–6 chữ, chủ đề là đồ vật của luật (biển, vạch, làn, đèn, khoảng cách), không phải địa điểm: `1 GẠCH HAY 2 GẠCH: DỪNG ĐÂU?`, `BIỂN CẤM QUAY ĐẦU: LÀM SAO?`. Chạy `chup_tua_de.py` với 2–3 tiêu đề để so.

Nếu người dùng lồng tiếng: câu nói đầu chứa chữ "luật", câu cuối "Theo luật, chỗ này phải ...", trùng ý với popup cuối và dòng chốt caption.

## 5. Độ dài: nhắm 30–45 giây, tối đa dưới 55
Số liệu kênh: clip 56K view dài 30–45 giây, giữ chân 37%; các clip 48–52 giây chỉ giữ 20–25%. Mục tiêu mới: **video xuất ra 30–45 giây** (tính cả 1 giây tựa đề), mặc định nhắm 38–40. **Người dùng chốt 18/12/2026: video dưới 55 giây thì khỏi cần sửa**; chỉ bài từ 55 giây trở lên mới phải rút.

| Phần | Giây | Cắt gì để vừa |
|---|---|---|
| Móc câu: tiêu đề câu hỏi + khung phóng chi tiết then chốt | 0–3 | Xe đã chạy sẵn, biển đã trong khung |
| TRƯỜNG HỢP 1 sai rõ | ~9 | Bỏ đoạn chạy tới, bắt đầu gần chỗ xảy ra chuyện; popup 3,3 s |
| TRƯỜNG HỢP 2 tưởng đúng mà sai | ~10 | Giữ đủ lâu chi tiết "tua lại xem kỹ", cắt chỗ khác |
| TRƯỜNG HỢP 3 đúng luật | ~10 | Xe vẫn chạy khi hết |
| LUẬT NÓI GÌ + KẾT QUẢ | ~5 | 2–3 gạch đầu dòng, không 5 |

- Giữ nguyên khuôn 3 trường hợp; chỉ thu ngắn đoạn chạy không, đoạn chờ, popup.
- Tình huống thật sự cần dài (ví dụ thấy trọn quãng phanh 70 m) thì được tới dưới 55 giây. Từ 55 giây: `kiem_tra.py` nhắc, phải rút.
- Quy tắc "một lúc một ý, mỗi ý khoảng 2 giây" (`bien-tap.md` mục 1) vẫn giữ. Ngắn lại bằng cách bớt ý, không bằng cách nhồi.
- Cảnh đã dựng: `rut_ngan.py` cắt đầu trường hợp và rút khoảng đệm, thường bớt 1–6 giây (bài 32–46, 18/12/2026). Phần dài còn lại nằm GIỮA trường hợp (xe tấp vào, người xuống, chờ): muốn rút tiếp phải sửa lịch trình (bộ sinh hoặc sửa thẳng JSON như `cong_cu_top6/rut37.py`: cho xe khác xuất phát sớm hơn để xe chính bớt chờ, rồi `doi_gio` lùi mọi mốc sau). Cảnh mới thì tính đủ ngân sách giờ ngay từ bộ sinh.

## 6. Caption từng nền tảng
Lưu vào `data/video_mau/CAPTION_VIDEO<N>.md` (nhiều bài một file thì `CAPTION_VIDEO<N>_<M>.md`), rồi chạy `python soat_caption.py <file>`. Nút chép caption trong app chỉ đọc `CAPTION_TONG_HOP.md` và `CAPTION_THAY_HIEU.md`: thêm bài mới vào cả hai file đó (đúng tiêu đề `## Video N: ...`, `### Facebook`, `### TikTok`, `### YouTube`, `### Bình luận ghim`) rồi dựng lại app.

**Xuống dòng** (người dùng, 19/12/2026): mỗi ý một dòng, và **cuối mỗi dòng có hai dấu cách** nếu dòng ngay sau còn chữ, vì khung xem `.md` gộp các dòng liền nhau thành một đoạn. `soat_caption.py` báo LỖI khi thiếu.

**Hashtag cố định, đúng thứ tự**: `#LaiCung #LaiXeAnToan #HocLuatLaiXe #LuatGiaoThong`, thêm **tối đa 1** tag chủ đề luật: `#BienBao` `#VachKeDuong` `#NhuongDuong` `#DungDoXe` `#KhoangCachAnToan` `#MeoThiBangLai` `#XeMayAnToan` (xe chính là xe máy). Tổng ≤ 5 tag. Cấm tag địa danh, đường xá, du lịch: `#CaoToc #NhapLan #VongXuyen #HemNho #QuocLo #Deo #DuLich #Phuot #ReviewDuong` (danh sách đầy đủ trong `soat_caption.py`).

### Facebook (Reels)
```
LUẬT: <tên biển / vạch / lỗi, đúng chữ luật> 🚦
<1 câu bối cảnh, từ luật đứng trước, địa điểm đứng sau>
Trường hợp 1 ... Trường hợp 2 tưởng đúng mà vẫn sai. Trường hợp 3 mới đúng luật.
👀 Tua lại trường hợp 2, nhìn <chi tiết có trên hình>.

✅ Theo luật, <đúng một câu chốt, khớp popup cuối>.
💡 <mẹo xử lý thực tế, 1 câu>
<câu hỏi mời bình luận về TÌNH HUỐNG LÁI XE, không hỏi về địa điểm> 👇

#LaiCung #LaiXeAnToan #HocLuatLaiXe #LuatGiaoThong #<tag chủ đề>
```
### TikTok
```
LUẬT: <...>: <câu hỏi ngắn>? 🚦
Trường hợp 2 nhiều người làm sai 👀
Theo luật, <câu chốt>. Bạn chọn trường hợp nào? 👇
#LaiCung #LaiXeAnToan #HocLuatLaiXe #LuatGiaoThong #<tag chủ đề>
```
### YouTube Shorts
- Tiêu đề ≤ 60 ký tự, mở bằng "Luật ...": `Luật ô vàng: đèn đỏ dừng ở đâu mới đúng? #Shorts`.
- Mô tả: dòng 1 giống dòng đầu Facebook, dòng 2 là câu "Theo luật, ...", rồi hashtag như trên.

### Bình luận ghim
Một mẹo lái xe an toàn cho đúng tình huống, có từ khoá luật. Không link, không mức phạt.

## 6b. Caption kênh Thầy Hiếu: khuôn riêng (20/12/2026)
Người dùng yêu cầu kênh Thầy Hiếu có phong cách riêng, đúng hướng **dạy lái xe, học luật**, để nền tảng không xếp nhầm sang nội dung khác. Không dùng khuôn mục 6 (không mở bằng "LUẬT:", không kể "Trường hợp 1, 2, 3"). Ghi vào `CAPTION_THAY_HIEU.md` (cảnh dùng chung: `## Video N: ...`; bài riêng của kênh này: `## Bài riêng N: ...`, số riêng từ 1):
- **Facebook**: `📘 Học luật lái xe: <chủ đề luật>` / `"Thầy ơi, <học viên hỏi>?"` · `👨‍🏫 Thầy trả lời: theo luật, ...` / `⚠️ Lỗi hay gặp: ...` · `✍️ THẦY DẶN:` + 3 việc làm được ngay · câu hỏi ôn bài `👇` · dòng giới thiệu, số điện thoại 0945 614 614, hashtag.
- **TikTok**: cùng hai dòng đầu, `Thầy trả lời: <1 câu ngắn>`, `✍️ Thầy dặn: <1 việc>`, câu hỏi, hashtag. Không ghi số điện thoại.
- **YouTube**: tiêu đề `Học luật lái xe: <chủ đề> #Shorts` (≤ 60 ký tự), mô tả gồm câu hỏi, câu trả lời, lời dặn.
- **Hashtag cố định**: `#ThayHieuDayLaiXe #HocLaiXe #LaiXeAnToan #LuatGiaoThong` + 1 tag chủ đề. Các cấm kỵ ở mục 3 và 6 vẫn giữ (địa danh, đường xá, du lịch, mức phạt).
- Chủ đề ở dòng đầu là đồ vật của luật (biển, vạch, đèn, làn, khoảng cách, dừng đỗ), không mở bằng địa điểm. `soat_caption.py` tự soát theo khuôn này khi tên file có `THAY_HIEU`.

## 7. Bốn vai tự chấm trước khi giao
| Vai | Câu hỏi phải trả lời "có" |
|---|---|
| Chuyên gia xây kênh (FB, TikTok, YouTube) | Nhãn popup có SAI LUẬT / ĐÚNG LUẬT, popup cuối có "Theo luật, ..."? Chữ "LUẬT" ở dòng đầu caption, trong tiêu đề YouTube? Hashtag đúng bộ cố định, không tag địa danh? Clip này thuộc nhóm A, B hay C, có lệch lịch xoay không? |
| Đạo diễn | Một câu tóm được clip: "Luật X: tình huống Y, đa số làm sai kiểu Z"? Trường hợp 2 có cú bất ngờ thật không? |
| Biên tập, bố cục | Tổng 30–45 giây (dưới 55 là chấp nhận)? Có đoạn nào xe chạy không mà không có gì mới để thấy? Chữ không che xe, không cắt mép trên khung 1080×1920 (chừa vùng nút của Reels: khoảng 15% dưới, 10% bên phải)? |
| Người xem short đang lướt | Giây 1 có lý do dừng lướt? Tắt tiếng vẫn hiểu? Xem xong có muốn bình luận "tôi chọn trường hợp mấy"? Có thấy đây là bài học lái xe, không phải clip ngắm đường? |

## 8. Theo dõi kết quả
- Sau mỗi 5–7 clip theo cách mới, nhờ người dùng chụp hoặc chép số từ Bảng điều khiển chuyên nghiệp: nhãn chủ đề của trang, tỉ lệ giữ chân, thời gian xem trung bình, độ tuổi và nơi người xem.
- Ghi vào `data/video_mau/THEO_DOI_KENH.md` (tạo nếu chưa có): ngày, clip, nhóm A/B/C, độ dài, view, giữ chân, nhãn trang. So với clip 56K trước khi đổi cách.
- Clip nào vượt trội thì ghi vì sao (chủ đề, tiêu đề, độ dài) vào mục "Những điều người dùng đã chốt" của `SKILL.md` khi người dùng đồng ý.
