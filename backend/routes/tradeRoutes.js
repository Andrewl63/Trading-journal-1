const express = require('express')
const { requireAuth } = require('../middleware/authMiddleware')
const { listTrades, createTrade, deleteTrade } = require('../controllers/tradeController')

const router = express.Router()

router.use(requireAuth)
router.get('/', listTrades)
router.post('/', createTrade)
router.delete('/:id', deleteTrade)

module.exports = router
