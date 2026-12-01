# CURRENT STATUS (01/12/2026)

## Mới nhất (02/12/2026, lần 5): bàn đạp ga có mức, nhãn hết lái theo góc tới hạn
- Bàn đạp ga (`patch.py`, nhánh lái thủ công): `o.pedal` tăng 1,5/s khi giữ tiến, giảm 3/s khi nhả; gia tốc = pedal × 4 m/s² (D), ga nhẹ thì xe nhích chậm.
- Mũi tên: theo `m.pedal` (làm mượt `m.gaS`): ga nhẹ thì gần và mảnh, ga mạnh thì thưa và dày. Hiện cả khi xe gần đứng yên; ẩn ở số P, N.
- Nhãn lái: "Hết lái trái/phải" chỉ khi đang giữ phím lái và vô lăng chạm góc tới hạn `clamp(.6−|sp|·.027, .12, .6)`; vô lăng tự trả về vẫn báo "Lái trái/phải X°"; về 0 là "Thẳng lái".
- Đã thử: chụp ga nhẹ, ga mạnh, lùi và nhãn khi giữ lái ở góc tới hạn; không lỗi JS. Video mẫu: chỉ xem được vài khung (ga nhẹ "làm lại", ga đều), chưa đo được khoảng cách theo tốc độ.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v20.html`.

## Mới nhất trước đó (02/12/2026, lần 4): nhãn lái theo phím, mũi tên theo ga có nút tắt mở
- Nhãn lái (`drawHud`): đang giữ phím lái → "Lái trái/phải X°"; thả phím (xe tay) hoặc vô lăng đang về giữa → "Hết lái trái/phải"; về đúng giữa → "Thẳng lái".
- Mũi tên (`drawMotionArrows`): ga (`m.gaS`, làm mượt; xe tay theo phím tiến/lùi, xe theo lịch trình theo gia tốc) quyết định độ dày (0,2–0,44 m), độ dài và khoảng cách (1,2–2,6 m). Nút bật/tắt: Xe > Hiển thị > "Mũi tên tiến/lùi" (mặc định Bật).
- Đã thử: chụp khi giữ lái, thả lái, và về giữa; không lỗi JS.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v19.html`.

## Mới nhất trước đó (02/12/2026, lần 3): nhãn hết lái, mũi tên mảnh hơn
- Nhãn lái (`drawHud`): khi vô lăng đang về giữa sau khi đánh lái, hiện "Hết lái trái" hoặc "Hết lái phải"; về 0 thì "Lái thẳng". Theo dõi bằng `m.hudPrev` và `m.hudSide`.
- Mũi tên (`drawMotionArrows`): mảnh (nét 0,3 m, không viền đen), cách nhau 1,9 m, chạy chậm 0,5 m/s, số lượng theo ga.
- Đã thử: chụp khi tiến, rẽ và lúc vô lăng đang về giữa; không lỗi JS.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v18.html`.

## Mới nhất trước đó (02/12/2026, lần 2): vệt bánh và mũi tên theo ga
- Vệt bánh xe của xe điều khiển tay (`motionPath` trong `drawMotionArrows`): đi theo góc lái hiện tại, cả khi tiến và lùi.
- Mũi tên: sát đầu xe (hoặc đuôi khi lùi), dài theo ga (suy ra từ gia tốc `(sp-psp)/DT`). Xanh khi tiến, đỏ khi lùi. Không ga thì không có mũi tên.
- Vô lăng quay đúng chiều rẽ; nhãn lái ghi cả góc, ví dụ "Lái trái 7°", "Lái thẳng".
- Đã thử bằng Edge: chụp khi tiến, lùi và rẽ; kiểm tra phím 1–4 và logic số. Chưa thử: xuất MP4; trên điện thoại.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v17.html`.

