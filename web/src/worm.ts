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

export const KIND: Record<Cell["kind"], string> = {
  sensory: "senses the outside world",
  inter: "passes signals between cells",
  motor: "drives muscles",
  pharynx: "works the feeding pump",
  other: "role not classified",
}

let loading: Promise<Worm> | undefined;

// kept in one promise so the file is fetched once, even if called twice
export function loadWorm(): Promise<Worm> {
  loading ??= fetch(`${import.meta.env.BASE_URL}data/worm.json`).then((r) => {
    if (!r.ok) throw new Error(`worm.json: ${r.status}`);
    return r.json() as Promise<Worm>;
  });
  return loading;
}
