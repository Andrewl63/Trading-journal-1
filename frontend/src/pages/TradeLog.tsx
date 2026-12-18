import { useState } from 'react'
import EditTradeDialog from '../components/EditTradeDialog'
import NoTradesEmptyState from '../components/NoTradesEmptyState'
import TradeDetailDialog from '../components/TradeDetailDialog'
import TradeTable from '../components/TradeTable'
import { useAppData } from '../context/AppDataContext'
import type { Trade } from '../lib/types'

export default function TradeLog() {
  const { trades } = useAppData()
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null)
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null)

  if (trades.length === 0) {
    return <NoTradesEmptyState />
  }

  return (
    <>
      <TradeTable trades={trades} onOpenTrade={setSelectedTrade} onEditTrade={setEditingTrade} />
      <TradeDetailDialog trade={selectedTrade} onClose={() => setSelectedTrade(null)} />
      {editingTrade && <EditTradeDialog key={editingTrade.id} trade={editingTrade} onClose={() => setEditingTrade(null)} />}
    </>
  )
}
