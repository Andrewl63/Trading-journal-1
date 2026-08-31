import { GAIN, LOSS } from './colors'
import type { Trade } from './types'

export function money(n: number): string {
  const sign = n < 0 ? '−$' : '$'
  return sign + Math.abs(Math.round(n)).toLocaleString('en-US')
}

export function dateShort(isoDate: string): string {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function dateWithWeekday(isoDate: string): string {
  return new Date(isoDate + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export function todayWithWeekday(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

export type TradeRow = Trade & {
  dateShort: string
  plText: string
  plColor: string
  rText: string
  entryText: string
  exitText: string
}

export function toTradeRow(trade: Trade): TradeRow {
  return {
    ...trade,
    dateShort: `${dateShort(trade.d)} · ${trade.t}`,
    plText: money(trade.pl),
    plColor: trade.pl >= 0 ? GAIN : LOSS,
    rText: (trade.r > 0 ? '+' : '') + trade.r.toFixed(1) + 'R',
    entryText: trade.entry.toFixed(2),
    exitText: trade.exit.toFixed(2),
  }
}
