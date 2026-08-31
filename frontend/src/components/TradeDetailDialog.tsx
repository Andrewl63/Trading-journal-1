import { dateWithWeekday, money } from '../lib/format'
import type { Trade } from '../lib/types'

type TradeDetailDialogProps = {
  trade: Trade | null
  onClose: () => void
}

export default function TradeDetailDialog({ trade, onClose }: TradeDetailDialogProps) {
  if (!trade) return null

  const win = trade.pl >= 0

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="dialog" style={{ width: 'min(480px, 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <span className="dialog-title">
            {trade.symbol}
            {trade.contract && (
              <span style={{ fontSize: 13, fontWeight: 400, marginLeft: 6, opacity: 0.6 }}>{trade.contract}</span>
            )}
          </span>
          <span style={{ fontSize: 13, opacity: 0.6 }}>{dateWithWeekday(trade.d)} · {trade.t}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          <div className="card elev-sm" style={{ gap: 2, padding: '10px 12px' }}>
            <span className="card-kicker">P/L</span>
            <span style={{ fontSize: 20, fontWeight: 600, color: win ? 'var(--color-accent-300)' : 'var(--color-neutral-400)' }}>
              {money(trade.pl)}
            </span>
          </div>
          <div className="card elev-sm" style={{ gap: 2, padding: '10px 12px' }}>
            <span className="card-kicker">R</span>
            <span style={{ fontSize: 20, fontWeight: 600 }}>
              {(trade.r > 0 ? '+' : '') + trade.r.toFixed(1)}R
            </span>
          </div>
          <div className="card elev-sm" style={{ gap: 2, padding: '10px 12px' }}>
            <span className="card-kicker">Side</span>
            <span style={{ fontSize: 20, fontWeight: 600 }}>{trade.side}</span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, fontSize: 13 }}>
          <div>
            <div style={{ opacity: 0.55, marginBottom: 2 }}>Qty</div>
            <div>{trade.qty}</div>
          </div>
          <div>
            <div style={{ opacity: 0.55, marginBottom: 2 }}>Entry</div>
            <div>{trade.entry.toFixed(2)}</div>
          </div>
          <div>
            <div style={{ opacity: 0.55, marginBottom: 2 }}>Exit</div>
            <div>{trade.exit.toFixed(2)}</div>
          </div>
        </div>

        <div className="field">
          <label>Setup</label>
          <div style={{ fontSize: 14 }}>{trade.setup}</div>
        </div>

        <div className="field">
          <label>Note — why you took it</label>
          <div style={{ fontSize: 14, whiteSpace: 'pre-wrap' }}>
            {trade.note || <span style={{ opacity: 0.5 }}>No note written for this trade.</span>}
          </div>
        </div>

        <div className="dialog-actions">
          <button className="btn btn-secondary" type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
