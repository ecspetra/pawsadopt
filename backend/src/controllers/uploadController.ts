import type { Request, Response } from 'express'
import { removeFile, resolveTmpFile } from '../utils/uploads.ts'

export const uploadImage = async (req: Request, res: Response) => {
    if (!req.file) {
        return res.status(400).json({
            error: 'Image is required',
        })
    } else {
        const imgSrc = `/uploads/tmp/${req.user!.id}/${req.file.filename}`

        res.status(201).json({
            status: 'success',
            data: { imgSrc },
        })
    }
}

export const deleteUpload = async (
    req: Request<{ filename: string }>,
    res: Response,
) => {
    const filePath = await resolveTmpFile(req.user!.id, req.params.filename)

    if (!filePath) {
        return res.status(404).json({
            error: 'File not found',
        })
    }

    await removeFile(filePath)
    res.status(204).end()
}
