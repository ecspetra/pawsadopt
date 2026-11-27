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
import { adoptionRequestSchema } from '../validators/adoptionRequests.ts'
import {
    addAnimalSchema,
    getAllAnimalsQuery,
    getAnimalsCountQuery,
    updateAnimalSchema,
} from '../validators/animals.ts'

const router = express.Router()

router.use(requireAuth)

router.get('/', validateQuery(getAllAnimalsQuery), getAllAnimals)
router.post('/', requireAdmin, validateBody(addAnimalSchema), addAnimal)
router.get('/count', validateQuery(getAnimalsCountQuery), getAnimalsCount)
router.get('/:id', getAnimal)
router.post(
    '/:id/adoptionRequests',
    validateBody(adoptionRequestSchema),
    applyToAdopt,
)
router.patch(
    '/:id',
    requireAdmin,
    validateBody(updateAnimalSchema),
    updateAnimal,
)
router.delete('/:id', requireAdmin, deleteAnimal)

export default router
