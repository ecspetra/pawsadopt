import express from 'express'
import {
    addFavorite,
    deleteFavorite,
    getFavorite,
} from '../controllers/favoriteController.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody } from '../middleware/validate.ts'
import { addFavoriteSchema } from '../validators/favorites.ts'

const router = express.Router()

router.use(requireAuth)

router.get('/', getFavorite)
router.post('/', validateBody(addFavoriteSchema), addFavorite)
router.delete('/:id', deleteFavorite)

export default router
