import express from 'express'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import {
    adoptionRequestSchema,
    getAllAdoptionRequestsQuery,
} from '../validators/adoptionRequests.ts'
import {
    deleteAdoptionRequest,
    editAdoptionRequest,
    getMyAdoptionRequests,
} from '../controllers/adoptionRequestsController.ts'

const router = express.Router()

router.get(
    '/adoptionRequests/me',
    requireAuth,
    validateQuery(getAllAdoptionRequestsQuery),
    getMyAdoptionRequests,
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
