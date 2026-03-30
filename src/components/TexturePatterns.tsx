/**
 * SVG <defs> block — reusable texture patterns.
 * Include once at the top of the flat lay SVG.
 */
export function TexturePatterns() {
  return (
    <defs>
      {/* Smooth — no pattern overlay */}

      {/* Oxford weave — fine grid */}
      <pattern id="tex-oxford-weave" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="none" />
        <line x1="0" y1="2" x2="4" y2="2" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        <line x1="2" y1="0" x2="2" y2="4" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
      </pattern>

      {/* Twill — diagonal lines */}
      <pattern id="tex-twill" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
        <line x1="0" y1="6" x2="6" y2="0" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
        <line x1="-3" y1="6" x2="3" y2="0" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
        <line x1="3" y1="6" x2="9" y2="0" stroke="rgba(0,0,0,0.1)" strokeWidth="1.2" />
      </pattern>

      {/* Flannel — soft cross hatch */}
      <pattern id="tex-flannel" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
        <line x1="0" y1="4" x2="8" y2="4" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <line x1="4" y1="0" x2="4" y2="8" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <line x1="0" y1="0" x2="8" y2="8" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
        <line x1="8" y1="0" x2="0" y2="8" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
      </pattern>

      {/* Herringbone */}
      <pattern id="tex-herringbone" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
        <line x1="0" y1="5" x2="5" y2="0" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />
        <line x1="5" y1="10" x2="10" y2="5" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />
        <line x1="0" y1="10" x2="10" y2="0" stroke="rgba(0,0,0,0.05)" strokeWidth="0.8" />
      </pattern>

      {/* Houndstooth */}
      <pattern id="tex-houndstooth" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
        <polygon points="0,0 6,0 6,3 3,6 0,6" fill="rgba(0,0,0,0.12)" />
        <polygon points="6,6 12,6 12,9 9,12 6,12" fill="rgba(0,0,0,0.12)" />
        <polygon points="6,0 12,0 12,6 9,3" fill="rgba(255,255,255,0.1)" />
      </pattern>

      {/* Cable knit — raised vertical ribs */}
      <pattern id="tex-cable-knit" x="0" y="0" width="6" height="8" patternUnits="userSpaceOnUse">
        <line x1="2" y1="0" x2="2" y2="8" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <line x1="4" y1="0" x2="4" y2="8" stroke="rgba(0,0,0,0.12)" strokeWidth="1" />
        <line x1="0" y1="4" x2="6" y2="4" stroke="rgba(0,0,0,0.05)" strokeWidth="0.8" />
      </pattern>

      {/* Linen — loose weave */}
      <pattern id="tex-linen" x="0" y="0" width="5" height="5" patternUnits="userSpaceOnUse">
        <line x1="0" y1="2.5" x2="5" y2="2.5" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        <line x1="2.5" y1="0" x2="2.5" y2="5" stroke="rgba(0,0,0,0.08)" strokeWidth="1" />
        <circle cx="2.5" cy="2.5" r="0.6" fill="rgba(0,0,0,0.06)" />
      </pattern>
    </defs>
  )
}

export function texturePatternId(texture: string): string | null {
  if (texture === 'smooth') return null
  return `tex-${texture}`
}
