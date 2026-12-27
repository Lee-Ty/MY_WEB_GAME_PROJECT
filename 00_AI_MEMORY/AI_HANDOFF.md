# AI HANDOFF — Kiến trúc, quy trình, quy tắc bắt buộc

## 1. Kiến trúc trong 60 giây
- **Một file HTML**, một thẻ `<script>`, chế độ `'use strict'`. **Mọi hàm và biến là toàn cục.** Không có class, không có import, không thư viện ngoài. Dữ liệu là object JSON thuần.
- Toàn bộ dự án đang mở là **một object `S`**: đường, đèn, vật, xe, popup, camera, âm thanh, cấu hình. Lưu file = `JSON.stringify(S)`.
- `app/sa-ban-giao-thong.html` là **file được sinh ra**:
  ```
  src/base/app_v5.html  ──patch.py: sub()/cut()──►  + 19 module ghép theo thứ tự  ──►  app.html (+ combined.js để node --check)
  ```

## 2. Quy trình sửa (bắt buộc)
1. Dựng trong thư mục tạm, **không** dựng trong repo:
   ```bash
   B=$(mktemp -d) && cp src/base/app_v5.html src/build/patch.py src/modules/*.js data/video_mau/CAPTION_T{ONG_HOP,HAY_HIEU}.md "$B"/ && (cd "$B" && python3 patch.py && node --check combined.js)
   ```
   Trước khi sửa, kiểm tra `cmp "$B/app.html" app/sa-ban-giao-thong.html` (phải giống hệt) để chắc `src/` khớp bản đang chạy.
2. Sửa ở đúng chỗ:
   - Tính năng thuộc module → sửa `src/modules/<module>.js`.
   - Mã nằm trong bản nền (mô phỏng lõi, mô hình xe, biển báo) → **thêm `sub(old,new)` hoặc `cut(start,end,new)` vào `src/build/patch.py`**. Không sửa `app_v5.html` trực tiếp.
   - Module mới → thêm tên vào danh sách ghép trong `patch.py` (dòng `mods=...`), đúng thứ tự phụ thuộc.
3. Dựng lại → `node --check combined.js` → chạy `node 00_AI_MEMORY/tools/quick_check.js "$B/app.html"` (0 lỗi JS) → chạy test liên quan (mục 7).
4. Giao bản mới:
   - Lưu bản cũ thành `history/app_vN.html` (dùng số trống kế tiếp trong `history/`; 05/12/2026 là **v61**).
   - Copy `app.html` vào `app/sa-ban-giao-thong.html` và `deliverables/sa-ban-giao-thong.html`.
   - Cập nhật `00_AI_MEMORY/` (STATUS, LOG, ROADMAP), và `CODE_INDEX.md`/`MANIFEST.md` nếu có thể.

> Sửa thẳng `app/sa-ban-giao-thong.html` thì `src/` không còn khớp. **Không làm vậy.** Nếu người dùng gửi lại file HTML đã tự sửa, đối chiếu với `app/` trước: khác nhau thì hỏi người dùng.

> **Máy Windows của người dùng** (01/12/2026): Python 3.12 ở `%LOCALAPPDATA%\Programs\Python\Python312\python.exe`, chưa có Node. Dùng `PYTHONUTF8=1`; bỏ CR khỏi `app.html` (`tr -d '
'`) trước khi `cmp` hoặc giao. Kiểm tra JS bằng Edge headless thay cho `node --check`.

## 3. Bản đồ mã nguồn
### Bản nền `src/base/app_v5.html`, các khối theo thứ tự
`cảnh mẫu` (TYPES, demo(), nạp `S` từ localStorage, save(), say()) → `hình học đường & đèn` (inters, approaches, lightState) → `đường đi của xe` (buildPath, followPath, at, wheelBase) → `mô phỏng` (T, sim, reset, mainSim, ahead, stepAuto, stepManual, judge, step) → `vẽ` (cam, drawObj) → `mô hình xe` (VIEW, shade, qp, paint, body, MODEL.car/moto/truck/bus) → popup tốc độ (speedTags) → **[render.js chèn ở đây bằng `cut()`]** → loop, renderSmooth → `biển báo` (CATALOG, SIGNS, DRAW, paintSign, signPanel) → `hiệu ứng đi theo xe` (FXT, drawFx) → `âm thanh` (AC, master, recDest, playBuf, seek) → **[19 module thay phần từ `/* ---------- bảng điều khiển ---------- */` tới `</script>`]**.

