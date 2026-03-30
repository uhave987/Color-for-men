import { colorById } from '../data/colors'
import { useOutfitStore } from '../store/outfitStore'
import { texturePatternId, TexturePatterns } from './TexturePatterns'
import type { Finish } from '../types'

const SKIN  = '#d4a878'
const HAIR  = '#8b5e3c'
const EMPTY = 'rgba(200,196,190,0.3)'

function glow(finish: Finish): number {
  return finish === 'sheen' ? 0.2 : finish === 'mid' ? 0.1 : 0
}

/*
  ViewBox 200 × 440 — coordinate plan
  ─────────────────────────────────────────────────
  Head centre        (100, 28)   r=24
  Chin               y ≈ 50
  Neck               x 91–109,  y 50–70
  Neckline / shirt   y = 70
  Shoulder seam      y = 78     left x=44  right x=156
  Sleeve outer top   left x=30, right x=170
  Sleeve wrist       y = 200    left x=26–40, right x=160–174
  Cuff / hand        y 200–228
  Jacket body V top  left x=90, right x=110  at y=80
  Jacket body V bot  left x=84, right x=116  at y=220
  Jacket hem         y = 220
  Trouser waist      y = 220    x 64–136
  Crotch             y 220–242
  Trouser hem        y = 395
  Shoes              y 395–418
*/

