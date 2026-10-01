import 'dotenv/config'
import type { NextFunction, Request, Response } from 'express'
import express from 'express'
import cookieParser from 'cookie-parser'
import multer from 'multer'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { connectDB, disconnectDB } from './config/db.ts'
import routes from './routes/routes.ts'
import { cleanupTmpUploads } from './utils/uploads.ts'
import { IMAGE_TYPE_ERROR } from './constants.ts'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const frontendDist = path.join(__dirname, '../../frontend/dist')
const uploadsDir = path.join(__dirname, '../uploads')

connectDB()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.set('trust proxy', 1)

app.use('/api', routes)

// Unknown API routes get a JSON 404 instead of falling through to index.html below
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Not found' })
})

app.use('/uploads', express.static(uploadsDir))

app.use(express.static(frontendDist))

app.use((req, res, next) => {
    if (req.method !== 'GET') return next()
    res.sendFile(path.join(frontendDist, 'index.html'))
})

app.use(
    '/api',
    (error: Error, req: Request, res: Response, next: NextFunction) => {
        if (
            error instanceof multer.MulterError ||
            error.message === IMAGE_TYPE_ERROR
        ) {
            return res.status(400).json({ error: error.message })
        }
        console.error(error)
        const isProd = process.env.NODE_ENV === 'production'
        res.status(500).json({
            error: 'Internal server error',
            ...(isProd ? {} : { message: error.message, stack: error.stack }),
        })
    },
)

const PORT = Number(process.env.PORT) || 5001

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

const CLEANUP_INTERVAL_MS = 60 * 60 * 1000

const runTmpCleanup = async () => {
    try {
        const deletedCount = await cleanupTmpUploads()
        if (deletedCount > 0) {
            console.log(`Removed ${deletedCount} unused uploaded file(s)`)
        }
    } catch (error) {
        console.error('Tmp uploads cleanup failed:', error)
    }
}

// Run once on start to clear what's left from the previous run, then every hour
runTmpCleanup()
const cleanupTimer = setInterval(runTmpCleanup, CLEANUP_INTERVAL_MS)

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
    clearInterval(cleanupTimer)
    server.close(async () => {
        await disconnectDB()
        process.exit(0)
    })
})
