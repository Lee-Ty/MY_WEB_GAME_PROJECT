# 03 — KIẾN TRÚC KỸ THUẬT

## Tổng quan
- Một file HTML duy nhất: CSS và JS nhúng sẵn, không có thư viện ngoài, không cần mạng. Vẽ bằng Canvas 2D; âm thanh bằng WebAudio; xuất video bằng WebCodecs kèm bộ ghép MP4 tự viết.
- `'use strict'`, mọi thứ là biến và hàm toàn cục trong một thẻ `<script>`. Không có class nào; dữ liệu là object JSON thuần.
- Kích thước bản mới nhất: khoảng 290 KB.

## Cách dựng file (QUAN TRỌNG)
`app.html` **không được sửa tay**. File được sinh ra như sau:
1. `src/base/app_v5.html` là bản nền.
2. `src/build/patch.py` đọc bản nền rồi lần lượt:
   - `sub(old,new)`: thay chuỗi chính xác (báo lỗi nếu không tìm thấy);
   - `cut(start,end,new)`: thay cả một khối giữa hai mốc;
   - sửa CSS, HTML thanh công cụ, `TYPES`, `AXLE`, `buildPath`, `followPath`, `reset`, `ahead`, `stepAuto`, `stepManual`, `judge`, `step`, âm thanh, hiệu ứng...;
   - **thay** phần từ `/* ---------- bảng điều khiển ---------- */` tới `</script>` bằng nội dung các module ghép theo thứ tự:
     `law.js, signals.js, roads.js, areas.js, actors.js, camera.js, popups.js, audio2.js, env.js, prio.js, camfx.js, extra.js, extra2.js, more.js, export.js, timeline.js, ui.js, templates.js, events.js`;
   - `render.js` được chèn bằng `cut(...)` thay cho khối vẽ cũ (từ `const LC=...drawLights` tới `let last=performance.now()`).
3. Kết quả là `app.html` và `combined.js` (phần script, dùng để `node --check`).

**Quy trình sửa:** sửa module (hoặc thêm `sub` vào patch.py) → `python3 patch.py` → `node --check combined.js` → chạy test → copy `app.html` ra làm bản giao. Khi thêm module mới, phải thêm tên vào danh sách ghép trong patch.py.

## Các khối của bản nền (app_v5.html), theo thứ tự
`cảnh mẫu` (TYPES, P(), V(), demo(), nạp S từ localStorage 'saban1', save(), say()) → `hình học đường & đèn` (inters, approaches, lightState) → `đường đi của xe` (DS, AXLE, wrapA, pathCache, buildPath, at, frontOff, pathOf, wheelBase, placeOnStart, followPath) → `mô phỏng` (T, sim, playing, mode, follow, events, flash, recording, APS, keys, userSig, reset, mainSim, ahead, stepAuto, stepManual, violate, corners, overlap, judge, step) → `vẽ` (cam, tab, sel, tool, rr, line, drawObj) → `mô hình xe` (VIEW, shade, qp, tyre, paint, body, shell, lamps, wheels, MODEL.car/moto/truck/bus, shiftY, recSteer, turnWheel) → popup tốc độ (wantsSpeed, speedTags) → [render.js chèn vào đây] → loop, renderSmooth → `biển báo` (SIGN_GROUPS, CATALOG, SIGNS, norm, các hàm vẽ biển, paintSign, thumb, drawSign, vname, signUI, signPanel, signFiles) → `hiệu ứng đi theo xe` (FXT, runFx, allFx, addRunFx, activeFx, drawFx) → `âm thanh` (AC, master, recDest, buffers, synthCache, audioInit, loadAudio, playBuf, playTrack, stopAudio, startAudio, seek, fxPanel, addAudioFiles, fxClick) → [các module].

