# Video 6 — MỞ CỬA Ô TÔ KHÔNG NHÌN · 1 GIÂY CƯỚP 1 MẠNG NGƯỜI

## 1. Prompt viết lại (dùng cho AI / người dựng)

> Dựng video mô phỏng giao thông góc nhìn từ trên cao, khung dọc 9:16, dài ~31 giây, ban ngày, đường phố 2 làn mỗi chiều có nhà và cây hai bên.
> **Phần SAI:** một ô tô đỏ tấp vào lề phải rồi dừng. Tài xế đột ngột mở cửa bên trái, không nhìn gương. Một xe máy đang chạy sát bên đâm thẳng vào cửa. Người lái xe máy bị hất văng ra giữa làn đường. Đúng lúc đó, một xe tải lao tới ở làn trong. Màn hình tối sầm ngay trước lúc va chạm (không chiếu cảnh cán người), hiện chữ "1 GIÂY BẤT CẨN…".
> **Phần ĐÚNG:** cùng vị trí đó, ô tô trắng đã đỗ. Tài xế nhìn gương và quay đầu nhìn ra sau, thấy xe máy đang tới thì chờ. Xe máy đi qua rồi tài xế mới mở cửa, bước ra, đi vòng lên vỉa hè.
> **Kết:** thẻ GHI NHỚ 4 bước mở cửa an toàn + bảng kết quả SAI/ĐÚNG.
> Hiệu ứng: zoom tròn vào cánh cửa, rung màn hình và chớp sáng khi va chạm, còi xe máy và còi xe tải, dấu ✗/✓, popup theo phong cách kênh (chSai/chDung/chHoi/dark).

## 2. Kịch bản theo thời gian

| Thời gian | Hình ảnh | Hiệu ứng |
|---|---|---|
| 0 – 2.8s | Tiêu đề | — |
| 2.8s | Chuyển cảnh "MỞ CỬA KHÔNG QUAN SÁT" | fade |
| 2.8 – 6.8s | Ô tô đỏ tấp lề, dừng, đèn phanh sáng | — |
| 3.3s → | Xe máy chạy sát ô tô, 30 km/h | — |
| 5.5s → | Xe tải xuất phát từ xa (chưa thấy trong khung hình) | — |
| 7.3s | Camera zoom gần vào cửa | camera cue |
| **7.6s** | **Tài xế bật cửa bước ra** | zoom đỏ "MỞ CỬA KHÔNG NHÌN!", còi xe máy |
| **~8.0s** | **Xe máy đâm vào cửa** | va chạm: chớp + rung + tiếng; ✗ trên ô tô |
| 8.2 – 8.7s | Người đi xe máy văng ra giữa làn | highlight người, popup "⚠ NGUY HIỂM" |
| 8.6s | Camera lùi ra để thấy xe tải | camera cue |
| 9.1 – 10.4s | Xe tải lao tới, bóp còi | zoom vàng "XE TẢI LAO TỚI" |
| **10.5s** | **Màn hình tối sầm** "1 GIÂY BẤT CẨN…" | cut fade 1.4s, xoá cảnh |
| 11 – 14.8s | Popup "SAI: mở cửa ô tô mà không quan sát" | chSai |
| 15s | Chuyển cảnh "CÁCH LÀM ĐÚNG" | |
| 15.5 – 19s | Ô tô trắng đỗ, xe máy đang tới | highlight ô tô, zoom xanh "CÓ XE MÁY → CHỜ", popup "BƯỚC 1" |
| 19.2s | Xe máy đã qua, tài xế mở cửa, đi lên vỉa hè | ✓, popup "ĐÚNG" |
| 24s | Chuyển cảnh "GHI NHỚ" | |
| 24.4 – 31s | 4 bước mở cửa an toàn + bảng KẾT QUẢ | popup dark, score |

## 3. Cách dựng với engine hiện tại (cách làm tạm)

Engine chưa có "mở cửa xe" và "người té", nên file JSON dựng gần đúng như sau:
- **Cánh cửa mở** = một người đi bộ (`ped`, id `cua_sai`) hiện ra sát hông trái ô tô lúc 7.6s. Xe máy chạm vào người này thì tính là va chạm (rung, chớp, tiếng).
- **Người té** = xe máy bị ẩn lúc 8.25s (`hideAt`), đồng thời một `ped` đội mũ bảo hiểm (`nguoi_te`) trượt nhanh từ chỗ va chạm ra giữa làn rồi nằm yên.
- **Xe tải cán qua** = không chiếu. Người té bị ẩn lúc 10.45s, xe tải lúc 10.5s, ngay khi màn hình tối nhất (cut `c2`). Xe tải còn cách người khoảng 1.6 m nên engine không ghi nhận va chạm. Cách này vừa nhẹ nhàng hơn với người xem, vừa an toàn với chính sách YouTube.

## 4. Đề xuất tính năng mới cho engine

Đề xuất nhóm trường mới (engine hiện tại bỏ qua trường lạ nên thêm dần được):

### 4.1 Mở cửa xe — `vehicles[].door`
```json
"door": [{"side": "left", "pos": "front", "t": 7.6, "open": 0.25, "hold": 99, "angle": 70, "hit": true}]
```
- `side`: `left` | `right`. `pos`: `front` | `rear`. `t`: lúc bắt đầu mở. `open`: số giây để mở hết. `hold`: giữ mở bao lâu. `angle`: góc mở tối đa.
- `hit: true` → cánh cửa là một hộp va chạm (thêm vào `corners()`/`overlap()`), xe máy chạm cửa thì gọi `detectCrash`.
- Vẽ: thêm vào `drawVehicle` một hình chữ nhật mỏng xoay quanh bản lề, có nét viền đỏ nhấp nháy khi `hit`.

### 4.2 Người ngã khỏi xe — `vehicles[].fall`
```json
"fall": {"t": 8.05, "dx": -2.8, "dy": -1.6, "slide": 0.5, "spin": 1.2, "bikeTip": true, "riderId": "nguoi_te"}
```
- Lúc `t`, xe máy ngừng vẽ người lái và ngã nghiêng (`bikeTip`: vẽ xe nằm ngang, trượt thêm một đoạn ngắn).
- Người lái tách ra thành một ped trượt theo vector (`dx`,`dy`) trong `slide` giây, có xoay (`spin`), sau đó nằm yên (dáng nằm: thêm `PEDSTYLE` `lying`).
- Engine tự tạo người lái này nên không cần thêm ped bằng tay như bản tạm.

### 4.3 Mở cửa an toàn (Dutch Reach) — `fx.type = "look"`
```json
{"type": "look", "t": 15.5, "dur": 2.2, "side": "left"}
```
Vẽ một hình nón tầm nhìn (giống `cone` trong env.js) quét từ ghế lái ra phía sau bên trái, kèm icon con mắt. Dùng cho bước "nhìn gương, quay đầu".

### 4.4 Che cảnh nhạy cảm — `cuts[].style`
```json
{"id": "c2", "t": 10.5, "fade": 1.4, "clear": true, "label": "1 GIÂY BẤT CẨN…", "style": "redflash", "snd": "brake"}
```
- `style: "redflash"`: chớp đỏ rồi tối hẳn. `snd`: tiếng phanh rít ngay trước khi tối, tạo cảm giác nghẹt thở mà không chiếu va chạm.
