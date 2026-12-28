# Kịch bản riêng của kênh Thầy Hiếu, bài 1 – 10 (chỉ ô tô)

Viết ngày 27/12/2026. Mười bài đều lấy ô tô làm xe chính, không trùng các bài đã có ở kênh Chính. Mỗi bài nhắm 38 – 45 giây. Đã dựng: **bài 1** (`thayhieu1_liec_dien_thoai_3_giay.json`), **bài 2** (`thayhieu2_mua_to_den_khan_cap.json`), **bài 3** (`thayhieu3_ket_xe_lan_khan_cap.json`), **bài 4** (`thayhieu4_nga_tu_khong_den.json`), **bài 5** (`thayhieu5_re_phai_sot_xe_may.json`), **bài 6** (`thayhieu6_chuyen_hai_lan_mot_luc.json`), **bài 7** (`thayhieu7_ban_dem_bat_pha.json`), **bài 8** (`thayhieu8_cho_con_nho_ngoi_ghe_nao.json`), **bài 9** (`thayhieu9_duong_ngap.json`), **bài 10** (`thayhieu10_dap_nham_chan_ga.json`). Đã dựng đủ 10 bài.

Bài 11 – 15 (viết và dựng đêm 28/12/2026): xem `../KICH_BAN_BO_SUNG_28_12.md`.

Bài 16 – 20 (viết và dựng 28/12/2026): xem `../KICH_BAN_BO_SUNG_29_12.md`.

**Đánh số riêng:** bộ này có số thứ tự của riêng kênh Thầy Hiếu, bắt đầu từ 1, không nối vào số video của kênh Chính.
- File cảnh: `data/video_mau/thay_hieu/thayhieuN_<ten>.json` (N là số bài ở đây).
- Caption: `data/video_mau/CAPTION_THAY_HIEU.md`, mục `## Bài riêng N: ...`.

Khuôn của kênh: mở bằng câu học viên hỏi, thầy trả lời một câu, ba trường hợp, thẻ cuối là **THẦY DẶN** (file cảnh vẫn ghi "LUẬT NÓI GÌ?", app tự đổi chữ ở kênh này).

| Bài | Tựa đề | Nhóm | Dựng cảnh |
|---|---|---|---|
| 1 | ĐIỆN THOẠI: 3 GIÂY ĐI BAO XA? | B | **Đã dựng** |
| 2 | MƯA TO: BẬT ĐÈN KHẨN CẤP À? | C | **Đã dựng** |
| 3 | KẸT XE: ĐI LÀN KHẨN CẤP À? | C | **Đã dựng** |
| 4 | NGÃ TƯ KHÔNG ĐÈN: AI ĐI TRƯỚC? | A | **Đã dựng** |
| 5 | RẼ PHẢI: SÓT XE MÁY Ở ĐÂU? | B | **Đã dựng** |
| 6 | CHUYỂN LÀN: HAI LÀN MỘT LÚC? | A | **Đã dựng** |
| 7 | BAN ĐÊM: KHI NÀO BẬT PHA? | A | **Đã dựng** |
| 8 | CHỞ CON NHỎ: NGỒI GHẾ NÀO? | B | **Đã dựng** |
| 9 | ĐƯỜNG NGẬP: QUA HAY QUAY LẠI? | B | **Đã dựng** |
| 10 | ĐẠP NHẦM CHÂN GA: TRÁNH SAO? | A | **Đã dựng** |

---

## Bài 1. ĐIỆN THOẠI: 3 GIÂY ĐI BAO XA?

**"Thầy ơi, em liếc điện thoại có ba giây thôi mà?"**
**Thầy trả lời:** ở 50 km/h, ba giây là xe đi 42 mét mà không có ai nhìn đường.

