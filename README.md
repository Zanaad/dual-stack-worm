# Dual-Stack Worm

The worm *C. elegans* has 302 neurons. They talk in two ways: fixed **wires** between two cells (chemical synapses) and **wireless messages**, chemicals released by one cell that nearby cells with the right receptor can pick up (neuropeptides).

We ask one question:

> If you cut a wire between two cells, is there a direct wireless route that could still link them? Which cells have no plan B?

Here "backup" means only that a direct wireless route is possible according to published maps. We did not test behaviour.

## Run it

You need Python 3.11+ and Node 22+. Run Python commands from the repo root.

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt

cd web
npm install
npm run dev
```

## AI note

We used Claude to research the idea, check the data and write code. We reviewed the work and are responsible for it. The project itself uses no AI.

## Licence

Our code is MIT licensed (see `LICENSE`).
