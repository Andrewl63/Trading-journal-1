import { useState, type ChangeEvent } from 'react'
import { useAppData } from '../context/AppDataContext'
import type { Side, TradeDraft } from '../lib/types'

const EMPTY_DRAFT: TradeDraft = { symbol: '', setup: '', entry: '', exit: '', qty: '', side: 'Long', note: '' }

type LogTradeDialogProps = {
  onSaved: () => void
}

export default function LogTradeDialog({ onSaved }: LogTradeDialogProps) {
  const { dialogOpen, closeDialog, addTrade } = useAppData()
  const [draft, setDraft] = useState<TradeDraft>(EMPTY_DRAFT)

  if (!dialogOpen) return null

  const setField =
    (key: keyof TradeDraft) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setDraft((d) => ({ ...d, [key]: e.target.value }))

  const setSide = (side: Side) => setDraft((d) => ({ ...d, side }))

  const handleCancel = () => {
    closeDialog()
    setDraft(EMPTY_DRAFT)
  }

  const handleSave = () => {
    addTrade(draft)
    setDraft(EMPTY_DRAFT)
    onSaved()
  }

  return (
    <div
      className="dialog-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleCancel()
      }}
    >
      <div className="dialog" style={{ width: 'min(520px, 100%)' }}>
        <span className="dialog-title">Log a trade</span>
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
                <input type="radio" name="draft-side" checked={draft.side === 'Long'} onChange={() => setSide('Long')} />
                Long
              </label>
              <label className="seg-opt" style={{ flex: 1, justifyContent: 'center' }}>
                <input type="radio" name="draft-side" checked={draft.side === 'Short'} onChange={() => setSide('Short')} />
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
        <div className="dialog-actions">
          <button className="btn btn-secondary" type="button" onClick={handleCancel}>
            Cancel
          </button>
          <button className="btn btn-primary" type="button" onClick={handleSave}>
            Save trade
          </button>
        </div>
      </div>
    </div>
  )
}
