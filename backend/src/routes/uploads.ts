import express from 'express'
import { deleteUpload, uploadImage } from '../controllers/uploadController.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { uploadLimiter } from '../middleware/rateLimit.ts'
import { imageUpload, verifyImageContent } from '../middleware/upload.ts'

const router = express.Router()

router.use(requireAuth)

router.post('/', uploadLimiter, imageUpload, verifyImageContent, uploadImage)
router.delete('/:filename', deleteUpload)

export default router
