import express from 'express'
import {
    deleteAdoptionRequest,
    editAdoptionRequest,
    getMyAdoptionRequests,
} from '../controllers/adoptionRequestsController.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import {
    adoptionRequestSchema,
    getAllAdoptionRequestsQuery,
} from '../validators/adoptionRequests.ts'

/** The current user's own adoption requests (mounted at `/adoptionRequests`). */
const router = express.Router()

router.use(requireAuth)

router.get(
    '/me',
    validateQuery(getAllAdoptionRequestsQuery),
    getMyAdoptionRequests,
)
router.patch(
    '/me/:requestId',
    validateBody(adoptionRequestSchema),
    editAdoptionRequest,
)
router.delete('/me/:requestId', deleteAdoptionRequest)

export default router
