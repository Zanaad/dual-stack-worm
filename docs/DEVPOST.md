# Dual-Stack Worm

**One-line pitch:** Cut any wire in a worm's brain and see whether a direct wireless route could still link the two cells — then find out which cells have no plan B.

## Background

The worm *C. elegans* has 302 neurons, and it was the first animal to have its wiring mapped cell by cell. Those cells talk in two ways:

- **Wires** are fixed connections between two cells (chemical synapses). They are fast.
- **Wireless messages** are chemicals (neuropeptides) that one cell releases and nearby cells with the matching receiver can react to, over seconds.

Computers run two networks side by side so one can cover for the other. That is called dual-stack. We asked the same question about the worm:

> If you cut a wire between two cells, is there a direct wireless route that could still link them? Which cells have no plan B?

## Why it matters

Both networks of the worm have been mapped and their overlap counted. But an overlap is only interesting if it beats chance: neighbouring cells naturally share wireless messages, so some backup is expected for free. We measure that chance level and test each cell against it, which lets us point to the cells worth testing first in the lab. A "backup" here means only that a direct wireless route is possible according to published maps — not that behaviour is rescued.

## Method

1. **Map the wires.** The chemical-synapse wiring of the adult hermaphrodite: 302 cells and 3,604 wires (Cook et al. 2019).
2. **Map the wireless messages.** The predicted short-range neuropeptide network (Ripoll-Sánchez et al. 2023), with its 92 messages mapped one at a time so we know which message covers which wire.
3. **Look for a backup.** For every wire, ask one thing: does the sending cell also reach the receiving cell by a direct wireless message?
4. **Compare with chance.** Keep each cell's number of wires but let it pick random nearby partners, and measure the backup that gives.
5. **Test each cell and double-check.** Test the 156 cells with at least 10 wires to nearby cells against the chance level, correct for testing many cells at once (Benjamini-Hochberg), and repeat the whole analysis on a second, independent wire table.

Every number on the site is produced by the Python pipeline and exported to one small JSON file. Nothing is typed in by hand.

## Findings

- **65% of wires have a direct wireless backup** (2,341 of 3,604).
- **Most of that is just neighbours.** If each cell kept its wires but picked random nearby partners, about 62–63% would be backed anyway. Among wires between nearby cells, 65.5% are backed against 62.5% expected — a small gap. The second network is not, overall, built to cover the first.
- **The cells that command backward movement stand out.** AVAL has a backup for 40 of its 42 wires and AVAR for 41 of 44, far more than chance. PVCR, AINR and RIR also stand out.
- **Some cells have no backup at all:** RIAL (27 wires), RIAR (25), OLLL (14) and URAVL (12). In this data, RIAL and RIAR send no wireless message to anyone.
- **Five cells are covered less than chance:** VC01, VC02, VC03, DA08 and OLLL.
- **The pattern holds in a second wire table** (2,388 of 3,671 backed, same small gap, same four cells with no backup).

The per-cell test is the new part: rather than one headline overlap, we name the cells that are covered more or less than expected.

## Limits

- A backup means only that a direct wireless route is possible according to published maps. We did not test behaviour, so we never claim the worm survives a cut, recovers from it, or keeps moving normally.
- Wireless is not a replacement for a wire. Wires are fast; wireless messages act over seconds and may carry a different kind of signal.
- The wireless map is a prediction from gene activity, lab binding tests and cell position. Nobody measured each link in a living worm.
- We count only direct routes, never a path through a third cell, because almost every wire has one.
- Wire strength is the number of microscope sections a contact is seen in, not a count of synapses.
- This says nothing about human disease or treatment.

## What is next

- Hand the standout cells (AVAL, AVAR, and the four with no backup) to a lab as a short, ranked list of what to test first.
- Add the single-message maps to the cutting view, so a user can see which neuropeptide carries each backup.
- Compare more wire reconstructions as they are published, to see how stable each cell's verdict is.

## Built with

Python (numpy, pandas, scipy, openpyxl, pytest) for the pipeline; TypeScript, React and Vite for the site; Vitest for the front-end tests; plain CSS and hand-written SVG for the drawing; the Atkinson Hyperlegible and Spline Sans Mono fonts, both self-hosted. Data from openworm/c302 and the Neuropeptide Connectome. No backend, database or tracking.

## Sources

- Wires: Cook et al. 2019, https://doi.org/10.1038/s41586-019-1352-7
- Wire files and cell positions: c302, Gleeson et al. 2018, https://doi.org/10.1098/rstb.2017.0379
- Wireless map: Ripoll-Sánchez et al. 2023, https://doi.org/10.1016/j.neuron.2023.09.043
- Which message fits which receiver: Beets et al. 2023, https://doi.org/10.1016/j.celrep.2023.113058
- Gene activity per cell: Taylor et al. 2021, https://doi.org/10.1016/j.cell.2021.06.023
- Earlier work on layered worm networks: Bentley et al. 2016, https://doi.org/10.1371/journal.pcbi.1005283
- A 2026 preprint comparing the two systems: https://arxiv.org/abs/2604.02057
- Wireless signals act over seconds: Randi et al. 2023, https://doi.org/10.1038/s41586-023-06683-4
- AVA cells drive backward movement: Chalfie et al. 1985, https://doi.org/10.1523/JNEUROSCI.05-04-00956.1985 and https://wormatlas.org/neurons/Individual%20Neurons/AVAmainframe.htm

## AI note

We used Claude to research the idea, check the data and write code. We reviewed the work and are responsible for it. The project itself uses no AI.

## Two-minute video script

**0:00 — The question.** "This is the brain of a worm: 302 cells. They talk in two ways — fast wires, and slower wireless chemical messages. We asked: if you cut a wire, is there a wireless plan B?" *Show the opening map; the colour tells how backed-up each cell is.*

**0:20 — Cut a wire on AVAL.** "Pick a cell. AVAL helps the worm reverse. Click one of its wires to cut it." *Cut a backed wire.* "Still linked — a neuropeptide can reach the same cell." *The dashed wireless line appears.*

**0:45 — Cut all.** "Cut every wire at once. 40 of AVAL's 42 wires still have a direct wireless route. This cell is covered far better than chance."

**1:05 — Switch to RIAL.** "Now RIAL. Cut its wires and — nothing. Zero of 27 have a backup. In this data RIAL sends no wireless message at all. It has no plan B."

**1:25 — The chance chart.** "Here is every tested cell, actual backup against what chance alone would give. Most sit on the line: the overlap is mostly neighbours. A handful sit well above or below — those are the cells worth testing first."

**1:45 — The limits.** "One honest note: a backup only means a route is possible on paper. We did not test behaviour, and wireless is slower than a wire. Everything you saw comes from published maps, with the code and sources open."
