# CODE INDEX (tự sinh từ source, không chỉnh tay)
Danh sách hàm/biến cấp cao nhất theo từng file module trong `src/modules/` và phần nền `src/base/app_v5.html` (các đoạn không bị patch.py thay thế).

## src/modules/actors.js (33 dòng, 4 KB)

`PEDSTYLE`, `headTop`, `MODEL.ped`, `MODEL.bike`, `hazardOn`, `sigOf`, `blinkRate`, `blinkLit`, `drawVehicle`

## src/modules/areas.js (124 dòng, 16 KB)

`ROT`, `AREA`, `hash`, `rng`, `newArea`, `toLocal`, `hitArea`, `footprint`, `gateLocal`, `drawParking`, `drawBuilding`, `drawArea`, `drawLampPost`, `gantryAlongX`, `gantryPoint`, `gantryLamp`, `ICONS`, `newPanel`, `newGantry`, `gantryAuto`, `drawPanelBoard`, `drawGantry`, `boxHit`, `roadBox`, `cityFill`

## src/modules/audio2.js (39 dòng, 5 KB)

`HORNS`, `hornCfg`, `blinkCfg`, `HORNDEF`, `synth`, `playHorn`, `playFx`, `playBlink`, `blinkWanted`, `previewSound`, `cueAudio`, `cueBlink`

## src/modules/camera.js (18 dòng, 2 KB)

`camCfg`, `CAMMODE`, `camRT`, `camCueAt`, `camTarget`, `camPose`, `camReset`, `camSnap`, `camStep`, `followedId`

## src/modules/camfx.js (29 dòng, 3 KB)

`camFxDef`, `pad2`, `camClock`, `trackTrails`, `drawCamFx`, `playCamSound`

## src/modules/env.js (51 dòng, 6 KB)

`envCfg`, `DARK`, `envDark`, `envSpeed`, `envBR`, `envGap`, `lightsOn`, `frac`, `lightningAt`, `envC`, `frontPt`, `cone`, `blob`, `lampHead`, `coneLen`, `drawEnv`, `cueEnv`

## src/modules/events.js (164 dòng, 20 KB)

`migrate`, `keepLib`, `changed`, `stop`, `lastTrace`, `NONNEG`, `download`, `fit`, `fitStart`, `endRec`, `ptrs`, `world`, `r1`, `objRank`, `hitObj`, `pickObj`, `roadAt`, `dirAt`, `DEG`, `placeTool`, `up`, `KM`, `toggleSig`, `honk`, `seen`

## src/modules/export.js (97 dòng, 9 KB)

`exporting`, `MX`, `MATRIX`, `mp4Mux`, `toU8`, `sceneQuiet`, `exportBusy`

## src/modules/extra.js (56 dòng, 7 KB)

`crashCfg`, `crashes`, `playCrash`, `detectCrash`, `crashShake`, `drawCrash`, `crashPanel`, `pvKey`, `pvBtn`, `titleCfg`, `titlePanel`, `popPresets`, `savePresets`, `presetUI`, `MODEL.army`, `beam`, `blinkPts`

## src/modules/extra2.js (33 dòng, 5 KB)

`HIST`, `histSnap`, `histQueue`, `histCommit`, `histBtns`, `histApply`, `undo`, `newZoom`, `zoomPath`, `drawZooms`, `zoomPanel`

## src/modules/law.js (139 dòng, 9 KB)

`LAWTEXT`, `LAW`, `LAW_NAMED`, `lawEntry`, `LAWNOTE`

## src/modules/more.js (19 dòng, 1 KB)

`SOLID`, `objHalf`, `pushOutScene`, `shiftForMedian`, `recCfg`, `recStop`

## src/modules/popups.js (40 dòng, 5 KB)

`PTHEME`, `newPopup`, `popClosed`, `popStart`, `popTrackEnd`, `popActive`, `popSigns`, `popLawText`, `wrapLines`, `F`, `popLayout`, `popCard`, `drawPopups`

## src/modules/prio.js (53 dòng, 5 KB)

