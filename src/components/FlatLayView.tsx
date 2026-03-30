import { useOutfitStore } from '../store/outfitStore'
import { colorById } from '../data/colors'
import { TexturePatterns } from './TexturePatterns'
import {
  JacketItem,
  ShirtItem,
  TrousersItem,
  ShoesItem,
  AccentItem,
} from './GarmentShapes'
import { BodyFigure } from './BodyFigure'
import type { Slot, Piece, Finish, Texture } from '../types'

const FALLBACK_TEXTURE: Texture = 'smooth'
const FALLBACK_FINISH: Finish = 'matte'

export function FlatLayView() {
  const { pieces, activeSlot, setActiveSlot } = useOutfitStore()

  const bySlot = (s: Slot): Piece | undefined => pieces.find((p) => p.slot === s)

  function itemProps(slot: Slot) {
    const piece = bySlot(slot)
    const color = piece ? colorById(piece.colorId) : undefined
    return {
      colorHex: color?.hex ?? '#ddd8d0',
      texture: piece?.texture ?? FALLBACK_TEXTURE,
      finish: piece?.finish ?? FALLBACK_FINISH,
      selected: activeSlot === slot,
      empty: !piece,
      onClick: () => setActiveSlot(activeSlot === slot ? null : slot),
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Column headers */}
      <div className="flex gap-6 mb-3">
        <h2 className="flex-1 text-sm font-semibold text-stone-500 uppercase tracking-widest">
          Items
        </h2>
        <h2 className="flex-1 text-sm font-semibold text-stone-500 uppercase tracking-widest">
          Worn
        </h2>
      </div>

      <div className="flex gap-6 flex-1 min-h-0">
        {/* Left column: flat lay SVG grid */}
        <div className="flex-1 flex items-start">
          <svg
            viewBox="0 0 310 420"
            className="w-full"
            style={{ maxHeight: '580px' }}
          >
            <defs>
              <TexturePatterns />
            </defs>

            {/* Background */}
            <rect width="310" height="420" fill="#eceae4" rx="14" />

            {/* Row 1: Jacket + Shirt */}
            <g transform="translate(8, 10)">
              <JacketItem {...itemProps('outer')} />
            </g>
            <g transform="translate(152, 10)">
              <ShirtItem {...itemProps('mid')} />
            </g>

            {/* Row 2: Trousers */}
            <g transform="translate(48, 178)">
              <TrousersItem {...itemProps('trousers')} />
            </g>

            {/* Row 3: Shoes + Accent */}
            <g transform="translate(6, 290)">
              <ShoesItem {...itemProps('shoes')} />
            </g>
            <g transform="translate(212, 302)">
              <AccentItem {...itemProps('accent')} />
            </g>

            {/* Slot labels */}
            <text x="72"  y="172" textAnchor="middle" fill="#9c9590" fontSize="9" fontFamily="system-ui,sans-serif" fontWeight="500" letterSpacing="0.08em">OUTER</text>
            <text x="210" y="152" textAnchor="middle" fill="#9c9590" fontSize="9" fontFamily="system-ui,sans-serif" fontWeight="500" letterSpacing="0.08em">MID</text>
            <text x="154" y="284" textAnchor="middle" fill="#9c9590" fontSize="9" fontFamily="system-ui,sans-serif" fontWeight="500" letterSpacing="0.08em">TROUSERS</text>
            <text x="100" y="378" textAnchor="middle" fill="#9c9590" fontSize="9" fontFamily="system-ui,sans-serif" fontWeight="500" letterSpacing="0.08em">SHOES</text>
            <text x="254" y="378" textAnchor="middle" fill="#9c9590" fontSize="9" fontFamily="system-ui,sans-serif" fontWeight="500" letterSpacing="0.08em">ACCENT</text>
          </svg>
        </div>

        {/* Right column: dressed body figure */}
        <div className="flex-1 rounded-2xl bg-stone-100 flex items-center justify-center p-4">
          <BodyFigure />
        </div>
      </div>
    </div>
  )
}
