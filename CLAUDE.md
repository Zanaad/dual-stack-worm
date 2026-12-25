# Dual-Stack Worm

This file is the full brief. Read all of it once, then start at Stage 1 in section 10. The rules in section 4 always apply. Everything here was checked on 25 December 2026, and the numbers in the tests came from running this code on the real data.

## 1. What we are building

A worm called *C. elegans* has 302 neurons. They talk in two ways.

- **Wires** are fixed connections between two cells (chemical synapses).
- **Wireless** messages are chemicals called neuropeptides. One cell releases them and nearby cells with the right receptor can react.

Computers can run two networks side by side so that one covers for the other. That is called dual-stack. We ask the same question about the worm.

> If you cut a wire between two cells, is there a direct wireless route that could still link them? Which cells have no plan B?

The result is a **static website** where people cut wires and see what happens, plus a **small Python pipeline** that produces every number on it.

**Event:** NeuroQuest hackathon on Devpost. **Deadline: Saturday 26 December 2026, 21:00 in Kosovo (12:00 PST).**

**Scoring:** scientific accuracy 30%, innovation 25%, potential impact 20%, research and execution 15%, presentation 10%. When two options compete, pick the one that is more accurate, then the one that is clearer.

## 2. What we found

These are the only findings the site may claim. All come from the pipeline.

1. **65 of every 100 wires have a direct wireless backup** (2,341 of 3,604).
2. **Most of that is because the cells are neighbours.** If each cell kept its number of wires but picked random neighbours, we would expect about 62 to 63 of every 100. So the overall effect is small. Always show this next to finding 1.
3. **The cells that command backward movement are covered far better than chance.** AVAL has a backup for 40 of its 42 wires, and AVAR for 41 of 44. PVCR, AINR and RIR also stand out.
4. **Some cells have no backup at all.** RIAL (27 wires), RIAR (25), OLLL (14) and URAVL (12) have none for their outgoing wires. In this data, RIAL and RIAR send no wireless messages to anyone.
5. **Five cells are covered less than chance:** VC01, VC02, VC03, DA08 and OLLL.
6. **The pattern holds in a second version of the wire table** (Stage 3).

Findings 3 and 5 are the new part. Lead with them.

## 3. Rules for claims

Accuracy is worth the most points, and the rules ban misleading claims.

- "Backup" always means *a direct wireless route is possible according to published maps*. Define it on the page where it first appears.
- **Never say** that the worm survives, recovers, or keeps behaving normally after a cut. We did not test behaviour.
- **Never say** that wireless replaces a wire. Wires are fast. Wireless messages act over seconds and may carry a different kind of signal.
- **Never show 65% without the chance level of about 62 to 63%.**
- **Never count routes through a third cell.** Nearly every wire has one, so it proves nothing.
- The wireless map is a prediction from gene activity, lab binding tests and cell position. Nobody measured each link in a living worm.
- The `Weight` column is **not** a synapse count. It is the number of microscope sections where the contact is seen. Call it "wire strength".
- Do not link results to human disease or treatment. For impact, say that this helps researchers choose which cells to test first.
- Every number on the site comes from `worm.json`. Never type a result by hand in the UI.
- Do not invent facts or references. Use only the sources in section 11. If you need another one, leave it out and tell the human.

## 4. Rules for the work

### Commits belong to the human

- **Never commit or push.** Never run `git add`, `commit`, `push`, `amend`, `rebase`, `reset`, `stash` or anything else that changes git history or staging. Reading is fine (`git status`, `git diff`, `git log`). The only exception is `git init` in Stage 1.
- **One stage = one commit, made by the human.** When a stage is ready, stop and send this:

```text
Stage N is ready to commit.
What works now: <one or two short lines>
Checked: <tests, build, performance, security>
Files: <list of new and changed files>
Commit message: <the message from the stage>
```

- Then wait. Do not start the next stage until the human says it is committed. Check with `git status` that the tree is clean before you go on.
- If a stage has a problem, say so in that message. Never call it ready when a check fails.

### Scope

- Build only what the current stage asks for. If you notice something else, mention it in one sentence and leave it.
- Do not ask about small choices. Decide, and say what you chose. Ask only if a wrong guess would make the work useless.
- **Never change an expected number to make a test pass.** If a number truly cannot be reproduced, stop and tell the human.
- If a `code-rules` skill for the Dëshmia repo is available, ignore it here. It is for another project.

