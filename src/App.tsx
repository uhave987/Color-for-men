import { useMemo, useState } from 'react'
import { colorNamed, type Color, type Season } from '../engine/colors.ts'
import type { Context, Occasion, Outfit } from '../engine/judge.ts'
import { say } from '../engine/reasons.ts'
import { startingColors, suggest, type Part, type Slot } from '../engine/suggest.ts'
import { OCCASIONS, SLOTS } from './labels.ts'
import { OutfitCard } from './OutfitCard.tsx'
import { SwapSheet } from './SwapSheet.tsx'
import './App.css'

const SEASONS: { value: Season; label: string }[] = [
  { value: 'spring-summer', label: 'Spring and summer' },
  { value: 'autumn-winter', label: 'Autumn and winter' },
]

function currentSeason(): Season {
  const month = new Date().getMonth()
  return month >= 3 && month <= 8 ? 'spring-summer' : 'autumn-winter'
}

interface Choice<T extends string> {
  legend: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
}

function Choices<T extends string>({ legend, options, value, onChange }: Choice<T>) {
  return (
    <fieldset className="choices">
      <legend>{legend}</legend>
      <div>
        {options.map((o) => (
          <label key={o.value}>
            <input type="radio" name={legend} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function App() {
  const [slot, setSlot] = useState<Slot>('jacket')
  const [color, setColor] = useState<Color>(() => colorNamed('French Navy'))
  const [occasion, setOccasion] = useState<Occasion>('smart-casual')
  const [season, setSeason] = useState<Season>(currentSeason)
  const [showMore, setShowMore] = useState(false)
  /** Outfits the user has changed, by position in the list. */
  const [changes, setChanges] = useState<Record<number, Outfit>>({})
  const [swapping, setSwapping] = useState<{ index: number; part: Part } | null>(null)

  const context = useMemo<Context>(() => ({ occasion, season }), [occasion, season])
  const suggestions = useMemo(() => suggest({ slot, color }, context), [slot, color, context])
  const { common, more } = startingColors(slot, occasion)
  const colors = showMore || !common.includes(color) ? [...common, ...more] : common
  const ownPart: Part = slot === 'suit' ? 'jacket' : slot

  function pickSlot(next: Slot) {
    setChanges({})
    setSlot(next)
    setShowMore(false)
    // A suit means formal by default; a separate jacket or trousers can't be.
    let nextOccasion = occasion
    if (next === 'suit') nextOccasion = 'formal'
    else if (occasion === 'formal') nextOccasion = 'smart-casual'
    setOccasion(nextOccasion)
    const offered = startingColors(next, nextOccasion)
    if (!offered.common.includes(color)) setColor(offered.common[0])
  }

  function pickOccasion(next: Occasion) {
    setChanges({})
    setOccasion(next)
    if (next === 'formal' && (slot === 'jacket' || slot === 'trousers')) {
      setSlot('suit')
      const offered = startingColors('suit', next)
      if (![...offered.common, ...offered.more].includes(color)) setColor(offered.common[0])
    }
  }

  const piece = SLOTS.find((s) => s.value === slot)!.label.toLowerCase()
  const swapOutfit = swapping && (changes[swapping.index] ?? suggestions[swapping.index].outfit)

  return (
    <div className="app">
      <header className="intro">
        <p>Color for Men</p>
        <h1>What goes with my <span>{say(color)} {piece}</span>?</h1>
      </header>

      <form className="picker" onSubmit={(e) => e.preventDefault()}>
        <Choices legend="Piece" options={SLOTS} value={slot} onChange={pickSlot} />
        <fieldset className="colors">
          <legend>Colour</legend>
          <div>
            {colors.map((c) => (
              <label key={c.name} title={c.name}>
                <input
                  type="radio"
                  name="colour"
                  checked={c === color}
                  onChange={() => { setChanges({}); setColor(c) }}
                />
                <span className="swatch" style={{ background: c.hex }} />
                <span className="color-name">{c.name}</span>
              </label>
            ))}
            {colors.length === common.length && more.length > 0 && (
              <button type="button" className="more" onClick={() => setShowMore(true)}>More colours</button>
            )}
          </div>
        </fieldset>
        <Choices legend="Occasion" options={OCCASIONS} value={occasion} onChange={pickOccasion} />
        <Choices
          legend="Season"
          options={SEASONS}
          value={season}
          onChange={(next) => { setChanges({}); setSeason(next) }}
        />
      </form>

      <main>
        <h2>{suggestions.length > 0 ? `${suggestions.length} outfits` : 'No outfit to suggest'}</h2>
        {suggestions.length > 0 ? (
          <>
            <p className="hint">Tap an underlined piece to swap it.</p>
            <ol className="cards">
              {suggestions.map((suggestion, index) => (
                <OutfitCard
                  key={index}
                  suggestion={suggestion}
                  changed={changes[index]}
                  context={context}
                  ownPart={ownPart}
                  onSwap={(part) => setSwapping({ index, part })}
                  onUndo={() => setChanges(Object.fromEntries(Object.entries(changes).filter(([i]) => Number(i) !== index)))}
                />
              ))}
            </ol>
          </>
        ) : (
          <p className="empty">
            Nothing works well with {say(color)} {piece} for a {occasion} occasion. Try another colour
            {occasion !== 'casual' && ', or a more casual occasion'}.
          </p>
        )}
      </main>

      {swapping && swapOutfit && (
        <SwapSheet
          outfit={swapOutfit}
          part={swapping.part}
          context={context}
          onChoose={(outfit) => { setChanges({ ...changes, [swapping.index]: outfit }); setSwapping(null) }}
          onClose={() => setSwapping(null)}
        />
      )}
    </div>
  )
}
