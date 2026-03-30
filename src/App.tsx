import { useOutfitStore, type ActiveView } from './store/outfitStore'
import { SwatchView } from './components/SwatchView'
import { FlatLayView } from './components/FlatLayView'
import './index.css'

const VIEW_OPTIONS: { value: ActiveView; label: string }[] = [
  { value: 'swatch', label: 'Palette' },
  { value: 'split',  label: 'Split' },
  { value: 'flatlat', label: 'Flat lay' },
]

export default function App() {
  const { activeView, setActiveView } = useOutfitStore()

  return (
    <div className="min-h-svh bg-stone-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-stone-900 tracking-tight">Color for Men</h1>
          <p className="text-xs text-stone-400 mt-0.5">Build and explore outfit combinations</p>
        </div>

        {/* View toggle */}
        <div className="flex gap-1 bg-stone-100 p-1 rounded-lg">
          {VIEW_OPTIONS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActiveView(value)}
              className={`text-xs px-3 py-1.5 rounded-md font-medium transition-all ${
                activeView === value
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex overflow-hidden">
        {/* Split or palette-only */}
        {(activeView === 'split' || activeView === 'swatch') && (
          <div
            className={`overflow-y-auto p-6 ${
              activeView === 'split' ? 'w-1/2 border-r border-stone-200' : 'w-full max-w-2xl mx-auto'
            }`}
          >
            <SwatchView />
          </div>
        )}

        {/* Split or flatlat-only */}
        {(activeView === 'split' || activeView === 'flatlat') && (
          <div
            className={`overflow-y-auto p-6 bg-stone-50 ${
              activeView === 'split' ? 'w-1/2' : 'w-full max-w-lg mx-auto'
            }`}
          >
            <FlatLayView />
          </div>
        )}
      </main>
    </div>
  )
}