`PRIO`, `isPrio`, `PRIOCOL`, `SIRENS`, `SIRCYC`, `sirenCfg`, `sirenOn`, `beaconOn`, `sirenCache`, `sirenBuf`, `sirenId`, `playSiren`, `sirCycle`, `cueSiren`, `resumeLoops`, `lightbar`, `MODEL.police`, `MODEL.ambulance`, `MODEL.fire`, `drawBeaconGlow`

## src/modules/render.js (62 dòng, 7 KB)

`drawScene`, `drawTop`, `drawEdit`, `wrap`, `drawTitle`, `drawFlash`, `overlay`, `out`, `framed`, `popView`, `renderVideo`, `camZ0`, `followCam`, `render`

## src/modules/roads.js (66 dòng, 8 KB)

`medH`, `hw`, `roadDef`, `YELLOW`, `roadCuts`, `roadSegs`, `approachZone`, `nearJunction`, `openings`, `medSegs`, `busBand`, `centerAllows`, `laneSolidAt`, `roadText`, `roadMoto`, `drawMedian`, `hatchRect`, `drawRoads`

## src/modules/signals.js (98 dòng, 9 KB)

`DIRN`, `DIRV`, `dirKey`, `is4w`, `lamp`, `newHead`, `MAINMODE`, `ARRMODE`, `mod`, `lampState`, `headStates`, `effState`, `CTRL`, `buildCtrls`, `turnOf`, `setback`, `stopDist`, `LC`, `lampColor`, `countBox`, `bulb`, `arrowIcon`, `pedIcon`, `drawHead`, `drawSignals`, `tapSignal`, `storeHead`

## src/modules/templates.js (79 dòng, 8 KB)

`putSign`, `putArea`, `putArrow`, `own`, `baseScene`, `tplCity`, `tplBoulevard`, `tplParking`, `tplPriority`, `TEMPLATES`, `buildTemplate`, `loadTemplate`

## src/modules/timeline.js (38 dòng, 5 KB)

`tlC`, `TLROWS`, `tlLabelW`, `tlLen`, `tlX`, `tlDraw`, `tlHit`, `tlPos`, `tlGet`, `tlSet`, `tlScrub`, `tlUp`

## src/modules/ui.js (181 dòng, 35 KB)

`TABS`, `binds`, `bind`, `field`, `select`, `btn`, `row`, `redo`, `mut`, `openSec`, `sec`, `SIG`, `OBJ`, `objName`, `DEFSPEED`, `carPanel`, `roadPanel`, `findSign`, `ctrlName`, `gantryPanel`, `objPanel`, `toolBtn`, `mapPanel`, `COLN`, `lampEditor`, `headEditor`, `lightPanel`, `popQ`, `popupFromSign`, `popSignResults`, `popupPanel`, `cameraPanel`, `soft2`, `camRefresh`, `addCue`, `sndFiles`, `soundPanel`, `filePanel`, `recPanel`, `PANELS`, `ui`

## src/base/app_v5.html — các khối (marker) theo thứ tự

- cảnh mẫu
- hình học đường & đèn
- đường đi của xe
- mô phỏng
- vẽ
- mô hình xe (đầu xe hướng lên, đơn vị mét): bánh vẽ trước, thân xe che lên
- biển báo (danh mục theo QCVN 41:2024/BGTVT)
- hình vẽ cho toàn bộ danh mục
- hiệu ứng đi theo xe
- âm thanh
- bảng điều khiển
- chuột, cảm ứng, bàn phím