## Vai trò từng module (`src/modules/`)
| File | Nội dung chính |
|---|---|
| law.js | `LAWTEXT` (mỗi dòng "mã\|nội dung"; dòng có `~` là viết theo tên biển), `LAW`, `lawEntry(d,v)` → {text, src: ref/name/edit/none}, `LAWNOTE`. Cần `norm` và `SIGNS` có trước. |
| signals.js | Hệ đèn: `lamp`, `newHead`, `MAINMODE`, `ARRMODE`, `lampState`, `headStates`, `effState`, `CTRL`/`buildCtrls`, `turnOf`, `setback`, `stopDist`, `drawHead`, `drawSignals`, `tapSignal`, `storeHead`, `dirKey`, `DIRN`, `DIRV`, `is4w`. |
| roads.js | `medH`, `hw`, `roadDef`, vạch tim/làn/dừng/buýt, dải phân cách, `drawRoads`, `centerAllows`, `laneSolidAt`, `busBand`, `openings`, `roadCuts`, `roadText`. |
| areas.js | `AREA` (vạch vùng, trạm buýt, bãi xe, lối rẽ, tòa nhà, cột đèn), `newArea`, `hitArea`, `footprint`, `drawArea`, giá long môn (`newGantry`, `newPanel`, `gantryAuto`, `drawGantry`, `gantryPoint`, `gantryLamp`), `cityFill`, `rng`, `hash`. |
| actors.js | `MODEL.ped`, `MODEL.bike`, `PEDSTYLE`, `hazardOn`, `sigOf`, `blinkLit`, **`drawVehicle`** (bản đang dùng). |
| camera.js | `camCfg`, `CAMMODE`, `camCueAt`, `camTarget`, `camPose`, `camReset`, `camSnap`, `camStep`, `followedId`. |
| popups.js | `PTHEME`, `newPopup`, `popActive`, `popLawText`, `popLayout`, `popCard`, `drawPopups`, `popRects`. |
| audio2.js | `HORNS`, `HORNDEF`, `hornCfg`, `blinkCfg`, **`synth`** (mọi tiếng tự tạo), `playHorn`, `playFx`, `playBlink`, `cueAudio`, `cueBlink`, `previewSound`. |
| env.js | Thời tiết: `envCfg`, `envSpeed`, `envBR`, `envGap`, `lightsOn`, `drawEnv` (lớp tối vẽ ở 0,4 độ phân giải rồi đục lỗ theo đèn; mưa; chớp), `cueEnv`, `h1`. |
| prio.js | Xe ưu tiên: `PRIO`, `isPrio(type hoặc vehicle)`, `SIRENS`, `sirenCfg`, `sirenBuf`, `cueSiren`, `resumeLoops`, `lightbar`, `MODEL.police/ambulance/fire`, `drawBeaconGlow`, `beaconOn`, `sirenOn`. |
| camfx.js | Camera phạt nguội: `camFxDef`, `trackTrails`, `drawCamFx`, `playCamSound`; thêm `FXT.cam`, `FXT.siren`. |
| extra.js | Va chạm (`crashCfg`, `detectCrash`, `drawCrash`, `crashShake`), `pvBtn` (nút Xem thử/Dừng), `titleCfg`, `titlePanel`, mẫu vị trí popup (`popPresets`, `presetUI`), `MODEL.army`, `beam` (đèn pha hình thang), `blinkPts`. |
| extra2.js | Hoàn tác/làm lại (`HIST`, `histSnap`, `histQueue`, `histCommit`, `undo`, `redo_`), khung phóng to (`newZoom`, `drawZooms`, `zoomPanel`). |
| more.js | `pushOutScene`, **`shiftForMedian(r,beforeMed,beforeHW)`** (bản đang dùng), `recCfg`, `recStop`. |
| export.js | Xuất MP4 từng khung: `mp4Mux`, `exportVideo`, `renderAudio`, `sceneQuiet`, `capture`. |
| timeline.js | Thanh thời gian: `tlDraw`, kéo thả, tua. |
| ui.js | Toàn bộ bảng điều khiển: `TABS`, `field`, `select`, `btn`, `sec`, `carPanel`, `mapPanel`, `roadPanel`, `gantryPanel`, `objPanel`, `lightPanel`, `headEditor`, `popupPanel`, `cameraPanel`, `soundPanel`, `filePanel`, `recPanel`, `PANELS`, `ui()`. |
| templates.js | Map mẫu: `tplCity`, `tplBoulevard`, `tplParking`, `tplPriority`, `TEMPLATES`, `buildTemplate`, `loadTemplate`, `findSign`. |
| events.js | `migrate`, `keepLib`, `changed`, `stop`, xử lý sự kiện của bảng, thanh công cụ, quay trực tiếp, chuột/cảm ứng/bàn phím, `placeTool`, `pickObj`, khởi động. |
| render.js | `drawScene`, `drawTop`, `drawEdit`, `drawTitle`, `drawFlash`, `renderVideo`, `followCam`, `render`, `framed`, canvas `out` 1080×1920. |

Các file trong `src/legacy_modules/` (art.js, cars.js, fx.js, models.js, motion.js, signs.js, fix.py, names.py) là bản nháp của các giai đoạn trước và đã được gộp vào bản nền. **Không dùng khi dựng.**

