import type { RequestHandler } from 'express'
import { getAuthUser } from '../middleware/authMiddleware.ts'
import { HttpError } from '../utils/httpError.ts'
import { sendSuccess } from '../utils/response.ts'
import {
    getTmpUploadUrl,
    removeFile,
    resolveTmpFile,
} from '../utils/uploads.ts'

export const uploadImage: RequestHandler = (req, res) => {
    if (!req.file) throw new HttpError(400, 'Image is required')

    const imgSrc = getTmpUploadUrl(getAuthUser(req).id, req.file.filename)

    sendSuccess(res, { imgSrc }, 201)
}

export const deleteUpload: RequestHandler<{ filename: string }> = async (
    req,
    res,
) => {
    const filePath = await resolveTmpFile(
        getAuthUser(req).id,
        req.params.filename,
    )

    if (!filePath) throw new HttpError(404, 'File not found')

    await removeFile(filePath)
    res.status(204).end()
}