### No needless files, constants or functions

- Create a new file only when it is listed in section 5 or when **at least two places use it today**. "We may need it later" is not a reason.
- The same goes for constants, functions, hooks, components and types. Used once means it stays where it is used.
- Split a component only when it is reused, or when one file holds two sections of the page.
- Extend what exists before you add something new.

### Clean code

- Simple and readable beats clever. Clear names, small steps, no dead code, no commented-out code.
- Comments are one line, two at most, and only where the code does not explain itself. No docstrings, no JSDoc, no banners.
- TypeScript strict, no `any`. Python type hints on functions that other files use.

### Few tests

- Test only what must not break. Here that means the numbers in section 7 and the cutting logic.
- No tests for styling, text, defaults or small changes. Add a check to an existing test before you write a new one.

### Performance, checked in every stage

- Load `worm.json` once, and never fetch it again.
- Build the "wires of each cell" lookup once, not on every render or click.
- Cutting a wire must not redraw all 302 dots. Keep that state close to where it is used.
- Python uses matrix operations. No loop over all 302 × 302 pairs.
- No new runtime package without a strong reason. React, React DOM and the two fonts are enough. Import only the font weights and the Latin characters we use.
- Keep the JavaScript under 100 KB gzipped, and say the size after each build.

### Security, checked in every stage

- **Never write a secret into the repo.** Keys, tokens and passwords live only in `.env`, which is in `.gitignore`. This project should need none. If that changes, stop and tell the human, then add an `.env.example` with empty values.
- **No password text anywhere**, not even a fake one in tests, configs, CI or docs, because GitGuardian flags it. If a test ever needs one, generate it at runtime.
- Before you say a stage is ready, look through `git status` and `git diff` for secrets, personal paths and raw data.
- Never use `dangerouslySetInnerHTML` or `eval`. Show the search text as plain text only.
- No outside scripts, fonts, analytics or trackers.
- Download only the pinned files in section 6 and keep the checksum checks.
- Run `npm audit --omit=dev` in stages 1 and 8, and report anything high or critical.

### Not in this project

No backend, database, login, tracking, UI kit, Tailwind, or AI/LLM feature. This project uses no machine learning. The site must work with no network calls except its own files.

## 5. Stack and folders

Python 3.11 or newer with `numpy`, `pandas`, `scipy`, `openpyxl` and `pytest`. Node 22 or newer with Vite, React and TypeScript. Plain CSS and hand-written SVG.

```text
CLAUDE.md
README.md
LICENSE                 MIT, for our own code
requirements.txt
pipeline/download.py    gets the raw files
pipeline/worm.py        loads, cleans and analyses
pipeline/export.py      writes web/public/data/worm.json
pipeline/test_worm.py   the numbers in section 7
data/raw/               ignored by git
data/soma.csv           cell positions, committed
web/                    the site
web/vercel.json         deploy settings and security headers
docs/DEVPOST.md         the submission text
```

Run all Python commands from the repo root.

## 6. Data

Both sources are MIT licensed. The links are pinned to exact versions, so the files cannot change under us.

| What | From | Notes |
|---|---|---|
| Wires | `openworm/c302`, `herm_full_edgelist.csv` | Built from Cook et al. 2019 |
| Second wire table | `openworm/c302`, `SI 5 Connectome adjacency matrices.xlsx` | For the double check only |
| Wireless map | `LidiaRipollSanchez/Neuropeptide-Connectome`, short-range model | Ripoll-Sánchez et al. 2023 |
| 92 single-message maps | same repo | Tells us *which* message covers a wire |
| Who sits near whom | same repo, `072022_anatomical_class.csv` | Needed for the chance level |
| Cell positions | `openworm/c302`, one `.cell.nml` per cell | First point in each file |

### Traps, all hit and solved already

- The edge list has **spaces around every label** (`'I1L '`). Strip them.
- The edge list also holds muscles and other cells. Keep a row only if **both** ends are in the 302 names.
- Names have a leading zero in the CSV files (`DA01`) but **not** in the position file names (`DA1.cell.nml`). Do not touch the zeros anywhere else. Doing so silently drops 64 motor neurons.
- Remove links from a cell to itself in every map.
- `CANL` and `CANR` have no wires. That is correct.
- Rows send and columns receive, in every matrix.
- The names in `072022_anatomical_class.csv` are wrapped in single quotes.
- Two cells are "close" when they share at least one of the areas in columns 6–21, 31–39 or 43–45 (counting from 0). With this rule, `short map = long map AND close` holds exactly. That is how we know the rule is right.
- Message number *k* in the file names (`001` to `092`) is line *k* of the pairs file.

