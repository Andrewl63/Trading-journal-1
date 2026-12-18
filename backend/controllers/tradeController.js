const prisma = require('../config/db')

async function listTrades(req, res) {
  const trades = await prisma.trade.findMany({
    where: { userId: req.userId },
    orderBy: { date: 'desc' },
  })
  res.json(trades)
}

async function createTrade(req, res) {
  const { date, time, symbol, contract, side, qty, entry, exit, pl, r, setup, hold, note } = req.body

  if (!symbol || !side || qty == null || entry == null || exit == null) {
    return res.status(400).json({ error: 'symbol, side, qty, entry, and exit are required' })
  }

  const trade = await prisma.trade.create({
    data: {
      userId: req.userId,
      date,
      time,
      symbol,
      contract: contract || '',
      side,
      qty,
      entry,
      exit,
      pl,
      r,
      setup: setup || 'Unlabelled',
      hold,
      note: note || '',
    },
  })

  res.status(201).json(trade)
}

async function updateTrade(req, res) {
  const { id } = req.params
  const { date, time, symbol, contract, side, qty, entry, exit, pl, r, setup, hold, note } = req.body

  const existing = await prisma.trade.findFirst({
    where: { id, userId: req.userId },
  })

  if (!existing) {
    return res.status(404).json({ error: 'Trade not found' })
  }

  const trade = await prisma.trade.update({
    where: { id },
    data: { date, time, symbol, contract, side, qty, entry, exit, pl, r, setup, hold, note },
  })

  res.json(trade)
}

async function deleteTrade(req, res) {
  const { id } = req.params

  const { count } = await prisma.trade.deleteMany({
    where: { id, userId: req.userId },
  })

  if (count === 0) {
    return res.status(404).json({ error: 'Trade not found' })
  }

  res.status(204).end()
}

module.exports = { listTrades, createTrade, updateTrade, deleteTrade }
