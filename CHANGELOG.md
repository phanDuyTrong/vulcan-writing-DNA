# Changelog

## 2026-12-25
- **Thêm 12 DNA thành template theo chủ đề (đợt 2, prompt v4.2), Trong đã duyệt từng bộ.** 12–16 slide mỗi bộ. Trong nhóm này, kết bài theo sub-purpose và chính tả kiểu Mỹ. Ảnh Pinterest được thay bằng hình tự render, ảnh Unsplash hoặc Pexels.
  - Bauhaus Block Strategy: "A bold identity for a design fair"
  - Coral Lime Creative Kit: "A creative kit for one campaign"
  - Fluid Gradient Launch: "Launch a music app"
  - Halftone Insight Report: "How people choose a brand"
  - Glass Aurora Proposal: "Add a voice assistant to the app"
  - Glass White Product Brief: "Test a simpler sign-up flow"
  - Pastel Glass Lesson: "Should schools limit phones?"
  - Soft Haze Pitch (trước là Pixel Haze Pitch, slug giữ `pixel-haze-pitch`): "Sleep coaching in one app", pixel đổi thành gradient mượt
  - Fluted Glass Market Brief: "Why home care will grow"
  - Motion Blue Pitch: "Shared bikes for short trips"
  - Mono Client Proposal: "Serve more clients together"
  - Yellow Mark Proposal: "Try smarter building maintenance"
- **12 DNA thành template theo chủ đề (prompt v4.1), Trong đã duyệt.** Trước: 15 slide, nội dung giả có tên công ty và năm, bìa ghi tên DNA. Bây giờ: 15–16 slide về một chủ đề, không tên công ty, tên người hay năm, bìa ghi chủ đề. Giữ slug, tên DNA, purpose và style. Không dùng ảnh Pinterest trong slide.
  - Azure R&D Report: "From prototype to production" (sửa sau góp ý của Trong: 7 slide chart dùng bar gradient thay cho các hình tròn xếp chồng)
  - Orbit Progress Report: "Warehouse automation progress" (sửa sau góp ý của Trong: slide 1, 8, 16 dùng 4–6 vật thể nhỏ thay cho một vật thể lớn)
  - Royal Tile Report: "A guide to our marketing channels"
  - Blue Lime Report (trước là Green Exhibit Report, slug giữ `green-exhibit-report`): "How we cut waste and saved money", style mới xanh dương, kem, lime
  - Lime Ledger Report: "Revenue by product line"
  - Mint Bento Report: "Our sustainability results"
  - Tile Pop Stats: "What employees want at work"
  - Starburst Metrics Brief: "Quarterly sales by region" (slide 7: ngôi sao xanh đủ tám cánh)
  - Pop Tile Rollout: "Move everyone to one tool"
  - Bento Feature Tour: "Design an app for busy students" (sửa sau góp ý của Trong: thẻ xanh, tím, cam đậm hơn và dùng chữ trắng, vì chữ tối khó đọc)
  - Paper Bento Lesson: "How to read a budget"
  - Pastel Bento Product Tour: "Meeting notes, written for you"
  - Bản 15 slide cũ: `Slide-DNA-Viewer/dna-15-slides-2026-12/`. Bản 36 slide: `Slide-DNA-Viewer/new-dna/_revamp/`. Cách gen thay đổi ra sao: `Slide-DNA-Viewer/new-dna/_plans/CHANGELOG-dna-prompt.md`.

## 2026-12-24
- **Thêm 11 DNA mới (110 → 121)**, mỗi DNA có 36 slide và 3 sheet (`sheet-1/2/3.jpg`), Trong đã duyệt:
  - Management Decision (nhóm có 7): Crossroad Arrow Decision, Color Overlap Strategy.
  - Training (Worker) (nhóm có 9): Hazard Stripe Floor Training, Quarter Circle Course, Ribbon Capsule Workshop, Soft Shape Training, Tone Glyph Lessons, Plum Cluster Course.
  - Internal Alignment (nhóm có 6): Four Color Kickoff, Paper Cut Principles, Spectrum Fold Plan.
- **Các bộ không duyệt** không vào gallery, lưu ở `Slide-DNA-Viewer/new-dna/_archive/`. Danh sách ref: `Slide-DNA-Viewer/new-dna/_plans/fill-19-refs.md`.
- **Gallery và viewer hiện được 3 sheet** cho DNA 36 slide; DNA có một `sheet.jpg` giữ nguyên. `build-data.mjs` và `build-by-purpose.mjs` cũng đọc được `sheet-1/2/3.jpg`. Ảnh của DNA cũ không copy lại, nên các DNA đang ghi "Chưa build lại gallery" vẫn hiện bản cũ.