### `pipeline/download.py`

This code is tested. Use it as it is.

```python
import csv
import hashlib
import re
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote
from urllib.request import Request, urlopen

RAW = Path("data/raw")
PEP = "https://raw.githubusercontent.com/LidiaRipollSanchez/Neuropeptide-Connectome/6689619236ba1b4681a9a77b3d918d513416336c/"
C302 = "https://raw.githubusercontent.com/openworm/c302/d542a44bf2662f79e0ad23342a959a181a920877/c302/"
ADJ = "Adjacency matrices for networks/"

FILES = {
    "short.csv": (PEP, ADJ + "01022024_neuropeptide_connectome_short_range_model.csv", "ee630f66dbb78a49d1818bd5209f1f9a0ee46400c061126e30d0d0a4b9d2e44d"),
    "long.csv": (PEP, ADJ + "01022024_neuropeptide_connectome_long_range_model.csv", "57ebc0919860bafcb866e63f5ae06b8b5d59427897d8bd230b4461bfa833f6fe"),
    "pairs.txt": (PEP, ADJ + "neuropeptide_pairs (network identities for Individual_net folders).csv", "74e27aa507d4d05f14a74a5f3c9618ccf772507007d64f1843ebc6580907c1ee"),
    "anatomy.csv": (PEP, "Scripts & data/072022_anatomical_class.csv", "affa2e5de66bd53810f4dfd238e3ac811c84dc246dbe74fba3729c17382da7b5"),
    "wires.csv": (C302, "data/herm_full_edgelist.csv", "142693f17556148d7f962835b18ac6dd5af18b7467eef61815ebc1dd5474c0ca"),
    "wires_si5.xlsx": (C302, "data/SI 5 Connectome adjacency matrices.xlsx", None),
}
for k in range(1, 93):
    FILES[f"messages/{k:03d}.csv"] = (PEP, f"{ADJ}Individual NPP-GPCR networks SR/01022024_neuropeptide_network{k:03d}_short_range_model.csv", None)


def get(url: str, first_bytes: int | None = None) -> bytes:
    headers = {"Range": f"bytes=0-{first_bytes - 1}"} if first_bytes else {}
    for attempt in range(4):
        try:
            with urlopen(Request(url, headers=headers), timeout=60) as r:
                return r.read()
        except OSError:
            if attempt == 3:
                raise
            time.sleep(2 ** attempt)
    raise RuntimeError(url)


def fetch(item: tuple[str, tuple[str, str, str | None]]) -> None:
    name, (base, path, sha) = item
    out = RAW / name
    if out.exists():
        return
    body = get(base + quote(path))
    if sha and hashlib.sha256(body).hexdigest() != sha:
        raise SystemExit(f"{name} does not match its checksum")
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(body)


def soma(name: str) -> tuple[str, float, float]:
    # position files use DA1 where the other files use DA01
    text = get(f"{C302}NeuroML2/{re.sub(r'0(?=[0-9]$)', '', name)}.cell.nml", 2000).decode()
    _, y, z = re.search(r'<proximal x="([^"]+)" y="([^"]+)" z="([^"]+)"', text).groups()
    return name, round(float(y), 1), round(float(z), 1)


def main() -> None:
    with ThreadPoolExecutor(8) as pool:
        list(pool.map(fetch, FILES.items()))
        out = Path("data/soma.csv")
        if not out.exists():
            names = [row[0] for row in csv.reader((RAW / "short.csv").open())][1:]
            rows = list(pool.map(soma, names))
            with out.open("w", newline="") as f:
                csv.writer(f).writerows([("name", "along", "up"), *rows])
    print("raw files:", len(FILES), "| positions:", sum(1 for _ in out.open()) - 1)


if __name__ == "__main__":
    main()
```

In `soma.csv`, `along` runs from the head (about -311) to the tail (about 410). `up` is larger towards the worm's back. Units are micrometres.

### `pipeline/worm.py`

