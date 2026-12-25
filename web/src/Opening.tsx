import { memo, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react"
import { KIND, type Cell, type Worm } from "./worm"

const HEAD_END = -200
const FULL = { r: 2.6, x: -322, y: -62, w: 744, h: 132 }
const ZOOM = { r: 1.15, x: -316, y: -62, w: 118, h: 78 }
const viewBox = (v: typeof FULL) => `${v.x} ${v.y} ${v.w} ${v.h}`
const LEVELS = [
  { key: "level-3", text: "80% or more of its wires backed" },
  { key: "level-2", text: "50% to 79% backed" },
  { key: "level-1", text: "1% to 49% backed" },
  { key: "level-0", text: "no wire backed" },
  { key: "no-wires", text: "no outgoing wires" },
]
const STEP: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

function level(c: Cell): string {
  if (!c.wires) return "no-wires"
  const share = c.backed / c.wires
  return share === 0 ? "level-0" : share < 0.5 ? "level-1" : share < 0.8 ? "level-2" : "level-3"
}

function describe(c: Cell): string {
  const wires = c.wires ? `${c.backed} of ${c.wires} outgoing wires have a backup` : "No outgoing wires in this map"
  return `${c.name}, ${KIND[c.kind]}. ${wires}.`
}

function Mark({ k, x, y, r }: { k: string; x: number; y: number; r: number }) {
  const d = r * 0.7
  return (
    <>
      <circle className={`dot ${k}`} cx={x} cy={y} r={r} />
      {k === "level-0" && <path className="cross" d={`M${x - d} ${y - d}L${x + d} ${y + d}M${x - d} ${y + d}L${x + d} ${y - d}`} />}
    </>
  )
}

const pct = (x: number) => `${(x * 100).toFixed(1)}%`

function Opening({ worm, onPick }: { worm: Worm; onPick: (cell: number) => void }) {
  const { cells, totals } = worm
  const [active, setActive] = useState<number | null>(null)
  const [rover, setRover] = useState(() => cells.findIndex((c) => c.name === "AVAL"))
  const refs = useRef<(SVGCircleElement | null)[]>([])

  // left and right cells share one spot in this side view, so nudge them apart
  const nudge = useMemo(() => {
    const spot = (c: Cell) => `${c.along},${c.up}`
    const total = new Map<string, number>()
    cells.forEach((c) => total.set(spot(c), (total.get(spot(c)) ?? 0) + 1))
    const seen = new Set<string>()
    return cells.map((c) => {
      if (total.get(spot(c)) === 1) return 0
      const first = !seen.has(spot(c))
      seen.add(spot(c))
      return first ? -1 : 1
    })
  }, [cells])
  const order = useMemo(() => cells.map((_, i) => i).sort((a, b) => cells[a].along - cells[b].along), [cells])

  const views = useMemo(() => {
    const move = (e: KeyboardEvent<SVGCircleElement>, i: number) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        onPick(i)
        return
      }
      const at = order.indexOf(i)
      const to = e.key === "Home" ? 0 : e.key === "End" ? order.length - 1 : at + (STEP[e.key] ?? 0)
      if (to === at || to < 0 || to >= order.length) return
      e.preventDefault()
      refs.current[order[to]]?.focus()
    }
    const draw = (inView: (c: Cell) => boolean, live: (c: Cell) => boolean, r: number) => {
      const marks: ReactNode[] = []
      const targets: ReactNode[] = []
      cells.forEach((c, i) => {
        if (!inView(c)) return
        const x = c.along + nudge[i] * r
        const y = -c.up
        marks.push(<Mark key={i} k={level(c)} x={x} y={y} r={r} />)
        if (!live(c)) return
        targets.push(
          <circle
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            className="target"
            cx={x}
            cy={y}
            r={r * 1.4}
            fill="transparent"
            role="button"
            tabIndex={i === rover ? 0 : -1}
            onPointerEnter={() => setActive(i)}
            onClick={() => onPick(i)}
            onFocus={() => {
              setActive(i)
              setRover(i)
            }}
            onBlur={() => setActive(null)}
            onKeyDown={(e) => move(e, i)}
          >
            <title>{describe(c)}</title>
          </circle>,
        )
      })
      return { marks, targets }
    }
    return {
      full: draw(() => true, (c) => c.along >= HEAD_END, FULL.r),
      zoom: draw((c) => c.along < HEAD_END, (c) => c.along < HEAD_END, ZOOM.r),
    }
  }, [cells, nudge, order, rover, onPick])

  const ring = (inView: boolean, r: number) => {
    if (active === null || !inView) return null
    const c = cells[active]
    const x = c.along + nudge[active] * r
    return (
      <>
        <circle className="ring outer" cx={x} cy={-c.up} r={r * 1.9} />
        <circle className="ring inner" cx={x} cy={-c.up} r={r * 1.9} />
      </>
    )
  }
  const inHead = active !== null && cells[active].along < HEAD_END
  const counts = new Map<string, number>()
  cells.forEach((c) => counts.set(level(c), (counts.get(level(c)) ?? 0) + 1))

  return (
    <section aria-labelledby="opening-title">
      <header className="hero">
        <div>
          <span className="port">01 · The worm</span>
          <h1 id="opening-title">Dual-Stack Worm</h1>
          <p className="lede">
            A worm's <span className="mono">{totals.cells}</span> nerve cells talk by wire and by wireless chemical message. If a wire is
            cut, is there a wireless plan B?
          </p>
        </div>
        <div className="result">
          <p className="result-numbers">
            <span>
              <b className="mono">{pct(totals.share)}</b> of wires have a backup
            </span>
            <span>
              <b className="mono">{pct(totals.expected)}</b> expected by chance
            </span>
          </p>
          <p className="muted">
            A <b>backup</b> is a direct wireless route that published maps predict for a wire ({totals.backed.toLocaleString("en-US")} of{" "}
            {totals.wires.toLocaleString("en-US")}). Chance means each cell kept its wires but picked random neighbours, so most backup
            comes from cells sitting close together.
          </p>
        </div>
      </header>

      <div className="map">
        <div className="map-ends" aria-hidden="true">
          <span>← head</span>
          <span>tail →</span>
        </div>
        <svg viewBox={viewBox(FULL)} role="group" aria-label="The whole worm seen from the side, behind the head." onPointerLeave={() => setActive(null)}>
          <rect className="frame" x={FULL.x} y={FULL.y} width={FULL.w} height={FULL.h} />
          {Array.from({ length: 8 }, (_, k) => (
            <line key={k} className="ruler" x1={-300 + k * 100} x2={-300 + k * 100} y1={64} y2={70} />
          ))}
          <rect className="zoom-box" x={ZOOM.x} y={ZOOM.y} width={ZOOM.w} height={ZOOM.h} />
          {views.full.marks}
          {views.full.targets}
          {ring(!inHead, FULL.r)}
        </svg>
        <p className="muted caption">Each dot is a cell, seen from the side with the back up. Ticks every 0.1 mm. Dashed box: the head, zoomed below.</p>
        <p className="readout" aria-hidden="true">
          {active === null ? "Point at a cell to see its name, and click it to cut its wires. By keyboard: tab to the map, use the arrow keys, press Enter." : describe(cells[active])}
        </p>
      </div>

      <div className="head-zoom">
        <div>
          <h2>The head, zoomed in</h2>
          <svg viewBox={viewBox(ZOOM)} role="group" aria-label="The head, zoomed in." onPointerLeave={() => setActive(null)}>
            <rect className="frame" x={ZOOM.x} y={ZOOM.y} width={ZOOM.w} height={ZOOM.h} />
            {views.zoom.marks}
            {views.zoom.targets}
            {ring(inHead, ZOOM.r)}
          </svg>
        </div>
        <div>
          <h2>Colour key</h2>
          <ul className="legend">
            {LEVELS.map(({ key, text }) => (
              <li key={key}>
                <svg viewBox="-5 -5 10 10" aria-hidden="true">
                  <Mark k={key} x={0} y={0} r={3.6} />
                </svg>
                <span>{text}</span>
                <span className="count" aria-label={`${counts.get(key) ?? 0} cells`}>
                  {counts.get(key) ?? 0}
                </span>
              </li>
            ))}
          </ul>
          <p className="muted caption">Left and right twin cells share a spot in a side view, so they are drawn as two touching dots.</p>
          <h2>Words on this page</h2>
          <dl className="terms">
            <dt>Wire</dt>
            <dd>A fixed link from one cell to another (chemical synapse).</dd>
            <dt>Wireless message</dt>
            <dd>A chemical one cell releases. Nearby cells with the right receiver can react (neuropeptide).</dd>
            <dt>Backup</dt>
            <dd>A direct wireless route that published maps predict for a wire. It is not a replacement: wires are fast; wireless messages act over seconds.</dd>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default memo(Opening)
