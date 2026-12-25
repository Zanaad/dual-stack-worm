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
