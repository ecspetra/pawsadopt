import express from 'express'
import adminRouter from './admin.ts'
import authRouter from './auth.ts'
import animalsRouter from './animals.ts'

const router = express.Router()

router.use(adminRouter)
router.use(authRouter)
router.use(animalsRouter)

export default router
