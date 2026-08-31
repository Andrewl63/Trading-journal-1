import type { JournalEntry, Trade } from './types'

export function total(trades: Trade[]): number {
  return trades.reduce((sum, t) => sum + t.pl, 0)
}

export function winRate(trades: Trade[]): number {
  if (!trades.length) return 0
  const wins = trades.filter((t) => t.pl > 0).length
  return Math.round((wins / trades.length) * 100)
}

export function profitFactor(trades: Trade[]): number {
  const wins = trades.filter((t) => t.pl > 0)
  const losses = trades.filter((t) => t.pl <= 0)
  const gross = wins.reduce((sum, t) => sum + t.pl, 0)
  const bad = Math.abs(losses.reduce((sum, t) => sum + t.pl, 0))
  return bad ? gross / bad : 0
}

export function best(trades: Trade[]): Trade | null {
  return trades.reduce<Trade | null>((a, t) => (!a || t.pl > a.pl ? t : a), null)
}

export function worst(trades: Trade[]): Trade | null {
  return trades.reduce<Trade | null>((a, t) => (!a || t.pl < a.pl ? t : a), null)
}

/** Positive count for a current win streak, negative for a loss streak. */
export function streak(trades: Trade[]): number {
  const byDateDesc = [...trades].sort((a, b) => (b.d + b.t).localeCompare(a.d + a.t))
  let s = 0
  for (const t of byDateDesc) {
    if (s === 0) s = t.pl > 0 ? 1 : -1
    else if ((t.pl > 0) === (s > 0)) s += s > 0 ? 1 : -1
    else break
  }
  return s
}

export type EquityPoint = { x: number; v: number }

/** Cumulative P/L in chronological order, x spread evenly across 0–560. */
export function equity(trades: Trade[]): EquityPoint[] {
  const chrono = [...trades].sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t))
  let cum = 0
  return chrono.map((t, i) => {
    cum += t.pl
    return { x: chrono.length > 1 ? (i / (chrono.length - 1)) * 560 : 0, v: cum }
  })
}

export type HoldBucket = { label: string; value: number }

const HOLD_BUCKET_DEFS: Array<[number, string]> = [
  [1, '≤1h'],
  [2, '2h'],
  [3, '3h'],
  [4, '4h'],
  [5, '5h+'],
]

export function holdBuckets(trades: Trade[]): HoldBucket[] {
  return HOLD_BUCKET_DEFS.map(([hours, label]) => ({
    label,
    value: trades
      .filter((t) => (hours === 5 ? t.hold >= 5 : t.hold === hours))
      .reduce((sum, t) => sum + t.pl, 0),
  }))
}

export function bestHoldBucket(buckets: HoldBucket[]): HoldBucket {
  return buckets.reduce((a, b) => (b.value > a.value ? b : a), buckets[0] ?? { label: '—', value: 0 })
}

/** Journal tag counts plus lowercased trade setups, most-used first. */
export function tagCounts(trades: Trade[], notes: JournalEntry[]): Array<[string, number]> {
  const counts: Record<string, number> = {}
  notes.forEach((e) => e.tags.forEach((tag) => (counts[tag] = (counts[tag] ?? 0) + 1)))
  trades.forEach((t) => {
    const key = t.setup.toLowerCase()
    counts[key] = (counts[key] ?? 0) + 1
  })
  return Object.entries(counts).sort((a, b) => b[1] - a[1])
}
