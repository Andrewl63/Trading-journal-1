import { DownloadSimple, Plug } from '@phosphor-icons/react'
import { useAppData } from '../context/AppDataContext'
import { tagCounts } from '../lib/metrics'

const MUTED_55 = 'color-mix(in srgb, var(--color-text) 55%, transparent)'

export default function Settings() {
  const { trades, entries } = useAppData()
  const topTags = tagCounts(trades, entries).slice(0, 6)

  return (
    <div className="split-settings">
      <div className="card elev-sm" style={{ padding: '16px 18px', gap: 12 }}>
        <span style={{ fontSize: 15, fontWeight: 500 }}>Account</span>
        <div className="field">
          <label>Display name</label>
          <input className="input" placeholder="Your name" />
        </div>
        <div className="field">
          <label>Email</label>
          <input className="input" placeholder="you@example.com" />
        </div>
        <div className="field">
          <label>Account size</label>
          <input className="input" placeholder="$25,000" />
        </div>
      </div>

      <div className="card elev-sm" style={{ padding: '16px 18px', gap: 12 }}>
        <span style={{ fontSize: 15, fontWeight: 500 }}>Risk defaults</span>
        <div className="field">
          <label>Risk per trade</label>
          <input className="input" placeholder="1%" />
        </div>
        <div className="field">
          <label>Daily stop</label>
          <input className="input" placeholder="3%" />
        </div>
        <label className="radio" style={{ marginTop: 4 }}>
          <input type="checkbox" />
          <span className="dot" />
          Remind me to write a note at the close
        </label>
      </div>

      <div className="card elev-sm" style={{ padding: '16px 18px', gap: 10 }}>
        <span style={{ fontSize: 15, fontWeight: 500 }}>Brokers</span>
        <p style={{ margin: 0, fontSize: 13, color: MUTED_55 }}>
          No broker connected. Import a CSV export in the meantime.
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" type="button">
            <Plug size={16} />
            Connect a broker
          </button>
          <button className="btn btn-secondary" type="button">
            <DownloadSimple size={16} />
            Import CSV
          </button>
        </div>
      </div>

      <div className="card elev-sm" style={{ padding: '16px 18px', gap: 10 }}>
        <span style={{ fontSize: 15, fontWeight: 500 }}>Tags</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {topTags.map(([label]) => (
            <span key={label} className="tag tag-outline">
              {label}
            </span>
          ))}
        </div>
        <p style={{ margin: 0, fontSize: 13, color: MUTED_55 }}>Tags are created as you write notes.</p>
      </div>
    </div>
  )
}
