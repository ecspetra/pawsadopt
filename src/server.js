import 'dotenv/config'
import express from 'express'
import { connectDB, disconnectDB } from './config/db.js'
import routes from './routes/routes.js'

connectDB()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(routes)

const PORT = 5001

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

process.on('unhandledRejection', (error) => {
    console.error('Unhandled Rejection:', error)
    server.close(async () => {
        await disconnectDB()
        process.exit(1)
    })
})

process.on('uncaughtException', async (error) => {
    console.error('Uncaught Exception:', error)
    await disconnectDB()
    process.exit(1)
})

process.on('SIGINT', async () => {
    console.error('SIGINT signal received, shutting down')
    server.close(async () => {
        await disconnectDB()
        process.exit(0)
    })
})