**Ngoài đời:** nhìn sang xe bên cạnh, cứ vài xe lại có một người đang cúi xuống màn hình.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Cầm máy đọc tin nhắn, 50 km/h | Thước chạy theo xe: 14, 28, 42 mét. Xe trước đã phanh, đâm đuôi | **42 mét không ai lái.** Ngẩng lên mới đạp phanh thì đã hết đường. |
| ✗ 2 · SAI LUẬT | Kẹt xe, vừa nhích 5 km/h vừa trả lời tin nhắn | Xe trước dừng, xe chính nhích tiếp, chạm đuôi | **Xe còn lăn bánh là còn đang lái.** Kẹt xe thì càng phải nhìn đèn phanh xe trước. |
| ✓ 3 · ĐÚNG LUẬT | Có cuộc gọi, tấp vào chỗ được dừng, rồi mới nghe | Xe sau đi qua bình thường | **Dừng hẳn rồi nghe.** Chỉ đường thì cài xong trước khi lăn bánh. |

**THẦY DẶN** (Điều 9, khoản 6)
- Theo luật, xe đang chạy thì không cầm tay và dùng điện thoại.
- Cài chỉ đường, bật nhạc xong mới lăn bánh.
- Có việc gấp thì tấp vào chỗ được phép dừng.

**Tua lại:** trường hợp 1, đèn phanh xe trước sáng từ lúc nào.
**Câu ôn bài:** 60 km/h, liếc hai giây thì xe đi bao nhiêu mét? (Đáp án: khoảng 33 mét.)
**Dựng:** nền `v52.py` hoặc `v19.py`, `dam_duoi`, `thuoc`.
**Con số:** 50 km/h là 13,9 mét mỗi giây, 3 giây là 41,7 mét.

---

## Bài 2. MƯA TO: BẬT ĐÈN KHẨN CẤP À?

**"Thầy ơi, mưa to ai cũng bật đèn khẩn cấp, em bật theo đúng không?"**
**Thầy trả lời:** không nên. Đang nháy khẩn cấp thì xe sau không biết em sắp sang bên nào.

**Ngoài đời:** mưa lớn trên cao tốc, cả hàng xe nháy hai bên cùng lúc.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Bật khẩn cấp chạy, rồi chuyển làn | Xe sau thấy hai đèn cùng nháy, không biết xe chính sang trái, phanh gấp | **Hai đèn cùng nháy thì mất xi nhan.** Xe sau tưởng bạn đang hỏng xe, không ngờ bạn sang làn. |
| ✗ 2 · SAI LUẬT | Tắt khẩn cấp nhưng quên bật đèn, vẫn chạy nhanh | Xe màu xám lẫn vào màn mưa, xe sau tới gần mới thấy | **Bạn thấy đường, người khác không thấy bạn.** Mưa to thì đèn là để người ta nhìn ra mình. |
| ✓ 3 · ĐÚNG LUẬT | Bật đèn chiếu gần, giảm tốc, giãn khoảng cách, xi nhan khi sang làn | Xe sau thấy rõ, nhường cho sang | **Đèn chiếu gần, chậm lại, cách xa ra.** Đèn khẩn cấp để dành cho lúc xe phải dừng. |

**THẦY DẶN** (Điều 20, Điều 13, Điều 12)
- Theo luật, trời mưa hạn chế tầm nhìn phải bật đèn chiếu sáng.
- Chuyển làn phải báo trước, nên đừng để đèn khẩn cấp che xi nhan.
- Mưa quá to thì tìm chỗ an toàn dừng lại, lúc đó mới bật khẩn cấp.

**Tua lại:** trường hợp 1, đứng ở vị trí xe sau, đoán thử xe trước sắp đi đâu.
**Câu ôn bài:** Đèn khẩn cấp dùng khi nào? Kể hai trường hợp.
**Dựng:** cảnh mưa to có sẵn trong app, nền `v52.py`, `v19.py`; đèn khẩn cấp là `sig='H'`.
**Lưu ý về luật:** luật **không có câu nào cấm** bật đèn khẩn cấp khi đang chạy. Cái sai ở trường hợp 1 là chuyển làn mà không có tín hiệu báo trước. Thẻ và lời đọc phải nói đúng như vậy.

