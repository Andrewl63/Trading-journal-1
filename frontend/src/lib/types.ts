export type Side = 'Long' | 'Short'
export type Mood = 'Calm' | 'Sharp' | 'Steady' | 'Frustrated'

export type Trade = {
  id?: string // absent for client-only sample/demo trades that were never saved to the backend
  d: string // ISO date, 'YYYY-MM-DD'
  t: string // 'HH:MM' local market time
  symbol: string
  contract: string // option contract suffix, '' for equities
  side: Side
  qty: number
  entry: number
  exit: number
  pl: number // realised, currency
  r: number // R multiple
  setup: string
  hold: number // hours held, integer
  note: string
}

export type JournalEntry = {
  date: string
  mood: Mood
  title: string
  body: string
  pl: number
  tags: string[]
  trades: string[] // trade symbols
}

export type TradeDraft = {
  symbol: string
  setup: string
  entry: string
  exit: string
  qty: string
  side: Side
  note: string
}
