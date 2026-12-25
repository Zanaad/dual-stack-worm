import { useMemo, useState } from "react"
import { cut } from "./cut"
import { KIND, type Wire, type Worm } from "./worm"

const QUICK = ["AVAL", "RIAL", "OLLL"]

// "A", "A and B", "A, B and C"
function list(items: string[]): string {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`
}

type Props = { worm: Worm; cell: number; wires: Wire[]; onPick: (cell: number) => void }

export default function CutWire({ worm, cell, wires, onPick }: Props) {
  const { cells } = worm
  const me = cells[cell]
  const [query, setQuery] = useState("")
  const fresh = () => ({ cell, cut: new Set<Wire>(), said: `${me.name} picked. ${me.wires} outgoing wires.` })
  const [state, setState] = useState(fresh)
  // picking a cell, even one seen before, starts with every wire whole
  if (state.cell !== cell) setState(fresh())
  const current = state.cell === cell ? state : fresh()

  const rows = useMemo(() => cut(worm, [...wires].sort((a, b) => b.strength - a.strength)), [worm, wires])
  const cutRows = rows.filter((r) => current.cut.has(r.wire))
  const linked = cutRows.filter((r) => r.linked).length

  const matches = useMemo(() => {
    const q = query.trim().toUpperCase()
    if (!q) return []
    const rank = (name: string) => (name.startsWith(q) ? 0 : 1)
    return cells
      .map((c, i) => ({ name: c.name, i }))
      .filter((c) => c.name.includes(q))
      .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name))
      .slice(0, 8)
  }, [cells, query])

  const toggle = (wire: Wire) => {
    const next = new Set(current.cut)
    const row = rows.find((r) => r.wire === wire)!
    const to = cells[wire.to].name
    let said: string
    if (next.delete(wire)) said = `Repaired ${me.name} → ${to}.`
    else {
      next.add(wire)
      said = row.linked ? `Still linked. ${list(row.chemicals)} can reach ${to}.` : `No direct backup. Nothing wireless goes from ${me.name} to ${to}.`
    }
    setState({ cell, cut: next, said })
  }
  // aria-disabled instead of disabled, so keyboard focus stays on the button after it is used
  const cutAll = () => {
    if (!rows.length || current.cut.size === rows.length) return
    const ok = rows.filter((r) => r.linked).length
    setState({ cell, cut: new Set(wires), said: `All ${rows.length} wires cut. ${ok} still linked, ${rows.length - ok} with no direct backup.` })
  }
  const repair = () => current.cut.size > 0 && setState({ cell, cut: new Set(), said: "All wires repaired." })
  const pick = (i: number) => {
    setQuery("")
    onPick(i)
  }

  return (
    <section aria-labelledby="cut-title">
      <span className="port">02 · Cut a wire</span>
      <h2 id="cut-title" tabIndex={-1}>
        Cut a wire
      </h2>

      <div className="picker">
        <div className="search">
          <label htmlFor="find">Find a cell</label>
          <input
            id="find"
            type="search"
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. AVAL"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && matches.length) pick(matches[0].i)
            }}
          />
          {query.trim() && (
            <ul className="matches" aria-label="Matching cells">
              {matches.length ? (
                matches.map((m) => (
                  <li key={m.i}>
                    <button type="button" className="mono" onClick={() => pick(m.i)}>
                      {m.name}
                    </button>
                  </li>
                ))
              ) : (
                <li className="muted">No cell called “{query.trim()}”.</li>
              )}
            </ul>
          )}
        </div>
        <div className="quick" role="group" aria-label="Quick picks">
          {QUICK.map((name) => {
            const i = cells.findIndex((c) => c.name === name)
            return (
              <button key={name} type="button" className="mono" aria-pressed={i === cell} onClick={() => pick(i)}>
                {name}
              </button>
            )
          })}
        </div>
      </div>

      <div className="panel-head">
        <p className="cell-name mono">{me.name}</p>
        <p>
          {me.name} {KIND[me.kind]}. <span className="mono">{me.wires}</span> outgoing wires, <span className="mono">{me.backed}</span> with a backup.
          {!me.sendsWireless && ` In this data, ${me.name} sends no wireless messages to any cell.`}
        </p>
        <div className="actions">
          <button type="button" onClick={cutAll} aria-disabled={!rows.length || current.cut.size === rows.length}>
            Cut all wires
          </button>
          <button type="button" onClick={repair} aria-disabled={!current.cut.size}>
            Repair
          </button>
        </div>
      </div>

      <p className="said" aria-live="polite">
        {current.said}
      </p>
      <p className="tally mono">
        {current.cut.size} of {rows.length} cut · {linked} still linked · {current.cut.size - linked} with no direct backup
      </p>

      {rows.length > 0 && (
        <>
          <p className="muted caption">Wires going out of {me.name}, strongest first. Press a wire to cut it; press again to repair it.</p>
          <ul className="panel">
            {rows.map((r) => {
              const isCut = current.cut.has(r.wire)
              const to = cells[r.wire.to].name
              const status = !isCut ? "whole" : r.linked ? "linked" : "lost"
              return (
                <li key={r.wire.to}>
                  <button
                    type="button"
                    className={`cable ${status}`}
                    aria-pressed={isCut}
                    aria-label={`Wire ${me.name} to ${to}, strength ${r.wire.strength}.${isCut ? (r.linked ? ` Cut, still linked by ${list(r.chemicals)}.` : " Cut, no direct backup.") : ""}`}
                    onClick={() => toggle(r.wire)}
                  >
                    <span className="line" aria-hidden="true">
                      <span className="wire left" />
                      <span className="wire right" />
                      {status === "lost" && (
                        <svg className="x" viewBox="0 0 10 10">
                          <path d="M1 1L9 9M1 9L9 1" />
                        </svg>
                      )}
                      {status === "linked" && <span className="air" />}
                    </span>
                    <span className="to mono">{to}</span>
                    <span className="strength mono">{r.wire.strength}</span>
                    {isCut && <span className="via">{r.linked ? `wireless: ${list(r.chemicals)}` : "no direct backup"}</span>}
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="muted caption">
            Numbers on the right are wire strength: in how many microscope sections the wire is seen. “Still linked” means a direct wireless
            route is predicted. It does not mean the cell works as before.
          </p>
        </>
      )}
    </section>
  )
}
