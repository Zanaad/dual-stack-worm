import { expect, test } from "vitest"
import data from "../public/data/worm.json"
import { cut } from "./cut"
import type { Worm } from "./worm"

const worm = data as Worm
const at = (name: string) => worm.cells.findIndex((c) => c.name === name)
const from = (name: string) => worm.wires.filter((w) => w.from === at(name))
const wire = (a: string, b: string) => from(a).filter((w) => w.to === at(b))

test("a backed wire stays linked and names the chemicals", () => {
  const [result] = cut(worm, wire("AVAL", "DA01"))
  expect(result.linked).toBe(true)
  expect(result.chemicals.sort()).toEqual(["FLP-16", "FLP-18", "NLP-47"])
})

test("a wire with no backup is not linked", () => {
  const [result] = cut(worm, wire("AVAL", "LUAL"))
  expect(result.linked).toBe(false)
  expect(result.chemicals).toEqual([])
})

test("cutting all wires", () => {
  const rial = cut(worm, from("RIAL"))
  expect(rial).toHaveLength(27)
  expect(rial.filter((r) => r.linked)).toHaveLength(0)
  expect(cut(worm, from("AVAL")).filter((r) => r.linked)).toHaveLength(40)
})
