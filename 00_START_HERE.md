# 00 — BẮT ĐẦU TỪ ĐÂY

Dự án: **Sa Bàn Giao Thông**, một web app offline viết trong **một file HTML**. Dùng để dựng tình huống giao thông Việt Nam (map, đèn, xe, biển báo) và xuất video dọc 1080×1920 kiểu Reels/TikTok dạy luật giao thông. Có thêm chế độ tự lái bằng bàn phím.

Ngôn ngữ làm việc với chủ dự án: **tiếng Việt**. Toàn bộ chữ trên giao diện cũng bằng tiếng Việt.

## Mở ứng dụng
- Mở `app/sa-ban-giao-thong.html` bằng Chrome hoặc Edge (bấm đúp). Không cần mạng hay cài đặt gì.
- Cảnh đang làm tự lưu trong trình duyệt (localStorage). Muốn giữ lâu dài thì dùng **File/Video → 💾 Lưu file** (JSON).

## Đọc theo thứ tự
1. `07_AI_HANDOFF.md`: đọc đầu tiên nếu bạn là AI tiếp quản.
2. `01_PROJECT_OVERVIEW.md`: nguồn gốc, mục tiêu, quy tắc của chủ dự án.
3. `02_GAME_DESIGN.md`: mọi tính năng và cơ chế.
4. `03_TECHNICAL_ARCHITECTURE.md`: cấu trúc mã, cách dựng file, cấu trúc JSON.
5. `04_DEVELOPMENT_LOG.md`: lịch sử, quyết định, lỗi đã gặp.
6. `05_CURRENT_STATUS.md`: hiện trạng, giới hạn đã biết.
7. `06_TASKS_ROADMAP.md`: việc còn lại, đề xuất chưa làm.
8. `CODE_INDEX.md`: danh sách hàm và biến theo từng module (tự sinh từ mã).
9. `MANIFEST.md`: danh sách mọi tệp kèm mã băm để kiểm tra tính đầy đủ.

## Cấu trúc thư mục
| Đường dẫn | Nội dung |
|---|---|
| `app/sa-ban-giao-thong.html` | **Bản mới nhất, chạy được**. Giống hệt bản đã giao cho người dùng. |
| `src/base/app_v5.html` | Bản nền để dựng (bản giao trước đợt nâng cấp lớn). |
| `src/build/patch.py` | Script dựng: lấy bản nền, sửa và ghép các module thành `app.html`. |
| `src/modules/*.js` | Mã nguồn các module (đèn, đường, popup, âm thanh, xuất video...). |
| `src/legacy_modules/` | Bản nháp module ở các giai đoạn đầu, đã được gộp vào bản nền. Không dùng khi dựng. |
| `history/app_v1..v8.html` | Các bản lưu theo từng giai đoạn. |
| `tests/` | Script kiểm thử Playwright (Python), tệp phụ trợ, ảnh chụp kiểm tra. |
| `data/samples/*.json` | Dự án mẫu xuất từ app: cảnh mẫu và 4 map mẫu. |
| `data/constants_snapshot.json` | Ảnh chụp các hằng số và giá trị mặc định lấy từ app đang chạy. |
| `deliverables/` | Mọi file đã giao cho người dùng (HTML, video, ảnh, PDF, make.py). |
| `reference_from_user/` | Video và ảnh tham khảo người dùng đã gửi. |
| `docs_assets/` | PDF bảng kiểm tra biển báo. |

## Dựng lại file app từ mã nguồn (đã kiểm chứng giống từng byte)
```bash
mkdir build && cp src/base/app_v5.html src/build/patch.py src/modules/*.js data/video_mau/CAPTION_T{ONG_HOP,HAY_HIEU}.md build/
cd build && python3 patch.py      # tạo app.html và combined.js
node --check combined.js           # kiểm tra cú pháp
# app.html phải giống hệt app/sa-ban-giao-thong.html
```
