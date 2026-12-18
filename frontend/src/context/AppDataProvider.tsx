import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { createTrade, deleteTrade, fetchTrades, updateTrade } from '../lib/api'
import { todayWithWeekday } from '../lib/format'
import { total } from '../lib/metrics'
import { SAMPLE_ENTRIES, SAMPLE_TRADES } from '../lib/sampleData'
import type { JournalEntry, Mood, Trade } from '../lib/types'
import { AppDataContext, type AppDataContextValue } from './AppDataContext'
import type { TradeDraft } from '../lib/types'

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [populated, setPopulated] = useState(false)
  const [storedTrades, setStoredTrades] = useState<Trade[]>([])
  const [notes, setNotes] = useState<JournalEntry[]>(() => {
    const saved = localStorage.getItem('notes')
    return saved ? JSON.parse(saved) : []
  })
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    fetchTrades()
      .then((trades) => {
        setStoredTrades(trades)
        if (trades.length) setPopulated(true)
      })
      .catch((err) => console.error('Failed to load trades', err))
  }, [])

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const trades = populated ? (storedTrades.length ? storedTrades : SAMPLE_TRADES) : []

  const toggleSampleTrades = () => {
    setPopulated((p) => !p)
    setStoredTrades((prev) => (prev.length ? prev : SAMPLE_TRADES))
  }

  const loadSampleTrades = () => {
    setPopulated(true)
    setStoredTrades((prev) => (prev.length ? prev : SAMPLE_TRADES))
  }

  const addTrade = (draft: TradeDraft) => {
    setDialogOpen(false)
    createTrade(draft)
      .then((trade) => {
        setStoredTrades((prev) => [trade, ...prev])
        setPopulated(true)
      })
      .catch((err) => console.error('Failed to save trade', err))
  }

  const editTrade = (id: string, draft: TradeDraft) => {
    updateTrade(id, draft)
      .then((trade) => {
        setStoredTrades((prev) => prev.map((t) => (t.id === id ? trade : t)))
      })
      .catch((err) => console.error('Failed to update trade', err))
  }

  const removeTrade = (id: string) => {
    deleteTrade(id)
      .then(() => {
        setStoredTrades((prev) => prev.filter((t) => t.id !== id))
      })
      .catch((err) => console.error('Failed to delete trade', err))
  }

  const addNote = (mood: Mood, text: string): boolean => {
    const trimmed = text.trim()
    if (!trimmed) return false
    const entry: JournalEntry = {
      date: todayWithWeekday(),
      mood,
      title: trimmed.split(/[.!?]/)[0].slice(0, 60),
      pl: total(trades),
      body: trimmed,
      tags: [mood.toLowerCase()],
      trades: [],
    }
    setNotes((prev) => [entry, ...prev])
    return true
  }

  const entries = useMemo(
    () => notes.concat(populated && trades.length ? SAMPLE_ENTRIES : []),
    [notes, populated, trades.length],
  )

  const value: AppDataContextValue = {
    trades,
    entries,
    notes,
    populated,
    toggleSampleTrades,
    loadSampleTrades,
    addTrade,
    editTrade,
    removeTrade,
    addNote,
    dialogOpen,
    openDialog: () => setDialogOpen(true),
    closeDialog: () => setDialogOpen(false),
  }

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}
