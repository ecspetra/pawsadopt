import express from 'express'
import {
    addAnimal,
    deleteAnimal,
    getAllAnimals,
    getAnimal,
    updateAnimal,
} from '../controllers/animalController.ts'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'

const router = express.Router()

router.get('/animals', requireAuth, getAllAnimals)
router.post('/animals', requireAuth, addAnimal)
router.get('/animals/:id', requireAuth, getAnimal)
router.patch('/animals/:id', requireAuth, requireAdmin, updateAnimal)
router.delete('/animals/:id', requireAuth, requireAdmin, deleteAnimal)

export default router
