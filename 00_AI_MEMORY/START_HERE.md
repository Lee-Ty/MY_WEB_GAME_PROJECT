# START HERE — Bộ nhớ dự án cho AI

> Thư mục `00_AI_MEMORY/` là **bộ nhớ chuẩn** của dự án. Mọi AI mới đọc ở đây trước.
> Cập nhật lần cuối: 29/11/2026. Mọi số liệu trong bộ này đã được đối chiếu với mã nguồn và kiểm tra bằng cách chạy app (xem mục "Đã kiểm chứng" bên dưới).

## Dự án là gì (1 câu)
**Sa Bàn Giao Thông**: web app offline nằm trọn trong **một file HTML**. Dùng để dựng cảnh giao thông Việt Nam nhìn từ trên xuống (đường, đèn, xe, biển báo) và **xuất video dọc 1080×1920, 60 hình/giây** để dạy luật giao thông. Có thêm chế độ tự lái bằng bàn phím.

## Thứ tự đọc
| # | File | Đọc để biết |
|---|---|---|
| 1 | `START_HERE.md` | (file này) bản đồ nhanh, lệnh cần nhớ |
| 2 | `AI_HANDOFF.md` | **Kiến trúc, quy trình sửa, quy tắc bắt buộc**. Đọc kỹ nhất. |
| 3 | `PROJECT_OVERVIEW.md` | Mục tiêu, người dùng, phạm vi pháp lý |
| 4 | `GAME_DESIGN.md` | Toàn bộ tính năng và cơ chế mô phỏng |
| 5 | `CURRENT_STATUS.md` | Hiện trạng, giới hạn đã biết |
| 6 | `TASK_ROADMAP.md` | Việc tiếp theo |
| 7 | `DEVELOPMENT_LOG.md` | Lịch sử, quyết định, lỗi đã gặp |

Tài liệu chi tiết gốc (vẫn đúng, dùng để tra cứu sâu) ở thư mục gốc: `03_TECHNICAL_ARCHITECTURE.md` (cấu trúc JSON đầy đủ, bảng test), `CODE_INDEX.md` (danh sách hàm theo module), `MANIFEST.md` (mã băm các file).

## File quan trọng nhất
| Đường dẫn | Vai trò |
|---|---|
| `app/sa-ban-giao-thong.html` | **Bản chạy mới nhất**. Là file *được sinh ra*, không sửa tay. |
| `src/modules/*.js` | 19 module mã nguồn: **sửa ở đây** |
| `src/base/app_v5.html` | Bản nền (mô phỏng lõi, mô hình xe, biển báo) |
| `src/build/patch.py` | Script dựng: vá bản nền và ghép module thành `app.html` |
| `data/samples/*.json` | 5 cảnh mẫu (demo, city, boulevard, parking, priority) |

## Lệnh cần nhớ
Dựng lại app từ mã nguồn (làm trong thư mục tạm, **không** dựng trong repo):
```bash
B=$(mktemp -d) && cp src/base/app_v5.html src/build/patch.py src/modules/*.js data/video_mau/CAPTION_T{ONG_HOP,HAY_HIEU}.md "$B"/ && (cd "$B" && python3 patch.py && node --check combined.js) && cmp "$B/app.html" app/sa-ban-giao-thong.html && echo "GIỐNG HỆT"
```
Kiểm tra nhanh trong Chromium (Node + Playwright, không cần cài thêm trong môi trường cloud):
```bash
NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/quick_check.js
```

## Đã kiểm chứng (29/11/2026, trong môi trường cloud)
- Dựng lại từ `src/` cho ra file **giống hệt từng byte** `app/sa-ban-giao-thong.html` (283.747 ký tự). `node --check` không báo lỗi.
- `app/sa-ban-giao-thong.html` == `deliverables/sa-ban-giao-thong.html`; `src/base/app_v5.html` == `history/app_v5.html`.
- Chromium headless: mở 7 tab, nạp 4 map mẫu, tua tới giây 20 → **0 lỗi JS, 0 va chạm**; số xe khớp file mẫu (city 10, boulevard 7, parking 7, priority 5).
- Danh mục biển: 207 mẫu, 375 biến thể (P 46, W 48, R 22, I 49, S 17, IE 25). Nội dung luật: 134 mục có nguồn (`ref`), 241 mục viết theo tên biển (`name`). 249 biến thể là hình đoán.
- **Chưa chạy** bộ test Python trong `tests/` ở môi trường cloud (thiếu gói `playwright` cho Python). Chưa thử xuất MP4 lại.

## Ngôn ngữ
Chủ dự án dùng **tiếng Việt**. Mọi câu trả lời, chữ trên giao diện và thông báo đều bằng tiếng Việt.
