import { useEffect, useMemo, useRef } from 'react'
import type { Context, Outfit, Verdict } from '../engine/judge.ts'
import { alternatives, type Part } from '../engine/suggest.ts'
import { partLabel } from './labels.ts'

interface Props {
  outfit: Outfit
  part: Part
  context: Context
  onChoose: (outfit: Outfit) => void
  onClose: () => void
}

const VERDICTS: Verdict[] = ['Works', 'Fine', 'Careful', 'Avoid']

export function SwapSheet({ outfit, part, context, onChoose, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const options = useMemo(() => alternatives(outfit, part, context), [outfit, part, context])
  const label = partLabel(part, !!outfit.suit)

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="sheet-title"
      onCancel={(e) => { e.preventDefault(); onClose() }}
      onClick={(e) => { if (e.target === dialog.current) onClose() }}
    >
      <div className="sheet-inner">
        <header>
          <h2 id="sheet-title">Swap {label.toLowerCase()}</h2>
          <button type="button" onClick={onClose}>Close</button>
        </header>
        <div className="sheet-list">
          {VERDICTS.map((verdict) => {
            const group = options.filter((o) => o.verdict === verdict)
            if (group.length === 0) return null
            return (
              <section key={verdict}>
                <h3><span className="verdict" data-verdict={verdict}>{verdict}</span></h3>
                <ul>
                  {group.map((option) => (
                    <li key={option.color.name}>
                      <button type="button" className="option" onClick={() => onChoose(option.outfit)}>
                        <span className="swatch" style={{ background: option.color.hex }} />
                        <span>
                          <strong>{option.color.name}</strong>
                          <small>{option.reasons[0]}</small>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      </div>
    </dialog>
  )
}
