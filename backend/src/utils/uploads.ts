import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export const UPLOADS_DIR = path.join(__dirname, '../../uploads')

export const TMP_DIR = path.join(UPLOADS_DIR, 'tmp')

export const USERS_DIR = path.join(UPLOADS_DIR, 'users')

export const TMP_FILE_MAX_AGE_MS = 6 * 60 * 60 * 1000

export const getUserTmpDir = (userId: string) => path.join(TMP_DIR, userId)

const UPLOAD_FILENAME = /^\d+-\d+\.\w+$/

export const removeFile = (filePath: string) => fs.rm(filePath, { force: true })

export const resolveTmpFile = async (
    userId: string,
    imgSrc: string,
): Promise<string | null> => {
    const fileName = path.basename(imgSrc)

    if (!UPLOAD_FILENAME.test(fileName)) return null

    const tmpPath = path.join(getUserTmpDir(userId), fileName)

    try {
        const stats = await fs.stat(tmpPath)
        return stats.isFile() ? tmpPath : null
    } catch {
        return null
    }
}

export const moveUpload = async (
    tmpPath: string,
    folder: 'animals' | 'users',
): Promise<string> => {
    const dir = path.join(UPLOADS_DIR, folder)
    await fs.mkdir(dir, { recursive: true })

    const fileName = path.basename(tmpPath)
    await fs.rename(tmpPath, path.join(dir, fileName))

    return `/uploads/${folder}/${fileName}`
}

export const cleanupTmpUploads = async (): Promise<number> => {
    let deletedCount = 0

    let userDirs: string[]

    try {
        userDirs = await fs.readdir(TMP_DIR)
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            return 0
        }

        throw error
    }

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

export const moveToAnimals = (tmpPath: string) => moveUpload(tmpPath, 'animals')
export const moveToUsers = (tmpPath: string) => moveUpload(tmpPath, 'users')
