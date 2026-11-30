import path from 'node:path'
import type { ServerResponse } from 'node:http'
import cookieParser from 'cookie-parser'
import express from 'express'
import { connectDB, disconnectDB } from './config/db.ts'
import { env } from './config/env.ts'
import { errorHandler, notFoundHandler } from './middleware/errorHandler.ts'
import routes from './routes/routes.ts'
import { deleteExpiredAuthRecords } from './utils/sessions.ts'
import {
    cleanupTmpUploads,
    PUBLIC_UPLOAD_FOLDERS,
    UPLOADS_DIR,
    UPLOADS_URL_PATH,
} from './utils/uploads.ts'

const FRONTEND_DIST_DIR = path.join(import.meta.dirname, '../../frontend/dist')
const CLEANUP_INTERVAL_MS = 60 * 60 * 1000
const SHUTDOWN_TIMEOUT_MS = 10_000

const setUploadSecurityHeaders = (res: ServerResponse) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox")
}

void connectDB()

const app = express()

app.disable('x-powered-by')
app.set('trust proxy', env.trustProxy)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use('/api', routes)
app.use('/api', notFoundHandler)
app.use('/api', errorHandler)

for (const folder of PUBLIC_UPLOAD_FOLDERS) {
    app.use(
        `${UPLOADS_URL_PATH}/${folder}`,
        express.static(path.join(UPLOADS_DIR, folder), {
            setHeaders: setUploadSecurityHeaders,
        }),
    )
}
app.use(UPLOADS_URL_PATH, (_req, res) => {
    res.sendStatus(404)
})

app.use(express.static(FRONTEND_DIST_DIR))

app.use((req, res, next) => {
    if (req.method !== 'GET') {
        next()
        return
    }
    res.sendFile(path.join(FRONTEND_DIST_DIR, 'index.html'))
})

const server = app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`)
})

const CLEANUP_TASKS = [
    {
        name: 'Tmp uploads',
        run: cleanupTmpUploads,
        item: 'unused uploaded file(s)',
    },
    {
        name: 'Expired tokens',
        run: deleteExpiredAuthRecords,
        item: 'expired token record(s)',
    },
]

const runCleanup = async () => {
    for (const { name, run, item } of CLEANUP_TASKS) {
        try {
            const removed = await run()
            if (removed > 0) console.log(`Removed ${removed} ${item}`)
        } catch (error) {
            console.error(`${name} cleanup failed:`, error)
        }
    }
}

void runCleanup()
const cleanupTimer = setInterval(runCleanup, CLEANUP_INTERVAL_MS)

let isShuttingDown = false

const shutdown = (exitCode: number) => {
    if (isShuttingDown) return
    isShuttingDown = true

    clearInterval(cleanupTimer)
    setTimeout(() => process.exit(exitCode), SHUTDOWN_TIMEOUT_MS).unref()

    server.close(() => {
        disconnectDB()
            .catch((error: unknown) =>
                console.error('Failed to disconnect from database:', error),
            )
            .finally(() => process.exit(exitCode))
    })
}

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => {
        console.log(`${signal} received, shutting down`)
        shutdown(0)
    })
}

process.on('unhandledRejection', (reason) => {
    console.error('Unhandled rejection:', reason)
    shutdown(1)
})

process.on('uncaughtException', (error) => {
    console.error('Uncaught exception:', error)
    shutdown(1)
})
