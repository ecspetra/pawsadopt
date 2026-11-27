import fs from 'node:fs/promises'
import path from 'node:path'
import type { RequestHandler } from 'express'
import multer from 'multer'
import { fileTypeFromFile } from 'file-type'
import {
    IMAGE_TYPE_ERROR,
    type ImageMimeType,
    isImageMimeType,
    MAX_IMAGE_SIZE,
} from '../constants.ts'
import { HttpError } from '../utils/httpError.ts'
import {
    createUploadFileName,
    getUserTmpDir,
    removeFile,
} from '../utils/uploads.ts'

/** Multipart field the client sends the image in. */
const IMAGE_FIELD_NAME = 'imgSrc'
const MAX_NON_FILE_FIELDS = 10

const IMAGE_EXTENSIONS: Record<ImageMimeType, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
}

const replaceExtension = (filePath: string, extension: string) => {
    const { dir, name } = path.parse(filePath)
    return path.join(dir, `${name}${extension}`)
}

const storage = multer.diskStorage({
    destination: (req, _file, cb) => {
        if (!req.user) {
            cb(new Error('Uploads require requireAuth'), '')
            return
        }

        const dir = getUserTmpDir(req.user.id)
        fs.mkdir(dir, { recursive: true }).then(
            () => cb(null, dir),
            (error: Error) => cb(error, dir),
        )
    },
    filename: (_req, file, cb) => {
        const extension = isImageMimeType(file.mimetype)
            ? IMAGE_EXTENSIONS[file.mimetype]
            : ''
        cb(null, createUploadFileName(extension))
    },
})

/** Accepts a single image (by declared type) in the `imgSrc` field into the user's tmp folder. */
export const imageUpload = multer({
    storage,
    limits: {
        fileSize: MAX_IMAGE_SIZE,
        files: 1,
        fields: MAX_NON_FILE_FIELDS,
    },
    fileFilter: (_req, file, cb) => {
        if (isImageMimeType(file.mimetype)) {
            cb(null, true)
        } else {
            cb(new HttpError(400, IMAGE_TYPE_ERROR))
        }
    },
}).single(IMAGE_FIELD_NAME)

/**
 * Checks the uploaded file's actual content (magic bytes), since the declared
 * MIME type is client-controlled. Fixes the extension when the two disagree.
 */
export const verifyImageContent: RequestHandler = async (req, _res, next) => {
    const file = req.file
    if (!file) {
        next()
        return
    }

    try {
        const detected = await fileTypeFromFile(file.path)

        if (!detected || !isImageMimeType(detected.mime)) {
            throw new HttpError(400, IMAGE_TYPE_ERROR)
        }

        if (detected.mime !== file.mimetype) {
            const newPath = replaceExtension(
                file.path,
                IMAGE_EXTENSIONS[detected.mime],
            )
            await fs.rename(file.path, newPath)
            file.path = newPath
            file.filename = path.basename(newPath)
            file.mimetype = detected.mime
        }
    } catch (error) {
        await removeFile(file.path)
        throw error
    }

    next()
}
