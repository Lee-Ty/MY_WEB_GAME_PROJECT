# Toạ độ, lịch trình và mẹo của app (đã kiểm chứng)

Mục lục: 1 Toạ độ · 2 Lịch trình · 3 Phanh, đâm, lùi, quay đầu · 4 Vật, biển · 5 Camera, khung phóng to · 6 Chuyển cảnh, đi đường dài · 7 Đèn, hiệu ứng · 8 Tiếng máy, tựa đề mở đầu

## 1. Toạ độ
- Đơn vị mét; x sang phải, **y hướng xuống** nên xe đi lên là y giảm. Đi bên phải đường. Góc vật `r` tính bằng độ.
- Làn rộng 3,5 (`LW`). Đường dọc không có dải phân cách: làn trong x = 1,75, làn ngoài 5,25; chiều đi xuống lấy số âm. Có dải phân cách rộng `medW` thì cộng thêm `medW/2`.
- Đường ngang: đi sang phải (đông) có y dương, sang trái có y âm.
- Nửa bề rộng đường `hw` = số làn × 3,5 + 0,4 (+ medW/2).
- Ngã tư hai đường 2 làn: vạch dừng chiều đi lên ở khoảng y = 13,2.
- Sông, cầu (app từ lần 103): `obj('river', x, y, r, w=dài dọc dòng, len=bề rộng sông, bank=3, flow=.6)` và `obj('bridge', x, y, r, w=rộng mặt cầu, len=dài cầu, shadow=2.4)`; cả hai vẽ dưới mặt đường. Đặt cầu dài hơn bề rộng sông vài mét, rộng hơn mặt đường 2–3 m (lề bộ hành, lan can). Mẫu: `cong_cu_top6/v32.py`.
- Hẻm, ngõ nhỏ: vẽ bằng dải `ramp` (rộng 3–4,5 m, `verge='side'`), KHÔNG dùng `road` loại `h`: đường giao nhau tự kẻ vạch đi bộ hai bên và cắt tim đường chính, trông thành ngã ba lớn (người dùng chê ở bài 30). Mẫu: `cong_cu_top6/v30.py`. **Miệng hẻm không có vạch** (người dùng, 27/12/2026, bài 51): app kẻ vạch mép trắng của đường lớn chạy ngang miệng hẻm, nên phủ thêm một `ramp` nhựa w=1, dài bằng bề rộng hẻm, tim ở `hw - .35`, đứng SAU vật hẻm. Mẫu: `cong_cu_top6/va51.py`.
- Lối ra cao tốc: vạch mép phải (liền) của cao tốc không được kéo qua đoạn vát và làn giảm tốc, nếu không xe rẽ ra sẽ đè nét liền (người dùng chê ở bài 33). Xe sang làn giảm tốc trong đoạn vát. Mẫu: `cong_cu_top6/v33.py`.
- Làn xe máy hẹp: `road` của app chia làn đều 3,5 m, nên dùng `lanes=2, lane='solid'` rồi đặt mỗi bên một `ramp` w=2,3 m ở x=±4,75 (`verge='side', vergeSide='right', vergeW=1.75`, bên trái `r=180`) phủ lề lên phần thừa; tim làn xe máy là x=±4,65. `ramp` đứng trước chữ, mũi tên trong danh sách vật. Mẫu: `cong_cu_top6/v31b.py`.
- Chữ ngang cho tài xế đọc (`r=0`, chiều ngược `r=180`): từ dài xếp dọc bằng `\n`, từ trước ở trên (`'XE\nMÁY'`, cỡ 0,74 vừa làn 2,3 m).
- Vật có `tOn` dùng biển tự vẽ: đặt thêm một tấm cùng mã ngoài khung, không hẹn giờ, để app nạp sẵn ảnh.
- Đoạn vát của lối ra: làn khẩn cấp phải nối liền bằng mặt nhựa nở dần tới hộ lan (`ramp` có `w`, `w1`), không thì lộ nền lề màu be (người dùng báo lỗi ở bài 33, 18/12/2026). Mẫu: `cong_cu_top6/va33.py`. Soi thêm ảnh cỡ lớn ngay tại đoạn vát.
- Chỗ quay đầu ở khe mở dải phân cách (`medOpen`): vạch vàng hai bên khe phải là NÉT ĐỨT (người dùng, 19/12/2026, bài 39). App vẫn kẻ liền qua khe, nên phủ `ramp` nhựa (tim đặt đúng tim vạch, không thì sót sợi vàng mảnh ở mép) rồi kẻ lại từng nét. Làm cho MỌI khe trong `medOpen`; bài 51 lại sót lỗi này. Mẫu: `cong_cu_top6/va51.py` (nét dày đúng bằng vạch app; `va39.py` là cách cũ, nét dày hơn).
- **Màu vạch (người dùng chốt, 19/12/2026): TRẮNG phân làn cùng chiều, VÀNG phân hai chiều xe chạy.** Áp cho mọi vạch liền, đứt, đơn, kép; vạch mép đường vẫn trắng. `road` của app tự kẻ đúng. Khi ghép tim đường bằng `ramp` mảnh (w=.02, cao tốc, cầu, đèo, quốc lộ) thì PHẢI thêm `edgeCol='yellow'` (app từ lần 116; mặc định trắng), ví dụ tim liền kép: `ramp(-.17, ..., w=.02, edgeL='solid', edgeR='none', edgeW=.14, edgeCol='yellow')` và một dải nữa ở `.17`. Đường một chiều, hoặc hai chiều có dải phân cách giữa, thì các vạch giữa làn đều trắng. `kiem_tra.py` báo LỖI nếu vạch trắng nằm giữa hai dòng xe ngược chiều.
- Vạch phân làn xe buýt phải màu TRẮNG (người dùng, 19/12/2026, bài 39); app chỉ kẻ vàng, nên phủ `ramp` có `edgeL` trắng lên. Mẫu: `cong_cu_top6/va39b.py`. Chữ trong cảnh đừng gọi là "vạch vàng".
- Chữ trên làn dọc (`roadtext`): đặt `r=-90`, `w` = chiều dài chữ dọc theo làn, để chữ chạy theo làn và không lấn ra ngoài.
- Loại xe ưu tiên có sẵn: `fire` (xe cứu hỏa, đỏ, có đèn và còi riêng), `ambulance`, `police`. Cảnh có đội cứu hỏa thì xe ra vào là `fire`, không dùng `truck` tô đỏ.
- Kích thước thật (dài × rộng): ô tô 4,4×1,9; xe máy 2×0,8; xe tải 7×2,4; xe buýt 9×2,5; cứu thương 5,4. Hình vẽ phóng to hơn thật một chút nên khoảng hở nhìn nhỏ hơn số đo.