Nhiều hàm trong bản nền bị `patch.py` thay hoặc định nghĩa lại (TYPES, AXLE, buildPath, followPath, reset, ahead, stepAuto, stepManual, judge, step, âm thanh, hiệu ứng). **Muốn biết mã thật đang chạy, đọc `combined.js` sau khi dựng**, không đọc bản nền.

### Module `src/modules/` (thứ tự ghép trong patch.py)
| # | File | Vai trò |
|---|---|---|
| 1 | law.js | `LAWTEXT`, `LAW`, `lawEntry(d,v)` → `{text,src:'ref'|'name'|'edit'|'none'}`. Cần `norm`, `SIGNS` có trước. |
| 2 | signals.js | Đèn: `MAINMODE`, `ARRMODE`, `lampState`, `effState`, `CTRL`/`buildCtrls`, `turnOf`, `setback`, `drawSignals`, `tapSignal`, `storeHead` |
| 3 | roads.js | `hw`, `roadDef`, vạch, dải phân cách, làn buýt, `drawRoads`, `laneSolidAt` |
| 4 | areas.js | `AREA` (vật vùng), giá long môn, `cityFill`, `rng`, `hash` |
| 5 | actors.js | `MODEL.ped/bike`, `PEDSTYLE`, **`drawVehicle`** (bản đang dùng), xi nhan |
| 5b | trailer.js | Xe container (`boxesOf`, `trailStep`) và người đi bộ lên xe buýt |
| 16b | scenefx.js | Bóng đổ, `MODEL.pickup`, bong bóng thoại, dấu ✓/✗ trên đèn, vệt đường đi (sau timeline.js) |
| 6 | camera.js | `camCfg`, `CAMMODE`, `camStep`, `camPose` |
| 7 | popups.js | `PTHEME`, `newPopup`, `popLayout`, `drawPopups` |
| 8 | audio2.js | `HORNS`, **`synth`** (mọi tiếng), `playHorn`, `cueAudio`, `cueBlink` |
| 9 | env.js | Thời tiết: `envCfg`, `envSpeed`, `envBR`, `drawEnv`, hàm băm `h1` |
| 10 | prio.js | Xe ưu tiên: `PRIO`, `isPrio`, `SIRENS`, `cueSiren`, `MODEL.police/ambulance/fire` |
| 11 | camfx.js | Camera phạt nguội: `drawCamFx`, `trackTrails`; thêm `FXT.cam`, `FXT.siren` |
| 12 | extra.js | Va chạm (`crashCfg`, `detectCrash`, `drawCrash`), `pvBtn`, `titleCfg`, `popPresets`, `MODEL.army`, `beam` |
| 13 | extra2.js | Hoàn tác (`HIST`, `histSnap`, `undo`, `redo_`), khung phóng to (`newZoom`, `drawZooms`) |
| 14 | more.js | `pushOutScene`, **`shiftForMedian`** (bản đang dùng), `recCfg` |
| 15 | export.js | Xuất MP4: `exportVideo`, `mp4Mux`, `renderAudio`, `sceneQuiet`, `capture` |
| 16 | timeline.js | Thanh thời gian `tlDraw`, kéo thả |
| 17 | ui.js | Toàn bộ bảng điều khiển: `TABS`, `field`, `select`, `sec`, `xxxPanel`, `PANELS`, `ui()` |
| 18 | templates.js | Map mẫu `TEMPLATES`, `buildTemplate`, `loadTemplate` (có `confirm()`) |
| 18b | extra3.js | Chuyển cảnh `S.cuts`/`v.hideAt` (`cutStep`, `drawCut`, `cutPanel`), vật hiện theo giờ `objOn`, màu nền `groundCol`, `ARROWK`, `migrate3`, biển phụ `S.RP` (ghép sau scenefx.js) |
| 18c | lawfx.js | Dạy luật đèn vàng: `drawYellowZones` (vùng phanh), `lawStep`/`blockedTalks` (bong bóng xe bị chặn), `drawScore` (bảng kết quả `S.score`) |
| 18d | doorfall.js | Mở cửa ô tô `v.door` (`doorBoxes`, `drawDoors`), ngã xe máy `v.fall` (`fallStep`, `riderCrash`, `drawFallen`), hiệu ứng `look` (`drawLook`), chuyển cảnh `redflash`/`brake` (`drawRedFlash`, `cutSounds`), ô chỉnh `doorFallUI` (ui.js gọi). **Bọc (gán lại)** `boxesOf`, `drawVehicle`, `step`, `drawFx`, `drawCut`, `playFx`: phải ghép sau các module định nghĩa chúng, trước ui.js |
| 18e | reverse.js | Đèn lùi: `REVDEF`, `revCfg`, `revOn`, `revStep`, `revSound`, `drawRevLamps`, `drawRevTags`, `revUI`. **Bọc** `step`, `drawVehicle`, `drawFx`, `doorFallUI`: ghép sau doorfall.js, trước ui.js |
| 18f | rotate.js | Xoay vật: `ROTSTEP`, `rotOk`, `rotNorm`, `rotBy`, `rotUI` (objPanel gọi), `rotHandle`, `rotActive`, `rotSel`, `drawRotHandle`, `rotDrag`. **Bọc** `drawSign`, `drawEdit`; thêm bộ nghe chuột trên `cv` (phải đăng ký trước events.js) |
| 18g | casebar.js | Thanh tiến độ trường hợp `S.caseBar`: `CASEDEF`, `caseCfg`, `caseSegs`, `drawCaseBar`, `caseBarUI`. **Bọc** `drawCut`, `migrate`, `cutPanel` |
| 18i | ramp.js | Đoạn đường nhánh cong `AREA.ramp`: `rampPts`, `rampOff`, `drawRamp`, `rampWorld`. **Bọc** `drawArea`, `hitArea`, `footprint` (sau roundabout.js) |
| 18j | decor.js | Hộ lan `AREA.rail`, ruộng `AREA.field`, đèn `arms`, cây `size`: `drawRail`, `drawField`, `treeK`. **Bọc** `drawArea`, `hitArea`, `footprint`, `drawLampPost`, `drawLampShadow`, `drawObj`, `drawTreeShade`, `objPanel` (sau ramp.js) |
| 18k | merge.js | Nút nhập cao tốc `AREA.merge`: `mergeGeo`, `mergeOff`, `mLine`, `mRail`, `drawMerge`, `mergeBox`. **Bọc** `drawArea`, `hitArea`, `footprint` (sau decor.js) |
| 18f2 | lookdrag.js | Nút kéo dải quét quan sát: `lookHandles`, `drawLookHandles`, `lookHit`. **Bọc** `drawSelRing`; nghe chuột trên `cv` (phải trước events.js) |
| 18k2 | wind.js | Vệt gió sau xe chạy: `windOn`, `windLevel`, `windLines`, `drawWinds` (drawScene gọi, trên mặt đường, dưới xe), `windPanel`, `windUI` |
| 18k3 | quang.js | Quầng sáng xe chính `S.view.quang`: `quangOn`, `drawQuang` (drawScene gọi, dưới mọi xe), `quangPanel`, `quangUI` |
| 18l | skin.js | Trang trí xe `v.skin`, `v.skinText`: `SKINS`, `skinOf`, `xeChinh`, `skinGoc`, `skinUI`. **Bọc** `MODEL.car`, ghép trước styles.js; bản Đông Hồ nằm trong `oto()` |
| 18m | styles.js | Khung KIỂU HÌNH VẼ: `addStyle`, `styleOf`, `styleSync`, `styleC`, `styleSide`, `STYLE_HOOKS`, `STYLE_GOC`, `STK` (đồ nghề + lưu sẵn hình `sp`), `stylePanel`. **Bọc** mọi hàm trong `STYLE_HOOKS` và `MODEL`: ghép sau merge.js, trước ui.js. Hàm vẽ mới muốn đổi được theo kiểu thì thêm tên vào `STYLE_HOOKS` |
| 18n | style_dongho*.js | Kiểu Tranh Đông Hồ (4 file), đồ nghề riêng `DH` |
| 18n2 | guong.js | Khung nhìn ra sau `z.nhin`: `GUONG` (khung, thay, loai), `NHINK`, `nhinThay`, `nhinGoi`, `nhinUI` (zoomPanel gọi). **Bọc** `drawZooms` (sau style_*, trước gap.js) |
| 18n3a | taylai.js | Vô lăng và hai bàn tay vẽ 2D: `TAYLAI.ve()` trả về tấm vẽ lưu sẵn |
| 18n3 | ghelai.js | Góc nhìn từ ghế tài xế `z.nhin='ghe'`: `GHE` (khung, khuat, gheMat), `gheCo`, `gheUI` (nhinUI gọi). **Bọc** `drawZooms` (sau guong.js) |
| 18o | gap.js | Hiệu ứng thước đo `gap`: `gapDef`, `gapOf`, `drawGaps`; nhãn phanh gấp `phanh`: `phanhDef`, `drawPhanh`. **Bọc** `drawMarks`, `speedTags`, `playFx`, `fxExtraUI` (sau style_*, trước ui.js) |
| 18p | squeal.js | Tiếng phanh gấp `S.squeal`, `v.squeal`: `squealCfg`, `squealBuf`, `squealStep`, `squealPanel`, `squealUI`. **Bọc** `step`, `migrate` (sau gap.js, trước ui.js) |
| 18q | nhip.js | Tiếng nhịp `S.nhip`: `nhipCfg`, `nhipBuf`, `nhipStep`, `nhipPanel`, `nhipRieng`. **Bọc** `step`, `migrate`, `playFx` (sau squeal.js, trước ui.js) |
| 18r | tiengmay.js | Tiếng máy xe chính `S.may`: `mayCfg`, `mayBuoc` (hộp số), `mayTron`, `mayVong`, `mayStep`, `mayHet`, `mayPanel`. **Bọc** `step`, `migrate` (sau nhip.js, trước ui.js) |
| 18s | tuade.js | Tựa đề mở đầu clip `S.tuaDe`, logo `LOGO_LC`: `tuaDeCfg`, `tdCho`, `tdHien`, `tdVe`, `tuaDePanel`. **Bọc** `reset`, `step`, `renderVideo`, `render`, `drawSelRing`, `cutFade`, `renderAudio`, `migrate` (sau tiengmay.js, trước ui.js) |
| 18t | thayhieu.js | Hai kênh Chính / Thầy Hiếu (cài đặt của app, không nằm trong file cảnh): `kenhNay`, `thOn`, `setKieuXe`, `kenhChu` (đổi tên kênh trong chữ), `kenhThe`, `kenhDuoi`, `kenhNut` (nút trên thanh công cụ), `THXE` (hình 12 loại xe), `logoTH`, `nhanTH`, `kieuPanel`. **Bọc** `MODEL`, `drawBlinkLamp`, `drawDoors`, `drawFallen`, `drawHud`, `popCard`, `drawTitle`. Thêm chỗ nào hiện tên kênh thì cho chữ đi qua `kenhChu()`. |
| 18u | style_ngoctrai.js | Kiểu cảnh "Sa bàn ngọc trai" của kênh Thầy Hiếu: `NT` (đồ nghề), `ve.*`, `gk` (màu khung gương), `THMAU`, `tdVeTH` (tựa đề vô lăng). Nạp sau style_dongho_canh.js. Không dùng nét mực; không đặt logo lên cảnh vật. |
| 18v | caption.js | Chép caption theo nền tảng và kênh: `CAPTIONS` (do `captions()` trong patch.py sinh từ hai file `CAPTION_TONG_HOP.md`, `CAPTION_THAY_HIEU.md`), `CAPNT`, `capNT`, `soBai` (số bài từ tên file `videoN_` hoặc `thayhieuN_`), `laBaiTH`, `baiTen`, `baiNay` (`S.bai`; `S.baiTH` = bài riêng của Thầy Hiếu, khoá caption `rN`), `capLay`, `capChep`, `chepTay`, `capNut` (ui() gọi). events.js ghi `S.bai` lúc mở file. Sau thayhieu.js, trước ui.js. |
| 18w | thumuc.js | Thư mục mở sẵn khi Export và Mở file: `THUMUC`, `tmLuu`, `tmGhi`, `tmDon`, `tmMo`, `tmHoi`, `tmNut`. Sau caption.js, trước ui.js. `exportVideo()` không tham số vẫn tải về như cũ (dùng cho script kiểm tra). |
| 18h | roundabout.js | Vòng xuyến `AREA.roundabout`: `rbR`, `drawRoundabout`. **Bọc** `drawArea`, `hitArea`, `footprint` |
| 19 | events.js | `migrate`, `keepLib`, `changed`, `stop`, chuột/phím/cảm ứng, quay trực tiếp, **khởi động** (dòng cuối: `migrate(); reset(); ui(); requestAnimationFrame(loop)`) |
| — | render.js | Chèn bằng `cut()`: `drawScene`, `drawTop`, `renderVideo`, `render`, canvas `out` 1080×1920 |