## Vòng lặp và thứ tự xử lý
- `loop(now)`: cộng dồn thời gian thật, chạy `step()` theo bước `DT=1/60`, rồi `renderSmooth(u)` (nội suy vị trí cho mượt). Khi đang xuất từng khung (`exporting`) thì vòng này chỉ chờ.
- `step()`: lưu `o.pv`, `o.psp` → `T+=DT` → `cueAudio` → mỗi xe chạy `stepManual`, đứng yên nếu đã va chạm (`crashed`), hoặc `stepAuto` → `judge(xe chính)` → `detectCrash` → `popTrackEnd` → `camStep` → `cueBlink` → `cueSiren` → `cueEnv` → `trackTrails`.
- `reset()`: T=0, `APS=approaches()`, `CTRL=buildCtrls()`, xoá trạng thái popup và va chạm, dựng lại `sim`, `camReset()`. `seek(t)` = reset rồi chạy step nhanh tới t (`seeking=true` để không phát tiếng).

## Thứ tự lớp vẽ (quyết định mới nhất)
**Video và khung 9:16** (`renderVideo`): `drawScene` (đường → vạch, bãi xe, mũi tên → nhà, cây → cột đèn đường → người đi bộ → xe → biển báo → giá long môn) → `drawEnv` → `drawFx` → `drawCrash` → `speedTags` → **`drawTop` (đèn tín hiệu)** → `drawFlash` → `drawCamFx` → **`drawZooms` → `drawTitle` → `drawPopups`** (ba lớp trên cùng).
**Màn hình xem trước thường**: tương tự, nhưng không vẽ tiêu đề; có thêm `drawEdit`, dải báo lỗi, HUD tự lái; khung phóng to và popup vẽ cuối.

## Hệ toạ độ và quy ước
- Đơn vị mét; x sang phải, **y hướng xuống**; góc theo radian kiểu `atan2` (0 = sang phải, −π/2 = đi lên).
- Đi bên phải: trên đường dọc, xe đi lên dùng nửa x > tim; trên đường ngang, xe sang phải dùng nửa y > tim.
- `LW=3.5` (rộng làn), `CW=4.5` (khoảng đi bộ), `hw(r)=lanes*LW+.4+medH(r)` là nửa bề rộng mặt đường.
- Giao lộ có khoá `"<id đường dọc>_<id đường ngang>"`, tự sinh khi một đường dọc cắt một đường ngang.
- Camera: `{x,y,z}`, z là số pixel trên 1 mét (với video tính theo bề ngang 1080).

