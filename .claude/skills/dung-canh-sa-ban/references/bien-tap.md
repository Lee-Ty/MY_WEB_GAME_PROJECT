# Biên tập: nhịp, hình minh hoạ, âm thanh, tự chấm

Rút từ video 19 (nhiều vòng góp ý của người dùng). Đọc khi chia nhịp, đặt thước đo, popup, trộn âm, và trước khi giao.

Mục lục: 1 Một lúc một ý · 2 Không che điều cần thấy · 3 Phanh gấp phải có lý do · 4 So sánh khoảng cách · 5 Âm thanh · 6 Tự chấm rồi sửa

## 1. Một lúc một ý, đủ giờ để hiểu
- Mỗi thông tin mới (biển, vạch, thước, popup) đứng riêng khoảng 2 giây rồi mới tới cái sau. Biển trên đường đặt cách nhau chừng 2 giây chạy (100 km/h là 56 m).
- Số liệu thật hiện trước, mốc phải có hiện sau khoảng 2 giây, cả hai ở lại thêm ít nhất 3 giây.
- Popup trường hợp 3,3–4 giây (trước đây 4,4–4,6; đã rút để clip vừa 30–45 giây), tiêu đề dưới khoảng 30 ký tự để không xuống dòng, thân tối đa 2 câu. Bảng luật 2–3 dòng khoảng 5 giây (5 dòng thì khoảng 8,6 giây, chỉ dùng khi người dùng muốn); bảng KẾT QUẢ khi đó đặt `S['score']['pos']='bottom'`.
- Cùng một khung hình, cùng một cỡ zoom cho cả ba trường hợp thì người xem tự so được.
- Trường hợp đúng không kết thúc bằng xe đứng im: quan sát, xi nhan, rồi đi tiếp tới hết video.
- Video xuất ra nhắm 30–45 giây; dưới 55 giây thì không cần sửa (`kenh.md` mục 5). Ngắn lại bằng cách bớt ý và bớt đoạn chạy không, không nhồi nhiều ý vào một lúc.

## 2. Không che điều cần thấy
- Phần đường giữa hai xe, đèn phanh, vệt bánh, vật chắn luôn để trống. Nhãn, số, thước nằm bên cạnh, ngoài lề.
- Khung phóng to không đè lên chính vật nó phóng to, không đè xe chính. Camera bám gần thì đặt khung ở dưới (`px=50, py=79`); nếu đường nối cắt ngang xe thì `z['line']=False`.
- Mũi tên, vạch gióng, bảng số không chạm nhau. Phóng ảnh thật 1080 (`TW=1080`) và cắt từng góc ra soi, ảnh lưới nhỏ không thấy được lỗi này.
- Vẽ biển theo ảnh người dùng gửi thì phóng ảnh lên đọc kỹ: mấy bảng, mấy giá, màu gì, thứ tự nào.

- Gương, camera lùi là góc nhìn của tài xế: hiện lúc tài xế nhìn thì người xem hiểu "đã quan sát". Hiện ở trường hợp không quan sát là kể sai chuyện.

## 3. Phanh gấp phải có lý do nhìn thấy được
- Xe trước gặp sự cố: `fx('hazard', ...)` + `khung_nguy(..., 'XE TRƯỚC GẶP SỰ CỐ!')`.
- Vật chắn trước mặt: `hang_roi(...)` hiện khoảng 1 giây trước khi xe trước phanh + `khung_nguy`.
- Đúng lúc phanh: `nhan_phanh(...)` trên xe trước. Xe sau phanh trễ 1 giây (phản xạ).
- Con số phải đúng vật lý: hai xe phanh như nhau thì khoảng cách mất đi = tốc độ × giây phản xạ (100 km/h mất gần 28 m).

