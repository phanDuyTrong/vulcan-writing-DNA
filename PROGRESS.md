# PROGRESS (round 3 — verification, 2026-12-02)

## Done in round 3
- `package.json` / `package-lock.json` name: `dna-gallery` → `vulcan-writing-dna`. README had no "dna-gallery".
- Export ZIP filename: `dna-gallery-export.zip` → `vulcan-writing-dna-export.zip` (button + success message).
- Fixed theme flash: the pre-paint script in `app.html` read the raw localStorage value, but the app stores it JSON-encoded (`"dark"`), so dark / system-dark users got a light flash on every load. It now parses the value like `storage.js` does.
- `npm run build` OK (index.html 1.16 MB). No absolute home-folder paths in the repo (grep, excluding node_modules and .git).
- localStorage key names stay `dna-gallery-*` on purpose: renaming them would wipe the tags people already saved in their browser.

## Verified (headless Chrome, both `file://` and `http://127.0.0.1`)
- Tabs: DNA gốc 375 / DNA mới 71 / Deprecated 0.
- Cover / Sheet / Both toolbar switch: 1 / 1 / 2 images per card.
- Tags popover: a non-modal popover (`popover-dialog`, no `aria-modal`, no backdrop), 320 px wide.
- Detail view opens, `→` moves to the next DNA, `Esc` closes.
- Light and dark themes, including the pre-paint class.
- Deprecated tab + Restore: tested on http by injecting 1 deprecated id into the served page (test only, nothing written to disk). 374/1 → 375/0 after Restore.
- Real ZIP export (scope both, cover): without "Include deprecated" 445 files, 9 purpose folders, depth `<Purpose full name>/<Sub-purpose>/<DNA name>/<file>`. With it: 446 files plus `Deprecated/<Purpose>/<Sub>/<DNA>/<file>`.
- `file://` export shows the "needs http(s)" warning, as designed.
- No console errors, page errors or failed requests in either mode.

## Still missing
- `data/original-picks.json` does not exist, so the user's saved tags (types, deprecated, sub-purposes) are **not** baked in. Currently 0 deprecated, one purpose per original, no sub-purposes.
  - No `~/Downloads/dna-types*.json`.
  - Claude in Chrome cannot open `file://` URLs.
  - macOS blocks reading Chrome's profile folder.
  - Fix: open `Slide-DNA-Viewer/index.html` in Chrome, click **"Xuất thay đổi"**, save the downloaded `dna-types*.json` as `data/original-picks.json`, then run `npm run data` and `npm run build`. Check that original active + deprecated = 375.
- Nothing committed (the user handles git).
