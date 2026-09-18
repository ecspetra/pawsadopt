import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import { AdoptionStatus } from '../generated/prisma/enums.ts'

const ADOPTION_LOCATIONS = [
    'Downtown Shelter',
    'Westside Rescue',
    'North Valley Center',
    'Eastside Animal Center',
    'Riverside Shelter',
    'Greenfield Rescue',
    'Lakeside Animal Center',
    'Hillside Shelter',
    'Sunset Rescue',
    'Maplewood Animal Center',
    'Parkview Shelter',
    'Cedar Grove Rescue',
    'Harbor Side Shelter',
    'Meadowbrook Center',
    'Oakwood Animal Rescue',
] as const

const addAnimal = async (req: Request, res: Response) => {
    const body = req.body

    const {
        name,
        dateOfBirth,
        dateOfIntake,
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

    if (!ADOPTION_LOCATIONS.includes(location)) {
        return res.status(400).json({ error: 'Invalid location' })
    }

    const animal = await prisma.animal.create({
        data: {
            name: name,
            dateOfBirth: dateOfBirth,
            dateOfIntake: dateOfIntake,
            type: type,
            color: color,
            location: location,
            preferableFood: JSON.parse(preferableFood),
            friendlyWithAnimals: JSON.parse(friendlyWithAnimals),
            friendlyWithGroups: JSON.parse(friendlyWithGroups),
            description: description,
            isNeuteredOrSprayed: isNeuteredOrSprayed === 'true',
            isPlayful: isPlayful === 'true',
            imgSrc: req.file
                ? `/uploads/animals/${req.file.filename}`
                : undefined,
            createdBy: req.user!.id,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            animal: {
                imgSrc: animal.imgSrc,
                name: animal.name,
                dateOfBirth: animal.dateOfBirth,
                dateOfIntake: animal.dateOfIntake,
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
    const status = req.query.status as
        AdoptionStatus | AdoptionStatus[] | undefined

    const statuses = status
        ? Array.isArray(status)
            ? status
            : [status]
        : undefined

    const animals = await prisma.animal.findMany({
        where: statuses ? { status: { in: statuses } } : undefined,
    })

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

    if (location !== undefined && !ADOPTION_LOCATIONS.includes(location)) {
        return res.status(400).json({ error: 'Invalid location' })
    }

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
