/**
 * SVG garment shapes for a flat-lay grid.
 * Each component is a <g> element placed via transform="translate(...)" by the parent.
 */

import type { Texture, Finish } from '../types'
import { texturePatternId } from './TexturePatterns'

const EMPTY_HEX = '#ddd8d0'

interface GarmentProps {
  colorHex: string
  texture: Texture
  finish: Finish
  selected: boolean
  empty: boolean
  onClick: () => void
}

function finishOpacity(finish: Finish): number {
  if (finish === 'matte') return 0
  if (finish === 'mid') return 0.18
  return 0.42
}

// ---------------------------------------------------------------------------
// Jacket — zip-through jacket, fits in 128×155
// ---------------------------------------------------------------------------
export function JacketItem({ colorHex, texture, finish, selected, empty, onClick }: GarmentProps) {
  const fill = empty ? EMPTY_HEX : colorHex
  const pat = texturePatternId(texture)
  const sheenOp = finishOpacity(finish)

  return (
    <g
      onClick={onClick}
      style={{
        cursor: 'pointer',
        filter: selected
          ? 'drop-shadow(0 0 6px rgba(0,0,0,0.5))'
          : 'drop-shadow(0 2px 5px rgba(0,0,0,0.22))',
      }}
      opacity={empty ? 0.55 : 1}
    >
      {/* Left body panel */}
      <path
        d="M 12,38 C 10,28 14,16 24,11 L 56,5 Q 64,2 64,9 L 64,148 Q 64,153 59,154 L 18,154 Q 11,153 11,148 Z"
        fill={fill}
        stroke={selected ? '#1a1a1a' : 'rgba(0,0,0,0.18)'}
        strokeWidth={selected ? 2 : 1}
      />
      {pat && (
        <path
          d="M 12,38 C 10,28 14,16 24,11 L 56,5 Q 64,2 64,9 L 64,148 Q 64,153 59,154 L 18,154 Q 11,153 11,148 Z"
          fill={`url(#${pat})`}
        />
      )}
      {sheenOp > 0 && (
        <path
          d="M 12,38 C 10,28 14,16 24,11 L 56,5 Q 64,2 64,9 L 64,148 Q 64,153 59,154 L 18,154 Q 11,153 11,148 Z"
          fill="rgba(255,255,255,1)"
          opacity={sheenOp}
        />
      )}

      {/* Right body panel */}
      <path
        d="M 116,38 C 118,28 114,16 104,11 L 72,5 Q 64,2 64,9 L 64,148 Q 64,153 69,154 L 110,154 Q 117,153 117,148 Z"
        fill={fill}
        stroke={selected ? '#1a1a1a' : 'rgba(0,0,0,0.18)'}
        strokeWidth={selected ? 2 : 1}
      />
      {pat && (
        <path
          d="M 116,38 C 118,28 114,16 104,11 L 72,5 Q 64,2 64,9 L 64,148 Q 64,153 69,154 L 110,154 Q 117,153 117,148 Z"
          fill={`url(#${pat})`}
        />
      )}
      {sheenOp > 0 && (
        <path
          d="M 116,38 C 118,28 114,16 104,11 L 72,5 Q 64,2 64,9 L 64,148 Q 64,153 69,154 L 110,154 Q 117,153 117,148 Z"
          fill="rgba(255,255,255,1)"
          opacity={sheenOp}
        />
      )}

      {/* Stand collar left */}
      <path
        d="M 56,5 L 46,20 L 64,16 L 64,9 Z"
        fill={fill}
        stroke="rgba(0,0,0,0.25)"
        strokeWidth="0.8"
      />
      {/* Stand collar right */}
      <path
        d="M 72,5 L 82,20 L 64,16 L 64,9 Z"
        fill={fill}
        stroke="rgba(0,0,0,0.25)"
        strokeWidth="0.8"
      />

      {/* Zip line */}
      <line x1="64" y1="16" x2="64" y2="154" stroke="rgba(0,0,0,0.28)" strokeWidth="1.8" />
      {/* Zip pull */}
      <rect x="60" y="16" width="8" height="6" rx="1" fill="rgba(160,160,160,0.85)" />

      {/* Left pocket */}
      <rect
        x="16"
        y="102"
        width="26"
        height="19"
        rx="3"
        fill="none"
        stroke="rgba(0,0,0,0.14)"
        strokeWidth="1"
      />
      {/* Right pocket */}
      <rect
        x="86"
        y="102"
        width="26"
        height="19"
        rx="3"
        fill="none"
        stroke="rgba(0,0,0,0.14)"
        strokeWidth="1"
      />

      {/* Ribbed hem lines */}
      <line x1="12" y1="138" x2="116" y2="138" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
      <line x1="12" y1="142" x2="116" y2="142" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
      <line x1="12" y1="146" x2="116" y2="146" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />

      {empty && (
        <text
          x="64"
          y="85"
          textAnchor="middle"
          fill="#a09890"
          fontSize="11"
          fontFamily="system-ui,sans-serif"
        >
          OUTER
        </text>
      )}
    </g>
  )
}