## Cấu trúc dữ liệu dự án `S` (JSON lưu file)
Xem ví dụ đầy đủ trong `data/samples/*.json`.
```text
title, titleDur, titleStyle{pos,dx,dy,size}, tip (cũ: được chuyển thành popup)
mainId
roads[]: {id,dir:'v'|'h',c,a,b,lanes,solid, center,centerNear,lane,median,medW,medStyle,medOpen,openW,stopStyle,boxLen,boxText,busA,busB,busLine,busFill}
lights{key}: {on,gv,gh,y,ar,off,num,box, heads?{up|down|left|right: head}}
   head: {main:lamp,L:lamp,S:lamp,R:lamp,style:'3'|'2'|'1'|'ped',orient:'v'|'h',ox,oy,hide,dark:'dark'|'red'}
   lamp: {mode,g,y,r,off,num,plan:[{t,c:'G'|'Y'|'R'|'F'|'X'}]}
objs[]: {id,k,x,y,r,...}  k = tree|house|S|L|R|SL|SR|sign|signal|gantry|yellowbox|chevron|crosswalk|roadtext|busstop|parking|driveway|building|lamp; gen:true = do "Tạo cảnh phố" sinh
   sign: {sid,variant,value,plate,size}; signal: {dir,width,head,line,ctrl}
   gantry: {dir,span,alpha,arch,stopBack,ctrl,panels:[{u,kind:'lane'|'sign'|'text',icons,arrow,sid,variant,value,text,bg,w,h,light:'none'|'own'|<khoá CTRL>,head}]}
vehicles[]: {id,name,type,color,start,pts:[{x,y,v,wait,sig}],obey,keep,end:'stop'|'hide',rec,recHz,fx[],style,showSpeed,
             blinkRate,blinkGlow,blinkSound,hazAlways,hzIcon,lights:''|'on'|'off',beacon:'on'|'auto'|'off',prio,skid:'on'|'off',skidFrom,skidTo,brakeAt,brakeTo}
   rec: mỗi dòng [x,y,h,tốc độ m/s,sig,góc lái,còi]; recHz=60 (bản ghi cũ không có recHz thì là 20 Hz)
   fx: {type:focus|x|v|horn|hazard|cam|siren,t,dur,snd, (cam: loc,when,snap,label,verdict,dots)}
   fx type look (08/12/2026): {type:'look',t,dur,side:'left'|'right',snd?}: hình nón tầm nhìn quét từ ghế lái ra phía sau + con mắt; không có snd thì im lặng
   door (08/12/2026, xe 4 bánh): [{t,side:'left'|'right',pos:'front'|'rear',open,hold,angle,hit,warn}]  t=0 là không mở; open = giây mở hết (cũng là giây đóng); hold = giây giữ mở; angle = độ mở; hit = cánh cửa là vật va chạm; warn = viền đỏ nhấp nháy khi vừa mở
   fall (08/12/2026, moto/bike): {mode:'off'|'crash'|'time',t,dx,dy,slide,spin,rider}  crash = ngã ngay khi va chạm, time = ngã lúc t; người văng (dx,dy) m theo toạ độ bản đồ trong slide giây, xoay spin nửa vòng, xe trượt 30% quãng đó; rider = màu áo; người nằm trên đường vẫn là vật va chạm
   (không có door/fall = tắt, file cũ mở như cũ; mã ở doorfall.js)
popups[]: {id,on,t,dur,atEnd,pos:'auto'|'bottom'|'middle'|'top',dx,dy,wpct,theme,title,signs:[{sid,variant,value}],law,autoLaw,body,size,bar}
popupsOn, popPresets[]: {name,pos,dx,dy,wpct,size}
zooms[]: {id,on,t,dur,target:'point'|<vehicle id>,x,y,mag,shape:'circle'|'rect',size,px,py,color,line,caption}
camera: {zoom,offY,vid,cues:[{t,mode,vid,zoom,x,y,trans}]}
view: {speed,speedOn,speedScale,actorScale,hornAlpha,lightScale,numScale,frame916,followId,autoX,flash:'on'|'off'}
map: {tiles,autoScene}
env: {time:'day'|'dusk'|'night',rain:'none'|'light'|'heavy',lights,lamps,windows,signGlow,slow,rainSound,rainVol,thunder}
rec: {from,to,restart,fps,rate}
crash: {on,strength,shake,stop,avoid,sound,vol}
horns{type:id}, siren{police,ambulance,fire,army,vol}, blink{sound,who,vol}, sfx{focus,x,v,cam}, tracks[]: {a,t,vol,loop}
cuts[]: {id,t,fade,clear,label, style?:'redflash' (chớp đỏ trước khi tối), snd?:'brake' (phanh rít, phát 0,5 s trước lúc bắt đầu tối)}  (style/snd thêm 08/12/2026)
audio{id:{name,data:dataURL base64}}, signImg{signKey:dataURL}, custom[] (biển tự tạo, nhóm X), review{signKey:{s:'ok'|'bad',note}}, lawEdit{signKey:text}
```
Giá trị mặc định thật (lấy từ app) nằm trong `data/constants_snapshot.json`. Lưu ý: phần `env` trong file đó được chụp khi đang mở map mẫu ban đêm. Mặc định thật trong mã là `time:'day', rain:'none'`.

## Quy tắc xử lý dữ liệu
- `migrate()` chạy khi khởi động, khi mở file, khi mở map mẫu hoặc cảnh mẫu, và khi hoàn tác. Hàm này bổ sung mặc định (popups, zooms, env, rec, siren, crash, titleStyle, mẫu vị trí...), chuyển `S.tip` cũ thành popup hiện ở cuối, bỏ `S.sfx.horn` cũ, gọi `roadDef` cho từng đường.
- `keepLib(n)` giữ thư viện khi đổi cảnh: audio, sfx, horns, blink, siren, popPresets, signImg, custom, review, lawEdit, view.
- `save()`: ghi `localStorage['saban1']` sau 300 ms. Cùng lúc xếp hàng ghi lịch sử hoàn tác (`histQueue`, 350 ms, tối đa 50 bước, **không gồm audio và signImg**).
- Các khoá localStorage khác: `sabanTl` (ẩn/hiện thanh thời gian), `sabanTitle` (vị trí tiêu đề mặc định), `sabanPopPresets` (mẫu vị trí popup).
- Mở file JSON bắt buộc có `roads`, `vehicles`, `objs` là mảng và có `lights`; lỗi thì quay về cảnh cũ.
- Ô nhập số: các khoá `v, wait, start, y, solid, g` không âm; `gv, gh` ≥ 1.
- Khoá biển: `signKey(d,variant)` = `norm(code+variant)` (chữ thường, bỏ dấu chấm và khoảng trắng).
- Mỗi ô chỉnh lưu một bộ `[obj,key,type,after]` trong `binds`. Có `after` thì chỉ lưu nhẹ, không đưa cảnh về giây 0; không có thì `stop(); changed()` (lưu, reset, vẽ lại bảng).
- Đèn ngã tư chỉ lưu đầu đèn riêng (`L.heads[dir]`) khi người dùng chỉnh (`storeHead`).

