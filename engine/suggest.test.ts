import assert from 'node:assert/strict'
import { test } from 'node:test'
import { colorNamed } from './colors.ts'
import { COMMON_PIECES } from './commonPieces.ts'
import { alternatives, suggest } from './suggest.ts'

for (const { label, start, context } of COMMON_PIECES) {
  test(`${label}: varied outfits that all work and keep the starting piece`, () => {
    const found = suggest(start, context)
    assert.ok(found.length >= 3 && found.length <= 5, `got ${found.length}`)
    for (const { outfit, verdict } of found) {
      assert.equal(verdict, 'Works')
      const slot = start.slot === 'suit' ? 'jacket' : start.slot
      assert.equal(outfit[slot], start.color)
    }
    const looks = found.map(({ outfit: o }) => [o.jacket, o.top, o.trousers, o.tie].map((c) => c?.name).join())
    assert.equal(new Set(looks).size, looks.length, 'two outfits differ only in shoes')
    const reasons = found.map((s) => s.reasons[0])
    assert.equal(new Set(reasons).size, reasons.length, 'two outfits give the same reason')
  })
}

test('an out-of-season piece still gets suggestions, marked Careful', () => {
  const found = suggest(
    { slot: 'jacket', color: colorNamed('Camel') },
    { occasion: 'smart-casual', season: 'spring-summer' },
  )
  assert.ok(found.length >= 3)
  assert.ok(found.every((s) => s.verdict === 'Careful'))
})

test('a bold suit counts as one bold piece, not two', () => {
  const found = suggest({ slot: 'suit', color: colorNamed('Cobalt') }, { occasion: 'formal' })
  assert.ok(found.length >= 3)
  assert.ok(found.every((s) => s.verdict === 'Fine'))
})

test('swapping a suit changes jacket and trousers together', () => {
  const [first] = suggest({ slot: 'top', color: colorNamed('White') }, { occasion: 'formal' })
  const options = alternatives(first.outfit, 'jacket', { occasion: 'formal' })
  assert.ok(options.length > 0)
  assert.ok(options.every((o) => o.outfit.jacket === o.color && o.outfit.trousers === o.color))
})
