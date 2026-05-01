import { useState, useEffect } from 'react'
import { getLeaderboard } from '../services/api'
import styles from './Leaderboard.module.css'

const Leaderboard = ({ refresh }) => {
    const [scores, setScores] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchScores = async () => {
            try {
                const response = await getLeaderboard()
                setScores(response.data)
            } catch (error) {
                console.log('Failed to fetch leaderboard')
            }
            setLoading(false)
        }

        fetchScores()
    }, [refresh])

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>🏆 Leaderboard</h2>
            <p className={styles.subtitle}>Top 10 — fewest attempts wins</p>

            {loading ? (
                <p className={styles.loading}>Loading scores...</p>
            ) : scores.length === 0 ? (
                <p className={styles.empty}>No scores yet. Be the first to win!</p>
            ) : (
                <div className={styles.list}>
                    {scores.map((score, index) => (
                        <div key={score._id} className={styles.item}>
                            <span className={styles.rank}>
                                {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                            </span>
                            <span className={styles.name}>{score.playerName}</span>
                            <span className={styles.attempts}>{score.attempts} attempts</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default Leaderboard