import { Flask, Notebook, Plus } from '@phosphor-icons/react'
import { useAppData } from '../context/AppDataContext'
import EmptyState from './EmptyState'

export default function NoTradesEmptyState() {
  const { loadSampleTrades, openDialog } = useAppData()

  return (
    <EmptyState
      icon={<Notebook size={34} color="var(--color-accent)" />}
      heading="Nothing logged yet."
      body="Start with one trade — the ticker, your entry, and a sentence on what you saw. Everything else on this page is built from those notes."
      actions={
        <>
          <button className="btn btn-primary" type="button" onClick={openDialog}>
            <Plus size={16} />
            Log your first trade
          </button>
          <button className="btn btn-secondary" type="button" onClick={loadSampleTrades}>
            <Flask size={16} />
            Load sample trades
          </button>
        </>
      }
      steps={[
        { number: '01', title: 'Log the trade', description: 'Ticker, side, entry and exit. Fifteen seconds.' },
        { number: '02', title: 'Write the note', description: 'Why you took it, and how it felt while you held it.' },
        { number: '03', title: 'Read it back', description: 'Tags collect your habits. The stats just confirm them.' },
      ]}
    />
  )
}