## 2. Lịch trình `pts`
- `P(x, y, v, wait, sig, go)`: `v` là km/h trên chặng **đi tới** điểm đó; `sig` 'L' 'R' 'H' (khẩn cấp) có hiệu lực từ điểm đó; `wait` giây đứng lại; `go` giờ tuyệt đối mới được đi tiếp.
- Cảnh có va chạm: đặt `S['crash']['vol']` khoảng .4 – .45 (`tron_am` để .65, cộng tiếng còi hoặc tiếng xe ngã thì chạm trần; đo ở video 54 và bài riêng 4 của Thầy Hiếu, 28/12/2026).
- `end='stop'` đứng lại ở điểm cuối, nhưng xe bắt đầu giảm tốc từ rất xa (khoảng 4 m/s²). Muốn giữ tốc độ rồi phanh gấp thì dùng `end='hide'` với chặng cuối 0 km/h. `wait` và `go` cũng làm xe giảm tốc sớm như vậy.
- `keep=True` giữ khoảng cách với xe trước, nhưng coi cả xe sát bên là "phía trước" nên dễ kẹt. Xe chính và xe ưu tiên để `keep=False`.
- App bo góc và làm mượt đường đi: góc lớn cần thêm điểm trung gian. Khi đổi làn, để 15–20 m ở 80 km/h.

- App đổi tốc độ rất nhanh (khoảng 4 m/s²). Muốn tăng, giảm từ từ như nhả ga thì chia nhỏ nhiều điểm: `doi_toc()` trong `v23.py`. Xe nhả ga đặt `nhaGa=True` để đèn phanh không sáng.

