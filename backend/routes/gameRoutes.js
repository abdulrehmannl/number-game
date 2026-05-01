const express = require('express')
const router = express.Router()
const { newGame, makeGuess, getLeaderboard } = require('../controllers/gameController')

router.get('/new-game', newGame)
router.post('/guess', makeGuess)
router.get('/leaderboard', getLeaderboard)

module.exports = router