Tra tên hàm theo file: `CODE_INDEX.md` ở thư mục gốc.

## 4. Luồng chạy
- `loop(now)`: cộng dồn thời gian thật → chạy `step()` theo bước `DT=1/60` → `renderSmooth(u)`. Khi `exporting` thì vòng này chỉ chờ.
- `step()`: lưu `o.pv/o.psp` → `T+=DT` → `cueAudio` → mỗi xe `stepManual` (tự lái), đứng yên nếu đã va chạm, hoặc `stepAuto` → `judge(xe chính)` → `detectCrash` → `popTrackEnd` → `camStep` → `cueBlink` → `cueSiren` → `cueEnv` → `trackTrails`.
- `reset()`: T=0, `APS=approaches()`, `CTRL=buildCtrls()`, xoá popup và va chạm, dựng `sim`, `camReset()`. `seek(t)` = reset rồi chạy nhanh tới t (`seeking=true` để không phát tiếng).
- Sửa trên giao diện: ô chỉnh lưu `[obj,key,type,after]` trong `binds`. Không có `after` → `stop(); changed()` (lưu, reset, vẽ lại bảng). Có `after` (ví dụ `soft`) → chỉ lưu nhẹ, không về giây 0.
- `save()`: ghi `localStorage['saban1']` sau 300 ms, kèm xếp hàng lịch sử hoàn tác (`histQueue` 350 ms, tối đa 50 bước, bỏ `audio` và `signImg`).
- Xuất video: mỗi khung `renderVideo` → `VideoFrame` → `VideoEncoder` (H.264, khung khoá mỗi 2 giây) → 1 hoặc 2 `step()`. Âm thanh đi qua `playBuf` ghi vào `capture` → `OfflineAudioContext` → `AudioEncoder` (AAC, không có thì Opus) → `mp4Mux`. Tự dừng ở `rec.to`, hoặc khi `sceneQuiet()` kéo dài 1,2 giây, tối đa 150 giây.