---

## Bài 3. KẸT XE: ĐI LÀN KHẨN CẤP À?

**"Thầy ơi, cao tốc kẹt cứng, làn khẩn cấp trống trơn, sao không đi?"**
**Thầy trả lời:** làn đó để dành cho xe hỏng và xe cứu thương. Đường kẹt nhiều khi vì phía trước đang có tai nạn.

**Ngoài đời:** dịp lễ, Tết, cao tốc ùn dài, từng xe một tách ra chạy vào làn khẩn cấp.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Tách ra, chạy vượt cả hàng xe trên làn khẩn cấp | Phía trước có xe hỏng đang đỗ, phanh gấp, không kịp | **Làn trống nhưng không phải làn chạy.** Xe hỏng dừng ở đó, bạn thấy được thì đã gần. |
| ✗ 2 · SAI LUẬT | Chờ xe cứu thương chạy qua rồi bám theo sau | Xe cứu thương thứ hai hú còi phía sau, bị xe chính chặn | **Bám đuôi xe cứu thương vẫn là sai.** Phía sau có thể còn một xe cứu thương nữa. |
| ✓ 3 · ĐÚNG LUẬT | Ở nguyên trong làn, giữ khoảng cách | Hai xe cứu thương đi thẳng một mạch | **Bạn chờ vài phút, người bị nạn được cứu.** Hiện trường dọn sớm thì đường thông sớm. |

**THẦY DẶN** (Điều 25)
- Theo luật, không được chạy xe ở làn dừng khẩn cấp và lề đường.
- Chỉ vào khi xe hỏng, hoặc có chuyện bất khả kháng, và bật đèn khẩn cấp.
- Kẹt xe thì giữ làn, đừng lạng qua lạng lại.

**Tua lại:** trường hợp 2, nhìn phía sau xe chính lúc vừa bám theo xe cứu thương.
**Câu ôn bài:** Làn khẩn cấp dành cho những xe nào?
**Dựng:** nền `v45b.py`, hàng xe kẹt bằng `hang()` trong `v32b.py`. Nên đăng trước Tết.

---

## Bài 4. NGÃ TƯ KHÔNG ĐÈN: AI ĐI TRƯỚC?

**"Thầy ơi, ngã tư không đèn, không biển, em đi thẳng thì em đi trước chứ?"**
**Thầy trả lời:** không. Nhìn bên phải, có xe thì nhường.

**Ngoài đời:** ngã tư trong khu dân cư, xe nào cũng tưởng mình được đi trước, ai liều hơn thì đi.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Giữ 40 km/h, đi thẳng qua | Ô tô từ bên phải tới, hai xe đụng góc | **Đi thẳng không có nghĩa là đi trước.** Không đèn, không biển thì xét bên phải. |
| ✗ 2 · SAI LUẬT | Nháy đèn pha xin đường rồi đi luôn | Xe bên phải cũng nháy, cả hai cùng đi, phanh sát nhau | **Nháy đèn không đổi được quyền đi trước.** Người ta có khi hiểu là bạn đang nhường. |
| ✓ 3 · ĐÚNG LUẬT | Giảm tốc, nhìn phải, nhường, rồi mới qua | Xe bên trái cũng nhường xe chính, ai cũng qua êm | **Nhường bên phải, rồi tới lượt mình.** Xe bên trái lại phải nhường bạn. |

**THẦY DẶN** (Điều 22)
- Theo luật, nơi giao nhau không có vòng xuyến thì nhường xe từ bên phải.
- Có biển đường ưu tiên, hoặc từ đường nhánh ra, thì nhường xe đường chính.
- Vào vòng xuyến thì ngược lại, nhường xe từ bên trái.

