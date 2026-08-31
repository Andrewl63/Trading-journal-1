import { useState } from 'react'
import NoTradesEmptyState from '../components/NoTradesEmptyState'
import TradeDetailDialog from '../components/TradeDetailDialog'
import TradeTable from '../components/TradeTable'
import { useAppData } from '../context/AppDataContext'
import type { Trade } from '../lib/types'

export default function TradeLog() {
  const { trades } = useAppData()
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null)

  if (trades.length === 0) {
    return <NoTradesEmptyState />
  }

  return (
    <>
      <TradeTable trades={trades} onOpenTrade={setSelectedTrade} />
      <TradeDetailDialog trade={selectedTrade} onClose={() => setSelectedTrade(null)} />
    </>
  )
}