## 5. Dữ liệu
- Toạ độ đơn vị **mét**; x sang phải, **y hướng xuống**; góc theo `atan2` (0 = sang phải, −π/2 = đi lên). Đi bên phải đường.
- `LW=3.5` (rộng làn), `CW=4.5` (khoảng đi bộ). `hw(r)` là nửa bề rộng mặt đường.
- Khoá giao lộ: `"<id đường dọc>_<id đường ngang>"`, ví dụ `v1_h1`.
- Khoá biển: `signKey(d,variant)=norm(code+variant)`. `SIGNS[i]={id,g,code,vars:[...],name}`.
- localStorage: `saban1` (cảnh), `sabanTl`, `sabanTitle`, `sabanPopPresets`.
- Cấu trúc đầy đủ của `S`: xem `03_TECHNICAL_ARCHITECTURE.md` (mục "Cấu trúc dữ liệu dự án") và file mẫu `data/samples/*.json`. Các khoá chính: `title, mainId, roads[], lights{}, objs[], vehicles[], popups[], zooms[], camera, view, map, env, rec, crash, horns, siren, blink, sfx, tracks[], audio{}, signImg{}, custom[], review{}, lawEdit{}`.
- Giá trị mặc định thật: `data/constants_snapshot.json` (lưu ý: phần `env` trong đó chụp lúc mở map đêm; mặc định thật là `time:'day', rain:'none'`).

