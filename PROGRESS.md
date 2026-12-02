# PROGRESS (round 2, stopped at 97 % of the 5-hour usage limit)

## Done
- Cover | Sheet | Both on every card + toolbar default; per-card choice remembered.
- Multi-purpose model (`purposes: [{code, sub}]`), purpose filter matches any.
- Tabs: DNA gốc / DNA mới / Deprecated (Restore, persisted).
- 9 purpose colours (light + dark), full purpose names everywhere.
- "Tags" quick-pick popover on every card; the detail view uses the same editor.
- Removed Reset / Export / Import picks and their code and README text.
- Export: "Include deprecated" option; tree `<Purpose name>/<Sub-purpose>/<DNA name>/<file>`, one copy per purpose.
- `scripts/build-data.mjs` reads `data/original-picks.json` when present.
- Checked: build OK, `file://` render (headless Chrome), http browser checks by the UI agent, no console errors, counts 375 / 71, no files over 10 MB.

## Not done / missing
- `data/original-picks.json` does not exist: the user's saved tags from the old viewer are not on disk. Currently 0 deprecated and every original has one purpose and no sub-purpose.
  Needed: open the old viewer, click "Xuất thay đổi", save `dna-types*.json` from Downloads as `data/original-picks.json`, then `npm run data` and `npm run build`.
- Not re-verified by me: Tags popover and Deprecated tab screenshots with real data, light theme visually, detail-view edits and Restore, a real ZIP download with "Include deprecated" (paths only checked by running the plan function).
