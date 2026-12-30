import type { Color } from './colors.ts'
import type { Outfit } from './judge.ts'

/** A colour's name as it reads inside a sentence. */
export const say = (c: Color) => (c.name === 'French Navy' ? 'navy' : c.name.toLowerCase())

export const sentence = (text: string) => text[0].toUpperCase() + text.slice(1)

const isWarm = (c: Color) => ['beige', 'brown', 'olive'].includes(c.family)
const isCool = (c: Color) => ['navy', 'blue', 'grey'].includes(c.family)

/** One thing an outfit does well. `kind` lets a list of outfits avoid making the same point twice. */
export interface Strength {
  kind: string
  text: string
}

/** Everything worth saying about an outfit that works, most telling first. */
export function strengths({ jacket, top, trousers, shoes, tie, suit }: Outfit): Strength[] {
  const found: Strength[] = []
  const add = (kind: string, text: string) => found.push({ kind, text: sentence(text) })
  const above = jacket ?? top
  const step = above.lightness - trousers.lightness

  if (suit && jacket) {
    if (tie && !tie.neutral) add(`tie ${tie.family}`, `the ${say(tie)} tie is the only colour, so it stands out`)
    else if (tie?.family === jacket.family) add('tonal tie', `a ${say(tie)} tie on a ${say(jacket)} suit is quiet and tonal`)
    else if (tie) add('sober tie', `a ${say(tie)} tie keeps the ${say(jacket)} suit sober`)
    if (top.family === 'white') add('suit shirt', `a ${say(top)} shirt gives the ${say(jacket)} suit its sharpest contrast`)
    else add('suit shirt', `a ${say(top)} shirt is softer than white against ${say(jacket)}`)
  }

  if (!suit) {
    const colour = [jacket, top].find((c) => c && !c.neutral)
    if (colour) add('one colour', `${say(colour)} is the only colour; everything else stays neutral`)
    if (top.family === 'black' && trousers.family === 'black') {
      add('all black', jacket && jacket.family !== 'black'
        ? `solid black underneath lets the ${say(jacket)} stand out`
        : `all black${shoes.family === 'black' ? ' is simple and deliberate' : `, with ${say(shoes)} shoes as the only contrast`}`)
    }
    if (top.family === 'white' && trousers.family === 'white' && !jacket) add('all white', 'all white is a deliberate summer look')
    if (Math.abs(step) >= 0.3) {
      add(step < 0 ? 'dark over light' : 'light over dark', step < 0
        ? `${say(above)} over ${/^(light|pale|white|cream)/.test(say(trousers)) ? '' : 'lighter '}${say(trousers)} is a clear, easy contrast`
        : `${say(trousers)} trousers ground the lighter ${say(above)}`)
    }
    if (isWarm(above) && isCool(trousers)) add('warm and cool', `warm ${say(above)} stands apart from cool ${say(trousers)}`)
    if (isCool(above) && isWarm(trousers)) add('warm and cool', `cool ${say(above)} stands apart from warm ${say(trousers)}`)
    if (jacket && top.lightness > 0.8 && jacket.lightness < 0.75) {
      add('light top', `the ${say(top)} top brightens the ${say(jacket)} jacket`)
    }
    if (jacket && top.neutral && top.lightness < 0.45 && jacket.lightness - top.lightness > 0.15) {
      add('dark top', `the ${say(top)} top adds depth under ${say(jacket)}`)
    }
  }

  if (shoes.family === 'white') {
    if (trousers.lightness < 0.45) add('white shoes', `${say(shoes)} shoes lift the ${say(trousers)} trousers`)
    else add('white shoes', `${say(shoes)} shoes keep it fresh and relaxed`)
  }
  if (shoes.family === 'brown' && isCool(trousers)) add('brown shoes', `${say(shoes)} shoes warm up the ${say(trousers)}`)
  if (shoes.family === 'brown' && isWarm(trousers)) add('earthy shoes', `${say(shoes)} shoes pick up the warmth of the ${say(trousers)}`)
  if (shoes.family === 'black') add('black shoes', 'black shoes keep it sharp')

  add('neutral', 'all neutrals, so nothing competes')
  return found
}