## 6. QUY TẮC BẮT BUỘC (đã từng gây lỗi)
1. **Không sửa tay `app/sa-ban-giao-thong.html`.** Sửa trong `src/` rồi dựng lại.
2. **Thứ tự lớp** (đổi 01/12/2026): tiêu đề, popup mẹo, khung phóng to > bong bóng thoại > dấu ✓/✗ và nhãn đầu xe > đèn tín hiệu > hiệu ứng khác > xe > vệt đường đi. Popup tốc độ phải né cụm đèn.
3. **Không truyền kết quả `shade()` vào `paint()`**, vì xe sẽ bị đen. `paint()` chỉ nhận hex 6 chữ số.
4. `redo` trong ui.js nghĩa là "lưu và chạy lại cảnh". Hàm làm lại thao tác tên là **`redo_`**.
5. `S` được gán lại khi mở file, mở map mẫu và khi hoàn tác. Không giữ tham chiếu cũ; sau khi gán luôn gọi `migrate()`; giữ thư viện bằng `keepLib()`.
6. Thêm trường mới vào `S`: đặt mặc định trong `migrate()` hoặc hàm `xxxCfg()`, để **file JSON cũ vẫn mở được**.
7. Ô chỉnh không cần chạy lại cảnh thì truyền `after` (ví dụ `soft`).
8. Âm thanh khi xuất từng khung **phải đi qua `playBuf()`** để được ghi vào `capture`.
9. Hình vẽ phụ thuộc thời gian dùng `T` và hàm băm (`h1`, `rng`, `hash`), **không dùng `Math.random()`**; nếu không, video xuất ra sẽ khác lúc xem. Hiện `Math.random` chỉ dùng trong `uid()`.
10. Xe ưu tiên: luôn dùng `isPrio(vehicle)`.
11. Mọi thứ là toàn cục: **kiểm tra trùng tên** (`grep`) trước khi thêm hàm hoặc hằng mới.
12. Khi `cut()` một khối của bản nền: kiểm tra những hàm khác còn dùng gì trong khối đó.
13. Giao diện, thông báo, nội dung luật bằng tiếng Việt. Luật là tóm tắt; nhắc đối chiếu QCVN 41:2024; **không đưa mức phạt**.
14. Không biến đề xuất thành "đã làm". Báo rõ chỗ chưa kiểm chứng.
15. Phải giữ app chạy offline: không thêm CDN, font ngoài hay `fetch` mạng.

