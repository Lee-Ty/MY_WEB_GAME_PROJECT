# Kịch bản video 53 – 62, kênh Chính (Lái Cứng)

Viết ngày 27/12/2026. Đã dựng: **bài 53** (`video53_den_do_con_3_giay.json`), **bài 54** (`video54_xi_nhan_roi_re_luon.json`), **bài 56** (`video56_lo_vao_cao_toc_2.json`), **bài 57** (`video57_lach_qua_o_to_quay_dau.json`), **bài 58** (`video58_tan_truong_di_hang_ba.json`), **bài 59** (`video59_cong_truong_do_hang_hai.json`), **bài 61** (`video61_hai_lon_bia_chay_cham.json`), **bài 62** (`video62_va_quet_nhe.json`), **bài 55** (`video55_o_ga_truoc_mat.json`), **bài 60** (`video60_xe_do_kin_le.json`). Đã dựng đủ 10 bài. 6 bài xe máy, 4 bài ô tô. Mỗi bài nhắm 38 – 45 giây.

## Vì sao chọn 10 chuyện này

Cục CSGT thống kê năm 2026 (tới 4/12): không chú ý quan sát gây 38,2% số vụ được phân tích, đi sai chiều, phần đường, làn đường 13,9%, chuyển hướng sai 12,3%, vượt sai 5,6%, không giữ khoảng cách 4,5%. Xe máy có mặt trong 84,3% số vụ. Mười bài dưới đây bám các nhóm lỗi đó, và không trùng 52 bài đã có.

| Bài | Tựa đề | Xe chính | Nhóm | Dựng |
|---|---|---|---|---|
| 53 | ĐÈN ĐỎ CÒN 3 GIÂY: ĐI LUÔN? | Xe máy | A | **Đã dựng** |
| 54 | XI NHAN RỒI: RẼ LUÔN À? | Xe máy | B | **Đã dựng** |
| 55 | Ổ GÀ TRƯỚC MẶT: LÁCH SAO? | Xe máy | B | **Đã dựng** |
| 56 | LỠ VÀO CAO TỐC: QUAY ĐẦU? | Xe máy | C | **Đã dựng** |
| 57 | Ô TÔ QUAY ĐẦU: LÁCH QUA À? | Xe máy | B | **Đã dựng** |
| 58 | TAN TRƯỜNG: ĐI HÀNG BA À? | Xe máy điện | B | **Đã dựng** |
| 59 | CỔNG TRƯỜNG: ĐỖ HÀNG HAI? | Ô tô | B | **Đã dựng** |
| 60 | XE ĐỖ KÍN LỀ: CHẠY BAO NHIÊU? | Ô tô | B | **Đã dựng** |
| 61 | HAI LON BIA: CHẠY CHẬM NHÉ? | Ô tô | B | **Đã dựng** |
| 62 | VA QUẸT NHẸ: XUỐNG XE LÀM GÌ? | Ô tô | B | **Đã dựng** |

---

## Bài 53. ĐÈN ĐỎ CÒN 3 GIÂY: ĐI LUÔN?

**Ngoài đời:** đồng hồ đếm 3, 2, 1 là cả hàng xe đã rồ ga, có người vọt đi trước. Ngã tư nào cũng thấy.

**Bối cảnh:** ngã tư đèn đếm lùi, xe máy kín vạch dừng. Khung phóng to từ giây 1 vào đồng hồ đỏ số 3.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Đồng hồ còn 3 thì vọt đi | Đèn đường ngang mới chuyển vàng, một ô tô chạy vét, phanh gấp, dừng sát bánh xe chính | **Ba giây cuối là lúc xe bên kia chạy vét.** Đèn mình còn đỏ thì đường ngang thường mới vàng. Hai bên cùng vội, gặp nhau giữa ngã tư. |
| ✗ 2 · SAI LUẬT | Không đi, nhưng nhích dần, đứng đè lên vạch đi bộ | Mẹ dắt con sang đường phải bước vòng ra trước dòng xe | **Nhích lên một chút cũng sai.** Đứng quá vạch dừng là chiếm chỗ người đi bộ. Họ phải bước ra giữa dòng xe. |
| ✓ 3 · ĐÚNG LUẬT | Dừng sau vạch, đèn xanh, nhìn trái, phải một nhịp | Một xe máy vượt đèn đỏ lướt qua trước mặt, xe chính đi sau đó | **Xanh rồi, nhìn thêm một nhịp.** Một giây nhìn hai bên tránh được người vượt đèn. |

