# DEVELOPMENT LOG

Theo tài liệu gốc, giai đoạn 0–7 đều diễn ra ngày 29/11/2026 (giờ Việt Nam). Phần đầu cuộc trò chuyện gốc chỉ còn qua bản tóm tắt, nên giai đoạn 1 ít chi tiết. Chỗ chưa chắc chắn ghi "chưa xác nhận".

## Dòng thời gian
| Giai đoạn | Bản | Nội dung chính | Module mới |
|---|---|---|---|
| 0 | `deliverables/make.py` | Làm thử video bằng Python (PIL + ffmpeg) → `video_mau_chuyen_lan.mp4` | — |
| 1 | app_v1 → v3 | Web app cơ bản: chỉnh map, đèn có số đếm, lịch trình xe; biển báo QCVN 41:2024; PDF duyệt biển, chức năng duyệt ✓/✗. Chi tiết từng bản **chưa xác nhận**. | — |
| 2 | → v4 | Mô hình xe có góc lái; bật/tắt popup tốc độ | — |
| 3 | v4 → v5 | Theo video tham khảo `reference_from_user/5dea9ec7-…mp4`: bánh bị thân che; mô hình xe đạp và làm mượt Gauss (góc xoay tối đa mỗi khung 4,36° → 0,16°, trượt 2,3% → 0,001%); hiệu ứng highlight/✗/✓/còi; âm thanh | (gộp vào bản nền) |
| 4 | v5 → v6 | Nâng cấp lớn: còi theo loại xe; người đi bộ, xe đạp; camera; luật cho biển; mọi loại vạch; map thành phố, bãi xe; giá long môn; đèn luôn trên cùng; đèn riêng, mũi tên; popup có bố cục; tiếng xi nhan. **Bắt đầu kiến trúc `patch.py` + module.** | law, signals, roads, areas, actors, camera, popups, audio2, ui, templates, events, render |
| 5 | v6 → v7 | Tự dời cảnh vật; vị trí mẹo; khoảng quay; camera phạt nguội; xe ưu tiên; mưa và đêm; xuất 60 hình/giây từng khung; thanh thời gian; map mẫu "Xe ưu tiên, đêm mưa, phạt nguội" | env, prio, camfx, more, export, timeline |
| 6 | v7 → v8 | Va chạm tuỳ chỉnh (kèm tự phanh thử nghiệm); bảng hiệu sáng khi tối; đèn pha hình thang; Xem thử → Dừng; vị trí tiêu đề; xe quân sự; kéo popup; mẫu vị trí popup | extra |
| 7 | v8 → bản hiện tại | Tiêu đề, mẹo và khung phóng to nằm trên cùng; xi nhan xe máy nhỏ lại; quầng xi nhan đêm 70%; hoàn tác/làm lại; Space chạy/dừng; khung phóng to | extra2 |
| — | (phiên tiếp quản) | Lập `00_AI_MEMORY/` và `CLAUDE.md`. **Không đổi mã game.** | — |

## 28/12/2026 (lần 155): bài riêng 16 – 20 của Thầy Hiếu (dựng online) (bản trước lưu `history/app_v172.html`)
- Xe tự trôi dốc: `revLamp="off"`, `revTag="off"` để không sáng đèn lùi; xe đỗ và xe trôi là hai bản nối tiếp cùng chỗ (`troi` trong `th16.py`).
- Đèn vàng nhấp nháy: đặt `main.mode="flash"` cho cả bốn hướng của `light()` (`th20.py`).
- Camera bám xe đang vượt thì xe bị cắt đầu dễ ra khỏi khung: đổi sang cue `point` đi theo cả hai (`th19.py`).

## 28/12/2026 (lần 154): video 68 – 72 của kênh Chính (dựng online) (bản trước lưu `history/app_v171.html`)
- Dòng xe kẹt: mọi xe cùng tốc độ 5 km/h thì không chạm nhau; có một xe dừng vì va chạm thì cả dòng phải dừng theo (`dung_` của `ket_xe` trong `v69.py`).
- Xe máy của app luôn có người ngồi, chưa vẽ được cảnh dắt bộ: chọn chuyện khác.
- Ba xe trở lên phanh cùng lúc: đặt `squeal="off"` cho xe nền.

## 28/12/2026 (lần 153): video 56 bản 2, trường hợp 2 quay đầu trên cao tốc (dựng online) (bản trước lưu `history/app_v170.html`)
- `bien.py` dùng được trên máy cloud: thiếu phông Windows thì lấy Inter. Muốn đúng nét biển thì chép `signImg` từ file cũ (mẫu cuối `v56b.py`).
- Quay đầu xe máy trên cao tốc: tấp x 10,35, vòng trái tới x 6,1 rồi về 7,25; năm điểm vòng ở `r2` của `v56b.py`.

## 28/12/2026 (lần 152): thêm 10 tình huống: video 63 – 67, bài riêng 11 – 15 của Thầy Hiếu (dựng online) (bản trước lưu `history/app_v169.html`)
- Xe đỗ rồi lùi ra: nếu điểm thứ hai nằm phía đuôi ngay từ đầu thì app tưởng đó là hướng đầu xe, xe quay ngược và chạy tới. Phải nhích tới nửa mét trước (`lui()` trong `th11.py`).
- Xe đứng chờ rồi bẻ lái ra ngay: tách hai bản nối tiếp cùng chỗ (`r3`, `r3b` trong `th14.py`), không thì xe chéo ngay lúc còn đứng.
- `P(x, y, v)`: v là tốc độ của chặng đi TỚI điểm đó; tốc độ điểm đầu tiên không tính.
- Người và xe chỉ cần chạm mép là app báo va chạm: khách bước xuống xe buýt phải xuất phát ngoài thân xe.

## 28/12/2026 (lần 151): vẽ thêm hình trong app; video 55, 60, bài riêng 8, 9, 10 của Thầy Hiếu (dựng online) (bản trước lưu `history/app_v168.html`)
- Dừng hình giữa cảnh: `dong_bang()` trong `v60.py` lấy vị trí đúng giây đó (`vitri.py`), ẩn xe đang chạy (`hideAt`), thay bằng bản sao đứng yên. Không cần sửa app.
- Muốn xe húc vào vật mà vẫn có hiệu ứng va chạm: vật phải là một "xe" trong danh sách (chậu hoa là người đi bộ kiểu `chau`), vì app chỉ xét va chạm giữa các xe.
- `nhinCo` (guong.js) chỉ nhận kiểu gương; kiểu khung mới thì thêm vào danh sách loại trừ ở đó và ở `kiem_tra.py`.
- Vật mới bọc `drawArea`, `drawVehicle` phải nạp sau `style_*.js`.

## 28/12/2026 (lần 150): video 61, 62 và bài riêng 6, 7 của Thầy Hiếu (dựng online) (bản trước lưu `history/app_v167.html`)
- Cảnh đêm có một đoạn ngoài phố: sinh nhà cây xong thì bỏ vật `gen` ở đoạn đó (`loc()` trong `th7.py`), không thì đường tối vẫn có nhà và đèn đường.
- Bật pha: `fx("flash", mode="on")`; `bright="high"` trong phố có đèn đường thì cháy trắng cả khung, dùng `mid`.
- Gương nhìn sang làn cách hai làn (7 m) gần như không thấy xe: trường hợp đó dùng khung nhìn từ trên xuống.
- Xe đỗ sát lề trong cảnh tối phải đặt `lights="off"`, không thì cả dãy xe đỗ cùng bật đèn.

## 28/12/2026 (lần 149): video 58, 59 và bài riêng 5 của Thầy Hiếu (dựng online) (bản trước lưu `history/app_v166.html`)
- Vật `driveway`: `w` là chiều sâu vào trong (trục x), `len` là bề rộng cửa (trục y). Đặt nhầm thì xe đứng ra ngoài mặt nhựa.
- Xe đang đỗ mà có lịch trình đi ra: chặng đầu phải đi thẳng khoảng 2,5 m rồi mới đánh lái, không thì app làm mượt đường và vẽ xe chéo ngay lúc còn đỗ.
- Hai xe chính gần cụm đèn: dấu ✓ cho hiện muộn hơn, khi xe đã rẽ xong.

## 28/12/2026 (lần 148): video 56, bài riêng 4 (bản trước lưu `history/app_v165.html`)
- Chỗ tách nhánh dùng lại nguyên phần dựng lối ra của `v33.py` (`exec` phần trước "đường đi của hàng chờ"), chỉ đổi chữ và biển. Bảng hướng đi tự vẽ: `bang_huong` trong `v56.py`, dùng `chu_vua` để chữ không sát mép.
- Giá long môn đặt được biển có sẵn của app cạnh bảng tự vẽ: thêm một ô `sid='P.104'` vào danh sách `panels`.
- App luôn kẻ vạch dừng và vạch đi bộ ở ngã tư: xe dừng nhường phải có tâm cách tâm ngã tư ít nhất 11,6 m (đường 1 làn mỗi chiều), gần hơn là đè vạch đi bộ.

## 28/12/2026 (lần 147): video 57, bài riêng 2 (bản trước lưu `history/app_v164.html`)
- Quay đầu ba nhịp bằng `pts`: app làm mượt đường đi và tính hướng xe theo cầu trước, nên đặt điểm bằng tay thì lúc lùi bánh lệch 20 – 80°. Dò bằng `cong_cu_top6/do_duong_quay_dau.py`, kết quả nằm ở `QD` trong `v57.py`; dùng lại thì dời cả bộ điểm, đừng sửa lẻ.
- `kiem_tra.py` báo bánh lái lệch đúng một khung hình lúc đổi chiều: xê giờ đạp phanh 0,03 giây (`doi` của `quay_dau`).
- Cảnh mưa: đặt `env` `slow=False` để tốc độ, mốc giờ đúng như lịch trình; `time='dusk'` thì thấy rõ ai bật đèn, ai không. Xe không bật đèn: `lights='off'`.
- Bám camera mà không để xe ở giữa khung: cho camera bám một xe khác chạy cùng tốc độ ở làn trái, chỉnh `S.camera.offY` (âm = xe được bám nằm trên tâm khung).

## 27/12/2026 (lần 146): video 54, bài riêng 1 (bản trước lưu `history/app_v163.html`)
- Thước đo quãng xe ĐANG CHẠY đã đi: gắn `domet` vào xe chính, `to` là một ô tô đỗ sát lề bên kia quay mặt xuống (đuôi ở đúng chỗ bắt đầu đo), `need=999` để thước luôn đỏ, `off` âm để dời thước sang cạnh xe chính. Mẫu `thay_hieu/cong_cu/th1.py`.
- Bề ngang mỗi chiều 7 m: ô tô ở x = 1,7 và 5,25, xe máy ở 3,5 và 6,75 thì không chạm nhau; có ô tô đỗ sát lề thì làn ngoài chỉ cho xe máy ở 4,45 – 4,65.
- Xe máy ngã sau va chạm sinh thêm cặp `nga:<id>`: khai vào `--va` của `kiem_tra.py`. Hai tiếng va chạm cũng phát cùng lúc, `S.crash.vol` .65 thì vỡ tiếng; đặt .4.

## 27/12/2026 (lần 145): số bài riêng cho Thầy Hiếu, video 53, bài riêng 3 (bản trước lưu `history/app_v162.html`)
- `S.baiTH` đi kèm `S.bai`: thiếu nó thì bài riêng 3 sẽ chép nhầm caption video 3. Khoá caption riêng là `rN`.
- Xe máy đứng yên tăng tốc khoảng 3 m/s²: từ vạch dừng tới làn ngoài của đường ngang mất 2,4 giây, tới làn trong gần 3 giây. Cảnh "3 giây cuối" phải cho gặp nhau ở làn ngoài (y khoảng 5).
- Khung phóng to đèn có đếm số: nhắm cao hơn tâm cột đèn 1 m, phóng 1,75 lần thì thấy cả con số.
- Camera bám xe luôn đặt xe ở giữa khung. Cao tốc có xe chính ở làn phải thì dùng cue `point` có `trans` dài, tâm x khoảng 2 – 3,5, để không trống ruộng một phần ba khung.
- Còi xe ưu tiên mặc định `S.siren.vol` .45: hai xe cùng hú to gấp 2–3 lần mọi tiếng khác. Cảnh có xe cứu thương hú lâu thì đặt khoảng .17.
- Bẫy: vòng `while` xếp hàng xe có quãng trống phải nhảy qua hẳn quãng đó cộng khoảng đệm, không thì chạy mãi.