## Mới nhất trước đó (02/12/2026): số P N R D, phím 1–4, mũi tên tiến/lùi, vỉa hè bo tròn
- Số P N R D (`scenefx.js`: `setGear`, `drawHud`; `patch.py`: nhánh lái thủ công): P giữ xe đứng yên, R lùi (ga tối đa 12 km/h), N không truyền động (xe trôi chậm), D tiến. Chỉ đổi sang P, R, D khi xe đã dừng. Phím: 1 = P, 2 = R, 3 = N, 4 = D (chỉ khi Tự lái).
- Bảng số kiểu video mẫu (vô lăng bên trái, hàng số bên phải), nút TIẾN (xanh) / LÙI (đỏ) giữa phía dưới; mũi tên xanh phía trước khi tiến, đỏ phía sau khi lùi (`drawMotionArrows`). Đều bật ở Tab Xe > Hiển thị.
- Vỉa hè (`roads.js`): góc khối vỉa hè và góc mép đường bo tròn; viền đá trắng dọc mép và ở cung góc.
- Đã thử: logic số qua mô phỏng (P đứng yên, R lùi, D không đổi khi đang lùi, N không tăng tốc); phím 1–4; chụp tiến/lùi/vỉa hè. Chưa thử: xuất MP4; trên điện thoại.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v16.html`.

## Mới nhất trước đó (02/12/2026): vệt đường đi nét hơn, bảng số và vô lăng
- Vệt đường đi (`scenefx.js`, `drawPathGuides`): nét liền, vùng phủ là dải giữa hai mép thân xe, mẫu vị trí mỗi 0,1 m (`futurePoses`).
- Bảng số P R N D và vô lăng (`drawHud`, gọi trong `renderVideo` trước popup): tắt mặc định, bật ở Tab Xe > Hiển thị > "Bảng số và vô lăng". Số D khi xe đang chạy, N khi dừng, P khi đã đi hết; chữ "Lái thẳng/trái/phải" theo `m.wheel`.
- Đã thử bằng Edge: chụp vệt đường và bảng lái; chưa thử xuất MP4 và chưa thử trên điện thoại.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v15.html`.