## 2026-12-10
- **`callout-spec-poster`: chuyển accent sang cam thật, bỏ sắc hồng/màu da.** Accent solid đổi #DF8C75 → #F5852F trên toàn deck (số thứ tự, tiêu đề cột bảng, dấu quote, chấm, đường kẻ) và trong `dna.json`. Chart dùng gradient cam #FFB25C → #F5852F → #D9531A cho cột Wk 4 (gradient dọc), card bước 4, hub "Lens 35", hàng tổng bảng Prime range, chip "New", đường timeline và đường nối. Chữ trên gradient là navy đậm #1B2330. Cột Lens 35 trong bảng so sánh giữ nền cam mờ phẳng. `dna.json` thêm token `accent_gradient`. Cover và sheet render lại, QA 0 lỗi.
- **Sửa cover `callout-spec-poster`:** khung chọn giờ ôm đúng thân ống kính. Hai callout "Glass core" và "Silent motor" có đường dẫn thẳng hàng với dòng tiêu đề callout; chấm tròn đặt trên vành kính và vòng lấy nét. Bỏ các vạch ngoặc bị lệch, "Glass core" căn phải về phía đường dẫn. Cover và sheet đã render lại, QA 0 lỗi.

## 2026-12-09
- **Làm lại `cobalt-serif-pitch` → "Cobalt Serif Report"** (RPT, giữ slug; user thấy bản cũ đơn điệu): đổi tên ở cover, `dna.json` và `purposes.json`; nội dung mock thành báo cáo năm 2027 của Larkspur Health. Có 15 kiểu bố cục, chỉ một slide UI mock; serif cỡ lớn làm điểm nhấn mỗi slide, có lề thoáng; thêm tông cobalt và nền giấy màu đá; 9 ảnh tĩnh vật/kiến trúc biên tập lấy từ Pinterest (`img/SOURCES.md`). Bỏ hẳn motif cột bar theo góp ý. QA 0 lỗi.
- **Làm lại `fuel-teal-promo-cards`** (MKT, giữ slug và tên; user thấy bản cũ thiếu "wow"): tiêu đề lớn đè lên ảnh; nền đổi luân phiên đêm / teal / xanh lá / tím xanh, bỏ hết slide nền trắng. Motif chung là cung và đĩa phẳng cạnh sắc cắt góc ảnh, theo poster gốc; không dùng vòng sáng mờ và render kính kiểu AI theo góp ý. Slide số liệu có thiết kế riêng: cột nổi bật + ngoặc nối sang "13x", scorecard dạng thanh + đĩa tổng, so sánh chia đôi. Có 15 kiểu bố cục. Ảnh có logo TOTAL bị bỏ, cover đổi sang ảnh người trong xe. QA 0 lỗi.
- **Sửa 8 DNA** (render lại, QA 0 lỗi, cover và sheet tạo lại):
  - `electric-blue-fintech-deck`: làm lại cover, tiêu đề mảnh căn giữa ở trên và card phát sáng ở giữa, không còn chồng chéo. Slide 13: cột quote thu về 860px nên câu xuống 2 dòng, ảnh card hoà vào nền navy.
  - `horizon-glass-lesson`: đồng bộ màu. Cover chuyển dần từ xanh (trái) sang hổ phách (phải), các slide khác tăng lớp sáng xanh ở đáy.
  - `ivory-hardware-reveal`: 7 ảnh sản phẩm được tách nền thành PNG, đặt lớn ở các slide 1, 3, 4, 5, 6, 13, 14, 15. Bỏ bóng đổ, chỉ object sáng gần màu nền có viền bóng rất nhẹ. Ảnh tai nghe gốc nhỏ nên xem full-size hơi mềm.
  - `lime-ledger-report`: cover và slide "Thank you" thay ảnh người đeo VR bằng minh hoạ isometric (nhà kính robot; ruộng ngô và drone). Cả deck giờ cùng một phong cách minh hoạ.
  - `meadow-blue-product-launch`: cover bỏ hết thành phần web (nav, pill, CTA, card mock). Thanh nav web cũng bỏ trên cả 15 slide, chỉ giữ logo nhỏ.
  - `midnight-glass-briefing`: thay toàn bộ ảnh thật bằng 8 ảnh kính trừu tượng (khối kính, cầu, vòng, lăng kính, ánh xanh dịu) trên mọi slide có ảnh. Slide 14 bỏ gauge và thanh kính trống sót lại.
  - `pastel-bento-product-tour`: cover bỏ bento, giờ là một tile kem lớn với tiêu đề to, quả cầu gradient và metadata gọn.
  - `violet-curve-showcase`: đĩa gradient phẳng đổi thành quả cầu kính violet có vòng quỹ đạo, áp dụng ở cover, section, quote, "The final unit" và slide cuối.
