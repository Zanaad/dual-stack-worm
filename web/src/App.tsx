import { useEffect, useState } from "react"
import Opening from "./Opening"
import { loadWorm, type Worm } from "./worm"

export default function App() {
  const [worm, setWorm] = useState<Worm | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    loadWorm().then(setWorm, () => setFailed(true))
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
  return <main>{worm ? <Opening worm={worm} /> : <p className="status">Loading the worm…</p>}</main>
}
