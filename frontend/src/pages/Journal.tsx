import { Check, PenNib } from '@phosphor-icons/react'
import { useState } from 'react'
import EmptyState from '../components/EmptyState'
import { useAppData } from '../context/AppDataContext'
import { GAIN, LOSS } from '../lib/colors'
import { money } from '../lib/format'
import type { Mood } from '../lib/types'

const MOOD_OPTIONS: Mood[] = ['Calm', 'Sharp', 'Steady', 'Frustrated']
const MUTED_50 = 'color-mix(in srgb, var(--color-text) 50%, transparent)'
const MUTED_78 = 'color-mix(in srgb, var(--color-text) 78%, transparent)'

export default function Journal() {
  const { entries, notes, addNote } = useAppData()
  const [openEntry, setOpenEntry] = useState<number | null>(null)
  const [draftNote, setDraftNote] = useState('')
  const [mood, setMood] = useState<Mood>('Steady')
  const [saved, setSaved] = useState(false)

  const handleSaveNote = () => {
    const created = addNote(mood, draftNote)
    setSaved(true)
    if (created) setDraftNote('')
  }

  const journalStreak = entries.length
    ? notes.length
      ? `${notes.length} day${notes.length === 1 ? '' : 's'}`
      : '7 days'
    : 'No notes yet'
  const streakNote = entries.length
    ? 'in a row with a note. Longest: 23.'
    : 'Save your first note to start a streak.'

  return (
    <div className="split-journal">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
        {entries.length === 0 && (
          <EmptyState
            icon={<PenNib size={30} color="var(--color-accent)" />}
            heading="No notes yet."
            body="Write one on the right — a couple of sentences on how the session went. You don't need a trade logged to start."
            compact
          />
        )}
        {entries.map((entry, i) => {
          const isOpen = openEntry === i
          return (
            <article key={`${entry.date}-${i}`} className="card elev-sm" style={{ padding: '16px 18px', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <span className="card-kicker">{entry.date}</span>
                <span style={{ fontSize: 12, color: MUTED_50 }}>{entry.mood}</span>
                <span style={{ marginLeft: 'auto', fontSize: 12, color: entry.pl >= 0 ? GAIN : LOSS }}>
                  {money(entry.pl)} on the day
                </span>
              </div>
              <h4 style={{ margin: 0, fontSize: 18 }}>{entry.title}</h4>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: MUTED_78 }}>
                {isOpen ? entry.body : `${entry.body.slice(0, 165)}…`}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
                {entry.tags.map((tag) => (
                  <span key={tag} className="tag tag-outline">
                    {tag}
                  </span>
                ))}
                {entry.trades.map((symbol) => (
                  <span key={symbol} className="tag tag-neutral">
                    {symbol}
                  </span>
                ))}
                <button
                  className="btn btn-ghost"
                  type="button"
                  style={{ marginLeft: 'auto' }}
                  onClick={() => setOpenEntry(isOpen ? null : i)}
                >
                  {isOpen ? 'Less' : 'Read more'}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="card elev-sm" style={{ padding: '16px 18px', gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 500 }}>Today's note</span>
          <textarea
            className="input"
            placeholder="What did you see, what did you do, and what will you do differently?"
            value={draftNote}
            onChange={(e) => {
              setDraftNote(e.target.value)
              setSaved(false)
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {MOOD_OPTIONS.map((m) => (
              <button
                key={m}
                type="button"
                className="btn btn-secondary"
                style={{
                  padding: '4px 10px',
                  fontSize: 12,
                  borderColor: mood === m ? 'var(--color-accent)' : 'var(--color-divider)',
                  color: mood === m ? 'var(--color-accent)' : MUTED_50,
                }}
                onClick={() => setMood(m)}
              >
                {m}
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-block" type="button" onClick={handleSaveNote}>
            <Check size={16} />
            {saved ? 'Saved' : 'Save note'}
          </button>
        </div>
        <div className="card elev-sm" style={{ padding: '16px 18px', gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 500 }}>Streak</span>
          <span style={{ fontSize: 26, fontWeight: 500 }}>{journalStreak}</span>
          <span style={{ fontSize: 12, color: MUTED_50 }}>{streakNote}</span>
        </div>
      </div>
    </div>
  )
}