## Mới nhất (01/12/2026): màu vỉa hè và đèn tín hiệu vẽ lại
- Vỉa hè: `S.map.sideColor` (mặc định `#c4b296`, đặt trong `migrate()`), chỉnh ở tab Map: ô màu + 4 màu mẫu. Màu vạch gạch lấy theo màu vỉa hè (`roads.js`, `drawRoads`).
- Đèn (`signals.js`): `housing()` vỏ kim loại có gradient; `bulb()` có gradient, quầng sáng, phản chiếu kính, mái che; `countBox()` số đếm có viền và quầng màu. Kích thước và vị trí không đổi.
- Đã thử bằng Edge: chạy cảnh 55 s không lỗi JS; vỉa hè đổi màu đúng; chụp đèn cận cảnh. Chưa thử: đèn kiểu mũi tên, đèn người đi bộ, đèn trên giá long môn, đèn ban đêm.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v14.html`.

## Cảnh mới (01/12/2026): rẽ phải sai và đúng ở ngã tư đô thị
- `deliverables/tinh_huong_re_phai_sai_va_dung_lan.json`: 3 cách sai (không xi nhan, rẽ vào làn trong, cắt sang làn ngược) rồi cách đúng; 27 xe, phần lớn xe máy; đèn dọc xanh 60 s. Mở bằng 📂 Mở file. Không có va chạm trong mô phỏng (đo bằng Edge). Chưa xuất MP4.
- Lỗi có sẵn, chưa sửa: `playCrash` gọi `synth()` khi âm thanh chưa khởi tạo (`AC` = null) nên có thể ném lỗi nếu có va chạm trước khi bấm bất kỳ phím/chuột nào.

## Mới nhất: bong bóng thoại vẽ lại, popup mẹo đẹp hơn
- Bong bóng (`scenefx.js`): mỗi kiểu một hình rõ ràng: lời nói (khung bo tròn + đuôi), bực mình (sao nổ đều cánh, không đuôi), suy nghĩ (đám mây ghép vòng tròn + 2 chấm nối). Viền vẽ bằng `inkFill()`: nét đậm rồi tô trắng, nên đuôi không có vệt nối.
- Popup mẹo (`popups.js`, `popLayout`): đầu màu gradient, dòng nhỏ phía trên tiêu đề, huy hiệu biểu tượng, nền trắng có viền mỏng, khối luật có thanh màu bên trái. Nhãn phần nội dung bị bỏ khi trùng với dòng trên đầu.
- Đã thử: ảnh chụp popup (ngang, dọc) và bong bóng (phóng to); cảnh mẫu 0 lỗi JS; bản thử cảnh cứu thương vẫn chạy.
- **Chưa thử**: xuất MP4 có popup mới; popup dài nhiều dòng; bong bóng ở khung dọc.
- Người dùng xác nhận "ổn" ngày 01/12/2026 (các mục "chưa thử" ở trên tôi vẫn chưa kiểm tra). Chưa commit. Bản trước: `history/app_v13.html`.

## Mới nhất: thoại, dấu ✓/✗ trên đèn, bóng đổ, vệt đường đi, xe bán tải
- Hiệu ứng mới `talk` (💬 nói / suy nghĩ / bực mình) và `path` (🛞 vùng phủ, vệt bánh, mũi tên, nhãn "ĐẦU XE"). Bóng đổ `S.view.shadow` (`medium` mặc định | `light` | `off`; "off" bỏ hẳn bóng). Loại xe `pickup`.
- Đã thử bằng Edge không giao diện: 4 map mẫu và cảnh cứu thương 0 va chạm; đường vẽ trước lệch xe thật tối đa 0,125 m (một ô tô rẽ); ảnh chụp từng tính năng; 0 lỗi JS.
- Cảnh cũ xuất lại sẽ khác bản trước (bóng mới, lớp ✓/✗).
- **Chưa thử**: xuất MP4, âm thanh, hiệu năng cảnh đông xe lúc đêm mưa, thoại/vệt đường ở khung dọc bằng ảnh.
- Người dùng xác nhận "ổn" ngày 01/12/2026 (các mục "chưa thử" ở trên tôi vẫn chưa kiểm tra). Chưa commit. Bản trước: `history/app_v12.html`.

## Mới nhất: xe container, người đi bộ lên xe buýt, bỏ sao xe quân sự
- Loại xe `container` (đầu kéo + rơ-moóc 20/40 feet, `v.cont`, `v.boxColor`), mã ở `src/modules/trailer.js`; các móc vào lõi ở cuối `patch.py`.
- Người đi bộ: `v.board` (id xe buýt), `v.busWait`. Điểm dừng của xe buýt phải có Chờ > 0 thì xe mới chờ người.
- Đã thử bằng Edge không giao diện: cảnh cứu thương giống hệt từng điểm ảnh bản trước (5 khung); 4 map mẫu 0 va chạm; lên xe sớm/muộn/không chờ, tông xe đang chạy; container rẽ, giữ khoảng cách, đâm ngang, đèn đỏ, tự lái, tua; ảnh chụp ban ngày và đêm.
- **Chưa thử**: xuất MP4 có container, phát lại lượt lái bằng container, mưa, âm thanh.
- Giới hạn: container không lùi, không tự đánh lái rộng (đặt điểm hẹp thì rơ-moóc leo lên vỉa hè). Chưa có người xuống xe buýt.
- Người dùng **chưa xác nhận**. Chưa commit. Bản trước: `history/app_v11.html`.

## Mới nhất: chế độ "🖼 Khung xuất" và vị trí riêng cho từng khung
- Nút trên thanh công cụ. Bên trong khung là đúng hình sẽ xuất (`out`), bên ngoài là map làm mờ; vẫn sửa được cảnh; kéo được popup, khung phóng to, tiêu đề. Kéo nền hoặc lăn chuột = chỉnh góc nhìn, có nút "Lưu khung này tại giây đang xem" (thêm lệnh camera `point`) và "Về góc của video".
- Vị trí/cỡ popup, khung phóng to, tiêu đề nhớ riêng cho dọc và ngang (`.layouts`, đổi bằng `switchFrame`). Camera dùng chung một kịch bản.
- Đã thử bằng Edge không giao diện với sự kiện chuột giả lập: video dọc giống hệt từng điểm ảnh; kéo điểm lịch trình, tiêu đề, popup, khung phóng to, lưu khung camera ở cả hai khung đều đạt; 0 lỗi JS.
- **Chưa thử**: chuột và cảm ứng thật, màn hình điện thoại, độ mượt khi cảnh đêm mưa (chế độ này vẽ map hai lần mỗi khung), xuất MP4 khi đang bật chế độ.
- Người dùng xác nhận "ổn" ngày 01/12/2026 (các mục "chưa thử" ở trên tôi vẫn chưa kiểm tra). Chưa commit. Bản trước: `history/app_v10.html`.

## Mới nhất (01/12/2026): chọn khung hình đăng dọc hoặc ngang
- Tab File/Video, mục Quay video, ô "Khung hình đăng": Dọc 9:16 (1080×1920, mặc định) hoặc Ngang 16:9 (1920×1080). Lưu trong `S.rec.frame` (`'doc'` | `'ngang'`); file cũ mặc định dọc.
- Đã kiểm chứng bằng Edge không giao diện (Windows): khung dọc **giống hệt từng điểm ảnh** bản cũ tại giây 3, 12, 17, 30, 36 của cảnh cứu thương; 4 map mẫu ở khung ngang 0 lỗi JS, 0 va chạm; xuất MP4 1 giây ra đúng 1920×1080 và 1080×1920.
- **Chưa thử**: quay trực tiếp (MediaRecorder), kéo thả popup/khung phóng to ở khung ngang, xuất video dài, nghe âm thanh, `quick_check.js` (máy chưa có Node), test Python.
- Người dùng đã xác nhận "ổn" ngày 01/12/2026 (các mục "chưa thử" ở trên vẫn chưa được tôi kiểm tra). Chưa commit.
- Cảnh `deliverables/den_do_nhuong_xe_cuu_thuong.json` (đèn đỏ nhường xe cứu thương, 38 giây) chạy không lỗi; nội dung luật trong popup **chưa đối chiếu**.

## Phiên bản
- Bản mới nhất: `app/sa-ban-giao-thong.html` (296.440 byte), **giống hệt** `deliverables/sa-ban-giao-thong.html` (đã giao người dùng).
- Đây là kết quả giai đoạn 7, mới hơn `history/app_v8.html`. (Cập nhật 01/12: bản trước tính năng khung hình đã lưu thành `history/app_v9.html`; bản kế tiếp là v10.)
- Giai đoạn: **công cụ đã dùng được, nhiều tính năng, không có việc làm dở**. Đang chờ người dùng phản hồi bản cuối.

## Kiểm chứng trong phiên tiếp quản (cloud, 29/11/2026)
| Hạng mục | Kết quả |
|---|---|
| Dựng lại từ `src/` | Giống hệt từng byte bản trong `app/`. `node --check combined.js` không báo lỗi. |
| Chạy trong Chromium headless (`tools/quick_check.js`) | 7 tab; 4 map mẫu tua tới giây 20; **0 lỗi JS, 0 va chạm**; số xe khớp file mẫu. |
| Dữ liệu JSON (`data/`, `tests/helpers/`) | 12/12 file hợp lệ. |
| Video trong `deliverables/` | 3 file H.264 1080×1920 60 hình/giây (2 file AAC, file xe ưu tiên dùng Opus). |
| `MANIFEST.md` | 217/218 file khớp mã băm. `00_START_HERE.md` đã sửa sau khi lập manifest (3130 so với 3038 byte). |
| Bộ test Python `tests/*.py` | **Chưa chạy được ở cloud**: thiếu gói `playwright` cho Python. Kết quả "đạt" bên dưới là theo tài liệu gốc. |
| Xuất MP4 | **Chưa chạy lại** trong phiên này. |

## Kết quả test lần cuối (theo tài liệu gốc, chưa chạy lại)
smoke.py (4 cảnh chạy 45 giây, không lỗi, không va chạm); uit.py, beh.py, t7.py, t9.py, t11.py, t12.py đạt; xuất MP4 60 hình/giây đủ khung, ffmpeg giải mã không lỗi.

## Người dùng chưa xác nhận bằng mắt
Bản cuối gồm va chạm, đèn pha hình thang, khung phóng to, hoàn tác/làm lại, tiêu đề và mẹo trên cùng. Đã giao nhưng **chưa có phản hồi**.

## Giới hạn và vấn đề đã biết
- Chỉ thử trên Chromium. Xuất từng khung cần WebCodecs (Chrome/Edge, hoặc Safari bản mới). Không có AAC thì dùng Opus trong MP4; một số phần mềm cũ không phát được.
- Quay trực tiếp có thể giật trên máy chậm (~30 hình/giây). Xuất từng khung không bị.
- Cảnh đêm mưa tốn ~20 ms mỗi khung khi xem trước.
- Xe khác **không tự tránh** xe ưu tiên; phải tự đặt lịch trình.
- Tự phanh tránh va chạm là bản thử; có thể làm các xe cùng đứng chờ nhau ở giao lộ.
- Popup "tự động né xe chính" có thể nhảy giữa trên và dưới khi kéo.
- Ở khung 9:16 và đã chạy giữa chừng thì không chọn được điểm phóng to trên map.
- Hoàn tác không gồm tệp âm thanh và ảnh biển (tối đa 50 bước).
- Chấm lỗi đơn giản hoá (ví dụ: về làn chỉ xét xi nhan phải).
- Luật: 134/375 mục tóm tắt theo nguồn, 241 mục viết theo tên biển, chưa đối chiếu. 249 biến thể hình biển là hình đoán (⚠), cần người dùng duyệt.
- QCVN 41:2024 đã có dự thảo thay thế.
- Trên điện thoại, thanh thời gian chiếm một phần map (ẩn bằng 🕒).
- Kéo popup và khung phóng to dùng phần trăm của khung đang xem; ở chế độ xem thường, vị trí hơi khác so với video.

## Tình trạng repo
- Git: 1 commit gốc ("Initial commit") trên `main`. Không dùng Git LFS. Repo khoảng 113 MB, chủ yếu là video (`video_mau_xe_uu_tien_60fps.mp4` 45 MB).
- File trùng lặp: PDF biển báo có ở cả `deliverables/` và `docs_assets/`; `tests/helpers/w227.png` = `tests/helpers/zzz.png` = `tests/screenshots/sheet.png`.
- `src/legacy_modules/` là mã chết đối với bản dựng hiện tại.
