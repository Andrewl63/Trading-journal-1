import type { JournalEntry, Trade } from './types'

export const SAMPLE_TRADES: Trade[] = [
  { d: '2026-07-31', t: '09:41', symbol: 'NVDA', contract: '', side: 'Long', qty: 200, entry: 178.2, exit: 182.1, pl: 780, r: 1.8, setup: 'Opening drive', hold: 1, note: 'Waited for the retest instead of chasing.' },
  { d: '2026-07-31', t: '13:20', symbol: 'SPY', contract: '0DTE 555C', side: 'Long', qty: 8, entry: 1.42, exit: 0.86, pl: -448, r: -1.0, setup: 'Lunch fade', hold: 2, note: 'Low-conviction, boredom trade.' },
  { d: '2026-07-30', t: '10:05', symbol: 'AMD', contract: '', side: 'Short', qty: 300, entry: 164.8, exit: 161.95, pl: 855, r: 2.1, setup: 'Failed breakout', hold: 2, note: 'Plan followed exactly.' },
  { d: '2026-07-30', t: '15:12', symbol: 'TSLA', contract: '', side: 'Long', qty: 100, entry: 331.4, exit: 328.1, pl: -330, r: -0.8, setup: 'Late reversal', hold: 1, note: 'Stopped at the number I wrote down. Fine.' },
  { d: '2026-07-29', t: '09:35', symbol: 'MSFT', contract: '', side: 'Long', qty: 120, entry: 512.6, exit: 519.4, pl: 816, r: 1.6, setup: 'Gap and go', hold: 3, note: 'Trimmed half into the first push.' },
  { d: '2026-07-29', t: '11:48', symbol: 'QQQ', contract: 'Aug 610P', side: 'Short', qty: 6, entry: 4.1, exit: 5.55, pl: -870, r: -1.4, setup: 'Hedge gone wrong', hold: 5, note: 'Held a hedge like a trade. Not the plan.' },
  { d: '2026-07-28', t: '10:22', symbol: 'AAPL', contract: '', side: 'Long', qty: 150, entry: 241.1, exit: 244.65, pl: 532, r: 1.2, setup: 'Range reclaim', hold: 4, note: 'Good entry, exited early out of nerves.' },
  { d: '2026-07-28', t: '14:03', symbol: 'META', contract: 'Sep 780C', side: 'Long', qty: 4, entry: 12.3, exit: 15.8, pl: 1400, r: 2.6, setup: 'Swing continuation', hold: 6, note: 'Sized right for once.' },
  { d: '2026-07-27', t: '09:52', symbol: 'COIN', contract: '', side: 'Short', qty: 180, entry: 302.4, exit: 306.9, pl: -810, r: -1.6, setup: 'Momentum fade', hold: 1, note: 'Fought a strong tape.' },
  { d: '2026-07-27', t: '10:40', symbol: 'GOOGL', contract: '', side: 'Long', qty: 200, entry: 196.3, exit: 198.1, pl: 360, r: 0.9, setup: 'Range reclaim', hold: 2, note: 'Small but clean.' },
  { d: '2026-07-24', t: '13:55', symbol: 'SPY', contract: '0DTE 552P', side: 'Long', qty: 10, entry: 0.95, exit: 1.68, pl: 730, r: 1.5, setup: 'Afternoon trend', hold: 3, note: 'Patience paid.' },
  { d: '2026-07-24', t: '09:38', symbol: 'AMZN', contract: '', side: 'Long', qty: 140, entry: 231.8, exit: 229.2, pl: -364, r: -0.9, setup: 'Opening drive', hold: 1, note: 'Chased the first candle again.' },
  { d: '2026-07-23', t: '11:15', symbol: 'NFLX', contract: '', side: 'Short', qty: 60, entry: 1284.0, exit: 1268.5, pl: 930, r: 1.9, setup: 'Failed breakout', hold: 4, note: 'Textbook. Wrote it up.' },
  { d: '2026-07-23', t: '15:40', symbol: 'SMCI', contract: '', side: 'Long', qty: 400, entry: 41.2, exit: 40.35, pl: -340, r: -0.7, setup: 'Late reversal', hold: 1, note: 'End-of-day gamble. Stop it.' },
]

export const SAMPLE_ENTRIES: JournalEntry[] = [
  {
    date: 'Fri 31 Jul',
    mood: 'Steady',
    title: 'Two trades, one of them was boredom',
    pl: 332,
    body: 'The NVDA open was the whole day — waited for the retest, sized normally, took the first target. Then I sat there for three hours and bought SPY calls because the screen was quiet. That is the trade to delete from the routine, not the strategy. Rule for next week: after the morning setup closes, I read instead of clicking.',
    tags: ['patience', 'boredom'],
    trades: ['NVDA', 'SPY 0DTE'],
  },
  {
    date: 'Thu 30 Jul',
    mood: 'Sharp',
    title: 'Best short of the month, and I nearly skipped it',
    pl: 525,
    body: 'AMD failed the breakout on the third attempt and I had the level marked from Monday. Hesitated because the last two shorts lost. That hesitation cost about a third of the move. The setup was in my notes — trust the note over the last outcome.',
    tags: ['plan-followed', 'hesitation'],
    trades: ['AMD', 'TSLA'],
  },
  {
    date: 'Wed 29 Jul',
    mood: 'Frustrated',
    title: 'A hedge is not a trade',
    pl: -54,
    body: 'MSFT went perfectly. Then I managed the QQQ puts like a directional position, moved the stop twice and gave back the day. Every time I lose money on a hedge it is because I started watching it for profit.',
    tags: ['tilt', 'risk'],
    trades: ['MSFT', 'QQQ'],
  },
  {
    date: 'Tue 28 Jul',
    mood: 'Calm',
    title: 'Sized right for once',
    pl: 1932,
    body: 'META continuation was the plan from the weekend review and I took the full size I had written down instead of half. Nothing dramatic happened — that is the point. AAPL I exited early on nerves, which is the same nerves that used to make me undersize META.',
    tags: ['sizing', 'plan-followed'],
    trades: ['AAPL', 'META'],
  },
]
