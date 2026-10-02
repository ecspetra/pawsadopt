import express from 'express'
import {
    deleteUser,
    forgotPassword,
    googleLogin,
    login,
    logout,
    me,
    resetPassword,
    signup,
    updatePassword,
    updateProfileImage,
    updateUser,
} from '../controllers/authController.ts'
import {
    forgotPasswordSchema,
    loginSchema,
    resetPasswordSchema,
    signupSchema,
    updatePasswordSchema,
    updateProfileImageSchema,
    updateUserSchema,
} from '../validators/auth.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody } from '../middleware/validate.ts'
import { passwordResetLimiter } from '../middleware/rateLimit.ts'

const router = express.Router()

router.post('/auth/google', googleLogin)
router.post('/auth/signup', validateBody(signupSchema), signup)
router.post('/auth/login', validateBody(loginSchema), login)
router.post('/auth/logout', logout)
router.post(
    '/auth/forgotPassword',
    passwordResetLimiter,
    validateBody(forgotPasswordSchema),
    forgotPassword,
)
router.post(
    '/auth/resetPassword',
    validateBody(resetPasswordSchema),
    resetPassword,
)
router.get('/auth/me', requireAuth, me)
router.patch(
    '/auth/me',
    requireAuth,
    validateBody(updateUserSchema),
    updateUser,
)
router.patch(
    '/auth/me/password',
    requireAuth,
    validateBody(updatePasswordSchema),
    updatePassword,
)
router.patch(
    '/auth/me/profileImage',
    requireAuth,
    validateBody(updateProfileImageSchema),
    updateProfileImage,
)
router.delete('/auth/me', requireAuth, deleteUser)

export default router