**Tua lại:** trường hợp 2, hai xe nháy đèn cùng lúc, mỗi người hiểu một kiểu.
**Câu ôn bài:** Ba xe tới cùng lúc ở ba hướng, xe nào đi trước?
**Dựng:** ngã tư 2 đường, bỏ đèn; nháy pha bằng `fx('flash')`. Hợp tệp học viên sắp thi.

---

## Bài 5. RẼ PHẢI: SÓT XE MÁY Ở ĐÂU?

**"Thầy ơi, em xi nhan phải rồi mà xe máy vẫn chui lên bên hông?"**
**Thầy trả lời:** vì em chừa khe. Có khe là có xe máy.

**Ngoài đời:** ô tô rẽ phải, xe máy đang đi thẳng sát lề, hai xe chạm nhau ở góc cua. Ai lái trong phố cũng từng gặp.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Đang ở làn trong, tới ngã tư mới tạt sang phải | Cắt đầu xe máy đi thẳng, xe máy phanh gấp, ngã | **Rẽ từ làn trong là cắt đầu xe khác.** Xe máy đi thẳng không đoán được bạn sắp rẽ. |
| ✗ 2 · SAI LUẬT | Có xi nhan, nhưng hở lề 1,5 mét, chỉ nhìn phía trước | Xe máy chui vào khe, bị ép vào lề lúc đánh lái | **Khe 1,5 mét là đủ cho một xe máy.** Lúc bánh trước bẻ, hông xe ép dần vào lề. |
| ✓ 3 · ĐÚNG LUẬT | Xi nhan sớm, nép dần sát lề, nhìn gương phải, ngoái đầu, nhường người đi bộ, rồi rẽ | Xe máy vượt bên trái, không ai bị ép | **Nép sát lề thì không còn khe để chui.** Gương cho thấy một phần, ngoái đầu thấy nốt phần còn lại. |

**THẦY DẶN** (Điều 15)
- Theo luật, chuyển dần sang làn gần hướng rẽ rồi mới rẽ.
- Xi nhan liên tục từ trước tới lúc rẽ xong.
- Rẽ xong gặp vạch đi bộ, có người thì dừng nhường.

**Tua lại:** trường hợp 2, nhìn khe hở bên phải xe trước lúc rẽ hai giây.
**Câu ôn bài:** Trước khi rẽ phải, em nhìn những chỗ nào, theo thứ tự nào?
**Dựng:** nền `v47c.py` (góc bo, đường rẽ không cán lề), gương phải bằng `nhin_sau(..., 're_phai')`.

---

## Bài 6. CHUYỂN LÀN: HAI LÀN MỘT LÚC?

**"Thầy ơi, sắp tới chỗ rẽ rồi, em sang luôn hai làn được không?"**
**Thầy trả lời:** mỗi lần chỉ được sang một làn. Muốn sang hai làn thì làm hai lần.

**Ngoài đời:** xe đang ở làn trái, thấy lối rẽ là cắt chéo hết mặt đường.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Cắt chéo từ làn trái sang làn phải | Xe làn giữa phanh gấp, xe làn phải bấm còi, lách ra lề | **Một cú tạt, hai làn xe phải phanh.** Không ai ở làn phải ngờ có xe từ làn trái sang. |
| ✗ 2 · SAI LUẬT | Xi nhan, nhìn gương một lần, rồi sang liền hai làn | Làn giữa trống, nhưng làn phải có xe nằm trong điểm mù, quệt hông | **Nhìn một lần chỉ đủ cho một làn.** Sang tới làn giữa thì điểm mù đã là chỗ khác. |
| ✓ 3 · ĐÚNG LUẬT | Sang làn giữa, chạy thẳng cho ổn định, nhìn gương lại, xi nhan, rồi sang tiếp | Xe sau thấy từng bước, giãn ra nhường | **Từng làn một, mỗi làn nhìn lại từ đầu.** Không kịp thì đi thẳng, quay lại sau. |

