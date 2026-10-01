import express from 'express'
import {
    addFavorite,
    deleteFavorite,
    getFavorite,
} from '../controllers/favoriteController.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'

const router = express.Router()

router.get('/favorite', requireAuth, getFavorite)
router.post('/favorite', requireAuth, addFavorite)
router.delete('/favorite/:id', requireAuth, deleteFavorite)

export default router
