import { memo } from "react"
import type { Worm } from "./worm"

const pct = (x: number) => `${(x * 100).toFixed(1)}%`

const SOURCES: [string, string][] = [
  ["Wires: Cook et al. 2019", "https://doi.org/10.1038/s41586-019-1352-7"],
  ["Wire files and cell positions: c302, Gleeson et al. 2018", "https://doi.org/10.1098/rstb.2017.0379"],
  ["Wireless map: Ripoll-Sánchez et al. 2023", "https://doi.org/10.1016/j.neuron.2023.09.043"],
  ["Which message fits which receiver: Beets et al. 2023", "https://doi.org/10.1016/j.celrep.2023.113058"],
  ["Gene activity per cell: Taylor et al. 2021", "https://doi.org/10.1016/j.cell.2021.06.023"],
  ["Earlier work on layered worm networks: Bentley et al. 2016", "https://doi.org/10.1371/journal.pcbi.1005283"],
  ["A 2026 preprint that compares the two systems", "https://arxiv.org/abs/2604.02057"],
  ["Wireless signals act over seconds: Randi et al. 2023", "https://doi.org/10.1038/s41586-023-06683-4"],
  ["AVA cells drive backward movement: Chalfie et al. 1985", "https://doi.org/10.1523/JNEUROSCI.05-04-00956.1985"],
  ["AVA cells on WormAtlas", "https://wormatlas.org/neurons/Individual%20Neurons/AVAmainframe.htm"],
]

const LIMITS = [
  "A backup means only that a direct wireless route is possible according to published maps. We did not test behaviour, so we never claim the worm survives a cut, recovers from it, or keeps moving normally.",
  "Wireless is not a replacement for a wire. Wires are fast. Wireless messages act over seconds and may carry a different kind of signal.",
  "The wireless map is a prediction from gene activity, lab binding tests and where each cell sits. Nobody measured each link in a living worm.",
  "We count only direct routes. We never count a path through a third cell, because almost every wire has one, so it would prove nothing.",
  "Wire strength is the number of microscope sections where the contact is seen, not a count of synapses.",
  "This says nothing about human disease or treatment. Where it helps is letting researchers choose which cells to test first.",
]

function Method({ worm }: { worm: Worm }) {
  const { totals, messages } = worm
  const tested = worm.cells.filter((c) => c.test).length
  const none = worm.cells.filter((c) => c.wires >= 10 && c.backed === 0).length

  return (
    <section aria-labelledby="method-title">
      <span className="port">04 · Method</span>
      <h2 id="method-title">How we know, and what we don't</h2>
      <p>
        Others have mapped both systems and counted how much they overlap. We add a fair comparison: we test each cell against the backup
        it would have by chance alone, and name the cells that come out above or below that line.
      </p>

      <h3>The method, in five steps</h3>
      <ol className="steps">
        <li>
          <b>Map the wires.</b> We take the chemical-synapse wiring of the adult worm: <span className="mono">{totals.cells}</span> cells and{" "}
          <span className="mono">{totals.wires.toLocaleString("en-US")}</span> wires (Cook et al. 2019).
        </li>
        <li>
          <b>Map the wireless messages.</b> We take the predicted short-range neuropeptide network (Ripoll-Sánchez et al. 2023). One cell
          releases a chemical and a nearby cell with the matching receiver can react. Its{" "}
          <span className="mono">{messages.length}</span> messages are mapped one at a time, so we can name which message covers a wire.
        </li>
        <li>
          <b>Look for a backup.</b> For every wire we ask one thing: does the sending cell also reach the receiving cell by a direct
          wireless message? If it does, the wire has a backup. <span className="mono">{totals.backed.toLocaleString("en-US")}</span> of{" "}
          <span className="mono">{totals.wires.toLocaleString("en-US")}</span> do.
        </li>
        <li>
          <b>Compare with chance.</b> Neighbouring cells share wireless messages, so some overlap is expected. We keep each cell's number of
          wires but let it pick random nearby partners, and measure the backup that gives.
        </li>
        <li>
          <b>Test each cell and double-check.</b> We test the <span className="mono">{tested}</span> cells with at least 10 wires to nearby
          cells against that chance level, correct for testing many cells at once, and mark the ones that stand out. Then we run the whole
          analysis again on a second, independent wire table.
        </li>
      </ol>

      <div className="callout">
        <p className="callout-numbers">
          <span>
            <b className="mono">{pct(totals.closeShare)}</b> of wires between nearby cells are backed
          </span>
          <span>
            <b className="mono">{pct(totals.expected)}</b> expected by chance
          </span>
        </p>
        <p className="muted">
          This is the fair comparison, because the chance level is measured on the same nearby wires. The gap is small:
          most backup comes from cells sitting close together, not from a second network built to cover the first. Across all wires,{" "}
          {pct(totals.share)} are backed.
        </p>
      </div>

      <h3>The second wire table agrees</h3>
      <p>
        A separate reconstruction of the wiring (Cook et al., adjacency table SI 5) has{" "}
        <span className="mono">{totals.second.backed.toLocaleString("en-US")}</span> of{" "}
        <span className="mono">{totals.second.wires.toLocaleString("en-US")}</span> wires backed ({pct(totals.second.share)}), against{" "}
        {pct(totals.second.expected)} expected by chance. The same small gap holds, and the same {none} cells still have no backup.
      </p>

      <h3>What this does not show</h3>
      <ul className="limits">
        {LIMITS.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>

      <h3>Sources</h3>
      <ul className="sources">
        {SOURCES.map(([text, href]) => (
          <li key={href}>
            <a href={href}>{text}</a>
          </li>
        ))}
      </ul>

      <h3>Licence and AI</h3>
      <p>
        Both data sources are MIT licensed, and so is our own code. Links above point to the exact pinned versions of every file we used.
      </p>
      <blockquote className="note">
        We used Claude to research the idea, check the data and write code. We reviewed the work and are responsible for it. The project
        itself uses no AI.
      </blockquote>
    </section>
  )
}

export default memo(Method)
