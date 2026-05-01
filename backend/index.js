const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const gameRoutes = require('./routes/gameRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Routes
app.use('/api/game', gameRoutes)

// Test route
app.get('/', (req, res) => {
    res.json({ message: 'Server is running' })
})

// Start server
const startServer = async () => {
    await connectDB()
    app.listen(process.env.PORT, () => {
        console.log(`Server running on port ${process.env.PORT} ✅`)
    })
}

startServer()