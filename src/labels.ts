import type { Occasion } from '../engine/judge.ts'
import type { Part, Slot } from '../engine/suggest.ts'

export const SLOTS: { value: Slot; label: string }[] = [
  { value: 'jacket', label: 'Jacket' },
  { value: 'suit', label: 'Suit' },
  { value: 'top', label: 'Top' },
  { value: 'trousers', label: 'Trousers' },
  { value: 'shoes', label: 'Shoes' },
]

export const OCCASIONS: { value: Occasion; label: string }[] = [
  { value: 'casual', label: 'Casual' },
  { value: 'smart-casual', label: 'Smart-casual' },
  { value: 'formal', label: 'Formal' },
]

export function partLabel(part: Part, isSuit: boolean): string {
  switch (part) {
    case 'jacket': return isSuit ? 'Suit' : 'Jacket'
    case 'top': return isSuit ? 'Shirt' : 'Top'
    case 'trousers': return 'Trousers'
    case 'shoes': return 'Shoes'
    case 'tie': return 'Tie'
  }
}
