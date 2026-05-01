import { useState, useEffect } from 'react'
import { startNewGame, makeGuess } from '../services/api'
import styles from './Game.module.css'

const generateSessionId = () => {
    return Math.random().toString(36).substring(2, 15)
}

const Game = ({ onGameWon }) => {
    const [sessionId] = useState(generateSessionId)
    const [guess, setGuess] = useState('')
    const [playerName, setPlayerName] = useState('')
    const [hint, setHint] = useState('')
    const [attempts, setAttempts] = useState(0)
    const [gameOver, setGameOver] = useState(false)
    const [gameStarted, setGameStarted] = useState(false)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')

    // Start game on mount
    useEffect(() => {
        startNewGame(sessionId)
    }, [sessionId])

    const handleStartGame = async () => {
        if (!playerName.trim()) {
            setMessage('Please enter your name first!')
            return
        }
        setLoading(true)
        await startNewGame(sessionId)
        setGameStarted(true)
        setHint('')
        setAttempts(0)
        setGameOver(false)
        setGuess('')
        setMessage('')
        setLoading(false)
    }

    const handleGuess = async () => {
        if (!guess) {
            setMessage('Please enter a guess!')
            return
        }

        const number = parseInt(guess)

        if (isNaN(number) || number < 1 || number > 100) {
            setMessage('Please enter a number between 1 and 100!')
            return
        }

        setLoading(true)

        try {
            const response = await makeGuess(sessionId, number, playerName)
            const data = response.data

            setAttempts(data.attempts)

            if (data.hint === 'too_high') {
                setHint('📈 Too High! Go lower.')
                setMessage('')
            } else if (data.hint === 'too_low') {
                setHint('📉 Too Low! Go higher.')
                setMessage('')
            } else if (data.hint === 'correct') {
                setHint('')
                setGameOver(true)
                setMessage(data.message)
                onGameWon()
            }
        } catch (error) {
            setMessage('Something went wrong. Try again!')
        }

        setGuess('')
        setLoading(false)
    }

    // Allow pressing Enter to submit guess
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleGuess()
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>🎯 Number Guessing Game</h1>
            <p className={styles.subtitle}>Guess a number between 1 and 100</p>

            {/* Player name input */}
            {!gameStarted && (
                <div className={styles.nameSection}>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        className={styles.input}
                    />
                    <button
                        onClick={handleStartGame}
                        className={styles.button}
                        disabled={loading}
                    >
                        Start Game 🚀
                    </button>
                </div>
            )}

            {/* Game section */}
            {gameStarted && !gameOver && (
                <div className={styles.gameSection}>
                    <p className={styles.playerName}>Playing as: <span>{playerName}</span></p>
                    <p className={styles.attempts}>Attempts: <span>{attempts}</span></p>

                    {hint && <p className={styles.hint}>{hint}</p>}

                    <div className={styles.inputRow}>
                        <input
                            type="number"
                            placeholder="Your guess..."
                            value={guess}
                            onChange={(e) => setGuess(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className={styles.input}
                            min="1"
                            max="100"
                            disabled={loading}
                        />
                        <button
                            onClick={handleGuess}
                            className={styles.button}
                            disabled={loading}
                        >
                            {loading ? 'Checking...' : 'Guess! 🎲'}
                        </button>
                    </div>
                </div>
            )}

            {/* Win section */}
            {gameOver && (
                <div className={styles.winSection}>
                    <p className={styles.winMessage}>{message}</p>
                    <button
                        onClick={handleStartGame}
                        className={styles.button}
                    >
                        Play Again 🔄
                    </button>
                </div>
            )}

            {/* Error/info message */}
            {message && !gameOver && (
                <p className={styles.message}>{message}</p>
            )}
        </div>
    )
}

export default Game