## 3. Phanh, đâm, lùi, quay đầu (hàm có sẵn trong `ky_thuat.py`)
- Phanh gấp: `brakeAt` / `brakeTo` (giây tuyệt đối; `brakeTo=0` là đứng luôn), 9 m/s². `skid='on'` cho vệt bánh.
- `dam_duoi(...)`: xe sau đâm đuôi đúng lúc định trước. `suyt_dam(...)`: dừng sát đuôi. `phanh_roi_lui(...)`: phanh rồi lùi.
- Nguyên lý lùi: điểm kế tiếp nằm phía đuôi xe, **cùng x**. App cho xe lùi thẳng và tự sáng đèn lùi, hiện chữ LÙI. Lệch x thì xe quay đầu chứ không lùi.
- **Bánh trước khi lùi phải thẳng** (người dùng nhắc 16/12/2026, lỗi đã lọt ở bài 18, 21). App hiện tính góc bánh từ hướng cầu trước tới điểm kế tiếp; khi lùi điểm đó nằm phía sau nên góc ra 180°, lúc vẽ bị kẹp còn 43°: bánh trước bẻ lái hết cỡ sang một bên suốt lúc lùi. Đã sửa trong app lần 102 (`patch.py`: góc lệch quá 90° thì cộng 180°). Cảnh có xe lùi: `kiem_tra.py` vẫn đo góc bánh lúc lùi, lệch quá 8° là LỖI; gặp lại thì kiểm tra app đang mở có phải bản từ lần 102 trở đi không.
- Quay đầu: 4–5 điểm thành hình chữ U, tốc độ 14–22 km/h, hai làn cách nhau ít nhất 7 m (xem `r2` trong `v18.py`).
- Hai xe chạm nhau là cả hai đứng yên (`crash.stop`). Mọi va chạm không khai báo là lỗi cảnh.

## 4. Vật và biển
- `obj(k, x, y, r, ...)`: mũi tên `S L R SL SR U`, `tree` (`size`), `lamp` (`arms='two'`), `ramp` (dải đường cong, làm làn phụ, nhánh, lề), `merge` (nút nhập cao tốc), `rail`, `field`, `roundabout`, `crosswalk`, `busstop`, `parking`, `island`, `gantry`, `roadtext`. Các trường: `AREA` trong `src/modules/areas.js`, `ramp.js`, `merge.js`, `decor.js`, `roundabout.js`.
- Vật cùng loại vẽ theo thứ tự trong danh sách: lớp nền (lề nhựa) đặt trước, dải có vạch đặt sau.
- `sign(mã, biến thể, x, y, cỡ)`; số trên biển đặt ở `value`, biển phụ ở `plate`. Mã lấy từ `tim_bien.py` (có mã lạ như `DP.135`, `W.203:abc`), đừng đoán.
- Biển tự vẽ: `bien.py` (`bang`, `bang_loi_ra`, `KhoBien`). Khi người dùng gửi ảnh mẫu, phóng ảnh lên xem từng chi tiết rồi vẽ lại, chụp riêng tấm biển để so.
- Mép phải khung hình cách xe chính khoảng 11 m khi camera zoom 48, khoảng 10 m khi zoom 44. Tâm biển + nửa cỡ phải nằm trong đó.

- Mặt đường hỏng, nước ngập (app từ lần 151): `obj('oga', x, y, w=1.7, len=2, da=34, vang=1)`, `obj('dadam', x, y, w=2.6, len=6, day=8)`, `obj('ngap', 0, y, w=14.7, len=34, sau=.75)` (rộng bằng mặt đường; xe lội nước tự có sóng). Mẫu: `v55.py`, `thay_hieu/cong_cu/th9.py`.
- Quả bóng lăn: `bo(id, pts, t0, 'bong', màu)`. Chậu hoa để xe húc: `veh(..., 'ped', ..., style='chau')`. Mẫu: `v60.py`, `th10.py`.

