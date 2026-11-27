import express from 'express'
import adminRouter from './admin.ts'
import animalsRouter from './animals.ts'
import authRouter from './auth.ts'
import favoriteRouter from './favorite.ts'
import uploadsRouter from './uploads.ts'
import userProfileRouter from './userProfile.ts'

const router = express.Router()

router.use('/admin', adminRouter)
router.use('/auth', authRouter)
router.use('/animals', animalsRouter)
router.use('/favorite', favoriteRouter)
router.use('/adoptionRequests', userProfileRouter)
router.use('/uploads', uploadsRouter)

export default router
