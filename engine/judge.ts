import type { Color, Family, Season } from './colors.ts'
import { say, sentence, strengths } from './reasons.ts'

export type Verdict = 'Works' | 'Fine' | 'Careful' | 'Avoid'
export type Occasion = 'casual' | 'smart-casual' | 'formal'

export interface Outfit {
  jacket?: Color
  /** Shirt, T-shirt or knit. */
  top: Color
  trousers: Color
  shoes: Color
  tie?: Color
  /** Jacket and trousers are the same cloth. */
  suit?: boolean
}

export interface Context {
  occasion: Occasion
  /** Leave out to ignore the season. */
  season?: Season
}

export interface Judgement {
  verdict: Verdict
  /** The reasons behind the verdict, most important first. */
  reasons: string[]
}

interface Finding {
  verdict: Verdict
  reason: string
}

type Rule = (outfit: Outfit, context: Context) => Finding | null

const SEVERITY: Record<Verdict, number> = { Works: 0, Fine: 1, Careful: 2, Avoid: 3 }

/** Below this difference in lightness, two pieces look nearly the same depth. */
const NEAR = 0.15

const gap = (a: Color, b: Color) => Math.abs(a.lightness - b.lightness)
const isNear = (a: Color, b: Color) => gap(a, b) < NEAR
const isEarth = (c: Color) => ['beige', 'brown', 'olive'].includes(c.family) || c.name === 'Cream'
const shoesAreColoured = (c: Color) => !c.neutral && c.family !== 'red'

/** The piece worn above the trousers that shows most: the jacket if there is one. */
const upper = (o: Outfit) => o.jacket ?? o.top

const avoid = (reason: string): Finding => ({ verdict: 'Avoid', reason: sentence(reason) })
const careful = (reason: string): Finding => ({ verdict: 'Careful', reason: sentence(reason) })
const fine = (reason: string): Finding => ({ verdict: 'Fine', reason: sentence(reason) })

// Rules are listed in the order the brief ranks them. --------------------------

// 1. Occasion and season

const formalNeedsSuit: Rule = (o, { occasion }) =>
  occasion === 'formal' && !o.suit ? careful('Formal occasions usually call for a suit') : null

const suitShoes: Rule = ({ suit, jacket, shoes }) => {
  if (!suit || !jacket) return null
  if (shoes.family === 'white') return avoid('White trainers miss the occasion with a suit')
  if (jacket.family === 'black' && shoes.family !== 'black') return avoid('Black suits need black shoes')
  if (!shoes.neutral && shoes.family !== 'red') return avoid(`${say(shoes)} shoes are out of place with a suit`)
  if (shoes.family === 'beige') return careful('Pale shoes pull the eye down and lower the formality')
  return null
}

const suitShirt: Rule = ({ suit, top }) =>
  suit && top.lightness < 0.5 ? avoid(`A dark ${say(top)} shirt makes a suit look like a costume`) : null

const season: Rule = (o, { season: now }) => {
  if (!now) return null
  const wrong = [o.jacket, o.trousers].find((c) => c?.season && c.season !== now)
  if (!wrong) return null
  return careful(`${say(wrong)} looks like ${wrong.season === 'spring-summer' ? 'summer' : 'autumn and winter'}`)
}

// 2. Neutrals first

const colouredTrousers: Rule = (o, { occasion }) => {
  const { trousers, shoes } = o
  if (trousers.neutral || o.suit) return null
  if (shoesAreColoured(shoes)) return avoid('Coloured trousers and coloured shoes leave nothing to anchor the outfit')
  if (!upper(o).neutral) return avoid('Strong colour on both halves, with no neutral')
  // Burgundy and other reds are established trouser colours, so they get more slack.
  if (occasion !== 'casual' && trousers.family !== 'red' && isNear(upper(o), trousers)) {
    return avoid(`${say(trousers)} is a hard trouser colour, and too close in depth to ${say(upper(o))}`)
  }
  return careful(`${say(trousers)} trousers need everything else to stay quiet`)
}