// ---------------------------------------------------------------------------
// Shirt — crew neck top, fits in 114×130
// ---------------------------------------------------------------------------
export function ShirtItem({ colorHex, texture, finish, selected, empty, onClick }: GarmentProps) {
  const fill = empty ? EMPTY_HEX : colorHex
  const pat = texturePatternId(texture)
  const sheenOp = finishOpacity(finish)

  return (
    <g
      onClick={onClick}
      style={{
        cursor: 'pointer',
        filter: selected
          ? 'drop-shadow(0 0 6px rgba(0,0,0,0.5))'
          : 'drop-shadow(0 2px 5px rgba(0,0,0,0.22))',
      }}
      opacity={empty ? 0.55 : 1}
    >
      {/* Short left sleeve */}
      <path
        d="M 8,24 L 0,52 L 13,56 L 18,28 Z"
        fill={fill}
        stroke="rgba(0,0,0,0.15)"
        strokeWidth="1"
      />
      {pat && <path d="M 8,24 L 0,52 L 13,56 L 18,28 Z" fill={`url(#${pat})`} />}
      {sheenOp > 0 && (
        <path d="M 8,24 L 0,52 L 13,56 L 18,28 Z" fill="rgba(255,255,255,1)" opacity={sheenOp} />
      )}

      {/* Short right sleeve */}
      <path
        d="M 106,24 L 114,52 L 101,56 L 96,28 Z"
        fill={fill}
        stroke="rgba(0,0,0,0.15)"
        strokeWidth="1"
      />
      {pat && <path d="M 106,24 L 114,52 L 101,56 L 96,28 Z" fill={`url(#${pat})`} />}
      {sheenOp > 0 && (
        <path
          d="M 106,24 L 114,52 L 101,56 L 96,28 Z"
          fill="rgba(255,255,255,1)"
          opacity={sheenOp}
        />
      )}

      {/* Main body */}
      <path
        d="M 8,24 L 8,124 Q 8,129 14,130 L 100,130 Q 106,129 106,124 L 106,24 Q 80,12 57,12 Q 34,12 8,24 Z"
        fill={fill}
        stroke={selected ? '#1a1a1a' : 'rgba(0,0,0,0.15)'}
        strokeWidth={selected ? 2 : 1}
      />
      {pat && (
        <path
          d="M 8,24 L 8,124 Q 8,129 14,130 L 100,130 Q 106,129 106,124 L 106,24 Q 80,12 57,12 Q 34,12 8,24 Z"
          fill={`url(#${pat})`}
        />
      )}
      {sheenOp > 0 && (
        <path
          d="M 8,24 L 8,124 Q 8,129 14,130 L 100,130 Q 106,129 106,124 L 106,24 Q 80,12 57,12 Q 34,12 8,24 Z"
          fill="rgba(255,255,255,1)"
          opacity={sheenOp}
        />
      )}

      {/* Neck band */}
      <path d="M 34,12 Q 57,2 80,12 L 80,24 Q 57,16 34,24 Z" fill="rgba(0,0,0,0.1)" />
      {/* Crew neck arc */}
      <path
        d="M 34,12 Q 57,2 80,12"
        fill="none"
        stroke={selected ? '#1a1a1a' : 'rgba(0,0,0,0.3)'}
        strokeWidth="2.5"
      />

      {/* Fold crease at y=116 */}
      <line
        x1="8"
        y1="116"
        x2="106"
        y2="116"
        stroke="rgba(0,0,0,0.1)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />

      {empty && (
        <text
          x="57"
          y="80"
          textAnchor="middle"
          fill="#a09890"
          fontSize="11"
          fontFamily="system-ui,sans-serif"
        >
          MID
        </text>
      )}
    </g>
  )
}