- **Gallery:** đường dẫn ảnh DNA mới có thêm `?v=<mã băm nội dung>`, nên trình duyệt và GitHub Pages tải lại ảnh khi ảnh đổi, không hiện bản cũ trong cache. Đã cập nhật `index.html`, `src/data.json`, `images/new` và `by-purpose/`.

## 2026-12-08: tổng kết đợt push
- **15 DNA mới** (95 → 110). Mỗi DNA làm từ một ảnh Eagle trước đây bị gộp:
  - batch 9 + 10 (9 DNA): Bauhaus Block Strategy (MKT), Cobalt Device Showcase (PRD), Coral Social Agency (MKT), Halftone Insight Report (RPT), Ink Tile Lesson (EDU), Lime Swirl Platform (PRD), Mint Clinic Launch (PRD), Night Flight Product Tour (PRD), Pop Tile Rollout (ALN).
  - task chạy theo lịch (6 DNA): xem mục "2026-12-08" bên dưới.
- **Ngừng làm hình gộp:** 29 dòng còn lại trong `_queue3.md` chuyển sang `paused` theo quyết định của user.
- **Check lại 64 DNA đợt đầu** theo rule mới: 29 giữ nguyên, 12 sửa nhẹ, 23 regen. Cả 35 DNA không đạt đã được xử lý xong, chi tiết ở các mục regen A, regen B và sửa nhẹ bên dưới.

## 2026-12-08 (regen B)
- **Làm lại 9/11 DNA bị đánh "regen"** (giữ slug/ref/purpose; key visual thay bằng ảnh/render thật, nguồn trong `img/SOURCES.md`; `dna.imagery` sửa lại; QA 0 lỗi; `_recheck` ghi `regen → done`):
  - `orbit-progress-report`: vòng/cầu/khối CSS → 8 render kính xanh 3D (torus, đĩa, khối) trên nền đen.
  - `retro-quest-lesson`: skyline/gameboy CSS thô → pixel art thật (thành phố pastel, hoàng hôn cọ, máy game hồng, mây).
  - `red-fluted-sales-profile`: sọc fluted + vòng CSS → ảnh ánh đỏ (kính gân, silhouette mặt trời đỏ, light streak, văn phòng).
  - `sky-card-product-brief`: cầu/khối CSS → ảnh tay trên nền trời, cánh đồng, drone, đồi xanh.
  - `horizon-glass-lesson`: cầu gradient CSS → ảnh Trăng (Wikimedia PD), Trái Đất, Sao Hoả, Sao Mộc, biển đêm.
  - `space-grid-lesson`: cung hành tinh CSS → ảnh rìa Trái Đất/Sao Hoả từ quỹ đạo, viền mờ vào nền đen.
  - `electric-blue-fintech-deck`: thẻ/ví CSS → render thẻ kính 3D, ví kính + chân dung ánh xanh.
  - `violet-agent-launch`: vệt chéo CSS → render tia sáng tím + chân dung chuyển động, silhouette.
  - `steel-grid-research-pack`: thẻ kính CSS + slide trống → ảnh sản phẩm yến mạch tông thép lạnh.
  - `teal-path-kickoff`: con đường/vòm CSS không có người → minh hoạ người đi đường, nhóm họp, nhóm ăn mừng; khung vòm như ref.
  - `pop-arcade-contest-pack`: mặt robot CSS thô → minh hoạ pop viền đậm (máy làm sticker, máy kẹo, cúp + tay, joystick, bục giải).
- Đợt sau (cùng ngày) làm nốt 2 DNA trên → regen B đủ 11/11.

