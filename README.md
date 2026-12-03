# Slide DNA Gallery

Thư viện xem toàn bộ slide DNA (template ngôn ngữ thiết kế cho slide), gồm **DNA gốc** và **DNA mới**. Mỗi DNA có 2 hình:

- `cover.jpg`: slide bìa, tiêu đề chính là tên template.
- `sheet.jpg`: tổng hợp 15 layout chuẩn, điền nội dung mẫu bằng tiếng Anh theo purpose phù hợp nhất.

Giao diện dựng bằng [HeroUI v3](https://heroui.com) (React, React Aria, Tailwind CSS v4) và Vite.

## Cấu trúc thư mục

| Thư mục / file | Nội dung |
|---|---|
| `by-purpose/` | Hình của các **DNA mới**, xếp theo purpose: `by-purpose/<MÃ - Tên purpose>/<Tên DNA>/cover.jpg + sheet.jpg`. DNA chưa có purpose nằm trong `_Unassigned/`. Mở bằng Finder là xem được ngay, không cần chạy gì. |
| `images/` | Hình dùng cho gallery: `images/original/<id>/` là DNA gốc, `images/new/<slug>/` là DNA mới. Do script sinh ra, không sửa tay. |
| `scripts/` | Script sinh dữ liệu: `build-data.mjs` tạo `src/data.json` và `images/`; `build-by-purpose.mjs` tạo `by-purpose/`; `finalize.mjs` gộp bản build thành một file `index.html`. |
| `src/` | Mã nguồn React của gallery (`App.jsx`, `components/`, `lib/`) và `data.json` (danh sách DNA, purpose, sub-purpose). |
| `index.html` | **Bản gallery đã build**, chỉ một file, mở trực tiếp là chạy. |
| `app.html` | File gốc cho Vite khi phát triển (`npm run dev`). Người xem không cần dùng. |
| `start.command` / `start.sh` / `start.bat` | Mở gallery qua server cục bộ (macOS / Linux / Windows), cần cho chức năng xuất ZIP. |
| `PROGRESS.md` | Ghi chú tiến độ. |

9 purpose: RPT (Báo cáo), DEC (Ra quyết định), INV (Gọi vốn), PRD (Đề xuất sản phẩm), SAL (Bán hàng), TRW (Đào tạo nhân viên), EDU (Giáo dục), ALN (Thống nhất nội bộ), MKT (Marketing / Thương hiệu).

## Cách mở

Nhấp đúp `index.html` (chạy được từ `file://`).

## Dùng gallery

- Hai tab lớn: **DNA gốc** và **DNA mới**. DNA bị loại nằm trong tab **Deprecated**, có thể khôi phục.
- Lọc theo purpose và sub-purpose, tìm theo tên, đổi mật độ lưới.
- Công tắc **Cover | Sheet | Both** trên thanh công cụ đổi kiểu thumbnail.
- Mỗi thẻ có nút **Tags** để chọn nhanh purpose / sub-purpose. Thay đổi lưu trong localStorage của trình duyệt.
- Bấm vào thẻ để xem chi tiết: dùng `←` / `→` để chuyển DNA, `Esc` để đóng; có nút tải hình.

## Xuất toàn bộ hình

Nút **Export all images** tạo file ZIP ngay trong trình duyệt, mặc định theo cây `<Purpose>/<Tên DNA>/`. Mục **Folder level** cho thêm cấp Sub-purpose, hoặc bỏ cả hai để xuất phẳng. Ở đây chọn được phạm vi (gốc / mới / cả hai), loại hình (cover / sheet / cả hai) và tuỳ chọn kèm DNA deprecated.

## Lưu ý bản quyền

Ảnh chụp trong các preview lấy từ Pinterest, **chỉ dùng nội bộ để review template**, không được phân phối lại hay dùng thương mại.
