import express from 'express'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'
import {
    deleteUser,
    getAllAdoptionRequests,
    getAllUsers,
    updateUser,
} from '../controllers/adminController.ts'

const router = express.Router()

router.get('/admin/users', requireAuth, requireAdmin, getAllUsers)
router.patch('/admin/users/:id', requireAuth, requireAdmin, updateUser)
router.delete('/admin/users/:id', requireAuth, requireAdmin, deleteUser)
router.get(
    '/admin/adoptions',
    requireAuth,
    requireAdmin,
    getAllAdoptionRequests,
)

export default router
