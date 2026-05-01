import axios from 'axios'

const BASE_URL = 'http://localhost:5000/api/game'

// Start a new game
export const startNewGame = (sessionId) => {
    return axios.get(`${BASE_URL}/new-game?sessionId=${sessionId}`)
}

// Make a guess
export const makeGuess = (sessionId, guess, playerName) => {
    return axios.post(`${BASE_URL}/guess`, {
        sessionId,
        guess,
        playerName
    })
}

// Get leaderboard
export const getLeaderboard = () => {
    return axios.get(`${BASE_URL}/leaderboard`)
}