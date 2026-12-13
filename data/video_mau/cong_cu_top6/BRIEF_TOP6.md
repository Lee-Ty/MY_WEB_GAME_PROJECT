# Hướng dẫn chung: dựng cảnh JSON cho Sa Bàn Giao Thông (đợt 6 video, 10/12/2026)

Dự án: `E:\Youtube\Channels\Laixe\Github\drive_car\MY_WEB_GAME_PROJECT` (web app offline 1 file HTML, xuất video dọc 1080×1920).
App để thử: `E:/Youtube/Channels/Laixe/Github/drive_car/MY_WEB_GAME_PROJECT/app/sa-ban-giao-thong.html`.
**Không sửa** `app/`, `src/`, `history/`, `deliverables/`, `00_AI_MEMORY/`. Không git commit/push. Mọi chữ hiển thị bằng tiếng Việt.

## Bộ công cụ có sẵn
Thư mục mẫu: `MY_WEB_GAME_PROJECT/data/video_mau/cong_cu_top5/`
- `gen_common.py`: hàm `P, veh, park, fx, lamp, head, light, road, pop, cut, zoom, cue, obj, sign, scene, rec_track, save`. ĐỌC KỸ trước khi viết.
- `v7.py … v11.py`: 5 cảnh mẫu đã đạt. Đọc ít nhất `v8.py` (xe cấp cứu), `v10.py` (rẽ trái, người đi bộ, phanh gấp), `v9.py` (bản ghi `rec` để lùi xe, nhiều đường).
- `probe.py scene.json t0 t1 step id1,id2` : in vị trí/tốc độ xe theo giờ và mọi va chạm (CRASH).
- `sheet.py <app.html> scene.json out.png t1,t2,... cols [out_final.json]` : chụp lưới khung video 1080×1920 (biến môi trường TW=chiều rộng ô, mặc định 180), in va chạm và lỗi JS; có tham số thứ 6 thì chạy `cityFill` (tự sinh nhà, cây) và lưu bản cuối.
Cách làm: tạo thư mục làm việc riêng (đường dẫn được giao), copy cả `cong_cu_top5/*.py` vào, tạo `raw/` và `out/`, chạy từ đó (`gen_common.py` dùng đường dẫn tuyệt đối để lấy cài đặt nền).
Chạy Python: `PYTHONIOENCODING=utf8 python ...` (máy Windows, Git Bash). Playwright Python đã cài.

## Toạ độ, engine (đã kiểm chứng)
- Mét; x sang phải, **y hướng xuống**; đi bên phải. `LW=3.5`, nửa bề rộng đường `hw = lanes*3.5 + 0.4 + (dải phân cách lớn: medW/2)`.
- Đường dọc đi lên: làn trong x=+1.75, làn ngoài x=+5.25; đi xuống: x âm. Đường ngang đi sang phải (đông): y dương (+1.75, +5.25); sang trái: y âm.
- Ngã tư 2 đường 2 làn: vạch dừng chiều đi lên ở y≈13.2; vạch người đi bộ nhánh tây ở x≈-8…-12.5.
- `pts[i].v` là tốc độ (km/h) để đi TỚI điểm i. **Điểm cuối không được v=0** (xe phanh ngay từ đầu). Dừng hẳn: `end:'stop'` hoặc `wait`/`go` (go = giờ tuyệt đối mới được đi tiếp).
- `keep:true` = giữ khoảng cách xe phía trước; nó coi xe ở làn sát bên (cách < ~1.5 m ngang) là "phía trước" → xe kẹt. Xe chính / xe ưu tiên nên `keep:False` khi đi sát hàng xe khác.
- Va chạm: hai hộp xe chạm nhau → cả hai đứng yên (`crash.stop`). Kiểm tra bằng probe: chỉ được có va chạm CỐ Ý.
- `brakeAt`/`brakeTo` (giây tuyệt đối) = phanh gấp tối đa 9 m/s²; `skid:'on'` để có vệt bánh.
- **MỚI (13/12/2026): mọi xe đi bằng Lịch trình (`pts`), KHÔNG dùng `rec`.** Cách lùi bằng `pts`: xem TH1 trong `v18.py`. Dòng dưới là cách cũ.
- Lùi xe: dùng `rec` + `recHz:60` (xem `recveh` trong v9.py). Đèn lùi tự sáng (app đã có), có `revBeep:'on'` nếu muốn tiếng bíp.
- Hiệu ứng `fx`: `x` (✗), `v` (✓), `horn`, `hazard`, `focus`, `cam` (camera phạt nguội), `talk` (bong bóng: text, style 'angry'|'say'|'think', side), `look` (nhìn gương, side), `path` (vệt đường đi phía trước), `siren`.
- Đèn: `light(up,down,left,right,num)` mỗi hướng là kế hoạch `[{t,c:'G'|'Y'|'R'}]`. Mũi tên riêng: sửa `heads[dir]['L'|'S'|'R']` thành `lamp('manual', plan)`.
- Vật: `obj('S'|'L'|'R'|'SL'|'SR'|'U'…, x,y,r)` mũi tên mặt đường; `sign('P.123:ab','a',x,y,size, r=độ)` biển (xoay được bằng r); AREA: `yellowbox, chevron, crosswalk, roadtext, busstop, parking, driveway, island` (xem `AREA` trong `src/modules/areas.js` để biết trường).
- Mỗi cảnh dùng `cut(..., clear=True)` (mặc định) để xoá xe của trường hợp trước: **xe nền phải tạo lại cho từng trường hợp** (xem hàm `bg()`/`motos()` trong mẫu).

