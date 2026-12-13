# Toạ độ, lịch trình và mẹo của app (đã kiểm chứng)

Mục lục: 1 Toạ độ · 2 Lịch trình · 3 Phanh, đâm, lùi, quay đầu · 4 Vật, biển · 5 Camera, khung phóng to · 6 Chuyển cảnh, đi đường dài · 7 Đèn, hiệu ứng

## 1. Toạ độ
- Đơn vị mét; x sang phải, **y hướng xuống** nên xe đi lên là y giảm. Đi bên phải đường. Góc vật `r` tính bằng độ.
- Làn rộng 3,5 (`LW`). Đường dọc không có dải phân cách: làn trong x = 1,75, làn ngoài 5,25; chiều đi xuống lấy số âm. Có dải phân cách rộng `medW` thì cộng thêm `medW/2`.
- Đường ngang: đi sang phải (đông) có y dương, sang trái có y âm.
- Nửa bề rộng đường `hw` = số làn × 3,5 + 0,4 (+ medW/2).
- Ngã tư hai đường 2 làn: vạch dừng chiều đi lên ở khoảng y = 13,2.
- Kích thước thật (dài × rộng): ô tô 4,4×1,9; xe máy 2×0,8; xe tải 7×2,4; xe buýt 9×2,5; cứu thương 5,4. Hình vẽ phóng to hơn thật một chút nên khoảng hở nhìn nhỏ hơn số đo.

## 2. Lịch trình `pts`
- `P(x, y, v, wait, sig, go)`: `v` là km/h trên chặng **đi tới** điểm đó; `sig` 'L' 'R' 'H' (khẩn cấp) có hiệu lực từ điểm đó; `wait` giây đứng lại; `go` giờ tuyệt đối mới được đi tiếp.
- `end='stop'` đứng lại ở điểm cuối, nhưng xe bắt đầu giảm tốc từ rất xa (khoảng 4 m/s²). Muốn giữ tốc độ rồi phanh gấp thì dùng `end='hide'` với chặng cuối 0 km/h. `wait` và `go` cũng làm xe giảm tốc sớm như vậy.
- `keep=True` giữ khoảng cách với xe trước, nhưng coi cả xe sát bên là "phía trước" nên dễ kẹt. Xe chính và xe ưu tiên để `keep=False`.
- App bo góc và làm mượt đường đi: góc lớn cần thêm điểm trung gian. Khi đổi làn, để 15–20 m ở 80 km/h.

## 3. Phanh, đâm, lùi, quay đầu (hàm có sẵn trong `ky_thuat.py`)
- Phanh gấp: `brakeAt` / `brakeTo` (giây tuyệt đối; `brakeTo=0` là đứng luôn), 9 m/s². `skid='on'` cho vệt bánh.
- `dam_duoi(...)`: xe sau đâm đuôi đúng lúc định trước. `suyt_dam(...)`: dừng sát đuôi. `phanh_roi_lui(...)`: phanh rồi lùi.
- Nguyên lý lùi: điểm kế tiếp nằm phía đuôi xe, **cùng x**. App cho xe lùi thẳng và tự sáng đèn lùi, hiện chữ LÙI. Lệch x thì xe quay đầu chứ không lùi.
- Quay đầu: 4–5 điểm thành hình chữ U, tốc độ 14–22 km/h, hai làn cách nhau ít nhất 7 m (xem `r2` trong `v18.py`).
- Hai xe chạm nhau là cả hai đứng yên (`crash.stop`). Mọi va chạm không khai báo là lỗi cảnh.

## 4. Vật và biển
- `obj(k, x, y, r, ...)`: mũi tên `S L R SL SR U`, `tree` (`size`), `lamp` (`arms='two'`), `ramp` (dải đường cong, làm làn phụ, nhánh, lề), `merge` (nút nhập cao tốc), `rail`, `field`, `roundabout`, `crosswalk`, `busstop`, `parking`, `island`, `gantry`, `roadtext`. Các trường: `AREA` trong `src/modules/areas.js`, `ramp.js`, `merge.js`, `decor.js`, `roundabout.js`.
- Vật cùng loại vẽ theo thứ tự trong danh sách: lớp nền (lề nhựa) đặt trước, dải có vạch đặt sau.
- `sign(mã, biến thể, x, y, cỡ)`; số trên biển đặt ở `value`, biển phụ ở `plate`. Mã lấy từ `tim_bien.py` (có mã lạ như `DP.135`, `W.203:abc`), đừng đoán.
- Biển tự vẽ: `bien.py` (`bang`, `bang_loi_ra`, `KhoBien`). Khi người dùng gửi ảnh mẫu, phóng ảnh lên xem từng chi tiết rồi vẽ lại, chụp riêng tấm biển để so.
- Mép phải khung hình cách xe chính khoảng 11 m khi camera zoom 48, khoảng 10 m khi zoom 44. Tâm biển + nửa cỡ phải nằm trong đó.

## 5. Camera và khung phóng to
- `cue(t, x, y, zoom, trans, mode, vid)`: `mode='follow'` bám xe `vid`; `zoom` càng lớn càng thấy rộng: khung thấy khoảng 0,84 × zoom mét theo chiều cao, 0,47 × zoom theo chiều ngang. Mỗi trường hợp cần một cue riêng vì xe chính là xe khác.
- Popup chiếm khoảng 35–40% phía trên: lúc popup hiện, xe chính phải ở nửa dưới. `S['camera']['offY']=3` cho cảnh bám xe; cảnh va chạm thì đổi sang cue `point` ngay sau cú đâm.
- `zoom(id, t, dur, x, y, mag, caption, px, py, size, target)`: nhắm đúng toạ độ biển, bật khi biển đã vào khung. `px, py` là vị trí khung theo %, né xe và popup. Bảng chữ nhật rộng thì đặt `shape='rect'`.

## 6. Chuyển cảnh và đi đường dài
- `cut(id, t, nhãn)` xoá mọi xe xuất phát trước mốc: xe nền phải tạo lại cho từng trường hợp. Hai mốc không xoá xe: mốc đầu (0,35 s) và "LUẬT NÓI GÌ?" (`clear=False`).
- Không chèn mốc phụ giữa một trường hợp: thanh tiến độ sẽ coi trường hợp đó đã xong.
- Muốn xe đi quãng dài mà không chờ: cho mỗi xe một bản chạy song song lệch D mét, đổi cue camera từ bản trước sang bản sau. D là bội của 40 (đèn) và 2,4 (bụi cây), ví dụ 480; quanh chỗ đổi hai nơi phải giống nhau. Kiểm bằng cách chụp 2 khung sát nhau trước và sau lúc đổi.

## 7. Đèn và hiệu ứng
- Đèn: `light(up, down, left, right)`, mỗi hướng là danh sách `{t, c}` với c là G, Y, R.
- `fx(loại, giây, dài, ...)`: `x`, `v`, `horn`, `flash` (`mode`, `bright`), `talk` (`text`, `style` say/angry/think, `side` tr/tl/br/bl), `look` (`side`), `path` (`color`, `len`), `focus`, `cam`, `siren`, `hazard`.
- Vệt gió sau xe và đèn phanh tự có, không cần khai báo.
