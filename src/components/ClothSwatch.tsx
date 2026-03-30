import type { CompatibilitySignal, Texture } from '../types'
import { texturePatternId, TexturePatterns } from './TexturePatterns'

interface ClothSwatchProps {
  colorHex: string
  label: string
  signal?: CompatibilitySignal
  selected?: boolean
  empty?: boolean
  texture?: Texture
  size: 'slot' | 'picker'
  onClick?: () => void
}

const SIGNAL_BORDER: Record<CompatibilitySignal, string> = {
  recommended: '#34d399',
  neutral: '#d6d3d1',
  caution: '#fbbf24',
  warning: '#f87171',
}

export function ClothSwatch({
  colorHex,
  label,
  signal,
  selected = false,
  empty = false,
  texture,
  size,
  onClick,
}: ClothSwatchProps) {
  const pat = texture ? texturePatternId(texture) : null

  if (size === 'slot') {
    // viewBox 0 0 100 110
    const strokeColor = selected
      ? '#1a1a1a'
      : signal
        ? SIGNAL_BORDER[signal]
        : '#d6d3d1'
    const strokeWidth = selected ? 3 : signal === 'recommended' ? 2.5 : 1.5

    return (
      <button onClick={onClick} className="focus:outline-none hover:scale-105 transition-transform">
        <svg viewBox="0 0 100 110" width="100" height="110">
          <defs>
            <TexturePatterns />
          </defs>

          {/* Main fabric square */}
          <rect
            x="4"
            y="4"
            width="92"
            height="92"
            rx="4"
            fill={empty ? '#ddd8d0' : colorHex}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
          />

          {/* Texture overlay */}
          {!empty && pat && (
            <rect x="4" y="4" width="92" height="92" rx="4" fill={`url(#${pat})`} />
          )}

          {/* Highlight — subtle gradient suggesting fabric surface */}
          <rect x="4" y="4" width="92" height="46" rx="4" fill="rgba(255,255,255,0.09)" />

          {/* Folded corner (bottom-right) */}
          <path d="M 78,96 L 96,78 L 96,96 Z" fill="rgba(0,0,0,0.18)" />
          <line
            x1="78"
            y1="96"
            x2="96"
            y2="78"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="0.8"
          />

          {/* Label */}
          <text
            x="50"
            y="108"
            textAnchor="middle"
            fill={empty ? '#a09890' : '#5a5550'}
            fontSize="9"
            fontFamily="system-ui,sans-serif"
            fontWeight="500"
            letterSpacing="0.06em"
          >
            {label.toUpperCase()}
          </text>

          {/* Signal dot */}
          {!empty && signal && signal !== 'neutral' && (
            <circle
              cx="90"
              cy="14"
              r="5"
              fill={SIGNAL_BORDER[signal]}
              stroke="white"
              strokeWidth="1.5"
            />
          )}
        </svg>
      </button>
    )
  }

  // picker size — viewBox 0 0 80 88
  const strokeColor = selected
    ? '#1a1a1a'
    : signal
      ? SIGNAL_BORDER[signal]
      : '#d6d3d1'
  const strokeWidth = selected ? 3 : signal === 'recommended' ? 2.5 : 1.5

  return (
    <button onClick={onClick} className="focus:outline-none hover:scale-110 transition-transform">
      <svg viewBox="0 0 80 88" width="80" height="88">
        <defs>
          <TexturePatterns />
        </defs>

        {/* Main fabric square */}
        <rect
          x="3"
          y="3"
          width="74"
          height="74"
          rx="3"
          fill={empty ? '#ddd8d0' : colorHex}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
        />

        {/* Texture overlay */}
        {!empty && pat && (
          <rect x="3" y="3" width="74" height="74" rx="3" fill={`url(#${pat})`} />
        )}

        {/* Highlight */}
        <rect x="3" y="3" width="74" height="37" rx="3" fill="rgba(255,255,255,0.09)" />

        {/* Folded corner */}
        <path d="M 62,77 L 77,62 L 77,77 Z" fill="rgba(0,0,0,0.18)" />
        <line
          x1="62"
          y1="77"
          x2="77"
          y2="62"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="0.8"
        />

        {/* Label */}
        <text
          x="40"
          y="86"
          textAnchor="middle"
          fill={empty ? '#a09890' : '#5a5550'}
          fontSize="8"
          fontFamily="system-ui,sans-serif"
          fontWeight="500"
          letterSpacing="0.06em"
        >
          {label.toUpperCase()}
        </text>

        {/* Signal dot */}
        {!empty && signal && signal !== 'neutral' && (
          <circle
            cx="71"
            cy="11"
            r="4"
            fill={SIGNAL_BORDER[signal]}
            stroke="white"
            strokeWidth="1.5"
          />
        )}
      </svg>
    </button>
  )
}
