import { useState, type ChangeEvent } from 'react'
import { useAppData } from '../context/AppDataContext'
import type { Side, Trade, TradeDraft } from '../lib/types'

type EditTradeDialogProps = {
  trade: Trade
  onClose: () => void
}

export default function EditTradeDialog({ trade, onClose }: EditTradeDialogProps) {
  const { editTrade } = useAppData()
  const [draft, setDraft] = useState<TradeDraft>({
    symbol: trade.symbol,
    setup: trade.setup,
    entry: String(trade.entry),
    exit: String(trade.exit),
    qty: String(trade.qty),
    side: trade.side,
    note: trade.note,
  })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const setField =
    (key: keyof TradeDraft) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setDraft((d) => ({ ...d, [key]: e.target.value }))

  const setSide = (side: Side) => setDraft((d) => ({ ...d, side }))

  const handleSave = () => {
    if (!trade.id) return
    setError('')
    setSaving(true)
    editTrade(trade.id, draft)
      .then(onClose)
      .catch((err: Error) => {
        setError(`Couldn't save changes: ${err.message}`)
        setSaving(false)
      })
  }

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="dialog" style={{ width: 'min(520px, 100%)' }}>
        <span className="dialog-title">Edit trade</span>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="field">
            <label>Symbol</label>
            <input className="input" value={draft.symbol} onChange={setField('symbol')} placeholder="AAPL" />
          </div>
          <div className="field">
            <label>Setup</label>
            <input className="input" value={draft.setup} onChange={setField('setup')} placeholder="Opening drive" />
          </div>
          <div className="field">
            <label>Entry</label>
            <input className="input" value={draft.entry} onChange={setField('entry')} placeholder="182.40" />
          </div>
          <div className="field">
            <label>Exit</label>
            <input className="input" value={draft.exit} onChange={setField('exit')} placeholder="185.10" />
          </div>
          <div className="field">
            <label>Shares / contracts</label>
            <input className="input" value={draft.qty} onChange={setField('qty')} placeholder="100" />
          </div>
          <div className="field">
            <label>Side</label>
            <div className="seg" style={{ width: '100%' }}>
              <label className="seg-opt" style={{ flex: 1, justifyContent: 'center' }}>
                <input type="radio" name="edit-side" checked={draft.side === 'Long'} onChange={() => setSide('Long')} />
                Long
              </label>
              <label className="seg-opt" style={{ flex: 1, justifyContent: 'center' }}>
                <input type="radio" name="edit-side" checked={draft.side === 'Short'} onChange={() => setSide('Short')} />
                Short
              </label>
            </div>
          </div>
        </div>
        <div className="field">
          <label>Note — why you took it</label>
          <textarea
            className="input"
            style={{ minHeight: 72 }}
            value={draft.note}
            onChange={setField('note')}
            placeholder="One honest sentence."
          />
        </div>
        {error && <div style={{ fontSize: 13, color: 'var(--color-danger, #e5484d)' }}>{error}</div>}
        <div className="dialog-actions">
          <button className="btn btn-secondary" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" type="button" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </button>
        </div>
      </div>
    </div>
  )
}