**LUẬT NÓI GÌ?** (Điều 11)
- Theo luật, đèn đỏ là cấm đi, còn 1 giây cũng là đỏ.
- Dừng trước vạch dừng, chừa vạch cho người đi bộ.
- Đèn xanh vẫn phải nhường người còn ở lòng đường.

**Tua lại:** trường hợp 1, nhìn đèn của đường ngang lúc xe chính vọt đi: vẫn đang vàng.
**Câu mời bình luận:** Đèn còn 3 giây, xe sau bấm còi giục, bạn đi hay đứng?
**Dựng:** nền `v47c.py`.

---

## Bài 54. XI NHAN RỒI: RẼ LUÔN À?

**Ngoài đời:** xe máy đang đi sát lề phải, thấy hẻm nhà mình bên trái, bật xi nhan rồi cắt ngang cả đường.

**Bối cảnh:** đường hai chiều, tim đường vạch vàng đứt, hẻm bên trái. Phía sau có ô tô và xe máy chạy đều 40 km/h.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Bật xi nhan và bẻ lái cùng một lúc, từ sát lề phải | Ô tô phía sau phanh gấp, vẫn chạm đuôi xe | **Vừa báo vừa rẽ là chưa báo.** Ở 40 km/h, ô tô phía sau đi hơn 11 mét mỗi giây. |
| ✗ 2 · SAI LUẬT | Bật xi nhan sớm 3 giây, nhưng không nhìn gương | Một xe máy đang vượt bên trái, hai xe quệt nhau | **Xi nhan không mở đường cho bạn.** Đèn chỉ báo ý định. Xe đang vượt bên trái không kịp tránh. |
| ✓ 3 · ĐÚNG LUẬT | Xi nhan sớm, nhìn gương trái, ngoái đầu, sang dần sát tim đường, chờ xe ngược chiều, rồi rẽ | Xe sau đi qua bên phải, không ai phải phanh | **Báo, nhìn, sang dần, rồi mới rẽ.** Đủ bốn bước chỉ mất vài giây. |

**LUẬT NÓI GÌ?** (Điều 15)
- Theo luật, phải quan sát và báo rẽ trước khi chuyển hướng.
- Giảm tốc, chuyển dần sang làn gần hướng rẽ.
- Nhường người đi bộ, xe thô sơ, xe ngược chiều.

**Tua lại:** trường hợp 2, nhìn phía sau bên trái lúc xi nhan đang nháy: xe kia đã ở đó rồi.
**Câu mời bình luận:** Bạn hay nhìn gương trước hay bật xi nhan trước?
**Dựng:** nền `v20.py`, `v51b.py`; trường hợp 3 có gương xe máy bằng `nhin_sau`.

---

## Bài 55. Ổ GÀ TRƯỚC MẶT: LÁCH SAO?

**Ngoài đời:** thấy ổ gà, nắp cống, vũng nước là giật tay lái tránh, quên mất bên trái đang có ô tô.

**Bối cảnh:** đường 2 làn mỗi chiều. Ổ gà to nằm giữa làn xe máy, quanh miệng có đá dăm rơi vãi.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Tới sát mới thấy, giật tay lái sang trái | Ô tô làn bên quệt vào tay lái | **Né ổ gà, đâm vào ô tô.** Đang lách gấp thì không ai kịp nhìn gương. |
| ✗ 2 · SAI LUẬT | Vẫn chạy nhanh, bóp phanh trước ngay trên đá dăm | Bánh trước trượt, xe ngã, xe sau phải tránh | **Phanh trước trên đá dăm là ngã.** Bánh trước vừa lái vừa phanh, gặp đá là mất bám. |
| ✓ 3 · ĐÚNG LUẬT | Nhìn xa, nhả ga sớm, nhìn gương, xi nhan rồi lách nhẹ | Qua êm, ô tô bên trái không phải tránh | **Nhìn xa thì có thời gian chọn.** Bên trái có xe thì đi thật chậm, giữ thẳng tay lái mà lăn qua. |

