import { create } from 'zustand'
import { nanoid } from 'nanoid'
import type { Piece, Slot, CompatibilityMap, Texture, Finish } from '../types'
import { computeCompatibility } from '../engine/compatibility'

export type ActiveView = 'swatch' | 'flatlat' | 'split'

interface OutfitState {
  pieces: Piece[]
  anchorPieceId: string | null
  activeView: ActiveView

  // Active slot being configured (for compatibility computation)
  activeSlot: Slot | null
  activeTexture: Texture
  activeFinish: Finish

  // Derived — recomputed on every change
  compatibilityMap: CompatibilityMap

  // Actions
  addPiece: (piece: Omit<Piece, 'id'>) => void
  removePiece: (id: string) => void
  setAnchorPiece: (id: string | null) => void
  setActiveSlot: (slot: Slot | null) => void
  setActiveTexture: (texture: Texture) => void
  setActiveFinish: (finish: Finish) => void
  setActiveView: (view: ActiveView) => void
  clearOutfit: () => void
}

function recompute(
  pieces: Piece[],
  activeSlot: Slot | null,
  activeTexture: Texture,
  activeFinish: Finish,
): CompatibilityMap {
  if (!activeSlot) return {}
  return computeCompatibility(pieces, activeSlot, activeTexture, activeFinish)
}

export const useOutfitStore = create<OutfitState>((set, get) => ({
  pieces: [],
  anchorPieceId: null,
  activeView: 'split',
  activeSlot: null,
  activeTexture: 'smooth',
  activeFinish: 'matte',
  compatibilityMap: {},

  addPiece: (pieceData) => {
    const piece: Piece = { ...pieceData, id: nanoid() }
    set((state) => {
      const pieces = [...state.pieces, piece]
      const anchorPieceId = state.anchorPieceId ?? piece.id
      return {
        pieces,
        anchorPieceId,
        compatibilityMap: recompute(pieces, state.activeSlot, state.activeTexture, state.activeFinish),
      }
    })
  },

  removePiece: (id) => {
    set((state) => {
      const pieces = state.pieces.filter((p) => p.id !== id)
      const anchorPieceId =
        state.anchorPieceId === id ? (pieces[0]?.id ?? null) : state.anchorPieceId
      return {
        pieces,
        anchorPieceId,
        compatibilityMap: recompute(pieces, state.activeSlot, state.activeTexture, state.activeFinish),
      }
    })
  },

  setAnchorPiece: (id) => set({ anchorPieceId: id }),

  setActiveSlot: (slot) => {
    const { pieces, activeTexture, activeFinish } = get()
    set({
      activeSlot: slot,
      compatibilityMap: recompute(pieces, slot, activeTexture, activeFinish),
    })
  },

  setActiveTexture: (texture) => {
    const { pieces, activeSlot, activeFinish } = get()
    set({
      activeTexture: texture,
      compatibilityMap: recompute(pieces, activeSlot, texture, activeFinish),
    })
  },

  setActiveFinish: (finish) => {
    const { pieces, activeSlot, activeTexture } = get()
    set({
      activeFinish: finish,
      compatibilityMap: recompute(pieces, activeSlot, activeTexture, finish),
    })
  },

  setActiveView: (view) => set({ activeView: view }),

  clearOutfit: () =>
    set({ pieces: [], anchorPieceId: null, compatibilityMap: {}, activeSlot: null }),
}))
