import json
from pathlib import Path

import numpy as np
import pandas as pd

import worm

OUT = Path("web/public/data/worm.json")
KINDS = {"sensory neuron": "sensory", "interneuron": "inter", "motor neuron": "motor", "Pharynx": "pharynx", "unknown": "other"}


def totals(w: worm.Worm) -> tuple[int, int, float]:
    wires, backed = int(w.wired.sum()), int((w.wired & w.wireless).sum())
    return wires, backed, round(backed / wires, 4)


def main() -> None:
    w = worm.load()
    second = worm.load(second_table=True)
    wires, backed, share = totals(w)
    close = w.wired & w.close
    _, spread = worm.expected_spread(w)
    second_wires, second_backed, second_share = totals(second)

    soma = pd.read_csv("data/soma.csv").set_index("name")
    tests = worm.cell_table(w)
    out_wires, out_backed = w.wired.sum(1), (w.wired & w.wireless).sum(1)
    cells = []
    for i, name in enumerate(w.names):
        test = None
        if name in tests.index:
            t = tests.loc[name]
            test = {"closeWires": int(t.close_wires), "backed": int(t.backed), "expected": round(float(t.expected), 4), "verdict": t.verdict}
        cells.append({
            "name": name,
            "kind": KINDS[w.kind[i]],
            "along": float(soma.at[name, "along"]),
            "up": float(soma.at[name, "up"]),
            "wires": int(out_wires[i]),
            "backed": int(out_backed[i]),
            "sendsWireless": bool(w.wireless_anywhere[i].any()),
            "test": test,
        })

    senders, receivers = np.nonzero(w.wired)
    carriers = w.by_message[:, senders, receivers].T
    wire_list = [
        {"from": int(a), "to": int(b), "strength": int(w.strength[a, b]), "messages": np.flatnonzero(m).tolist()}
        for a, b, m in zip(senders, receivers, carriers)
    ]

    data = {
        "totals": {
            "cells": len(w.names),
            "wires": wires,
            "backed": backed,
            "share": share,
            "closeShare": round(float((close & w.wireless).sum() / close.sum()), 4),
            "expected": round(worm.expected_share(w), 4),
            "expectedSpread": round(spread, 4),
            "second": {"wires": second_wires, "backed": second_backed, "share": second_share, "expected": round(worm.expected_share(second), 4)},
        },
        "messages": [m.replace(" ", " → ", 1) for m in w.messages],
        "cells": cells,
        "wires": wire_list,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    print(json.dumps(data["totals"]), f"| {OUT.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
