# Changelog

## 2026-12-03 (3)
- **Đổi purpose 7 DNA mới** theo yêu cầu:
  - Midnight Sales Team: SAL → TRW (Training Worker)
  - Bento Feature Tour: PRD → EDU (Student)
  - Violet Agent Launch: PRD → INV (Investment Pitch)
  - Azure Sparkle Platform: PRD → INV (Investment Pitch)
  - Cobalt Serif Pitch: INV → RPT (Report)
  - Glow Glass Investor Deck: INV → DEC (Management Decision)
  - Cobalt Lime Report: RPT → DEC, đổi tên thành **Cobalt Lime Decision**
- Cobalt Lime Decision: tiêu đề slide bìa và tên template giờ là "Cobalt Lime Decision", nhãn trên bìa đổi thành "Decision brief 2026". Đã render lại cover và sheet. Slug thư mục vẫn là `cobalt-lime-report`.
- Đã cập nhật gallery (`index.html`) và `by-purpose/`: PRD 19, MKT 19, RPT 16, EDU 11, SAL 11, INV 9, DEC 5, TRW 3, ALN 2 (tổng 95).

## 2026-12-03 (2)
- **`by-purpose/` khớp với gallery:** `scripts/build-by-purpose.mjs` giờ đọc purpose từ `src/data.json`, cũng là dữ liệu gallery đang dùng, thay vì chỉ đọc `purposes.json`. 15 DNA trước đây nằm trong `_Unassigned` đã được xếp vào đúng purpose như gallery hiển thị, nên `_Unassigned` không còn DNA nào.
- Số DNA theo purpose: PRD 22, MKT 19, RPT 16, SAL 12, EDU 10, INV 9, DEC 3, ALN 2, TRW 2 (tổng 95).
- Lưu ý: tag bạn tự chỉnh trên gallery chỉ lưu trong trình duyệt, không tự đồng bộ vào thư mục.

## 2026-12-03

### Gallery
- **Bỏ sub-purpose:** xoá sub-purpose của toàn bộ 470 DNA, gồm 375 gốc và 95 mới. Purpose giữ nguyên. Sub-purpose cũ còn lưu trong trình duyệt cũng bị bỏ khi tải trang.
- **Export, chọn mức thư mục:** thêm 2 ô chọn Purpose và Sub-purpose, mặc định chỉ tick Purpose.
  - Chỉ Purpose: `<Purpose>/<DNA>/`.
  - Cả Purpose và Sub-purpose: `<Purpose>/<Sub-purpose>/<DNA>/`.
  - Không tick ô nào: `<DNA>/`.
- **Đồng bộ Deprecated từ viewer cũ:** có 328 DNA gốc bị đưa vào tab Deprecated, đúng theo danh sách xuất từ `Slide-DNA-Viewer`, lưu ở `data/original-picks.json`. DNA gốc còn hiển thị: 47. Purpose của gallery giữ nguyên, không lấy purpose trong file xuất.

### DNA mới (85 → 95)
- **Đổi slug theo tên template:** mọi thư mục DNA mới được đặt lại tên theo tên template, ví dụ `wave-noir` thành `pixel-wave-venture`. Bảng đối chiếu tên cũ và mới nằm ở `Slide-DNA-Viewer/new-dna/_renamed.json`.
- **Làm lại 16 DNA chưa đạt** theo rule mới của skill: tương phản chữ trên ảnh, ngôn ngữ hình khối, slide nào cũng có hình, màu chart lấy từ key visual, không vẽ lại key visual bằng CSS/SVG. Cả 16 đều đã được duyệt.
  - `pastel-bento-product-tour` (clear-ui), `cobalt-serif-pitch`, `royal-tile-report` (corp-blue), `midnight-sales-team` (dark-team)
  - `sunrise-care-brand` (dawn-therapy), `fuel-teal-promo-cards`, `glass-white-product-brief`, `lilac-prism-launch`
  - `citrus-editorial-plan` (lime-editorial), `slate-teal-advisory`, `painted-season-guide` (solar-terms), `doodle-notebook-lesson`
  - `emerald-glass-insights`, `emerald-roadmap` (emerald-iso), `pixel-wave-venture` (wave-noir), `soft-cloud-product-poster` (cloud-card)
- **Thêm 10 DNA mới** từ các hình bị gộp trước đây, mỗi hình một DNA (batch 8):
  - `azure-sparkle-platform`, `cobalt-lime-report`, `green-exhibit-report`, `grey-phone-showcase`, `indigo-italic-proposal`
  - `lime-ribbon-plan`, `lime-signal-report`, `pals-classroom`, `pastel-glass-lesson`, `pixel-haze-pitch`
- `by-purpose/` được dựng lại với 95 DNA. 15 DNA chưa có purpose nằm trong `_Unassigned`.

### Còn lại
- 44 hình gộp vẫn đang chờ trong `_queue3.md`.

## 2026-12-02
- Thêm thư mục `by-purpose/`, chứa DNA mới xếp theo purpose.
- Viết lại README bằng tiếng Việt.
- Thêm gallery: HeroUI v3, có tab DNA gốc / DNA mới / Deprecated, chọn purpose, xuất ZIP.
