import assert from 'node:assert/strict'
import { test } from 'node:test'
import { judge } from './judge.ts'
import { readVerdicts, type Row } from './verdictList.ts'

/** Picked by hashing the row numbers. Don't tune the rules to these. */
const HELD_BACK = [1, 3, 9, 11, 14, 18, 22, 32, 38, 42]

const rows = readVerdicts()

function check(sample: Row[]) {
  const results = sample.map((row) => ({ ...row, got: judge(row.outfit, row.context) }))
  const misses = results.filter((r) => r.got.verdict !== r.verdict)
  const report = misses.map((r) => `row ${r.id}: expected ${r.verdict}, got ${r.got.verdict} (${r.got.reasons[0]})`)
  const reversed = misses.filter((r) => [r.verdict, r.got.verdict].sort().join() === 'Avoid,Works')
  assert.equal(reversed.length, 0, `Works and Avoid swapped:\n${report.join('\n')}`)
  assert.ok(misses.length <= sample.length * 0.1, `Too many misses:\n${report.join('\n')}`)
  return `${sample.length - misses.length} of ${sample.length} match${report.length ? `\n${report.join('\n')}` : ''}`
}

test('the list has all its rows', () => {
  assert.deepEqual(rows.map((r) => r.id), rows.map((_, i) => i + 1))
  assert.ok(rows.length >= 42)
})

test('matches the verdicts used for building', (t) => {
  t.diagnostic(check(rows.filter((r) => !HELD_BACK.includes(r.id))))
})

test('matches the ten held-back verdicts', (t) => {
  t.diagnostic(check(rows.filter((r) => HELD_BACK.includes(r.id))))
})
