import { createContext, useContext } from 'react'
import type { JournalEntry, Mood, Trade, TradeDraft } from '../lib/types'

export type AppDataContextValue = {
  trades: Trade[]
  entries: JournalEntry[]
  notes: JournalEntry[]
  populated: boolean
  toggleSampleTrades: () => void
  loadSampleTrades: () => void
  addTrade: (draft: TradeDraft) => void
  editTrade: (id: string, draft: TradeDraft) => Promise<void>
  removeTrade: (id: string) => void
  addNote: (mood: Mood, text: string) => boolean
  dialogOpen: boolean
  openDialog: () => void
  closeDialog: () => void
}

export const AppDataContext = createContext<AppDataContextValue | null>(null)

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext)
  if (!ctx) throw new Error('useAppData must be used within an AppDataProvider')
  return ctx
}