export function BodyFigure() {
  const { pieces } = useOutfitStore()
  const bySlot = (s: string) => pieces.find(p => p.slot === s)

  const outer    = bySlot('outer')
  const mid      = bySlot('mid')
  const trousers = bySlot('trousers')
  const shoes    = bySlot('shoes')
  const accent   = bySlot('accent')

  const outerHex    = outer    ? (colorById(outer.colorId)?.hex    ?? EMPTY) : EMPTY
  const midHex      = mid      ? (colorById(mid.colorId)?.hex      ?? EMPTY) : EMPTY
  const trousersHex = trousers ? (colorById(trousers.colorId)?.hex ?? EMPTY) : EMPTY
  const shoesHex    = shoes    ? (colorById(shoes.colorId)?.hex    ?? EMPTY) : EMPTY
  const accentHex   = accent   ? (colorById(accent.colorId)?.hex   ?? EMPTY) : EMPTY

  const outerPat    = outer    ? texturePatternId(outer.texture)    : null
  const midPat      = mid      ? texturePatternId(mid.texture)      : null
  const trousersPat = trousers ? texturePatternId(trousers.texture) : null
  const shoesPat    = shoes    ? texturePatternId(shoes.texture)    : null

  const outerGlow    = outer    ? glow(outer.finish)    : 0
  const midGlow      = mid      ? glow(mid.finish)      : 0
  const trousersGlow = trousers ? glow(trousers.finish) : 0
  const shoesGlow    = shoes    ? glow(shoes.finish)    : 0

  function Fabric({ d, fill, pat, g, stroke = 'rgba(0,0,0,0.1)', sw = 1 }: {
    d: string; fill: string; pat: string | null; g: number
    stroke?: string; sw?: number
  }) {
    return (
      <>
        <path d={d} fill={fill} stroke={stroke} strokeWidth={sw} />
        {pat && <path d={d} fill={`url(#${pat})`} />}
        {g > 0 && <path d={d} fill="rgba(255,255,255,1)" opacity={g} />}
      </>
    )
  }

  const tFill = trousers ? trousersHex : EMPTY

  return (
    <svg viewBox="0 0 200 440" className="w-full" style={{ maxHeight: '560px' }}>
      <defs><TexturePatterns /></defs>

      {/* ── 1. TROUSERS ──────────────────────────────────────────────────── */}
      {/* crotch */}
      <Fabric d="M 64,220 L 136,220 L 130,244 L 104,262 L 96,262 L 70,244 Z"
        fill={tFill} pat={trousersPat} g={trousersGlow} />
      {/* left leg */}
      <Fabric d="M 70,244 L 56,395 L 90,396 L 100,264 Z"
        fill={tFill} pat={trousersPat} g={trousersGlow} />
      {/* right leg */}
      <Fabric d="M 130,244 L 144,395 L 110,396 L 100,264 Z"
        fill={tFill} pat={trousersPat} g={trousersGlow} />
      {/* waistband */}
      <path d="M 64,220 L 136,220 L 132,232 L 68,232 Z"
        fill={tFill} style={{ filter: 'brightness(0.78)' }} />
      {trousers && (
        <>
          <line x1="76" y1="232" x2="64" y2="394" stroke="rgba(0,0,0,0.07)" strokeWidth="1" />
          <line x1="124" y1="232" x2="136" y2="394" stroke="rgba(0,0,0,0.07)" strokeWidth="1" />
        </>
      )}

      {/* ── 2. SHOES — formal derby ───────────────────────────────────────── */}
      {(() => {
        const sFill = shoes ? shoesHex : EMPTY
        // Left shoe — right edge at x=92, clear of centre
        const lUpper = "M 50,396 C 44,396 40,400 40,406 C 40,410 44,413 52,414 L 88,414 C 94,414 96,411 96,407 L 96,396 Z"
        const lToe   = "M 40,406 C 40,402 44,398 52,397 L 60,396"
        const lSole  = "M 40,413 C 40,417 46,419 54,419 L 90,419 C 96,419 97,416 97,413"
        // Right shoe — left edge at x=104, clear of centre
        const rUpper = "M 150,396 C 156,396 160,400 160,406 C 160,410 156,413 148,414 L 112,414 C 106,414 104,411 104,407 L 104,396 Z"
        const rToe   = "M 160,406 C 160,402 156,398 148,397 L 140,396"
        const rSole  = "M 160,413 C 160,417 154,419 146,419 L 110,419 C 104,419 103,416 103,413"
        return (
          <>
            {/* left upper */}
            <path d={lUpper} fill={sFill} stroke="rgba(0,0,0,0.22)" strokeWidth="1" />
            {shoesPat && <path d={lUpper} fill={`url(#${shoesPat})`} />}
            {shoesGlow > 0 && <path d={lUpper} fill="rgba(255,255,255,1)" opacity={shoesGlow} />}
            {/* left toe cap seam */}
            <path d={lToe} fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
            {/* left thin leather sole */}
            <path d={lSole} fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="2.5" strokeLinecap="round" />

            {/* right upper */}
            <path d={rUpper} fill={sFill} stroke="rgba(0,0,0,0.22)" strokeWidth="1" />
            {shoesPat && <path d={rUpper} fill={`url(#${shoesPat})`} />}
            {shoesGlow > 0 && <path d={rUpper} fill="rgba(255,255,255,1)" opacity={shoesGlow} />}
            {/* right toe cap seam */}
            <path d={rToe} fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
            {/* right thin leather sole */}
            <path d={rSole} fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )
      })()}

      {/* ── 3. SHIRT CUFFS (peek below jacket sleeves at y≈200) ──────────── */}
      {mid && (
        <>
          <path d="M 27,200 L 27,212 L 39,211 L 39,199 Z"
            fill={midHex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" />
          <path d="M 173,200 L 173,212 L 161,211 L 161,199 Z"
            fill={midHex} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" />
        </>
      )}

      {/* ── 4. HANDS ─────────────────────────────────────────────────────── */}
      <path d="M 26,210 Q 22,216 24,224 Q 26,230 33,229 Q 40,228 40,220 L 40,210 Z"
        fill={SKIN} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" />
      <path d="M 174,210 Q 178,216 176,224 Q 174,230 167,229 Q 160,228 160,220 L 160,210 Z"
        fill={SKIN} stroke="rgba(0,0,0,0.12)" strokeWidth="0.8" />

      {/* ── 5. SHIRT TORSO (mid layer behind jacket) ─────────────────────── */}
      <Fabric d="M 60,70 L 140,70 L 140,222 L 60,222 Z"
        fill={mid ? midHex : EMPTY} pat={midPat} g={midGlow}
        stroke="rgba(0,0,0,0.06)" />

      {/* ── 6. SHIRT COLLAR (drawn before jacket — lapels cover outer edges) */}
      {/*
        A standard shirt collar has:
        - A stand/band: narrow strip at the base of the neck
        - Two leaves that fold outward and downward from the band top
        Each leaf is a flat quadrilateral. The leaves meet at center-front
        at the top of the V and point outward toward the shoulders.
        Z-order: behind jacket panels so lapels cover the outer portions,
        leaving only the inner V visible — exactly like a real shirt collar.
      */}
      {mid && (
        <g>
          {/* Left collar leaf — folds out to the left, tip at ≈(74,92) */}
          <path
            d="M 91,70 L 100,74 L 90,94 L 74,88 L 78,76 Z"
            fill={midHex}
            stroke="rgba(0,0,0,0.15)" strokeWidth="0.7"
          />
          {/* Right collar leaf — mirror */}
          <path
            d="M 109,70 L 100,74 L 110,94 L 126,88 L 122,76 Z"
            fill={midHex}
            stroke="rgba(0,0,0,0.15)" strokeWidth="0.7"
          />
          {/* Collar band — sits at neck base, slightly darker; drawn last to cover leaf tops */}
          <path
            d="M 89,68 Q 100,64 111,68 L 111,76 Q 100,72 89,76 Z"
            fill={midHex}
            stroke="rgba(0,0,0,0.2)" strokeWidth="0.8"
            style={{ filter: 'brightness(0.85)' }}
          />
          {midPat && (
            <>
              <path d="M 91,70 L 100,74 L 90,94 L 74,88 L 78,76 Z" fill={`url(#${midPat})`} />
              <path d="M 109,70 L 100,74 L 110,94 L 126,88 L 122,76 Z" fill={`url(#${midPat})`} />
              <path d="M 89,68 Q 100,64 111,68 L 111,76 Q 100,72 89,76 Z" fill={`url(#${midPat})`} />
            </>
          )}
        </g>
      )}

      {/* ── 7. JACKET ────────────────────────────────────────────────────── */}
      {/*
        Shoulder seam: left=(44,78), right=(156,78)
        Sleeve inner-top and body-panel outer-top share this exact point.
        Sleeve outer reaches x=30 (left) / x=170 (right) at shoulder.
        Wrist at y=200.
      */}

      {/* Left sleeve
          inner edge: (44,78) → curves → (40,200)
          outer edge: (30,82) → curves → (26,202)
          Closed path shares (44,78) with body panel below */}
      <Fabric
        d="M 44,78 C 40,90 36,165 40,200 L 26,202 C 22,167 26,90 30,82 Z"
        fill={outer ? outerHex : EMPTY} pat={outerPat} g={outerGlow} />

      {/* Right sleeve */}
      <Fabric
        d="M 156,78 C 160,90 164,165 160,200 L 174,202 C 178,167 174,90 170,82 Z"
        fill={outer ? outerHex : EMPTY} pat={outerPat} g={outerGlow} />

      {/* Left jacket body panel
          Outer top at (44,78) — exact same as sleeve inner top.
          Curves across shoulder → meets shirt at x=60,y=70.
          Inner V edge: (90,80) → (84,220).
          Outer/bottom: → (44,220). */}
      <Fabric
        d="M 44,78 C 48,72 56,70 60,70 L 90,80 L 84,220 L 44,220 Z"
        fill={outer ? outerHex : EMPTY} pat={outerPat} g={outerGlow}
        stroke="rgba(0,0,0,0.1)" />

      {/* Right jacket body panel */}
      <Fabric
        d="M 156,78 C 152,72 144,70 140,70 L 110,80 L 116,220 L 156,220 Z"
        fill={outer ? outerHex : EMPTY} pat={outerPat} g={outerGlow}
        stroke="rgba(0,0,0,0.1)" />

      {/* Jacket hem bar */}
      {outer && (
        <>
          <path d="M 44,216 L 84,216 L 84,222 L 44,222 Z" fill="rgba(0,0,0,0.1)" />
          <path d="M 116,216 L 156,216 L 156,222 L 116,222 Z" fill="rgba(0,0,0,0.1)" />
        </>
      )}

      {/* Left lapel — the folded-back front of the jacket.
          Runs from top of inner V (90,80) → collar gorge (66,96) →
          notch (62,130) → lower edge of lapel (76,148) → meets body (84,156) */}
      {outer && (
        <path
          d="M 90,80 L 66,96 L 62,130 L 76,148 L 84,156 L 90,156 Z"
          fill={outerHex}
          stroke="rgba(0,0,0,0.15)" strokeWidth="0.8"
          style={{ filter: 'brightness(0.82)' }}
        />
      )}
      {/* Right lapel */}
      {outer && (
        <path
          d="M 110,80 L 134,96 L 138,130 L 124,148 L 116,156 L 110,156 Z"
          fill={outerHex}
          stroke="rgba(0,0,0,0.15)" strokeWidth="0.8"
          style={{ filter: 'brightness(0.82)' }}
        />
      )}
      {/* Lapel texture overlays */}
      {outer && outerPat && (
        <>
          <path d="M 90,80 L 66,96 L 62,130 L 76,148 L 84,156 L 90,156 Z" fill={`url(#${outerPat})`} />
          <path d="M 110,80 L 134,96 L 138,130 L 124,148 L 116,156 L 110,156 Z" fill={`url(#${outerPat})`} />
        </>
      )}


      {/* Breast pocket welt */}
      {outer && (
        <line x1="138" y1="116" x2="152" y2="114"
          stroke="rgba(0,0,0,0.2)" strokeWidth="2" strokeLinecap="round" />
      )}

      {/* Sleeve button vents */}
      {outer && (
        <>
          <line x1="28" y1="190" x2="40" y2="188" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
          <line x1="28" y1="196" x2="40" y2="194" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
          <line x1="172" y1="190" x2="160" y2="188" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
          <line x1="172" y1="196" x2="160" y2="194" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
        </>
      )}

      {/* ── 8. BELT ──────────────────────────────────────────────────────── */}
      {accent && (
        <g>
          <rect x="66" y="215" width="68" height="8" rx="2" fill={accentHex} />
          <rect x="94" y="213" width="12" height="12" rx="2"
            fill="none" stroke="rgba(155,155,155,0.95)" strokeWidth="2.5" />
          <line x1="100" y1="213" x2="100" y2="225" stroke="rgba(130,130,130,0.9)" strokeWidth="1.5" />
        </g>
      )}

      {/* ── 9. NECK — drawn after jacket so skin covers collar band top ───── */}
      {/* Trapezoid: wide at bottom (y=70), narrower as it meets the head circle */}
      <path d="M 91,50 L 109,50 L 111,70 L 89,70 Z" fill={SKIN} />

      {/* ── 10. HEAD ─────────────────────────────────────────────────────── */}
      {/* Drawn after neck so circle covers the top of the neck trapezoid cleanly */}
      <circle cx="100" cy="28" r="24" fill={SKIN} />
      {/* Hair */}
      <path d="M 76,18 Q 100,4 124,18 Q 120,2 100,1 Q 80,2 76,18 Z" fill={HAIR} />
      {/* Ears */}
      <ellipse cx="76"  cy="30" rx="4" ry="6" fill={SKIN} stroke="rgba(0,0,0,0.07)" strokeWidth="0.5" />
      <ellipse cx="124" cy="30" rx="4" ry="6" fill={SKIN} stroke="rgba(0,0,0,0.07)" strokeWidth="0.5" />

      {/* ── 11. FACE ─────────────────────────────────────────────────────── */}
      <path d="M 87,24 Q 91,21 95,23" fill="none" stroke="rgba(100,65,35,0.4)" strokeWidth="1.2" />
      <path d="M 113,24 Q 109,21 105,23" fill="none" stroke="rgba(100,65,35,0.4)" strokeWidth="1.2" />
      <ellipse cx="92"  cy="29" rx="3.5" ry="3" fill="rgba(55,35,15,0.75)" />
      <ellipse cx="108" cy="29" rx="3.5" ry="3" fill="rgba(55,35,15,0.75)" />
      <circle cx="93.5"  cy="28" r="1.2" fill="rgba(255,255,255,0.6)" />
      <circle cx="109.5" cy="28" r="1.2" fill="rgba(255,255,255,0.6)" />
      <path d="M 98,34 Q 96,38 97,40 Q 100,42 103,40 Q 104,38 102,34"
        fill="none" stroke="rgba(150,95,55,0.28)" strokeWidth="1.2" />
      <path d="M 93,44 Q 100,48 107,44"
        fill="none" stroke="rgba(130,75,50,0.5)" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="87"  cy="37" rx="5" ry="3.5" fill="rgba(210,140,100,0.14)" />
      <ellipse cx="113" cy="37" rx="5" ry="3.5" fill="rgba(210,140,100,0.14)" />
    </svg>
  )
}
