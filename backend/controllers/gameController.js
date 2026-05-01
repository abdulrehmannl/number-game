const Score = require('../models/Score')

// Store active games in memory
// key = sessionId, value = { secret, attempts }
const activeGames = {}

// Generate random number between min and max
const randomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

// START A NEW GAME
const newGame = (req, res) => {
    const sessionId = req.query.sessionId

    activeGames[sessionId] = {
        secret: randomNumber(1, 100),
        attempts: 0
    }

    res.json({ message: 'New game started! Guess a number between 1 and 100 🎮' })
}

// HANDLE A GUESS
const makeGuess = (req, res) => {
    const { sessionId, guess, playerName } = req.body

    // Check if game exists
    if (!activeGames[sessionId]) {
        return res.status(400).json({ message: 'No active game found. Start a new game first!' })
    }

    const game = activeGames[sessionId]
    const number = parseInt(guess)

    // Increment attempts
    game.attempts++

    // Compare guess to secret — same logic as Python!
    if (number > game.secret) {
        return res.json({ hint: 'too_high', attempts: game.attempts })
    } else if (number < game.secret) {
        return res.json({ hint: 'too_low', attempts: game.attempts })
    } else {
        // Correct guess — save score to MongoDB
        Score.create({ playerName, attempts: game.attempts })

        // Delete game from memory
        delete activeGames[sessionId]

        return res.json({
            hint: 'correct',
            attempts: game.attempts,
            message: `🎉 Correct! You got it in ${game.attempts} attempts!`
        })
    }
}

// GET LEADERBOARD
const getLeaderboard = async (req, res) => {
    try {
        const scores = await Score.find()
            .sort({ attempts: 1 })
            .limit(10)

        res.json(scores)
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch leaderboard' })
    }
}

module.exports = { newGame, makeGuess, getLeaderboard }