**LUẬT NÓI GÌ?** (Điều 12, Điều 13)
- Theo luật, có chướng ngại vật thì phải quan sát, giảm tốc.
- Đường có đất đá rơi vãi cũng phải giảm tốc.
- Sang làn khác phải báo trước và đủ khoảng cách.

**Tua lại:** trường hợp 1, trước lúc giật lái một giây, ô tô đã ở ngang hông.
**Câu mời bình luận:** Đoạn đường bạn hay đi có ổ gà nào ai cũng né không?
**Dựng:** nền `v20.py`, ngã xe như `v49b.py`. App chưa có hình ổ gà và đá dăm trên mặt đường, phải vẽ thêm cho cả hai kênh.

---

## Bài 56. LỠ VÀO CAO TỐC: QUAY ĐẦU?

**Ngoài đời:** xe máy đi theo bản đồ trên điện thoại, bản đồ đang để chế độ ô tô nên chỉ thẳng lên cao tốc. Báo Đại biểu Nhân dân đưa tin riêng Đại lộ Thăng Long có 135 xe máy bị phạt nguội trong ba tuần đầu tháng 12/2026.

**Bối cảnh:** chỗ tách nhánh: bên trái lên cao tốc, bên phải là đường gom. Có biển báo đường cao tốc và biển cấm xe máy ở đầu nhánh.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Nghe bản đồ, đi luôn vào nhánh | Xe tải 80 km/h lướt sát bên, xe chính 45 km/h chao tay lái | **Bản đồ không chịu trách nhiệm thay bạn.** Xe tải nhanh gần gấp đôi, tới sau lưng rất nhanh. |
| ✗ 2 · SAI LUẬT | Biết mình nhầm, quay đầu chạy ngược ra | Ô tô vừa vào nhánh phải phanh gấp, dừng sát trước mặt | **Sửa sai kiểu này nguy hiểm hơn.** Hai xe lao vào nhau, tốc độ cộng lại. |
| ✓ 3 · ĐÚNG LUẬT | Thấy biển từ xa, giảm tốc, đi sang đường gom | Đi tiếp bình thường, xe tải lên cao tốc bên kia | **Tin biển trước, tin bản đồ sau.** Mở bản đồ thì chọn chế độ xe máy trước khi đi. |

**LUẬT NÓI GÌ?** (Điều 25, Điều 15)
- Theo luật, xe máy không được đi trên đường cao tốc.
- Không được quay đầu xe trên đường cao tốc.
- Biển ở đầu nhánh là chỗ quyết định cuối cùng.

**Tua lại:** trường hợp 1, biển cấm xe máy hiện ra ngay trước chỗ rẽ, xe chính không nhìn.
**Câu mời bình luận:** Bạn đã bao giờ bị bản đồ chỉ nhầm đường chưa?
**Dựng:** nền `v13.py`, `v36.py`.
**Lưu ý:** tôi chưa tìm thấy hướng dẫn chính thức cho người đã lỡ vào hẳn cao tốc, nên kịch bản chỉ dạy cách tránh ngay từ đầu nhánh. Caption không dùng tên đường làm hashtag.

---

## Bài 57. Ô TÔ QUAY ĐẦU: LÁCH QUA À?

**Ngoài đời:** ô tô đang quay đầu giữa phố, xe máy vẫn nối nhau lách trước mũi, luồn sau đuôi, không ai chịu dừng.

**Bối cảnh:** phố hai chiều, vạch đứt, ô tô bật xi nhan trái, quay đầu không hết trong một lần nên phải lùi một nhịp.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Lách qua trước mũi ô tô | Ô tô đang nhích tới, chạm bánh sau xe máy | **Trước mũi xe là chỗ xe sắp tới.** Ô tô đang bẻ hết lái, mũi xe quét ngang rất rộng. |
| ✗ 2 · SAI LUẬT | Vòng qua đuôi vì thấy trống | Ô tô hết đường phải lùi, đuôi xe chạm xe máy | **Đuôi xe trống chưa phải là an toàn.** Quay không hết thì ô tô sẽ lùi. Sát đuôi xe là điểm mù. |
| ✓ 3 · ĐÚNG LUẬT | Giảm tốc, dừng cách khoảng 5 mét | Ô tô lùi, quay xong, giơ tay cảm ơn, xe chính đi | **Chờ vài giây là đường trống.** Dừng xa một chút, tài xế mới nhìn thấy bạn. |

