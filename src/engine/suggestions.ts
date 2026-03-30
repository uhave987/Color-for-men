import type { Piece, Slot, CompatibilitySignal } from '../types'
import { COLOR_REGISTRY, colorById } from '../data/colors'
import { computeCompatibility } from './compatibility'

export const SLOTS: Slot[] = ['outer', 'mid', 'trousers', 'shoes', 'accent']

export interface PaletteSuggestion {
  label: string
  description: string
  slots: Partial<Record<Slot, string>> // colorId per slot
}

// Score colours for a slot given the current build state
function rankSlot(
  slot: Slot,
  currentPieces: Piece[],
): { colorId: string; signal: CompatibilitySignal }[] {
  const map = computeCompatibility(currentPieces, slot, 'smooth', 'matte')
  const RANK: Record<CompatibilitySignal, number> = {
    recommended: 3,
    neutral: 2,
    caution: 1,
    warning: 0,
  }
  return COLOR_REGISTRY
    .map(c => ({ colorId: c.id, signal: map[c.id]?.signal ?? 'neutral' }))
    .filter(r => r.signal !== 'warning')
    .sort((a, b) => RANK[b.signal] - RANK[a.signal])
}

// Pick top N colourIds for a slot at a given rank offset (0=best, 1=second best, etc.)
function pick(ranked: { colorId: string; signal: CompatibilitySignal }[], offset: number): string | null {
  const recommended = ranked.filter(r => r.signal === 'recommended')
  const neutral     = ranked.filter(r => r.signal === 'neutral')
  const pool = recommended.length > offset ? recommended : [...recommended, ...neutral]
  return pool[offset]?.colorId ?? pool[0]?.colorId ?? null
}

// Filter to same temperature family
function pickWarm(ranked: { colorId: string; signal: CompatibilitySignal }[], offset: number): string | null {
  const warm = ranked.filter(r => {
    const c = colorById(r.colorId)
    return c && (c.temperature === 'warm' || c.temperature === 'neutral')
  })
  return warm[offset]?.colorId ?? pick(ranked, offset)
}

function pickCool(ranked: { colorId: string; signal: CompatibilitySignal }[], offset: number): string | null {
  const cool = ranked.filter(r => {
    const c = colorById(r.colorId)
    return c && (c.temperature === 'cool' || c.temperature === 'neutral')
  })
  return cool[offset]?.colorId ?? pick(ranked, offset)
}

export function generateSuggestions(pieces: Piece[]): PaletteSuggestion[] {
  // Build a working outfit incrementally for each suggestion so each slot's
  // compatibility is computed against what has already been chosen in that suggestion
  function buildPalette(
    strategy: (slot: Slot, ranked: ReturnType<typeof rankSlot>, idx: number) => string | null,
    label: string,
    description: string,
  ): PaletteSuggestion {
    const slots: Partial<Record<Slot, string>> = {}
    // Seed with already-selected pieces
    const workingPieces: Piece[] = [...pieces]

    // Copy existing selections into slots
    for (const p of pieces) {
      slots[p.slot] = p.colorId
    }

    // Fill empty slots in order
    let idx = 0
    for (const slot of SLOTS) {
      if (slots[slot]) continue
      const ranked = rankSlot(slot, workingPieces)
      const colorId = strategy(slot, ranked, idx)
      if (colorId) {
        slots[slot] = colorId
        // Add as a virtual piece so subsequent slots see it
        workingPieces.push({ id: `virtual-${slot}`, slot, colorId, material: '', texture: 'smooth', finish: 'matte' })
      }
      idx++
    }

    return { label, description, slots }
  }

  const classic = buildPalette(
    (_slot, ranked) => pick(ranked, 0),
    'Classic',
    'Safest recommended combinations for each slot',
  )

  const warm = buildPalette(
    (_slot, ranked) => pickWarm(ranked, 0),
    'Warm',
    'Earth tones and warm neutrals throughout',
  )

  const cool = buildPalette(
    (_slot, ranked) => pickCool(ranked, 0),
    'Cool',
    'Cool-toned palette built around blue and grey',
  )

  const alternative = buildPalette(
    (_slot, ranked, idx) => pick(ranked, idx % 2 === 0 ? 1 : 0),
    'Alternative',
    'A second take using different recommended colours',
  )

  // Deduplicate: drop suggestions that are identical to classic
  const seen = new Set<string>()
  const results: PaletteSuggestion[] = []

  for (const s of [classic, warm, cool, alternative]) {
    const key = SLOTS.map(slot => s.slots[slot] ?? '').join('|')
    if (!seen.has(key)) {
      seen.add(key)
      results.push(s)
    }
  }

  return results.slice(0, 3)
}
