import fs from 'node:fs'
import path from 'node:path'
import type { NextFunction, Request, Response } from 'express'
import multer from 'multer'
import { fileTypeFromFile } from 'file-type'
import { getUserTmpDir, removeFile } from '../utils/uploads.ts'
import {
    IMAGE_MIME_TYPES,
    IMAGE_TYPE_ERROR,
    MAX_IMAGE_SIZE,
} from '../constants.ts'

const extensions: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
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

    if (detected.mime !== req.file.mimetype) {
        const newPath = req.file.path.replace(
            /\.\w+$/,
            extensions[detected.mime],
        )
        await fs.promises.rename(req.file.path, newPath)
        req.file.path = newPath
        req.file.filename = path.basename(newPath)
        req.file.mimetype = detected.mime
    }

    next()
}