## Âm thanh
- `AC` (AudioContext) → `master` → loa, và `recDest` (MediaStreamDestination) để quay trực tiếp. `recDest` có thêm dao động 40 Hz rất nhỏ để luồng Opus không bị đứt khi im lặng.
- Khi xuất từng khung, `playBuf` không phát mà ghi vào `capture` (thời điểm, offset, độ dài, âm lượng, lặp). Xong thì dựng lại bằng `OfflineAudioContext` và mã hoá bằng `AudioEncoder` (ưu tiên AAC, không có thì Opus kèm `dOps` và `edts` để bù preskip).

## Xuất video
- `exportVideo()`: mỗi khung gọi `renderVideo` vào canvas `out` → `VideoFrame` → `VideoEncoder` (H.264 avcC, khung khoá mỗi 2 giây) → chạy 1 (60 hình/giây) hoặc 2 (30 hình/giây) bước mô phỏng. Tự dừng ở `rec.to`, hoặc khi `sceneQuiet()` được 1,2 giây, tối đa 150 giây.
- `mp4Mux(V,A)`: tự ghép MP4 (ftyp, moov trước mdat, stts, stss, ctts, stsc, stsz, stco, avc1/avcC, mp4a/esds hoặc Opus/dOps).
- Quay trực tiếp: `MediaRecorder` trên `out.captureStream(60)` cộng track âm thanh của `recDest`; ưu tiên mp4 (avc1 + mp4a), không có thì webm.

## Kiểm thử (thư mục `tests/`, Python Playwright + Chromium có sẵn)
| Script | Kiểm tra |
|---|---|
| smoke.py | Mở mọi tab; chạy 45 giây cho cảnh mẫu và 3 map mẫu; không lỗi, không va chạm; chụp ảnh. |
| uit.py | Bấm thật từng mục trong bảng (đường, vật, giá long môn, đèn, popup, camera, âm thanh, xe, luật biển, lưu/mở, tự lái, điện thoại). |
| beh.py | Các tình huống luật: làn chờ, mũi tên, vượt đèn đỏ, vạch tim, dải phân cách, làn buýt, vạch liền, mắt võng, xương cá, nhường người đi bộ, đèn người đi bộ, đèn thủ công, đèn nằm trên xe. |
| cmp.py, man7.py | Độ mượt và độ trượt bánh (so với app_v4), phát lại lượt lái. |
| t7.py | Hiệu ứng, âm thanh, tự lái, phát lại còi, quay trực tiếp, lưu/mở. Cần `helpers/beep.wav`. |
| rec8.py | Quay trực tiếp, đo nhịp tiếng xi nhan so với mô phỏng. |
| exp.py | Xuất MP4 từng khung qua giao diện (tham số: mẫu, từ, đến, fps, tên tệp). |
| t8–t12.py | Đêm mưa, xe ưu tiên, thanh thời gian, popup, cảnh vật, va chạm, kéo popup, mẫu vị trí, hoàn tác, Space, khung phóng to. |
| test.py, t2–t6.py | Bài kiểm tra các giai đoạn đầu. Một số bài cần mở sẵn mục thu gọn: thay `openSec` thành `['road','objsel','add','sigsel','signs','phase']` trước khi chạy. |
| compat.py | Mở cảnh của bản cũ (app_v5) bằng bản mới; đo thời gian vẽ. |
| shots.py, prof*.py, codec.py, last.py, sheet7.py, demo7.py, dbg.py, audchk.py | Chụp ảnh, đo hiệu năng, kiểm tra codec, trang tổng hợp xe, video mẫu. |

Các script mở `app.html` trong thư mục hiện tại. Hãy chạy chúng trong thư mục dựng (build).