## Quy ước nội dung (BẮT BUỘC)
- Dùng **"TRƯỜNG HỢP"**, không dùng "LẦN": cut label `'TRƯỜNG HỢP 1'`…; kicker popup `'✗ TRƯỜNG HỢP 1 SAI'`, `'✓ TRƯỜNG HỢP 3 ĐÚNG'`; nhãn bảng điểm `('TH 1', False)`…; tên xe `'TRƯỜNG HỢP 1: …'`.
- Khung: cut 'TRƯỜNG HỢP 1' ở 0.35 s (`clear=False`) → TH1 sai → TH2 vẫn sai → TH3 đúng → cut 'LUẬT NÓI GÌ?' (`clear=False`) + popup theme `dark` kicker 'LUẬT NÓI GÌ?' (3 gạch đầu dòng, `law=` 'Luật TTATGTĐB 2024 · Điều …' + LAWNOTE) + bảng KẾT QUẢ (`scene(... score=(t, [('TH 1',False),('TH 2',False),('TH 3',True)]) ...)`).
- Luật chỉ tóm tắt, **không ghi mức phạt**. Popup TH sai: theme `chSai`; TH đúng: `chDung`. Thân popup ≤ 2 câu ngắn.
- Thêm vào dict cảnh trước khi save: `S['caseBar']={'on':True}` (thanh tiến độ TH 1/2/3 trên đầu video, app sẽ có).

## Tiêu chí của editor (giữ chân người xem Shorts/TikTok/Reels)
1. **Hook 0–2 s**: tiêu đề ngắn dạng câu hỏi, ≤ 30 ký tự để nằm 1 dòng (ví dụ 'CẤM RẼ TRÁI MÀ CẦN QUAY LẠI?'), `titleDur` 3. Ngay 0.6–2.6 s có khung phóng to (`zoom`) vào chi tiết then chốt (biển, vạch, người cần đón…).
2. Mỗi trường hợp **8–11 s**; tình huống xảy ra trong 3–5 s đầu của trường hợp, không để xe chạy không quá lâu. Tổng video 35–48 s.
3. Khoảnh khắc sai: có `horn` + bong bóng `talk` hoặc va chạm + dấu ✗, rồi popup chSai (2.8–3.6 s). Khung phóng to đỏ chỉ đúng lỗi ở TH2 ("lỗi khó thấy").
4. Camera: xe chính và điểm tình huống nằm ở **nửa dưới** khung (popup chiếm ~35% phía trên). Zoom 34–40 (càng gần càng rõ). Có thể dùng cue `mode='follow'`.
5. Xe chính luôn màu đỏ `#e8503a`, `main=True` (hiện tốc độ). Xe nền đủ đông cho thật nhưng không rối, không va chạm ngoài ý muốn.
6. Kết video gọn: popup luật 5–5.6 s, `rec.to` = lúc popup luật bắt đầu + ~6 s.

## Kiểm tra trước khi báo xong
- probe: chỉ có va chạm cố ý; xe chính làm đúng kịch bản ở mỗi TH.
- sheet ở ~14–18 mốc: 0 lỗi JS; xem ảnh (Read file png) và tự sửa chỗ xấu (popup che xe, xe ra khỏi khung, nhãn chồng nhau).
- Lưu bản cuối (đã cityFill) vào **đúng đường dẫn được giao** trong `data/video_mau/`, kèm file `.py` sinh cảnh trong thư mục làm việc.
- Báo lại ngắn: mốc giờ từng TH, danh sách va chạm, số lỗi JS, đường dẫn file, chỗ còn chưa ưng.