This code is tested. Use it as it is.

```python
from dataclasses import dataclass
from pathlib import Path

import numpy as np
import pandas as pd
from scipy.stats import hypergeom

RAW = Path("data/raw")


@dataclass
class Worm:
    names: list[str]
    kind: list[str]
    strength: np.ndarray  # wire strength, sender in rows
    wireless: np.ndarray
    wireless_anywhere: np.ndarray
    close: np.ndarray
    messages: list[str]
    by_message: np.ndarray  # message x sender x receiver

    @property
    def wired(self) -> np.ndarray:
        return self.strength > 0


def _matrix(path: Path) -> pd.DataFrame:
    return pd.read_csv(path, index_col=0)


def load(second_table: bool = False) -> Worm:
    short = _matrix(RAW / "short.csv")
    names = list(short.index)
    off = ~np.eye(len(names), dtype=bool)
    anatomy = pd.read_csv(RAW / "anatomy.csv")
    # the areas that count as "close" in the published short-range model
    shared = [*range(6, 22), *range(31, 40), *range(43, 46)]
    areas = (anatomy.iloc[:, shared].to_numpy(float) > 0).astype(int)
    maps = [_matrix(p).to_numpy() > 0 for p in sorted((RAW / "messages").glob("*.csv"))]
    return Worm(
        names=names,
        kind=[k.strip() for k in anatomy.iloc[:, 3]],
        strength=_second_table(names) if second_table else _edge_list(names),
        wireless=(short.to_numpy() > 0) & off,
        wireless_anywhere=(_matrix(RAW / "long.csv").to_numpy() > 0) & off,
        close=(areas @ areas.T > 0) & off,
        messages=[line.strip() for line in (RAW / "pairs.txt").read_text().splitlines() if line.strip()],
        by_message=np.stack(maps) & off,
    )


def _edge_list(names: list[str]) -> np.ndarray:
    at = {n: i for i, n in enumerate(names)}
    edges = pd.read_csv(RAW / "wires.csv")
    out = np.zeros((len(names), len(names)), int)
    for source, target, weight, kind in edges.itertuples(index=False):
        a, b = source.strip(), target.strip()
        if kind.strip() == "chemical" and a in at and b in at and a != b:
            out[at[a], at[b]] = weight
    return out


def _second_table(names: list[str]) -> np.ndarray:
    at = {n: i for i, n in enumerate(names)}
    sheet = pd.read_excel(RAW / "wires_si5.xlsx", sheet_name="hermaphrodite chemical", header=None)
    receivers = [str(v).strip() for v in sheet.iloc[2]]
    out = np.zeros((len(names), len(names)), int)
    for row in sheet.iloc[3:].itertuples(index=False):
        a = str(row[2]).strip()
        if a not in at:
            continue
        for col in range(3, len(receivers)):
            b = receivers[col]
            if b in at and a != b and pd.notna(row[col]):
                out[at[a], at[b]] = int(row[col])
    return out


# share of close wires backed if each cell wired to random close cells
def expected_share(w: Worm) -> float:
    wires = (w.wired & w.close).sum(1)
    pool = w.close.sum(1)
    has = wires > 0
    chance = (w.wireless & w.close).sum(1)[has] / pool[has]
    return float((wires[has] * chance).sum() / wires.sum())


# mean and spread of the same share over random rewirings
def expected_spread(w: Worm, runs: int = 1000, seed: int = 42) -> tuple[float, float]:
    rng = np.random.default_rng(seed)
    wires = (w.wired & w.close).sum(1)
    pools = [np.where(row)[0] for row in w.close]
    shares = [
        sum(w.wireless[i, rng.choice(pools[i], k, replace=False)].sum() for i, k in enumerate(wires) if k) / wires.sum()
        for _ in range(runs)
    ]
    return float(np.mean(shares)), float(np.std(shares))


# Benjamini-Hochberg correction, because we test many cells at once
def _adjust(p: pd.Series) -> pd.Series:
    s = p.sort_values()
    q = s * len(s) / np.arange(1, len(s) + 1)
    return q[::-1].cummin().clip(upper=1).reindex(p.index)


# one row per cell with enough close outgoing wires to test
def cell_table(w: Worm) -> pd.DataFrame:
    rows = []
    for i, name in enumerate(w.names):
        close = w.close[i]
        pool, covered = close.sum(), (w.wireless[i] & close).sum()
        mine = w.wired[i] & close
        k, x = mine.sum(), (mine & w.wireless[i]).sum()
        if k >= 10 and 0 < covered < pool:
            rows.append((name, int(k), int(x), k * covered / pool, hypergeom.cdf(x, pool, covered, k), hypergeom.sf(x - 1, pool, covered, k)))
    t = pd.DataFrame(rows, columns=["cell", "close_wires", "backed", "expected", "p_less", "p_more"]).set_index("cell")
    t["q_less"], t["q_more"] = _adjust(t["p_less"]), _adjust(t["p_more"])
    t["verdict"] = np.select([t["q_more"] < 0.05, t["q_less"] < 0.05], ["more", "less"], "as expected")
    return t
```