## 5. Camera và khung phóng to
- `cue(t, x, y, zoom, trans, mode, vid)`: `mode='follow'` bám xe `vid`; `zoom` càng LỚN càng GẦN: khung thấy khoảng 1920/zoom mét theo chiều cao, 1080/zoom mét theo chiều ngang (48 → 40×22 m; 18,5 → 104×58 m). Muốn thấy xa phía trước xe chính (70 m trở lên) thì bám một xe làn bên chạy cùng tốc độ, đi trước xe chính nửa quãng đó (`DC` trong `v19.py`). Mỗi trường hợp cần một cue riêng vì xe chính là xe khác.
- Popup chiếm khoảng 35–40% phía trên: lúc popup hiện, xe chính phải ở nửa dưới. `S['camera']['offY']=3` cho cảnh bám xe; cảnh va chạm thì đổi sang cue `point` ngay sau cú đâm.
- `zoom(id, t, dur, x, y, mag, caption, px, py, size, target)`: nhắm đúng toạ độ biển, bật khi biển đã vào khung. `px, py` là vị trí khung theo %, né xe và popup. Bảng chữ nhật rộng thì đặt `shape='rect'`.

- `nhin_sau(id, t, dai, xe, canh, chu)`: khung nhìn ra sau từ xe chính (`z['nhin']`: `trai`, `phai`, `trong`, `cam`). `canh`: `lui`, `mo_cua`, `mo_cua_phai`, `chuyen_trai`, `chuyen_phai`, `re_trai`, `re_phai`, `ra_le`, `tap_le`, `bam_duoi`, `phanh`. Đặt cùng lúc `nhin(t, dai, 'guong', ben)`, dài bằng nhau.
  - Chữ dạng `GƯƠNG TRÁI: CÓ XE MÁY`: phần sau dấu hai chấm app tự đổi thành `XE ĐANG QUA`, `ĐÃ TRỐNG` khi xe ra khỏi khung. Góc nhìn cố định; ảnh lật ngang: xe ở bên trái xe chính hiện ở bên phải khung.
  - Hình vẽ theo vị trí thật nên xe cần chú ý phải nằm đúng phía sau, phía bên đó. `kiem_tra.py` báo LỖI khi chỉ thấy xe dưới 50% thời gian: dời giờ sớm hơn hoặc đổi loại gương.
  - Trong gương vẽ mọi xe trong 75 m, mờ dần ở xa. Xe chạy vào tầm gương phải xuất phát trước đó từ xa trên 60 m. Không vẽ: nút nhập cao tốc `merge`, vòng xuyến, biển báo, đèn tín hiệu. Xe máy làm xe chính thì tự thành gương tròn của xe máy; xe tải, xe buýt không có gương trong nên tự đổi sang gương cửa trái.
  - Vị trí khung: mặc định bên trái phía trên; cảnh lùi trong hẻm đặt `px=25, py=60`. Đừng che xe chính, khoảng đường phía sau xe, bong bóng thoại.

- Khung nhìn trong xe (app từ lần 151), để ở nửa dưới (`px=50, py=79`), xe chính ở nửa trên: `z.update(nhin='khoang', be='me'|'dung'|'ghe', ph=<giây phanh>, chu2=...)` là khoang xe nhìn từ trên; `z.update(nhin='bandap', moc=[[giây, 'phanh'|'ga'|'nhac'|'lech'|'hai', mức 0–1], ...], chu2=..., t2=...)` là bàn chân và bàn đạp. `target` là xe đang nói tới. Mẫu: `th8.py`, `th10.py`.
- Dừng hình giữa cảnh: `dong_bang()` trong `v60.py`.

## 6. Chuyển cảnh và đi đường dài
- `cut(id, t, nhãn)` xoá mọi xe xuất phát trước mốc: xe nền phải tạo lại cho từng trường hợp. Hai mốc không xoá xe: mốc đầu (0,35 s) và "LUẬT NÓI GÌ?" (`clear=False`).
- Không chèn mốc phụ giữa một trường hợp: thanh tiến độ sẽ coi trường hợp đó đã xong.
- Muốn xe đi quãng dài mà không chờ: cho mỗi xe một bản chạy song song lệch D mét, đổi cue camera từ bản trước sang bản sau. D là bội của 40 (đèn) và 2,4 (bụi cây), ví dụ 480; quanh chỗ đổi hai nơi phải giống nhau. Kiểm bằng cách chụp 2 khung sát nhau trước và sau lúc đổi.

