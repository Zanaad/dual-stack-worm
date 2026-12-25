from pathlib import Path

import pytest

if not Path("data/raw/short.csv").exists():
    pytest.skip("data/raw is missing: run .venv/bin/python pipeline/download.py from the repo root", allow_module_level=True)

import worm


@pytest.fixture(scope="module")
def w() -> worm.Worm:
    return worm.load()


def test_wires(w: worm.Worm) -> None:
    assert len(w.names) == 302
    assert w.wired.sum() == 3604
    assert not w.wired.diagonal().any()
    assert w.strength.sum() == 20484


def test_wireless_backup(w: worm.Worm) -> None:
    n = len(w.names)
    backed = (w.wired & w.wireless).sum()
    assert backed == 2341
    assert backed / w.wired.sum() == pytest.approx(0.6496, abs=5e-5)
    assert w.wireless.sum() / (n * (n - 1)) == pytest.approx(0.3437, abs=5e-5)


def test_close_wires(w: worm.Worm) -> None:
    close = w.wired & w.close
    assert close.sum() == 3573
    assert (close & w.wireless).sum() / close.sum() == pytest.approx(0.6552, abs=5e-5)
    assert (w.wireless == (w.wireless_anywhere & w.close)).all()


def test_messages(w: worm.Worm) -> None:
    assert len(w.messages) == 92
    assert w.messages[0] == "NLP-40 AEX-2"
    assert w.messages[-1] == "NLP-54 TRHR-1"
    assert (w.by_message.any(axis=0) == w.wireless).all()


MORE = {"AVAL", "AVAR", "PVCR", "AINR", "RIR"}
LESS = {"VC01", "VC02", "VC03", "DA08", "OLLL"}
NONE = {"OLLL", "RIAL", "RIAR", "URAVL"}


def no_backup(w: worm.Worm) -> set[str]:
    wires, backed = w.wired.sum(1), (w.wired & w.wireless).sum(1)
    return {n for n, k, b in zip(w.names, wires, backed) if k >= 10 and b == 0}


def verdicts(w: worm.Worm, verdict: str) -> set[str]:
    t = worm.cell_table(w)
    return set(t.index[t["verdict"] == verdict])


def test_chance_level(w: worm.Worm) -> None:
    assert worm.expected_share(w) == pytest.approx(0.6251, abs=5e-4)
    mean, spread = worm.expected_spread(w)
    assert mean == pytest.approx(0.625, abs=2e-3)
    assert spread == pytest.approx(0.007, abs=1e-3)


def test_cells_against_chance(w: worm.Worm) -> None:
    assert len(worm.cell_table(w)) == 156
    assert verdicts(w, "more") == MORE
    assert verdicts(w, "less") == LESS
    assert no_backup(w) == NONE


def test_single_cells(w: worm.Worm) -> None:
    aval, rial, da01 = (w.names.index(n) for n in ("AVAL", "RIAL", "DA01"))
    assert w.wired[aval].sum() == 42
    assert (w.wired & w.wireless)[aval].sum() == 40
    assert w.wired[rial].sum() == 27
    assert (w.wired & w.wireless)[rial].sum() == 0
    assert w.wireless_anywhere[rial].sum() == 0
    assert w.strength[aval, da01] == 6
    messages = {w.messages[k] for k in w.by_message[:, aval, da01].nonzero()[0]}
    assert messages == {"FLP-16 DMSR-1", "FLP-16 DMSR-7", "NLP-47 GNRR-1", "FLP-18 NPR-5"}


def test_second_table() -> None:
    s = worm.load(second_table=True)
    assert s.wired.sum() == 3671
    assert (s.wired & s.wireless).sum() == 2388
    assert worm.expected_share(s) == pytest.approx(0.6240, abs=5e-5)
    assert no_backup(s) == NONE
    assert verdicts(s, "more") == MORE | {"AVJR"}
    assert verdicts(s, "less") == LESS | {"DB07"}