**LUẬT NÓI GÌ?** (Điều 12, Điều 15)
- Theo luật, xe trước báo xin đường thì xe sau phải giảm tốc.
- Người quay đầu cũng phải nhường, chỉ quay khi không gây nguy hiểm.
- Hai bên cùng chờ một nhịp thì không ai bị đụng.

**Tua lại:** trường hợp 2, nhìn đèn lùi của ô tô: nó sáng trước khi xe máy chui vào.
**Câu mời bình luận:** Gặp ô tô đang quay đầu, bạn lách trước, lách sau hay dừng?
**Dựng:** nền `v12.py`; lùi bằng `pts`, bánh trước thẳng khi lùi.

---

## Bài 58. TAN TRƯỜNG: ĐI HÀNG BA À?

**Ngoài đời:** giờ tan học, học sinh đi xe điện dàn hàng ba, hàng tư, vừa chạy vừa nói chuyện, chiếm gần hết đường.

**Bối cảnh:** đường trước cổng trường, một làn mỗi chiều. Xe chính là xe máy điện của học sinh, đi cùng hai bạn.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Ba xe dàn ngang, quay sang nói chuyện | Ô tô phía sau bấm còi, một bạn giật mình, hai tay lái chạm nhau, ngã nhẹ | **Tay lái chạm nhau là ngã cả nhóm.** Đi sát nhau thì không còn chỗ để tránh. |
| ✗ 2 · SAI LUẬT | Còn hai xe đi ngang, xe ngoài cùng lấn sát tim đường | Xe tải ngược chiều lướt sát, phải đánh lái tránh | **Hàng hai vẫn là dàn hàng ngang.** Bạn đi ngoài cùng là người gặp nguy hiểm nhất. |
| ✓ 3 · ĐÚNG LUẬT | Đi hàng một, sát bên phải, cách nhau hai thân xe | Ô tô vượt qua thoải mái | **Hàng một, chuyện để tới nơi hãy nói.** Người đi trước phanh, người sau còn chỗ dừng. |

**LUẬT NÓI GÌ?** (Điều 33, Điều 31, Điều 59)
- Theo luật, xe máy không được dàn hàng ngang.
- Xe đạp, xe đạp điện chỉ được đi hàng một.
- Đủ 16 tuổi mới được lái xe gắn máy, kể cả xe máy điện loại nhỏ.

**Tua lại:** trường hợp 2, nhìn khoảng trống giữa xe tải và bạn đi ngoài cùng.
**Câu mời bình luận:** Con bạn đi học về hàng mấy? Gửi cho cháu xem thử.
**Dựng:** nền `v31b.py`. Ngã nhẹ, không để ô tô chạm học sinh.

---

## Bài 59. CỔNG TRƯỜNG: ĐỖ HÀNG HAI?

**Ngoài đời:** 17 giờ, cổng trường kín ô tô đón con. Xe này đỗ song song xe kia, cả con đường tắc theo.

**Bối cảnh:** đường 2 làn mỗi chiều, lề phải đã kín xe đỗ. Cổng trường có lối cho xe ra vào. Học sinh đang ra.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Dừng song song với xe đang đỗ, bật khẩn cấp | Mất một làn, xe sau dồn lại, xe máy tràn sang bên kia | **Đèn khẩn cấp không cho phép đỗ hàng hai.** Một xe dừng hai phút, cả đường tắc theo. |
| ✗ 2 · SAI LUẬT | Tấp ngay trước cổng cho con lên | Chắn lối xe ra vào, một em bước ra từ trước mũi xe, xe máy phanh gấp | **Trước cổng là chỗ dễ khuất nhất.** Xe bạn che mất các em nhỏ đang sang đường. |
| ✓ 3 · ĐÚNG LUẬT | Đỗ xa cổng, sát lề, đi bộ tới đón, cho con lên xe phía vỉa hè | Đường trước cổng thông | **Đi bộ thêm một đoạn, cả đường được thông.** Con lên xe từ phía vỉa hè là an toàn nhất. |

