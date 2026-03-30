import chroma from 'chroma-js'
import type { Piece, NamedColor, CompatibilityMap, CompatibilitySignal, CompatibilityResult, Slot } from '../types'
import { colorById, COLOR_REGISTRY } from '../data/colors'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function deltaHue(a: number, b: number): number {
  const diff = Math.abs(a - b)
  return diff > 180 ? 360 - diff : diff
}

function oklchDistance(hexA: string, hexB: string): { dL: number; dC: number; dH: number } {
  const [lA, , hA] = chroma(hexA).oklch()
  const [lB, , hB] = chroma(hexB).oklch()
  return {
    dL: Math.abs(lA - lB),
    dC: 0,
    dH: deltaHue(hA ?? 0, hB ?? 0),
  }
}

const RANK: Record<CompatibilitySignal, number> = {
  recommended: 0,
  neutral: 1,
  caution: 2,
  warning: 3,
}

// ---------------------------------------------------------------------------
// Rule layers — each returns a signal + reason, or null to abstain
// ---------------------------------------------------------------------------

interface RuleResult {
  signal: CompatibilitySignal
  reason: string
}

/**
 * Layer 1 — Slot rules
 */
function slotRule(
  candidate: NamedColor,
  targetSlot: Slot,
  outfit: Piece[],
  outfitColors: NamedColor[],
): RuleResult | null {
  if (targetSlot === 'accent') return null

  const saturatedPieces = outfitColors.filter((c) => c.saturation === 'saturated')

  if (targetSlot === 'shoes' && candidate.saturation === 'saturated') {
    const allCasual = outfitColors.every((c) => c.formality === 'casual')
    return allCasual
      ? { signal: 'caution', reason: 'Bold shoe colour works in a casual outfit but draws a lot of attention' }
      : { signal: 'warning', reason: 'Saturated shoe colour clashes with the formality of the rest of the outfit' }
  }

  if (targetSlot === 'outer' && candidate.saturation === 'saturated') {
    const saturatedMid = outfit
      .filter((p) => p.slot === 'mid')
      .map((p) => colorById(p.colorId))
      .some((c) => c?.saturation === 'saturated')
    if (saturatedMid) {
      return { signal: 'warning', reason: 'Two bold colours on outer and mid layer compete for attention' }
    }
  }

  if (candidate.saturation === 'saturated' && saturatedPieces.length >= 1) {
    return { signal: 'caution', reason: 'Outfit already has one bold colour — a second risks looking busy' }
  }

  return null
}

/**
 * Layer 2 — Colour relationship rules (OKLCH-based)
 */
function colorRule(
  candidate: NamedColor,
  outfitColors: NamedColor[],
): RuleResult | null {
  if (outfitColors.length === 0) {
    return { signal: 'recommended', reason: 'No pieces selected yet — all colours are open' }
  }

  let worst: CompatibilitySignal = 'recommended'
  let worstReason = 'Harmonises with the current outfit'

  function consider(signal: CompatibilitySignal, reason: string) {
    if (RANK[signal] > RANK[worst]) {
      worst = signal
      worstReason = reason
    }
  }

  for (const existing of outfitColors) {
    const { dL, dH } = oklchDistance(candidate.hex, existing.hex)

    // Same hue family
    if (dH < 30) {
      if (dL < 0.1) {
        consider('caution', `Very close to ${existing.name} — tonal dressing works but risks looking accidental`)
      } else {
        consider('recommended', `Shares the same colour family as ${existing.name} — a tonal, cohesive combination`)
      }
      continue
    }

    // Complementary (opposite on the wheel)
    if (dH >= 150 && dH <= 210) {
      if (candidate.saturation === 'saturated' && existing.saturation === 'saturated') {
        consider('caution', `Opposite ${existing.name} on the colour wheel — high contrast works but both colours are bold`)
      } else {
        consider('neutral', `Complementary contrast with ${existing.name} — bold pairing, works when tones are muted`)
      }
      continue
    }

    // Warm/cool tension
    if (
      candidate.temperature !== 'neutral' &&
      existing.temperature !== 'neutral' &&
      candidate.temperature !== existing.temperature
    ) {
      if (candidate.saturation === 'muted' || existing.saturation === 'muted') {
        consider('neutral', `${candidate.temperature} tone alongside cool ${existing.name} — works when colours are muted`)
      } else {
        consider('caution', `Warm/cool tension with ${existing.name} — can work intentionally but risks looking mismatched`)
      }
      continue
    }

    // Neutral temperature
    if (candidate.temperature === 'neutral' || existing.temperature === 'neutral') {
      consider('recommended', `Neutral tone sits easily alongside ${existing.name}`)
      continue
    }

    // Same temperature
    if (candidate.temperature === existing.temperature) {
      consider('recommended', `Same ${candidate.temperature} tone as ${existing.name} — naturally harmonious`)
      continue
    }

    consider('neutral', `Works alongside ${existing.name} without strong synergy`)
  }

  return { signal: worst, reason: worstReason }
}

/**
 * Layer 3 — Material & finish rules
 */
function materialRule(
  candidatePiece: Pick<Piece, 'finish' | 'texture'>,
  outfit: Piece[],
): RuleResult | null {
  const sheenPieces = outfit.filter((p) => p.finish === 'sheen')

  if (candidatePiece.finish === 'sheen' && sheenPieces.length >= 2) {
    return { signal: 'warning', reason: 'Three sheen pieces is too much — the outfit will look overdressed' }
  }
  if (candidatePiece.finish === 'sheen' && sheenPieces.length >= 1) {
    return { signal: 'caution', reason: 'Two sheen pieces together can work for formal occasions but risks looking overdone' }
  }

  const busyTextures = new Set(['houndstooth', 'herringbone'])
  const hasBusy = outfit.some((p) => busyTextures.has(p.texture))
  if (busyTextures.has(candidatePiece.texture) && hasBusy) {
    return { signal: 'caution', reason: 'Two bold patterns together compete — one pattern at a time is a safer rule' }
  }

  return null
}

// ---------------------------------------------------------------------------
// Merge — take worst signal, keep that layer's reason
// ---------------------------------------------------------------------------

function merge(...results: (RuleResult | null)[]): CompatibilityResult {
  let worst: CompatibilitySignal = 'recommended'
  let reason = 'Works well with the current outfit'

  for (const r of results) {
    if (r !== null && RANK[r.signal] > RANK[worst]) {
      worst = r.signal
      reason = r.reason
    }
  }

  // If everything abstained or returned recommended, use the color rule reason if available
  const colorResult = results.find(r => r !== null && r.signal === worst)
  if (colorResult && worst === 'recommended') {
    reason = colorResult.reason
  }

  return { signal: worst, reason }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export function computeCompatibility(
  outfit: Piece[],
  targetSlot: Slot,
  targetTexture: Piece['texture'],
  targetFinish: Piece['finish'],
): CompatibilityMap {
  const outfitColors = outfit
    .map((p) => colorById(p.colorId))
    .filter((c): c is NamedColor => c !== undefined)

  const map: CompatibilityMap = {}

  for (const color of COLOR_REGISTRY) {
    const r1 = slotRule(color, targetSlot, outfit, outfitColors)
    const r2 = colorRule(color, outfitColors)
    const r3 = materialRule({ finish: targetFinish, texture: targetTexture }, outfit)

    map[color.id] = merge(r1, r2, r3)
  }

  return map
}