**THẦY DẶN** (Điều 13, khoản 2)
- Theo luật, mỗi lần chuyển làn chỉ được sang một làn liền kề.
- Phải báo trước, đủ khoảng cách trước, sau và hai bên.
- Lỡ chỗ rẽ thì đi tiếp, đừng tạt.

**Tua lại:** trường hợp 2, xe ở làn phải biến mất khỏi gương đúng lúc nào.
**Câu ôn bài:** Từ làn trái cùng sang làn phải cùng của đường 3 làn, em làm mấy bước?
**Dựng:** đường 3 làn mỗi chiều, thước khoảng cách theo `va38.py`. Khác video 18 và 33 của kênh Chính: hai bài đó nói về lối ra cao tốc, bài này nói cách chuyển nhiều làn trong phố.

---

## Bài 7. BAN ĐÊM: KHI NÀO BẬT PHA?

**"Thầy ơi, xe ngược chiều pha vào mặt, em pha lại cho họ biết được không?"**
**Thầy trả lời:** đừng. Lúc đó có tới hai người lái không nhìn thấy đường.

**Ngoài đời:** tối ra đường, phố sáng trưng mà vẫn đầy xe để pha.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Để pha trong phố có đèn đường | Xe máy ngược chiều chói mắt, lệch sang phía người đi bộ | **Phố đã sáng, pha chỉ làm người khác mù.** Bị chói rồi, mắt cần vài giây mới nhìn lại được. |
| ✗ 2 · SAI LUẬT | Bị xe ngược chiều pha, bật pha trả lại | Hai xe cùng chói, cùng lấn tim đường, suýt đối đầu | **Trả đũa bằng đèn là hai xe cùng mù.** Hai xe cùng chạy 60 km/h thì mỗi giây gần nhau thêm 33 mét. |
| ✓ 3 · ĐÚNG LUẬT | Đoạn tối, vắng thì bật pha; thấy xe ngược chiều thì hạ từ xa | Hai xe tránh nhau êm | **Vắng và tối thì pha, có người thì hạ.** Bị chói thì giảm tốc, nhìn theo mép đường bên phải. |

**THẦY DẶN** (Điều 20)
- Theo luật, đường khu đông dân cư có đèn chiếu sáng thì dùng đèn chiếu gần.
- Gặp xe ngược chiều, người đi bộ qua đường: hạ đèn.
- Rẽ ở nơi giao nhau cũng phải hạ đèn.

**Tua lại:** trường hợp 1, người đi bộ chỉ hiện ra sau khi xe máy đã bị chói.
**Câu ôn bài:** Phải bật đèn từ mấy giờ tới mấy giờ? (Đáp án: 18 giờ tới 6 giờ sáng hôm sau.)
**Dựng:** cảnh đêm và hiệu ứng "Bật đèn pha liên tục" (`flash`, `mode='on'`) có sẵn.

---

## Bài 8. CHỞ CON NHỎ: NGỒI GHẾ NÀO?

**"Thầy ơi, con em ngồi ghế trước, có mẹ bế, vậy được chưa?"**
**Thầy trả lời:** chưa. Con dưới 10 tuổi và thấp hơn 1,35 mét thì ngồi ghế sau, có thiết bị an toàn cho trẻ.

**Ngoài đời:** bé đứng giữa hai ghế trước, hoặc ngồi lòng mẹ ở ghế phụ. Quy định mới áp dụng từ 1/7/2026, nhiều nhà vẫn chưa biết.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Mẹ bế bé ngồi ghế trước | Xe trước dừng gấp, xe chính phanh, bé chúi về phía táp-lô | **Tay mẹ không giữ nổi con khi phanh gấp.** Túi khí ghế trước cũng không làm cho trẻ nhỏ. |
| ✗ 2 · SAI LUẬT | Cho bé ngồi ghế sau, nhưng không có ghế trẻ em, bé đứng nhìn ra trước | Phanh gấp, bé lao vào khe giữa hai ghế | **Ngồi sau mới đúng một nửa.** Không có gì giữ bé lại khi xe dừng đột ngột. |
| ✓ 3 · ĐÚNG LUẬT | Bé ngồi ghế trẻ em ở hàng sau, cài dây | Cũng cú phanh đó, bé vẫn ngồi yên | **Đúng ghế, đúng dây, đúng hàng sau.** Cả nhà cài dây rồi hãy lăn bánh. |