## 27/12/2026: bài 51 bản 3, vạch ở khe quay đầu và miệng hẻm (không sửa app)
- Bẫy: `road` kẻ vạch vàng sát dải phân cách liền qua `medOpen`, và kẻ vạch mép trắng ngang qua hẻm ghép bằng `ramp`. `kiem_tra.py` không bắt hai lỗi này, phải nhìn ảnh.
- Bẫy: miếng phủ nhựa có mép trùng mép vạch thì khử răng cưa để sót một sợi màu mảnh; đặt tim miếng phủ đúng tim vạch.

## 22/12/2026: bài 47 bản 3, soát xe cán lề, dấu ✓ ✗ lệch (không sửa app)
- Bẫy: `kiem_tra.py` chỉ bắt va chạm, không bắt xe cán góc lề ngã tư. Thêm `soat_le.py` (bốn góc thân xe so với mặt đường thật).
- Bẫy: `drawMarks` né cụm đèn bằng `dodgeLamps`, nên dấu ✓ ✗ rời khỏi xe khi xe ở gần đèn. Thêm `soat_dau.py` để đo.
- Bài học: người dùng gửi ảnh mẫu thì tách hình từ chính ảnh đó (dò chấm sáng) rồi vẽ lại, đừng vẽ phỏng.

## 22/12/2026 (lần 139): đèn trong gương, bài 45, bài 47 – 52 (bản trước lưu `history/app_v156.html`)
- `guong.js`: `denXe` vẽ đèn đè lên xe trong khung, lấy trạng thái từ `activeFx`, `sigOf`, `blinkLit` nên luôn khớp xe trên đường; quầng có cỡ tối thiểu theo bề rộng khung để xe còn xa vẫn thấy.
- Bẫy: thước dài đừng lấy hướng theo đầu xe đang đứng; xe chếch 1 – 2 độ thì 150 m lệch mấy mét. Lấy hướng đường.
- Bộ sinh: `cong_cu_top6/v47.py` … `v52.py`, hàm chung `chung_xe_may.py` (dòng xe đều `dong`, xe chờ `dung`, người đi bộ `bo`, popup `the`, lưu `luu`). Bài 47 có ảnh đèn hình xe 2 bánh tự vẽ, đổi đỏ/xanh bằng `tOn`, `tOff`.
- Bẫy: cây sinh tự động che người đi bộ và xe trên vỉa hè. `chup_bo_cay.py` đọc `bocay.json` để bỏ cây trong ô đã khai (ô của từng bài ghi ở cuối bộ sinh).
- Bẫy: `xuat_thu.py` treo 580 giây vì nút xuất mở hộp chọn thư mục (`thumuc.js`) khi chạy ẩn. Đã xoá `showSaveFilePicker` trước khi mở app để về cách tải file thường.
- Cảnh 509 xe vẽ 12,8 ms mỗi khung, bài 44 là 22,1 ms (Chromium ẩn): đông xe không làm chậm vì xe ngoài khung được bỏ qua.

## 22/12/2026 (lần 138): mở sẵn thư mục, xuất nhanh hơn (bản trước lưu `history/app_v155.html`)
- `thumuc.js` mới; `export.js` tách `expLam`, nhận file đã chọn; `render.js` cắt vật ngoài khung; hộ lan chỉ vẽ cột trong khung (ba kiểu hình).
- Bẫy: ảnh biển (`userImg`) chỉ tải ở lần vẽ đầu, nên không cắt biển báo; so ảnh hai bản phải chờ ảnh biển nạp xong. MP4 xuất hai lần từ cùng một bản cũng lệch vài byte (bộ mã hóa của card), muốn so thì so điểm ảnh trước khi mã hóa. Chrome không cho chọn thư mục trong AppData.

## 21/12/2026 (lần 137): xuất khi tab ẩn, thêm xe bài 42, 43, nối vạch bài 43 (bản trước lưu `history/app_v154.html`)
- Bài học: vòng lặp dài trong trang không được nhường máy bằng `setTimeout` (tab ẩn bị hãm 1 lần/giây, lâu thì 1 lần/phút). Dùng MessageChannel và Web Lock.
- Bài học: ghép vạch bằng `ramp` mảnh thì vạch nằm cách tim ramp 0,32 m về phía mép đã chọn; đoạn xoay 180° lệch ngược lại. Đoạn cong muốn vạch trùng tim đường thì đổi bán kính (len) cùng tâm cua, không dời ngang.
- Bài học: chép xe mẫu thì bỏ `brakeAt`, `brakeTo`, `skidFrom`, `skidTo` (giờ phanh tính từ lúc xe xuất phát), không thì xe mới phanh dừng giữa đường.

## 20/12/2026 (lần 136): caption Thầy Hiếu theo khuôn riêng (bản trước lưu `history/app_v153.html`)
- Bài học: hai kênh dùng chung khuôn câu thì nền tảng dễ coi là nội dung lặp, và kênh mất chất riêng. Mỗi kênh một khuôn.

## 20/12/2026 (lần 135): "THẦY DẶN" cho cả bài 3, 5, 6 (bản trước lưu `history/app_v152.html`)

## 20/12/2026 (lần 134): "THẦY DẶN", ẩn bảng KẾT QUẢ ở kênh Thầy Hiếu (bản trước lưu `history/app_v151.html`)
- Ẩn bảng thì phải tắt cả tiếng `chipok`/`chipsai` (`nhip.js`) và bỏ chỗ chừa trong `dtDay`.

## 20/12/2026 (lần 133): vẽ lại mặt nước, nước va trụ cầu trong `song.js` (bản trước lưu `history/app_v150.html`)
- Bài học: hình trôi lặp theo nhịp phải lấy số thứ tự tuyệt đối làm hạt giống (`Math.floor`), không lấy số đếm của vòng lặp. Bản cũ làm mọi nét sóng đổi hình mỗi lần trôi hết một nhịp. Đừng tô dải mờ bằng đa giác, sẽ lộ mép; dùng các mảng loang gối nhau.

## 20/12/2026 (lần 132): 5 dòng thông tin mới trên bảng đào tạo (bản trước lưu `history/app_v149.html`)

## 20/12/2026 (lần 131): hạng A1 – A – B – C trên bảng đào tạo, bảng KẾT QUẢ bài 5, 24, 25, 26 xuống dưới (bản trước lưu `history/app_v148.html`)

## 20/12/2026 (lần 130): bảng đào tạo mẫu 2 ở màn tổng kết Thầy Hiếu (bản trước lưu `history/app_v147.html`)
- `dtDay` tính lại mép trên bảng KẾT QUẢ theo công thức của `drawScore` (`style_dongho_chu.js`): sửa cỡ hay chỗ đặt bảng KẾT QUẢ thì sửa cả hai nơi.

## 20/12/2026 (lần 129): bài 30 dùng vệt bánh xe `path`, gỡ `hanhtrinh.js` (bản trước lưu `history/app_v146.html`)
- Bài học: cần chỉ đường đi thì dùng hiệu ứng `path` sẵn có theo kiểu bài 9, đừng vẽ kiểu mới khi chưa hỏi.

## 20/12/2026 (lần 128): hiệu ứng Hành trình `hanhtrinh.js`, bài 30 bản 4 (bản trước lưu `history/app_v145.html`)
- Người dùng tự lưu bản sửa vào `data/video_mau` với số bản kế tiếp: trước khi tạo bản mới phải xem lại thư mục và dựng trên bản mới nhất.

## 20/12/2026 (lần 127): nhãn góc video Thầy Hiếu mẫu 1 "Dải số đỏ" (bản trước lưu `history/app_v144.html`)

## 20/12/2026 (lần 126): số điện thoại cạnh logo Thầy Hiếu (bản trước lưu `history/app_v143.html`)

## 20/12/2026 (lần 125): mở đầu cho 21 bài cũ, vệt gió Thầy Hiếu theo tốc độ (bản trước lưu `history/app_v142.html`)
- Vệt gió lần 123 đậm hết mức từ khoảng 17 km/h (`k*8`), nên xe chạy chậm vẫn thấy rõ. Nay độ đậm đi theo đường cong tốc độ.

## 20/12/2026 (lần 124): sắp xếp lại thanh công cụ, thêm Mở, Lưu, Export (bản trước lưu `history/app_v141.html`)
- `exportVideo` chờ bất đồng bộ trước khi đặt `exporting`, nên nhãn "Hủy xuất" trước đây không hiện ngay. Nay gọi `ui()` sau khi đặt, và `expCho` chặn bấm đúp.

## 20/12/2026 (lần 123): vệt gió "Gạch gió rời" ở kênh Thầy Hiếu (bản trước lưu `history/app_v140.html`)
- Bài học: hiệu ứng chuyển động phải tự chuyển động và tách khỏi xe; vệt đứng yên so với xe trông như vật gắn vào xe. Xem bằng ảnh động, đừng chỉ duyệt ảnh tĩnh. Việc thẩm mỹ thì gửi mẫu trước.

## 19/12/2026 (lần 122): vệt gió thẳng, ngắn, sát đuôi ở kênh Thầy Hiếu (bản trước lưu `history/app_v139.html`)

## 19/12/2026 (lần 121): bỏ thẻ "TRƯỜNG HỢP n" lúc chuyển cảnh ở kênh Thầy Hiếu (bản trước lưu `history/app_v138.html`)

## 19/12/2026 (lần 120): nền thẻ tốc độ 50% ở kênh Thầy Hiếu (bản trước lưu `history/app_v137.html`)

## 19/12/2026 (lần 119): ẩn quầng sáng xe chính ở kênh Thầy Hiếu (bản trước lưu `history/app_v136.html`)
- Bản quầng đỏ chỉ tồn tại ở v136. `QUANG_TH` đã xoá.

## 19/12/2026 (lần 117–118): nút chép caption `caption.js`, quầng đỏ kênh Thầy Hiếu (bản trước lưu `history/app_v135.html`)
- `patch.py` đọc hai file caption và nhúng vào app; mục lạ, trùng bài, thiếu file thì dừng dựng. Các file `CAPTION_VIDEO*.md` không được app dùng.
- Bài học: app trước đây không nhớ tên file đang mở, nên phải ghi số bài vào cảnh (`S.bai`). Số bài là số ngay sau `video`, không phải số cuối tên (`video31_khu_dong_dan_40_8` là bài 31).

## 19/12/2026 (lần 116): màu vạch `edgeCol` cho `ramp` (bản trước lưu `history/app_v134.html`)
- Bài học: tim đường ghép bằng `ramp` mảnh trước đây luôn trắng, sai quy ước vạch. Nay có màu riêng và có phép kiểm tra tự động.

## 19/12/2026 (lần 115): chốt mở đầu kênh Thầy Hiếu là "Đèn tín hiệu" (bản trước lưu `history/app_v133.html`)

## 19/12/2026 (lần 114): mở đầu kênh Thầy Hiếu theo kiểu nhận diện thương hiệu (bản trước lưu `history/app_v132.html`)
- Bài học: việc thẩm mỹ thì cho xem nhiều mẫu khác hẳn nhau trước, đừng đưa thẳng một bản vào app. "Chuyên nghiệp" với người dùng là ít màu, chữ lớn, một hình chủ đạo; tránh viền vàng, viền chữ, nhiều chi tiết.

## 19/12/2026 (lần 113): tựa đề vô lăng, góc nhìn ghế lái (bản trước lưu `history/app_v131.html`)
- Người dùng không hợp kiểu vòng tròn gợi ý vô lăng và xe nhìn từ trên xuống chạy vào: hình tượng phải rõ là vật thật.

## 19/12/2026 (lần 112): bỏ camera, logo đủ chữ, chân thẻ, xe ôm cua ở tựa đề Thầy Hiếu; bài 40 lề hẹp (bản trước lưu `history/app_v130.html`)
- Bài học: thu hẹp làn phải thì phải tính lại khoảng hở giữa các xe (bề ngang xe tải 2,4 m, ô tô 1,9 m, xe máy 0,8 m) ở mọi trường hợp, không chỉ đổi mặt đường.

## 19/12/2026 (lần 111): kiểu "Sa bàn ngọc trai" `style_ngoctrai.js` (bản trước lưu `history/app_v129.html`)
- Bài học: khi cho một phần đọc tuỳ chọn từ bộ đồ nghề có sẵn (`GK=DH`), tên trường mới phải không trùng tên có trong bộ đó: `net` trùng hàm `DH.net` làm khung gương kênh Chính lệch, phép so điểm ảnh bắt được. Phép so phải có cả khung gương và tựa đề, và phải chọn bản cảnh mới nhất theo số đuôi.

## 19/12/2026 (lần 110): hai kênh Chính / Thầy Hiếu (bản trước lưu `history/app_v128.html`)
- Người dùng muốn hai kênh tách biệt, chỉ dùng chung file video mẫu. Vì vậy kênh là trạng thái của app, không phải của file; chữ mang tên kênh đổi lúc vẽ (bọc `popCard`, `drawTitle`, `tdChu`) chứ không ghi đè vào cảnh.