**LUẬT NÓI GÌ?** (Điều 18, khoản 4 và 6)
- Theo luật, không dừng song song với xe đang dừng, đỗ.
- Không dừng trước cổng có lối xe ra vào, và 5 mét hai bên.
- Dừng sát lề phải, bánh xe cách lề không quá 0,25 mét.

**Tua lại:** trường hợp 2, em nhỏ bị xe chính che kín cho tới lúc bước ra.
**Câu mời bình luận:** Trường con bạn giờ tan học có tắc không?
**Dựng:** nền `v44.py`, `v15.py`.

---

## Bài 60. XE ĐỖ KÍN LỀ: CHẠY BAO NHIÊU?

**Ngoài đời:** đường trong khu dân cư, xe đỗ kín hai bên, một đứa trẻ chạy ra nhặt bóng. Lái xe lâu năm ai cũng từng thót tim một lần.

**Bối cảnh:** đường khu dân cư. Quả bóng lăn ra khi xe chính còn cách 15 mét, đứa trẻ chạy theo.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Chạy 50 km/h vì đường vắng | Cần khoảng 28 mét mới dừng. Dừng hình trước khi chạm | **Cần 28 mét, chỉ còn 15.** Trẻ nhỏ thấp hơn nắp capô, bạn không thấy trước được. |
| ✗ 2 · SAI LUẬT | Giảm còn 40, bấm còi thay vì rà phanh | Cần khoảng 20 mét, vẫn không đủ. Dừng hình | **Còi không rút ngắn quãng phanh.** Trẻ đang đuổi theo bóng, không nghe còi. |
| ✓ 3 · ĐÚNG LUẬT | Chạy 30 km/h, chân đặt sẵn trên phanh | Cần khoảng 13 mét, dừng kịp, còn gần 2 mét | **Thấy bóng là phanh, đừng chờ thấy người.** Chạy theo quả bóng thường là một đứa trẻ. |

**LUẬT NÓI GÌ?** (Điều 12, khoản 3)
- Theo luật, tầm nhìn bị che thì phải giảm tốc.
- Khu đông dân cư, gần trường học cũng phải giảm tốc.
- Biển cho 50 là mức cao nhất, không phải mức nên chạy.

**Tua lại:** trường hợp 1, quả bóng lăn ra trước đứa trẻ khoảng một giây.
**Câu mời bình luận:** Đường trước nhà bạn, xe hay chạy bao nhiêu?
**Dựng:** nền `v44.py`, thước `thuoc_chuan`. Phải vẽ thêm quả bóng. Không để xe chạm đứa trẻ ở bất kỳ trường hợp nào.
**Con số ước tính:** phản xạ 1 giây, phanh 7 m/s², đường khô. 50 km/h: 27,7 m. 40 km/h: 19,9 m. 30 km/h: 13,3 m.

---

## Bài 61. HAI LON BIA: CHẠY CHẬM NHÉ?

**Ngoài đời:** tan tiệc, "uống có hai lon, chạy chậm là được". Tháng Chạp nhà nào cũng có người nói câu này.

**Bối cảnh:** phố buổi tối, trước quán. Xe chính ra về.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Lái về như thường | Xe trước phanh, xe chính phản xạ trễ, đâm đuôi | **Trễ nửa giây, xe đi thêm gần 6 mét.** Đó là ở 40 km/h. Bạn thấy mình tỉnh, nhưng chân phanh tới muộn. |
| ✗ 2 · SAI LUẬT | Ngồi nghỉ 30 phút, rồi chạy 25 km/h đường vắng | Xe trôi dần sang trái, xe máy ngược chiều phải tránh | **Chạy chậm không làm hết cồn.** Cà phê, nước chanh, ngồi nghỉ nửa tiếng cũng vậy. |
| ✓ 3 · ĐÚNG LUẬT | Để xe lại quán, gọi xe về | Ngồi ghế sau, xe đi bình thường | **Để xe lại, mai quay lại lấy.** Chọn người lái trước khi nâng ly thì càng tốt. |

**LUẬT NÓI GÌ?** (Điều 9, khoản 2)
- Theo luật, trong máu hoặc hơi thở có nồng độ cồn là không được lái.
- Luật không có mức "uống ít thì được".
- Đã uống thì gọi xe, hoặc nhờ người không uống lái.

