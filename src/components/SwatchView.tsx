import type { Slot, Texture, Finish } from '../types'
import { useOutfitStore } from '../store/outfitStore'
import { COLOR_REGISTRY, colorById } from '../data/colors'
import { ClothSwatch } from './ClothSwatch'

const SLOTS: Slot[] = ['outer', 'mid', 'base', 'trousers', 'shoes', 'accent']

const SLOT_LABELS: Record<Slot, string> = {
  outer: 'Outer',
  mid: 'Mid',
  base: 'Base',
  trousers: 'Trousers',
  shoes: 'Shoes',
  accent: 'Accent',
}

const TEXTURES: Texture[] = [
  'smooth',
  'oxford-weave',
  'twill',
  'flannel',
  'herringbone',
  'houndstooth',
  'cable-knit',
  'linen',
]
const FINISHES: Finish[] = ['matte', 'mid', 'sheen']

export function SwatchView() {
  const {
    pieces,
    compatibilityMap,
    activeSlot,
    activeTexture,
    activeFinish,
    setActiveSlot,
    setActiveTexture,
    setActiveFinish,
    addPiece,
    removePiece,
    clearOutfit,
  } = useOutfitStore()

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-stone-500 uppercase tracking-widest">
          Outfit Palette
        </h2>
        {pieces.length > 0 && (
          <button
            onClick={clearOutfit}
            className="text-xs text-stone-400 hover:text-red-500 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Section 1: Current outfit palette — large cloth swatches */}
      <div className="mb-6">
        <div className="grid grid-cols-3 gap-3">
          {SLOTS.map((slot) => {
            const piece = pieces.find((p) => p.slot === slot)
            const color = piece ? colorById(piece.colorId) : undefined
            return (
              <ClothSwatch
                key={slot}
                size="slot"
                colorHex={color?.hex ?? ''}
                label={SLOT_LABELS[slot]}
                empty={!piece}
                selected={activeSlot === slot}
                texture={piece?.texture}
                onClick={() => setActiveSlot(activeSlot === slot ? null : slot)}
              />
            )
          })}
        </div>
      </div>

      {/* Section 2: Active slot controls + colour picker */}
      {activeSlot && (
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-stone-700">
              {SLOT_LABELS[activeSlot]}
            </h3>
            {pieces.find((p) => p.slot === activeSlot) && (
              <button
                onClick={() => {
                  const p = pieces.find((p) => p.slot === activeSlot)
                  if (p) removePiece(p.id)
                }}
                className="text-xs text-stone-400 hover:text-red-500 transition-colors"
              >
                Remove
              </button>
            )}
          </div>

          {/* Texture + Finish controls */}
          <div className="flex gap-4 mb-4">
            <div className="flex-1">
              <label className="text-xs text-stone-400 uppercase tracking-wider block mb-1.5">
                Texture
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TEXTURES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTexture(t)}
                    className={`text-xs px-2 py-1 rounded border capitalize transition-colors ${
                      activeTexture === t
                        ? 'bg-stone-800 text-white border-stone-800'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {t.replace('-', '\u00a0')}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-stone-400 uppercase tracking-wider block mb-1.5">
                Finish
              </label>
              <div className="flex flex-col gap-1.5">
                {FINISHES.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActiveFinish(f)}
                    className={`text-xs px-2 py-1 rounded border capitalize transition-colors ${
                      activeFinish === f
                        ? 'bg-stone-800 text-white border-stone-800'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-4 mb-3 flex-wrap">
            {(
              [
                { signal: 'recommended', color: '#34d399', label: 'Works well' },
                { signal: 'neutral',     color: '#d6d3d1', label: 'Neutral' },
                { signal: 'caution',     color: '#fbbf24', label: 'Caution' },
                { signal: 'warning',     color: '#f87171', label: 'Warning' },
              ] as const
            ).map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span
                  className="inline-block w-3 h-3 rounded-full border border-white"
                  style={{ background: color, boxShadow: '0 0 0 1px rgba(0,0,0,0.15)' }}
                />
                <span className="text-xs text-stone-500">{label}</span>
              </div>
            ))}
          </div>

          {/* Colour picker grid */}
          <div className="grid grid-cols-5 gap-2">
            {COLOR_REGISTRY.map((color) => {
              const result = compatibilityMap[color.id]
              const signal = result?.signal ?? 'neutral'
              const reason = result?.reason ?? ''
              const currentPiece = pieces.find((p) => p.slot === activeSlot)
              const isSelected = currentPiece?.colorId === color.id
              const SIGNAL_LABEL: Record<string, string> = {
                recommended: 'Works well',
                neutral: 'Neutral',
                caution: 'Caution',
                warning: 'Warning',
              }
              const hoverText = reason
                ? `${color.name} — ${SIGNAL_LABEL[signal]}\n${reason}`
                : `${color.name} — ${SIGNAL_LABEL[signal]}`
              return (
                <button
                  key={color.id}
                  title={hoverText}
                  onClick={() => {
                    if (currentPiece) removePiece(currentPiece.id)
                    addPiece({
                      slot: activeSlot,
                      colorId: color.id,
                      material: '',
                      texture: activeTexture,
                      finish: activeFinish,
                    })
                  }}
                  className="focus:outline-none"
                >
                  <ClothSwatch
                    size="picker"
                    colorHex={color.hex}
                    label={color.name}
                    signal={signal}
                    selected={isSelected}
                    texture={activeTexture}
                  />
                </button>
              )
            })}
          </div>
        </div>
      )}

      {!activeSlot && pieces.length === 0 && (
        <p className="text-sm text-stone-400 text-center mt-4">
          Tap a swatch above to start picking colours
        </p>
      )}
    </div>
  )
}
