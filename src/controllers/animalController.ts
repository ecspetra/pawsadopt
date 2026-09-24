import { prisma } from '../config/db.ts'
import type { Prisma } from '../generated/prisma/client.ts'
import type { Request, Response } from 'express'
import type {
    AddAnimalInput,
    AdoptionRequestInput,
    AgeGroup,
    AnimalSortOption,
    SizeGroup,
    UpdateAnimalInput,
} from '@cat-shelter/shared'
import type {
    GetAllAnimalsQuery,
    GetAnimalsCountQuery,
} from '../schemas/animal.ts'

const SIZE_RANGES: Record<SizeGroup, { gte: number; lt?: number }> = {
    Small: { gte: 1, lt: 100 },
    Medium: { gte: 100, lt: 200 },
    Large: { gte: 200 },
}

const AGE_RANGES: Record<AgeGroup, { minYears: number; maxYears?: number }> = {
    Baby: { minYears: 0, maxYears: 1 },
    Young: { minYears: 1, maxYears: 3 },
    Adult: { minYears: 3, maxYears: 8 },
    Senior: { minYears: 8 },
}

const SORT_ORDER: Record<
    AnimalSortOption,
    Prisma.AnimalOrderByWithRelationInput
> = {
    newest: { dateOfIntake: 'desc' },
    oldest: { dateOfIntake: 'asc' },
    priceAsc: { price: 'asc' },
    priceDesc: { price: 'desc' },
}

const yearsAgo = (years: number) => {
    const date = new Date()
    date.setFullYear(date.getFullYear() - years)
    return date
}

const getDateOfBirthRange = (group: AgeGroup) => {
    const { minYears, maxYears } = AGE_RANGES[group]

    return {
        lte: yearsAgo(minYears),
        ...(maxYears !== undefined && { gt: yearsAgo(maxYears) }),
    }
}

const getAllAnimals = async (req: Request, res: Response) => {
    const {
        name,
        status,
        type,
        location,
        price,
        friendlyWithAnimals,
        friendlyWithGroups,
        isNeuteredOrSprayed,
        isPlayful,
        isVaccinated,
        isMicrochipped,
        isHouseTrained,
        age,
        size,
        sort,
        createdBy,
        page,
        limit,
    } = res.locals.query as GetAllAnimalsQuery
    const userId = req.user!.id

    const where: Prisma.AnimalWhereInput = {
        ...(name && { name: { contains: name, mode: 'insensitive' } }),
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
        ...(isVaccinated !== undefined && { isVaccinated }),
        ...(isMicrochipped !== undefined && { isMicrochipped }),
        ...(isHouseTrained !== undefined && { isHouseTrained }),
        ...(createdBy && { createdBy: { in: createdBy } }),
        AND: [
            ...(size
                ? [{ OR: size.map((g) => ({ size: SIZE_RANGES[g] })) }]
                : []),
            ...(age
                ? [
                      {
                          OR: age.map((g) => ({
                              dateOfBirth: getDateOfBirthRange(g),
                          })),
                      },
                  ]
                : []),
        ],
    }

    const [animals, total] = await prisma.$transaction([
        prisma.animal.findMany({
            where,
            orderBy: [SORT_ORDER[sort ?? 'oldest'], { id: 'asc' }],
            skip: (page - 1) * limit,
            take: limit,
            include: {
                favoriteList: { where: { userId }, select: { id: true } },
                adoptionList: { where: { userId }, select: { id: true } },
            },
        }),
        prisma.animal.count({ where }),
    ])

    const result = animals.map(({ favoriteList, adoptionList, ...animal }) => ({
        ...animal,
        isInFavoriteListForCurrentUser: favoriteList.length > 0,
        isInAdoptionListForCurrentUser: adoptionList.length > 0,
    }))

    res.status(200).json({
        status: 'success',
        data: {
            result,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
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
    const userId = req.user!.id

    const animalItem = await prisma.animal.findUnique({
        where: { id: animalId },
        include: {
            favoriteList: { where: { userId }, select: { id: true } },
            adoptionList: { where: { userId }, select: { id: true } },
        },
    })

    if (!animalItem) {
        res.status(404).json({ error: 'Animal not found' })
    }

    const animal = {
        ...animalItem,
        isInFavoriteListForCurrentUser: animalItem!.favoriteList.length > 0,
        isInAdoptionListForCurrentUser: animalItem!.adoptionList.length > 0,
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
    getAnimalsCount,
    getAllAnimals,
    updateAnimal,
    deleteAnimal,
}
