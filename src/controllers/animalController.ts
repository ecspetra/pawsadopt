import { prisma } from '../config/db.ts'
import type { Request, Response } from 'express'
import type {
    AddAnimalInput,
    AdoptionRequestInput,
    AnswerAdoptionRequestInput,
    UpdateAnimalInput,
} from '@cat-shelter/shared'
import type {
    GetAllAnimalsQuery,
    GetAnimalsCountQuery,
} from '../schemas/animal.ts'

const getAllAnimals = async (req: Request, res: Response) => {
    const {
        status,
        type,
        location,
        price,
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
            ...(price && { price: { in: price } }),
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

const addAnimal = async (req: Request, res: Response) => {
    const body = res.locals.body as AddAnimalInput

    const animal = await prisma.animal.create({
        data: {
            ...body,
            dateOfBirth: new Date(body.dateOfBirth),
            dateOfIntake: new Date(body.dateOfIntake),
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
                price: animal.price,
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

const updateAnimal = async (req: Request<{ id: string }>, res: Response) => {
    const { dateOfBirth, ...data } = res.locals.body as UpdateAnimalInput

    const updatedAnimal = await prisma.animal.update({
        where: { id: req.params.id },
        data: {
            ...data,
            ...(dateOfBirth && { dateOfBirth: new Date(dateOfBirth) }),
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

const applyToAdopt = async (req: Request<{ id: string }>, res: Response) => {
    const data = res.locals.body as AdoptionRequestInput

    const userId = req.user!.id
    const animalId = req.params.id

    const adoptionRequest = await prisma.adoptionListItem.create({
        data: {
            userId: userId,
            animalId: animalId,
            userFirstName: data.userFirstName,
            userLastName: data.userLastName,
            userEmail: data.userEmail,
            userPhone: data.userPhone,
            userAddress: data.userAddress,
            hasOtherPets: data.hasOtherPets,
            message: data.message,
        },
    })

    res.status(200).json({
        status: 'success',
        data: {
            userId: adoptionRequest.userId,
            animalId: adoptionRequest.animalId,
            userFirstName: adoptionRequest.userFirstName,
            userLastName: adoptionRequest.userLastName,
            userEmail: adoptionRequest.userEmail,
            userPhone: adoptionRequest.userPhone,
            userAddress: adoptionRequest.userAddress,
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
    const { status, reviewNote } = res.locals.body as AnswerAdoptionRequestInput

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