## 7. Kiểm thử
- **Nhanh, chạy được ở cloud**: `NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/quick_check.js [html]`. Thoát mã 1 nếu có lỗi JS.
- **Bộ test Python** (`tests/`, Playwright cho Python): copy `tests/*.py` và `tests/helpers/*` vào thư mục dựng, rồi chạy ở đó (các script mở `app.html` trong thư mục hiện tại).
  - Chính: `smoke.py`, `uit.py` (bấm thật mọi mục), `beh.py` (tình huống luật), `t7.py` (cần `helpers/beep.wav`), `t11.py`, `t12.py`.
  - Có đụng tới video: `exp.py priority 0 6 60 out.mp4`.
  - Bài cũ `test.py`, `t2`–`t6.py`: cần đổi `openSec` thành `['road','objsel','add','sigsel','signs','phase']` trước khi chạy.
  - Ở cloud chưa có gói Python `playwright`. Chromium có sẵn ở `/opt/pw-browsers/chromium`.
  - Máy Windows (05/12/2026): đã cài `playwright==1.65.2` cho Python (cùng bản với Playwright Node, dùng chung Chromium 1255). Đạt: smoke, beh, t7, t11, t12. `uit.py` hỏng ngay đầu (bấm mục "Vạch vàng" nằm trong mục "Đường đang chọn" đang đóng) — hỏng cả với `history/app_v47.html`, tức test cũ chưa theo giao diện mới, không phải lỗi app.
- Dùng `ffprobe` (có sẵn ở cloud) để kiểm tra MP4 xuất ra. Máy Windows không có ffmpeg/ffprobe: đọc box mp4 bằng script và giải mã lại trong Chromium (`<video>` + canvas, `decodeAudioData`).

## 8. Phong cách làm việc với người dùng
- Trả lời ngắn, rõ, bằng tiếng Việt. Khi giao: bảng "đã thêm / chỗ chỉnh" và giới hạn thật.
- Người dùng nhờ "viết thành prompt": viết prompt gọn trong khối code, nêu chỗ phải tự hiểu, rồi **chờ xác nhận**.
- Mơ hồ thì nêu cách hiểu ngắn gọn và hỏi.
- Đề xuất thêm ý hay, nhưng không tự làm khi chưa được đồng ý.
