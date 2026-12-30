export type Family =
  | 'navy' | 'blue' | 'grey' | 'black' | 'white' | 'beige' | 'brown'
  | 'olive' | 'green' | 'red' | 'pink' | 'yellow' | 'orange' | 'purple'

export type Season = 'spring-summer' | 'autumn-winter'

export interface Color {
  name: string
  hex: string
  family: Family
  /** Combines with almost anything. Greys, black and white never count as having a hue. */
  neutral: boolean
  /** Strong enough that an outfit only has room for one. */
  bold: boolean
  /** Set only when the colour looks out of place in the other half of the year. */
  season?: Season
  /** Perceived lightness, 0 (black) to 1 (white). */
  lightness: number
}

/** The L channel of OKLab, which matches how light a colour looks. */
function lightnessOf(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
}

type Options = { neutral?: boolean; bold?: boolean; season?: Season }

function color(name: string, hex: string, family: Family, options: Options = {}): Color {
  return { name, hex, family, neutral: false, bold: false, lightness: lightnessOf(hex), ...options }
}

const neutral = true
const bold = true

export const COLORS: Color[] = [
  color('French Navy', '#1b2a4a', 'navy', { neutral }),
  color('Dark Denim', '#2f3e55', 'blue', { neutral }),
  color('Pale Blue', '#b9d0e6', 'blue', { neutral }),
  color('Mid Blue', '#4a7aab', 'blue'),
  color('Sky Blue', '#7eb4d4', 'blue'),
  color('Cobalt', '#0047ab', 'blue', { bold }),

  color('Charcoal', '#36454f', 'grey', { neutral }),
  color('Slate', '#5c6773', 'grey', { neutral }),
  color('Mid Grey', '#8a9099', 'grey', { neutral }),
  color('Light Grey', '#c8cbd0', 'grey', { neutral }),
  color('Black', '#1a1a1a', 'black', { neutral }),
  color('Off Black', '#2b2b2b', 'black', { neutral }),

  color('White', '#f5f5f0', 'white', { neutral }),
  color('Cream', '#f0ead2', 'white', { neutral, season: 'spring-summer' }),
  color('Ecru', '#c2b280', 'beige', { neutral }),
  color('Khaki', '#c3b091', 'beige', { neutral }),
  color('Sand', '#c2a27a', 'beige', { neutral }),
  color('Tan', '#d2b48c', 'beige', { neutral }),
  color('Camel', '#c19a6b', 'beige', { neutral, season: 'autumn-winter' }),

  color('Tobacco', '#8b5e3c', 'brown', { neutral }),
  color('Mid Brown', '#795548', 'brown', { neutral }),
  color('Chocolate', '#3d1c02', 'brown', { neutral }),

  color('Olive', '#6b6b3a', 'olive', { neutral }),
  color('Dark Olive', '#4a4a28', 'olive', { neutral }),
  color('Forest Green', '#2d5a27', 'green'),
  color('Hunter Green', '#355e3b', 'green'),

  color('Burgundy', '#722f37', 'red'),
  color('Wine', '#5c0a0a', 'red'),
  color('Brick Red', '#9c4035', 'red'),
  color('Dusty Pink', '#d4a5a5', 'pink'),

  color('Mustard', '#e1ad01', 'yellow', { bold }),
  color('Burnt Orange', '#cc5500', 'orange', { bold }),

  color('Indigo', '#3d3b8e', 'purple'),
  color('Plum', '#5c2d5c', 'purple'),
  color('Mauve', '#9c7b8c', 'purple'),
]

export function colorNamed(name: string): Color {
  const found = COLORS.find((c) => c.name === name)
  if (!found) throw new Error(`Unknown colour: ${name}`)
  return found
}