## 7. Numbers the tests must match

Put these in `pipeline/test_worm.py`. They are the proof that the pipeline is right.

| Check | Expected |
|---|---|
| Neurons | 302 |
| Wires (no self-links) | 3,604 |
| Total wire strength | 20,484 |
| Wires with a direct wireless backup | 2,341 (0.6496) |
| Wireless links / all possible pairs | 0.3437 |
| Wires between close cells | 3,573 |
| Backed share of those | 0.6552 |
| `expected_share` | 0.6251 (±0.0005) |
| `expected_spread` | mean 0.625 (±0.002), spread 0.007 (±0.001) |
| `wireless == (wireless_anywhere & close)` | true for every pair |
| Messages | 92, first `NLP-40 AEX-2`, last `NLP-54 TRHR-1` |
| Any of the 92 maps `==` the short map | true for every pair |
| Cells tested in `cell_table` | 156 |
| Verdict `more` | AVAL, AVAR, PVCR, AINR, RIR |
| Verdict `less` | VC01, VC02, VC03, DA08, OLLL (URAVL is not here, because 0 of 12 is not rare enough after correction) |
| At least 10 outgoing wires and none backed | OLLL, RIAL, RIAR, URAVL |
| AVAL, all wires | 42 wires, 40 backed |
| RIAL, all wires | 27 wires, 0 backed, 0 in `wireless_anywhere` |
| `AVAL → DA01` | strength 6, messages `FLP-16 DMSR-1`, `FLP-16 DMSR-7`, `NLP-47 GNRR-1`, `FLP-18 NPR-5` (any order) |
| Second table | 3,671 wires, 2,388 backed, expected share 0.6240, same four cells with none |
| Second table, verdict `more` | the same five plus AVJR |
| Second table, verdict `less` | the same five plus DB07 |

**Two counts per cell, do not mix them up.** The site shows *all* wires of a cell (AVAL has 42). The chance test uses only wires to *close* cells (AVAL has 40, and all 40 are backed). Label them clearly.

## 8. `web/public/data/worm.json`

`export.py` writes this file, and it is committed so the site builds without Python. Keep it small: no spaces in the JSON, numbers rounded to 4 decimals.

```ts
export type Worm = {
  totals: {
    cells: number; wires: number; backed: number;
    share: number;            // all wires
    closeShare: number;       // wires between close cells, the fair one to compare
    expected: number; expectedSpread: number;
    second: { wires: number; backed: number; share: number; expected: number };
  };
  messages: string[];         // "FLP-16 → DMSR-1", sender chemical → receptor
  cells: Cell[];
  wires: Wire[];
};
export type Cell = {
  name: string;
  kind: "sensory" | "inter" | "motor" | "pharynx" | "other";
  along: number; up: number;
  wires: number; backed: number;                 // all outgoing wires
  sendsWireless: boolean;                        // anywhere in the worm
  test: null | { closeWires: number; backed: number; expected: number; verdict: "more" | "less" | "as expected" };
};
export type Wire = { from: number; to: number; strength: number; messages: number[] }; // indexes; [] = no backup
```

Kinds in the raw file are `sensory neuron`, `interneuron`, `motor neuron`, `Pharynx` and `unknown`.

## 9. The site

One page, four sections, in this order. No router.

