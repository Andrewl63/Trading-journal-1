import { ArrowDown, ArrowUp, DotsThreeVertical, MagnifyingGlass, PencilSimple, Trash } from '@phosphor-icons/react'
import { useState, type MouseEvent } from 'react'
import { useAppData } from '../context/AppDataContext'
import { dateShort, money } from '../lib/format'
import type { Trade } from '../lib/types'

type SortKey = 'd' | 'symbol' | 'side' | 'qty' | 'entry' | 'exit' | 'setup' | 'r' | 'pl'
type SideFilter = 'all' | 'long' | 'short'
type ResultFilter = 'all' | 'win' | 'loss'

const COLUMNS: Array<{ key: SortKey; label: string; align?: 'right'; hideSm?: boolean }> = [
  { key: 'd', label: 'Date' },
  { key: 'symbol', label: 'Symbol' },
  { key: 'side', label: 'Side' },
  { key: 'qty', label: 'Qty', align: 'right', hideSm: true },
  { key: 'entry', label: 'Entry', align: 'right', hideSm: true },
  { key: 'exit', label: 'Exit', align: 'right', hideSm: true },
  { key: 'setup', label: 'Setup', hideSm: true },
  { key: 'r', label: 'R', align: 'right' },
  { key: 'pl', label: 'P/L', align: 'right' },
]

type TradeTableProps = {
  trades: Trade[]
  onOpenTrade: (trade: Trade) => void
  onEditTrade: (trade: Trade) => void
}