## 4. So sánh khoảng cách
- `thuoc(...)` đo thật giữa hai xe, `thuoc_chuan(...)` là mốc phải có. Đỏ = thiếu, xanh = đủ, vàng = mốc. Không dùng `path` (vệt hướng đi) để nói về khoảng cách.
- Thấy trọn quãng 70 m trở lên: `bam(t, 18.5, <xe làn bên>)`, xe làn bên chạy cùng tốc độ, đi trước xe chính nửa quãng.
- Lúc đâm hoặc dừng: chuyển sang cảnh gần, thước vẫn chạy để thấy số tụt.

## 5. Âm thanh
- App tự phát: tiếng máy xe chính theo tua máy, vụt và ting ở tựa đề mở đầu, lốp rít khi phanh gấp, vụt + ting khi popup, khung phóng to, thẻ trường hợp, thước hiện ra. Gọi `tron_am(S)` trước khi lưu để các tiếng ngang nhau.
- Cảm xúc phải khớp: chuyện nguy hiểm dùng `tieng='canh'`, không dùng ting vui tai; SAI đi xuống, ĐÚNG đi lên.
- Tiếng máy là lớp nền, nhỏ hơn vụt, ting khoảng 14 dB; tự nhỏ khi có phanh, còi, va chạm, popup, tắt khi xe đâm và khi popup tổng kết (kiểu `dark`, đứng cuối) hiện lên. Popup tổng kết vì thế phải là popup sau cùng. Muốn to nhỏ thì đặt `S["may"]["vol"]` (0–2).
- Hai tiếng vụt cách nhau ít nhất 0,9 giây. Khi đang phanh, bóp còi hay va chạm thì tiếng khác nhường.
- Chạy `nghe_canh.py` tới khi hết điểm phải chỉnh (trừ quãng im có chủ ý). Mức tham khảo (RMS): phanh 0,05; vụt 0,05–0,06; ting 0,04–0,055; dấu ✗ 0,08; còi 0,085; va chạm 0,1.
- Bạn không nghe được: nói thật là đo bằng số, nhờ người dùng nghe duyệt âm sắc. Khi họ chê tiếng, làm 4–6 mẫu cân cùng độ to trong một trang HTML bấm nghe, có cả bản trong tình huống thật và tiếng đang dùng để so (mẫu: `deliverables/am_thanh_phanh/`).

## 6. Tự chấm như người xem khó tính, rồi sửa
Đây là bộ câu hỏi cho việc dựng cảnh; quy trình chung cho mọi việc ở `SKILL.md`, mục "Tự đánh giá sau mỗi việc". Xem ảnh ở 16–24 mốc (nhiều mốc quanh lúc phanh, đâm, đổi camera) và trả lời thật lòng. Mọi câu đều phải trả lời được "có"; câu nào "không" thì sửa rồi chụp lại, tối thiểu hai vòng.

1. Tắt tiếng, 3 giây đầu có hiểu video hỏi chuyện gì không (tiêu đề, khung phóng to biển hoặc vạch)? Tựa đề 1 giây có đọc kịp hết không?
2. Nhìn ra ngay ai làm gì, vì sao xe trước phanh không?
3. Mỗi chữ có đủ giờ đọc hết, đọc xong còn kịp nhìn xe không?
4. Mọi thứ trên hình đều cần thiết, không lặp, không đè nhau, không bị cắt mép?
5. Xe chính luôn nằm trong khung, kể cả lúc camera đang chuyển?
6. Con số trên hình, trong popup và trong luật có khớp nhau không?
7. Các tiếng đều nhau, đúng lúc hình hiện, đúng cảm xúc?
8. Kết thúc gọn, xe còn chạy, không bỏ lửng?

**Đổi cách vẽ hay âm thanh có nhiều hướng:** làm vài mẫu trên khung hình thật của chính cảnh đó, có tên A B C D, nói mẫu nào bạn nghiêng về và vì sao, rồi để người dùng chọn. Đừng sửa app trước khi họ chọn. Cách làm đầy đủ: `references/lam-mau.md`.
