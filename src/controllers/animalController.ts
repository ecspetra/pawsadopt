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

const getAllAnimals = async (req: Request, res: Response) => {
    const animals = await prisma.animal.findMany()

    res.status(200).json({
        status: 'success',
        data: {
            animals,
        },
    })
}

export { addAnimal, getAllAnimals }