## 19/12/2026 (lần 109): Kiểu Thầy Hiếu `thayhieu.js` (bản trước lưu `history/app_v127.html`)
- Bài học: thay hình xe thì phải đổi luôn vị trí mắt đèn xi nhan (`THXE.XN`), cửa, xe ngã; khoá ảnh lưu sẵn `sp()` phải có tiền tố riêng (`th-`) để không lẫn với kiểu hình đang chọn. Chữ luật lặp lại từ caption cũ vẫn phải tra lại: bài 40 đã sai từ cảnh.

## 19/12/2026 (lần 108): sửa app đơ do viền sáng (bản trước lưu `history/app_v126.html`)
- Bài học: vật nhỏ mà dựng trên canvas cỡ cả khung là rất chậm; luôn cắt theo ô quanh vật. Khi đo chậm, đo từ bên trong trang, đừng tin thời gian bấm của Playwright.

## 18/12/2026 (lần 107): Space luôn là chạy/dừng, hết timeline về đầu và dừng (bản trước lưu `history/app_v125.html`)
- Bài học: `tlLen()` tính cả `T` nên kim không bao giờ tới cuối; điểm hết phải tính riêng (`tlCuoi`). Cảnh dựng sẵn có hiệu ứng để dư (`domet` dài 99 giây) nên phải ưu tiên mốc `S.rec.to`.

## 18/12/2026 (lần 106): dải LUẬT `luatdai.js`, nổ lốp và thước đặt biển `nolop.js` (bản trước lưu `history/app_v123.html`, `app_v124.html`)
- Bài học: người đi bộ đi xa với `end='stop'` bị app phanh đều từ đầu quãng; dùng chặng cuối 0 km/h + `end='hide'`. Vật trên đường (`sign` có `tOn`) không tự mất khi chuyển cảnh, phải có `tOff`. Đoạn tua nhanh phải có nhãn để không đánh lừa người xem.
- `rut_ngan.py` chỉ bớt được 1–6 giây mỗi bài: phần dài nằm giữa trường hợp.

## 18/12/2026: bài 32–46 bản `_2` theo cách luật lên hình, caption `CAPTION_VIDEO32_46.md`

## 18/12/2026: skill thêm vai xây kênh (`references/kenh.md`, `soat_caption.py`), không sửa app
- Theo góp ý của trợ lý Trang Facebook: chữ LUẬT lên hình 3 giây đầu và dòng đầu caption, hashtag học luật thay tag địa danh, video 30–45 giây, xoay 3 nhóm người xem.

## 14/12/2026: gom đợt tiếng máy, tựa đề vào `history/dot_tieng_may_tua_de_2026-12-14/`, cập nhật skill `dung-canh-sa-ban`

## 15/12/2026 (lần 101): cảnh 23, lựa chọn nhả ga `v.nhaGa` (bản trước lưu `history/app_v118.html`)

## 15/12/2026 (lần 100): xe trong gương hiện liền mạch, đúng thứ tự (bản trước lưu `history/app_v117.html`)
- Bài học: đừng giới hạn số vật theo khoảng cách từng khung hình, vật sẽ chớp tắt; muốn gọn thì cho mờ dần.

## 15/12/2026 (lần 99): gương đứng yên, lật ngang ảnh gương và camera (bản trước lưu `history/app_v116.html`)

## 15/12/2026 (lần 98): vệt bánh đậm dần, chùm nhìn từ gương (bản trước lưu `history/app_v115.html`)
- Góp ý của người dùng: gương bên nào thì chùm nhìn ở gương đó, nhìn gương không quét, gương không tắt trước khi xe qua.

## 14/12/2026 (lần 97): gương chiếu hậu và camera lùi, module `guong.js` (bản trước lưu `history/app_v114.html`)
- Ba loại theo ngữ cảnh. Lỗi gặp: gương xe máy nhìn hẹp làm mất ô tô khi xe máy bắt đầu chuyển hướng (mở rộng góc nhìn, chếch ra ngoài); người đứng yên bị vẽ quay lưng.

## 14/12/2026 (lần 96): tựa đề mở đầu 8 bộ màu ngẫu nhiên (bản trước lưu `history/app_v113.html`)
- Chọn theo hàm băm tiêu đề thì cảnh 20 và 21 trùng màu, nên bộ sinh tự tránh màu của 3 clip gần nhất.

## 14/12/2026 (lần 95): quầng sáng xe chính, module `quang.js` (bản trước lưu `history/app_v112.html`)
- Thử quầng vàng, trắng, xanh lam: chọn xanh lam vì không lẫn với đèn phanh đỏ, vạch vàng, đèn pha trắng.
- Xe máy chính mặc Sóng chàm; cửa xe có nấc mở hé (`he`, `heGiu`); độ to bíp lùi `revVol`.
- Cảnh 20, 21, 22. Lỗi gặp và đã sửa: bảng tốc độ ô tô che xe máy chính lúc tạt đầu; bíp lùi to gấp 3 tiếng khác; xe nhích lùi trước khi đứng hẳn (dùng `brakeAt` thay `wait`).

## 14/12/2026 (lần 94): tựa đề mở đầu clip, module `tuade.js` (bản trước lưu `history/app_v111.html`)
- Quyết định: tựa đề chạy trên đồng hồ riêng, `T` đứng yên, thay vì dời mọi mốc giờ của cảnh đi 1 giây. Cảnh cũ mặc định tắt để video đã làm không đổi.

## 14/12/2026 (lần 93): tiếng máy xe chính, module `tiengmay.js` (bản trước lưu `history/app_v110.html`)
- Làm 5 mẫu nghe trên chính video 19 trước, người dùng chọn mẫu 3 rồi mới sửa app. Bài học: các vòng tiếng ở nhiều mức tua phải bắt đầu cùng một thời điểm, nếu không sẽ lệch pha và triệt nhau khi chuyển; đổi sang xe chính của trường hợp khác phải tính lại số và tua từ đầu, nếu không tua vọt lên.

## 14/12/2026: gom cách làm video 19 vào skill `dung-canh-sa-ban`

## 14/12/2026 (lần 92): tiếng nhịp cho popup, khung phóng to, module `nhip.js` (bản trước lưu `history/app_v109.html`)

## 14/12/2026 (lần 91): tiếng phanh gấp mẫu 1, âm lượng mặc định 0,3 (bản trước lưu `history/app_v108.html`)

## 14/12/2026 (lần 90): tiếng phanh gấp, module `squeal.js`; cảnh 19 trường hợp 3 chuyển làn đi tiếp (bản trước lưu `history/app_v107.html`)
- Bản thử đầu dùng ngưỡng giảm tốc trung bình nên kêu nhầm khi xe giảm tốc theo lịch trình; đổi sang xét tốc độ tụt trong 0,6 giây.

## 14/12/2026 (lần 89): mũi tên thước đo không đè vạch gióng; vạch chữ V cảnh 19 về giữa làn (bản trước lưu `history/app_v106.html`)

## 13/12/2026 (lần 88): thước đo mẫu A đặt cạnh xe, hiệu ứng nhãn phanh gấp (bản trước lưu `history/app_v105.html`)

## 13/12/2026 (lần 87): hiệu ứng Thước đo khoảng cách, module `gap.js` (bản trước lưu `history/app_v104.html`)
- Người dùng muốn thấy khoảng cách giữa hai xe thay cho vệt hướng đi ở video 19. Cảnh 19 làm lại nhịp: mỗi lúc một thông tin, thước thật trước, thước "PHẢI CÁCH 70 m" hiện sau khoảng 2 giây.

## 13/12/2026 (lần 86): xuất luôn "Rất cao" (bản trước lưu `history/app_v103.html`); thêm skill `.claude/skills/dung-canh-sa-ban`

## 13/12/2026 (lần 85): vệt gió giảm thêm 50% (bản trước lưu `history/app_v102.html`)

## 13/12/2026 (lần 84): vệt gió giảm còn 60% (bản trước lưu `history/app_v101.html`)

## 13/12/2026 (lần 83): tiếng xi nhan xe chính, zoom số âm, vệt gió (bản trước lưu `history/app_v100.html`)
- Người dùng yêu cầu ba việc trên. Lỗi zoom do tên trường 'y' trùng với giây đèn vàng trong `NONNEG`.

## 13/12/2026: cảnh video 18 "Lỡ lối ra cao tốc"
- Thêm JSON và bộ sinh `v18.py`, không sửa mã app. Bản đầu dùng `rec` cho xe lùi và quay đầu; người dùng yêu cầu mọi xe đi bằng Lịch trình nên đã đổi hết sang `pts`.

## 12/12/2026 (lần 73): đầu kéo Mỹ theo ảnh mẫu đầu đỏ (bản trước lưu `history/app_v87.html`)
- Người dùng gửi 3 ảnh mẫu mới (trắng kiểu khí động, đỏ có hình nhìn từ trên, ảnh thật đỏ). Chọn ảnh đầu đỏ vì có hình nhìn từ trên rõ nhất và cùng kiểu với ảnh thật; giữ quy tắc bánh trước chỉ lộ khi đánh lái.

## 12/12/2026 (lần 72): đầu kéo Mỹ, bánh lộ khi đánh lái (bản trước lưu `history/app_v86.html`)
- Bài học: hình khoanh đỏ của người dùng là vị trí bánh lộ ra khi xe rẽ, không phải yêu cầu đổi dáng xe. Giữ đúng dáng ảnh mẫu; bánh nằm dưới capô, sát mép, chỉ lộ khi xoay.

## 12/12/2026 (lần 71): đầu kéo Mỹ lộ bánh trước (bản trước lưu `history/app_v85.html`)
- Bài học: lần 70 giấu bánh dưới capô cho giống hình vẽ trên ảnh mẫu, nhưng người dùng cần nhìn ra ngay hình dạng đầu Mỹ khi xe nhỏ trên map: khoang máy, bánh trước, cabin phải tách rõ.

## 12/12/2026 (lần 70): đầu kéo Mỹ theo ảnh mẫu (bản trước lưu `history/app_v84.html`)
- Người dùng gửi 2 ảnh mẫu đầu kéo Mỹ (trắng, vàng), có hình nhìn từ trên. Vẽ lại phần đầu theo đúng hình đó; giữ chiều dài 6,2 m nên capô và giường ngủ hơi ngắn hơn tỉ lệ thật.

## 12/12/2026 (lần 69): đầu kéo kiểu Mỹ (bản trước lưu `history/app_v83.html`)
- Theo ảnh mẫu người dùng gửi (đầu kéo Mỹ mũi dài, cabin ngủ mui cao). Quyết định: là tuỳ chọn của xe container, giữ nguyên chiều dài đầu kéo 6,2 m và khớp nối để không đổi mô phỏng; capô chiếm phần trước, cabin + giường ngủ dồn tới sát mâm kéo.

## 11/12/2026 (lần 68): 3 mức độ sáng cho đá đèn far (bản trước lưu `history/app_v82.html`)
- Quyết định: một ô chọn Dịu / Vừa / Rất sáng, đổi cả độ đậm lẫn độ dài luồng sáng; file đã có hiệu ứng flash giữ mức Vừa như trước.

## 11/12/2026 (lần 67): đá đèn far (bản trước lưu `history/app_v81.html`)
- Người dùng yêu cầu tuỳ chọn đá 1 cái, 2 cái hoặc bật đèn pha. Quyết định: làm thành hiệu ứng đi theo xe (giống Bóp còi), chọn kiểu trong ô "Kiểu đá đèn"; vẽ ở lớp hiệu ứng nên thấy rõ cả ban ngày.

## 11/12/2026 (lần 66): nền vàng cho bảng giá long môn (bản trước lưu `history/app_v80.html`)
- Theo ảnh mẫu "GIỮ KHOẢNG CÁCH AN TOÀN / SAFE STOPPING DISTANCE": nền vàng cam, chữ đen đậm, viền đen mảnh. Quyết định: thêm cho cả bảng làn, đổi mọi nét trắng (mũi tên, hình xe) sang đen để đọc được trên nền vàng.
- Video 13: 2 biển tự tạo dạng ảnh nhúng trong JSON (không sửa code).

## 05/12/2026 (lần 46): đèn phanh sáng khi xe đứng yên `v.stopLamp` (bản trước lưu `history/app_v60.html`)
- Theo từng xe, tích sẵn. Quyết định: cả xe chưa xuất phát và xe đã tới điểm cuối cũng sáng (đang đứng yên); xe tự lái ở số P thì không.

