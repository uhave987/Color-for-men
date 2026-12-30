import { readFileSync } from 'node:fs'
import { colorNamed, type Season } from './colors.ts'
import type { Context, Occasion, Outfit, Verdict } from './judge.ts'

export interface Row {
  id: number
  outfit: Outfit
  context: Context
  verdict: Verdict
}

const VERDICTS = ['Works', 'Fine', 'Careful', 'Avoid']
const SUMMER_MONTHS = ['April', 'May', 'June', 'July', 'August', 'September']

function toVerdict(text: string): Verdict {
  if (!VERDICTS.includes(text)) throw new Error(`Unknown verdict: "${text}"`)
  return text as Verdict
}

/** Reads docs/outfit-verdicts.md, so the document itself is the test data. "Yours" wins when filled in. */
export function readVerdicts(): Row[] {
  const text = readFileSync(new URL('../docs/outfit-verdicts.md', import.meta.url), 'utf8')
  const rows: Row[] = []
  let occasion: Occasion = 'casual'
  let columns: string[] = []

  for (const line of text.split(/\r?\n/)) {
    if (line.startsWith('## ')) {
      occasion = line.includes('formal') ? 'formal' : line.includes('smart-casual') ? 'smart-casual' : 'casual'
    }
    if (!line.startsWith('|')) continue
    const cells = line.split('|').slice(1, -1).map((c) => c.trim())
    if (cells[0] === '#') columns = cells
    if (!/^\d+$/.test(cells[0])) continue

    const cell = (name: string) => cells[columns.indexOf(name)]
    const piece = (name: string) => (cell(name) && cell(name) !== 'None' ? colorNamed(cell(name)) : undefined)
    const id = Number(cells[0])
    const verdict = toVerdict(cell('Yours') || cell('Verdict'))

    const reference = cell('Outfit')?.match(/^Row (\d+)/)
    if (reference) {
      const original = rows.find((r) => r.id === Number(reference[1]))
      if (!original) throw new Error(`Row ${id} refers to a missing row`)
      const season: Season = SUMMER_MONTHS.includes(cell('Worn in')) ? 'spring-summer' : 'autumn-winter'
      rows.push({ id, outfit: original.outfit, context: { ...original.context, season }, verdict })
      continue
    }

    const suit = piece('Suit')
    rows.push({
      id,
      outfit: {
        jacket: suit ?? piece('Jacket'),
        top: (piece('Shirt') ?? piece('Shirt or knit'))!,
        trousers: (suit ?? piece('Trousers'))!,
        shoes: piece('Shoes')!,
        tie: piece('Tie'),
        suit: !!suit,
      },
      context: { occasion },
      verdict,
    })
  }
  return rows
}
