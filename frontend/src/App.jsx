import { useState } from 'react'
import Game from './components/Game'
import Leaderboard from './components/Leaderboard'

const App = () => {
    const [refresh, setRefresh] = useState(0)

    const handleGameWon = () => {
        setRefresh(prev => prev + 1)
    }

    return (
        <>
            <Game onGameWon={handleGameWon} />
            <Leaderboard refresh={refresh} />
        </>
    )
}

export default App