## 7. Đèn và hiệu ứng
- Đèn: `light(up, down, left, right)`, mỗi hướng là danh sách `{t, c}` với c là G, Y, R.
- `fx(loại, giây, dài, ...)`: `x`, `v`, `horn`, `flash` (`mode`, `bright`), `talk` (`text`, `style` say/angry/think, `side` tr/tl/br/bl), `look` (dùng `nhin()` trong `ky_thuat.py`: `guong`, `ngoai`, `truoc`), `path` (`color`, `len` tối đa 80; chỉ đường đi ở trường hợp ĐÚNG theo kiểu bài 9 và 30: `area=False, wheels=True, arrows=True, tag=False, tagText=''`, `len` 60–80, người dùng chốt 20/12/2026), `focus`, `cam`, `siren`, `hazard`.
- Khoảng cách giữa hai xe: `thuoc()` trên xe phía sau (hiệu ứng `gap`, số mét tự tính), mức phải có `thuoc_chuan()`, nhãn xe trước `nhan_phanh()` (hiệu ứng `phanh`, chỉ là hình). Cách dùng cho dễ hiểu: `bien-tap.md` mục 3, 4.
- Popup, khung phóng to, thẻ trường hợp, thước đo tự có tiếng vụt, ting. Khung báo sự cố, nguy hiểm đặt `z['tieng']='canh'` (viền đỏ thì tự nhận). Trộn dễ nghe: `tron_am(S)`.
- Tiếng phanh gấp tự có cho mọi xe phanh gấp, không cần khai báo (`S['squeal']`, `v.squeal='off'` để tắt một xe).
- Dừng rồi đi tiếp: `brakeTo` = giờ đi, điểm có `sig='L'` đặt trước chỗ dừng 2 m; bật `hazard` che tới lúc muốn hiện xi nhan (mẫu: r3 trong `v19.py`).
- Vạch chữ V giữ khoảng cách: `vach_v(tim_làn, y)`.
- Bảng rộng trên giá long môn: ghép ô vuông bằng `bang_ghep` + `gia_long_mon` (ảnh không vuông sẽ có mảng bóng thừa; ảnh phải có tỉ lệ ngang:dọc là số nguyên). Nhiều biển tốc độ thì gộp một bảng trên một giá.
- Cửa xe `door`: thêm `he` (0–1 của góc mở), `heGiu` (giây) để mở hé, dừng, rồi mở hẳn. Bíp lùi `revBeep='on'` phải kèm `revVol=.3`, không thì to gấp 3 tiếng khác.
- Chạy tới rồi đứng hẳn mới lùi: `brakeAt` đúng lúc tới điểm xa nhất, `brakeTo` = giờ lùi, `squeal='off'` (hàm `xe_lui` trong `v21.py`); dùng `wait` thì xe nhích lùi trước khi đứng.
- Vệt gió sau xe và đèn phanh tự có, không cần khai báo.

## 8. Tiếng máy, tựa đề mở đầu
- `S['may']` {on, vol, tatCuoi}: mặc định bật, không cần khai. Tua máy tính từ tốc độ thật của xe, nên đoạn nào cũng chạy đều một tốc độ thì tiếng đều; có tăng tốc, phanh mới nghe lên xuống, sang số.
- `S['tuaDe']['mau']`: bộ màu, `mau_tua_de(title)` trong `gen_common.py` chọn; màu lưu trong file nên xem, tua, xuất đều giống nhau. Thêm bộ màu mới: một dòng trong `TDMAU` (`src/modules/tuade.js`) và mã của nó trong `MAU_TUA` (`gen_common.py`).
- `S['tuaDe']` {on, dai, logo, chu}: `scene()` đã bật. Chữ lấy từ tiêu đề: trước dấu `:` (không có thì `·`, rồi `,`) là nhãn nhỏ, phần sau là chữ lớn. Chữ riêng cho tựa đề thì đặt `chu`.
- Tựa đề chạy khi `T` còn bằng 0: mọi mốc giờ (`t`, `start`, `cut`, popup) vẫn tính từ giây 0 của cảnh, đừng cộng 1. Chỉ giờ trong file MP4 mới cộng thêm `dai`.
- Chuyển cảnh đầu tiên để ở `.35` như khung mẫu: thẻ TRƯỜNG HỢP 1 nối ngay sau tựa đề. Đặt muộn hơn 0,7 thì cảnh hiện ra trước rồi mới tới thẻ.
- `do_xe.py`, `chup_luoi.py`, `kiem_tra.py` bỏ qua tựa đề; chỉ Chạy từ đầu và xuất từ giây 0 mới có.
