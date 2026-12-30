import { COLORS, colorNamed, type Color } from './colors.ts'
import { judge, type Context, type Judgement, type Occasion, type Outfit } from './judge.ts'
import { say, strengths } from './reasons.ts'

export type Slot = 'jacket' | 'suit' | 'top' | 'trousers' | 'shoes'

export interface StartingPiece {
  slot: Slot
  color: Color
}

export interface Suggestion extends Judgement {
  outfit: Outfit
}

type Staples = Record<string, number>
type Wardrobe = Record<'jacket' | 'top' | 'trousers' | 'shoes' | 'tie', Staples>

/**
 * What most men own or could easily buy, weighted from 1 (occasional) to 3 (everyday).
 * Suggestions are only built from these, so a colour can pass the rules without being pushed.
 */
const WARDROBE: Record<Occasion, Wardrobe> = {
  casual: {
    jacket: {},
    top: {
      White: 3, 'French Navy': 3, 'Mid Grey': 2, 'Pale Blue': 2, Black: 2, Olive: 2,
      Cream: 1, Burgundy: 1, 'Forest Green': 1,
    },
    trousers: { 'Dark Denim': 3, Khaki: 3, 'French Navy': 2, Olive: 2, Black: 2, 'Mid Grey': 1, Cream: 1 },
    shoes: { White: 3, 'Mid Brown': 2, Tobacco: 2, Black: 1 },
    tie: {},
  },
  'smart-casual': {
    jacket: { 'French Navy': 3, 'Mid Grey': 2, 'Mid Brown': 2, Camel: 2, Olive: 1, Charcoal: 1 },
    top: {
      White: 3, 'Pale Blue': 3, 'French Navy': 2, Cream: 2, Burgundy: 2, 'Mid Grey': 1,
      Black: 1, 'Dusty Pink': 1, 'Forest Green': 1,
    },
    trousers: {
      'Mid Grey': 3, Khaki: 3, 'French Navy': 3, 'Dark Denim': 2, Charcoal: 2, Cream: 1, Olive: 1, Black: 1,
    },
    shoes: { 'Mid Brown': 3, Chocolate: 3, Tobacco: 2, Black: 2, White: 1 },
    tie: {},
  },
  formal: {
    jacket: { 'French Navy': 3, Charcoal: 3, 'Mid Grey': 2 },
    top: { White: 3, 'Pale Blue': 3 },
    trousers: {},
    shoes: { Black: 3, Chocolate: 2, Burgundy: 1 },
    tie: { 'French Navy': 3, Burgundy: 3, 'Forest Green': 1, Charcoal: 1 },
  },
}

const SEVERITY = { Works: 0, Fine: 1, Careful: 2, Avoid: 3 }

const looksAlike = (a: Color, b: Color) => a.family === b.family && Math.abs(a.lightness - b.lightness) < 0.15

/** Tie-breakers between outfits that all pass the rules. */
function pairingScore({ jacket, top, trousers, shoes, tie }: Outfit): number {
  let score = 0
  const dark = [jacket, trousers].some((c) => c && (c.family === 'black' || c.family === 'grey'))
  if (shoes.family === 'black' && !dark) score -= 2
  if (shoes.family === 'brown' && [top, trousers].some((c) => c.family === 'black')) score -= 2
  // A knit should stand apart from both the jacket over it and the trousers under it.
  if (jacket && looksAlike(jacket, top)) score -= 3
  if (jacket && looksAlike(top, trousers) && top.family !== 'black') score -= 3
  if (tie && jacket && looksAlike(tie, jacket)) score -= 1
  return score
}

function candidates(start: StartingPiece, context: Context): { outfit: Outfit; weight: number }[] {
  const { slot, color } = start
  const wardrobe = WARDROBE[context.occasion]
  const isSuit = slot === 'suit' || context.occasion === 'formal'
  const suitSlot = isSuit && (slot === 'suit' || slot === 'jacket' || slot === 'trousers')

  type Option = [Color | undefined, number]
  const options = (name: keyof Wardrobe, fixed: boolean): Option[] => {
    if (fixed) return [[color, 0]]
    const staples = Object.entries(wardrobe[name]).map(([n, w]): Option => [colorNamed(n), w])
    return staples.length ? staples : [[undefined, 0]]
  }

  const found: { outfit: Outfit; weight: number }[] = []
  for (const [jacket, w1] of options('jacket', suitSlot || slot === 'jacket')) {
    for (const [legs, w2] of isSuit ? [[jacket, 0] as Option] : options('trousers', slot === 'trousers')) {
      for (const [top, w3] of options('top', slot === 'top')) {
        for (const [shoes, w4] of options('shoes', slot === 'shoes')) {
          for (const [tie, w5] of options('tie', false)) {
            if (!legs || !top || !shoes) continue
            const outfit: Outfit = { jacket, top, trousers: legs, shoes, tie, suit: isSuit }
            found.push({ outfit, weight: w1 + w2 + w3 + w4 + w5 + pairingScore(outfit) })
          }
        }
      }
    }
  }
  return found
}

