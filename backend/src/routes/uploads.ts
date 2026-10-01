import express from 'express'
import { requireAuth } from '../middleware/authMiddleware.ts'
import upload, { verifyImageContent } from '../middleware/upload.ts'
import { deleteUpload, uploadImage } from '../controllers/uploadController.ts'

const router = express.Router()

router.post(
    '/uploads',
    requireAuth,
    upload.single('imgSrc'),
    verifyImageContent,
    uploadImage,
)
router.delete('/uploads/:filename', requireAuth, deleteUpload)

export default router
