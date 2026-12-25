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