## 05/12/2026 (lần 45): đèn phanh giữ sáng liền (bản trước lưu `history/app_v59.html`)
- `brakeStep()`/`BRAKE_HOLD` (actors.js) + sub `step()` trong patch.py. Quyết định: giữ đèn 0,6 s sau lần giảm tốc cuối thay vì làm mượt tốc độ, để không đổi quỹ đạo xe. Xe đứng yên lâu thì đèn tắt (như cũ).

## 05/12/2026 (lần 44): thời gian phản ứng khi đèn xanh `v.react` (bản trước lưu `history/app_v58.html`)
- Sub vào nhánh đèn của `stepAuto` (`o.redT`, `o.redC`). Quyết định: chỉ giữ xe đang gần đứng yên (`sp<1`) để xe đang chạy không phanh gấp khi đèn vừa xanh.

## 05/12/2026 (lần 43): trả lại cột Chờ, cột "Đi lúc" đổi tên "Chờ đến" (bản trước lưu `history/app_v57.html`)
- Bài học: "đổi thay chờ đến" nghĩa là đổi tên cột mới, không phải thay nghĩa cột Chờ. Câu ngắn có thể hiểu hai cách thì hỏi lại trước khi làm.

## 05/12/2026 (lần 42): "Chờ đến" thay "Chờ" (bản trước lưu `history/app_v56.html`)
- Bỏ cột "Đi lúc"; cột Chờ bind `p.go`. `waitToGo()`. Bài học: đổi `wait` sang giờ tuyệt đối bằng phép cộng giờ tới + wait lệch 1 khung do làm tròn số thực; phải ghi đúng bước `waitLeft` về 0 trong lúc chạy thử. Điểm có Chờ còn làm xe phanh dần trước điểm, nên `go` cũng phải được xét ở vòng nhìn trước.

## 05/12/2026 (lần 41): cột "Đi lúc" (giờ xuất phát tuyệt đối) cho từng điểm (bản trước lưu `history/app_v55.html`)
- `p.go`. Bài học: `o.i` là chỉ số điểm vừa tới, giữ nguyên trong lúc xe chạy tới điểm kế, nên điều kiện `go>T` chỉ giữ xe đứng ở điểm cho tới giờ đó.

## 05/12/2026 (lần 40): tốc độ lúc xuất phát đổi sang km/h (bản trước lưu `history/app_v54.html`)
- `v.v0kmh` thay `v.v0`; quyết định: thêm trường mới thay vì đổi nghĩa `v0`, để file cũ tự quy đổi một lần trong `migrate3` mà không nhân 3,6 hai lần.

## 05/12/2026 (lần 39): 2 kiểu mũi tên (vuông góc / xéo 45°) (bản trước lưu `history/app_v53.html`)
- `S.map.arrowStyle`, `o.as`, `ARROWSTY`. Bài học: thân và nhánh rẽ vuông góc phải vẽ một nét liền, nếu không nắp `square` của thân lồi lên ở góc gấp.

## 05/12/2026 (lần 38): mũi tên mặt đường nhỏ lại, rẽ xéo 45° (bản trước lưu `history/app_v52.html`)
- patch.py: 2 `sub()` vào `drawObj` (đầu mũi tên, thân và nhánh rẽ). Bài học: nối hai nét thẳng hàng bằng nắp `butt` để lộ đường nối mờ; dùng một nét liền hoặc `lineCap='square'` cho thân.

## 05/12/2026 (lần 37): biển phụ S.RP2 "Xe 02 bánh được phép rẽ phải khi đèn đỏ" (bản trước lưu `history/app_v51.html`)
- extra3.js: `SIGNS`, `DRAW`, `LAW` cho `S.RP2`.

## 05/12/2026 (lần 36): 4 kiểu popup Kênh mới (bản trước lưu `history/app_v50.html`)
- popups.js: `CHPAL`, `chPal`; `PTHEME` thêm `chSai`, `chDung`, `chHoi`, `chSang`. ui.js dùng `chPal(p)` thay `p.theme=='dark'`. Quyết định: dùng chung `popLayoutDark` với bảng màu, không viết layout riêng, để mọi kiểu Kênh có cùng trường (kicker, footer, dòng luật).

## 05/12/2026 (lần 35): số làn lệch hẹp thật, góc bo rộng nhánh rẽ, sửa video 3, xuất 4 MP4 (bản trước lưu `history/app_v49.html`)
- roads.js: `hwS`, `roadCuts`/`crossCuts` thêm `d0`/`d1`, `slipCorners`, `slipSide`, `slipRoad`; bỏ `drawNarrow`. patch.py: `approaches()` dùng `hwS` cho khoảng lùi vạch dừng, thêm `wR`/`wL`. signals.js: `hi`, `lx`/`ly` theo `wR`. areas.js: `AREA.island` thêm `curbR`. extra3.js: `migrate3` gán `curbR=9`. ui.js: chữ tuỳ chọn số làn.
- Quyết định: giữ `hw()` đối xứng cho các chỗ ít ảnh hưởng (chấm lỗi, chọn đường, dời vật) để không đổi kết quả cảnh cũ; mọi phép tính mới quy về `hw()` khi hai chiều bằng nhau (đã so 11 cảnh giống hệt).
- Bài học: kiểm xe lấn vỉa hè bằng cách vẽ riêng mặt đường ra canvas rồi lấy mẫu màu ở 8 điểm thân xe (`offroad.js` trong thư mục nháp); chỉ coi là lỗi khi trúng màu vỉa hè/nền/cỏ, vì vạch sơn bị khử răng cưa. Đường đi đã làm mượt nên điểm rẽ phải đặt xa góc đảo hơn tưởng. Test Python `uit.py` hỏng cả với v47 → test cũ.

## 05/12/2026: chuyển cảnh Lần 1/2/3, popup kiểu Kênh, 6 đề xuất cho video mẫu (bản trước lưu `history/app_v48.html`)
- Module mới `extra3.js`: `S.cuts`, `v.hideAt`, `o.gone` (sub trong `step()`), `drawCut` (trên cảnh và tiêu đề, dưới popup mẹo), `objOn` (`o.tOn`/`o.tOff`), `groundCol`, `migrate3`, biển phụ `S.RP`. Sửa thêm: popups.js (`PTHEME.dark`, `popLayoutDark`, `kicker`, `footer`), roads.js (`laneN`, `drawNarrow`), areas.js (`island`, nhà `plain`), signals.js (`arrSide`), yield.js (`arrowYield`), extra2.js (`noTag`, `noLamps`), patch.py (`v0`, mũi tên U/SU/LU, `noFrame`, ô chỉnh `noFrame`).
- Quyết định: số làn lệch làm bằng cách phủ vỉa hè lên phần dư (không đổi `hw()`), vì `hw()` đối xứng được dùng ở rất nhiều chỗ (giao lộ, vạch dừng, đèn, chấm lỗi). Chữ "LẦN N" chỉ hiện lúc khung tối để không che xe của lần sau.
- Bài học: mốc chuyển cảnh phải đặt theo giờ xe thật (xe lần sau có thể xuất phát trước mốc gợi ý, ví dụ video2 r3 lúc 17 s, video4 r3 lúc 17,7 s); cảnh có xe nền chạy suốt các lần thì dùng `clear` tắt + `hideAt` từng xe. `v0` làm xe tới sớm hơn: bù thời gian chờ để giữ giờ xuất phát. Thư mục `src/` dùng CRLF; dựng xong phải bỏ CR trước khi so.

## 03/12/2026: bấm chọn xe khi đang chạy (bản trước lưu `history/app_v47.html`)
- `pickVeh`, `worldAt`, `framedMap`, `drawSelRing`. Bài học: cảnh có `frame916` thì khi chạy/dừng giữa chừng màn hình là khung video (`framed()`), toạ độ chuột phải đổi qua khung đó; trước đây mọi thao tác bấm map bị bỏ qua ở chế độ này.

## 02/12/2026: nhường đường xét vật chắn, vạch dừng nối liền, vệt bánh phanh gấp (bản trước lưu `history/app_v46.html`)
- Bài học: xét va chạm bằng hình tròn quanh tâm bỏ sót xe dài đứng chếch; phải dùng hình chữ nhật thân xe. Bộ điều khiển tốc độ phanh kiểu răng cưa nên đo phanh gấp phải dùng trung bình trượt. Chèn chú thích `//` giữa dòng JS một dòng làm mất phần sau (đã gặp, đã sửa).

## 02/12/2026: xe tự nhường đường (bản trước lưu `history/app_v45.html`)
- `yield.js`: v.yPrio / v.yJunc / v.yPed, mặc định tắt. Dự đoán 4 s có tăng tốc, so với mũi xe; luật đèn vàng (không dừng kịp thì đi). Lỗi gặp khi làm: dự đoán theo tốc độ hiện tại làm xe rẽ trái phát hiện muộn và dừng lấn làn; xét tâm xe thay vì mũi xe khi quẹo.

## 02/12/2026: bỏ xe xuất phát thẳng (bản trước lưu `history/app_v44.html`)
- Gây giật khi xe bắt đầu đi theo lịch trình; người dùng tự chỉnh điểm. Xoá `sub()` của `placeOnStart`.

## 02/12/2026: kéo thanh thời gian mượt, cỡ đèn 0,7, vạch dừng, xe xuất phát thẳng (bản trước lưu `history/app_v43.html`)
- Thanh thời gian: ghi khung mỗi 0,1 s mô phỏng, kéo tiến chạy tiếp, lùi khôi phục khung, thả chuột khôi phục + step (giống hệt seek, đã kiểm 8 cảnh). Làm bởi 2 agent song song + điều phối.
- Mặc định `lightScale`/`numScale` = 0,7. Vạch dừng không đè dải phân cách/mép đường. `placeOnStart` đặt xe thẳng theo đoạn đầu.

## 02/12/2026: thao tác chuột, giữa dời map (bản trước lưu `history/app_v42.html`)
- `events.js`: chuột giữa kéo = dời vùng nhìn; chuột trái chỉ chọn/dời vật, không dời map; cảm ứng giữ nguyên. Cập nhật chữ hướng dẫn.

## 02/12/2026: bỏ gương chiếu hậu (bản trước lưu `history/app_v41.html`)
- Người dùng yêu cầu bỏ vì gương không đúng. Xoá `drawMirror`, `drawSideMirror`, `pctView`, lời gọi ở `render`/`renderVideo`, trường `mirror*` và 5 ô ở tab Xe. Giữ tham số `mat` của `drawScene`/`drawTop`.

## 01/12/2026: khung hình đăng dọc/ngang (bản trước lưu `history/app_v9.html`)
- `render.js`: `FRAMES`, `frameDim()`, `frameLock`, `syncOut()`. Xuất và quay khoá cỡ khung bằng `frameLock`.
- Cỡ chữ, mưa, khung phóng to tính theo **cạnh ngắn** (`Math.min(W,H)`), nên khung dọc không đổi. Popup đặt "trên" ở khung ngang hạ xuống dưới tiêu đề.
- Máy Windows: `patch.py` ghi ra CRLF, phải `tr -d '
'` trước khi so sánh hoặc giao. Cần `PYTHONUTF8=1`.

## 01/12/2026: chế độ Khung xuất, vị trí riêng từng khung (bản trước lưu `history/app_v10.html`)
- `render.js`: `renderFrameView`, `frameViewOn`, `frameFree`, `frameCam`, `switchFrame`/`swapLayout`, `drawPathLine`, `mapRects`; `renderVideo(preview,{cam,edit})`. `events.js`: `saveFrameCue`, thanh `#frameBar`, kéo tiêu đề. `patch.py`: nút `#bFrame`.
- Cách làm vị trí riêng: trường đang dùng (`dx`, `px`, `size`…) luôn là của khung đang chọn, khung kia cất trong `.layouts`; nên mã đọc/ghi cũ không phải đổi. Thêm trường vị trí mới thì bổ sung vào `LAYKEYS`.
- Lỗi đã sửa khi thử: thẻ popup đang chọn hiện thêm để chỉnh đã che khung phóng to.

## 01/12/2026: container, lên xe buýt (bản trước lưu `history/app_v11.html`)
- Module mới `trailer.js` (sau `actors.js`): `trailStep`, `boxesOf`, `reachOf`, `tailPt`, `MODEL.container`, `boardCheck`, `boardSkip`, `aheadSkip`, `holdBus`.
- Xe nhiều hộp: va chạm, giữ khoảng cách, khung camera phạt nguội dùng `boxesOf()`. Thêm tính năng xét hình dạng xe thì dùng hàm này, đừng chỉ dùng `TYPES[...].l`.
- Có sẵn từ trước (chưa sửa): `playCrash` lỗi nếu va chạm xảy ra khi `AC` chưa được tạo.

