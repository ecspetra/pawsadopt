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
    confirmEmailChange,
    requestEmailChange,
} from '../controllers/emailChangeController.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'
import {
    authLimiter,
    passwordResetLimiter,
    reauthLimiter,
} from '../middleware/rateLimit.ts'
import { validateBody } from '../middleware/validate.ts'
import {
    confirmEmailChangeSchema,
    forgotPasswordSchema,
    googleLoginSchema,
    loginSchema,
    requestEmailChangeSchema,
    resetPasswordSchema,
    signupSchema,
    updatePasswordSchema,
    updateProfileImageSchema,
    updateUserSchema,
} from '../validators/auth.ts'

const router = express.Router()

router.post(
    '/google',
    authLimiter,
    validateBody(googleLoginSchema),
    googleLogin,
)
router.post('/signup', authLimiter, validateBody(signupSchema), signup)
router.post('/login', authLimiter, validateBody(loginSchema), login)
router.post('/logout', logout)
router.post(
    '/forgotPassword',
    passwordResetLimiter,
    validateBody(forgotPasswordSchema),
    forgotPassword,
)
router.post(
    '/resetPassword',
    authLimiter,
    validateBody(resetPasswordSchema),
    resetPassword,
)
router.post(
    '/confirmEmail',
    authLimiter,
    validateBody(confirmEmailChangeSchema),
    confirmEmailChange,
)
router.get('/me', requireAuth, me)
router.patch('/me', requireAuth, validateBody(updateUserSchema), updateUser)
router.patch(
    '/me/password',
    requireAuth,
    reauthLimiter,
    validateBody(updatePasswordSchema),
    updatePassword,
)
router.post(
    '/me/email',
    requireAuth,
    reauthLimiter,
    validateBody(requestEmailChangeSchema),
    requestEmailChange,
)
router.patch(
    '/me/profileImage',
    requireAuth,
    validateBody(updateProfileImageSchema),
    updateProfileImage,
)
router.delete('/me', requireAuth, deleteUser)

export default router
