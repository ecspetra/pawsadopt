import express from 'express'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'
import {
    getAdminStatistics,
    getAllUsers,
} from '../controllers/adminController.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import {
    answerAdoptionRequestSchema,
    getAllAdoptionRequestsQuery,
} from '../validators/adoptionRequests.ts'
import {
    answerAdoptionRequest,
    getAllAdoptionRequests,
} from '../controllers/adoptionRequestsController.ts'

const router = express.Router()

router.get('/admin/users', requireAuth, requireAdmin, getAllUsers)
router.get(
    '/admin/adoptionRequests',
    requireAuth,
    requireAdmin,
    validateQuery(getAllAdoptionRequestsQuery),
    getAllAdoptionRequests,
)
router.patch(
    '/admin/adoptionRequests/:requestId',
    requireAuth,
    requireAdmin,
    validateBody(answerAdoptionRequestSchema),
    answerAdoptionRequest,
)
router.get('/admin/statistics', requireAuth, requireAdmin, getAdminStatistics)

export default router
