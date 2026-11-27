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

/** Uploaded files are user content: never let the browser run or sniff them. */
const setUploadSecurityHeaders = (res: ServerResponse) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox")
}

void connectDB()

const app = express()

app.disable('x-powered-by')
// Which X-Forwarded-* headers to believe (client IP for rate limits); see TRUST_PROXY.
app.set('trust proxy', env.trustProxy)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use('/api', routes)
app.use('/api', notFoundHandler)
app.use('/api', errorHandler)

// Only attached images are public; tmp uploads (and unknown paths) are not served.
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

// Client-side routing: serve the SPA for any other GET request.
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

/** Hourly housekeeping: stale tmp uploads and expired token rows. */
const runCleanup = async () => {
    try {
        const deletedFiles = await cleanupTmpUploads()
        if (deletedFiles > 0) {
            console.log(`Removed ${deletedFiles} unused uploaded file(s)`)
        }
    } catch (error) {
        console.error('Tmp uploads cleanup failed:', error)
    }

    try {
        const deletedRows = await deleteExpiredAuthRecords()
        if (deletedRows > 0) {
            console.log(`Removed ${deletedRows} expired token record(s)`)
        }
    } catch (error) {
        console.error('Expired tokens cleanup failed:', error)
    }
}

void runCleanup()
const cleanupTimer = setInterval(runCleanup, CLEANUP_INTERVAL_MS)

let isShuttingDown = false

/** Stops accepting connections, lets in-flight requests finish, then exits. */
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
