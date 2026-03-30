export type Slot = 'outer' | 'mid' | 'base' | 'trousers' | 'shoes' | 'accent'

export type Temperature = 'warm' | 'cool' | 'neutral'
export type Saturation = 'muted' | 'mid' | 'saturated'
export type Formality = 'casual' | 'smart-casual' | 'formal'
export type Season = 'all' | 'spring-summer' | 'autumn-winter'
export type Finish = 'matte' | 'mid' | 'sheen'
export type Texture =
  | 'smooth'
  | 'oxford-weave'
  | 'twill'
  | 'flannel'
  | 'herringbone'
  | 'houndstooth'
  | 'cable-knit'
  | 'linen'

export type CompatibilitySignal = 'recommended' | 'neutral' | 'caution' | 'warning'

export interface NamedColor {
  id: string
  name: string
  hex: string
  temperature: Temperature
  saturation: Saturation
  formality: Formality
  season: Season
}

export interface Piece {
  id: string
  slot: Slot
  colorId: string
  material: string
  texture: Texture
  finish: Finish
}

export interface CompatibilityResult {
  signal: CompatibilitySignal
  reason: string
}

export type CompatibilityMap = Record<string, CompatibilityResult>