export default function TradeTable({ trades, onOpenTrade, onEditTrade }: TradeTableProps) {
  const { removeTrade } = useAppData()
  const [search, setSearch] = useState('')
  const [side, setSide] = useState<SideFilter>('all')
  const [result, setResult] = useState<ResultFilter>('all')
  const [sortKey, setSortKey] = useState<SortKey>('d')
  const [sortDir, setSortDir] = useState<1 | -1>(-1)

  const q = search.trim().toLowerCase()
  const filtered = trades.filter((t) => {
    if (side !== 'all' && t.side.toLowerCase() !== side) return false
    if (result === 'win' && t.pl < 0) return false
    if (result === 'loss' && t.pl >= 0) return false
    if (q && !`${t.symbol} ${t.contract} ${t.setup} ${t.note}`.toLowerCase().includes(q)) return false
    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    const av = sortKey === 'd' ? a.d + a.t : a[sortKey]
    const bv = sortKey === 'd' ? b.d + b.t : b[sortKey]
    if (typeof av === 'string' && typeof bv === 'string') return av.localeCompare(bv) * sortDir
    return ((av as number) - (bv as number)) * sortDir
  })

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortDir((d) => (d === 1 ? -1 : 1))
    else {
      setSortKey(key)
      setSortDir(-1)
    }
  }

  const handleEdit = (e: MouseEvent, trade: Trade) => {
    e.stopPropagation()
    onEditTrade(trade)
  }

  const handleDelete = (e: MouseEvent, trade: Trade) => {
    e.stopPropagation()
    if (!trade.id) return
    if (window.confirm(`Delete the ${trade.symbol} trade from ${dateShort(trade.d)}? This can't be undone.`)) {
      removeTrade(trade.id)
    }
  }

  const clearFilters = () => {
    setSearch('')
    setSide('all')
    setResult('all')
  }

  const summedPl = filtered.reduce((sum, t) => sum + t.pl, 0)
  const mutedColor = 'color-mix(in srgb, var(--color-text) 65%, transparent)'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, minWidth: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200, maxWidth: 300 }}>
          <MagnifyingGlass
            size={16}
            style={{
              position: 'absolute',
              left: 10,
              top: 9,
              color: 'color-mix(in srgb, var(--color-text) 45%, transparent)',
            }}
          />
          <input
            className="input"
            style={{ paddingLeft: 32 }}
            placeholder="Symbol, setup or note"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="seg">
          {(['all', 'long', 'short'] as SideFilter[]).map((v) => (
            <label key={v} className="seg-opt">
              <input type="radio" name="side-filter" checked={side === v} onChange={() => setSide(v)} />
              {v === 'all' ? 'All' : v === 'long' ? 'Long' : 'Short'}
            </label>
          ))}
        </div>
        <div className="seg">
          {(['all', 'win', 'loss'] as ResultFilter[]).map((v) => (
            <label key={v} className="seg-opt">
              <input type="radio" name="result-filter" checked={result === v} onChange={() => setResult(v)} />
              {v === 'all' ? 'Both' : v === 'win' ? 'Winners' : 'Losers'}
            </label>
          ))}
        </div>
        <span style={{ marginLeft: 'auto', fontSize: 13, color: 'color-mix(in srgb, var(--color-text) 50%, transparent)' }}>
          {filtered.length} of {trades.length} trades · {money(summedPl)}
        </span>
      </div>

      <table className="table">
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th key={col.key} className={col.hideSm ? 'hide-sm' : undefined} style={{ textAlign: col.align ?? 'left' }}>
                <span
                  onClick={() => handleSort(col.key)}
                  style={{
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    color: sortKey === col.key ? 'var(--color-accent)' : 'inherit',
                  }}
                >
                  {col.label}
                  {sortKey === col.key ? (
                    sortDir === 1 ? <ArrowUp size={12} /> : <ArrowDown size={12} />
                  ) : (
                    <DotsThreeVertical size={12} />
                  )}
                </span>
              </th>
            ))}
            <th style={{ width: 1 }} />
          </tr>
        </thead>
        <tbody>
          {sorted.map((t, i) => (
            <tr key={t.id ?? `${t.symbol}-${t.d}-${t.t}-${i}`} onClick={() => onOpenTrade(t)} style={{ cursor: 'pointer' }}>
              <td style={{ whiteSpace: 'nowrap', color: mutedColor }}>
                {dateShort(t.d)} · {t.t}
              </td>
              <td style={{ fontWeight: 500 }}>
                {t.symbol}
                {t.contract && (
                  <span style={{ fontSize: 11, color: 'color-mix(in srgb, var(--color-text) 45%, transparent)' }}>
                    {' '}
                    {t.contract}
                  </span>
                )}
              </td>
              <td>
                <span className="tag tag-neutral">{t.side}</span>
              </td>
              <td className="hide-sm" style={{ textAlign: 'right', color: 'color-mix(in srgb, var(--color-text) 70%, transparent)' }}>
                {t.qty}
              </td>
              <td className="hide-sm" style={{ textAlign: 'right', color: 'color-mix(in srgb, var(--color-text) 70%, transparent)' }}>
                {t.entry.toFixed(2)}
              </td>
              <td className="hide-sm" style={{ textAlign: 'right', color: 'color-mix(in srgb, var(--color-text) 70%, transparent)' }}>
                {t.exit.toFixed(2)}
              </td>
              <td className="hide-sm" style={{ color: mutedColor }}>
                {t.setup}
              </td>
              <td style={{ textAlign: 'right', color: t.pl >= 0 ? 'var(--color-accent-300)' : 'var(--color-neutral-400)' }}>
                {(t.r > 0 ? '+' : '') + t.r.toFixed(1)}R
              </td>
              <td
                style={{
                  textAlign: 'right',
                  fontWeight: 500,
                  color: t.pl >= 0 ? 'var(--color-accent-300)' : 'var(--color-neutral-400)',
                }}
              >
                {money(t.pl)}
              </td>
              <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                {t.id && (
                  <button
                    type="button"
                    onClick={(e) => handleEdit(e, t)}
                    title="Edit trade"
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 4,
                      display: 'inline-flex',
                      color: 'color-mix(in srgb, var(--color-text) 45%, transparent)',
                    }}
                  >
                    <PencilSimple size={15} />
                  </button>
                )}
                {t.id && (
                  <button
                    type="button"
                    onClick={(e) => handleDelete(e, t)}
                    title="Delete trade"
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 4,
                      display: 'inline-flex',
                      color: 'color-mix(in srgb, var(--color-text) 45%, transparent)',
                    }}
                  >
                    <Trash size={15} />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {trades.length > 0 && filtered.length === 0 && (
        <div style={{ padding: '36px 0', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
          <span style={{ fontSize: 15 }}>No trades match those filters.</span>
          <button className="btn btn-ghost" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
