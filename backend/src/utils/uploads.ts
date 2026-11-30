import { randomInt } from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { HttpError } from './httpError.ts'

export const PUBLIC_UPLOAD_FOLDERS = ['animals', 'users'] as const

export type UploadFolder = (typeof PUBLIC_UPLOAD_FOLDERS)[number]

export const UPLOADS_DIR = path.join(import.meta.dirname, '../../uploads')
export const UPLOADS_URL_PATH = '/uploads'

const TMP_FOLDER = 'tmp'
const TMP_DIR = path.join(UPLOADS_DIR, TMP_FOLDER)
export const TMP_UPLOADS_URL_PREFIX = `${UPLOADS_URL_PATH}/${TMP_FOLDER}/`

const TMP_FILE_MAX_AGE_MS = 6 * 60 * 60 * 1000
const MAX_RANDOM_SUFFIX = 1e9

const UPLOAD_FILE_NAME = /^\d+-\d+\.\w+$/

export const getUserTmpDir = (userId: string) => path.join(TMP_DIR, userId)

export const getTmpUploadUrl = (userId: string, fileName: string) =>
    `${TMP_UPLOADS_URL_PREFIX}${userId}/${fileName}`

export const createUploadFileName = (extension: string) =>
    `${Date.now()}-${randomInt(MAX_RANDOM_SUFFIX)}${extension}`

export const removeFile = (filePath: string) => fs.rm(filePath, { force: true })

export const removeUserTmpDir = (userId: string) =>
    fs.rm(getUserTmpDir(userId), { recursive: true, force: true })

export const resolveTmpFile = async (
    userId: string,
    imgSrc: string,
): Promise<string | null> => {
    const fileName = path.basename(imgSrc)

    if (!UPLOAD_FILE_NAME.test(fileName)) return null

    const tmpPath = path.join(getUserTmpDir(userId), fileName)

    try {
        const stats = await fs.stat(tmpPath)
        return stats.isFile() ? tmpPath : null
    } catch {
        return null
    }
}

export const requireTmpFile = async (
    userId: string,
    imgSrc: string,
): Promise<string> => {
    const tmpPath = await resolveTmpFile(userId, imgSrc)

    if (!tmpPath) {
        throw new HttpError(400, 'Image not found', [
            { path: 'imgSrc', message: 'Upload the photo again, please' },
        ])
    }

    return tmpPath
}

export const moveUpload = async (
    tmpPath: string,
    folder: UploadFolder,
): Promise<string> => {
    const dir = path.join(UPLOADS_DIR, folder)
    await fs.mkdir(dir, { recursive: true })

    const fileName = path.basename(tmpPath)
    await fs.rename(tmpPath, path.join(dir, fileName))

    return `${UPLOADS_URL_PATH}/${folder}/${fileName}`
}

export const removeStoredUpload = async (
    publicUrl: string,
    folder: UploadFolder,
): Promise<void> => {
    if (!publicUrl.startsWith(`${UPLOADS_URL_PATH}/${folder}/`)) return

    const fileName = path.basename(publicUrl)
    if (!UPLOAD_FILE_NAME.test(fileName)) return

    await removeFile(path.join(UPLOADS_DIR, folder, fileName))
}

export const cleanupTmpUploads = async (): Promise<number> => {
    let userDirs: string[]

    try {
        userDirs = await fs.readdir(TMP_DIR)
    } catch (error) {
        if (isErrnoException(error) && error.code === 'ENOENT') return 0
        throw error
    }

    let deletedCount = 0

    for (const userDir of userDirs) {
        const userTmpDir = path.join(TMP_DIR, userDir)

        let files: string[]
        try {
            files = await fs.readdir(userTmpDir)
        } catch {
            continue
        }

        for (const file of files) {
            const filePath = path.join(userTmpDir, file)

            try {
                const stats = await fs.stat(filePath)

                if (Date.now() - stats.mtimeMs > TMP_FILE_MAX_AGE_MS) {
                    await removeFile(filePath)
                    deletedCount++
                }
            } catch {
                continue
            }
        }
    }

    return deletedCount
}

const isErrnoException = (error: unknown): error is NodeJS.ErrnoException =>
    error instanceof Error && 'code' in error