Hàm/biến cấp cao nhất trong bản nền: `LW`, `$`, `uid`, `clamp`, `esc`, `TYPES`, `P`, `V`, `demo`, `say`, `hw`, `inters`, `approaches`, `lightState`, `DS`, `AXLE`, `wrapA`, `pathCache`, `buildPath`, `at`, `frontOff`, `pathOf`, `wheelBase`, `placeOnStart`, `followPath`, `T`, `keys`, `reset`, `mainSim`, `ahead`, `stepAuto`, `stepManual`, `violate`, `corners`, `overlap`, `judge`, `step`, `cam`, `rr`, `line`, `drawRoads`, `drawObj`, `VIEW`, `shade`, `qp`, `tyre`, `paint`, `body`, `shell`, `lamps`, `wheels`, `MODEL`, `shiftY`, `drawVehicle`, `recSteer`, `turnWheel`, `wantsSpeed`, `speedTags`, `LC`, `drawLights`, `drawScene`, `wrap`, `overlay`, `out`, `render`, `last`, `loop`, `renderSmooth`, `SIGN_GROUPS`, `CATALOG`, `SIGNS`, `norm`, `RED`, `poly`, `disc`, `stroke`, `arr`, `txt`, `ring`, `slash`, `blue`, `tri`, `square`, `car`, `truck`, `bus`, `bike`, `man`, `A`, `banned`, `limit`, `endSign`, `endBars`, `twoCars`, `warn`, `arrowW`, `DRAW`, `DEFVAL`, `signDef`, `signKey`, `signCode`, `imgCache`, `userImg`, `hasArt`, `paintSign`, `thumbCache`, `thumb`, `drawSign`, `GUESS`, `GREEN`, `put`, `at2`, `wheel`, `ell`, `IC`, `icon`, `circ`, `tw`, `box`, `plate`, `lines`, `tile`, `uturn`, `turnU`, `W2`, `ic`, `L`, `flip`, `tilt`, `zig`, `narrowL`, `cross`, `pri`, `upW`, `bend`, `gate`, `train`, `water`, `cliffR`, `rock`, `dual`, `xrail`, `obst`, `wa`, `bs`, `RA`, `pass`, `R403`, `road`, `R412`, `lane`, `town`, `zone`, `noPark`, `tunnel`, `sq`, `deadEnd`, `uw`, `busLane`, `guide`, `whiteTri`, `steps`, `info`, `wrench`, `scale_`, `pump`, `cup`, `cutlery`, `bed`, `umbrella`, `tent`, `motorway`, `PLACES`, `inter`, `loops`, `sp`, `pt`, `both`, `SD`, `prio`, `ex`, `exV`, `merge`, `obs`, `VNAME`, `vn`, `vname`, `signUI`, `plain`, `review`, `flag`, `signList`, `signGrid`, `reviewText`, `signPanel`, `readImg`, `allKeys`, `FXT`, `runFx`, `allFx`, `addRunFx`, `backOut`, `activeFx`, `carBox`, `brackets`, `bigMark`, `drawFx`, `AC`, `buffers`, `audioInit`, `loadAudio`, `synth`, `playBuf`, `playFx`, `playTrack`, `stopAudio`, `startAudio`, `cueAudio`, `seek`, `sndOptions`, `fxPanel`, `soundPanel`, `addAudioFiles`, `fxClick`, `TABS`, `field`, `select`, `binds`, `SIG`, `OBJ`, `ui`, `keepLib`, `changed`, `stop`, `lastTrace`, `download`, `fit`, `endRec`, `ptrs`, `world`, `r1`, `up`, `KM`, `toggleSig`, `honk`, `seen`

## Bổ sung 05/12/2026 (lần 34, viết tay)
- `src/modules/extra3.js`: `GROUND_DEF`, `groundCol`, `ARROWK`, `objOn`, `objTimeFields`, `newCut`, `cutGone`, `vGone`, `cutStep`, `cutFade`, `drawCut`, `cutPanel`, `migrate3`; thêm `SIGNS` `S.RP`, `DRAW.srp`, `ARROWSTY` (lần 39), `LAW.srp`; `S.RP2` (lần 37: xe 02 bánh rẽ phải khi đèn đỏ).
- `popups.js`: `popLayoutDark`, `PTHEME.dark`, `CHPAL`, `chPal` (lần 36: kiểu `chSai`, `chDung`, `chHoi`, `chSang`). `roads.js`: `laneN`, `hwS`, `slipCorners`, `slipSide`, `slipRoad` (lần 35; `drawNarrow` đã bỏ). `areas.js`: `AREA.island`, `islandPts`, `drawIsland`. `yield.js`: `arrowYield`.