**Tua lại:** trường hợp 1, nhìn đèn phanh xe trước sáng, đếm xem bao lâu xe chính mới phanh.
**Câu mời bình luận:** Nhà bạn ai là người "không uống để còn lái"?
**Dựng:** nền `v24.py` hoặc `v42.py` (xe trôi làn), cảnh tối. Nên đăng trước Tết.
**Con số:** 40 km/h là 11,1 mét mỗi giây, nửa giây là 5,6 mét. Mức trễ nửa giây là ví dụ, không phải số đo.

---

## Bài 62. VA QUẸT NHẸ: XUỐNG XE LÀM GÌ?

**Ngoài đời:** hai xe quẹt nhẹ, hai người đứng giữa đường cãi nhau, phía sau xe dồn cả cây số.

**Bối cảnh:** phố 2 làn mỗi chiều, xe chính và một ô tô chạm nhẹ hông, không ai bị thương.

| Trường hợp | Xe chính làm gì | Chuyện xảy ra | Thẻ |
|---|---|---|---|
| ✗ 1 · SAI LUẬT | Xuống xe đứng cãi giữa làn, không bật đèn, không đặt biển | Xe sau tới nhanh, phanh gấp, đâm vào đuôi | **Vụ sau thường nặng hơn vụ trước.** Người đứng giữa làn không có gì che chắn. |
| ✗ 2 · SAI LUẬT | "Quẹt tí mà", bỏ đi luôn | Xe kia đuổi theo, ép nhau trên đường | **Bỏ đi thì lỗi nhỏ thành lỗi lớn.** Đúng hay sai cũng phải dừng lại. |
| ✓ 3 · ĐÚNG LUẬT | Dừng, bật khẩn cấp, hỏi có ai đau không, đặt biển phía sau, chụp ảnh, đứng vào lề, gọi công an | Xe sau thấy biển từ xa, sang làn đi qua | **Đèn, biển, ảnh, rồi mới nói chuyện.** Người đứng vào lề, đừng đứng giữa hai xe. |

**LUẬT NÓI GÌ?** (Điều 80, khoản 1)
- Theo luật, phải dừng ngay và cảnh báo nguy hiểm.
- Giữ nguyên hiện trường, giúp người bị nạn, báo công an.
- Ở lại tới khi công an đến.

**Tua lại:** trường hợp 1, phía sau hai xe không có gì báo cho người đi tới.
**Câu mời bình luận:** Quẹt nhẹ, bạn gọi công an hay tự thỏa thuận?
**Dựng:** nền `v45b.py` (đi đặt biển), `v22.py` (xuống xe).
**Đang là chuyện thời sự:** ngày 24/12/2026 báo Tuổi Trẻ đưa tin Cục CSGT đề xuất cho hai bên tự thỏa thuận khi va chạm nhẹ, chụp ảnh rồi đưa xe vào lề. Đây **mới là đề xuất**, dự kiến trình Quốc hội tháng 10/2027. Kịch bản viết theo luật đang có hiệu lực. Luật đổi thì phải sửa trường hợp 3.

---

## Nguồn

- Chữ luật: Luật Trật tự, an toàn giao thông đường bộ, bản hợp nhất 55/VBHN-VPQH (có Luật 118/2025/QH15, hiệu lực 1/7/2026): <https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/3/55-vbhn-vpqh.pdf>. Đã đọc chữ gốc các điều 9, 11, 12, 13, 15, 18, 25, 31, 33, 59, 80.
- Số vụ theo nguyên nhân: <https://congluan.vn/nguyen-nhan-nao-gay-tai-nan-giao-thong-nhieu-nhat-trong-nam-2026-post370178.html>
- Xe máy vào cao tốc: <https://daibieunhandan.vn/ha-noi-phat-nguoi-135-truong-hop-xe-may-di-vao-duong-cao-toc-dai-lo-thang-long-10448788.html>
- Đề xuất va chạm nhẹ: <https://tuoitre.vn/de-xuat-tai-nan-nhe-khong-can-bao-cong-an-cho-phep-cac-ben-tu-thoa-thuan-100261224100614702.htm>
