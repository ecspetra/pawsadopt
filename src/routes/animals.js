import express from 'express'
import { addAnimal } from '../controllers/animalController.js'

const router = express.Router()

router.post('/animals', addAnimal)

export default router
