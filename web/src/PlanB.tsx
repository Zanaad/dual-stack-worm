import { memo, useEffect, useMemo, useRef, useState } from "react"
import type { Cell, Worm } from "./worm"

const MAX = 45
const TICKS = [0, 10, 20, 30, 40]
const PAD = { left: 52, right: 16, top: 12, bottom: 52 }
const LABEL_GAP = 17

type Tested = { c: Cell; i: number; t: NonNullable<Cell["test"]> }

const closeText = ({ c, t }: Tested) =>
  `${c.name}: ${t.backed} of ${t.closeWires} wires to nearby cells have a backup. ${t.expected.toFixed(1)} expected by chance.`

function PlanB({ worm, onPick }: { worm: Worm; onPick: (cell: number) => void }) {
  const tested = useMemo(() => worm.cells.flatMap((c, i): Tested[] => (c.test ? [{ c, i, t: c.test }] : [])), [worm])
  const none = useMemo(() => worm.cells.flatMap((c, i) => (c.wires >= 10 && c.backed === 0 ? [{ c, i }] : [])), [worm])
  const more = tested.filter((v) => v.t.verdict === "more").sort((a, b) => b.t.backed - b.t.expected - (a.t.backed - a.t.expected))
  const less = tested.filter((v) => v.t.verdict === "less").sort((a, b) => b.t.expected - b.t.backed - (a.t.expected - a.t.backed))

  // the chart is drawn in real pixels, so its text stays readable at every width
  const box = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(520)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    if (box.current) observer.observe(box.current)
    return () => observer.disconnect()
  }, [])
  const [active, setActive] = useState<Tested | null>(null)

  const size = Math.min(width, 560)
  const plot = size - PAD.left - PAD.right
  const height = plot + PAD.top + PAD.bottom
  const x = (v: number) => PAD.left + (v / MAX) * plot
  const y = (v: number) => PAD.top + plot - (v / MAX) * plot

  // labels sit left of "more" dots (stacked downward) and right of "less" dots (stacked up from the axis) so none overlap
  let below = -Infinity
  const moreLabels = [...more]
    .sort((a, b) => b.t.backed - a.t.backed)
    .map((v) => ({ v, ly: (below = Math.max(y(v.t.backed) + 5, below + LABEL_GAP)) }))
  let above = y(0) - 3 + LABEL_GAP
  const lessLabels = [...less]
    .sort((a, b) => a.t.backed - b.t.backed)
    .map((v) => ({ v, ly: (above = Math.min(y(v.t.backed) + 5, above - LABEL_GAP)) }))
  const labels = [...moreLabels, ...lessLabels]

  const item = (v: Tested) => (
    <li key={v.i}>
      <button type="button" onClick={() => onPick(v.i)}>
        <span className="mono">{v.c.name}</span>
        <span className="mono">
          {v.t.backed} of {v.t.closeWires}
        </span>
        <span className="muted">expected {v.t.expected.toFixed(1)}</span>
      </button>
    </li>
  )

  return (
    <section aria-labelledby="planb-title">
      <span className="port">03 · Plan B</span>
      <h2 id="planb-title">Who has a plan B?</h2>
      <p>
        Each dot is one of the <span className="mono">{tested.length}</span> cells with at least 10 wires to nearby cells. It compares how
        many of those wires have a backup with how many would if the cell had picked its nearby partners at random. Dots above the line
        have more backup than chance.
      </p>

      <div className="planb">
        <div ref={box}>
          <ul className="chart-key" aria-hidden="true">
            <li>
              <svg viewBox="-8 -8 16 16">
                <circle className="pt more" r={6} />
              </svg>
              more than chance
            </li>
            <li>
              <svg viewBox="-8 -8 16 16">
                <rect className="pt less" x={-5} y={-5} width={10} height={10} />
              </svg>
              less than chance
            </li>
            <li>
              <svg viewBox="-8 -8 16 16">
                <circle className="pt as" r={3.5} />
              </svg>
              as expected
            </li>
          </ul>
          <svg
            className="chart"
            width={size}
            height={height}
            viewBox={`0 0 ${size} ${height}`}
            role="img"
            aria-label="Actual against expected backed wires for each tested cell. The cells far from chance are listed beside the chart."
            onPointerLeave={() => setActive(null)}
          >
            {TICKS.map((t) => (
              <g key={t}>
                <line className="grid" x1={x(0)} x2={x(MAX)} y1={y(t)} y2={y(t)} />
                <line className="grid" x1={x(t)} x2={x(t)} y1={y(0)} y2={y(MAX)} />
                <text className="tick" x={x(0) - 8} y={y(t) + 4} textAnchor="end">
                  {t}
                </text>
                <text className="tick" x={x(t)} y={y(0) + 18} textAnchor="middle">
                  {t}
                </text>
              </g>
            ))}
            <line className="diag" x1={x(0)} y1={y(0)} x2={x(MAX)} y2={y(MAX)} />
            <text className="tick" x={x(MAX)} y={y(MAX - 20)} textAnchor="end">
              as expected
            </text>
            <text className="axis" x={x(MAX / 2)} y={height - 8} textAnchor="middle">
              Expected backed wires, by chance
            </text>
            <text className="axis" transform={`translate(14 ${y(MAX / 2)}) rotate(-90)`} textAnchor="middle">
              Actual backed wires
            </text>
            {tested.map((v) =>
              v.t.verdict === "less" ? (
                <rect key={v.i} className="pt less" x={x(v.t.expected) - 5} y={y(v.t.backed) - 5} width={10} height={10} />
              ) : (
                <circle key={v.i} className={`pt ${v.t.verdict === "more" ? "more" : "as"}`} cx={x(v.t.expected)} cy={y(v.t.backed)} r={v.t.verdict === "more" ? 6 : 3.5} />
              ),
            )}
            {labels.map(({ v, ly }) => (
              <text key={v.i} className="label" x={x(v.t.expected) + (v.t.verdict === "more" ? -11 : 11)} y={ly} textAnchor={v.t.verdict === "more" ? "end" : "start"}>
                {v.c.name}
              </text>
            ))}
            {active && <circle className="ring outer" cx={x(active.t.expected)} cy={y(active.t.backed)} r={10} />}
            {active && <circle className="ring inner" cx={x(active.t.expected)} cy={y(active.t.backed)} r={10} />}
            {tested.map((v) => (
              <circle
                key={v.i}
                className="hit"
                cx={x(v.t.expected)}
                cy={y(v.t.backed)}
                r={8}
                onPointerEnter={() => setActive(v)}
                onClick={() => onPick(v.i)}
              >
                <title>{closeText(v)}</title>
              </circle>
            ))}
          </svg>
          <p className="readout" aria-hidden="true">
            {active ? closeText(active) : "Point at a dot to see the cell. Click it to cut its wires."}
          </p>
        </div>

        <div className="groups">
          <h3>More backup than chance</h3>
          <p className="muted caption">Backed wires to nearby cells, out of all wires to nearby cells.</p>
          <ul className="who">{more.map(item)}</ul>
          <p className="caption">
            AVAL and AVAR command backward movement (
            <a href="https://doi.org/10.1523/JNEUROSCI.05-04-00956.1985">Chalfie et al. 1985</a>).
          </p>

          <h3>Less backup than chance</h3>
          <ul className="who">{less.map(item)}</ul>

          <h3>No backup at all</h3>
          <p className="muted caption">Cells with at least 10 outgoing wires and none backed, counting all their wires.</p>
          <ul className="who">
            {none.map(({ c, i }) => (
              <li key={i}>
                <button type="button" onClick={() => onPick(i)}>
                  <span className="mono">{c.name}</span>
                  <span className="mono">0 of {c.wires}</span>
                  <span className="muted">{c.sendsWireless ? (c.test?.verdict === "less" ? "less than chance" : "too few wires to be sure") : "sends no wireless messages"}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default memo(PlanB)
