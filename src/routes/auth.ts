import express from 'express'
import {
    deleteUser,
    login,
    logout,
    me,
    signup,
    updateUser,
} from '../controllers/authController.ts'
import {
    loginSchema,
    signupSchema,
    updateUserSchema,
} from '@cat-shelter/shared'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody } from '../middleware/validate.ts'

const router = express.Router()

router.post('/auth/signup', validateBody(signupSchema), signup)
router.post('/auth/login', validateBody(loginSchema), login)
router.post('/auth/logout', logout)
router.get('/auth/me', requireAuth, me)
router.patch(
    '/auth/me',
    requireAuth,
    validateBody(updateUserSchema),
    updateUser,
)
router.delete('/auth/me', requireAuth, deleteUser)

export default router