const colouredShoes: Rule = ({ shoes }, { occasion }) => {
  if (!shoesAreColoured(shoes)) return null
  return occasion === 'casual'
    ? careful('Bold shoes can work, but they become the whole outfit')
    : avoid(`${say(shoes)} shoes are too loud outside casual outfits`)
}

const blackIsStrict: Rule = (o) => {
  const { jacket, trousers, shoes } = o
  const families = [upper(o).family, trousers.family]
  if (families.includes('brown') && families.includes('black')) return careful('Brown looks dull against black')
  if (shoes.family === 'black' && trousers.family === 'beige') {
    return careful(`Black shoes look harsh under ${say(trousers)}; brown is easier`)
  }
  if (jacket && trousers.family === 'black' && jacket.family !== 'black' && isNear(jacket, trousers)) {
    return careful(`${say(jacket)} is too dark to look deliberate against black trousers`)
  }
  return null
}

// 3. Light and dark

const nearMatch: Rule = (o) => {
  const { trousers } = o
  const above = upper(o)
  if (o.suit || above.family !== trousers.family) return null
  // All black and all white are looks of their own.
  if (above.family === 'black' || above.family === 'white') return null
  if (o.jacket && above === trousers) return careful(`${say(above)} on ${say(above)} looks like a suit that isn't one`)
  if (isNear(above, trousers)) {
    return careful(
      o.jacket
        ? `${say(above)} and ${say(trousers)} nearly match, like a suit that went wrong`
        : `${say(above)} on ${say(trousers)} is one flat block of colour`,
    )
  }
  return fine(`${say(above)} and ${say(trousers)} are the same colour in two depths: tidy, but a little flat`)
}

const allEarth: Rule = (o) =>
  [o.jacket, o.top, o.trousers, o.shoes].every((c) => !c || isEarth(c))
    ? fine('Earth tones throughout: coherent, but nothing lifts them')
    : null

// 4. One bold colour

const boldColours: Rule = (o, { occasion }) => {
  // A suit is one piece, so count its cloth once.
  const bold = [o.jacket, o.top, o.suit ? undefined : o.trousers, o.tie].filter((c) => c?.bold)
  if (bold.length > 1) return avoid('Two bold colours compete')
  if (bold.length === 1 && occasion !== 'casual') return fine(`${say(bold[0]!)} draws the eye`)
  return null
}

// 5. Hue

const clashingColours: Rule = (o) => {
  const colours = [o.jacket, o.top, o.tie].filter((c): c is Color => !!c && !c.neutral)
  const has = (f: Family) => colours.some((c) => c.family === f)
  if (o.jacket && !o.jacket.neutral && o.jacket.family === o.top.family && o.jacket !== o.top && isNear(o.jacket, o.top)) {
    return avoid(`${say(o.jacket)} and ${say(o.top)} nearly match, but not quite`)
  }
  return has('red') && has('green') ? careful('Red with green suggests Christmas') : null
}

const RULES: Rule[] = [
  formalNeedsSuit, suitShoes, suitShirt, season,
  colouredTrousers, colouredShoes, blackIsStrict,
  nearMatch, allEarth,
  boldColours,
  clashingColours,
]

/** Judges a complete outfit. The most serious finding decides; nothing is ever blocked. */
export function judge(outfit: Outfit, context: Context): Judgement {
  const findings = RULES.map((rule) => rule(outfit, context)).filter((f): f is Finding => f !== null)
  if (findings.length === 0) return { verdict: 'Works', reasons: strengths(outfit).map((s) => s.text) }
  // Sorting is stable, so findings of equal weight keep the order of the rules.
  findings.sort((a, b) => SEVERITY[b.verdict] - SEVERITY[a.verdict])
  return { verdict: findings[0].verdict, reasons: findings.map((f) => f.reason) }
}