## 01/12/2026: thoại, ✓/✗ trên đèn, bóng đổ, vệt đường đi, bán tải (bản trước `history/app_v12.html`)
- Quyết định của người dùng: dấu ✓/✗ nằm trên đèn tín hiệu (né cụm đèn bằng `dodgeLamps`).
- `scenefx.js`: `drawShadow`, `drawBubbles`, `drawMarks`, `drawPathGuides`, `futurePoses` (chạy thử `followPath` trên bản sao xe).

## 01/12/2026: bong bóng vẽ lại, popup mẹo đẹp hơn (bản trước `history/app_v13.html`)
- Bong bóng: `inkFill(g,u,parts)` là cách viền chung; mỗi hình là một hàm dựng đường đi. Thêm kiểu mới thì thêm một `parts.push`.
- Popup: `PTHEME` có thêm `d` (màu đậm cho gradient) và `soft` (nền khối luật). `rrPath` (scenefx.js) dùng để vẽ viền card.
- Lỗi đã sửa khi thử: kích thước đám mây bị tính sai làm chữ tràn; nhãn lặp trên popup.

## Quyết định thiết kế đã thống nhất
- Một file HTML offline; giao diện tiếng Việt; mọi thứ có tuỳ chọn.
- Thứ tự lớp: tiêu đề, mẹo, khung phóng to > đèn tín hiệu > hiệu ứng > xe. Lịch sử: giai đoạn 3 đèn nằm dưới xe → giai đoạn 4 đèn trên cùng → giai đoạn 7 tiêu đề và mẹo lên trên đèn.
- Popup tốc độ tự né cụm đèn (`dodgeLamps`).
- Nút Xem thử tự đổi thành Dừng.
- Xe ưu tiên đang hú còi được qua đèn đỏ, không bị chấm lỗi.
- Tự phanh tránh va chạm mặc định tắt.
- Popup "Mẹo cuối video" cũ (`S.tip`) được `migrate()` chuyển thành popup `atEnd`.
- Xuất từng khung (WebCodecs) là cách khuyên dùng. Quay trực tiếp giữ lại cho tự lái hoặc bấm đèn tay.
- Tiếng có sẵn tổng hợp bằng mã để chạy offline.

## Phương án đã thử rồi bỏ
- Quay theo thời gian thực bằng MediaRecorder: máy chậm chỉ được ~30 hình/giây và giật → thêm xuất từng khung.
- Đặt đèn dưới xe → thay bằng đèn trên cùng.
- Vẽ lớp tối ban đêm đủ độ phân giải (~23 ms) → vẽ ở 0,4 độ phân giải, chỉ xử lý vật trong khung (~20 ms).
- Đọc thuvienphapluat.vn bằng WebFetch thất bại → dùng nguồn khác.

## Lỗi đã gặp và cách sửa (bài học cho lần sau)
| Lỗi | Nguyên nhân / cách sửa |
|---|---|
| "VIEW is not defined", "shade is not defined" | Thay khối vẽ xe đã xoá nhầm → thêm lại `VIEW`, `shade`, `qp`. **Bài học: khi `cut()` một khối, kiểm tra các hàm khác còn dùng gì trong khối đó.** |
| Xe cứu hỏa, xe quân sự bị thân đen | `paint()` chỉ nhận hex 6 chữ số; `shade()` trả `rgb()`. **Không truyền `shade()` vào `paint()`**; không dùng hex 3 chữ số. |
| Trùng hàm `shiftForMedian` (roads.js và more.js) | Mọi thứ là toàn cục → xoá bản cũ. **Kiểm tra trùng tên trước khi thêm hàm.** |
| Âm thanh Opus bị hở khi im lặng | Thêm dao động 40 Hz rất nhỏ vào `recDest`. |
| Phát lại bản ghi 60 Hz lệch 1 khung | Bù −1 khi có `recHz`. |
| Headless Chromium không mã hoá AAC | Tự chuyển sang Opus. |
| Bảng tốc độ bị cụm đèn che | `dodgeLamps` dịch bảng sang ngang. |
| Sóng còi mờ; ✗ quá nhỏ | Tăng độ đậm; ✗ cỡ 2,8 × zoom. |
| Hiệu ứng va chạm quá nhỏ | Bán kính tối thiểu theo khung (34 × k). |
| Chữ "LÀN CHỜ / XE 02 BÁNH" đảo dòng | Đổi vị trí hai dòng. |
| Test cũ hỏng sau khi gom mục thu gọn | Cập nhật bộ chọn trong test (xem ghi chú test ở `AI_HANDOFF.md`). |

## 02/12/2026: giao diện dễ dùng hơn, sửa playCrash (bản trước lưu `history/app_v21.html`)
- Lý do: người dùng yêu cầu thiết kế lại giao diện để dễ dùng nhất, và kiểm tra lỗi kỹ thuật lẫn mỹ thuật. Đã duyệt phương án trước khi sửa.
- `patch.py`: thay khối `<div id="top">` bằng `cut()` (4 nhóm, có ⚙ Đơn giản và ⌨ Phím tắt); thêm CSS cuối `</style>` (tab lưới 4 cột, `.x-adv`, `#help`).
- `ui.js`: `TABS` có biểu tượng; `ADV` là tập khoá ẩn ở chế độ Đơn giản, `advCls()` gắn lớp `x-adv` vào `field()` và `select()`; `HELP_HTML` là nội dung bảng phím.
- `events.js`: nút `#bMode` (lưu `localStorage` khoá `sabanAdv`), `#bHelp`, phím `?`/`Esc`.
- `render.js`, `export.js`: đồng hồ hiện "● x,x giây" khi chạy.
- `extra.js`: `playCrash` có `if(!AC)return`.
- Quyết định: chưa gộp 7 tab thành 4 mục để giảm rủi ro; ghi vào `TASK_ROADMAP.md` mục B.
- Kiểm tra: dựng từ `src/` bằng Python (`PYTHONUTF8=1`); phục vụ bản dựng qua `127.0.0.1` để công cụ trình duyệt đọc được console; bấm Chạy, tab Đèn, Phím tắt, chuyển chế độ: 0 lỗi console.
- Bài học: trình duyệt tích hợp không đọc được trang `file://` (không chạy được công cụ trang); dùng `python -m http.server` trong thư mục tạm. Máy vẫn chưa có Node nên `node --check` và `quick_check.js` chưa chạy được.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 7): góc vỉa hè, bóng cây, thứ tự lớp, ẩn tên toà nhà, bỏ viền đèn (bản trước lưu `history/app_v22.html`)
- Lỗi góc vỉa hè do `roundCorners` cũ: một cung bán kính 5 m có tâm lệch ra ngoài ngã tư, tô cỏ lên mặt đường (vẽ sau lớp nhựa) và tô nhựa lố sang vỉa hè. Sửa: `cornerPatch(g,tx,ty,ox,oy,col)` tô một phần vuông giữa góc đích và góc đối diện, trừ hình tròn bán kính `SIDE_W` tâm ở góc đối diện. Dùng hai lần mỗi góc: nhựa ở mép đường, màu vỉa hè ở góc ngoài.
- Bài học: cách tô bù góc phải đi theo hình học của khối vỉa hè. Góc ngoài của khối vỉa hè ở ngã tư là góc LÕM của vỉa hè (vỉa hè đã nối hai dải), nên phải tô thêm màu vỉa hè ra ngoài, không tô cỏ vào trong.
- Kiểm tra góc: vẽ `drawRoads` lên canvas 400 px rồi đo màu 8 điểm bằng `getImageData`, vì ảnh chụp trình duyệt tích hợp chỉ ~446 px và không phóng được.
- `scenefx.js`: `drawTreeShade`. `render.js`: gọi bóng cây sau `drawRoads`, và chuyển cây/nhà/tòa nhà xuống sau vòng `drawVehicle`.
- `areas.js`, `env.js`, `ui.js`, `events.js`: `S.map.hideNames`.
- `signals.js`: bỏ nét viền của `housing()`.
- `CLAUDE.md`: cập nhật dòng "Thứ tự lớp".
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 8): bỏ mái che đen của bóng đèn (bản trước lưu `history/app_v23.html`)
- `signals.js`, `bulb()`: bỏ nét cung đen `#06070a` phía trên bóng đèn theo yêu cầu "Bỏ luôn".
- Kiểm tra: đo pixel trên canvas tại vị trí cung cũ, không còn màu đen; không lỗi console.
- Chưa commit. Người dùng chưa xác nhận bằng mắt.

## 02/12/2026 (lần 9): lưới gạch và bờ trắng ở góc, tab Đèn hiện đủ mục (bản trước lưu `history/app_v24.html`)
- Lưới gạch: `tileGrid` vẽ ô vuông cạnh `TILE_A = SIDE_W/3`. Mỗi đoạn đường lấy lưới từ hai đầu (mép đường cắt ngang), gặp nhau ở giữa đoạn. `pocketGrid` tiếp tục lưới trong phần cung ngoài của khối vỉa hè.
- Thứ tự vẽ trong `drawRoads`: vỉa hè → `cornerOuter` (màu vỉa hè ở phần cung) → lưới gạch → lòng đường → `cornerRoad` (nhựa ở phần cung góc) → mép đường trắng → `cornerCurbs` (cung trắng).
- Bài học: lỗi lần 7 (mất bờ trắng) do bỏ cung trắng mà không thay bằng gì. Khi bỏ một nét vẽ, phải kiểm tra xem nét đó có đang nối hai đoạn nào không.
- Tab Đèn: `ui()` đặt `#panel.full`; CSS ẩn mục nâng cao chỉ áp dụng khi `#panel:not(.full)`.
- Kiểm tra: đo 8 điểm pixel trên canvas; so số mục hiện thấy ở tab Đèn giữa hai chế độ (27 = 27).
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 10): cây nằm trên đèn tín hiệu và biển (bản trước lưu `history/app_v25.html`)
- `render.js`: `drawTop` vẽ cây sau `drawSignals`. `drawScene` chỉ còn vẽ nhà và tòa nhà.
- Đánh đổi: hiệu ứng thế giới (`drawFx`) vẽ trước `drawTop` nên nằm dưới cây. Đây là hệ quả bắt buộc khi cây phải nằm trên đèn mà đèn lại nằm trên hiệu ứng. Nếu muốn hiệu ứng nằm trên cây, cần đổi thứ tự `drawFx` và `drawTop`, và đèn sẽ nằm dưới hiệu ứng.
- Kiểm tra: đo pixel tâm đèn có cây, màu tán cây.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 11): đường kẻ mép ngoài vỉa hè, bỏ lưới ngoài vỉa hè (bản trước lưu `history/app_v26.html`)
- `tileGrid`: đường kẻ dọc theo đường lấy `m<=TILE_N`, tức có thêm mép ngoài của vỉa hè.
- Xoá `pocketGrid` và lời gọi trong `drawRoads`. Lưới không còn nằm trong phần cung ngoài của khối vỉa hè.
- Chưa tái tạo được khung xám người dùng thấy: thứ tự vẽ đặt lưới dưới nhựa nên không thể lố lên mặt đường. Cần người dùng chỉ rõ.
- Đã đo pixel và chụp góc ở 120 px/m. Chưa commit.