## 2026-12-08 (regen A)
- **Làm lại 8/12 DNA bị đánh "regen"** (giữ slug/ref/purpose; key visual thay bằng ảnh/render thật từ Pinterest, nguồn trong `img/SOURCES.md`; QA 0 lỗi; `_recheck` ghi `regen → done`):
  - `azure-rd-report`: quả cầu CSS phẳng → render kính xanh 3D (đĩa, vòng, cầu).
  - `cobalt-product-intro`: chai hồng vẽ CSS → ảnh streetwear hồng trên nền trời xanh; nội dung mock đổi sang áo hoodie cho khớp ref.
  - `cobalt-tech-report`: cầu CSS + slide trống → render kính/khối phát sáng trên nền đen.
  - `orange-glass-pitch`: vòng cung CSS đồng tâm → render dải cam 3D bóng.
  - `midnight-glass-briefing`: cầu CSS lặp → ảnh sản phẩm/thực phẩm tông xanh tối như ref.
  - `mint-bento-report`: cầu/viên nhộng CSS → điêu khắc 3D đen trắng trong ô bento.
  - `glass-aurora-proposal`: ô gradient + cầu CSS → render kính óng ánh pastel.
  - `meadow-blue-product-launch`: sóng xanh SVG → ảnh đồi cỏ/trời xanh thật.
  - `crimson-growth-proposal`: khối gradient đỏ → ảnh kiến trúc đen trắng thật; thêm thanh nav mảnh như ref.
  - `indigo-neon-pitch`: chỉ vệt sáng CSS → render orb, vòng năng lượng, kính xanh 3D; sửa chữ gradient bị cắt chân.
  - `lime-ledger-report`: blob/cột CSS → ảnh người đeo VR, isometric 3D, bản đồ 3D xanh.
  - `neon-poster-brand-story`: quỹ đạo, tia sét CSS → collage người/tay/loa đen trắng cắt nền trên khối màu.
- Đợt sau (cùng ngày) làm nốt 4 DNA trên → regen A đủ 12/12.

## 2026-12-08 (sửa nhẹ)
- **Sửa nhẹ 12 DNA được triage đánh "sửa nhẹ"** (chỉ sửa slide lỗi, giữ slug/ref/purpose, QA 0 lỗi; `_recheck` ghi `sửa nhẹ → done`):
  - `glow-glass-investor-deck`: cover + closing bỏ dải trắng cứng, glow tan dần; cover thêm hàng số liệu; slide quote thêm thẻ 9→2.
  - `cloud-blob-lectures`: nền đa dạng (slide 3 gradient trời sáng, slide 7 + 12 navy đậm); timeline thêm ảnh blob thật + title lớn.
  - `fluid-gradient-launch`: gradient đậm hơn + lớp hạt chấm như ref; slide 4 và 14 nền tối; slide 4 lấp khoảng trống.
  - `green-arc-launch`: cover thay ảnh trông AI bằng ảnh sạc xe thật (Pinterest).
  - `moss-serum-launch`: slide 4 nền đỏ thêm ảnh dương xỉ + số "14 days".
  - `neon-noir-report`: cover, slide 14, 15 thay ô vuông CSS bằng 3 render voxel 3D thật (Pinterest).
  - `moss-dial-decision-brief`: thêm 2 ảnh rêu thật (slide 4, slide quote 13).
  - `paper-bento-lesson`: 5 blob có thêm mắt như nhân vật blob của ref.
  - `pink-pixel-agency-deck`: thêm mascot khủng long pixel (Pinterest) ở cover; slide "garden" bỏ bông lặp, thay bằng khủng long lớn.
  - `pixel-meadow-lesson`: cáo SVG vẽ tay → sprite cáo pixel thật (Pinterest); bỏ đồi ở slide 5, 7, 11, 12.
  - `callout-spec-poster`: slide "4 things" và steps thêm số spec lớn lấp chỗ trống.
  - `yellow-mark-proposal`: chart "Direct share" cột trùng màu nền → cột xám + cột đích vàng.
- Đã chạy lại `build-index.mjs`, `npm run data`, `npm run build`, `build-by-purpose.mjs`. Chưa commit.

## 2026-12-08
- **6 DNA mới từ hàng đợi queue 3** (mỗi DNA một ảnh Eagle, ảnh thật lấy từ Pinterest/Behance, QA 0 lỗi):
  - Coral Lime Creative Kit · `coral-lime-creative-kit` · MKT
  - Magenta Rock Launch · `magenta-rock-launch` · PRD
  - Sorbet Bubble Launch · `sorbet-bubble-launch` · PRD
  - Cloud Hill Beauty · `cloud-hill-beauty` · PRD
  - Pastel Block Pitch · `pastel-block-pitch` · INV (hàng đợi ghi SAL; nội dung gọi vốn nên chọn INV)
  - Painted Strata Proposal · `painted-strata-proposal` · SAL (hàng đợi ghi MKT; tham chiếu là trang web công ty tuyển dụng nên chọn SAL; có menu kiểu web vì tham chiếu có)
- Đã chạy lại `build-index.mjs`, `npm run data`, `npm run build`, `build-by-purpose.mjs`. Chưa commit.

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
