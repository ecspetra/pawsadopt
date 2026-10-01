import fs from 'node:fs'
import path from 'node:path'
import type { NextFunction, Request, Response } from 'express'
import multer from 'multer'
import { fileTypeFromFile } from 'file-type'
import { getUserTmpDir, removeFile } from '../utils/uploads.ts'
import { IMAGE_MIME_TYPES, IMAGE_TYPE_ERROR, MAX_IMAGE_SIZE } from '../constants.ts'

// Files land in the user's tmp folder; POST /animals moves them to uploads/animals
// Extension comes from the validated MIME type, not the client's filename
const extensions: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // requireAuth runs before upload, so req.user is set
        const dir = getUserTmpDir(req.user!.id)
        fs.mkdirSync(dir, { recursive: true })
        cb(null, dir)
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extensions[file.mimetype]}`
        cb(null, uniqueName)
    },
})

const upload = multer({
    storage,
    limits: { fileSize: MAX_IMAGE_SIZE },
    fileFilter: (req, file, cb) => {
        if (IMAGE_MIME_TYPES.includes(file.mimetype)) {
            cb(null, true)
        } else {
            cb(new Error(IMAGE_TYPE_ERROR))
        }
    },
})

export default upload

// The MIME type multer checks is whatever the client sent, so look at the file's
// actual bytes. Runs after upload.single(), when the file is already on disk
export const verifyImageContent = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    if (!req.file) return next()

    const detected = await fileTypeFromFile(req.file.path)

    if (!detected || !IMAGE_MIME_TYPES.includes(detected.mime)) {
        await removeFile(req.file.path)
        return res.status(400).json({ error: IMAGE_TYPE_ERROR })
    }

    // A real image with the wrong label (e.g. a JPEG named .png): fix the extension
    if (detected.mime !== req.file.mimetype) {
        const newPath = req.file.path.replace(/\.\w+$/, extensions[detected.mime])
        await fs.promises.rename(req.file.path, newPath)
        req.file.path = newPath
        req.file.filename = path.basename(newPath)
        req.file.mimetype = detected.mime
    }

    next()
}
