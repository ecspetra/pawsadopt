import express from 'express'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { validateQuery } from '../middleware/validate.ts'
import { getCurrentUserAdoptionRequestsQuery } from '../schemas/adoptionRequests.ts'
import { getCurrentUserAdoptionRequests } from '../controllers/userProfileController.ts'

const router = express.Router()

router.get(
    '/adoptionRequests/me',
    requireAuth,
    validateQuery(getCurrentUserAdoptionRequestsQuery),
    getCurrentUserAdoptionRequests,
)

export default router
