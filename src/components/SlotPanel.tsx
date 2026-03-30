import { COLOR_REGISTRY } from '../data/colors'
import { useOutfitStore } from '../store/outfitStore'
import { signalRingClass } from './SignalBadge'
import type { Slot, Texture, Finish, CompatibilitySignal } from '../types'

const SLOT_LABELS: Record<Slot, string> = {
  outer:    'Outer',
  mid:      'Mid layer',
  base:     'Base',
  trousers: 'Trousers',
  shoes:    'Shoes',
  accent:   'Accent',
}

const TEXTURES: Texture[] = [
  'smooth', 'oxford-weave', 'twill', 'flannel',
  'herringbone', 'houndstooth', 'cable-knit', 'linen',
]

const FINISHES: Finish[] = ['matte', 'mid', 'sheen']

interface Props {
  slot: Slot
}

export function SlotPanel({ slot }: Props) {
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
  } = useOutfitStore()

  const slotPiece = pieces.find((p) => p.slot === slot)
  const isActive = activeSlot === slot

  function openSlot() {
    setActiveSlot(slot)
  }

  function closeSlot() {
    setActiveSlot(null)
  }

  function selectColor(colorId: string) {
    if (slotPiece) removePiece(slotPiece.id)
    addPiece({ slot, colorId, material: '', texture: activeTexture, finish: activeFinish })
    closeSlot()
  }

  function removeSlot() {
    if (slotPiece) removePiece(slotPiece.id)
  }

  const filledColor = slotPiece
    ? COLOR_REGISTRY.find((c) => c.id === slotPiece.colorId)
    : null

  return (
    <div className="border border-stone-200 rounded-xl bg-white overflow-hidden">
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-stone-50 transition-colors"
        onClick={isActive ? closeSlot : openSlot}
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-stone-700">{SLOT_LABELS[slot]}</span>
          {filledColor && (
            <div className="flex items-center gap-2">
              <div
                className="w-5 h-5 rounded-full border border-stone-200"
                style={{ background: filledColor.hex }}
              />
              <span className="text-xs text-stone-500">{filledColor.name}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          {filledColor && (
            <button
              className="text-xs text-stone-400 hover:text-red-500 transition-colors"
              onClick={(e) => { e.stopPropagation(); removeSlot() }}
            >
              Remove
            </button>
          )}
          <span className="text-stone-400 text-sm">{isActive ? '▲' : '▼'}</span>
        </div>
      </div>

      {/* Expanded picker */}
      {isActive && (
        <div className="border-t border-stone-100 px-4 py-4 space-y-4">
          {/* Material options */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-xs text-stone-500 font-medium uppercase tracking-wide block mb-1.5">
                Texture
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TEXTURES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTexture(t)}
                    className={`text-xs px-2 py-1 rounded border transition-colors ${
                      activeTexture === t
                        ? 'bg-stone-800 text-white border-stone-800'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    {t.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-stone-500 font-medium uppercase tracking-wide block mb-1.5">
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

          {/* Color swatches */}
          <div>
            <label className="text-xs text-stone-500 font-medium uppercase tracking-wide block mb-2">
              Color
            </label>
            <div className="flex flex-wrap gap-2">
              {COLOR_REGISTRY.map((color) => {
                const result = compatibilityMap[color.id]
                const signal: CompatibilitySignal = result?.signal ?? 'neutral'
                const reason = result?.reason ?? ''
                const SIGNAL_LABEL: Record<string, string> = {
                  recommended: 'Works well', neutral: 'Neutral',
                  caution: 'Caution', warning: 'Warning',
                }
                const hoverText = reason
                  ? `${color.name} — ${SIGNAL_LABEL[signal]}\n${reason}`
                  : `${color.name} — ${SIGNAL_LABEL[signal]}`
                const isSelected = slotPiece?.colorId === color.id
                return (
                  <button
                    key={color.id}
                    title={hoverText}
                    onClick={() => selectColor(color.id)}
                    className={`group relative w-9 h-9 rounded-lg transition-transform hover:scale-110 active:scale-95 ${
                      isSelected ? 'ring-2 ring-stone-900 ring-offset-1' : signalRingClass(signal)
                    }`}
                    style={{ background: color.hex }}
                  >
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 text-[10px] bg-stone-900 text-white rounded whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10">
                      {color.name}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
