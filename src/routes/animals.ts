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
import { parseMultipartFields } from '../middleware/multipart.ts'
import { validateBody, validateQuery } from '../middleware/validate.ts'
import { getAllAnimalsQuery, getAnimalsCountQuery } from '../schemas/animal.ts'
import {
    addAnimalSchema,
    adoptionRequestSchema,
    answerAdoptionRequestSchema,
    updateAnimalSchema,
} from '@cat-shelter/shared'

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
    parseMultipartFields({
        price: 'number',
        preferableFood: 'json',
        friendlyWithAnimals: 'json',
        friendlyWithGroups: 'json',
        isNeuteredOrSprayed: 'boolean',
        isPlayful: 'boolean',
    }),
    validateBody(addAnimalSchema),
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
    validateBody(adoptionRequestSchema),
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
    validateBody(answerAdoptionRequestSchema),
    answerAdoptionRequest,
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
