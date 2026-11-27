import type { RequestHandler } from 'express'
import { prisma } from '../config/db.ts'
import type { AgeGroup, AnimalSortOption, SizeGroup } from '../constants.ts'
import type { Prisma } from '../generated/prisma/client.ts'
import { getAuthUser } from '../middleware/authMiddleware.ts'
import type { BodyHandler, QueryHandler } from '../types/http.ts'
import {
    currentUserListsInclude,
    getCurrentUserFlags,
    withCurrentUserFlags,
} from '../utils/currentUserFlags.ts'
import { HttpError } from '../utils/httpError.ts'
import { toPagination, toSkipTake } from '../utils/pagination.ts'
import {
    isPrismaError,
    PrismaErrorCode,
    rethrowNotFound,
} from '../utils/prismaErrors.ts'
import { sendSuccess } from '../utils/response.ts'
import {
    moveUpload,
    removeStoredUpload,
    requireTmpFile,
} from '../utils/uploads.ts'
import type { AdoptionRequestInput } from '../validators/adoptionRequests.ts'
import type {
    AddAnimalInput,
    GetAllAnimalsQuery,
    GetAnimalsCountQuery,
    UpdateAnimalInput,
} from '../validators/animals.ts'

type AnimalParams = { id: string }

const ANIMAL_NOT_FOUND = 'Animal not found'

const SIZE_RANGES: Record<SizeGroup, { gte: number; lt?: number }> = {
    Small: { gte: 1, lt: 20 },
    Medium: { gte: 20, lt: 50 },
    Large: { gte: 50 },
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

const DEFAULT_SORT: AnimalSortOption = 'oldest'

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

const buildAnimalsWhere = ({
    name,
    status,
    type,
    sex,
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
    createdBy,
}: GetAllAnimalsQuery): Prisma.AnimalWhereInput => ({
    ...(name && { name: { contains: name, mode: 'insensitive' } }),
    ...(status && { status: { in: status } }),
    ...(type && { type: { in: type } }),
    ...(sex && { sex: { in: sex } }),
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
            ? [{ OR: size.map((group) => ({ size: SIZE_RANGES[group] })) }]
            : []),
        ...(age
            ? [
                  {
                      OR: age.map((group) => ({
                          dateOfBirth: getDateOfBirthRange(group),
                      })),
                  },
              ]
            : []),
    ],
})

const buildAnimalsOrderBy = ({
    sort,
    sortBy,
    order,
}: GetAllAnimalsQuery): Prisma.AnimalOrderByWithRelationInput =>
    sortBy ? { [sortBy]: order ?? 'asc' } : SORT_ORDER[sort ?? DEFAULT_SORT]

export const getAllAnimals: QueryHandler<GetAllAnimalsQuery> = async (
    req,
    res,
) => {
    const query = res.locals.query
    const where = buildAnimalsWhere(query)

    const [animals, total] = await prisma.$transaction([
        prisma.animal.findMany({
            where,
            // `id` makes the order (and therefore pagination) deterministic.
            orderBy: [buildAnimalsOrderBy(query), { id: 'asc' }],
            ...toSkipTake(query),
            include: currentUserListsInclude(getAuthUser(req).id),
        }),
        prisma.animal.count({ where }),
    ])

    sendSuccess(res, {
        result: animals.map(withCurrentUserFlags),
        pagination: toPagination(query, total),
    })
}

export const addAnimal: BodyHandler<AddAnimalInput> = async (req, res) => {
    const userId = getAuthUser(req).id
    const {
        imgSrc: tmpImgSrc,
        dateOfBirth,
        dateOfIntake,
        ...data
    } = res.locals.body

    const tmpPath = tmpImgSrc ? await requireTmpFile(userId, tmpImgSrc) : null

    // A failed image move shouldn't block creating the animal.
    const imgSrc = tmpPath
        ? await moveUpload(tmpPath, 'animals').catch((error: unknown) => {
              console.error('Failed to attach image to new animal:', error)
              return undefined
          })
        : undefined

    const animal = await prisma.animal
        .create({
            data: {
                ...data,
                imgSrc,
                dateOfBirth: new Date(dateOfBirth),
                dateOfIntake: new Date(dateOfIntake),
                createdBy: userId,
            },
        })
        .catch(async (error: unknown) => {
            if (imgSrc) await removeStoredUpload(imgSrc, 'animals')
            throw error
        })

    sendSuccess(res, { animal }, 201)
}

export const getAnimal: RequestHandler<AnimalParams> = async (req, res) => {
    const animal = await prisma.animal.findUnique({
        where: { id: req.params.id },
        include: currentUserListsInclude(getAuthUser(req).id),
    })

    if (!animal) throw new HttpError(404, ANIMAL_NOT_FOUND)

    sendSuccess(res, { animal: { ...animal, ...getCurrentUserFlags(animal) } })
}

export const updateAnimal: BodyHandler<
    UpdateAnimalInput,
    AnimalParams
> = async (req, res) => {
    const { dateOfBirth, ...data } = res.locals.body

    const updatedAnimal = await prisma.animal
        .update({
            where: { id: req.params.id },
            data: {
                ...data,
                ...(dateOfBirth && { dateOfBirth: new Date(dateOfBirth) }),
                updatedAt: new Date(),
            },
        })
        .catch(rethrowNotFound(ANIMAL_NOT_FOUND))

    sendSuccess(res, { updatedAnimal })
}

export const deleteAnimal: RequestHandler<AnimalParams> = async (req, res) => {
    const deletedAnimal = await prisma.animal
        .delete({ where: { id: req.params.id } })
        .catch(rethrowNotFound(ANIMAL_NOT_FOUND))

    await removeStoredUpload(deletedAnimal.imgSrc, 'animals')

    sendSuccess(res, { deletedAnimal })
}

export const applyToAdopt: BodyHandler<
    AdoptionRequestInput,
    AnimalParams
> = async (req, res) => {
    const adoptionRequest = await prisma.adoptionListItem
        .create({
            data: {
                ...res.locals.body,
                userId: getAuthUser(req).id,
                animalId: req.params.id,
            },
            select: {
                userId: true,
                animalId: true,
                userFirstName: true,
                userLastName: true,
                userEmail: true,
                userPhone: true,
                userAddress: true,
                hasOtherPets: true,
                message: true,
            },
        })
        .catch((error: unknown) => {
            if (isPrismaError(error, PrismaErrorCode.UniqueConstraintFailed)) {
                throw new HttpError(
                    409,
                    'You have already applied to adopt this animal',
                )
            }
            if (
                isPrismaError(error, PrismaErrorCode.ForeignKeyConstraintFailed)
            ) {
                throw new HttpError(404, ANIMAL_NOT_FOUND)
            }
            throw error
        })

    sendSuccess(res, adoptionRequest)
}

export const getAnimalsCount: QueryHandler<GetAnimalsCountQuery> = async (
    _req,
    res,
) => {
    const { status, type, location } = res.locals.query

    const animalsCount = await prisma.animal.count({
        where: {
            ...(status && { status: { in: status } }),
            ...(type && { type: { in: type } }),
            ...(location && { location: { in: location } }),
        },
    })

    sendSuccess(res, { animalsCount })
}