**THẦY DẶN** (Điều 10, khoản 2 và 3)
- Theo luật, trẻ dưới 10 tuổi và cao dưới 1,35 mét không ngồi cùng hàng ghế với người lái.
- Người lái phải dùng thiết bị an toàn phù hợp cho trẻ.
- Xe chỉ có một hàng ghế, xe kinh doanh chở khách có quy định riêng.

**Tua lại:** so trường hợp 2 với trường hợp 3, cùng một cú phanh.
**Câu ôn bài:** Con bạn mấy tuổi, cao bao nhiêu, đang ngồi ghế nào?
**Dựng:** nền đường phố có sẵn. **Phải vẽ thêm** khung nhìn trong xe từ trên xuống (hai hàng ghế, bé, ghế trẻ em). Không vẽ cảnh bé bị thương.
**Lưu ý về luật:** khoản 3 Điều 10 được sửa bởi Luật 118/2025/QH15, hiệu lực 1/7/2026. Đừng dùng lại các bài báo cũ ghi 1/1/2026.

---

## Bài 9. ĐƯỜNG NGẬP: QUA HAY QUAY LẠI?

**"Thầy ơi, xe trước qua được thì em qua được chứ?"**
**Thầy trả lời:** xe trước gầm cao, xe em gầm thấp. Nhìn mực nước so với bánh xe rồi hãy quyết định.

**Ngoài đời:** mưa một tiếng là phố thành sông, xe chết máy nằm giữa đường.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Lao vào 40 km/h cho nhanh | Nước dội ngược lên đầu xe, sóng xô ngã xe máy bên cạnh, xe chết máy | **Chạy nhanh là tự đẩy nước vào máy.** Sóng của bạn còn xô ngã người đi xe máy. |
| ✗ 2 · VẪN SAI | Bám theo xe bán tải gầm cao, chết máy, đề lại | Xe tắt hẳn, nằm giữa dòng | **Chết máy mà đề lại là hỏng nặng thêm.** Nước đã vào máy, đề nữa có thể cong tay biên. |
| ✓ 3 · ĐÚNG CÁCH | Dừng trước mép nước, xem xe khác đi qua, thấy ngập nửa bánh thì quay lại đường khác | Tới nơi muộn vài phút, xe vẫn chạy | **Ngập tới nửa bánh thì quay lại.** Nông hơn thì đi chậm, ga đều, cách xa xe trước. |

**THẦY DẶN** (Điều 12)
- Theo luật, tốc độ phải hợp với đường và thời tiết.
- Mưa, đường trơn, hầm chui: quan sát, giảm tốc hoặc dừng lại.
- Lỡ chết máy trong nước thì đừng đề lại, gọi cứu hộ.

**Tua lại:** trường hợp 2, so gầm xe bán tải với gầm xe chính.
**Câu ôn bài:** Chỗ bạn ở, cứ mưa to là ngập đường nào?
**Dựng:** cảnh mưa to có sẵn. App **chưa có vùng nước ngập** trên mặt đường và sóng nước theo xe, phải vẽ thêm cho cả hai kênh.
**Lưu ý:** mốc "nửa bánh xe" là lời khuyên của các trang kỹ thuật ô tô, không phải số trong luật. Mỗi xe một mức, nên xem sách hướng dẫn của xe. Nhãn trường hợp 2 ghi VẪN SAI, trường hợp 3 ghi ĐÚNG CÁCH vì luật không nói chuyện đề máy hay nửa bánh.

