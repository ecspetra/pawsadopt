import express from 'express'
import adminRouter from './admin.ts'
import authRouter from './auth.ts'
import animalsRouter from './animals.ts'
import favoriteRouter from './favorite.ts'
import adoptionRequests from './userProfile.ts'
import uploadsRouter from './uploads.ts'

const router = express.Router()

router.use(adminRouter)
router.use(authRouter)
router.use(animalsRouter)
router.use(favoriteRouter)
router.use(adoptionRequests)
router.use(uploadsRouter)

export default router
