# Devpost submission

Copy-paste text for the Devpost entry. Every claim here follows the accuracy rules in `../CLAUDE.md` (the chance level is always shown next to the 65%, and we never say the worm survives a cut or that wireless replaces a wire).

## Fields

- **Project name:** Dual-Stack Worm
- **Elevator pitch:** Cut a wire in a worm's brain and see whether a direct wireless route could still link the two cells — then find which cells have no plan B.
- **Try it out:** https://dual-stack-worm.vercel.app
- **Repository:** https://github.com/Zanaad/dual-stack-worm
- **Built with:** python, numpy, pandas, scipy, typescript, react, vite, svg, vercel

## About the project

### Inspiration
Computers run two networks side by side so one can cover for the other — "dual-stack." The worm *C. elegans* was the first animal mapped cell by cell, and its 302 neurons talk in two ways: fast **wires** (chemical synapses) and slower **wireless messages** (neuropeptides). We asked: if you cut a wire, is there a direct wireless plan B — and is any overlap actually more than you would expect by chance?

### What it does
An interactive site where you cut wires on the real connectome and watch whether a direct wireless route remains. 65% of wires have a backup — but about 62–63% is expected from neighbouring cells alone, so the overall effect is small. The new part is a per-cell test: the backward-movement cells stand out (AVAL backed for 40 of 42 wires, AVAR 41 of 44), while four cells — RIAL, RIAR, OLLL, URAVL — have no backup at all.

### How we built it
A Python pipeline (numpy/pandas/scipy) builds both maps from pinned, published datasets, tests each cell against a fair chance level with a hypergeometric test plus Benjamini-Hochberg correction, and exports one small JSON. A React + TypeScript + hand-written SVG site renders it — every number comes from the data, nothing is hand-typed — and the whole analysis is re-checked against a second independent wire table.

### Challenges we ran into
Getting the data exactly right (label whitespace, the `DA01` vs `DA1` naming trap that silently drops motor neurons, matrices oriented sender-in-rows), and — hardest — defining a *fair* chance level so we were not just rediscovering that neighbours share messages.

### Accomplishments that we're proud of
A per-cell verdict that names the cells covered more or less than chance, instead of one headline overlap number; a fully reproducible pipeline; and an accessible, self-hosted site with no trackers and no external calls.

### What we learned
Most of the "backup" is proximity, not a purpose-built redundant network. Being honest about the chance baseline changed the whole story.

### What's next for Dual-Stack Worm
Hand the standout cells to a lab as a ranked list of what to test first; show which neuropeptide carries each backup; and track how stable each cell's verdict is across more wiring reconstructions.

### Honest limits
A backup only means a direct wireless route is *possible* on published maps — we did not test behaviour, and wireless is slower than a wire and may carry a different signal. The wireless map is a prediction; nobody measured each link in a living worm. This says nothing about human disease or treatment.

### AI note
We used Claude to research the idea, check the data and write code. We reviewed the work and are responsible for it. The project itself uses no AI.

## Still to add on Devpost
- **Demo video** — record with `DEMO.md`, narrate with `voiceover.md`, caption with `subtitles.srt`, then upload and paste the link.
- **Thumbnail / gallery image** — reuse `screenshot.jpg`.
