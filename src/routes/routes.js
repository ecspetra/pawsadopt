import express from 'express'
import adminRouter from './admin.js'
import authRouter from './auth.js'
import animalsRouter from './animals.js'

const router = express.Router()

router.use(adminRouter)
router.use(authRouter)
router.use(animalsRouter)

export default router