## 02/12/2026 (lần 12): ô chỉnh vị trí biển phụ (bản trước lưu `history/app_v27.html`)
- `ui.js` `objPanel`: thêm `plateX`, `plateY` (mét). `ADV` bỏ `plate`, nên chữ biển phụ hiện ở chế độ Đơn giản.
- `patch.py` `sub()` vào `drawSign` của bản nền: đổi toạ độ vẽ biển phụ theo `plateX/plateY * 100 / s`.
- Đo: biển phụ xuất hiện đúng vị trí mới; ô nhập có trong bảng.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 13): cắt đường kẻ mép ngoài ở góc ngã tư (bản trước lưu `history/app_v28.html`)
- Ảnh người dùng gửi không có chữ, khoanh đỏ 4 góc. Đọc là vẫn còn hình vuông nhạt ở góc, tức lỗi lần 11: đường kẻ mép ngoài đi thẳng vào phần cung bo.
- `tileGrid`: mép ngoài (m = TILE_N) cắt bằng `crossCuts(r,I,2*SIDE_W)`, dừng ở điểm tiếp tuyến của cung.
- Bài học: đường kẻ dọc theo mép phải dừng ở điểm tiếp tuyến của cung bo, không đi vào phần cung.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 14): hình vuông ở góc, dấu vô lăng, khoảng cách PRND (bản trước lưu `history/app_v29.html`)
- Hình vuông còn lại là hai đường kẻ ngang m = TILE_N. Bỏ chúng trong `tileGrid` (`m !== TILE_N`). Ô lưới sát góc thành 1,47 m. Ghi nhận như đánh đổi, chưa có cách khác trong lưới 0,733 m.
- `drawHud`: dấu hướng vàng trên vành và nan trên, mốc tam giác cố định phía trên vô lăng. PRND cách nhau 38 × k.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 15): logo vô lăng quay 1,6 vòng tới giới hạn (bản trước lưu `history/app_v30.html`)
- `drawHud`: `spin = clamp(wh/lockNow,-1,1) * 1.6 * 2π`. Chỉ đổi hiển thị.
- Đo: tại giới hạn 0,6 rad, điểm vàng ở đúng vị trí của 1,6 vòng. Không lỗi console.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 16): bỏ nan vàng giữa vô lăng (bản trước lưu `history/app_v31.html`)
- `drawHud`: bỏ nét vàng từ tâm lên vành. Giữ chấm vàng trên vành và mốc tam giác cố định.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 17): bỏ vệt bánh xanh, mũi tên đẹp hơn (bản trước lưu `history/app_v32.html`)
- `drawMotionArrows`: xoá khối `if(moving)` vẽ vệt bánh xe bằng `strokeTrack`. Mũi tên thêm viền tối mỏng.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 18): mũi tên trôi liên tục, đèn phanh sáng ban ngày (bản trước lưu `history/app_v33.html`)
- `scenefx.js`: pha mũi tên `T*3` (m/s so với xe), trước là `T*0.5`.
- `actors.js`: `brakingOf(o)` (giảm tốc > 1,2 m/s²), `drawVehicle` đặt `lampBrake`. `areas.js`: xe đỗ đặt `false`. `env.js`: quầng đỏ phanh vẽ kể cả khi đèn xe tắt.
- `patch.py` (`sub`): `lamps()` có `lampBrake`, đèn đuôi đỏ sáng khi phanh.
- Đã kiểm tra: `brakingOf`, màu đèn đuôi, mũi tên khác nhau giữa T và T+0,2 s, không lỗi console.
- Ghi chú: `psp` đã được gán trong `step()` từ trước; không cần sửa.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 19): mũi tên phát ra liên tục theo ga, quầng phanh nhỏ hơn (bản trước lưu `history/app_v34.html`)
- `scenefx.js`: `throttleOf`, `arrowStep` (trong `step()` qua `sub()`), `drawMotionArrows` vẽ `m.arr`. Hằng: ARW_V=6, ARW_GAP=.3, ARW_LMIN=4, ARW_LMAX=22.
- `env.js`: quầng phanh r=1,5, alpha .42.
- Video mẫu: reel Facebook 1496473378966405 (đã mở bằng trình duyệt tích hợp, không đăng nhập). Chevron xanh đi ra từ đầu xe, mờ dần.
- Video trong `reference_from_user` (`5dea9ec7…`, `85e2bf1c…`): không có mũi tên theo ga rõ ràng; `5dea9ec7` là cảnh có mũi tên làn đường.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 21): mũi tên gắn với xe, ngay trước đầu xe khi nhấn ga (bản trước lưu `history/app_v35.html`)
- Người dùng chọn kiểu reel 1. `scenefx.js`: ARW_REL=3, ARW_GAP=.35, ARW_LMIN=1.2, ARW_LMAX=6. Mũi tên lưu quãng đã đi `d`, vị trí tính từ pose xe mỗi khung.
- Đo: cách tâm xe 2,7–3,9 m; sống 2,2 s sau khi nhả ga; không lỗi console.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 22): mũi tên gần xe, nhỏ, nhạt, đi theo cung lái lúc phát (bản trước lưu `history/app_v36.html`)
- `scenefx.js`: `arrowPose(m,a,base,L)` tính vị trí theo cung tròn (độ cong tan(a.w)/L, lùi đảo dấu). Mốc phát base = A.l/2+.05. Màu #6ee7b7 / #fca5a5, độ đậm .2+.4k, kích thước .5+.25k. Đường cong hướng dẫn mờ (.18) vẽ từ lúc phát tới hết quãng đường.
- Đo: cách tâm xe 3,2 m; góc quay cùng dấu góc lái; không lỗi console.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 23): bỏ đường cong mờ, quãng đường mũi tên còn 40% (bản trước lưu `history/app_v37.html`)
- `drawMotionArrows`: bỏ khối vẽ đường cong hướng dẫn mờ.
- `scenefx.js`: ARW_LMIN=.48, ARW_LMAX=2.4 (40%).
- Đo: quãng đường lớn nhất 2,76 m; không lỗi console.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 24): gương chiếu hậu (bản trước lưu `history/app_v38.html`)
- `render.js`: `drawScene(g,W,H,c,editing,mat)`, `drawTop(g,W,H,c,mat)`, `drawMirror(g,W,H)`. Gương dùng ma trận quay (trục xuống = hướng tiến, camera 7 m phía sau, rộng 22 m), lật ngang. Gọi trong `render` và `renderVideo`.
- `ui.js` (`carPanel`): bật/tắt, cỡ, vị trí ngang/dọc (VIEW().mirror, mirrorSize, mirrorX, mirrorY).
- Đã kiểm tra: không lỗi; hướng gương đúng bằng ảnh chụp.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 25): gương hông trái/phải; mũi tên chậm dần (bản trước lưu `history/app_v39.html`)
- `render.js`: `drawMirror` → hai gương hông (`drawSideMirror`), nhìn về phía sau, lệch ±2 m, nén mặt đất theo KY=.6. VIEW: mirrorL, mirrorR, mirrorSize, mirrorLX, mirrorRX, mirrorY.
- `scenefx.js`: mũi tên ease-out: a.age, a.p, a.d = L(1-(1-p)²), T = .8+.8·ga. ARW_REL đã bỏ.
- Đã đo: tốc độ giảm đều tới 0 tại L.
- Chưa commit. Người dùng chưa xác nhận.

## 02/12/2026 (lần 26): sửa bóng chói ở đầu thẻ mẹo (bản trước lưu `history/app_v40.html`)
- `popups.js` (`popCard`): thêm `g.clip()` sau khi tô gradient đầu thẻ, để vòng trang trí không tràn ra ngoài thẻ.
- Đã kiểm tra: vẽ thẻ ở độ phóng lớn, vòng nằm trong đầu thẻ. Không lỗi console.
- Chưa commit. Người dùng chưa xác nhận.

## 06/12/2026 (lần 47): vùng phanh đèn vàng, bong bóng bị chặn, bảng kết quả (bản trước lưu `history/app_v61.html`)
- Thêm `lawfx.js`; sửa `render.js` (gọi `drawYellowZones`, `drawScore`), `scenefx.js` (`drawBubbles` nối `blockedTalks()`), `patch.py` (`lawStep()` sau `skidStep()`, thêm module), `ui.js` (2 ô chọn trong Hiển thị, `scorePanel` ở tab Mẹo), `extra3.js` (`scoreCfg()` trong `migrate3`).
- Bài học: xe ngang `obey` không tự nhường xe đứng giữa ngã tư; phải bật `yJunc`, nếu không sẽ va chạm. Xe `obey:true` đi làn rẽ phải (x=5,25) không có mũi tên thì đứng yên; dùng điểm dừng có `wait`.
- Chưa commit. Người dùng chưa xác nhận.

## 07/12/2026 (lần 48): vạch mắt võng dạng cung (bản trước lưu `history/app_v62.html`)
- Thêm `yellowarc` (areas.js), khung chọn ở render.js, `inBox` ở patch.py. Cảnh `video2_mat_vong_re_phai_3.json`. Chưa commit. Người dùng chưa xác nhận.

## 07/12/2026 (lần 49): khung nhấp nháy làm nổi bật (bản trước lưu `history/app_v63.html`)
- extra3.js (`drawHighlights`, `hlFields`), render.js (`drawTop`), ui.js (2 chỗ gọi `hlFields`). Nháy theo `T` nên đứng yên khi cảnh dừng. Chưa commit. Người dùng chưa xác nhận.

## 07/12/2026 (lần 50): viền sáng theo hình vật `hlDraw`, độ dày `hlW` (bản trước lưu `history/app_v64.html`)
- Khung chữ nhật phủ ở lớp trên cùng che vật khác nên bỏ. Chưa commit. Người dùng chưa xác nhận.

## 07/12/2026 (lần 51): quầng sáng `hlGlow`, `hlGlowA` (bản trước lưu `history/app_v65.html`)
- Chưa commit. Người dùng chưa xác nhận.

## 08/12/2026 (lần 52): mở cửa ô tô, ngã xe máy, hiệu ứng `look`, chuyển cảnh `redflash`/`brake` (bản trước lưu `history/app_v66.html`)
- Thêm `doorfall.js` (sau lawfx.js, trước ui.js trong `patch.py`). Bọc `boxesOf` (thêm hộp cánh cửa), `drawVehicle` (vẽ cửa; xe đã ngã thì vẽ `drawFallen`), `step` (`fallStep`, `riderCrash`, `cutSounds`), `drawFx` (`drawLook`), `drawCut` (`drawRedFlash` vẽ trước), `playFx` (`look` im lặng nếu không có `snd`).
- `ui.js`: gọi `doorFallUI(v)` sau ô "Ẩn lúc" trong bảng xe (ô tô: "Mở cửa xe"; xe máy/xe đạp: "Ngã xe").
- Trường mới vắng mặt = tắt, nên không sửa `migrate()`. Cảnh mẫu `data/video_mau/video6_mo_cua_xe_mat_an_toan.json`.
- Người lái văng ra có hộp va chạm riêng, khoá `pairHit` dạng `'nga:'+id xe ngã+'|'+id xe kia` để không trùng va chạm xe–xe.
- Chưa xuất MP4 thử. Chưa commit. Người dùng chưa xác nhận.

## 08/12/2026 (lần 53): công tắc banner lỗi `view.flash`, khoảng thời gian vệt bánh `view.skidFrom/skidTo` (bản trước lưu `history/app_v67.html`)
- Người dùng muốn bỏ banner "✗ Va chạm với ..." trong video 6: banner là `flash` do `violate()` của `judge()` xe chính; thêm điều kiện `VIEW().flash!='off'` trong `drawFlash` (render.js), ô chọn trong `carPanel` (ui.js).
- Người dùng muốn vệt bánh bật theo giờ bắt đầu/kết thúc: `skidWin()` trong skid.js, dùng ở `skidStep` và `drawSkids`; hai ô số trong `carPanel` khi `skid=='on'`.
- Trường vắng mặt = như cũ (banner bật, vệt không giới hạn giờ); `carPanel` điền mặc định khi mở bảng. Chưa xuất MP4.

## 08/12/2026 (lần 54): vệt bánh riêng từng xe `v.skid`, `v.skidFrom`, `v.skidTo` (bản trước lưu `history/app_v68.html`)
- Người dùng muốn bật/tắt vệt bánh cho từng xe. Xe 'auto' theo cài đặt chung (lần 53), 'on' dùng giờ riêng (bật được cả khi cài đặt chung tắt), 'off' không vệt. `skidStep`/`drawSkids` bỏ kiểm tra chung ở đầu hàm, xét `skidVis(o.v)` cho từng xe. Ô chỉnh `skidUI(v)` gọi sau `doorFallUI(v)` trong ui.js.
- Trường vắng mặt = 'auto' nên file cũ chạy như trước. Chưa xuất MP4.

## 08/12/2026 (lần 55): phanh gấp `v.brakeAt/brakeTo`; vệt bánh chỉ theo từng xe (bản trước lưu `history/app_v69.html`)
- Người dùng muốn công tắc phanh gấp theo thời gian, và vệt bánh bật/tắt theo từng xe, không dùng chung. `envSpeed` là `const` nên sửa thẳng env.js: `if(brakeHold(v))return 0` (brakeHold ở skid.js, gọi lúc chạy nên thứ tự ghép không ảnh hưởng).
- Bỏ `VIEW().skid/skidFrom/skidTo` khỏi giao diện và khỏi `skidVis`; `skidMigrate` chuyển file cũ. Video 6 đã chuyển: xe đã đặt 'off' giữ nguyên, còn lại 'on'.

## 08/12/2026 (lần 56): cây tối theo highlight xe (bản trước lưu `history/app_v70.html`)
- Người dùng báo: khi highlight xe, cây vẫn sáng, phủ lên. Do cây nằm ở `drawTop` trên lớp tối của `drawFx`. Sửa trong `drawTop` (render.js) bằng canvas phụ `treeCv` + `source-atop`, độ tối lấy từ `focusDim()`.

