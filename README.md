# Slide DNA Gallery

A static, self-contained gallery of every slide DNA: **375 original** and **71 new** design-language templates. Each DNA has a `cover.jpg` and a 15-slide `sheet.jpg`. Browse, filter, re-classify, download and export everything as a folder tree.

The UI is built with [HeroUI v3](https://heroui.com) (React, React Aria, Tailwind CSS v4) and Vite.

## Open it

- **Just browse:** double-click `index.html`. It works from `file://` (JS and CSS are inlined; images load by relative path).
- **With export (recommended):** double-click `start.command` (macOS), run `./start.sh` (Linux/macOS) or `start.bat` (Windows). It serves the folder at `http://localhost:8765` and opens your browser. Any static host works too, including GitHub Pages.

Browsers block `fetch()` of local files, so **Export all images** needs `http(s)`. Everything else works on `file://`.

## Using the gallery

- Two tabs: **DNA gốc** (original, or your curated set) and **DNA mới** (new).
- Filter by purpose (9) and sub-purpose, search by name, change the grid density.
- Click a card for the detail view: large sheet, cover, `←` / `→` to move, `Esc` to close, download buttons, and purpose / sub-purpose selectors.
- The toolbar has a **Cover | Sheet | Both** switch for all thumbnails. Every card has a **Tags** quick-pick menu to change its purposes and sub-purpose. Changes are stored in your browser's localStorage.
- Deprecated originals live in their own **Deprecated** tab, with a Restore action.
- The user's saved tags from the old viewer are baked in at build time from `data/original-picks.json` (the old viewer's `dna-types.json` export), so cloners see them without any import step.

## Export all images

The **Export all images** button builds a ZIP in the browser (no server, no CDN) with this tree, using your current picks (or the defaults):

```
<Purpose name>/<Sub-purpose>/<DNA name>/<DNA name> [original] cover.jpg
                                          <DNA name> [new] sheet.jpg
```

Example: `Investment Pitch/Early-stage equity/Glow Glass Investor Deck/Glow Glass Investor Deck [new] cover.jpg`. A DNA with several purposes is written under each of them. DNAs without a sub-purpose go to `(no sub-purpose)`. Tick **Include deprecated** to add a top-level `Deprecated/` folder with the same structure. Choose scope (original / new / both) and kind (cover / sheet / both).

## Develop

```bash
npm install
npm run dev      # dev server
npm run build    # writes the single-file index.html at the folder root
```

Commit the built `index.html` so cloners can open it without building.

## Regenerate the data (Vulcan workspace only)

`src/data.json` and `images/` are generated (also from `data/original-picks.json` when present) from the workspace by `scripts/build-data.mjs`:

```bash
npm run data -- <path/to/Slide-DNA-Viewer> [path/to/types-catalog.md]
```

It reads the original ids and types from the old viewer's `index.html`, the new DNAs from `new-dna/<slug>/` (names from `dna.json`, purposes from `new-dna/purposes.json`), and the purpose / sub-purpose catalog from `types-catalog.md`. New covers wider than 1920 px are downscaled (needs macOS `sips`). Only `cover.jpg` and `sheet.jpg` are copied. Cloners never need to run this.

## By-purpose folder tree

`by-purpose/` is a plain folder tree of the new DNAs grouped by purpose and sub-purpose:

```
by-purpose/<TYPE - Purpose>/<Sub-purpose>/<DNA name>/cover.jpg + sheet.jpg
by-purpose/_Unassigned/<slug>/        # new DNAs with no entry in purposes.json
```

Regenerate it (copies images from `images/new/<slug>/`, falling back to the viewer's `new-dna/<slug>/`):

```bash
node scripts/build-by-purpose.mjs [path/to/Slide-DNA-Viewer]
```

The folder is rebuilt from scratch on every run, so edit `purposes.json` and re-run rather than editing `by-purpose/` by hand.

## Licensing note

The photographs inside the previews come from public Pinterest searches. They are for **internal template review only** and are not licensed for redistribution or commercial use.
