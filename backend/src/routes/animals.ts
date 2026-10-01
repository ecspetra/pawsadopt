import express from 'express'
import {
    addAnimal,
    applyToAdopt,
    deleteAnimal,
    getAllAnimals,
    getAnimal,
    getAnimalsCount,
    updateAnimal,
} from '../controllers/animalController.ts'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import {
    addAnimalSchema,
    getAllAnimalsQuery,
    getAnimalsCountQuery,
    updateAnimalSchema,
} from '../validators/animals.ts'
import { adoptionRequestSchema } from '../validators/adoptionRequests.ts'

const router = express.Router()

router.get(
    '/animals',
    requireAuth,
    validateQuery(getAllAnimalsQuery),
    getAllAnimals,
)
router.post('/animals', requireAuth, validateBody(addAnimalSchema), addAnimal)
router.get(
    '/animals/count',
    requireAuth,
    validateQuery(getAnimalsCountQuery),
    getAnimalsCount,
)
router.get('/animals/:id', requireAuth, getAnimal)
router.post(
    '/animals/:id/adoptionRequests',
    requireAuth,
    validateBody(adoptionRequestSchema),
    applyToAdopt,
)
router.patch(
    '/animals/:id',
    requireAuth,
    requireAdmin,
    validateBody(updateAnimalSchema),
    updateAnimal,
)
router.delete('/animals/:id', requireAuth, requireAdmin, deleteAnimal)

export default router