// ---------------------------------------------------------------------------
// Trousers — folded pair, fits in 200×90
// ---------------------------------------------------------------------------
export function TrousersItem({ colorHex, texture, finish, selected, empty, onClick }: GarmentProps) {
  const fill = empty ? EMPTY_HEX : colorHex
  const pat = texturePatternId(texture)
  const sheenOp = finishOpacity(finish)
  const beltLoopXs = [26, 62, 96, 130, 166]

  return (
    <g
      onClick={onClick}
      style={{
        cursor: 'pointer',
        filter: selected
          ? 'drop-shadow(0 0 6px rgba(0,0,0,0.5))'
          : 'drop-shadow(0 2px 5px rgba(0,0,0,0.22))',
      }}
      opacity={empty ? 0.55 : 1}
    >
      {/* Waistband base */}
      <rect x="4" y="4" width="192" height="18" rx="4" fill={fill} />
      {/* Waistband darker tint */}
      <rect x="4" y="4" width="192" height="18" rx="4" fill="rgba(0,0,0,0.15)" />

      {/* Belt loops */}
      {beltLoopXs.map((x) => (
        <rect key={x} x={x} y="1" width="8" height="14" rx="1" fill="rgba(0,0,0,0.18)" />
      ))}

      {/* Main body */}
      <rect
        x="4"
        y="22"
        width="192"
        height="64"
        rx="2"
        fill={fill}
        stroke={selected ? '#1a1a1a' : 'rgba(0,0,0,0.15)'}
        strokeWidth={selected ? 2 : 1}
      />
      {pat && <rect x="4" y="22" width="192" height="64" rx="2" fill={`url(#${pat})`} />}
      {sheenOp > 0 && (
        <rect
          x="4"
          y="22"
          width="192"
          height="64"
          rx="2"
          fill="rgba(255,255,255,1)"
          opacity={sheenOp}
        />
      )}

      {/* Left front pocket arc */}
      <path
        d="M 16,22 Q 10,40 16,56 Q 26,58 40,54 Q 46,38 38,22"
        fill="none"
        stroke="rgba(0,0,0,0.12)"
        strokeWidth="1"
      />
      {/* Right pocket mirror */}
      <path
        d="M 184,22 Q 190,40 184,56 Q 174,58 160,54 Q 154,38 162,22"
        fill="none"
        stroke="rgba(0,0,0,0.12)"
        strokeWidth="1"
      />

      {/* Centre crease */}
      <line x1="100" y1="22" x2="100" y2="86" stroke="rgba(0,0,0,0.14)" strokeWidth="1.5" />

      {/* Fold line at y=76 */}
      <line
        x1="4"
        y1="76"
        x2="196"
        y2="76"
        stroke="rgba(0,0,0,0.1)"
        strokeWidth="1"
        strokeDasharray="5 3"
      />

      {empty && (
        <text
          x="100"
          y="52"
          textAnchor="middle"
          fill="#a09890"
          fontSize="11"
          fontFamily="system-ui,sans-serif"
        >
          TROUSERS
        </text>
      )}
    </g>
  )
}

