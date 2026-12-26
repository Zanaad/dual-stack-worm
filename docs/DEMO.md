# Demo recording checklist

A timed checklist for the two-minute video. It mirrors the script in [DEVPOST.md](DEVPOST.md).

## Before you hit record

- [ ] Run the site locally: `cd web && npm install && npm run dev`, then open the printed URL (it loads from the committed `worm.json`, so no Python is needed).
- [ ] Use a clean full-screen browser window at about 1280px wide (the desktop layout looks best). Hide the bookmarks bar and extensions.
- [ ] Zoom to 100%. Reload once so the opening map and fonts are fully loaded before you start.
- [ ] Have the search box and the AVAL / RIAL / OLLL quick-picks ready in the "Cut a wire" section.
- [ ] Mute notifications. Do a 10-second test recording to check mic level and that the cursor is visible.

## Recording, following the script (~2:00)

- [ ] **0:00 The question (~20s).** Start on the opening map. The worm has 302 cells that talk two ways: fast wires, slower wireless. Pose it: "cut a wire, is there a wireless plan B?" Hover a dot so its name shows; mention colour means how backed-up a cell is.
- [ ] **0:20 Cut a wire on AVAL (~25s).** Scroll to "Cut a wire" (it starts on AVAL). Click one backed wire, read the "Still linked…" line, and point at the dashed wireless line that appears.
- [ ] **0:45 Cut all (~20s).** Click "Cut all wires". Call out "40 of 42 still linked, far more than chance."
- [ ] **1:05 Switch to RIAL (~20s).** Quick-pick RIAL, then Cut all: "0 of 27, no plan B. RIAL sends no wireless message at all."
- [ ] **1:25 The chance chart (~20s).** Scroll to "Who has a plan B?". Most dots sit on the line (overlap is mostly neighbours); a few sit well above or below, and those are the cells worth testing first.
- [ ] **1:45 The limits (~15s).** Scroll to "How we know, and what we don't." One honest line: a backup only means a route is possible on paper. Behaviour was not tested; everything comes from published maps, with code and sources open.

## Delivery tips

- [ ] Move the cursor slowly and pause about a second after each click, so the animation and the announced result are readable.
- [ ] Do not say the worm "survives" a cut or that wireless "replaces" a wire. Stick to the script's wording (it matches the accuracy rules, worth 30% of scoring).
- [ ] Aim to finish under 2:00. Re-record a single section rather than the whole thing if you fumble.

## After recording

- [ ] Trim dead air at the start and end. Export at 1080p.
- [ ] Upload (YouTube unlisted, or the Devpost uploader) and drop the link into the Devpost entry.
- [ ] Paste the write-up from [DEVPOST.md](DEVPOST.md) into the submission, add the live Vercel link once deployed, and submit before 21:00.