---

## Bài 10. ĐẠP NHẦM CHÂN GA: TRÁNH SAO?

**"Thầy ơi, sao có người đang đỗ xe lại đạp ga lao đi?"**
**Thầy trả lời:** vì gót chân rời chỗ. Hoảng lên lại đạp mạnh hơn, mà tưởng đang đạp phanh.

**Ngoài đời:** xe đang vào chỗ đỗ bỗng chồm lên, lao vào cửa hàng. Báo đã đưa tin nhiều vụ như vậy.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI CÁCH | Vào chỗ đỗ, xoay người nhìn sau, gót chân nhấc lên, bàn chân lệch sang ga | Xe chồm lên, húc bồn hoa trước cửa hàng | **Gót chân rời sàn là mất phương hướng.** Càng hoảng càng đạp mạnh, mà đang đạp ga. |
| ✗ 2 · SAI CÁCH | Lái số tự động bằng hai chân: trái phanh, phải ga | Giật mình, đạp cả hai chân, xe vẫn vọt tới | **Hai chân hai bàn đạp, hoảng là đạp cả hai.** Xe số tự động chỉ dùng chân phải. |
| ✓ 3 · ĐÚNG CÁCH | Gót chân đặt thẳng bàn phanh, chỉ xoay mũi chân sang ga; nhả ga là về phanh ngay | Vào chỗ đỗ êm, về P, kéo phanh tay | **Gót ở phanh, mũi xoay sang ga.** Không đạp ga thì chân phải chờ sẵn trên phanh. |

**THẦY DẶN** (bài kỹ năng)
- Gót chân đặt thẳng bàn phanh, không nhấc khỏi sàn.
- Vào chỗ đỗ bằng xe số tự động: rà phanh cho xe tự bò, không cần ga.
- Dừng lâu thì về P, kéo phanh tay, rồi mới quay người.

**Tua lại:** trường hợp 1, khung bàn đạp: gót chân nhấc lên trước khi xe chồm một giây.
**Câu ôn bài:** Lúc này gót chân phải của bạn đang đặt ở đâu?
**Dựng:** nền `v11.py`, `v44.py`. **Phải vẽ thêm** khung nhìn bàn chân và hai bàn đạp. Trước cửa hàng không có người.
**Lưu ý:** luật không quy định cách đặt chân, nên bài này ghi SAI CÁCH, ĐÚNG CÁCH, không ghi SAI LUẬT và không gắn số điều.

---

## Nguồn

- Chữ luật: Luật Trật tự, an toàn giao thông đường bộ, bản hợp nhất 55/VBHN-VPQH (có Luật 118/2025/QH15, hiệu lực 1/7/2026): <https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/55-vbhn-vpqh.pdf>. Đã đọc chữ gốc các điều 9, 10, 12, 13, 15, 20, 22, 25.
- Trẻ em trên ô tô: <https://luatvietnam.vn/giao-thong/gia-dinh-su-dung-o-to-co-tre-nho-can-lam-ngay-viec-nay-truoc-khi-bi-xu-phat-tu-01-7-2026-863-109366-article.html>
- Đèn khẩn cấp khi mưa: <https://vtcnews.vn/lai-xe-duoi-troi-mua-co-nen-bat-den-khan-cap-ar909430.html>
- Đường ngập, không đề lại máy: <https://nguoiquansat.vn/nhung-luu-y-khi-lai-xe-qua-vung-ngap-nuoc-239857.html>, <https://xe.chotot.com/kinh-nghiem/?p=4828>
- Đạp nhầm chân ga: <https://vnexpress.net/nham-chan-ga-noi-so-co-the-khac-phuc-3828110.html>, <https://baohatinh.vn/nguyen-nhan-dap-nham-chan-ga-va-cach-khac-phuc-post196459.html>
