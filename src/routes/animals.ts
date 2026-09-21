import express from 'express'
import {
    addAnimal,
    answerAdoptionRequest,
    applyToAdopt,
    deleteAnimal,
    getAllAnimals,
    getAnimal,
    getAnimalsCount,
    removeAdoptionRequest,
    updateAnimal,
} from '../controllers/animalController.ts'
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.ts'
import upload from '../middleware/upload.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import {
    addAnimalBody,
    applyToAdoptBody,
    getAllAnimalsQuery,
    getAnimalsCountQuery,
    updateAnimalBody,
} from '../schemas/animal.ts'

const router = express.Router()

router.get(
    '/animals',
    requireAuth,
    validateQuery(getAllAnimalsQuery),
    getAllAnimals,
)
router.post(
    '/animals',
    requireAuth,
    upload.single('image'),
    validateBody(addAnimalBody),
    addAnimal,
)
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
    validateBody(applyToAdoptBody),
    applyToAdopt,
)
router.delete(
    '/animals/:id/adoptionRequests/:requestId',
    requireAuth,
    removeAdoptionRequest,
)
router.patch(
    '/animals/:id/adoptionRequests/:requestId',
    requireAuth,
    requireAdmin,
    answerAdoptionRequest,
)
router.patch(
    '/animals/:id',
    requireAuth,
    requireAdmin,
    validateBody(updateAnimalBody),
    updateAnimal,
)
router.delete('/animals/:id', requireAuth, requireAdmin, deleteAnimal)

export default router
