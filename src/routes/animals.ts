import express from 'express'
import { addAnimal, getAllAnimals } from '../controllers/animalController.ts'
import { requireAuth } from '../middleware/authMiddleware.ts'

const router = express.Router()

router.get('/animals', requireAuth, getAllAnimals)
router.post('/animals', requireAuth, addAnimal)

export default router
