import express from 'express'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'
import {
    deleteUser,
    getAdminStatistics,
    getAllAdoptionRequests,
    getAllUsers,
    updateUser,
} from '../controllers/adminController.ts'
import { validateQuery } from '../middleware/validate.ts'
import { getAllAdoptionRequestsQuery } from '../schemas/adoptionRequests.ts'

const router = express.Router()

router.get('/admin/users', requireAuth, requireAdmin, getAllUsers)
router.patch('/admin/users/:id', requireAuth, requireAdmin, updateUser)
router.delete('/admin/users/:id', requireAuth, requireAdmin, deleteUser)
router.get(
    '/admin/adoptionRequests',
    requireAuth,
    requireAdmin,
    validateQuery(getAllAdoptionRequestsQuery),
    getAllAdoptionRequests,
)

router.get('/admin/statistics', requireAuth, requireAdmin, getAdminStatistics)

export default router
