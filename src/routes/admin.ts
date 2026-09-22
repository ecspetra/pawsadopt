import express from 'express'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'
import {
    getAdminStatistics,
    getAllAdoptionRequests,
    getAllUsers,
} from '../controllers/adminController.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import { getAllAdoptionRequestsQuery } from '../schemas/adoptionRequests.ts'
import { answerAdoptionRequestSchema } from '@cat-shelter/shared'
import { answerAdoptionRequest } from '../controllers/adoptionRequestsController.ts'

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
