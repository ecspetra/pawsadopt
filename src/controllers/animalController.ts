import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'

const addAnimal = async (req: Request, res: Response) => {
    const body = req.body

    const {
        name,
        dateOfBirth,
        type,
        color,
        location,
        preferableFood,
        friendlyWithAnimals,
        friendlyWithGroups,
        description,
        isNeuteredOrSprayed,
        isPlayful,
    } = body

    const animal = await prisma.animal.create({
        data: {
            name: name,
            dateOfBirth: dateOfBirth,
            type: type,
            color: color,
            location: location,
            preferableFood: preferableFood,
            friendlyWithAnimals: friendlyWithAnimals,
            friendlyWithGroups: friendlyWithGroups,
            description: description,
            isNeuteredOrSprayed: isNeuteredOrSprayed,
            isPlayful: isPlayful,
            createdBy: req.user!.id,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            animal: {
                name: animal.name,
                dateOfBirth: animal.dateOfBirth,
                type: animal.type,
                color: animal.color,
                location: animal.location,
                preferableFood: animal.preferableFood,
                friendlyWithAnimals: animal.friendlyWithAnimals,
                friendlyWithGroups: animal.friendlyWithGroups,
                description: animal.description,
                isNeuteredOrSprayed: animal.isNeuteredOrSprayed,
                isPlayful: animal.isPlayful,
                createdBy: animal.createdBy,
            },
        },
    })
}

const getAnimal = async (req: Request<{ id: string }>, res: Response) => {
    const animalId = req.params.id

    const animal = await prisma.animal.findUnique({
        where: { id: animalId },
    })

    res.status(200).json({
        status: 'success',
        data: {
            animal,
        },
    })
}

const getAllAnimals = async (req: Request, res: Response) => {
    const animals = await prisma.animal.findMany()

    res.status(200).json({
        status: 'success',
        data: {
            animals,
        },
    })
}

const updateAnimal = async (req: Request<{ id: string }>, res: Response) => {
    const body = req.body
    const animalId = req.params.id

    const {
        name,
        dateOfBirth,
        type,
        color,
        location,
        preferableFood,
        friendlyWithAnimals,
        friendlyWithGroups,
        description,
        isNeuteredOrSprayed,
        isPlayful,
    } = body

    const updatedAnimal = await prisma.animal.update({
        where: {
            id: animalId,
        },
        data: {
            name: name,
            dateOfBirth: dateOfBirth,
            type: type,
            color: color,
            location: location,
            preferableFood: preferableFood,
            friendlyWithAnimals: friendlyWithAnimals,
            friendlyWithGroups: friendlyWithGroups,
            description: description,
            isNeuteredOrSprayed: isNeuteredOrSprayed,
            isPlayful: isPlayful,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            updatedAnimal,
        },
    })
}

const deleteAnimal = async (req: Request<{ id: string }>, res: Response) => {
    const animalId = req.params.id

    const deletedAnimal = await prisma.animal.delete({
        where: { id: animalId },
    })

    res.status(200).json({
        status: 'success',
        data: {
            deletedAnimal,
        },
    })
}

export { addAnimal, getAnimal, getAllAnimals, updateAnimal, deleteAnimal }