1. **Opening.** Title, one plain sentence, and the worm drawn from real cell positions. Each cell is a dot. Colour shows how much of its wiring is backed up. The head is crowded, so add a zoomed view of `along` from -311 to -200.
2. **Cut a wire.** Pick a cell by clicking it or searching. Show it with the cells it is wired to. Click a wire to cut it. The page then says one of two things:
   - "Still linked. FLP-16 can reach DA01." and the wireless line appears.
   - "No direct backup." and the partner cell goes grey.
   Add "Cut all wires" and "Repair". Start on AVAL. Offer quick picks for AVAL, RIAL and OLLL.
3. **Who has a plan B?** A dot chart of the tested cells, actual against expected backed wires. Highlight the five above and the five below chance. Under it, list the four cells with no backup. Clicking a cell opens it in section 2.
4. **How we know, and what we don't.** Method in five short steps, the chance level, the second-table check, limits, sources, licences and the AI note.

**Never draw all 3,604 wires at once.** It looks like a ball of wool and teaches nothing.

### Words

Write for someone who has never studied biology. Short sentences. Explain a term the first time. Say "cell" or "neuron", "wire" and "wireless message". Put the technical name in brackets once. No hype words.

### Look

The feeling is a network engineer's patch panel laid over a microscope drawing. It should not look like a generic AI landing page.

- Colours, as CSS variables only: `--paper #ffffff`, `--ink #16202a`, `--muted #5b6873`, `--line #d5dbe0`, `--wire #16202a`, `--wireless #0b7285`, `--none #c92a2a`, `--pick #ffd43b`.
- Never use colour alone. Wires are solid lines, wireless is dashed, a missing backup has a cross.
- Fonts from npm so nothing loads from outside: `@fontsource/atkinson-hyperlegible` for text, `@fontsource/spline-sans-mono` for cell names and numbers.
- Body text 17px or larger. Square corners or 2px at most. No gradients, glow, glass, shadows, emoji, icon grids or rows of statistic cards.
- Animate only the cut and the backup line, under 400 ms, and turn it off for `prefers-reduced-motion`.

### Must work

- Phone at 360px wide with no sideways scrolling, and laptop at 1280px.
- Keyboard: every cell and wire can be reached, with visible focus. Results are announced with `aria-live="polite"`. The wires of the picked cell are also a normal list of buttons.
- If `worm.json` fails to load, show a short message instead of a blank page.

## 10. Stages

Do them in order. Each ends with one commit that **the human** makes. Stop after every stage and send the message from section 4.

### Stage 1. Set up the project

- `git init -b main` if this is not a repo yet.
- Add `.gitignore` (with `.env`, `.venv/`, `data/raw/`, `node_modules/`, `dist/`), `LICENSE` (MIT), `requirements.txt` and a short `README.md` with the question, the AI note from section 11 and how to run it.
- Create `.venv` and install the requirements.
- Create the site with `npm create vite@latest web -- --template react-ts </dev/null`, then `npm install` in `web/`. Add `@fontsource/atkinson-hyperlegible` and `@fontsource/spline-sans-mono`, and `vitest` as a dev dependency. Remove the demo content and logos.

**Done when** `npm run build` passes in `web/` and `.venv/bin/python -c "import scipy, openpyxl"` works.
**Stop and ask for this commit:** `chore: set up pipeline and site`

### Stage 2. Get and clean the data

- Add `pipeline/download.py` and `pipeline/worm.py` from section 6, and run the download. It fetches about 400 small files and takes a minute or two.
- Add the tests for loading: every row of section 7 from "Neurons" to "Any of the 92 maps", except the two `expected` rows. Mark the tests to skip with a clear message if `data/raw` is missing.

**Done when** the download prints 98 raw files and 302 positions, and `.venv/bin/python -m pytest` passes.
**Stop and ask for this commit:** `feat: load wired and wireless maps`

### Stage 3. Measure the backups and export for the site

- Add the tests for all other rows of section 7, including the second table.
- Add `pipeline/export.py`. It writes `web/public/data/worm.json` in the shape of section 8, and prints the totals.
- Add `web/src/worm.ts` with the types and one load function.

**Done when** every row of section 7 is tested and passes, and `worm.json` is under 400 KB, holds 302 cells and 3,604 wires, and 2,341 wires have at least one message.
**Stop and ask for this commit:** `feat: test backups and export data for the site`

### Stage 4. Opening and worm map

- Add the colours, fonts and page frame, then section 1 of the site.

**Done when** the page reads well at 360px and 1280px, and hovering or focusing a dot names the cell.
**Stop and ask for this commit:** `feat: show the worm and its cells`