// ---------------------------------------------------------------------------
// Shoes — pair of sneakers in side profile, fits in 188×72
// ---------------------------------------------------------------------------
export function ShoesItem({ colorHex, texture, finish, selected, empty, onClick }: GarmentProps) {
  const fill = empty ? EMPTY_HEX : colorHex
  const pat = texturePatternId(texture)
  const sheenOp = finishOpacity(finish)

  const upperPath =
    'M 12,49 Q 6,42 8,30 Q 12,18 24,13 L 58,8 Q 74,6 80,14 L 88,28 Q 90,38 88,49 Z'
  const solePath =
    'M 6,54 Q 4,60 6,66 L 84,66 Q 91,66 92,60 L 92,53 Q 88,49 80,49 L 12,49 Q 5,49 6,54 Z'

  return (
    <g
      onClick={onClick}
      style={{
        cursor: 'pointer',
        filter: selected
          ? 'drop-shadow(0 0 6px rgba(0,0,0,0.5))'
          : 'drop-shadow(0 2px 5px rgba(0,0,0,0.22))',
      }}
      opacity={empty ? 0.55 : 1}
    >
      {/* Left shoe */}
      <g>
        <path d={solePath} fill="rgba(40,40,40,0.7)" />
        <path
          d={upperPath}
          fill={fill}
          stroke={selected ? '#1a1a1a' : 'rgba(0,0,0,0.2)'}
          strokeWidth={selected ? 2 : 1}
        />
        {pat && <path d={upperPath} fill={`url(#${pat})`} />}
        {sheenOp > 0 && (
          <path d={upperPath} fill="rgba(255,255,255,1)" opacity={sheenOp} />
        )}
        {/* Toe cap hint */}
        <path
          d="M 12,49 Q 5,40 10,26"
          fill="none"
          stroke="rgba(0,0,0,0.18)"
          strokeWidth="1.5"
        />
        {/* Tongue */}
        <path
          d="M 48,8 Q 55,2 62,6 Q 65,9 64,13 Q 57,10 50,13 Z"
          fill={fill}
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="0.8"
        />
        {/* Laces */}
        <line x1="30" y1="36" x2="66" y2="32" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        <line x1="29" y1="40" x2="65" y2="36" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        <line x1="28" y1="44" x2="64" y2="40" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        {/* Stitch line along sole top */}
        <line
          x1="8"
          y1="51"
          x2="88"
          y2="51"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.8"
          strokeDasharray="3 2"
        />
      </g>

      {/* Right shoe (mirrored) */}
      <g transform="translate(98, 4) scale(-1,1) translate(-92, 0)">
        <path d={solePath} fill="rgba(40,40,40,0.7)" />
        <path
          d={upperPath}
          fill={fill}
          stroke={selected ? '#1a1a1a' : 'rgba(0,0,0,0.2)'}
          strokeWidth={selected ? 2 : 1}
        />
        {pat && <path d={upperPath} fill={`url(#${pat})`} />}
        {sheenOp > 0 && (
          <path d={upperPath} fill="rgba(255,255,255,1)" opacity={sheenOp} />
        )}
        <path
          d="M 12,49 Q 5,40 10,26"
          fill="none"
          stroke="rgba(0,0,0,0.18)"
          strokeWidth="1.5"
        />
        <path
          d="M 48,8 Q 55,2 62,6 Q 65,9 64,13 Q 57,10 50,13 Z"
          fill={fill}
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="0.8"
        />
        <line x1="30" y1="36" x2="66" y2="32" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        <line x1="29" y1="40" x2="65" y2="36" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        <line x1="28" y1="44" x2="64" y2="40" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        <line
          x1="8"
          y1="51"
          x2="88"
          y2="51"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="0.8"
          strokeDasharray="3 2"
        />
      </g>

      {empty && (
        <text
          x="94"
          y="40"
          textAnchor="middle"
          fill="#a09890"
          fontSize="11"
          fontFamily="system-ui,sans-serif"
        >
          SHOES
        </text>
      )}
    </g>
  )
}

// ---------------------------------------------------------------------------
// Accent — belt in a loose loop/coil with buckle, fits in 80×80
// ---------------------------------------------------------------------------
export function AccentItem({ colorHex, finish, selected, empty, onClick }: GarmentProps) {
  const fill = empty ? EMPTY_HEX : colorHex
  const sheenOp = finishOpacity(finish)

  return (
    <g
      onClick={onClick}
      style={{
        cursor: 'pointer',
        filter: selected
          ? 'drop-shadow(0 0 6px rgba(0,0,0,0.5))'
          : 'drop-shadow(0 2px 5px rgba(0,0,0,0.22))',
      }}
      opacity={empty ? 0.55 : 1}
    >
      {/* Belt loop shadow/border */}
      <ellipse
        cx="40"
        cy="44"
        rx="31"
        ry="19"
        fill="none"
        stroke="rgba(0,0,0,0.18)"
        strokeWidth="13"
        strokeLinecap="round"
        strokeDasharray="152 10"
      />
      {/* Belt loop */}
      <ellipse
        cx="40"
        cy="44"
        rx="30"
        ry="18"
        fill="none"
        stroke={fill}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="152 10"
      />
      {sheenOp > 0 && (
        <ellipse
          cx="40"
          cy="44"
          rx="30"
          ry="18"
          fill="none"
          stroke="rgba(255,255,255,1)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray="152 10"
          opacity={sheenOp}
        />
      )}

      {/* Buckle frame */}
      <rect
        x="52"
        y="34"
        width="18"
        height="20"
        rx="2"
        fill="none"
        stroke="rgba(160,160,160,0.95)"
        strokeWidth="3.5"
      />
      {/* Buckle prong */}
      <line x1="61" y1="34" x2="61" y2="54" stroke="rgba(120,120,120,0.95)" strokeWidth="2" />
      {/* Buckle centre bar */}
      <line x1="52" y1="44" x2="70" y2="44" stroke="rgba(160,160,160,0.95)" strokeWidth="2.5" />

      {empty && (
        <text
          x="40"
          y="76"
          textAnchor="middle"
          fill="#a09890"
          fontSize="11"
          fontFamily="system-ui,sans-serif"
        >
          ACCENT
        </text>
      )}
    </g>
  )
}
