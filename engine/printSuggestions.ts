// Prints a judging sheet as Markdown: node engine/printSuggestions.ts
import { COMMON_PIECES } from './commonPieces.ts'
import { suggest } from './suggest.ts'

COMMON_PIECES.forEach(({ label, start, context }, i) => {
  const suggestions = suggest(start, context)
  const isSuit = suggestions.some((s) => s.outfit.suit)
  const hasJacket = !isSuit && suggestions.some((s) => s.outfit.jacket)
  const headers = [
    '#', ...(isSuit ? ['Suit', 'Shirt', 'Tie'] : [...(hasJacket ? ['Jacket'] : []), 'Shirt or knit', 'Trousers']),
    'Shoes', 'Why', 'Yours',
  ]
  console.log(`## ${i + 1}. ${label} (${[context.occasion, context.season].filter(Boolean).join(', ')})\n`)
  console.log(`| ${headers.join(' | ')} |\n|${headers.map(() => '---').join('|')}|`)
  suggestions.forEach(({ outfit: o, reasons, verdict }, n) => {
    const pieces = isSuit ? [o.jacket, o.top, o.tie] : [...(hasJacket ? [o.jacket] : []), o.top, o.trousers]
    const why = verdict === 'Works' ? reasons[0] : `${verdict}: ${reasons[0]}`
    const cells = [`${i + 1}${'abcde'[n]}`, ...[...pieces, o.shoes].map((c) => c?.name ?? 'None'), why, '']
    console.log(`| ${cells.join(' | ')} |`)
  })
  console.log()
})
