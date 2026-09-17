import express from 'express'
import { signup, login, logout, me } from '../controllers/authController.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'

const router = express.Router()

router.post('/auth/signup', signup)
router.post('/auth/login', login)
router.post('/auth/logout', logout)
router.get('/auth/me', requireAuth, me)

export default router
