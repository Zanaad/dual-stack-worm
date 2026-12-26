# Dual-Stack Worm

The worm *C. elegans* has 302 neurons. They talk in two ways: fixed **wires** between two cells (chemical synapses) and **wireless messages**, chemicals released by one cell that nearby cells with the right receptor can pick up (neuropeptides).

We ask one question:

> If you cut a wire between two cells, is there a direct wireless route that could still link them? Which cells have no plan B?

Here "backup" means only that a direct wireless route is possible according to published maps. We did not test behaviour.

![The site: the worm drawn from real cell positions, each dot coloured by how much of its wiring is backed up.](docs/screenshot.jpg)

## What we found

- **65% of wires have a direct wireless backup** (2,341 of 3,604).
- **Most of that is just neighbours.** Picking random nearby partners would back about 62–63% anyway, so the overall effect is small.
- **The backward-movement cells stand out:** AVAL is backed for 40 of 42 wires, AVAR for 41 of 44, far more than chance.
- **Four cells have no backup at all:** RIAL, RIAR, OLLL and URAVL. RIAL and RIAR send no wireless message to anyone.
- **The pattern holds** in a second, independent wire table.

Every number on the site comes from the pipeline, not from hand-typed text. See [docs/DEVPOST.md](docs/DEVPOST.md) for the full write-up.

## Run the site

You need Node 22+. From the repo root:

```sh
cd web
npm install
npm run dev
```

Open the URL it prints. The analysis is already built into `web/public/data/worm.json`, so you do **not** need Python to see the site.

## Rebuild the data (optional)

Only needed to reproduce the numbers from the raw sources. You need Python 3.11+. Run from the repo root:

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt        # Windows: .venv\Scripts\pip
.venv/bin/python pipeline/download.py             # fetches ~400 small files, a minute or two
.venv/bin/python -m pytest                        # checks every number
.venv/bin/python pipeline/export.py               # rewrites web/public/data/worm.json
```

The download prints `raw files: 98 | positions: 302` when it is complete. The raw files are not committed; the exported `worm.json` is.

## AI note

We used Claude to research the idea, check the data and write code. We reviewed the work and are responsible for it. The project itself uses no AI.

## Licence

Our code is MIT licensed (see `LICENSE`). Both data sources are MIT licensed too; `pipeline/download.py` pins the exact versions used.
