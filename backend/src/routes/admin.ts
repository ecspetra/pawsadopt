import express from 'express'
import {
    getAdminStatistics,
    getAllUsers,
} from '../controllers/adminController.ts'
import {
    answerAdoptionRequest,
    getAllAdoptionRequests,
} from '../controllers/adoptionRequestsController.ts'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import {
    answerAdoptionRequestSchema,
    getAllAdoptionRequestsQuery,
} from '../validators/adoptionRequests.ts'

const router = express.Router()

router.use(requireAuth, requireAdmin)

router.get('/users', getAllUsers)
router.get(
    '/adoptionRequests',
    validateQuery(getAllAdoptionRequestsQuery),
    getAllAdoptionRequests,
)
router.patch(
    '/adoptionRequests/:requestId',
    validateBody(answerAdoptionRequestSchema),
    answerAdoptionRequest,
)
router.get('/statistics', getAdminStatistics)

export default router