## 10/12/2026 — 5 cảnh JSON từ top 5 reels trang mẫu "Lái Xe Dễ Hiểu"
- Quét 40 reel (lượt xem + cảm xúc từ thẻ meta, chưa đăng nhập). Chọn 5: làn phải muốn đi thẳng (597K), xe cấp cứu đèn đỏ (489K), phố một chiều lỡ ngõ (134K), rẽ trái đèn xanh tròn (89K), ra khỏi chỗ đỗ (83K).
- Thêm `data/video_mau/video7_…` tới `video11_…json`, tài liệu `data/video_mau/TOP5_REELS_LAIXEDEHIEU.md`, bộ sinh + công cụ dò/chụp `data/video_mau/cong_cu_top5/`. Không sửa mã app.
- Mẹo engine rút ra: điểm cuối `pts` không được `v:0` (xe phanh từ đầu); `keep:true` coi xe làn bên sát cạnh là xe phía trước; cảnh lùi xe dựng bằng `rec` + `recHz:60`; `cuts[].clear` mặc định xoá xe bắt đầu trước mốc.
- Kiểm chứng: 0 lỗi JS, va chạm đúng kịch bản. Chưa xuất MP4.

## 10/12/2026 (lần 57): đèn lùi (bản trước lưu `history/app_v71.html`)
- Người dùng chọn làm "đèn lùi" trong 5 đề xuất. Module riêng `reverse.js` bọc `step`/`drawVehicle`/`drawFx`/`doorFallUI`, không sửa module khác ngoài danh sách ghép trong patch.py.
- Phát hiện lùi bằng độ dịch vị trí so với hướng đầu xe nên chạy cho cả `rec` (không có tốc độ âm). Giữ sáng 0,3 s sau lần lùi cuối để không chớp tắt.
- Lỗi suýt gặp: `revSound()` dùng `AC.sampleRate`; khi chưa bấm gì `AC` là null → chỉ phát khi `AC` có.

## 10/12/2026 (lần 58): xoay vật theo độ (bản trước lưu `history/app_v72.html`)
- Người dùng muốn ô xoay theo độ và nút xoay mỗi 15° khi chọn vật trên map, như biển báo. Trước đó biển báo không xoay (`drawSign` bỏ qua `o.r`), vật khác chỉ có ô chọn 45°.
- Tay nắm dùng toạ độ map (bán kính 64 px / cam.z) để khớp với `world()` của events.js, tránh lệch giữa điểm ảnh CSS và điểm ảnh canvas.

## 10/12/2026 (lần 59): thanh tiến độ trường hợp, vòng xuyến, video 12–17 (bản trước lưu `history/app_v73.html`)
- Người dùng muốn 6 video tiếp theo, dùng chữ "trường hợp", cho phép thêm tính năng trực quan, đóng vai editor để giữ chân người xem, cho nhiều agent làm song song.
- 3 agent (general-purpose) dựng video 12/17, 13/14, 15 theo `cong_cu_top6/BRIEF_TOP6.md`; mình làm tính năng + video 16 rồi duyệt cả 6 trên bản app mới.
- Lỗi đã sửa: răng cá vòng xuyến lúc đầu vẽ ở làn đi ra (vuông góc lấy sai chiều).
- Chỉnh kiểu editor: video 14 zoom 40→46 + ẩn tên toà nhà; video 16 hạ khung camera, cắt TH2 bớt 2 s.
- Mẹo: sau khi commit trên Windows các file .md có thể thành CRLF, sửa bằng script phải giữ kiểu xuống dòng.

## 10/12/2026 (lần 60): đèn đường nằm trên xe (bản trước lưu `history/app_v74.html`)
- Người dùng gửi ảnh: cần đèn đường bị ô tô đỗ che. Đèn ở trên cao nên phải vẽ trên xe. Tách bóng cột (giữ dưới xe) và thân đèn (sau xe, trước nhà).

## 10/12/2026 (lần 61): đoạn đường nhánh cong được (bản trước lưu `history/app_v75.html`)
- Người dùng: chỗ nối xương cá/vạch liền lệch 0,35 m (đã sửa), chữ TĂNG TỐC đè lên xương cá (dời lên làn), rồi yêu cầu vẽ lại nhánh nhập cho rõ (nhánh xéo từ dưới phải). Engine chỉ có đường dọc/ngang nên thêm `AREA.ramp` dạng cung tròn.
- Lần đầu cong 25°/80 m nhìn vẫn như song song và lề hai bên thành dải xám rộng → 40°/60 m, lề chỉ bên phải.

## 10/12/2026 (lần 62): xương cá ở khe nêm (bản trước lưu `history/app_v76.html`)
- Người dùng gửi ảnh thật nút nhập cao tốc: xương cá nằm ở khe giữa nhánh và đường chính, mũi ở chỗ chập; xe không được đè xương cá. Bản trước đặt xương cá trên làn tăng tốc nên xe từ nhánh chạy đè lên. Người dùng cũng có lúc thấy "không có nhánh" vì trang app trong trình duyệt chưa tải lại (bản cũ chưa có `AREA.ramp` thì bỏ qua vật lạ).
- Kiểm tra máy: đa giác khe nêm (từ `rampPts`/`rampOff`) × 6 điểm trên thân mỗi xe, mỗi bước mô phỏng.

## 10/12/2026 (lần 63): video 13 theo reel mẫu (bản trước lưu `history/app_v77.html`)
- Người dùng: "vẽ bản đồ vẫn chưa đúng, dựa vào video mẫu". Xem khung 0,3 s cỡ lớn: nhánh nhập chập vào ở góc ~9° (không tiếp tuyến đứng), xương cá tam giác 16 m đáy ~2,7 m, đảo cỏ mũi tròn ngay dưới đáy, cao tốc chỉ 2 làn/chiều, vạch chia làn tăng tốc dày (liền rồi đứt), cuối làn vát chéo, giá long môn biển xanh. Bài học: với cảnh dựng lại, xem khung mẫu ở kích thước lớn và đo tỉ lệ (≈41 px/m) trước khi vẽ.
- Lỗi khi làm: đoạn vát đặt x theo tâm dải nhưng `ramp` lấy gốc ở đầu trên → lệch 1,75 m; xe tải TH3 xuất phát ngang hàng nên va chạm khi nhập → cho xuất phát gần hơn để vượt trước.

## 11/12/2026 (lần 64): video 13 hoàn chỉnh (bản trước lưu `history/app_v78.html`)
- Người dùng: "lần này hoàn chỉnh, làm thật kỹ", rồi giới hạn "chỉ làm bài số 13". Tải 24 khung mẫu bằng Playwright (`grabref.py`), đo tỉ lệ, liệt kê chi tiết, thêm vật còn thiếu vào app, dựng lại, so từng khung.
- Lỗi gặp: đoạn vát đầu dưới xiên để hở khe đất → vẽ đoạn vát trước, kéo dải vạch đứt 1,5 m đè lên; xe tải TH1 nhả phanh rồi tăng tốc tông đuôi xe đỏ (va chạm 9,2 s, máy bắt được) → `keep:true` cho xe tải.
- Không chép khung hình video của kênh khác vào repo (repo đẩy lên GitHub).

## 11/12/2026 (lần 65): nút nhập cao tốc liền một khối (bản trước lưu `history/app_v79.html`)
- Bài học: muốn vạch kẻ liền mạch thì mọi đường phải là đường song song của MỘT đường cong (cùng pháp tuyến), không ghép nhiều mảnh tự vẽ vạch. Chỗ gặp đường chính: đặt vạch ĐÚNG trên đường mép (không lùi 0,18 m) để trùng vạch mép có sẵn; phủ nhựa cùng màu lên lề để che vạch mép vỉa hè mặc định của đường.
# 12/12/2026 — Thử nhận diện “Đô thị Việt Nam đương đại”
- Theo yêu cầu người dùng, áp dụng bộ màu kem–xám ấm–xanh rêu cho UI, nền bản đồ, đường/vỉa hè, cây, công trình, ruộng, người đi bộ và thẻ mẹo/luật/cảnh báo. Màu tín hiệu và màu xe tùy chỉnh được giữ để dễ đọc tình huống.
- `migrate3()` chuyển màu nền mặc định cũ `#8dbb7f` và vỉa hè mặc định cũ sang bảng màu mới; nền tùy chỉnh khác không đổi. Hình cây, nhà, ruộng, dải phân cách và popup được làm dịu màu.
- Kiểm tra: dựng lại thành công (433.223 ký tự), `node --check combined.js` đạt. `quick_check.js` không chạy được do Node không tìm thấy gói Playwright trong máy hiện tại.
- Giao bản thử; đang chờ người dùng duyệt phong cách. Bản trước: `history/app_v88.html`.

# 12/12/2026 — Vẽ lại model hướng “Đô thị Việt Nam đương đại”
- Người dùng làm rõ yêu cầu: cần thiết kế lại hình dáng model, không chỉ đổi màu. Dùng gói tổng hợp `deliverables/model_thiet_ke/` để đối chiếu nhóm xe, người, cảnh quan, đèn và popup.
- `patch.py`: làm mới nét nhận dạng sedan, scooter và các chi tiết thùng xe/buýt; xe ưu tiên/container tiếp tục dùng cấu trúc riêng để giữ cơ chế đèn nháy, bánh lái và khớp rơ-moóc. `actors.js`: dáng người đi bộ và người lái rõ các phần thân, đầu, tay/chân. `areas.js`: mái nhà phố, mái tòa nhà và cột đèn có lớp viền/chi tiết; `patch.py`: tán cây nhiều lớp. `signals.js`: vỏ đèn có gờ, ốc và viền quang học. `popups.js`: hoạ tiết đường cong đứt và thanh nhận diện bên thẻ.
- Giữ màu đèn, biển báo, vạch chuẩn và màu xe tùy chỉnh. Các phần hình học va chạm không đổi.
- Kiểm tra: dựng thành công (437.477 ký tự), `node --check combined.js` đạt. Chưa chạy được `quick_check.js` do thiếu Playwright; ảnh trình duyệt chưa xác minh được vì điều hướng file cục bộ bị chặn.
- Bản trước: `history/app_v89.html`; bản thử đang chờ người dùng duyệt.

# 13/12/2026 — Tái thiết kế hình khối nhận diện đô thị
- Người dùng phản hồi lượt trước chưa khác biệt rõ. Thêm `identity.js` để dựng lại silhouette và chi tiết sedan, pickup, xe tải, buýt, scooter/người lái, xe đạp, người đi bộ, xe ưu tiên, container; bổ sung bộ hình khối riêng cho nhà/cây, đèn đường, vỉa hè và mép đường.
- Ngôn ngữ tạo hình: khối bo góc, viền mực đậm, kính phân mảng và dấu nóc/đường gân lặp làm nhận diện; giữ màu xe tùy chỉnh, tín hiệu, biển báo, cấu trúc vật lý và hành vi chuyển động.
- Kiểm tra: dựng lại thành công, `node --check combined.js` đạt, `git diff --check` đạt. `quick_check.js` chưa xác minh được do thiếu Playwright; xem trước trên trình duyệt file cục bộ bị chính sách chặn.
- Lưu bản trước tại `history/app_v90.html`; giao bản thử mới trong `app/` và `deliverables/`, đang chờ người dùng đánh giá.

# 13/12/2026 — Áp dụng thử phong cách hoạt hình trung tính sáng cho toàn bộ model
- Theo mẫu người dùng chọn, áp dụng xử lý hình khối nhận diện cho xe con/bán tải/tải/buýt/container, xe ưu tiên, xe máy và người đi cùng; đồng bộ tiếp nhà/cây, vỏ đèn, cột đèn, vỉa hè/mép đường và các popup mẹo qua các module nhận diện.
- `identity.js`: tinh chỉnh bảng viền/kính/cảnh quan sáng và trung tính; giữ thao tác lái, hành vi đèn nháy, va chạm, khớp container và dữ liệu chuyển động.
- Lưu bản trước (`app` đã được khôi phục về v88) tại `history/app_v91.html`; giao bản dựng mới trong `app/` và `deliverables/`.
- Kiểm tra: dựng thành công; `node --check combined.js` đạt; `git diff --check` đạt. `quick_check.js` không chạy được do thiếu gói Node Playwright; chưa kiểm chứng render tương tác trong trình duyệt.

# 13/12/2026 — Lần 74: 15 bộ mẫu thiết kế và bản thử Tranh Đông Hồ
- Vẽ 15 bộ phong cách, mỗi bộ 60 model, chỉ ra ảnh: `deliverables/model_thiet_ke/5_bo_mau_moi/` (mã ở `nguon/`). Người dùng thích bộ 11 (Đông Hồ) và 15 (vải nỉ); bộ 11 phải bỏ hoa trên xe. Chọn bộ 11 với mặt đường xám `#716d67` vì đường màu giấy trông như đường đất.
- Thêm `src/modules/dongho.js`, `src/build/ban_thu_dong_ho.py`; giao file thử riêng, không đụng app chính.
- Phát hiện app đang chạy là v88, không khớp `src/` đang sửa dở, nên dựng bản thử từ file app thay vì từ `src/`.
- Bản thử tự lưu vào khoá `saban1_dongho` (lần đầu đọc từ `saban1`) để không ghi đè cảnh của app chính.
- Bài học: vẽ nhiều nét mỗi khung thì lưu sẵn thành ảnh theo nấc phóng và bỏ qua vật ngoài màn hình; bánh xe và thanh đèn ưu tiên vẽ tách lớp để không phải lưu quá nhiều ảnh.

