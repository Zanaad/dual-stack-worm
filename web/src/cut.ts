import type { Wire, Worm } from "./worm"

export type Cut = { wire: Wire; linked: boolean; chemicals: string[] }

// a cut wire stays linked only if a wireless message goes straight from sender to receiver
export function cut(worm: Worm, wires: Wire[]): Cut[] {
  return wires.map((wire) => {
    const chemicals = [...new Set(wire.messages.map((m) => worm.messages[m].split(" → ")[0]))]
    return { wire, linked: chemicals.length > 0, chemicals }
  })
}