## Bổ sung 08/12/2026 (lần 52, viết tay)
- `src/modules/doorfall.js` (ghép sau lawfx.js, trước ui.js): `DOORDEF`, `FALLDEF`, `twoWheel`, `fourWheel`, `doorList`, `doorU`, `doorGeo`, `doorDir`, `localToWorld`, `doorBoxes`, `drawDoors`, `fallCfg`, `fallStep`, `riderBox`, `riderCrash`, `drawFallen`, `drawLook`, `brakeBuf`, `brakeSound`, `cutSounds`, `drawRedFlash`, `doorFallUI`; thêm `FXT.look`.
- Hàm bị bọc (gán lại) trong doorfall.js: `boxesOf`, `drawVehicle`, `step`, `drawFx`, `drawCut`, `playFx`. `ui.js` gọi `doorFallUI(v)` trong bảng xe, sau ô "Ẩn lúc".
- `src/modules/reverse.js` (ghép sau doorfall.js, trước ui.js): `REVDEF`, `revCfg`, `revOn`, `revStep`, `revBeepBuf`, `revSound`, `drawRevLamps`, `drawRevTags`, `revUI`. Bọc `step`, `drawVehicle`, `drawFx`, `doorFallUI`.
- `src/modules/rotate.js` (ghép sau reverse.js, trước ui.js): `ROTSTEP`, `rotOk`, `rotNorm`, `rotBy`, `rotUI`, `rotHandle`, `rotActive`, `rotSel`, `drawRotHandle`, `rotDrag`. Bọc `drawSign`, `drawEdit`; bộ nghe pointerdown/move/up trên `cv`. `objPanel` (ui.js) gọi `rotUI(o)`.
- `src/modules/casebar.js` (sau rotate.js): `CASEDEF`, `caseCfg`, `caseSegs`, `drawCaseBar`, `caseBarUI`. Bọc `drawCut`, `migrate`, `cutPanel`.
- `src/modules/ramp.js` (sau roundabout.js): `AREA.ramp`, `rampDeg`, `rampPts`, `rampOff`, `rampLine`, `drawRamp`, `drawRampGore` (kèm đảo cỏ), `rampWorld`. Bọc `drawArea`, `hitArea`, `footprint`.
- `src/modules/decor.js` (sau ramp.js): `AREA.rail`, `AREA.field`, `drawRail`, `drawField`, `treeK`; `AREA.lamp.d.arms`. Bọc `drawArea`, `hitArea`, `footprint`, `drawLampPost`, `drawLampShadow`, `drawObj`, `drawTreeShade`, `objPanel`.
- `src/modules/merge.js` (sau decor.js): `AREA.merge`, `mNum`, `mergeGeo`, `mergeOff`, `mLine`, `mRail`, `drawMerge`, `mergeBox`. Bọc `drawArea`, `hitArea`, `footprint`.
- `src/modules/roundabout.js` (sau casebar.js): `AREA.roundabout`, `rbR`, `drawRoundabout`. Bọc `drawArea`, `hitArea`, `footprint`.

## Bổ sung 19/12/2026 (lần 117–118, viết tay)
- `src/modules/caption.js` (sau thayhieu.js, trước ui.js): `CAPTIONS`, `CAPNT`, `capNT`, `soBai`, `laBaiTH`, `baiNay`, `baiTen`, `capLay`, `chepTay`, `capChep`, `capNut`. Dữ liệu do `captions()` trong `patch.py` sinh.
- `quang.js`: `drawQuang`, `quangPanel`, `quangUI` bỏ qua khi ở kênh Thầy Hiếu (`thOn()`), lần 119.
- `thayhieu.js`: `theMo` (độ đậm nền thẻ tốc độ, lần 120), dùng trong `style_dongho_chu.js` và `speedTags` gốc (`patch.py`). Bọc `cutFade` để ẩn thẻ "TRƯỜNG HỢP n" lúc chuyển cảnh (lần 121).
- `wind.js`: `windGach` (vệt gió "Gạch gió rời" của kênh Thầy Hiếu, lần 123); `windLines`, `windLevel` rẽ theo `thOn()`.
