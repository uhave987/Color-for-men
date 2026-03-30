import type { CompatibilitySignal } from '../types'

const CONFIG: Record<CompatibilitySignal, { label: string; classes: string }> = {
  recommended: { label: 'Works well', classes: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  neutral:     { label: 'Neutral',    classes: 'bg-stone-100 text-stone-600 border-stone-300' },
  caution:     { label: 'Caution',    classes: 'bg-amber-100 text-amber-800 border-amber-300' },
  warning:     { label: 'Warning',    classes: 'bg-red-100 text-red-700 border-red-300' },
}

export function SignalBadge({ signal }: { signal: CompatibilitySignal }) {
  const { label, classes } = CONFIG[signal]
  return (
    <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${classes}`}>
      {label}
    </span>
  )
}

export function signalRingClass(signal: CompatibilitySignal): string {
  switch (signal) {
    case 'recommended': return 'ring-2 ring-emerald-400'
    case 'neutral':     return 'ring-1 ring-stone-300'
    case 'caution':     return 'ring-2 ring-amber-400'
    case 'warning':     return 'ring-2 ring-red-400'
  }
}