/** How much a repeated piece counts against the next suggestion, so the list shows real choices. */
const REPEAT = { jacket: 2, trousers: 2, top: 2, tie: 2, shoes: 1 }

const sameApartFromShoes = (a: Outfit, b: Outfit) =>
  a.jacket === b.jacket && a.top === b.top && a.trousers === b.trousers && a.tie === b.tie

/** Complete outfits around one piece, best first. Only falls below Works when nothing else fits. */
export function suggest(start: StartingPiece, context: Context, count = 5): Suggestion[] {
  const all = candidates(start, context).map((c) => ({ ...c, ...judge(c.outfit, context) }))
  const best = Math.min(...all.map((c) => SEVERITY[c.verdict]))
  let pool = all.filter((c) => SEVERITY[c.verdict] === best && c.verdict !== 'Avoid')

  const chosen: typeof pool = []
  while (chosen.length < count && pool.length > 0) {
    const value = (c: (typeof pool)[number]) => {
      let v = c.weight
      for (const key of Object.keys(REPEAT) as (keyof typeof REPEAT)[]) {
        const piece = c.outfit[key]
        if (piece) v -= REPEAT[key] * chosen.filter((o) => o.outfit[key] === piece).length
      }
      return v
    }
    const next = pool.reduce((a, b) => (value(b) > value(a) ? b : a))
    chosen.push(next)
    // A second outfit that only changes the shoes isn't a real choice.
    pool = pool.filter((c) => !sameApartFromShoes(c.outfit, next.outfit))
  }

  // Give each outfit a reason the list hasn't used yet, so the choices read as different.
  const used = new Set<string>()
  return chosen.map(({ outfit, verdict, reasons }) => {
    if (verdict !== 'Works') return { outfit, verdict, reasons }
    const all = strengths(outfit)
    const lead = all.find((s) => !used.has(s.kind)) ?? all[0]
    used.add(lead.kind)
    return { outfit, verdict, reasons: [lead.text, ...all.filter((s) => s !== lead).map((s) => s.text)] }
  })
}

export type Part = 'jacket' | 'top' | 'trousers' | 'shoes' | 'tie'

const everyday = (part: Part, occasion: Occasion): Staples => {
  const staples = WARDROBE[occasion][part]
  return Object.keys(staples).length > 0 ? staples : WARDROBE['smart-casual'][part]
}

const suitsAsSuit = (c: Color) => c.neutral && c.family !== 'white'

/** Colours to offer for a starting piece: the everyday ones, then the rest. */
export function startingColors(slot: Slot, occasion: Occasion): { common: Color[]; more: Color[] } {
  const staples = slot === 'suit' ? WARDROBE.formal.jacket : everyday(slot, occasion)
  const common = Object.entries(staples).sort((a, b) => b[1] - a[1]).map(([name]) => colorNamed(name))
  const more = COLORS.filter((c) => !common.includes(c) && (slot !== 'suit' || suitsAsSuit(c)))
  return { common, more }
}

export interface Alternative extends Suggestion {
  color: Color
}

/** Every other colour for one part of an outfit, judged in place, best and most common first. */
export function alternatives(outfit: Outfit, part: Part, context: Context): Alternative[] {
  const isSuit = outfit.suit && part === 'jacket'
  const staples = everyday(part, context.occasion)
  return COLORS.filter((c) => c !== outfit[part] && (!isSuit || suitsAsSuit(c)))
    .map((color) => {
      const changed = { ...outfit, [part]: color, ...(isSuit ? { trousers: color } : {}) }
      const { verdict, reasons } = judge(changed, context)
      // Lead with a reason that mentions the colour being considered.
      const about = reasons.find((r) => r.toLowerCase().includes(say(color)))
      const ordered = verdict === 'Works' && about ? [about, ...reasons.filter((r) => r !== about)] : reasons
      return { color, outfit: changed, verdict, reasons: ordered }
    })
    .sort((a, b) => SEVERITY[a.verdict] - SEVERITY[b.verdict]
      || (staples[b.color.name] ?? 0) - (staples[a.color.name] ?? 0))
}
