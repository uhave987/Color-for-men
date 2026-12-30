import { colorNamed } from './colors.ts'
import type { Context } from './judge.ts'
import type { Slot, StartingPiece } from './suggest.ts'

export interface CommonPiece {
  label: string
  start: StartingPiece
  context: Context
}

const piece = (label: string, slot: Slot, color: string, context: Context): CommonPiece => ({
  label,
  start: { slot, color: colorNamed(color) },
  context,
})

/** The ten starting pieces the brief is judged on. */
export const COMMON_PIECES: CommonPiece[] = [
  piece('Navy jacket', 'jacket', 'French Navy', { occasion: 'smart-casual', season: 'autumn-winter' }),
  piece('Camel coat', 'jacket', 'Camel', { occasion: 'smart-casual', season: 'autumn-winter' }),
  piece('Olive jacket', 'jacket', 'Olive', { occasion: 'casual', season: 'autumn-winter' }),
  piece('Navy suit', 'suit', 'French Navy', { occasion: 'formal' }),
  piece('White shirt', 'top', 'White', { occasion: 'smart-casual', season: 'spring-summer' }),
  piece('Burgundy knit', 'top', 'Burgundy', { occasion: 'casual', season: 'autumn-winter' }),
  piece('Dark jeans', 'trousers', 'Dark Denim', { occasion: 'casual', season: 'autumn-winter' }),
  piece('Khaki chinos', 'trousers', 'Khaki', { occasion: 'smart-casual', season: 'spring-summer' }),
  piece('Grey trousers', 'trousers', 'Mid Grey', { occasion: 'smart-casual', season: 'autumn-winter' }),
  piece('White trainers', 'shoes', 'White', { occasion: 'casual', season: 'spring-summer' }),
]
