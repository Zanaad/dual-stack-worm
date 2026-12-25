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
