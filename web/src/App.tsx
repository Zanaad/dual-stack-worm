import { useCallback, useEffect, useMemo, useState } from "react"
import CutWire from "./CutWire"
import Method from "./Method"
import Opening from "./Opening"
import PlanB from "./PlanB"
import { loadWorm, type Wire, type Worm } from "./worm"

export default function App() {
  const [worm, setWorm] = useState<Worm | null>(null)
  const [failed, setFailed] = useState(false)
  const [picked, setPicked] = useState(-1)

  useEffect(() => {
    loadWorm().then((w) => {
      setWorm(w)
      setPicked(w.cells.findIndex((c) => c.name === "AVAL"))
    }, () => setFailed(true))
  }, [])

  const outgoing = useMemo(() => {
    const out: Wire[][] = worm ? worm.cells.map(() => []) : []
    worm?.wires.forEach((w) => out[w.from].push(w))
    return out
  }, [worm])

  // picking from another section moves the reader to the cutting panel
  const openCell = useCallback((cell: number) => {
    setPicked(cell)
    const title = document.getElementById("cut-title")
    title?.focus({ preventScroll: true })
    title?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })
  }, [])

  if (failed) {
    return (
      <main>
        <p className="status" role="alert">
          The worm data could not be loaded. Please reload the page.
        </p>
      </main>
    )
  }
  if (!worm || picked < 0) return <main><p className="status">Loading the worm…</p></main>
  return (
    <main>
      <Opening worm={worm} onPick={openCell} />
      <CutWire worm={worm} cell={picked} wires={outgoing[picked]} onPick={setPicked} />
      <PlanB worm={worm} onPick={openCell} />
      <Method worm={worm} />
    </main>
  )
}