# 13/12/2026 — Lần 75: khung nhiều kiểu hình, Đông Hồ vào app chính
- Người dùng duyệt bản thử, yêu cầu có ô chọn kiểu để sau này thêm kiểu khác, và đồng bộ cả mẹo, popup, chữ, hiệu ứng.
- `styles.js` bọc các hàm vẽ (`STYLE_HOOKS`) và `MODEL`: kiểu đang chọn có hàm thì dùng, không có thì gọi bản gốc. `YELLOW/WH/ASPHALT` trong roads.js đổi từ const sang let để `styleSync()` đổi theo kiểu.
- Script `ban_thu_dong_ho.py` đã bỏ (module đổi tên thành `style_dongho.js`). File `deliverables/ban_thu_dong_ho/*.html` là bản thử cũ, không cập nhật nữa.
- Công cụ mới: `00_AI_MEMORY/tools/chup_khung.js` (chụp khung theo kiểu; so hai app từng điểm ảnh).
- Bài học: các hàm như `drawFx`, `drawCut`, `drawArea` được nhiều module bọc chồng; thay cả hàm phải gọi lại các lớp bọc (nhãn LÙI, con mắt quan sát, đá đèn far từng bị mất vì vậy).

# 13/12/2026 — Lần 76: màu xe chọn nhanh, dải quét quan sát
- Theo yêu cầu người dùng: bảng màu nhanh cho xe, chuyển "Xuất phát sau"/"Ẩn lúc" xuống Lịch trình, chỉnh được dải quét của hiệu ứng quan sát. Trước đây hiệu ứng này có trường `side` nhưng không có ô chọn trong app.

# Lần 77: kéo chỉnh dải quét trên bản đồ
- `lookdrag.js` bọc `drawSelRing` vì hàm này được gọi cuối cùng ở cả ba chế độ xem với đúng camera; lưu camera đó (`lookView`) để đổi toạ độ chuột.

# Lần 78: đèn xe kiểu Đông Hồ
- Người dùng: đèn chưa đúng góc nhìn. Cách làm: cắt dải theo chính đường viền thân xe (clip thân, tô nét dày theo viền) nên đèn luôn ôm đúng góc của mọi loại xe.

# Lần 79: mẫu xe chính "Mũi tên + LC"
- Xe chính hay được nhân bản cho từng "Trường hợp" trong video, nên có nút đổi hàng loạt theo màu. `xeChinh` là hàm khai báo vì `demo()` gọi ngay lúc nạp trang.
- Không dùng hoạ tiết tia đỏ toả từ mặt trời: giống cờ "mặt trời mọc".

# Lần 80: mẫu xe chính thành mặc định
- Đã rà 21 file cảnh: mọi ô tô trùng màu xe chính đều là bản của xe chính cho trường hợp khác; không thẻ mẹo nào nhắc màu xe. Nếu sau này viết lời mẹo, đừng gọi "xe đỏ", gọi "xe chính" hoặc "xe LC".

# Lần 81: cây và cột đèn trong cảnh đêm
- Trước đây cây vẽ sau `drawEnv` nên sáng như ban ngày giữa đêm. `envLast` nhớ camera của lần phủ tối gần nhất; camera khác (vùng ngoài khung xuất) thì không phủ.

# Lần 82: mẫu chính Sóng chàm
- Nhiều video cũ có xe trắng khác đi cùng; mẫu 6 chỉ khác ở đuôi và gương nên ở cỡ nhỏ kém nổi hơn mẫu 11. Đã báo người dùng.


# Lần 102 (16/12/2026): bánh trước thẳng khi xe lùi
- Người dùng thấy bài 21 lùi mà bánh trước bẻ lái sang một bên. `followPath` lấy góc bánh = hướng từ cầu trước tới điểm kế tiếp trừ hướng xe; lùi thì điểm đó ở sau đuôi nên góc ≈ 180°, `drawVehicle` kẹp còn 0,75 rad (43°). `wind.js` cũng đọc góc này.
- `patch.py`: góc lệch quá 90° thì cộng 180°. Chỉ đổi xe đang lùi; xe chạy tới không thể lệch quá 90°, nên cảnh cũ không đổi (đã so ảnh bài 16, 23, 27).
- Skill: `kiem_tra.py` đo góc bánh trong lúc lùi (> 8° là LỖI); quy tắc mới về bánh lùi và xe cứu hỏa (`fire`). Bản trước: `history/app_v119.html`.

# Lần 103 (17/12/2026): sông và cầu
- Người dùng chê bài 32 "cầu và sông không giống gì": app chưa có mặt nước, trước đó ghép bằng khối nhà. Thêm `song.js`: `AREA.river` (w dọc dòng, len bề rộng sông, bank bờ kè, flow tốc độ gợn sóng; gợn sóng tính từ `T` và hàm băm), `AREA.bridge` (w, len, shadow).
- `render.js`: sông rồi cầu vẽ trước `drawRoads`, loại khỏi lớp mặt đất chung, nên đường thật và dải `ramp` đều nằm trên mặt cầu.
- Kiểm tra: 0 lỗi JS; bài 21, 23, 27_3 ảnh giống hệt bản v120. Bản trước: `history/app_v120.html`.

# Lần 104 (17/12/2026): vẽ lại cầu, sông; đường thu hẹp trước cầu (bài 32)
- Người dùng: "bài 32 cầu vẽ vẫn chưa đẹp"; muốn đường hẹp lại trước cầu, có biển cầu hẹp, xe TH1 xuất phát trước biển cấm vượt, cầu và sông nước chảy đẹp, dễ hiểu hơn.
- `ramp.js`: trường `w1` (bề rộng ở đầu dưới, 0 = như `w`) để dải đường thu hẹp hoặc nở dần; hàm mới `rampHalf`, `rampAdd`, `rampMul`. `rampOff` nhận khoảng lệch là hàm theo chỉ số điểm.
- `song.js` vẽ lại: sông có bờ đất dốc, mép nước lượn, cỏ lau, đá; dòng chảy giữa nhanh sát bờ chậm, lấp lánh theo `T`. Cầu: trụ giữa sông (`piers`), nước dồn ở mũi trụ và gợn hình cung trôi về hạ lưu (lấy `flow` của sông dưới cầu, `songDuoi`), bóng cầu thu dần về hai đầu, lề bộ hành có khe, lan can có cột và ống thép, trụ đầu cầu bốn góc, hộ lan tôn sóng dẫn vào cầu (`apron`, `flare`), bia tên cầu (`name`). Bỏ tường cánh dạng que.
- Bài 32: đường 10,4 m thu còn 6,6 m trong 30 m trước cầu (nở lại sau cầu); biển W.212 cầu hẹp (y=44) rồi P.125 (y=22); TH1 xuất phát y=62, trước cả hai biển, hai khung phóng to lần lượt hai biển; TH2, TH3 dời cho khớp vạch liền mới. Dài 51,1 giây.
- Kiểm tra: `node --check`, `quick_check.js` 0 lỗi JS; bài 23, 30 ảnh giống hệt bản trước; `kiem_tra.py` ĐẠT; xem cả kiểu Gốc và Đông Hồ; xuất thử 4 giây MP4. Bản trước: `history/app_v121.html`.

# Lần 105 (17/12/2026): nước quanh trụ cầu trông thật hơn; đổi tên cầu bài 32
- Người dùng khoanh vùng mũi trụ, vệt sau trụ và bia tên: đổi thành "CẦU PHÚ THỨ" (viết hoa), sóng và hiệu ứng nước đẹp, thật hơn.
- `song.js`: bỏ chấm xanh trước mũi trụ, thay bằng hai vòng sóng ôm mũi trụ đập nhịp nhẹ; bọt chảy sát hai bên thân trụ; vệt nước xáo sau trụ là 9 vệt elip tô nhạt dần ra mép (không cạnh cứng); 22 nét bọt cong trôi theo dòng, toả rộng, nhạt dần; xoáy nhỏ so le, mờ. Gợn sông có thêm nét tối ngay dưới (mặt khuất), nên mặt nước có khối.
- Kiểm tra: 0 lỗi JS, `kiem_tra.py` ĐẠT, xuất thử 3 giây MP4. Bản trước: `history/app_v122.html`.


# 18/12/2026 (tiếp lần 106): ngưỡng độ dài 55 giây; rút bài 37
- Người dùng: "khoảng dưới 55s thì khỏi cần sửa". Trong 15 bài 32–46, chỉ bài 37 (56,4) vượt.
- `rut_ngan.py` không cắt thêm được (sự kiện ngay sau mốc trường hợp). Viết `cong_cu_top6/rut37.py`: TH3 xe ngược chiều xuất phát xa hơn 1,8 giây đường, xe chính quay đầu sớm 1,8 giây, nhìn trước sớm theo, khung "CHỖ ĐƯỢC QUAY ĐẦU" sớm 0,6 giây và dài 2,0 giây; mọi mốc sau lùi lên (`doi_gio`). Ra `video37_sot_bien_cam_re_trai_4.json`, 54,6 giây; `kiem_tra.py` ĐẠT, không va chạm, ảnh lưới TH3: xe dừng khoảng 1 giây cho xe ngược chiều qua rồi quay đầu.
- Skill: `kiem_tra.py` chỉ nhắc khi video từ 55 giây; `SKILL.md`, `kenh.md`, `noi-dung.md`, `bien-tap.md`, khung mẫu ghi "nhắm 30–45, dưới 55 thì không cần sửa".

# 18/12/2026: bài 37 bản `_7`, vạch đứt ở chỗ quay đầu
- Người dùng: đoạn quay đầu phải có vạch đứt. Vá JSON bằng `cong_cu_top6/va37.py` (8 miếng nhựa phủ lên hai vạch vàng liền trong chỗ mở 9 m, còn 3 nét 1,5 m mỗi bên). Không sửa app.

# Lần 140 (22/12/2026): góc nhìn từ ghế tài xế, bóng x-ray (bài 48)
- Người dùng muốn trường hợp 2 có góc nhìn trong xe như thật, xe máy khuất dưới mũi xe nhưng người xem thấy bóng x-ray.
- `ghelai.js`: mặt đường vẽ từ trên xuống lên tấm ảnh riêng rồi trải phối cảnh từng hàng nên vạch khớp map; xe máy, người là bao lồi của các quả cầu đã chiếu, nhìn hướng nào cũng đúng, dùng lại cho x-ray. Điểm mù không vẽ giả: capô vẽ đè lên cảnh.
- `hash()` là số không dấu: dùng `>>>`, `>>` ra số âm làm chỉ số mảng hỏng.

# Lần 141 (22/12/2026): bàn tay, vùng quét gộp, container giữ làn (bài 48)
- Người dùng chê bàn tay xấu, ngược ngón; vệt container tách hai dải khó nhìn; container đè vạch liền trước khi rẽ.
- Nhìn từ ghế lái phải thấy mu tay và ngón cái phía trong vành; bản đầu vẽ bốn ngón đè lên mặt vành là sai.
- Soi xe lên lề phải xét dọc hông thùng, không chỉ bốn góc: thùng 40 feet quẹt góc lề bằng hông.

# Lần 142 (23/12/2026): bàn tay dựng khối 3D
- Hai lần vẽ tay bằng nét vector đều bị chê xấu. Chuyển sang dựng khối (SDF, raymarching) bằng Node, ra ảnh trong suốt nhúng vào app: (người dùng không chọn hướng này, xem lần 143).

# Lần 143 (23/12/2026): bàn tay tài xế 2D
- Người dùng gửi ảnh mẫu rồi nói "vẽ 2d thôi, đưa tôi vài mẫu duyệt". Vẽ theo đúng tỉ lệ đo trên ảnh mẫu thì dáng tay mới đạt; các bản tự nghĩ dáng trước đó đều bị chê. Hình khó (tay, người): xin ảnh mẫu và đưa vài mẫu trước khi gắn vào app.

# Lần 144 (23/12/2026): góc nhìn xe máy (bài 49)
- Muốn người đi bộ khuất thật thì canh theo hình học: từ mắt người lái qua góc trước bên trái xe buýt. Người bước ra khỏi vùng khuất khoảng 0,5 giây trước lúc phanh.
- Cảnh nhìn từ xe đang chạy vẽ lại mặt đường mỗi khung, nên chậm hơn khung đứng yên.
