import express from 'express'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import { getCurrentUserAdoptionRequestsQuery } from '../schemas/adoptionRequests.ts'
import { getCurrentUserAdoptionRequests } from '../controllers/userProfileController.ts'
import { adoptionRequestSchema } from '@cat-shelter/shared'
import {
    deleteAdoptionRequest,
    editAdoptionRequest,
} from '../controllers/adoptionRequestsController.ts'

const router = express.Router()

router.get(
    '/adoptionRequests/me',
    requireAuth,
    validateQuery(getCurrentUserAdoptionRequestsQuery),
    getCurrentUserAdoptionRequests,
)
router.patch(
    '/adoptionRequests/me/:requestId',
    requireAuth,
    validateBody(adoptionRequestSchema),
    editAdoptionRequest,
)
router.delete(
    '/adoptionRequests/me/:requestId',
    requireAuth,
    deleteAdoptionRequest,
)

export default router
