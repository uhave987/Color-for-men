# Color for Men — Requirements Document

_Last updated: 2026-03-30_

---

## 1. Purpose

A color palette visualiser for menswear, focused on outfit building and exploration. The tool guides users from a single anchor piece toward a coherent outfit, developing intuition for color combinations along the way. Shopping guidance and color theory education are natural extensions of the core use case, not separate modes.

---

## 2. Core Use Case

> "I want to wear this specific piece. What works with it?"

The user starts with one garment and builds outward. Each selection constrains and shapes the remaining options. The tool is a guided exploration surface, not a lookup table.

---

## 3. Outfit Model

### 3.1 Garment Slots

Outfits are structured around six slot categories:

| Slot | Examples |
|---|---|
| **Outer** | Jacket, coat, blazer, overshirt |
| **Mid** | Shirt, knitwear, waistcoat |
| **Base** | T-shirt (often hidden) |
| **Trousers** | Chinos, trousers, jeans, shorts |
| **Shoes** | Derby, loafer, boot, trainer |
| **Accent** | Tie, pocket square, belt, watch |

Slot identity matters — the same color behaves differently depending on where it sits in the outfit hierarchy.

### 3.2 Piece Model

Each piece in an outfit carries:

| Property | Description |
|---|---|
| `slot` | One of the six categories above |
| `color` | Reference to a named color in the registry |
| `material` | e.g. wool, cotton, linen, leather, denim |
| `texture` | e.g. smooth, flannel, herringbone, houndstooth, cable knit, twill, Oxford weave |
| `finish` | `matte` / `mid` / `sheen` — three-point scale |

---

## 4. Color Registry

Colors are named menswear colors, not arbitrary hex values. Each entry holds:

| Property | Description |
|---|---|
| `id` | Unique identifier |
| `name` | e.g. "French Navy", "Camel", "Charcoal" |
| `hex` | Display value |
| `oklch` | Perceptually uniform values for engine calculations |
| `temperature` | `warm` / `cool` / `neutral` |
| `saturation` | `muted` / `mid` / `saturated` |
| `formality` | `casual` / `smart-casual` / `formal` |
| `season` | `all` / `spring-summer` / `autumn-winter` |

Color computation uses **OKLCH** color space (via chroma.js) rather than HSL, as OKLCH is perceptually uniform — differences in values correspond to what the eye actually perceives.

---

## 5. Interaction Model

### 5.1 Flow

1. User selects an **anchor piece** — a specific garment they want to build around
2. The tool displays compatibility signals across available colors for remaining slots
3. User selects a second piece — compatibility map recomputes immediately
4. User continues adding pieces; options open and close with each selection
5. User can deselect any piece at any time — the possibility space re-opens accordingly

### 5.2 Compatibility Signals

Four signal levels, shown on every candidate color when a slot is being filled:

| Signal | Meaning |
|---|---|
| **Recommended** | Actively works well with current selections |
| **Neutral** | No clash, but no particular synergy |
| **Caution** | Possible, but requires care |
| **Warning** | Likely to break the combination |

**Warnings are advisory, not blocks.** Users can select any color regardless of signal. The tool educates without restricting.

### 5.3 Compatibility Engine

A pure function — no side effects, fully testable, designed to be extended:

```
computeCompatibility(outfit: Piece[]) → CompatibilityMap
```

Signals are computed from three rule layers evaluated in order:

| Layer | Examples |
|---|---|
| **Slot rules** | Two saturated pieces in outer + mid = caution |
| **Color relationship** | Warm/cool tension, analogous harmony, complementary contrast |
| **Material/finish rules** | Two sheen pieces in same outfit = caution; heavy texture desaturates perceived color |

The engine is decoupled from the UI — it can be replaced or augmented (e.g. with AI scoring) without touching view components.

---

## 6. Views

Two synchronized views. State is shared — changes in one reflect immediately in the other.

### 6.1 Swatch / Palette View

- Abstract color blocks arranged by slot
- Compatibility signals shown directly on each swatch (border color, label, icon)
- The primary building surface — fast to iterate, good for understanding color relationships

### 6.2 Flat Lay View

- Garment silhouettes rendered as SVG paths, filled with selected colors
- Texture applied as SVG `<pattern>` overlays
- Finish (matte/sheen) applied as opacity or filter modifiers
- Shows the combination as clothing, not abstraction

**Display options:**
- Toggle between views
- Split-panel layout (palette left, flat lay right) for simultaneous building and previewing

### 6.3 Texture Library

A curated set of SVG patterns covering core menswear textures:

- Smooth
- Oxford weave
- Twill
- Flannel
- Herringbone
- Houndstooth
- Cable knit
- Linen

---

## 7. Tech Stack

| Concern | Choice | Rationale |
|---|---|---|
| Framework | React + Vite | Reactive state maps to constraint model; strong ecosystem |
| Language | TypeScript | Type safety across color registry, piece model, engine |
| Rendering | SVG | Scalable garment shapes; pattern overlays; dynamically styled |
| Color space | OKLCH via chroma.js | Perceptually uniform; accurate warm/cool and contrast calculation |
| State | Zustand | Lightweight global store; no prop-drilling; easy to extend |
| Styling | Tailwind CSS | Rapid UI development |
| Backend | None (v1) | Fully client-side; static data |

### 7.1 State Architecture

```
OutfitStore
├── pieces[]          — current outfit pieces by slot
├── anchorPiece       — the starting piece
├── compatibilityMap  — recomputed on every add/remove
└── activeView        — 'swatch' | 'flatlat' | 'split'
```

### 7.2 Component Structure

```
App
├── OutfitBuilder
│   ├── AnchorSelector        — starting piece picker
│   ├── SlotPanel             — one per garment category
│   │   └── ColorOption[]     — with compatibility signal
│   └── OutfitControls        — clear, undo, view toggle
├── Views
│   ├── SwatchView            — abstract palette grid
│   └── FlatLayView           — SVG garment assembly
│       ├── GarmentShape      — SVG path + color fill + texture overlay
│       └── TextureLibrary    — SVG <defs> pattern definitions
└── ColorRegistry             — static data layer
```

---

## 8. Build Sequence

Start with pure logic before any UI, then layer views on top:

1. **Color registry** — named colors with full metadata
2. **Compatibility engine** — pure function, unit tested
3. **Swatch view** — builds on engine, no SVG complexity yet
4. **Flat lay view** — SVG garment shapes + texture system
5. **Split panel + sync** — wire views together

---

## 9. Out of Scope (V1)

These are acknowledged future directions, not current scope:

| Feature | Notes |
|---|---|
| Wardrobe persistence | Requires backend / auth |
| 3D / dressed figure view | Natural evolution from flat lay |
| AI compatibility scoring | Engine is designed to accept this as a drop-in |
| Shopping / brand catalog integration | Requires data partnerships |
| Photo upload for color extraction | Useful but adds complexity |
| Community / editorial curated pairings | Content work, not engineering |
| Pattern-on-pattern rules | Houndstooth + stripe interactions — v2 |
