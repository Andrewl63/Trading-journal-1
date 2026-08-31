import { ArrowRight, Tag } from '@phosphor-icons/react'
import { useNavigate } from 'react-router-dom'
import NoTradesEmptyState from '../components/NoTradesEmptyState'
import StatsCard from '../components/StatsCard'
import { useAppData } from '../context/AppDataContext'
import { GAIN, HOLD_BAR_NEGATIVE, LOSS } from '../lib/colors'
import { dateShort, money, toTradeRow } from '../lib/format'
import {
  best,
  bestHoldBucket,
  equity,
  holdBuckets,
  profitFactor,
  streak,
  tagCounts,
  total,
  winRate,
  worst,
} from '../lib/metrics'

const MUTED_50 = 'color-mix(in srgb, var(--color-text) 50%, transparent)'
const MUTED_65 = 'color-mix(in srgb, var(--color-text) 65%, transparent)'

export default function Dashboard() {
  const navigate = useNavigate()
  const { trades, entries } = useAppData()

  if (trades.length === 0) {
    return <NoTradesEmptyState />
  }

  const netTotal = total(trades)
  const wins = trades.filter((t) => t.pl > 0).length
  const losses = trades.filter((t) => t.pl <= 0).length
  const pf = profitFactor(trades)
  const rate = winRate(trades)
  const bestTrade = best(trades)
  const worstTrade = worst(trades)
  const curStreak = streak(trades)

  const eqPoints = equity(trades)
  const eqValues = eqPoints.map((p) => p.v).concat([0])
  const lo = Math.min(...eqValues)
  const hi = Math.max(...eqValues)
  const span = hi - lo || 1
  const y = (v: number) => 140 - ((v - lo) / span) * 126
  const linePath = 'M' + eqPoints.map((p) => `${p.x.toFixed(1)},${y(p.v).toFixed(1)}`).join(' L')
  const areaPath = `${linePath} L560,${y(lo).toFixed(1)} L0,${y(lo).toFixed(1)} Z`
  const chrono = [...trades].sort((a, b) => (a.d + a.t).localeCompare(b.d + b.t))
  const curveRange = `${dateShort(chrono[0].d)} – ${dateShort(chrono[chrono.length - 1].d)}`

  const buckets = holdBuckets(trades)
  const peak = Math.max(1, ...buckets.map((b) => Math.abs(b.value)))
  const topBucket = bestHoldBucket(buckets)

  const recentRows = [...trades]
    .sort((a, b) => (b.d + b.t).localeCompare(a.d + a.t))
    .slice(0, 6)
    .map(toTradeRow)

  const journalPreview = entries.slice(0, 2)
  const topTags = tagCounts(trades, entries).slice(0, 6)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="stat-grid">
        <StatsCard
          label="Net P/L"
          value={money(netTotal)}
          note={`${wins}W / ${losses}L`}
          color={netTotal >= 0 ? GAIN : LOSS}
        />
        <StatsCard label="Win rate" value={`${rate}%`} note={`Profit factor ${pf.toFixed(2)}`} color="var(--color-text)" />
        <StatsCard
          label="Best / worst"
          value={bestTrade ? money(bestTrade.pl) : '—'}
          note={worstTrade ? `Worst ${money(worstTrade.pl)} · ${worstTrade.symbol}` : ''}
          color={bestTrade && bestTrade.pl >= 0 ? GAIN : LOSS}
        />
        <StatsCard
          label="Current streak"
          value={`${Math.abs(curStreak)} ${
            curStreak > 0 ? (curStreak === 1 ? 'win' : 'wins') : curStreak === -1 ? 'loss' : 'losses'
          }`}
          note={curStreak > 0 ? 'Keep the notes coming' : 'Size down until it breaks'}
          color={curStreak > 0 ? GAIN : LOSS}
        />
      </div>

      <div className="split-charts">
        <div className="card elev-sm" style={{ padding: '16px 18px', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 15, fontWeight: 500 }}>Equity curve</span>
            <span style={{ fontSize: 12, color: MUTED_50 }}>{curveRange}</span>
          </div>
          <svg viewBox="0 0 560 150" preserveAspectRatio="none" style={{ width: '100%', height: 150, display: 'block' }}>
            <defs>
              <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9184d9" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#9184d9" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1={0} y1={y(0)} x2={560} y2={y(0)} stroke="#3f424d" strokeWidth={1} />
            <path d={areaPath} fill="url(#equityFill)" />
            <path d={linePath} fill="none" stroke="#9184d9" strokeWidth={1.75} strokeLinejoin="round" />
          </svg>
        </div>

        <div className="card elev-sm" style={{ padding: '16px 18px', gap: 12 }}>
          <span style={{ fontSize: 15, fontWeight: 500 }}>P/L by hour held</span>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 118 }}>
            {buckets.map((b) => (
              <div
                key={b.label}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  alignItems: 'center',
                  gap: 6,
                  height: '100%',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    borderRadius: '3px 3px 0 0',
                    height: Math.max(3, Math.round((Math.abs(b.value) / peak) * 96)),
                    background: b.value >= 0 ? GAIN : HOLD_BAR_NEGATIVE,
                  }}
                />
                <span style={{ fontSize: 11, color: MUTED_50 }}>{b.label}</span>
              </div>
            ))}
          </div>
          <span style={{ fontSize: 12, color: MUTED_50 }}>
            Your money is made in {topBucket.label} holds — {money(topBucket.value)}.
          </span>
        </div>
      </div>

      <div className="split-charts">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 15, fontWeight: 500 }}>Recent trades</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                navigate('/trades')
              }}
              style={{ fontSize: 13, display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              All trades <ArrowRight size={13} />
            </a>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Symbol</th>
                <th>Side</th>
                <th className="hide-sm">Setup</th>
                <th style={{ textAlign: 'right' }}>R</th>
                <th style={{ textAlign: 'right' }}>P/L</th>
              </tr>
            </thead>
            <tbody>
              {recentRows.map((t, i) => (
                <tr key={`${t.symbol}-${t.d}-${t.t}-${i}`}>
                  <td style={{ whiteSpace: 'nowrap', color: MUTED_65 }}>{t.dateShort}</td>
                  <td style={{ fontWeight: 500 }}>{t.symbol}</td>
                  <td>
                    <span className="tag tag-neutral">{t.side}</span>
                  </td>
                  <td className="hide-sm" style={{ color: MUTED_65 }}>
                    {t.setup}
                  </td>
                  <td style={{ textAlign: 'right', color: t.plColor }}>{t.rText}</td>
                  <td style={{ textAlign: 'right', color: t.plColor }}>{t.plText}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 15, fontWeight: 500 }}>From the journal</span>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault()
                navigate('/journal')
              }}
              style={{ fontSize: 13 }}
            >
              Open
            </a>
          </div>
          {journalPreview.map((entry, i) => (
            <div key={`${entry.date}-${i}`} className="card elev-sm" style={{ gap: 6, padding: '14px 16px' }}>
              <span className="card-kicker">
                {entry.date} · {entry.mood}
              </span>
              <p className="card-body" style={{ fontSize: 13.5, opacity: 0.9 }}>
                {entry.body.slice(0, 128)}…
              </p>
              <div className="card-meta">
                <Tag />
                {entry.tags.join(' · ')}
              </div>
            </div>
          ))}
          <div className="card elev-sm" style={{ gap: 8, padding: '14px 16px' }}>
            <span style={{ fontSize: 13, fontWeight: 500 }}>Tags you write most</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {topTags.map(([label, count]) => (
                <span key={label} className="tag tag-accent">
                  {label} {count}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