### Stage 5. Cut a wire

This is the demo, so it gets the most care.

- Put the cutting logic in one small pure function, and test three cases with Vitest: a backed wire, a wire with no backup, and "cut all" on RIAL.
- Build section 2 of the site.

**Done when** AVAL with all wires cut shows 40 of 42 still linked, RIAL shows 0 of 27, and both work by keyboard alone.
**Stop and ask for this commit:** `feat: cut wires and find backups`

### Stage 6. Who has a plan B?

- Build section 3 of the site.

**Done when** the ten highlighted cells match section 7, and clicking one opens it in section 2.
**Stop and ask for this commit:** `feat: compare cells with chance`

### Stage 7. Method, limits and sources

- Build section 4 of the site. Include every limit from section 3 and every source from section 11.

**Done when** each claim on the page has a number from `worm.json` or a source link.
**Stop and ask for this commit:** `docs: explain method, limits and sources`

### Stage 8. Final check and deploy files

- Add `web/vercel.json` for Vercel. The Vercel project uses `web` as its Root Directory, so Vite is detected and builds `npm run build` into `dist`. Set these headers for every page:
  - `Content-Security-Policy: default-src 'self'; img-src 'self' data:; font-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
- Open the built site at 360px and 1280px and look at it. Fix what is broken, crowded or unclear.
- Check keyboard use, contrast, reduced motion and the console.
- Reread all text against section 3.

**Done when** the build has no warnings about our code, and all tests pass.
**Stop and ask for this commit:** `chore: polish and prepare deploy`

### Stage 9. Submission text

- Write `docs/DEVPOST.md` with title, one-line pitch, background, why it matters, method, findings, limits, what is next, built with, sources and the AI note.
- Add a two-minute video script. Suggested order: the question, cut a wire on AVAL, cut all, switch to RIAL, the chance chart, the limits.
- Finish `README.md` with a screenshot, steps to run it and the findings.

**Done when** a stranger can run the project from the README alone.
**Stop and ask for this commit:** `docs: add submission text and video script`

### If time runs short

It is better to submit something small and correct. Protect stages 1 to 3, 5, 7 and 9. Cut in this order: the zoomed head view, animation, the chart in stage 6 (use a simple table), then the full worm map (keep only the search box). After **17:00 on 26 December**, start no new feature. Go to stages 7 to 9.

## 11. Sources and AI note

- Wires: Cook et al. 2019, https://doi.org/10.1038/s41586-019-1352-7
- Wire files and positions: c302, Gleeson et al. 2018, https://doi.org/10.1098/rstb.2017.0379
- Wireless map: Ripoll-Sánchez et al. 2023, https://doi.org/10.1016/j.neuron.2023.09.043
- Which message fits which receptor: Beets et al. 2023, https://doi.org/10.1016/j.celrep.2023.113058
- Gene activity per cell: Taylor et al. 2021, https://doi.org/10.1016/j.cell.2021.06.023
- Earlier work on layered worm networks: Bentley et al. 2016, https://doi.org/10.1371/journal.pcbi.1005283
- A 2026 preprint that compares the two systems: https://arxiv.org/abs/2604.02057
- Wireless signals act over seconds: Randi et al. 2023, https://doi.org/10.1038/s41586-023-06683-4
- AVA cells drive backward movement: Chalfie et al. 1985, https://doi.org/10.1523/JNEUROSCI.05-04-00956.1985 and https://wormatlas.org/neurons/Individual%20Neurons/AVAmainframe.htm

**What others did and what we add.** Others mapped both systems and counted their overlap. We test each cell against a fair chance level that accounts for neighbours, and name the cells that are covered more or less than expected. Say this plainly.

**AI note**, for the README, the site and Devpost:

> We used Claude to research the idea, check the data and write code. We reviewed the work and are responsible for it. The project itself uses no AI.

## 12. Only the human can do these

List them again at the end of Stage 9. Apart from the commits, do not wait for them before that.

- Make the commit at the end of each stage, and push.
- Confirm with the organisers that the team is eligible (students only), and join on Devpost.
- Create the GitHub repo.
- Import the repo in Vercel, set the Root Directory to `web`, and check the live link.
- Read the AI note and the claims, and correct anything that is not true for the team.
- Record the video and submit before 21:00 on 26 December.