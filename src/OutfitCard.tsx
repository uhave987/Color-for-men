import type { Context, Outfit } from '../engine/judge.ts'
import { judge } from '../engine/judge.ts'
import type { Part, Suggestion } from '../engine/suggest.ts'
import { partLabel } from './labels.ts'

interface Props {
  suggestion: Suggestion
  /** Set when the user has swapped something. */
  changed?: Outfit
  context: Context
  ownPart: Part
  onSwap: (part: Part) => void
  onUndo: () => void
}

const PARTS: Part[] = ['jacket', 'top', 'tie', 'trousers', 'shoes']

/** The outfit as blocks of colour, in the proportions they're worn. */
function Blocks({ outfit }: { outfit: Outfit }) {
  const { jacket, top, tie, trousers, shoes } = outfit
  return (
    <div className="blocks" aria-hidden="true">
      <div className="blocks-upper" style={{ background: (jacket ?? top).hex }}>
        {jacket && (
          <div className="blocks-top" style={{ background: top.hex }}>
            {tie && <div className="blocks-tie" style={{ background: tie.hex }} />}
          </div>
        )}
      </div>
      <div className="blocks-trousers" style={{ background: trousers.hex }} />
      <div className="blocks-shoes">
        <span style={{ background: shoes.hex }} />
        <span style={{ background: shoes.hex }} />
      </div>
    </div>
  )
}

export function OutfitCard({ suggestion, changed, context, ownPart, onSwap, onUndo }: Props) {
  const outfit = changed ?? suggestion.outfit
  const { verdict, reasons } = changed ? judge(changed, context) : suggestion
  const isSuit = !!outfit.suit

  return (
    <li className="card">
      <Blocks outfit={outfit} />
      <div className="card-body">
        <ul className="parts">
          {PARTS.map((part) => {
            const color = outfit[part]
            if (!color || (isSuit && part === 'trousers')) return null
            const label = partLabel(part, isSuit)
            return (
              <li key={part}>
                <span className="part-label">{label}</span>
                {part === ownPart ? (
                  <span className="part-own">{color.name}</span>
                ) : (
                  <button type="button" onClick={() => onSwap(part)} aria-label={`Swap ${label}: ${color.name}`}>
                    {color.name}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
        <div className="judgement" aria-live="polite">
          <span className="verdict" data-verdict={verdict}>{verdict}</span>
          <p>{reasons[0]}.</p>
        </div>
        {changed && <button type="button" className="undo" onClick={onUndo}>Undo swaps</button>}
      </div>
    </li>
  )
}
