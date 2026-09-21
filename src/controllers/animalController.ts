import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import { ADOPTION_LOCATIONS } from '@cat-shelter/shared'
import type {
    GetAllAnimalsQuery,
    GetAnimalsCountQuery,
} from '../schemas/animal.ts'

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

    if (!animal) {
        res.status(404).json({ error: 'Animal not found' })
    }

    res.status(200).json({
        status: 'success',
        data: {
            animal,
        },
    })
}

const applyToAdopt = async (req: Request<{ id: string }>, res: Response) => {
    const body = req.body

    const { userPhone, hasOtherPets, message } = body

    const userId = req.user!.id
    const animalId = req.params.id

    const adoptionRequest = await prisma.adoptionListItem.create({
        data: {
            userId: userId,
            animalId: animalId,
            userPhone: userPhone,
            hasOtherPets: hasOtherPets,
            message: message,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            userId: adoptionRequest.userId,
            animalId: adoptionRequest.animalId,
            userPhone: adoptionRequest.userPhone,
            hasOtherPets: adoptionRequest.hasOtherPets,
            message: adoptionRequest.message,
        },
    })
}

const removeAdoptionRequest = async (
    req: Request<{ id: string; requestId: string }>,
    res: Response,
) => {
    const userId = req.user!.id
    const animalId = req.params.id

    const adoptionRequest = await prisma.adoptionListItem.delete({
        where: {
            userId_animalId: {
                userId: userId,
                animalId: animalId,
            },
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            adoptionRequest,
        },
    })
}

const answerAdoptionRequest = async (
    req: Request<{ id: string; requestId: string }>,
    res: Response,
) => {
    const body = req.body

    const { status, reviewNote } = body

    const requestId = req.params.requestId
    const userId = req.user!.id

    const adoptionRequest = await prisma.adoptionListItem.update({
        where: { id: requestId },
        data: {
            status: status,
            reviewNote: reviewNote,
            reviewedBy: userId,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            status: adoptionRequest.status,
            reviewNote: adoptionRequest.reviewNote,
        },
    })
}

const getAnimalsCount = async (req: Request, res: Response) => {
    const { status, type, location } = res.locals.query as GetAnimalsCountQuery

    const animalsCount = await prisma.animal.count({
        where: {
            ...(status && { status: { in: status } }),
            ...(type && { type: { in: type } }),
            ...(location && { location: { in: location } }),
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            animalsCount,
        },
    })
}

const getAllAnimals = async (req: Request, res: Response) => {
    const {
        status,
        type,
        location,
        friendlyWithAnimals,
        friendlyWithGroups,
        isNeuteredOrSprayed,
        isPlayful,
        createdBy,
    } = res.locals.query as GetAllAnimalsQuery

    const animals = await prisma.animal.findMany({
        where: {
            ...(status && { status: { in: status } }),
            ...(type && { type: { in: type } }),
            ...(location && { location: { in: location } }),
            ...(friendlyWithAnimals && {
                friendlyWithAnimals: { hasSome: friendlyWithAnimals },
            }),
            ...(friendlyWithGroups && {
                friendlyWithGroups: { hasSome: friendlyWithGroups },
            }),
            ...(isNeuteredOrSprayed !== undefined && { isNeuteredOrSprayed }),
            ...(isPlayful !== undefined && { isPlayful }),
            ...(createdBy && { createdBy: { in: createdBy } }),
        },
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

export {
    addAnimal,
    getAnimal,
    applyToAdopt,
    removeAdoptionRequest,
    getAnimalsCount,
    answerAdoptionRequest,
    getAllAnimals,
    updateAnimal,
    deleteAnimal,
}
